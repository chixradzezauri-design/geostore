import test from 'node:test';
import assert from 'node:assert/strict';
import {purchaseHistoryView,purchaseReceiptProgress} from '../src/utils/purchaseHistoryView.js';
const orders=Array.from({length:23},(_,i)=>({id:String(i).padStart(2,'0'),supplier_id:i%2?'b':'a',supplier_name:i%2?'Vendor B':'Vendor A',status:i%2?'partial':'received',created_at:new Date(Date.UTC(2026,0,i+1)).toISOString(),admin_purchase_lines:[{product_id:'p'+i,product_name:'Product '+i,variant_name:i===3?'Blue':null}]}));
test('history status counts use loaded orders, filters combine and page size stays bounded',()=>{
 const original=JSON.stringify(orders);
 const view=purchaseHistoryView(orders);assert.equal(view.counts.all,23);assert.equal(view.counts.partial,11);assert.equal(view.counts.received,12);assert.equal(view.rows.length,10);assert.equal(view.rows[0].id,'22');
 assert.equal(purchaseHistoryView(orders,{page:99}).rows.length,3);
 assert.equal(purchaseHistoryView(orders,{status:'partial',supplier:'b',search:'BLUE'}).rows[0].id,'03');
 assert.equal(purchaseHistoryView(orders,{status:'draft'}).total,0);
 assert.equal(purchaseHistoryView(orders,{sort:'oldest'}).rows[0].id,'00');
 assert.equal(JSON.stringify(orders),original);
});
test('receipt progress reports actual units, never fabricates progress for invalid lines',()=>{
 assert.deepEqual(purchaseReceiptProgress([{quantity:10,received_quantity:4},{quantity:5,received_quantity:2}]),{ordered:15,received:6,remaining:9,percent:40});
 assert.equal(purchaseReceiptProgress([{quantity:3,received_quantity:1}]).percent,33.33);
 assert.equal(purchaseReceiptProgress([{quantity:2,received_quantity:2}]).percent,100);
 for(const lines of [[],null,[{quantity:0,received_quantity:0}],[{quantity:2,received_quantity:3}],[{quantity:2,received_quantity:1.5}]])assert.equal(purchaseReceiptProgress(lines),null);
});
