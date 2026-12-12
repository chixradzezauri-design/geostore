import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {buildNexusMesh,projectNexusMesh,normalizeNexusAngle} from '../src/utils/nexusMesh.js';
import {NEXUS_DEMO_ITEMS} from '../src/utils/nexusDemoData.js';
test('all 108 demo pieces resolve bounded nonflat geometry with finite projection at every angle',()=>{
 for(const item of NEXUS_DEMO_ITEMS){
  const mesh=buildNexusMesh(item.slot,item.artwork);
  assert.ok(mesh.length>5&&mesh.length<400,item.demoKey);
  assert.ok(new Set(mesh.flatMap(f=>f.vertices.map(v=>v[2]))).size>1);
  for(const angle of [0,45,90,180,270,359]){
   const faces=projectNexusMesh(mesh,{...item,variant:item.artwork,angle});
   assert.equal(faces.length,mesh.length);
   for(const f of faces){assert.ok(Number.isFinite(f.depth));assert.match(f.fill,/^#[a-f0-9]{6}$/);assert.doesNotMatch(f.points,/NaN|Infinity/);}
  }
 }
});
test('rotation changes geometry and returns to initial position after full turn',()=>{
 const mesh=buildNexusMesh('shoes','trainer'),options={slot:'shoes',variant:'trainer',color:'#8899aa'};
 const front=projectNexusMesh(mesh,{...options,angle:0});
 assert.notDeepEqual(projectNexusMesh(mesh,{...options,angle:90}),front);
 assert.deepEqual(projectNexusMesh(mesh,{...options,angle:360}),front);
 assert.equal(normalizeNexusAngle(-30),330);assert.equal(normalizeNexusAngle(NaN),0);
 assert.deepEqual(buildNexusMesh('unknown','x'),[]);
});
test('model renderer is opt-in, isolated and unloaded in lightweight mode',()=>{
 const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
 const scene=read('src/components/NexusExperience.jsx'),viewer=read('src/components/NexusModelViewer.jsx'),mesh=read('src/utils/nexusMesh.js');
 assert.ok(scene.includes("React.lazy(()=>import('./NexusModelViewer.jsx'))"));
 assert.ok(scene.includes('model&&!light?<React.Suspense'));
 assert.ok(viewer.includes('data-nexus-mesh-faces="true"'));
 assert.doesNotMatch(viewer+mesh,/requestAnimationFrame|setInterval|WebGLRenderingContext|fetch\(/);
 assert.ok(read('tests/browser/adminWorkspaceSmoke.mjs').includes('Light mode releases model renderer'));
});
