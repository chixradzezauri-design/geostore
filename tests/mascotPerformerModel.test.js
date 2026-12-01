import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {drawPerformerPlush,performerModelPose} from '../src/utils/mascotPerformerModel.js';
import {sphereMesh} from '../src/utils/mascot3DGeometry.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('original festive plush uses bounded 3D mesh pieces, paws, face and clothes',()=>{
 for(const id of ['santa','fox'])for(const emotion of ['happy','wink','surprise'])for(const action of ['rope','walk','dance']){
  const parts=[];drawPerformerPlush(id,(...args)=>parts.push(args),[.78,.09,.15],performerModelPose(id,.8,'wave',action),{emotion,season:'winter'});
  assert.ok(parts.length>=40&&parts.length<=80);
  for(const [c,s,tint,tilt,gloss,fur] of parts){
   assert.ok([...c,...s,...tint,tilt,gloss,fur].every(Number.isFinite));
   assert.ok(c.every(v=>Math.abs(v)<=2.2));
   assert.ok(s.every(v=>v>0&&v<=1));
   assert.ok(tint.every(v=>v>=0&&v<=1));
  }
 }
 const mesh=sphereMesh(24,32);assert.equal(mesh.positions.length,25*33*3);assert.ok(mesh.indices.every(i=>i<25*33));
});
test('rope fixes the grip pose, with reduced motion respected and ordinary greeting rendering unchanged',()=>{
 const grip=performerModelPose('santa',.9,'wave','rope');assert.equal(grip.grip,true);assert.equal(grip.yaw,0);
 const reduced=performerModelPose('fox',.9,'wave','rope',true);
 assert.ok(Object.entries(reduced).filter(([key])=>key!=='grip').every(([,value])=>value===0));
 const render=read('src/components/FlagshipFox3D.jsx');
 assert.ok(render.includes('performerAction?sphereMesh(24,32):sphereMesh()'));
 assert.ok(render.includes('Math.min(384,Math.max(96'));
 assert.ok(render.includes('Math.min(256,Math.max(64'));
 assert.ok(render.includes("performerAction&&['fox','santa'].includes(characterId)"));
 assert.ok(read('src/components/CharacterMascot.jsx').includes('performerAction={step.action}'));
});
