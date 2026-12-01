import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {normalizeCharacterSettings} from '../src/utils/characterStudio.js';
import {buildPerformerSequence,performerPhaseDuration} from '../src/utils/characterPerformer.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('silent mode is the default, existing opt-out and enable guards remain',()=>{
 assert.equal(normalizeCharacterSettings({enabled:true}).presentation,'performer');
 assert.equal(normalizeCharacterSettings({presentation:'greeting'}).presentation,'greeting');
 assert.equal(normalizeCharacterSettings({presentation:'invalid'}).presentation,'performer');
 assert.equal(normalizeCharacterSettings({}).enabled,false);
});
test('bounded rotating routines include rope, walk, jumps and varied gestures',()=>{
 const actions=new Set(Array.from({length:5},(_,i)=>buildPerformerSequence('run-wave',i)).flat().map(x=>x.action));
 for(const action of ['rope','walk','jump','bow','peek','sneak','dance','wave','slide','spin','look','swing','run','stumble','flip','sit'])assert.ok(actions.has(action),action);
 for(const duration of [-5,3,6,12,999])assert.ok(performerPhaseDuration(duration)>=.75&&performerPhaseDuration(duration)<=3);
});
test('performer renders no interactive text or controls, with existing 3D and fallback',()=>{
 const jsx=read('src/components/CharacterMascot.jsx');
 const block=jsx.slice(jsx.indexOf('export function CharacterPerformance'),jsx.indexOf('// Contextual characters'));
 assert.ok(block.includes('aria-hidden="true"'));
 assert.ok(block.includes('FlagshipFox3D'));
 assert.ok(block.includes('CharacterArt'));
 assert.ok(!block.includes('<button'));
 assert.ok(!block.includes('gs-character-bubble'));
 assert.ok(read('src/components/characterPerformer.css').includes('pointer-events:none!important'));
 assert.ok(read('src/components/characterPerformer.css').includes('prefers-reduced-motion:reduce'));
});

test('consecutive phases share travel positions, with bounded exit and five rotating routines',()=>{
 for(const i of [0,1,2,3,4,5,Infinity,-2]){
  const steps=buildPerformerSequence('run-wave',i);
  assert.equal(steps.length,4);assert.equal(steps[0].from,0);assert.equal(steps[0].first,true);assert.equal(steps.at(-1).last,true);
  steps.forEach((step,j)=>{assert.ok(step.from>=0&&step.to<=1);if(j)assert.equal(step.from,steps[j-1].to);});
 }
 const css=read('src/components/characterPerformer.css');
 for(const token of ['gs-performer-travel','gs-performer-exit','gs-performer-swing','gs-performer-stumble','gs-performer-flip','translate:none!important'])assert.ok(css.includes(token));
});
