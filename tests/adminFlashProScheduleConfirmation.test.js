import test from 'node:test';
import assert from 'node:assert/strict';
import {findFlashScheduleConflicts,confirmFlashScheduleResult} from '../src/utils/adminFlashSchedule.js';
const payload={p_category:'bags',p_discount_percent:20,p_duration_hours:3,p_starts_at:'2026-12-12T12:00:00Z'};
const row={id:'a',category:'bags',discount_percent:'20.00',starts_at:'2026-12-12T16:00:00+04:00',ends_at:'2026-12-12T15:00:00Z',status:'pending',updated_count:0,revision:0};
test('server acknowledgement verifies exact requested terms and instant',()=>{
 assert.equal(confirmFlashScheduleResult(row,payload),true);
 for(const change of [{category:'other'},{discount_percent:21},{starts_at:'2026-12-12T12:01Z'},{ends_at:'2026-12-12T16:00Z'},{status:'started'},{updated_count:1},{product_ids:['p']}])assert.equal(confirmFlashScheduleResult({...row,...change},payload),false);
});
test('selected acknowledgement validates exact set, edit revision and copied ID',()=>{
 const p={...payload,p_product_ids:['p','q']},r={...row,product_ids:['q','p'],revision:2};
 assert.equal(confirmFlashScheduleResult(r,p,{editId:'a',revision:1}),true);
 assert.equal(confirmFlashScheduleResult(r,p,{editId:'a',revision:2}),false);
 assert.equal(confirmFlashScheduleResult(r,p,{previousId:'a'}),false);
 assert.equal(confirmFlashScheduleResult({...r,product_ids:['p','x']},p),false);
});
test('overlap advisory respects half-open windows, scope and own edit',()=>{
 const other={...row,id:'b',category:'shoes'};
 const touching={...row,id:'c',starts_at:row.ends_at,ends_at:'2026-12-12T18:00Z'};
 assert.deepEqual(findFlashScheduleConflicts([row,other,touching],payload).map(x=>x.id),['a']);
 assert.deepEqual(findFlashScheduleConflicts([row],payload,'a'),[]);
 assert.deepEqual(findFlashScheduleConflicts([{...row,status:'cancelled'}],payload),[]);
 assert.deepEqual(findFlashScheduleConflicts([{...row,product_ids:['p']},{...other,product_ids:['q']}],{...payload,p_product_ids:['q']}).map(x=>x.id),['b']);
});
