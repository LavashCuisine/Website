import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { LEGAL_DRAFT } from '../src/legal';

// Check privacy-critical generated output, not merely the React source.
const pages = ['index', 'menu', 'catering', 'location', 'privacy', 'terms', '404'];
for (const page of pages) {
  const html = await readFile(resolve('dist', `${page}.html`), 'utf8');
  assert.equal((html.match(/<h1(?:\s|>)/g) ?? []).length, 1, `${page}: one main heading`);
  assert.equal((html.match(/<footer(?:\s|>)/g) ?? []).length, 1, `${page}: one shared footer`);
  assert.ok(html.includes('href="/privacy"') && html.includes('href="/terms"'), `${page}: policy links`);
  assert.ok(!/<iframe\b/.test(html), `${page}: no map connection before a visitor action`);
  assert.ok(!/<form\b/.test(html), `${page}: privacy notice still matches an informational site`);
  assert.ok(!/<(?:link|script)[^>]+(?:href|src)="https:\/\/(?:fonts\.googleapis|fonts\.gstatic)\.com/.test(html), `${page}: no automatic Google Fonts request`);
  if (page === 'privacy' || page === 'terms') {
    assert.equal(html.includes('Draft for review. Not yet in effect.'), LEGAL_DRAFT, `${page}: draft notice matches publication status`);
    assert.equal(html.includes('<meta name="robots" content="noindex"'), LEGAL_DRAFT, `${page}: indexing matches publication status`);
    assert.ok(!html.includes('lavash2224@gmail.com'), `${page}: administrative email is not published`);
  }
}
const sitemap = await readFile(resolve('dist/sitemap.xml'), 'utf8');
assert.equal(sitemap.includes('/privacy'), !LEGAL_DRAFT, 'Privacy sitemap entry matches publication status');
assert.equal(sitemap.includes('/terms'), !LEGAL_DRAFT, 'Terms sitemap entry matches publication status');
const cssFiles = (await readdir(resolve('dist/assets'))).filter(name => name.endsWith('.css'));
const css = (await Promise.all(cssFiles.map(name => readFile(resolve('dist/assets', name), 'utf8')))).join('\n');
assert.ok(css.includes('@font-face'), 'Self-hosted fonts included in compiled CSS');
const fonts = [...css.matchAll(/url\((?:["'])?(\/fonts\/[^)"']+\.woff2)(?:["'])?\)/g)].map(match => match[1]);
assert.ok(fonts.length >= 3, 'Local font URLs emitted');
for (const font of new Set(fonts)) {
  const file = await readFile(resolve('dist', font.slice(1)));
  assert.equal(file.subarray(0, 4).toString(), 'wOF2', `Valid WOFF2 file: ${font}`);
}
console.log(`Privacy output checks passed for ${pages.length} pages and ${new Set(fonts).size} local fonts.`);
