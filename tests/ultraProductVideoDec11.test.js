import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import postcss from 'postcss';
const read=name=>postcss.parse(readFileSync(new URL('../src/'+name+'.css',import.meta.url),'utf8'));
function get(root,selector,property){let value;root.walkRules(rule=>{if(rule.selectors.includes(selector))rule.walkDecls(property,d=>{value=d.value;});});return value;}
test('catalogue selected controls distinguish wishlist and comparison in ULTRA',()=>{
 const css=read('ultra3dProducts');
 assert.equal(get(css,'[data-gs-storefront-theme="ultra-3d"].geostore-shell.geostore-fashion-store .geostore-storefront #gs-catalog-products.gs-catalog-product-grid[data-ultra-products="true"] .gs-catalog-product-card .gs-catalog-wishlist-toggle[aria-pressed="true"]','background'),'#472b43');
 assert.equal(get(css,'[data-gs-storefront-theme="ultra-3d"].geostore-shell.geostore-fashion-store .geostore-storefront #gs-catalog-products.gs-catalog-product-grid[data-ultra-products="true"] .gs-catalog-product-card .gs-catalog-comparison-toggle[aria-pressed="true"]','background'),'#624b89');
 assert.equal(get(css,'[data-gs-storefront-theme="ultra-3d"].geostore-shell.geostore-fashion-store .geostore-storefront #gs-catalog-products.gs-catalog-product-grid[data-ultra-products="true"] .gs-catalog-product-card .gs-catalog-product-title-action','overflow-wrap'),'anywhere');
});
test('stock filter keeps native checkbox appearance and dark color scheme',()=>{
 const css=read('ultra3dNavigation'),selector='[data-gs-storefront-theme="ultra-3d"].geostore-shell.geostore-fashion-store .geostore-storefront .gs-catalog-controls[data-ultra-filters="true"] :is(.gs-luxury-stock-filter,.gs-fast-stock-filter) input[type="checkbox"]';
 assert.equal(get(css,selector,'color-scheme'),'dark');assert.equal(get(css,selector,'appearance'),'auto');
});
