import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {setUltra3dDraft} from '../src/utils/ultra3dDesign.js';
import {storefrontThemeScope,setLuxury3dDraft,luxuryReferenceSectionOrder} from '../src/utils/luxury3dDesign.js';
import {buildChromaDraft,chromaStorefrontScope} from '../src/utils/chromaDesign.js';
import {applySignature2026Design} from '../src/utils/signature2026Design.js';
import {normalizeStorefrontVisualDesign,buildStorefrontVisualStyle,buildStorefrontElementStyle,saveStorefrontDesignTemplate,applyStorefrontDesignTemplate} from '../src/utils/storefrontVisualDesign.js';

test('ULTRA is strictly opt-in, admin excluded, and legacy renderer flags survive',()=>{
  const previous=normalizeStorefrontVisualDesign({signature2026:true,chroma2026:true,luxury3d2026:true,theme:{canvas:'#f1e2d3'},elementStyles:{'hero.title':{textColor:'#112233'}},copy:{heroEyebrow:'Original'}});
  const active=setUltra3dDraft(previous,true);
  assert.deepEqual(setUltra3dDraft(active,false),previous);
  assert.equal(storefrontThemeScope(active),'ultra-3d');
  assert.equal(storefrontThemeScope(active,'admin'),undefined);
  assert.equal(chromaStorefrontScope(active),undefined);
  assert.equal(storefrontThemeScope(previous),'luxury-3d');
  assert.equal(normalizeStorefrontVisualDesign({ultra3d2026:'true'}).ultra3d2026,undefined);
  assert.equal(setUltra3dDraft(previous,'true'),null);
  assert.equal(storefrontThemeScope(setLuxury3dDraft(active,true)),'luxury-3d');
  assert.equal(storefrontThemeScope(buildChromaDraft(active)),'chroma');
  assert.equal(storefrontThemeScope(applySignature2026Design(active)),undefined);
});
test('ULTRA render tokens replace legacy values without mutating the draft',()=>{
  const previous=normalizeStorefrontVisualDesign({theme:{canvas:'#ffffff'},responsive:{mobile:{theme:{canvas:'#ff0000'}}},elementStyles:{'hero.title':{textColor:'#112233'}}});
  const active=setUltra3dDraft(previous,true);
  for(const [viewport,columns] of [['desktop','5'],['tablet','3'],['mobile','2']]){
    const style=buildStorefrontVisualStyle(active,viewport);
    assert.equal(style['--gs-canvas'],'#11111e');
    assert.equal(style['--gs-product-columns'],columns);
    assert.deepEqual(buildStorefrontElementStyle(active,'hero.title',viewport),{});
  }
  assert.equal(buildStorefrontVisualStyle(previous,'mobile')['--gs-canvas'],'#ff0000');
  assert.equal(buildStorefrontElementStyle(previous,'hero.title','desktop').color,'#112233');
  const order=['hero','banners','flashSale','categories','filters','products'];
  assert.deepEqual(luxuryReferenceSectionOrder(order,{...active,luxury3d2026:true}),order);
  assert.deepEqual(setUltra3dDraft(active,false),previous);
});
test('ULTRA CSS rules are scoped to opt-in storefront or preview',()=>{
  const css=readFileSync(new URL('../src/ultra3dFoundation.css',import.meta.url),'utf8').replace(/\/\*[\s\S]*?\*\//g,'');
  const selectors=[...css.matchAll(/(?:^|[{}])\s*([^{};]+)\s*\{/g)].map(m=>m[1].trim());
  assert.ok(selectors.length>10);
  assert.ok(selectors.every(s=>s.startsWith('@media')||s.startsWith('[data-gs-storefront-theme="ultra-3d"]')));
});
test('ULTRA full template round trip retains underlying legacy mode',()=>{
  const active=setUltra3dDraft({signature2026:true,chroma2026:true,luxury3d2026:true},true);
  const id='b6ab22d0-4c99-49f2-9b66-01d276a10a32';
  const saved=saveStorefrontDesignTemplate(active,{id,name:'ULTRA'});
  assert.ok(saved);
  const off=setUltra3dDraft(saved,false);
  assert.equal(storefrontThemeScope(applyStorefrontDesignTemplate(off,id,'theme')),'luxury-3d');
  const restored=applyStorefrontDesignTemplate(off,id,'all');
  assert.equal(storefrontThemeScope(restored),'ultra-3d');
  assert.equal(storefrontThemeScope(setUltra3dDraft(restored,false)),'luxury-3d');
});
