// Small offline mesh renderer. Original simplified geometry, not scanned products.
// Coordinates are model-space x/y/z, with y downward and z toward the viewer.
// No external assets, graphics dependencies or animation loops.
import {nexusMaterial} from './nexusMaterial.js';
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
export const normalizeNexusAngle=n=>Number.isFinite(n)?((n%360)+360)%360:0;
const polygon=(points,z,reverse=false)=>(reverse?[...points].reverse():points).map(([x,y])=>[x,y,z]);
const circle=(x,y,rx,ry,count=20)=>Array.from({length:count},(_,i)=>[x+rx*Math.cos(i*2*Math.PI/count),y+ry*Math.sin(i*2*Math.PI/count)]);
const rect=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
const chamfer=(x,y,w,h,c)=>[[x+c,y],[x+w-c,y],[x+w,y+c],[x+w,y+h-c],[x+w-c,y+h],[x+c,y+h],[x,y+h-c],[x,y+c]];
export function buildNexusMesh(slot,variant){
 const faces=[];
 function add(points,depth,tone=0,z=0){
  const front=z+depth/2,back=z-depth/2;
  faces.push({vertices:polygon(points,front),tone},{vertices:polygon(points,back,true),tone:tone-.08});
  for(let i=0;i<points.length;i++){const a=points[i],b=points[(i+1)%points.length];faces.push({vertices:[[b[0],b[1],front],[a[0],a[1],front],[a[0],a[1],back],[b[0],b[1],back]],tone:tone-.07});}
 }
 const addTor=(cx,cy,major,minor,scale=1,tone=0)=>{
  const rings=20,sides=6;
  const point=(i,j)=>{const a=i*2*Math.PI/rings,b=j*2*Math.PI/sides;return [cx+(major+minor*Math.cos(b))*Math.cos(a),cy+(major+minor*Math.cos(b))*Math.sin(a)*scale,minor*Math.sin(b)];};
  for(let i=0;i<rings;i++)for(let j=0;j<sides;j++)faces.push({vertices:[point(i,j),point(i+1,j),point(i+1,j+1),point(i,j+1)],tone});
 };
 switch(slot){
 case 'outer':{
  const hem=variant==='coat'?.92:.70,lapel=variant==='coat'||variant==='blazer';
  add([[-.45,-.72],[-.22,-.85],[0,-.64],[.22,-.85],[.45,-.72],[.72,-.58],[.95,.32],[.67,.43],[.45,-.03],[.49,hem],[0,hem+.04],[-.49,hem],[-.45,-.03],[-.67,.43],[-.95,.32],[-.72,-.58]],.26);
  if(lapel){add([[-.22,-.85],[-.44,-.65],[-.22,-.36],[-.32,-.25],[0,.29],[0,-.64]],.035,.15,.15);add([[.22,-.85],[0,-.64],[0,.29],[.32,-.25],[.22,-.36],[.44,-.65]],.035,.08,.15);for(const y of [.38,.56])add(circle(.06,y,.027,.027,10),.035,.33,.17);}
  else add(rect(-.017,-.60,.034,hem+.57),.03,.25,.15);
  for(const x of [-.38,.14])add(rect(x,.32,.24,.10),.025,-.08,.15);
  break;}
 case 'top':{
  const long=['hoodie','shirt','blouse'].includes(variant),cuff=long?.40:-.24;
  add([[-.43,-.67],[-.22,-.8],[0,-.63],[.22,-.8],[.43,-.67],[.78,-.46],[.91,cuff],[.64,cuff+.08],[.43,-.32],[.47,.76],[-.47,.76],[-.43,-.32],[-.64,cuff+.08],[-.91,cuff],[-.78,-.46]],.21);
  if(variant==='hoodie'){add(chamfer(-.31,-.98,.62,.45,.12),.26,-.08,-.03);add(chamfer(-.27,.25,.54,.26,.05),.03,-.06,.12);}
  else if(['shirt','polo','blouse'].includes(variant)){add([[-.22,-.8],[0,-.63],[-.12,-.44],[-.31,-.66]],.025,.15,.13);add([[.22,-.8],[.31,-.66],[.12,-.44],[0,-.63]],.025,.15,.13);add(rect(-.014,-.58,.028,variant==='shirt'?1.31:.45),.025,-.16,.12);}
  else if(variant==='striped'){for(let i=0;i<6;i++)add(rect(-.39,-.37+i*.18,.78,.043),.01,-.20,.11);}
  break;}
 case 'bottom':{
  if(variant==='skirt'){add([[-.31,-.83],[.31,-.83],[.75,.78],[0,.86],[-.75,.78]],.24);for(let i=0;i<5;i++){const x=-.27+i*.135;add([[x,-.62],[x+.025,-.62],[x*2.15+.04,.72],[x*2.15,.72]],.02,-.13,.13);}add(rect(-.31,-.83,.62,.13),.05,.13,.13);}
  else {const wide=variant==='wide'?.68:.48;add([[-.43,-.91],[.43,-.91],[.52,-.56],[wide,.91],[.12,.91],[0,-.24],[-.12,.91],[-wide,.91],[-.52,-.56]],.28);add(rect(-.43,-.91,.86,.14),.035,.10,.15);if(variant==='cargo')for(const x of [-.43,.17])add(chamfer(x,-.07,.26,.36,.035),.06,.05,.15);}
  break;}
 case 'shoes':{
  const flat=['flat','loafer'].includes(variant);
  add([[-.94,.32],[-.80,flat?-.02:-.42],[-.39,flat?-.08:-.48],[.05,-.13],[.34,.05],[.83,.11],[.96,.28],[.90,.46],[-.94,.46]],.57);
  add(chamfer(-.98,.34,1.94,.18,.06),.64,.32);
  if(flat)add(chamfer(-.37,-.12,.53,.16,.045),.025,.16,.30);
  else for(let i=0;i<5;i++)add(rect(-.43+i*.12,-.23+i*.048,.025,.16),.03,.37,.30);
  break;}
 case 'bag':{
  const pack=variant==='backpack',body=pack?chamfer(-.56,-.52,1.12,1.28,.17):chamfer(-.77,-.32,1.54,1.05,.13);
  add(body,.52);addTor(0,pack?-.57:-.36,pack?.31:.43,.046,.8,.15);
  add(chamfer(pack?-.39:-.65,pack?.07:-.28,pack?.78:1.30,pack?.53:.39,.08),.10,-.08,.29);
  if(!pack)add(chamfer(-.09,.02,.18,.17,.03),.055,.42,.36);
  break;}
 case 'accessory':
  if(variant==='bracelet'){addTor(0,0,.66,.115,.83,.17);}
  else if(variant==='glasses'){for(const x of [-.49,.49]){addTor(x,0,.35,.065,.76,.18);add(circle(x,0,.31,.22),.045,-.42);}add(chamfer(-.18,-.09,.36,.10,.025),.09,.12);}
  else if(variant==='cap'){add(chamfer(-.62,-.59,1.24,.78,.26),.54);add([[-.55,.12],[.50,.12],[.94,.25],[.75,.42],[-.38,.35]],.08,.12,.25);}
  else {add(chamfer(-.22,-.97,.44,1.94,.08),.15,-.06);add(circle(0,0,.52,.52,28),.26,.19,.07);add(circle(0,0,.43,.43,28),.024,-.40,.215);for(let i=0;i<12;i++){const a=i*2*Math.PI/12;add(circle(.35*Math.cos(a),.35*Math.sin(a),.013,.013,6),.012,.36,.24);}add(rect(-.012,-.30,.024,.30),.018,.42,.25);add([[-.012,-.012],[.25,.11],[.24,.14],[.012,.012]],.018,.42,.25);}
  break;
 default:break;
 }
 return faces;
}
function rotate([x,y,z],angle,tilt){
 const a=angle*Math.PI/180,b=tilt*Math.PI/180;
 const X=x*Math.cos(a)+z*Math.sin(a),Z=z*Math.cos(a)-x*Math.sin(a);
 return [X,y*Math.cos(b)-Z*Math.sin(b),y*Math.sin(b)+Z*Math.cos(b)];
}
const normal=(a,b,c)=>{const u=b.map((v,i)=>v-a[i]),v=c.map((v,i)=>v-a[i]);const n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],d=Math.hypot(...n)||1;return n.map(x=>x/d);};
const shade=(color,l)=>'#'+[1,3,5].map(i=>Math.round(clamp(parseInt(color.slice(i,i+2),16)*l,0,255)).toString(16).padStart(2,'0')).join('');
export function projectNexusMesh(mesh,{slot,variant,color,angle=0,tilt=12,zoom=1}={}){
 if(!Array.isArray(mesh))return [];
 const yaw=normalizeNexusAngle(angle),pitch=Number.isFinite(tilt)?clamp(tilt,-30,30):12,scale=84*(Number.isFinite(zoom)?clamp(zoom,1,2):1),mat=nexusMaterial(slot,variant,color);
 return mesh.map((face,index)=>{
  const verts=face.vertices.map(v=>rotate(v,yaw,pitch)),n=normal(...verts.slice(0,3));
  const light=clamp(.74+.42*Math.max(0,-.45*n[0]-.55*n[1]+.7*n[2])+face.tone,.28,1.55);
  const points=verts.map(([x,y,z])=>{const perspective=5/(5-z);return (160+x*scale*perspective).toFixed(2)+','+(116+y*scale*perspective).toFixed(2);}).join(' ');
  return {index,points,depth:verts.reduce((sum,v)=>sum+v[2],0)/verts.length,fill:shade(mat.base,light)};
 }).sort((a,b)=>a.depth-b.depth||a.index-b.index);
}
