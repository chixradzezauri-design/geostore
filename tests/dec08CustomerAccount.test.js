import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const app=readFileSync(new URL('../src/App.jsx',import.meta.url),'utf8');
const css=readFileSync(new URL('../src/luxury3dResponsive.css',import.meta.url),'utf8');
test('account shortcuts keep owner gating and focus their actual targets',()=>{
 assert.ok(app.includes('id="gs-profile-statistics" tabIndex={-1}'));
 assert.ok(app.includes('id="gs-profile-pro-orders" tabIndex={-1}'));
 assert.ok(app.includes("document.getElementById('gs-profile-statistics');target?.focus({preventScroll:true})"));
 assert.ok(app.includes('activeCartOwnerRef.current.userId === currentUser.id && <div id="gs-profile-statistics"'));
});
test('account empty history remains distinct from loading and errors',()=>{
 const error=app.indexOf('myOrdersError && myOrders.length === 0 ?');
 const empty=app.indexOf('gs-profile-empty-orders',error);
 assert.ok(error>=0&&empty>error);
 assert.ok(app.slice(error,empty).includes('myOrders.length === 0 ?'));
 assert.ok(app.includes('onClick={()=>setActiveTab(\'store\')}>'));
 assert.match(css,/gs-profile-statistics-shortcut \{grid-column:1\/-1/);
});
