import React,{useState,useEffect,useRef,useMemo} from 'react';
import {purchaseDraftOptions,purchaseDraftPreview,purchaseDraftHasInput} from '../utils/purchaseDraftView.js';
import {purchaseHistoryView} from '../utils/purchaseHistoryView.js';
import PurchaseReceiptProgress from './PurchaseReceiptProgress.jsx';
import {createAdminPurchaseApi,normalizePurchaseLines,purchaseOperationConfirmed,purchaseCatalogOptions,purchaseLineKey} from '../utils/adminPurchaseApi.js';
import {formatPurchaseTetri,purchaseDraftTetri,summarizePurchaseFinance} from '../utils/adminPurchaseFinance.js';
import AdminPurchasePayments from './AdminPurchasePayments.jsx';
import AdminSupplierBalance from './AdminSupplierBalance.jsx';
import {paymentOperationConfirmed,correctionOperationConfirmed} from '../utils/adminPurchasePayments.js';
const initial=()=>[{product_id:'',variant_id:null,quantity:'',unit_cost:''}];
const control='min-h-11 min-w-0 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-white text-sm disabled:opacity-50';
const button='min-h-11 rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-bold text-white disabled:opacity-50';
const labels={draft:'მონახაზი',approved:'დამტკიცებული',partial:'ნაწილობრივ მიღებული',received:'მიღებული',cancelled:'გაუქმებული'};
const lineLabel=l=>l?l.product_name+(l.variant_name?' · '+l.variant_name:''):'';
const money=v=>Number(v).toFixed(2)+' ₾';
export default function AdminPurchaseWorkspace({adminUserId,loadSession,supabaseUrl,apiKey,products=[],refreshProducts}){
 const [phase,setPhase]=useState('loading'),[error,setError]=useState(''),[notice,setNotice]=useState('');
 const [suppliers,setSuppliers]=useState([]),[orders,setOrders]=useState([]),[hasMore,setHasMore]=useState(false);
 const [supplierId,setSupplierId]=useState(''),[lines,setLines]=useState(initial),[selected,setSelected]=useState(''),[receiveQty,setReceiveQty]=useState({});
 const [status,setStatus]=useState('all'),[pending,setPending]=useState(null);
 const [financeSupplier,setFinanceSupplier]=useState('all');
 const [catalogQuery,setCatalogQuery]=useState('');
 const [historySearch,setHistorySearch]=useState(''),[historySupplier,setHistorySupplier]=useState('all'),[historySort,setHistorySort]=useState('recent'),[historyPage,setHistoryPage]=useState(1);
 const history=useMemo(()=>purchaseHistoryView(phase==='ready'?orders:[],{status,supplier:historySupplier,search:historySearch,sort:historySort,page:historyPage}),[phase,orders,status,historySupplier,historySearch,historySort,historyPage]);
 const detailHeading=useRef(null);
 const focusDetail=useRef(false);
 useEffect(()=>{if(focusDetail.current&&phase==='ready'&&detailHeading.current){focusDetail.current=false;detailHeading.current.focus({preventScroll:true});detailHeading.current.scrollIntoView({block:'start',behavior:'auto'});}},[selected,phase]);
 const active=useRef(false),generation=useRef(0),lock=useRef(null),pendingRef=useRef(null);
 const ready=phase==='ready'&&!pending,busy=phase==='loading'||phase==='saving';
 const supplier=suppliers.find(s=>s.id===supplierId&&s.is_active);
 const eligible=useMemo(()=>purchaseCatalogOptions(products,supplier?.name),[products,supplier?.name]);
 const linePreviews=useMemo(()=>purchaseDraftPreview(lines,eligible),[lines,eligible]);
 const readyLines=linePreviews.filter(line=>line.status==='ready').length;
 const matchingCatalog=useMemo(()=>purchaseDraftOptions(eligible,[],0,catalogQuery),[eligible,catalogQuery]);
 const clean=normalizePurchaseLines(lines);
 const valid=Boolean(supplier&&clean&&clean.every(l=>eligible.some(p=>purchaseLineKey(p.product_id,p.variant_id)===purchaseLineKey(l.product_id,l.variant_id))));
 const currentOrder=orders.find(o=>o.id===selected);
 const draftTetri=purchaseDraftTetri(lines);
 const finance=useMemo(()=>{if(phase!=='ready')return null;try{return summarizePurchaseFinance(orders);}catch{return null;}},[phase,orders]);
 const financeRow=financeSupplier==='all'?finance?.total:finance?.suppliers.find(s=>s.id===financeSupplier);
 const selectedFinance=finance?.byOrder.get(selected);
 const setOperation=op=>{pendingRef.current=op;setPending(op);};
 async function run(op=null,checkOnly=false){
  if(!active.current||lock.current||op&&!checkOnly&&pendingRef.current&&pendingRef.current!==op)return;
  const token={},version=generation.current;lock.current=token;
  const current=()=>active.current&&generation.current===version&&lock.current===token;
  const api=createAdminPurchaseApi({loadSession,expectedUserId:adminUserId,supabaseUrl,apiKey,isCurrent:current});
  setPhase(op&&!checkOnly?'saving':'loading');setError('');setNotice('');
  if(op)setOperation(op);
  let ack=false;
  try{
   if(op&&!checkOnly){
    if(op.type==='create')await api.create(op.orderId,op.supplierId,op.lines);
    else if(op.type==='transition')await api.transition(op.order,op.action);
    else if(op.type==='payment')await api.recordPayment(op);
    else if(op.type==='correction')await api.correctPayment(op);
    else await api.receive(op.order,op.line,op.receiptId,op.quantity);
    ack=true;
   }
   const nextSuppliers=await api.suppliers();
   const listing=await api.list();
   let exact=null;
   if(op)exact=await api.get(op.orderId);
   if(!current())return;
   setSuppliers(nextSuppliers);setOrders(listing.orders);setHasMore(listing.hasMore);
   if(op){
    const confirmed=op.type==='payment'?(exact&&paymentOperationConfirmed(await api.payments(exact),op)):op.type==='correction'?(exact&&correctionOperationConfirmed(await api.payments(exact),op)):purchaseOperationConfirmed(op,exact);
    if(!current())return;
    if(!confirmed)throw Error('მოქმედება ისტორიაში ჯერ ვერ დადასტურდა. გადაამოწმეთ ან გაიმეორეთ იგივე მოთხოვნა.');
    setOperation(null);setSelected(exact.id);
    if(op.type==='create'){setLines(initial());setSupplierId('');setCatalogQuery('');}
    if(op.type==='receive'){setReceiveQty({});if(refreshProducts)void Promise.resolve().then(refreshProducts).catch(()=>{});}
    setNotice('მოქმედება და ისტორია სერვერზე დადასტურებულია.');
    setOrders(listing.orders.some(o=>o.id===exact.id)?listing.orders.map(o=>o.id===exact.id?exact:o):[exact,...listing.orders].slice(0,101));
   }
   setPhase('ready');
  }catch(err){
   if(!current())return;
   setPhase('error');setOrders([]);setSuppliers([]);
   setError((ack?'სერვერის პასუხი მიღებულია, მაგრამ ისტორია ვერ დადასტურდა. ':'მოთხოვნა ვერ დადასტურდა. ')+(err?.message||'ქსელის შეცდომა'));
  }finally{if(lock.current===token)lock.current=null;}
 }
 useEffect(()=>{active.current=true;generation.current++;void run();return()=>{active.current=false;generation.current++;lock.current=null;};},[adminUserId]);
 const start=op=>{if(ready&&!lock.current)void run(op);};
 function create(e){
  e.preventDefault();if(!ready||!valid)return;
  if(!window.confirm('შეიქმნას შესყიდვის მონახაზი? მარაგი ჯერ არ შეიცვლება.'))return;
  if(!globalThis.crypto?.randomUUID){setError('უსაფრთხო ID ვერ შეიქმნა.');return;}
  start({type:'create',orderId:crypto.randomUUID(),supplierId,lines:clean});
 }
 function transition(order,action){
  if(!ready||!window.confirm(action==='approve'?'დამტკიცდეს შესყიდვა? მარაგი ჯერ არ შეიცვლება.':'გაუქმდეს შესყიდვა?'))return;
  start({type:'transition',orderId:order.id,order,action});
 }
 function correctPayment(order,record,reason){
  if(!ready||record.correction||!window.confirm('გაუქმდეს მცდარი ჩანაწერი '+formatPurchaseTetri(BigInt(record.amount_tetri))+'? დავალიანება გაიზრდება; საბანკო დაბრუნება არ შესრულდება.'))return;
  if(!globalThis.crypto?.randomUUID){setError('უსაფრთხო ID ვერ შეიქმნა.');return;}
  start({type:'correction',orderId:order.id,order,paymentId:record.id,correctionId:crypto.randomUUID(),amountTetri:record.amount_tetri,reason});
 }
 function recordPayment(order,payment){
  if(!ready||!window.confirm('დაფიქსირდეს უკვე განხორციელებული გადახდა: '+formatPurchaseTetri(BigInt(payment.amount_tetri))+'? თანხა ავტომატურად არ გადაირიცხება.'))return;
  if(!globalThis.crypto?.randomUUID){setError('უსაფრთხო ID ვერ შეიქმნა.');return;}
  start({type:'payment',orderId:order.id,order,paymentId:crypto.randomUUID(),payment});
 }
 function receive(order,line){
  const qty=Number(receiveQty[line.id]);
  if(!ready||!Number.isSafeInteger(qty)||qty<1||qty>line.quantity-line.received_quantity)return;
  if(!window.confirm('მიღებულია '+qty+' ერთეული? დადასტურების შემდეგ მარაგი გაიზრდება.'))return;
  if(!globalThis.crypto?.randomUUID){setError('უსაფრთხო ID ვერ შეიქმნა.');return;}
  start({type:'receive',orderId:order.id,order,line,quantity:qty,receiptId:crypto.randomUUID()});
 }
 return <section className="admin-purchase-workspace min-w-0 space-y-4" aria-labelledby="admin-purchase-title" aria-busy={busy}>
  <div className="flex flex-wrap justify-between gap-2"><div className="min-w-0"><h3 id="admin-purchase-title" tabIndex={-1} className="text-sm font-black text-white">მომწოდებლების შესყიდვები</h3><p className="text-xs text-slate-400">მონახაზი, დამტკიცება და ნაწილობრივი მიღება · საბაზისო და ვარიანტების მარაგი</p></div><button type="button" className={button} disabled={busy} onClick={()=>void run(pendingRef.current,true)}>შესყიდვების განახლება</button></div>
  <p role="status" data-purchase-state={phase} className="text-xs text-slate-300">{phase==='ready'?'სერვერული ისტორია დადასტურებულია':phase==='loading'?'იტვირთება…':phase==='saving'?'მოქმედება მოწმდება…':'ისტორია ვერ დადასტურდა'}</p>
  {error&&<p role="alert" className="text-xs text-amber-200 break-words">{error}</p>}{notice&&<p role="status" className="text-xs text-emerald-300">{notice}</p>}
  {pending&&<div className="rounded-xl border border-amber-500/30 p-3 space-y-2"><p className="text-xs text-amber-200 break-all">მოსამოწმებელი მოთხოვნა: {pending.correctionId||pending.paymentId||pending.receiptId||pending.orderId}. სხვა მოქმედებები დაბლოკილია. ისტორია გადაამოწმეთ მოქმედების გამეორებამდე.</p><button type="button" className={button} disabled={busy} onClick={()=>void run(pending,true)}>შედეგის გადამოწმება</button> <button type="button" className={button} disabled={busy} onClick={()=>void run(pending)}>იგივე მოთხოვნის გამეორება</button></div>}
  <form onSubmit={create} className="admin-unified-purchase-draft space-y-2" aria-label="ახალი შესყიდვის მონახაზი">
   <div className="admin-video05-draft-heading"><svg viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path d="M10 9 29 5 40 12 21 17Z" fill="#b5e5ca"/><path d="M10 9 21 17 21 42 10 34Z" fill="#378f70"/><path d="M21 17 40 12 40 37 21 42Z" fill="#176047"/><path d="M24 23 36 20M24 29 36 26M24 35 32 33" stroke="#d9f5e7" strokeWidth="2" strokeLinecap="round"/></svg><div><h4 className="text-sm font-bold text-white">ახალი შესყიდვის მონახაზი</h4><p className="text-xs text-slate-400">მონახაზი მარაგს არ ცვლის.</p></div></div>
   <label className="block text-xs text-slate-300">მომწოდებელი<select aria-label="შესყიდვის მომწოდებელი" className={control} disabled={!ready} value={supplierId} onChange={e=>{if(purchaseDraftHasInput(lines)&&!window.confirm('მომწოდებლის შეცვლისას მიმდინარე მონახაზი გასუფთავდება. გაგრძელება?'))return;setSupplierId(e.target.value);setLines(initial());setCatalogQuery('');}}><option value="">აირჩიეთ</option>{suppliers.filter(s=>s.is_active).map(s=><option key={s.id} value={s.id}>{s.name}</option>)}</select></label>
   {supplier&&<div className="admin-video05-catalog-search"><label>პროდუქტის / ვარიანტის ძიება<input type="search" aria-label="შესყიდვის კატალოგის ძიება" className={control} disabled={!ready} value={catalogQuery} onChange={e=>setCatalogQuery(e.target.value)} placeholder="სახელი, ვარიანტი ან პროდუქტის ID"/></label>{catalogQuery&&<button type="button" className={button} onClick={()=>setCatalogQuery('')}>ძიების გასუფთავება</button>}<p role="status" className="text-xs text-slate-400">ნაპოვნია {matchingCatalog.length} / {eligible.length} პოზიცია · არჩეული პოზიციები შენარჩუნებულია</p></div>}
   {lines.map((line,i)=>{const preview=linePreviews[i],choice=eligible.find(p=>purchaseLineKey(p.product_id,p.variant_id)===purchaseLineKey(line.product_id,line.variant_id));return <div key={i} className="admin-unified-purchase-line grid grid-cols-1 sm:grid-cols-3 gap-2 rounded-xl border border-slate-700 p-2" data-video05-line-state={preview.status}><div className="admin-video05-line-header"><strong>პოზიცია {i+1}</strong><span>{preview.status==='ready'?'გამართულია':preview.status==='unavailable'?'აღარ არის ხელმისაწვდომი':preview.status==='duplicate'?'დუბლირებულია':'შესავსებია'}</span></div><label className="text-xs text-slate-300">პროდუქტი<span className="admin-pro-native-control-boundary"><select aria-label={'შესყიდვის პროდუქტი '+(i+1)} className={control} disabled={!ready} value={line.product_id?purchaseLineKey(line.product_id,line.variant_id):''} onChange={e=>{const choice=eligible.find(p=>purchaseLineKey(p.product_id,p.variant_id)===e.target.value);setLines(old=>old.map((r,j)=>j===i?{...r,product_id:choice?.product_id||'',variant_id:choice?.variant_id??null}:r));}}><option value="">აირჩიეთ პროდუქტი / ვარიანტი</option>{line.product_id&&!choice&&<option value={purchaseLineKey(line.product_id,line.variant_id)} disabled>არჩეული პოზიცია აღარ არის ხელმისაწვდომი</option>}{purchaseDraftOptions(eligible,lines,i,catalogQuery).map(p=><option key={purchaseLineKey(p.product_id,p.variant_id)} value={purchaseLineKey(p.product_id,p.variant_id)}>{p.label} · {p.stock}</option>)}</select></span></label>
    {[['quantity','რაოდენობა',1,1000000,'1'],['unit_cost','ერთეულის ფასი ₾',0,1000000000,'0.01']].map(([field,label,min,max,step])=><label key={field} className="text-xs text-slate-300">{label}<span className="admin-pro-native-control-boundary"><input aria-label={label+' '+(i+1)} type="number" inputMode={field==='quantity'?'numeric':'decimal'} min={min} max={max} step={step} required className={control} disabled={!ready} value={line[field]} onChange={e=>setLines(old=>old.map((r,j)=>j===i?{...r,[field]:e.target.value}:r))}/></span></label>)}
    <div className="admin-video05-line-summary"><p>კატალოგში ნაჩვენები მარაგი: <strong>{choice?choice.stock:'—'}</strong></p><p>პოზიციის ჯამი: <strong>{formatPurchaseTetri(preview.total)}</strong></p>{lines.length>1&&<button type="button" disabled={!ready} className={button} onClick={()=>setLines(old=>old.filter((_,j)=>i!==j))}>ხაზის ამოღება</button>}</div></div>;})}
   {supplier&&!eligible.length&&<p className="text-xs text-amber-200">ამ მომწოდებელზე შესაბამისი პროდუქტი ან გამართული ვარიანტი არ არის. სახელები ზუსტად უნდა ემთხვეოდეს.</p>}
   <div className="admin-pro-purchase-total admin-video05-draft-total text-xs text-slate-300"><div><p>შევსებული პოზიციები: {readyLines} / {lines.length}</p><p>მონახაზის ჯამი: <strong className="text-white break-all">{formatPurchaseTetri(valid?draftTetri:null)}</strong></p></div><div className="admin-video05-draft-track" aria-hidden="true"><span style={{width:readyLines/lines.length*100+'%'}}/></div>{!valid&&<p>ჯამი გამოჩნდება ყველა პოზიციის სწორად შევსების შემდეგ.</p>}</div>
   <div className="flex flex-wrap gap-2"><button type="button" className={button} disabled={!ready||lines.length>=50} onClick={()=>setLines(old=>[...old,...initial()])}>პროდუქტის დამატება</button><button type="button" className={button} disabled={!ready} onClick={()=>{if(purchaseDraftHasInput(lines)&&!window.confirm('გასუფთავდეს შეუნახავი მონახაზი?'))return;setLines(initial());setSupplierId('');setCatalogQuery('');}}>მონახაზის გასუფთავება</button><button type="submit" className={button+' bg-emerald-800'} disabled={!ready||!valid}>შესყიდვის მონახაზის შექმნა</button></div>
  </form>
  {phase==='ready'&&<>
   <AdminSupplierBalance suppliers={suppliers} adminUserId={adminUserId} loadSession={loadSession} supabaseUrl={supabaseUrl} apiKey={apiKey}/>
   <section className="rounded-xl border border-slate-700 p-3 space-y-2" aria-label="შესყიდვების ფინანსური მიმოხილვა">
    <h4 className="text-sm font-bold text-white">შესყიდვების ფინანსური მიმოხილვა</h4>
    <p className="text-xs text-slate-400">მხოლოდ ჩატვირთული, დადასტურებული შესყიდვები ({orders.length}{hasMore?' · არასრული ისტორია':''}). თანხები არ ნიშნავს გადახდილ ფულს ან დავალიანებას.</p>
    {finance?<><label className="block text-xs text-slate-300">მომწოდებლის მიხედვით<select aria-label="ფინანსური მიმოხილვის მომწოდებელი" className={control} value={financeSupplier} onChange={e=>setFinanceSupplier(e.target.value)}><option value="all">ყველა</option>{finance.suppliers.map(s=><option key={s.id} value={s.id}>{s.name}</option>)}</select></label>
    {financeRow?<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">{[['დამტკიცებული შესყიდვები','committed'],['მიღებული საქონლის ღირებულება','received'],['მიუღებელი საქონლის ღირებულება','outstanding'],['მონახაზების ღირებულება','draft'],['გაუქმებული შესყიდვები','cancelled']].map(([label,key])=><div key={key} data-admin-pro-supply-metric={key} className="min-w-0 rounded-lg border border-slate-700 bg-slate-950/50 p-2"><p className="text-xs text-slate-400">{label}</p><p className="text-sm font-bold text-white break-all tabular-nums">{formatPurchaseTetri(financeRow[key])}</p></div>)}</div>:<p className="text-xs text-amber-200">არჩეული მომწოდებელი ამ ისტორიაში აღარ ჩანს.</p>}</>:<p role="alert" className="text-xs text-amber-200">ფინანსური მონაცემები ვერ დადასტურდა.</p>}
   </section>
   <section className="admin-video05-history" aria-labelledby="admin-video05-history-title">
   <h4 id="admin-video05-history-title" className="admin-unified-supply-section-heading text-sm font-bold text-white">შესყიდვების ისტორია</h4>
   <p className="text-xs text-slate-400">ჩატვირთულია {orders.length} ჩანაწერი{hasMore?' · ისტორია არასრულია (ბოლო 100 და საჭიროებისას დამატებით დადასტურებული ჩანაწერი)':''}. ეს არ არის სრული ფინანსური რეესტრი. რაოდენობები მხოლოდ ჩატვირთულ ჩანაწერებს ასახავს.</p>
   <div className="admin-video05-history-counts">{[['all','ყველა'],...Object.entries(labels)].map(([key,label])=><button type="button" key={key} data-video05-history-status={key} aria-pressed={status===key} onClick={()=>{setStatus(key);setHistoryPage(1);}}><span>{label}</span><strong>{history.counts[key]}</strong></button>)}</div>
   <div className="admin-video05-history-controls">
   <label>ძიება<input type="search" aria-label="შესყიდვების ისტორიის ძიება" className={control} value={historySearch} onChange={e=>{setHistorySearch(e.target.value);setHistoryPage(1);}} placeholder="მომწოდებელი, პროდუქტი ან ID"/></label>
   <label>ისტორიის სტატუსი<select aria-label="შესყიდვის სტატუსი" className={control} value={status} onChange={e=>{setStatus(e.target.value);setHistoryPage(1);}}><option value="all">ყველა</option>{Object.entries(labels).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></label>
   <label>მომწოდებელი<select aria-label="ისტორიის მომწოდებელი" className={control} value={historySupplier} onChange={e=>{setHistorySupplier(e.target.value);setHistoryPage(1);}}><option value="all">ყველა</option>{historySupplier!=='all'&&!history.suppliers.some(s=>s.id===historySupplier)&&<option value={historySupplier}>აღარ არის ჩატვირთულ ისტორიაში</option>}{history.suppliers.map(s=><option key={s.id} value={s.id}>{s.name}</option>)}</select></label>
   <label>დალაგება<select aria-label="შესყიდვების ისტორიის დალაგება" className={control} value={historySort} onChange={e=>{setHistorySort(e.target.value);setHistoryPage(1);}}><option value="recent">ახალი პირველად</option><option value="oldest">ძველი პირველად</option></select></label>
   </div>
   <div className="admin-video05-filter-result"><p role="status">ნაპოვნია {history.total} / {orders.length}</p>{(status!=='all'||historySupplier!=='all'||historySearch||historySort!=='recent')&&<button type="button" className={button} onClick={()=>{setStatus('all');setHistorySupplier('all');setHistorySearch('');setHistorySort('recent');setHistoryPage(1);}}>ისტორიის ფილტრების გასუფთავება</button>}</div>
   {history.total===0&&<p className="admin-video05-empty text-xs text-slate-400">{orders.length===0?'დადასტურებულ ისტორიაში შესყიდვები არ არის.':'ამ ფილტრებით შესყიდვა ვერ მოიძებნა.'}</p>}
   <div className="admin-video05-history-list">{history.rows.map(o=><button type="button" key={o.id} aria-pressed={selected===o.id} className={button+' block w-full text-left break-words admin-pro-purchase-row'} onClick={()=>{if(selected===o.id){detailHeading.current?.focus({preventScroll:true});detailHeading.current?.scrollIntoView({block:'start',behavior:'auto'});return;}focusDetail.current=true;setSelected(o.id);setReceiveQty({});}}><span className="admin-pro-purchase-identity"><strong>{o.supplier_name}</strong><small>{o.created_at.slice(0,10)} · {o.id.slice(0,8)} · პოზიციები: {o.admin_purchase_lines.length}</small>{finance?.byOrder.has(o.id)&&<small>ღირებულება: {formatPurchaseTetri(finance.byOrder.get(o.id).committed+finance.byOrder.get(o.id).draft+finance.byOrder.get(o.id).cancelled)}</small>}</span><span data-admin-pro-purchase-status={o.status}>{labels[o.status]}</span></button>)}</div>
   {history.pages>1&&<nav className="admin-video05-history-pages" aria-label="შესყიდვების ისტორიის გვერდები"><button type="button" className={button} disabled={history.page===1} onClick={()=>setHistoryPage(history.page-1)}>წინა</button><span role="status">{history.page} / {history.pages}</span><button type="button" className={button} disabled={history.page===history.pages} onClick={()=>setHistoryPage(history.page+1)}>შემდეგი</button></nav>}
   </section>
   {currentOrder&&<div className="admin-unified-purchase-detail rounded-xl border border-slate-700 p-3 space-y-3"><h4 ref={detailHeading} tabIndex={-1} className="admin-video05-history-detail-title text-white text-sm font-black break-words">{currentOrder.supplier_name} · {labels[currentOrder.status]}</h4>{!history.rows.some(o=>o.id===currentOrder.id)&&<p className="text-xs text-slate-400">გახსნილი შესყიდვა მიმდინარე გვერდზე არ ჩანს; დეტალები შენარჩუნებულია.</p>}<p className="text-xs text-slate-400 break-all">{currentOrder.id}</p>
    {selectedFinance&&<p className="text-xs text-slate-300 break-words">ღირებულება: {formatPurchaseTetri(selectedFinance.committed+selectedFinance.draft+selectedFinance.cancelled)} · მიღებული: {formatPurchaseTetri(selectedFinance.received)} · მიუღებელი (დამტკიცებული): {formatPurchaseTetri(selectedFinance.outstanding)}</p>}
    <PurchaseReceiptProgress lines={currentOrder.admin_purchase_lines} status={currentOrder.status}/>
    {currentOrder.admin_purchase_lines.map(l=><div key={l.id} className="admin-video05-receipt-line rounded-lg border border-slate-700 p-2 space-y-2"><p className="text-xs text-white break-words">{lineLabel(l)} · {money(l.unit_cost)} / ერთეული</p><p className="text-xs text-slate-300">შეკვეთილი {l.quantity} · მიღებული {l.received_quantity} · დარჩენილი {l.quantity-l.received_quantity}</p><PurchaseReceiptProgress lines={[l]} status={currentOrder.status}/>{['approved','partial'].includes(currentOrder.status)&&l.received_quantity<l.quantity&&<div className="flex flex-wrap gap-2"><input type="number" min="1" max={l.quantity-l.received_quantity} step="1" aria-label={'მისაღები რაოდენობა: '+lineLabel(l)} className={control+' flex-1'} value={receiveQty[l.id]||''} onChange={e=>setReceiveQty(old=>({...old,[l.id]:e.target.value}))}/><button type="button" className={button} disabled={!ready||!Number.isSafeInteger(Number(receiveQty[l.id]))||Number(receiveQty[l.id])<1||Number(receiveQty[l.id])>l.quantity-l.received_quantity} onClick={()=>receive(currentOrder,l)}>მიღების დადასტურება</button></div>}</div>)}
    <div className="flex flex-wrap gap-2">{currentOrder.status==='draft'&&<button type="button" className={button} disabled={!ready} onClick={()=>transition(currentOrder,'approve')}>დამტკიცება</button>}{['draft','approved'].includes(currentOrder.status)&&<button type="button" className={button} disabled={!ready} onClick={()=>transition(currentOrder,'cancel')}>გაუქმება</button>}</div>
    <AdminPurchasePayments key={currentOrder.id+':'+currentOrder.revision} order={currentOrder} adminUserId={adminUserId} loadSession={loadSession} supabaseUrl={supabaseUrl} apiKey={apiKey} ready={ready} onRecord={payment=>recordPayment(currentOrder,payment)} onCorrect={(record,reason)=>correctPayment(currentOrder,record,reason)}/>
    <h5 className="text-xs font-bold text-white">მიღების ისტორია</h5>{currentOrder.admin_purchase_receipts.length===0&&<p className="admin-video05-empty text-xs">მიღება ჯერ არ დაფიქსირებულა.</p>}{currentOrder.admin_purchase_receipts.map(r=><p key={r.id} className="admin-video05-receipt-record text-xs text-slate-300 break-words">{lineLabel(currentOrder.admin_purchase_lines.find(l=>l.id===r.line_id))} · {r.quantity} ერთეული · მარაგი {r.stock_before} → {r.stock_after} · {r.received_at.slice(0,10)}</p>)}
   </div>}
  </>}
  <p className="text-xs text-slate-400">მონახაზი მარაგს არ ცვლის. მხოლოდ მიღების სერვერული დადასტურება ზრდის მარაგს. არსებული პროდუქტის ფასი და თვითღირებულება უცვლელია. ვარიანტის მიღებისას იცვლება მხოლოდ არჩეული ვარიანტის მარაგი.</p>
 </section>;
}
