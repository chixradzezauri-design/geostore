import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {editorialFeatureAnchor} from '../src/utils/editorialFashion.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('standard editorial home prioritizes reference feature bands without changing catalogue or custom order',()=>{
 const order=['hero','categories','filters','products','flashSale','banners'];
 assert.equal(editorialFeatureAnchor(order,true,false),'filters');
 assert.equal(editorialFeatureAnchor(order,true,true),'products');
 assert.equal(editorialFeatureAnchor(order,false,false),'products');
 assert.equal(editorialFeatureAnchor([...order].reverse(),true,false),'products');
 assert.equal(editorialFeatureAnchor(null,true,false),'products');
 const store=read('src/components/StoreView.jsx');assert.ok(store.includes("{id==='filters'&&fashionFeatureAnchor==='filters'&&arrivalStrip}"));assert.ok(store.includes('{sectionGroups[id]}'));assert.ok(store.includes('siteSettings?.visualDesign?.sections?.categories!==false'));assert.ok(read('src/components/editorialFashion.css').includes('[data-fashion-category-visible="true"]:not([data-fashion-category-browsing="true"])'));
});
test('rendered editorial evidence is retained even when a visual assertion fails',()=>{
 const smoke=read('tests/browser/editorialStorefrontSmoke.mjs'),workflow=read('.github/workflows/responsive-browser-smoke.yml');
 for(const token of ['EDITORIAL_VISUAL_CAPTURE_DIR','editorial-viewport-','editorial-failure-','photoFixtures','throw error;'])assert.ok(smoke.includes(token),token);
 assert.ok(workflow.includes('editorial-visual-review/'));assert.ok(workflow.includes('Retain editorial visual review screenshots'));
});
