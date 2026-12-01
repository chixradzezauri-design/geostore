import { getProductAvailableStock, getProductStartingPrice, hasProductVariantOptions } from './productVariants.js';

export function filterAvailableShoppingProducts(products) {
  return products.filter(product => getProductAvailableStock(product) > 0);
}

// Conservative eligibility: ambiguous variant records must open details, never
// silently choose an option. The existing shared cart handler still checks stock.
export function canFastAddProduct(product) {
  return Boolean(product && product.id && product.isPublished !== false && product.is_published !== false &&
    !hasProductVariantOptions(product) &&
    (product.variants == null || (Array.isArray(product.variants) && product.variants.length === 0)) &&
    getProductAvailableStock(product) > 0 && getProductStartingPrice(product) !== null &&
    !product.selectedSize && !product.selectedColor && !product.customVariantId);
}
