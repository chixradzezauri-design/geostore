import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {editorialFashionEnabled,editorialFashionOrder,editorialFashionPalette} from '../src/utils/editorialFashion.js';
import {normalizeStorefrontVisualDesign,saveStorefrontDesignTemplate,applyStorefrontDesignTemplate} from '../src/utils/storefrontVisualDesign.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('editorial mode is opt in and preserves prior theme and data',()=>{
 const old=normalizeStorefrontVisualDesign({ultra3d2026:true}),on=normalizeStorefrontVisualDesign({...old,editorialFashion2026:true});
 assert.equal(editorialFashionEnabled(old),false);assert.equal(editorialFashionEnabled(Object.create({editorialFashion2026:true})),false);
 assert.equal(editorialFashionEnabled(on),true);assert.deepEqual(normalizeStorefrontVisualDesign({...on,editorialFashion2026:false}),old);
 assert.equal(editorialFashionPalette('mobile')['--gs-product-columns'],'2');
});
test('editorial order changes only the default discovery order',()=>{
 const order=['hero','banners','flashSale','categories','filters','products'],d={editorialFashion2026:true};
 assert.deepEqual(editorialFashionOrder(order,d),['hero','categories','filters','products','flashSale','banners']);
 assert.equal(editorialFashionOrder(order,d,'fast'),order);
 const custom=[...order].reverse();assert.equal(editorialFashionOrder(custom,d),custom);
});
test('editorial layer retains real commerce handlers and disables branch preview deployments',()=>{
 const s=read('src/components/StoreView.jsx'),css=read('src/components/editorialFashion.css');
 assert.ok(s.includes('editorialFashionOrder(baseSectionOrder'));assert.ok(s.includes('handleOpenProduct(prod'));assert.ok(s.includes('src={prod.image}'));
 assert.ok(s.includes("editorialFashion&&id===fashionFeatureAnchor&&fashionNexusAvailable"));assert.ok(s.includes("fashionNexusAvailable=editorialFashion&&canShowNexus"));assert.ok(css.includes('[data-editorial-fashion="true"]'));
 assert.equal(JSON.parse(read('vercel.json')).git.deploymentEnabled['internal-editorial-fashion-2026-12-13'],false);
});
