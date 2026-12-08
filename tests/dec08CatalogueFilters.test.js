import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const v=readFileSync(new URL('../src/components/StoreView.jsx',import.meta.url),'utf8');
const css=readFileSync(new URL('../src/luxury3dResponsive.css',import.meta.url),'utf8');
test('stock filter extends only to the live verified Luxury catalogue and retains fast cart rules',()=>{
 assert.ok(v.includes('fastShopping || (luxuryArtworkEnabled && catalogueNavigation && !visualEditorViewport && !campaignPreviewOnly)'));
 assert.ok(v.includes('stockFilterAvailable && catalogueReady && stockOnly'));
 assert.ok(v.includes('if (stockFilterActive) result = filterAvailableShoppingProducts(result)'));
 assert.ok(v.includes('setStockOnly(false)'));
 assert.ok(v.includes('gs-luxury-stock-filter'));
 assert.ok(v.includes('fastAdd ? addToCart(prod) : handleOpenProduct'));
});
test('catalogue search shares scoped keyboard navigation and card wrapping',()=>{
 assert.ok(v.includes('event.preventDefault();revealCategoryProducts(event);'));
 assert.match(css,/gs-catalog-product-meta \{flex-wrap:wrap/);
 assert.match(css,/gs-luxury-stock-filter:focus-within/);
});
