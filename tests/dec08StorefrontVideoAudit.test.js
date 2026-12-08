import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const css = readFileSync(new URL('../src/luxury3dResponsive.css', import.meta.url), 'utf8');
const phase = css.split('2026-12-08 storefront video audit, phase 1.')[1];
test('video audit keeps premium photo captions in their own unclipped row', () => {
  assert.ok(phase);
  assert.match(phase, /grid-template-rows:auto minmax\(min-content,1fr\)!important/);
  assert.match(phase, /max-height:none!important/);
  assert.match(phase, /z-index:3!important/);
  assert.match(phase, /--gs-video-category-title-color/);
});
test('video audit scopes theme accents and maintains mobile action size', () => {
  assert.match(phase, /\[data-gs-storefront-theme="luxury-3d"\]/);
  assert.match(phase, /\[data-gs-shopping-mode="discovery"\]/);
  assert.match(phase, /--gs-video-hero-button-backgroundColor/);
  assert.match(phase, /aria-expanded="true"/);
  assert.match(phase, /min-height:44px!important/);
});
