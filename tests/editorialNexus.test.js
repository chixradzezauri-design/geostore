import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {indexNexusPublishedProducts,resolveNexusEditorialMedia} from '../src/utils/nexusCatalogue.js';
import {normalizeNexusImage} from '../src/utils/nexusStudio.js';
const key='nexus-demo:classic:shoes',real={id:'shoe-1',name:'Verified shoe',isPublished:true,image:'https://example.com/real.webp'},item={demoKey:key,image:'https://example.com/demo.webp'},links={[key]:real.id};
test('editorial photography requires explicit verified public mapping and distinguishes demo media',()=>{
 assert.deepEqual(resolveNexusEditorialMedia(item,indexNexusPublishedProducts([real],true),links),{image:real.image,kind:'catalogue',name:real.name});
 for(const index of [indexNexusPublishedProducts([real],false),indexNexusPublishedProducts([{...real,isPublished:false}],true),indexNexusPublishedProducts([real,real],true)])assert.equal(resolveNexusEditorialMedia(item,index,links).kind,'demo');
 assert.equal(resolveNexusEditorialMedia(item,indexNexusPublishedProducts([real],true),{}).kind,'demo');
 assert.deepEqual(resolveNexusEditorialMedia({demoKey:key},new Map(),links),{image:'',kind:'missing',name:null});
 assert.equal(resolveNexusEditorialMedia({...item,image:'javascript:bad'},new Map(),links).kind,'missing');
});
test('editorial workshop is opt in, preserves demo model and hides illustrations by default',()=>{
 const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8'),scene=read('src/components/NexusExperience.jsx'),store=read('src/components/StoreView.jsx');
 for(const token of ['editorial=false','hidden={editorial&&!showroomOpen}','(!editorial||showroomOpen)&&','editorial?editorialMedia(item)','editorialText.model','resolveNexusEditorialMedia(item,catalogueIndex,cfg.links)'])assert.ok(scene.includes(token),token);
 assert.ok(store.includes('<NexusExperience editorial={editorialFashion}'));assert.ok(scene.includes('luxuryCollectionImage'));
});

test('isolated editorial browser fixtures obey the unchanged production photo URL policy',()=>{
 assert.equal(normalizeNexusImage('https://example.test/editorial-shoes.webp'),'');
 assert.equal(normalizeNexusImage('https://example.com/editorial-shoes.webp'),'https://example.com/editorial-shoes.webp');
 const src=readFileSync(new URL('../tests/browser/editorialStorefrontSmoke.mjs',import.meta.url),'utf8');
 assert.ok(src.includes("const fixtureOrigin='https://example.com'"));
 assert.ok(src.includes("context.route(fixtureOrigin+'/**'"));
 assert.ok(src.includes('normalizeNexusImage(p.image),p.image'));
 assert.ok(src.includes('img.complete&&img.naturalWidth>0'));
 assert.ok(src.includes("'/product/editorial-shoe'"));
});
