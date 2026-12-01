import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import postcss from 'postcss';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('deals nav follows actual visible eligible section and leaves Signature unchanged',()=>{
 const v=read('src/components/StoreView.jsx'),h=read('src/components/Header.jsx'),app=read('src/App.jsx');
 for(const token of ['chromaHero&&flashSaleProducts.length>0','sections?.flashSale!==false',"sectionOrder.includes('flashSale')",'onChromaDealsAvailability(chromaDealsAvailable)'])assert.ok(v.includes(token),token);
 assert.ok(h.includes("chroma && activeTab==='store' && chromaDealsAvailable"));
 assert.ok(h.includes('target?.getClientRects().length'));
 assert.ok(app.includes('onChromaDealsAvailability={setChromaDealsAvailable}'));
 assert.ok(read('src/components/StorefrontVisualEditor.jsx').includes('onChromaDealsAvailability={setPreviewDealsAvailable}'));
});
test('visual refinements are scoped, preserve explicit campaign layouts and keep image setting',()=>{
 const css=postcss.parse(read('src/chromaVisualPolish.css'));
 css.walkRules(r=>{for(const s of r.selectors)assert.ok(s.startsWith('[data-gs-storefront-theme="chroma"].geostore-fashion-store'),s);});
 for(const token of ['--gs-hero-image','--gs-video-hero-image-opacity','clip-path:polygon','[data-flash-campaign-layout="inherit"]',':only-child','repeat(5,minmax(0,1fr))'])assert.ok(css.toString().includes(token),token);
});

test('filter action has explicit panel scope to defeat legacy mobile button colors',()=>{
 const css=read('src/chromaVisualPolish.css');
 assert.ok(css.includes('.gs-catalog-controls[data-chroma-filters="true"] button.gs-chroma-filter-trigger'));
 assert.ok(css.includes('color:var(--gs-button-text)!important'));
 assert.ok(css.includes('button.gs-chroma-filter-trigger > svg'));
});
