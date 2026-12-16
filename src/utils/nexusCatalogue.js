// Explicit admin mappings only. Never infer a product from a demo title.
import {normalizeNexusProductId,normalizeNexusImage} from './nexusStudio.js';
import {productPath} from './catalogueSeo.js';
import {getProductAvailableStock,getProductStartingPrice} from './productVariants.js';
export function indexNexusPublishedProducts(products,ready){
 const index=new Map(),duplicate=new Set();
 if(ready!==true||!Array.isArray(products))return index;
 for(const product of products){
  const id=normalizeNexusProductId(product?.id);
  if(!id||!productPath(id)||duplicate.has(id))continue;
  if(index.has(id)){index.delete(id);duplicate.add(id);continue;}
  // Track hidden identities too so ambiguous duplicates fail closed.
  index.set(id,product);
 }
 for(const [id,product] of index)if(product.isPublished!==true||product.is_published===false||typeof product.name!=='string'||!product.name.trim())index.delete(id);
 return index;
}
export function resolveNexusProduct(index,rawId){
 const id=normalizeNexusProductId(rawId),product=id&&index instanceof Map?index.get(id):null;
 if(!product||product.isPublished!==true||product.is_published===false||normalizeNexusProductId(product.id)!==id)return null;
 const stock=getProductAvailableStock(product),price=getProductStartingPrice(product);
 return {id,name:product.name,path:productPath(id),available:Number.isFinite(stock)&&stock>0,price:Number.isFinite(price)&&price>=0?price:null,hasVariants:Array.isArray(product.variants)&&product.variants.length>0};
}
export function searchNexusPublishedProducts(index,query='',limit=60){
 if(!(index instanceof Map))return [];
 const q=String(query||'').trim().toLowerCase().slice(0,120);
 const count=Number.isSafeInteger(limit)?Math.max(0,Math.min(100,limit)):60;
 const results=[];
 for(const [id,product] of index){
  if(results.length>=count)break;
  if(!q||[product.name,product.category,product.sku,id].some(value=>String(value||'').toLowerCase().includes(q))){
   const row=resolveNexusProduct(index,id);
   if(row)results.push(row);
  }
 }
 return results;
}

// Editorial media must never imply an unmapped demo object is a real product.
export function resolveNexusEditorialMedia(item,index,links){
 const key=item?.demoKey,id=key&&links&&Object.hasOwn(links,key)?links[key]:null;
 const linked=resolveNexusProduct(index,id);
 const image=linked?normalizeNexusImage(index.get(linked.id)?.image):'';
 if(image)return {image,kind:'catalogue',name:linked.name};
 const demoImage=normalizeNexusImage(item?.image);
 return {image:demoImage,kind:demoImage?'demo':'missing',name:null};
}
