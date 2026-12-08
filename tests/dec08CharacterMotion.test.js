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
