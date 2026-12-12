import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {parseNexusGlb,inspectNexusImageBudget} from '../src/utils/nexusGlb.js';
import {getNexusAuthoredAsset} from '../src/utils/nexusAuthoredAssets.js';
import {NEXUS_DEMO_ITEMS} from '../src/utils/nexusDemoData.js';
test('adapted chronograph passes integrity, geometry, licensing and demo assignment checks',()=>{
 const file=readFileSync(new URL('../public/nexus-models/chadwick-chronograph-gold-v1.glb',import.meta.url));
 assert.equal(createHash('sha1').update('blob '+file.length+String.fromCharCode(0)).update(file).digest('hex'),'f1ef7d14b963e57ea850a85c059300364e6d25c9');
 const b=parseNexusGlb(file.buffer.slice(file.byteOffset,file.byteOffset+file.byteLength));
 assert.equal(b.reduce((n,x)=>n+x.vertices.length/39,0),59696);
 assert.ok(b.every(x=>x.vertices.every(Number.isFinite)));assert.deepEqual(inspectNexusImageBudget(b),{images:0,pixels:0});
 const item=NEXUS_DEMO_ITEMS.find(x=>x.demoKey==='nexus-demo:luxury:accessory'),asset=getNexusAuthoredAsset(item.demoKey);
 assert.equal(item.label.en,'Gold-tone chronograph');assert.equal(item.model,asset.path);assert.equal(item.demoOnly,true);assert.equal(asset.license,'CC BY 4.0');
});
