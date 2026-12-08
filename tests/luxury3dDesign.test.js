import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeStorefrontVisualDesign,saveStorefrontDesignTemplate,applyStorefrontDesignTemplate} from '../src/utils/storefrontVisualDesign.js';
import {setLuxury3dDraft,storefrontThemeScope,luxuryReferenceSectionOrder} from '../src/utils/luxury3dDesign.js';
import {buildChromaDraft} from '../src/utils/chromaDesign.js';
import {applySignature2026Design} from '../src/utils/signature2026Design.js';

test('Luxury flag requires an explicit boolean and stays out of admin',()=>{
 for(const value of [undefined,null,false,1,'true',{}]){
  const design=normalizeStorefrontVisualDesign({luxury3d2026:value});
  assert.equal(design.luxury3d2026,undefined);
  assert.equal(storefrontThemeScope(design),undefined);
 }
 assert.equal(storefrontThemeScope({luxury3d2026:true},'admin'),undefined);
 assert.equal(setLuxury3dDraft({},'true'),null);
});

test('Luxury is reversible over classic, Signature and CHROMA without losing design data',()=>{
 for(const flags of [{},{signature2026:true},{chroma2026:true},{chroma2026:true,signature2026:true}]){
  const before=normalizeStorefrontVisualDesign({...flags,hero:{imageUrl:'https://example.com/hero.webp'},copy:{heroButton:'Shop'},productOrder:['p1','p2'],layout:{productColumns:3},sections:{banners:false}});
  const snapshot=structuredClone(before);
  const enabled=setLuxury3dDraft(before,true);
  assert.equal(storefrontThemeScope(enabled),'luxury-3d');
  assert.deepEqual(before,snapshot);
  assert.deepEqual(setLuxury3dDraft(enabled,false),snapshot);
  assert.equal(storefrontThemeScope(setLuxury3dDraft(enabled,false)),storefrontThemeScope(snapshot));
 }
});

test('Saved templates preserve the Luxury renderer and partial restores do not switch it',()=>{
 const id='10000000-0000-4000-8000-000000000001';
 const oldId='10000000-0000-4000-8000-000000000002';
 let design=normalizeStorefrontVisualDesign({chroma2026:true});
 design=saveStorefrontDesignTemplate(design,{id:oldId,name:'Original'});
 design=saveStorefrontDesignTemplate(setLuxury3dDraft(design,true),{id,name:'Luxury'});
 assert.equal(design.designTemplates.find(t=>t.id===id).snapshot.renderer,'luxury-3d:chroma');
 assert.equal(storefrontThemeScope(applyStorefrontDesignTemplate(design,oldId,'theme')),'luxury-3d');
 const restored=applyStorefrontDesignTemplate(design,oldId,'all');
 assert.equal(storefrontThemeScope(restored),'chroma');
 assert.equal(storefrontThemeScope(applyStorefrontDesignTemplate(restored,id,'all')),'luxury-3d');
});

test('Selecting existing built-in themes explicitly exits Luxury',()=>{
 const design=setLuxury3dDraft({},true);
 assert.equal(storefrontThemeScope(buildChromaDraft(design)),'chroma');
 assert.equal(applySignature2026Design(design).luxury3d2026,undefined);
});

test('Luxury category presentation retains live catalogue actions and admin image priority', async()=>{
 const {readFileSync}=await import('node:fs');
 const view=readFileSync(new URL('../src/components/StoreView.jsx',import.meta.url),'utf8');
 const css=readFileSync(new URL('../src/luxury3dFoundation.css',import.meta.url),'utf8');
 for(const token of ["cat.image || cat.img || (luxuryArtworkEnabled ? luxuryCategoryImage(catName) : '') || getCategoryImage(catName)",'getSubCategories(catId)','selectCatalogueCategory(catName,null,subCats.length?catId:null)','selectCatalogueCategory(selectedCategory,sub.name,visibleCategoryParentId)','getCategoryProductCount(catName, false)']) assert.ok(view.includes(token),token);
 const stage=css.split('/* Stage 5')[1];
 assert.ok(stage);
 assert.match(stage,/repeat\(3,minmax\(0,1fr\)\)/);
 assert.match(stage,/repeat\(2,minmax\(0,1fr\)\)/);
 assert.doesNotMatch(stage,/display\s*:\s*none|visibility\s*:\s*hidden/);
 assert.match(stage,/prefers-reduced-motion/);
});

test('Luxury product display preserves actual images, prices, stock, variants and actions',async()=>{
 const {readFileSync}=await import('node:fs');
 const view=readFileSync(new URL('../src/components/StoreView.jsx',import.meta.url),'utf8');
 const css=readFileSync(new URL('../src/luxury3dProducts.css',import.meta.url),'utf8');
 const main=readFileSync(new URL('../src/main.jsx',import.meta.url),'utf8');
 for(const token of ['src={prod.image}','getProductAvailableStock(prod) <= 0','formatPrice(getProductStartingPrice(prod))','formatPrice(prod.oldPriceGEL)','prodReviews.length > 0','toggleWishlist(prod)','toggleComparison(prod)','canFastAddProduct(prod)','fastAdd ? addToCart(prod) : handleOpenProduct(prod, event.currentTarget)','data-stock-state={catalogSoldOut']) assert.ok(view.includes(token),token);
 assert.ok(main.indexOf("import './luxury3dProducts.css'")>main.indexOf("import './luxury3dFoundation.css'"));
 assert.match(css,/repeat\(4,minmax\(0,1fr\)\)/);
 assert.match(css,/repeat\(2,minmax\(0,1fr\)\)/);
 assert.match(css,/gs-catalog-product-grid--single/);
 assert.match(css,/prefers-reduced-motion/);
 assert.doesNotMatch(css,/display\s*:\s*none|visibility\s*:\s*hidden/);
 const postcss=(await import('postcss')).default;
 postcss.parse(css).walkRules(rule=>{for(const selector of rule.selectors)assert.ok(selector.startsWith('[data-gs-storefront-theme="luxury-3d"]'),selector);});
});

test('Luxury checkout styles preserve real order calculations, validation and portal actions',async()=>{
 const {readFileSync}=await import('node:fs');
 const app=readFileSync(new URL('../src/App.jsx',import.meta.url),'utf8');
 const modals=readFileSync(new URL('../src/components/Modals.jsx',import.meta.url),'utf8');
 const css=readFileSync(new URL('../src/luxury3dCheckout.css',import.meta.url),'utf8');
 const main=readFileSync(new URL('../src/main.jsx',import.meta.url),'utf8');
 for(const token of ['changeCartQuantity(item, Number(item.quantity) + 1)','changeCartQuantity(item, Number(item.quantity) - 1)','removeFromCart(item)','calculateCartSubtotalGEL([item])','calculateCheckoutTotals({','onSubmit={handleApplyCoupon}','setSelectedRegion(e.target.value)','setIsCheckoutOpen(true)','checkoutDisplayTotal={formatPrice(cartTotalGEL)}','handlePlaceOrder={handlePlaceOrder}']) assert.ok(app.includes(token),token);
 for(const token of ['onSubmit={handlePlaceOrder}','disabled={isSubmittingOrder}','readOnly={Boolean(currentUser?.email)}','required={!currentUser?.email}','orderConfirmation.cartReviewRequired === true','navigator.clipboard?.writeText','document.body']) assert.ok(modals.includes(token),token);
 assert.equal((modals.match(/data-gs-storefront-theme=/g)||[]).length,2);
 assert.ok(main.indexOf("import './luxury3dCheckout.css'")>main.indexOf("import './luxury3dFoundation.css'"));
 assert.match(css,/\[aria-invalid="true"\]/);
 assert.match(css,/position:static !important/);
 assert.match(css,/prefers-reduced-motion/);
 assert.doesNotMatch(css,/display\s*:\s*none|visibility\s*:\s*hidden/);
 const postcss=(await import('postcss')).default;
 postcss.parse(css).walkRules(rule=>{for(const selector of rule.selectors) assert.ok(selector.startsWith('[data-gs-storefront-theme="luxury-3d"]'),selector);});
});

test('Luxury product detail preserves gallery, inventory, variant and review actions',async()=>{
 const {readFileSync}=await import('node:fs');
 const view=readFileSync(new URL('../src/components/StoreView.jsx',import.meta.url),'utf8');
 const css=readFileSync(new URL('../src/luxury3dDetail.css',import.meta.url),'utf8');
 const main=readFileSync(new URL('../src/main.jsx',import.meta.url),'utf8');
 for(const token of ['setSelectedSize(size)','setSelectedColor(colName)','setSelectedCustomVariantId(variant.id)','variant.stock <= 0','purchaseUnavailableReason','currentAvailableStock','setActiveImage(img)','handleAddReview(e, selectedProduct.id)','onChange={handleReviewImageChange}','handleCalculateSmartSize','setIsSizeGuideOpen(true)','setIsGiftWrapped(!isGiftWrapped)','setHasVipWarranty(!hasVipWarranty)','formatPrice(currentBasePrice + (isGiftWrapped ? 5 : 0) + (hasVipWarranty ? 15 : 0))','addToCart({']) assert.ok(view.includes(token),token);
 assert.ok(main.indexOf("import './luxury3dDetail.css'")>main.indexOf("import './luxury3dFoundation.css'"));
 assert.match(css,/\[aria-pressed="true"\]/);
 assert.match(css,/:disabled/);
 assert.match(css,/position:relative !important/);
 assert.match(css,/prefers-reduced-motion/);
 assert.doesNotMatch(css,/display\s*:\s*none|visibility\s*:\s*hidden/);
 const postcss=(await import('postcss')).default;
 postcss.parse(css).walkRules(rule=>{for(const selector of rule.selectors) assert.ok(selector.startsWith('[data-gs-storefront-theme="luxury-3d"]'),selector);});
});

test('Luxury account presentation preserves private ownership and existing account actions',async()=>{
 const {readFileSync}=await import('node:fs');
 const app=readFileSync(new URL('../src/App.jsx',import.meta.url),'utf8');
 const css=readFileSync(new URL('../src/luxury3dAccount.css',import.meta.url),'utf8');
 const main=readFileSync(new URL('../src/main.jsx',import.meta.url),'utf8');
 for(const token of ["activeTab === 'profile' && currentUser","currentUser.id===activeCartOwnerRef.current.userId","activeCartOwnerRef.current.userId === currentUser.id","onClick={handleRegisterPasskey}","onClick={handleLogout}","setIsNotificationsOpen(true)","<CustomerPersonalOffers","<CustomerPurchaseStatistics","<CustomerOrderProgress","<CustomerOrderRequest","onClick={() => handleFindSavedProduct(savedProd)}","<AIDigitalWardrobe","getSyncScope={()=>wishlistSyncScopeRef.current}"]) assert.ok(app.includes(token),token);
 assert.ok(main.indexOf("import './luxury3dAccount.css'")>main.indexOf("import './luxury3dFoundation.css'"));
 assert.match(css,/\[data-notification-unread="true"\]/);
 assert.match(css,/prefers-reduced-motion/);
 assert.doesNotMatch(css,/display\s*:\s*none|visibility\s*:\s*hidden/);
 const postcss=(await import('postcss')).default;
 postcss.parse(css).walkRules(rule=>{for(const selector of rule.selectors) assert.ok(selector.startsWith('[data-gs-storefront-theme="luxury-3d"].geostore-shell.geostore-fashion-store'),selector);});
});

test('Luxury responsive layer keeps existing sections and interactive controls accessible',async()=>{
 const {readFileSync}=await import('node:fs');
 const css=readFileSync(new URL('../src/luxury3dResponsive.css',import.meta.url),'utf8');
 const main=readFileSync(new URL('../src/main.jsx',import.meta.url),'utf8');
 const footer=readFileSync(new URL('../src/components/StorefrontFooter.jsx',import.meta.url),'utf8');
 const view=readFileSync(new URL('../src/components/StoreView.jsx',import.meta.url),'utf8');
 assert.ok(main.indexOf("import './luxury3dResponsive.css'")>main.indexOf("import './luxury3dAccount.css'"));
 for(const token of ['onClick={onOpenSupport}','setIsTermsOpen?.(true)',"setActiveTab?.('privacy')",'setIsWarrantyOpen?.(true)'])assert.ok(footer.includes(token),token);
 for(const token of ['onClick={resetCatalogFilters}','value={minPrice}','value={maxPrice}','aria-invalid={hasInvalidPriceRange}','onClick={action}'])assert.ok(view.includes(token),token);
 for(const token of ['max-width:359px','max-width:640px','max-width:1023px','data-gs-storefront-viewport="mobile"','data-gs-storefront-viewport="tablet"','env(safe-area-inset-bottom)','prefers-reduced-motion','overflow-wrap:anywhere'])assert.ok(css.includes(token),token);
 // Allow ONLY the browser's redundant native disclosure marker to be hidden.
 // All real sections, controls, and other content must remain accessible.
 const marker='[data-gs-storefront-theme="luxury-3d"].geostore-fashion-store .geostore-storefront .gs-catalog-controls[data-luxury-compact-filters="true"] .gs-luxury-filter-summary::-webkit-details-marker {display:none;}';
 assert.ok(css.includes(marker),'Native disclosure marker is the sole exception');
 assert.doesNotMatch(css.replace(marker,''),/display\s*:\s*none|visibility\s*:\s*hidden/);
 const postcss=(await import('postcss')).default;
 postcss.parse(css).walkRules(rule=>{for(const selector of rule.selectors)assert.ok(selector.startsWith('[data-gs-storefront-theme="luxury-3d"]'),selector);});
});

test('Luxury reference composition changes only inherited order, never fast or custom order',()=>{
 const original=['hero','banners','flashSale','categories','filters','products'];
 const custom=['categories','hero','filters','products','flashSale','banners'];
 const design={luxury3d2026:true};
 assert.deepEqual(luxuryReferenceSectionOrder(original,design),['hero','filters','categories','products','flashSale','banners']);
 assert.deepEqual(luxuryReferenceSectionOrder(original,{}),original);
 assert.deepEqual(luxuryReferenceSectionOrder(original,design,'fast'),original);
 assert.deepEqual(luxuryReferenceSectionOrder(custom,design),custom);
 assert.deepEqual(original,['hero','banners','flashSale','categories','filters','products']);
});

test('Luxury native disclosure is isolated to phone layout and retains exactly one price and sort form',async()=>{
 const {readFileSync}=await import('node:fs');
 const view=readFileSync(new URL('../src/components/StoreView.jsx',import.meta.url),'utf8');
 for(const token of ["const luxuryCompactFilters = luxuryArtworkEnabled && !campaignPreviewOnly && (visualEditorViewport || shoppingMode !== 'fast') && (visualEditorViewport || liveSectionViewport) === 'mobile'", "mobileFilterSheet ? 'dialog' : (luxuryCompactFilters||ultraCompactFilters) ? 'details' : React.Fragment", 'className="gs-luxury-filter-summary"', 'aria-label={filterLabels[0]}', 'onClick={resetCatalogFilters}'])assert.ok(view.includes(token),token);
 for(const token of ['value={minPrice}','value={maxPrice}','value={sortBy}'])assert.equal(view.split(token).length,2,token);
});
