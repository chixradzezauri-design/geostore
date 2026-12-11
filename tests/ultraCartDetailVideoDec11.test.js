import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import postcss from 'postcss';
const read=name=>readFileSync(new URL('../src/'+name,import.meta.url),'utf8');
test('cart line total remains calculated from the existing item and adds only a ULTRA label',()=>{
 const app=read('App.jsx');assert.ok(app.includes("storefrontThemeScope(siteSettings?.visualDesign, activeTab)==='ultra-3d' && <span className=\"gs-cart-line-total-label\""));assert.ok(app.includes('{formatPrice(calculateCartSubtotalGEL([item]))}</strong>'));
});
test('cart and detail polish retains scoped selected and disabled behavior',()=>{
 const c=postcss.parse(read('ultra3dCheckout.css')),d=postcss.parse(read('ultra3dDetail.css'));
 assert.ok(c.toString().includes('[data-gs-storefront-theme="ultra-3d"].geostore-shell.geostore-fashion-store .gs-cart-layout[data-ultra-cart="true"] .gs-cart-line-total-label'));
 assert.ok(d.toString().includes('[data-gs-storefront-theme="ultra-3d"].geostore-shell.geostore-fashion-store .geostore-storefront .gs-product-modal[data-ultra-detail="true"] .gs-product-dialog :is(.gs-size-option,.gs-color-option,.gs-custom-variant-option)[aria-pressed="true"]:not(:disabled)'));
});
