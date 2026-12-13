import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createNexusSurfaceMap,NEXUS_SURFACE_SIZE,addNexusTangents} from '../src/utils/nexusSurfaceMaps.js';
import {nexusImageDimensions} from '../src/utils/nexusGlb.js';
test('original surface map has four distinct deterministic material channels',()=>{
 const a=createNexusSurfaceMap();assert.equal(a.length,NEXUS_SURFACE_SIZE**2*4);assert.deepEqual(a,createNexusSurfaceMap());
 for(let c=0;c<4;c++){const values=a.filter((_,i)=>i%4===c);assert.ok(new Set(values).size>20);}
 assert.notDeepEqual(a.filter((_,i)=>i%4===0),a.filter((_,i)=>i%4===1));
});
test('normal map tangents preserve geometry, unit direction and reject degenerate UVs',()=>{
 const v=new Float32Array(39);for(let i=0;i<3;i++){const pos=[[0,0,0],[1,0,0],[0,1,0]][i];v.set([...pos,0,0,1,1,1,1,.5,0,pos[0],pos[1]],i*13);}
 const t=addNexusTangents(v);assert.equal(t.length,51);assert.deepEqual(Array.from(t.slice(13,17)),[1,0,0,1]);
 for(let i=0;i<3;i++){v[i*13+11]=0;v[i*13+12]=0;}assert.equal(addNexusTangents(v)[16],0);
});
test('compressed dimensions checked before image decoding',()=>{
 const p=new Uint8Array(24),d=new DataView(p.buffer);d.setUint32(0,0x89504e47);d.setUint32(4,0x0d0a1a0a);d.setUint32(8,13);d.setUint32(12,0x49484452);d.setUint32(16,2048);d.setUint32(20,1024);
 assert.deepEqual(nexusImageDimensions({mime:'image/png',bytes:p}),[2048,1024]);assert.throws(()=>nexusImageDimensions({mime:'image/jpeg',bytes:p}));
 const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
 const loader=read('src/utils/nexusGlb.js'),gpu=read('src/utils/nexusGpuRenderer.js');assert.ok(loader.indexOf('nexusImageDimensions(image)')<loader.indexOf('await createImageBitmap'));assert.ok(loader.includes('8388608'));assert.ok(gpu.includes('uNormalMap'));assert.ok(gpu.includes('uMetalRoughMap'));assert.ok(gpu.includes('studioLight('));assert.ok(gpu.includes('gl.deleteTexture(texture)'));
});
