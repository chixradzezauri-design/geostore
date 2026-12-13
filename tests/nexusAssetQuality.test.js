import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createNexusAuthoredModels} from '../scripts/prepareNexusAssets.mjs';
import {createNexusSunglasses} from '../scripts/prepareNexusSunglasses.mjs';
import {NEXUS_AUTHORED_ASSETS,getNexusAssetQuality,nexusAssetQualityLabel} from '../src/utils/nexusAuthoredAssets.js';
import {NEXUS_DEMO_ITEMS} from '../src/utils/nexusDemoData.js';
import {parseNexusGlb,inspectNexusImageBudget,NEXUS_GLB_MAX_BYTES} from '../src/utils/nexusGlb.js';
test('all registered models pass one bounded integrity and provenance gate',()=>{
 const generated=new Map([...createNexusAuthoredModels(),createNexusSunglasses()].map(({filename,glb})=>[filename,glb]));
 for(const [key,asset] of Object.entries(NEXUS_AUTHORED_ASSETS)){
  const item=NEXUS_DEMO_ITEMS.find(x=>x.demoKey===key);
  assert.ok(item&&item.demoOnly&&item.model===asset.path,key);
  assert.ok(asset.credit&&asset.source.startsWith('https://github.com/')&&asset.licenseUrl.startsWith('https://creativecommons.org/'),key);
  assert.ok(['CC BY 4.0','CC0 1.0'].includes(asset.license));
  const name=asset.path.split('/').at(-1),glb=generated.get(name)||readFileSync(new URL('../public/nexus-models/'+name,import.meta.url));
  assert.ok(glb.length<=NEXUS_GLB_MAX_BYTES,key);
  const batches=parseNexusGlb(glb.buffer.slice(glb.byteOffset,glb.byteOffset+glb.byteLength));
  assert.equal(batches.reduce((n,b)=>n+b.vertices.length/39,0),asset.triangles,key);
  assert.ok(inspectNexusImageBudget(batches).pixels<=8388608,key);
  assert.equal(getNexusAssetQuality(item),asset.kind==='stylized-bag'?'authored-stylized':asset.kind==='garment'?'adapted-cc0':'authored');
 }
 assert.equal(NEXUS_DEMO_ITEMS.length,108);
});
test('quality labels cannot be inferred from a custom model path or inherited key',()=>{
 const item=NEXUS_DEMO_ITEMS.find(x=>x.demoKey==='nexus-demo:classic:shoes');
 assert.equal(getNexusAssetQuality(item),'authored');
 assert.equal(getNexusAssetQuality({...item,model:'/nexus-models/other.glb'}),'custom-unreviewed');
 assert.equal(getNexusAssetQuality({...item,model:''}),'procedural');
 assert.equal(getNexusAssetQuality({demoKey:'__proto__',model:'/nexus-models/other.glb'}),'custom-unreviewed');
 for(const lang of ['ka','en','ru'])assert.notEqual(nexusAssetQualityLabel('authored',lang),nexusAssetQualityLabel('procedural',lang));
});
test('preflight rejects oversize texture and aggregate memory before decoding',()=>{
 const image=(w,h)=>{const bytes=new Uint8Array(24),d=new DataView(bytes.buffer);d.setUint32(0,0x89504e47);d.setUint32(4,0x0d0a1a0a);d.setUint32(8,13);d.setUint32(12,0x49484452);d.setUint32(16,w);d.setUint32(20,h);return {mime:'image/png',bytes};};
 const a=image(2048,2048),b=image(2048,2048),c=image(1,1);
 assert.deepEqual(inspectNexusImageBudget([{texture:a,normalTexture:a},{texture:b}]),{images:2,pixels:8388608});
 assert.throws(()=>inspectNexusImageBudget([{texture:a,normalTexture:b,metalRoughTexture:c}]));
 assert.throws(()=>inspectNexusImageBudget([{texture:image(4096,1)}]));
});
