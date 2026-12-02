import test from 'node:test';
import assert from 'node:assert/strict';
import { validateAdminOptionDraft, countAdminVariantPairs, hasRemovedStockedPair } from '../src/utils/adminVariantDraftSafety.js';
import { readFileSync } from 'node:fs';

test('variant option drafts reject duplicates, oversized lists and oversized labels', () => {
  assert.deepEqual(validateAdminOptionDraft(' S, M , XL '), { valid: true, options: ['S','M','XL'] });
  assert.equal(validateAdminOptionDraft('XL,xl').valid,false);
  assert.equal(validateAdminOptionDraft('x'.repeat(41)).valid,false);
  assert.equal(validateAdminOptionDraft(Array.from({length:31},(_,i)=>i).join(',')).valid,false);
});
test('variant pair count handles both dimensions and one dimension without building rows', () => {
  assert.equal(countAdminVariantPairs(['S','M'],['black','white']),4);
  assert.equal(countAdminVariantPairs(['S'],[]),1);
  assert.equal(countAdminVariantPairs([],[]),0);
  assert.equal(countAdminVariantPairs(Array(30),Array(30)),900);
});
test('nonzero stock cannot disappear on option removal or dimensional change', () => {
  const rows = [{size:'M',color:'black',stock:3},{size:'S',color:'black',stock:0}];
  assert.equal(hasRemovedStockedPair(rows,['M'],['black']),false);
  assert.equal(hasRemovedStockedPair(rows,['S'],['black']),true);
  assert.equal(hasRemovedStockedPair(rows,['M'],[]),true);
  assert.equal(hasRemovedStockedPair(rows,['M'],['black','white']),false);
  assert.equal(hasRemovedStockedPair([{size:'M',color:null,stock:1}],['M'],['black']),true);
});
test('editing a saved product category keeps existing variant identities and draft options', () => {
  const app=readFileSync(new URL('../src/components/AdminDashboardPro.jsx',import.meta.url),'utf8');
  const body=app.split('const handleCategoryChange = (catName) => {')[1].split('const nameLower')[0];
  assert.ok(body.includes('if (editingProductId)'));
  assert.ok(body.includes('setProductForm(prev => ({ ...prev, category: catName }))'));
  assert.ok(body.includes('!supportsSizeColorInventoryCategory(catName)'));
  assert.doesNotMatch(body,/setSizeColorStock|setProductOptionDrafts|buildSizeColorStockVariants/);
  assert.ok(app.includes('hasRemovedStockedPair(sizeColorStock, availableSizes, availableColors)'));
});
