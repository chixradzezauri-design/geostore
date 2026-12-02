// Read-only filtering of the existing <=5 stock snapshot. Unknown stock is not zero.
export function filterFinanceStockGroups(groups, query = '', filter = 'all') {
  if (!Array.isArray(groups) || !['all','out','low'].includes(filter)) return [];
  const normalize = value => String(value ?? '').trim().toLocaleLowerCase('ka-GE');
  const needle = normalize(query);
  return groups.flatMap(group => {
    const productMatch = !needle || [group.name,group.sku,group.id].some(value => normalize(value).includes(needle));
    const positions = (Array.isArray(group.positions) ? group.positions : []).filter(position => {
      const stock = position?._stockValue;
      if (!Number.isSafeInteger(stock) || stock < 0 || stock > 5) return false;
      if (filter === 'out' && stock !== 0 || filter === 'low' && stock === 0) return false;
      return productMatch || normalize(position.variantName).includes(needle) || normalize(position.variantId).includes(needle);
    });
    return positions.length ? [{...group,positions}] : [];
  });
}
