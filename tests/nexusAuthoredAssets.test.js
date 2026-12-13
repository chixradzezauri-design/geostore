import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createNexusAuthoredModels,readSource} from '../scripts/prepareNexusAssets.mjs';
import {NEXUS_AUTHORED_ASSETS} from '../src/utils/nexusAuthoredAssets.js';
import {NEXUS_DEMO_ITEMS} from '../src/utils/nexusDemoData.js';
import {nexusDisplayPiece} from '../src/utils/nexusStudio.js';
import {parseNexusGlb,nexusImageDimensions} from '../src/utils/nexusGlb.js';
test('licensed source bytes are vendored and produce three genuine textured GLB colorways',()=>{
 assert.equal(readSource().length,7833592);
 const models=createNexusAuthoredModels();assert.equal(models.length,3);assert.equal(Object.keys(NEXUS_AUTHORED_ASSETS).length,14);
 for(const {style,filename,glb} of models){
  const key='nexus-demo:'+style+':shoes',asset=NEXUS_AUTHORED_ASSETS[key];assert.equal(asset.path,'/nexus-models/'+filename);
  const batches=parseNexusGlb(glb.buffer.slice(glb.byteOffset,glb.byteOffset+glb.byteLength));
  assert.equal(batches.length,1);assert.equal(batches[0].vertices.length/39,22700);
  assert.deepEqual(nexusImageDimensions(batches[0].texture),[2048,2048]);assert.deepEqual(nexusImageDimensions(batches[0].normalTexture),[2048,2048]);
  const item=NEXUS_DEMO_ITEMS.find(i=>i.demoKey===key);assert.equal(item.model,asset.path);assert.equal(item.demoOnly,true);assert.equal(asset.license,'CC BY 4.0');
  assert.equal(nexusDisplayPiece(item,{pieces:{[key]:{color:'#123456'}}}).model,asset.path);
 }
});
test('authored asset attribution and offline build step are retained',()=>{
 const viewer=readFileSync(new URL('../src/components/NexusModelViewer.jsx',import.meta.url),'utf8'),pkg=JSON.parse(readFileSync(new URL('../package.json',import.meta.url),'utf8'));
 assert.ok(viewer.includes('credit.licenseUrl'));assert.ok(viewer.includes('credit.source'));assert.ok(pkg.scripts.build.includes('prepareNexusAssets.mjs'));
 assert.equal(NEXUS_DEMO_ITEMS.filter(i=>i.model).length,14);assert.equal(NEXUS_DEMO_ITEMS.length,108);
});
