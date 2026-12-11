import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import postcss from 'postcss';
import {normalizeStorefrontVisualDesign} from '../src/utils/storefrontVisualDesign.js';
import {resolveFlashDiscountStyle} from '../src/utils/flashCampaignThemes.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('depth presets are opt-in, independent and persist across normalization',()=>{
 const base=normalizeStorefrontVisualDesign({});
 for(const key of ['flashTimerStyle','flashCardStyle','flashDiscountStyle','flashButtonStyle']){
  assert.equal(base[key],undefined);
  const d=normalizeStorefrontVisualDesign({[key]:'depth'});
  assert.equal(d[key],'depth');
  assert.deepEqual(normalizeStorefrontVisualDesign(d),d);
  for(const other of ['flashTimerStyle','flashCardStyle','flashDiscountStyle','flashButtonStyle'].filter(k=>k!==key))assert.equal(d[other],undefined);
 }
 const d=normalizeStorefrontVisualDesign({flashDiscountStyle:'gold',responsive:{mobile:{flashDiscountStyle:'depth'}}});
 assert.equal(resolveFlashDiscountStyle(d,'mobile'),'depth');
 assert.equal(resolveFlashDiscountStyle(d,'desktop'),'gold');
});
test('depth rules target opt-in flash controls and preserve custom shadows',()=>{
 const css=read('src/storefrontVideoRedesign.css').split('/* Flash PRO stage 6')[1];
 const root=postcss.parse('/* Flash PRO stage 6'+css);
 root.walkRules(rule=>{for(const selector of rule.selectors){assert.ok(selector.includes('.gs-flash-sale-section'));assert.match(selector,/data-flash-(timer|card|discount|button)-style="depth"/);}});
 for(const key of ['timer','card','discount','button'])assert.ok(css.includes('--gs-video-flashSale-'+key+'-boxShadow'));
 assert.ok(css.includes('prefers-reduced-motion:reduce'));
 assert.ok(css.includes(':not(:disabled)'));
 assert.ok(css.includes(':disabled'));
 assert.ok(read('src/components/StorefrontVisualEditor.jsx').includes('data-sample-variant="depth"'));
});
