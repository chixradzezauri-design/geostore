import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import postcss from 'postcss';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('CHROMA detail preserves gallery, inventory, accessibility, purchase and reviews',()=>{
 const view=read('src/components/StoreView.jsx');
 const part=view.slice(view.indexOf('{selectedProduct && ('),view.indexOf('{isSmartSizeModalOpen && ('));
 for(const token of ['data-chroma-detail={chromaHero','role="dialog"','aria-modal="true"','onClick={closeProductDetails}','productGallery.map','setActiveImage(img)','getCustomProductVariants(selectedProduct)','setSelectedCustomVariantId(variant.id)','setSelectedSize(size)','setSelectedColor(colName)','disabled={variant.stock <= 0}','purchaseUnavailableReason','currentAvailableStock <= 0','currentBasePrice + (isGiftWrapped ? 5 : 0) + (hasVipWarranty ? 15 : 0)','const added = addToCart({','if (added !== false) closeProductDetails();','handleAddReview(e, selectedProduct.id)','handleReviewImageChange','selectedInventoryVariant?.id','aria-pressed={selectedSize === size}']) assert.ok(part.includes(token),token);
 assert.equal((view.match(/data-chroma-size=/g)||[]).length,2);
});
test('CHROMA detail styles retain a non-overlapping purchase footer and independent mobile layout',()=>{
 const css=postcss.parse(read('src/chromaDetail.css'));
 css.walkRules(rule=>{
  for(const selector of rule.selectors) assert.ok(selector.startsWith('[data-gs-storefront-theme="chroma"].geostore-fashion-store'),selector);
 });
 let footer;
 css.walkRules(r=>{if(r.selector.endsWith('.gs-product-modal-purchase-bar'))footer=r;});
 assert.ok(footer);
 assert.ok(footer.nodes.some(n=>n.prop==='position'&&n.value==='relative'&&n.important));
 assert.ok(footer.nodes.some(n=>n.prop==='flex'&&n.value==='0 0 auto'&&n.important));
 for(const token of ['--gs-video-product-detail-title-fontSize','--gs-video-product-detail-price-color','--gs-video-product-detail-variants-backgroundColor','--gs-video-product-detail-description-color','[data-stock-state="unavailable"]','[data-gs-storefront-viewport="mobile"]','env(safe-area-inset-bottom)','prefers-reduced-motion']) assert.ok(css.toString().includes(token),token);
 assert.ok(read('src/main.jsx').includes("import './chromaDetail.css'"));
});
