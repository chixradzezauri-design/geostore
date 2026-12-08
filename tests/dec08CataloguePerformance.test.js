import test from 'node:test';
import assert from 'node:assert/strict';
import {indexCategoryChildren,indexCategoryCounts,indexedCategoryCount,sortCatalogueByPrice} from '../src/utils/cataloguePerformance.js';
test('indexed category counts match previous strict filter including duplicate names and legacy numeric IDs',()=>{
 const categories=[{id:1,name:'clothes'},{parentId:1,name:'women'},{parentId:'1',name:'women'},{parentId:1,name:'men'},'legacy',{parentId:2,name:'shoes'}];
 const products=['women','women','men','clothes','shoes','legacy',1,'1',NaN].map(category=>({category}));
 const children=indexCategoryChildren(categories),counts=indexCategoryCounts(products);
 for(const name of ['clothes','women','men','shoes','legacy',1,'1',NaN,'unknown']){
  const subs=name==='clothes'?children.get('1'):[];
  assert.equal(indexedCategoryCount(counts,name,subs),products.filter(p=>p.category===name||subs.some(s=>s.name===p.category)).length);
 }
 assert.equal(children.get('1').length,3);
 assert.equal(children.get('2').length,1);
 assert.equal(indexedCategoryCount(indexCategoryCounts([]),'clothes'),0);
});
test('price sorting computes each price once, does not mutate input, keeps unknown prices last and stable ties',()=>{
 const products=[{id:1,price:null},{id:2,price:20},{id:3,price:5},{id:4,price:20},{id:5,price:null}];
 for(const direction of [1,-1]){
  let calls=0;
  const sorted=sortCatalogueByPrice(products,p=>{calls++;return p.price;},direction);
  assert.equal(calls,products.length);
  assert.deepEqual(sorted.map(p=>p.id),direction===1?[3,2,4,1,5]:[2,4,3,1,5]);
  assert.deepEqual(products.map(p=>p.id),[1,2,3,4,5]);
 }
});
