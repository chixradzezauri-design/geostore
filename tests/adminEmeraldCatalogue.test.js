import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('Emerald catalogue uses scoped surfaces and preserves native operation and responsive geometry',()=>{
 const css=read('src/adminStudioWorkspace.css');
 const stage=css.split('/* Emerald 3D — Stage 4:')[1].split('/* Emerald 3D — Stage 1:')[0];
 const root='.admin-dashboard-pro.admin-dashboard-shell[data-admin-video-layout="v1"][data-admin-appearance="studio"] ';
 for(const line of stage.split('\n').map(l=>l.trim()).filter(l=>l.startsWith('.')))assert.ok(line.startsWith(root));
 assert.match(stage,/outline: 2px solid #08765b/);
 assert.doesNotMatch(stage,/display:\s*none|visibility:\s*hidden|pointer-events|transform:|word-break:\s*break-all/);
 for(const selector of ['.admin-products-list > .admin-product-row','.admin-category-tree > .admin-category-card']){
  const escaped=selector.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  assert.match(css,new RegExp(escaped+' \\{[^}]*border-radius: 12px[^}]*box-shadow: inset'));
 }
 const smoke=read('tests/browser/adminWorkspaceSmoke.mjs');
 assert.ok(smoke.includes('catalogue identity and actions do not overlap'));
 assert.ok(smoke.includes('Emerald catalogue cards retain visible depth'));
});
