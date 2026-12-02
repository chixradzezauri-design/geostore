// Read-only view of already verified supplier rows; does not alter server order or revisions.
export const SUPPLIERS_PER_PAGE=12;
export function supplierDirectoryView(rows,{search='',filter='all',sort='name',page=1}={}) {
  const needle=String(search).trim().toLowerCase();
  const matched=(Array.isArray(rows)?rows:[]).filter(row=>(filter==='all'||(filter==='active'&&row.is_active)||(filter==='archived'&&!row.is_active))&&row.name.toLowerCase().includes(needle));
  const byName=(a,b)=>a.name.localeCompare(b.name,'ka')||a.id.localeCompare(b.id);
  matched.sort((a,b)=>{
    if(sort==='commission-high')return b.commission-a.commission||byName(a,b);
    if(sort==='commission-low')return a.commission-b.commission||byName(a,b);
    if(sort==='recent')return Date.parse(b.updated_at)-Date.parse(a.updated_at)||byName(a,b);
    return byName(a,b);
  });
  const pages=Math.max(1,Math.ceil(matched.length/SUPPLIERS_PER_PAGE));
  const current=Math.min(pages,Math.max(1,Number.isSafeInteger(page)?page:1));
  return {total:matched.length,pages,page:current,rows:matched.slice((current-1)*SUPPLIERS_PER_PAGE,current*SUPPLIERS_PER_PAGE)};
}
