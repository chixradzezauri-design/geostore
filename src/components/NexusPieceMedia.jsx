import React,{useState} from 'react';
import {normalizeNexusImage} from '../utils/nexusStudio.js';
export default function NexusPieceMedia({item,fallback}){
 const [failed,setFailed]=useState(false);
 const src=normalizeNexusImage(item?.image);
 if(!src||failed)return fallback;
 return <img className="gs-nexus-piece-photo gs-nexus-artwork" src={src} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={()=>setFailed(true)}/>;
}
