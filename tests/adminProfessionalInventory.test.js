import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('PRO inventory keeps verified recommendation and revision safeguards',()=>{
 const app=read('src/components/AdminDashboardPro.jsx');
 for(const term of ['data-admin-pro-inventory-summary="history"','data-admin-pro-inventory-summary="planning"','data-admin-pro-inventory-table','data-admin-pro-inventory-delta','data-admin-pro-replenishment-status','!replenishmentSummaryVerified ? "pending"','calculateReplenishmentDraftPreview(position.stock, thresholdValue, targetValue)','saveInventoryReplenishmentSetting(position)','recoverInventoryReplenishmentConflict(position.key)','expectedUpdatedAt','fetchInventoryMovements(inventoryMovementCursor, true)','!hasProductsPermission || hasConflict'])assert.ok(app.includes(term),term);
 const css=read('src/adminVideoRedesign.css').split('/* Admin PRO 07')[1];
 assert.ok(css.includes('overflow-x:auto;overscroll-behavior-inline:contain'));
 const lum=h=>{const a=h.match(/../g).map(x=>parseInt(x,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return a[0]*.2126+a[1]*.7152+a[2]*.0722};
 const pairs=[...css.matchAll(/--admin-stock-bg:#([0-9a-f]{6});--admin-stock-fg:#([0-9a-f]{6})/g)];
 assert.equal(pairs.length,4);
 for(const [,bg,fg] of pairs){const a=[lum(bg),lum(fg)].sort((x,y)=>y-x);assert.ok((a[0]+.05)/(a[1]+.05)>=4.5)}
});

test('video 03 planning-only tactile redesign keeps server safeguards and accessible controls',()=>{
 const app=read('src/components/AdminDashboardPro.jsx');
 const css=read('src/adminStudioWorkspace.css').split('/* Video 03 — sculpted replenishment workspace')[1]?.split('/* Video 04 stage 1')[0];
 assert.ok(css);
 const prefix='.admin-dashboard-pro.admin-dashboard-shell[data-admin-video-layout="v1"][data-admin-appearance="studio"] [data-admin-inventory-view="planning"]';
 for(const line of css.split('\n').map(s=>s.trim()).filter(s=>s.startsWith('.')))assert.ok(line.startsWith(prefix),line);
 for(const token of ['admin-video03-heading','admin-video03-search','admin-video03-list','admin-video03-pagination','admin-video03-note-warning','min-height: 44px','font-size: 16px','box-shadow: inset','prefers-reduced-motion'])assert.ok(css.includes(token),token);
 for(const token of ['saveInventoryReplenishmentSetting(position)','recoverInventoryReplenishmentConflict(position.key)','expectedUpdatedAt','replenishmentSummaryVerified','inputMode="numeric"'])assert.ok(app.includes(token),token);
 assert.doesNotMatch(css,/display:\s*none|visibility:\s*hidden|pointer-events:\s*none|overflow:\s*(hidden|clip)/);
});

test('video 03 compact planning cards keep snapshot and editable fields together in reading order',()=>{
 const app=read('src/components/AdminDashboardPro.jsx');
 const card=app.split('<article key={position.key} className="admin-replenishment-row')[1].split('</article>')[0];
 const stock=card.indexOf('data-admin-video03-metric="stock"'), recommended=card.indexOf('data-admin-replenishment-metric="recommended"'), threshold=card.indexOf('htmlFor={\x60replenishment-threshold-'), target=card.indexOf('htmlFor={\x60replenishment-target-');
 assert.ok(stock>=0 && stock<recommended && recommended<threshold && threshold<target);
 assert.equal(card.split('type="number" disabled={!replenishmentSettingsReady || Boolean(replenishmentSavingKey) || replenishmentLoading}').length-1,2);
 assert.ok(app.includes('სისტემა მარაგს ავტომატურად არ ცვლის'));
});

test('video 03 summary filters toggle the existing filter without changing stock or draft values',()=>{
 const app=read('src/components/AdminDashboardPro.jsx');
 const body=app.split('const toggleReplenishmentSummaryFilter = filter => {')[1].split('const totalReplenishmentPages')[0];
 assert.ok(body.includes("filter !== 'low' || !replenishmentSummaryVerified"));
 assert.ok(body.includes("current === filter ? 'all' : filter"));
 assert.ok(body.includes('setReplenishmentPage(1)'));
 assert.doesNotMatch(body,/fetch\(|setProducts\(|setReplenishmentDrafts\(/);
 for(const token of ['aria-pressed={replenishmentStockFilter === \'low\'}','aria-pressed={replenishmentStockFilter === \'out\'}','disabled={!replenishmentSummaryVerified}','ყველა პოზიციის ჯამი'])assert.ok(app.includes(token),token);
});

test('video 03 sort controls use saved data only and retain filter reset',()=>{
 const app=read('src/components/AdminDashboardPro.jsx');
 for(const token of ['sortInventoryReplenishmentPlan(filterInventoryReplenishmentPlan','id="admin-video03-sort"','setReplenishmentSort(\'priority\')','disabled={!replenishmentSummaryVerified}','replenishmentSort, replenishmentSummaryVerified'])assert.ok(app.includes(token),token);
});

test('video 03 coverage stays read-only and hides unverified or conflicted projections',()=>{
 const app=read('src/components/AdminDashboardPro.jsx'), css=read('src/adminStudioWorkspace.css');
 for(const token of ['calculateReplenishmentCoverage(position.stock, thresholdValue, targetValue, replenishmentSummaryVerified && !hasConflict)','role="meter"','aria-valuemax={coverage.target}','aria-valuenow={coverage.filled}','coverage.fillWidth','coverage.thresholdWidth','replenishmentSummaryVerified && !hasConflict ? (draftPreview.valid','წინასწარი გამოთვლა'])assert.ok(app.includes(token),token);
 for(const token of ['admin-video03-coverage-track','admin-video03-coverage-fill','admin-video03-coverage-threshold'])assert.ok(css.includes(token),token);
});

test('video 03 save and manual refresh use synchronous guards and acknowledge only verified saves',()=>{
 const app=read('src/components/AdminDashboardPro.jsx');
 const save=app.split('const saveInventoryReplenishmentSetting = async')[1].split('const fetchInventoryMovements = async')[0];
 const refresh=app.split('const refreshInventoryReplenishmentFromToolbar = () => {')[1].split('const recoverInventoryReplenishmentConflict')[0];
 assert.match(refresh,/replenishmentReadBusyRef\.current \|\| replenishmentSavingRef\.current \|\| replenishmentRecoveryRef\.current/);
 assert.match(save,/replenishmentReadBusyRef\.current \|\| replenishmentRecoveryRef\.current \|\| replenishmentConflictKeys\[position\.key\]/);
 assert.ok(save.indexOf('validateReplenishmentSaveResponse')<save.indexOf('if (refreshed) setReplenishmentSavedKey(position.key)'));
 assert.ok(app.includes('hasConflict || !draftPreview.valid} aria-busy={replenishmentSavingKey === position.key}'));
 assert.ok(app.includes('replenishmentSavedKey === position.key && !hasUnsavedChanges && !hasConflict && replenishmentSummaryVerified'));
});
