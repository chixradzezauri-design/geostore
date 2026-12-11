import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const modal=readFileSync(new URL('../src/components/Modals.jsx',import.meta.url),'utf8');
const app=readFileSync(new URL('../src/App.jsx',import.meta.url),'utf8');
const css=readFileSync(new URL('../src/ultra3dCheckout.css',import.meta.url),'utf8');
test('receipt amount uses the validated confirmation state, not live cart totals',()=>{
 assert.ok(modal.includes('Number.isFinite(orderConfirmation.totalGEL) && orderConfirmation.totalGEL >= 0'));
 assert.ok(modal.includes('orderConfirmation.totalGEL.toFixed(2)'));
 assert.ok(app.includes('totalGEL: safeConfirmedTotal'));
 assert.ok(modal.includes('orderConfirmation.cartReviewRequired === true'));
});
test('receipt depth styling remains isolated to ULTRA confirmation',()=>{
 assert.ok(css.includes('[data-gs-storefront-theme="ultra-3d"].gs-commerce-overlay--success .gs-confirmed-order-total'));
});
