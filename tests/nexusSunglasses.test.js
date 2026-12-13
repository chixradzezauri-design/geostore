import test from 'node:test';
import assert from 'node:assert/strict';
import {createNexusSunglasses} from '../scripts/prepareNexusSunglasses.mjs';
import {parseNexusGlb} from '../src/utils/nexusGlb.js';
import {NEXUS_DEMO_ITEMS} from '../src/utils/nexusDemoData.js';
import {getNexusAuthoredAsset} from '../src/utils/nexusAuthoredAssets.js';
test('authored sunglasses preserve geometry and exclude logos and unsupported optical extensions',()=>{
 const {filename,glb}=createNexusSunglasses(),size=glb.readUInt32LE(12),j=JSON.parse(glb.subarray(20,20+size).toString('utf8'));
 assert.equal(j.meshes[0].primitives.length,8);assert.equal(j.nodes.length,1);assert.equal(j.images,undefined);assert.equal(j.textures,undefined);assert.equal(j.extensionsUsed,undefined);
 assert.ok(j.materials.every(m=>m.alphaMode==='OPAQUE'&&!m.extensions&&!m.pbrMetallicRoughness.baseColorTexture));
 const batches=parseNexusGlb(glb.buffer.slice(glb.byteOffset,glb.byteOffset+glb.byteLength));assert.equal(batches.reduce((n,b)=>n+b.vertices.length/39,0),13396);
 assert.ok(batches.every(b=>b.vertices.every(Number.isFinite)));assert.ok(glb.length<500000);
 assert.deepEqual(createNexusSunglasses().glb,glb);
 const key='nexus-demo:travel:accessory',asset=getNexusAuthoredAsset(key),item=NEXUS_DEMO_ITEMS.find(i=>i.demoKey===key);
 assert.equal(asset.path,'/nexus-models/'+filename);assert.equal(item.model,asset.path);assert.equal(item.demoOnly,true);assert.equal(asset.license,'CC BY 4.0');assert.match(item.label.en,/Sunglasses/);
});
