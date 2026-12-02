import test from 'node:test';
import assert from 'node:assert/strict';
import {purchaseDraftOptions,purchaseDraftPreview,purchaseDraftHasInput} from '../src/utils/purchaseDraftView.js';
const eligible=[{product_id:'a',variant_id:'red',label:'ქუდი · წითელი',stock:3},{product_id:'a',variant_id:'blue',label:'ქუდი · ლურჯი',stock:0},{product_id:'b',variant_id:null,label:'ჩანთა',stock:5}];
const red={product_id:'a',variant_id:'red',quantity:'3',unit_cost:'0.10'};
const blue={product_id:'a',variant_id:'blue',quantity:'2',unit_cost:'1.99'};
test('purchase search preserves selected value, excludes other selected lines and matches variant name',()=>{
 assert.deepEqual(purchaseDraftOptions(eligible,[red,blue],0,'ჩანთა').map(x=>x.variant_id),['red',null]);
 assert.deepEqual(purchaseDraftOptions(eligible,[red,blue],0,'ლურჯი').map(x=>x.variant_id),['red']);
 assert.equal(purchaseDraftOptions(eligible,[],0,'ლურჯი')[0].variant_id,'blue');
});
test('purchase preview exact tetri, zero cost, duplicates and unavailable lines',()=>{
 assert.deepEqual(purchaseDraftPreview([red,blue],eligible),[{status:'ready',total:30n},{status:'ready',total:398n}]);
 assert.equal(purchaseDraftPreview([{...red,unit_cost:'0'}],eligible)[0].total,0n);
 assert.equal(purchaseDraftPreview([red,red],eligible)[0].status,'duplicate');
 assert.equal(purchaseDraftPreview([{...red,variant_id:'missing'}],eligible)[0].status,'unavailable');
 assert.equal(purchaseDraftPreview([{...red,quantity:'1.5'}],eligible)[0].total,null);
 assert.equal(purchaseDraftHasInput([{product_id:'',quantity:'',unit_cost:''}]),false);
 assert.equal(purchaseDraftHasInput([{product_id:'',quantity:'',unit_cost:'0'}]),true);
});
