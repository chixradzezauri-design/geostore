import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('product section navigation keeps all targets and existing mutations',()=>{
 const app=read('src/components/AdminDashboardPro.jsx');
 for(const target of ['geostore-product-form','admin-unified-product-description','admin-unified-product-variants','admin-unified-product-gallery','admin-pro-catalogue-title'])assert.equal(app.split('id="'+target+'"').length,2,target);
 for(const token of ['admin-unified-product-jumps','section?.focus({preventScroll: true})','onSubmit={handleSaveProduct}','onChange={handleImageChange}','handleEditProduct(p)','handleDeleteProduct(p.id)','handleToggleProductPublished(p.id)',"handleQuickUpdateProduct(p.id, 'stock', draft)","handleQuickUpdateProduct(p.id, 'priceGEL', draft)","handleQuickUpdateProduct(p.id, 'purchaseCost', draft)",'setSelectedImages(prev => [prev[idx], ...prev.filter','disabled={Boolean(editingProductId)}'])assert.ok(app.includes(token),token);
});
test('product layout uses actual container width, retains accessible fields and gallery',()=>{
 const css=read('src/adminUnifiedWorkspace.css').split('/* Stage 06 — product workspace.')[1];
 assert.ok(css);
 for(const token of ['@container (min-width: 480px)','@container (min-width: 700px)','@container (min-width: 900px)','@media (max-width: 359px)','admin-product-controls input[type="number"]','admin-workspace-gallery-card:first-child','min-height: 44px'])assert.ok(css.includes(token),token);
 assert.doesNotMatch(css,/overflow:\s*(hidden|clip)/);
});


test('catalogue text follows active design tokens and status labels retain readable bounds',()=>{
 const css=read('src/adminUnifiedWorkspace.css'),video=read('src/adminVideoRedesign.css');
 assert.ok(css.includes('clamp(13px,var(--admin-vd-bodyFontSize-active,14px),18px)'));
 assert.doesNotMatch(video,/\.admin-product-identity h4 \{font-size:14px!important/);
 assert.match(video,/:is\(\[data-admin-pro-publication\],\[data-admin-pro-stock\]\) \{[^}]*font-size:12px!important[^}]*max-inline-size:100%/);
 assert.ok(read('tests/browser/adminWorkspaceSmoke.mjs').includes('catalogue status or field label geometry'));
});


test('catalogue removes legacy dark paint without removing its operational controls',()=>{
 const app=read('src/components/AdminDashboardPro.jsx'),css=read('src/adminUnifiedWorkspace.css');
 for(const cls of ['admin-product-attributes','admin-size-color-stock-editor','admin-product-variants-editor','admin-product-gallery','admin-product-row','admin-category-card','admin-subcategory-card'])assert.ok(app.includes(cls+' min-w-0'),cls);
 assert.ok(css.includes('Catalogue form typography'));
 assert.ok(app.includes('onSubmit={handleSaveProduct}'));
 assert.ok(app.includes('onSubmit={handleAddCategory}'));
});


test('Studio product catalogue removes nested decorative frames and retains editable fields and status semantics',()=>{
 const css=read('src/adminStudioWorkspace.css').split('/* Studio — product catalogue.')[1].split('/* Studio — ')[0];
 const prefix='.admin-dashboard-pro.admin-dashboard-shell[data-admin-video-layout="v1"][data-admin-appearance="studio"] ';
 const selectors=css.split('\n').map(line=>line.trim()).filter(line=>line.startsWith('.'));
 assert.ok(selectors.length>20);
 for(const line of selectors)assert.ok(line.startsWith(prefix),line);
 for(const term of ['.admin-product-identity h4','.admin-product-controls > div','.admin-product-controls input[type="number"]','.admin-video-edit','.admin-product-list-filters'])assert.ok(css.includes(term),term);
 assert.match(css,/\.admin-product-controls > div \{[^}]*border: 0 !important/);
 assert.doesNotMatch(css,/display:\s*none|visibility:\s*hidden|pointer-events\s*:\s*none|overflow\s*:\s*(?:hidden|clip)|word-break:\s*break-all|\[data-admin-pro-stock=|\[data-admin-pro-publication=/);
});

test('video 02 editor shortcuts reach category attributes and conditional stock without hiding inputs',()=>{
 const app=read('src/components/AdminDashboardPro.jsx'), css=read('src/adminStudioWorkspace.css').split('/* Video 02 — editor navigation')[1]?.split('/* Video 03 — sculpted replenishment workspace')[0];
 for(const target of ['admin-unified-product-attributes','admin-unified-size-color-stock']){
  assert.equal(app.split('id="'+target+'"').length,2,target);
  assert.ok(app.includes("['"+target+"',"));
 }
 assert.ok(app.includes('...(('+ 'isClothing || isShoes) ?'));
 for(const token of ['sizeColorStock.length','productVariants.length','handleSizeColorStockChange','handleCustomVariantStockChange','onSubmit={handleSaveProduct}','aria-label="ზომები"','aria-label="ფერები"'])assert.ok(app.includes(token),token);
 assert.ok(css.includes('min-height: 44px'));
 assert.ok(css.includes('repeat(2,minmax(0,1fr))'));
 assert.doesNotMatch(css,/display:\s*none|visibility:\s*hidden|overflow:\s*(hidden|clip)/);
});

test('video 02 quick product updates lock each field, preserve compare-and-set and ignore stale sessions',()=>{
 const app=read('src/components/AdminDashboardPro.jsx');
 const body=app.split('const handleQuickUpdateProduct = async')[1].split('const handleImageChange')[0];
 for(const token of ['!hasProductsPermission || !isCurrentAdminSession(requestSessionVersion)','quickProductInFlight.current.get(busyKey) === requestSessionVersion','p_expected_value: currentValue','p_new_value: val','savedValue !== val','quickProductInFlight.current.delete(busyKey)','setQuickProductNotice','current.variants.length > 0','activeFlashSaleEnd > Date.now()'])assert.ok(body.includes(token),token);
 assert.ok(body.indexOf('quickProductInFlight.current.set(busyKey, requestSessionVersion)')<body.indexOf('await getSupabaseHeaders()'));
 assert.ok(body.indexOf('if (!isCurrentAdminSession(requestSessionVersion)) return;',body.indexOf('await response.json()'))<body.indexOf('setProducts(prev'));
 for(const field of ['priceGEL','purchaseCost','stock'])assert.ok(app.includes("readOnly={quickProductBusy.has('"+field+":' + String(p.id))}"));
 assert.ok(app.includes('quickProductInFlight.current.clear()'));
});

test('video 02 gallery protects saved last photo, session and all live product references',()=>{
 const app=read('src/components/AdminDashboardPro.jsx'),css=read('src/adminStudioWorkspace.css').split('/* Video 02 — layered gallery surfaces')[1];
 for(const token of ['collectReferencedProductImageUrls(productRows);','handleRemoveGalleryPhoto(idx)','editingProductId && selectedImages.length === 1','setSelectedImages(prev => prev.filter','productImageBatchRef.current===batch && isCurrentAdminSession(requestSessionVersion)','aria-busy={productImagesBusy}','data-admin-video02-primary'])assert.ok(app.includes(token),token);
 assert.ok(css.includes('data-admin-video02-primary="true"'));
 assert.doesNotMatch(css,/display:\s*none|visibility:\s*hidden/);
});

test('video 02 product saves lock the editor, guard sessions and preserve images after uncertain dispatch',()=>{
 const app=read('src/components/AdminDashboardPro.jsx');
 const save=app.split('const handleSaveProduct = async')[1].split('const handleExportProducts')[0];
 for(const token of ['productSaveInFlight.current = operation','!hasProductsPermission || !isCurrentAdminSession(requestSessionVersion)','productRowInFlight.current.size || quickProductInFlight.current.size','productSaveDispatched = true','!productSaveCommitted && !productSaveDispatched','if (!currentSession()) return;','productSaveInFlight.current = null','p_size_color_stocks: changedSizeColorStocks','p_custom_variant_stocks: changedCustomVariantStocks'])assert.ok(save.includes(token),token);
 assert.ok(save.indexOf('productSaveInFlight.current = operation')<save.indexOf('await uploadProductImage'));
 assert.ok(app.includes('inert={productSaveBusy ? "" : undefined}'));
 assert.ok(app.includes('setProductSaveNotice(null)'));
 for(const name of ['handleDeleteProduct','handleToggleProductPublished']){
  const body=app.split('const '+name+' = async')[1].split('\n  };')[0];
  assert.ok(body.includes('productRowInFlight.current.set(key, operation)'));
  assert.ok(body.includes('!isCurrentAdminSession(requestSessionVersion)'));
 }
});

test('video 02 final studio polish remains local to product workspace and preserves focus and motion preferences',()=>{
 const css=read('src/adminStudioWorkspace.css').split('/* Video 02 — final tactile polish')[1].split('/* Video 03 — sculpted replenishment workspace')[0];
 assert.ok(css);
 const scope='.admin-dashboard-pro.admin-dashboard-shell[data-admin-video-layout="v1"][data-admin-appearance="studio"] .admin-products-panel';
 for(const line of css.split('\n').map(s=>s.trim()).filter(s=>s.startsWith('.')))assert.ok(line.startsWith(scope),line);
 for(const token of ['min-height: 44px','font-size: 16px','outline: 2px solid #08765b','prefers-reduced-motion: reduce','box-shadow: inset'])assert.ok(css.includes(token),token);
 assert.doesNotMatch(css,/display:\s*none|visibility:\s*hidden|overflow:\s*(?:hidden|clip)|pointer-events:\s*none/);
 assert.ok(read('tests/browser/adminWorkspaceSmoke.mjs').includes('product editor fields and 3D surfaces stay readable and bounded'));
});
