import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeCharacterSettings,canDisplayCharacter,characterDisplayReason,getCharacterScenario} from '../src/utils/characterStudio.js';
import {normalizePerformerSettings,resolvePerformerSettings,buildPerformerSequence,PERFORMER_ACTION_IDS} from '../src/utils/characterPerformer.js';
test('performer configuration survives normalized storefront settings, bounds sizes and filters unknown character IDs',()=>{
 const raw={enabled:true,mobile:false,performer:{desktopSize:900,mobileSize:2,routine:'swing',actions:['rope','jump','__proto__','rope'],travel:false,characters:{santa:{routine:'comedy',mobileSize:150,desktopSize:null},bad:{routine:'rope'}}}};
 const s=normalizeCharacterSettings(raw);assert.equal(s.enabled,true);assert.equal(s.mobile,false);
 assert.equal(s.performer.desktopSize,240);assert.equal(s.performer.mobileSize,96);
 assert.deepEqual(s.performer.actions,['rope','jump']);assert.deepEqual(Object.keys(s.performer.characters),['santa']);
 assert.deepEqual(normalizeCharacterSettings(JSON.parse(JSON.stringify(s))),s);
 const santa=resolvePerformerSettings(s.performer,'santa');assert.equal(santa.routine,'comedy');assert.equal(santa.mobileSize,150);assert.equal(santa.desktopSize,240);
 assert.equal(resolvePerformerSettings(s.performer,'fox').routine,'swing');
});
test('all routines respect selected actions and disabled horizontal travel, never yield empty phases',()=>{
 for(const routine of ['auto','rope','comedy','dance','acrobat','swing'])for(const id of PERFORMER_ACTION_IDS){
  const seq=buildPerformerSequence('jump',7,{routine,actions:[id],travel:false});
  assert.equal(seq.length,4);assert.ok(seq.every(s=>s.action===id&&s.from===0&&s.to===0));
 }
 assert.equal(normalizePerformerSettings({actions:[]}).actions.length,16);
 assert.equal(buildPerformerSequence('jump',0,{routine:'swing'})[0].action,'swing');
});

test('context-only mode preserves in-flow helpers without automatic performances or animated reactions',()=>{
 const scenarios=Object.fromEntries(['flash','cart','wishlist','product','searchEmpty','cartAdded','wishlistAdded'].map(key=>[key,{enabled:true}]));
 for(const presentation of ['performer','greeting']){
  const s=normalizeCharacterSettings({enabled:true,presentation,floatingEnabled:false,pages:'catalogue',scenarios});
  assert.equal(normalizeCharacterSettings(JSON.parse(JSON.stringify(s))).floatingEnabled,false);
  for(const mobile of [true,false]){
   for(const route of ['home','category'])assert.equal(canDisplayCharacter(s,{route,mobile}),false);
   for(const key of ['flash','cart','wishlist','product','searchEmpty'])assert.ok(getCharacterScenario(s,key,{mobile,eligible:true}),key);
   for(const key of ['cartAdded','wishlistAdded'])assert.equal(getCharacterScenario(s,key,{mobile,eligible:true}),null);
  }
  assert.equal(characterDisplayReason(s),'context-only');
  assert.equal(canDisplayCharacter({...s,floatingEnabled:true},{route:'home'}),true);
  assert.equal(getCharacterScenario({...s,enabled:false},'wishlist',{eligible:true}),null);
 }
 assert.equal(normalizeCharacterSettings({enabled:true}).floatingEnabled,true,'Existing configurations keep their current behavior');
});
