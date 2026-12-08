import {normalizeStorefrontVisualDesign} from './storefrontVisualDesign.js';
import {chromaStorefrontScope} from './chromaDesign.js';

// Luxury is an opt-in presentation layer. Underlying design, media,
// layout, section order and live commerce state are never rewritten.
export function setLuxury3dDraft(raw,enabled){
  if(typeof enabled!=='boolean')return null;
  return normalizeStorefrontVisualDesign({...normalizeStorefrontVisualDesign(raw),luxury3d2026:enabled,ultra3d2026:false});
}

export function storefrontThemeScope(design,activeTab='store'){
  if(activeTab==='admin')return undefined;
  if(design?.ultra3d2026===true)return 'ultra-3d';
  return design?.luxury3d2026===true?'luxury-3d':chromaStorefrontScope(design,activeTab);
}

// Apply the editorial reference sequence only to the inherited default order.
// Preserve custom per-device ordering, and never change the stored settings.
export function luxuryReferenceSectionOrder(order,design,shoppingMode='legacy'){
 const standard=['hero','banners','flashSale','categories','filters','products'];
 if(design?.ultra3d2026===true||design?.luxury3d2026!==true||shoppingMode==='fast'||!Array.isArray(order)||order.length!==standard.length||!standard.every((id,i)=>order[i]===id))return order;
 return ['hero','filters','categories','products','flashSale','banners'];
}
