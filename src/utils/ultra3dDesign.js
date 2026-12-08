import {normalizeStorefrontVisualDesign} from './storefrontVisualDesign.js';

// Strict draft-only overlay. Disabling it restores the exact normalized prior
// presentation without changing data, legacy flags, content or section order.
export function setUltra3dDraft(raw,enabled){
  if(typeof enabled!=='boolean')return null;
  return normalizeStorefrontVisualDesign({...normalizeStorefrontVisualDesign(raw),ultra3d2026:enabled});
}
