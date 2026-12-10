import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('shared feedback preserves error precedence and image fallback is display-only and keyed by source',()=>{
 const app=read('src/components/AdminDashboardPro.jsx');
 for(const term of ['<AdminThumbnailImage key={src} src={src}','src={failed ? ADMIN_THUMBNAIL_FALLBACK : src}','onError={failed ? undefined : () => setFailed(true)}','data:image/svg+xml,','supportTicketsLoading ? "loading" : supportTicketsError ? "error"','crmLoading ? "loading" : crmError ? "error"','data-admin-pro-feedback="loading"><span aria-hidden="true" className="admin-pro-loading-indicator" />მარაგის ისტორია იტვირთება…','onClick={() => void fetchTickets()}','onClick={() => void fetchAdminCustomers()}','setAdminVisualReloadKey(value => value + 1)'])assert.ok(app.includes(term),term);
 const sharedPhotoPreview=app.slice(app.indexOf('function CategoryStudioPhotoPreview('),app.indexOf('const SUPABASE_URL'));
 assert.equal((app.match(/<AdminThumbnail data-admin-pro-/g)||[]).length,7);
 assert.equal((app.match(/<CategoryStudioPhotoPreview /g)||[]).length,4);
 assert.equal((app.match(/<CategoryStudioPhotoPreview productPhoto /g)||[]).length,1);
 assert.ok(sharedPhotoPreview.includes('<AdminThumbnail data-admin-pro-category-photo={productPhoto?undefined:"true"} data-admin-pro-product-photo-preview={productPhoto?"true":undefined} src={activeSource}'));
 assert.ok(app.includes('onApply={result=>handleGalleryPhotoCopy(activeGalleryIndex,activeGallerySource,result)}'));
 assert.ok(app.includes('onUndo={handleUndoGalleryPhoto}'));
 assert.match(sharedPhotoPreview,/dataset\.adminProImageFallback==='true'/);
 const css=read('src/adminVideoRedesign.css').split('/* Admin PRO 14')[1];assert.ok(css);
 for(const term of ['[data-admin-pro-feedback="error"]','[data-admin-pro-image-fallback="true"]',':focus-visible','prefers-reduced-motion: reduce'])assert.ok(css.includes(term),term);
 const lum=h=>h.match(/../g).map(x=>parseInt(x,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((sum,v,i)=>sum+v*[.2126,.7152,.0722][i],0);
 const pairs=[...css.matchAll(/--feedback-bg:#([0-9a-f]{6});--feedback-fg:#([0-9a-f]{6})/g)];assert.equal(pairs.length,2);for(const [,bg,fg] of pairs)assert.ok((lum(bg)+.05)/(lum(fg)+.05)>=4.5);
});

test('category photo export is bounded, confirmed, and reversible without altering server callbacks',()=>{
 const app=read('src/components/AdminDashboardPro.jsx');
 const preview=app.slice(app.indexOf('function CategoryStudioPhotoPreview('),app.indexOf('const SUPABASE_URL'));
 for(const term of ["dataHeader[1].toLowerCase()!=='gif'",'info.width*info.height>20_000_000','Math.min(1,edge/Math.max(width,height))',"canvas.toDataURL('image/webp',quality/100)",'!isValidImageDataUrl(result,MAX_PRODUCT_IMAGE_BYTES)','if(!window.confirm(', 'onApply(result)', 'canvas.width=0;canvas.height=0'])assert.ok(preview.includes(term),term);
 assert.ok(preview.indexOf('if(!window.confirm(')<preview.indexOf('onApply(result)'));
 assert.doesNotMatch(preview,/fetch\(|supabase\.|localStorage/);
 const copy=app.slice(app.indexOf('const applyCategoryPhotoCopy='),app.indexOf('const [categoryPhotoPending'));
 assert.match(copy,/categoryPhotoPendingRef\.current\[slot\]\|\|storefrontDraftBusy\|\|storefrontPublishBusy/);
 assert.match(copy,/backup\.after!==source/);
 assert.match(copy,/setEditCatImage\(backup\.before\)/);
 assert.match(copy,/setNewCatImage\(backup\.before\)/);
});
