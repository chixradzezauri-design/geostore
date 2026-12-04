import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import postcss from 'postcss';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('CHROMA categories and filters retain real catalogue actions and validation',()=>{
 const v=read('src/components/StoreView.jsx');
 const part=v.slice(v.indexOf('    categories: <>'),v.indexOf('    products: <>'));
 for(const token of ['data-chroma-categories={chromaHero','data-chroma-filters={chromaHero','cat.image || cat.img || (luxuryArtworkEnabled ? luxuryCategoryImage(catName) : \'\') || getCategoryImage(catName)','getSubCategories(catId)','selectCatalogueCategory(catName,null,subCats.length?catId:null)','selectCatalogueCategory(selectedCategory,sub.name,visibleCategoryParentId)','shouldHandleCatalogueClick(event)','aria-expanded={subCats.length > 0 ? isOpen : undefined}','value={minPrice}','value={maxPrice}','setMinPrice(e.target.value','setMaxPrice(e.target.value','aria-invalid={hasInvalidPriceRange}','onChange={e => setSortBy(e.target.value)}','onClick={resetCatalogFilters}','processedProducts.length','role="status"','role="alert"',"renderCustomSections('after-categories')","renderCustomSections('after-filters')"]) assert.ok(part.includes(token),token);
});
test('CHROMA catalogue styles preserve visibility, editor tokens and invalid price contrast',()=>{
 const css=postcss.parse(read('src/chromaCatalogue.css'));
 css.walkRules(rule=>{
  for(const selector of rule.selectors) assert.ok(selector.startsWith('[data-gs-storefront-theme="chroma"].geostore-fashion-store'),selector);
  rule.walkDecls('display',()=>assert.fail('Do not force hidden sections visible'));
 });
 for(const token of ['--gs-category-columns','--gs-video-category-title-color','--gs-video-filters-input-backgroundColor','--gs-video-filters-sortSelect-color','[aria-invalid="true"]','[data-gs-storefront-viewport="mobile"]','prefers-reduced-motion']) assert.ok(css.toString().includes(token),token);
 assert.ok(read('src/main.jsx').includes("import './chromaCatalogue.css'"));
});
