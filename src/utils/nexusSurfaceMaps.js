// Original, deterministic micro-surface maps. Packed channels: woven cloth, leather,
// brushed metal, fine technical weave. No external images or copyrighted assets.
export const NEXUS_SURFACE_SIZE=128;
const clamp=x=>Math.round(Math.max(0,Math.min(255,x)));
const wave=(x,f)=>Math.cos(2*Math.PI*x*f);
export function createNexusSurfaceMap(){
 const n=NEXUS_SURFACE_SIZE,pixels=new Uint8Array(n*n*4);
 let seed=0x6a09e667;
 const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const u=x/n,v=y/n,k=(y*n+x)*4,noise=random()-.5;
  const warp=wave(u,32),weft=wave(v,32),over=wave(u+v,16);
  pixels[k]=clamp(210+17*warp+17*weft+7*over*warp+9*noise);
  const pebble=wave(u,13)*wave(v,11)+.55*wave(u+v,19)+.4*wave(u-v,23);
  pixels[k+1]=clamp(216+13*pebble+22*noise);
  pixels[k+2]=clamp(222+13*wave(v,41)+6*wave(v,59)+9*noise);
  pixels[k+3]=clamp(213+11*wave(u+v,28)+11*wave(u-v,28)+8*noise);
 }
 return pixels;
}
// Convert nonindexed triangle UVs into a bounded per-vertex tangent basis.
// Degenerate UVs get handedness zero, disabling the normal map for that triangle.
export function addNexusTangents(vertices){
 if(!(vertices instanceof Float32Array)||vertices.length%39)throw Error('Invalid triangle buffer');
 const out=new Float32Array(vertices.length/13*17);
 const sub=(a,b)=>a.map((v,i)=>v-b[i]),dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 for(let i=0;i<vertices.length;i+=39){
  const p=[0,13,26].map(o=>Array.from(vertices.subarray(i+o,i+o+3))),uv=[0,13,26].map(o=>Array.from(vertices.subarray(i+o+11,i+o+13)));
  const e1=sub(p[1],p[0]),e2=sub(p[2],p[0]),d1=sub(uv[1],uv[0]),d2=sub(uv[2],uv[0]),det=d1[0]*d2[1]-d1[1]*d2[0];
  const valid=Math.abs(det)>1e-8,t=valid?e1.map((v,k)=>(v*d2[1]-e2[k]*d1[1])/det):[0,0,0],b=valid?e1.map((v,k)=>(e2[k]*d1[0]-v*d2[0])/det):[0,0,0];
  for(let j=0;j<3;j++){const at=i+j*13,target=at/13*17,n=Array.from(vertices.subarray(at+3,at+6));out.set(vertices.subarray(at,at+13),target);
   const tangent=t.map((v,k)=>v-dot(n,t)*n[k]),l=Math.hypot(...tangent),ok=valid&&Number.isFinite(l)&&l>1e-8,unit=ok?tangent.map(v=>v/l):[1,0,0],sign=ok?(dot(cross(n,unit),b)<0?-1:1):0;
   out.set([...unit,sign],target+13);
  }
 }
 return out;
}
