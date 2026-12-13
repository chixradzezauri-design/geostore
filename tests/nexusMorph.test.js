import test from 'node:test';
import assert from 'node:assert/strict';
import {createNexusMorph,nexusMorphReducer as reduce,resolveNexusMorph,nexusAlternatives} from '../src/utils/nexusMorph.js';
import {NEXUS_STYLES,NEXUS_SLOTS} from '../src/utils/nexusStudio.js';
const item=(s,slot)=>resolveNexusMorph(s.present).items.find(x=>x.slot===slot);
test('multiple pinned pieces keep exact identities across all six styles',()=>{
 let s=createNexusMorph('classic');const shoe=item(s,'shoes'),bag=item(s,'bag');
 s=reduce(s,{type:'togglePin',slot:'shoes'});s=reduce(s,{type:'togglePin',slot:'bag'});
 for(const style of NEXUS_STYLES){s=reduce(s,{type:'shift',style});assert.equal(item(s,'shoes'),shoe);assert.equal(item(s,'bag'),bag);assert.equal(item(s,'top').demoKey,'nexus-demo:'+style+':top');}
 assert.equal(s.present.pins.length,2);
});
test('alternatives cannot replace locked or mismatched slots or introduce foreign identities',()=>{
 let s=createNexusMorph('classic');const alt=nexusAlternatives('shoes')[1];
 for(const slot of NEXUS_SLOTS)assert.equal(nexusAlternatives(slot).length,6);
 assert.deepEqual(nexusAlternatives('__proto__'),[]);
 for(const a of [{type:'replace',slot:'top',key:alt.demoKey},{type:'replace',slot:'shoes',key:'live-product'},{type:'shift',style:'unknown'},{type:'togglePin',slot:'__proto__'}])assert.equal(reduce(s,a),s);
 s=reduce(s,{type:'replace',slot:'shoes',key:alt.demoKey});assert.equal(item(s,'shoes'),alt);
 s=reduce(s,{type:'togglePin',slot:'shoes'});assert.equal(reduce(s,{type:'replace',slot:'shoes',key:nexusAlternatives('shoes')[0].demoKey}),s);
 s=reduce(s,{type:'releaseAll'});assert.equal(item(s,'shoes'),alt);
 s=reduce(s,{type:'shift',style:'travel'});assert.equal(item(s,'shoes').demoKey,'nexus-demo:travel:shoes');
});
test('undo redo restore the exact prior outfit and new edits invalidate redo',()=>{
 const start=createNexusMorph('classic');let s=reduce(start,{type:'togglePin',slot:'outer'});const pinned=s.present;
 s=reduce(s,{type:'shift',style:'luxury'});const shifted=s.present;
 s=reduce(s,{type:'undo'});assert.equal(s.present,pinned);
 s=reduce(s,{type:'redo'});assert.equal(s.present,shifted);
 s=reduce(s,{type:'undo'});s=reduce(s,{type:'togglePin',slot:'top'});assert.equal(s.future.length,0);
 assert.deepEqual(start.present,{style:'classic',audience:'men',choices:{},pins:[]});
});
test('history remains bounded and resets remove all pins and overrides',()=>{
 let s=createNexusMorph('street');for(let i=0;i<100;i++)s=reduce(s,{type:'togglePin',slot:'top'});assert.equal(s.past.length,24);
 s=reduce(s,{type:'replace',slot:'top',key:nexusAlternatives('top')[0].demoKey});s=reduce(s,{type:'togglePin',slot:'top'});
 s=reduce(s,{type:'resetLook'});assert.deepEqual(s.present,{style:'street',audience:'men',choices:{},pins:[]});
 s=reduce(s,{type:'resetAll',style:'travel'});assert.deepEqual(s.present,{style:'travel',audience:'men',choices:{},pins:[]});
});
