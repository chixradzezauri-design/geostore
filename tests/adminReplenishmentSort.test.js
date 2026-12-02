import test from 'node:test';
import assert from 'node:assert/strict';
import {filterInventoryReplenishmentPlan,sortInventoryReplenishmentPlan} from '../src/utils/inventoryReplenishment.js';
const rows=Object.freeze([
 Object.freeze({key:'a',productName:'Hoodie',sku:'GEO-12',variantName:'L შავი',stock:2,isLowStock:true,isOutOfStock:false,suggestedQuantity:40}),
 Object.freeze({key:'b',productName:'Boots',sku:'GEO-13',variantName:'42',stock:0,isLowStock:true,isOutOfStock:true,suggestedQuantity:10}),
 Object.freeze({key:'c',productName:'Shirt',sku:'GEO-14',variantName:'M',stock:8,isLowStock:false,isOutOfStock:false,suggestedQuantity:0})
]);
test('planning search combines terms across name SKU and variant',()=>{
 assert.deepEqual(filterInventoryReplenishmentPlan(rows,'  GEO-12   შავი ').map(x=>x.key),['a']);
 assert.deepEqual(filterInventoryReplenishmentPlan(rows,'hoodie 42'),[]);
 assert.equal(filterInventoryReplenishmentPlan(rows,''),rows);
});
test('planning sort is deterministic and does not mutate rows',()=>{
 assert.deepEqual(sortInventoryReplenishmentPlan(rows,'priority',true).map(x=>x.key),['b','a','c']);
 assert.deepEqual(sortInventoryReplenishmentPlan(rows,'quantity',true).map(x=>x.key),['a','b','c']);
 assert.deepEqual(sortInventoryReplenishmentPlan(rows,'quantity',false).map(x=>x.key),['b','a','c']);
 assert.deepEqual(sortInventoryReplenishmentPlan(rows,'name',true).map(x=>x.key),['b','a','c']);
 assert.deepEqual(rows.map(x=>x.key),['a','b','c']);
});
