import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import postcss from 'postcss';
const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const css = read('../src/shoppingDiscovery.css');
const main = read('../src/main.jsx');
const root = postcss.parse(css);
test('all discovery CSS selectors require the opted-in live storefront and exclude dedicated ULTRA presentation', () => {
  let count = 0;
  root.walkRules(rule => {
    count++;
    for (const selector of rule.selectors) {
      assert.ok(selector.startsWith('[data-gs-shopping-mode="discovery"].geostore-shell.geostore-fashion-store:not([data-gs-storefront-theme="ultra-3d"]) .geostore-storefront '), selector);
    }
  });
  assert.ok(count >= 10);
});
test('discovery preserves editor tokens for hero, banner and category presentation', () => {
  for (const token of ['hero-title-fontSize','hero-borderRadius','hero-button-backgroundColor','hero-button-color','category-card-borderRadius','category-title-fontSize','banner-card-borderRadius','banner-title-fontSize']) {
    assert.ok(css.includes('var(--gs-video-' + token + ','), token);
  }
  assert.doesNotMatch(css, /display\s*:\s*none|visibility\s*:\s*hidden|pointer-events\s*:\s*none/);
});
test('discovery styles load after existing theme and provide responsive and reduced motion rules', () => {
  assert.ok(main.indexOf("import './shoppingDiscovery.css'") > main.indexOf("import './chromaVisualPolish.css'"));
  assert.match(css, /@media \(max-width:640px\)/);
  assert.match(css, /@media \(prefers-reduced-motion:reduce\)/);
});
