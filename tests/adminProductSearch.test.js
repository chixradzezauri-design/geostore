import test from 'node:test';
import assert from 'node:assert/strict';
import { createAdminProductMatcher } from '../src/utils/adminProductSearch.js';

const product = Object.freeze({
  name: 'კლასიკური მაისური', sku: 'GS-123', category: 'ტანსაცმელი',
  brand: 'Fixture Brand', material: 'ბამბა', available_sizes: ['M', 'XL'],
  availableColors: ['მწვანე'], tags: ['საზაფხულო'],
  variants: [{ name: 'სპეციალური', sku: 'V-42', size: 'XL', color: 'შავი' }]
});
test('admin catalogue search preserves name and partial SKU matching', () => {
  for (const query of ['კლასიკური', 'gs-12', '  GS-123  ', 'კლასიკური   მაისური'])
    assert.equal(createAdminProductMatcher(query)(product), true, query);
});
test('admin catalogue search supports combined attributes, category and brand', () => {
  for (const query of ['fixture ბამბა', 'ტანსაცმელი XL', 'მწვანე საზაფხულო', 'v-42 შავი', 'სპეციალური'])
    assert.equal(createAdminProductMatcher(query)(product), true, query);
  assert.equal(createAdminProductMatcher('fixture არარსებული')(product), false);
});
test('admin catalogue search tolerates incomplete records and blank queries', () => {
  assert.equal(createAdminProductMatcher('')(product), true);
  assert.equal(createAdminProductMatcher('  ')(null), true);
  assert.equal(createAdminProductMatcher('missing')(null), false);
  assert.equal(createAdminProductMatcher('missing')({ variants: [null, false], tags: null }), false);
});
test('admin catalogue search normalizes equivalent Unicode and does not mutate data', () => {
  const sample = Object.freeze({ name: 'Cafe\u0301', availableSizes: Object.freeze(['XL']) });
  assert.equal(createAdminProductMatcher('CAFÉ xl')(sample), true);
  assert.deepEqual(sample, { name: 'Cafe\u0301', availableSizes: ['XL'] });
});
