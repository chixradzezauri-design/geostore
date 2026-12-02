import React, { useState, useRef, useEffect, useMemo } from 'react';
import { createAdminSupplierApi, normalizeSupplierDraft, planLegacySupplierImport } from '../utils/adminSupplierApi.js';
import { supplierDirectoryView } from '../utils/supplierDirectoryView.js';
import {importReviewView} from '../utils/localVendorReview.js';
const blank={name:'',commission:''};
const control='min-h-11 min-w-0 max-w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-white text-sm';
const action='min-h-11 rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-bold text-white disabled:opacity-50';
export default function AdminSupplierWorkspace({adminUserId,loadSession,supabaseUrl,apiKey,localRows}){
  const [rows,setRows]=useState([]);
  const [phase,setPhase]=useState('loading');
  const [error,setError]=useState('');
  const [notice,setNotice]=useState('');
  const [draft,setDraft]=useState(blank);
  const [editing,setEditing]=useState(null);
  const [search,setSearch]=useState('');
  const [filter,setFilter]=useState('all');
  const [sort,setSort]=useState('name');
  const [page,setPage]=useState(1);
  const [importFilter,setImportFilter]=useState('all'),[importSearch,setImportSearch]=useState(''),[importPage,setImportPage]=useState(1);
  const editHeadingRef=useRef(null);
  const generation=useRef(0),active=useRef(false),operation=useRef(null);
  const ready=phase==='ready';
  const busy=phase==='loading'||phase==='saving';
  const plan=useMemo(()=>ready?planLegacySupplierImport(localRows,rows):null,[localRows,rows,ready]);
  const importReview=useMemo(()=>importReviewView(plan,importFilter,importSearch,importPage),[plan,importFilter,importSearch,importPage]);
  const directory=useMemo(()=>supplierDirectoryView(rows,{search,filter,sort,page}),[rows,search,filter,sort,page]);
  const matching=directory.rows;
  const editCurrent=editing===null||rows.some(row=>row.id===editing.id&&row.revision===editing.revision);
  const validated=normalizeSupplierDraft(draft);
  const duplicate=validated&&rows.some(row=>row.id!==editing?.id&&row.name.toLowerCase()===validated.name.toLowerCase());
  async function run(kind,write,{clearDraft=false}={}){
    if(!active.current||operation.current||kind==='saving'&&!ready)return;
    const token={},version=generation.current;
    operation.current=token;
    const current=()=>active.current&&generation.current===version&&operation.current===token;
    const api=createAdminSupplierApi({loadSession,expectedUserId:adminUserId,supabaseUrl,apiKey,isCurrent:current});
    setPhase(kind);setError('');setNotice('');
    let acknowledged=false;
    try{
      if(write){
        await write(api);
        if(!current())return;
        acknowledged=true;
      }
      const latest=await api.list();
      if(!current())return;
      setRows(latest);setPhase('ready');
      if(acknowledged){setNotice('ცვლილება სერვერზე დადასტურებულია.');if(clearDraft){setDraft(blank);setEditing(null);}}
    }catch(err){
      if(!current())return;
      setRows([]);setPhase('error');
      setError((acknowledged?'ცვლილება დადასტურებულია, მაგრამ სია ხელახლა ვერ ჩაიტვირთა. ':'მოთხოვნის შედეგი ვერ დადასტურდა. ')+(err?.message||'ქსელის შეცდომა'));
      if(acknowledged&&clearDraft){setDraft(blank);setEditing(null);}
    }finally{
      if(operation.current===token)operation.current=null;
    }
  }
  useEffect(()=>{
    active.current=true;generation.current++;
    void run('loading');
    return()=>{active.current=false;generation.current++;operation.current=null;};
  },[adminUserId]);
  const cancel=()=>{setEditing(null);setDraft(blank);};
  const unchanged=Boolean(editing&&validated&&validated.name===editing.name&&validated.commission===editing.commission);
  const hasDraft=editing?draft.name!==editing.name||String(draft.commission)!==String(editing.commission):Boolean(draft.name||draft.commission);
  const editRow=row=>{
    if(!ready||!rows.some(item=>item.id===row.id&&item.revision===row.revision))return;
    if(editing?.id===row.id&&editCurrent){editHeadingRef.current?.focus();return;}
    if(hasDraft&&!window.confirm('შეუნახავი მონახაზი შეიცვალოს არჩეული მომწოდებლით?'))return;
    setEditing(row);setDraft({name:row.name,commission:String(row.commission)});
    editHeadingRef.current?.focus({preventScroll:true});editHeadingRef.current?.scrollIntoView({block:'start',behavior:'auto'});
  };
  const submit=e=>{
    e.preventDefault();
    if(!ready||!validated||duplicate||!editCurrent||unchanged)return;
    if(editing){if(validated.name!==editing.name)return;void run('saving',api=>api.update(editing,{commission:validated.commission,is_active:editing.is_active}),{clearDraft:true});}
    else void run('saving',api=>api.create(validated),{clearDraft:true});
  };
  const toggle=row=>{
    if(!ready||!rows.some(item=>item.id===row.id&&item.revision===row.revision))return;
    if(!window.confirm(row.is_active?'მომწოდებელი გადავიდეს არქივში? ძველი შეკვეთები და პროდუქტები არ შეიცვლება.':'მომწოდებელი ხელახლა გააქტიურდეს?'))return;
    void run('saving',api=>api.update(row,{commission:row.commission,is_active:!row.is_active}));
  };
  const importOne=candidate=>{
    if(!ready||!plan?.candidates.some(item=>item.name===candidate.name&&item.commission===candidate.commission))return;
    if(!window.confirm('სერვერზე დაემატოს „'+candidate.name+'“? ადგილობრივი ჩანაწერი უცვლელი დარჩება.'))return;
    void run('saving',api=>api.create(candidate));
  };
  return <section className="admin-supplier-workspace min-w-0 space-y-4" aria-labelledby="admin-supplier-workspace-title" aria-busy={busy}>
    <div className="flex flex-wrap items-start justify-between gap-2">
      <div className="min-w-0"><h3 id="admin-supplier-workspace-title" tabIndex={-1} className="text-sm font-black text-white">სერვერული მომწოდებლები</h3><p className="text-xs text-slate-400">სხვა მოწყობილობიდან ცვლილებების სანახავად განაახლეთ სია. ადგილობრივი დაგეგმვა ცალკეა.</p></div>
      <button type="button" className={action} disabled={busy} onClick={()=>void run('loading')}>სერვერული სიის განახლება</button>
    </div>
    <p data-supplier-state={phase} role="status" className="text-xs text-slate-300">{phase==='ready'?'სერვერული სია დადასტურებულია · '+rows.length+' ჩანაწერი':phase==='loading'?'სერვერული სია იტვირთება…':phase==='saving'?'ცვლილება და სია მოწმდება…':'სერვერული სია ვერ დადასტურდა. ცვლილებები დაბლოკილია.'}</p>
    {error&&<p role="alert" className="text-xs text-amber-200 break-words">{error} განაახლეთ სია ხელახალ შენახვამდე.</p>}
    {notice&&<p role="status" className="text-xs text-emerald-300">{notice}</p>}
    {ready&&<div className="admin-video05-supplier-counts" aria-label="დადასტურებული მომწოდებლების რაოდენობა">
      {[['all','სულ',rows.length],['active','აქტიური',rows.filter(row=>row.is_active).length],['archived','არქივი',rows.filter(row=>!row.is_active).length]].map(([key,label,count])=><button key={key} type="button" data-video05-supplier-count={key} aria-pressed={filter===key} onClick={()=>{setFilter(key);setPage(1);}}><span>{label}</span><strong>{count}</strong></button>)}
    </div>}
    <form onSubmit={submit} aria-label="სერვერული მომწოდებლის მართვა" className="admin-unified-supplier-form grid grid-cols-1 sm:grid-cols-2 gap-2">
      <div className="admin-video05-editor-title sm:col-span-2"><h4 ref={editHeadingRef} tabIndex={-1}>{editing?'საკომისიოს რედაქტირება':'ახალი სერვერული მომწოდებელი'}</h4><p>{editing?editing.name:'სახელი და საკომისიო (0–100%)'}</p></div>
      <label className="min-w-0 text-xs text-slate-300">სერვერული მომწოდებლის სახელი<input aria-label="სერვერული მომწოდებლის სახელი" className={control+' block w-full mt-1'} required maxLength={100} readOnly={editing!==null} disabled={!ready} value={draft.name} onChange={e=>setDraft(old=>({...old,name:e.target.value}))}/></label>
      <label className="min-w-0 text-xs text-slate-300">საკომისიო (%)<input aria-label="სერვერული საკომისიო" type="number" inputMode="decimal" min="0" max="100" step="0.01" required className={control+' block w-full mt-1'} disabled={!ready} value={draft.commission} onChange={e=>setDraft(old=>({...old,commission:e.target.value}))}/></label>
      {ready&&unchanged&&editCurrent&&<p className="text-xs text-slate-400 sm:col-span-2">საკომისიო არ შეცვლილა.</p>}
      {duplicate&&<p role="status" className="text-xs text-amber-200 sm:col-span-2">ამ სახელით სერვერზე ჩანაწერი უკვე არსებობს.</p>}
      {ready&&!editCurrent&&<p role="alert" className="text-xs text-amber-200 sm:col-span-2">ჩანაწერი სხვა მოწყობილობაზე შეიცვალა. გააუქმეთ მონახაზი და თავიდან გახსენით.</p>}
      <div className="flex flex-wrap gap-2 sm:col-span-2"><button type="submit" disabled={!ready||!validated||Boolean(duplicate)||!editCurrent||unchanged} className="min-h-11 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-black text-slate-950 disabled:opacity-50">{editing?'სერვერული საკომისიოს შენახვა':'სერვერული მომწოდებლის დამატება'}</button>{editing&&<button type="button" disabled={busy} className={action} onClick={cancel}>სერვერული რედაქტირების გაუქმება</button>}</div>
    </form>
    {ready&&<>
      <div className="admin-video05-directory-controls"><label>მომწოდებლის ძიება<input type="search" aria-label="სერვერული მომწოდებლის ძიება" className={control+' block w-full'} value={search} onChange={e=>{setSearch(e.target.value);setPage(1);}} placeholder="სახელის ძიება"/></label><label>სტატუსი<select aria-label="სერვერული მომწოდებლის სტატუსი" className={control+' block w-full'} value={filter} onChange={e=>{setFilter(e.target.value);setPage(1);}}><option value="all">ყველა</option><option value="active">აქტიური</option><option value="archived">არქივი</option></select></label><label>დალაგება<select aria-label="სერვერული მომწოდებლების დალაგება" className={control+' block w-full'} value={sort} onChange={e=>{setSort(e.target.value);setPage(1);}}><option value="name">სახელის მიხედვით</option><option value="commission-high">მაღალი საკომისიო</option><option value="commission-low">დაბალი საკომისიო</option><option value="recent">ბოლო განახლება</option></select></label></div>
      <div className="admin-video05-filter-result"><p role="status" className="text-xs text-slate-400">ნაპოვნია {directory.total} / {rows.length} · გვერდზე {matching.length}</p>{(search||filter!=='all'||sort!=='name')&&<button type="button" className={action} onClick={()=>{setSearch('');setFilter('all');setSort('name');setPage(1);}}>ფილტრების გასუფთავება</button>}</div>
      {matching.length===0&&<p className="admin-video05-empty text-xs text-slate-400">{rows.length===0?'დადასტურებული სერვერული სია ცარიელია. დაამატეთ მომწოდებელი ან გამოიყენეთ უსაფრთხო იმპორტი.':'ამ ფილტრებით მომწოდებელი ვერ მოიძებნა.'}</p>}
      <div className="admin-unified-supplier-list grid grid-cols-1 sm:grid-cols-2 gap-2">{matching.map(row=><article key={row.id} data-video05-supplier-active={row.is_active?'true':'false'} className="admin-supplier-card min-w-0 rounded-xl border border-slate-700 p-3 space-y-2"><div className="admin-video05-supplier-identity"><span className="admin-video05-supplier-icon" aria-hidden="true"><svg viewBox="0 0 40 40" focusable="false"><path d="M6 16 20 7 34 16 20 25Z" fill="#a0d8b9"/><path d="M6 16 20 25 20 35 6 27Z" fill="#398e70"/><path d="M20 25 34 16 34 27 20 35Z" fill="#176047"/><path d="M12 12 26 21 23 23 9 14Z" fill="#e5f6dc"/></svg></span><h4 className="text-sm font-bold text-white break-words">{row.name}</h4></div><div className="admin-pro-supplier-meta"><p className="text-xs text-slate-300">საკომისიო: <strong className="tabular-nums">{row.commission}%</strong></p><span data-admin-pro-supplier-status={row.is_active?"active":"archived"}>{row.is_active?'აქტიური':'არქივი'}</span></div><div className="admin-video05-commission-track" aria-hidden="true"><span style={{width:row.commission+'%'}}/></div><p className="admin-video05-supplier-date text-xs text-slate-400">განახლდა: {new Date(row.updated_at).toLocaleDateString('ka-GE',{timeZone:'Asia/Tbilisi',day:'2-digit',month:'2-digit',year:'numeric'})}</p><div className="admin-video05-supplier-actions"><button type="button" aria-label={'სერვერული საკომისიოს შეცვლა: '+row.name} className={action} onClick={()=>editRow(row)}>რედაქტირება</button><button type="button" data-video05-archive-action={row.is_active?'archive':'activate'} aria-label={(row.is_active?'არქივში გადატანა: ':'გააქტიურება: ')+row.name} className={action} onClick={()=>toggle(row)}>{row.is_active?'არქივი':'გააქტიურება'}</button></div></article>)}</div>
      {directory.pages>1&&<nav className="admin-video05-directory-pages" aria-label="მომწოდებლების გვერდები"><button type="button" className={action} disabled={directory.page===1} onClick={()=>setPage(directory.page-1)}>წინა</button><span role="status">{directory.page} / {directory.pages}</span><button type="button" className={action} disabled={directory.page===directory.pages} onClick={()=>setPage(directory.page+1)}>შემდეგი</button></nav>}
      <section className="admin-video05-import-center rounded-xl border border-slate-700 p-3 space-y-2" aria-labelledby="admin-video05-import-title">
        <h4 id="admin-video05-import-title" className="text-sm font-black text-white">ადგილობრივი ჩანაწერების უსაფრთხო იმპორტი</h4>
        <p className="text-xs text-slate-400">არცერთი ჩანაწერი ავტომატურად არ გადაიტანება. კონფლიქტები არ გადაიწერება, საწყისი ჩანაწერები არ წაიშლება. კონფლიქტის რაოდენობა სახელების ჯგუფებს აღნიშნავს.</p>
        <div className="admin-video05-import-counts">{[['candidate','გადასატანი'],['already','უკვე იდენტური'],['conflict','კონფლიქტი'],['invalid','არასწორი']].map(([key,label])=><button key={key} type="button" data-video05-import-kind={key} aria-pressed={importFilter===key} onClick={()=>{setImportFilter(importFilter===key?'all':key);setImportPage(1);}}><span>{label}</span><strong>{importReview.counts[key]}</strong></button>)}</div>
        <label className="text-xs">იმპორტის ჩანაწერების ძიება<input type="search" aria-label="იმპორტის ჩანაწერების ძიება" className={control+' block w-full'} value={importSearch} onChange={e=>{setImportSearch(e.target.value);setImportPage(1);}}/></label>
        <div className="admin-video05-filter-result"><p role="status">ნაპოვნია {importReview.total} ჩანაწერი / ჯგუფი</p>{(importFilter!=='all'||importSearch)&&<button type="button" className={action} onClick={()=>{setImportFilter('all');setImportSearch('');setImportPage(1);}}>იმპორტის ფილტრების გასუფთავება</button>}</div>
        {importReview.total===0&&<p className="admin-video05-empty text-xs">შესაბამისი ჩანაწერები არ არის.</p>}
        {importReview.rows.map(({kind,item,index})=><article key={kind+'-'+index} data-video05-import-kind={kind} className="admin-video05-import-record">
          {kind==='candidate'?<><span>{item.name} · {item.commission}%</span><button type="button" aria-label={'სერვერზე იმპორტი: '+item.name} className={action} onClick={()=>importOne(item)}>იმპორტი</button></>:kind==='already'?<><span>{item.name} · {item.commission}%</span><p>სერვერზე უკვე იდენტურია</p></>:kind==='conflict'?<><strong>კონფლიქტი — იმპორტი დაბლოკილია</strong><p>ლოკალური: {item.local.map(value=>value.name+' ('+value.commission+'%)').join(', ')}</p>{item.server&&<p>სერვერზე: {item.server.name} ({item.server.commission}%) · {item.server.is_active?'აქტიური':'არქივი'}</p>}</>:<><strong>{typeof item?.name==='string'?item.name:'უსახელო ჩანაწერი'}</strong><p>სახელი ან საკომისიო არასწორია — შეასწორეთ ლოკალურ სიაში.</p></>}
        </article>)}
        {importReview.pages>1&&<nav className="admin-video05-directory-pages" aria-label="იმპორტის გვერდები"><button type="button" className={action} disabled={importReview.page===1} onClick={()=>setImportPage(importReview.page-1)}>წინა</button><span role="status">{importReview.page} / {importReview.pages}</span><button type="button" className={action} disabled={importReview.page===importReview.pages} onClick={()=>setImportPage(importReview.page+1)}>შემდეგი</button></nav>}
      </section>
    </>}
    <p className="text-xs text-slate-400">სერვერული საკომისიო ამ ეტაპზე არ ცვლის პროდუქტების ფასს, შეკვეთას, მარაგს ან ფინანსურ ანგარიშს.</p>
  </section>;
}
