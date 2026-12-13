import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeNexusModel,normalizeNexusPieceOverride} from '../src/utils/nexusStudio.js';
import {parseNexusGlb,NEXUS_GLB_MAX_BYTES} from '../src/utils/nexusGlb.js';
function fixture(change=()=>{}){
 const bin=new Float32Array([0,0,0,1,0,0,0,1,0,0,0,1,0,0,1,0,0,1]);
 const json={asset:{version:'2.0'},buffers:[{byteLength:bin.byteLength}],bufferViews:[{buffer:0,byteOffset:0,byteLength:36},{buffer:0,byteOffset:36,byteLength:36}],accessors:[{bufferView:0,componentType:5126,count:3,type:'VEC3'},{bufferView:1,componentType:5126,count:3,type:'VEC3'}],meshes:[{primitives:[{attributes:{POSITION:0,NORMAL:1}}]}],nodes:[{mesh:0}],scenes:[{nodes:[0]}],scene:0};
 change(json);
 const bytes=new TextEncoder().encode(JSON.stringify(json)),size=Math.ceil(bytes.length/4)*4,out=new Uint8Array(12+8+size+8+bin.byteLength),d=new DataView(out.buffer);
 d.setUint32(0,0x46546c67,true);d.setUint32(4,2,true);d.setUint32(8,out.length,true);d.setUint32(12,size,true);d.setUint32(16,0x4e4f534a,true);out.fill(32,20,20+size);out.set(bytes,20);d.setUint32(20+size,bin.byteLength,true);d.setUint32(24+size,0x004e4942,true);out.set(new Uint8Array(bin.buffer),28+size);return out.buffer;
}
test('only reviewed same-origin model paths may enter public configuration',()=>{
 assert.equal(normalizeNexusModel('/nexus-models/shoe-v1.glb'),'/nexus-models/shoe-v1.glb');
 for(const s of ['https://example.org/a.glb','//example.org/a.glb','/nexus-models/../a.glb','/nexus-models/a.glb?x=1','/nexus-models/%2e.glb','/nexus-models/a.gltf'])assert.equal(normalizeNexusModel(s),'');
 assert.deepEqual(normalizeNexusPieceOverride({model:'/nexus-models/a.glb'}),{model:'/nexus-models/a.glb'});
});
test('bounded static GLB parses triangle geometry and normalizes model size',()=>{
 const [batch]=parseNexusGlb(fixture());assert.equal(batch.vertices.length,39);assert.equal(batch.texture,null);assert.ok(batch.vertices.every(Number.isFinite));assert.ok(Math.abs(batch.vertices[0]+.925)<.0001);
});
test('reject external buffers, extensions, node transforms, invalid offsets and oversized files',()=>{
 for(const mutate of [j=>{j.buffers[0].uri='https://example.org/x';},j=>{j.extensionsUsed=['KHR_draco_mesh_compression'];},j=>{j.nodes[0].translation=[1,2,3];},j=>{j.accessors[0].byteOffset=999;},j=>{j.accessors[0].count=999999;},j=>{j.meshes[0].primitives[0].mode=1;}])assert.throws(()=>parseNexusGlb(fixture(mutate)));
 assert.throws(()=>parseNexusGlb(new ArrayBuffer(NEXUS_GLB_MAX_BYTES+1)));
});
