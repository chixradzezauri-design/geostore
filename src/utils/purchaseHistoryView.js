// Presentation only: summarize already verified purchase history, never change inventory.
export const PURCHASE_HISTORY_PAGE_SIZE=10;
export function purchaseReceiptProgress(lines){
 if(!Array.isArray(lines)||!lines.length)return null;
 let ordered=0,received=0;
 for(const line of lines){
  if(!Number.isSafeInteger(line.quantity)||line.quantity<1||line.quantity>1000000||!Number.isSafeInteger(line.received_quantity)||line.received_quantity<0||line.received_quantity>line.quantity)return null;
  ordered+=line.quantity;received+=line.received_quantity;
  if(!Number.isSafeInteger(ordered))return null;
 }
 return {ordered,received,remaining:ordered-received,percent:Math.floor(received/ordered*10000)/100};
}
export function purchaseHistoryView(orders,{status='all',supplier='all',search='',sort='recent',page=1}={}){
 const query=String(search).trim().toLowerCase();
 const counts={all:orders.length,draft:0,approved:0,partial:0,received:0,cancelled:0};
 const suppliers=new Map();
 for(const order of orders){
  if(Object.hasOwn(counts,order.status)&&order.status!=='all')counts[order.status]++;
  suppliers.set(order.supplier_id,order.supplier_name);
 }
 const matches=orders.filter(o=>(status==='all'||o.status===status)&&(supplier==='all'||o.supplier_id===supplier)&&(!query||[o.id,o.supplier_name,...o.admin_purchase_lines.flatMap(l=>[l.product_name,l.variant_name,l.product_id])].some(v=>typeof v==='string'&&v.toLowerCase().includes(query))));
 matches.sort((a,b)=>(sort==='oldest'?Date.parse(a.created_at)-Date.parse(b.created_at):Date.parse(b.created_at)-Date.parse(a.created_at))||a.id.localeCompare(b.id));
 const pages=Math.max(1,Math.ceil(matches.length/PURCHASE_HISTORY_PAGE_SIZE)),current=Math.max(1,Math.min(pages,Number.isSafeInteger(page)?page:1));
 return {counts,suppliers:[...suppliers].map(([id,name])=>({id,name})).sort((a,b)=>a.name.localeCompare(b.name,'ka')||a.id.localeCompare(b.id)),total:matches.length,pages,page:current,rows:matches.slice((current-1)*PURCHASE_HISTORY_PAGE_SIZE,current*PURCHASE_HISTORY_PAGE_SIZE)};
}
