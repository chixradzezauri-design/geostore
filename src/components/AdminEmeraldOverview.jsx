import React,{useId,useMemo} from 'react';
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
// Decorative artwork only. Never uses fixture totals, customer portraits or network assets.
function MetricArt({kind}){
 const prefix=useId().replace(/[^a-zA-Z0-9_-]/g,'');
 const id=name=>prefix+'-'+name;
 const paint=name=>'url(#'+id(name)+')';
 return <svg viewBox="0 0 112 100" aria-hidden="true" focusable="false" className="admin-reference-art" data-art-kind={kind}>
  <defs>
   <linearGradient id={id('green')} x1="0" y1="0" x2="1" y2=".2"><stop stopColor="#a8eccb"/><stop offset=".25" stopColor="#54c68e"/><stop offset=".6" stopColor="#188b61"/><stop offset="1" stopColor="#07543d"/></linearGradient>
   <linearGradient id={id('greenSide')} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#238d63"/><stop offset="1" stopColor="#064331"/></linearGradient>
   <linearGradient id={id('metal')} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ecfff1"/><stop offset=".3" stopColor="#6dcf9a"/><stop offset=".6" stopColor="#08765b"/><stop offset="1" stopColor="#184333"/></linearGradient>
   <linearGradient id={id('gold')} x1="0" y1="0" x2="1" y2="0"><stop stopColor="#a76a19"/><stop offset=".24" stopColor="#ffdd83"/><stop offset=".5" stopColor="#e9ac38"/><stop offset=".82" stopColor="#b16b18"/><stop offset="1" stopColor="#f2c356"/></linearGradient>
   <radialGradient id={id('coinTop')} cx=".38" cy=".28" r=".8"><stop stopColor="#fff3b1"/><stop offset=".65" stopColor="#f5c14b"/><stop offset="1" stopColor="#be7c21"/></radialGradient>
   <linearGradient id={id('paper')} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#efd3a9"/><stop offset="1" stopColor="#bd925e"/></linearGradient>
   <linearGradient id={id('paperSide')} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#cda06d"/><stop offset="1" stopColor="#967047"/></linearGradient>
   <radialGradient id={id('shadow')}><stop stopColor="#1b3028" stopOpacity=".29"/><stop offset="1" stopColor="#1b3028" stopOpacity="0"/></radialGradient>
  </defs>
  <ellipse cx="57" cy="90" rx="48" ry="9" fill={paint('shadow')}/>
  {kind==='cart'?<>
   <path d="m12 17 15 0 11 51 52-4 12-39-69-5" fill="none" stroke="#07543d" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round"/>
   <path d="m13 15 15 0 12 50 49-4 11-36" fill="none" stroke={paint('metal')} strokeWidth="3" strokeLinecap="round"/>
   <path d="m32 25 67 4-10 31-49 5z" fill="#d0f4dd" fillOpacity=".25"/>
   <path d="M36 33l56 3m-54 7 52 0m-50 9 47-4M44 26l6 36m7-35 3 34m10-33-1 32m13-31-5 30" stroke={paint('metal')} strokeWidth="2.4" strokeLinejoin="round"/>
   <path d="M39 67 32 79l53-3" fill="none" stroke="#31574a" strokeWidth="4" strokeLinecap="round"/>
   <path d="M39 68 34 77l50-3" fill="none" stroke="#a2b9ac" strokeWidth="1.4"/>
   {[39,82].map(x=><g key={x}><ellipse cx={x} cy="84" rx="7" ry="8" fill="#26312e"/><ellipse cx={x} cy="83" rx="3.5" ry="4" fill="#b7cac0"/><circle cx={x-1} cy="82" r="1.2" fill="#f4faf7"/></g>)}
   <path d="M11 15h15" stroke="#255141" strokeWidth="5" strokeLinecap="round"/><path d="M12 14h12" stroke="#89bca3" strokeWidth="1.6" strokeLinecap="round"/>
  </>:kind==='bars'?<>
   {[27,40,52,66,79].map((height,i)=>{const x=9+i*18,y=86-height;return <g key={i}>
    <path d={`M${x} ${y}l7-5 13 1-7 5z`} fill="#e1b35c"/>
    <path d={`M${x+13} ${y+1}l7-5v${height-1}l-7 5z`} fill={paint('greenSide')}/>
    <rect x={x} y={y} width="13" height={height} rx="1.8" fill={paint('green')}/>
    <path d={`M${x+2} ${y+3}v${height-6}`} stroke="#beefd5" strokeOpacity=".8" strokeWidth="1.2"/>
   </g>})}
  </>:kind==='coins'?<>
   {[[27,73,4],[72,75,5],[56,55,8]].map(([x,y,n])=><g key={x}>{Array.from({length:n},(_,i)=><g key={i}>
    <path d={`M${x-16} ${y-i*5}v5c0 8 32 8 32 0v-5z`} fill={paint('gold')} stroke="#b27929" strokeWidth=".6"/>
    <ellipse cx={x} cy={y-i*5} rx="16" ry="5.4" fill={paint('coinTop')} stroke="#c18a34" strokeWidth=".7"/>
    <ellipse cx={x} cy={y-i*5} rx="12.5" ry="3.5" fill="none" stroke="#fbe9a4" strokeWidth=".7"/>
    <path d={`M${x-12} ${y-i*5+3}v3m4-2v3m18-3v-3`} stroke="#9f681a" strokeOpacity=".45" strokeWidth=".7"/>
   </g>)}</g>)}
  </>:<>
   <path d="M14 31 56 12 100 29 57 49Z" fill="#f4dbb8" stroke="#e3c49d" strokeWidth=".7"/>
   <path d="M14 31 57 49 57 90 14 71Z" fill={paint('paper')}/>
   <path d="M57 49 100 29 100 70 57 90Z" fill={paint('paperSide')}/>
   <path d="m35 22 44 18-10 5-44-18z" fill="#fff0d1" opacity=".94"/>
   <path d="m69 44 10-5v15l-10 5z" fill="#eed4a8"/>
   <path d="m55 48 2 41" stroke="#f3d7ae" strokeWidth="1.4"/>
   <path d="m66 69 20-9v13l-20 9z" fill="#eee5d4"/><path d="m69 71 13-6m-13 9 9-4" stroke="#77674f" strokeWidth="1"/>
   <path d="m19 66 11 5" stroke="#957550" strokeWidth="1.5"/>
  </>}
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
   {stats.map(item=><button type="button" key={item.kind} data-metric={item.kind} className="admin-reference-kpi" disabled={!canNavigate(item.tab)} onClick={()=>navigate(item.tab)}><span className="admin-reference-kpi-label"><span className="admin-reference-kpi-dot" data-kind={item.kind} aria-hidden="true"/>{item.title}</span><strong>{item.value}</strong><small>{item.note}</small><MetricArt kind={item.kind}/></button>)}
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
