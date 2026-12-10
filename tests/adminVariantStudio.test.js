import test from 'node:test';
import assert from 'node:assert/strict';
import {adminVariantStockSummary,adminVariantDimensionValues,adminVariantVisibleRows,adminVariantPresetDraft,adminVariantColorSwatch} from '../src/utils/adminVariantStudio.js';
const rows=Object.freeze([Object.freeze({id:'a',size:'S',color:'შავი',stock:3}),Object.freeze({id:'b',size:'S',color:'თეთრი',stock:0}),Object.freeze({id:'c',size:'M',color:'შავი',stock:7})]);
test('variant filtering retains exact rows and IDs; summaries count all variants',()=>{
 assert.deepEqual(adminVariantStockSummary(rows),{total:10,available:2,out:1});
 assert.deepEqual(adminVariantDimensionValues(rows,'size'),['S','M']);
 assert.deepEqual(adminVariantDimensionValues(rows,'color'),['შავი','თეთრი']);
 assert.equal(adminVariantVisibleRows(rows,'M','შავი')[0],rows[2]);
 assert.deepEqual(adminVariantVisibleRows(rows,'M','თეთრი'),[]);
 assert.deepEqual(adminVariantVisibleRows(rows),rows);
});
test('presets append only, never remove or duplicate options',()=>{
 assert.equal(adminVariantPresetDraft('S, M','L'),'S, M, L');
 assert.equal(adminVariantPresetDraft('S, M','s'),null);
 assert.equal(adminVariantPresetDraft('S, s','L'),null);
 assert.equal(adminVariantPresetDraft(Array.from({length:30},(_,i)=>i).join(', '),'XL'),null);
 assert.equal(adminVariantPresetDraft('','One Size'),'One Size');
 assert.equal(adminVariantPresetDraft('S','M,L'),null);
});
test('swatches use fixed colors only and unknown stock is not counted',()=>{
 assert.equal(adminVariantColorSwatch('შავი'),'#222831');
 assert.equal(adminVariantColorSwatch('url(test)'),null);
 assert.deepEqual(adminVariantStockSummary([null,{stock:'bad'},{stock:-1},{stock:0}]),{total:0,available:0,out:1});
});

test('unknown stock is excluded from summary',()=>assert.deepEqual(adminVariantStockSummary([{stock:null},{stock:''},{stock:false},{stock:'0'}]),{total:0,available:0,out:1}));
