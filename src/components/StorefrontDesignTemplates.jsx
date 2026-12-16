import React,{useState} from 'react';
import {STOREFRONT_DESIGN_TEMPLATE_LIMIT,saveStorefrontDesignTemplate,applyStorefrontDesignTemplate,renameStorefrontDesignTemplate,deleteStorefrontDesignTemplate} from '../utils/storefrontVisualDesign.js';
import {applySignature2026Design} from '../utils/signature2026Design.js';
import {buildChromaDraft,CHROMA_COLORS} from '../utils/chromaDesign.js';
import {setLuxury3dDraft} from '../utils/luxury3dDesign.js';
import {setUltra3dDraft} from '../utils/ultra3dDesign.js';
const button='min-h-11 rounded-lg border border-slate-600 px-3 py-2 text-xs font-bold text-white disabled:opacity-50';
const input='min-h-11 w-full min-w-0 rounded-lg border border-slate-600 bg-slate-950 px-3 py-2 text-sm text-white disabled:opacity-50';
// Schematic palette thumbnails, not real storefront screenshots or product data.
function TemplateThumbnail({colors,variant='signature'}){
 const [canvas,surface,accent,ink]=colors;
 const luxury=variant==='luxury',chroma=variant==='chroma';
 return <svg aria-hidden="true" focusable="false" viewBox="0 0 240 104" className="gs-template-thumbnail">
  <rect x="12" y="10" width="216" height="88" rx="10" fill="#172b38" opacity=".12"/>
  <rect x="8" y="5" width="224" height="88" rx="9" fill={canvas} stroke="#64748b" strokeOpacity=".45"/>
  <rect x="14" y="11" width="212" height="13" rx="4" fill={surface}/>
  <rect x="21" y="15" width="39" height="5" rx="2" fill={ink} opacity=".8"/>
  {[0,1,2].map(i=><rect key={i} x={191+i*10} y="15" width="6" height="5" rx="2" fill={ink} opacity=".55"/>)}
  <rect x="16" y="29" width="210" height="30" rx="5" fill={ink} opacity=".13"/>
  <rect x="14" y="27" width="212" height="30" rx="5" fill={surface}/>
  <rect x={chroma?137:146} y="30" width={chroma?86:77} height="24" rx={luxury?9:4} fill={accent}/>
  <rect x="21" y="34" width="81" height="5" rx="2" fill={ink} opacity=".8"/>
  <rect x="21" y="43" width="53" height="4" rx="2" fill={ink} opacity=".35"/>
  <rect x="21" y="49" width="28" height="5" rx="2" fill={accent}/>
  {[0,1,2,3].map(i=><g key={i}>
   <rect x={16+i*53} y="64" width="50" height="25" rx={luxury?6:3} fill={ink} opacity=".15"/>
   <rect x={14+i*53} y="61" width="50" height="25" rx={luxury?6:3} fill={surface}/>
   <rect x={19+i*53} y="65" width="40" height="11" rx="3" fill={accent} opacity={.25+i*.13}/>
   <rect x={19+i*53} y="79" width="24" height="3" rx="1" fill={ink} opacity=".55"/>
  </g>)}
 </svg>;
}

export default function StorefrontDesignTemplates({design,disabled,onChange}){
 const [name,setName]=useState(''),[scope,setScope]=useState('all'),[notice,setNotice]=useState('');
 const rows=design.designTemplates||[];
 const [templateQuery,setTemplateQuery]=useState('');
 const query=templateQuery.trim().toLocaleLowerCase('ka-GE');
 const visibleRows=rows.filter(row=>row.name.toLocaleLowerCase('ka-GE').includes(query));
 const activeRenderer=design.ultra3d2026===true?'ultra':design.luxury3d2026===true?'luxury':design.chroma2026===true?'chroma':design.signature2026===true?'signature':'classic';
 function commit(next,message){if(disabled)return;if(!next){setNotice('მოქმედება ვერ შესრულდა. გადაამოწმეთ სახელი და დუბლირება.');return;}onChange(next);setNotice(message+' საერთო საცავში დასაფიქსირებლად შეინახეთ მონახაზი.');}
 function save(){if(disabled||!globalThis.crypto?.randomUUID)return;const next=saveStorefrontDesignTemplate(design,{id:crypto.randomUUID(),name:name.trim()});commit(next,'შაბლონი დამატებულია.');if(next)setName('');}
 return <details className="gs-storefront-design-templates min-w-0 rounded-xl border border-slate-700 bg-slate-950/60 p-3 space-y-3">
  <summary className="cursor-pointer text-sm font-bold text-white">დიზაინის 3D გალერეა · {rows.length}/{STOREFRONT_DESIGN_TEMPLATE_LIMIT}</summary>
  <style>{`
    .gs-storefront-design-templates .gs-template-gallery {
      display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr)); gap:10px;
    }
    .gs-storefront-design-templates .gs-template-card {
      min-inline-size:0; padding:10px; border-radius:12px;
      background:var(--av-surface,#fff) !important; color:var(--av-text,#172b38);
      border:1px solid var(--av-border,#cbd5e1) !important;
      box-shadow:0 2px 0 rgba(15,23,42,.10),0 6px 14px rgba(15,23,42,.08);
    }
    .gs-storefront-design-templates .gs-template-card[data-template-active="true"] {
      border:2px solid var(--av-accent,#126b59) !important;
    }
    .gs-storefront-design-templates .gs-template-card > button {width:100%; min-height:44px; white-space:normal;}
    .gs-storefront-design-templates .gs-template-thumbnail {display:block;width:100%;height:auto;max-height:126px;}
    .gs-storefront-design-templates .gs-template-card .gs-template-active {
      display:inline-block; color:#14594a !important; -webkit-text-fill-color:currentColor !important;
      background:#dff3eb !important; border:1px solid #82b7a1; border-radius:6px;
      font-size:11px; font-weight:700; padding:3px 6px;
    }
    .gs-storefront-design-templates .gs-template-card :is(p,label) {overflow-wrap:break-word;line-height:1.5;}
    .gs-storefront-design-templates .gs-template-card button:focus-visible {outline:2px solid var(--av-focus,#126b59);outline-offset:2px;}
    .gs-storefront-design-templates .gs-template-saved-list {display:grid;gap:8px;min-inline-size:0;}
    .gs-storefront-design-templates .gs-template-saved-actions {display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,104px),1fr));gap:6px;}
    .gs-storefront-design-templates .gs-template-saved-actions > button {min-inline-size:0;white-space:normal;overflow-wrap:break-word;}
    .gs-storefront-design-templates .gs-template-form {padding:10px;border:1px solid var(--av-border,#cbd5e1);border-radius:10px;background:var(--av-inset,#edf3f6);}
  `}</style>
  <p className="text-xs leading-relaxed text-slate-300">შეინახეთ ფერები, შრიფტები, განლაგება და აქტიური დიზაინის რეჟიმი კომპიუტერის, ტაბლეტისა და მობილურისთვის. ტექსტები, ფოტოები, პროდუქტები, სექციების რიგი და ინდივიდუალური სტილები უცვლელი დარჩება.</p>
  <p className="text-xs text-slate-400">შაბლონის გამოყენება ცვლის მხოლოდ მონახაზს. შეინახეთ მონახაზი სხვა მოწყობილობაზე გამოსაჩენად. საიტზე ცვლილების ასახვას ცალკე გამოქვეყნება სჭირდება. შაბლონის სახელი და ვიზუალური პარამეტრები გამოქვეყნებულ კონფიგურაციაშიც შეიძლება მოხვდეს — არ გამოიყენოთ პირადი ან საიდუმლო ინფორმაცია.</p>
  <p className="text-xs text-slate-400">მინიატურები აჩვენებს პალიტრისა და განლაგების იდეას. რეალური შედეგი შეამოწმეთ Live Preview-ში.</p>
  <div className="gs-template-gallery">
  <div className="gs-template-card rounded-lg p-3 space-y-2" data-template-active={design.editorialFashion2026===true}>
    <TemplateThumbnail colors={['#f4f0ea','#faf8f4','#b79054','#26211d']}/>
    <p className="text-sm font-bold">GEOSTORE Editorial Fashion</p>
    <p className="text-xs">ახალი კრემისფერი და ოქროსფერი რეჟიმი. პირველი ეტაპი: მთავარი გვერდის სტრუქტურა. წინა დიზაინი უცვლელად ინახება.</p>
    <button type="button" className={button} aria-pressed={design.editorialFashion2026===true} disabled={disabled} onClick={()=>commit({...design,editorialFashion2026:design.editorialFashion2026!==true},design.editorialFashion2026?'წინა დიზაინი დაბრუნებულია.':'Editorial Fashion არჩეულია.')}>{design.editorialFashion2026?'წინა დიზაინზე დაბრუნება':'Editorial Fashion-ის გამოყენება'}</button>
  </div>
  <div className="gs-template-card rounded-lg p-3 space-y-2" data-template-active={activeRenderer==='ultra'}>
    <TemplateThumbnail colors={['#11111e','#202031','#aa78f5','#f6f3fc']}/>
    <p className="text-sm font-bold text-white">GEOSTORE ULTRA 3D</p>
    {activeRenderer==='ultra'&&<span className="gs-template-active">აქტიური მონახაზი</span>}
    <p className="text-xs leading-relaxed">მუქი იისფერი 3D დიზაინი. ცალკე რეჟიმი: ძველი ფერები, ინდივიდუალური სტილები და ზომები ინახება. ეტალონის ბანერი და განახლებული ჰედერი. დიზაინი ჯერ დამუშავების პროცესშია.</p>
    <button type="button" className={button} aria-pressed={activeRenderer==='ultra'} disabled={disabled} onClick={()=>commit(setUltra3dDraft(design,activeRenderer!=='ultra'),activeRenderer==='ultra'?'წინა დიზაინი დაბრუნებულია მონახაზში.':'ULTRA 3D არჩეულია მონახაზში.')}>{activeRenderer==='ultra'?'წინა დიზაინზე დაბრუნება':'ULTRA 3D-ის გამოყენება'}</button>
    <p className="text-xs">მონახაზი არ ნიშნავს საიტზე გამოქვეყნებას.</p>
  </div>
  <div className="gs-template-card rounded-lg border border-amber-500/40 p-3 space-y-2" data-template-active={activeRenderer==='signature'}>
    <TemplateThumbnail colors={['#f6f3ef','#ebe5dd','#a38450','#201c19']}/>
    <p className="text-sm font-bold text-white">GEOSTORE Signature 2026</p>
    {activeRenderer==='signature'&&<span className="gs-template-active">აქტიური მონახაზი</span>}
    <p className="text-xs leading-relaxed text-slate-300">პრემიუმ კრემისფერი პალიტრა, კომპაქტური განლაგება და ახალი სექციების მიმდევრობა. გამოიყენება მხოლოდ მონახაზზე; პროდუქტები, ფოტოები, ტექსტები და სექციების ხილვადობა შენარჩუნდება.</p>
    <div className="flex gap-1" aria-label="Signature 2026 ფერები">{['#f6f3ef','#ebe5dd','#a38450','#201c19'].map(color=><span key={color} className="h-6 w-6 rounded border border-slate-500" style={{backgroundColor:color}}/>)}</div>
    <button type="button" className={button} disabled={disabled} onClick={()=>{if(window.confirm('Signature 2026-ის ფერები, ზომები და სექციების რიგი სამივე მოწყობილობის მონახაზში გამოვიყენოთ?'))commit(applySignature2026Design(design),'Signature 2026 გამოყენებულია.');}}>Signature 2026-ის გამოყენება</button>
  </div>
  <div className="gs-template-card rounded-lg border border-indigo-300/50 p-3 space-y-2" data-template-active={activeRenderer==='chroma'}>
    <TemplateThumbnail variant="chroma" colors={[CHROMA_COLORS.canvas,CHROMA_COLORS.white,CHROMA_COLORS.indigo,CHROMA_COLORS.ink]}/>
    <div className="flex flex-wrap items-center justify-between gap-2">
      <p className="text-sm font-bold text-white">GEOSTORE CHROMA</p>
      {activeRenderer==='chroma'&&<span className="gs-template-active">აქტიური მონახაზი</span>}
    </div>
    <p className="text-xs leading-relaxed text-slate-300">ინდიგო და ლაიმი, ასიმეტრიული ბანერი, ფოტო კატეგორიები და განსხვავებული მობილურის განლაგება. იცვლება მხოლოდ საერთო ფერები, შრიფტები და ზომები. ინდივიდუალური სტილები, ფოტოები, პროდუქტები, ტექსტები, სექციების რიგი და სტიკერები შენარჩუნდება.</p>
    <div className="flex flex-wrap gap-1" aria-label="CHROMA ფერები">{Object.values(CHROMA_COLORS).slice(0,6).map(color=><span key={color} className="h-7 w-7 rounded border border-slate-500" title={color} style={{backgroundColor:color}}/>)}</div>
    <button type="button" className={button} disabled={disabled} onClick={()=>{if(window.confirm('CHROMA-ს საერთო ფერები, შრიფტები და ზომები სამივე მოწყობილობის მონახაზში გამოვიყენოთ? საიტზე გამოქვეყნება ცალკე მოქმედებაა.'))commit(buildChromaDraft(design),'CHROMA გამოყენებულია.');}}>CHROMA-ს გამოყენება</button>
    <p className="text-xs text-slate-400">წინასწარ ნახეთ Desktop, Tablet და Mobile რეჟიმებში. ძველი გაფორმების დასაბრუნებლად გამოიყენეთ Undo, Signature ან წინასწარ შენახული სრული შაბლონი.</p>
  </div>
  <div className="gs-template-card rounded-lg border border-amber-300/50 p-3 space-y-2" data-template-active={activeRenderer==='luxury'}>
    <TemplateThumbnail variant="luxury" colors={['#f2ebe4','#f8f4ef','#936e48','#392a20']}/>
    <p className="text-sm font-bold text-white">GEOSTORE Luxury 3D</p>
    {activeRenderer==='luxury'&&<span className="gs-template-active">აქტიური მონახაზი</span>}
    <p className="text-xs leading-relaxed text-slate-300">რეალისტური მოცულობითი ზედაპირები, ბრინჯაოს დეტალები და რბილი ჩრდილები. ჩართვა და გამორთვა არ ცვლის წინა დიზაინის პარამეტრებს, ფოტოებსა და პროდუქტებს.</p>
    <div className="flex gap-1" aria-label="Luxury 3D ფერები">{['#f2ebe4','#d4b28a','#936e48','#392a20'].map(color=><span key={color} className="h-7 w-7 rounded border border-slate-500" style={{backgroundColor:color}}/>)}</div>
    <button type="button" className={button} aria-pressed={activeRenderer==='luxury'} disabled={disabled} onClick={()=>commit(setLuxury3dDraft(design,activeRenderer!=='luxury'),activeRenderer==='luxury'?'წინა დიზაინი დაბრუნებულია მონახაზში.':'Luxury 3D არჩეულია მონახაზში.')}>{activeRenderer==='luxury'?'წინა დიზაინზე დაბრუნება':'Luxury 3D-ის გამოყენება'}</button>
    <p className="text-xs text-slate-400">ცვლილება მხოლოდ მონახაზზე მოქმედებს; საიტზე ასახვას ცალკე გამოქვეყნება სჭირდება.</p>
  </div>
  </div>
  {activeRenderer==='classic'&&<p className="text-xs text-slate-400">მიმდინარე მონახაზი: კლასიკური დიზაინი</p>}
  <div className="gs-template-form space-y-2">
  <label className="block text-xs text-slate-300">შაბლონის სახელი<input className={input} value={name} maxLength={40} disabled={disabled} onChange={e=>setName(e.target.value)}/></label>
  <button type="button" className={button} disabled={disabled||!name.trim()||rows.length>=STOREFRONT_DESIGN_TEMPLATE_LIMIT} onClick={save}>მიმდინარე საიტის დიზაინის შენახვა</button>
  <label className="block text-xs text-slate-300">გამოსაყენებელი პარამეტრები<select className={input} value={scope} onChange={e=>setScope(e.target.value)}><option value="all">ყველა საერთო პარამეტრი</option><option value="theme">მხოლოდ ფერები</option><option value="typography">მხოლოდ შრიფტები</option><option value="layout">მხოლოდ ზომები და განლაგება</option></select></label>
  </div>
  {rows.length>0&&<label className="block text-xs text-slate-300">შენახული შაბლონების ძებნა<input type="search" className={input} value={templateQuery} onChange={event=>setTemplateQuery(event.target.value)} placeholder="შაბლონის სახელი"/></label>}
  {rows.length>0&&<p className="text-xs text-slate-400" role="status">{visibleRows.length} / {rows.length} შაბლონი</p>}
  {rows.length>0&&visibleRows.length===0&&<p className="text-xs text-slate-400">შაბლონი ვერ მოიძებნა.</p>}
  {notice&&<p role="status" className="text-xs text-slate-300 break-words">{notice}</p>}
  {!rows.length&&<p className="text-xs text-slate-400">შენახული შაბლონი ჯერ არ არის.</p>}
  <div className="gs-template-saved-list">
  {visibleRows.map(row=><div key={row.id} className="gs-template-card min-w-0 rounded-lg border border-slate-700 p-2 space-y-2"><TemplateThumbnail colors={['canvas','surface','accent','ink'].map(key=>row.snapshot.theme[key])}/><p className="text-sm font-bold text-white break-words">{row.name}</p><div className="flex flex-wrap gap-1" aria-label="შაბლონის ფერები">{['canvas','surface','accent','ink'].map(k=><span key={k} className="h-6 w-6 rounded border border-slate-500" title={row.snapshot.theme[k]} style={{backgroundColor:row.snapshot.theme[k]}}/>)}</div><p className="text-xs text-slate-400">{row.snapshot.typography.fontFamily} · {row.snapshot.typography.baseFontSize}px</p><div className="gs-template-saved-actions"><button type="button" className={button} disabled={disabled} onClick={()=>{if(window.confirm('გამოვიყენოთ არჩეული პარამეტრები სამივე მოწყობილობის მონახაზში?'))commit(applyStorefrontDesignTemplate(design,row.id,scope),'შაბლონი გამოყენებულია.');}}>გამოყენება</button><button type="button" className={button} disabled={disabled} onClick={()=>{const next=window.prompt('შაბლონის ახალი სახელი:',row.name);if(next!==null)commit(renameStorefrontDesignTemplate(design,row.id,next.trim()),'სახელი განახლებულია.');}}>სახელის შეცვლა</button><button type="button" className={button} disabled={disabled} onClick={()=>{if(window.confirm('წაიშალოს მხოლოდ შაბლონი? მიმდინარე დიზაინი არ შეიცვლება.'))commit(deleteStorefrontDesignTemplate(design,row.id),'შაბლონი წაშლილია.');}}>წაშლა</button></div></div>)}
  </div>
 </details>;
}
