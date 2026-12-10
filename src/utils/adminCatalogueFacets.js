import {adminCatalogueStockValue} from './adminProductStatus.js';
// Catalogue-only view helpers. No product data is mutated.
const brandName = product => String(product?.brand ?? '').trim();
const brandKey = value => String(value ?? '').trim().normalize('NFC').toLocaleLowerCase();
export function adminCatalogueBrands(products) {
  const unique = new Map();
  for (const product of Array.isArray(products) ? products : []) {
    const brand = brandName(product);
    if (brand && !unique.has(brandKey(brand))) unique.set(brandKey(brand),brand);
  }
  return [...unique.values()].sort((a,b)=>a.localeCompare(b,'ka'));
}
const priceOf = product => {
  const raw = product?.priceGEL ?? product?.price_gel;
  if (raw == null || String(raw).trim() === '') return null;
  const n=Number(raw);
  return Number.isFinite(n)&&n>=0?n:null;
};
export function adminCataloguePriceRange(min,max) {
  const parse = raw => String(raw ?? '').trim()===''?null:Number(raw);
  const lower=parse(min),upper=parse(max);
  const allowed=n=>n===null||(Number.isFinite(n)&&n>=0&&n<=1000000000);
  return {lower,upper,valid:allowed(lower)&&allowed(upper)&&(lower===null||upper===null||lower<=upper)};
}
export function matchesAdminCatalogueFacets(product,brand,range) {
  if(!product||!range.valid)return false;
  if(brand && brandKey(brand)!==brandKey(brandName(product)))return false;
  if(range.lower===null&&range.upper===null)return true;
  const price=priceOf(product);
  return price!==null&&(range.lower===null||price>=range.lower)&&(range.upper===null||price<=range.upper);
}
const newest=(a,b)=>(Date.parse(b.createdAt||b.created_at||'')||0)-(Date.parse(a.createdAt||a.created_at||'')||0)||String(a.id??'').localeCompare(String(b.id??''));
const stockOf=p=>adminCatalogueStockValue(p.stock);
const numericOrder=(a,b,descending=false)=>a===null?(b===null?0:1):b===null?-1:descending?b-a:a-b;
export function compareAdminCatalogueProducts(a,b,sort='newest') {
  let result=0;
  if(sort==='price-asc'||sort==='price-desc')result=numericOrder(priceOf(a),priceOf(b),sort==='price-desc');
  else if(sort==='name')result=String(a.name??'').localeCompare(String(b.name??''),'ka');
  else if(sort==='stock')result=numericOrder(stockOf(a),stockOf(b));
  return result||newest(a,b);
}

// Include descendants at every depth; a visited set also bounds malformed cycles.
export function adminCatalogueCategoryNames(categories,selected) {
 if(selected==='ყველა')return null;
 const rows=Array.isArray(categories)?categories:[];
 const root=rows.find(row=>row?.name===selected);
 if(!root)return [selected];
 const names=new Set([selected]),visited=new Set(),queue=[root];
 for(let i=0;i<queue.length;i++){
  const node=queue[i],id=String(node.id??'');
  if(!id||visited.has(id))continue;
  visited.add(id);
  if(node.name)names.add(node.name);
  for(const child of rows)if(child?.parentId!=null&&String(child.parentId)===id&&!visited.has(String(child.id)))queue.push(child);
 }
 return [...names];
}
