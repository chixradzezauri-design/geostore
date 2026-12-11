import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const view=readFileSync(new URL('../src/components/StoreView.jsx',import.meta.url),'utf8');
const config=JSON.parse(readFileSync(new URL('../vercel.json',import.meta.url),'utf8'));
test('category photo delivery supports only allowlisted image sizes and source paths',()=>{
 const start=view.indexOf('function categoryPhotoDeliveryUrl('),end=view.indexOf('// Keep the category usable',start);
 const delivery=new Function(view.slice(start,end)+';return categoryPhotoDeliveryUrl')();
 const base='https://xmtnszxtnfxnrojionoa.supabase.co/storage/v1/object/public/storefront-media/storefront/categories/1796369064745-0-17455bd648ffa5aa7e9272b8.png';
 assert.ok(delivery(base,320).endsWith('&w=320&q=80'));
 assert.ok(delivery(base,999).endsWith('&w=640&q=80'));
 assert.equal(delivery(base+'?token=x',320),'');
 assert.equal(delivery('https://example.com/photo.png',320),'');
 assert.deepEqual(config.images.sizes,[320,640]);
 assert.ok(view.includes('width={320} className="gs-home-subcategory-photo"'));
});
test('subcategory view products uses local storefront targets and preserves the current selection',()=>{
 assert.ok(view.includes('gs-category-view-products gs-subcategory-view-products'));
 assert.ok(view.includes("event.currentTarget.closest('.geostore-storefront')"));
 assert.ok(view.includes('target.focus({preventScroll:true})'));
 assert.ok(view.includes('id="gs-catalog-products" tabIndex={-1}'));
});
test('batch branch disables automatic preview deployment',()=>{
 assert.equal(config.git.deploymentEnabled['fix/storefront-video-audit-2026-12-08'],false);
});

test('first two main category photos remain eager, while ULTRA high fetch priority respects section order',()=>{
 assert.ok(view.includes('priority={categoryIndex<2}'));
 assert.ok(view.includes("loading={priority?'eager':'lazy'} fetchPriority={highPriority?'high':'auto'} decoding=\"async\""));
 assert.ok(!view.includes('priority={categoryIndex<2 &&'));
 assert.ok(view.includes("highPriority={categoryIndex<2&&(!ultraHero||(!visualEditorViewport&&sectionOrder[0]==='categories'&&!selectedProduct))}"));
});

test('long subcategory labels do not stretch neighbouring short tiles',()=>{
 const css=readFileSync(new URL('../src/luxury3dResponsive.css',import.meta.url),'utf8');
 const phase=css.split('2026-12-08 storefront video audit, phase 3:')[1].split('2026-12-08 storefront video audit, phase 4:')[0];
 assert.match(phase,/gs-home-subcategory-grid \{align-items:start!important;\}/);
 assert.match(phase,/gs-subcategory-name \{\s*color:#392a20!important;font-size:12px!important;/);
 assert.ok(!phase.includes('align-items:stretch!important'));
});

test('ULTRA uses bounded 320px thumbnails without changing other themes or upload URLs',()=>{
 assert.ok(view.includes('width={ultraHero&&!fastShopping?320:640}'));
 assert.equal(config.git.deploymentEnabled['design/ultra-video-polish-dec08'],false);
 assert.notEqual(config.git.deploymentEnabled.main,false);
 assert.equal(config.images.dangerouslyAllowSVG,false);
});
