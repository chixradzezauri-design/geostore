import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import postcss from 'postcss';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const css=read('src/adminUnifiedWorkspace.css').split('/* Flash PRO stage 2')[1];
test('Flash PRO stage 2 styles remain scoped to admin pricing',()=>{
 const root=postcss.parse('/* Flash PRO stage 2'+css);
 root.walkRules(rule=>{
  for(const selector of rule.selectors)assert.ok(selector.startsWith('.admin-dashboard-pro.admin-dashboard-shell[data-admin-video-layout="v1"] .admin-discounts-panel'),selector);
 });
 assert.match(css,/\[data-gs-flash-pricing\]/);
 assert.doesNotMatch(css,/\.gs-visual-preview-content/);
});
test('Flash pricing layout responds to available panel width and respects reduced motion',()=>{
 for(const width of [680,420,289])assert.ok(css.includes('@container promo-workspace (max-width: '+width+'px)'));
 assert.match(css,/minmax\(0,1fr\)/);
 assert.match(css,/min-height: 44px/);
 assert.match(css,/prefers-reduced-motion:no-preference/);
 assert.match(css,/button:not\(:disabled\)/);
});
test('Flash depth targets actual pricing, schedule and price review markup',()=>{
 const dashboard=read('src/components/AdminDashboardPro.jsx');
 const preview=read('src/components/AdminFlashPricePreview.jsx');
 const schedule=read('src/components/AdminFlashSchedule.jsx');
 for(const name of ['data-gs-flash-pricing','admin-flash-sale-form','admin-flash-sale-fields','admin-flash-sale-submit'])assert.ok(dashboard.includes(name));
 for(const name of ['admin-unified-flash-metrics','admin-unified-flash-price-pair'])assert.ok(preview.includes(name));
 for(const name of ['gs-admin-flash-history-metrics','gs-admin-flash-schedule-summary'])assert.ok(schedule.includes(name));
 assert.ok(dashboard.includes('onSubmit={handleApplyFlashSale}'));
});
