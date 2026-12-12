import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {normalizeNexusSettings,normalizeNexusImage,nexusDisplayPiece} from '../src/utils/nexusStudio.js';
import {NEXUS_DEMO_ITEMS} from '../src/utils/nexusDemoData.js';
const on={version:1,mode:'demo',enabled:true,initialStyle:'classic'};
test('admin overrides only accept known demo identities, bounded fields and allowlisted values',()=>{
 const key=NEXUS_DEMO_ITEMS[0].demoKey;
 const cfg=normalizeNexusSettings({...on,initialAudience:'women',motion:'reduced',pieces:{[key]:{label:{ka:'  ახალი  ',en:'x'.repeat(91)},color:'#AABBCC',image:'https://example.org/item.webp',price:99},'live-product':{color:'#ffffff'}},accents:{classic:'#AABBCC',unknown:'#123456'}});
 assert.deepEqual(cfg,{...on,initialAudience:'women',motion:'reduced',pieces:{[key]:{label:{ka:'ახალი'},color:'#aabbcc',image:'https://example.org/item.webp'}},accents:{classic:'#aabbcc'}});
 assert.deepEqual(normalizeNexusSettings(cfg),cfg);
 assert.deepEqual(normalizeNexusSettings({...on,mode:'live',pieces:cfg.pieces}),normalizeNexusSettings(null));
});
test('only bounded credential-free HTTPS photo URLs are allowed',()=>{
 for(const value of ['http://example.org/a','javascript:alert(1)','data:image/png;base64,a','https://a:b@example.org/a','https://example.org:444/a','https://example.org/a#fragment','https://example.org/'+ 'a'.repeat(1024)])assert.equal(normalizeNexusImage(value),'');
 assert.equal(normalizeNexusImage(' https://example.org/a.webp '),'https://example.org/a.webp');
});
test('overrides change presentation only, not original demo identities or commerce state',()=>{
 const base=NEXUS_DEMO_ITEMS[0],cfg=normalizeNexusSettings({...on,pieces:{[base.demoKey]:{label:{ka:'ახალი'},color:'#123456'}}});
 const shown=nexusDisplayPiece(base,cfg);
 assert.equal(shown.demoKey,base.demoKey);assert.equal(shown.slot,base.slot);assert.equal(shown.demoOnly,true);assert.equal(shown.label.ka,'ახალი');assert.equal(shown.label.en,base.label.en);assert.notEqual(base.label.ka,'ახალი');
});
test('admin item pending state blocks shared save and publish; public reads published overrides',()=>{
 const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
 const dash=read('src/components/AdminDashboardPro.jsx'),app=read('src/App.jsx'),media=read('src/components/NexusPieceMedia.jsx');
 assert.ok(dash.includes('onPendingChange={setNexusUnappliedEdits}'));
 assert.ok(dash.includes('bannerHasUnappliedEdits || nexusUnappliedEdits || typeof onSaveStorefrontDraft'));
 assert.ok(dash.includes('bannerHasUnappliedEdits || nexusUnappliedEdits || typeof onPublishStorefront'));
 assert.ok(app.includes('JSON.stringify(previous)===JSON.stringify(nextNexus)'));
 assert.ok(media.includes('referrerPolicy="no-referrer"'));assert.ok(media.includes('onError={()=>setFailed(true)}'));
});
