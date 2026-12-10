import test from 'node:test';
import assert from 'node:assert/strict';
import {matchesAdminProductStatus, summarizeAdminProductStatuses} from '../src/utils/adminProductStatus.js';
test('catalogue publication and inventory filters mirror row badges and overlap independently', () => {
  const products = Object.freeze([
    Object.freeze({id:1,stock:0,isPublished:true}),
    Object.freeze({id:2,stock:'3',is_published:false}),
    Object.freeze({id:3,stock:4}),
    Object.freeze({id:4,stock:1,isPublished:false,is_published:true}),
    Object.freeze({id:5,stock:'invalid'})
  ]);
  assert.deepEqual(summarizeAdminProductStatuses(products),{all:5,published:3,hidden:2,low:2,out:1});
  assert.equal(matchesAdminProductStatus(products[1],'low'),true);
  assert.equal(matchesAdminProductStatus(products[1],'out'),false);
  assert.equal(matchesAdminProductStatus(products[0],'out'),true);
  assert.equal(matchesAdminProductStatus(products[4],'low'),false);
  assert.equal(matchesAdminProductStatus(products[2],'unknown'),false);
});
test('empty or malformed catalogue does not invent products', () => {
  assert.deepEqual(summarizeAdminProductStatuses(null),{all:0,published:0,hidden:0,low:0,out:0});
  assert.deepEqual(summarizeAdminProductStatuses([null,undefined]),{all:0,published:0,hidden:0,low:0,out:0});
});

test('unknown, blank, negative and fractional stock are not sold out',()=>{for(const stock of [undefined,null,'',false,-1,0.5,'bad'])assert.equal(matchesAdminProductStatus({stock},'out'),false);assert.equal(matchesAdminProductStatus({stock:'0'},'out'),true);});
