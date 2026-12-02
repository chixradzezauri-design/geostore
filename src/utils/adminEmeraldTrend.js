import {georgianBusinessDay} from './businessPeriodComparison.js';
import {getFinancialOrderEventDate} from './financeOrderReconciliation.js';

const DAY=86400000;
const completed=new Set(['დასრულებული','ჩაბარებულია','delivered','completed','доставлен','завершён','завершен']);
const cents=value=>{
  if(typeof value==='string' && /^\d+(?:\.\d{1,2})?$/.test(value.trim()))value=Number(value);
  if(typeof value!=='number'||!Number.isFinite(value)||value<0)return null;
  const result=Math.round(value*100);
  return Number.isSafeInteger(result)&&Math.abs(value*100-result)<1e-5?result:null;
};

// Ten consecutive 3-day buckets, ending before the current Tbilisi day.
// Unverified data, missing dates or invalid in-window totals fail closed.
export function buildAdminEmeraldTrend({orders,verified=false,reportingDay}={}){
  if(!verified||!Array.isArray(orders)||!Number.isFinite(reportingDay)||reportingDay%DAY!==0||!Number.isFinite(new Date(reportingDay-30*DAY).getTime())||!Number.isFinite(new Date(reportingDay).getTime()))return {status:'unverified'};
  const start=reportingDay-30*DAY;
  const buckets=Array.from({length:10},(_,index)=>({from:new Date(start+index*3*DAY).toISOString().slice(0,10),to:new Date(start+(index*3+2)*DAY).toISOString().slice(0,10),cents:0,orders:0}));
  let total=0,orderCount=0,legacyDates=0;
  for(const order of orders){
    if(!completed.has(String(order?.status??'').trim().toLowerCase()))continue;
    const day=georgianBusinessDay(getFinancialOrderEventDate(order,true));
    if(day===null)return {status:'data-quality'};
    if(day<start||day>=reportingDay)continue;
    const amount=cents(Object.hasOwn(order,'rawTotalGEL')?order.rawTotalGEL:order.totalGEL??order.total_gel);
    if(amount===null||!Number.isSafeInteger(total+amount))return {status:'data-quality'};
    const bucket=buckets[Math.floor((day-start)/(3*DAY))];
    bucket.cents+=amount;bucket.orders++;total+=amount;orderCount++;
    if(!(order.status_changed_at||order.statusChangedAt))legacyDates++;
  }
  return {status:'ready',total:total/100,orderCount,legacyDates,buckets:buckets.map(({cents,...bucket})=>({...bucket,revenue:cents/100}))};
}

// Project only verified, finite bucket values onto a shared zero-based scale.
export function projectAdminEmeraldChart(trend){
 if(trend?.status!=='ready'||!Array.isArray(trend.buckets)||trend.buckets.length!==10||!trend.buckets.every(b=>typeof b.revenue==='number'&&Number.isFinite(b.revenue)&&b.revenue>=0))return null;
 const max=Math.max(...trend.buckets.map(b=>b.revenue));
 const step=max>0?Math.pow(10,Math.floor(Math.log10(max/4))):1;
 const tick=Math.max(.01,Math.ceil(max/4/step)*step||1);
 const ceiling=tick*4;
 return {ceiling,ticks:Array.from({length:5},(_,i)=>ceiling-i*tick),points:trend.buckets.map((b,i)=>({x:20+i*40,y:130-b.revenue/ceiling*120,revenue:b.revenue}))};
}
