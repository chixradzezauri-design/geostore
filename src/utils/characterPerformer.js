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
});
const routines=[['rope','walk','jump','bow'],['peek','sneak','dance','wave'],['slide','walk','spin','look']];
const requested={'run-wave':'walk','walk-wave':'walk',patrol:'walk',jump:'jump',dance:'dance',peek:'peek',bow:'bow',slide:'slide',sneak:'sneak',celebrate:'spin',wave:'wave','look-around':'look',point:'wave'};
export function buildPerformerSequence(behavior,index=0){
 const order=routines[(Math.max(0,Math.trunc(Number(index)||0))%routines.length)];
 const chosen=behavior!=='run-wave'&&Object.hasOwn(requested,behavior)?requested[behavior]:null;
 const result=[...order];
 if(chosen&&!result.includes(chosen))result[2]=chosen;
 return result.map(key=>({...actions[key]}));
}
export function performerPhaseDuration(duration,count=4){
 return Math.max(0.75,Math.min(12,Math.max(3,Number(duration)||6))/Math.max(1,Math.min(4,Number(count)||4)));
}
