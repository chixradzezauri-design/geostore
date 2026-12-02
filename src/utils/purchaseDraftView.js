import {purchaseLineKey} from './adminPurchaseApi.js';
import {purchaseDraftTetri} from './adminPurchaseFinance.js';

// Only filter the catalog options already validated for this supplier.
export function purchaseDraftOptions(eligible,lines,index,query=''){
 const line=lines[index];
 const own=line?.product_id?purchaseLineKey(line.product_id,line.variant_id):null;
 const used=new Set(lines.filter((_,i)=>i!==index).filter(l=>l.product_id).map(l=>purchaseLineKey(l.product_id,l.variant_id)));
 const q=String(query).trim().toLowerCase();
 return eligible.filter(option=>{
  const key=purchaseLineKey(option.product_id,option.variant_id);
  return key===own||(!used.has(key)&&(!q||option.label.toLowerCase().includes(q)||option.product_id.toLowerCase().includes(q)));
 });
}
export function purchaseDraftPreview(lines,eligible){
 const keys=new Set(eligible.map(p=>purchaseLineKey(p.product_id,p.variant_id)));
 const counts=new Map();
 for(const line of lines){if(line.product_id){const key=purchaseLineKey(line.product_id,line.variant_id);counts.set(key,(counts.get(key)||0)+1);}}
 return lines.map(line=>{
  const key=purchaseLineKey(line.product_id,line.variant_id);
  if(!line.product_id)return {status:'empty',total:null};
  if(!keys.has(key))return {status:'unavailable',total:null};
  if(counts.get(key)>1)return {status:'duplicate',total:null};
  const total=purchaseDraftTetri([line]);
  return {status:total===null?'incomplete':'ready',total};
 });
}
export function purchaseDraftHasInput(lines){
 return lines.some(line=>Boolean(line.product_id||line.quantity!==''||line.unit_cost!==''));
}
