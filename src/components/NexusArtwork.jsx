import React,{useId} from 'react';
import {nexusMaterial} from '../utils/nexusMaterial.js';

// Original stylized vector artwork. No remote images, no WebGL, no inventory claims.
// React-generated IDs isolate gradients across storefront and admin previews.
const variants={
 classic:{outer:'blazer',top:'shirt',bottom:'tailored',shoes:'sneaker',bag:'satchel',accessory:'watch'},
 street:{outer:'bomber',top:'hoodie',bottom:'cargo',shoes:'sneaker',bag:'crossbody',accessory:'cap'},
 travel:{outer:'jacket',top:'striped',bottom:'chinos',shoes:'trainer',bag:'backpack',accessory:'glasses'},
 minimal:{outer:'coat',top:'tee',bottom:'tailored',shoes:'loafer',bag:'tote',accessory:'bracelet'},
 sport:{outer:'track',top:'tee',bottom:'joggers',shoes:'trainer',bag:'gym',accessory:'cap'},
 luxury:{outer:'blazer',top:'polo',bottom:'denim',shoes:'loafer',bag:'satchel',accessory:'watch'}
};
export function nexusArtworkVariant(item){
 const style=item?.style||String(item?.demoKey||'').split(':')[1];
 return item?.artwork||variants[style]?.[item?.slot]||'tee';
}
export default function NexusArtwork({item}){
 const id=useId(),fill='url(#'+id+'-fabric)',edge='url(#'+id+'-edge)',variant=nexusArtworkVariant(item);
 const color=/^#[0-9a-f]{6}$/i.test(item?.color||'')?item.color:'#89919e';
 const material=nexusMaterial(item.slot,variant,color);
 const outline=material.deep,highlight=material.seam;
 const line={fill:'none',stroke:highlight,strokeOpacity:.64,strokeWidth:1.2,strokeLinecap:'round',strokeLinejoin:'round'};
 let shape;
 switch(item.slot){
 case 'outer':{
 const coat=variant==='coat',tail=coat?155:133,lapel=variant==='blazer'||coat;
 shape=<g strokeLinejoin="round">
 <path d={'M62 27 80 20 100 30 120 20 138 27 165 41 185 107 162 117 144 76 145 '+tail+' Q100 '+(tail+9)+' 55 '+tail+' L56 76 38 117 15 107 35 41Z'} fill={fill} stroke={outline} strokeWidth="2"/>
 <path d="M80 20 100 30 120 20 114 52 100 66 86 52Z" fill="#171e29" opacity=".72"/>
 {lapel?<><path d={'M80 20 64 36 79 48 71 57 99 101 91 '+tail+' 100 '+(tail+4)+' 109 '+tail+' 101 101 129 57 121 48 136 36 120 20 100 66Z'} fill={edge} stroke={outline} strokeWidth="1.5"/><path d="M65 103 88 103 88 111 65 111ZM112 103 135 103 135 111 112 111Z" fill="#141c26" opacity=".35"/><circle cx="105" cy="109" r="2.5" fill="#e0c79c"/><circle cx="105" cy="123" r="2.5" fill="#e0c79c"/></>:<><path d={'M99 31V'+tail} stroke="#b1a89b" strokeWidth="2"/><path d="M66 91 87 104M134 91 113 104" stroke="#151b24" strokeWidth="3"/><path d="M72 23Q100 13 128 23L120 37 80 37Z" fill={edge}/></>}
 <path d={'M35 43 52 73M165 43 148 73M58 '+(tail-8)+'Q100 '+(tail-3)+' 142 '+(tail-8)} {...line}/>
 <path d={'M36 45Q49 62 48 78L36 110M164 45Q151 62 152 78L164 110M60 78Q65 98 61 '+(tail-9)+'M140 78Q135 98 139 '+(tail-9)} stroke={material.deep} strokeOpacity=".45" strokeWidth="2.5" fill="none"/>
 <path d="M20 102 40 111M160 111 180 102" {...line} strokeDasharray="2 1"/>
 <path d="M60 34Q75 30 81 38M120 38Q125 30 140 34" {...line} strokeWidth="2"/>
 {variant==='track'&&<path d="M44 45 26 105M156 45 174 105" stroke="#d7e6e2" strokeWidth="4" opacity=".75"/>}
 </g>;break;}
 case 'top':{
 const long=variant==='shirt'||variant==='hoodie'||variant==='blouse',cuff=long?108:65;
 shape=<g strokeLinejoin="round"><path d={'M65 35 83 25Q100 39 117 25L135 35 166 47 179 '+cuff+' 155 '+(cuff+6)+' 140 65 145 144Q100 153 55 144L60 65 45 '+(cuff+6)+' 21 '+cuff+' 34 47Z'} fill={fill} stroke={outline} strokeWidth="2"/>
 {variant==='hoodie'?<><path d="M76 35Q73 5 100 9 127 5 124 35L100 59Z" fill={edge} stroke={outline}/><path d="M85 47 88 77M115 47 112 77" {...line}/><path d="M79 108 121 108 129 132 71 132Z" fill={edge} opacity=".8"/></>:variant==='shirt'||variant==='polo'||variant==='blouse'?<><path d="M83 25 100 39 117 25 122 43 108 54 100 42 92 54 78 43Z" fill={edge} stroke={outline}/><path d={variant==='shirt'?'M100 43V145':'M100 43V72'} stroke="#171c24" strokeOpacity=".45" strokeWidth="2"/></>:<path d="M83 27Q100 53 117 27" {...line} strokeWidth="4"/>}
 {variant==='striped'&&[59,72,85,98,111,124,137].map(y=><path key={y} d={'M59 '+y+'H141'} stroke="#4b5261" strokeWidth="3" opacity=".6"/>)}
 <path d="M58 137Q100 144 142 137M36 50 59 60M164 50 141 60" {...line}/>
 <path d="M62 68Q73 87 64 117M138 68Q127 87 136 117M68 133Q100 138 132 133" fill="none" stroke={material.deep} strokeOpacity=".33" strokeWidth="3" strokeLinecap="round"/>
 <path d="M58 141Q100 147 142 141" {...line} strokeDasharray="1.4 1.5"/>
 {variant==='shirt'&&[65,80,95,110,125].map(y=><circle key={y} cx="100" cy={y} r="1.6" fill={material.highlight} stroke={material.shadow} strokeWidth=".55"/>)}</g>;break;}
 case 'bottom':
 if(variant==='skirt'){shape=<g strokeLinejoin="round"><path d="M67 28H133L160 149Q100 162 40 149Z" fill={fill} stroke={outline} strokeWidth="2"/><path d="M67 28H133L136 41H64Z" fill={edge}/>{[0,1,2,3,4,5].map(i=><path key={i} d={'M'+(68+i*13)+' 42L'+(45+i*22)+' 150'} {...line}/>)}<path d="M44 143Q100 156 156 143" {...line}/></g>;break;}
 if(variant==='wide'){shape=<g strokeLinejoin="round"><path d="M58 17H142L150 46 166 160H107L100 65 93 160H34L50 46Z" fill={fill} stroke={outline} strokeWidth="2"/><path d="M59 18H141L143 30H57Z" fill={edge}/><path d="M100 30V64M63 45 80 57M137 45 120 57M67 65 52 153M133 65 148 153" {...line}/></g>;break;}
 shape=<g strokeLinejoin="round"><path d="M59 16 141 16 148 42 142 160 109 160 100 64 91 160 58 160 52 42Z" fill={fill} stroke={outline} strokeWidth="2"/><path d="M60 29H140L139 18H61Z" fill={edge}/><path d="M100 29V65M63 37 80 51M137 37 120 51M66 60 65 151M134 60 135 151" {...line}/><circle cx="100" cy="23" r="2.8" fill="#ceb887"/>{variant==='cargo'&&<><path d="M60 71H86V99H59Z M114 71H140L141 99H114Z" fill={edge} stroke={outline}/><path d="M60 78H86M114 78H140" {...line}/></>}{variant==='joggers'&&<path d="M58 151H92V160H58ZM108 151H142V160H108Z" fill={edge}/>}</g>;break;
 case 'shoes':
 if(variant==='flat'){shape=<g strokeLinejoin="round"><path d="M38 83Q55 61 78 82L111 104 161 103Q182 107 184 125Q125 148 27 130L24 117Z" fill={fill} stroke={outline} strokeWidth="2"/><path d="M37 85Q57 68 78 86L107 105 75 113 42 104Z" fill="#202630"/><path d="M27 125Q108 143 183 121L181 132Q110 151 28 136Z" fill={edge}/><path d="M130 111Q110 94 122 91 133 94 134 110Q149 95 157 102 154 113 134 115" {...line} strokeWidth="3"/></g>;break;}
 shape=<g transform="translate(7 20)" strokeLinejoin="round"><path d="M24 98 29 49 66 47 90 70 118 86 166 95Q181 98 182 111L180 125Q105 138 20 124L18 111Z" fill={fill} stroke={outline} strokeWidth="2"/><path d="M19 112Q94 124 181 110L180 125Q105 138 20 124Z" fill="#d6d0c3" stroke={outline}/><path d="M22 121Q103 133 179 119" stroke="#777b80" fill="none"/><path d="M29 125 35 128M43 127 49 130M59 129 65 132M75 130 81 132M91 130 97 132M107 129 113 131M123 128 129 130M139 126 145 128M155 124 161 126" stroke="#827b70" strokeWidth="1.3"/><path d="M29 93Q66 112 104 109 143 114 174 104" {...line} strokeDasharray="2 1.5"/>{variant==='loafer'?<path d="M70 65 104 82 95 94 60 78Z" fill={edge} stroke={outline}/>:<><path d="M61 59 89 77 118 88 103 99 62 78Z" fill={edge}/><path d="M70 65 61 76M80 71 71 83M90 77 81 89M100 83 91 95" stroke="#e9e4db" strokeWidth="3" strokeLinecap="round"/></>}<path d="M30 91 48 98 57 78M121 91Q150 105 171 103" {...line}/>{variant==='trainer'&&<path d="M44 96 99 101 123 92" stroke="#a1c6bd" strokeWidth="5" fill="none"/>}</g>;break;
 case 'bag':
 shape=<g strokeLinejoin="round">{variant==='backpack'?<><path d="M70 40Q100 11 130 40L125 53H75Z" fill="none" stroke={color} strokeWidth="9"/><path d="M57 66Q57 37 100 37 143 37 143 66L152 145Q100 157 48 145Z" fill={fill} stroke={outline} strokeWidth="2"/><rect x="67" y="91" width="66" height="45" rx="10" fill={edge} stroke={outline}/><path d="M71 103H129" {...line}/></>:<><path d={variant==='tote'?'M72 63V31Q100 6 128 31V63':'M69 66V45Q100 18 131 45V66'} fill="none" stroke={color} strokeWidth="9"/><path d="M42 64Q100 56 158 64L169 141Q100 156 31 141Z" fill={fill} stroke={outline} strokeWidth="2"/><path d="M42 66Q100 94 158 66L154 92Q100 112 46 92Z" fill={edge} stroke={outline}/><rect x="93" y="88" width="14" height="13" rx="2" fill="#c8ad77"/><path d="M45 136Q100 147 155 136" {...line}/><path d="M48 97 42 134Q100 146 158 134L152 97" {...line} strokeDasharray="2 1.6"/><path d="M49 98 46 130M151 98 154 130" stroke={material.deep} strokeOpacity=".5" strokeWidth="2" fill="none"/>{variant==='crossbody'&&<path d="M43 70Q22 11 95 15 163 20 160 70" fill="none" stroke={color} strokeWidth="5"/>}</>}</g>;break;
 case 'accessory':
 if(variant==='cap')shape=<g><path d="M42 99Q37 43 95 38 151 35 157 98L121 109Z" fill={fill} stroke={outline} strokeWidth="2"/><path d="M42 99Q102 87 157 98L184 111Q169 130 106 122L54 112Z" fill={edge} stroke={outline}/><path d="M95 40Q69 64 72 98M95 40Q127 62 124 96" {...line}/><circle cx="95" cy="38" r="4" fill={color}/></g>;
 else if(variant==='glasses')shape=<g strokeLinejoin="round"><path d="M20 66 8 56 12 49 43 63M180 66 192 56 188 49 157 63" stroke={color} strokeWidth="6" fill="none"/><path d="M15 72Q37 56 79 67L90 80 82 113Q52 132 26 106Z M185 72Q163 56 121 67L110 80 118 113Q148 132 174 106Z" fill="#25303a" stroke={color} strokeWidth="7"/><path d="M88 80Q100 69 112 80" stroke={color} strokeWidth="6" fill="none"/><path d="M33 76 71 71M133 72 170 78" {...line} strokeWidth="3"/></g>;
 else if(variant==='bracelet')shape=<g><ellipse cx="100" cy="90" rx="64" ry="42" fill="none" stroke={outline} strokeWidth="18"/><ellipse cx="100" cy="87" rx="64" ry="42" fill="none" stroke={edge} strokeWidth="14"/>{Array.from({length:14},(_,i)=>{const angle=i*Math.PI/7;return <circle key={i} cx={100+64*Math.cos(angle)} cy={87+42*Math.sin(angle)} r="5" fill={color} stroke="#f1d7a2" strokeOpacity=".45"/>})}</g>;
 else shape=<g><rect x="79" y="8" width="42" height="164" rx="13" fill={edge} stroke={outline}/>{[18,30,42,138,150,162].map(y=><path key={y} d={'M83 '+y+'H117'} {...line}/>)}<circle cx="100" cy="90" r="44" fill={fill} stroke={outline} strokeWidth="2"/><circle cx="100" cy="90" r="35" fill="#151c29" stroke="#ddd5c5" strokeWidth="1.5"/>{Array.from({length:12},(_,i)=><path key={i} d="M100 60V65" transform={'rotate('+i*30+' 100 90)'} stroke="#d7c8a7" strokeWidth="2"/>)}<path d="M100 90 100 69M100 90 118 99" stroke="#f5e9d0" strokeWidth="2.5" strokeLinecap="round"/><circle cx="100" cy="90" r="3" fill="#c6a36b"/><rect x="143" y="84" width="7" height="12" rx="2" fill={color}/></g>;break;
 default:shape=null;
 }
 return <svg viewBox="0 0 200 180" aria-hidden="true" focusable="false" className="gs-nexus-artwork" data-nexus-material={material.kind}><defs>
  <linearGradient id={id+'-fabric'} x1="0%" y1="12%" x2="100%" y2="88%"><stop offset="0" stopColor={material.shadow}/><stop offset=".18" stopColor={material.highlight}/><stop offset=".38" stopColor={material.mid}/><stop offset=".57" stopColor={material.base}/><stop offset=".78" stopColor={material.shadow}/><stop offset="1" stopColor={material.deep}/></linearGradient>
  <linearGradient id={id+'-edge'} x1="0%" y1="0%" x2="100%" y2="85%"><stop stopColor={material.highlight}/><stop offset=".26" stopColor={material.base}/><stop offset=".57" stopColor={material.shadow}/><stop offset=".75" stopColor={material.mid}/><stop offset="1" stopColor={material.deep}/></linearGradient>
  <radialGradient id={id+'-shadow'}><stop stopColor="#03070e" stopOpacity=".72"/><stop offset=".6" stopColor="#03070e" stopOpacity=".28"/><stop offset="1" stopColor="#03070e" stopOpacity="0"/></radialGradient>
  <pattern id={id+'-grain'} patternUnits="userSpaceOnUse" width={material.kind==='metal'?3:4} height="4"><path d={material.kind==='metal'?'M0 1H3':material.kind==='leather'?'M1 1h.7M3 3h.7':'M0 1H4M1 0V4'} stroke="#fff7e4" strokeOpacity=".26" strokeWidth=".45"/></pattern>
  <mask id={id+'-surface'} maskUnits="userSpaceOnUse" x="0" y="0" width="200" height="180" style={{maskType:'alpha'}}>{shape}</mask>
 </defs><ellipse cx="100" cy="168" rx="83" ry="12" fill={'url(#'+id+'-shadow)'}/><g>{shape}</g><rect x="0" y="0" width="200" height="180" fill={'url(#'+id+'-grain)'} mask={'url(#'+id+'-surface)'} opacity={material.kind==='metal'?.30:.48} pointerEvents="none"/></svg>;
}
