import test from 'node:test';
import assert from 'node:assert/strict';
import {adminCatalogueBrands,adminCataloguePriceRange,matchesAdminCatalogueFacets,compareAdminCatalogueProducts,adminCatalogueCategoryNames} from '../src/utils/adminCatalogueFacets.js';
const rows=Object.freeze([Object.freeze({id:'a',brand:'Nike',priceGEL:0,stock:4}),Object.freeze({id:'b',brand:' nike ',price_gel:45,stock:0}),Object.freeze({id:'c',brand:'Adidas',priceGEL:100,stock:2}),Object.freeze({id:'d',brand:'',priceGEL:null,stock:'bad'})]);
test('brands deduplicate case and whitespace, and facets compose with inclusive limits',()=>{
 assert.deepEqual(adminCatalogueBrands(rows),['Adidas','Nike']);
 assert.deepEqual(rows.filter(p=>matchesAdminCatalogueFacets(p,'NIKE',adminCataloguePriceRange('0','45'))).map(p=>p.id),['a','b']);
 assert.deepEqual(rows.filter(p=>matchesAdminCatalogueFacets(p,'',adminCataloguePriceRange('0','0'))).map(p=>p.id),['a']);
 assert.equal(matchesAdminCatalogueFacets(rows[3],'',adminCataloguePriceRange('','')),true);
});
test('invalid ranges fail closed and absent prices are not zero',()=>{
 for(const [a,b] of [['50','10'],['-1',''],['','Infinity']])assert.equal(adminCataloguePriceRange(a,b).valid,false);
 assert.equal(matchesAdminCatalogueFacets(rows[3],'',adminCataloguePriceRange('0','100')),false);
 assert.equal(matchesAdminCatalogueFacets(rows[0],'',adminCataloguePriceRange('50','10')),false);
});
test('sorting is deterministic and missing numbers are last in both directions',()=>{
 const ids=mode=>[...rows].sort((a,b)=>compareAdminCatalogueProducts(a,b,mode)).map(p=>p.id);
 assert.deepEqual(ids('price-asc'),['a','b','c','d']);
 assert.deepEqual(ids('price-desc'),['c','b','a','d']);
 assert.deepEqual(ids('stock'),['b','c','a','d']);
 assert.deepEqual(ids('newest'),['a','b','c','d']);
});

test('category filters cover grandchildren and terminate on cycles',()=>{const categories=[{id:'a',name:'root',parentId:'c'},{id:'b',name:'child',parentId:'a'},{id:'c',name:'grandchild',parentId:'b'},{id:'d',name:'other'}];assert.deepEqual(adminCatalogueCategoryNames(categories,'root'),['root','child','grandchild']);assert.deepEqual(adminCatalogueCategoryNames(categories,'other'),['other']);assert.equal(adminCatalogueCategoryNames(categories,'ყველა'),null);assert.deepEqual(adminCatalogueCategoryNames(categories,'missing'),['missing']);});
