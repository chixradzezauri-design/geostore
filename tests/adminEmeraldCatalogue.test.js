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

test('Reference catalogue places list first in Studio without changing saved order or operational handlers',()=>{
 const app=read('src/components/AdminDashboardPro.jsx'),css=read('src/adminStudioWorkspace.css');
 assert.ok(app.includes('const orderProductWorkspace = sections => studioAppearance ? [sections[1], sections[0]] : sections;'));
 assert.ok(app.includes('orderProductWorkspace(['));
 assert.ok(app.includes('key="editor" className="admin-unified-product-editor'));
 assert.ok(app.includes('key="catalogue" className='));
 for(const term of ['setProductCategoryFilter(category.name);setProductPage(1);','handleEditProduct(p)','handleDeleteProduct(p.id)','onSubmit={handleSaveProduct}','handleToggleProductPublished(p.id)'])assert.ok(app.includes(term),term);
 const stage=css.split('/* Reference reconstruction — pass 6:')[1].split('/* Studio — narrow dashboard')[0];
 assert.ok(stage.includes('@container (min-width:580px)'));
 assert.doesNotMatch(stage,/display:\s*none|visibility:\s*hidden|pointer-events:|overflow:\s*(?:hidden|clip)/);
});
