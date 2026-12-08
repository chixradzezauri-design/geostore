import React,{useState} from 'react';
import {ULTRA_PALETTES,ULTRA_RANGES,ultraStudioDevice,patchUltraStudio,resetUltraStudioDevice} from '../utils/ultra3dStudio.js';
const labels={heroHeight:'ბანერის სიმაღლე',heroTitleSize:'ბანერის სათაურის ზომა',imagePosition:'ფოტოს ჰორიზონტალური პოზიცია',categoryColumns:'კატეგორიები ერთ რიგში',productColumns:'პროდუქტები ერთ რიგში',cardRadius:'ბარათების კუთხეები',shadow:'ჩრდილის ინტენსივობა'};
const defaults={desktop:{heroHeight:420,heroTitleSize:48,imagePosition:50,categoryColumns:8,productColumns:5,cardRadius:16,shadow:40},tablet:{heroHeight:380,heroTitleSize:34,imagePosition:58,categoryColumns:4,productColumns:3,cardRadius:16,shadow:40},mobile:{heroHeight:350,heroTitleSize:29,imagePosition:63,categoryColumns:3,productColumns:2,cardRadius:16,shadow:40}};
const field='w-full min-h-11 min-w-0 rounded-lg border border-slate-600 bg-slate-950 px-3 py-2 text-sm text-white';
export default function Ultra3dStudioControls({design,viewport,disabled,onChange}){
 const v=ultraStudioDevice(design,viewport),[notice,setNotice]=useState('');
 const patch=(key,value)=>{if(disabled)return;const next=patchUltraStudio(design,viewport,key,value);if(next)onChange(next);};
 const cap=(key,max)=>key==='categoryColumns'?(viewport==='mobile'?3:viewport==='tablet'?4:max):key==='productColumns'?(viewport==='mobile'?2:viewport==='tablet'?3:max):max;
 return <section className="gs-ultra-studio-controls rounded-xl border border-slate-600 p-3 space-y-3" aria-label="ULTRA 3D დამოუკიდებელი პარამეტრები">
  <h3 className="font-bold text-sm">ULTRA 3D · დამოუკიდებელი დიზაინი</h3>
  <p className="text-xs">მოწყობილობა: {({desktop:'კომპიუტერი',tablet:'ტაბლეტი',mobile:'მობილური'})[viewport]}. ზედა Preview რეჟიმით აირჩიეთ მოწყობილობა. ძველი თემის ვიზუალური პარამეტრები არ იცვლება. კატალოგი, კამპანიები და სექციების საერთო ხილვადობა კვლავ საერთოა.</p>
  <label className="block text-xs">ფერთა პალიტრა<select className={field} disabled={disabled} value={v.palette||''} onChange={e=>patch('palette',e.target.value)}><option value="">საწყისი იისფერი</option>{Object.keys(ULTRA_PALETTES).map(name=><option key={name} value={name}>{name}</option>)}</select></label>
  <label className="block text-xs">შრიფტი<select className={field} disabled={disabled} value={v.fontFamily||''} onChange={e=>patch('fontFamily',e.target.value)}><option value="">საწყისი</option>{['manrope','georgia','arial'].map(name=><option key={name}>{name}</option>)}</select></label>
  {Object.entries(ULTRA_RANGES).map(([key,[min,max]])=><label key={key} className="block text-xs">{labels[key]} · {v[key]??defaults[viewport][key]}<input className="w-full" type="range" disabled={disabled} min={min} max={cap(key,max)} value={v[key]??defaults[viewport][key]} onChange={e=>patch(key,Number(e.target.value))}/><button type="button" className="text-xs underline" disabled={disabled||!Object.hasOwn(v,key)} onClick={()=>patch(key,'')}>საწყისი მნიშვნელობა</button></label>)}
  <p className="text-xs">ბანერის ტექსტი ქართულ ვერსიაზე; გამოქვეყნებული კამპანიის ტექსტს არ ცვლის.</p>
  {Object.entries({heroTitle:'სათაური',heroDescription:'აღწერა',heroButton:'ღილაკის ტექსტი'}).map(([key,label])=><label key={key} className="block text-xs">{label}<input className={field} disabled={disabled} maxLength={key==='heroDescription'?240:key==='heroTitle'?120:40} value={v[key]||''} onChange={e=>patch(key,e.target.value)}/></label>)}
  <label className="block text-xs">ბანერის ფოტო (HTTPS მისამართი)<input key={viewport+':'+(v.heroImageUrl||'')} className={field} type="url" defaultValue={v.heroImageUrl||''} disabled={disabled} onBlur={e=>{const value=e.target.value.trim();if(!value){patch('heroImageUrl','');setNotice('');return;}try{const u=new URL(value);if(u.protocol!=='https:'||u.username||u.password||value.length>2048)throw Error();patch('heroImageUrl',value);setNotice('');}catch{setNotice('გამოიყენეთ სწორი HTTPS ფოტო მისამართი.');}}}/></label>
  {notice&&<p role="alert" className="text-xs text-rose-300">{notice}</p>}
  <p className="text-xs">ფოტოს მისამართი უნდა იყოს საჯაროდ ხელმისაწვდომი. ატვირთვა და ინდივიდუალური ელემენტების სრული რედაქტირება ამ ეტაპზე არ არის ჩართული.</p>
  <button type="button" className={field} disabled={disabled} onClick={()=>{if(window.confirm('მხოლოდ ამ მოწყობილობის ULTRA პარამეტრები დაბრუნდეს საწყისზე?'))onChange(resetUltraStudioDevice(design,viewport));}}>ამ მოწყობილობის ULTRA Reset</button>
 </section>;
}
