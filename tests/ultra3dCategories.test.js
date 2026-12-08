import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import postcss from 'postcss';
import {ultraReferenceSectionOrder,ultraCategoryPhoto} from '../src/utils/ultra3dDesign.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('ULTRA category photo preserves owner images and uses only matching local fallback',()=>{
 assert.equal(ultraCategoryPhoto({image:'owner.webp',img:'other.webp'},'local.webp'),'owner.webp');
 assert.equal(ultraCategoryPhoto({img:'owner.webp'},'local.webp'),'owner.webp');
 assert.equal(ultraCategoryPhoto({},'local.webp'),'local.webp');
 assert.equal(ultraCategoryPhoto({}), '');
});
test('ULTRA reference hierarchy only reorders inherited defaults, never custom or fast mode',()=>{
 const order=['hero','banners','flashSale','categories','filters','products'];
 const custom=['products','hero','categories','filters','flashSale','banners'];
 const design={ultra3d2026:true};
 assert.deepEqual(ultraReferenceSectionOrder(order,design),['hero','categories','flashSale','filters','products','banners']);
 assert.equal(ultraReferenceSectionOrder(order,{},'legacy'),order);
 assert.equal(ultraReferenceSectionOrder(order,design,'fast'),order);
 assert.equal(ultraReferenceSectionOrder(custom,design),custom);
 assert.deepEqual(order,['hero','banners','flashSale','categories','filters','products']);
});
test('ULTRA category styles are isolated and retain existing category/subcategory controls',()=>{
 const css=postcss.parse(read('src/ultra3dCategories.css'));
 css.walkRules(rule=>{for(const selector of rule.selectors)assert.ok(selector.startsWith('[data-gs-storefront-theme="ultra-3d"]'),selector);});
 assert.match(css.toString(),/--u-cat-cols:3/);
 assert.match(css.toString(),/object-fit:contain!important/);
 assert.match(css.toString(),/data-category-photo-ready="true"/);
 const view=read('src/components/StoreView.jsx');
 for(const token of ['data-ultra-categories={ultraHero', 'ultraCategoryPhoto(cat,luxuryCategoryImage(catName))','selectCatalogueCategory(catName,null,subCats.length?catId:null)','selectCatalogueCategory(selectedCategory,sub.name,visibleCategoryParentId)','categoryDisplayName(sub)','onClick={closeCategoryPanel}','onClick={revealCategoryProducts}'])assert.ok(view.includes(token),token);
});
