import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import postcss from 'postcss';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('CHROMA product cards preserve commerce actions and live stock, prices and reviews',()=>{
 const view=read('src/components/StoreView.jsx');
 const p=view.slice(view.indexOf('    products: <>'),view.indexOf("      {renderCustomSections('after-products')}"));
 for(const token of ['data-chroma-products={chromaHero','data-chroma-empty={chromaHero','data-chroma-pagination={chromaHero','paginatedProducts.map(prod =>','toggleWishlist(prod)','toggleComparison(prod)','getProductAvailableStock(prod) <= 0','getProductStartingPrice(prod)','!hasCustomProductVariants(prod)','handleOpenProduct(prod, event.currentTarget)','handleProductReorder(event.dataTransfer','handleProductPageChange(page)','prodReviews.length > 0','onClick={resetCatalogFilters}','aria-pressed={isWish}','aria-pressed={isCompared}','catalogSoldOut ? storeText.viewDetails']) assert.ok(p.includes(token),token);
});
test('CHROMA card styling is scoped and retains narrow and single-card behavior',()=>{
 const css=postcss.parse(read('src/chromaProducts.css'));
 css.walkRules(rule=>{
  for(const selector of rule.selectors) assert.ok(selector.startsWith('[data-gs-storefront-theme="chroma"].geostore-fashion-store'),selector);
  rule.walkDecls('display',()=>assert.fail('Do not override section visibility'));
 });
 for(const token of ['--gs-product-columns','--gs-product-image-ratio','--gs-video-product-title-fontSize','--gs-video-product-button-backgroundColor','max-width:359px','gs-catalog-product-grid--single','data-gs-storefront-viewport="mobile"','prefers-reduced-motion']) assert.ok(css.toString().includes(token),token);
 assert.ok(read('src/main.jsx').includes("import './chromaProducts.css'"));
});
