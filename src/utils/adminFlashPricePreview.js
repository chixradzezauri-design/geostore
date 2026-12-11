// Local read-only estimate: the server remains authoritative for eligibility and price writes.
const cents=value=>{
 if(typeof value!=='number'&&typeof value!=='string')return null;
 if(!/^\d+(?:\.\d{1,2})?$/.test(String(value).trim()))return null;
 const n=Math.round(Number(value)*100);
 return Number.isSafeInteger(n)&&n>=0?n:null;
};
export function previewFlashPrices(products,form,scheduled=false){
 const percent=cents(form?.discountPercent),category=String(form?.category??'').trim();
 if(!Array.isArray(products)||!category||percent===null||percent<=0||percent>=10000)return null;
 const rows=[],seen=new Set();
 const excluded={variants:0,invalid:0,existing:0,rounding:0};
 for(const p of products){
  if(!p||(category!=='ყველა'&&p.category!==category))continue;
  if(p.id==null||String(p.id)===''||seen.has(String(p.id))){excluded.invalid++;continue;}
  seen.add(String(p.id));
  if(p.variants!=null&&(!Array.isArray(p.variants)||p.variants.length)){excluded.variants++;continue;}
  const rawOld=p.oldPriceGEL??p.old_price_gel;
  const price=cents(p.priceGEL??p.price_gel),old=rawOld==null||rawOld===''?0:cents(rawOld);
  if(price===null||old===null){excluded.invalid++;continue;}
  const hasEnd=(p.flashSaleEndsAt??p.flash_sale_ends_at)!=null&&(p.flashSaleEndsAt??p.flash_sale_ends_at)!=='';
  if(scheduled&&(hasEnd||old>price)){excluded.existing++;continue;}
  const reference=scheduled?price:Math.max(price,old);
  // PostgreSQL numeric ROUND on a positive amount rounds exact half cents up.
  const sale=Number((BigInt(reference)*BigInt(10000-percent)+5000n)/10000n);
  if(reference<=0||sale>=reference){excluded.rounding++;continue;}
  rows.push({id:String(p.id),name:String(p.name||p.title||p.id),category:String(p.category??''),current:price,reference,sale,raisesPrice:sale>price,existing:hasEnd||old>price});
 }
 return {rows,excluded,count:rows.length,raisesPrice:rows.filter(r=>r.raisesPrice).length,existing:rows.filter(r=>r.existing).length};
}

export const MAX_FLASH_SELECTION=500;
// null/undefined means category mode; an empty array NEVER means all products.
export function selectedFlashRows(preview, ids){
 if(!Array.isArray(ids)||!ids.length||ids.length>MAX_FLASH_SELECTION||ids.some(id=>typeof id!=='string'||!id.trim()||id.length>200)||new Set(ids).size!==ids.length||!preview)return null;
 const chosen=new Set(ids);
 const rows=preview.rows.filter(row=>chosen.has(row.id));
 return rows.length===ids.length?rows:null;
}

// Only explicit IDs from the displayed eligible rows can be added. Never silently
// truncate a batch at the server limit or discard selections hidden by a filter.
export function mergeFlashVisibleSelection(preview, ids, visibleIds, remove=false){
 const valid=id=>typeof id==='string'&&id.trim()&&id.length<=200;
 if(!Array.isArray(ids)||ids.length>MAX_FLASH_SELECTION||ids.some(id=>!valid(id))||new Set(ids).size!==ids.length||
    !Array.isArray(visibleIds)||!visibleIds.length||visibleIds.some(id=>!valid(id))||new Set(visibleIds).size!==visibleIds.length||!Array.isArray(preview?.rows))return null;
 const eligible=new Set(preview.rows.map(row=>row.id));
 if(visibleIds.some(id=>!eligible.has(id)))return null;
 const visible=new Set(visibleIds);
 const next=remove?ids.filter(id=>!visible.has(id)):[...new Set([...ids,...visibleIds])];
 return next.length<=MAX_FLASH_SELECTION?next:null;
}

// Null/undefined are the only permitted category scope sentinels.
export function isMalformedFlashSelection(ids){
 return ids!=null&&!Array.isArray(ids);
}
export function summarizeFlashPreviewScope(preview,ids){
 if(!preview||isMalformedFlashSelection(ids))return null;
 const selected=Array.isArray(ids);
 const rows=selected?(ids.length?selectedFlashRows(preview,ids):[]):preview.rows;
 if(!rows)return null;
 return {count:rows.length,raisesPrice:rows.filter(row=>row.raisesPrice).length,existing:rows.filter(row=>row.existing).length};
}
