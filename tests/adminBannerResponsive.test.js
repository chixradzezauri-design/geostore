import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('banner responsive stage is studio-only with bounded native controls and no clipping',()=>{
 const css=read('src/adminBannerStudio.css').split('/* Banner PRO stage 07')[1];
 for(const line of css.split('\n').map(x=>x.trim()).filter(x=>x.startsWith('.')))assert.ok(line.includes('[data-admin-appearance="studio"] .admin-banners[data-banner-studio-pro="true"]'),line);
 for(const token of ['@container banner-studio (min-width: 800px)','@container banner-card (max-width: 275px)','min-height:44px','font-size:16px','min-inline-size:0','overflow-wrap:anywhere','forced-colors:active'])assert.ok(css.includes(token),token);
 assert.doesNotMatch(css,/overflow:\s*(hidden|clip)|display:\s*none/);
 const smoke=read('tests/browser/adminWorkspaceSmoke.mjs');
 assert.ok(smoke.includes('banner studio geometry and touch targets'));assert.ok(smoke.includes('320, 360, 390, 430, 768, 1024, 1440, 1920'));
});
