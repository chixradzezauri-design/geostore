import test from 'node:test';
import assert from 'node:assert/strict';
import {supplierPaymentProgress,paymentAmountInput} from '../src/utils/supplierPaymentVisual.js';
test('payment progress uses exact integer amounts and never invents a ratio for zero or inconsistent totals',()=>{
 const snap=(r,p,b)=>({received_tetri:r,paid_tetri:p,balance_tetri:b});
 assert.deepEqual(supplierPaymentProgress(snap('100','25','75')),{paidPercent:25,remainingPercent:75});
 assert.deepEqual(supplierPaymentProgress(snap('100','0','100')),{paidPercent:0,remainingPercent:100});
 assert.deepEqual(supplierPaymentProgress(snap('100','100','0')),{paidPercent:100,remainingPercent:0});
 assert.equal(supplierPaymentProgress(snap('0','0','0')),null);
 assert.equal(supplierPaymentProgress(snap('100','25','76')),null);
 assert.equal(supplierPaymentProgress(snap('100','-1','101')),null);
 assert.deepEqual(supplierPaymentProgress(snap('1000000000000000000000000000000','500000000000000000000000000000','500000000000000000000000000000')),{paidPercent:50,remainingPercent:50});
});
test('full-balance input retains exact tetri and payment bounds',()=>{
 assert.equal(paymentAmountInput('105'),'1.05');assert.equal(paymentAmountInput('1'),'0.01');
 assert.equal(paymentAmountInput('5000000000000000000'),'50000000000000000.00');
 for(const v of ['0','-1','1.5','5000000000000000001',null])assert.equal(paymentAmountInput(v),'');
});
