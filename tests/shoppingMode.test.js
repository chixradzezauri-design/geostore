import test from 'node:test';
import assert from 'node:assert/strict';
import { SHOPPING_MODES, SHOPPING_MODE_STORAGE_KEY, normalizeShoppingMode, readShoppingMode, persistShoppingMode, normalizeShoppingModeSettings, resolveShoppingMode, shoppingModeFromStorageEvent } from '../src/utils/shoppingMode.js';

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

test('another tab reads the latest saved mode, not a stale event payload', () => {
  const storage = memoryStorage({[SHOPPING_MODE_STORAGE_KEY]: 'fast'});
  assert.equal(shoppingModeFromStorageEvent({key: SHOPPING_MODE_STORAGE_KEY, storageArea: storage, newValue: 'discovery'}, storage), 'fast');
  persistShoppingMode('discovery', storage);
  assert.equal(shoppingModeFromStorageEvent({key: SHOPPING_MODE_STORAGE_KEY, storageArea: storage, newValue: 'fast'}, storage), 'discovery');
});

test('unrelated keys and session storage cannot alter shopping mode', () => {
  const storage = memoryStorage({[SHOPPING_MODE_STORAGE_KEY]: 'fast'});
  const otherStorage = memoryStorage();
  for (const key of ['geostore_cart', 'geostore_wishlist', 'geostore_lang', undefined]) {
    assert.equal(shoppingModeFromStorageEvent({key, storageArea: storage}, storage), null);
  }
  assert.equal(shoppingModeFromStorageEvent({key: SHOPPING_MODE_STORAGE_KEY, storageArea: otherStorage}, storage), null);
  assert.equal(shoppingModeFromStorageEvent(null, storage), null);
});

test('cleared or corrupt preference returns to discovery only while enabled', () => {
  for (const storage of [memoryStorage(), memoryStorage({[SHOPPING_MODE_STORAGE_KEY]: 'bad'})]) {
    for (const key of [null, SHOPPING_MODE_STORAGE_KEY]) {
      const mode = shoppingModeFromStorageEvent({key, storageArea: storage}, storage);
      assert.equal(mode, 'discovery');
      assert.equal(resolveShoppingMode({enabled:false}, mode), 'legacy');
    }
  }
});

test('storage event read failure does not overwrite the in-session mode', () => {
  const storage = { getItem() { throw Error('blocked'); } };
  assert.equal(shoppingModeFromStorageEvent({key: SHOPPING_MODE_STORAGE_KEY, storageArea: storage}, storage), null);
  assert.equal(shoppingModeFromStorageEvent({key: SHOPPING_MODE_STORAGE_KEY, storageArea: null}, null), null);
});
