import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const view=readFileSync(new URL('../src/components/StoreView.jsx',import.meta.url),'utf8');
const css=readFileSync(new URL('../src/luxury3dResponsive.css',import.meta.url),'utf8');
test('product photo failure keeps the selected product and gallery navigation intact',()=>{
 assert.ok(view.includes("setFailedDetailImage('')"));
 assert.ok(view.includes('detailImageUrl && detailImageUrl !== failedDetailImage'));
 assert.ok(view.includes('onError={()=>setFailedDetailImage(detailImageUrl)}'));
 assert.ok(view.includes('gs-product-detail-image-fallback'));
 assert.ok(view.includes('setActiveImage(productGallery['));
});
test('detail UI keeps category display labels and accessible stock state',()=>{
 assert.ok(view.includes('categoryLabelByStorageName(categories,selectedProduct.category)'));
 assert.ok(view.includes('<span role="status" aria-live="polite">{purchaseUnavailableReason'));
 assert.ok(view.includes('if (added !== false) closeProductDetails()'));
 assert.match(css,/gs-product-gallery-thumb\[aria-pressed="true"\]/);
 assert.match(css,/gs-product-gallery-step \{min-width:44px;min-height:44px/);
});
