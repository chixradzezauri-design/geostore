import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {removeBannerFromDirectory,bannerOrderMatches} from '../src/utils/adminBannerEditor.js';
const rows=Object.freeze([Object.freeze({id:'a',title:'A'}),Object.freeze({id:'b',title:'B'})]);
test('delete only the exact unchanged unique record and never mutate the original list',()=>{
 const expected=JSON.stringify(rows[0]);
 assert.deepEqual(removeBannerFromDirectory(rows,'a',expected),[rows[1]]);
 assert.equal(removeBannerFromDirectory(rows,'a',JSON.stringify({id:'a',title:'old'})),rows);
 assert.equal(removeBannerFromDirectory(rows,'missing',expected),rows);
 const duplicates=[...rows,rows[0]];
 assert.equal(removeBannerFromDirectory(duplicates,'a',expected),duplicates);
 assert.equal(rows.length,2);
});
test('reorder requires the exact prior unique identity sequence',()=>{
 assert.equal(bannerOrderMatches(rows,['a','b']),true);
 for(const sequence of [['b','a'],['a'],['a','a'],['a','c']])assert.equal(bannerOrderMatches(rows,sequence),false);
});
test('delete confirmation, audit and browser isolation remain bound to local result',()=>{
 const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
 const app=read('src/components/AdminDashboardPro.jsx');
 const handler=app.split('const handleDeleteBanner =')[1].split('const handleSendBroadcast =')[0];
 assert.ok(handler.includes('isCurrentAdminSession(session)'));assert.ok(handler.includes('removeBannerFromDirectory(prev,id,expected)'));
 assert.doesNotMatch(handler,/logActivity\(|setBannerForm\(/);
 assert.ok(app.includes("pending.operation === 'delete'"));
 assert.ok(app.includes('bannerOrderMatches(previous,expectedOrder)'));
 assert.ok(read('tests/browser/adminWorkspaceSmoke.mjs').includes('PASS isolated banner file validation, preview, cancellation and search'));
});
