import test from 'node:test';
import assert from 'node:assert/strict';
import {localVendorDirectory,importReviewView} from '../src/utils/localVendorReview.js';
import {planLegacySupplierImport} from '../src/utils/adminSupplierApi.js';
test('local directory retains invalid and duplicate rows and never mutates original',()=>{
 const rows=[{name:'A',commission:5},{name:' a ',commission:10},{name:'B',commission:'bad'},null];const before=JSON.stringify(rows);const v=localVendorDirectory(rows,{sort:'commission-high'});assert.equal(v.total,4);assert.equal(v.invalid,2);assert.equal(v.duplicates,2);assert.equal(v.rows[0].valid.commission,10);assert.equal(localVendorDirectory(rows,{search:'a'}).matched,2);assert.equal(JSON.stringify(rows),before);
});
test('review distinguishes candidate, identical, conflict and invalid without changing import plan',()=>{
 const server=[{id:'00000000-0000-4000-8000-000000000001',name:'A',commission:5,is_active:true,revision:1,updated_at:'2026-01-01T00:00:00Z'}];const plan=planLegacySupplierImport([{name:'A',commission:5},{name:'B',commission:1},{name:'b',commission:2},{name:'C',commission:3},{name:'D',commission:'bad'}],server);const before=JSON.stringify(plan);const v=importReviewView(plan);assert.deepEqual(v.counts,{candidate:1,already:1,conflict:1,invalid:1});assert.equal(importReviewView(plan,'conflict','B').rows[0].kind,'conflict');assert.equal(importReviewView(plan,'candidate').rows[0].item.name,'C');assert.equal(JSON.stringify(plan),before);
});
