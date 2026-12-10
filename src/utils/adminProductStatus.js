// Unknown stock is not the same as zero stock.
export function adminCatalogueStockValue(raw) {
  if(typeof raw!=='number'&&typeof raw!=='string')return null;
  if(String(raw).trim()==='')return null;
  const n=Number(raw);
  return Number.isSafeInteger(n)&&n>=0?n:null;
}
// Read-only catalogue filters. Publication and stock semantics mirror the existing row badges.
export function matchesAdminProductStatus(product, status) {
  if (!product || typeof product !== 'object') return false;
  const published = (product.isPublished ?? product.is_published) !== false;
  const stock = adminCatalogueStockValue(product.stock);
  switch (status) {
    case 'all': return true;
    case 'published': return published;
    case 'hidden': return !published;
    case 'low': return Number.isFinite(stock) && stock > 0 && stock <= 3;
    case 'out': return stock === 0;
    default: return false;
  }
}
export function summarizeAdminProductStatuses(products) {
  const counts = {all:0,published:0,hidden:0,low:0,out:0};
  for (const product of Array.isArray(products) ? products : []) {
    for (const status of Object.keys(counts)) {
      if (matchesAdminProductStatus(product,status)) counts[status]++;
    }
  }
  return counts;
}
