const DEFAULT_LOW_STOCK_THRESHOLD = 5;
const DEFAULT_TARGET_STOCK = 20;

export const getInventoryPositionKey = (productId, variantId = null) =>
  JSON.stringify([String(productId ?? ''), variantId == null ? null : String(variantId)]);

/** Builds read-only replenishment recommendations from the existing catalogue. */
export const buildInventoryReplenishmentPlan = (products, settings = [], defaults = {}) => {
  if (!Array.isArray(products)) return [];
  const thresholdInput = Number(defaults.threshold);
  const defaultThreshold = Number.isSafeInteger(thresholdInput) && thresholdInput >= 0
    ? thresholdInput : DEFAULT_LOW_STOCK_THRESHOLD;
  const targetInput = Number(defaults.target);
  const defaultTarget = Number.isSafeInteger(targetInput) && targetInput > defaultThreshold
    ? targetInput : Math.max(DEFAULT_TARGET_STOCK, defaultThreshold + 1);
  const settingMap = new Map();

  (Array.isArray(settings) ? settings : []).forEach(setting => {
    if (!setting || setting.product_id == null) return;
    settingMap.set(getInventoryPositionKey(setting.product_id, setting.variant_id), setting);
  });

  const positions = [];
  products.forEach(product => {
    if (!product || typeof product !== 'object' || product.id == null) return;
    const variants = Array.isArray(product.variants) ? product.variants : [];
    const rows = variants.length
      ? variants.map(variant => ({
          variantId: variant?.id ?? null,
          variantName: variant?.name ?? variant?.label ?? null,
          stock: variant?.stock
        }))
      : [{ variantId: null, variantName: null, stock: product.stock }];

    rows.forEach(row => {
      if (row.stock == null || String(row.stock).trim() === '') return;
      const stock = Number(row.stock);
      if (!Number.isSafeInteger(stock) || stock < 0) return;
      const key = getInventoryPositionKey(product.id, row.variantId);
      const saved = settingMap.get(key);
      const threshold = Number(saved?.low_stock_threshold ?? defaultThreshold);
      const target = Number(saved?.target_stock ?? defaultTarget);
      if (!Number.isSafeInteger(threshold) || threshold < 0 ||
          !Number.isSafeInteger(target) || target <= threshold) return;
      const isLowStock = stock <= threshold;
      positions.push({
        key,
        productId: String(product.id),
        productName: String(product.name || 'უსახელო პროდუქტი'),
        sku: String(product.sku || ''),
        category: String(product.category || ''),
        variantId: row.variantId == null ? null : String(row.variantId),
        variantName: row.variantName == null ? null : String(row.variantName),
        stock,
        threshold,
        target,
        isLowStock,
        isOutOfStock: stock === 0,
        suggestedQuantity: isLowStock ? Math.max(0, target - stock) : 0,
        settingId: saved?.id ?? null,
        updatedAt: saved?.updated_at ?? null,
        hasCustomSetting: Boolean(saved)
      });
    });
  });

  return positions.sort((a, b) =>
    Number(b.isLowStock) - Number(a.isLowStock) ||
    a.stock - b.stock ||
    a.productName.localeCompare(b.productName) ||
    String(a.variantName || '').localeCompare(String(b.variantName || ''))
  );
};

export const filterInventoryReplenishmentPlan = (positions, query = '') => {
  if (!Array.isArray(positions)) return [];
  const normalize = value => String(value ?? '').normalize('NFC').toLocaleLowerCase().trim().replace(/\s+/g, ' ');
  const normalized = normalize(query);
  if (!normalized) return positions;
  const terms = normalized.split(' ');
  return positions.filter(position => {
    const fields = [position.productName, position.productId, position.sku, position.category,
      position.variantName, position.variantId].map(normalize);
    return terms.every(term => fields.some(field => field.includes(term)));
  });
};

/**
 * Preview a proposed threshold/target using the draft values, not the saved
 * low-stock status. Null quantity indicates an invalid or incomplete draft.
 */
export const calculateReplenishmentDraftPreview = (stock, thresholdInput, targetInput) => {
  const threshold = Number(thresholdInput);
  const target = Number(targetInput);
  const validThreshold = String(thresholdInput ?? '').trim() !== '' &&
    Number.isSafeInteger(threshold) && threshold >= 0 && threshold <= 100000;
  const validTarget = validThreshold && String(targetInput ?? '').trim() !== '' &&
    Number.isSafeInteger(target) && target > threshold && target <= 1000000;
  const validStock = Number.isSafeInteger(stock) && stock >= 0;
  const isLowStock = validThreshold && validStock && stock <= threshold;
  return {
    valid: validTarget && validStock,
    isLowStock,
    suggestedQuantity: validTarget && validStock ? (isLowStock ? Math.max(0, target - stock) : 0) : null
  };
};

/** Sort only a copy of saved recommendations. No draft or inventory mutation. */
export const sortInventoryReplenishmentPlan = (positions, mode = 'priority', verified = false) => {
  if (!Array.isArray(positions)) return [];
  const identity = (a, b) => String(a.productName).localeCompare(String(b.productName), 'ka') ||
    String(a.variantName ?? '').localeCompare(String(b.variantName ?? ''), 'ka') ||
    String(a.key).localeCompare(String(b.key));
  const priority = (a, b) => Number(b.isOutOfStock) - Number(a.isOutOfStock) ||
    (verified ? Number(b.isLowStock) - Number(a.isLowStock) : 0) || a.stock - b.stock || identity(a, b);
  return [...positions].sort((a, b) => {
    if (mode === 'name') return identity(a, b);
    if (mode === 'stock') return a.stock - b.stock || identity(a, b);
    if (mode === 'quantity' && verified) return b.suggestedQuantity - a.suggestedQuantity || priority(a, b);
    return priority(a, b);
  });
};

/** Read-only stock coverage against the proposed target, without changing the reorder rule. */
export const calculateReplenishmentCoverage = (stock, thresholdInput, targetInput, verified = false) => {
  if (!verified || !calculateReplenishmentDraftPreview(stock, thresholdInput, targetInput).valid) return null;
  const target = Number(targetInput);
  const threshold = Number(thresholdInput);
  const filled = Math.min(stock, target);
  return {
    target, threshold, filled,
    percent: Math.floor(filled * 100 / target),
    fillWidth: filled * 100 / target,
    thresholdWidth: threshold * 100 / target
  };
};
