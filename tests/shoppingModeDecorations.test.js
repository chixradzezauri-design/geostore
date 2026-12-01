import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {allowsShoppingDecorations, resolveShoppingMode} from '../src/utils/shoppingMode.js';
const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');

test('only enabled fast mode suppresses customer decorations', () => {
  assert.equal(allowsShoppingDecorations(resolveShoppingMode({enabled:true},'fast')),false);
  assert.equal(allowsShoppingDecorations(resolveShoppingMode({enabled:true},'discovery')),true);
  assert.equal(allowsShoppingDecorations(resolveShoppingMode({enabled:false},'fast')),true);
});
test('fast preference prevents automatic lazy mascot and reactions but keeps authorized explicit test',()=>{
  const app=read('../src/App.jsx');
  assert.match(app,/const shoppingDecorationsAllowed = allowsShoppingDecorations\(effectiveShoppingMode\)/);
  assert.match(app,/\(shoppingDecorationsAllowed \|\| activeCharacterTest != null\) && canDisplayCharacter/);
  assert.match(app,/const activeCharacterTest=hasSettingsAccess&&currentUser\?\.id===characterTestRequest\?\.owner&&activeTab==='store'/);
  for(const name of ['reaction','toastCharacter','emptyCartCharacter','emptyWishlistCharacter'])assert.match(app,new RegExp('const '+name+'=shoppingDecorationsAllowed&&'));
  assert.match(app,/:toastMessage\}/);
});
test('catalogue context decorations are gated independently of purchase and countdown',()=>{
  const view=read('../src/components/StoreView.jsx');
  assert.match(view,/const shoppingDecorationsAllowed = allowsShoppingDecorations\(fastShopping \? 'fast' : 'legacy'\)/);
  for(const name of ['flashCharacter','productCharacter','searchEmptyCharacter'])assert.match(view,new RegExp('const '+name+'=shoppingDecorationsAllowed&&'));
  assert.match(view,/getFlashSaleCountdown\(flashSaleEndAt, flashSaleClock\)/);
  assert.match(view,/fastAdd \? addToCart\(prod\) : handleOpenProduct/);
  const css=read('../src/shoppingFast.css');
  assert.match(css,/\.gs-flash-sale-countdown\[data-flash-timer-motion="reveal"\][\s\S]*?animation:none !important/);
  assert.doesNotMatch(css,/display\s*:\s*none|visibility\s*:\s*hidden/);
});
