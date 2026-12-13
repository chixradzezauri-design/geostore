// Original procedural material palette: bounded, deterministic, no network or GPU dependency.
const mix=(rgb,target,t)=>'#'+rgb.map((v,i)=>Math.round(v+(target[i]-v)*t).toString(16).padStart(2,'0')).join('');
export function nexusMaterial(slot,variant,color){
 const safe=typeof color==='string'&&/^#[a-f0-9]{6}$/i.test(color)?color:'#89919e';
 const rgb=[1,3,5].map(i=>parseInt(safe.slice(i,i+2),16));
 const kind=slot==='accessory'&&['watch','bracelet','glasses'].includes(variant)?'metal':slot==='bag'||slot==='shoes'&&['loafer','flat'].includes(variant)?'leather':slot==='shoes'||variant==='track'||variant==='joggers'?'technical':variant==='blouse'?'satin':'textile';
 const gloss=kind==='metal'?.72:kind==='satin'?.48:kind==='leather'?.30:.22;
 return {kind,base:safe,highlight:mix(rgb,[255,249,232],gloss),mid:mix(rgb,[240,235,225],.10),shadow:mix(rgb,[12,18,29],.46),deep:mix(rgb,[9,14,24],.72),seam:mix(rgb,[245,239,224],.35)};
}
