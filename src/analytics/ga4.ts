const SITE_ORIGIN = 'https://lavashmi.com';
export const ANALYTICS_CHOICE_KEY = 'lavash.analytics.v1';
export type AnalyticsChoice = '1' | '0' | null;

const routes = new Set(['/', '/menu', '/catering', '/location', '/privacy', '/terms']);
const referralOrigins = new Set([
  SITE_ORIGIN,
  'https://www.google.com', 'https://www.bing.com', 'https://duckduckgo.com',
  'https://www.facebook.com', 'https://m.facebook.com', 'https://l.facebook.com',
  'https://www.instagram.com', 'https://l.instagram.com', 'https://www.tiktok.com',
  'https://t.co', 'https://chatgpt.com', 'https://www.perplexity.ai',
  'https://claude.ai', 'https://gemini.google.com',
]);

const actions = {
  nav_order: ['order_link_click', 'restaurant', 'Toast'],
  home_hero: ['order_link_click', 'restaurant', 'Toast'],
  home_featured: ['order_link_click', 'restaurant', 'Toast'],
  home_order_faq: ['order_link_click', 'restaurant', 'Toast'],
  menu_hero: ['order_link_click', 'restaurant', 'Toast'],
  menu_item: ['order_link_click', 'restaurant', 'Toast'],
  menu_order: ['order_link_click', 'restaurant', 'Toast'],
  home_call: ['phone_link_click', 'restaurant', 'phone'],
  home_dietary_call: ['phone_link_click', 'restaurant', 'phone'],
  location_call: ['phone_link_click', 'restaurant', 'phone'],
  home_catering_faq: ['phone_link_click', 'catering', 'phone'],
  catering_primary: ['order_link_click', 'catering', 'ezCater'],
  catering_faq: ['order_link_click', 'catering', 'ezCater'],
  catering_secondary: ['order_link_click', 'catering', 'ezCater'],
  catering_primary_call: ['phone_link_click', 'catering', 'phone'],
  catering_faq_call: ['phone_link_click', 'catering', 'phone'],
  catering_secondary_call: ['phone_link_click', 'catering', 'phone'],
} as const;

export function analyticsLink(placement: keyof typeof actions) {
  return { 'data-analytics-action': placement };
}

export function measurementIdFor(enabled: boolean, id: string | undefined, origin: string) {
  return enabled && origin === SITE_ORIGIN && id && /^G-[A-Z0-9]{10}$/.test(id) ? id : null;
}

function safePageLocation(pathname: string) {
  const path = pathname.replace(/\/$/, '') || '/';
  return SITE_ORIGIN + (routes.has(path) ? path : '/404');
}

function safeReferrer(referrer: string) {
  try {
    const origin = new URL(referrer).origin;
    return referralOrigins.has(origin) ? origin + '/' : '';
  } catch {
    return '';
  }
}

type AnalyticsWindow = Window & { dataLayer?: unknown[] };

export function readAnalyticsChoice(browser: Window): AnalyticsChoice {
  try {
    const choice = browser.localStorage.getItem(ANALYTICS_CHOICE_KEY);
    return choice === '1' || choice === '0' ? choice : null;
  } catch {
    return null;
  }
}

export function saveAnalyticsChoice(browser: Window, choice: '1' | '0') {
  try {
    browser.localStorage.setItem(ANALYTICS_CHOICE_KEY, choice);
    return true;
  } catch {
    if (choice === '0') {
      try {
        browser.localStorage.removeItem(ANALYTICS_CHOICE_KEY);
      } catch {
        // The current document still disables collection.
      }
    }
    return false;
  }
}

export function createAnalytics(browser: AnalyticsWindow, measurementId: string) {
  const disableKey = `ga-disable-${measurementId}` as const;
  let allowed = false;
  let loading = false;
  let ready = false;
  let configured = false;
  let viewed = false;

  // The current site uses full-document links. Capture one safe context per document.
  const page = {
    page_location: safePageLocation(browser.location.pathname),
    page_referrer: safeReferrer(browser.document.referrer),
  };

  function tag(..._command: unknown[]) {
    browser.dataLayer ??= [];
    browser.dataLayer.push(arguments);
  }

  function pageView() {
    if (!ready || !allowed || viewed) return;
    viewed = true;
    tag('event', 'page_view', { ...page, send_to: measurementId });
  }

  function setAllowed(consent: boolean) {
    allowed = consent;
    Reflect.set(browser, disableKey, !consent);
    if (!consent) return;

    if (ready) {
      configure();
      return;
    }
    if (loading) return;

    loading = true;
    browser.dataLayer ??= [];
    const script = browser.document.createElement('script');
    script.async = true;
    script.referrerPolicy = 'no-referrer';
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    script.addEventListener('load', () => {
      loading = false;
      ready = true;
      Reflect.set(browser, disableKey, !allowed);
      if (allowed) configure();
    }, { once: true });
    script.addEventListener('error', () => {
      loading = false;
      script.remove();
    }, { once: true });
    browser.document.head.append(script);
  }

  function configure() {
    if (!allowed || !ready) return;
    if (!configured) {
      configured = true;
      tag('consent', 'default', {
        analytics_storage: 'granted',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
      });
      tag('set', { ...page, ads_data_redaction: true, url_passthrough: false });
      tag('js', new Date());
      tag('config', measurementId, {
        ...page,
        send_page_view: false,
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
      });
    }
    pageView();
  }

  function onLinkClick(event: MouseEvent) {
    if (!configured || !allowed || event.defaultPrevented || !(event.target instanceof Element)) return;
    if (event.type === 'auxclick' ? event.button !== 1 : event.button !== 0) return;
    const placement = event.target.closest('a[data-analytics-action]')?.getAttribute('data-analytics-action');
    if (!placement || !Object.hasOwn(actions, placement)) return;
    const [name, business_area, provider] = actions[placement as keyof typeof actions];
    tag('event', name, { ...page, send_to: measurementId, business_area, provider, placement });
  }

  return { setAllowed, onLinkClick };
}
