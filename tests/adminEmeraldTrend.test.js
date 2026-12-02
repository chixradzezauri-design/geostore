import test from 'node:test';
import assert from 'node:assert/strict';
import {buildAdminEmeraldTrend,projectAdminEmeraldChart} from '../src/utils/adminEmeraldTrend.js';
const reportingDay=Date.UTC(2026,11,2);
const build=(orders,verified=true)=>buildAdminEmeraldTrend({orders,verified,reportingDay});
const sale=(status_changed_at,totalGEL,status='დასრულებული')=>({status_changed_at,totalGEL,status});
test('Emerald trend buckets 30 complete Georgian days, includes zero days and excludes pending and today',()=>{
 const x=build([sale('2026-11-02T00:00:00+04:00','10.50'),sale('2026-12-01T23:59:59+04:00',5),sale('2026-12-01T20:00:00Z',99),sale('2026-11-03T00:00:00Z',88,'ახალი'),sale('2026-11-01T00:00:00Z',77)]);
 assert.equal(x.status,'ready');assert.equal(x.buckets.length,10);assert.equal(x.total,15.5);assert.equal(x.orderCount,2);assert.equal(x.buckets[0].revenue,10.5);assert.equal(x.buckets[9].revenue,5);assert.equal(x.buckets[1].revenue,0);
});
test('Emerald trend fails closed for missing permissions, invalid dates and invalid raw totals',()=>{
 assert.equal(build([],false).status,'unverified');
 assert.equal(build([sale('not a date',12)]).status,'data-quality');
 assert.equal(build([{...sale('2026-11-02T00:00:00Z',0),rawTotalGEL:null}]).status,'data-quality');
 assert.equal(build([sale('2026-11-02T00:00:00Z',-1)]).status,'data-quality');
 assert.equal(build([]).total,0);
});
test('Emerald trend discloses legacy date fallback',()=>{
 const x=build([{status:'delivered',created_at:'2026-11-09T10:00:00Z',total_gel:'20.00'}]);
 assert.equal(x.total,20);assert.equal(x.legacyDates,1);
});

test('reference chart projects only verified revenues onto one zero-based scale',()=>{
 const trend=build([sale('2026-11-02T00:00:00+04:00',20),sale('2026-12-01T23:59:59+04:00',5)]);
 const chart=projectAdminEmeraldChart(trend);
 assert.equal(chart.points.length,10);assert.equal(chart.points[0].revenue,20);assert.equal(chart.points[1].y,130);assert.equal(chart.points[9].revenue,5);
 assert.ok(chart.points[0].y<chart.points[9].y);assert.equal(chart.ticks.at(-1),0);assert.ok(chart.ceiling>=20);
 assert.equal(projectAdminEmeraldChart(build([],false)),null);
 assert.equal(projectAdminEmeraldChart({...trend,buckets:trend.buckets.map((b,i)=>i===1?{...b,revenue:NaN}:b)}),null);
 assert.ok(projectAdminEmeraldChart(build([])).points.every(p=>p.y===130));
});
