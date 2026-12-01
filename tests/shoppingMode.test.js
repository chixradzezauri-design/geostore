import test from 'node:test';
import assert from 'node:assert/strict';
import { SHOPPING_MODES, SHOPPING_MODE_STORAGE_KEY, normalizeShoppingMode, readShoppingMode, persistShoppingMode, normalizeShoppingModeSettings, resolveShoppingMode } from '../src/utils/shoppingMode.js';

function memoryStorage(initial = {}) {
  const data = new Map(Object.entries(initial));
  return {
    getItem: key => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, value),
  };
}

test('defaults to the existing discovery presentation for missing or invalid values', () => {
  for (const value of [null, undefined, '', 'invalid', {}, 1, 'FAST']) {
    assert.equal(normalizeShoppingMode(value), SHOPPING_MODES.DISCOVERY);
  }
  assert.equal(readShoppingMode(memoryStorage()), SHOPPING_MODES.DISCOVERY);
  assert.equal(readShoppingMode(memoryStorage({[SHOPPING_MODE_STORAGE_KEY]: 'invalid'})), SHOPPING_MODES.DISCOVERY);
});

test('both valid modes round-trip without changing unrelated commerce storage', () => {
  const storage = memoryStorage({geostore_cart: 'cart', geostore_wishlist: 'wishlist', geostore_lang: 'ka'});
  for (const mode of Object.values(SHOPPING_MODES)) {
    assert.equal(persistShoppingMode(mode, storage), true);
    assert.equal(readShoppingMode(storage), mode);
  }
  assert.equal(storage.getItem('geostore_cart'), 'cart');
  assert.equal(storage.getItem('geostore_wishlist'), 'wishlist');
  assert.equal(storage.getItem('geostore_lang'), 'ka');
});

test('invalid writes preserve previous preference', () => {
  const storage = memoryStorage({[SHOPPING_MODE_STORAGE_KEY]: 'fast'});
  assert.equal(persistShoppingMode('unknown', storage), false);
  assert.equal(readShoppingMode(storage), 'fast');
});

test('blocked browser storage does not break storefront rendering or switching', () => {
  const blocked = {getItem() { throw Error('blocked'); }, setItem() { throw Error('quota'); }};
  assert.equal(readShoppingMode(blocked), 'discovery');
  assert.equal(persistShoppingMode('fast', blocked), false);
});

test('works when browser storage is absent', () => {
  assert.equal(readShoppingMode({}), 'discovery');
  assert.equal(persistShoppingMode('fast', {}), false);
});

test('legacy is the default even with a previously saved fast preference', () => {
  for (const settings of [undefined, null, false, true, [], {}, {enabled:false}, {enabled:'true'}, {enabled:1}, Object.create({enabled:true})]) {
    assert.deepEqual(normalizeShoppingModeSettings(settings), {enabled:false});
    assert.equal(resolveShoppingMode(settings, 'fast'), 'legacy');
    assert.equal(resolveShoppingMode(settings, 'discovery'), 'legacy');
  }
});

test('published enable, disable and re-enable preserve the customer preference', () => {
  const storage = memoryStorage({[SHOPPING_MODE_STORAGE_KEY]: 'fast'});
  assert.equal(resolveShoppingMode({enabled:true}, readShoppingMode(storage)), 'fast');
  assert.equal(resolveShoppingMode({enabled:false}, readShoppingMode(storage)), 'legacy');
  assert.equal(readShoppingMode(storage), 'fast');
  assert.equal(resolveShoppingMode({enabled:true}, readShoppingMode(storage)), 'fast');
  assert.equal(resolveShoppingMode({enabled:true}, 'invalid'), 'discovery');
});
