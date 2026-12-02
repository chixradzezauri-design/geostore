import React,{useId,useMemo} from 'react';
import {BarChart3,Package} from 'lucide-react';
import {buildAdminEmeraldTrend,projectAdminEmeraldChart} from '../utils/adminEmeraldTrend.js';

const money=new Intl.NumberFormat('ka-GE',{style:'currency',currency:'GEL',maximumFractionDigits:2});
const shortDate=new Intl.DateTimeFormat('ka-GE',{day:'numeric',month:'short',timeZone:'UTC'});
const dateLabel=value=>shortDate.format(new Date(value+'T00:00:00Z'));

function ShopIllustration(){
 const prefix=useId().replace(/[^a-zA-Z0-9_-]/g,'');
 const id=name=>prefix+'-shop-'+name;
 const paint=name=>'url(#'+id(name)+')';
 return <svg aria-hidden="true" focusable="false" data-admin-reference-shop-art="true" viewBox="0 0 320 220" fill="none">
  <defs>
   <linearGradient id={id('wall')} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fffdf6"/><stop offset="1" stopColor="#d4ded7"/></linearGradient>
   <linearGradient id={id('side')} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#c0d1c5"/><stop offset="1" stopColor="#839d90"/></linearGradient>
   <linearGradient id={id('roof')} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#50c18e"/><stop offset="1" stopColor="#086044"/></linearGradient>
   <linearGradient id={id('glass')} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#effbf4"/><stop offset=".55" stopColor="#9acbb8"/><stop offset="1" stopColor="#558d79"/></linearGradient>
   <linearGradient id={id('bag')} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#53c394"/><stop offset=".55" stopColor="#13835d"/><stop offset="1" stopColor="#064934"/></linearGradient>
   <linearGradient id={id('cardboard')} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f3d7ac"/><stop offset="1" stopColor="#b88c59"/></linearGradient>
   <radialGradient id={id('shadow')}><stop stopColor="#193d31" stopOpacity=".26"/><stop offset="1" stopColor="#193d31" stopOpacity="0"/></radialGradient>
  </defs>
  <ellipse cx="161" cy="196" rx="153" ry="21" fill={paint('shadow')}/>
  <path d="m54 176 147-17 77 21-150 24z" fill="#c2d3c9"/><path d="m54 176 74 28 150-24v5l-150 25-74-28z" fill="#8fa99b"/>
  <path d="M66 59h139v114L66 187Z" fill={paint('wall')}/>
  <path d="m205 59 49 19v89l-49 6z" fill={paint('side')}/>
  <path d="m62 58 44-27 149 20-50 19z" fill="#eff8ef"/>
  <path d="m62 58 143 12v7L62 64z" fill="#c4d8cc"/>
  <path d="m205 70 50-19v8l-50 18z" fill="#8ca799"/>
  <path d="m86 48 84 7v21l-84-8z" fill="#f7faf5" stroke="#bdcfc3"/>
  <text x="128" y="65" fontSize="11" textAnchor="middle" fill="#07543d" fontWeight="700">GEOSTORE</text>
  <path d="m76 107 70 3v49l-70 6z" fill="#779b88"/>
  <path d="m80 111 62 3v41l-62 6z" fill={paint('glass')}/>
  <path d="m110 113v45m-29-24 61 0" stroke="#f0f6ee" strokeWidth="2"/>
  <path d="m83 115 20 1-20 18z" fill="#fff" opacity=".45"/>
  <path d="m159 111 35 1v60l-35 4z" fill="#6a9682"/>
  <path d="m164 116 25 1v41l-25 2z" fill={paint('glass')}/>
  <circle cx="184" cy="165" r="2" fill="#254b3b"/>
  <path d="m214 96 29 10v38l-29-7z" fill="#719587"/><path d="m218 101 21 8v30l-21-5z" fill={paint('glass')}/>
  {Array.from({length:8},(_,n)=><path key={n} d={`M${65+n*17.5} ${73+n*.8}l17.5 .8-2 28-21 0z`} fill={n%2===0?paint('roof'):'#fafbf3'}/>)}
  <path d="m59 101 153 7v8c-6 8-14 8-20 0-6 8-14 8-20 0-6 8-14 8-20 0-6 8-14 8-20 0-6 8-14 8-20 0-6 8-14 8-20 0-6 8-14 8-20 0-6 6-13 6-13-1z" fill="#e4eee5"/>
  <path d="m59 101 153 7" stroke="#1a805a" strokeWidth="2"/>
  <ellipse cx="54" cy="189" rx="43" ry="8" fill={paint('shadow')}/>
  <path d="m22 130 57-6 17 15-5 50-64 5z" fill={paint('bag')}/>
  <path d="m79 124 17 15-5 50-13-9z" fill="#07543d"/>
  <path d="m22 130 57-6 17 15-64 7z" fill="#7dd5af"/>
  <path d="M37 139c-1-30 28-33 30-3" stroke="#193f32" strokeWidth="3.5" strokeLinecap="round"/>
  <path d="m53 152 13 7-13 7-13-7zm-13 7v13l13 7 13-7v-13m-13 7v13" stroke="#e8fff0" strokeWidth="1.8"/>
  {[[218,160,36],[254,174,35],[225,132,28]].map(([x,y,w])=><g key={x+'-'+y}>
   <path d={`M${x} ${y}l${w} -12 ${w*.65} 10 -${w} 13z`} fill="#f2d7b0"/>
   <path d={`M${x} ${y}l${w*.65} 11v${w*.7}l-${w*.65} -11z`} fill={paint('cardboard')}/>
   <path d={`M${x+w*.65} ${y+11}l${w} -13v${w*.7}l-${w} 13z`} fill="#b78b59"/>
   <path d={`M${x+w*.32} ${y-4}l${w*.65} 11 7-3-${w*.65} -11z`} fill="#fff0cd"/>
   <path d={`M${x+w*.97} ${y+7}l7-3v11l-7 3z`} fill="#ecd4ac"/>
  </g>)}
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
export default function AdminEmeraldOverview({orders,ordersVerified,verified,reportingDay,netProfit,period,products,lowStock,Thumbnail,getOrderStatus,onNavigate,canNavigate}){
 const trend=useMemo(()=>buildAdminEmeraldTrend({orders,verified,reportingDay}),[orders,verified,reportingDay]);
 const chart=useMemo(()=>projectAdminEmeraldChart(trend),[trend]);
 const recent=useMemo(()=>ordersVerified&&Array.isArray(orders)?[...orders].filter(o=>o?.id!=null).sort((a,b)=>(Date.parse(b.created_at||b.createdAt)||0)-(Date.parse(a.created_at||a.createdAt)||0)).slice(0,4):null,[orders,ordersVerified]);
 const productMap=useMemo(()=>new Map((Array.isArray(products)?products:[]).filter(p=>p?.id!=null).map(p=>[String(p.id),p])),[products]);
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
     {trend.orderCount===0?<p className="admin-reference-empty">ამ პერიოდში დასრულებული შეკვეთები არ არის.</p>:chart&&<div className="admin-reference-chart-frame" aria-label="გაყიდვების გრაფიკი">
      <div className="admin-reference-chart-axis" aria-hidden="true">{chart.ticks.map((tick,i)=><span key={i}>{tick.toLocaleString('ka-GE',{notation:'compact',maximumFractionDigits:2})}</span>)}</div>
      <div className="admin-reference-chart-body">
       <svg className="admin-reference-chart-plot" viewBox="0 0 400 140" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        {[10,40,70,100,130].map(y=><line key={y} x1="0" x2="400" y1={y} y2={y} stroke="#d8dfda" strokeWidth=".7" vectorEffect="non-scaling-stroke"/>)}
        {chart.points.map((p,i)=><g key={i} data-chart-index={i}>
          <rect x={p.x-12} y={p.y} width="24" height={130-p.y} rx="2" fill="#258e65"/>
          {p.revenue>0&&<><path d={`M${p.x+12} ${p.y}l4-3v${130-p.y}l-4 3z`} fill="#086044"/><path d={`M${p.x-12} ${p.y}l4-3h24l-4 3z`} fill="#76cf9f"/><line x1={p.x-9} x2={p.x-9} y1={p.y+1} y2="130" stroke="#b3e7c6" strokeWidth=".8" opacity=".8"/></>}
        </g>)}
        <polyline data-admin-reference-sales-line="true" points={chart.points.map(p=>p.x+','+p.y).join(' ')} stroke="#176b4a" strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinejoin="round" fill="none"/>
        {chart.points.map((p,i)=><circle key={i} cx={p.x} cy={p.y} r="2.4" fill="#fff" stroke="#176b4a" strokeWidth="1.4" vectorEffect="non-scaling-stroke"/>)}
       </svg>
       <div className="admin-reference-chart-labels" aria-hidden="true">{trend.buckets.map((b,i)=><span key={b.from} data-label-index={i}>{dateLabel(b.from)}</span>)}</div>
      </div>
      <div className="sr-only" role="list" aria-label="გაყიდვების 3-დღიანი პერიოდები">{trend.buckets.map(bucket=><div role="listitem" key={bucket.from}>{dateLabel(bucket.from)} – {dateLabel(bucket.to)}: {money.format(bucket.revenue)}</div>)}</div>
     </div>}
     {trend.legacyDates>0&&<p className="admin-reference-note">ძველი შეკვეთების ნაწილისთვის გამოყენებულია შექმნის თარიღი.</p>}
    </>}
   </section>
   <aside className="admin-reference-panel admin-reference-shop"><ShopIllustration/><strong>GEOSTORE</strong><span>შენი მაღაზიის სრული კონტროლი</span>{canNavigate('products')&&<button type="button" onClick={()=>navigate('products')}>პროდუქტების მართვა →</button>}</aside>
  </div>
  <div className="admin-reference-bottom">
   <section className="admin-reference-panel admin-reference-orders" aria-labelledby="admin-reference-orders-title"><header><h3 id="admin-reference-orders-title">ბოლო შეკვეთები</h3>{canNavigate('orders')&&<button type="button" onClick={()=>navigate('orders')}>ყველა შეკვეთა →</button>}</header>
    {!recent?<p role="status" className="admin-reference-empty">მონაცემები დასადასტურებელია.</p>:recent.length===0?<p className="admin-reference-empty">შეკვეთები არ არის.</p>:<div className="admin-reference-table-wrap" role="region" tabIndex={0} aria-label="ბოლო შეკვეთების ცხრილი"><table><thead><tr><th scope="col">შეკვეთა</th><th scope="col">მომხმარებელი</th><th scope="col">თანხა</th><th scope="col">სტატუსი</th></tr></thead><tbody>{recent.map(o=>{
     const raw=Object.hasOwn(o,'rawTotalGEL')?o.rawTotalGEL:(o.totalGEL??o.total_gel);
     const amount=typeof raw==='number'||typeof raw==='string'&&/^\d+(?:\.\d{1,2})?$/.test(raw.trim())?Number(raw):NaN;
     const validAmount=Number.isFinite(amount)&&amount>=0&&Number.isSafeInteger(Math.round(amount*100))&&Math.abs(amount*100-Math.round(amount*100))<1e-5;
     const canonical=getOrderStatus(o.status);
     const tone=({'დასრულებული':'complete','ახალი':'new','მუშავდება':'pending','გაგზავნილი':'shipped','გაუქმებული':'cancelled'})[canonical]||'unknown';
     const date=Date.parse(o.created_at||o.createdAt||'');
     return <tr key={String(o.id)}><td><strong>#{o.id}</strong>{Number.isFinite(date)&&<small>{new Intl.DateTimeFormat('ka-GE',{day:'numeric',month:'short',timeZone:'Asia/Tbilisi'}).format(date)}</small>}</td><td>{o.customerName||'მომხმარებელი'}</td><td className="admin-reference-order-amount">{validAmount?money.format(amount):'—'}</td><td><span className="admin-reference-order-status" data-tone={tone}>{canonical||'უცნობია'}</span></td></tr>
    })}</tbody></table></div>}
   </section>
   <section className="admin-reference-panel admin-reference-stock-panel" aria-labelledby="admin-reference-stock-title"><header><h3 id="admin-reference-stock-title">დაბალი მარაგი</h3>{canNavigate('replenishment')&&<button type="button" onClick={()=>navigate('replenishment')}>ყველა →</button>}</header>
    {!Array.isArray(lowStock)?<p role="status" className="admin-reference-empty">მარაგი დასადასტურებელია.</p>:lowStock.length===0?<p className="admin-reference-empty">შესავსები პოზიციები არ არის.</p>:<ul className="admin-reference-stock">{lowStock.slice(0,4).map(g=>{
     const product=productMap.get(String(g.key));
     const src=product?.image||product?.img||product?.image_url||product?.imageUrl;
     const positions=Array.isArray(g.positions)?g.positions:[];
     const out=positions.some(p=>p.isOutOfStock);
     const single=positions.length===1&&Number.isFinite(positions[0].stock);
     return <li key={String(g.key)}><div className="admin-reference-stock-image">{src&&Thumbnail?<Thumbnail src={src} alt="" loading="lazy" decoding="async"/>:<Package size={20} aria-hidden="true"/>}</div><div className="admin-reference-stock-name"><strong>{g.name}</strong><small>{g.sku||'—'}</small></div><span data-tone={out?'out':'low'}>{single?positions[0].stock+' ც.':positions.length+' პოზიცია'}</span></li>
    })}</ul>}
   </section>
  </div>
 </div>;
}
