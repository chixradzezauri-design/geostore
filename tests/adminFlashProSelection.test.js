import test from 'node:test';
import assert from 'node:assert/strict';
import {previewFlashPrices,mergeFlashVisibleSelection,summarizeFlashPreviewScope,isMalformedFlashSelection} from '../src/utils/adminFlashPricePreview.js';
import {buildFlashScheduleRequest} from '../src/utils/adminFlashSchedule.js';
const form={category:'bags',discountPercent:'20',durationHours:'3'};
const products=[{id:'a',category:'bags',priceGEL:100},{id:'b',category:'bags',priceGEL:50,oldPriceGEL:100},{id:'c',category:'bags',priceGEL:200}];
const preview=previewFlashPrices(products,form);
test('visible batch selection preserves hidden IDs and deduplicates',()=>{
 assert.deepEqual(mergeFlashVisibleSelection(preview,['c','a'],['a','b']),['c','a','b']);
 assert.deepEqual(mergeFlashVisibleSelection(preview,['c','a','b'],['a','b'],true),['c']);
 assert.equal(mergeFlashVisibleSelection(preview,[],['missing']),null);
 assert.equal(mergeFlashVisibleSelection(preview,[],['a','a']),null);
});
test('batch selection never partially applies beyond the limit',()=>{
 const ids=Array.from({length:500},(_,i)=>'existing-'+i);
 assert.equal(mergeFlashVisibleSelection(preview,ids,['a']),null);
 assert.deepEqual(mergeFlashVisibleSelection(preview,ids.slice(0,499),['a']).length,500);
});
test('preview scope counts only selected items and distinguishes stale selection',()=>{
 assert.deepEqual(summarizeFlashPreviewScope(preview,null),{count:3,raisesPrice:1,existing:1});
 assert.deepEqual(summarizeFlashPreviewScope(preview,['a']),{count:1,raisesPrice:0,existing:0});
 assert.deepEqual(summarizeFlashPreviewScope(preview,[]),{count:0,raisesPrice:0,existing:0});
 assert.equal(summarizeFlashPreviewScope(preview,['missing']),null);
});
test('malformed scope cannot expand to category schedule',()=>{
 for(const selectedIds of ['a',{},false,0]){
  assert.equal(isMalformedFlashSelection(selectedIds),true);
  assert.equal(summarizeFlashPreviewScope(preview,selectedIds),null);
  assert.equal(buildFlashScheduleRequest({...form,selectedIds},'2026-11-25T17:00',Date.parse('2026-11-25T12:00Z'),products),null);
 }
 assert.equal(isMalformedFlashSelection(null),false);
 assert.equal(isMalformedFlashSelection(undefined),false);
});
