import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import postcss from 'postcss';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('ULTRA cart and checkout keep original commerce actions and explicitly scope both portals',()=>{
 const app=read('src/App.jsx'),modals=read('src/components/Modals.jsx');
 for(const token of ['data-ultra-cart={storefrontThemeScope','changeCartQuantity(item, Number(item.quantity) + 1)','changeCartQuantity(item, Number(item.quantity) - 1)','removeFromCart(item)','calculateCartSubtotalGEL([item])','calculateCheckoutTotals({','onSubmit={handleApplyCoupon}','setSelectedRegion(e.target.value)','setIsCheckoutOpen(true)','checkoutDisplayTotal={formatPrice(cartTotalGEL)}','item.selectedSize','item.selectedColor','item.customVariantName','validateCartReviewStock(lines,products)'])assert.ok(app.includes(token),token);
 assert.equal(modals.split("['chroma','luxury-3d','ultra-3d'].includes(storefrontThemeScope)").length-1,2);
 for(const token of ['onSubmit={handlePlaceOrder}','disabled={isSubmittingOrder}','readOnly={Boolean(currentUser?.email)}','required={!currentUser?.email}','checkoutErrorField','orderConfirmation.cartReviewRequired === true','navigator.clipboard?.writeText','document.body'])assert.ok(modals.includes(token),token);
});
test('ULTRA checkout CSS is isolated and keeps form submission reachable on mobile',()=>{
 const css=postcss.parse(read('src/ultra3dCheckout.css'));
 css.walkRules(rule=>{for(const selector of rule.selectors)assert.ok(selector.startsWith('[data-gs-storefront-theme="ultra-3d"]'),selector);});
 for(const token of ['grid-template-columns:72px minmax(0,1fr)','[aria-invalid="true"]','position:static!important','font-size:16px!important','min-height:44px!important','max-height:calc(100dvh - 16px)','p[role="status"]','prefers-reduced-motion:reduce'])assert.ok(css.toString().includes(token),token);
 assert.ok(read('src/main.jsx').includes("import './ultra3dCheckout.css'"));
 assert.ok(read('src/components/CartSyncPanel.jsx').includes('gs-cart-sync-panel'));
});
