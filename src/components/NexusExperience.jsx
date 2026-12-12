import React,{useId,useRef,useState} from 'react';
import {normalizeNexusSettings,nexusLanguage} from '../utils/nexusStudio.js';
import {NEXUS_DEMO_LOOKS,getNexusDemoLook,nexusLabel} from '../utils/nexusDemoData.js';
import {Layers,Sparkles,ChevronLeft,ChevronRight,ZoomIn,ZoomOut,X} from 'lucide-react';
import {NEXUS_ZOOM_LEVELS,stepNexusZoom,stepNexusSlot,getNexusInspectedPiece} from '../utils/nexusExplode.js';
import NexusArtwork from './NexusArtwork.jsx';
import './nexusExperience.css';
const copy={
 ka:{title:'შექმენი შენი სტილი',demo:'სატესტო კოლექცია • არ იყიდება',intro:'შეცვალე სამყარო. დაშალე ლუქი. შეინარჩუნე საყვარელი ნივთი.',explode:'ლუქის დაშლა',assemble:'ლუქის გაერთიანება',lock:'შეინარჩუნე ნივთი სტილის შეცვლისას',unlock:'გაათავისუფლე ნივთი',reset:'თავიდან დაწყება',inspect:'ნივთის დათვალიერება',close:'დახურვა',previous:'წინა ნივთი',next:'შემდეგი ნივთი',zoomIn:'გადიდება',zoomOut:'დაპატარავება',detail:'სატესტო ილუსტრაცია — რეალური პროდუქტის ფოტო არ არის.',pieces:'ლუქის 6 კომპონენტი',guide:'აირჩიე ნებისმიერი ნივთი დეტალურად სანახავად.',slots:{outer:'გარე ტანსაცმელი',top:'ზედა',bottom:'შარვალი',shoes:'ფეხსაცმელი',bag:'ჩანთა',accessory:'აქსესუარი'}},
 en:{title:'Create your style',demo:'Demo collection • not for sale',intro:'Shift the scene. Separate the look. Keep your favorite piece.',explode:'Explode look',assemble:'Assemble look',lock:'Keep item across styles',unlock:'Release item',reset:'Reset',inspect:'Inspect item',close:'Close',previous:'Previous item',next:'Next item',zoomIn:'Zoom in',zoomOut:'Zoom out',detail:'Demo illustration — not a photograph of a real product.',pieces:'6 outfit pieces',guide:'Choose any item to inspect it in detail.',slots:{outer:'Outerwear',top:'Top',bottom:'Bottom',shoes:'Footwear',bag:'Bag',accessory:'Accessory'}},
 ru:{title:'Создай свой стиль',demo:'Демо-коллекция • не продаётся',intro:'Меняй сцену, разбирай образ и сохраняй любимую вещь.',explode:'Разобрать образ',assemble:'Собрать образ',lock:'Сохранить вещь при смене стиля',unlock:'Отпустить вещь',reset:'Сбросить',inspect:'Рассмотреть вещь',close:'Закрыть',previous:'Предыдущая вещь',next:'Следующая вещь',zoomIn:'Увеличить',zoomOut:'Уменьшить',detail:'Демо-иллюстрация — не фотография реального товара.',pieces:'6 элементов образа',guide:'Выберите любую вещь для детального просмотра.',slots:{outer:'Верхняя одежда',top:'Верх',bottom:'Брюки',shoes:'Обувь',bag:'Сумка',accessory:'Аксессуар'}}
};
export default function NexusExperience({settings,lang='ka'}){
 const cfg=normalizeNexusSettings(settings),t=copy[nexusLanguage(lang)];
 const [style,setStyle]=useState(cfg.initialStyle),[exploded,setExploded]=useState(false),[anchor,setAnchor]=useState(null);
 const {look,items}=getNexusDemoLook(style,anchor);
 const [selectedSlot,setSelectedSlot]=useState(null),[zoom,setZoom]=useState(1);
 const inspectorId=useId(),pieceButtons=useRef(new Map());
 const selected=getNexusInspectedPiece(items,selectedSlot);
 const selectPiece=slot=>{setSelectedSlot(slot);setZoom(1);};
 const closeInspector=()=>{const slot=selectedSlot;setSelectedSlot(null);setZoom(1);pieceButtons.current.get(slot)?.focus({preventScroll:true});};
 const shiftStyle=key=>{setStyle(key);setZoom(1);};
 const reset=()=>{setStyle(cfg.initialStyle);setExploded(false);setAnchor(null);setSelectedSlot(null);setZoom(1);};
 return <section data-gs-nexus="demo" aria-label="GEOSTORE NEXUS" className="gs-nexus-root" style={{'--nexus-accent':look.accent}}>
  <header className="gs-nexus-heading"><div><p className="gs-nexus-wordmark">GEOSTORE <b>NEXUS</b></p><h2>{t.title}</h2><p>{t.intro}</p></div><span className="gs-nexus-demo-label">{t.demo}</span></header>
  <div role="group" aria-label="Reality Shift" className="gs-nexus-style-controls">{NEXUS_DEMO_LOOKS.map((row,index)=><button key={row.key} type="button" aria-pressed={style===row.key} onClick={()=>shiftStyle(row.key)}><span className="gs-nexus-swatch" style={{background:row.accent}} aria-hidden="true"/><span>{nexusLabel(row,lang)}</span><small aria-hidden="true">{String(index+1).padStart(2,'0')}</small></button>)}</div>
  <div className="gs-nexus-world" data-nexus-world={look.key} data-nexus-exploded={String(exploded)}>
   <div className="gs-nexus-world-backdrop" aria-hidden="true"><div className="gs-nexus-arch"/><div className="gs-nexus-platform"/></div>
   <div className="gs-nexus-world-title"><span>REALITY SHIFT</span><strong>{nexusLabel(look,lang)}</strong><small>0{NEXUS_DEMO_LOOKS.findIndex(row=>row.key===look.key)+1} / 06</small></div>
   <p className="gs-nexus-scene-guide"><strong>{t.pieces}</strong> · {t.guide}</p>
   <div className="gs-nexus-scene">
    {items.map((item,index)=><article key={item.slot} data-nexus-slot={item.slot} data-nexus-locked={String(anchor===item.demoKey)} data-nexus-selected={String(selectedSlot===item.slot)} className="gs-nexus-piece">
     <button ref={node=>{if(node)pieceButtons.current.set(item.slot,node);else pieceButtons.current.delete(item.slot);}} type="button" className="gs-nexus-inspect-button" aria-label={t.inspect+': '+nexusLabel(item,lang)} aria-expanded={selectedSlot===item.slot} aria-controls={selectedSlot===item.slot?inspectorId:undefined} onClick={()=>selectPiece(item.slot)}>
      <span className="gs-nexus-piece-art"><NexusArtwork item={item}/><span className="gs-nexus-piece-number" aria-hidden="true">{String(index+1).padStart(2,'0')}</span></span><strong>{nexusLabel(item,lang)}</strong><span className="gs-nexus-inspect-hint">{t.slots[item.slot]} <ZoomIn size={15} aria-hidden="true"/></span>
     </button>
     {exploded&&<button type="button" className="gs-nexus-anchor-button" aria-pressed={anchor===item.demoKey} onClick={()=>setAnchor(anchor===item.demoKey?null:item.demoKey)}>{anchor===item.demoKey?t.unlock:t.lock}</button>}
    </article>)}
   </div>
   {selected&&<section id={inspectorId} className="gs-nexus-inspector" aria-label={t.inspect} onKeyDown={event=>{if(event.key==='Escape'){event.stopPropagation();closeInspector();}}}>
     <div className="gs-nexus-inspector-heading"><div><span>{t.slots[selected.slot]}</span><h3 aria-live="polite">{nexusLabel(selected,lang)}</h3></div><button type="button" aria-label={t.close} onClick={closeInspector}><X size={18} aria-hidden="true"/></button></div>
     <div className="gs-nexus-inspector-image" style={{'--nexus-zoom':zoom}}><NexusArtwork item={selected}/></div>
     <p>{t.detail}</p>
     <div className="gs-nexus-inspector-controls" role="group" aria-label={t.inspect}>
      <button type="button" aria-label={t.previous} onClick={()=>selectPiece(stepNexusSlot(items,selectedSlot,-1))}><ChevronLeft size={18} aria-hidden="true"/></button>
      <button type="button" aria-label={t.zoomOut} disabled={zoom===NEXUS_ZOOM_LEVELS[0]} onClick={()=>setZoom(value=>stepNexusZoom(value,-1))}><ZoomOut size={18} aria-hidden="true"/></button>
      <output aria-live="polite">{Math.round(zoom*100)}%</output>
      <button type="button" aria-label={t.zoomIn} disabled={zoom===NEXUS_ZOOM_LEVELS[NEXUS_ZOOM_LEVELS.length-1]} onClick={()=>setZoom(value=>stepNexusZoom(value,1))}><ZoomIn size={18} aria-hidden="true"/></button>
      <button type="button" aria-label={t.next} onClick={()=>selectPiece(stepNexusSlot(items,selectedSlot,1))}><ChevronRight size={18} aria-hidden="true"/></button>
     </div>
     <button type="button" className="gs-nexus-anchor-button" aria-pressed={anchor===selected.demoKey} onClick={()=>setAnchor(anchor===selected.demoKey?null:selected.demoKey)}>{anchor===selected.demoKey?t.unlock:t.lock}</button>
   </section>}
   <div className="gs-nexus-action-bar"><button type="button" aria-pressed={exploded} onClick={()=>setExploded(value=>!value)}><Layers size={18} aria-hidden="true"/>{exploded?t.assemble:t.explode}</button><button type="button" onClick={reset}><Sparkles size={16} aria-hidden="true"/>{t.reset}</button></div>
  </div>
 </section>;
}