// Pure, bounded presentation helpers; no catalogue or commerce side effects.
import {NEXUS_SLOTS} from './nexusStudio.js';
export const NEXUS_ZOOM_LEVELS=Object.freeze([1,1.25,1.5,1.75,2]);
export function stepNexusZoom(value,direction){
 const index=NEXUS_ZOOM_LEVELS.indexOf(value);
 if(index<0||![-1,1].includes(direction))return 1;
 return NEXUS_ZOOM_LEVELS[Math.max(0,Math.min(NEXUS_ZOOM_LEVELS.length-1,index+direction))];
}
export function getNexusInspectedPiece(items,slot){
 if(!Array.isArray(items)||!NEXUS_SLOTS.includes(slot))return null;
 return items.find(item=>item?.slot===slot&&item.demoOnly===true)||null;
}
export function stepNexusSlot(items,slot,direction){
 if(!Array.isArray(items)||![-1,1].includes(direction))return null;
 const slots=NEXUS_SLOTS.filter(key=>getNexusInspectedPiece(items,key));
 if(!slots.length)return null;
 const index=slots.indexOf(slot);
 if(index<0)return slots[0];
 return slots[(index+direction+slots.length)%slots.length];
}
