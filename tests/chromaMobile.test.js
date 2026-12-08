import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import postcss from 'postcss';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('phone CHROMA uses a native modal, not a duplicate filter form; unsupported browsers and editor keep inline controls',()=>{
 const view=read('src/components/StoreView.jsx');
 for(const token of ["chromaHero && !visualEditorViewport && liveSectionViewport === 'mobile'","typeof HTMLDialogElement.prototype.showModal === 'function'","mobileFilterSheet ? 'dialog' : (luxuryCompactFilters||ultraCompactFilters) ? 'details' : React.Fragment","dialog.showModal()","filterTriggerRef.current?.focus({preventScroll:true})","aria-haspopup=\"dialog\"","filterDialogRef.current?.close()","hasInvalidPriceRange && !filterSheetOpen"])assert.ok(view.includes(token),token);
 for(const token of ['value={minPrice}','value={maxPrice}','value={sortBy}'])assert.equal(view.split(token).length,2,token);
});
test('mobile CSS remains CHROMA-scoped, contains the sheet and isolates live media queries from preview',()=>{
 const css=postcss.parse(read('src/chromaMobile.css'));
 css.walkRules(r=>{for(const selector of r.selectors)assert.ok(selector.startsWith('[data-gs-storefront-theme="chroma"].geostore-fashion-store'),selector);});
 for(const token of ['::backdrop',':not([open])','max-height:calc(100dvh - 16px)','env(safe-area-inset-bottom)','prefers-reduced-motion'])assert.ok(css.toString().includes(token),token);
 const products=read('src/chromaProducts.css');
 assert.ok(products.includes(':not([data-gs-storefront-viewport]) .geostore-storefront .gs-catalog-product-grid'));
 assert.ok(read('src/main.jsx').includes("import './chromaMobile.css'"));
});
