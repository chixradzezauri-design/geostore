import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {validateBannerEditorFields} from '../src/utils/adminBannerEditor.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('valid local photo signature accepted while fake and oversized data blocked',()=>{
 const valid='data:image/png;base64,iVBORw0KGgo=';
 assert.equal(validateBannerEditorFields({title:'banner',image:valid}).ok,true);
 for(const image of ['data:image/png;base64,AAAA','data:image/svg+xml;base64,AAAA','data:image/png;base64,'+Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),Buffer.alloc(5*1024*1024)]).toString('base64')]) assert.equal(validateBannerEditorFields({title:'banner',image}).ok,false);
});
test('photo selection uses existing validation and optimizer, cancellation and session guard, not immediate storage',()=>{
 const app=read('src/components/AdminDashboardPro.jsx');const handler=app.split('const handleBannerPhoto =')[1].split('const handleAddBanner =')[0];
 for(const token of ['validateImageFile(file','optimizeProductImage(file)','readImageDataUrl(optimized)','isCurrentAdminSession(session)','bannerPhotoRequest.current','if (!current()) return','setBannerForm(previous'])assert.ok(handler.includes(token),token);
 assert.doesNotMatch(handler,/fetch\(|\.storage\.|uploadStorefrontImage/);
 assert.ok(app.includes('categoryHasUnappliedEdits || storefrontDraftBusy || storefrontPublishBusy || bannerHasUnappliedEdits'));
 assert.ok(read('src/App.jsx').includes("uploadStorefrontImage(banner.image || '', 'banners'"));
});
