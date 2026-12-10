// Admin-only presentation filter. Does not change saved products, prices or inventory.
const normalize = value => String(value ?? '').normalize('NFC').trim().toLocaleLowerCase().replace(/\s+/g, ' ');
const list = value => Array.isArray(value) ? value : typeof value === 'string' ? [value] : [];

export function createAdminProductMatcher(query) {
  const search = normalize(query);
  if (!search) return () => true;
  const terms = search.split(' ');
  return product => {
    if (!product || typeof product !== 'object') return false;
    const fields = [
      product.name, product.sku, product.category, product.brand, product.model,
      product.material, product.durability, product.cpu, product.ram, product.storage,
      ...list(product.tags),
      ...list(product.availableSizes ?? product.available_sizes),
      ...list(product.availableColors ?? product.available_colors),
      ...(Array.isArray(product.variants) ? product.variants.flatMap(variant =>
        variant && typeof variant === 'object'
          ? [variant.name, variant.sku, variant.size, variant.color]
          : []
      ) : [])
    ].map(normalize).filter(Boolean);
    // Preserve old substring matches; allow multiple words across different fields.
    return fields.some(field => field.includes(search)) ||
      terms.every(term => fields.some(field => field.includes(term)));
  };
}
