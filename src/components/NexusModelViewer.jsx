import React,{useMemo,useState} from 'react';
import {buildNexusMesh,projectNexusMesh,normalizeNexusAngle} from '../utils/nexusMesh.js';
import {nexusArtworkVariant} from './NexusArtwork.jsx';
import {nexusLanguage} from '../utils/nexusStudio.js';
import NexusPremiumCanvas from './NexusPremiumCanvas.jsx';
import {getNexusAuthoredAsset,getNexusAssetQuality,nexusAssetQualityLabel} from '../utils/nexusAuthoredAssets.js';
const copy={
 ka:{title:'3D მოდელის დათვალიერება',angle:'ჰორიზონტალური ბრუნვა',left:'მარცხნივ ბრუნვა',right:'მარჯვნივ ბრუნვა',reset:'ხედის აღდგენა',tilt:'დახრა',loading:'მოდელი იტვირთება',custom:'დამატებული 3D მოდელი',fallback:'მოდელი მიუწვდომელია — ნაჩვენებია ჩაშენებული დემო',note:'სატესტო 3D ვიზუალი — რეალური პროდუქტის ფორმისა და ზომის გარანტია არ არის.'},
 en:{title:'3D model viewer',angle:'Horizontal rotation',left:'Rotate left',right:'Rotate right',reset:'Reset view',tilt:'Tilt',loading:'Loading model',custom:'Imported 3D model',fallback:'Asset unavailable — showing built-in demo',note:'Demo 3D visualization — not a guarantee of real product shape or size.'},
 ru:{title:'Просмотр 3D-модели',angle:'Горизонтальное вращение',left:'Повернуть влево',right:'Повернуть вправо',reset:'Сброс вида',tilt:'Наклон',loading:'Загрузка модели',custom:'Импортированная 3D-модель',fallback:'Модель недоступна — встроенное демо',note:'Демо-визуализация 3D — не гарантирует форму или размер реального товара.'}
};
export default function NexusModelViewer({item,lang,zoom=1}){
 const [angle,setAngle]=useState(0),[tilt,setTilt]=useState(12),[gpuReady,setGpuReady]=useState(false),[assetState,setAssetState]=useState('builtin'),t=copy[nexusLanguage(lang)];
 const variant=nexusArtworkVariant(item);
 const source=getNexusAuthoredAsset(item.demoKey),credit=source?.path===item.model?source:null;
 const configuredQuality=getNexusAssetQuality(item),shownQuality=assetState==='custom'&&gpuReady?configuredQuality:'procedural';
 const mesh=useMemo(()=>buildNexusMesh(item.slot,variant),[item.slot,variant]);
 const faces=useMemo(()=>projectNexusMesh(mesh,{slot:item.slot,variant,color:item.color,angle,tilt,zoom}),[mesh,item.slot,variant,item.color,angle,tilt,zoom]);
 return <div className="gs-nexus-model" data-nexus-model="true" data-nexus-configured-quality={configuredQuality} data-nexus-visible-quality={shownQuality}>
  <div className="gs-nexus-render-stage" data-nexus-renderer={gpuReady?"gpu":"svg"}>
  <svg viewBox="0 0 320 240" className="gs-nexus-model-canvas" role="img" aria-label={t.title} data-nexus-angle={angle}>
   <ellipse cx="160" cy="217" rx="100" ry="10" fill="#080d15" opacity=".42"/>
   <g data-nexus-mesh-faces="true">{faces.map(face=><polygon key={face.index} points={face.points} fill={face.fill} stroke={face.fill} strokeWidth=".6" strokeLinejoin="round"/>)}</g>
  </svg>
  <NexusPremiumCanvas item={item} variant={variant} angle={angle} tilt={tilt} zoom={zoom} onReady={setGpuReady} onAssetState={setAssetState}/>
  </div>
  <div className="gs-nexus-model-turn"><button type="button" aria-label={t.left} onClick={()=>setAngle(value=>normalizeNexusAngle(value-30))}>↶</button><output aria-live="polite">{angle}°</output><button type="button" aria-label={t.right} onClick={()=>setAngle(value=>normalizeNexusAngle(value+30))}>↷</button></div>
  <label>{t.angle}<input type="range" min="0" max="359" step="1" value={angle} onChange={event=>setAngle(Number(event.target.value))}/></label>
  <label>{t.tilt}<input type="range" min="-30" max="30" step="1" value={tilt} onChange={event=>setTilt(Number(event.target.value))}/></label>
  <button type="button" onClick={()=>{setAngle(0);setTilt(12);}}>{t.reset}</button>
  <p className="gs-nexus-quality" aria-live="polite">{nexusAssetQualityLabel(shownQuality,lang)}</p>
  {assetState!=='builtin'&&<p role="status" data-nexus-asset-state={assetState}>{assetState==='custom'&&!gpuReady?t.fallback:t[assetState]}</p>}
  {credit&&<p className="gs-nexus-model-credit">3D asset: {credit.credit} · <a href={credit.source} target="_blank" rel="noopener noreferrer">Source</a> · <a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer">{credit.license}</a> · adapted for NEXUS</p>}
  <p>{t.note}</p>
 </div>;
}
