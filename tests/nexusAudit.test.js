import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {normalizeNexusImage,nexusDisplayPiece} from '../src/utils/nexusStudio.js';
import {NEXUS_DEMO_ITEMS} from '../src/utils/nexusDemoData.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('public photo settings reject literal addresses and local network hostnames',()=>{
 for(const host of ['127.0.0.1','2130706433','0x7f000001','[::1]','192.168.1.1','localhost','a.local','router.internal','host.lan','name.home','a.localhost.'])assert.equal(normalizeNexusImage('https://'+host+'/a.png'),'',host);
 assert.equal(normalizeNexusImage('https://cdn.example.org/a.webp'),'https://cdn.example.org/a.webp');
});
test('presentation overrides cannot inject properties or inherit demo keys',()=>{
 const base=NEXUS_DEMO_ITEMS[0],key=base.demoKey;
 assert.equal(nexusDisplayPiece(base,{pieces:Object.create({[key]:{color:'#ffffff'}})}),base);
 const out=nexusDisplayPiece(base,{pieces:{[key]:{color:'url(bad)',image:'https://localhost/a',label:{ka:'  valid  ',en:7},id:'real',stock:100}}});
 assert.equal(out.demoKey,key);assert.equal(out.color,base.color);assert.equal(out.image,'');assert.equal(out.label.ka,'valid');assert.equal(out.label.en,base.label.en);assert.equal(out.id,undefined);assert.equal(out.stock,undefined);
});
test('light mode remounts photo loader and admin preview uses verified products without navigation',()=>{
 const media=read('src/components/NexusPieceMedia.jsx'),admin=read('src/components/NexusAdminEntry.jsx'),smoke=read('tests/browser/adminWorkspaceSmoke.mjs');
 assert.ok(media.includes('<LoadedPhoto key={src}'));
 assert.ok(admin.includes('settings={cfg} lang={lang} catalogueProducts={products} catalogueReady={catalogueReady}'));
 assert.ok(admin.includes('useLayoutEffect(()=>{onPendingChange?.(dirty)'));
 assert.ok(smoke.includes('Pinned identity survives style morph'));
 assert.ok(smoke.includes('Undo restores previous style'));
});
