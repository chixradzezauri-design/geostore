import React,{useEffect,useRef,useState,useMemo} from 'react';
import {buildNexusPremiumGeometry} from '../utils/nexusPremiumGeometry.js';
import {createNexusGpuRenderer} from '../utils/nexusGpuRenderer.js';
import {normalizeNexusModel} from '../utils/nexusStudio.js';
import {loadNexusGlb,closeNexusAssets} from '../utils/nexusGlb.js';
export default function NexusPremiumCanvas({item,variant,angle,tilt,zoom,onReady,onAssetState}){
 const ref=useRef(null),renderer=useRef(null),latest=useRef({angle,tilt,zoom}),[ready,setReady]=useState(false);
 latest.current={angle,tilt,zoom};
 const geometry=useMemo(()=>buildNexusPremiumGeometry(item.slot,variant,item.color),[item.slot,variant,item.color]);
 useEffect(()=>{
  const node=ref.current;if(!node)return;
  let active=true,observer,asset=null;
  const controller=new AbortController(),model=normalizeNexusModel(item.model);
  const update=value=>{if(active){setReady(value);onReady?.(value);}};
  const redraw=()=>{const v=latest.current;try{const ok=Boolean(renderer.current?.draw(v.angle,v.tilt,v.zoom));update(ok);return ok;}catch{update(false);return false;}};
  const init=()=>{try{renderer.current?.dispose();renderer.current=createNexusGpuRenderer(node,asset||geometry);return redraw();}catch{update(false);return false;}};
  const lost=event=>{event.preventDefault();update(false);};
  node.addEventListener('webglcontextlost',lost);node.addEventListener('webglcontextrestored',init);
  init();onAssetState?.(model?'loading':'builtin');
  if(model)loadNexusGlb(model,controller.signal).then(batches=>{if(!active){closeNexusAssets(batches);return;}asset=batches;if(!init()){closeNexusAssets(asset);asset=null;init();onAssetState?.('fallback');}else onAssetState?.('custom');}).catch(()=>{if(active)onAssetState?.('fallback');});
  if(typeof ResizeObserver==='function'){observer=new ResizeObserver(redraw);observer.observe(node);}
  return()=>{active=false;controller.abort();closeNexusAssets(asset||[]);observer?.disconnect();node.removeEventListener('webglcontextlost',lost);node.removeEventListener('webglcontextrestored',init);renderer.current?.dispose();renderer.current=null;};
 },[geometry,item.model,onReady,onAssetState]);
 useEffect(()=>{try{const ok=Boolean(renderer.current?.draw(angle,tilt,zoom));setReady(ok);onReady?.(ok);}catch{setReady(false);onReady?.(false);}},[angle,tilt,zoom,onReady]);
 return <canvas ref={ref} className="gs-nexus-premium-canvas" data-nexus-gpu-ready={String(ready)} aria-hidden="true"/>;
}
