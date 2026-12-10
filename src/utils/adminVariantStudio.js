import {adminCatalogueStockValue} from './adminProductStatus.js';
import {validateAdminOptionDraft} from './adminVariantDraftSafety.js';
// Read-only UI helpers; never create IDs or modify an existing variant.
export function adminVariantStockSummary(rows) {
  let total=0,available=0,out=0;
  for(const row of Array.isArray(rows)?rows:[]) {
    const n=adminCatalogueStockValue(row?.stock);
    if(n===null)continue;
    total+=n;
    if(n>0)available++;else out++;
  }
  return {total,available,out};
}
export function adminVariantDimensionValues(rows,field) {
  if(!['size','color'].includes(field))return [];
  return [...new Set((Array.isArray(rows)?rows:[]).map(row=>String(row?.[field]??'').trim()).filter(Boolean))];
}
export function adminVariantVisibleRows(rows,size='',color='') {
  return (Array.isArray(rows)?rows:[]).filter(row=>row&&(!size||String(row.size??'').trim()===size)&&(!color||String(row.color??'').trim()===color));
}
export function adminVariantPresetDraft(raw,value) {
  const current=validateAdminOptionDraft(raw);
  const option=String(value??'').trim();
  if(!current.valid||!option||option.includes(',')||current.options.some(v=>v.toLocaleLowerCase()===option.toLocaleLowerCase()))return null;
  const draft=[...current.options,option].join(', ');
  return validateAdminOptionDraft(draft).valid?draft:null;
}
const swatches=new Map(Object.entries({'შავი':'#222831','თეთრი':'#ffffff','ნაცრისფერი':'#87939a','ლურჯი':'#3566a8','წითელი':'#c84649','მწვანე':'#3b8060','ბეჟი':'#d6bea1','ყავისფერი':'#80543d','ვარდისფერი':'#d98fa7'}));
export function adminVariantColorSwatch(value) {return swatches.get(String(value??'').trim().toLocaleLowerCase())??null;}
