import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import postcss from 'postcss';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('Flash responsive workspace rules remain isolated from other admin sections',()=>{
 const css=read('src/adminUnifiedWorkspace.css').split('/* Flash PRO stage 7')[1];
 postcss.parse('/* Flash PRO stage 7'+css).walkRules(rule=>{for(const selector of rule.selectors)assert.ok(selector.includes('.admin-discounts-panel [data-gs-flash-editor]'));});
 assert.match(css,/@container promo-workspace \(min-width:960px\)/);
 assert.match(css,/@container flash-studio-controls \(max-width:290px\)/);
 assert.match(css,/font-size:16px!important/);
});
test('campaign preview width uses local state, measurement and existing draft guards',()=>{
 const jsx=read('src/components/StorefrontVisualEditor.jsx');
 assert.ok(jsx.includes("data-gs-flash-studio-workspace={campaignOnly?'true':undefined}"));
 assert.ok(jsx.includes("const previewWidthCap = chosenPreviewWidth === 'auto'"));
 assert.ok(jsx.includes('new ResizeObserver(measure)'));
 assert.ok(jsx.includes("setPreviewWidths(current => ({ ...current, [previewMode]: value }))"));
 assert.ok(jsx.includes("onClick={event=>jumpToWorkspace(event,'controls')}"));
});
