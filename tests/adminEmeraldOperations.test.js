import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('Emerald order and stock styling remains scoped and preserves geometry and semantic states',()=>{
 const css=read('src/adminStudioWorkspace.css');
 const stage=css.split('/* Emerald 3D — Stage 5:')[1].split('/* Emerald 3D — Stage 4:')[0];
 const root='.admin-dashboard-pro.admin-dashboard-shell[data-admin-video-layout="v1"][data-admin-appearance="studio"] ';
 for(const l of stage.split('\n').map(l=>l.trim()).filter(l=>l.startsWith('.')))assert.ok(l.startsWith(root));
 assert.match(stage,/outline: 2px solid #08765b/);
 assert.doesNotMatch(stage,/display:\s*none|visibility:\s*hidden|pointer-events|overflow:\s*(hidden|clip)|\[data-admin-order-status=|\[data-admin-pro-replenishment-status=/);
 for(const name of ['.admin-orders-list > .admin-order-card','.admin-replenishment-row']){
  const block=css.split(name+' {')[1].split('}')[0];
  assert.match(block,/border-radius: 12px/);
  assert.match(block,/box-shadow: inset/);
 }
 const smoke=read('tests/browser/adminWorkspaceSmoke.mjs');
 assert.ok(smoke.includes('Emerald order workspace depth'));
 assert.ok(smoke.includes('Emerald stock metric depth'));
});
