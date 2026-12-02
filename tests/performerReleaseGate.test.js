import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('live storefront smoke opens native CHROMA sheet before price validation and closes it before menu',()=>{
 const s=read('tests/browser/realStorefrontSmoke.mjs');
 const start=s.indexOf('const ensurePriceFilters = async');
 const validation=s.indexOf("await page.locator('#gs-price-range-error')",start);
 const close=s.indexOf("await filterSheet.locator('.gs-chroma-filter-done').click()",validation);
 const menu=s.indexOf("const toggle = page.locator('.gs-menu-toggle')",close);
 assert.ok(start>=0&&validation>start&&close>validation&&menu>close);
 for(const token of ["node.matches(':modal')","await priceMin.fill('120'","await priceMax.fill('20'","Invalid price range is accessible","Reset clears minimum","Reset clears maximum","Reset restores default sorting"])assert.ok(s.includes(token),token);
});

test('late hydration recovery preserves price values and deterministic CHROMA fixture verifies full reset',()=>{
 const live=read('tests/browser/realStorefrontSmoke.mjs'),fixture=read('tests/browser/chromaMobileSmoke.mjs');
 for(const token of ['Late theme hydration preserves minimum','Late theme hydration preserves maximum','await reset.filter({visible:true}).click({timeout:5000})','beforeReset.theme === afterReset.theme','beforeReset.modal === afterReset.modal','if (!closedSheet','throw error','Reset clears minimum','Reset clears maximum','Reset restores default sorting'])assert.ok(live.includes(token),token);
 const block=live.slice(live.indexOf('const beforeReset ='),live.indexOf("await reset.waitFor({ state: 'detached' });"));
 assert.equal(block.split('await reset.filter({visible:true}).click({timeout:5000})').length,3,'Initial visible click and one bounded retry');
 assert.ok(block.indexOf('throw error')<block.indexOf('Late theme hydration preserves minimum'));
 assert.doesNotMatch(block,/force\s*:\s*true|dispatchEvent\(|\.evaluate\([^\n]*\.click\(/);
 for(const token of [".gs-filter-reset-all","await max.inputValue()","inputValue(),'default'"])assert.ok(fixture.includes(token),token);
});
