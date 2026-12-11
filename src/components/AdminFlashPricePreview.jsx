import React,{useMemo,useState} from 'react';
import {previewFlashPrices,selectedFlashRows,MAX_FLASH_SELECTION,mergeFlashVisibleSelection,summarizeFlashPreviewScope} from '../utils/adminFlashPricePreview.js';
const money=n=>(n/100).toFixed(2)+' ₾';
export default function AdminFlashPricePreview({products,form,scheduled,disabled,onSelectionChange}){
 const [query,setQuery]=useState('');
 const [onlyRisk,setOnlyRisk]=useState(false);
 const [limit,setLimit]=useState(12);
 const result=useMemo(()=>previewFlashPrices(products,form,scheduled),[products,form,scheduled]);
 const selected=Array.isArray(form.selectedIds);
 const ids=selected?form.selectedIds:[];
 const chosen=selectedFlashRows(result,ids);
 const scope=summarizeFlashPreviewScope(result,form.selectedIds);
 const toggle=id=>onSelectionChange(ids.includes(id)?ids.filter(x=>x!==id):ids.length<MAX_FLASH_SELECTION?[...ids,id]:ids);
 const filtered=useMemo(()=>result?.rows.filter(r=>(!onlyRisk||r.raisesPrice)&&[r.name,r.category,r.id].some(v=>v.toLocaleLowerCase('ka-GE').includes(query.trim().toLocaleLowerCase('ka-GE'))))??[],[result,query,onlyRisk]);
 const visibleRows=filtered.slice(0,limit);
 const visibleIds=visibleRows.map(row=>row.id);
 const visibleSelected=visibleIds.filter(id=>ids.includes(id)).length;
 const added=selected?mergeFlashVisibleSelection(result,ids,visibleIds):null;
 const removed=selected?mergeFlashVisibleSelection(result,ids,visibleIds,true):null;
 return <section className="admin-unified-flash-preview min-w-0 border p-3 space-y-3" aria-label="ფასების წინასწარი გამოთვლა">
  <h4 className="font-bold text-white">ფასების წინასწარი გამოთვლა</h4>
  <p className="text-slate-300 leading-relaxed">{scheduled?'დაგეგმილი აქცია: ამჟამად ფასდაკლებული ან აქციის ვადიანი პროდუქტები გამოტოვებულია. გაშვებისას პირობები თავიდან მოწმდება.':'დაუყოვნებელი აქცია: პროცენტი ითვლება თავდაპირველი ფასიდან; არსებული ფასდაკლება შეიძლება ჩანაცვლდეს.'} მონაცემები მხოლოდ ჩატვირთულ პროდუქტებს ასახავს. საბოლოო შედეგს სერვერი განსაზღვრავს.</p>
  <fieldset disabled={disabled} className="min-w-0 rounded-lg border border-slate-700 p-2 space-y-2">
   <legend className="px-1 font-bold">აქციის პროდუქტები</legend>
   <label className="flex items-center gap-2 min-h-11"><input type="radio" name="flash-product-scope" checked={!selected} onChange={()=>onSelectionChange(null)}/><span className="admin-flash-scope-caption">მთელი არჩეული კატეგორია</span></label>
   <label className="flex items-center gap-2 min-h-11"><input type="radio" name="flash-product-scope" checked={selected} onChange={()=>onSelectionChange([])}/><span className="admin-flash-scope-caption">მხოლოდ მონიშნული პროდუქტები</span></label>
   {selected&&<><p className="text-slate-300">მონიშნულია {ids.length} / {MAX_FLASH_SELECTION}. მონიშვნები შენარჩუნდება ძიებისას. განრიგშიც მხოლოდ მონიშნული პროდუქტები ჩაიწერება.</p><button type="button" className="min-h-11 rounded-lg border border-slate-600 px-3" onClick={()=>onSelectionChange([])}>მონიშვნების გასუფთავება</button>{ids.length>0&&!chosen&&<p role="alert" className="text-amber-200">ზოგი მონიშნული პროდუქტი აღარ შეესაბამება პირობებს. გაასუფთავეთ არჩევანი და მონიშნეთ თავიდან.</p>}</>}
  </fieldset>
  {!result?<p className="text-slate-400">შეიყვანეთ სწორი ფასდაკლების პროცენტი.</p>:<>
   <div className="admin-unified-flash-metrics grid grid-cols-2 sm:grid-cols-3 gap-2">
    {[[scope?.count??'—',selected?'მონიშნული შესაბამისი':'სავარაუდოდ შერჩეული'],[scope?.raisesPrice??'—','მიმდინარე ფასის ზრდა'],[Object.values(result.excluded).reduce((a,b)=>a+b,0),'კატეგორიაში გამოტოვებული']].map(([value,label])=><div key={label} className="min-w-0 rounded-lg border border-slate-700 p-2"><strong className="block text-lg tabular-nums text-white">{value}</strong><span className="break-words text-slate-300">{label}</span></div>)}
   </div>
   {scope?.raisesPrice>0&&<p role="alert" className="rounded-lg border border-amber-400/40 p-2 text-amber-200">ყურადღება: {scope.raisesPrice} შერჩეულ პროდუქტზე ახალი აქციის ფასი მიმდინარე ფასზე მაღალია.</p>}
   <p className="text-slate-400">გამოტოვებული: ვარიანტები {result.excluded.variants} · არსებული ფასდაკლება {result.excluded.existing} · ფასი უცვლელია {result.excluded.rounding} · არასრული მონაცემი {result.excluded.invalid}.</p>
   <div className="flex flex-wrap items-center gap-2"><label className="min-w-0 flex-1">პროდუქტის ძიება<input type="search" value={query} onChange={e=>{setQuery(e.target.value);setLimit(12);}} className="mt-1 block w-full min-w-0 min-h-11 rounded-lg bg-slate-950 border border-slate-600 p-2 text-white" placeholder="სახელი, კატეგორია ან ID"/></label><label className="flex min-h-11 items-center gap-2"><input type="checkbox" checked={onlyRisk} onChange={e=>{setOnlyRisk(e.target.checked);setLimit(12);}}/> მხოლოდ ფასის ზრდა</label></div>
   <p className="text-slate-400">{selected?'ძიება მხოლოდ სიას ფილტრავს; აქცია შეეხება მხოლოდ მონიშნულ პროდუქტებს.':'ძიება მხოლოდ წინასწარ სანახავ სიას ფილტრავს. აქცია კვლავ არჩეულ კატეგორიაზე მოქმედებს.'} ნაჩვენებია {Math.min(limit,filtered.length)} / {filtered.length}.</p>
   {selected&&visibleRows.length>0&&<div className="flex flex-wrap gap-2 items-center" aria-label="ხილული პროდუქტების მონიშვნა">
    <button type="button" disabled={disabled||!added||visibleSelected===visibleIds.length} onClick={()=>{if(added&&!disabled)onSelectionChange(added);}} className="min-h-11 rounded-lg border border-slate-600 px-3">ხილული პროდუქტების მონიშვნა ({visibleIds.length})</button>
    <button type="button" disabled={disabled||!removed||!visibleSelected} onClick={()=>{if(removed&&!disabled)onSelectionChange(removed);}} className="min-h-11 rounded-lg border border-slate-600 px-3">ხილული მონიშვნის მოხსნა ({visibleSelected})</button>
    {!added&&<p role="status">ჯგუფური მონიშვნა ვერ მოხერხდება, თუ არჩევანი 500 პროდუქტს გადააჭარბებს ან არჩევანი არასწორია.</p>}
    <p className="text-slate-300 w-full">მოქმედება ეხება მხოლოდ ამჟამად ნაჩვენებ პროდუქტებს; სხვა მონიშვნები არ იცვლება.</p>
   </div>}
   <div className="grid gap-2 max-h-96 overflow-y-auto">{visibleRows.map(row=><div key={row.id} data-admin-flash-price-risk={row.raisesPrice ? "increase" : "normal"} className="admin-unified-flash-price-row min-w-0 rounded-lg border border-slate-700 p-2 grid gap-1 sm:grid-cols-2"><label className="min-w-0 break-words font-bold text-white flex items-center gap-2 min-h-11">{selected&&<input type="checkbox" className="shrink-0" checked={ids.includes(row.id)} disabled={disabled||(!ids.includes(row.id)&&ids.length>=MAX_FLASH_SELECTION)} onChange={()=>toggle(row.id)} aria-label={row.name+' მონიშვნა'}/>}<span className="min-w-0 break-words">{row.name}</span></label><div className="admin-unified-flash-price-pair"><span>მიმდინარე <strong>{money(row.current)}</strong></span><span>აქციის ფასი <strong>{money(row.sale)}</strong></span>{row.reference!==row.current&&<small className="block text-slate-400">საწყისი: {money(row.reference)}</small>}{row.raisesPrice&&<small className="admin-unified-flash-price-warning">ფასი იზრდება</small>}</div></div>)}</div>
   {!filtered.length&&<p>შესაბამისი პროდუქტი არ მოიძებნა.</p>}
   {selected&&<p className="text-slate-300">მონიშნულიდან ფასის ზრდა: {scope?.raisesPrice??'—'}.</p>}
   {limit<filtered.length&&<button type="button" onClick={()=>setLimit(n=>n+24)} className="min-h-11 rounded-lg border border-slate-600 px-3">მეტის ნახვა</button>}
  </>}
 </section>;
}
