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
export default function AdminEmeraldOverview({orders,verified,reportingDay,onAnalytics}){
 const trend=useMemo(()=>buildAdminEmeraldTrend({orders,verified,reportingDay}),[orders,verified,reportingDay]);
 const max=trend.status==='ready'?Math.max(1,...trend.buckets.map(b=>b.revenue)):1;
 return <div className="admin-emerald-overview">
  <section className="admin-emerald-sales" aria-labelledby="admin-emerald-sales-title">
   <div className="admin-emerald-sales-header">
    <div><h4 id="admin-emerald-sales-title"><BarChart3 size={18} aria-hidden="true"/> გაყიდვების დინამიკა</h4><p>ბოლო 30 სრული დღე · 3-დღიანი პერიოდები</p></div>
    <button type="button" onClick={onAnalytics}>ანალიტიკა</button>
   </div>
   {trend.status!=='ready'?<p role="status" className="admin-emerald-sales-note">{trend.status==='data-quality'?'შეკვეთების თარიღი ან თანხა გადასამოწმებელია.':'შეკვეთების სრული ისტორია ჯერ არ არის დადასტურებული.'}</p>:<>
    <div className="admin-emerald-sales-total"><strong>{money.format(trend.total)}</strong><span>{trend.orderCount} დასრულებული შეკვეთა</span></div>
    {trend.orderCount===0?<p className="admin-emerald-sales-note">ამ პერიოდში დასრულებული შეკვეთები არ არის.</p>:
    <div className="admin-emerald-chart-scroll" tabIndex={0} role="region" aria-label="გაყიდვების გრაფიკი">
     <div className="admin-emerald-chart" role="list">
      {trend.buckets.map(bucket=><div className="admin-emerald-chart-item" role="listitem" key={bucket.from} aria-label={`${dateLabel(bucket.from)} – ${dateLabel(bucket.to)}: ${money.format(bucket.revenue)}, ${bucket.orders} შეკვეთა`} title={money.format(bucket.revenue)}>
       <span className="admin-emerald-chart-track" aria-hidden="true"><span className="admin-emerald-chart-bar" style={{height:`${bucket.revenue/max*100}%`}}/></span>
       <span className="admin-emerald-chart-date" aria-hidden="true">{dateLabel(bucket.from)}</span>
      </div>)}
     </div>
    </div>}
    {trend.legacyDates>0&&<p className="admin-emerald-sales-note">ძველი შეკვეთების ნაწილისთვის გამოყენებულია შექმნის თარიღი.</p>}
   </>}
  </section>
  <aside className="admin-emerald-shop"><ShopIllustration/><strong>GEOSTORE</strong><p>შენი მაღაზიის სრული კონტროლი</p></aside>
 </div>;
}
