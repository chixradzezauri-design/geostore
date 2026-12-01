// Presentation-only choreography; no commerce actions or unbounded loops.
const actions=Object.freeze({
 rope:{action:'rope',pose:'wave',emotion:'happy'},
 walk:{action:'walk',pose:'walk-wave',emotion:'happy'},
 jump:{action:'jump',pose:'jump',emotion:'surprise'},
 dance:{action:'dance',pose:'dance',emotion:'wink'},
 peek:{action:'peek',pose:'peek',emotion:'wink'},
 bow:{action:'bow',pose:'bow',emotion:'happy'},
 slide:{action:'slide',pose:'slide',emotion:'happy'},
 spin:{action:'spin',pose:'celebrate',emotion:'happy'},
 sneak:{action:'sneak',pose:'sneak',emotion:'wink'},
 wave:{action:'wave',pose:'wave',emotion:'happy'},
 look:{action:'look',pose:'look-around',emotion:'surprise'},
 swing:{action:'swing',pose:'wave',emotion:'wink'},
 run:{action:'run',pose:'run-wave',emotion:'happy'},
 stumble:{action:'stumble',pose:'look-around',emotion:'surprise'},
 flip:{action:'flip',pose:'celebrate',emotion:'happy'},
 sit:{action:'sit',pose:'bow',emotion:'happy'},

});
const routines=[['rope','walk','jump','bow'],['peek','sneak','dance','wave'],['slide','walk','spin','look'],['swing','run','stumble','sit'],['peek','run','flip','wave']];
export const PERFORMER_ACTION_IDS=Object.freeze(Object.keys(actions));
export const PERFORMER_ROUTINES=Object.freeze(['auto','rope','comedy','dance','acrobat','swing']);
const routineIndex={rope:0,dance:1,acrobat:2,swing:3,comedy:4};
const size=(v,min,max,def)=>typeof v==='number'&&Number.isFinite(v)?Math.max(min,Math.min(max,Math.round(v))):def;
const routine=(v,fallback='auto')=>PERFORMER_ROUTINES.includes(v)?v:fallback;
export function normalizePerformerSettings(raw,characterIds=[]){
 const v=raw&&typeof raw==='object'&&!Array.isArray(raw)?raw:{};
 const selected=Array.isArray(v.actions)?PERFORMER_ACTION_IDS.filter(key=>v.actions.includes(key)):PERFORMER_ACTION_IDS;
 const profiles=v.characters&&typeof v.characters==='object'&&!Array.isArray(v.characters)?v.characters:{};
 return {desktopSize:size(v.desktopSize,140,240,190),mobileSize:size(v.mobileSize,96,160,124),
  routine:routine(v.routine),actions:selected.length?[...selected]:[...PERFORMER_ACTION_IDS],travel:v.travel!==false,
  characters:Object.fromEntries(characterIds.flatMap(id=>{
   if(!Object.hasOwn(profiles,id))return [];
   const p=profiles[id];
   if(!p||typeof p!=='object'||Array.isArray(p))return [];
   return [[id,{routine:routine(p.routine,'inherit'),desktopSize:size(p.desktopSize,140,240,null),mobileSize:size(p.mobileSize,96,160,null)}]];
  }))};
}
export function resolvePerformerSettings(raw,id){
 const s=normalizePerformerSettings(raw,[id]),p=s.characters[id];
 return {...s,routine:p&&p.routine!=='inherit'?p.routine:s.routine,desktopSize:p?.desktopSize??s.desktopSize,mobileSize:p?.mobileSize??s.mobileSize};
}
const requested={'run-wave':'walk','walk-wave':'walk',patrol:'walk',jump:'jump',dance:'dance',peek:'peek',bow:'bow',slide:'slide',sneak:'sneak',celebrate:'spin',wave:'wave','look-around':'look',point:'wave'};
export function buildPerformerSequence(behavior,index=0,configuration={}){
 const config=normalizePerformerSettings(configuration);
 const n=Number(index);
 const order=routines[Object.hasOwn(routineIndex,config.routine)?routineIndex[config.routine]:(Math.max(0,Math.trunc(Number.isFinite(n)?n:0))%routines.length)];
 const chosen=behavior!=='run-wave'&&Object.hasOwn(requested,behavior)?requested[behavior]:null;
 const result=[...order];
 if(config.routine==='auto'&&chosen&&!result.includes(chosen))result[2]=chosen;
 for(let i=0;i<result.length;i++)if(!config.actions.includes(result[i]))result[i]=config.actions[i%config.actions.length];
 let lane=0;
 return result.map((key,i)=>{
  const from=lane;
  if(['walk','run','sneak'].includes(key))lane=lane>.45?.18:.88;
  if(key==='swing')lane=.24;
  if(i===result.length-1&&['walk','run','sneak'].includes(key))lane=.18;
  if(!config.travel)lane=0;
  return {...actions[key],from,to:lane,first:i===0,last:i===result.length-1};
 });
}
export function performerPhaseDuration(duration,count=4){
 return Math.max(0.75,Math.min(12,Math.max(3,Number(duration)||6))/Math.max(1,Math.min(4,Number(count)||4)));
}
