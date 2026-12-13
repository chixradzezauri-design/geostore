// Presentation-only gesture math. Quantized zoom shares the existing inspector state.
import {normalizeNexusAngle} from './nexusMesh.js';
import {NEXUS_ZOOM_LEVELS,stepNexusZoom} from './nexusExplode.js';
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const valid=p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.y);
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
export function nexusGestureView(start,initial,current,width){
 if(!start||!Array.isArray(initial)||!Array.isArray(current)||initial.length!==current.length||initial.length<1||initial.length>2||!initial.every(valid)||!current.every(valid))return null;
 const angle=normalizeNexusAngle(start.angle),tilt=Number.isFinite(start.tilt)?clamp(start.tilt,-30,30):12,zoom=NEXUS_ZOOM_LEVELS.includes(start.zoom)?start.zoom:1;
 if(initial.length===2){const d=distance(...initial);if(d<12)return {angle,tilt,zoom};const ratio=distance(...current)/d;const z=clamp(zoom*ratio,1,2);return {angle,tilt,zoom:NEXUS_ZOOM_LEVELS.reduce((a,b)=>Math.abs(b-z)<Math.abs(a-z)?b:a,1)};}
 const scale=360/clamp(Number.isFinite(width)?width:320,160,1200);
 return {angle:normalizeNexusAngle(Math.round(angle+(current[0].x-initial[0].x)*scale)),tilt:clamp(Math.round(tilt+(current[0].y-initial[0].y)*.35),-30,30),zoom};
}
export function nexusKeyboardView(view,key){
 const {angle,tilt,zoom}=view;
 switch(key){
 case 'ArrowLeft':return {...view,angle:normalizeNexusAngle(angle-15)};
 case 'ArrowRight':return {...view,angle:normalizeNexusAngle(angle+15)};
 case 'ArrowUp':return {...view,tilt:clamp(tilt+5,-30,30)};
 case 'ArrowDown':return {...view,tilt:clamp(tilt-5,-30,30)};
 case '+':case '=':return {...view,zoom:stepNexusZoom(zoom,1)};
 case '-':return {...view,zoom:stepNexusZoom(zoom,-1)};
 case 'Home':return {angle:0,tilt:12,zoom:1};
 default:return null;
 }
}
