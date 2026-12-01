import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import postcss from 'postcss';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('CHROMA cart and portal checkout preserve existing actions and account validation',()=>{
 const app=read('src/App.jsx'),modals=read('src/components/Modals.jsx');
 for(const token of ['data-chroma-cart={chromaStorefrontScope','storefrontThemeScope={chromaStorefrontScope(siteSettings?.visualDesign, activeTab)}','changeCartQuantity(item, Number(item.quantity) + 1)','changeCartQuantity(item, Number(item.quantity) - 1)','removeFromCart(item)','calculateCartSubtotalGEL([item])','calculateCheckoutTotals({','onSubmit={handleApplyCoupon}','setSelectedRegion(e.target.value)','setIsCheckoutOpen(true)','checkoutDisplayTotal={formatPrice(cartTotalGEL)}','handlePlaceOrder={handlePlaceOrder}']) assert.ok(app.includes(token),token);
 assert.equal((modals.match(/data-gs-storefront-theme=/g)||[]).length,2);
 for(const token of ['onSubmit={handlePlaceOrder}','disabled={isSubmittingOrder}','readOnly={Boolean(currentUser?.email)}','required={!currentUser?.email}','checkoutErrorField','orderConfirmation.cartReviewRequired === true','navigator.clipboard?.writeText','document.body']) assert.ok(modals.includes(token),token);
});
test('CHROMA cart and checkout CSS scope is explicit and phone submit area never covers form',()=>{
 const css=postcss.parse(read('src/chromaCheckout.css'));
 css.walkRules(rule=>{
  for(const selector of rule.selectors) assert.ok(selector.startsWith('[data-gs-storefront-theme="chroma"].geostore-fashion-store')||selector.startsWith('[data-gs-storefront-theme="chroma"].gs-commerce-overlay--checkout')||selector.startsWith('[data-gs-storefront-theme="chroma"].gs-commerce-overlay--success'),selector);
 });
 let mobileFooter;
 css.walkRules(r=>{if(r.parent.type==='atrule'&&r.parent.params==='(max-width:640px)'&&r.selector.endsWith('.gs-checkout-submit-area'))mobileFooter=r;});
 assert.ok(mobileFooter?.nodes.some(n=>n.prop==='position'&&n.value==='static'&&n.important));
 assert.ok(css.toString().includes('[aria-invalid="true"]'));
 assert.ok(read('src/main.jsx').includes("import './chromaCheckout.css'"));
});
