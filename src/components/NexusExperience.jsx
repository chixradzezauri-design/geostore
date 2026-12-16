import React,{useId,useRef,useState,useReducer,useMemo,useEffect} from 'react';
import {normalizeNexusSettings,nexusLanguage,nexusDisplayPiece} from '../utils/nexusStudio.js';
import {NEXUS_DEMO_LOOKS,nexusLabel,NEXUS_AUDIENCES,NEXUS_AUDIENCE_LABELS} from '../utils/nexusDemoData.js';
import {Layers,Sparkles,ChevronLeft,ChevronRight,ZoomIn,ZoomOut,X,Lock,Unlock,Undo2,Redo2} from 'lucide-react';
import {NEXUS_ZOOM_LEVELS,stepNexusZoom,stepNexusSlot,getNexusInspectedPiece} from '../utils/nexusExplode.js';
import {createNexusMorph,nexusMorphReducer,resolveNexusMorph,nexusAlternatives} from '../utils/nexusMorph.js';
import NexusArtwork from './NexusArtwork.jsx';
import NexusPieceMedia from './NexusPieceMedia.jsx';
import {indexNexusPublishedProducts,resolveNexusProduct,resolveNexusEditorialMedia} from '../utils/nexusCatalogue.js';
import {luxuryCollectionImage} from '../utils/luxury3dAssets.js';
import {editorialShowroomImage} from '../utils/editorialFashionAssets.js';
import {shouldHandleCatalogueClick} from '../utils/catalogueSeo.js';
import {nexusShowroomProfile} from '../utils/nexusShowroom.js';
import './nexusExperience.css';
const NexusModelViewer=React.lazy(()=>import('./NexusModelViewer.jsx'));
const copy={
 ka:{title:'შექმენი შენი სტილი',light:'მსუბუქი რეჟიმი',lightNote:'მსუბუქ რეჟიმში ფოტოები ჩანაცვლებულია ილუსტრაციებით და მოძრაობა შემცირებულია.',audience:'კოლექცია',audienceHint:'კოლექციის შეცვლა იწყებს ახალ ლუქს. წინა ლუქის დაბრუნება შესაძლებელია გაუქმებით.',demo:'სატესტო ლუქი • დემო ნივთები არ იყიდება',realProduct:'დაკავშირებული რეალური პროდუქტი',openProduct:'პროდუქტის ნახვა',outOfStock:'მარაგში არ არის',from:'ფასი იწყება',linkUnavailable:'რეალური პროდუქტი ამჟამად მიუწვდომელია',intro:'შეცვალე სამყარო. დაშალე ლუქი. შეინარჩუნე საყვარელი ნივთი.',explode:'ლუქის დაშლა',assemble:'ლუქის გაერთიანება',lock:'შეინარჩუნე ნივთი სტილის შეცვლისას',unlock:'გაათავისუფლე ნივთი',reset:'თავიდან დაწყება',inspect:'ნივთის დათვალიერება',model:'3D მოდელი',modelOff:'ილუსტრაცია',modelLoading:'3D მოდელი იტვირთება',close:'დახურვა',previous:'წინა ნივთი',next:'შემდეგი ნივთი',zoomIn:'გადიდება',zoomOut:'დაპატარავება',detail:'სატესტო ილუსტრაცია — რეალური პროდუქტის ფოტო არ არის.',pieces:'ლუქის 6 კომპონენტი',pinned:'დაფიქსირებული ნივთები',releaseAll:'ყველას გათავისუფლება',undo:'გაუქმება',redo:'აღდგენა',resetLook:'სტილის საწყისი ლუქი',alternatives:'ალტერნატიული ნივთები',pinnedNote:'შეცვლამდე გაათავისუფლე დაფიქსირებული ნივთი.',choose:'ნივთის არჩევა',morphHint:'შეინარჩუნე რამდენიმე ნივთი და გარდაქმენი დანარჩენი.',guide:'აირჩიე ნებისმიერი ნივთი დეტალურად სანახავად.',slots:{outer:'გარე ტანსაცმელი',top:'ზედა',bottom:'შარვალი',shoes:'ფეხსაცმელი',bag:'ჩანთა',accessory:'აქსესუარი'}},
 en:{title:'Create your style',light:'Light mode',lightNote:'Light mode uses illustrations instead of photos and reduces motion.',audience:'Collection',audienceHint:'Switching collection starts a new look. Undo restores the previous look.',demo:'Demo look • demo pieces not for sale',realProduct:'Linked real product',openProduct:'View product',outOfStock:'Out of stock',from:'From',linkUnavailable:'Linked product is currently unavailable',intro:'Shift the scene. Separate the look. Keep your favorite piece.',explode:'Explode look',assemble:'Assemble look',lock:'Keep item across styles',unlock:'Release item',reset:'Reset',inspect:'Inspect item',model:'3D model',modelOff:'Illustration',modelLoading:'Loading 3D model',close:'Close',previous:'Previous item',next:'Next item',zoomIn:'Zoom in',zoomOut:'Zoom out',detail:'Demo illustration — not a photograph of a real product.',pieces:'6 outfit pieces',pinned:'Pinned pieces',releaseAll:'Release all',undo:'Undo',redo:'Redo',resetLook:'Restore style defaults',alternatives:'Alternative pieces',pinnedNote:'Release this pinned piece before replacing it.',choose:'Choose item',morphHint:'Keep multiple pieces and transform the rest.',guide:'Choose any item to inspect it in detail.',slots:{outer:'Outerwear',top:'Top',bottom:'Bottom',shoes:'Footwear',bag:'Bag',accessory:'Accessory'}},
 ru:{title:'Создай свой стиль',light:'Лёгкий режим',lightNote:'В лёгком режиме используются иллюстрации вместо фото, анимация сокращена.',audience:'Коллекция',audienceHint:'Смена коллекции создаёт новый образ. Отмена возвращает предыдущий. ',demo:'Демо-образ • демо-вещи не продаются',realProduct:'Связанный реальный товар',openProduct:'Открыть товар',outOfStock:'Нет в наличии',from:'От',linkUnavailable:'Связанный товар сейчас недоступен',intro:'Меняй сцену, разбирай образ и сохраняй любимую вещь.',explode:'Разобрать образ',assemble:'Собрать образ',lock:'Сохранить вещь при смене стиля',unlock:'Отпустить вещь',reset:'Сбросить',inspect:'Рассмотреть вещь',model:'3D-модель',modelOff:'Иллюстрация',modelLoading:'Загрузка 3D-модели',close:'Закрыть',previous:'Предыдущая вещь',next:'Следующая вещь',zoomIn:'Увеличить',zoomOut:'Уменьшить',detail:'Демо-иллюстрация — не фотография реального товара.',pieces:'6 элементов образа',pinned:'Закреплённые вещи',releaseAll:'Освободить все',undo:'Отменить',redo:'Повторить',resetLook:'Исходный образ стиля',alternatives:'Альтернативные вещи',pinnedNote:'Освободите закреплённую вещь перед заменой.',choose:'Выбрать вещь',morphHint:'Сохраняйте несколько вещей и меняйте остальные.',guide:'Выберите любую вещь для детального просмотра.',slots:{outer:'Верхняя одежда',top:'Верх',bottom:'Брюки',shoes:'Обувь',bag:'Сумка',accessory:'Аксессуар'}}
};
const editorialCopy=Object.freeze({
 ka:{heading:'სტილის ახალი განზომილება',intro:'აღმოაჩინე ექვსი სტილი და შექმენი შენი ლუქი.',open:'შოურუმის გახსნა',close:'შოურუმის დაკეცვა',concept:'სტილის კონცეფცია · არა გასაყიდი ნივთების ფოტო',missing:'პროდუქტის ფოტო ჯერ არ არის',real:'რეალური პროდუქტის ფოტო',demo:'სადემონსტრაციო ფოტო',model:'3D დემო მოდელი',photo:'ფოტოზე დაბრუნება',light:'მსუბუქ რეჟიმში ფოტოები და 3D გამორთულია.'},
 en:{heading:'A new dimension of style',intro:'Discover six styles and curate your own look.',open:'Explore showroom',close:'Collapse showroom',concept:'Styling concept · not a product photograph',missing:'Product photo not available yet',real:'Real catalogue photo',demo:'Demo image',model:'3D demo model',photo:'Back to photo',light:'Light mode disables photos and 3D.'},
 ru:{heading:'Новое измерение стиля',intro:'Откройте шесть стилей и создайте свой образ.',open:'Открыть шоурум',close:'Свернуть шоурум',concept:'Концепция стиля · не фотография товара',missing:'Фотография товара пока отсутствует',real:'Фото товара из каталога',demo:'Демо-изображение',model:'Демо 3D-модель',photo:'Вернуться к фото',light:'Лёгкий режим отключает фото и 3D.'}
});
export default function NexusExperience({settings,lang='ka',catalogueProducts=[],catalogueReady=false,onOpenLinkedProduct,editorial=false}){
 const cfg=useMemo(()=>normalizeNexusSettings(settings),[settings]),t=copy[nexusLanguage(lang)];
 const [morph,dispatch]=useReducer(nexusMorphReducer,cfg,initial=>createNexusMorph(initial.initialStyle,initial.initialAudience));
 const [exploded,setExploded]=useState(false);
 const [showroomOpen,setShowroomOpen]=useState(false),workshopId=useId(),editorialText=editorialCopy[nexusLanguage(lang)];
 const [light,setLight]=useState(false),[model,setModel]=useState(false);
 const {style,pins,audience}=morph.present;
 const {look,items:baseItems}=useMemo(()=>resolveNexusMorph(morph.present),[morph.present]);
 const items=useMemo(()=>baseItems.map(item=>nexusDisplayPiece(item,cfg)),[baseItems,cfg]);
 const showroom=nexusShowroomProfile(look.key,nexusLanguage(lang));
 const [selectedSlot,setSelectedSlot]=useState(null),[zoom,setZoom]=useState(1);
 const inspectorId=useId(),pieceButtons=useRef(new Map()),inspectorHeading=useRef(null);
 const selected=getNexusInspectedPiece(items,selectedSlot);
 const inspectorOpen=Boolean(selected);
 const catalogueIndex=useMemo(()=>indexNexusPublishedProducts(editorial?(showroomOpen?catalogueProducts:[]):inspectorOpen?catalogueProducts:[],(editorial?showroomOpen:inspectorOpen)&&catalogueReady),[catalogueProducts,catalogueReady,inspectorOpen,editorial,showroomOpen]);
 const mediaFor=item=>resolveNexusEditorialMedia(item,catalogueIndex,cfg.links);
 const mediaLabel=item=>{const media=mediaFor(item);return light?editorialText.light:media.kind==='catalogue'?editorialText.real:media.kind==='demo'?editorialText.demo:editorialText.missing;};
 const displayName=item=>editorial?(mediaFor(item).name||nexusLabel(item,lang)):nexusLabel(item,lang);
 const editorialMedia=item=><NexusPieceMedia key={item.demoKey+':'+mediaFor(item).image} item={{...item,image:mediaFor(item).image}} light={light} fallback={<span className="gs-nexus-editorial-placeholder">{light?editorialText.light:editorialText.missing}</span>}/>;
 useEffect(()=>{if(inspectorOpen)inspectorHeading.current?.focus();},[inspectorOpen]);
 const linked=selected?resolveNexusProduct(catalogueIndex,cfg.links?.[selected.demoKey]):null;
 const hasLink=Boolean(selected&&cfg.links?.[selected.demoKey]);
 const priceText=linked?.price==null?'':new Intl.NumberFormat(nexusLanguage(lang)==='ka'?'ka-GE':nexusLanguage(lang)==='ru'?'ru-RU':'en-GE',{style:'currency',currency:'GEL'}).format(linked.price);
 const selectPiece=slot=>{setSelectedSlot(slot);setZoom(1);};
 const closeInspector=()=>{const slot=selectedSlot;setSelectedSlot(null);setModel(false);setZoom(1);pieceButtons.current.get(slot)?.focus({preventScroll:true});};
 const shiftStyle=key=>{dispatch({type:'shift',style:key});setZoom(1);};
 const shiftAudience=key=>{dispatch({type:'audience',audience:key});setSelectedSlot(null);setModel(false);setZoom(1);};
 const reset=()=>{dispatch({type:'resetAll',style:cfg.initialStyle,audience:cfg.initialAudience});setExploded(false);setSelectedSlot(null);setModel(false);setZoom(1);};
 const togglePin=slot=>dispatch({type:'togglePin',slot});
 const replacePiece=(slot,key)=>{dispatch({type:'replace',slot,key});setZoom(1);};
 const historyStep=type=>{dispatch({type});setZoom(1);};
 return <section data-gs-nexus="demo" data-nexus-editorial={editorial?'true':undefined} data-nexus-motion={light?"reduced":cfg.motion||"full"} data-nexus-light={String(light)} aria-label="GEOSTORE NEXUS" className="gs-nexus-root" style={{'--nexus-accent':cfg.accents?.[look.key]||look.accent}}>
  {editorial&&<div className="gs-nexus-editorial-intro">
   <div className="gs-nexus-editorial-copy"><p>GEOSTORE <b>NEXUS</b></p><h2>{editorialText.heading}</h2><p>{editorialText.intro}</p><button type="button" aria-expanded={showroomOpen} aria-controls={workshopId} onClick={()=>{setShowroomOpen(value=>!value);setModel(false);setSelectedSlot(null);setZoom(1);}}>{showroomOpen?editorialText.close:editorialText.open} <ChevronRight size={17} aria-hidden="true"/></button></div>
   <figure className="gs-nexus-editorial-photo">{!light&&editorialShowroomImage&&<img src={editorialShowroomImage} alt="" loading="lazy" decoding="async" onError={event=>{const img=event.currentTarget;if(!img.dataset.fallback&&luxuryCollectionImage){img.dataset.fallback='true';img.src=luxuryCollectionImage;}else img.hidden=true;}}/>}<figcaption>{editorialText.concept}</figcaption></figure>
  </div>}
  <div id={workshopId} className="gs-nexus-workshop" hidden={editorial&&!showroomOpen}>
  {(!editorial||showroomOpen)&&<>
  <header className="gs-nexus-heading"><div><p className="gs-nexus-wordmark">GEOSTORE <b>NEXUS</b></p><h2>{t.title}</h2><p>{t.intro}</p></div><span className="gs-nexus-demo-label">{t.demo}</span></header>
  <div className="gs-nexus-light-control"><button type="button" data-nexus-light-toggle="true" aria-pressed={light} onClick={()=>{setLight(value=>!value);setModel(false);}}>{t.light}</button>{light&&<p role="status">{editorial?editorialText.light:t.lightNote}</p>}</div>
  <div className="gs-nexus-collection"><div role="group" aria-label={t.audience} className="gs-nexus-audience-controls">{NEXUS_AUDIENCES.map(key=><button key={key} type="button" data-nexus-audience={key} aria-pressed={audience===key} onClick={()=>shiftAudience(key)}>{NEXUS_AUDIENCE_LABELS[key][nexusLanguage(lang)]}</button>)}</div><p>{t.audienceHint}</p></div>
  <div role="group" aria-label="Reality Shift" className="gs-nexus-style-controls">{NEXUS_DEMO_LOOKS.map((row,index)=><button key={row.key} type="button" aria-pressed={style===row.key} onClick={()=>shiftStyle(row.key)}><span className="gs-nexus-swatch" style={{background:cfg.accents?.[row.key]||row.accent}} aria-hidden="true"/><span>{nexusLabel(row,lang)}</span><small aria-hidden="true">{String(index+1).padStart(2,'0')}</small></button>)}</div>
  <div className="gs-nexus-world" data-nexus-world={look.key} data-nexus-architecture={showroom.architecture} data-nexus-collection={audience} data-nexus-exploded={String(exploded)}>
   <div key={look.key} className="gs-nexus-world-backdrop" aria-hidden="true"><div className="gs-nexus-stage-panels"/><div className="gs-nexus-stage-horizon"/><div className="gs-nexus-floor"/><div className="gs-nexus-arch"/><div className="gs-nexus-portal"/><div className="gs-nexus-platform"/><div className="gs-nexus-lightbeam gs-nexus-lightbeam-left"/><div className="gs-nexus-lightbeam gs-nexus-lightbeam-right"/></div>
   <div className="gs-nexus-world-title"><div className="gs-nexus-stage-heading"><span>REALITY SHIFT</span><strong>{nexusLabel(look,lang)}</strong><span className="gs-nexus-stage-caption">{showroom.label}</span></div><small>0{NEXUS_DEMO_LOOKS.findIndex(row=>row.key===look.key)+1} / 06</small></div>
   <div className="gs-nexus-morph-bar">
    <div><strong>STYLE MORPH</strong><p>{t.morphHint}</p></div>
    <div className="gs-nexus-morph-status" role="status"><Lock size={16} aria-hidden="true"/>{t.pinned}: {pins.length}/6</div>
    <div className="gs-nexus-morph-actions"><button type="button" disabled={!morph.past.length} onClick={()=>historyStep('undo')}><Undo2 size={16} aria-hidden="true"/>{t.undo}</button><button type="button" disabled={!morph.future.length} onClick={()=>historyStep('redo')}><Redo2 size={16} aria-hidden="true"/>{t.redo}</button><button type="button" disabled={!pins.length} onClick={()=>dispatch({type:'releaseAll'})}><Unlock size={16} aria-hidden="true"/>{t.releaseAll}</button><button type="button" disabled={!pins.length&&!Object.keys(morph.present.choices).length} onClick={()=>{dispatch({type:'resetLook'});setZoom(1);}}>{t.resetLook}</button></div>
   </div>
   <div className="gs-nexus-action-bar"><button type="button" aria-pressed={exploded} onClick={()=>setExploded(value=>!value)}><Layers size={18} aria-hidden="true"/>{exploded?t.assemble:t.explode}</button><button type="button" onClick={reset}><Sparkles size={16} aria-hidden="true"/>{t.reset}</button></div>
   <p className="gs-nexus-scene-guide"><strong>{t.pieces}</strong> · {t.guide}</p>
   <div className="gs-nexus-scene">
    {items.map((item,index)=><article key={item.slot} data-nexus-slot={item.slot} data-nexus-locked={String(pins.includes(item.slot))} data-nexus-demo-key={item.demoKey} data-nexus-selected={String(selectedSlot===item.slot)} className="gs-nexus-piece">
     <button ref={node=>{if(node)pieceButtons.current.set(item.slot,node);else pieceButtons.current.delete(item.slot);}} type="button" className="gs-nexus-inspect-button" aria-label={t.inspect+': '+displayName(item)} aria-expanded={selectedSlot===item.slot} aria-controls={selectedSlot===item.slot?inspectorId:undefined} onClick={()=>selectPiece(item.slot)}>
      <span className="gs-nexus-piece-art"><span className="gs-nexus-piece-plinth" aria-hidden="true"/>{editorial?editorialMedia(item):<NexusPieceMedia key={item.demoKey+':'+(item.image||'')} item={item} light={light} fallback={<NexusArtwork item={item}/>}/> }<span className="gs-nexus-piece-number" aria-hidden="true">{String(index+1).padStart(2,'0')}</span></span><strong>{displayName(item)}</strong>{editorial&&<span className="gs-nexus-editorial-media-label">{mediaLabel(item)}</span>}<span className="gs-nexus-inspect-hint">{t.slots[item.slot]} <ZoomIn size={15} aria-hidden="true"/></span>
     </button>
     {(exploded||pins.includes(item.slot))&&<button type="button" className="gs-nexus-anchor-button" aria-pressed={pins.includes(item.slot)} onClick={()=>togglePin(item.slot)}>{pins.includes(item.slot)?<Lock size={15} aria-hidden="true"/>:<Unlock size={15} aria-hidden="true"/>}{pins.includes(item.slot)?t.unlock:t.lock}</button>}
    </article>)}
   </div>
   {selected&&<section id={inspectorId} className="gs-nexus-inspector" aria-label={t.inspect} onKeyDown={event=>{if(event.key==='Escape'){event.stopPropagation();closeInspector();}}}>
     <div className="gs-nexus-inspector-heading"><div><span>{t.slots[selected.slot]}</span><h3 ref={inspectorHeading} tabIndex={-1} aria-live="polite">{displayName(selected)}</h3></div><button type="button" aria-label={t.close} onClick={closeInspector}><X size={18} aria-hidden="true"/></button></div>
     <div className="gs-nexus-inspector-visual">
      <button type="button" data-nexus-model-toggle="true" aria-pressed={model&&!light} disabled={light} onClick={()=>setModel(value=>!value)}>{editorial?(model&&!light?editorialText.photo:editorialText.model):model&&!light?t.modelOff:t.model}</button>
      {model&&!light?<React.Suspense fallback={<p role="status">{t.modelLoading}</p>}><NexusModelViewer key={selected.demoKey+':'+(selected.model||'')} item={selected} lang={lang} zoom={zoom} onZoomChange={setZoom}/></React.Suspense>:<>
      <div className="gs-nexus-inspector-image" style={{'--nexus-zoom':zoom}}>{editorial?editorialMedia(selected):<NexusPieceMedia key={selected.demoKey+':'+(selected.image||'')} item={selected} light={light} fallback={<NexusArtwork item={selected}/>}/> }</div>
      <p>{editorial?mediaLabel(selected):selected.image&&!light?t.demo:t.detail}</p></>}
     </div>
     <div className="gs-nexus-inspector-controls" role="group" aria-label={t.inspect}>
      <button type="button" aria-label={t.previous} onClick={()=>selectPiece(stepNexusSlot(items,selectedSlot,-1))}><ChevronLeft size={18} aria-hidden="true"/></button>
      <button type="button" aria-label={t.zoomOut} disabled={zoom===NEXUS_ZOOM_LEVELS[0]} onClick={()=>setZoom(value=>stepNexusZoom(value,-1))}><ZoomOut size={18} aria-hidden="true"/></button>
      <output aria-live="polite">{Math.round(zoom*100)}%</output>
      <button type="button" aria-label={t.zoomIn} disabled={zoom===NEXUS_ZOOM_LEVELS[NEXUS_ZOOM_LEVELS.length-1]} onClick={()=>setZoom(value=>stepNexusZoom(value,1))}><ZoomIn size={18} aria-hidden="true"/></button>
      <button type="button" aria-label={t.next} onClick={()=>selectPiece(stepNexusSlot(items,selectedSlot,1))}><ChevronRight size={18} aria-hidden="true"/></button>
     </div>
     <button type="button" className="gs-nexus-anchor-button" aria-pressed={pins.includes(selected.slot)} onClick={()=>togglePin(selected.slot)}>{pins.includes(selected.slot)?<Lock size={15} aria-hidden="true"/>:<Unlock size={15} aria-hidden="true"/>}{pins.includes(selected.slot)?t.unlock:t.lock}</button>
     {hasLink&&<div className="gs-nexus-linked-product">
      <strong>{t.realProduct}</strong>
      {linked?<><span>{linked.name}</span>{priceText&&<span>{linked.hasVariants?t.from+' ':''}{priceText}</span>}{!linked.available&&<span>{t.outOfStock}</span>}
       {typeof onOpenLinkedProduct==='function'&&<a href={linked.path} onClick={event=>{if(shouldHandleCatalogueClick(event)){event.preventDefault();onOpenLinkedProduct(selected.demoKey,linked.id);}}}>{t.openProduct}</a>}
      </>:<p role="status">{t.linkUnavailable}</p>}
     </div>}
     <div className="gs-nexus-alternatives" role="group" aria-label={t.alternatives}>
      <strong>{t.alternatives}</strong>
      {pins.includes(selected.slot)&&<p role="status">{t.pinnedNote}</p>}
      <div className="gs-nexus-alternative-grid">{nexusAlternatives(selected.slot,audience).map(item=>nexusDisplayPiece(item,cfg)).map(option=><button type="button" key={option.demoKey} data-nexus-alternative={option.demoKey} aria-label={t.choose+': '+nexusLabel(option,lang)} aria-pressed={selected.demoKey===option.demoKey} disabled={pins.includes(selected.slot)} onClick={()=>replacePiece(selected.slot,option.demoKey)}><span className="gs-nexus-swatch" aria-hidden="true" style={{background:option.color}}/><span>{nexusLabel(option,lang)}</span></button>)}</div>
     </div>
   </section>}

  </div>
  </>}
  </div>
 </section>;
}