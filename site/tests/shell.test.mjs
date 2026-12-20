// Build-output check: the site uses the shared Oriz kit shell (header, page frame, footer).
// Run after `pnpm build`: `pnpm test`.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

const out = join(import.meta.dirname, '..', 'out');
const html = readFileSync(join(out, 'index.html'), 'utf8');
const header = html.match(/<header[^>]*data-oriz-header[\s\S]*?<\/header>/)?.[0] ?? '';
const footer = html.match(/<footer[\s\S]*?<\/footer>/)?.[0] ?? '';
const cssDir = join(out, 'social', '_astro');
const css = readdirSync(cssDir)
  .filter((f) => f.endsWith('.css'))
  .map((f) => readFileSync(join(cssDir, f), 'utf8'))
  .join('\n');

test('header is the kit header: no pills, rounded-square logo, not sticky', () => {
  assert.ok(header, 'kit header (data-oriz-header) is present');
  assert.doesNotMatch(header, /rounded-full/);
  assert.doesNotMatch(header, /\bsticky\b/);
  assert.match(header, /data-oriz-logo[^>]*class="[^"]*rounded-\[0\.5rem\]/);
  assert.match(header, /data-oriz-palette-open/, 'one kit search button');
  assert.equal((html.match(/data-oriz-palette-open/g) ?? []).length, 1, 'only one search button');
});

test('header nav: section home, then "More tools"; no duplicate "Tools"', () => {
  assert.match(header, /href="\/social\/" aria-current="page"[^>]*>\s*Social\s*</);
  assert.equal((header.match(/aria-current="page"/g) ?? []).length, 2, 'only Social is current (desktop nav and phone menu)');
  assert.match(header, /More tools/);
  assert.doesNotMatch(header, />\s*Tools\s*</);
});

test('page uses the kit page frame', () => {
  assert.match(html, /data-oriz-frame-grid/);
  assert.match(html, /<main id="main"/);
});

test('footer is the kit footer: AGPL-3.0-or-later, no MIT, legal link "Cookies"', () => {
  assert.ok(footer, 'footer is present');
  assert.match(footer, /AGPL-3\.0-or-later/);
  assert.doesNotMatch(html, /\bMIT\b/);
  assert.match(footer, /href="\/legal\/cookies\/"[^>]*>Cookies</);
  assert.doesNotMatch(html, /Cookie policy/);
  const titles = [...footer.matchAll(/aria-label="Footer: ([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(titles).size, titles.length, `no repeated footer columns: ${titles.join(', ')}`);
  assert.equal((footer.match(/>Oriz home</g) ?? []).length, 1, 'one "Oriz home" link in the footer');
});

test('site CSS generates the kit shell classes (shell.css imported)', () => {
  assert.match(css, /\.rounded-\\\[0\\\.5rem\\\]/);
  assert.match(css, /\.h-9\b/);
});
