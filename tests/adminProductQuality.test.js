import test from 'node:test';
import assert from 'node:assert/strict';
import {reviewAdminProductQuality,matchesAdminProductQuality,summarizeAdminProductQuality} from '../src/utils/adminProductQuality.js';
const cats=[{id:'a',name:'ტანსაცმელი'},{id:'b',name:'აქსესუარები'}];
const full=Object.freeze({name:'ჰუდი',category:'ტანსაცმელი',priceGEL:0,brand:'GEOSTORE',description:'ბამბის ჰუდი',tags:['ახალი'],image:'stored-image',material:'ბამბა',availableSizes:['M'],availableColors:['შავი'],stock:0});
test('quality measures metadata, not stock or publishing, and preserves inputs',()=>{
 const result=reviewAdminProductQuality(full,cats);
 assert.equal(result.score,100);
 assert.deepEqual(result.issues,[]);
 assert.equal(reviewAdminProductQuality({...full,isPublished:false},cats).score,100);
 assert.equal(full.stock,0);
});
test('missing fields and invalid prices are identified; no photo reachability claim',()=>{
 const result=reviewAdminProductQuality({...full,priceGEL:'',image:'',gallery:[],material:'',category:'ტანსაცმელი'},cats);
 assert.deepEqual(result.issues.map(x=>x.key),['price','photo','material']);
 assert.equal(matchesAdminProductQuality(result,'photos'),true);
 assert.equal(matchesAdminProductQuality(result,'attributes'),true);
 assert.equal(matchesAdminProductQuality(result,'complete'),false);
 assert.equal(reviewAdminProductQuality({...full,priceGEL:-1},cats).issues[0].key,'price');
 assert.equal(reviewAdminProductQuality({...full,priceGEL:'0.001'},cats).issues[0].key,'price');
});
test('accessories need no mandatory size or color recommendation; summary counts actual rows',()=>{
 const complete=reviewAdminProductQuality({...full,category:'აქსესუარები',availableSizes:[],availableColors:[]},cats);
 const missing=reviewAdminProductQuality({...full,image:null},cats);
 assert.equal(complete.score,100);
 assert.deepEqual(summarizeAdminProductQuality([complete,missing]),{total:2,complete:1,review:1,photos:1,attributes:0});
 assert.deepEqual(summarizeAdminProductQuality([]),{total:0,complete:0,review:0,photos:0,attributes:0});
});

test('quality flags duplicate options and malformed tags',()=>{const result=reviewAdminProductQuality({...full,tags:['one','ONE'],availableSizes:['M','m'],availableColors:['x'.repeat(41)]},cats);assert.deepEqual(result.issues.map(x=>x.key),['tags','sizes','colors']);});
