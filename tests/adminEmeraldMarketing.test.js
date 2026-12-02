import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('Emerald promotion and editor styling targets only Studio chrome',()=>{
 const css=read('src/adminStudioWorkspace.css');
 const stage=css.split('/* Emerald 3D — Stage 8:')[1].split('/* Emerald 3D — Stage 7:')[0];
 const root='.admin-dashboard-pro.admin-dashboard-shell[data-admin-video-layout="v1"][data-admin-appearance="studio"] ';
 for(const l of stage.split('\n').map(l=>l.trim()).filter(l=>l.startsWith('.')))assert.ok(l.startsWith(root));
 assert.match(stage,/outline: 2px solid #08765b/);
 assert.doesNotMatch(stage,/display:\s*none|visibility:\s*hidden|pointer-events|overflow:\s*(hidden|clip)|\.gs-visual-preview-frame|\.gs-character-preview|\.geostore-fashion-store/);
 for(const name of ['.admin-discounts-panel > .admin-flash-workspace-panel','.admin-coupons-panel .admin-coupon-card','.admin-audit-logs-panel']){
  const block=css.split(name+' {')[1].split('}')[0];
  assert.match(block,/border-radius: (12|14)px/);assert.match(block,/box-shadow: inset/);
 }
 const smoke=read('tests/browser/adminWorkspaceSmoke.mjs');
 assert.ok(smoke.includes('Emerald editor chrome retains depth'));
 assert.ok(smoke.includes('Emerald marketing segment retains depth'));
 assert.ok(smoke.includes('Opening editor sections never writes settings'));
});
