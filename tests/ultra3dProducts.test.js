import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import postcss from 'postcss';
import {ultraDiscountPercent} from '../src/utils/ultra3dDesign.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('ULTRA discounts use real positive prices',()=>{
 assert.equal(ultraDiscountPercent(100,82),18);
 assert.equal(ultraDiscountPercent('80','60'),25);
 assert.equal(ultraDiscountPercent(100,81.1),18);
 assert.equal(ultraDiscountPercent(100,.01),99);
 for(const pair of [[100,100],[100,120],[0,1],[100,0],[100,-5],[Infinity,1],['bad',1],[100,NaN]])assert.equal(ultraDiscountPercent(...pair),0);
});
test('ULTRA uses live product and offer actions',()=>{
 const v=read('src/components/StoreView.jsx');
 for(const token of ['data-ultra-products={ultraHero','data-ultra-empty={ultraHero','data-ultra-pagination={ultraHero','src={prod.image}','toggleWishlist(prod)','toggleComparison(prod)','getProductStartingPrice(prod)','getProductAvailableStock(prod)','hasCustomProductVariants(prod)','fastAdd ? addToCart(prod) : handleOpenProduct(prod, event.currentTarget)','disabled={availableStock <= 0}','flashSaleProducts.map(prod','ultraHero&&<button type="button" className="gs-ultra-offer-wishlist"','ultraDiscountPercent(prod.oldPriceGEL,prod.priceGEL)'])assert.ok(v.includes(token),token);
 assert.ok(v.includes('handleProductPageChange(safeProductPage + 1)'));
});
test('ULTRA catalogue styles are scoped, responsive and retain campaign layout choices',()=>{
 const css=postcss.parse(read('src/ultra3dProducts.css'));
 css.walkRules(rule=>{for(const selector of rule.selectors)assert.ok(selector.startsWith('[data-gs-storefront-theme="ultra-3d"]'),selector);});
 for(const token of ['--u-product-cols:2','data-flash-campaign-layout="inherit"','object-fit:contain!important','min-height:44px!important','prefers-reduced-motion:reduce','data-gs-shopping-mode="fast"'])assert.ok(css.toString().includes(token),token);
 assert.ok(read('src/main.jsx').includes("import './ultra3dProducts.css'"));
});
