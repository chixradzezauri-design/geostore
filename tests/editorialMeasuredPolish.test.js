import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('editorial reference polish constrains desktop artwork and keeps help in flow only when closed',()=>{
 const css=read('src/components/editorialFashion.css');
 for(const token of ['max-width:1160px!important','grid-auto-rows:minmax(108px,auto)','max-width:156px!important','aspect-ratio:auto!important','position:static!important',':not(.gs-video-support-open):not(.gs-video-assistance-obscured)','gs-floating-support.gs-video-support-open{position:fixed!important}'])assert.ok(css.includes(token),token);
 const smoke=read('tests/browser/editorialStorefrontSmoke.mjs');
 assert.ok(smoke.includes('geometry.categoryHeights.every(h=>h>=100&&h<=155)'));
 assert.ok(smoke.includes("x.position==='static'"));
 assert.ok(smoke.includes('geometry.imageWidths.every(w=>w<=158)'));
});
