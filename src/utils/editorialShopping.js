import {editorialCategoryKind} from './editorialFashion.js';
import {indexNexusPublishedProducts} from './nexusCatalogue.js';
import {getCustomProductVariants,getSizeColorInventoryVariants,getProductAvailableStock,getProductStartingPrice} from './productVariants.js';
export function smartBudgetCents(value){
 if(typeof value!=='string'&&typeof value!=='number')return null;
 const raw=String(value).trim();
 if(!/^\d{1,6}(?:\.\d{1,2})?$/.test(raw))return null;
 const cents=Math.round(Number(raw)*100);
 return cents>0&&cents<=10000000?cents:null;
}
function categoryGroups(categories){
 const names=new Map(),ids=new Map(),duplicateNames=new Set(),duplicateIds=new Set();
 for(const raw of Array.isArray(categories)?categories:[]){
  const c=typeof raw==='string'?{id:raw,name:raw}:raw;
  if(typeof c?.name!=='string'||!c.name.trim())continue;
  if(names.has(c.name))duplicateNames.add(c.name);else names.set(c.name,c);
  if(c.id!=null){const id=String(c.id);if(ids.has(id))duplicateIds.add(id);else ids.set(id,c);}
 }
 return name=>{
  let c=names.get(name);const seen=new Set();
  while(c){
   if(duplicateNames.has(c.name)||seen.has(c)||c.id!=null&&duplicateIds.has(String(c.id)))return null;
   seen.add(c);
   if(c.parentId==null||c.parentId==='')return editorialCategoryKind(c.name);
   c=ids.get(String(c.parentId));
  }
  return null;
 };
}
export function smartAvailablePriceCents(product){
 if(getProductAvailableStock(product)<=0)return null;
 const prices=Array.isArray(product?.variants)&&product.variants.length>0
  ?[...getCustomProductVariants(product),...getSizeColorInventoryVariants(product)].filter(v=>v.stock>0).map(v=>v.priceGEL)
  :[getProductStartingPrice(product)];
 // Round up, not down, to avoid displaying a combination below its actual amount.
 const valid=prices.filter(p=>typeof p==='number'&&Number.isFinite(p)&&p>=0&&p<=100000).map(p=>Math.ceil(p*100-1e-8));
 return valid.length?Math.min(...valid):null;
}
// Budget-based category suggestions only. No gender, size, occasion or aesthetic fit is inferred.
export function buildEditorialShoppingSets(products,categories,ready,budget){
 const cap=smartBudgetCents(budget);if(cap===null||ready!==true)return [];
 const kind=categoryGroups(categories),groups={clothing:[],shoes:[],accessories:[]};
 for(const [id,product] of indexNexusPublishedProducts(products,ready)){
  const group=kind(product.category),cents=smartAvailablePriceCents(product);
  if(!group||cents===null||cents>cap)continue;
  groups[group].push({id,product,cents,group});
 }
 for(const group of Object.keys(groups))groups[group]=groups[group].sort((a,b)=>a.cents-b.cents||a.id.localeCompare(b.id)).slice(0,8);
 const complete=[],partial=[];
 for(const clothing of groups.clothing)for(const shoes of groups.shoes){
  const pair=clothing.cents+shoes.cents;if(pair>cap)continue;
  partial.push({items:[clothing,shoes],totalCents:pair});
  for(const accessory of groups.accessories){const totalCents=pair+accessory.cents;if(totalCents<=cap)complete.push({items:[clothing,shoes,accessory],totalCents});}
 }
 const order=(a,b)=>a.totalCents-b.totalCents||a.items.map(x=>x.id).join('|').localeCompare(b.items.map(x=>x.id).join('|'));
 // Prefer combinations covering three categories; return at most three distinct sets.
 return [...complete.sort(order),...partial.sort(order)].slice(0,3);
}
