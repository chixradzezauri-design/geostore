import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {validateBannerEditorFields} from '../src/utils/adminBannerEditor.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('oversized local image is rejected before the decoder runs',()=>{
 const original=globalThis.atob;let calls=0;
 try{globalThis.atob=(value)=>{calls++;return original(value);};
 const image='data:image/png;base64,'+'A'.repeat(7_100_000);
 assert.equal(validateBannerEditorFields({title:'x',image}).ok,false);assert.equal(calls,0);
 }finally{globalThis.atob=original;}
});
test('preview validation and directory are memoized by their actual inputs',()=>{
 const app=read('src/components/AdminDashboardPro.jsx');
 assert.ok(app.includes("useMemo(() => validateBannerEditorFields({title:'preview',subtitle:'',image}),[image])"));
 assert.ok(app.includes('useMemo(() => bannerDirectory(bannersList,bannerSearch,bannerFilter),[bannersList,bannerSearch,bannerFilter])'));
});
test('local apply acknowledgement is required before clearing the banner editor',()=>{
 const app=read('src/components/AdminDashboardPro.jsx');
 const add=app.split('const handleAddBanner =')[1].split('const beginBannerEdit =')[0];
 assert.ok(add.includes('bannerApplyPendingRef.current = {banner:newB'));
 assert.doesNotMatch(add,/setBannerForm\(|setEditingBannerId\(null\)|logActivity\(/);
 const ack=app.split('const pending = bannerApplyPendingRef.current;')[1].split('const [broadcastForm')[0];
 const apply=ack.slice(ack.indexOf('const applied ='));
 const applyGuard=apply.indexOf('if (!bannerEditMatches(JSON.stringify(pending.banner),applied))');
 const applyReset=apply.indexOf("setBannerForm({title:''");
 assert.ok(applyGuard>=0&&applyReset>applyGuard);
 assert.match(apply.slice(applyGuard,applyReset),/setBannerFeedback\(\{type:'error'[\s\S]*?return;/);
 const deletion=ack.slice(ack.indexOf("if (pending.operation === 'delete')"),ack.indexOf('const applied ='));
 const deleteGuard=deletion.indexOf('if ((bannersList || []).some(b=>b.id===pending.id))');
 const deleteReset=deletion.indexOf("setBannerForm({title:''");
 assert.ok(deleteGuard>=0&&deleteReset>deleteGuard);
 assert.match(deletion.slice(deleteGuard,deleteReset),/setBannerFeedback\(\{type:'error'[\s\S]*?return;/);
 assert.ok(ack.includes('if (!hasSettingsPermission || !isCurrentAdminSession(pending.session)) return;'));
 assert.ok(app.includes('const bannerHasUnappliedEdits = bannerApplyPending ||'));
});
