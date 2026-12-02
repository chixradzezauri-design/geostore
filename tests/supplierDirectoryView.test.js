import test from 'node:test';
import assert from 'node:assert/strict';
import {supplierDirectoryView} from '../src/utils/supplierDirectoryView.js';
const rows=Array.from({length:27},(_,i)=>({id:String(i).padStart(2,'0'),name:'Vendor '+String(i).padStart(2,'0'),commission:i,is_active:i%2===0,updated_at:new Date(Date.UTC(2026,0,i+1)).toISOString()}));
test('directory sorts without mutation and bounds page size',()=>{
 const original=JSON.stringify(rows);
 const first=supplierDirectoryView(rows,{sort:'commission-high'});
 assert.equal(first.total,27);assert.equal(first.pages,3);assert.equal(first.rows.length,12);assert.equal(first.rows[0].commission,26);
 assert.equal(supplierDirectoryView(rows,{page:999}).rows.length,3);
 assert.equal(supplierDirectoryView(rows,{sort:'recent'}).rows[0].id,'26');
 assert.equal(supplierDirectoryView(rows,{sort:'commission-low'}).rows[0].id,'00');
 assert.equal(JSON.stringify(rows),original);
});
test('directory combines filters and case-insensitive search and handles empty page',()=>{
 const active=supplierDirectoryView(rows,{filter:'active',search:' vendor '});
 assert.equal(active.total,14);assert.ok(active.rows.every(row=>row.is_active));
 const empty=supplierDirectoryView(rows,{search:'absent',page:3});
 assert.deepEqual(empty,{total:0,pages:1,page:1,rows:[]});
 assert.equal(supplierDirectoryView(rows,{filter:'archived',search:'VENDOR 01'}).total,1);
});
