import React,{useState,useMemo,useLayoutEffect} from 'react';
import {normalizeNexusSettings,NEXUS_STYLES,NEXUS_SLOTS,nexusLanguage,normalizeNexusImage,normalizeNexusModel,normalizeNexusPieceOverride,nexusDisplayPiece} from '../utils/nexusStudio.js';
import {NEXUS_DEMO_LOOKS,NEXUS_DEMO_ITEMS,NEXUS_AUDIENCES,NEXUS_AUDIENCE_LABELS,nexusLabel} from '../utils/nexusDemoData.js';
import {indexNexusPublishedProducts,resolveNexusProduct,searchNexusPublishedProducts} from '../utils/nexusCatalogue.js';
import NexusArtwork from './NexusArtwork.jsx';
import {getNexusAssetQuality,nexusAssetQualityLabel} from '../utils/nexusAuthoredAssets.js';
import NexusPieceMedia from './NexusPieceMedia.jsx';
import './nexusAdminEntry.css';
import NexusErrorBoundary from './NexusErrorBoundary.jsx';
const NexusExperience=React.lazy(()=>import('./NexusExperience.jsx'));
const copy={
 ka:{title:'NEXUS • მართვის სტუდია',draft:'საერთო მონახაზი',live:'გამოქვეყნებული',on:'ჩართული',off:'გამორთული',enable:'დემო რეჟიმის ჩართვა',style:'საწყისი სტილი',audience:'საწყისი კოლექცია',motion:'მსუბუქი ანიმაციები',note:'სატესტო ნივთები არ იყიდება. ცვლილებები მომხმარებლებთან გამოჩნდება მხოლოდ საერთო მონახაზის გამოქვეყნების შემდეგ.',show:'წინასწარი ნახვა',hide:'ნახვის დახურვა',editor:'კოლექციის რედაქტორი',collection:'კოლექცია',chooseStyle:'სტილი',piece:'ნივთი',color:'ნივთის ფერი',accent:'სტილის აქცენტის ფერი',image:'ფოტოს HTTPS ბმული',model:'პროფესიონალური GLB მოდელის მისამართი',modelNote:'მხოლოდ საიტზე წინასწარ დამატებული /nexus-models/…glb ფაილი. ცარიელი ველი აბრუნებს კოლექციის საწყის მოდელს. არასწორი მოდელი ავტომატურად ჩანაცვლდება.',imageNote:'გამოიყენე მხოლოდ სანდო საჯარო ფოტო, პირადი ტოკენების გარეშე; გარე მისამართი ჩაიტვირთება მომხმარებლის ბრაუზერში. ცარიელი ველი აბრუნებს ილუსტრაციას.',apply:'მონახაზში დამატება',cancel:'გაუქმება',restore:'ნივთის საწყისი ვერსია',restoreAccent:'აქცენტის აღდგენა',pending:'ჯერ გამოიყენე ან გააუქმე ნივთის ცვლილება.',invalid:'შეამოწმე დასახელებები (1–90 სიმბოლო), ფერი, HTTPS ბმული და GLB მისამართი.',applied:'ცვლილება დაემატა საერთო ადგილობრივ მონახაზს.',labels:'დასახელებები',custom:'შეცვლილი ნივთები',linked:'კატალოგთან დაკავშირებული',linkTitle:'რეალური პროდუქტის დაკავშირება',linkSearch:'პროდუქტის ძიება (სახელი, SKU ან ID)',linkSelect:'გამოქვეყნებული პროდუქტი',linkNone:'კავშირის გარეშე',linkMissing:'დაკავშირებული პროდუქტი ამჟამად არ არის დადასტურებული',linkWait:'კატალოგის დადასტურებას ელოდება',linkNote:'დემო ნივთი დამოუკიდებელია. აირჩიე შესაბამისი რეალური პროდუქტი; მომხმარებელი მის ჩვეულებრივ გვერდზე გადავა. გადაამოწმე შესაბამისობა.'},
 en:{title:'NEXUS • Admin studio',draft:'Shared draft',live:'Published',on:'Enabled',off:'Disabled',enable:'Enable demo mode',style:'Initial style',audience:'Initial collection',motion:'Reduced animation',note:'Demo pieces are not for sale. Changes appear publicly only after publishing the shared draft.',show:'Preview',hide:'Close preview',editor:'Collection editor',collection:'Collection',chooseStyle:'Style',piece:'Piece',color:'Piece color',accent:'Style accent color',image:'HTTPS image URL',model:'Professional GLB asset path',modelNote:'Use a reviewed file already deployed under /nexus-models/…glb. Leave empty to restore the collection default. Invalid assets fall back automatically.',imageNote:'Use a trusted public image without private tokens. External URLs load in visitors’ browsers. Clear the field to restore the illustration.',apply:'Apply to draft',cancel:'Cancel',restore:'Restore default piece',restoreAccent:'Restore accent',pending:'Apply or cancel the piece changes first.',invalid:'Check names (1–90 characters), color, HTTPS URL and GLB path.',applied:'Change applied to the shared local draft.',labels:'Names',custom:'Customized pieces',linked:'Catalogue links',linkTitle:'Link a real product',linkSearch:'Find a product (name, SKU or ID)',linkSelect:'Published product',linkNone:'No linked product',linkMissing:'Linked product is not currently verified',linkWait:'Waiting for verified catalogue',linkNote:'The demo piece remains separate. Choose the matching actual product; customers open its usual product page. Verify the match.'},
 ru:{title:'NEXUS • Студия управления',draft:'Общий черновик',live:'Опубликовано',on:'Включено',off:'Выключено',enable:'Включить демо',style:'Начальный стиль',audience:'Начальная коллекция',motion:'Меньше анимации',note:'Демо-вещи не продаются. Изменения появятся только после публикации общего черновика.',show:'Предпросмотр',hide:'Закрыть просмотр',editor:'Редактор коллекции',collection:'Коллекция',chooseStyle:'Стиль',piece:'Вещь',color:'Цвет вещи',accent:'Цвет акцента',image:'HTTPS-ссылка фото',model:'Путь профессиональной GLB-модели',modelNote:'Только проверенный файл в /nexus-models/…glb. Пустое поле возвращает исходную модель коллекции. При ошибке используется резервная модель.',imageNote:'Используйте доверенное публичное фото без приватных токенов. Внешняя ссылка загружается в браузере посетителя. Очистите поле для иллюстрации.',apply:'В черновик',cancel:'Отмена',restore:'Исходная вещь',restoreAccent:'Сброс акцента',pending:'Примените или отмените изменения вещи.',invalid:'Проверьте названия (1–90 символов), цвет, HTTPS-ссылку и путь GLB.',applied:'Изменение добавлено в локальный общий черновик.',labels:'Названия',custom:'Изменённые вещи',linked:'Связи с каталогом',linkTitle:'Связать реальный товар',linkSearch:'Поиск товара (название, SKU или ID)',linkSelect:'Опубликованный товар',linkNone:'Нет связи',linkMissing:'Связанный товар не подтверждён',linkWait:'Ожидание подтверждения каталога',linkNote:'Демо-вещь остаётся отдельной. Выберите подходящий реальный товар: покупатель откроет обычную страницу товара. Проверьте соответствие.'}
};
const slots={ka:['გარე ტანსაცმელი','ზედა','ქვედა','ფეხსაცმელი','ჩანთა','აქსესუარი'],en:['Outerwear','Top','Bottom','Footwear','Bag','Accessory'],ru:['Верхняя одежда','Верх','Низ','Обувь','Сумка','Аксессуар']};
const languageForQuality=t=>t===copy.en?'en':t===copy.ru?'ru':'ka';
const fieldsFor=item=>({label:{...item.label},color:item.color,image:item.image||'',model:item.model||''});
function PieceEditor({base,item,cfg,t,busy,onChange,onPendingChange}){
 const [form,setForm]=useState(()=>fieldsFor(item));
 const [error,setError]=useState('');
 const dirty=JSON.stringify(form)!==JSON.stringify(fieldsFor(item));
 useLayoutEffect(()=>{onPendingChange?.(dirty);return()=>onPendingChange?.(false);},[dirty,onPendingChange]);
 const apply=event=>{
  event.preventDefault();if(busy||!dirty)return;
  if(['ka','en','ru'].some(lang=>!form.label[lang].trim()||form.label[lang].trim().length>90)||!/^#[0-9a-f]{6}$/i.test(form.color)||(form.image.trim()&&!normalizeNexusImage(form.image))||(form.model.trim()&&!normalizeNexusModel(form.model.trim()))){setError(t.invalid);return;}
  const label=Object.fromEntries(['ka','en','ru'].filter(lang=>form.label[lang].trim()!==base.label[lang]).map(lang=>[lang,form.label[lang].trim()]));
  const override=normalizeNexusPieceOverride({label,color:form.color.toLowerCase()===base.color.toLowerCase()?undefined:form.color,image:form.image,model:form.model.trim()===(base.model||'')?undefined:form.model.trim()});
  const pieces={...cfg.pieces};if(Object.keys(override).length)pieces[base.demoKey]=override;else delete pieces[base.demoKey];
  // If normalization makes this a no-op, clear only the local formatting changes.
  if(JSON.stringify(override)===JSON.stringify(cfg.pieces?.[base.demoKey]||{})){setForm(fieldsFor(item));setError('');return;}
  onChange({...cfg,pieces});setError('');
 };
 const restore=()=>{if(busy)return;if(!cfg.pieces?.[base.demoKey]){setForm(fieldsFor(base));setError('');return;}const pieces={...cfg.pieces};delete pieces[base.demoKey];onChange({...cfg,pieces});setError('');};
 return <form className="gs-nexus-admin-form" onSubmit={apply}>
  <div className="gs-nexus-admin-art"><NexusPieceMedia key={item.demoKey+':'+(item.image||'')} item={item} fallback={<NexusArtwork item={{...base,color:form.color}}/>}/></div>
  <div className="gs-nexus-admin-fields">
   {['ka','en','ru'].map(lang=><label key={lang}>{t.labels} · {lang.toUpperCase()}<input value={form.label[lang]} maxLength={90} required disabled={busy} onChange={e=>setForm(previous=>({...previous,label:{...previous.label,[lang]:e.target.value}}))}/></label>)}
   <label>{t.color}<input type="color" value={form.color} disabled={busy} onChange={e=>setForm(previous=>({...previous,color:e.target.value}))}/></label>
   <label className="gs-nexus-admin-wide">{t.image}<input type="url" value={form.image} maxLength={1024} disabled={busy} onChange={e=>setForm(previous=>({...previous,image:e.target.value}))} placeholder="https://…"/></label>
   <p className="gs-nexus-admin-wide">{t.imageNote}</p>
   <label className="gs-nexus-admin-wide">{t.model}<input type="text" value={form.model} maxLength={160} disabled={busy} onChange={e=>setForm(previous=>({...previous,model:e.target.value}))} placeholder="/nexus-models/item-v1.glb"/></label>
   <p className="gs-nexus-admin-wide">{t.modelNote}</p>
   <p className="gs-nexus-admin-wide" data-nexus-admin-quality={getNexusAssetQuality(item)}>{nexusAssetQualityLabel(getNexusAssetQuality(item),languageForQuality(t))}</p>
  </div>
  {error&&<p role="alert">{error}</p>}
  {dirty&&<p role="status">{t.pending}</p>}
  <div className="gs-nexus-admin-actions"><button type="submit" disabled={busy||!dirty}>{t.apply}</button><button type="button" disabled={busy||!dirty} onClick={()=>{setForm(fieldsFor(item));setError('');}}>{t.cancel}</button><button type="button" disabled={busy||(!dirty&&!cfg.pieces?.[base.demoKey])} onClick={restore}>{t.restore}</button></div>
 </form>;
}
function ProductLinkEditor({demoKey,cfg,index,ready,busy,t,onChange}){
 const [query,setQuery]=useState('');
 const selected=cfg.links?.[demoKey]||'';
 const linked=resolveNexusProduct(index,selected);
 const rows=searchNexusPublishedProducts(index,query);
 const options=linked&&!rows.some(row=>row.id===linked.id)?[linked,...rows]:rows;
 const apply=id=>{
  if(busy||(!ready&&id)|| (id&&!resolveNexusProduct(index,id)))return;
  const links={...cfg.links};
  if(id)links[demoKey]=id;else delete links[demoKey];
  onChange({...cfg,links});
 };
 return <div className="gs-nexus-admin-link">
  <h4>{t.linkTitle}</h4><p>{t.linkNote}</p>
  {!ready&&<p role="status">{t.linkWait}</p>}
  <label>{t.linkSearch}<input type="search" maxLength={120} value={query} disabled={busy||!ready} onChange={e=>setQuery(e.target.value)}/></label>
  <label>{t.linkSelect}<select value={selected} disabled={busy||!ready} onChange={e=>apply(e.target.value)}>
   <option value="">{t.linkNone}</option>{selected&&!linked&&<option value={selected} disabled>{t.linkMissing}</option>}
   {options.map(row=><option key={row.id} value={row.id}>{row.name} · {row.id}</option>)}
  </select></label>
  {selected&&<button type="button" disabled={busy} onClick={()=>apply('')}>{t.linkNone}</button>}
 </div>;
}
export default function NexusAdminEntry({settings,published,busy,lang,onChange,onPendingChange,products=[],catalogueReady=false}){
 const [preview,setPreview]=useState(false),[audience,setAudience]=useState('men'),[style,setStyle]=useState('classic'),[slot,setSlot]=useState('outer'),[dirty,setDirty]=useState(false);
 const cfg=useMemo(()=>normalizeNexusSettings(settings),[settings]),live=useMemo(()=>normalizeNexusSettings(published),[published]),language=nexusLanguage(lang),t=copy[language];
 const catalogueIndex=useMemo(()=>indexNexusPublishedProducts(products,catalogueReady),[products,catalogueReady]);
 const base=NEXUS_DEMO_ITEMS.find(item=>item.audience===audience&&item.style===style&&item.slot===slot);
 const item=nexusDisplayPiece(base,cfg);
 const update=next=>{if(!busy)onChange?.(normalizeNexusSettings(next));};
 const pending=React.useCallback(value=>{setDirty(value);onPendingChange?.(value);},[onPendingChange]);
 const accent=cfg.accents?.[style]||NEXUS_DEMO_LOOKS.find(row=>row.key===style).accent;
 const audienceOptions=NEXUS_AUDIENCES.map(key=><option key={key} value={key}>{NEXUS_AUDIENCE_LABELS[key][language]}</option>);
 const styleOptions=NEXUS_DEMO_LOOKS.map(row=><option key={row.key} value={row.key}>{nexusLabel(row,lang)}</option>);
 return <section data-admin-nexus-entry="true" data-admin-settings-target="nexus" tabIndex={-1} className="gs-nexus-admin">
 <header><div><span>GEOSTORE NEXUS</span><h3>{t.title}</h3></div><strong>{t.custom}: {Object.keys(cfg.pieces||{}).length}/108 · {t.linked}: {Object.keys(cfg.links||{}).length}/108</strong></header>
 <div className="gs-nexus-admin-status"><span>{t.draft}: <b>{cfg.enabled?t.on:t.off}</b></span><span>{t.live}: <b>{live.enabled?t.on:t.off}</b></span></div>
 <p>{t.note}</p>
 <div className="gs-nexus-admin-fields">
 <label className="gs-nexus-admin-toggle"><input type="checkbox" checked={cfg.enabled} disabled={busy||dirty} onChange={e=>update({...cfg,enabled:e.target.checked})}/>{t.enable}</label>
 <label className="gs-nexus-admin-toggle"><input type="checkbox" checked={cfg.motion==='reduced'} disabled={busy||dirty} onChange={e=>update({...cfg,motion:e.target.checked?'reduced':undefined})}/>{t.motion}</label>
 <label>{t.audience}<select value={cfg.initialAudience||'men'} disabled={busy||dirty} onChange={e=>update({...cfg,initialAudience:e.target.value})}>{audienceOptions}</select></label>
 <label>{t.style}<select value={cfg.initialStyle} disabled={busy||dirty} onChange={e=>update({...cfg,initialStyle:e.target.value})}>{styleOptions}</select></label>
 </div>
 <div className="gs-nexus-admin-editor"><h4>{t.editor}</h4><div className="gs-nexus-admin-fields">
 <label>{t.collection}<select value={audience} disabled={busy||dirty} onChange={e=>setAudience(e.target.value)}>{audienceOptions}</select></label>
 <label>{t.chooseStyle}<select value={style} disabled={busy||dirty} onChange={e=>setStyle(e.target.value)}>{styleOptions}</select></label>
 <label>{t.piece}<select value={slot} disabled={busy||dirty} onChange={e=>setSlot(e.target.value)}>{NEXUS_SLOTS.map((key,index)=><option key={key} value={key}>{slots[language][index]}</option>)}</select></label>
 <label>{t.accent}<input type="color" value={accent} disabled={busy||dirty} onChange={e=>update({...cfg,accents:{...cfg.accents,[style]:e.target.value}})}/></label>
 </div>
 <button type="button" disabled={busy||dirty||!cfg.accents?.[style]} onClick={()=>{const accents={...cfg.accents};delete accents[style];update({...cfg,accents});}}>{t.restoreAccent}</button>
 <PieceEditor key={base.demoKey+':'+JSON.stringify(cfg.pieces?.[base.demoKey]||{})} base={base} item={item} cfg={cfg} t={t} busy={busy} onChange={update} onPendingChange={pending}/>
 <ProductLinkEditor key={base.demoKey} demoKey={base.demoKey} cfg={cfg} index={catalogueIndex} ready={catalogueReady===true} busy={busy||dirty} t={t} onChange={update}/>
 </div>
 <button type="button" aria-expanded={preview} onClick={()=>setPreview(value=>!value)}>{preview?t.hide:t.show}</button>
 {preview&&<NexusErrorBoundary><React.Suspense fallback={null}><NexusExperience key={cfg.initialStyle+':'+(cfg.initialAudience||'men')} settings={cfg} lang={lang} catalogueProducts={products} catalogueReady={catalogueReady}/></React.Suspense></NexusErrorBoundary>}
 </section>;
}
