import React,{useMemo} from 'react';
import {BarChart3} from 'lucide-react';
import {buildAdminEmeraldTrend} from '../utils/adminEmeraldTrend.js';

const money=new Intl.NumberFormat('ka-GE',{style:'currency',currency:'GEL',maximumFractionDigits:2});
const shortDate=new Intl.DateTimeFormat('ka-GE',{day:'numeric',month:'short',timeZone:'UTC'});
const dateLabel=value=>shortDate.format(new Date(value+'T00:00:00Z'));

function ShopIllustration(){
 return <svg aria-hidden="true" focusable="false" viewBox="0 0 280 180" fill="none">
  <ellipse cx="145" cy="158" rx="111" ry="14" fill="#153e34" opacity=".09"/>
  <path d="M57 42 180 42 180 151 57 151Z" fill="#e0e5e0"/>
  <path d="M180 42 218 58 218 138 180 151Z" fill="#aebfba"/>
  <path d="M57 42 94 25 218 40 180 56Z" fill="#fafffc"/>
  <rect x="69" y="80" width="61" height="48" rx="4" fill="#b4cfc6"/>
  <path d="M72 83h55v42H72z" fill="#dcebe6"/><path d="M99 83v42M72 104h55" stroke="#8fae9f" strokeWidth="2"/>
  <rect x="142" y="80" width="29" height="71" rx="3" fill="#91b5a8"/><path d="M149 88h15v39h-15z" fill="#cde3dc"/><circle cx="164" cy="134" r="2" fill="#29594a"/>
  <path d="M57 42h123l15 28H42z" fill="#fff"/>
  {[0,2,4,6].map(i=><path key={i} d={`M${57+i*17.5} 42h17.5l${-15+(i+1)*4.3} 28h-21.8z`} fill="#0b795e"/>)}
  <path d="M42 70h153v7c0 6-18 9-22 0-5 9-18 9-22 0-5 9-18 9-22 0-5 9-18 9-22 0-5 9-18 9-22 0-5 9-18 9-22 0-5 9-21 9-21 0z" fill="#e7f1ed"/>
  <path d="M27 111l42-7 13 13-4 42-48 2z" fill="#08765b"/><path d="M69 104l13 13-4 42-10-5z" fill="#07533f"/>
  <path d="M37 113c0-25 22-28 23-3" stroke="#29463b" strokeWidth="3"/><path d="m51 125 10 6-10 6-10-6zm-10 6v10l10 6 10-6v-10m-10 6v10" stroke="#ecfff7" strokeWidth="1.4"/>
  <path d="m179 126 34-12 35 12-35 13z" fill="#f2d4a7"/><path d="m179 126 34 13v26l-34-13z" fill="#d6ab72"/><path d="m213 139 35-13v26l-35 13z" fill="#bc8f58"/>
  <path d="m194 121 35 13v8l-7 3v-8l-35-13z" fill="#fff0cf"/>
  <path d="m199 101 24-9 25 9-25 9z" fill="#f1d6af"/><path d="m199 101 24 9v21l-24-9z" fill="#dbb57d"/><path d="m223 110 25-9v21l-25 9z" fill="#bd925f"/>
 </svg>;
}
function MetricArt({kind}){
 return <svg viewBox="0 0 96 84" aria-hidden="true" focusable="false" className="admin-reference-art">
  <defs><linearGradient id={'emerald-art-'+kind} x1="0" y1="0" x2="1" y2="1"><stop stopColor={kind==='coins'||kind==='box'?'#ffe4ad':'#91e8bd'}/><stop offset=".55" stopColor={kind==='coins'||kind==='box'?'#d99a40':'#239d6e'}/><stop offset="1" stopColor={kind==='coins'||kind==='box'?'#9e6323':'#075d44'}/></linearGradient></defs>
  <ellipse cx="49" cy="74" rx="36" ry="6" fill="#153e34" opacity=".12"/>
  {kind==='cart'?<><path d="M12 13h12l9 43h42l10-32-54-5" fill="none" stroke="#137b58" strokeWidth="5" strokeLinejoin="round"/><path d="m32 25 50 5-8 23H38z" fill="url(#emerald-art-cart)" opacity=".55"/><path d="m39 26 5 28m9-27 2 28m10-26-1 25m-29-16 44 4M37 47l40 3" stroke="#08765b" strokeWidth="2"/><path d="M32 57l-4 8h45" fill="none" stroke="#506c60" strokeWidth="4"/><circle cx="38" cy="70" r="6" fill="#263b35"/><circle cx="69" cy="70" r="6" fill="#263b35"/><circle cx="38" cy="70" r="2" fill="#b4c6bf"/><circle cx="69" cy="70" r="2" fill="#b4c6bf"/></>:kind==='bars'?<>{[24,36,47,60,70].map((h,i)=><g key={i}><rect x={8+i*16} y={72-h} width="12" height={h} rx="2" fill="url(#emerald-art-bars)"/><path d={`M${20+i*16} ${72-h}l4-3v${h}l-4 3z`} fill="#075d44"/><ellipse cx={14+i*16} cy={72-h} rx="7" ry="3" fill="#a3e6b7"/></g>)}</>:kind==='coins'?<>{[[24,58,3],[55,36,6],[74,51,4]].map(([x,y,n])=><g key={x}>{Array.from({length:n},(_,i)=><g key={i}><path d={`M${x-15} ${y-i*6}v5q15 10 30 0v-5z`} fill="url(#emerald-art-coins)" stroke="#ae7627" strokeWidth=".8"/><ellipse cx={x} cy={y-i*6} rx="15" ry="5" fill="#ffdf8c" stroke="#c48a31" strokeWidth="1"/></g>)}</g>)}</>:<><path d="m10 28 39-16 38 15-38 18z" fill="#f4d6a5"/><path d="m10 28 39 17v34L10 61z" fill="url(#emerald-art-box)"/><path d="m49 45 38-18v34L49 79z" fill="#b3834e"/><path d="m26 21 38 16v12l-8 4V41L18 25z" fill="#fff0d5"/><path d="m57 64 15-7v7l-15 7z" fill="#eadbc3"/></>}
 </svg>;
}
const metricValue=v=>typeof v==='number'&&Number.isFinite(v)?v.toLocaleString('ka-GE'):'—';
export default function AdminEmeraldOverview({orders,ordersVerified,verified,reportingDay,netProfit,period,products,lowStock,onNavigate,canNavigate}){
 const trend=useMemo(()=>buildAdminEmeraldTrend({orders,verified,reportingDay}),[orders,verified,reportingDay]);
 const max=trend.status==='ready'?Math.max(1,...trend.buckets.map(b=>b.revenue)):1;
 const recent=useMemo(()=>ordersVerified&&Array.isArray(orders)?[...orders].filter(o=>o?.id!=null).sort((a,b)=>(Date.parse(b.created_at||b.createdAt)||0)-(Date.parse(a.created_at||a.createdAt)||0)).slice(0,4):null,[orders,ordersVerified]);
 const stats=[
  {kind:'cart',title:'შეკვეთები',value:ordersVerified&&Array.isArray(orders)?metricValue(orders.length):'—',note:'ჩატვირთული ისტორია',tab:'orders'},
  {kind:'bars',title:'გაყიდვები',value:trend.status==='ready'?money.format(trend.total):'—',note:'ბოლო 30 სრული დღე',tab:'analytics'},
  {kind:'coins',title:'წმინდა მოგება',value:typeof netProfit==='number'&&Number.isFinite(netProfit)?money.format(netProfit):'—',note:period==='all'?'სრული პერიოდი':'ანალიტიკის პერიოდი: '+period+' დღე',tab:'analytics'},
  {kind:'box',title:'პროდუქტები',value:Array.isArray(products)?metricValue(products.length):'—',note:'ჩატვირთული კატალოგი',tab:'products'}
 ];
 const navigate=tab=>{if(canNavigate(tab))onNavigate(tab);};
 return <div className="admin-reference-dashboard" data-admin-reference-dashboard="true">
  <div className="admin-reference-kpis" aria-label="მაღაზიის ძირითადი მაჩვენებლები">
   {stats.map(item=><button type="button" key={item.kind} className="admin-reference-kpi" disabled={!canNavigate(item.tab)} onClick={()=>navigate(item.tab)}><span className="admin-reference-kpi-label">{item.title}</span><strong>{item.value}</strong><small>{item.note}</small><MetricArt kind={item.kind}/></button>)}
  </div>
  <div className="admin-reference-middle">
   <section className="admin-reference-panel admin-reference-sales" aria-labelledby="admin-emerald-sales-title">
    <header><h3 id="admin-emerald-sales-title"><BarChart3 size={18} aria-hidden="true"/> გაყიდვების დინამიკა</h3><span>30 სრული დღე</span></header>
    {trend.status!=='ready'?<p role="status" className="admin-reference-empty">შეკვეთების სრული ისტორია ჯერ არ არის დადასტურებული.</p>:<>
     <div className="admin-reference-total">{money.format(trend.total)}</div>
     {trend.orderCount===0?<p className="admin-reference-empty">ამ პერიოდში დასრულებული შეკვეთები არ არის.</p>:<div className="admin-reference-chart" role="list" aria-label="გაყიდვების 3-დღიანი პერიოდები">{trend.buckets.map(bucket=><div role="listitem" className="admin-reference-bar-col" key={bucket.from} aria-label={dateLabel(bucket.from)+': '+money.format(bucket.revenue)}><div className="admin-reference-bar-track"><span style={{height:`${bucket.revenue/max*100}%`}}/></div><small>{dateLabel(bucket.from)}</small></div>)}</div>}
     {trend.legacyDates>0&&<p className="admin-reference-note">ძველი შეკვეთების ნაწილისთვის გამოყენებულია შექმნის თარიღი.</p>}
    </>}
   </section>
   <aside className="admin-reference-panel admin-reference-shop"><ShopIllustration/><strong>GEOSTORE</strong><span>შენი მაღაზიის სრული კონტროლი</span></aside>
  </div>
  <div className="admin-reference-bottom">
   <section className="admin-reference-panel"><header><h3>ბოლო შეკვეთები</h3>{canNavigate('orders')&&<button type="button" onClick={()=>navigate('orders')}>ყველა შეკვეთა →</button>}</header>
    {!recent?<p className="admin-reference-empty">მონაცემები დასადასტურებელია.</p>:recent.length===0?<p className="admin-reference-empty">შეკვეთები არ არის.</p>:<div className="admin-reference-table-wrap"><table><thead><tr><th>№</th><th>მომხმარებელი</th><th>თანხა</th><th>სტატუსი</th></tr></thead><tbody>{recent.map(o=>{const raw=o.rawTotalGEL??o.totalGEL??o.total_gel;const amount=(typeof raw==='number'||typeof raw==='string'&&raw.trim()!=='')?Number(raw):NaN;return <tr key={String(o.id)}><td>#{o.id}</td><td>{o.customerName||'მომხმარებელი'}</td><td>{Number.isFinite(amount)&&amount>=0?money.format(amount):'—'}</td><td>{o.status||'—'}</td></tr>})}</tbody></table></div>}
   </section>
   <section className="admin-reference-panel"><header><h3>დაბალი მარაგი</h3>{canNavigate('replenishment')&&<button type="button" onClick={()=>navigate('replenishment')}>მარაგები →</button>}</header>
    {!Array.isArray(lowStock)?<p className="admin-reference-empty">მარაგი დასადასტურებელია.</p>:lowStock.length===0?<p className="admin-reference-empty">შესავსები პოზიციები არ არის.</p>:<ul className="admin-reference-stock">{lowStock.slice(0,4).map(g=><li key={String(g.key)}><div><strong>{g.name}</strong><small>{g.sku||'—'}</small></div><span>{g.positions.length} პოზიცია</span></li>)}</ul>}
   </section>
  </div>
 </div>;
}
