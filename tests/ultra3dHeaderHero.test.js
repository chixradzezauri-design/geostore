import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import postcss from 'postcss';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('ULTRA header has one real search field and uses live action callbacks',()=>{
 const h=read('src/components/Header.jsx');
 assert.equal((h.match(/data-visual-editor-target="header.search.input"/g)||[]).length,1);
 for(const token of ['data-ultra-header={ultra','gs-ultra-desktop-nav','gs-ultra-search-submit',"openAuth('register')","scrollUltraTarget('#gs-catalog-products')","runAction(setIsImageSearchOpen)","runAction(setSupportOpen)","runAction(setIsTrackerOpen)","goTo('wishlist')","goTo('cart')","setSelectedCategory?.(name)"])assert.ok(h.includes(token),token);
 assert.match(h,/ultra && activeTab==='store' && chromaDealsAvailable/);
 assert.match(h,/headerRef.current\?\.closest/);
});
test('ULTRA hero keeps real campaigns and moves services without duplicate rendering',()=>{
 const v=read('src/components/StoreView.jsx');
 assert.match(v,/ultraServicesAtHero&&serviceStrip/);
 assert.match(v,/editorialHero && !ultraServicesAtHero && serviceStrip/);
 assert.match(v,/heroCampaign\?\.title \|\| \(ultraHero/);
 assert.match(v,/data-ultra-flash=\{ultraHero/);
 assert.match(v,/flashSaleProducts.length>0/);
 const editor=read('src/components/StorefrontVisualEditor.jsx');
 assert.ok(editor.includes('previewFrameRef.current?.querySelector'));
 assert.ok(editor.includes('[data-ultra-flash="true"]'));
});
test('ULTRA reference stylesheet is exclusively scoped and imported after foundation',()=>{
 const css=postcss.parse(read('src/ultra3dHeaderHero.css'));
 css.walkRules(rule=>{for(const selector of rule.selectors)assert.ok(selector.startsWith('[data-gs-storefront-theme="ultra-3d"]'),selector);});
 const main=read('src/main.jsx');
 assert.ok(main.indexOf("import './ultra3dHeaderHero.css'")>main.indexOf("import './ultra3dFoundation.css'"));
 assert.match(css.toString(),/data-gs-storefront-viewport="mobile"/);
 assert.match(css.toString(),/grid-template-areas:var\(--u-header-areas\)/);
});


test('ULTRA header reserves actual width for labelled actions rather than legacy 44px',()=>{
 const css=readFileSync(new URL('../src/ultra3dHeaderHero.css',import.meta.url),'utf8');
 assert.ok(css.includes('flex:0 0 auto!important;inline-size:max-content!important;width:max-content!important'));
 assert.ok(css.includes('>button:not(.gs-ultra-profile-action):not(.gs-ultra-register){flex:0 0 44px!important'));
});
