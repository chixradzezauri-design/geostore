import {normalizeStorefrontVisualDesign} from './storefrontVisualDesign.js';

// Strict draft-only overlay. Disabling it restores the exact normalized prior
// presentation without changing data, legacy flags, content or section order.
export function setUltra3dDraft(raw,enabled){
  if(typeof enabled!=='boolean')return null;
  return normalizeStorefrontVisualDesign({...normalizeStorefrontVisualDesign(raw),ultra3d2026:enabled});
}

 // Reference hierarchy is a rendering preference only. Do not rewrite stored order
 // or override a custom order, fast shopping, or any other theme.
export function ultraReferenceSectionOrder(order,design,shoppingMode='legacy'){
 const standard=['hero','banners','flashSale','categories','filters','products'];
 if(design?.ultra3d2026!==true||shoppingMode==='fast'||!Array.isArray(order)||order.length!==standard.length||!standard.every((id,i)=>order[i]===id))return order;
 return ['hero','categories','flashSale','filters','products','banners'];
}
// Prefer the owner's photo, then a matching existing local illustration.
// No remote stock-photo requests for missing ULTRA category art.
export function ultraCategoryPhoto(category,localFallback=''){
 return category?.image||category?.img||localFallback||'';
}
