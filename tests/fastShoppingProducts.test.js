import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { filterAvailableShoppingProducts, canFastAddProduct } from '../src/utils/fastShoppingProducts.js';
const simple={id:'a',name:'Bag',priceGEL:20,stock:2};
test('quick add accepts only a priced available simple product',()=>{
  assert.equal(canFastAddProduct(simple),true);
  for(const product of [null,{...simple,stock:0},{...simple,priceGEL:null},{...simple,isPublished:false},{...simple,is_published:false},{...simple,variants:[{}]},{...simple,variants:'invalid'},{...simple,selectedSize:'M'},{...simple,selectedColor:'red'},{...simple,customVariantId:'v'}]) assert.equal(canFastAddProduct(product),false);
});
test('availability filter uses existing stock and does not mutate source',()=>{
  const products=Object.freeze([simple,{id:'b',stock:0},{id:'c',stock:1}]);
  assert.deepEqual(filterAvailableShoppingProducts(products).map(p=>p.id),['a','c']);
  assert.equal(products.length,3);
});
test('fast cart action requires verified catalogue and retains the shared detail route for options',()=>{
  const view=readFileSync(new URL('../src/components/StoreView.jsx',import.meta.url),'utf8');
  assert.match(view,/fastShopping && catalogueNavigation && catalogueReady && !isClothingOrFootwear\(prod\) && canFastAddProduct\(prod\)/);
  assert.match(view,/fastAdd \? addToCart\(prod\) : handleOpenProduct\(prod, event.currentTarget\)/);
  assert.match(view,/stockFilterActive = stockFilterAvailable && catalogueReady && stockOnly/);
  assert.match(view,/setStockOnly\(false\)/);
});
