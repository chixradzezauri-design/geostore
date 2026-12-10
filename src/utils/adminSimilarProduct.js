import {validateAdminOptionDraft} from './adminVariantDraftSafety.js';
import {validateProductVariants,validateSizeColorInventoryVariants} from './productValidation.js';
const fields=['category','vendor','description','material','durability','brand','model','cpu','ram','storage','gpu','os'];
export function buildSimilarProductDraft(source,createId,allowMatrix) {
  if(!source||typeof source!=='object'||typeof createId!=='function')return {ok:false};
  const form=Object.fromEntries(fields.map(key=>[key,String(source[key]??'')]));
  form.screenSize=String(source.screenSize??source.screen_size??'');
  form.tags=Array.isArray(source.tags)?source.tags.map(String).join(', '):'';
  const options=(camel,snake)=>{
    const values=source[camel]??source[snake]??[];
    if(!Array.isArray(values)||values.some(v=>typeof v!=='string'||v.includes(',')))return null;
    const parsed=validateAdminOptionDraft(values.join(','));
    return parsed.valid?parsed.options:null;
  };
  form.availableSizes=options('availableSizes','available_sizes');
  form.availableColors=options('availableColors','available_colors');
  if(!form.availableSizes||!form.availableColors)return {ok:false};
  Object.assign(form,{name:'',priceGEL:'',oldPriceGEL:'',purchaseCost:'',stock:'0',isFeatured:false});
  const rows=source.variants??[];
  if(!Array.isArray(rows)||!validateProductVariants(rows).valid)return {ok:false};
  const matrix=rows.filter(v=>v.variantType==='size_color');
  const custom=rows.filter(v=>v.variantType!=='size_color');
  if(matrix.length&&(!allowMatrix||custom.length||!validateSizeColorInventoryVariants(matrix,form.availableSizes,form.availableColors).valid))return {ok:false};
  const forbidden=new Set([String(source.id??''),String(source.sku??''),...rows.map(v=>String(v.id))]);
  const fresh=prefix=>{
    const id=createId(prefix);
    if(typeof id!=='string'||!id||id.length>80||forbidden.has(id))return null;
    forbidden.add(id);return id;
  };
  const sizeColorStock=matrix.map(v=>({id:fresh('szc'),name:[v.size,v.color].filter(Boolean).join(' / '),size:v.size??null,color:v.color??null,variantType:'size_color',priceGEL:0,stock:0}));
  const customVariants=custom.map(v=>({id:fresh('var'),name:String(v.name).trim(),priceGEL:0,stock:0}));
  if(!validateProductVariants([...sizeColorStock,...customVariants]).valid||!validateSizeColorInventoryVariants(sizeColorStock,form.availableSizes,form.availableColors).valid)return {ok:false};
  return {ok:true,form,sizeColorStock,customVariants};
}
