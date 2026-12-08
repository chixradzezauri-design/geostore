import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const view=readFileSync(new URL('../src/components/StoreView.jsx',import.meta.url),'utf8');
const css=readFileSync(new URL('../src/storefrontVideoRedesign.css',import.meta.url),'utf8');
test('Signature category cards retain the real catalogue and every existing selection action',()=>{
 for(const token of ['data-signature-categories={editorialHero ? "true" : undefined}','cat.image || cat.img || (luxuryArtworkEnabled ? luxuryCategoryImage(catName) : \'\') || getCategoryImage(catName)','selectCatalogueCategory(catName,null,subCats.length?catId:null)','selectCatalogueCategory(selectedCategory,sub.name,visibleCategoryParentId)','shouldHandleCatalogueClick(event)','aria-expanded={subCats.length > 0 ? isOpen : undefined}','gs-signature-all-categories','gs-signature-category-arrow'])assert.ok(view.includes(token),token);
 assert.ok(view.includes("(!editorialHero || !(mainCategories.length || categories?.length))"));
 assert.ok(css.includes('repeat(var(--gs-category-columns,4),minmax(0,1fr))'));
 assert.ok(css.includes('var(--gs-video-category-title-fontSize,'));
});

test('category artwork polish retains the fast mode and accessible controls',()=>{
 for(const token of ['data-gs-category-premium={fastShopping?undefined:"true"}','gs-subcategory-chip gs-home-subcategory-tile','gs-home-subcategory-placeholder','img[data-category-photo-ready="false"]{visibility:hidden!important;}','@media(prefers-reduced-motion:reduce)','@media(hover:hover) and (pointer:fine)','gs-home-subcategory-tile:focus-visible','categoryPhotoDeliveryUrl(src,width),src,fallback'])assert.ok(view.includes(token),token);
 assert.ok(view.indexOf('id="gs-subcategory-panel"')<view.indexOf('gs-category-grid gs-catalog-category-grid'));
 assert.ok(view.includes('aria-pressed={isSubSel}'));
});
test('category delivery accepts only managed PNG paths and retains the original source',()=>{
 const start=view.indexOf('function categoryPhotoDeliveryUrl('),end=view.indexOf('// Keep the category usable',start);
 assert.ok(start>=0&&end>start);
 const delivery=new Function(view.slice(start,end)+';return categoryPhotoDeliveryUrl')();
 const base='https://xmtnszxtnfxnrojionoa.supabase.co/storage/v1/object/public/storefront-media/storefront/categories/1796369064745-0-17455bd648ffa5aa7e9272b8.png';
 assert.equal(delivery(base),'/_vercel/image?url='+encodeURIComponent(base)+'&w=640&q=80');
 for(const url of [base+'?token=x',base.replace('.png','.gif'),base.replace('storefront/categories','products'),base.replace('xmtnszxtnfxnrojionoa.supabase.co','example.test')])assert.equal(delivery(url),'');
});
