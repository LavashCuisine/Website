import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import {
  ANALYTICS_CHOICE_KEY, createAnalytics, measurementIdFor, readAnalyticsChoice, saveAnalyticsChoice,
} from '../src/analytics/ga4';

const id = 'G-TESTONLY00';
const origin = 'https://lavashmi.com';
const flag = `ga-disable-${id}`;
assert.equal(measurementIdFor(false, id, origin), null);
assert.equal(measurementIdFor(true, undefined, origin), null);
assert.equal(measurementIdFor(true, 'G-XYZ?bad', origin), null);
assert.equal(measurementIdFor(true, id, 'https://preview.example'), null);
assert.equal(measurementIdFor(true, id, origin), id);

class FakeScript extends EventTarget {
  async = false;
  referrerPolicy = '';
  src = '';
  removed = false;
  remove() { this.removed = true; }
}
class FakeElement {
  constructor(private readonly placement: string) {}
  closest(selector: string) { return selector === 'a[data-analytics-action]' ? this : null; }
  getAttribute(name: string) { return name === 'data-analytics-action' ? this.placement : null; }
}
Object.defineProperty(globalThis, 'Element', { configurable: true, value: FakeElement });

function fakeDocument(pathname: string, referrer: string) {
  const scripts: FakeScript[] = [];
  const storage = new Map<string, string>();
  const browser = {
    [flag]: false,
    dataLayer: undefined as ArrayLike<unknown>[] | undefined,
    location: { pathname, href: origin + pathname + '?email=private@example.org#private' },
    localStorage: {
      getItem: (key: string) => storage.get(key) ?? null,
      setItem: (key: string, value: string) => storage.set(key, value),
      removeItem: (key: string) => storage.delete(key),
    },
    document: {
      referrer,
      createElement: (tag: string) => {
        assert.equal(tag, 'script');
        return new FakeScript();
      },
      head: { append: (script: FakeScript) => scripts.push(script) },
    },
  };
  const fakeWindow = browser as unknown as Window;
  const analytics = createAnalytics(fakeWindow, id);
  return {
    browser, fakeWindow, storage, scripts, analytics,
    commands: () => browser.dataLayer?.map(command => Array.from(command)) ?? [],
  };
}

function click(placement: string, options: Partial<MouseEvent> = {}) {
  return { target: new FakeElement(placement), button: 0, type: 'click', defaultPrevented: false, ...options } as unknown as MouseEvent;
}

const first = fakeDocument('/', 'https://www.google.com/search?q=private@example.org#private');
assert.equal(readAnalyticsChoice(first.fakeWindow), null);
first.analytics.setAllowed(false);
first.analytics.onLinkClick(click('home_hero'));
assert.equal(first.scripts.length, 0);
assert.deepEqual(first.commands(), []);
assert.equal(saveAnalyticsChoice(first.fakeWindow, '1'), true);
assert.equal(readAnalyticsChoice(first.fakeWindow), '1');
first.analytics.setAllowed(true);
first.analytics.setAllowed(true);
assert.equal(first.scripts.length, 1);
assert.equal(first.scripts[0].referrerPolicy, 'no-referrer');
assert.deepEqual(first.commands(), []);

saveAnalyticsChoice(first.fakeWindow, '0');
first.analytics.setAllowed(false);
first.scripts[0].dispatchEvent(new Event('load'));
assert.equal(first.browser[flag], true);
assert.deepEqual(first.commands(), [], 'No commands queued if consent is withdrawn before the script finishes');

first.analytics.setAllowed(true);
first.analytics.setAllowed(true);
first.analytics.onLinkClick(click('home_hero'));
first.analytics.onLinkClick(click('home_catering_faq'));
first.analytics.onLinkClick(click('catering_primary', { type: 'auxclick', button: 1 }));
first.analytics.onLinkClick(click('unregistered_link'));
first.analytics.onLinkClick(click('constructor'));
first.analytics.onLinkClick(click('nav_order', { defaultPrevented: true }));
first.analytics.onLinkClick(click('nav_order', { type: 'auxclick', button: 2 }));

const events = () => first.commands().filter(command => command[0] === 'event');
const expectedPage = { page_location: origin + '/', page_referrer: 'https://www.google.com/', send_to: id };
assert.deepEqual(events(), [
  ['event', 'page_view', expectedPage],
  ['event', 'order_link_click', { ...expectedPage, business_area: 'restaurant', provider: 'Toast', placement: 'home_hero' }],
  ['event', 'phone_link_click', { ...expectedPage, business_area: 'catering', provider: 'phone', placement: 'home_catering_faq' }],
  ['event', 'order_link_click', { ...expectedPage, business_area: 'catering', provider: 'ezCater', placement: 'catering_primary' }],
]);
const serialized = JSON.stringify(first.commands());
assert.ok(!serialized.includes('private@example.org') && !serialized.includes('link_url'));
assert.equal(first.commands().find(command => command[0] === 'config')?.[2]?.['send_page_view'], false);
first.analytics.setAllowed(false);
first.analytics.onLinkClick(click('home_hero'));
assert.equal(first.browser[flag], true);
assert.equal(events().length, 4);
first.analytics.setAllowed(true);
assert.equal(events().length, 4, 'Regrant in the same document does not duplicate its view');
assert.equal(first.scripts.length, 1);

const second = fakeDocument('/a-private-address', 'https://personal.customer.example/foo?mail=private');
second.analytics.setAllowed(true);
second.scripts[0].dispatchEvent(new Event('error'));
assert.equal(second.scripts[0].removed, true);
second.analytics.setAllowed(true);
second.scripts[1].dispatchEvent(new Event('load'));
assert.deepEqual(second.commands().filter(command => command[0] === 'event'), [
  ['event', 'page_view', { page_location: origin + '/404', page_referrer: '', send_to: id }],
]);
assert.equal(second.commands().filter(command => command[0] === 'config').length, 1);
first.storage.set(ANALYTICS_CHOICE_KEY, 'invalid');
assert.equal(readAnalyticsChoice(first.fakeWindow), null);
first.browser.localStorage.setItem = () => { throw new Error('Blocked storage'); };
assert.equal(saveAnalyticsChoice(first.fakeWindow, '0'), false);
assert.equal(readAnalyticsChoice(first.fakeWindow), null);

for (const file of ['index', 'menu', 'catering', 'location', 'privacy', 'terms', '404']) {
  const html = await readFile(`dist/${file}.html`, 'utf8');
  assert.ok(!/googletagmanager\.com|google-analytics\.com/.test(html), `${file}: prerender must not load Analytics`);
}
const catering = await readFile('dist/catering.html', 'utf8');
assert.ok(catering.includes('data-analytics-action="catering_primary"'));
assert.ok(catering.includes('data-analytics-action="catering_primary_call"'));
console.log('GA4 checks passed with simulated script loads and link clicks. No live tag or data was sent.');
