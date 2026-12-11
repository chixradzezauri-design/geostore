import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import postcss from 'postcss';
const css=postcss.parse(readFileSync(new URL('../src/ultra3dCategories.css',import.meta.url),'utf8'));
const scope='[data-gs-storefront-theme="ultra-3d"].geostore-shell.geostore-fashion-store .geostore-storefront .gs-editorial-collections[data-ultra-categories="true"] #gs-subcategory-panel';
function declarations(selector){const result={};css.walkRules(rule=>{if(rule.selectors.includes(selector))rule.walkDecls(d=>{result[d.prop]=d.value;});});return result;}
test('ULTRA category close and count have explicit dark surfaces in both shopping modes',()=>{
 const close=declarations(scope+' .gs-category-panel-close'),count=declarations(scope+' .gs-subcategory-count');
 assert.equal(close.background,'#30263f');assert.equal(close.color,'#f6efff');assert.equal(close['min-height'],'44px');
 assert.equal(count.background,'#413451');assert.equal(count.color,'#f5eaff');
 assert.equal(declarations(scope+' :is(button,a):focus-visible').outline,'2px solid #ead5ff');
});
test('fast shopping retains lightweight category tiles',()=>{
 assert.equal(declarations('[data-gs-storefront-theme="ultra-3d"].geostore-shell.geostore-fashion-store[data-gs-shopping-mode="fast"] .geostore-storefront .gs-editorial-collections[data-ultra-categories="true"] #gs-subcategory-panel .gs-home-subcategory-tile')['box-shadow'],'none');
});
