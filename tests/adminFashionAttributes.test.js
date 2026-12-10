import test from 'node:test';
import assert from 'node:assert/strict';
import {fashionAttributeProfile,fashionMaterialChoices,appendFashionTag,fashionTagSelected} from '../src/utils/adminFashionAttributes.js';
test('presentation follows stored category ancestry even with opaque child keys',()=>{
 const categories=[{id:'a',name:'ფეხსაცმელი'},{id:'b',name:'cat-123',displayName:'ქალი',parentId:'a'},{id:'c',name:'აქსესუარები'},{id:'d',name:'ტანსაცმელი'}];
 assert.equal(fashionAttributeProfile(categories,'cat-123').title,'ფეხსაცმლის მახასიათებლები');
 assert.ok(fashionMaterialChoices(fashionAttributeProfile(categories,'აქსესუარები')).includes('ლითონი'));
 assert.ok(fashionAttributeProfile(categories,'ტანსაცმელი').groups.some(group=>group.label==='თარგი'));
 assert.equal(fashionAttributeProfile(categories,'ლეპტოპი'),null);
 assert.equal(fashionAttributeProfile([{id:'x',name:'cat-x',parentId:'x'}],'cat-x'),null);
});
test('tag additions preserve existing terms and reject duplicates, overflow, invalid drafts',()=>{
 assert.equal(appendFashionTag('Nike, ზაფხული','კლასიკური'),'Nike, ზაფხული, კლასიკური');
 assert.equal(fashionTagSelected('Regular fit','regular FIT'),true);
 assert.equal(appendFashionTag('Nike','nike'),null);
 assert.equal(appendFashionTag('x, X','new'),null);
 assert.equal(appendFashionTag(Array.from({length:30},(_,i)=>'tag'+i).join(','),'new'),null);
 assert.equal(appendFashionTag('','a,b'),null);
 assert.equal(appendFashionTag('','x'.repeat(41)),null);
 assert.equal(appendFashionTag(Array.from({length:26},(_,i)=>String(i).padEnd(39,'x')).join(', '),'new'),null);
});
