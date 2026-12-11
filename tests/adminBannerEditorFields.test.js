import test from 'node:test';
import assert from 'node:assert/strict';
import {validateBannerEditorFields as validate} from '../src/utils/adminBannerEditor.js';
import {readFileSync} from 'node:fs';
test('banner editor validates bounds and preserves optional photo',()=>{
 assert.deepEqual(validate({title:'  Test ',subtitle:' hi ',image:''}),{ok:true,title:'Test',subtitle:'hi',image:''});
 for(const form of [{title:' '},{title:'a'.repeat(121)},{title:'x',subtitle:'a'.repeat(241)},...['javascript:alert(1)','data:image/png;base64,AAAA','//example.org/img.png','https://user:pass@example.org/a','https://example.org/'+ 'a'.repeat(2048)].map(image=>({title:'x',image}))]) assert.equal(validate(form).ok,false);
 for(const image of ['http://example.org/a','https://example.org/a']) assert.equal(validate({title:'x',image}).ok,true);
});
test('image preview is explicit, isolated and draft feedback does not claim persistence',()=>{
 const app=readFileSync(new URL('../src/components/AdminDashboardPro.jsx',import.meta.url),'utf8');
 assert.ok(app.includes('key={bannerForm.image.trim()}'));
 assert.ok(app.includes("onClick={() => setPhase('loading')}"));
 assert.ok(app.includes('referrerPolicy="no-referrer"'));
 assert.ok(app.includes("new URL(image).protocol === 'https:'"));
 assert.ok(app.includes('სერვერზე შესანახად'));
 assert.ok(app.includes('storefrontDraftBusy || storefrontPublishBusy'));
});
