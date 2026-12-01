import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const app = read('../src/App.jsx');
const header = read('../src/components/Header.jsx');
const modeSwitch = read('../src/components/ShoppingModeSwitch.jsx');
const css = read('../src/components/shoppingModeSwitch.css');

test('switch is restricted to the store and does not mount in legacy or preview without a handler', () => {
  assert.match(header, /shoppingMode = 'legacy'/);
  assert.match(header, /activeTab === 'store' && !mobileNavBlocked && !menuOpen/);
  assert.match(modeSwitch, /if \(!isShoppingMode\(mode\) \|\| typeof onChange !== 'function'\) return null/);
});

test('native buttons expose the active state and all supported storefront languages', () => {
  assert.equal((modeSwitch.match(/type="button"/g) || []).length, 2);
  assert.equal((modeSwitch.match(/aria-pressed=/g) || []).length, 2);
  assert.match(modeSwitch, /role="group" aria-label=\{labels.group\}/);
  for (const lang of ['ka', 'en', 'ru']) assert.match(modeSwitch, new RegExp('\\b' + lang + ':'));
  assert.match(css, /min-height: 44px/);
  assert.match(css, /:focus-visible/);
});

test('changing presentation validates the gate and updates only the dedicated preference', () => {
  const handler = app.match(/const changeShoppingMode = \(mode\) => \{([\s\S]*?)\n  \};/)?.[1];
  assert.ok(handler);
  assert.match(handler, /!publishedShoppingModeSettings.enabled \|\| !isShoppingMode\(mode\)/);
  assert.match(handler, /setShoppingModePreference\(mode\)/);
  assert.match(handler, /persistShoppingMode\(mode\)/);
  assert.doesNotMatch(handler, /setCart|setWishlist|setSearchQuery|setSelectedCategory|setActiveTab|navigateCatalogue/);
  assert.doesNotMatch(app, /<StoreView\s+key=\{(?:effective)?shoppingMode/i);
});

test('cross-tab listener is cleaned up and only accepts scoped mode storage events', () => {
  assert.match(app, /shoppingModeFromStorageEvent\(event, window.localStorage\)/);
  assert.match(app, /if \(mode !== null\) setShoppingModePreference\(mode\)/);
  assert.match(app, /window.addEventListener\('storage', syncShoppingMode\)/);
  assert.match(app, /window.removeEventListener\('storage', syncShoppingMode\)/);
});
