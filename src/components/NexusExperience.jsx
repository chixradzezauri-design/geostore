import React,{useState} from 'react';
import {normalizeNexusSettings,nexusLanguage} from '../utils/nexusStudio.js';
import {NEXUS_DEMO_LOOKS,getNexusDemoLook,nexusLabel} from '../utils/nexusDemoData.js';
import {Shirt,Footprints,ShoppingBag,Watch,Layers,Sparkles} from 'lucide-react';
const copy={
 ka:{title:'შექმენი შენი სტილი',demo:'სატესტო კოლექცია • არ იყიდება',intro:'შეცვალე სამყარო. დაშალე ლუქი. შეინარჩუნე საყვარელი ნივთი.',explode:'ლუქის დაშლა',assemble:'ლუქის გაერთიანება',lock:'შეინარჩუნე ნივთი სტილის შეცვლისას',unlock:'გაათავისუფლე ნივთი',reset:'თავიდან დაწყება'},
 en:{title:'Create your style',demo:'Demo collection • not for sale',intro:'Shift the scene. Separate the look. Keep your favorite piece.',explode:'Explode look',assemble:'Assemble look',lock:'Keep item across styles',unlock:'Release item',reset:'Reset'},
 ru:{title:'Создай свой стиль',demo:'Демо-коллекция • не продаётся',intro:'Меняй сцену, разбирай образ и сохраняй любимую вещь.',explode:'Разобрать образ',assemble:'Собрать образ',lock:'Сохранить вещь при смене стиля',unlock:'Отпустить вещь',reset:'Сбросить'}
};
export default function NexusExperience({settings,lang='ka'}){
 const cfg=normalizeNexusSettings(settings),t=copy[nexusLanguage(lang)];
 const [style,setStyle]=useState(cfg.initialStyle),[exploded,setExploded]=useState(false),[anchor,setAnchor]=useState(null);
 const {look,items}=getNexusDemoLook(style,anchor);
 return <section data-gs-nexus="demo" aria-label="GEOSTORE NEXUS" className="min-w-0 rounded-2xl border border-slate-600 bg-slate-950 text-slate-100 p-3 sm:p-6 space-y-4 break-words">
  <div className="flex flex-wrap items-start justify-between gap-3"><div className="min-w-0"><p className="text-xs font-bold tracking-widest text-amber-300">GEOSTORE NEXUS</p><h2 className="text-xl sm:text-3xl font-bold text-white">{t.title}</h2><p className="text-sm text-slate-300">{t.intro}</p></div><span className="text-xs rounded-lg border border-amber-400/50 bg-slate-900 px-2 py-2 text-amber-200">{t.demo}</span></div>
  <div role="group" aria-label="Reality Shift" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">{NEXUS_DEMO_LOOKS.map(row=><button key={row.key} type="button" aria-pressed={style===row.key} onClick={()=>setStyle(row.key)} className={'min-h-11 rounded-xl border p-2 text-sm break-words '+(style===row.key?'bg-amber-200 text-slate-950 border-amber-300':'bg-slate-900 text-white border-slate-600')}>{nexusLabel(row,lang)}</button>)}</div>
  <div data-nexus-exploded={String(exploded)} style={{background:'radial-gradient(ellipse at 50% 20%, '+look.accent+'40, #101827 65%)'}} className={'min-w-0 rounded-2xl border border-slate-600 grid grid-cols-2 sm:grid-cols-3 p-3 sm:p-5 '+(exploded?'gap-4':'gap-1')}>
   {items.map(item=>{const Icon=item.slot==='shoes'?Footprints:item.slot==='bag'?ShoppingBag:item.slot==='accessory'?Watch:Shirt;return <div key={item.slot} className="min-w-0 rounded-xl bg-slate-900/80 border border-slate-500/60 p-2 text-center grid gap-2 shadow-lg"><div className="grid place-items-center rounded-lg min-h-20" style={{background:'linear-gradient(145deg,'+item.color+'55,#0f172a)'}}><Icon aria-hidden="true" size={52} color={item.color}/></div><strong className="text-sm break-words">{nexusLabel(item,lang)}</strong>{exploded&&<button type="button" aria-pressed={anchor===item.demoKey} onClick={()=>setAnchor(anchor===item.demoKey?null:item.demoKey)} className="min-h-11 rounded-lg border border-slate-500 bg-slate-950 text-xs p-2">{anchor===item.demoKey?t.unlock:t.lock}</button>}</div>})}
  </div>
  <div className="flex flex-wrap gap-2"><button type="button" aria-pressed={exploded} onClick={()=>setExploded(value=>!value)} className="min-h-11 flex items-center gap-2 rounded-lg bg-amber-200 px-3 py-2 font-bold text-slate-950"><Layers size={18} aria-hidden="true"/>{exploded?t.assemble:t.explode}</button><button type="button" onClick={()=>{setStyle(cfg.initialStyle);setExploded(false);setAnchor(null);}} className="min-h-11 rounded-lg px-3 py-2 border border-slate-500 text-white"><Sparkles size={16} aria-hidden="true" className="inline mr-1"/>{t.reset}</button></div>
 </section>;
}
