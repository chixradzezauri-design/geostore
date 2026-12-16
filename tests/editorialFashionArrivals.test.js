import test from 'node:test';
import assert from 'node:assert/strict';
import {selectEditorialArrivals,editorialArrivalsCopy} from '../src/utils/editorialFashion.js';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const row=(id,date,extra={})=>({id,name:'item '+id,createdAt:date,isPublished:true,...extra});
test('new arrivals are actual published dated rows, bounded to six and sorted without mutation',()=>{
 const now=Date.parse('2026-12-16T00:00:00Z'),rows=Array.from({length:8},(_,i)=>row(i+1,'2026-12-'+String(i+1).padStart(2,'0')+'T00:00:00Z'));
 rows.push(row(20,'2026-12-15',{isPublished:false}),row(21,'bad'),row(22,'2027-01-01'),row(23,'2026-12-15',{is_published:false}),row(24,'2026-12-15'),row(24,'2026-12-14',{isPublished:false}));
 const before=JSON.stringify(rows);assert.deepEqual(selectEditorialArrivals(rows,true,now).map(x=>x.id),[8,7,6,5,4,3]);assert.equal(JSON.stringify(rows),before);assert.deepEqual(selectEditorialArrivals(rows,false,now),[]);
});
test('arrivals use live catalogue and existing actions rather than fictional data',()=>{
 const s=read('src/components/StoreView.jsx');for(const token of ['selectEditorialArrivals(catalogueProducts,catalogueReady)','!hasActiveCatalogFilters','toggleWishlist(prod)','formatPrice(getProductStartingPrice(prod))','handleOpenProduct(prod,event.currentTarget)','id===\'products\'&&fashionFeatureAnchor===\'products\'&&arrivalStrip'])assert.ok(s.includes(token),token);
 assert.ok(read('src/components/editorialFashion.css').includes('@container fashion-arrivals (min-width:960px)'));
 assert.equal(editorialArrivalsCopy('__proto__'),editorialArrivalsCopy('ka'));
});
