// Presentation-only preference. Never store cart, account or order data here.
export const SHOPPING_MODE_STORAGE_KEY = 'geostore_shopping_mode_v1';
export const SHOPPING_MODES = Object.freeze({ DISCOVERY: 'discovery', FAST: 'fast' });

export function isShoppingMode(value) {
  return value === SHOPPING_MODES.DISCOVERY || value === SHOPPING_MODES.FAST;
}

export function normalizeShoppingMode(value) {
  return isShoppingMode(value) ? value : SHOPPING_MODES.DISCOVERY;
}

export function readShoppingMode(storage) {
  try {
    return normalizeShoppingMode((storage ?? globalThis.localStorage)?.getItem(SHOPPING_MODE_STORAGE_KEY));
  } catch {
    return SHOPPING_MODES.DISCOVERY;
  }
}

export function persistShoppingMode(mode, storage) {
  if (!isShoppingMode(mode)) return false;
  try {
    const target = storage ?? globalThis.localStorage;
    if (!target) return false;
    target.setItem(SHOPPING_MODE_STORAGE_KEY, mode);
    return true;
  } catch {
    return false;
  }
}
