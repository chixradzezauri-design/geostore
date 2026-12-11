import test from 'node:test';
import assert from 'node:assert/strict';
import {bannerDirectory,moveBannerInDirectory} from '../src/utils/adminBannerEditor.js';
import {readFileSync} from 'node:fs';
const rows=Object.freeze([Object.freeze({id:'a',title:'ზამთარი',image:'https://example.org/a'}),Object.freeze({id:'b',title:'Sale',subtitle:'Summer',image:''}),Object.freeze({id:'c',title:'Other',image:'data:example'})]);
test('banner filters preserve original positions and total, with no mutation',()=>{
 const view=bannerDirectory(rows,' SUMMER ','without');
 assert.equal(view.total,3);assert.equal(view.withImage,2);assert.equal(view.filtered,true);assert.deepEqual(view.rows,[{banner:rows[1],index:1}]);
 assert.equal(bannerDirectory(rows,'ზამთარი').rows[0].index,0);
 assert.equal(bannerDirectory(rows,'','all').filtered,false);
 assert.equal(bannerDirectory(rows,'','with').rows.length,2);
 assert.deepEqual(rows.map(b=>b.id),['a','b','c']);
});
test('reordering preserves ids, data and boundaries',()=>{
 assert.deepEqual(moveBannerInDirectory(rows,'b',-1).map(b=>b.id),['b','a','c']);
 for(const args of [['a',-1],['c',1],['missing',1],['b',2]])assert.equal(moveBannerInDirectory(rows,...args),rows);
});
test('duplicate is explicit form preparation, filtered reorder is blocked',()=>{
 const app=readFileSync(new URL('../src/components/AdminDashboardPro.jsx',import.meta.url),'utf8');
 const duplicate=app.split('const duplicateBannerToForm =')[1].split('const moveBanner =')[0];
 assert.ok(duplicate.includes('setEditingBannerId(null)'));assert.ok(duplicate.includes('setBannerForm'));assert.ok(duplicate.includes('>= 20'));assert.ok(duplicate.includes('window.confirm'));assert.doesNotMatch(duplicate,/setBannersList\(|createAdminId\(/);
 assert.ok(app.includes('bannerDirectoryView.filtered || bannerHasUnappliedEdits'));
 assert.ok(app.includes('categoryHasUnappliedEdits || storefrontDraftBusy || storefrontPublishBusy || bannerHasUnappliedEdits'));
});
