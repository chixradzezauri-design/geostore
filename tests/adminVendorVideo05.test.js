import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('video 05 supply command navigation remains owner scoped and uses actual mounted headings',()=>{
 const app=read('src/components/AdminDashboardPro.jsx'),supplier=read('src/components/AdminSupplierWorkspace.jsx'),purchase=read('src/components/AdminPurchaseWorkspace.jsx');
 assert.ok(app.includes("isOwner && visibleAdminTab === 'vendors' && <nav"));
 for(const [code,id] of [[app,'admin-video05-local-title'],[supplier,'admin-supplier-workspace-title'],[purchase,'admin-purchase-title']])assert.ok(code.includes('id="'+id+'" tabIndex={-1}'));
 assert.ok(app.includes("section.scrollIntoView({block:'start',behavior:'auto'})"));
 assert.ok(supplier.includes('ready&&<div className="admin-video05-supplier-counts"'));
 assert.ok(supplier.includes('aria-pressed={filter===key}'));
 assert.ok(supplier.includes("setSearch('');setFilter('all')"));
 assert.ok(purchase.includes('history.total===0'));
});
test('video 05 sculpted supply style is studio scoped and keeps controls accessible',()=>{
 const css=read('src/adminStudioWorkspace.css').split('/* Video 05 stage 1')[1];
 const prefix='.admin-dashboard-pro.admin-dashboard-shell[data-admin-video-layout="v1"][data-admin-appearance="studio"] .admin-vendors-panel';
 for(const line of css.split('\n').map(x=>x.trim()).filter(x=>x.startsWith('.')))assert.ok(line.startsWith(prefix),line);
 assert.ok(css.includes(prefix+' :is([data-supplier-state],[data-purchase-state])'));
 assert.ok(!css.includes('[data-supplier-state],[data-purchase-state] {'));
 for(const token of ['admin-video05-supply-art','admin-video05-supplier-counts','data-admin-pro-supply-metric','min-height:44px','font-size:16px','prefers-reduced-motion:reduce'])assert.ok(css.includes(token),token);
});

test('supplier directory uses verified row view and revision-bound edits without clearing unrelated draft',()=>{
 const app=read('src/components/AdminSupplierWorkspace.jsx');
 for(const token of ['supplierDirectoryView(rows,{search,filter,sort,page})','directory.total','directory.pages','row.revision===editing.revision','editHeadingRef.current?.scrollIntoView','if(hasDraft&&!window.confirm','!editCurrent||unchanged','if(acknowledged&&clearDraft)','{clearDraft:true}','api.update(row,{commission:row.commission,is_active:!row.is_active})','width:row.commission'])assert.ok(app.includes(token),token);
});

test('smart purchase preserves exact draft math, supplier eligibility and confirmations',()=>{
 const app=read('src/components/AdminPurchaseWorkspace.jsx');
 for(const token of ['purchaseDraftOptions(eligible,lines,i,catalogQuery)','purchaseDraftPreview(lines,eligible)','formatPurchaseTetri(valid?draftTetri:null)','purchaseDraftHasInput(lines)&&!window.confirm','lines:clean','if(!ready||!valid)return','className="admin-pro-native-control-boundary"','setCatalogQuery(\'\')'])assert.ok(app.includes(token),token);
});

test('payment display preserves verification and only fills an amount field, not a transaction',()=>{
 const pay=read('src/components/AdminPurchasePayments.jsx'),balance=read('src/components/AdminSupplierBalance.jsx');
 for(const token of ['verified&&<>','!duplicateReference&&!exceedsBalance','setAmount(fullAmount)','if(valid)onRecord(payment)','if(correctionValid)onCorrect(target,reason.trim())','setSnapshot(null);setPhase(\'loading\');setRetry'])assert.ok(pay.includes(token),token);
 assert.ok(balance.includes('verified&&<>'));
 assert.ok(balance.includes('<SupplierPaymentProgress snapshot={snapshot}/>'));
});

test('purchase history remains a bounded read-only view and does not modify receiving guards',()=>{
 const app=read('src/components/AdminPurchaseWorkspace.jsx');
 for(const token of ['purchaseHistoryView(phase===\'ready\'?orders:[]','history.total===0','history.rows.map','history.counts[key]','history.pages>1','aria-pressed={selected===o.id}','<PurchaseReceiptProgress lines={currentOrder.admin_purchase_lines}','receive(currentOrder,l)','qty>line.quantity-line.received_quantity','purchaseOperationConfirmed(op,exact)','if(!current())return;'])assert.ok(app.includes(token),token);
});

test('local and server import review keep distinct sources and explicit confirmation',()=>{
 const app=read('src/components/AdminDashboardPro.jsx'),supplier=read('src/components/AdminSupplierWorkspace.jsx');
 for(const token of ['localVendorDirectory(vendorsList','localVendorView.rows.map','localVendorView.duplicates','handleDeleteVendor(v.id)','onSubmit={handleAddVendor}','if (!isOwner || typeof setVendorsList'])assert.ok(app.includes(token),token);
 for(const token of ['importReviewView(plan,importFilter,importSearch,importPage)','importReview.rows.map','importOne(item)','plan?.candidates.some','void run(\'saving\',api=>api.create(candidate))','ადგილობრივი ჩანაწერი უცვლელი დარჩება'])assert.ok(supplier.includes(token),token);
});

test('video 05 responsive design depends on actual supply workspace and checks isolated devices',()=>{
 const css=read('src/adminStudioWorkspace.css').split('/* Video 05 stage 7')[1];
 const smoke=read('tests/browser/adminWorkspaceSmoke.mjs');
 for(const token of ['@container supply-pro (min-width: 360px)','@container supply-pro (min-width: 620px)','@container supply-pro (min-width: 980px)','min-height:44px','overflow-wrap:anywhere','prefers-reduced-motion'])assert.ok(css.includes(token),token);
 assert.doesNotMatch(css,/display:\s*none|visibility:\s*hidden|overflow:\s*(hidden|clip)/);
 for(const token of ['video 05 vendor workspace geometry and native controls','Zero verified balance has no fabricated ratio','Vendor jump focuses the actual local heading','320, 360, 390, 430, 768, 1024, 1440, 1920'])assert.ok(smoke.includes(token),token);
});

test('narrow supplier directory prevents the WebKit intrinsic select overflow without clipping',()=>{
 const css=read('src/adminStudioWorkspace.css').split('/* Video 05 stage 8')[1];
 assert.ok(css.includes('@container supply-pro (max-width: 459px)'));
 assert.ok(css.includes('grid-template-columns:minmax(0,1fr) !important'));
 assert.ok(css.includes('max-width:100% !important'));
 assert.doesNotMatch(css,/overflow:\s*(hidden|clip)|display:\s*none/);
 assert.ok(read('tests/browser/adminWorkspaceSmoke.mjs').includes('supplier directory internal overflow'));
});
