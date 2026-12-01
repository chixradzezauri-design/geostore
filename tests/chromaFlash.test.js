import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import postcss from 'postcss';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('CHROMA flash remains visual only and retains live eligibility, prices, timer, variant and stock handlers',()=>{
 const v=read('src/components/StoreView.jsx');
 const flash=v.slice(v.indexOf('    flashSale: <>'),v.indexOf('    categories: <>'));
 for(const token of ['data-chroma-flash={chromaHero','flashSaleProducts.length > 0','flashSaleProducts.map(prod =>','getProductAvailableStock(prod)','formatPrice(getProductStartingPrice(prod))','timeLeft.hours','timeLeft.minutes','timeLeft.seconds','disabled={availableStock <= 0}','hasProductVariantOptions(prod) ? handleOpenProduct(prod, event.currentTarget) : addToCart(prod)','normalizeFlashCampaignTheme','normalizeFlashCampaignLayout','normalizeFlashTimerStyle','normalizeFlashTimerMotion',"renderCustomSections('after-flash-sale')"]) assert.ok(flash.includes(token),token);
});
test('CHROMA flash defaults are isolated, keep explicit campaign choices and do not override section visibility',()=>{
 const css=postcss.parse(read('src/chromaFlash.css'));
 css.walkRules(rule=>{
  for(const selector of rule.selectors) assert.ok(selector.startsWith('[data-gs-storefront-theme="chroma"].geostore-fashion-store'),selector);
  rule.walkDecls('display',()=>assert.fail('Do not override section visibility'));
 });
 for(const token of ['[data-flash-campaign-theme="inherit"]','[data-flash-campaign-layout="inherit"]','[data-flash-timer-style="inherit"]','[data-flash-card-style="inherit"]','[data-flash-discount-style="inherit"]','[data-flash-button-style="inherit"]','--gs-video-flashSale-timer-color','--gs-video-flashSale-button-backgroundColor','repeat(auto-fit,minmax(min(100%,156px),1fr))','prefers-reduced-motion']) assert.ok(css.toString().includes(token),token);
 assert.ok(read('src/main.jsx').includes("import './chromaFlash.css'"));
});
