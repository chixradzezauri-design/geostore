import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {activateAdminCommandDisclosure} from '../src/utils/adminCommandDisclosure.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('operations disclosure preserves native semantics and one explicit activation route',()=>{
 const app=read('src/components/AdminDashboardPro.jsx');
 const css=read('src/adminCommandDisclosure.css');
 assert.ok(app.includes("import '../adminCommandDisclosure.css';"));
 const summary=app.match(/<summary id="admin-reference-operations-label"[^>]*>/)?.[0];
 assert.ok(summary);
 assert.match(summary,/onClick=\{activateAdminCommandDisclosure\}/);
 assert.doesNotMatch(summary,/onKeyDown|onPointerDown/);
 assert.match(css,/\.admin-reference-operations > summary > \.admin-reference-operations-row \*\s*\{\s*pointer-events: none !important;/);
 assert.ok(read('tests/browser/adminWorkspaceSmoke.mjs').includes('Keyboard opens operations'));
});

test('summary activation toggles exactly once, cancels the native default and retains keyboard click support',()=>{
 const details={localName:'details',open:false},summary={localName:'summary',parentElement:details};details.firstElementChild=summary;
 let cancelled=0;const event={currentTarget:summary,button:0,preventDefault(){cancelled++;}};
 activateAdminCommandDisclosure(event);assert.equal(details.open,true);assert.equal(cancelled,1);
 activateAdminCommandDisclosure(event);assert.equal(details.open,false);assert.equal(cancelled,2);
 activateAdminCommandDisclosure({...event,button:2});activateAdminCommandDisclosure({...event,defaultPrevented:true});assert.equal(details.open,false);assert.equal(cancelled,2);
 activateAdminCommandDisclosure({...event,button:undefined});assert.equal(details.open,true);assert.equal(cancelled,3);
 activateAdminCommandDisclosure({...event,currentTarget:{localName:'span',parentElement:details}});assert.equal(details.open,true);assert.equal(cancelled,3);
});
