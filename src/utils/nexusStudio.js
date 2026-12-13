// NEXUS is presentation-only. Demo records never enter catalogue or commerce state.
export const NEXUS_STYLES=Object.freeze(['classic','street','travel','minimal','sport','luxury']);
export const NEXUS_SLOTS=Object.freeze(['outer','top','bottom','shoes','bag','accessory']);
const audiences=['men','women','kids'];
const langs=['ka','en','ru'];
const validKeys=new Set(audiences.flatMap(audience=>NEXUS_STYLES.flatMap(style=>NEXUS_SLOTS.map(slot=>'nexus-demo:'+(audience==='men'?'':audience+':')+style+':'+slot))));
const record=value=>value&&typeof value==='object'&&!Array.isArray(value);
export function normalizeNexusImage(value){
 if(typeof value!=='string'||value.length>1024||!value.trim())return '';
 try{
  const url=new URL(value.trim());
  if(url.protocol!=='https:'||url.username||url.password||url.hash||url.port)return '';
  // Avoid direct requests to literal IP addresses and common local network names.
  // DNS resolution is controlled by the browser; this is not an SSRF firewall.
  const host=url.hostname.toLowerCase().replace(/\.$/,'');
  if(!host.includes('.')||host.startsWith('[')||/^[0-9.]+$/.test(host)||/\.(?:localhost|local|internal|lan|home|test|invalid|onion|arpa)$/.test(host))return '';
  return url.href.length<=1024?url.href:'';
 }catch{return '';}
}
// Only versioned, reviewed, same-origin model assets are accepted.
export function normalizeNexusModel(value){
 return typeof value==='string'&&value.length<=160&&/^\/nexus-models\/[a-z0-9][a-z0-9_-]{0,100}\.glb$/.test(value)?value:'';
}
export function normalizeNexusPieceOverride(value){
 if(!record(value))return {};
 const result={};
 if(record(value.label)){
  const label={};
  for(const lang of langs)if(Object.hasOwn(value.label,lang)&&typeof value.label[lang]==='string'&&value.label[lang].trim()&&value.label[lang].trim().length<=90)label[lang]=value.label[lang].trim();
  if(Object.keys(label).length)result.label=label;
 }
 if(typeof value.color==='string'&&/^#[0-9a-f]{6}$/i.test(value.color))result.color=value.color.toLowerCase();
 const image=normalizeNexusImage(value.image);
 if(image)result.image=image;
 const model=normalizeNexusModel(value.model);
 if(model)result.model=model;
 return result;
}
export function nexusDisplayPiece(item,settings){
 const key=item?.demoKey;
 const override=validKeys.has(key)&&record(settings?.pieces)&&Object.hasOwn(settings.pieces,key)?normalizeNexusPieceOverride(settings.pieces[key]):null;
 return override?{...item,label:{...item.label,...override.label},color:override.color||item.color,image:override.image||'',model:override.model||item.model||''}:item;
}
export function normalizeNexusProductId(value){
 if(typeof value!=='string'&&typeof value!=='number')return '';
 if(typeof value==='number'&&!Number.isSafeInteger(value))return '';
 const id=String(value);
 return id.length>0&&id.length<=200&&id===id.trim()&&id!=='.'&&id!=='..'&&!id.startsWith('nexus-demo:')&&!/[\/\\\u0000-\u001f\u007f]/u.test(id)?id:'';
}
export function normalizeNexusSettings(value){
 const valid=value&&typeof value==='object'&&!Array.isArray(value)&&Object.hasOwn(value,'version')&&value.version===1&&Object.hasOwn(value,'mode')&&value.mode==='demo';
 const result={version:1,mode:'demo',enabled:Boolean(valid&&Object.hasOwn(value,'enabled')&&value.enabled===true),initialStyle:valid&&NEXUS_STYLES.includes(value.initialStyle)?value.initialStyle:'classic'};
 if(!valid)return result;
 if(Object.hasOwn(value,'initialAudience')&&audiences.includes(value.initialAudience)&&value.initialAudience!=='men')result.initialAudience=value.initialAudience;
 if(Object.hasOwn(value,'motion')&&value.motion==='reduced')result.motion='reduced';
 if(Object.hasOwn(value,'pieces')&&record(value.pieces)){
  const pieces={};
  for(const key of validKeys)if(Object.hasOwn(value.pieces,key)){
   const piece=normalizeNexusPieceOverride(value.pieces[key]);
   if(Object.keys(piece).length)pieces[key]=piece;
  }
  if(Object.keys(pieces).length)result.pieces=pieces;
 }
 if(Object.hasOwn(value,'links')&&record(value.links)){
  const links={};
  for(const key of validKeys)if(Object.hasOwn(value.links,key)){
   const id=normalizeNexusProductId(value.links[key]);
   if(id)links[key]=id;
  }
  if(Object.keys(links).length)result.links=links;
 }
 if(Object.hasOwn(value,'accents')&&record(value.accents)){
  const accents={};
  for(const style of NEXUS_STYLES)if(Object.hasOwn(value.accents,style)&&typeof value.accents[style]==='string'&&/^#[0-9a-f]{6}$/i.test(value.accents[style]))accents[style]=value.accents[style].toLowerCase();
  if(Object.keys(accents).length)result.accents=accents;
 }
 return result;
}
export function canShowNexus({settings,shoppingMode,route,search,selectedCategory,preview=false}={}){
 if(preview!==false||shoppingMode==='fast'||route?.kind!=='home'||String(search||'').trim()||selectedCategory!=='ყველა')return false;
 return Boolean(record(settings)&&Object.hasOwn(settings,'version')&&settings.version===1&&Object.hasOwn(settings,'mode')&&settings.mode==='demo'&&Object.hasOwn(settings,'enabled')&&settings.enabled===true);
}
export function nexusLanguage(lang){return ['ka','en','ru'].includes(lang)?lang:'ka';}
