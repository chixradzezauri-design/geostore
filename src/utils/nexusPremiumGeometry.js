// Procedural rounded meshes for fictional showroom samples. No scanned or external assets.
import {nexusMaterial} from './nexusMaterial.js';
const TAU=2*Math.PI;
const norm=v=>{const l=Math.hypot(...v)||1;return v.map(x=>x/l)};
const sub=(a,b)=>a.map((x,i)=>x-b[i]);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
const tone=(rgb,n)=>rgb.map(x=>Math.min(1,Math.max(0,x*n)));
const palette={sole:[.79,.77,.72],dark:[.10,.12,.15],thread:[.78,.76,.70],metal:[.76,.64,.42]};
export function buildNexusPremiumGeometry(slot,variant,color){
 const material=nexusMaterial(slot,variant,color),base=hex(material.base),out=[];
 const rough={metal:.22,leather:.37,satin:.29,technical:.65,textile:.78}[material.kind]||.7;
 const surface=(c=base,r=rough,m=material.kind==='metal'?.65:0)=>({c,r,m});
 const main=surface(),trim=surface(tone(base,.68)),seam=surface(tone(base,1.22)),metal=surface(palette.metal,.22,.8),dark=surface(palette.dark,.55,0),sole=surface(palette.sole,.76,0),thread=surface(palette.thread,.78,0);
 const vertex=(p,n,mat)=>out.push(...p,...n,...mat.c,mat.r,mat.m);
 const triangle=(a,b,c,na,nb,nc,mat)=>{vertex(a,na,mat);vertex(b,nb,mat);vertex(c,nc,mat);};
 // Elliptical cross-sections in a fixed axis. Ring normals use local surface derivatives.
 function loft(rings,axis='y',mat=main,segments=28,folds=0){
  const point=(i,j)=>{const [p,c1,c2,r1,r2]=rings[i],a=j*TAU/segments,fold=1+folds*Math.cos(a*7+i*.65);const u=c1+r1*Math.cos(a)*fold,v=c2+r2*Math.sin(a)*fold;return axis==='x'?[p,u,v]:axis==='z'?[u,v,p]:[u,p,v];};
  const radial=(i,j)=>{const p=point(i,j),[q,c1,c2]=rings[i];return axis==='x'?[0,p[1]-c1,p[2]-c2]:axis==='z'?[p[0]-c1,p[1]-c2,0]:[p[0]-c1,0,p[2]-c2];};
  const normal=(i,j)=>{const du=sub(point(i,j+1),point(i,j-1)),dv=sub(point(Math.min(i+1,rings.length-1),j),point(Math.max(i-1,0),j)),n=norm(cross(du,dv));return dot(n,radial(i,j))<0?n.map(x=>-x):n;};
  for(let i=0;i<rings.length-1;i++)for(let j=0;j<segments;j++){const a=point(i,j),b=point(i+1,j),c=point(i+1,j+1),d=point(i,j+1),na=normal(i,j),nb=normal(i+1,j),nc=normal(i+1,j+1),nd=normal(i,j+1);triangle(a,b,c,na,nb,nc,mat);triangle(a,c,d,na,nc,nd,mat);}
  for(const i of [0,rings.length-1]){const [q,c1,c2]=rings[i],p=axis==='x'?[q,c1,c2]:axis==='z'?[c1,c2,q]:[c1,q,c2],s=i===0?-1:1,n=axis==='x'?[s,0,0]:axis==='z'?[0,0,s]:[0,s,0];for(let j=0;j<segments;j++)triangle(p,point(i,j),point(i,j+1),n,n,n,mat);}
 }
 // Rounded tube follows a 3D path with a local orthogonal frame (handles, piping, laces).
 function tube(points,radius,mat=main,segments=10,closed=false){
  const count=points.length;
  const ring=(i,j)=>{const p=points[(i+count)%count],prev=points[closed?(i-1+count)%count:Math.max(0,i-1)],next=points[closed?(i+1)%count:Math.min(count-1,i+1)],t=norm(sub(next,prev)),ref=Math.abs(t[2])>.9?[0,1,0]:[0,0,1],u=norm(cross(t,ref)),v=norm(cross(t,u)),a=j*TAU/segments,n=u.map((x,k)=>x*Math.cos(a)+v[k]*Math.sin(a));return [p.map((x,k)=>x+radius*n[k]),n]};
  for(let i=0;i<count-(closed?0:1);i++)for(let j=0;j<segments;j++){const [a,na]=ring(i,j),[b,nb]=ring(i+1,j),[c,nc]=ring(i+1,j+1),[d,nd]=ring(i,j+1);triangle(a,b,c,na,nb,nc,mat);triangle(a,c,d,na,nc,nd,mat);}
 }
 const loop=(cx,cy,z,rx,ry,n=28)=>Array.from({length:n},(_,i)=>[cx+rx*Math.cos(i*TAU/n),cy+ry*Math.sin(i*TAU/n),z]);
 const arc=(cx,cy,z,rx,ry,n=18)=>Array.from({length:n},(_,i)=>[cx+rx*Math.cos(Math.PI+i*Math.PI/(n-1)),cy+ry*Math.sin(Math.PI+i*Math.PI/(n-1)),z]);
 const ball=(x,y,z,rx,ry,rz,mat=main)=>loft(Array.from({length:13},(_,i)=>{const a=-Math.PI/2+.001+i*(Math.PI-.002)/12;return [y+ry*Math.sin(a),x,z,rx*Math.cos(a),rz*Math.cos(a)]}),'y',mat,24);
 const panel=(x,y,z,w,h,depth,mat=main)=>loft([[z-depth/2,x,y,w*.44,h*.44],[z-depth*.27,x,y,w*.5,h*.5],[z+depth*.27,x,y,w*.5,h*.5],[z+depth/2,x,y,w*.44,h*.44]],'z',mat,28);
 if(slot==='outer'||slot==='top'){
  const outer=slot==='outer',coat=variant==='coat',long=outer||['shirt','hoodie','blouse'].includes(variant),hem=coat?.92:.74;
  loft([[-.83,0,0,.23,.13],[-.72,0,0,.43,.20],[-.49,0,0,.49,.24],[-.19,0,0,.44,.23],[.15,0,0,.42,.22],[.45,0,0,.45,.22],[hem,0,0,.48,.20],[hem+.035,0,0,.45,.19]],'y',main,36,.035);
  for(const s of [-1,1]){const end=long?.59:-.17,ex=long?.77:.74;loft([[-.70,s*.39,0,.17,.17],[-.47,s*.52,0,.20,.19],[-.23,s*.62,0,.17,.16],[end-.07,s*ex,0,.115,.115],[end,s*ex,0,.112,.11]],'y',main,24,.045);loft([[end-.055,s*ex,0,.121,.12],[end+.018,s*ex,0,.12,.117]],'y',trim,24);}
  tube(loop(0,-.77,0,.24,.09),.027,trim,10,true);
  if(outer||['shirt','polo','blouse'].includes(variant)){tube([[0,-.63,.18],[0,-.4,.24],[0,.05,.24],[0,hem-.04,.21]],.014,trim);for(const y of [-.27,-.02,.23,.48])if(y<hem)ball(.055,y,.244,.026,.026,.016,outer?metal:seam);}
  if(['coat','blazer','shirt','polo','blouse'].includes(variant)){for(const s of [-1,1]){tube([[s*.19,-.79,.12],[s*.35,-.57,.20],[s*.20,-.39,.23],[s*.28,-.31,.24],[0,.10,.25]],.027,seam);}}
  if(variant==='hoodie'){loft([[-.98,0,-.05,.14,.12],[-.91,0,-.06,.32,.22],[-.70,0,-.06,.35,.25],[-.59,0,-.04,.25,.18]],'y',main,32);for(const s of [-1,1])tube([[s*.11,-.60,.22],[s*.10,-.39,.25],[s*.14,-.24,.25]],.012,thread);panel(0,.36,.225,.50,.26,.065,trim);}
  if(variant==='striped')for(let y=-.40;y<.64;y+=.17){tube(Array.from({length:36},(_,i)=>[.445*Math.cos(i*TAU/36),y,.235*Math.sin(i*TAU/36)]),.014,trim,8,true);}
  if(outer)for(const s of [-1,1])tube([[s*.15,.31,.24],[s*.27,.27,.23],[s*.39,.23,.18]],.017,trim);
 }else if(slot==='bottom'){
  if(variant==='skirt'){loft([[-.85,0,0,.32,.19],[-.72,0,0,.35,.21],[-.35,0,0,.46,.26],[.10,0,0,.57,.28],[.51,0,0,.67,.30],[.82,0,0,.74,.31]],'y',main,48,.085);loft([[-.89,0,0,.33,.20],[-.76,0,0,.35,.21]],'y',trim,36);}
  else{const wide=variant==='wide',jog=variant==='joggers';loft([[-.91,0,0,.40,.21],[-.79,0,0,.45,.24],[-.47,0,0,.49,.25],[-.31,0,0,.44,.20]],'y',main,36,.025);for(const s of [-1,1]){loft([[-.48,s*.23,0,.25,.23],[-.20,s*.25,0,.24,.21],[.15,s*.26,0,.21,.18],[.51,s*.27,0,wide?.25:.16,.15],[.90,s*(wide?.36:.28),0,wide?.29:jog?.115:.15,.13]],'y',main,32,.035);tube([[s*.43,-.46,.10],[s*.45,.1,.10],[s*(wide?.59:.41),.88,.07]],.011,seam);if(variant==='cargo')panel(s*.26,-.03,.19,.30,.32,.10,trim);}loft([[-.92,0,0,.405,.22],[-.80,0,0,.45,.24]],'y',trim,36);ball(0,-.85,.245,.025,.025,.018,metal);}
 }else if(slot==='shoes'){
  const flat=['flat','loafer'].includes(variant),height=flat?.17:.34;
  const x=[-.94,-.83,-.65,-.39,-.12,.17,.44,.70,.87,.96];
  const widths=[.10,.25,.29,.30,.31,.35,.38,.36,.26,.09];
  loft(x.map((v,i)=>[v,.33,0,.10,widths[i]+.025]),'x',sole,36);
  loft(x.map((v,i)=>[v,i<4?.10-height*.55:.12,0,i===0||i===9?.07:i<4?height:Math.max(.13,height*(1-i*.08)),widths[i]]),'x',main,40);
  tube([[-.85,.26,.22],[-.52,.25,.31],[0,.25,.34],[.5,.25,.38],[.85,.25,.25]],.014,trim);
  tube([[-.85,.26,-.22],[-.52,.25,-.31],[0,.25,-.34],[.5,.25,-.38],[.85,.25,-.25]],.014,trim);
  if(!flat){for(let i=0;i<6;i++){const x=-.48+i*.105,y=-height*.75+i*.035;tube([[x,y,-.24],[x+.03,y-.025,0],[x+.065,y,.24]],.021,thread,10);}tube(loop(-.61,-height*.50,0,.20,.08),.025,trim,10,true);}
  else tube([[-.40,-.08,-.23],[-.25,-.13,0],[-.40,-.08,.23]],.042,seam);
  for(let i=0;i<8;i++)tube([[-.68+i*.19,.43,-.20],[-.66+i*.19,.43,.20]],.012,trim,6);
 }else if(slot==='bag'){
  const pack=variant==='backpack',w=pack?.57:.76,h=pack?.65:.49;
  loft([[-h,0,0,w*.63,.16],[-h*.82,0,0,w*.93,.29],[-h*.40,0,0,w,.34],[h*.45,0,0,w,.34],[h*.88,0,0,w*.94,.29],[h,0,0,w*.80,.22]],'y',main,40);
  tube(arc(0,-h+.02,0,w*.62,.36),.052,trim,12);
  panel(0,pack?.22:-.16,.32,w*1.53,pack?.46:.36,.10,trim);
  if(!pack)panel(0,.06,.40,.18,.15,.06,metal);
  tube([[-w*.70,-h*.35,.29],[-w*.74,h*.65,.27],[0,h*.90,.29],[w*.74,h*.65,.27],[w*.70,-h*.35,.29]],.012,seam);
  if(pack)for(const s of [-1,1])tube([[s*.30,-h*.84,-.25],[s*.50,-.24,-.40],[s*.45,.32,-.40],[s*.32,h*.83,-.23]],.065,trim);
  if(variant==='crossbody')tube(arc(0,-h*.23,-.07,.82,.73),.036,trim,12);
 }else if(slot==='accessory'){
  if(variant==='bracelet'){tube(loop(0,0,0,.68,.56,48),.105,metal,18,true);for(let i=0;i<16;i++){const a=i*TAU/16;ball(.68*Math.cos(a),.56*Math.sin(a),.035,.11,.11,.10,main);}}
  else if(variant==='glasses'){for(const s of [-1,1]){const x=s*.47;tube(loop(x,0,.09,.36,.28,40),.042,main,12,true);loft([[.055,x,0,.318,.238],[.075,x,0,.328,.248],[.095,x,0,.318,.238]],'z',dark,40);tube([[s*.82,-.06,.09],[s*.89,-.06,-.33],[s*.88,.03,-.73]],.027,main);}tube([[-.13,-.05,.09],[0,-.13,.12],[.13,-.05,.09]],.035,main);}
  else if(variant==='cap'){loft([[-.65,0,0,.07,.07],[-.58,0,0,.32,.30],[-.43,0,0,.53,.46],[-.23,0,0,.62,.53],[.05,0,0,.64,.55]],'y',main,48,.012);loft([[.015,0,.32,.59,.43],[.065,0,.40,.63,.56],[.095,0,.42,.58,.54]],'y',trim,40);ball(0,-.66,0,.06,.035,.06,seam);}
  else{loft([[-.99,0,0,.19,.09],[-.60,0,0,.21,.10],[-.35,0,0,.22,.10],[.35,0,0,.22,.10],[.60,0,0,.21,.10],[.99,0,0,.19,.09]],'y',trim,28);loft([[-.16,0,0,.47,.47],[-.11,0,0,.52,.52],[.11,0,0,.52,.52],[.17,0,0,.47,.47]],'z',main,56);loft([[.17,0,0,.43,.43],[.19,0,0,.43,.43]],'z',dark,56);tube(loop(0,0,.19,.46,.46,56),.022,metal,12,true);for(let i=0;i<12;i++){const a=i*TAU/12;tube([[.34*Math.cos(a),.34*Math.sin(a),.202],[.39*Math.cos(a),.39*Math.sin(a),.202]],.009,thread,6);}tube([[0,0,.21],[0,-.30,.21]],.014,metal);tube([[0,0,.22],[.22,.12,.22]],.014,metal);ball(.55,0,0,.065,.085,.07,metal);}
 }
 return new Float32Array(out);
}
