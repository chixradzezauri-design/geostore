import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('Emerald customer and staff styling is isolated and preserves status and authorization controls',()=>{
 const css=read('src/adminStudioWorkspace.css');
 const stage=css.split('/* Emerald 3D — Stage 7:')[1].split('/* Emerald 3D — Stage 6:')[0];
 const root='.admin-dashboard-pro.admin-dashboard-shell[data-admin-video-layout="v1"][data-admin-appearance="studio"] ';
 for(const l of stage.split('\n').map(l=>l.trim()).filter(l=>l.startsWith('.')))assert.ok(l.startsWith(root));
 assert.match(stage,/outline: 2px solid #08765b/);
 assert.doesNotMatch(stage,/display:\s*none|visibility:\s*hidden|pointer-events|overflow:\s*(hidden|clip)|\[data-admin-pro-crm-badge=|\[data-admin-pro-thread-role=/);
 for(const name of ['.admin-crm-list > .admin-crm-user-card','.admin-support-list > .admin-support-ticket','[data-admin-pro-staff-card]']){
  const block=css.split(name+' {')[1].split('}')[0];
  assert.match(block,/border-radius: 12px/);assert.match(block,/box-shadow: inset/);
 }
 const smoke=read('tests/browser/adminWorkspaceSmoke.mjs');
 assert.ok(smoke.includes('Emerald CRM workspace retains depth'));
 assert.ok(smoke.includes('Emerald support card retains depth'));
 assert.ok(smoke.includes('Support message text meets WCAG AA'));
});
