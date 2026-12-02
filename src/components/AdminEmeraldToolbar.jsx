import React, {useEffect,useState} from 'react';
import {Search, Bell, Mail, UserCog, LayoutGrid} from 'lucide-react';
import {adminWorkspaceNavigationLabel} from '../utils/adminWorkspaceNavigation.js';
import {findAdminEmeraldModules,getAdminEmeraldMobileShortcuts} from '../utils/adminEmeraldNavigation.js';

export function AdminEmeraldBrand(){
  return <svg viewBox="0 0 40 40" aria-hidden="true" focusable="false" width="36" height="36" fill="none">
    <path d="M20 3 35 11.5 20 20 5 11.5Z" fill="#59d9b0" fillOpacity=".18" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"/>
    <path d="M5 11.5 20 20v17L5 28.5Z" fill="#23a982" fillOpacity=".22" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"/>
    <path d="M35 11.5 20 20v17l15-8.5Z" fill="#0b755b" fillOpacity=".3" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"/>
  </svg>;
}

// Only the caller's permission-filtered module list is searchable. No record
// search, backend query, persisted search history, or independent permission path.
export default function AdminEmeraldToolbar({items,onNavigate,isOwner}){
  const [query,setQuery]=useState('');
  const matches=findAdminEmeraldModules(items,query);
  const support=items.find(item=>item.id==='support');
  const messages=items.find(item=>item.id==='messages');
  const choose=id=>{
    if(!items.some(item=>item.id===id))return;
    setQuery('');
    onNavigate(id);
  };
  return <div className="admin-emerald-toolbar">
    <form className="admin-emerald-search" role="search" aria-label="ადმინის მოდულების ძიება" onSubmit={event=>{event.preventDefault();if(matches.length===1)choose(matches[0].id);}}>
      <div className="admin-emerald-search-field">
        <Search aria-hidden="true" size={18}/>
        <input type="search" aria-label="მოდულების ძებნა" placeholder="მოძებნე განყოფილება..." value={query} onChange={event=>setQuery(event.target.value)} onKeyDown={event=>{if(event.key==='Escape')setQuery('');}} autoComplete="off"/>
      </div>
      {query.trim() && <div className="admin-emerald-search-results">
        <p role="status">{matches.length ? 'მოიძებნა: '+matches.length : 'განყოფილება ვერ მოიძებნა'}</p>
        {matches.map(item=><button type="button" key={item.id} onClick={()=>choose(item.id)}>{adminWorkspaceNavigationLabel(item.label)}</button>)}
      </div>}
    </form>
    <div className="admin-emerald-toolbar-actions" role="group" aria-label="სწრაფი გადასვლა">
      {support && <button type="button" aria-label="მხარდაჭერაზე გადასვლა" onClick={()=>choose(support.id)}><Bell aria-hidden="true" size={20}/>{Number(support.count)>0 && <span>{support.count}</span>}</button>}
      {messages && <button type="button" aria-label="მიმოწერებზე გადასვლა" onClick={()=>choose(messages.id)}><Mail aria-hidden="true" size={20}/></button>}
      <div className="admin-emerald-profile"><span className="admin-reference-profile-icon"><UserCog aria-hidden="true" size={22}/></span><span>{isOwner?'ადმინისტრატორი':'თანამშრომელი'}</span></div>
    </div>
  </div>;
}

// Fixed phone rail is mounted only at phone widths. Existing full native picker
// remains available on phones and tablets, including all permitted modules.
export function AdminEmeraldMobileNav({items,activeTab,onNavigate}){
 const [phone,setPhone]=useState(()=>typeof window!=='undefined'&&window.matchMedia('(max-width: 767px)').matches);
 useEffect(()=>{
  const media=window.matchMedia('(max-width: 767px)');
  const update=()=>setPhone(media.matches);
  update();
  media.addEventListener('change',update);
  return ()=>media.removeEventListener('change',update);
 },[]);
 if(!phone)return null;
 const shortcuts=getAdminEmeraldMobileShortcuts(items);
 const moreActive=!shortcuts.some(item=>item.id===activeTab);
 const openMore=()=>{
  const picker=document.getElementById('geostore-admin-mobile-section');
  if(!picker)return;
  picker.scrollIntoView({block:'center',behavior:'auto'});
  picker.focus({preventScroll:true});
 };
 return <nav className="admin-reference-mobile-nav" aria-label="მობილურის სწრაფი ნავიგაცია">
  {shortcuts.map(item=>{const Icon=item.icon;return <button key={item.id} type="button" data-mobile-module={item.id} aria-current={activeTab===item.id?'page':undefined} onClick={()=>{if(!items.some(x=>x.id===item.id))return;onNavigate(item.id);document.querySelector('.admin-studio-page-header')?.scrollIntoView({block:'start',behavior:'auto'});}}><Icon size={19} aria-hidden="true"/><span>{item.shortLabel}</span></button>})}
  <button type="button" data-mobile-module="more" data-current={moreActive?'true':'false'} aria-label="მეტი განყოფილება" onClick={openMore}><LayoutGrid size={19} aria-hidden="true"/><span>მეტი</span></button>
 </nav>;
}
