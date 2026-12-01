import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=path=>readFileSync(new URL(path,import.meta.url),'utf8');
const app=read('../src/App.jsx'),admin=read('../src/components/AdminDashboardPro.jsx'),editor=read('../src/components/StorefrontVisualEditor.jsx');
test('confirmed published mode state flows through admin into visual studio',()=>{
 assert.match(app,/publishedShoppingModeSettings=\{publishedShoppingModeSettings\}/);
 assert.match(admin,/publishedShoppingModeSettings = null/);
 assert.match(admin,/publishedShoppingModeSettings=\{publishedShoppingModeSettings\}/);
 assert.match(editor,/normalizeShoppingModeSettings\(publishedShoppingModeSettings\).enabled/);
 assert.match(editor,/normalizeShoppingModeSettings\(siteSettings\?\.shoppingMode\).enabled/);
});
test('owner-only shopping mode controls edit draft and never publish directly',()=>{
 const handler=editor.match(/const changeDraftShoppingMode = enabled => \{([\s\S]*?)\n  \};/)?.[1];
 assert.ok(handler);
 assert.match(handler,/!isOwner \|\| campaignOnly/);
 assert.match(handler,/draftSaveInFlightRef.current \|\| publishInFlightRef.current/);
 assert.match(handler,/typeof enabled !== 'boolean'/);
 assert.match(handler,/updateSiteText\('shoppingMode', \{enabled\}\)/);
 assert.doesNotMatch(handler,/onPublishStorefront|fetch\(|supabase\./);
 assert.match(editor,/!campaignOnly && <section data-admin-shopping-modes/);
 assert.match(editor,/disabled=\{!isOwner\|\|shoppingModeBusy/);
});
test('shopping setting uses existing dirty draft and confirmed publish flow',()=>{
 assert.match(editor,/pendingTextEditsRef.current = \{ ...pendingTextEditsRef.current, \[key\]: value \}/);
 assert.match(editor,/const snapshot = \{ \.\.\.\(siteSettings \|\| \{\}\), \.\.\.pendingTextEditsRef.current, visualDesign: snapshotDesign \}/);
 assert.match(editor,/if \(localDesignDirtyRef.current\) \{/);
 assert.match(app,/setPublishedShoppingModeSettings\(normalizeShoppingModeSettings\(publishedSiteSettings.shoppingMode\)\)/);
 assert.match(app,/settings.shoppingMode = normalizeShoppingModeSettings\(rawSettings.shoppingMode\)/);
});
