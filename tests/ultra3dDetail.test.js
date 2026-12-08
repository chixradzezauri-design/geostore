import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import postcss from 'postcss';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('ULTRA fashion detail preserves actual variants, gallery, stock and purchase guards',()=>{
 const v=read('src/components/StoreView.jsx');
 for(const token of ['data-ultra-detail={ultraHero','data-ultra-size={ultraHero','availableSizesForSelectedColor.map(size','getAvailableSizeColorColors(selectedProduct, size)','getAvailableSizeColorSizes(selectedProduct, colName)','getProductSizeColorVariant(selectedProduct, selectedSize, selectedColor)','disabled={currentAvailableStock <= 0','if (added !== false) closeProductDetails()','onError={()=>setFailedDetailImage(detailImageUrl)}','handleAddReview(e, selectedProduct.id)'])assert.ok(v.includes(token),token);
});
test('ULTRA prioritizes fashion and does not infer shoe size from height',()=>{
 const v=read('src/components/StoreView.jsx');
 for(const token of ['ტანსაცმელი · ფეხსაცმელი · აქსესუარები','if (isShoe && ultraHero) return','!ultraShoeDetail&&<button','if (ultraHero) { setSmartRecommendedSize(\'\'); return; }','gs-ultra-shoe-guide','fitNote','hero-fashion.avif?url'])assert.ok(v.includes(token),token);
});
test('ULTRA detail CSS is scoped and maintains scrollable body and accessible actions',()=>{
 const css=postcss.parse(read('src/ultra3dDetail.css'));
 css.walkRules(rule=>{for(const selector of rule.selectors)assert.ok(selector.startsWith('[data-gs-storefront-theme="ultra-3d"]'),selector);});
 for(const token of ['--u-detail-columns:minmax(0,1fr)','overflow-y:auto!important','min-height:44px!important','data-stock-state="unavailable"','gs-product-modal-purchase-bar','object-fit:contain!important'])assert.ok(css.toString().includes(token),token);
 assert.ok(read('src/main.jsx').includes("import './ultra3dDetail.css'"));
});
