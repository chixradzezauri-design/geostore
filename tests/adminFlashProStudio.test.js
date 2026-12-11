import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import postcss from 'postcss';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const jsx=read('src/components/StorefrontVisualEditor.jsx');
const css=read('src/adminUnifiedWorkspace.css').split('/* Flash PRO stage 5')[1];
test('campaign chrome stays isolated from customer storefront and shared editor',()=>{
 const root=postcss.parse('/* Flash PRO stage 5'+css);
 root.walkRules(rule=>{for(const selector of rule.selectors)assert.ok(selector.includes('.admin-discounts-panel [data-gs-flash-editor]'),selector);});
 assert.doesNotMatch(css,/\.geostore-storefront|\.gs-visual-preview-content/);
 assert.match(css,/prefers-reduced-motion:no-preference/);
});
test('theme samples preserve their allowlisted palette and selected state',()=>{
 assert.ok(jsx.includes('data-flash-pro-theme={theme.id}'));
 assert.ok(jsx.includes("'--flash-theme-ink':theme.ink"));
 assert.ok(css.includes('color:var(--flash-theme-ink) !important'));
 assert.ok(css.includes('button[data-flash-pro-theme][aria-pressed="true"]'));
});
test('banner URL validation and preview navigation retain existing draft boundaries',()=>{
 assert.ok(jsx.includes("!value.startsWith('https:')"));
 assert.ok(jsx.includes('flashCampaignBanner:value'));
 assert.ok(jsx.includes("event.currentTarget.blur()"));
 assert.ok(jsx.includes('gs-flash-pro-preview-jump'));
 assert.ok(jsx.includes('target?.focus({preventScroll:true})'));
});
