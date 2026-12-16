import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import postcss from 'postcss';
import { shoppingSectionOrder } from '../src/utils/shoppingMode.js';
const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const css = read('../src/shoppingFast.css');
const order = Object.freeze(['hero','banners','flashSale','categories','filters','products']);
test('fast shopping prioritizes catalogue while preserving every configured group', () => {
  const next = shoppingSectionOrder(order, 'fast');
  assert.deepEqual(next, ['categories','filters','products','hero','banners','flashSale']);
  assert.deepEqual(order, ['hero','banners','flashSale','categories','filters','products']);
  assert.deepEqual(shoppingSectionOrder(['banners','products','hero'], 'fast'), ['products','banners','hero']);
  for (const mode of ['legacy','discovery',undefined]) assert.equal(shoppingSectionOrder(order, mode), order);
});
test('storefront uses one keyed section renderer and editor retains the original order', () => {
  const view = read('../src/components/StoreView.jsx');
  assert.match(view, /shoppingMode='legacy'/);
  assert.match(view, /visualEditorViewport \|\| campaignPreviewOnly \? 'legacy' : shoppingMode/);
  assert.match(view, /sectionOrder\.map\(id=><React\.Fragment key=\{id\}>/);
  assert.match(read('../src/App.jsx'), /<StoreView\s+shoppingMode=\{effectiveShoppingMode\}/);
});
test('fast search stays visible without a misleading dismiss action', () => {
  const header = read('../src/components/Header.jsx');
  assert.match(header, /const searchVisible = editorial \|\| chroma \|\| !signature[^;]*\|\| fastShopping/);
  assert.match(header, /signature && !editorial && !chroma && !ultra && !fastShopping &&/);
});
test('fast styles are isolated and preserve interactive controls', () => {
  const root = postcss.parse(css);
  let count=0;
  root.walkRules(rule => {
    count++;
    for (const selector of rule.selectors) assert.ok(selector.startsWith('[data-gs-shopping-mode="fast"].geostore-shell.geostore-fashion-store .geostore-storefront '), selector);
  });
  assert.ok(count>=15);
  assert.doesNotMatch(css, /display\s*:\s*none|visibility\s*:\s*hidden|pointer-events\s*:\s*none/);
  assert.match(css, /min-height:44px/);
  assert.match(css, /@media\(max-width:340px\)/);
  assert.match(read('../src/main.jsx'), /import '\.\/shoppingDiscovery\.css'\nimport '\.\/shoppingFast\.css'/);
});
