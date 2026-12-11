import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('../src/components/AdminDashboardPro.jsx',import.meta.url),'utf8');
test('banner edit navigates to a focusable heading and preserves permission guard and selection',()=>{
  const handler=source.slice(source.indexOf('const beginBannerEdit ='),source.indexOf('const moveBanner ='));
  assert.match(handler,/if \(!hasSettingsPermission\) return/);
  assert.match(handler,/setEditingBannerId\(banner.id\)/);
  assert.match(handler,/link: banner.link/);
  assert.match(handler,/heading.focus\(\{ preventScroll: true \}\)/);
  assert.match(handler,/heading.scrollIntoView/);
  assert.match(source,/ref=\{bannerEditorHeadingRef\} tabIndex=\{-1\}/);
  assert.match(source,/onClick=\{\(\) => beginBannerEdit\(b\)\}/);
  assert.match(source,/data-banner-editing=\{editingBannerId === b.id/);
});
