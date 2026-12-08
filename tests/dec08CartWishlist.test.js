import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const view=readFileSync(new URL('../src/components/StoreView.jsx',import.meta.url),'utf8');
const app=readFileSync(new URL('../src/App.jsx',import.meta.url),'utf8');
const css=readFileSync(new URL('../src/luxury3dResponsive.css',import.meta.url),'utf8');
test('Luxury stock filter is inside the collapsible filter panel and fast stock stays outside',()=>{
 const start=view.indexOf('<FilterContainer '),end=view.indexOf('</FilterContainer>',start);
 assert.ok(start>=0&&end>start);
 assert.ok(view.slice(start,end).includes('className="gs-luxury-stock-filter"'));
 assert.ok(view.slice(end).includes('{fastShopping && <label className="gs-fast-stock-filter"'));
});
test('cart and wishlist keep existing actions and add accessible summary and recovery copy',()=>{
 for(const token of ['changeCartQuantity(item, Number(item.quantity) + 1)','removeFromCart(item)','handleAddSavedProduct(savedProd)','toggleWishlist(savedProd)','formatPrice(cartTotalGEL)','aria-live="polite" aria-atomic="true"','gs-wishlist-stock-note','gs-commerce-empty-help'])assert.ok(app.includes(token),token);
 assert.match(css,/grid-template-columns:64px minmax\(0,1fr\)/);
 assert.match(css,/gs-wishlist-actions button \{min-height:44px/);
});
