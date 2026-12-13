import test from 'node:test';
import assert from 'node:assert/strict';
import {NEXUS_AUDIENCES,NEXUS_DEMO_ITEMS,NEXUS_COLLECTION_LOOKS,getNexusDemoLook} from '../src/utils/nexusDemoData.js';
import {NEXUS_STYLES,NEXUS_SLOTS} from '../src/utils/nexusStudio.js';
import {createNexusMorph,nexusMorphReducer as reduce,resolveNexusMorph,nexusAlternatives} from '../src/utils/nexusMorph.js';
test('18 complete looks and 108 isolated items, 36 per audience',()=>{
 assert.equal(NEXUS_COLLECTION_LOOKS.length,18);
 for(const audience of NEXUS_AUDIENCES){
  assert.equal(NEXUS_DEMO_ITEMS.filter(x=>x.audience===audience).length,36);
  for(const style of NEXUS_STYLES){
   const {look,items}=getNexusDemoLook(style,null,audience);
   assert.equal(look.audience,audience);assert.deepEqual(items.map(x=>x.slot),NEXUS_SLOTS);
   for(const item of items){assert.equal(item.audience,audience);assert.equal(item.style,style);assert.equal(item.demoOnly,true);assert.ok(Object.isFrozen(item));for(const lang of ['ka','en','ru'])assert.ok(item.label[lang]);assert.match(item.color,/^#[0-9a-f]{6}$/i);}
  }
  for(const slot of NEXUS_SLOTS){const options=nexusAlternatives(slot,audience);assert.equal(options.length,6);assert.ok(options.every(x=>x.audience===audience&&x.slot===slot));}
 }
});
test('audience switch clears pins and overrides atomically and undo restores prior exact selection',()=>{
 let s=createNexusMorph('classic','women');const alt=nexusAlternatives('shoes','women')[1];
 s=reduce(s,{type:'replace',slot:'shoes',key:alt.demoKey});s=reduce(s,{type:'togglePin',slot:'shoes'});
 const original=s.present;s=reduce(s,{type:'audience',audience:'kids'});
 assert.deepEqual(s.present,{style:'classic',audience:'kids',choices:{},pins:[]});
 assert.ok(resolveNexusMorph(s.present).items.every(x=>x.audience==='kids'));
 assert.equal(reduce(s,{type:'replace',slot:'shoes',key:alt.demoKey}),s);
 assert.equal(reduce(s,{type:'audience',audience:'unknown'}),s);
 s=reduce(s,{type:'undo'});assert.equal(s.present,original);
 assert.equal(resolveNexusMorph(s.present).items.find(x=>x.slot==='shoes'),alt);
});
test('pins stay within the selected audience during style shift and legacy anchors cannot leak across groups',()=>{
 let s=createNexusMorph('street','kids');const shoe=resolveNexusMorph(s.present).items.find(x=>x.slot==='shoes');
 s=reduce(s,{type:'togglePin',slot:'shoes'});s=reduce(s,{type:'shift',style:'luxury'});
 assert.equal(resolveNexusMorph(s.present).items.find(x=>x.slot==='shoes'),shoe);
 const mixed=getNexusDemoLook('street',shoe.demoKey,'women');
 assert.ok(mixed.items.every(x=>x.audience==='women'));
});
