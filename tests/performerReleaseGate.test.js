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
