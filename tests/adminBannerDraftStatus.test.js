import test from 'node:test';
import assert from 'node:assert/strict';
import {bannerDraftStatus as status,bannerEditMatches,validateBannerDestination} from '../src/utils/adminBannerEditor.js';
import {readFileSync} from 'node:fs';
const revision='2026-12-11T10:00:00Z';
test('draft status never claims publication without exact confirmed revision and matching snapshot',()=>{
 for(const [input,key] of [[{},'unknown'],[{revision,matches:false,published:true},'local'],[{revision,matches:true},'saved'],[{revision,matches:true,published:true},'published'],[{revision,matches:true,published:true,formDirty:true},'form'],[{photoBusy:true},'photo'],[{saving:true},'saving'],[{publishing:true},'publishing'],[{conflict:true,publishing:true},'conflict']]) assert.equal(status(input).key,key);
});
test('stale banner revision fails closed; destination accepts only explicit http or https',()=>{
 const old={id:'a',title:'a',image:'original'};assert.equal(bannerEditMatches(JSON.stringify(old),{...old}),true);assert.equal(bannerEditMatches(JSON.stringify(old),{...old,image:'changed'}),false);assert.equal(bannerEditMatches(null,old),false);
 for(const url of ['javascript:alert(1)','data:text/html,a','//example.org','https://user:pass@example.org'])assert.equal(validateBannerDestination(url).ok,false);
 assert.deepEqual(validateBannerDestination(' https://example.org '),{ok:true,link:'https://example.org'});assert.deepEqual(validateBannerDestination(''),{ok:true,link:''});
});
test('parent derives status from existing verified RPC revisions without changing publication access',()=>{
 const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
 const app=read('src/App.jsx'),admin=read('src/components/AdminDashboardPro.jsx');
 assert.ok(app.includes('storefrontVerifiedPublishRevisionRef.current = publishResult.draft_updated_at'));
 assert.ok(app.includes('storefrontCurrentSnapshotRef.current === storefrontDraftBaselineRef.current'));
 assert.ok(app.includes('storefrontVerifiedPublishRevisionRef.current === storefrontDraftUpdatedAtRef.current'));
 assert.ok(admin.includes('bannerEditMatches(bannerEditSnapshotRef.current,existingBanner)'));
 assert.ok(admin.includes('bannerEditMatches(expectedBanner,b)'));
});
