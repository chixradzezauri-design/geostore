import test from 'node:test';
import assert from 'node:assert/strict';
import {filterInventoryReplenishmentPlan,sortInventoryReplenishmentPlan,calculateReplenishmentCoverage,calculateReplenishmentDraftPreview} from '../src/utils/inventoryReplenishment.js';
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

test('stock coverage is bounded and uses exact ratios without overstating target attainment',()=>{
 assert.deepEqual(calculateReplenishmentCoverage(3,5,20,true),{target:20,threshold:5,filled:3,percent:15,fillWidth:15,thresholdWidth:25});
 assert.equal(calculateReplenishmentCoverage(19,5,20,true).percent,95);
 assert.equal(calculateReplenishmentCoverage(999999,5,1000000,true).percent,99);
 assert.equal(calculateReplenishmentCoverage(25,5,20,true).filled,20);
 assert.equal(calculateReplenishmentCoverage(25,5,20,true).percent,100);
 assert.equal(calculateReplenishmentCoverage(0,0,20,true).percent,0);
 assert.equal(calculateReplenishmentCoverage(3,5,20,false),null);
 for(const [stock,threshold,target] of [[3,5,5],[3,'',20],[3,5,''],[3,5,1000001],[-1,5,20],[3,5.5,20]])assert.equal(calculateReplenishmentCoverage(stock,threshold,target,true),null);
});
test('coverage does not replace the existing threshold-triggered recommendation',()=>{
 assert.equal(calculateReplenishmentDraftPreview(5,5,20).suggestedQuantity,15);
 assert.equal(calculateReplenishmentDraftPreview(6,5,20).suggestedQuantity,0);
 assert.equal(calculateReplenishmentCoverage(6,5,20,true).percent,30);
 assert.equal(calculateReplenishmentDraftPreview(0,0,20).suggestedQuantity,20);
});
