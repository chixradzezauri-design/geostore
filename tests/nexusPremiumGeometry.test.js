import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {NEXUS_DEMO_ITEMS} from '../src/utils/nexusDemoData.js';
import {buildNexusPremiumGeometry} from '../src/utils/nexusPremiumGeometry.js';
test('all demo variants have finite rounded triangle surfaces and bounded GPU buffers',()=>{
 const variants={classic:['blazer','shirt','tailored','sneaker','satchel','watch'],street:['bomber','hoodie','cargo','sneaker','crossbody','cap'],travel:['jacket','striped','chinos','trainer','backpack','glasses'],minimal:['coat','tee','tailored','loafer','tote','bracelet'],sport:['track','tee','joggers','trainer','gym','cap'],luxury:['blazer','polo','denim','loafer','satchel','watch']},slots=['outer','top','bottom','shoes','bag','accessory'];
 for(const item of NEXUS_DEMO_ITEMS){
  const variant=item.artwork||variants[item.style][slots.indexOf(item.slot)];
  const g=buildNexusPremiumGeometry(item.slot,variant,item.color);
  assert.ok(g instanceof Float32Array);assert.ok(g.length>1000&&g.length<1200000,item.demoKey+' '+g.length);assert.equal(g.length%33,0);
  let minZ=Infinity,maxZ=-Infinity;
  for(let i=0;i<g.length;i+=11){for(let j=0;j<11;j++)assert.ok(Number.isFinite(g[i+j]));minZ=Math.min(minZ,g[i+2]);maxZ=Math.max(maxZ,g[i+2]);const n=Math.hypot(g[i+3],g[i+4],g[i+5]);assert.ok(n>.95&&n<1.05,item.demoKey);for(let j=6;j<11;j++)assert.ok(g[i+j]>=0&&g[i+j]<=1);}
  assert.ok(maxZ-minZ>.12);
 }
 assert.equal(buildNexusPremiumGeometry('unknown','unknown','#aaa').length,0);
});
test('material and rounded detail variants differ',()=>{
 const a=buildNexusPremiumGeometry('shoes','trainer','#b9a996'),b=buildNexusPremiumGeometry('shoes','loafer','#b9a996');
 assert.notEqual(a.length,b.length);
 assert.notDeepEqual(buildNexusPremiumGeometry('bag','backpack','#526677'),buildNexusPremiumGeometry('bag','tote','#526677'));
});
test('GPU enhancement is optional, uses a depth buffer and cleans up on exit',()=>{
 const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
 const gpu=read('src/utils/nexusGpuRenderer.js'),canvas=read('src/components/NexusPremiumCanvas.jsx'),viewer=read('src/components/NexusModelViewer.jsx');
 assert.ok(gpu.includes('gl.enable(gl.DEPTH_TEST)'));assert.ok(gpu.includes('gl.deleteBuffer(buffer)'));assert.ok(gpu.includes("getContext('webgl'"));
 assert.ok(canvas.includes('webglcontextlost'));assert.ok(canvas.includes('observer?.disconnect()'));assert.ok(viewer.includes('gpuReady?"gpu":"svg"'));assert.ok(viewer.includes('data-nexus-mesh-faces="true"'));
 assert.doesNotMatch(gpu+canvas,/requestAnimationFrame|setInterval|fetch\(/);
});
