import React,{useState} from 'react';
import {normalizeNexusImage} from '../utils/nexusStudio.js';
function LoadedPhoto({src,fallback}){
 const [failed,setFailed]=useState(false),[loaded,setLoaded]=useState(false);
 if(failed)return fallback;
 return <span className="gs-nexus-media-stack">{!loaded&&fallback}<img className="gs-nexus-piece-photo gs-nexus-artwork" data-nexus-photo-ready={String(loaded)} src={src} alt="" width={200} height={180} loading="lazy" decoding="async" referrerPolicy="no-referrer" onLoad={()=>setLoaded(true)} onError={()=>setFailed(true)}/></span>;
}
export default function NexusPieceMedia({item,fallback,light=false}){
 const src=normalizeNexusImage(item?.image);
 if(light||!src)return fallback;
 // Unmount the loader in light mode; re-entering resets both load and failure.
 return <LoadedPhoto key={src} src={src} fallback={fallback}/>;
}
