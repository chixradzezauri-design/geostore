// Sparse, bounded, independent device settings. No arbitrary CSS, data URLs or legacy writes.
export const ULTRA_DEVICES=['desktop','tablet','mobile'];
export const ULTRA_PALETTES=Object.freeze({
 violet:{canvas:'#11111e',surface:'#292637',accent:'#aa78f5',button:'#6940bc'},
 plum:{canvas:'#1c1422',surface:'#35263e',accent:'#d3a0e9',button:'#74408d'},
 midnight:{canvas:'#101a29',surface:'#26354b',accent:'#a7c7ff',button:'#355da1'}
});
export const ULTRA_RANGES=Object.freeze({heroHeight:[320,620],heroTitleSize:[22,56],imagePosition:[0,100],categoryColumns:[2,8],productColumns:[1,6],cardRadius:[8,24],shadow:[0,100]});
const copyKeys={heroTitle:120,heroDescription:240,heroButton:40};
const object=v=>v&&typeof v==='object'&&!Array.isArray(v);
export function normalizeUltraStudio(raw,{presentationOnly=false}={}){
 const out={};
 for(const device of ULTRA_DEVICES){
  const value=raw?.[device];if(!object(value))continue;
  const next={};
  if(Object.hasOwn(ULTRA_PALETTES,value.palette))next.palette=value.palette;
  for(const [key,[min,max]] of Object.entries(ULTRA_RANGES)){
   const v=value[key];if((typeof v!=='number'&&typeof v!=='string')||String(v).trim()===''||!Number.isFinite(Number(v)))continue;
   const cap=key==='categoryColumns'?(device==='mobile'?3:device==='tablet'?4:max):key==='productColumns'?(device==='mobile'?2:device==='tablet'?3:max):max;
   next[key]=Math.round(Math.min(cap,Math.max(min,Number(v))));
  }
  if(['manrope','georgia','arial'].includes(value.fontFamily))next.fontFamily=value.fontFamily;
  if(!presentationOnly){
   for(const [k,max] of Object.entries(copyKeys))if(typeof value[k]==='string'&&value[k].trim())next[k]=value[k].slice(0,max);
   if(typeof value.heroImageUrl==='string'&&value.heroImageUrl.length<=2048){
    try{const url=new URL(value.heroImageUrl.trim());if(url.protocol==='https:'&&!url.username&&!url.password)next.heroImageUrl=url.href;}catch{}
   }
  }
  if(Object.keys(next).length)out[device]=next;
 }
 return out;
}
export function ultraStudioDevice(raw,device='desktop'){
 return normalizeUltraStudio(raw?.ultraStudio)[ULTRA_DEVICES.includes(device)?device:'desktop']||{};
}
export function patchUltraStudio(raw,device,key,value){
 if(raw?.ultra3d2026!==true||!ULTRA_DEVICES.includes(device)||(!Object.hasOwn(ULTRA_RANGES,key)&&!Object.hasOwn(copyKeys,key)&&!['palette','fontFamily','heroImageUrl'].includes(key)))return null;
 const next={...normalizeUltraStudio(raw.ultraStudio)};
 const slot={...next[device]};
 if(value===''||value==null)delete slot[key];else slot[key]=value;
 next[device]=slot;
 return {...raw,ultraStudio:normalizeUltraStudio(next)};
}
export function resetUltraStudioDevice(raw,device){
 if(raw?.ultra3d2026!==true||!ULTRA_DEVICES.includes(device))return null;
 const next={...normalizeUltraStudio(raw.ultraStudio)};delete next[device];return {...raw,ultraStudio:next};
}
export function ultraStudioVariables(raw,device){
 if(raw?.ultra3d2026!==true)return {};
 const v=ultraStudioDevice(raw,device),out={};
 if(v.palette){const p=ULTRA_PALETTES[v.palette];Object.assign(out,{'--ultra-bg':p.canvas,'--ultra-violet':p.accent,'--ultra-panel':'linear-gradient(145deg,'+p.surface+','+p.canvas+')','--ultra-cta':'linear-gradient(145deg,'+p.button+','+p.canvas+')','--gs-canvas':p.canvas,'--gs-surface':p.surface,'--gs-accent':p.accent,'--gs-button-bg':p.button});}
 const map={heroHeight:['--gs-hero-height','px'],heroTitleSize:['--u-hero-title','px'],imagePosition:['--u-art-position','% center'],categoryColumns:['--u-cat-cols',''],productColumns:['--u-product-cols',''],cardRadius:['--u-studio-radius','px']};
 for(const [key,[css,unit]] of Object.entries(map))if(Object.hasOwn(v,key))out[css]=String(v[key])+unit;
 if(v.palette){const p=ULTRA_PALETTES[v.palette];Object.assign(out,{'--u-polish-surface':out['--ultra-panel'],'--u-polish-media':'radial-gradient(ellipse at 50% 15%, '+p.surface+', '+p.canvas+' 85%)','--u-polish-button':'linear-gradient(145deg,'+p.button+', '+p.canvas+')','--u-polish-edge':p.accent});}
 if(Object.hasOwn(v,'shadow')){out['--ultra-shadow']='inset 0 1px 1px #ffffff24,0 6px 20px rgba(8,6,18,'+(v.shadow/100)+')';out['--u-polish-depth']=out['--ultra-shadow'];}
 if(v.fontFamily)out['--ultra-heading']=({manrope:"Manrope, 'Noto Sans Georgian', system-ui, sans-serif",georgia:"Georgia, 'Noto Sans Georgian', serif",arial:"Arial, 'Noto Sans Georgian', sans-serif"})[v.fontFamily];
 return out;
}
