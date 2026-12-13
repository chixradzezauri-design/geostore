import {NEXUS_STYLES,NEXUS_SLOTS} from './nexusStudio.js';
import {NEXUS_DEMO_ITEMS,getNexusDemoLook,NEXUS_AUDIENCES,normalizeNexusAudience} from './nexusDemoData.js';

// The studio works exclusively with frozen demo identities. No prices or stock.
const knownItem=(slot,key,audience)=>NEXUS_DEMO_ITEMS.find(item=>item.audience===normalizeNexusAudience(audience)&&item.slot===slot&&item.demoKey===key);
const baseStyle=style=>NEXUS_STYLES.includes(style)?style:'classic';
const MAX_HISTORY=24;
export function createNexusMorph(style,audience='men'){
 return {present:{style:baseStyle(style),audience:normalizeNexusAudience(audience),choices:{},pins:[]},past:[],future:[]};
}
export function resolveNexusMorph(present){
 const audience=normalizeNexusAudience(present?.audience);
 const {look,items}=getNexusDemoLook(baseStyle(present?.style),null,audience);
 return {look,items:items.map(item=>knownItem(item.slot,present?.choices?.[item.slot],audience)||item)};
}
export function nexusAlternatives(slot,audience='men'){
 return NEXUS_SLOTS.includes(slot)?NEXUS_DEMO_ITEMS.filter(item=>item.slot===slot&&item.audience===normalizeNexusAudience(audience)):[];
}
export function nexusMorphReducer(state,action){
 if(!action||typeof action!=='object')return state;
 if(action.type==='undo'){
  if(!state.past.length)return state;
  return {past:state.past.slice(0,-1),present:state.past[state.past.length-1],future:[state.present,...state.future].slice(0,MAX_HISTORY)};
 }
 if(action.type==='redo'){
  if(!state.future.length)return state;
  return {past:[...state.past,state.present].slice(-MAX_HISTORY),present:state.future[0],future:state.future.slice(1)};
 }
 const current=state.present;
 const {items}=resolveNexusMorph(current);
 let next=current;
 switch(action.type){
 case 'audience': {
  if(!NEXUS_AUDIENCES.includes(action.audience)||action.audience===current.audience)return state;
  next={style:current.style,audience:action.audience,choices:{},pins:[]};break;
 }
 case 'shift': {
  if(!NEXUS_STYLES.includes(action.style)||action.style===current.style)return state;
  const choices=Object.fromEntries(items.filter(item=>current.pins.includes(item.slot)).map(item=>[item.slot,item.demoKey]));
  next={style:action.style,audience:current.audience,choices,pins:[...current.pins]};break;
 }
 case 'togglePin':{
  const item=items.find(row=>row.slot===action.slot);
  if(!item)return state;
  const pins=current.pins.includes(item.slot)?current.pins.filter(slot=>slot!==item.slot):[...current.pins,item.slot];
  next={...current,pins};break;
 }
 case 'replace':{
  const item=knownItem(action.slot,action.key,current.audience);
  if(!item||current.pins.includes(item.slot)||items.find(row=>row.slot===item.slot)?.demoKey===item.demoKey)return state;
  next={...current,choices:{...current.choices,[item.slot]:item.demoKey}};break;
 }
 case 'releaseAll':
  if(!current.pins.length)return state;
  next={...current,pins:[]};break;
 case 'resetLook':{
  if(!current.pins.length&&!Object.keys(current.choices).length)return state;
  next={style:current.style,audience:current.audience,choices:{},pins:[]};break;
 }
 case 'resetAll':
  next=createNexusMorph(action.style,action.audience).present;
  if(next.style===current.style&&next.audience===current.audience&&!current.pins.length&&!Object.keys(current.choices).length)return state;
  break;
 default:return state;
 }
 return {present:next,past:[...state.past,current].slice(-MAX_HISTORY),future:[]};
}
