import {normalizeStorefrontVisualDesign} from './storefrontVisualDesign.js';
import {chromaStorefrontScope} from './chromaDesign.js';

// Luxury is an opt-in presentation layer. Underlying design, media,
// layout, section order and live commerce state are never rewritten.
export function setLuxury3dDraft(raw,enabled){
  if(typeof enabled!=='boolean')return null;
  return normalizeStorefrontVisualDesign({...normalizeStorefrontVisualDesign(raw),luxury3d2026:enabled});
}

export function storefrontThemeScope(design,activeTab='store'){
  if(activeTab==='admin')return undefined;
  return design?.luxury3d2026===true?'luxury-3d':chromaStorefrontScope(design,activeTab);
}
