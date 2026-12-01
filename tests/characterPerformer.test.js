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
 const actions=new Set(Array.from({length:3},(_,i)=>buildPerformerSequence('run-wave',i)).flat().map(x=>x.action));
 for(const action of ['rope','walk','jump','bow','peek','sneak','dance','wave','slide','spin','look'])assert.ok(actions.has(action),action);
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
