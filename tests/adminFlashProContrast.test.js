import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('Flash PRO contrast is scoped to the campaign editor, not storefront previews',()=>{
 const css=read('src/adminUnifiedWorkspace.css').split('/* Flash PRO / Dec 11')[1];
 assert.ok(css);
 assert.match(css,/\.admin-discounts-panel \[data-gs-flash-editor\] \.gs-visual-editor-controls \[data-gs-campaign-controls\] button\.text-amber-100/);
 assert.match(css,/color: #754300 !important/);
 assert.match(css,/background: #fffaf0 !important/);
 assert.match(css,/min-height: 44px/);
 assert.match(css,/prefers-reduced-motion:no-preference/);
 assert.match(css,/:focus-visible/);
 assert.doesNotMatch(css,/\.geostore-storefront/);
 const editor=read('src/components/StorefrontVisualEditor.jsx');
 assert.ok(editor.includes('data-gs-campaign-controls="true"'));
 assert.ok(editor.includes('applyFlashCampaignCopyPreset(designRef.current,preset.id)'));
});
