import React,{useState} from 'react';
import {normalizeNexusSettings,nexusLanguage} from '../utils/nexusStudio.js';
import {NEXUS_DEMO_LOOKS,getNexusDemoLook,nexusLabel} from '../utils/nexusDemoData.js';
import {Layers,Sparkles} from 'lucide-react';
import NexusArtwork from './NexusArtwork.jsx';
import './nexusExperience.css';
const copy={
 ka:{title:'შექმენი შენი სტილი',demo:'სატესტო კოლექცია • არ იყიდება',intro:'შეცვალე სამყარო. დაშალე ლუქი. შეინარჩუნე საყვარელი ნივთი.',explode:'ლუქის დაშლა',assemble:'ლუქის გაერთიანება',lock:'შეინარჩუნე ნივთი სტილის შეცვლისას',unlock:'გაათავისუფლე ნივთი',reset:'თავიდან დაწყება'},
 en:{title:'Create your style',demo:'Demo collection • not for sale',intro:'Shift the scene. Separate the look. Keep your favorite piece.',explode:'Explode look',assemble:'Assemble look',lock:'Keep item across styles',unlock:'Release item',reset:'Reset'},
 ru:{title:'Создай свой стиль',demo:'Демо-коллекция • не продаётся',intro:'Меняй сцену, разбирай образ и сохраняй любимую вещь.',explode:'Разобрать образ',assemble:'Собрать образ',lock:'Сохранить вещь при смене стиля',unlock:'Отпустить вещь',reset:'Сбросить'}
};
export default function NexusExperience({settings,lang='ka'}){
 const cfg=normalizeNexusSettings(settings),t=copy[nexusLanguage(lang)];
 const [style,setStyle]=useState(cfg.initialStyle),[exploded,setExploded]=useState(false),[anchor,setAnchor]=useState(null);
 const {look,items}=getNexusDemoLook(style,anchor);
 return <section data-gs-nexus="demo" aria-label="GEOSTORE NEXUS" className="gs-nexus-root" style={{'--nexus-accent':look.accent}}>
  <header className="gs-nexus-heading"><div><p className="gs-nexus-wordmark">GEOSTORE <b>NEXUS</b></p><h2>{t.title}</h2><p>{t.intro}</p></div><span className="gs-nexus-demo-label">{t.demo}</span></header>
  <div role="group" aria-label="Reality Shift" className="gs-nexus-style-controls">{NEXUS_DEMO_LOOKS.map((row,index)=><button key={row.key} type="button" aria-pressed={style===row.key} onClick={()=>setStyle(row.key)}><span className="gs-nexus-swatch" style={{background:row.accent}} aria-hidden="true"/><span>{nexusLabel(row,lang)}</span><small aria-hidden="true">{String(index+1).padStart(2,'0')}</small></button>)}</div>
  <div className="gs-nexus-world" data-nexus-world={look.key} data-nexus-exploded={String(exploded)}>
   <div className="gs-nexus-world-backdrop" aria-hidden="true"><div className="gs-nexus-arch"/><div className="gs-nexus-platform"/></div>
   <div className="gs-nexus-world-title"><span>REALITY SHIFT</span><strong>{nexusLabel(look,lang)}</strong><small>0{NEXUS_DEMO_LOOKS.findIndex(row=>row.key===look.key)+1} / 06</small></div>
   <div className="gs-nexus-scene">
    {items.map(item=><article key={item.slot} data-nexus-slot={item.slot} data-nexus-locked={String(anchor===item.demoKey)} className="gs-nexus-piece"><div className="gs-nexus-piece-art"><NexusArtwork item={item}/></div><strong>{nexusLabel(item,lang)}</strong>{exploded&&<button type="button" aria-pressed={anchor===item.demoKey} onClick={()=>setAnchor(anchor===item.demoKey?null:item.demoKey)}>{anchor===item.demoKey?t.unlock:t.lock}</button>}</article>)}
   </div>
   <div className="gs-nexus-action-bar"><button type="button" aria-pressed={exploded} onClick={()=>setExploded(value=>!value)}><Layers size={18} aria-hidden="true"/>{exploded?t.assemble:t.explode}</button><button type="button" onClick={()=>{setStyle(cfg.initialStyle);setExploded(false);setAnchor(null);}}><Sparkles size={16} aria-hidden="true"/>{t.reset}</button></div>
  </div>
 </section>;
}