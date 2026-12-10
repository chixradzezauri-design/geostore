import test from 'node:test';
import assert from 'node:assert/strict';
import {galleryMovePhoto,galleryMovedIndex,galleryRemovedIndex,galleryReplacePhoto} from '../src/utils/adminProductGallery.js';
test('gallery move keeps all exact sources, handles duplicates and invalid boundaries',()=>{
 const rows=Object.freeze(['a','b','a','c']);
 assert.deepEqual(galleryMovePhoto(rows,3,0),['c','a','b','a']);
 assert.deepEqual(galleryMovePhoto(rows,0,2),['b','a','a','c']);
 assert.equal(galleryMovePhoto(rows,0,-1),rows);
 assert.equal(galleryMovePhoto(rows,1,1),rows);
 assert.deepEqual(rows,['a','b','a','c']);
});
test('preview and undo indices follow reordered or removed slots',()=>{
 for(const [from,to] of [[0,3],[3,0],[1,2],[2,1]]){
  const rows=['a','b','c','d'],next=galleryMovePhoto(rows,from,to);
  for(let i=0;i<rows.length;i++)assert.equal(next[galleryMovedIndex(i,from,to)],rows[i]);
 }
 assert.equal(galleryRemovedIndex(3,3,4),2);
 assert.equal(galleryRemovedIndex(2,0,4),1);
 assert.equal(galleryRemovedIndex(0,0,1),0);
});
test('editing replaces only the expected slot, and undo restores the original',()=>{
 const rows=Object.freeze(['a','a','b']);
 const copy=galleryReplacePhoto(rows,1,'a','new');
 assert.deepEqual(copy,['a','new','b']);
 assert.equal(galleryReplacePhoto(copy,1,'a','stale'),copy);
 assert.deepEqual(galleryReplacePhoto(copy,1,'new','a'),rows);
 assert.equal(galleryReplacePhoto(rows,2,'b',''),rows);
});
