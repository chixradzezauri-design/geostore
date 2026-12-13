import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { stage49FixtureProductRows } from './stage46PurchaseScenarios.mjs';
import { collectAdminVisualBaseline } from './adminVisualBaseline.mjs';

const backend = 'https://xmtnszxtnfxnrojionoa.supabase.co';
// The application uses an exact owner-ID check. This is an intercepted
// synthetic user response only, not a credential or a live session.
const owner = {
  id: '1060de3d-d28a-45f8-9a64-5e0368cffc4b', email: 'owner-fixture@workspace.test',
  aud: 'authenticated', role: 'authenticated',
  app_metadata: { role: 'admin', provider: 'email', providers: ['email'] },
  user_metadata: { name: 'Workspace fixture' }, created_at: '2026-11-24T00:00:00Z'
};
const accessToken = 'isolated-workspace-fixture';
const modules = {
  command: '.admin-command-center', analytics: '.admin-analytics', calculator: '.admin-profit-calculator',
  expenses: '.admin-expenses', ai_analyst: '.admin-ai-analyst', orders: '.admin-orders-panel',
  products: '.admin-products-panel', inventory: '[aria-labelledby="admin-inventory-title"]',
  replenishment: '[aria-labelledby="admin-replenishment-title"]', categories: '.admin-category-manager',
  vendors: '.admin-vendors-panel', users: '.admin-crm-panel', support: '.admin-support-panel',
  messages: '#admin-workspace-legacy-search', broadcasts: '.admin-broadcasts-panel',
  discounts: '.admin-discounts-panel', coupons: '.admin-coupons-panel', banners: '.admin-banners',
  visual_editor: '.gs-storefront-visual-editor', admin_visual_editor: '.admin-visual-editor-panel',
  staff: '.admin-staff', logs: '.admin-audit-logs-panel', settings: '.admin-settings-panel'
};

export const ADMIN_AUDIT_WIDTHS = Object.freeze([320, 360, 390, 430, 768, 1024, 1440, 1920]);
export async function runAdminWorkspaceSmoke(browser, host, { widths = [390, 1440], auditWidths = ADMIN_AUDIT_WIDTHS, layoutOnly = false } = {}) {
  const engine = browser.browserType().name();
  const layoutFailures = [];
  // Only this fully intercepted synthetic workspace may produce visual evidence.
  const captureDir=process.env.ADMIN_VISUAL_CAPTURE_DIR;
  if(captureDir)await mkdir(captureDir,{recursive:true});
  const capture=async(page,tab,width)=>{
    if(!captureDir)return;
    try{
      await page.evaluate(()=>window.scrollTo(0,0));
      await page.screenshot({path:join(captureDir,engine+'-'+width+'-'+tab+'.png'),fullPage:width!==768&&width!==1024,animations:'disabled',timeout:10000});
    }catch(error){console.warn('ADMIN_VISUAL_CAPTURE_UNAVAILABLE '+engine+' '+width+' '+tab+' '+error.name);}
  };
  for (const width of widths) {
    const context = await browser.newContext({ serviceWorkers: 'block', viewport: { width, height: 850 }, reducedMotion: 'reduce' });
    const errors = [];
    const writes = [];
    const staffFixtures = [
      {id:'10000000-0000-4000-8000-000000000001',email:'operator-fixture@workspace.test',display_name:'ტესტური ოპერატორი',role:'operator',permissions:{products:false,orders:true,analytics:false,expenses:false,crm:false,support:true,settings:false},is_active:true,auth_confirmed:true,auth_account_missing:false},
      {id:'10000000-0000-4000-8000-000000000002',email:'finance-fixture@workspace.test',display_name:'ტესტური ფინანსისტი',role:'finance',permissions:{products:false,orders:false,analytics:true,expenses:true,crm:false,support:false,settings:false},is_active:false,auth_confirmed:true,auth_account_missing:false},
      {id:'10000000-0000-4000-8000-000000000003',email:'pending-fixture@workspace.test',display_name:'ტესტური მოწვევა',role:'product_manager',permissions:{products:true,orders:false,analytics:false,expenses:false,crm:false,support:false,settings:false},is_active:true,auth_confirmed:false,auth_account_missing:false}
    ];
    try {
      // Intercept the complete backend, including realtime. No real account,
      // database records, emails, payments or writes are used in this test.
      await context.route(backend + '/**', async route => {
        const req = route.request(), url = new URL(req.url()), path = url.pathname, method = req.method();
        const respond = (data, status = 200) => route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(data) });
        if (path === '/auth/v1/token' && method === 'POST' && url.searchParams.get('grant_type') === 'password') {
          const payload = req.postDataJSON() || {};
          if (payload.email !== owner.email || payload.password !== 'fixture-only-password') return respond({ message: 'Invalid fixture login' }, 400);
          return respond({ access_token: accessToken, refresh_token: 'isolated-fixture-refresh', token_type: 'bearer',
            expires_in: 3600, expires_at: Math.floor(Date.now() / 1000) + 3600, user: owner });
        }
        if (path === '/auth/v1/user' && method === 'GET') {
          return req.headers().authorization === 'Bearer ' + accessToken ? respond(owner) : respond({ message: 'Unauthenticated fixture' }, 401);
        }
        if (path === '/auth/v1/logout' && method === 'POST') return route.fulfill({ status: 204 });
        if (path === '/rest/v1/admin_suppliers' && method === 'GET') return respond([{id:'00000000-0000-4000-8000-000000000001',name:'Fixture supplier',commission:5,is_active:true,revision:1,updated_at:'2026-11-24T12:00:00Z'}]);
        if (path === '/rest/v1/products' && method === 'GET') return respond(stage49FixtureProductRows);
        if (path === '/rest/v1/rpc/admin_list_inventory_movements' && method === 'POST') return respond({
          items: [{id:1, product_name:'ტესტური პროდუქტი', variant_name:'სტანდარტული ვარიანტი', before_quantity:2, after_quantity:1, quantity_delta:-1, reason:'manual_adjustment', occurred_at:'2026-11-24T12:00:00Z'}],
          has_more: false
        });
        if (path === '/rest/v1/rpc/admin_list_products' && method === 'POST') return respond(stage49FixtureProductRows);
        if (path === '/rest/v1/support_tickets' && method === 'GET') return respond([{id:'42', subject:'ტესტური მოთხოვნა', message:'ტესტური შეტყობინება', status:'ღია', customer_name:'Fixture', email:'support@workspace.test'}]);
        if (path === '/rest/v1/store_delivery_fees' && method === 'GET') return respond([{region:'tbilisi',fee_gel:0},{region:'bigCities',fee_gel:10},{region:'other',fee_gel:15}]);
        if (path === '/rest/v1/rpc/get_admin_panel_visual_design_state' && method === 'POST') return respond({ design: null, updated_at: null });
        if (path === '/rest/v1/rpc/has_staff_permission' && method === 'POST') return respond(true);
        // Explicit read-only RPC fixtures. No save/check/consent mutation is allowlisted.
        if (method === 'POST' && ['/rest/v1/rpc/admin_read_supplier_balance','/rest/v1/rpc/admin_marketing_segments','/rest/v1/rpc/admin_read_marketing_campaigns','/rest/v1/rpc/admin_read_marketing_templates'].includes(path)) {
          if (req.headers().authorization !== 'Bearer '+accessToken) return respond({message:'Owner required'},403);
          const body=req.postDataJSON()||{};
          if(path.endsWith('/admin_read_supplier_balance')&&Object.keys(body).length===1&&body.p_supplier===null)return respond({supplier_id:null,purchase_count:'0',received_tetri:'0',paid_tetri:'0',balance_tetri:'0'});
          if(path.endsWith('/admin_marketing_segments')&&Object.keys(body).length===0)return respond({as_of:'2026-11-24T12:00:00Z',timezone:'Asia/Tbilisi',new_days:30,inactive_days:90,segments:Object.fromEntries(['all','vip','new','no_purchase','one_purchase','repeat','inactive'].map(k=>[k,{accounts:'0',consent_candidates:'0'}]))});
          if(path.endsWith('/admin_read_marketing_campaigns')&&Object.keys(body).length===1&&body.p_id===null)return respond({total:'0',campaigns:[],delivery_enabled:false});
          if(path.endsWith('/admin_read_marketing_templates')&&Object.keys(body).length===1&&body.p_id===null)return respond({total:'0',templates:[]});
          return respond({message:'Unexpected read scope'},400);
        }
        // Verified STABLE read-only RPC: the POST transport does not mutate orders.
        if (path === '/rest/v1/rpc/admin_order_ledger_page' && method === 'POST') return respond([]);
        if (path === '/functions/v1/manage-admin-staff' && method === 'POST' && req.postDataJSON()?.action === 'list') return respond({ staff: staffFixtures });
        if (method === 'GET' || (method === 'POST' && /^\/rest\/v1\/rpc\/(?:get_|list_|admin_list_|admin_order_image_refs_page$)/.test(path))) return respond([]);
        writes.push(method + ' ' + path);
        return respond({ message: 'Workspace fixture: mutation blocked' }, 403);
      });
      await context.routeWebSocket('wss://xmtnszxtnfxnrojionoa.supabase.co/**', socket => socket.close());
      await context.addInitScript(() => localStorage.setItem('geostore_lang', 'ka'));
      const page = await context.newPage();
      page.on('pageerror', error => errors.push(String(error.message || error)));
      const moduleRequests=new Set();
      page.on('request',request=>{
        const file=new URL(request.url()).pathname.split('/').pop();
        if(file&&/^(AdminPanelVisualEditor|AdminSupplierWorkspace|AdminPurchaseWorkspace|AdminMarketingSegments)-[\w-]+\.js$/.test(file))moduleRequests.add(file.split('-')[0]);
      });
      await page.goto(host, { waitUntil: 'domcontentloaded', timeout: 30000 });
      await page.locator('.geostore-storefront').waitFor({state:'visible'});
      const adminCss=await page.locator('meta[name="gs-admin-css-slot"]').getAttribute('content');
      assert.ok(adminCss?.includes('/assets/admin-core-'));
      assert.equal(await page.locator('link[data-gs-admin-core]').count(),0,'Admin CSS must not load for the anonymous storefront');
      await page.locator('.gs-menu-toggle').click();
      await page.locator('.gs-menu-login').click();
      const auth = page.locator('.gs-commerce-dialog--account');
      await auth.locator('#geostore-auth-email').fill(owner.email);
      await auth.locator('#geostore-auth-password').fill('fixture-only-password');
      await auth.locator('form button[type="submit"]').click();
      const shell = page.locator('.admin-dashboard-shell');
      await shell.waitFor({ state: 'visible', timeout: 20000 });
      assert.equal(await page.locator('link[data-gs-admin-core]').count(),1,'Admin CSS loads once on entry');
      assert.equal(await shell.evaluate(node=>getComputedStyle(node.closest('.geostore-shell')).backgroundColor),'rgb(240, 241, 242)','Studio canvas continues across the outer workspace');
      assert.ok(await page.locator('link[data-gs-admin-core]').evaluate(node=>Boolean(node.sheet)&&node.nextElementSibling?.getAttribute('name')==='gs-admin-css-slot'),'Loaded stylesheet stays in original cascade slot');
      assert.equal(moduleRequests.size,0,'Dedicated admin modules must not load on the initial command center');
      const picker = page.locator('#geostore-admin-mobile-section');
      const phoneNav=shell.locator('.admin-reference-mobile-nav');
      if(width<768){
        await phoneNav.waitFor({state:'visible'});
        assert.deepEqual(await phoneNav.locator('button').evaluateAll(nodes=>nodes.map(n=>n.dataset.mobileModule)),['command','orders','products','more']);
        await phoneNav.locator('[data-mobile-module="products"]').click();
        await page.waitForFunction(()=>document.querySelector('#geostore-admin-mobile-section')?.value==='products');
        await phoneNav.locator('[data-mobile-module="command"]').click();
        await page.waitForFunction(()=>document.querySelector('#geostore-admin-mobile-section')?.value==='command');
        await phoneNav.getByRole('button',{name:'მეტი განყოფილება'}).click();
        assert.ok(await picker.evaluate(node=>node===document.activeElement),'More focuses the full native module picker');
      }else assert.equal(await phoneNav.count(),0,'Phone dock absent on desktop');

      const visualBaseline=[];
      const matrix=[];
      assert.equal(await shell.locator('.admin-pro-brand h3').textContent(),'GEOSTORE Admin PRO');
      assert.ok(await shell.locator('.admin-reference-brand-sub').isVisible(),'Reference two-line brand remains readable');
      const emeraldSearch=shell.getByRole('searchbox',{name:'მოდულების ძებნა',exact:true});
      await emeraldSearch.fill('fixture-no-match-emerald');
      assert.equal(await shell.locator('.admin-emerald-search-results button').count(),0);
      await emeraldSearch.fill('შეკვეთები');
      assert.equal(await shell.locator('.admin-emerald-search-results button').count(),1);
      await emeraldSearch.press('Escape');
      assert.equal(await emeraldSearch.inputValue(),'');
      const toolbarPaint=await shell.locator('.admin-emerald-toolbar').evaluate(node=>{
        const style=getComputedStyle(node),actions=node.querySelector('.admin-emerald-toolbar-actions');
        const buttons=[...actions.querySelectorAll(':scope > button')].map(el=>el.getBoundingClientRect());
        const profile=actions.querySelector('.admin-emerald-profile').getBoundingClientRect(), bounds=node.getBoundingClientRect();
        return {background:style.backgroundImage,actions:buttons.map(r=>({top:r.top,width:r.width,height:r.height,left:r.left,right:r.right})),profile:{top:profile.top,left:profile.left,right:profile.right},bounds:{left:bounds.left,right:bounds.right}};
      });
      assert.ok(toolbarPaint.background.includes('rgb(255, 255, 255)'),'Emerald toolbar retains light gradient');
      assert.ok(toolbarPaint.actions.every(r=>r.height>=43.5&&r.width>=43.5&&r.left>=toolbarPaint.bounds.left-2&&r.right<=toolbarPaint.bounds.right+2),'Toolbar touch targets remain bounded');
      if(width===390){
        assert.equal(toolbarPaint.actions.length,2,'Both owner shortcuts remain available');
        assert.ok(Math.abs(toolbarPaint.actions[0].top-toolbarPaint.actions[1].top)<2,'Emerald phone quick actions share a compact row');
        assert.ok(Math.abs(toolbarPaint.actions[0].top-toolbarPaint.profile.top)<2,'Phone profile shares quick action row');
      }
      for (const [tab, selector] of Object.entries(modules)) {
        // Desktop and phone use the real exposed navigation controls.
        if (await picker.isVisible()) await picker.selectOption(tab);
        else {
          const label = (await picker.locator('option[value="' + tab + '"]').textContent()).trim();
          await shell.locator('[data-admin-visual-nav-item="true"]').filter({
            has: page.getByText(label, { exact: true })
          }).click();
        }
        try {
          await shell.locator(selector).first().waitFor({ state: 'visible', timeout: 20000 });
          await page.waitForFunction(expected => document.querySelector('#geostore-admin-mobile-section')?.value === expected, tab, { timeout: 5000 });
        } catch (error) {
          const selected = await picker.inputValue().catch(() => 'unavailable');
          throw new Error(width + 'px: expected module ' + tab + ', active ' + selected + ', errors: ' + errors.join('; ') + '; ' + error.message);
        }
        assert.deepEqual(errors, [], width + 'px ' + tab + ': uncaught browser error');
        const titleIcon=shell.locator('[data-admin-title-module-icon]');
        assert.equal(await titleIcon.getAttribute('data-admin-title-module-icon'),tab,'Page icon follows the authorized active module');
        assert.ok(await titleIcon.isVisible(),'Page icon is visible');
        if(width<1024){
          const moduleIcon=shell.locator('[data-admin-mobile-module-icon]');
          assert.equal(await moduleIcon.getAttribute('data-admin-mobile-module-icon'),tab,'Mobile icon matches the selected module');
          assert.ok(await moduleIcon.isVisible(),'Mobile selected module icon is visible');
        }
        if(tab==='staff'){
          await shell.locator('[data-admin-pro-staff-card]').first().waitFor({state:'visible'});
          assert.equal(await shell.locator('[data-admin-pro-staff-card]').count(),3,'Populated synthetic staff directory');
          for(const [key,count] of [['all','3'],['active','1'],['auth','1'],['inactive','1']]){
            assert.equal(await shell.locator('[data-staff-kpi="'+key+'"] strong').textContent(),count,'Staff KPI reflects fixture '+key);
          }
        }
        // Capture the untouched module before any fixture edits or interactions.
        visualBaseline.push(await collectAdminVisualBaseline(shell,tab));
        if(width===390 || width===1440)await capture(page,tab,width);
        assert.equal(await shell.locator('.admin-pro-header-actions').count(), ['categories','banners','settings','visual_editor','discounts'].includes(tab) ? 1 : 0);
        if (['command','expenses'].includes(tab)) {
          const heading = shell.locator(tab === 'command' ? '#admin-reference-operations-label' : '#admin-expense-add-title');
          const ink = await heading.evaluate(node => getComputedStyle(node).webkitTextFillColor);
          assert.equal(ink, 'rgb(21, 34, 41)', 'Workspace headings use the active foreground on light cards');
        }
        if (tab === 'visual_editor' && width === 390) {
          const narrowEditorControls=await shell.locator('.gs-visual-editor-controls').evaluate(root=>[...root.querySelectorAll('button')].filter(node=>{
            const rect=node.getBoundingClientRect();
            return rect.width>0&&rect.height>0&&!node.closest('[hidden],[aria-hidden="true"],.sr-only,.gs-visual-preview-frame,.gs-character-preview,.geostore-fashion-store')&&(rect.width<43.5||rect.height<43.5);
          }).length);
          assert.equal(narrowEditorControls,0,'Visible editor buttons retain 44px touch targets');
        }
        if (tab === 'orders' && width < 480) {
          const statusPicker = shell.getByLabel('შეკვეთის სტატუსი', { exact: true });
          await statusPicker.selectOption('დასრულებული');
          const activeFilter = shell.locator('.admin-order-status-filters button[aria-pressed="true"]');
          assert.equal(await activeFilter.textContent().then(text => text.trim()), 'დასრულებული');
          assert.equal(await activeFilter.isVisible(), false, 'Phone shows a single status control');
          await statusPicker.selectOption('ყველა');
        }
        if (tab === 'inventory') {
          const region = shell.locator('.admin-inventory-table-scroll');
          await region.locator('tbody tr').first().waitFor();
          const geometry = await region.evaluate(node => ({
            scrollWidth: node.scrollWidth,
            clientWidth: node.clientWidth,
            reasonWidth: node.querySelector('tbody td:nth-child(5)').getBoundingClientRect().width
          }));
          assert.ok(geometry.reasonWidth >= 120, 'Inventory reason stays readable');
          if (width < 768) assert.ok(geometry.scrollWidth > geometry.clientWidth, 'Inventory scrolls inside the table region');
        }
        const activeNav=shell.locator('[data-admin-visual-nav-item="true"][aria-current="page"]');
        assert.equal(await activeNav.count(),1,'Exactly one active authorized navigation item');
        assert.ok((await shell.locator('.admin-pro-section-context').textContent())?.trim(),'Active group context is visible');
        if(tab==='vendors'){
          await shell.locator('.admin-supplier-workspace [data-supplier-state="ready"]').waitFor({state:'visible'});
          await shell.locator('.admin-purchase-workspace [data-purchase-state="ready"]').waitFor({state:'visible'});
          await shell.locator('.admin-video05-payment-center [data-admin-pro-supply-metric="balance_tetri"]').waitFor({state:'visible'});
        }
        // Reuse the same intercepted session, no extra deploy or login per width.
        // Resize before mutating any local fixture UI and restore the entry width.
        if (width === widths[0]) {
          for (const targetWidth of auditWidths) {
            await page.setViewportSize({ width: targetWidth, height: 850 });
            await page.waitForFunction(expected => window.innerWidth === expected, targetWidth, { polling: 50, timeout: 5000 });
            if (targetWidth < 640 && ['staff','vendors'].includes(tab)) {
              const fields = shell.locator(tab === 'staff' ? '.admin-staff-existing-form .admin-pro-native-control-boundary' : '.admin-purchase-workspace .admin-pro-native-control-boundary');
              assert.equal(await fields.count(),tab === 'staff' ? 1 : 3,'Native field boundaries preserve every existing field');
              for (const field of await fields.all()) {
                const bounds = await field.evaluate(node => {
                  const control = node.querySelector('select,input');
                  const a = node.getBoundingClientRect(), b = control.getBoundingClientRect();
                  return {visible:a.width > 0 && a.height > 0 && b.width > 0 && b.height > 0,fits:b.left >= a.left-2 && b.right <= a.right+2,tag:control.tagName};
                });
                assert.ok(bounds.visible && bounds.fits, engine+' '+tab+' '+targetWidth+': native '+bounds.tag+' stays in its visible field');
              }
            }
            // Stage 15: verify geometry and touch targets of the new workspace controls.
            const newControlIssues = await shell.evaluate(root => {
              const controls = root.querySelectorAll('[data-admin-sidebar="true"] > .admin-video-logout, #geostore-admin-mobile-section, .admin-pro-header-actions > button, .admin-unified-editor-jumps > button, .admin-unified-product-jumps > button');
              const bounds = root.getBoundingClientRect();
              return [...controls].flatMap(node => {
                const rect = node.getBoundingClientRect(), style = getComputedStyle(node);
                if (!rect.width || !rect.height || style.visibility !== 'visible' || node.closest('[hidden],[aria-hidden="true"]')) return [];
                return rect.left < bounds.left - 2 || rect.right > bounds.right + 2 || rect.height < 43.5 ? [{tag:node.tagName, className:typeof node.className==='string'?node.className.slice(0,120):'',width:Math.round(rect.width),height:Math.round(rect.height)}] : [];
              });
            });
            if (tab === 'categories' && targetWidth === 320) {
              const buttons = shell.locator('.admin-category-card .admin-video-category-actions').first().locator('button');
              const positions = await buttons.evaluateAll(nodes => nodes.map(node => node.getBoundingClientRect().toJSON()));
              assert.equal(positions.length, 4);
              assert.ok(positions.every(box => box.width >= 43.5 && box.height >= 43.5 && Math.abs(box.top - positions[0].top) < 2), 'Four category actions fit on one row when each has a 44px touch target');
            }
            if (tab === 'support' && targetWidth < 640) {
              const form= shell.locator('.admin-support-reply-form').first();
              await form.waitFor();
              const basis=await form.locator('textarea').evaluate(el=>getComputedStyle(el).flexBasis);
              assert.equal(basis,'auto','Mobile reply composer does not inherit desktop vertical flex basis');
            }
            if (tab === 'support' && targetWidth === 320) {
              const ticket = shell.locator('.admin-support-ticket').first();
              await ticket.waitFor();
              const layout = await ticket.evaluate(node => {
                const [open, working, resolved] = [...node.querySelectorAll('.admin-support-status-actions > button')].map(button => button.getBoundingClientRect());
                const form = node.querySelector('.admin-support-reply-form');
                const send = form.querySelector('button').getBoundingClientRect();
                return open.top === working.top && resolved.top > open.top && send.height >= 44 && Math.abs(send.width - form.querySelector('textarea').getBoundingClientRect().width) <= 2;
              });
              assert.ok(layout, 'Narrow support ticket keeps status actions aligned and reply easy to tap');
            }
            if (['settings','visual_editor','admin_visual_editor'].includes(tab)) {
              const editorIssues=await shell.evaluate((root,module)=>{
                const scope=root.querySelector(module==='settings'?'.admin-settings-panel':module==='visual_editor'?'.gs-storefront-visual-editor':'.admin-visual-editor-panel');
                if(!scope)return ['editor or settings missing'];
                const issues=[];
                const selector=module==='settings'?'.admin-delivery-fee-fields > div,.admin-global-settings-form > div':module==='visual_editor'?'[data-admin-unified-editor-actions],.gs-visual-editor-preview-column > .admin-unified-preview-toolbar [data-admin-pro-editor-devices]':'.admin-unified-editor-header > div:last-child,.admin-unified-editor-jumps';
                for(const group of scope.querySelectorAll(selector)){
                  const outer=group.getBoundingClientRect();
                  if(!outer.height)continue;
                  for(const control of group.querySelectorAll('button,input,select,textarea')){
                    const rect=control.getBoundingClientRect();
                    if(rect.height>0&&(rect.left<outer.left-2||rect.right>outer.right+2))issues.push('editor control outside its group');
                  }
                }
                if(module==='visual_editor'){
                  const bars=[...scope.querySelectorAll(':scope > [data-admin-unified-editor-actions]')].filter(el=>el.getClientRects().length);
                  if(bars.length!==1)issues.push('duplicate or missing save/publish bar');
                  if(bars.length===1&&bars[0].querySelectorAll('button').length!==2)issues.push('save/publish action missing');
                }
                return issues;
              },tab);
              assert.deepEqual(editorIssues,[],engine+' '+targetWidth+'px: editor tools remain bounded and publication actions unique');
              if(tab==='settings'){
                const smallLabels=await shell.evaluate(root=>[...root.querySelectorAll('.admin-settings-panel .gs-character-admin label:not(:where(.gs-character-preview *))')].filter(el=>{const r=el.getBoundingClientRect();return r.width&&r.height&&!el.closest('[hidden],[aria-hidden="true"],.sr-only')&&parseFloat(getComputedStyle(el).fontSize)<12;}).length);
                assert.equal(smallLabels,0,engine+' '+targetWidth+'px: character settings labels stay readable');
              }
              if(tab==='visual_editor'||tab==='admin_visual_editor'){
                const colorIssues=await shell.evaluate((root,module)=>{
                  const selector=module==='visual_editor'?'.gs-visual-editor-controls input[type="color"]':'.admin-visual-editor-panel > .admin-studio-group input[type="color"]';
                  const issues=[];
                  for(const el of root.querySelectorAll(selector)){
                    const rect=el.getBoundingClientRect();
                    if(!rect.width||!rect.height)continue;
                    if(rect.width<43.5||rect.height<43.5)issues.push('editor color target too small');
                    const label=el.closest('label');
                    if(label){const outer=label.getBoundingClientRect();if(rect.left<outer.left-2||rect.right>outer.right+2)issues.push('editor color target outside label');}
                  }
                  return issues;
                },tab);
                assert.deepEqual(colorIssues,[],engine+' '+targetWidth+'px: editor color controls remain usable');
              }
            }
            if (['discounts','coupons','banners','users'].includes(tab)) {
              const promoIssues=await shell.evaluate((root,module)=>{
                const scope=root.querySelector(module==='discounts'?'.admin-discounts-panel':module==='coupons'?'.admin-coupons-panel':module==='banners'?'.admin-banners':'.admin-marketing-segments');
                if(!scope)return module==='users'?[]:['promotion module missing'];
                const issues=[];
                const groups=scope.querySelectorAll(module==='discounts'?'.admin-flash-sale-fields,.admin-unified-flash-price-row':module==='coupons'?'.admin-coupon-form,.admin-coupon-card':module==='banners'?'.admin-banner-fields,.admin-unified-banner-actions,.admin-banner-card > div:first-child':'[data-admin-segment-card]');
                for(const group of groups){
                  const outer=group.getBoundingClientRect();
                  if(!outer.height)continue;
                  for(const el of group.querySelectorAll('input,select,button,:scope > div,:scope > p,:scope > label,:scope > [data-admin-pro-banner-image]')){
                    const rect=el.getBoundingClientRect();
                    if(rect.height>0&&(rect.left<outer.left-2||rect.right>outer.right+2))issues.push('promotion element outside group');
                  }
                }
                return issues;
              },tab);
              assert.deepEqual(promoIssues,[],engine+' '+targetWidth+'px: promotion controls stay within their regions');
              if(tab==='banners'){
                const bannerIssues=await shell.evaluate(root=>{
                  const scope=root.querySelector('[data-banner-studio-pro="true"]');
                  if(!scope)return ['banner studio missing'];
                  const issues=[];
                  for(const selector of ['.admin-banner-publication-status','.admin-banner-form','.admin-banner-editor-preview','.admin-banner-upload','.admin-banner-directory-controls','.admin-banner-directory-metrics']){
                    if(!scope.querySelector(selector))issues.push('missing '+selector);
                  }
                  for(const group of scope.querySelectorAll('.admin-banner-form,.admin-banner-upload,.admin-banner-editor-preview,.admin-banner-directory-controls,.admin-banner-directory-metrics,.admin-banner-card,.admin-unified-banner-actions')){
                    const outer=group.getBoundingClientRect();
                    if(!outer.width||!outer.height)continue;
                    for(const el of group.querySelectorAll('button,input,select,:scope > label,:scope > img,:scope > div')){
                      const rect=el.getBoundingClientRect();
                      if(!rect.width||!rect.height)continue;
                      if(rect.left<outer.left-2||rect.right>outer.right+2)issues.push('banner control outside '+group.className);
                      if(el.matches('button,input,select')&&rect.height<43.5)issues.push('banner touch target too small');
                    }
                  }
                  for(const el of scope.querySelectorAll('.admin-banner-directory-metrics span,.admin-banner-position,.admin-banner-publication-status p')){
                    const rect=el.getBoundingClientRect();
                    if(rect.width&&rect.height&&parseFloat(getComputedStyle(el).fontSize)<12)issues.push('banner caption too small');
                  }
                  return issues;
                });
                assert.deepEqual(bannerIssues,[],engine+' '+targetWidth+'px: banner studio geometry and touch targets');
              }
              if(tab==='discounts'){
                const captionIssues=await shell.evaluate(root=>{
                  const issues=[];
                  for(const el of root.querySelectorAll('.admin-unified-flash-price-pair > span,.admin-unified-flash-price-pair > small,.gs-admin-flash-schedule-status,.admin-unified-flash-metrics > div > span')){
                    const rect=el.getBoundingClientRect();
                    if(!rect.width||!rect.height)continue;
                    const style=getComputedStyle(el),outer=el.parentElement.getBoundingClientRect();
                    if(parseFloat(style.fontSize)<12||rect.left<outer.left-2||rect.right>outer.right+2)issues.push('promotion caption bounds');
                    if(el.matches('.admin-unified-flash-price-pair > span:nth-child(2)')){
                      const risk=el.closest('[data-admin-flash-price-risk]')?.dataset.adminFlashPriceRisk;
                      const expected=risk==='increase'?'rgb(117, 67, 0)':'rgb(20, 89, 74)';
                      if(style.color!==expected)issues.push('promotion price contrast pair');
                    }
                  }
                  return issues;
                });
                assert.deepEqual(captionIssues,[],engine+' '+targetWidth+'px: promotion price and status captions remain readable');
              }
            }
            if (['support','messages','broadcasts'].includes(tab)) {
              const communicationIssues=await shell.evaluate((root,module)=>{
                const scope=root.querySelector(module==='broadcasts'?'.admin-broadcasts-panel':'.admin-support-panel');
                const issues=[];
                const groups=scope.querySelectorAll(module==='broadcasts'?'.admin-unified-broadcast-form':module==='messages'?'.admin-workspace-support-filters,.admin-legacy-message-card':'.admin-support-ticket-meta,.admin-support-ticket-controls,.admin-support-reply-form');
                for(const group of groups){
                  const outer=group.getBoundingClientRect();
                  for(const el of group.querySelectorAll('button,input,select,textarea,:scope > span')){
                    const rect=el.getBoundingClientRect();
                    if(rect.height>0&&(rect.left<outer.left-2||rect.right>outer.right+2))issues.push('communication element outside group');
                  }
                }
                for(const el of scope.querySelectorAll('[data-admin-pro-ticket-status],[data-admin-pro-thread-role] > div > span')){
                  const rect=el.getBoundingClientRect();
                  if(rect.width&&rect.height&&parseFloat(getComputedStyle(el).fontSize)<12)issues.push('support status or thread caption too small');
                }
                if(module==='support'&&!scope.querySelector('.admin-support-reply-form'))issues.push('support composer missing');
                if(module==='broadcasts'&&!scope.querySelector('[data-admin-pro-delivery-disabled]'))issues.push('delivery limitation missing');
                return issues;
              },tab);
              assert.deepEqual(communicationIssues,[],engine+' '+targetWidth+'px: communication regions stay bounded');
            }
            if (tab === 'staff' || tab === 'users') {
              const identityIssues=await shell.evaluate((root,module)=>{
                const scope=root.querySelector(module==='staff'?'.admin-staff':'.admin-crm-panel');
                const issues=[];
                const groups=scope.querySelectorAll(module==='staff'?'.admin-staff-permission-grid > label,.admin-staff-create-fields,.admin-unified-staff-actions':'.admin-workspace-crm-filters,.admin-crm-user-actions,.admin-crm-edit-panel');
                for(const group of groups){
                  const outer=group.getBoundingClientRect();
                  for(const el of group.querySelectorAll('input,select,button')){
                    const rect=el.getBoundingClientRect();
                    if(!rect.height)continue;
                    const checkbox=el.matches('input[type="checkbox"]');
                    if(rect.left<outer.left-2||rect.right>outer.right+2||(!checkbox&&rect.height<43.5))issues.push('account control outside its group');
                    if(checkbox&&(rect.width<16||outer.height<43.5))issues.push('permission touch area too small');
                  }
                }
                return issues;
              },tab);
              assert.deepEqual(identityIssues,[],engine+' '+targetWidth+'px: staff and CRM controls remain bounded');
              const statusIssues=await shell.evaluate(root=>Array.from(root.querySelectorAll('[data-admin-pro-crm-badge],.admin-unified-staff-auth')).filter(el=>{const rect=el.getBoundingClientRect();return rect.width&&rect.height&&parseFloat(getComputedStyle(el).fontSize)<12;}).length);
              assert.equal(statusIssues,0,engine+' '+targetWidth+'px: account status captions remain readable');
            }
            if (['analytics','calculator','expenses'].includes(tab)) {
              const financeIssues=await shell.evaluate((root,module)=>{
                const scope=root.querySelector(module==='analytics'?'.admin-analytics':module==='calculator'?'.admin-profit-calculator':'.admin-expenses');
                const issues=[];
                const fits=(inner,outer)=>inner.left>=outer.left-2&&inner.right<=outer.right+2;
                if(module==='analytics'){
                  const cards=[...scope.querySelectorAll('[data-admin-pro-finance-kpi]')];
                  if(cards.length!==8)issues.push('financial KPI missing');
                  for(const card of cards){
                    const outer=card.getBoundingClientRect();
                    for(const el of card.querySelectorAll(':scope > p,:scope > span'))if(!fits(el.getBoundingClientRect(),outer))issues.push('KPI content outside card');
                    const caption=card.querySelector('p:first-child');
                    if(caption&&parseFloat(getComputedStyle(caption).fontSize)<12)issues.push('financial KPI caption too small');
                  }
                  for(const panel of scope.querySelectorAll('.admin-finance-trend-panel,.admin-business-comparison,.admin-finance-stock-panel,.admin-finance-stock-stats,.admin-finance-sources-panel,.admin-finance-expenses-panel,.admin-finance-products-panel,.admin-finance-vendors-panel,.admin-finance-recent-orders')){
                    const outer=panel.getBoundingClientRect();
                    if(!fits(outer,scope.getBoundingClientRect()))issues.push('finance panel outside workspace');
                    for(const control of panel.querySelectorAll('button,select,input,summary')){
                      const rect=control.getBoundingClientRect();
                      if(rect.height>0&&(!fits(rect,outer)||rect.height<43.5))issues.push('finance control geometry');
                    }
                    for(const row of panel.querySelectorAll('.admin-finance-breakdown-row,.admin-profitability-row,.admin-finance-recent-order,.admin-finance-stock-segments,.admin-finance-stock-search')){
                      if(!fits(row.getBoundingClientRect(),outer))issues.push('finance detail outside panel');
                    }
                    for(const track of panel.querySelectorAll('.admin-finance-relief-track')){
                      const fill=track.firstElementChild;
                      if(fill&&fill.getBoundingClientRect().width>track.getBoundingClientRect().width+1)issues.push('finance ratio exceeds track');
                    }
                  }
                  const scroll=scope.querySelector('.admin-analytics-trend-scroll');
                  if(scroll){
                    if(getComputedStyle(scroll).overflowX!=='auto')issues.push('finance chart scroll lost');
                    for(const item of scroll.querySelectorAll('[role="listitem"]')){
                      const rect=item.getBoundingClientRect();
                      if(rect.width>0&&rect.width<55.5)issues.push('finance chart column too narrow');
                      const value=item.querySelector('.admin-finance-trend-value');
                      const label=item.querySelector('.admin-finance-trend-label');
                      const bar=item.querySelector('[data-admin-pro-finance-bar]');
                      if(!value||!label||!bar||!value.textContent.includes('₾'))issues.push('finance chart exact value missing');
                      if(value&&!fits(value.getBoundingClientRect(),rect))issues.push('finance chart value outside column');
                      if(bar?.dataset.financeBarPositive==='false'&&bar.getBoundingClientRect().height>0.5)issues.push('finance zero value must not have a visible bar');
                    }
                  }
                }else{
                  for(const el of scope.querySelectorAll('#admin-expense-description-help,#admin-expense-amount-help,#admin-calculator-units-help'))if(el.getBoundingClientRect().width>0&&parseFloat(getComputedStyle(el).fontSize)<12)issues.push('financial form help too small');
                  const groups=scope.querySelectorAll(module==='calculator'?'.admin-calculator-field-grid > div,.admin-calculator-results > div':'.admin-expense-field');
                  for(const group of groups){
                    const outer=group.getBoundingClientRect();
                    for(const el of group.querySelectorAll('input,select,:scope > span,:scope > b')){
                      const inner=el.getBoundingClientRect();
                      if(inner.height>0&&!fits(inner,outer))issues.push('financial field outside its group');
                    }
                  }
                }
                return issues;
              },tab);
              assert.deepEqual(financeIssues,[],engine+' '+targetWidth+'px: financial content stays within its own region');
            }
            if (['inventory','replenishment','vendors'].includes(tab)) {
              const supplyIssues=await shell.evaluate((root, module) => {
                const scope=root.querySelector(module==='vendors'?'.admin-vendors-panel':module==='inventory'?'[data-admin-inventory-view="history"]':'[data-admin-inventory-view="planning"]');
                const issues=[];
                if(module==='inventory'){
                  const region=scope.querySelector('.admin-inventory-table-scroll');
                  const box=region.getBoundingClientRect(), panel=scope.getBoundingClientRect();
                  if(box.left<panel.left-2||box.right>panel.right+2||getComputedStyle(region).overflowX!=='auto')issues.push('inventory table escapes scroll region');
                }else{
                  const groups=scope.querySelectorAll(module==='vendors'?'.admin-unified-purchase-line,.admin-unified-supplier-form':'.admin-replenishment-row');
                  if(module==='vendors'&&!scope.querySelector('.admin-unified-purchase-line'))issues.push('purchase line missing');
                  for(const group of groups){
                    const outer=group.getBoundingClientRect();
                    const fields=[...group.querySelectorAll('input:not([type="hidden"]),select,button')].filter(n=>n.getBoundingClientRect().height>0);
                    for(const el of fields){const rect=el.getBoundingClientRect();if(rect.left<outer.left-2||rect.right>outer.right+2||rect.height<43.5)issues.push('supply field geometry');}
                  }
                }
                return issues;
              },tab);
              assert.deepEqual(supplyIssues,[],engine+' '+targetWidth+'px: inventory and supply controls stay inside their regions');
              if(tab==='vendors'){
                const issues=await shell.locator('.admin-vendors-panel').evaluate(scope=>{
                  const issues=[],outer=scope.getBoundingClientRect();
                  for(const panel of scope.querySelectorAll('.admin-video05-command,.admin-supplier-workspace,.admin-purchase-workspace,.admin-video05-payment-center,.admin-video05-history,.admin-video05-import-center,.admin-local-vendor-entry-panel,.admin-local-vendor-list-panel')){
                    const r=panel.getBoundingClientRect();
                    if(r.width<1||r.left<outer.left-2||r.right>outer.right+2)issues.push('panel bounds '+panel.className);
                  }
                  for(const node of scope.querySelectorAll('button,input,select,textarea')){
                    const r=node.getBoundingClientRect(),style=getComputedStyle(node);
                    if(!r.width||!r.height||style.visibility!=='visible')continue;
                    if(r.left<outer.left-2||r.right>outer.right+2||r.height<43.5)issues.push('control bounds '+(node.getAttribute('aria-label')||node.textContent.trim().slice(0,50)||node.tagName));
                    if((node.tagName==='INPUT'||node.tagName==='SELECT')&&innerWidth<640&&parseFloat(style.fontSize)<15.5)issues.push('mobile native font '+(node.getAttribute('aria-label')||node.tagName));
                  }
                  for(const node of scope.querySelectorAll('.admin-video05-supplier-counts button,.admin-video05-history-counts button,.admin-video05-import-counts button,.admin-video05-local-tag,.admin-video05-nav button')){
                    if(parseFloat(getComputedStyle(node).fontSize)<12)issues.push('vendor label size');
                  }
                  const directory=scope.querySelector('.admin-video05-directory-controls');
                  if(directory){
                    if(directory.scrollWidth>directory.clientWidth+2)issues.push('supplier directory internal overflow');
                    for(const label of directory.querySelectorAll('label')){
                      if(label.scrollWidth>label.clientWidth+2)issues.push('supplier directory label internal overflow');
                    }
                    if(scope.clientWidth<460&&getComputedStyle(directory).gridTemplateColumns.trim().split(/\s+/).length!==1)issues.push('supplier directory must stack at narrow workspace widths');
                  }
                  for(const node of scope.querySelectorAll('.admin-supplier-card,[data-admin-pro-supply-metric]')){
                    const s=getComputedStyle(node);
                    if(parseFloat(s.borderTopLeftRadius)<10||s.boxShadow==='none')issues.push('vendor metric depth');
                  }
                  return issues;
                });
                assert.deepEqual(issues,[],engine+' '+targetWidth+'px: video 05 vendor workspace geometry and native controls');
              }
              if(tab==='replenishment'){
                const issues=await shell.evaluate(root=>{
                  const result=[];
                  for(const card of root.querySelectorAll('[data-admin-inventory-view="planning"] .admin-replenishment-row')){
                    const stock=card.querySelector('[data-admin-video03-metric="stock"]'),recommendation=card.querySelector('[data-admin-replenishment-metric="recommended"]'),fields=[...card.querySelectorAll('input[type="number"]')];
                    if(!stock||!recommendation||fields.length!==2){result.push('missing planning controls');continue;}
                    if(!(stock.compareDocumentPosition(recommendation)&4)||!(recommendation.compareDocumentPosition(fields[0])&4))result.push('planning reading order');
                    const style=getComputedStyle(card);
                    if(parseFloat(style.borderTopLeftRadius)<12||style.boxShadow==='none')result.push('planning card depth');
                    if(innerWidth>=360&&innerWidth<=430){
                      const a=stock.getBoundingClientRect(),b=recommendation.getBoundingClientRect(),c=fields[0].getBoundingClientRect(),d=fields[1].getBoundingClientRect();
                      if(Math.abs(a.top-b.top)>2||Math.abs(c.bottom-d.bottom)>2)result.push('planning phone pairing');
                    }
                  }
                  return result;
                });
                assert.deepEqual(issues,[],engine+' '+targetWidth+'px: planning stock snapshots and editable controls stay paired');
              }

              if(tab==='inventory'||tab==='replenishment'){
                const labelIssues=await shell.evaluate((root,module)=>{
                  const area=root.querySelector('[data-admin-inventory-view="'+(module==='inventory'?'history':'planning')+'"]');
                  const issues=[];
                  for(const el of area.querySelectorAll('[data-admin-pro-inventory-summary] > div > p,[data-admin-pro-replenishment-status]')){
                    const box=el.getBoundingClientRect(), parent=el.parentElement.getBoundingClientRect();
                    if(box.width&&box.height&&(parseFloat(getComputedStyle(el).fontSize)<12||box.left<parent.left-2||box.right>parent.right+2))issues.push('inventory caption or status bounds');
                  }
                  return issues;
                },tab);
                assert.deepEqual(labelIssues,[],engine+' '+targetWidth+'px '+tab+': stock captions remain readable and bounded');
              }
            }
            if (tab === 'orders') {
              const filterIssues = await shell.locator('.admin-orders-toolbar').evaluate(toolbar => {
                const bounds=toolbar.getBoundingClientRect();
                const controls=[...toolbar.querySelectorAll('input,select,button')].filter(el=>el.getClientRects().length);
                const issues=[];
                for(const el of controls){const rect=el.getBoundingClientRect();if(rect.left<bounds.left-2||rect.right>bounds.right+2||rect.height<43.5)issues.push('order filter control geometry');}
                const picker=toolbar.querySelector('.admin-order-status-picker');
                const rail=toolbar.querySelector('.admin-order-status-filters');
                if(Boolean(picker.getClientRects().length)===Boolean(rail.getClientRects().length))issues.push('duplicate or missing order status control');
                return issues;
              });
              assert.deepEqual(filterIssues,[],engine+' '+targetWidth+'px: order filters fit without duplicate controls');
              if(targetWidth===390 || targetWidth===1440){
                const paint=await shell.locator('.admin-orders-panel').evaluate(node=>{const s=getComputedStyle(node);return {radius:parseFloat(s.borderTopLeftRadius),shadow:s.boxShadow};});
                assert.ok(paint.radius>=14,'Emerald order workspace radius');
                assert.notEqual(paint.shadow,'none','Emerald order workspace depth');
              }
            }
            if (tab === 'products' || tab === 'categories') {
              if(tab==='products'){
                const order=await shell.locator('.admin-products-panel').evaluate(node=>({catalogue:node.firstElementChild?.querySelector('.admin-products-list')!==null,editor:node.lastElementChild?.classList.contains('admin-unified-product-editor')}));
                assert.deepEqual(order,{catalogue:true,editor:true},'Reference catalogue precedes full editor in reading and focus order');
                const categoryTabs=shell.locator('.admin-reference-category-tabs');
                assert.ok(await categoryTabs.isVisible(),'Quick category filters visible');
                assert.ok(await shell.locator('.admin-reference-add-product').isVisible(),'Add product shortcut retained');
                const editorIssues=await shell.locator('.admin-product-form').evaluate(form=>{
                  const bounds=form.getBoundingClientRect(),issues=[];
                  for(const node of form.querySelectorAll('input[type="text"],input[type="number"],select,textarea,button')){
                    const rect=node.getBoundingClientRect();
                    if(!rect.width||!rect.height)continue;
                    if(rect.height<43.5||rect.left<bounds.left-2||rect.right>bounds.right+2)issues.push('editor control geometry: '+(node.id||node.getAttribute('aria-label')||node.tagName));
                    if(node.matches('input,select,textarea')&&window.innerWidth<=639&&parseFloat(getComputedStyle(node).fontSize)<16)issues.push('mobile editor input font');
                  }
                  const sections=form.querySelectorAll('.admin-product-attributes,.admin-product-variants-editor,.admin-product-gallery,.admin-workspace-product-content');
                  for(const section of sections){
                    const style=getComputedStyle(section);
                    if(style.boxShadow==='none'||parseFloat(style.borderTopLeftRadius)<10)issues.push('editor surface depth');
                  }
                  return issues;
                });
                assert.deepEqual(editorIssues,[],engine+' '+targetWidth+'px: product editor fields and 3D surfaces stay readable and bounded');
                if(targetWidth===768){
                  const row=shell.locator('.admin-product-row').first();
                  const layout=await row.evaluate(el=>{const a=el.querySelector('.admin-product-identity').getBoundingClientRect(),b=el.querySelector('.admin-product-controls').getBoundingClientRect();return {paired:a.right<=b.left+2,columns:getComputedStyle(el.querySelector('.admin-product-controls')).gridTemplateColumns.split(/\s+/).length};});
                  assert.deepEqual(layout,{paired:true,columns:3},'Tablet catalogue places product identity alongside native price and stock controls');
                }
              }
              const catalogIssues = await shell.evaluate((root, currentTab) => {
                const scope = root.querySelector(currentTab === 'products' ? '.admin-products-panel' : '.admin-category-manager');
                const rows = [...scope.querySelectorAll(currentTab === 'products' ? '.admin-product-row' : '.admin-video-category-row')];
                const issues=[];
                const overlaps=(a,b)=>Math.min(a.right,b.right)-Math.max(a.left,b.left)>2 && Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>2;
                for (const row of rows) {
                  const group=row.querySelector(currentTab === 'products' ? '.admin-product-controls' : '.admin-video-category-actions');
                  const identity=row.querySelector(currentTab === 'products' ? '.admin-product-identity' : '.admin-video-category-identity');
                  if(!group || !identity) continue;
                  const boundary=row.getBoundingClientRect();
                  if(overlaps(identity.getBoundingClientRect(),group.getBoundingClientRect())) issues.push('identity/action overlap');
                  for(const label of row.querySelectorAll('[data-admin-pro-publication],[data-admin-pro-stock],.admin-unified-product-field-label')) {
                    const box=label.getBoundingClientRect();
                    if(box.width && box.height && (parseFloat(getComputedStyle(label).fontSize)<12 || box.left<boundary.left-2 || box.right>boundary.right+2)) issues.push('catalogue status or field label geometry');
                  }
                  for(const button of group.querySelectorAll(':scope > button')) {
                    const box=button.getBoundingClientRect();
                    if(box.height<43.5 || box.left<boundary.left-2 || box.right>boundary.right+2) issues.push('catalog action geometry');
                  }
                }
                return issues;
              },tab);
              assert.deepEqual(catalogIssues,[],engine+' '+targetWidth+'px: catalogue identity and actions do not overlap');
              if(targetWidth===390 || targetWidth===1440){
                const card=tab==='products'?shell.locator('.admin-products-list > .admin-product-row').first():shell.locator('.admin-category-tree > .admin-category-card').first();
                await card.waitFor({state:'visible'});
                const paint=await card.evaluate(node=>{const style=getComputedStyle(node);return {radius:parseFloat(style.borderTopLeftRadius),shadow:style.boxShadow,background:style.backgroundColor};});
                assert.ok(paint.radius>=12,'Emerald catalogue cards retain rounded surfaces');
                assert.notEqual(paint.shadow,'none','Emerald catalogue cards retain visible depth');
                assert.equal(paint.background,'rgb(255, 255, 255)','Emerald catalogue surfaces remain white');
              }
            }
            if (tab === 'products' && targetWidth === 390) {
              const pairedControls = await shell.locator('.admin-product-controls').first().evaluate(group => {
                const fields = group.querySelectorAll('input[type="number"]');
                const [cost, price, stock] = Array.from(fields, field => field.getBoundingClientRect());
                const edit = group.querySelector('.admin-video-edit').getBoundingClientRect();
                const remove = group.querySelector('.admin-video-delete').getBoundingClientRect();
                return Math.abs(cost.top - price.top) < 2 && stock.width > cost.width && Math.abs(edit.top - remove.top) < 2;
              });
              assert.ok(pairedControls, 'Phone product controls keep both prices and both secondary actions together');
            }
            if (tab === 'command') {
              const navigation = await shell.evaluate(root => {
                const rail = root.querySelector('#geostore-admin-desktop-modules');
                const picker = root.querySelector('#geostore-admin-mobile-section');
                const visible = node => Boolean(node.getBoundingClientRect().width && node.getBoundingClientRect().height);
                const buttons = [...rail.querySelectorAll('[data-admin-visual-nav-item="true"]')];
                const groups = [...rail.querySelectorAll('.admin-workspace-nav-group')];
                const issues = buttons.filter(visible).flatMap(button => {
                  const rect = button.getBoundingClientRect();
                  const label = button.querySelector(':scope > div > span');
                  const icon = button.querySelector(':scope > div > svg');
                  const count = button.querySelector(':scope > span');
                  const l = label.getBoundingClientRect(), i = icon.getBoundingClientRect();
                  const c = count?.getBoundingClientRect();
                  return rect.height < 43.5 || l.left < i.right - 2 || l.right > rect.right + 2 || (c && l.right > c.left + 2) ? ['navigation track collision'] : [];
                });
                return {rail:visible(rail),picker:visible(picker),groups:groups.filter(visible).length,optionCount:picker.options.length,buttonCount:buttons.length,optionGroups:picker.querySelectorAll('optgroup').length,issues};
              });
              assert.equal(navigation.rail,targetWidth >= 1024,'Full rail visible only when sidebar fits alongside content');
              assert.equal(navigation.picker,targetWidth < 1024,'Native phone and portrait tablet module selector stays visible');
              assert.equal(navigation.optionCount,navigation.buttonCount,'Compact picker retains every authorized navigation item');
              assert.equal(navigation.optionGroups,5,'Compact picker retains all five authorized groups');
              if(targetWidth >= 1024) assert.equal(navigation.groups,5,'All authorized module groups have visible headings');
              assert.deepEqual(navigation.issues,[],engine+' '+targetWidth+'px: menu tracks do not collide');
              const dock=shell.locator('.admin-reference-mobile-nav');
              if(targetWidth<768){
                await dock.waitFor({state:'visible'});
                const dockGeometry=await dock.evaluate(el=>{const r=el.getBoundingClientRect();return {fits:r.left>=-2&&r.right<=innerWidth+2&&r.bottom<=innerHeight+2&&r.bottom>=innerHeight-2,touch:[...el.querySelectorAll('button')].every(b=>{const x=b.getBoundingClientRect();return x.width>=43.5&&x.height>=43.5;})};});
                assert.deepEqual(dockGeometry,{fits:true,touch:true},'Mobile dock stays inside viewport with touch targets');
                const splitLabels=await dock.locator('button > span').evaluateAll(nodes=>nodes.flatMap(n=>{
                  const label=n.getBoundingClientRect(),button=n.parentElement.getBoundingClientRect();
                  const range=document.createRange();range.selectNodeContents(n);
                  const fragments=[...range.getClientRects()].filter(r=>r.width>0&&r.height>0);
                  const inside=r=>r.left>=button.left-1&&r.right<=button.right+1&&r.top>=button.top-1&&r.bottom<=button.bottom+1;
                  if(n.scrollWidth<=n.clientWidth+2&&inside(label)&&fragments.length===1&&fragments.every(inside))return [];
                  return [{label:n.textContent,buttonWidth:Math.round(button.width),labelWidth:Math.round(label.width),textWidth:Math.round(range.getBoundingClientRect().width),lines:fragments.length}];
                }));
                assert.deepEqual(splitLabels,[],engine+' '+targetWidth+'px: Phone dock labels fit without splitting letters');
              }else await dock.waitFor({state:'detached'});

              if(targetWidth>=1024){
                const railWidth=await shell.locator(':scope > [data-admin-sidebar="true"]').evaluate(el=>el.getBoundingClientRect().width);
                assert.ok(Math.abs(railWidth-248)<2,'Reference desktop rail uses fixed 248px track');
              }
              const headerPaint=await shell.locator('.admin-studio-page-header').evaluate(el=>({shadow:getComputedStyle(el).boxShadow,background:getComputedStyle(el).backgroundColor}));
              assert.equal(headerPaint.shadow,'none','Reference title is not a duplicate raised card');
              assert.equal(headerPaint.background,'rgba(0, 0, 0, 0)','Reference title belongs to canvas');
              const refDashboard=shell.locator('[data-admin-reference-dashboard="true"]');
              assert.equal(await refDashboard.count(),1,'Independent reference dashboard is mounted');
              assert.equal(await refDashboard.locator('.admin-reference-kpi').count(),4,'Reference dashboard has four genuine summary metrics');
              const artwork=await refDashboard.locator('.admin-reference-kpi').evaluateAll(cards=>cards.map(card=>{
                const svg=card.querySelector('svg[data-art-kind]'),r=svg?.getBoundingClientRect(),s=getComputedStyle(card);
                return {kind:svg?.dataset.artKind,artWidth:r?.width,artHeight:r?.height,shadow:s.boxShadow,hidden:svg?.getAttribute('aria-hidden'),ids:svg?[...svg.querySelectorAll('defs [id]')].map(el=>el.id):[]};
              }));
              assert.deepEqual(artwork.map(x=>x.kind),['cart','bars','coins','box']);
              assert.ok(artwork.every(x=>x.artWidth>30&&x.artHeight>30&&x.shadow!=='none'&&x.hidden==='true'&&x.ids.length>=8),'Four visible independent decorative material illustrations');
              assert.equal(new Set(artwork.flatMap(x=>x.ids)).size,artwork.flatMap(x=>x.ids).length,'SVG paint definitions are unique');
              const referenceGeometry=await refDashboard.evaluate(node=>{
                const bounds=node.getBoundingClientRect(),cards=[...node.querySelectorAll('.admin-reference-kpi,.admin-reference-panel')];
                return cards.every(card=>{const rect=card.getBoundingClientRect();return rect.left>=bounds.left-2&&rect.right<=bounds.right+2&&rect.height>=44;});
              });
              assert.ok(referenceGeometry,engine+' '+targetWidth+'px: reference dashboard cards stay within workspace');
              assert.equal(await refDashboard.locator('[data-admin-reference-shop-art="true"]').count(),1,'Local shop scene exists');
              assert.equal(await refDashboard.locator('.admin-reference-orders').count(),1,'Recent order ledger retained');
              assert.equal(await refDashboard.locator('.admin-reference-stock-panel').count(),1,'Low stock panel retained');
              const ledger=refDashboard.locator('.admin-reference-table-wrap');
              if(await ledger.count()){
                assert.equal(await ledger.locator('th[scope="col"]').count(),4);
                assert.ok(await ledger.locator('tbody tr').count()<=4,'Summary includes at most four actual orders');
                assert.equal(await ledger.getAttribute('tabindex'),'0','Table overflow remains keyboard accessible');
              }
              const stockRows=refDashboard.locator('.admin-reference-stock > li');
              assert.ok(await stockRows.count()<=4,'Summary includes at most four actual low-stock groups');
              if(await stockRows.count())assert.equal(await stockRows.locator('.admin-reference-stock-image').count(),await stockRows.count(),'Stock thumbnails retain real image or fallback');
              const plot=refDashboard.locator('.admin-reference-chart-plot');
              if(await plot.count()){
                const points=await plot.locator('[data-admin-reference-sales-line]').getAttribute('points');
                assert.equal(points.split(' ').length,10,'Sales line shares the ten actual buckets');
                assert.equal(await plot.locator('[data-chart-index]').count(),10);
              }
              const operations=shell.locator('details.admin-reference-operations');
              assert.equal(await operations.count(),1,'One native operations disclosure');
              assert.equal(await operations.evaluate(el=>el.open),false,'Reference dashboard has no duplicated operational cards by default');
              const operationsSummary=operations.locator(':scope > summary');
              await operationsSummary.click();
              await operations.locator(':scope > .admin-reference-operations-body').waitFor({state:'visible',timeout:5000}).catch(async error=>{
                const state=await operations.evaluate(el=>({open:el.open,summary:el.querySelector('summary')?.getBoundingClientRect().toJSON(),active:document.activeElement?.outerHTML.slice(0,180)}));
                await capture(page,'operations-disclosure-failure',targetWidth);
                throw new Error(engine+' '+targetWidth+'px: operational disclosure did not open '+JSON.stringify(state)+'; '+error.message);
              });
              assert.ok(await operations.evaluate(el=>el.open),'Operational controls accessible through disclosure');
              const overviewIssues = await shell.locator('.admin-command-center').evaluate(node => {
                const cards = [...node.querySelectorAll('.admin-command-kpi')];
                const panels = [...node.querySelectorAll('.admin-command-panel')];
                const issues = [];
                for (const card of cards) {
                  const bounds = card.getBoundingClientRect();
                  const label = card.querySelector(':scope > span:first-child > span').getBoundingClientRect();
                  const icon = card.querySelector(':scope > span:first-child > svg').getBoundingClientRect();
                  const value = card.querySelector(':scope > strong').getBoundingClientRect();
                  if(label.right > icon.left + 2 || icon.right > bounds.right + 2 || value.top < Math.max(label.bottom,icon.bottom)-2 || bounds.height < 44) {
                    issues.push({issue:'KPI label/icon/value collision',tone:card.dataset.adminKpiTone,card:bounds.toJSON(),label:label.toJSON(),icon:icon.toJSON(),value:value.toJSON(),tracks:getComputedStyle(card.querySelector(':scope > span:first-child')).gridTemplateColumns});
                  }
                }
                const overlaps = (a,b) => Math.min(a.right,b.right)-Math.max(a.left,b.left)>2 && Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>2;
                for(const [group,list] of [['kpis',cards],['panels',panels]]) for(let i=0;i<list.length;i++) for(let j=i+1;j<list.length;j++) {
                  const first=list[i].getBoundingClientRect(),second=list[j].getBoundingClientRect();
                  if(overlaps(first,second)) issues.push({issue:'Dashboard card overlap',group,firstIndex:i,secondIndex:j,first:first.toJSON(),second:second.toJSON(),tracks:getComputedStyle(list[i].parentElement).gridTemplateRows,gap:getComputedStyle(list[i].parentElement).rowGap});
                }
                return issues;
              });
              if(overviewIssues.length)await capture(page,'command-layout-failure',targetWidth);
              assert.deepEqual(overviewIssues,[],engine+' '+targetWidth+'px: dashboard tracks do not collide');
              if(targetWidth===320){
                const columns=await shell.locator('.admin-command-kpis').evaluate(el=>getComputedStyle(el).gridTemplateColumns.trim().split(/\s+/).length);
                assert.equal(columns,1,'320px dashboard has one readable KPI column');
              }
              const toneBorders=await shell.locator('.admin-command-kpi[data-admin-kpi-tone]').evaluateAll(cards=>cards.map(card=>{const s=getComputedStyle(card);return {tone:card.dataset.adminKpiTone,color:s.borderTopColor,width:parseFloat(s.borderTopWidth)};}));
              assert.deepEqual(toneBorders.map(x=>x.color),['rgb(20, 89, 74)','rgb(117, 67, 0)','rgb(156, 37, 56)','rgb(37, 75, 138)'],'KPI semantic borders survive card border-color shorthand');
              assert.ok(toneBorders.every(x=>x.width>=3),'All four KPI semantic border accents remain visible');
              await operationsSummary.click();
              await operations.locator(':scope > .admin-reference-operations-body').waitFor({state:'hidden',timeout:5000});
              assert.equal(await operations.evaluate(el=>el.open),false,'Operations close without losing access');
              if(targetWidth===390||targetWidth===1920){
                await operationsSummary.focus();await operationsSummary.press('Enter');
                await operations.locator(':scope > .admin-reference-operations-body').waitFor({state:'visible',timeout:5000});
                assert.ok(await operations.evaluate(el=>el.open),'Keyboard opens operations');
                await operationsSummary.press('Space');
                await operations.locator(':scope > .admin-reference-operations-body').waitFor({state:'hidden',timeout:5000});
                assert.equal(await operations.evaluate(el=>el.open),false,'Keyboard closes operations');
              }
            }
            if(targetWidth<1024){
              const chrome=await shell.evaluate(root=>{
                const sidebar=root.querySelector(':scope > [data-admin-sidebar="true"]');
                const brand=sidebar.querySelector('.admin-pro-brand').getBoundingClientRect();
                const logout=sidebar.querySelector('.admin-video-logout').getBoundingClientRect();
                const picker=sidebar.querySelector('.admin-mobile-section-picker').getBoundingClientRect();
                const bounds=sidebar.getBoundingClientRect();
                const style=getComputedStyle(sidebar);
                return {sameRow:Math.min(brand.bottom,logout.bottom)>Math.max(brand.top,logout.top),pickerBelow:picker.top>=Math.max(brand.bottom,logout.bottom)-2,compact:bounds.height<=220,geometry:{height:bounds.height,brandHeight:brand.height,logoutHeight:logout.height,pickerHeight:picker.height,rows:style.gridTemplateRows,paddingTop:style.paddingTop,paddingBottom:style.paddingBottom}};
              });
              const {geometry,...chromeChecks}=chrome;
              assert.deepEqual(chromeChecks,{sameRow:true,pickerBelow:true,compact:true},engine+' '+targetWidth+'px: compact mobile navigation '+JSON.stringify(geometry));
            }
            const headerIssues = await shell.locator('.admin-workspace-main > [data-admin-visual-header="true"]').evaluate(header => {
              const boundary=header.getBoundingClientRect();
              const identity=header.querySelector('.admin-pro-page-identity');
              const actions=header.querySelector('.admin-pro-header-actions');
              const issues=[];
              const fits=rect=>rect.left>=boundary.left-2 && rect.right<=boundary.right+2 && rect.top>=boundary.top-2 && rect.bottom<=boundary.bottom+2;
              const overlaps=(a,b)=>Math.min(a.right,b.right)-Math.max(a.left,b.left)>2 && Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>2;
              if(!identity || !fits(identity.getBoundingClientRect())) issues.push({issue:'header identity bounds',header:boundary.toJSON(),identity:identity?.getBoundingClientRect().toJSON(),headerDisplay:getComputedStyle(header).display,headerHeight:getComputedStyle(header).height});
              if(identity){
                const style=getComputedStyle(identity);
                if(style.display!=='flex'||style.flexDirection!=='column') issues.push('header identity must stack');
                const allItems=[...identity.children];
                const context=identity.querySelector(':scope > .admin-pro-section-context.sr-only');
                if(context){const box=context.getBoundingClientRect(),style=getComputedStyle(context);if(box.width>1.5||box.height>1.5||style.position!=='absolute'||style.clipPath==='none'||!context.textContent.trim())issues.push('Screen reader context must remain clipped, contained and nonempty');}
                const visibleItems=allItems.filter(el=>el!==context);
                const items=visibleItems.map(el=>el.getBoundingClientRect());
                const identityRect=identity.getBoundingClientRect();
                const innerWidth=identity.clientWidth-parseFloat(style.paddingLeft||0)-parseFloat(style.paddingRight||0);
                for(let i=0;i<items.length;i++){
                  if(items[i].width<innerWidth-3||!fits(items[i])) issues.push({issue:'header text must use full identity width',tag:visibleItems[i].tagName,width:Math.round(items[i].width),available:Math.round(innerWidth),identityWidth:Math.round(identityRect.width)});
                  if(i&&items[i].top<items[i-1].bottom-2) issues.push('header text must stack in reading order');
                }
              }
              const hero=header.parentElement.querySelector('.admin-command-hero');
              if(hero&&hero.getBoundingClientRect().height>0&&window.innerWidth<640){
                const inner=hero.firstElementChild,copy=inner?.firstElementChild,button=inner?.querySelector('button');
                if(copy&&button){
                  const gap=button.getBoundingClientRect().top-copy.getBoundingClientRect().bottom;
                  if(getComputedStyle(copy).flexBasis!=='auto'||gap>24||gap< -2)issues.push('mobile hero must not reserve empty flex space');
                }
              }
              if(actions){
                const area=actions.getBoundingClientRect();
                if(!fits(area) || (identity && overlaps(identity.getBoundingClientRect(),area))) issues.push('header identity/action collision');
                const buttons=[...actions.querySelectorAll(':scope > button')].map(b=>b.getBoundingClientRect());
                for(const rect of buttons) if(!fits(rect) || rect.height<43.5) issues.push('header action bounds');
                for(let i=0;i<buttons.length;i++) for(let j=i+1;j<buttons.length;j++) if(overlaps(buttons[i],buttons[j])) issues.push('header action collision');
              }
              return issues;
            });
            assert.deepEqual(headerIssues,[],engine+' '+targetWidth+'px '+tab+': header regions stay separated');
            // Inspect an expanded palette at both viewport extremes, even in layout-only WebKit.
            // Opening details changes only local disclosure state, not design values.
            if(tab==='admin_visual_editor'&&(targetWidth===320||targetWidth===1920)){
              const palette=shell.locator('.admin-visual-editor-panel > [data-admin-studio-group="palette"]');
              const wasOpen=await palette.evaluate(el=>el.open);
              try{
                await palette.evaluate(el=>{el.open=true;});
                const issues=await palette.evaluate(group=>{
                  const result=[];
                  const controls=[...group.querySelectorAll('input[type="color"]')].filter(el=>el.getBoundingClientRect().height>0);
                  if(!controls.length)result.push('expanded palette has no visible color inputs');
                  for(const el of controls){
                    const rect=el.getBoundingClientRect(),label=el.closest('label')?.getBoundingClientRect();
                    if(rect.width<43.5||rect.height<43.5||!label||rect.left<label.left-2||rect.right>label.right+2)result.push('expanded palette color geometry');
                  }
                  return result;
                });
                assert.deepEqual(issues,[],engine+' '+targetWidth+'px: expanded palette controls stay bounded');
              }finally{await palette.evaluate((el,open)=>{el.open=open;},wasOpen);}
              assert.deepEqual(writes,[],'Expanded palette geometry check never writes settings');
            }
            if(targetWidth<640 && tab==='analytics'){
              const controls=await shell.locator('.admin-analytics-actions').evaluate(el=>[...el.querySelectorAll('select,button')].map(node=>({tag:node.tagName,height:node.getBoundingClientRect().height,appearance:getComputedStyle(node).appearance})));
              assert.ok(controls.every(x=>x.height>=43.5&&x.height<=80),engine+' '+targetWidth+'px: finance actions must be compact, not 140px tall: '+JSON.stringify(controls));
              assert.equal(controls.find(x=>x.tag==='SELECT')?.appearance,'none', 'Finance select avoids native dark paint');
            }
            const sample = await collectAdminVisualBaseline(shell, tab);
            if((targetWidth===1440 && width!==1440) || (engine==='webkit' && [768,1024].includes(targetWidth)))await capture(page,tab,targetWidth);
            const selected = await picker.inputValue();
            const moduleVisible = await shell.locator(selector).first().isVisible();
            const activeCount = await activeNav.count();
            matrix.push({module:tab,width:targetWidth,documentOverflow:sample.documentOverflow,workspaceOverflow:sample.main.overflow,shortControls:sample.shortControls,narrowControls:sample.narrowControls,textElements:sample.textElements,horizontallyOverflowingText:sample.horizontallyOverflowingText,smallTextElements:sample.smallTextElements,issueGroups:sample.issueGroups,srOnlyTextElements:sample.srOnlyTextElements,imageLoadFailures:sample.imageLoadFailures,selected,moduleVisible,activeCount});
            // Previously reported label overflow is now release-blocking in the four affected modules.
            const labelOverflow=['users','visual_editor','admin_visual_editor','settings'].includes(tab)
              ? sample.issueGroups.overflow.filter(([group,count])=>count>0&&['workspace:label','editor-controls:label','character-controls:label'].includes(group))
              : [];
            // Product action text was the remaining 320px Chromium diagnostic.
            const productButtonOverflow=tab==='products'
              ? sample.issueGroups.overflow.filter(([group,count])=>group==='workspace:button'&&count>0)
              : [];
            if (sample.documentOverflow > 2 || sample.main.overflow > 2 || selected !== tab || !moduleVisible || activeCount !== 1 || newControlIssues.length || labelOverflow.length || productButtonOverflow.length) {
              // Diagnostic geometry only, from the isolated synthetic fixture.
              // Do not log text, input values, URLs or customer identifiers.
              const offenders = await shell.evaluate(root => {
                const main = root.querySelector('.admin-workspace-main');
                if (!main) return [];
                const boundary = main.getBoundingClientRect();
                const right = boundary.left + main.clientLeft + main.clientWidth;
                const result = [];
                for (const node of main.querySelectorAll('*')) {
                  const rect = node.getBoundingClientRect();
                  if (!rect.width || !rect.height || node.closest('[hidden],[aria-hidden="true"]')) continue;
                  const style = getComputedStyle(node);
                  if (style.display === 'none' || style.visibility !== 'visible') continue;
                  const excess = Math.max(0,rect.right-right);
                  const internal = Math.max(0,node.scrollWidth-node.clientWidth);
                  if (excess <= 2 && internal <= 2) continue;
                  const parent = node.parentElement;
                  result.push({tag:node.tagName.toLowerCase(),className:typeof node.className==='string'?node.className.slice(0,180):'',parentClass:typeof parent?.className==='string'?parent.className.slice(0,140):'',width:Math.round(rect.width),excess:Math.round(excess),internal,display:style.display,minWidth:style.minWidth,whiteSpace:style.whiteSpace,overflowX:style.overflowX});
                }
                return result.sort((a,b)=>Math.max(b.excess,b.internal)-Math.max(a.excess,a.internal)).slice(0,16);
              });
              layoutFailures.push({engine,module:tab,width:targetWidth,overflow:sample.documentOverflow,workspaceOverflow:sample.main.overflow,selected,moduleVisible,activeCount,newControlIssues,labelOverflow,offenders,productButtonOverflow});
            }
          }
          await page.setViewportSize({ width, height: 850 });
          await page.waitForFunction(expected => window.innerWidth === expected, width, { polling: 50, timeout: 5000 });
        }
        if (layoutOnly) continue;
        if(tab==='staff'){
          const staff=shell.locator('.admin-staff');
          const cards=staff.locator('[data-admin-pro-staff-card]');
          const roleFilter=staff.locator('#admin-staff-role-filter');
          await roleFilter.selectOption('finance');
          assert.equal(await cards.count(),1,'Role filter narrows directory');
          await roleFilter.selectOption('all');
          await staff.locator('[data-staff-kpi="auth"]').click();
          assert.equal(await cards.count(),1,'Pending Auth KPI selects pending account');
          await staff.locator('[data-staff-kpi="all"]').click();
          assert.equal(await cards.count(),3,'Total KPI resets filters');
          const operator=cards.filter({hasText:'operator-fixture@workspace.test'});
          await operator.getByRole('button',{name:'როლის/უფლებების შეცვლა',exact:true}).click();
          await operator.getByLabel('თანამშრომლის როლის შეცვლა',{exact:true}).selectOption('finance');
          assert.equal(await operator.locator('input[type="checkbox"]:checked').count(),2,'Role selection alone retains current permissions');
          await operator.getByRole('button',{name:'შაბლონის გამოყენება',exact:true}).click();
          assert.ok((await operator.locator('[data-staff-diff="added"]').textContent()).includes('ანალიტიკა'));
          assert.ok((await operator.locator('[data-staff-diff="removed"]').textContent()).includes('შეკვეთები'));
          await capture(page,'staff-role-review',width);
          await operator.getByRole('button',{name:'გაუქმება',exact:true}).click();
          assert.equal(await operator.locator('[role="meter"]').getAttribute('aria-valuenow'),'2','Cancelling preserves saved permissions');
          assert.equal(writes.filter(value=>value.includes('manage-admin-staff')).length,0,'Review and filter never send staff mutations');
        }
        if(tab==='analytics'){
          assert.equal(await shell.locator('[data-admin-pro-finance-kpi]').count(),8,'All eight financial KPI cards retained');
          const financePaint=await shell.locator('[data-admin-pro-finance-kpi]').evaluateAll(nodes=>nodes.map(node=>{const s=getComputedStyle(node);return {radius:parseFloat(s.borderTopLeftRadius),shadow:s.boxShadow};}));
          assert.ok(financePaint.every(x=>x.radius>=12&&x.shadow!=='none'),'Emerald financial KPI surfaces retain depth');
          assert.ok(await shell.locator('[data-admin-pro-finance-state]').isVisible());
          const period=shell.locator('#admin-analytics-period');
          await period.selectOption('30');
          assert.equal(await period.inputValue(),'30');
          await period.selectOption('all');
          const stock=shell.locator('.admin-finance-stock-panel');
          const search=stock.getByRole('searchbox');
          if(await search.count()){
            const out=stock.locator('[data-finance-stock-filter="out"]');
            await out.click();
            assert.equal(await out.getAttribute('aria-pressed'),'true');
            assert.equal(await stock.locator('details[data-finance-stock-status="low"]').count(),0);
            await search.fill('fixture-no-match-finance-2026');
            assert.equal(await stock.locator('details[data-finance-stock-status]').count(),0);
            await stock.getByRole('button',{name:'ფილტრების გასუფთავება',exact:true}).click();
            assert.equal(await search.inputValue(),'');
            assert.equal(await stock.locator('[data-finance-stock-filter="all"]').getAttribute('aria-pressed'),'true');
          }
        }
        if(tab==='calculator'){
          const cost=shell.locator('#admin-calc-purchase-cost'),price=shell.locator('#admin-calc-selling-price');
          const oldCost=await cost.inputValue(),oldPrice=await price.inputValue();
          await cost.fill('100');
          await price.fill('0');
          assert.equal(await shell.locator('[data-admin-pro-calculator-net]').getAttribute('data-admin-pro-calculator-net'),'loss');
          await cost.fill(oldCost);
          await price.fill(oldPrice);
        }
        if(tab==='inventory'){
          assert.equal(await shell.locator('[data-admin-pro-inventory-summary="history"] > div').count(),3,'Three inventory history metrics remain');
        }
        if(tab==='replenishment'){
          assert.equal(await shell.locator('[data-admin-pro-inventory-summary="planning"] > div').count(),3,'Three planning metrics remain');
          const metricPaint=await shell.locator('[data-admin-pro-inventory-summary="planning"] > div').first().evaluate(node=>{const s=getComputedStyle(node);return {radius:parseFloat(s.borderTopLeftRadius),shadow:s.boxShadow};});
          assert.ok(metricPaint.radius>=12,'Emerald stock metric radius');
          assert.notEqual(metricPaint.shadow,'none','Emerald stock metric depth');
          const query=shell.getByRole('searchbox',{name:'მარაგის შევსების გეგმის ძიება'});
          await query.fill('fixture-no-match-31c8');
          await shell.getByRole('button',{name:'ფილტრების გასუფთავება',exact:true}).first().click();
          assert.equal(await query.inputValue(),'','Stock planning reset restores search');
          assert.equal(await shell.locator('#admin-workspace-replenishment-filter').inputValue(),'all');
          const sort=shell.locator('#admin-video03-sort');
          await sort.selectOption('name');
          assert.equal(await sort.inputValue(),'name');
          await shell.getByRole('button',{name:'ფილტრების გასუფთავება',exact:true}).first().click();
          assert.equal(await sort.inputValue(),'priority','Planning reset restores priority sorting');
          const invalidMeters=await shell.locator('.admin-replenishment-row [role="meter"]').evaluateAll(nodes=>nodes.filter(node=>{
            const value=Number(node.getAttribute('aria-valuenow')),max=Number(node.getAttribute('aria-valuemax'));
            const rect=node.getBoundingClientRect(),fill=node.querySelector('.admin-video03-coverage-fill')?.getBoundingClientRect();
            return !Number.isFinite(value)||!Number.isFinite(max)||max<=0||value<0||value>max||!fill||fill.width>rect.width+1;
          }).length);
          assert.equal(invalidMeters,0,'Verified stock coverage stays within target and track');
          const stockFilter=shell.locator('#admin-workspace-replenishment-filter');
          const outTile=shell.getByRole('button',{name:'ამოწურული მარაგის ფილტრი'});
          await outTile.click();
          assert.equal(await stockFilter.inputValue(),'out','Out-of-stock metric applies existing filter');
          assert.equal(await outTile.getAttribute('aria-pressed'),'true');
          await outTile.click();
          assert.equal(await stockFilter.inputValue(),'all','Metric filter toggles back to all');
          const lowTile=shell.getByRole('button',{name:'დაბალი მარაგის ფილტრი'});
          if(await lowTile.isEnabled()){
            await lowTile.click();
            assert.equal(await stockFilter.inputValue(),'low');
            assert.equal(await lowTile.getAttribute('aria-pressed'),'true');
            await stockFilter.selectOption('all');
            assert.equal(await lowTile.getAttribute('aria-pressed'),'false');
          }
        }
        if(tab==='orders'){
          const search=shell.getByRole('textbox',{name:'შეკვეთების ძებნა'});
          await search.fill('synthetic-no-match');
          await shell.getByRole('button',{name:'ფილტრების გასუფთავება',exact:true}).first().click();
          assert.equal(await search.inputValue(),'','Order reset restores unfiltered search');
          assert.equal(await shell.locator('.admin-order-status-filters button[aria-pressed="true"]').textContent().then(x=>x.trim()),'ყველა');
        }
        if(tab==='command'){
          const cards=shell.locator('.admin-command-kpi[data-admin-kpi-tone]');
          assert.equal(await cards.count(),4,'All four operational KPI cards retained');
          assert.deepEqual(await cards.evaluateAll(nodes=>nodes.map(n=>n.dataset.adminKpiTone)),['primary','warning','danger','info']);
          assert.equal(await shell.locator('.admin-command-panel').count(),4,'All operational detail panels retained');
          const details=shell.locator('details.admin-reference-operations');
          await details.locator('summary').click();
          assert.equal(await cards.filter({visible:true}).count(),4,'All operational KPI cards visible when expanded');
          assert.equal(await shell.locator('.admin-command-panel').filter({visible:true}).count(),4,'All detail panels visible when expanded');
          await details.locator('summary').click();
        }
        if(tab==='settings'){
          const nexus=shell.locator('[data-admin-nexus-entry="true"]');
          await nexus.waitFor({state:'visible'});
          await nexus.getByRole('button',{name:'წინასწარი ნახვა',exact:true}).click();
          const nexusScene=nexus.locator('[data-gs-nexus="demo"]');
          await nexusScene.waitFor({state:'visible'});
          assert.equal(await nexusScene.locator('[data-nexus-slot]').count(),6,'NEXUS preview has six pieces');
          assert.equal(await nexusScene.locator('[data-nexus-material]').count(),6,'Every default demo piece has original material artwork');
          assert.equal(await nexusScene.locator('.gs-nexus-piece-plinth').count(),6,'Each piece has a separate spatial base');
          assert.equal(await nexusScene.locator('.gs-nexus-world-backdrop').getAttribute('aria-hidden'),'true');

          const architecture=['atelier','urban','horizon','gallery','track','salon'];
          const originalWorld=await nexusScene.locator('[data-nexus-world]').getAttribute('data-nexus-world');
          for(let index=0;index<architecture.length;index++){
            await nexusScene.locator('.gs-nexus-style-controls button').nth(index).click();
            const world=nexusScene.locator('[data-nexus-world]');
            assert.equal(await world.getAttribute('data-nexus-architecture'),architecture[index]);
            assert.equal(await world.locator('.gs-nexus-stage-panels').getAttribute('aria-hidden'),null);
            assert.equal(await world.locator('.gs-nexus-world-backdrop').getAttribute('aria-hidden'),'true');
            const collisions=await world.locator('.gs-nexus-scene').evaluate(root=>{
              const rects=[...root.querySelectorAll('.gs-nexus-inspect-button')].map(e=>e.getBoundingClientRect()),bounds=root.getBoundingClientRect();
              return rects.some((a,i)=>a.left<bounds.left-2||a.right>bounds.right+2||a.height<44||rects.slice(i+1).some(b=>Math.min(a.right,b.right)-Math.max(a.left,b.left)>2&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>2));
            });
            assert.equal(collisions,false,'Showroom controls do not overlap in '+architecture[index]);
            if(index===0||index===5)await capture(page,'nexus-showroom-'+architecture[index],width);
          }
          const worldKeys=['classic','street','travel','minimal','sport','luxury'];
          await nexusScene.locator('.gs-nexus-style-controls button').nth(Math.max(0,worldKeys.indexOf(originalWorld))).click();
          const light=nexusScene.locator('[data-nexus-light-toggle]');
          await light.click();
          assert.equal(await nexusScene.locator('.gs-nexus-stage-panels').isVisible(),false,'Light mode removes showroom panels');
          assert.equal(await nexusScene.locator('.gs-nexus-stage-horizon').isVisible(),false,'Light mode removes horizon lighting');
          assert.equal(await nexusScene.getAttribute('data-nexus-light'),'true');
          assert.equal(await nexusScene.getAttribute('data-nexus-motion'),'reduced');
          assert.equal(await nexusScene.locator('img.gs-nexus-piece-photo').count(),0,'Light mode avoids photo requests');
          await nexusScene.locator('[data-nexus-audience="women"]').click();
          assert.equal(await nexusScene.locator('[data-nexus-collection]').getAttribute('data-nexus-collection'),'women');
          await nexusScene.locator('[data-nexus-slot="shoes"] .gs-nexus-inspect-button').click();
          await nexusScene.locator('.gs-nexus-inspector h3').waitFor({state:'visible'});
          await nexusScene.getByRole('button',{name:'გადიდება',exact:true}).click();
          assert.equal(await nexusScene.locator('.gs-nexus-inspector-controls output').innerText(),'125%');
          const shoe=nexusScene.locator('[data-nexus-slot="shoes"]');
          const shoeKey=await shoe.getAttribute('data-nexus-demo-key');
          await nexusScene.locator('.gs-nexus-inspector>.gs-nexus-anchor-button').click();
          await nexusScene.locator('.gs-nexus-style-controls button').nth(1).click();
          assert.equal(await shoe.getAttribute('data-nexus-demo-key'),shoeKey,'Pinned identity survives style morph');
          assert.equal(await shoe.getAttribute('data-nexus-locked'),'true');
          await nexusScene.locator('.gs-nexus-morph-actions button').first().click();
          assert.equal(await nexusScene.locator('[data-nexus-world]').getAttribute('data-nexus-world'),'classic','Undo restores previous style');
          await nexusScene.locator('.gs-nexus-inspector').getByRole('button',{name:'დახურვა',exact:true}).click();
          assert.equal(await nexusScene.locator('.gs-nexus-inspector').count(),0);
          await light.click();
          await shoe.locator('.gs-nexus-inspect-button').click();
          await nexusScene.locator('[data-nexus-model-toggle]').click();
          const modelViewer=nexusScene.locator('[data-nexus-model="true"]');
          await modelViewer.waitFor({state:'visible'});
          assert.ok(await modelViewer.locator('[data-nexus-mesh-faces] polygon').count()>10,'Actual projected demo mesh has multiple faces');
          assert.equal(await modelViewer.locator('canvas.gs-nexus-premium-canvas').count(),1,'Premium rendering canvas is present');
          assert.ok(['gpu','svg'].includes(await modelViewer.locator('[data-nexus-renderer]').getAttribute('data-nexus-renderer')),'Renderer has explicit GPU or SVG fallback state');
          // Capture the actual optional viewer for the visual review artifact, before light mode.
          await capture(page,'nexus-premium-material-view',width);


          const originalFace=await modelViewer.locator('[data-nexus-mesh-faces] polygon').first().getAttribute('points');
          await modelViewer.getByRole('button',{name:'მარჯვნივ ბრუნვა',exact:true}).click();
          assert.equal(await modelViewer.locator('[data-nexus-angle]').getAttribute('data-nexus-angle'),'30');
          assert.notEqual(await modelViewer.locator('[data-nexus-mesh-faces] polygon').first().getAttribute('points'),originalFace);
          await modelViewer.getByRole('button',{name:'ხედის აღდგენა',exact:true}).click();
          assert.equal(await modelViewer.locator('[data-nexus-angle]').getAttribute('data-nexus-angle'),'0');
          const gestureStage=modelViewer.locator('[data-nexus-gesture-stage]');
          await gestureStage.scrollIntoViewIfNeeded();
          const rect=await gestureStage.boundingBox();
          assert.ok(rect&&rect.width>80&&rect.height>80,'Gesture stage is usable');
          await page.mouse.move(rect.x+rect.width*.35,rect.y+rect.height*.5);
          await page.mouse.down();await page.mouse.move(rect.x+rect.width*.65,rect.y+rect.height*.4,{steps:5});await page.mouse.up();
          assert.notEqual(await modelViewer.locator('[data-nexus-angle]').getAttribute('data-nexus-angle'),'0','Mouse drag rotates the actual model');
          await gestureStage.focus();await gestureStage.press('Home');
          assert.equal(await modelViewer.locator('[data-nexus-angle]').getAttribute('data-nexus-angle'),'0');
          await gestureStage.press('ArrowRight');
          assert.equal(await modelViewer.locator('[data-nexus-angle]').getAttribute('data-nexus-angle'),'15','Keyboard rotates the model');
          await gestureStage.press('=');
          assert.equal(await nexusScene.locator('.gs-nexus-inspector-controls output').innerText(),'125%','Keyboard zoom shares inspector state');
          await gestureStage.press('Home');
          assert.equal(await nexusScene.locator('.gs-nexus-inspector-controls output').innerText(),'100%');
          await light.click();
          assert.equal(await modelViewer.count(),0,'Light mode releases model renderer');
          assert.equal(await nexusScene.locator('[data-nexus-model-toggle]').isDisabled(),true);
          await nexusScene.locator('.gs-nexus-inspector').getByRole('button',{name:'დახურვა',exact:true}).click();


          // Unlike the procedural smoke above, exercise a real licensed GLB request.
          await light.click();
          await nexusScene.locator('[data-nexus-audience="men"]').click();
          await nexusScene.locator('.gs-nexus-style-controls button').first().click();
          await nexusScene.locator('[data-nexus-slot="shoes"] .gs-nexus-inspect-button').click();
          const assetResponse=page.waitForResponse(response=>new URL(response.url()).pathname==='/nexus-models/shopify-sneaker-beach-v1.glb');
          await nexusScene.locator('[data-nexus-model-toggle]').click();
          const response=await assetResponse;
          assert.equal(response.ok(),true,'Licensed GLB must be served by the build');
          const bytes=await response.body();
          assert.equal(bytes.readUInt32LE(0),0x46546c67,'GLB response must not be SPA HTML');
          await nexusScene.locator('[data-nexus-asset-state="custom"],[data-nexus-asset-state="fallback"]').waitFor({state:'visible',timeout:20000});
          assert.equal(await modelViewer.getAttribute('data-nexus-configured-quality'),'authored');
          const customReady=await modelViewer.locator('[data-nexus-asset-state="custom"]').count()===1&&await modelViewer.locator('[data-nexus-renderer="gpu"]').count()===1;
          assert.equal(await modelViewer.getAttribute('data-nexus-visible-quality'),customReady?'authored':'procedural','Fallback must never be described as authored geometry');
          await capture(page,'nexus-authored-asset-view',width);
          await nexusScene.locator('.gs-nexus-inspector').getByRole('button',{name:'დახურვა',exact:true}).click();
          if(width===390||width===1920){
            await nexusScene.locator('.gs-nexus-style-controls button').last().click();
            await nexusScene.locator('[data-nexus-slot="accessory"] .gs-nexus-inspect-button').click();
            const watchRequest=page.waitForResponse(response=>new URL(response.url()).pathname==='/nexus-models/chadwick-chronograph-gold-v1.glb');
            await nexusScene.locator('[data-nexus-model-toggle]').click();
            const watch=await watchRequest;
            assert.ok(watch.ok(),'Chronograph GLB is served');
            const binary=await watch.body();
            assert.equal(binary.readUInt32LE(0),0x46546c67,'Chronograph response is GLB');
            assert.equal(binary.length,1921256,'Chronograph asset has expected bytes');
            await modelViewer.locator('[data-nexus-asset-state="custom"],[data-nexus-asset-state="fallback"]').waitFor({state:'visible',timeout:20000});
            assert.equal(await modelViewer.getAttribute('data-nexus-configured-quality'),'authored');
            const visibleWatch=await modelViewer.locator('[data-nexus-asset-state="custom"]').count()===1&&await modelViewer.locator('[data-nexus-renderer="gpu"]').count()===1;
            assert.equal(await modelViewer.getAttribute('data-nexus-visible-quality'),visibleWatch?'authored':'procedural');
            await capture(page,'nexus-chronograph-view',width);
            await nexusScene.locator('.gs-nexus-inspector').getByRole('button',{name:'დახურვა',exact:true}).click();
          }
          await light.click();

          const overflow=await nexusScene.evaluate(root=>{const outer=root.getBoundingClientRect();return [...root.querySelectorAll('button,a')].filter(el=>{const box=el.getBoundingClientRect();return box.width&&box.height&&(box.left<outer.left-2||box.right>outer.right+2||box.height<43.5);}).map(el=>el.textContent);});
          assert.deepEqual(overflow,[],'NEXUS controls stay bounded with accessible tap targets');
          await nexus.getByRole('button',{name:'ნახვის დახურვა',exact:true}).click();
          assert.equal(await nexusScene.count(),0,'Closing preview releases optional scene');
          assert.deepEqual(writes,[],'NEXUS preview does not persist changes');
          const studio=shell.locator('[data-character-studio]');
          await studio.waitFor({state:'visible'});
          assert.equal(await studio.locator('.gs-character-roster button[aria-pressed][type="button"]').count(),12,'twelve character cards');
          for(const label of ['კომპიუტერი','ტელეფონი'])assert.equal(await studio.getByRole('button',{name:label,exact:true}).count(),1,'one viewport control per device');
          assert.equal(await studio.locator('.gs-character-extra-controls button[aria-pressed]').count(),2,'two independent feature toggles');
          const motion=studio.locator('[data-character-motion]');
          await motion.locator('summary').click();
          await motion.getByLabel('პერსონაჟის გამოჩენის რეჟიმი').selectOption('performer');
          const controls=motion.locator('[data-character-performer-controls]');
          await controls.getByLabel('Performer — ტელეფონის ზომა',{exact:true}).fill('144');
          await controls.getByLabel('საერთო შოუს სცენარი',{exact:true}).selectOption('rope');
          await controls.getByLabel('ინდივიდუალური Performer',{exact:true}).selectOption('robot');
          await controls.getByLabel('პერსონაჟის სცენარი',{exact:true}).selectOption('swing');
          await controls.getByLabel('ტელეფონის ინდივიდუალური ზომა',{exact:true}).selectOption('160');
          await controls.getByLabel('სალტო',{exact:true}).uncheck();
          assert.equal(await controls.getByLabel('სალტო',{exact:true}).isChecked(),false);
          assert.equal(await controls.getByLabel('პერსონაჟის სცენარი',{exact:true}).inputValue(),'swing');
          await motion.getByLabel('პერსონაჟის გამოჩენის რეჟიმი').selectOption('greeting');
          await studio.getByRole('button',{name:/Mini Robot/}).click();
          const selectedCharacter=studio.locator('.gs-character-roster > button[aria-pressed="true"]');
          assert.equal(await selectedCharacter.count(),1,'Exactly one roster selection');
          assert.match(await selectedCharacter.innerText(),/Mini Robot/,'Clicked character is the actual selected roster item');
          assert.equal(await selectedCharacter.evaluate(el=>getComputedStyle(el).transitionDuration),'0s','Roster selection cannot defer the semantic palette through a transition');
          const selectedPalette=await selectedCharacter.evaluate(el=>{const s=getComputedStyle(el);return [s.color,s.backgroundColor];});
          assert.deepEqual(selectedPalette,['rgb(20, 89, 74)','rgb(223, 243, 235)'],'Selected character retains a readable paired palette');
          const securityWarning=shell.locator('[data-admin-pro-security-warning]');
          const securityPalette=await securityWarning.evaluate(el=>{const s=getComputedStyle(el);return [s.color,s.backgroundColor];});
          assert.deepEqual(securityPalette,['rgb(117, 67, 0)','rgb(255, 240, 204)'],'Account security notice remains readable');
          await studio.getByRole('button',{name:'ტელეფონი',exact:true}).click();
          await studio.getByRole('button',{name:'ანიმაციის გაშვება'}).click();
          await studio.locator('[data-character-playback][data-playing="true"] .gs-character-preview-scene').waitFor({state:'visible',timeout:10000});
          assert.match(await studio.locator('[data-character-playback][data-playing="true"] .gs-character-preview-scene').innerText(),/Mini Robot/);
          const visitorScene=studio.locator('[data-character-playback] .gs-character-preview-scene');
          assert.equal(await visitorScene.getAttribute('data-character-visitor-preview'),'true');
          assert.equal(await visitorScene.getAttribute('data-character-details'),'compact');
          assert.equal(await visitorScene.locator('.gs-character-bubble').evaluate(n=>getComputedStyle(n).animationName),'none');
          await studio.locator('[data-character-visitor-preview-toggle]').click();
          assert.equal(await visitorScene.getAttribute('data-character-details'),'expanded');
          await studio.locator('[data-character-visitor-preview-toggle]').click();
          assert.equal(await visitorScene.getAttribute('data-character-details'),'compact');
          assert.equal(await page.locator('.gs-character-scene:not(.gs-character-preview-scene)').count(),0,'Admin preview does not start public mascot');
          const box=await studio.locator('[data-character-playback]').boundingBox();
          assert.ok(box.width<=321,'Phone preview is constrained to phone width');
          const appearance=studio.locator('[data-character-appearance]');
          await appearance.locator('summary').click();
          await appearance.getByLabel('ტელეფონზე ზომა',{exact:true}).fill('96');
          await appearance.getByLabel('პერსონაჟის ფერი',{exact:true}).fill('#123456');
          await appearance.getByLabel('მისალმების ფონი',{exact:true}).fill('#000000');
          await appearance.getByLabel('ბუშტის ფორმა').selectOption('pill');
          const live=appearance.locator('.gs-character-preview-scene');
          assert.equal(await live.locator('.gs-character-figure').evaluate(n=>getComputedStyle(n).width),'96px');
          assert.equal(await live.locator('.gs-character-bubble').evaluate(n=>getComputedStyle(n).backgroundColor),'rgb(0, 0, 0)');
          assert.equal(await live.locator('.gs-character-bubble').evaluate(n=>getComputedStyle(n).color),'rgb(255, 255, 255)');
          assert.equal(await live.locator('.gs-character-bubble').evaluate(n=>getComputedStyle(n).borderTopLeftRadius),'28px');
          assert.ok(await live.locator('svg stop[stop-color="#123456"]').count()>0);
          assert.equal(await live.locator('svg[data-character-render="dimensional"][data-character-model="robot"]').count(),1);
          const gradientIds=await studio.locator('svg.gs-character-art defs [id]').evaluateAll(nodes=>nodes.map(n=>n.id));
          assert.equal(new Set(gradientIds).size,gradientIds.length,'Every character preview has independent lighting definitions');
          assert.equal(await studio.locator('button[aria-pressed] svg[data-character-model]').count(),12);
          assert.equal(await studio.locator('button[aria-pressed] svg[data-character-material="metal"]').count(),2);
          assert.equal(await studio.locator('button[aria-pressed] svg[data-character-material="feathers"]').count(),1);
          assert.equal(await studio.locator('button[aria-pressed] svg[data-character-material="fur"]').count(),7);
          assert.equal(await studio.locator('button[aria-pressed] .gs-character-head').count(),12);
          await appearance.getByRole('button',{name:'ვიზუალური პარამეტრების აღდგენა'}).click();
          assert.equal(await live.locator('.gs-character-figure').evaluate(n=>getComputedStyle(n).width),'92px');
          const greetings=studio.locator('[data-character-greetings]');
          await greetings.locator('summary').click();
          await greetings.getByLabel('მისალმების რეჟიმი').selectOption('library');
          await greetings.getByLabel('ფრაზა 1',{exact:true}).fill('Fixture greeting library');
          await greetings.getByLabel('ვიზუალური ეფექტი').selectOption('sparkles');
          await greetings.getByLabel('მომხმარებელს შეუძლია საპასუხოდ ხელი დაუქნიოს').check();
          await studio.getByRole('button',{name:'ანიმაციის გაშვება'}).click();
          const greetingPlayback=studio.locator('[data-character-playback][data-playing="true"] .gs-character-preview-scene');
          await greetingPlayback.waitFor({state:'visible',timeout:10000});
          assert.match(await greetingPlayback.innerText(),/Fixture greeting library/);
          const greetingDisclosure=greetingPlayback.locator('.gs-character-details-toggle');
          const waveButton=greetingPlayback.getByRole('button',{name:/ხელის დაქნევა/});
          assert.equal(await greetingDisclosure.getAttribute('aria-expanded'),'false','Visitor playback starts compact');
          assert.equal(await waveButton.isVisible(),false,'Reply gesture is hidden until disclosure opens');
          await greetingDisclosure.click();
          assert.equal(await greetingDisclosure.getAttribute('aria-expanded'),'true');
          await waveButton.waitFor({state:'visible',timeout:3000});
          await waveButton.click();
          assert.match(await greetingPlayback.innerText(),/ვაშა!/);
          assert.equal(await greetingPlayback.getAttribute('data-motion'),'celebrate');
          await greetingPlayback.waitFor({state:'detached',timeout:15000});
          const calendar=studio.locator('[data-character-calendar]');
          await calendar.locator('summary').click();
          await calendar.getByRole('button',{name:'ღონისძიების დამატება'}).click();
          await calendar.getByLabel('ღონისძიება',{exact:true}).waitFor({state:'visible',timeout:10000});
          await calendar.getByLabel('თემა',{exact:true}).selectOption('newyear');
          await calendar.getByLabel('მისალმება (ka)',{exact:true}).fill('Fixture calendar greeting');
          await studio.getByLabel('საიტზე ჩართვა',{exact:true}).check();
          await calendar.getByLabel('კალენდრის ჩართვა',{exact:true}).check();
          await calendar.getByLabel('ღონისძიება ჩართულია',{exact:true}).check();
          assert.match(await calendar.innerText(),/მოქმედი: ახალი ღონისძიება/);
          await calendar.getByRole('button',{name:'ღონისძიების ანიმაციის ნახვა'}).click();
          const eventScene=calendar.locator('.gs-character-preview-scene');
          await eventScene.waitFor({state:'visible',timeout:12000});
          assert.match(await eventScene.innerText(),/Fixture calendar greeting/);
          // The loading/fallback state deliberately keeps the hidden canvas mounted.
          // Count only the visible renderer and still require the selected Panda identity.
          const visiblePanda=eventScene.locator('svg[data-character-model="panda"]:visible, [data-character-3d-model="panda"][data-character-3d="ready"] canvas:visible');
          await visiblePanda.waitFor({state:'visible'});
          assert.equal(await visiblePanda.count(),1);
          await calendar.locator('summary').click();
          await eventScene.waitFor({state:'detached'});
          const scenarios=studio.locator('[data-character-scenarios]');
          await scenarios.locator('summary').click();
          await scenarios.getByLabel('სცენარი',{exact:true}).selectOption('cart');
          await scenarios.getByLabel('სცენარის პერსონაჟი').selectOption('panda');
          await scenarios.getByLabel('სცენარის ტექსტი').fill('Fixture cart scene');
          assert.match(await scenarios.locator('.gs-character-context').innerText(),/Tech Panda.*Fixture cart scene/s);
          const presets=studio.locator('[data-character-presets]');
          await presets.getByLabel('მზა რეჟიმი').selectOption('active');
          await presets.locator('[data-character-apply-preset]').click();
          await presets.locator('[data-character-undo-preset]').waitFor({state:'visible'});
          assert.equal(await presets.locator('.gs-concierge-summary [data-enabled="true"]').count(),5);
          const roster=studio.locator('.gs-character-roster');
          assert.ok(await roster.evaluate(n=>getComputedStyle(n).gridTemplateColumns.split(' ').length)>=2,'Mobile roster must have at least two columns');
          const demo=studio.locator('[data-character-functional-preview]');
          await demo.getByRole('button',{name:'გამოცდის გახსნა'}).click();
          await demo.locator('[data-character-next-tip]').click();
          assert.ok(await demo.locator('[data-character-advice]').innerText());
          const sample=await demo.locator('[data-character-product]').getAttribute('data-character-product');
          await demo.locator('[data-character-next-product]').click();
          assert.notEqual(await demo.locator('[data-character-product]').getAttribute('data-character-product'),sample);
          await demo.locator('[data-character-product]').click();
          assert.match(await demo.locator('[role="status"]').last().innerText(),/საცდელი მოქმედება/);
          await demo.getByRole('button',{name:'გამოცდის დახურვა'}).click();
          await presets.locator('[data-character-undo-preset]').click();
          assert.equal(await presets.locator('[data-character-undo-preset]').count(),0);
          await presets.locator('[data-character-complete-setup]').click();
          await presets.locator('[data-character-undo-preset]').waitFor({state:'visible'});
          assert.match(await studio.locator('[data-character-profiles] summary').innerText(),/12\/12/);
          await demo.getByRole('button',{name:'გამოცდის გახსნა'}).click();
          await demo.locator('[data-character-help="budget"]').click();
          assert.match(await demo.locator('[role="status"]').last().innerText(),/ბიუჯეტური/);
          await demo.getByRole('button',{name:'გამოცდის დახურვა'}).click();
          await presets.locator('[data-character-undo-preset]').click();
          const profiles=studio.locator('[data-character-profiles]');
          await profiles.locator('summary').click();
          await profiles.getByLabel('ინდივიდუალური პერსონაჟი').selectOption('owl');
          await profiles.getByRole('button',{name:'რეკომენდებული როლის გამოყენება'}).click();
          assert.equal(await profiles.getByLabel('რჩევის მიმართულება').inputValue(),'details');
          await profiles.getByLabel('ინდივიდუალური მისალმება',{exact:true}).fill('Fixture owl profile');
          assert.match(await profiles.locator('.gs-character-preview-scene').innerText(),/Fixture owl profile/);
          await profiles.locator('[data-character-all-roles]').click();
          assert.match(await profiles.locator('summary').innerText(),/12\/12/);
          assert.equal(await profiles.getByLabel('ინდივიდუალური მისალმება',{exact:true}).inputValue(),'Fixture owl profile');
          await profiles.getByLabel('ინდივიდუალური პერსონაჟი').selectOption('deal');
          assert.equal(await profiles.getByLabel('სასურველი განყოფილება').inputValue(),'flash');
          await profiles.locator('summary').click();
          assert.match(await scenarios.locator('.gs-character-context').innerText(),/Tech Panda.*Fixture cart scene/s);
        }
        if(tab==='admin_visual_editor'){
          assert.ok(moduleRequests.has('AdminPanelVisualEditor'),'Admin editor loads on entering its section');
          const editor=shell.locator('.admin-visual-editor-panel');
          const appearanceControl=shell.getByRole('group',{name:'ადმინპანელის გარეგნობა',exact:true});
          const studioButton=appearanceControl.getByRole('button',{name:'ახალი Studio',exact:true});
          const savedButton=appearanceControl.getByRole('button',{name:'შენახული დიზაინი',exact:true});
          assert.equal(await shell.getAttribute('data-admin-appearance'),'studio');
          const beforeAppearance=await shell.evaluate(node=>getComputedStyle(node).getPropertyValue('--admin-vd-primaryButtonBackground-active').trim());
          await savedButton.click();
          await page.waitForFunction(()=>document.querySelector('.admin-dashboard-shell')?.getAttribute('data-admin-appearance')==='saved');
          assert.equal(await shell.getAttribute('data-admin-appearance'),'saved');
          assert.equal(await savedButton.getAttribute('aria-pressed'),'true');
          assert.equal(await studioButton.getAttribute('aria-pressed'),'false');
          await studioButton.focus();
          await studioButton.press('Enter');
          await page.waitForFunction(()=>document.querySelector('.admin-dashboard-shell')?.getAttribute('data-admin-appearance')==='studio');
          assert.equal(await shell.getAttribute('data-admin-appearance'),'studio');
          assert.equal(await studioButton.getAttribute('aria-pressed'),'true');
          assert.equal(await shell.evaluate(node=>getComputedStyle(node).getPropertyValue('--admin-vd-primaryButtonBackground-active').trim()),beforeAppearance,'Returning to Studio restores the original palette token');
          assert.deepEqual(writes,[],'Appearance switching never persists or publishes a design');
          const jumps=editor.locator('.admin-unified-editor-jumps');
          await jumps.getByRole('button',{name:'ფერები / PRO',exact:true}).click();
          const palette=editor.locator('[data-admin-studio-group="palette"]');
          assert.ok(await palette.evaluate(node=>node.open),'Shortcut opens existing palette without modifying a setting');
          await palette.locator(':scope > summary').click();
          assert.deepEqual(writes,[],'Opening editor sections never writes settings');
          const editorPaint=await shell.locator('.admin-visual-editor-panel > .admin-unified-editor-header').evaluate(node=>{const s=getComputedStyle(node);return {radius:parseFloat(s.borderTopLeftRadius),shadow:s.boxShadow};});
          assert.ok(editorPaint.radius>=14&&editorPaint.shadow!=='none','Emerald editor chrome retains depth');
          // Exercise the actual preview's document-capture guard against a
          // populated support ticket, without allowing any server mutation.
          const previewModule=editor.locator('[data-admin-pro-editor-preview-tools] select');
          const initialModule=await previewModule.inputValue();
          await previewModule.selectOption('support');
          const previewTicket=shell.locator('.admin-support-ticket').first();
          await previewTicket.waitFor({state:'visible'});
          const previewStatus=previewTicket.locator('[data-admin-pro-ticket-status]');
          const beforeStatus=await previewStatus.getAttribute('data-admin-pro-ticket-status');
          const statusAction=previewTicket.locator('.admin-support-status-actions > button[aria-pressed="false"]:not(:disabled)').first();
          await statusAction.waitFor({state:'visible'});
          const intercepted=await statusAction.evaluate(button=>{
            const click=new MouseEvent('click',{bubbles:true,cancelable:true});
            const keyboard=new KeyboardEvent('keydown',{key:'Enter',bubbles:true,cancelable:true});
            const clickCancelled=!button.dispatchEvent(click)&&click.defaultPrevented;
            const keyCancelled=!button.dispatchEvent(keyboard)&&keyboard.defaultPrevented;
            return {clickCancelled,keyCancelled};
          });
          assert.deepEqual(intercepted,{clickCancelled:true,keyCancelled:true},'Real admin preview blocks pointer and keyboard status actions');
          assert.equal(await previewStatus.getAttribute('data-admin-pro-ticket-status'),beforeStatus,'Preview cannot change ticket status');
          assert.deepEqual(writes,[],'Preview actions cannot call a mutation endpoint');
          await previewModule.selectOption(initialModule);
        }
        if(tab==='banners'){
          const studio=shell.locator('[data-banner-studio-pro="true"]');
          const title=studio.getByRole('textbox',{name:'ბანერის სათაური',exact:true});
          const photo=studio.getByLabel('ბანერის ფოტოს არჩევა',{exact:true});
          const headerActions=shell.locator('.admin-pro-header-actions > button');
          await title.fill('იზოლირებული ტესტური ბანერი');
          for(const action of await headerActions.all())assert.ok(await action.isDisabled(),'Unapplied banner form blocks shared header actions');
          await photo.setInputFiles({name:'invalid.png',mimeType:'image/png',buffer:Buffer.from('not a photo')});
          await studio.locator('[data-banner-feedback="error"]').waitFor({state:'visible'});
          assert.equal(await title.inputValue(),'იზოლირებული ტესტური ბანერი','Invalid file preserves entered title');
          const image=Buffer.from(await page.evaluate(()=>{const canvas=document.createElement('canvas');canvas.width=1;canvas.height=1;return canvas.toDataURL('image/png').split(',')[1];}),'base64');
          await photo.setInputFiles({name:'fixture.png',mimeType:'image/png',buffer:image});
          await studio.getByRole('button',{name:'ფოტოს წინასწარი ნახვა',exact:true}).waitFor({state:'visible'});
          await studio.getByRole('button',{name:'ფოტოს წინასწარი ნახვა',exact:true}).click();
          await studio.locator('.admin-banner-editor-preview img').waitFor({state:'visible'});
          await studio.locator('.admin-banner-editor-preview').getByText('ფოტოს ზომა: 1 × 1 px',{exact:true}).waitFor({state:'visible'});
          await studio.getByRole('button',{name:'გაუქმება',exact:true}).click();
          assert.equal(await title.inputValue(),'','Cancel clears only the unapplied form');
          const query=studio.getByRole('searchbox');
          await query.fill('fixture-no-match-banner-7c1');
          assert.equal(await studio.locator('.admin-banner-card').count(),0,'Unmatched search hides all banner cards');
          await studio.getByRole('button',{name:'გასუფთავება',exact:true}).click();
          assert.equal(await query.inputValue(),'');
          assert.deepEqual(writes,[],'Banner preview and search never call mutation endpoints');
          console.log('PASS isolated banner file validation, preview, cancellation and search at '+width+'px');
        }
        if(tab==='products'){
          const productSearch=shell.getByRole('searchbox',{name:'პროდუქტის ძებნა'});
          await productSearch.fill('fixture-no-match-9d776');
          await shell.getByRole('button',{name:'ფილტრების გასუფთავება',exact:true}).first().click();
          assert.equal(await productSearch.inputValue(),'','Catalogue reset restores search');
          assert.ok(await shell.locator('.admin-pro-product-result-row').isVisible());
          const list=shell.locator('.admin-products-list');
          const rowCount=await list.locator('.admin-product-row').count();
          await shell.locator('.admin-catalogue-mode button').nth(1).click();
          assert.equal(await list.getAttribute('data-admin-catalogue-view'),'cards');
          assert.equal(await list.locator('.admin-product-row').count(),rowCount);
          await shell.locator('.admin-catalogue-mode button').first().click();
          assert.equal(await list.getAttribute('data-admin-catalogue-view'),'compact');
          const quality=shell.locator('.admin-catalogue-quality-filters');
          await quality.locator('button').nth(2).click();
          assert.equal(await quality.locator('button').nth(2).getAttribute('aria-pressed'),'true');
          await shell.getByRole('button',{name:'ფილტრების გასუფთავება',exact:true}).first().click();
          assert.equal(await quality.locator('button').first().getAttribute('aria-pressed'),'true');
          assert.equal(await list.locator('.admin-product-row').count(),rowCount);
          assert.deepEqual(writes,[],'Product display and quality filters are read-only');
          const gallery=shell.locator('#admin-workspace-product-gallery');
          // Deterministic large JPEG, locally generated; no actual Storage writes.
          const bytes=await page.evaluate(async()=>{
            const canvas=document.createElement('canvas');canvas.width=2400;canvas.height=1600;
            const ctx=canvas.getContext('2d'),data=ctx.createImageData(canvas.width,canvas.height);
            let state=123456;
            for(let i=0;i<data.data.length;i+=4){
              state=(Math.imul(state,1664525)+1013904223)>>>0;
              const v=(state>>>24)&255;
              data.data[i]=v;data.data[i+1]=v;data.data[i+2]=v;data.data[i+3]=255;
            }
            ctx.putImageData(data,0,0);
            const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',0.92));
            return Array.from(new Uint8Array(await blob.arrayBuffer()));
          });
          assert.ok(bytes.length>128*1024&&bytes.length<=5*1024*1024);
          // Chromium canvas JPEGs may contain an ICC APP2 segment. The production
          // optimizer deliberately preserves those. Strip APP2 only from this
          // synthetic sRGB fixture, never from a user's uploaded image.
          const original=Buffer.from(bytes);
          assert.equal(original.readUInt16BE(0),0xffd8);
          const parts=[original.subarray(0,2)];
          let offset=2, app2Count=0, scanFound=false;
          while(offset<original.length){
            const start=offset;
            assert.equal(original[offset++],0xff);
            while(original[offset]===0xff)offset++;
            const marker=original[offset++];
            if(marker===0xda){parts.push(original.subarray(start));scanFound=true;break;}
            assert.ok(marker!==0xd9&&offset+2<=original.length);
            const length=original.readUInt16BE(offset);
            assert.ok(length>=2&&offset+length<=original.length);
            offset+=length;
            if(marker===0xe2)app2Count++;
            else parts.push(original.subarray(start,offset));
          }
          assert.ok(scanFound,'Synthetic JPEG contains a scan');
          const eligible=Buffer.concat(parts);
          assert.ok(eligible.length>128*1024&&eligible.length<=5*1024*1024);
          const thumbnail=shell.locator('.admin-product-gallery-thumbnail img').first();
          const remove=()=>shell.getByRole('button',{name:'ფოტო 1 — წაშლა',exact:true}).click();
          if(app2Count){
            await gallery.setInputFiles({name:'profiled.jpg',mimeType:'image/jpeg',buffer:original});
            await thumbnail.waitFor({state:'visible',timeout:20000});
            const preserved=await thumbnail.getAttribute('src');
            assert.ok(preserved==='data:image/jpeg;base64,'+original.toString('base64'),'ICC JPEG must be retained byte for byte');
            await remove();
            await thumbnail.waitFor({state:'detached'});
          }
          await gallery.setInputFiles({name:'fixture.jpg',mimeType:'image/jpeg',buffer:eligible});
          await thumbnail.waitFor({state:'visible',timeout:20000});
          assert.equal(await thumbnail.evaluate(el=>getComputedStyle(el).objectFit),'contain','Photo preview preserves the full composition');
          const galleryLayout=await thumbnail.evaluate(img=>{
            const card=img.closest('.admin-workspace-gallery-card');
            const action=card.querySelector('.admin-product-gallery-remove');
            const photo=img.getBoundingClientRect(),button=action.getBoundingClientRect();
            return {height:button.height,below:button.top>=photo.bottom-2,position:getComputedStyle(action).position};
          });
          assert.ok(galleryLayout.height>=43.5&&galleryLayout.below&&galleryLayout.position==='static','Gallery removal stays below the photo and retains a touch target');
          assert.equal(await shell.locator('.admin-workspace-gallery-card[data-admin-video02-primary="true"]').count(),1,'Gallery marks exactly one primary photo');
          assert.ok(await shell.locator('.admin-workspace-gallery-primary').isVisible(),'Gallery primary photo label remains visible');
          const optimized=await thumbnail.getAttribute('src');
          assert.ok(optimized?.startsWith('data:image/webp;base64,'),'Eligible JPEG must convert to WebP');
          const encoded=Buffer.from(optimized.split(',')[1],'base64');
          assert.ok(encoded.length<=eligible.length*0.85,'WebP must save at least 15%');
          await page.waitForFunction(()=>{const img=document.querySelector('.admin-product-gallery-thumbnail img');return img?.naturalWidth===2048&&img?.naturalHeight===1365;});
          const gif=Buffer.from('R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7','base64');
          const gifSource='data:image/gif;base64,'+gif.toString('base64');
          await gallery.setInputFiles({name:'fixture.gif',mimeType:'image/gif',buffer:gif});
          const photos=shell.locator('.admin-product-gallery-thumbnail img');
          await photos.nth(1).waitFor({state:'visible',timeout:20000});
          assert.equal(await photos.nth(1).getAttribute('src'),gifSource);
          // A fixed mobile nav occupies part of the viewport. Scroll like a user
          // before clicking, and verify the actual hit target (no forced clicks).
          const clickPhotoOrder=async name=>{
            const control=shell.getByRole('button',{name,exact:true});
            await control.evaluate(el=>el.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'}));
            await page.waitForFunction(({name})=>{
              const el=[...document.querySelectorAll('.admin-workspace-gallery-card button')].find(button=>button.getAttribute('aria-label')===name);
              if(!el)return false;
              const r=el.getBoundingClientRect();
              const hit=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
              return !!hit&&el.contains(hit);
            },{name},{timeout:5000}).catch(async error=>{
              const state=await control.evaluate(el=>{
                const r=el.getBoundingClientRect(),hit=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
                const nav=document.querySelector('.admin-reference-mobile-nav');
                return {rect:r.toJSON(),hit:hit?.outerHTML.slice(0,350),nav:nav?.getBoundingClientRect().toJSON(),viewport:{width:innerWidth,height:innerHeight,scrollY,scrollHeight:document.scrollingElement?.scrollHeight},ancestors:[...(()=>{const parents=[];for(let p=el.parentElement;p&&parents.length<10;p=p.parentElement)parents.push(p);return parents;})()].map(p=>({class:p.className,overflow:getComputedStyle(p).overflow,scrollTop:p.scrollTop,scrollHeight:p.scrollHeight,clientHeight:p.clientHeight}))};
              });
              throw new Error(engine+' '+width+'px gallery reorder hit target unavailable: '+JSON.stringify(state)+'; '+error.message);
            });
            await control.click();
          };
          await clickPhotoOrder('ფოტო 2 — წინ გადატანა');
          assert.equal(await photos.first().getAttribute('src'),gifSource);
          assert.equal(await photos.nth(1).getAttribute('src'),optimized);
          assert.equal(await shell.locator('[data-admin-pro-product-photo-preview="true"]').getAttribute('src'),gifSource);
          assert.equal(await shell.locator('.admin-workspace-gallery-card[data-admin-video02-primary="true"]').count(),1);
          await clickPhotoOrder('ფოტო 1 — უკან გადატანა');
          assert.equal(await photos.first().getAttribute('src'),optimized);
          assert.equal(await photos.nth(1).getAttribute('src'),gifSource);
          await remove();
          assert.equal(await thumbnail.getAttribute('src'),gifSource);
          await remove();
          await thumbnail.waitFor({state:'detached'});
          assert.deepEqual(writes,[],'Photo preview and ordering do not persist or delete files');
        }
        if (tab === 'settings') {
          const fee = page.locator('#admin-workspace-delivery-tbilisi');
          const before = await fee.inputValue();
          await fee.fill('12.50');
          await shell.getByRole('button', { name: 'მონახაზის გაუქმება', exact: true }).click();
          assert.equal(await fee.inputValue(), before, 'Delivery draft cancellation restores the original value');
        }
        if(tab==='categories'){
          const actions=shell.locator('.admin-pro-header-actions');
          const save=actions.getByRole('button',{name:'მონახაზის შენახვა',exact:true});
          const publish=actions.getByRole('button',{name:'ცვლილებების გამოქვეყნება',exact:true});
          assert.ok(await save.isVisible() && await publish.isVisible(),'Owner can save and publish category changes directly');
          const name=shell.getByRole('textbox',{name:'კატეგორიის სახელწოდება',exact:true});
          await name.fill('Fixture unsaved category');
          assert.ok(await save.isDisabled() && await publish.isDisabled(),'Unapplied category edits block remote save and publish');
          await shell.getByRole('button',{name:'ფორმის გასუფთავება',exact:true}).click();
          assert.equal(await name.inputValue(),'','Clearing the category form preserves committed category data');
          assert.ok(await save.isEnabled() && await publish.isEnabled(),'Remote actions are available after clearing the unfinished form');
          const search=shell.locator('#admin-workspace-category-search');
          await search.fill('fixture-no-match-b31');
          await shell.getByRole('button',{name:'ძიების გასუფთავება',exact:true}).click();
          assert.equal(await search.inputValue(),'','Category search resets without mutations');
          assert.ok(await shell.locator('[data-admin-pro-category-summary]').isVisible());
        }
        if (tab === 'vendors') {
          const purchase = shell.locator('.admin-purchase-workspace');
          await purchase.locator('[data-purchase-state="ready"]').waitFor({state:'visible'});
          assert.equal(await purchase.getByRole('button',{name:'შესყიდვის მონახაზის შექმნა',exact:true}).isDisabled(),true);
          await purchase.getByRole('combobox',{name:'შესყიდვის სტატუსი',exact:true}).selectOption('partial');
          const supplier = shell.locator('.admin-supplier-workspace');
          await supplier.locator('[data-supplier-state="ready"]').waitFor({state:'visible'});
          assert.ok(moduleRequests.has('AdminSupplierWorkspace')&&moduleRequests.has('AdminPurchaseWorkspace'),'Vendor modules load on entering vendors');
          assert.equal(moduleRequests.has('AdminMarketingSegments'),false,'Marketing code still deferred');
          await supplier.getByRole('button',{name:'სერვერული საკომისიოს შეცვლა: Fixture supplier',exact:true}).click();
          const commission=supplier.getByRole('spinbutton',{name:'სერვერული საკომისიო'});
          await commission.fill('12.50');
          await supplier.getByRole('button',{name:'სერვერული რედაქტირების გაუქმება',exact:true}).click();
          assert.equal(await commission.inputValue(),'','Cancelling the server supplier draft must not write');
          await supplier.getByRole('combobox',{name:'სერვერული მომწოდებლის სტატუსი'}).selectOption('archived');
          assert.equal(await supplier.locator('.admin-supplier-card').count(),0);
          await supplier.getByRole('combobox',{name:'სერვერული მომწოდებლის სტატუსი'}).selectOption('all');
          assert.equal(await supplier.locator('.admin-supplier-card').count(),1);
          const supplierPaint=await supplier.locator('.admin-supplier-card').first().evaluate(node=>{const s=getComputedStyle(node);return {radius:parseFloat(s.borderTopLeftRadius),shadow:s.boxShadow};});
          assert.ok(supplierPaint.radius>=12&&supplierPaint.shadow!=='none','Emerald supplier card retains depth');
          assert.equal(await supplier.locator('[data-admin-pro-supplier-status="active"]').count(),1,'Active supplier status retains server identity');
          await supplier.locator('[data-video05-supplier-count="archived"]').click();
          assert.equal(await supplier.locator('.admin-supplier-card').count(),0);
          await supplier.locator('[data-video05-supplier-count="all"]').click();
          await supplier.getByRole('searchbox',{name:'სერვერული მომწოდებლის ძიება'}).fill('not-a-fixture');
          assert.equal(await supplier.locator('.admin-supplier-card').count(),0);
          await supplier.getByRole('button',{name:'ფილტრების გასუფთავება',exact:true}).click();
          assert.equal(await supplier.locator('.admin-supplier-card').count(),1);
          await purchase.locator('[data-video05-history-status="all"]').click();
          assert.equal(await purchase.getByRole('combobox',{name:'შესყიდვის სტატუსი',exact:true}).inputValue(),'all');
          assert.ok(await purchase.locator('.admin-video05-payment-zero').isVisible(),'Zero verified balance has no fabricated ratio');
          await shell.locator('.admin-video05-nav').getByRole('button',{name:'ლოკალური დაგეგმვა',exact:true}).click();
          assert.equal(await page.evaluate(()=>document.activeElement?.id),'admin-video05-local-title','Vendor jump focuses the actual local heading');
        }
        if (tab === 'users') {
          await page.locator('#admin-workspace-crm-filter').selectOption('vip');
          assert.ok(await shell.locator('[data-admin-pro-crm-summary]').isVisible());
          await shell.locator('.admin-workspace-crm-filters').getByRole('button',{name:'გასუფთავება',exact:true}).click();
          assert.equal(await shell.locator('#admin-workspace-crm-filter').inputValue(),'all');
          const crmPaint=await shell.locator('.admin-crm-panel').evaluate(node=>{const s=getComputedStyle(node);return {radius:parseFloat(s.borderTopLeftRadius),shadow:s.boxShadow};});
          assert.ok(crmPaint.radius>=14&&crmPaint.shadow!=='none','Emerald CRM workspace retains depth');
          const segments=shell.locator('.admin-marketing-segments');
          await segments.getByRole('combobox',{name:'სეგმენტის ფილტრი'}).selectOption('vip');
          const metric=segments.locator('[data-admin-segment-card] > p.text-white');
          await metric.waitFor({state:'visible'});
          assert.equal(await metric.count(),1,'VIP filter shows one segment');
          const segmentPaint=await segments.locator('[data-admin-segment-card]').first().evaluate(node=>{const s=getComputedStyle(node);return {radius:parseFloat(s.borderTopLeftRadius),shadow:s.boxShadow};});
          assert.ok(segmentPaint.radius>=12&&segmentPaint.shadow!=='none','Emerald marketing segment retains depth');
          const metricInk=await metric.evaluate(el=>getComputedStyle(el).color);
          assert.equal(metricInk,'rgb(21, 34, 41)','Segment number uses readable workspace foreground');
          const warning=segments.locator('.admin-marketing-campaigns > p.text-amber-200').first();
          const warningPalette=await warning.evaluate(el=>{const s=getComputedStyle(el);return [s.color,s.backgroundColor];});
          assert.deepEqual(warningPalette,['rgb(117, 67, 0)','rgb(255, 240, 204)'],'Sending restriction remains readable on a paired warning surface');
          await segments.locator('.admin-marketing-campaigns').getByRole('button',{name:'მონახაზის შენახვა'}).waitFor({state:'visible'});
          assert.ok(moduleRequests.has('AdminMarketingSegments'),'Marketing module loads on entering users');
          assert.equal(await segments.locator('.admin-marketing-campaigns').getByRole('button',{name:'მონახაზის შენახვა'}).isDisabled(),true);
        }
        if(tab==='discounts'){
          const workspace=shell.locator('[data-gs-flash-workspace="true"]');
          const pricing=shell.locator('[data-gs-flash-pricing="true"]');
          const design=shell.locator('[data-gs-flash-design="true"]');
          await workspace.getByRole('button',{name:'სახელი და დიზაინი',exact:true}).click();
          const editor=design.locator('[data-gs-flash-editor="true"]');
          await editor.waitFor({state:'visible',timeout:20000});
          assert.equal(await pricing.isVisible(),false);
          const modePalette=await workspace.locator('button[aria-pressed="true"]').evaluate(el=>{
            const style=getComputedStyle(el);return [style.color,style.backgroundColor];
          });
          const appearance=await shell.getAttribute('data-admin-appearance');
          const expectedModePalette=appearance==='studio'?['rgb(255, 255, 255)','rgb(8, 118, 91)']:['rgb(20, 89, 74)','rgb(223, 243, 235)'];
          assert.deepEqual(modePalette,expectedModePalette,'Active promotion mode uses the readable paired palette for the current appearance');
          const luminance=rgb=>rgb.match(/\d+/g).slice(0,3).map(Number).map(value=>value/255).map(value=>value<=0.04045?value/12.92:((value+0.055)/1.055)**2.4).reduce((sum,value,index)=>sum+value*[0.2126,0.7152,0.0722][index],0);
          const [textLuminance,backgroundLuminance]=modePalette.map(luminance);
          assert.ok((Math.max(textLuminance,backgroundLuminance)+0.05)/(Math.min(textLuminance,backgroundLuminance)+0.05)>=4.5,'Active promotion mode text meets WCAG AA contrast');
          const controls=editor.locator('[data-gs-campaign-controls="true"]');
          const name=controls.getByPlaceholder('მაგ. შავი პარასკევი');
          await name.waitFor({state:'visible'});
          const initialName=await name.inputValue();
          await controls.getByRole('button',{name:'შავი პარასკევი',exact:true}).click();
          assert.equal(await name.inputValue(),'შავი პარასკევი');
          await controls.getByRole('button',{name:'Black Friday',exact:true}).click();
          const preview=editor.locator('.gs-visual-preview-frame');
          await preview.locator('.gs-flash-sale-section[data-flash-campaign-theme="black-friday"]').waitFor({state:'visible',timeout:20000});
          assert.equal(await preview.locator('#gs-video-collections').count(),0,'Focused preview contains only campaign');
          // Device simulation is local only, including the measured actual width.
          await controls.getByRole('button',{name:'ცოცხალ Preview-ზე გადასვლა',exact:true}).click();
          await editor.getByRole('button',{name:'Mobile',exact:true}).click();
          const widthPicker=editor.locator('[data-gs-preview-width]');
          await widthPicker.selectOption('320');
          await page.waitForFunction(()=>{const el=document.querySelector('[data-gs-flash-editor] [data-gs-preview-measured-width]');const frame=document.querySelector('[data-gs-flash-editor] .gs-visual-preview-frame');return el&&frame&&Math.round(frame.getBoundingClientRect().width)<=320&&el.textContent.trim()===Math.round(frame.getBoundingClientRect().width)+' px';});
          await editor.getByRole('button',{name:'Tablet',exact:true}).click();
          await widthPicker.selectOption('600');
          assert.equal(await widthPicker.inputValue(),'600');
          await editor.getByRole('button',{name:'Mobile',exact:true}).click();
          assert.equal(await widthPicker.inputValue(),'320','Each device remembers its local preview width');
          await editor.getByRole('button',{name:'Desktop',exact:true}).click();
          await editor.getByRole('button',{name:'პარამეტრებზე გადასვლა',exact:true}).click();
          assert.equal(await name.inputValue(),'შავი პარასკევი','Preview resizing does not edit the campaign draft');
          // Exercise each new opt-in depth control against the actual campaign DOM.
          for(const [kind,attribute] of [['timer','data-flash-timer-style'],['flashCardStyle','data-flash-card-style'],['flashDiscountStyle','data-flash-discount-style'],['flashButtonStyle','data-flash-button-style']]){
            const selector='[data-sample-kind="'+kind+'"][data-sample-variant="depth"]';
            const choice=controls.locator('button:has('+selector+')');
            assert.equal(await choice.count(),1,'Each depth style has exactly one selectable button');
            const target=preview.locator('['+attribute+']');
            const previous=await target.getAttribute(attribute);
            if(previous!=='depth')await choice.click();
            assert.equal(await target.getAttribute(attribute),'depth','Depth style applied to actual preview');
            assert.equal(await choice.getAttribute('aria-pressed'),'true');
            if(previous!=='depth'){
              await editor.getByRole('button',{name:'გაუქმება',exact:true}).click();
              assert.equal(await target.getAttribute(attribute),previous,'Undo restores only the previous visual choice');
            }
          }
          assert.deepEqual(writes,[],'Depth controls and Undo are local draft changes');
          assert.equal(await editor.locator('input[type="file"][accept="image/jpeg,image/png,image/webp"]').isVisible(),true);
          await workspace.getByRole('button',{name:'ფასები და განრიგი',exact:true}).click();
          assert.equal(await pricing.isVisible(),true);
          assert.equal(await design.isVisible(),false);
          await workspace.getByRole('button',{name:'სახელი და დიზაინი',exact:true}).click();
          assert.equal(await name.inputValue(),'შავი პარასკევი','Switching workspace tabs retains draft edits');
          await editor.getByRole('button',{name:'გაუქმება',exact:true}).click();
          await editor.getByRole('button',{name:'გაუქმება',exact:true}).click();
          assert.equal(await name.inputValue(),initialName);
          assert.ok(await editor.evaluate(el=>el.scrollWidth<=el.clientWidth+2),'Focused editor does not overflow at '+width);
          await workspace.getByRole('button',{name:'ფასები და განრიგი',exact:true}).click();
          assert.deepEqual(writes,[],'Flash editor preview and subtab switching do not publish or change prices');
          console.log('PASS focused Flash Studio at '+width+'px');
        }
        if (tab === 'visual_editor') {
          const editor=shell.locator('.gs-storefront-visual-editor');
          const frame=editor.locator('.gs-visual-preview-frame');
          const library=editor.locator('.gs-storefront-design-templates');
          await library.locator('summary').click();
          // Exercise the actual owner-facing toggle and preview, not just the
          // normalization helper. No save/publish writes are permitted here.
          const luxuryOn=library.getByRole('button',{name:'Luxury 3D-ის გამოყენება',exact:true});
          const luxuryOff=library.getByRole('button',{name:'წინა დიზაინზე დაბრუნება',exact:true});
          const priorTheme=await frame.getAttribute('data-gs-storefront-theme');
          const beforeLuxuryOrder=await frame.locator('.geostore-storefront').evaluate(el=>Array.from(el.querySelectorAll('[data-visual-editor-target="hero"],#gs-video-collections,#gs-video-catalog-anchor,#gs-catalog-products')).map(n=>n.id||'hero'));
          await luxuryOn.click();
          await frame.locator('[data-luxury-hero="true"]').waitFor({state:'visible'});
          assert.equal(await frame.getAttribute('data-gs-storefront-theme'),'luxury-3d','Owner draft activates Luxury preview');
          assert.equal(await luxuryOff.getAttribute('aria-pressed'),'true');
          assert.equal(await page.locator('.geostore-shell[data-gs-storefront-theme="luxury-3d"]').count(),0,'Luxury preview does not restyle the admin shell');
          await editor.getByRole('button',{name:'Mobile',exact:true}).click();
          await frame.locator('.gs-luxury-filter-disclosure').waitFor({state:'visible'});
          await editor.getByRole('button',{name:'Desktop',exact:true}).click();
          await luxuryOff.click();
          await luxuryOn.waitFor({state:'visible'});
          assert.equal(await frame.getAttribute('data-gs-storefront-theme'),priorTheme,'Previous renderer restored by owner toggle');
          assert.equal(await luxuryOn.getAttribute('aria-pressed'),'false');
          assert.deepEqual(await frame.locator('.geostore-storefront').evaluate(el=>Array.from(el.querySelectorAll('[data-visual-editor-target="hero"],#gs-video-collections,#gs-video-catalog-anchor,#gs-catalog-products')).map(n=>n.id||'hero')),beforeLuxuryOrder,'Previous DOM order restored');
          assert.deepEqual(writes,[],'Luxury activation and rollback stay in draft without live writes');
          await library.getByRole('textbox',{name:'შაბლონის სახელი',exact:true}).fill('Fixture design');
          await library.getByRole('button',{name:'მიმდინარე საიტის დიზაინის შენახვა',exact:true}).click();
          await library.getByText('Fixture design',{exact:true}).waitFor({state:'visible'});
          await editor.getByRole('button',{name:'გაუქმება',exact:true}).click();
          await library.getByText('Fixture design',{exact:true}).waitFor({state:'detached'});
          const sections=editor.locator('[data-gs-section-controls="true"]');
          await sections.locator(':scope > summary').click();
          const desktop=editor.getByRole('button',{name:'Desktop',exact:true});
          const mobile=editor.getByRole('button',{name:'Mobile',exact:true});
          const readOrder=()=>frame.locator('.geostore-storefront').evaluate(node=>{
            const category=node.querySelector('#gs-video-collections'),filter=node.querySelector('#gs-video-catalog-anchor');
            return Boolean(category&&filter&&(category.compareDocumentPosition(filter)&Node.DOCUMENT_POSITION_FOLLOWING));
          });
          await desktop.click();
          assert.equal(await readOrder(),true,'Default desktop categories precede filters');
          await mobile.click();
          await sections.getByRole('button',{name:'კატეგორიები ქვემოთ',exact:true}).click();
          assert.equal(await readOrder(),false,'Mobile order must actually change the DOM');
          await desktop.click();
          assert.equal(await readOrder(),true,'Mobile reorder must not alter desktop');
          await mobile.click();
          assert.equal(await readOrder(),false,'Mobile override survives switching view');
          await sections.getByRole('button',{name:'საერთო რიგის აღდგენა',exact:true}).click();
          assert.equal(await readOrder(),true,'Inheritance restores desktop order');
          const geometry=editor.locator('.gs-section-geometry');
          await geometry.locator('summary').click();
          await geometry.getByRole('combobox',{name:'დაშორების სექცია'}).selectOption('categories');
          await geometry.getByRole('slider',{name:'მაქსიმალური სიგანე',exact:true}).press('Home');
          const category=frame.locator('#gs-video-collections');
          assert.equal(await category.getAttribute('data-gs-section-width'),'true');
          assert.equal(await category.evaluate(node=>node.style.getPropertyValue('--gs-section-max-width')),'85%');
          await desktop.click();
          assert.equal(await category.getAttribute('data-gs-section-width'),null,'Mobile width cannot affect desktop');
          await mobile.click();
          assert.equal(await category.getAttribute('data-gs-section-width'),'true');
          await geometry.getByRole('button',{name:'საერთო მნიშვნელობის აღდგენა',exact:true}).last().click();
          assert.equal(await category.getAttribute('data-gs-section-width'),null,'Geometry reset removes explicit override');
          await desktop.click();
          assert.deepEqual(writes,[],'Local visual editor changes must not save or publish automatically');
          console.log('PASS isolated storefront editor: template undo, responsive DOM order and width inheritance at '+width+'px');
        }
        if (tab === 'support') {
          await page.locator('#admin-workspace-support-status').selectOption('ღია');
          assert.ok(await shell.locator('[data-admin-pro-support-summary]').isVisible());
          await shell.getByRole('button',{name:'ფილტრების გასუფთავება',exact:true}).click();
          assert.equal(await shell.locator('#admin-workspace-support-status').inputValue(),'all');
          const message= shell.locator('.admin-support-ticket-message').first();
          await message.waitFor({state:'visible'});
          const messageContrast=await message.evaluate(el=>{
            const style=getComputedStyle(el);
            const rgb=value=>value.match(/[\d.]+/g).slice(0,3).map(Number);
            const luminance=value=>rgb(value).map(v=>v/255).map(v=>v<=0.04045?v/12.92:((v+0.055)/1.055)**2.4).reduce((sum,v,i)=>sum+v*[0.2126,0.7152,0.0722][i],0);
            const a=luminance(style.webkitTextFillColor||style.color),b=luminance(style.backgroundColor);
            return (Math.max(a,b)+0.05)/(Math.min(a,b)+0.05);
          });
          assert.ok(messageContrast>=4.5,'Support message text meets WCAG AA normal-text contrast on its own surface');
          const supportPaint=await shell.locator('.admin-support-ticket').first().evaluate(node=>{const s=getComputedStyle(node);return {radius:parseFloat(s.borderTopLeftRadius),shadow:s.boxShadow};});
          assert.ok(supportPaint.radius>=12&&supportPaint.shadow!=='none','Emerald support card retains depth');
        }
      }
      assert.equal(visualBaseline.length,Object.keys(modules).length,'Every permitted module has a visual baseline');
      assert.equal(new Set(visualBaseline.map(row=>row.module)).size,Object.keys(modules).length);
      console.log('ADMIN_VISUAL_BASELINE '+JSON.stringify({engine,width,modules:visualBaseline}));
      if (width === widths[0]) {
        assert.equal(matrix.length, Object.keys(modules).length * auditWidths.length,'All modules measured at all requested widths');
        assert.equal(new Set(matrix.map(row=>row.module+':'+row.width)).size,matrix.length,'No duplicate device/module measurements');
        console.log('ADMIN_DEVICE_MATRIX '+JSON.stringify({engine,widths:auditWidths,measurements:matrix,failures:layoutFailures}));
      }
      assert.deepEqual(writes, [], 'Opening and filtering modules must not mutate live or fixture data');
      assert.deepEqual(errors, [], 'No uncaught owner workspace errors');
      console.log('PASS intercepted owner workspace: ' + width + 'px, ' + Object.keys(modules).length + ' actual modules, no writes');
    } finally { await context.close(); }
  }
  assert.deepEqual(layoutFailures, [], engine + ': device matrix has page/workspace overflow or navigation regressions');
}
