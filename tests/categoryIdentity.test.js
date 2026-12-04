import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {categoryDisplayName,categoryLabelConflict,newCategoryStorageName,categoryChoiceLabel,categoryLabelByStorageName} from '../src/utils/categoryIdentity.js';
import {categoryPath,resolveCatalogueCategory,catalogueMetadata} from '../src/utils/catalogueSeo.js';

const roots=[{id:'cl',name:'ტანსაცმელი',parentId:null},{id:'sh',name:'ფეხსაცმელი',parentId:null}];
const old={id:'cw',name:'ქალი',parentId:'cl',image:'cl.webp'};
const oldProducts=[{id:'p1',category:old.name}];
const name=newCategoryStorageName([...roots,old],'ქალი',roots[1],'sw');
const child={id:'sw',name,displayName:'ქალი',parentId:'sh',image:'sh.webp'};
const categories=[...roots,old,child];
test('equal child labels retain separate routes, exact product keys and independent photos',()=>{
 assert.equal(categoryDisplayName(old),'ქალი');
 assert.equal(categoryDisplayName(child),'ქალი');
 assert.notEqual(old.name,child.name);
 assert.notEqual(categoryPath(old.name),categoryPath(child.name));
 assert.deepEqual(resolveCatalogueCategory(categories,child.name),{category:'ფეხსაცმელი',subcategory:child.name,parentId:'sh'});
 assert.deepEqual(resolveCatalogueCategory(categories,old.name),{category:'ტანსაცმელი',subcategory:old.name,parentId:'cl'});
 assert.equal(categoryChoiceLabel(child,categories),'ფეხსაცმელი › ქალი');
 assert.equal(categoryLabelByStorageName(categories,child.name),'ქალი');
 assert.equal(oldProducts.filter(p=>p.category===child.name).length,0);
 assert.equal(old.image,'cl.webp');
 assert.equal(child.image,'sh.webp');
});
test('duplicates within one group are rejected; editing a label leaves storage identity unchanged',()=>{
 assert.equal(categoryLabelConflict([old],' ქალი ','sh'),false);
 assert.equal(categoryLabelConflict(categories,'ქალი','sh'),true);
 assert.equal(categoryLabelConflict(categories,'ქალი','sh','sw'),false);
 const edited={...child,displayName:'ქალის'};
 assert.equal(edited.name,child.name);
 assert.equal(categoryDisplayName(edited),'ქალის');
 const other=newCategoryStorageName(categories,'ქალი',roots[1],'another');
 assert.notEqual(other,child.name);
 assert.ok(other.length<=60);
});
test('actual storefront snapshot validator preserves labels and product links while rejecting invalid identities',()=>{
 const app=readFileSync(new URL('../src/App.jsx',import.meta.url),'utf8');
 const start=app.indexOf('const validateStorefrontCategorySnapshot =');
 const end=app.indexOf('const DEFAULT_SITE_SETTINGS',start);
 assert.ok(start>=0&&end>start);
 const validate=new Function(app.slice(start,end)+';return validateStorefrontCategorySnapshot')();
 const products=[...oldProducts,{id:'p2',category:child.name}];
 const result=validate(categories,products);
 assert.equal(result.find(c=>c.id==='sw').displayName,'ქალი');
 assert.deepEqual(result.map(c=>c.name),categories.map(c=>c.name));
 assert.throws(()=>validate([...categories,{...child,id:'new',name:'different'}],products));
 assert.throws(()=>validate([...categories,{...child,id:'new',name:child.name,displayName:'different'}],products));
 assert.throws(()=>validate(categories.filter(c=>c.id!=='sw'),products));
 assert.throws(()=>validate([...categories,{...child,id:'new',name:'invalid',displayName:'x'}],products));
});

test('published duplicate labels keep separate SEO routes and exact matching product groups',()=>{
 const products=[...oldProducts,{id:'p2',category:child.name}];
 const clothing=catalogueMetadata({kind:'category',value:old.name},products,true,categories);
 const shoes=catalogueMetadata({kind:'category',value:child.name},products,true,categories);
 assert.equal(clothing.indexable,true);
 assert.equal(shoes.indexable,true);
 assert.equal(shoes.title,'ფეხსაცმელი · ქალი | GEOSTORE');
 assert.equal(catalogueMetadata({kind:'category',value:child.name},oldProducts,true,categories).indexable,false);
 assert.equal(catalogueMetadata({kind:'category',value:'ფეხსაცმელი'},oldProducts,true,categories).indexable,false);
 assert.equal(catalogueMetadata({kind:'category',value:'ფეხსაცმელი'},products,true,categories).indexable,true);
});
