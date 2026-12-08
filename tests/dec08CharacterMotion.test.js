import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {performerModelPose} from '../src/utils/mascotPerformerModel.js';
const css=readFileSync(new URL('../src/components/characterPerformer.css',import.meta.url),'utf8');
test('walking, running and sneaking have bounded distinct articulated gaits',()=>{
 for(const action of ['walk','run','sneak']){
  const samples=Array.from({length:49},(_,i)=>performerModelPose('fox',i/16,'wave',action,false,3));
  assert.ok(samples.some(p=>p.step>.1));
  assert.ok(samples.some(p=>p.step<-.1));
  assert.ok(samples.every(p=>Math.abs(p.step)<=.82&&Number.isFinite(p.breath)));
  assert.ok(Math.abs(samples[0].step)<1e-9&&Math.abs(samples.at(-1).step)<1e-9);
  assert.equal(performerModelPose('fox',1,'wave',action,true,3).step,0);
 }
});
test('mobile performers remain clipped, decorative and bounded in size',()=>{
 assert.ok(css.includes('34cqw,112px'));
 assert.ok(css.includes('pointer-events:none!important'));
 assert.ok(css.includes('overflow:hidden!important'));
 assert.ok(css.includes('prefers-reduced-motion:reduce'));
});


test('silent performers face the travel direction and settle at both phase boundaries',()=>{
 for(const action of ['walk','run','sneak']){
  const a=performerModelPose('fox',1.5,'wave',action,false,3,1);
  const b=performerModelPose('fox',1.5,'wave',action,false,3,-1);
  assert.ok(a.yaw>0&&b.yaw<0);
  assert.equal(a.yaw,-b.yaw);assert.equal(a.lean,-b.lean);
  assert.equal(a.locomotion,true);assert.equal(a.wave,0);
  for(const t of [0,3,6]){
   const pose=performerModelPose('fox',t,'wave',action,false,3);
   assert.ok(Math.abs(pose.yaw)<1e-9&&Math.abs(pose.lift)<1e-9);
  }
 }
});
test('ULTRA mobile stage and modal protection stay decorative, and WebGL is phase bounded',()=>{
 assert.ok(css.includes('38cqw,126px'));
 assert.ok(css.includes('.gs-checkout-dialog,.gs-commerce-dialog--account'));
 const renderer=readFileSync(new URL('../src/components/FlagshipFox3D.jsx',import.meta.url),'utf8');
 const mascot=readFileSync(new URL('../src/components/CharacterMascot.jsx',import.meta.url),'utf8');
 assert.ok(renderer.includes('motion.matches,performerDuration,performerDirection'));
 assert.ok(renderer.includes('elapsed<PREMIUM_MASCOT_MOTION_SECONDS&&(!performerAction||elapsed<Math.max(.75,Number(performerDuration)||3))'));
 assert.ok(mascot.includes('performerDirection={(settings.side'));
});
