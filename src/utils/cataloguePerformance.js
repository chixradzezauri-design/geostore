// Read-only catalogue indexes. Preserve exact stored category keys and count each
// product once, even when legacy child names are duplicated.
export function indexCategoryChildren(categories){
 const byParent=new Map();
 for(const category of categories||[]){
  if(!category||typeof category!=='object'||category.parentId==null)continue;
  const key=String(category.parentId);
  if(!byParent.has(key))byParent.set(key,[]);
  byParent.get(key).push(category);
 }
 return byParent;
}
export function indexCategoryCounts(products){
 const counts=new Map();
 for(const product of products||[]){
  const key=product.category;
  // Strict equality in the original filter never matched NaN.
  if(key!==key)continue;
  counts.set(key,(counts.get(key)||0)+1);
 }
 return counts;
}
export function indexedCategoryCount(counts,name,children=[]){
 const keys=new Set([name,...children.map(child=>child.name)]);
 let total=0;
 for(const key of keys)if(key===key)total+=counts.get(key)||0;
 return total;
}
export function sortCatalogueByPrice(products,priceOf,direction=1){
 // The original comparator placed unknown prices last in both directions.
 // Stable sort keeps equal-price items in their existing catalogue order.
 return products.map(product=>({product,price:priceOf(product)})).sort((a,b)=>{
  const validA=a.price!==null,validB=b.price!==null;
  if(validA!==validB)return validA?-1:1;
  if(!validA)return 0;
  return (a.price-b.price)*direction;
 }).map(entry=>entry.product);
}
