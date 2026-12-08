import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const css=readFileSync(new URL('../src/luxury3dResponsive.css',import.meta.url),'utf8');
const view=readFileSync(new URL('../src/components/StoreView.jsx',import.meta.url),'utf8');
const phase=css.split('2026-12-08 storefront video audit, phase 2:')[1];
test('editorial hero controls flow on narrow storefront and editor preview',()=>{
 assert.ok(phase);
 assert.match(phase,/position:relative!important; inset:auto!important; transform:none!important/);
 assert.match(phase,/data-gs-storefront-viewport="mobile"/);
 assert.match(phase,/padding-bottom:14px!important/);
});
test('campaign image failures hide broken media and new images remount',()=>{
 assert.ok(view.includes('key={heroCampaign.image} src={heroCampaign.image}'));
 assert.ok(view.includes('className="gs-signature-campaign-image" onError={event=>{event.currentTarget.hidden=true;}}'));
 assert.match(phase,/:not\(\[hidden\]\)/);
});
test('editorial banners preserve configured colors and full copy',()=>{
 assert.match(phase, /--gs-video-banner-title-color/);
 assert.match(phase, /--gs-video-banner-button-backgroundColor/);
 assert.match(phase, /-webkit-line-clamp:unset!important/);
 assert.match(phase, /prefers-reduced-motion:reduce/);
});
