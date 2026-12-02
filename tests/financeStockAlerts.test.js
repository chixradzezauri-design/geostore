import test from 'node:test';
import assert from 'node:assert/strict';
import {filterFinanceStockGroups} from '../src/utils/financeStockAlerts.js';
const fixture=[{key:'1',name:'ქუდი',sku:'SKU-001',positions:[{variantName:'წითელი',_stockValue:0},{variantName:'ლურჯი',_stockValue:3},{variantName:'უცნობი',_stockValue:null},{variantName:'მაღალი',_stockValue:6}]},{key:'2',name:'ჩანთა',sku:'SKU-002',positions:[{variantName:'შავი',_stockValue:5}]}];
test('finance stock filters exact zero and known positive stock without mutating input',()=>{
 const before=JSON.stringify(fixture);
 assert.deepEqual(filterFinanceStockGroups(fixture,'','out').map(g=>g.positions.map(p=>p._stockValue)),[[0]]);
 assert.deepEqual(filterFinanceStockGroups(fixture,'','low').map(g=>g.positions.map(p=>p._stockValue)),[[3],[5]]);
 assert.equal(filterFinanceStockGroups(fixture).flatMap(g=>g.positions).length,3);
 assert.equal(JSON.stringify(fixture),before);
});
test('finance stock search matches SKU, product or variant and intersects selected filter',()=>{
 assert.equal(filterFinanceStockGroups(fixture,' sku-002 ')[0].key,'2');
 assert.equal(filterFinanceStockGroups(fixture,'ქუდი')[0].positions.length,2);
 assert.equal(filterFinanceStockGroups(fixture,'ლურჯი')[0].positions.length,1);
 assert.deepEqual(filterFinanceStockGroups(fixture,'ლურჯი','out'),[]);
 assert.deepEqual(filterFinanceStockGroups(fixture,'','unknown'),[]);
});
