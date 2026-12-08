import {mascotLimb,premiumMascotPose} from './mascot3DGeometry.js';
import {drawPremiumMascotEye} from './mascot3DModels.js';
// Higher-detail original plush geometry, exclusively for silent performances.
// No downloaded models, textures or changes to customer avatars.
export function performerModelPose(id,time,behavior,action,reduced=false,duration=3,direction=1){
 const pose=premiumMascotPose(id,time,behavior,reduced);
 const grip=action==='rope'||action==='swing';
 if(reduced)return {...pose,grip};
 const d=Math.max(.75,Math.min(3,Number(duration)||3));
 const t=Math.max(0,Math.min(1,(Number.isFinite(time)?time:0)/d));
 const envelope=Math.sin(Math.PI*t)**2;
 const facing=direction<0?-1:1;
 if(grip)return {...pose,yaw:0,lean:0,lift:0,grip:true,step:Math.sin(t*Math.PI*2)*.22*envelope};
 // Complete a bounded gait cycle with eased starts and stops.
 if(['walk','run','sneak'].includes(action)){
  const running=action==='run',sneaking=action==='sneak';
  const gait=t*Math.PI*2*(running?4:sneaking?2:3);
  const stride=Math.sin(gait)*envelope*(running?.82:sneaking?.30:.56);
  const bounce=(1-Math.cos(gait*2))*.5*envelope;
  return {...pose,step:stride,yaw:facing*(running?.52:sneaking?.40:.46)*envelope,lean:-facing*(running?.13:sneaking?.08:.04)*envelope,head:.035*Math.sin(gait)*envelope,breath:bounce*(running?.05:.025),lift:bounce*(running?.075:.035),wave:0,tail:Math.sin(gait)*.12*envelope,locomotion:true,grip:false};
 }
 if(action==='spin')return {...pose,yaw:2*Math.PI*t,lean:.08*envelope,grip:false};
 if(action==='flip')return {...pose,yaw:.35*envelope,step:.45*envelope,wave:.3*envelope,grip:false};
 if(action==='stumble')return {...pose,lean:Math.sin(t*Math.PI*4)*.26*envelope,step:Math.sin(t*Math.PI*6)*.45*envelope,grip:false};
 if(action==='sit')return {...pose,step:0,lean:.12*envelope,head:.16*envelope,grip:false};
 return {...pose,grip:false};
}
export function drawPerformerPlush(id,draw,base,pose,{emotion='happy',blink=false,season='none'}={}){
 const santa=id==='santa',festive=santa||season==='winter';
 const cream=[.98,.91,.76],ivory=[.99,.97,.92],dark=[.12,.065,.045],black=[.038,.032,.032],pink=[.88,.39,.41],gold=[.96,.67,.17],iris=[.31,.21,.11];
 const boot=base.map(v=>Math.max(.045,v*.45));
 const {step=0,wave=0,tail=0,breath=0,head=0,grip=false,locomotion=false}=pose;
 const part=(center,scale,tint=base,tilt=0,gloss=.09,fur=1)=>draw(center,scale,tint,tilt,gloss,fur);
 // Rear silhouette, rounded torso, layered belly and soft neck.
 if(!santa){part([-.70,-.57,-.31],[.31,.68,.31],base,-.78+tail);part([-.99,-.17,-.32],[.26,.30,.28],cream,-.78+tail);}
 part([0,-.47+breath,0],[.54,.66,.43]);
 part([0,-.49+breath,.35],[.38,.48,.18],cream,0,.06,1);
 part([0,-.06+breath,.04],[.40,.27,.37]);
 for(const sign of [-1,1]){
  const swing=sign*step;
  const y=-1.12+(locomotion?Math.max(0,swing)*.15:swing*.10);
  const z=locomotion?swing*.19:0;
  part([sign*.29,y,.05+z*.5],[.25,.29,.29],base,swing*.17);
  part([sign*.30,y-.10,.21+z],[.25,.18,.35],boot,swing*.14,.16,santa?0:1);
  part([sign*.30,y-.15,.35+z],[.22,.07,.19],cream,0,.12,0);
  for(const toe of [-1,0,1])part([sign*.30+toe*.105,y-.16,.48+z],[.035,.022,.022],dark,0,.07,0);
 }
 // A held rope pose raises a real limb and paw from its shoulder.
 const left=mascotLimb([-.46,-.12,.09],.69,-.48-step*.24);
 const right=mascotLimb([.46,-.12,.09],.74,grip?2.55:locomotion?.48-step*.42:1.85+wave);
 for(const limb of [left,right]){
  part(limb.center,[.19,.40,.20],base,limb.tilt);
  part(limb.tip,[.19,.20,.18],santa?base:cream,limb.tilt,.1,1);
  for(const offset of [-.085,0,.085])part([limb.tip[0]+offset,limb.tip[1]+.07,limb.tip[2]+.11],[.055,.09,.075],santa?base:cream,limb.tilt,.08,1);
 }
 // Round plush cheeks, an open smiling mouth, separate tongue and glossy nose.
 const hy=.58+breath*.32-head*.10;
 for(const sign of [-1,1]){
  const x=sign*(santa?.59:.48),y=santa?hy+.52:hy+.73;
  part([x,y,-.06],santa?[.25,.26,.20]:[.23,.43,.21],base,-sign*(santa?.18:.34));
  part([x,y+.025,.08],santa?[.14,.15,.085]:[.13,.28,.10],pink,-sign*.27,.07,.6);
 }
 part([0,hy,0],[.74,.65,.60]);
 for(const sign of [-1,1]){
  part([sign*.26,hy-.23,.46],[.35,.26,.29],cream,-sign*.12,.05,1);
  part([sign*.34,hy+.23,.49],[.24,.063,.07],base,-sign*.18,.06,1);
 }
 part([0,hy-.40,.63],[.28,.22,.17],cream,0,.06,1);
 part([0,hy-.36,.765],[.205,emotion==='surprise'?.18:.133,.080],dark,0,.10,0);
 part([0,hy-.42,.822],[.115,.047,.026],pink,0,.23,0);
 if(emotion!=='surprise')part([0,hy-.291,.817],[.12,.035,.023],ivory,0,.20,0);
 part([0,hy-.16,.74],[.21,.145,.20],cream,0,.06,1);
 part([0,hy-.13,.887],[.12,.072,.084],black,0,.55,0);
 part([-.028,hy-.105,.951],[.029,.016,.012],ivory,0,.45,0);
 for(const sign of [-1,1]){
  drawPremiumMascotEye(draw,{x:sign*.29,y:hy+.09,z:.57,radius:.19,opening:emotion==='surprise'?1.28:1.12,tilt:-sign*.07,coat:base,iris,closed:blink||(emotion==='wink'&&sign===1)});
 }
 if(festive){
  const red=santa?base:[.78,.075,.12];
  part([0,hy+.55,.015],[.66,.15,.50],ivory,0,.04,1);
  part([.035,hy+.75,-.015],[.52,.33,.43],red,.18,.06,1);
  part([.28,hy+.94,-.03],[.32,.21,.28],red,.55,.05,1);
  part([.55,hy+.90,.08],[.16,.16,.16],ivory,0,.04,1);
  // Visible belt and rounded medallion — clothing is depth-tested geometry.
  part([0,-.66,.34],[.51,.093,.18],black,0,.20,0);
  part([0,-.64,.53],[.13,.13,.045],gold,0,.7,0);
  part([0,-.64,.568],[.084,.084,.027],[.67,.39,.08],0,.38,0);
 }
}
