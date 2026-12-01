import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdir,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {chromium,webkit} from 'playwright';
import {chromaPublishedPurchaseFixture,stage49FixtureProductRows} from './stage46PurchaseScenarios.mjs';

// Capture the actual built app, not a drawing or a separate mock UI.
// The published configuration and products are isolated test fixtures.
// No real authentication, order or database changes are allowed.
const captureDir=process.env.CHROMA_VISUAL_CAPTURE_DIR;
if(!captureDir)throw new Error('CHROMA_VISUAL_CAPTURE_DIR required');
await mkdir(captureDir,{recursive:true});
const host='http://127.0.0.1:4174/';
const server=spawn(process.execPath,['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port','4174','--strictPort'],{stdio:['ignore','pipe','pipe']});
let serverOutput='';
server.stdout.on('data',x=>serverOutput+=x.toString());
server.stderr.on('data',x=>serverOutput+=x.toString());
const results=[];
async function awaitServer(){
 for(let i=0;i<80;i++){
  if(server.exitCode!==null)throw Error('Preview exited: '+serverOutput.slice(-2000));
  try{if((await fetch(host,{signal:AbortSignal.timeout(1000)})).ok)return;}catch{}
  await new Promise(resolve=>setTimeout(resolve,250));
 }
 throw Error('Preview unavailable: '+serverOutput.slice(-2000));
}
async function capture(page,name,fullPage=false){
 await page.evaluate(()=>document.fonts.ready);
 await page.screenshot({path:join(captureDir,name+'.png'),fullPage,animations:'disabled',timeout:15000});
 results.push(name+'.png');
}
async function review(browser,engine,width){
 const context=await browser.newContext({serviceWorkers:'block',viewport:{width,height:900},reducedMotion:'reduce'});
 const page=await context.newPage(),errors=[],writes=[],privateReads=[];
 page.on('pageerror',err=>errors.push(String(err.message||err)));
 try{
  await context.route('https://xmtnszxtnfxnrojionoa.supabase.co/**',route=>{
   const req=route.request(),path=new URL(req.url()).pathname;
   if(/\/rest\/v1\/(?:orders|expenses)(?:\/|$)/.test(path)||path==='/rest/v1/rpc/has_staff_permission')privateReads.push(path);
   const reply=(status,data)=>route.fulfill({status,contentType:'application/json',body:JSON.stringify(data)});
   if(req.method()==='GET'&&path==='/rest/v1/storefront_config')return reply(200,chromaPublishedPurchaseFixture());
   if(req.method()==='GET'&&path==='/rest/v1/products')return reply(200,stage49FixtureProductRows);
   if(req.method()!=='GET'&&!/^\/rest\/v1\/rpc\/(?:get_|list_|lookup_)/.test(path)){writes.push(req.method()+' '+path);return reply(403,{});}
   return reply(200,[]);
  });
  await context.routeWebSocket('wss://xmtnszxtnfxnrojionoa.supabase.co/**',socket=>socket.close());
  await page.addInitScript(()=>{
   localStorage.setItem('geostore_lang','ka');
   localStorage.setItem('geostore_cart:guest','[]');
   localStorage.setItem('geostore_wishlist:guest','[]');
  });
  const response=await page.goto(host,{waitUntil:'domcontentloaded',timeout:30000});
  assert.equal(response?.status(),200);
  await page.locator('.geostore-shell[data-gs-storefront-theme="chroma"] [data-chroma-products="true"] .gs-catalog-product-card').first().waitFor({state:'visible',timeout:30000});
  const prefix=engine+'-'+width;
  if(width>640){
   const launchers=page.locator('.gs-assistance-launchers > :is(.gs-floating-ai,.gs-floating-support)');
   assert.equal(await launchers.count(),2);
   assert.ok(await launchers.evaluateAll(nodes=>nodes.every(el=>getComputedStyle(el).position==='static'&&el.getClientRects().length)),'Closed assistance controls remain accessible in flow');
  }
  // Scroll through the real page once to activate lazy-loaded fixture imagery.
  await page.locator('[data-chroma-products="true"]').scrollIntoViewIfNeeded();
  await page.evaluate(()=>window.scrollTo(0,0));
  await capture(page,prefix+'-storefront',true);
  await page.evaluate(()=>window.scrollTo({top:0,left:0,behavior:'instant'}));
  await capture(page,prefix+'-top');
  if(width<=640){
   const deals=page.locator('.gs-signature-mobile-nav[data-chroma-deals="true"]').getByRole('button',{name:'აქციები'});
   await deals.waitFor({state:'visible'});
   await deals.click();
   await page.waitForFunction(()=>{const el=document.querySelector('.gs-flash-sale-section[data-chroma-flash="true"]');const r=el?.getBoundingClientRect();return r&&r.top<innerHeight&&r.bottom>0;});
   const filter=page.locator('.gs-chroma-filter-trigger');
   const colors=await filter.evaluate(el=>{
    const s=getComputedStyle(el);
    return {foreground:s.color,background:s.backgroundColor,icon:getComputedStyle(el.querySelector('svg')).color};
   });
   assert.equal(colors.foreground,'rgb(255, 255, 255)','Default CHROMA filter text contrast');
   assert.equal(colors.background,'rgb(36, 45, 116)','Default CHROMA filter background');
   assert.equal(colors.icon,colors.foreground,'Filter icon inherits foreground');
   await filter.click();
   await page.locator('#gs-chroma-filter-sheet').waitFor({state:'visible'});
   await capture(page,prefix+'-filters');
   await page.locator('.gs-chroma-filter-done').click();
   await page.locator('#gs-chroma-filter-sheet').waitFor({state:'hidden'});
  }
  const card=page.locator('.gs-catalog-product-card').filter({hasText:'Stage46 Everyday Wallet'});
  await card.locator('.gs-catalog-product-title-action').click();
  await page.locator('.gs-product-dialog').waitFor({state:'visible'});
  await capture(page,prefix+'-detail');
  await page.locator('.gs-modal-add-to-cart').click();
  await page.locator('.gs-product-dialog').waitFor({state:'detached'});
  await page.locator('.gs-signature-actions button').last().click();
  await page.locator('.gs-cart-item').filter({hasText:'Stage46 Everyday Wallet'}).waitFor({state:'visible'});
  await capture(page,prefix+'-cart',true);
  await page.locator('.gs-cart-checkout').click();
  await page.locator('.gs-checkout-dialog').waitFor({state:'visible'});
  await capture(page,prefix+'-checkout');
  await page.locator('.gs-checkout-close').click();
  await page.locator('.gs-checkout-dialog').waitFor({state:'detached'});
  assert.deepEqual(writes,[],'No attempted live writes');
  assert.deepEqual(privateReads,[],'No private guest reads');
  assert.deepEqual(errors,[],'No uncaught browser errors');
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Horizontal overflow '+prefix);
 }finally{await context.close();}
}
let browser;
try{
 await awaitServer();
 browser=await chromium.launch({headless:true});
 for(const width of [390,768,1440])await review(browser,'chromium',width);
 await browser.close();
 browser=await webkit.launch({headless:true});
 await review(browser,'webkit',390);
}finally{
 if(browser)await browser.close();
 server.kill('SIGTERM');
 await writeFile(join(captureDir,'README.txt'),'Actual built GEOSTORE CHROMA browser captures. Synthetic catalogue and published settings; no live customer data. Product images may be placeholders.\n'+results.join('\n')+'\n');
}
