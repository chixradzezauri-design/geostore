import {normalizeSupplierDraft} from './adminSupplierApi.js';
// Presentation only. Preserve invalid and duplicate legacy rows for manual repair.
export function localVendorDirectory(rows,{search='',sort='name',page=1}={}){
 const list=Array.isArray(rows)?rows:[],names=new Map();
 for(const row of list){const name=String(row?.name??'').trim().toLowerCase();if(name)names.set(name,(names.get(name)||0)+1);}
 const entries=list.map((row,index)=>({row,index,valid:normalizeSupplierDraft(row),duplicate:(names.get(String(row?.name??'').trim().toLowerCase())||0)>1}));
 const query=String(search).trim().toLowerCase(),matches=entries.filter(e=>String(e.row?.name??'').toLowerCase().includes(query));
 const byName=(a,b)=>String(a.row?.name??'').localeCompare(String(b.row?.name??''),'ka')||a.index-b.index;
 matches.sort((a,b)=>{
  if(sort==='commission-high'||sort==='commission-low'){
   if(!a.valid||!b.valid)return Number(Boolean(b.valid))-Number(Boolean(a.valid))||byName(a,b);
   return (sort==='commission-high'?b.valid.commission-a.valid.commission:a.valid.commission-b.valid.commission)||byName(a,b);
  }
  return byName(a,b);
 });
 const pages=Math.max(1,Math.ceil(matches.length/12)),current=Math.min(pages,Math.max(1,Number.isSafeInteger(page)?page:1));
 return {total:list.length,matched:matches.length,invalid:entries.filter(e=>!e.valid).length,duplicates:entries.filter(e=>e.duplicate).length,pages,page:current,rows:matches.slice((current-1)*12,current*12)};
}
export function importReviewView(plan,filter='all',search='',page=1){
 if(!plan)return null;
 const groups=[['candidate',plan.candidates],['already',plan.already],['conflict',plan.conflicts],['invalid',plan.invalid]];
 const counts=Object.fromEntries(groups.map(([key,items])=>[key,items.length]));
 const query=String(search).trim().toLowerCase();
 const rows=groups.flatMap(([kind,items])=>items.map((item,index)=>({kind,item,index}))).filter(({kind,item})=>{
  if(filter!=='all'&&kind!==filter)return false;
  const names=kind==='conflict'?[...item.local.map(v=>v.name),item.server?.name]:[item?.name];
  return !query||names.some(name=>typeof name==='string'&&name.toLowerCase().includes(query));
 });
 const pages=Math.max(1,Math.ceil(rows.length/10)),current=Math.max(1,Math.min(pages,Number.isSafeInteger(page)?page:1));
 return {counts,total:rows.length,pages,page:current,rows:rows.slice((current-1)*10,current*10)};
}
