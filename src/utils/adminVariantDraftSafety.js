// Presentation-only validation: never updates the persisted stock or product IDs.
export function validateAdminOptionDraft(raw) {
  const options = String(raw ?? '').split(',').map(value => value.trim()).filter(Boolean);
  const keys = options.map(value => value.toLocaleLowerCase());
  return { valid: options.length <= 30 && options.every(value => value.length <= 40) && new Set(keys).size === keys.length, options };
}

export function countAdminVariantPairs(sizes, colors) {
  return sizes.length && colors.length ? sizes.length * colors.length : sizes.length + colors.length;
}

export function hasRemovedStockedPair(rows, sizes, colors) {
  return rows.some(row => {
    if (!(Number(row.stock) > 0)) return false;
    const size = String(row.size ?? '').trim() || null;
    const color = String(row.color ?? '').trim() || null;
    const sizeRetained = sizes.length ? sizes.includes(size) : size === null;
    const colorRetained = colors.length ? colors.includes(color) : color === null;
    return !(sizeRetained && colorRetained) || (!sizes.length && !colors.length);
  });
}
