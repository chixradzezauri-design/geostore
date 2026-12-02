import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('video 04 finance depth is scoped to Studio analytics and retains verified data guards',()=>{
 const css=read('src/adminStudioWorkspace.css').split('/* Video 04 stage 1')[1]?.split('/* Video 05 stage 1')[0];
 const app=read('src/components/AdminDashboardPro.jsx');
 const prefix='.admin-dashboard-pro.admin-dashboard-shell[data-admin-video-layout="v1"][data-admin-appearance="studio"] .admin-analytics';
 assert.ok(css);
 for(const line of css.split('\n').map(s=>s.trim()).filter(s=>s.startsWith('.')))assert.ok(line.startsWith(prefix),line);
 for(const token of ['data-admin-unified-net="loss"','data-admin-unified-net="pending"','data-finance-bar-positive="false"','admin-finance-trend-value','min-height:44px','prefers-reduced-motion'])assert.ok(css.includes(token),token);
 assert.ok(app.includes('disabled={expenseExportBusy || !verifiedFinanceSnapshot || expensesLoading || Boolean(expenseMutationBusy)}'));
 assert.ok(app.includes('!ordersVerifiedForReports ? <p className="text-amber-200 text-xs py-4">'));
 assert.ok(app.includes('point.revenue.toFixed(2)'));
 assert.ok(app.includes('Math.max(0, Math.min(100, (point.revenue / salesTrendMaxRevenue) * 100))'));
 assert.ok(app.includes('data-finance-bar-positive={height > 0 ? "true" : "false"}'));
 assert.doesNotMatch(css,/display:\s*none|visibility:\s*hidden|pointer-events:\s*none/);
});

test('business relief comparisons remain inside the verified reports and preserve forecast caveats',()=>{
 const app=read('src/components/AdminDashboardPro.jsx'),css=read('src/adminStudioWorkspace.css');
 for(const token of ['financeVisualWidths([current,previous])','financeVisualWidths([values.low,values.baseline,values.high])','financeVisualShare(businessCampaigns.couponShare)','businessForecast.status===\'ready\'','businessCustomers.status!==\'ready\'','businessCampaigns.status!==\'ready\'','verified: isOwner && ordersVerifiedForReports','არ წარმოადგენს სტატისტიკურ სანდოობის ინტერვალს'])assert.ok(app.includes(token),token);
 for(const token of ['admin-finance-relief-track','data-finance-change="down"','admin-finance-share-grid'])assert.ok(css.includes(token),token);
});

test('finance stock filters only display existing positions and retain a separate zero count',()=>{
 const app=read('src/components/AdminDashboardPro.jsx'),css=read('src/adminStudioWorkspace.css');
 for(const token of ['filterFinanceStockGroups(lowStockGroups,financeStockQuery,financeStockFilter)','aria-pressed={financeStockFilter===key}','filteredFinanceStockGroups.map','financeStockCounts.low','financeStockCounts.out','data-finance-stock-position'])assert.ok(app.includes(token),token);
 for(const token of ['admin-finance-stock-segments','admin-finance-stock-search','admin-finance-stock-list','data-finance-stock-status="out"'])assert.ok(css.includes(token),token);
});

test('finance breakdowns and profitability preserve amounts, verification and unknown cost states',()=>{
 const app=read('src/components/AdminDashboardPro.jsx'),css=read('src/adminStudioWorkspace.css');
 for(const token of ['financeBreakdownShares(incomeSources.map(source=>source.amount))','financeBreakdownShares(expenseBreakdown.map(expense=>expense.amount))','incomeSourceShares[index].toFixed(1)','expenseCategoryShares[index].toFixed(1)','item.grossProfit !== null && financeVisualShare(item.margin)!==null','item.unknownCostItems','item.estimatedCostItems','orders.slice(0, 5)','data-admin-order-status={getOrderStatusFilterKey(o.status)}'])assert.ok(app.includes(token),token);
 for(const token of ['admin-finance-breakdown-share','data-finance-profit-state="loss"','data-finance-profit-state="unknown"','admin-finance-recent-order','admin-finance-order-id'])assert.ok(css.includes(token),token);
});

test('finance periods use Georgian calendar and CSV cannot finish on a changed report',()=>{
 const app=read('src/components/AdminDashboardPro.jsx');
 for(const token of ['financialPeriodContains(value, analyticsPeriod, businessReportingDay)','financialTrendBucket(getFinancialOrderEventDate(order, true), useDailyTrend)','[orders, expenses, products, analyticsPeriod, businessReportingDay]','aiFinanceSnapshotRef.current.analyticsPeriod === analyticsPeriod','aiFinanceSnapshotRef.current.financialOverview === financialOverview','aiFinanceSnapshotRef.current.expensesVerifiedForReports','გრაფიკზე ნაჩვენები ბრუნვა','undatedDeliveredOrders','hiddenTrendBuckets'])assert.ok(app.includes(token),token);
});

test('finance responsive depth uses workspace width and browser geometry checks',()=>{
 const css=read('src/adminStudioWorkspace.css'),browser=read('tests/browser/adminWorkspaceSmoke.mjs');
 for(const token of ['container-name:finance-pro','@container finance-pro (min-width: 340px)','@container finance-pro (min-width: 850px)','min-inline-size:0 !important','prefers-reduced-motion:reduce'])assert.ok(css.includes(token),token);
 for(const token of ['finance panel outside workspace','finance control geometry','finance ratio exceeds track','fixture-no-match-finance-2026'])assert.ok(browser.includes(token),token);
});
