import test from 'node:test';
import assert from 'node:assert/strict';
import {financeVisualWidths,financeVisualShare,financeBreakdownShares} from '../src/utils/financeVisualWidths.js';
test('visual finance ratios preserve zero and scale within each comparable series',()=>{
 assert.deepEqual(financeVisualWidths([100,50]),[100,50]);
 assert.deepEqual(financeVisualWidths([0,0]),[0,0]);
 assert.deepEqual(financeVisualWidths([0,10,20]),[0,50,100]);
 assert.deepEqual(financeVisualWidths([Number.MAX_VALUE,Number.MAX_VALUE/2]),[100,50]);
});
test('unknown and invalid financial amounts never produce decorative ratios',()=>{
 for(const input of [[],null,[null,10],[-1,10],[Infinity,1],[NaN,1],['10',1]])assert.equal(financeVisualWidths(input),null);
 for(const v of [null,undefined,-1,101,NaN,Infinity,'50'])assert.equal(financeVisualShare(v),null);
 for(const v of [0,33.3,100])assert.equal(financeVisualShare(v),v);
});

test('breakdown percentages only describe valid nonzero totals',()=>{
 assert.deepEqual(financeBreakdownShares([75,25,0]),[75,25,0]);
 assert.deepEqual(financeBreakdownShares([Number.MAX_VALUE,Number.MAX_VALUE]),[50,50]);
 assert.equal(financeBreakdownShares([0,0]),null);
 assert.equal(financeBreakdownShares([null,100]),null);
 assert.equal(financeBreakdownShares([-10,100]),null);
});
