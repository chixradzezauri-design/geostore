import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {parseNexusGlb,inspectNexusImageBudget} from '../src/utils/nexusGlb.js';
import {getNexusAuthoredAsset,getNexusAssetQuality,nexusAssetQualityLabel} from '../src/utils/nexusAuthoredAssets.js';
import {NEXUS_DEMO_ITEMS} from '../src/utils/nexusDemoData.js';
test('travel backpack retains original licensed bytes and is accurately described as stylized',()=>{
 const key='nexus-demo:travel:bag',a=getNexusAuthoredAsset(key),item=NEXUS_DEMO_ITEMS.find(i=>i.demoKey===key),raw=readFileSync(new URL('../public/nexus-models/quaternius-backpack-v1.glb',import.meta.url));
 assert.equal(raw.length,76304);assert.equal(createHash('sha1').update('blob '+raw.length+String.fromCharCode(0)).update(raw).digest('hex'),'7a755f572b28448071c2d9fecf50383e26d7aeb9');
 const batches=parseNexusGlb(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength));assert.equal(batches.length,3);assert.equal(batches.reduce((n,b)=>n+b.vertices.length/39,0),3960);assert.equal(inspectNexusImageBudget(batches).pixels,0);assert.ok(batches.every(b=>b.vertices.every(Number.isFinite)));assert.equal(a.license,'CC0 1.0');assert.equal(item.model,a.path);assert.equal(item.demoOnly,true);assert.equal(getNexusAssetQuality(item),'authored-stylized');for(const lang of ['ka','en','ru'])assert.notEqual(nexusAssetQualityLabel('authored-stylized',lang),nexusAssetQualityLabel('authored',lang));
});
