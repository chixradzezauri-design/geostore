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

// A separate admin rollout gate keeps the existing design available unchanged.
// Unknown, missing, or malformed configurations must never activate new UI.
export function normalizeShoppingModeSettings(value) {
  return { enabled: Boolean(value && typeof value === 'object' && !Array.isArray(value) && Object.hasOwn(value, 'enabled') && value.enabled === true) };
}

export function resolveShoppingMode(settings, preference) {
  if (!normalizeShoppingModeSettings(settings).enabled) return 'legacy';
  return normalizeShoppingMode(preference);
}

// Storage events are received by other documents, not the initiating tab.
// Read current storage instead of the event payload to avoid applying queued stale values.
// Ignore other storage areas and unrelated keys (including customer commerce storage).
export function shoppingModeFromStorageEvent(event, storage) {
  if (!event || !storage || event.storageArea !== storage) return null;
  if (event.key !== SHOPPING_MODE_STORAGE_KEY && event.key !== null) return null;
  try {
    return normalizeShoppingMode(storage.getItem(SHOPPING_MODE_STORAGE_KEY));
  } catch {
    return null;
  }
}

// Move the catalogue ahead of editorial content without dropping any section,
// mutating the published order or changing the existing keyed group identity.
export function shoppingSectionOrder(order, mode) {
  if (mode !== SHOPPING_MODES.FAST || !Array.isArray(order)) return order;
  const priority = ['categories', 'filters', 'products'];
  return [...priority.filter(id => order.includes(id)), ...order.filter(id => !priority.includes(id))];
}

// Decorative work is optional; never use this gate for commerce or messages.
export function allowsShoppingDecorations(mode) {
  return mode !== SHOPPING_MODES.FAST;
}
