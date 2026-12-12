// NEXUS is presentation-only. Demo records never enter catalogue or commerce state.
export const NEXUS_STYLES=Object.freeze(['classic','street','travel','minimal','sport','luxury']);
export const NEXUS_SLOTS=Object.freeze(['outer','top','bottom','shoes','bag','accessory']);
export function normalizeNexusSettings(value){
 const valid=value&&typeof value==='object'&&!Array.isArray(value)&&Object.hasOwn(value,'version')&&value.version===1&&Object.hasOwn(value,'mode')&&value.mode==='demo';
 return {version:1,mode:'demo',enabled:Boolean(valid&&Object.hasOwn(value,'enabled')&&value.enabled===true),initialStyle:valid&&NEXUS_STYLES.includes(value.initialStyle)?value.initialStyle:'classic'};
}
export function canShowNexus({settings,shoppingMode,route,search,selectedCategory,preview=false}={}){
 return normalizeNexusSettings(settings).enabled&&preview===false&&shoppingMode!=='fast'&&route?.kind==='home'&&!String(search||'').trim()&&selectedCategory==='ყველა';
}
export function nexusLanguage(lang){return ['ka','en','ru'].includes(lang)?lang:'ka';}
