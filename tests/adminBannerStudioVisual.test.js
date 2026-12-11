import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('../src/components/AdminDashboardPro.jsx',import.meta.url),'utf8');
const css=readFileSync(new URL('../src/adminStudioWorkspace.css',import.meta.url),'utf8').split('/* Banner PRO — isolated studio depth')[1];
test('banner studio depth stays scoped and keeps responsive media and action controls',()=>{
  assert.ok(css);
  assert.match(source,/className="admin-banners space-y-4" data-banner-studio-pro="true"/);
  for(const line of css.split('\n').filter(line=>line.trim().startsWith('.admin-dashboard-pro'))) {
    assert.ok(line.includes('[data-admin-appearance="studio"] .admin-banners[data-banner-studio-pro="true"]'));
  }
  for(const pattern of [/aspect-ratio:16\/9/,/object-fit:contain/,/min-height:44px/,/prefers-reduced-motion:reduce/,/@container banner-card \(max-width: 275px\)/,/@container banner-studio \(min-width: 560px\)/]) assert.match(css,pattern);
  for(const handler of ['onSubmit={handleAddBanner}','moveBanner(b.id, -1)','moveBanner(b.id, 1)','beginBannerEdit(b)','handleDeleteBanner(b.id)']) assert.ok(source.includes(handler));
});
