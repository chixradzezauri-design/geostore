import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('Emerald finance and supply styling is scoped and does not replace financial state semantics',()=>{
 const css=read('src/adminStudioWorkspace.css');
 const stage=css.split('/* Emerald 3D — Stage 6:')[1].split('/* Emerald 3D — Stage 5:')[0];
 const root='.admin-dashboard-pro.admin-dashboard-shell[data-admin-video-layout="v1"][data-admin-appearance="studio"] ';
 for(const l of stage.split('\n').map(l=>l.trim()).filter(l=>l.startsWith('.')))assert.ok(l.startsWith(root));
 assert.match(stage,/outline: 2px solid #08765b/);
 assert.doesNotMatch(stage,/display:\s*none|visibility:\s*hidden|pointer-events|overflow:\s*(hidden|clip)|\[data-admin-unified-net=|\[data-admin-pro-calculator-net=/);
 assert.ok(!css.includes(', .admin-supplier-workspace .admin-unified-supplier-form {'));
 assert.ok(css.includes(', '+root+'.admin-supplier-workspace .admin-unified-supplier-form {'));
 for(const name of ['.admin-analytics-kpis > [data-admin-pro-finance-kpi]','.admin-supplier-workspace .admin-supplier-card']){
  const block=css.split(name+' {')[1].split('}')[0];
  assert.match(block,/border-radius: 12px/);assert.match(block,/box-shadow: inset/);
 }
 const smoke=read('tests/browser/adminWorkspaceSmoke.mjs');
 assert.ok(smoke.includes('Emerald financial KPI surfaces retain depth'));
 assert.ok(smoke.includes('Emerald supplier card retains depth'));
});
