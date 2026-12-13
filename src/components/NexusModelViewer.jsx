import React,{useMemo,useState,useRef,useId} from 'react';
import {nexusGestureView,nexusKeyboardView} from '../utils/nexusGestures.js';
import {buildNexusMesh,projectNexusMesh,normalizeNexusAngle} from '../utils/nexusMesh.js';
import {nexusArtworkVariant} from './NexusArtwork.jsx';
import {nexusLanguage} from '../utils/nexusStudio.js';
import NexusPremiumCanvas from './NexusPremiumCanvas.jsx';
import {getNexusAuthoredAsset,getNexusAssetQuality,nexusAssetQualityLabel} from '../utils/nexusAuthoredAssets.js';
const copy={
 ka:{title:'3D მოდელის დათვალიერება',gesture:'გადაადგილე თითი ან მაუსი ბრუნვისთვის. ორი თითით გაადიდე. კლავიატურა: ისრები, + / − და Home.',angle:'ჰორიზონტალური ბრუნვა',left:'მარცხნივ ბრუნვა',right:'მარჯვნივ ბრუნვა',reset:'ხედის აღდგენა',tilt:'დახრა',loading:'მოდელი იტვირთება',custom:'დამატებული 3D მოდელი',fallback:'მოდელი მიუწვდომელია — ნაჩვენებია ჩაშენებული დემო',note:'სატესტო 3D ვიზუალი — რეალური პროდუქტის ფორმისა და ზომის გარანტია არ არის.'},
 en:{title:'3D model viewer',gesture:'Drag to rotate; pinch with two fingers to zoom. Keyboard: arrows, + / − and Home.',angle:'Horizontal rotation',left:'Rotate left',right:'Rotate right',reset:'Reset view',tilt:'Tilt',loading:'Loading model',custom:'Imported 3D model',fallback:'Asset unavailable — showing built-in demo',note:'Demo 3D visualization — not a guarantee of real product shape or size.'},
 ru:{title:'Просмотр 3D-модели',gesture:'Перетаскивайте для вращения, масштабируйте двумя пальцами. Клавиатура: стрелки, + / − и Home.',angle:'Горизонтальное вращение',left:'Повернуть влево',right:'Повернуть вправо',reset:'Сброс вида',tilt:'Наклон',loading:'Загрузка модели',custom:'Импортированная 3D-модель',fallback:'Модель недоступна — встроенное демо',note:'Демо-визуализация 3D — не гарантирует форму или размер реального товара.'}
};
export default function NexusModelViewer({item,lang,zoom=1,onZoomChange}){
 const [angle,setAngle]=useState(0),[tilt,setTilt]=useState(12),[gpuReady,setGpuReady]=useState(false),[assetState,setAssetState]=useState('builtin'),t=copy[nexusLanguage(lang)];
 const hintId=useId(),pointers=useRef(new Map()),baseline=useRef(null),view=useRef({angle,tilt,zoom}),[dragging,setDragging]=useState(false);
 view.current={angle,tilt,zoom};
 const apply=next=>{if(!next)return;const old=view.current;view.current=next;if(next.angle!==old.angle)setAngle(next.angle);if(next.tilt!==old.tilt)setTilt(next.tilt);if(next.zoom!==old.zoom)onZoomChange?.(next.zoom);};
 const rebase=node=>{baseline.current=pointers.current.size?{view:{...view.current},points:[...pointers.current.values()].map(p=>({...p})),width:node.clientWidth}:null;setDragging(pointers.current.size>0);};
 const pointerDown=e=>{if(e.button!==0||pointers.current.size>=2||pointers.current.has(e.pointerId))return;try{e.currentTarget.setPointerCapture(e.pointerId);}catch{return;}pointers.current.set(e.pointerId,{x:e.clientX,y:e.clientY});rebase(e.currentTarget);};
 const pointerMove=e=>{if(!pointers.current.has(e.pointerId)||!baseline.current)return;pointers.current.set(e.pointerId,{x:e.clientX,y:e.clientY});const b=baseline.current;apply(nexusGestureView(b.view,b.points,[...pointers.current.values()],b.width));};
 const pointerEnd=e=>{if(!pointers.current.delete(e.pointerId))return;rebase(e.currentTarget);};
 const keyboard=e=>{if(e.altKey||e.ctrlKey||e.metaKey)return;const next=nexusKeyboardView(view.current,e.key);if(next){e.preventDefault();apply(next);rebase(e.currentTarget);}};
 const resetView=()=>{apply({angle:0,tilt:12,zoom:1});};
 const variant=nexusArtworkVariant(item);
 const source=getNexusAuthoredAsset(item.demoKey),credit=source?.path===item.model?source:null;
 const configuredQuality=getNexusAssetQuality(item),shownQuality=assetState==='custom'&&gpuReady?configuredQuality:'procedural';
 const mesh=useMemo(()=>buildNexusMesh(item.slot,variant),[item.slot,variant]);
 const faces=useMemo(()=>projectNexusMesh(mesh,{slot:item.slot,variant,color:item.color,angle,tilt,zoom}),[mesh,item.slot,variant,item.color,angle,tilt,zoom]);
 return <div className="gs-nexus-model" data-nexus-model="true" data-nexus-configured-quality={configuredQuality} data-nexus-visible-quality={shownQuality}>
  <div className="gs-nexus-render-stage" data-nexus-renderer={gpuReady?"gpu":"svg"} data-nexus-gesture-stage="true" data-nexus-dragging={String(dragging)} tabIndex={0} role="group" aria-label={t.title} aria-describedby={hintId} onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerEnd} onPointerCancel={pointerEnd} onLostPointerCapture={pointerEnd} onKeyDown={keyboard}>
  <svg viewBox="0 0 320 240" className="gs-nexus-model-canvas" role="img" aria-label={t.title} data-nexus-angle={angle}>
   <ellipse cx="160" cy="217" rx="100" ry="10" fill="#080d15" opacity=".42"/>
   <g data-nexus-mesh-faces="true">{faces.map(face=><polygon key={face.index} points={face.points} fill={face.fill} stroke={face.fill} strokeWidth=".6" strokeLinejoin="round"/>)}</g>
  </svg>
  <NexusPremiumCanvas item={item} variant={variant} angle={angle} tilt={tilt} zoom={zoom} onReady={setGpuReady} onAssetState={setAssetState}/>
  </div>
  <p id={hintId} className="gs-nexus-gesture-hint">{t.gesture}</p>
  <div className="gs-nexus-model-turn"><button type="button" aria-label={t.left} onClick={()=>setAngle(value=>normalizeNexusAngle(value-30))}>↶</button><output aria-live="polite">{angle}°</output><button type="button" aria-label={t.right} onClick={()=>setAngle(value=>normalizeNexusAngle(value+30))}>↷</button></div>
  <label>{t.angle}<input type="range" min="0" max="359" step="1" value={angle} onChange={event=>setAngle(Number(event.target.value))}/></label>
  <label>{t.tilt}<input type="range" min="-30" max="30" step="1" value={tilt} onChange={event=>setTilt(Number(event.target.value))}/></label>
  <button type="button" onClick={resetView}>{t.reset}</button>
  <p className="gs-nexus-quality" aria-live="polite">{nexusAssetQualityLabel(shownQuality,lang)}</p>
  {assetState!=='builtin'&&<p role="status" data-nexus-asset-state={assetState}>{assetState==='custom'&&!gpuReady?t.fallback:t[assetState]}</p>}
  {credit&&<p className="gs-nexus-model-credit">3D asset: {credit.credit} · <a href={credit.source} target="_blank" rel="noopener noreferrer">Source</a> · <a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer">{credit.license}</a> · adapted for NEXUS</p>}
  <p>{t.note}</p>
 </div>;
}
