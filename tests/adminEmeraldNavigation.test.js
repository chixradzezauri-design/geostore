import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {findAdminEmeraldModules,getAdminEmeraldMobileShortcuts} from '../src/utils/adminEmeraldNavigation.js';
test('Emerald search returns only allowed navigation items and has no empty-query results',()=>{
 const items=[{id:'orders',label:'📦 შეკვეთები'},{id:'products',label:'🏷️ პროდუქტები'}];
 const before=structuredClone(items);
 assert.deepEqual(findAdminEmeraldModules(items,'  შეკვეთები '),[items[0]]);
 assert.deepEqual(findAdminEmeraldModules(items,'თანამშრომლები'),[]);
 assert.deepEqual(findAdminEmeraldModules(items,' '),[]);
 assert.deepEqual(findAdminEmeraldModules(null,'შეკვეთები'),[]);
 assert.deepEqual(items,before);
});
test('Emerald toolbar uses permission-filtered modules and existing navigation handler',()=>{
 const app=readFileSync(new URL('../src/components/AdminDashboardPro.jsx',import.meta.url),'utf8');
 const toolbar=readFileSync(new URL('../src/components/AdminEmeraldToolbar.jsx',import.meta.url),'utf8');
 assert.ok(app.includes('studioAppearance && <AdminEmeraldToolbar key={visibleAdminTab} items={visibleAdminNavigationItems} onNavigate={setAdminTab}'));
 assert.ok(toolbar.includes('if(!items.some(item=>item.id===id))return;'));
 assert.ok(toolbar.includes("items.find(item=>item.id==='support')"));
 assert.ok(toolbar.includes("items.find(item=>item.id==='messages')"));
 assert.doesNotMatch(toolbar,/localStorage|fetch\(|supabase/);
});

test('Emerald toolbar overrides legacy mobile full-width buttons while retaining keyboard focus',()=>{
 const css=readFileSync(new URL('../src/adminStudioWorkspace.css',import.meta.url),'utf8');
 const stage=css.split('/* Emerald 3D — Stage 9:')[1].split('/* Studio — narrow dashboard')[0];
 assert.match(stage,/\.admin-emerald-toolbar-actions > button \{[^}]*width: auto !important[^}]*min-height: 44px !important/);
 assert.match(stage,/\.admin-emerald-search-field:focus-within \{outline: 2px solid #08765b !important/);
 assert.doesNotMatch(stage,/display:\s*none|visibility:\s*hidden|pointer-events:/);
});

test('Reference mobile dock includes only caller-authorized shortcuts in stable order',()=>{
 const orders={id:'orders',label:'შეკვეთები'},products={id:'products',label:'პროდუქტები'};
 const items=[products,{id:'staff'},orders];const before=structuredClone(items);
 assert.deepEqual(getAdminEmeraldMobileShortcuts(items).map(i=>i.id),['orders','products']);
 assert.deepEqual(items,before);assert.deepEqual(getAdminEmeraldMobileShortcuts(null),[]);
 const app=readFileSync(new URL('../src/components/AdminDashboardPro.jsx',import.meta.url),'utf8');
 const toolbar=readFileSync(new URL('../src/components/AdminEmeraldToolbar.jsx',import.meta.url),'utf8');
 assert.ok(app.includes('!selectedOrderForModal && !reactivationOrder && <AdminEmeraldMobileNav items={visibleAdminNavigationItems}'));
 assert.ok(toolbar.includes("picker.focus({preventScroll:true})"));assert.ok(toolbar.includes("if(!items.some(x=>x.id===item.id))return;"));
});
