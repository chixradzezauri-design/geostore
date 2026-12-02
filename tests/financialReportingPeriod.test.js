import test from 'node:test';
import assert from 'node:assert/strict';
import {georgianBusinessDay} from '../src/utils/businessPeriodComparison.js';
import {financialPeriodContains,financialTrendBucket} from '../src/utils/financialReportingPeriod.js';
const today=georgianBusinessDay('2026-12-02');
test('report window includes today and 29 preceding Georgian days regardless of browser timezone',()=>{
 assert.equal(financialPeriodContains('2026-11-02T20:00:00Z','30',today),true);
 assert.equal(financialPeriodContains('2026-11-02T19:59:59Z','30',today),false);
 assert.equal(financialPeriodContains('2026-12-02T19:59:59Z','30',today),true);
 assert.equal(financialPeriodContains('2026-12-02T20:00:00Z','30',today),false);
 assert.equal(financialPeriodContains('03.11.2026','30',today),true);
});
test('invalid dates are never rolled forward; all history retains undated entries',()=>{
 for(const date of ['31.11.2026','2026-02-30','invalid',null]){
  assert.equal(financialPeriodContains(date,'30',today),false);
  assert.equal(financialPeriodContains(date,'all',today),true);
  assert.equal(financialTrendBucket(date,true),null);
 }
 assert.equal(financialPeriodContains('2026-12-02','invalid',today),false);
 assert.equal(financialPeriodContains('2026-12-02','30',null),false);
});
test('trend buckets agree with Georgian period boundaries',()=>{
 assert.equal(financialTrendBucket('2026-11-30T20:00:00Z',true).key,'2026-12-01');
 assert.equal(financialTrendBucket('2026-11-30T19:59:59Z',false).key,'2026-11');
 assert.equal(financialTrendBucket('02.12.2026',true).key,'2026-12-02');
});
