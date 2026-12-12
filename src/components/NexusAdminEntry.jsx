import React,{useState} from 'react';
import {normalizeNexusSettings,NEXUS_STYLES,nexusLanguage} from '../utils/nexusStudio.js';
import {NEXUS_DEMO_LOOKS,nexusLabel} from '../utils/nexusDemoData.js';
const NexusExperience=React.lazy(()=>import('./NexusExperience.jsx'));
const copy={
ka:{title:'NEXUS • მართვა',draft:'საერთო მონახაზი',live:'გამოქვეყნებული მდგომარეობა',on:'ჩართული',off:'გამორთული',enable:'დემო რეჟიმის ჩართვა',style:'საწყისი სტილი',note:'სატესტო ნივთები არ არის რეალური მარაგი. ცვლილება საიტზე გამოჩნდება მხოლოდ საერთო მონახაზის გამოქვეყნების შემდეგ.',show:'წინასწარი ნახვა',hide:'ნახვის დახურვა'},
en:{title:'NEXUS • Studio',draft:'Shared draft',live:'Published state',on:'Enabled',off:'Disabled',enable:'Enable demo mode',style:'Initial style',note:'Demo items are not inventory. Changes appear publicly only after publishing the shared draft.',show:'Preview',hide:'Close preview'},
ru:{title:'NEXUS • Управление',draft:'Общий черновик',live:'Опубликованное состояние',on:'Включено',off:'Выключено',enable:'Включить демо',style:'Начальный стиль',note:'Демо-вещи не являются товарным запасом. Изменения появятся после публикации общего черновика.',show:'Предпросмотр',hide:'Закрыть просмотр'}
};
export default function NexusAdminEntry({settings,published,busy,lang,onChange}){
 const [preview,setPreview]=useState(false);
 const cfg=normalizeNexusSettings(settings),live=normalizeNexusSettings(published),t=copy[nexusLanguage(lang)];
 return <section data-admin-nexus-entry="true" className="min-w-0 rounded-xl border border-slate-500 p-3 space-y-3">
 <h3 className="font-bold text-base">{t.title}</h3><p className="text-sm">{t.draft}: <strong>{cfg.enabled?t.on:t.off}</strong> · {t.live}: <strong>{live.enabled?t.on:t.off}</strong></p>
 <p className="text-xs leading-relaxed break-words">{t.note}</p>
 <label className="flex flex-wrap items-center gap-2 min-h-11"><input type="checkbox" checked={cfg.enabled} disabled={busy} onChange={e=>onChange?.({...cfg,enabled:e.target.checked})}/>{t.enable}</label>
 <label className="grid gap-1 text-sm">{t.style}<select className="min-h-11 w-full rounded-lg border border-slate-500 bg-slate-900 text-white p-2" value={cfg.initialStyle} disabled={busy} onChange={e=>{if(NEXUS_STYLES.includes(e.target.value))onChange?.({...cfg,initialStyle:e.target.value});}}>{NEXUS_DEMO_LOOKS.map(row=><option key={row.key} value={row.key}>{nexusLabel(row,lang)}</option>)}</select></label>
 <button type="button" className="admin-workspace-secondary-action min-h-11 rounded-lg border px-3" aria-expanded={preview} onClick={()=>setPreview(value=>!value)}>{preview?t.hide:t.show}</button>
 {preview&&<React.Suspense fallback={null}><NexusExperience key={cfg.initialStyle} settings={cfg} lang={lang}/></React.Suspense>}
 </section>;
}
