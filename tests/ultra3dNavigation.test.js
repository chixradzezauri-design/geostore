import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import postcss from 'postcss';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('ULTRA mobile navigation has four slots when real deals exist, keeping wishlist in header',()=>{
 const h=read('src/components/Header.jsx');
 for(const token of ["ultraNav&&typeof onDeals==='function'&&activeTab!=='wishlist'",'!ultraDealsSlot&&<button','ultraNav={ultra}','gs-signature-wishlist-action',"onClick={() => goTo('wishlist')}",'!visualEditorViewport && !mobileNavBlocked','chromaDealsAvailable'])assert.ok(h.includes(token),token);
 assert.ok(read('src/components/StorefrontVisualEditor.jsx').includes('ultraNav={previewDesign.ultra3d2026===true&&previewDesign.editorialFashion2026!==true}'));
});
test('ULTRA catalogue controls retain live search, stock, pricing and sorting',()=>{
 const v=read('src/components/StoreView.jsx');
 for(const token of ['ultraCompactFilters=ultraHero','gs-ultra-filter-disclosure','data-ultra-filters={ultraHero','resetCatalogFilters','setMinPrice','setMaxPrice','setSortBy','setStockOnly(event.target.checked)','filterAvailableShoppingProducts(result)','aria-invalid={hasInvalidPriceRange}','processedProducts.length'])assert.ok(v.includes(token),token);
});
test('ULTRA navigation styles are scoped and keep modal visibility rules intact',()=>{
 const css=postcss.parse(read('src/ultra3dNavigation.css'));
 css.walkRules(rule=>{for(const selector of rule.selectors)assert.ok(selector.startsWith('[data-gs-storefront-theme="ultra-3d"]'),selector);if(rule.selector.includes('.gs-signature-mobile-nav')&&!rule.selector.includes('button'))rule.walkDecls('display',()=>assert.fail('Do not override navigation visibility'));});
 const footer=read('src/components/StorefrontFooter.jsx');
 for(const token of ['data-ultra-footer={!editorial&&visualDesign?.ultra3d2026===true','setIsTermsOpen?.(true)', "setActiveTab?.('privacy')",'setIsWarrantyOpen?.(true)','onClick={onOpenSupport}'])assert.ok(footer.includes(token),token);
 assert.ok(read('src/main.jsx').includes("import './ultra3dNavigation.css'"));
});
