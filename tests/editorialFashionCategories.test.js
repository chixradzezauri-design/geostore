import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {editorialCategoryKind,editorialCategoryCopy,editorialCategoryPhoto} from '../src/utils/editorialFashion.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('editorial category visuals only map recognized real category names',()=>{
 for(const name of ['ტანსაცმელი','Clothing','ОДЕЖДА'])assert.equal(editorialCategoryKind(name),'clothing');
 for(const name of ['ფეხსაცმელი','Shoes','обувь'])assert.equal(editorialCategoryKind(name),'shoes');
 for(const name of ['აქსესუარები','Accessories','аксессуары'])assert.equal(editorialCategoryKind(name),'accessories');
 for(const name of ['women','children','books','__proto__',null])assert.equal(editorialCategoryKind(name),null);
 for(const lang of ['ka','en','ru'])assert.ok(Object.values(editorialCategoryCopy(lang)).every(Boolean));
 assert.equal(editorialCategoryCopy('constructor'),editorialCategoryCopy('ka'));
});
test('owner category images precede local media and unknown categories do not get fake media',()=>{
 assert.equal(editorialCategoryPhoto({image:'owner',img:'old'},'local'),'owner');
 assert.equal(editorialCategoryPhoto({img:'old'},'local'),'old');assert.equal(editorialCategoryPhoto({},'local'),'local');assert.equal(editorialCategoryPhoto({}),'');
});
test('category strip retains existing navigation, visible children and category identities',()=>{
 const s=read('src/components/StoreView.jsx'),css=read('src/components/editorialFashion.css');
 for(const token of ['editorialCategoryPhoto(cat,fashionKind?(editorialCategoryImage(fashionKind)||luxuryCategoryImage(catName)):\'\')','selectCatalogueCategory(catName,null,subCats.length?catId:null)','requestCategoryReveal(event,subCats.length>0)','getSubCategories(visibleCategoryParentId)','key={catId}','aria-expanded={subCats.length > 0 ? isOpen : undefined}'])assert.ok(s.includes(token),token);
 assert.ok(css.includes('@container editorial-category (min-width:600px)'));assert.ok(css.includes('display:var(--gs-show-categories,block)!important'));
});
