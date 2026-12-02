import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdir,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {chromium,webkit} from 'playwright';
import {chromaPublishedPurchaseFixture,stage49FixtureProductRows} from './stage46PurchaseScenarios.mjs';

// Capture the actual built app, not a drawing or a separate mock UI.
// The published configuration and products are isolated test fixtures.
// No real authentication, order or database changes are allowed.
const captureDir=process.env.LUXURY_VISUAL_CAPTURE_DIR;
if(!captureDir)throw new Error('LUXURY_VISUAL_CAPTURE_DIR required');
await mkdir(captureDir,{recursive:true});
const host='http://127.0.0.1:4175/';
const server=spawn(process.execPath,['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port','4175','--strictPort'],{stdio:['ignore','pipe','pipe']});
let serverOutput='';
server.stdout.on('data',x=>serverOutput+=x.toString());
server.stderr.on('data',x=>serverOutput+=x.toString());
const results=[];
// Start from the normal default design, not CHROMA: this also catches a
// regression where Luxury only works when another theme is enabled.
function luxuryFixture(){
 const fixture=chromaPublishedPurchaseFixture();
 fixture[0].published_config.siteSettings.visualDesign={luxury3d2026:true};
 return fixture;
}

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
   if(req.method()==='GET'&&path==='/rest/v1/storefront_config')return reply(200,luxuryFixture());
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
  await page.locator('.geostore-shell[data-gs-storefront-theme="luxury-3d"] .gs-catalog-product-card').first().waitFor({state:'visible',timeout:30000});
  const prefix=engine+'-'+width;
  await page.locator('[data-luxury-header="true"]').waitFor({state:'visible'});
  await page.locator('[data-luxury-hero="true"]').waitFor({state:'visible'});
  // This fixture uses the inherited default section sequence: verify the
  // reference's hierarchy in the actual DOM, not just the stylesheet.
  const order=await page.evaluate(()=>Array.from(document.querySelectorAll('.geostore-storefront [data-luxury-hero="true"],.geostore-storefront #gs-video-catalog-anchor,.geostore-storefront #gs-video-collections,.geostore-storefront #gs-catalog-products,.geostore-storefront .gs-flash-sale-section,.geostore-storefront .gs-signature-service-strip')).map(el=>el.id|| (el.hasAttribute('data-luxury-hero')?'hero':el.classList.contains('gs-flash-sale-section')?'flash':'services')));
  assert.deepEqual(order,['hero','gs-video-catalog-anchor','gs-video-collections','gs-catalog-products','flash','services']);
  await page.locator('.gs-luxury-inline-search input').waitFor({state:'visible'});
  await page.locator('.gs-luxury-collection-showcase').waitFor({state:'visible'});
  await page.locator('.gs-luxury-hero-art').waitFor({state:'visible'});
  await page.waitForFunction(()=>{const img=document.querySelector('.gs-luxury-hero-art');return img?.complete&&img.naturalWidth>0;});
  await capture(page,prefix+'-initial-top');
  const titleColor=await page.locator('.gs-luxury-collection-showcase h3').evaluate(el=>getComputedStyle(el).color);
  assert.equal(titleColor,'rgb(255, 248, 235)','Bright editorial title on dark photographic background');
  if(width>=1024){
   const flash=await page.locator('.gs-flash-sale-section[data-flash-campaign-layout="inherit"] > .grid > .gs-flash-sale-card:only-child').evaluate(el=>({display:getComputedStyle(el).display,height:el.getBoundingClientRect().height}));
   assert.equal(flash.display,'grid');
   assert.ok(flash.height<260,'Single inherited flash offer is compact on desktop');
  }
  const showcaseBounds=await page.evaluate(()=>{
   const products=document.querySelector('#gs-catalog-products'),showcase=document.querySelector('.gs-luxury-collection-showcase'),layout=products.parentElement;
   const rect=el=>{const {left,right,top,bottom,width,height}=el.getBoundingClientRect();return {left,right,top,bottom,width,height,order:getComputedStyle(el).order,area:getComputedStyle(el).gridArea};};
   return {products:rect(products),showcase:rect(showcase),layout:{...rect(layout),display:getComputedStyle(layout).display,columns:getComputedStyle(layout).gridTemplateColumns,areas:getComputedStyle(layout).gridTemplateAreas}};
  });
  console.log('Luxury showcase '+prefix+' '+JSON.stringify(showcaseBounds));
  await page.locator('.gs-luxury-products-layout').scrollIntoViewIfNeeded();
  await capture(page,prefix+'-showcase-diagnostic');
  assert.equal(showcaseBounds.layout.display,'grid');
  if(width>=1024){
   assert.ok(showcaseBounds.showcase.left>=showcaseBounds.products.right-1 && showcaseBounds.showcase.top<showcaseBounds.products.bottom,'Collection showcase alongside products on desktop');
  }else{
   assert.ok(showcaseBounds.showcase.top>=showcaseBounds.products.bottom-1,'Collection follows products on mobile and tablet');
  }
  const products=page.locator('#gs-catalog-products');
  const expectedColumns=width<=359?1:width<=640?2:width<=1023?3:4;
  await page.waitForFunction(()=>document.querySelectorAll('#gs-catalog-products .gs-catalog-product-card').length>1);
  const gridState=await products.evaluate(el=>({columns:getComputedStyle(el).gridTemplateColumns,display:getComputedStyle(el).display,classes:el.className,viewport:innerWidth,cardCount:el.querySelectorAll('.gs-catalog-product-card').length,signature:el.dataset.signatureProducts}));
  console.log('Luxury responsive grid '+prefix+' '+JSON.stringify(gridState));
  await capture(page,prefix+'-grid-diagnostic');
  assert.equal(gridState.display,'grid','Luxury catalogue grid display '+prefix);
  assert.equal(gridState.columns.trim().split(/\s+/).length,expectedColumns,'Luxury responsive grid '+prefix);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Storefront horizontal overflow '+prefix);
  await page.locator('.gs-luxury-hero-art').waitFor({state:'visible'});
  await page.waitForFunction(()=>{const img=document.querySelector('.gs-luxury-hero-art');return img?.complete&&img.naturalWidth>0;});
  await products.scrollIntoViewIfNeeded();
  // The mobile shell may scroll independently of the window.
  await page.locator('[data-luxury-hero="true"]').evaluate(el=>{for(let p=el.parentElement;p;p=p.parentElement)p.scrollTop=0;window.scrollTo(0,0);});
  await capture(page,prefix+'-top');
  await capture(page,prefix+'-storefront',true);
  if(width<=640){
   await page.locator('.gs-signature-mobile-nav').waitFor({state:'visible'});
   const buttons=page.locator('.gs-signature-mobile-nav button');
   assert.ok(await buttons.evaluateAll(nodes=>nodes.every(el=>el.getBoundingClientRect().height>=44)),'Mobile navigation hit targets');
   const deals=page.locator('.gs-signature-mobile-nav[data-chroma-deals="true"]').getByRole('button',{name:'აქციები',exact:true});
   await deals.waitFor({state:'visible'});
   assert.equal(await buttons.count(),5,'Active offer has a fifth mobile shortcut');
   await deals.click();
   await page.locator('.gs-flash-sale-section[data-luxury-flash="true"]').waitFor({state:'visible'});
   await page.waitForFunction(()=>{const el=document.querySelector('.gs-flash-sale-section[data-luxury-flash="true"]');const r=el?.getBoundingClientRect();return r&&r.top<innerHeight-64&&r.bottom>0;},null,{timeout:8000});
   await capture(page,prefix+'-mobile-deals');
  }
  const filters=page.locator('.gs-catalog-controls');
  await filters.scrollIntoViewIfNeeded();
  if(width<=640){
   const disclosure=filters.locator('.gs-luxury-filter-disclosure');
   await disclosure.waitFor({state:'visible'});
   assert.equal(await disclosure.evaluate(el=>el.open),false,'Mobile filters start compact');
   assert.ok((await filters.boundingBox()).height<150,'Collapsed filters preserve browsing space');
   await disclosure.locator('summary').click();
   assert.equal(await disclosure.evaluate(el=>el.open),true);
   await capture(page,prefix+'-filters');
   assert.ok(await filters.locator('.gs-price-input').first().isVisible(),'Price filters remain accessible');
   // Exercise the actual controls before closing the compact mobile disclosure.
   const min=filters.locator('.gs-price-input').first(),max=filters.locator('.gs-price-input').last();
   const sort=filters.locator('.gs-sort-select'),reset=filters.locator('.gs-filter-reset-all');
   await sort.selectOption('price-desc');
   await min.fill('120');
   await max.fill('20');
   await page.locator('#gs-price-range-error').waitFor({state:'visible'});
   assert.equal(await min.getAttribute('aria-invalid'),'true','Luxury invalid range is accessible');
   await reset.click();
   await reset.waitFor({state:'detached'});
   assert.equal(await min.inputValue(),'','Luxury reset clears minimum');
   assert.equal(await max.inputValue(),'','Luxury reset clears maximum');
   assert.equal(await sort.inputValue(),'default','Luxury reset restores sorting');
   await page.locator('#gs-price-range-error').waitFor({state:'detached'});
   await disclosure.locator('summary').click();
   assert.equal(await disclosure.evaluate(el=>el.open),false);
  }else{
   await capture(page,prefix+'-filters');
   assert.ok(await filters.locator('.gs-price-input').first().isVisible(),'Price filters remain accessible');
  }
  const card=page.locator('.gs-catalog-product-card').filter({hasText:'Stage46 Everyday Wallet'});
  await card.locator('.gs-catalog-product-title-action').click();
  await page.locator('.gs-product-dialog').waitFor({state:'visible'});
  assert.ok(await page.locator('.gs-modal-add-to-cart').isEnabled(),'Available product remains purchasable');
  await capture(page,prefix+'-detail');
  await page.locator('.gs-modal-add-to-cart').click();
  await page.locator('.gs-product-dialog').waitFor({state:'detached'});
  await page.locator('.gs-signature-actions button').last().click();
  await page.locator('.gs-cart-item').filter({hasText:'Stage46 Everyday Wallet'}).waitFor({state:'visible'});
  await capture(page,prefix+'-cart',true);
  await page.locator('.gs-cart-checkout').click();
  await page.locator('.gs-checkout-dialog').waitFor({state:'visible'});
  assert.equal(await page.locator('.gs-commerce-overlay--checkout').getAttribute('data-gs-storefront-theme'),'luxury-3d');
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
 for(const width of [320,390,768,1440])await review(browser,'chromium',width);
 await browser.close();
 browser=await webkit.launch({headless:true});
 await review(browser,'webkit',390);
}finally{
 if(browser)await browser.close();
 server.kill('SIGTERM');
 await writeFile(join(captureDir,'README.txt'),'Actual built GEOSTORE Luxury 3D browser captures. Synthetic catalogue and published settings; no live customer data. Product images may be placeholders. This is not a pixel comparison with the approved reference.\n'+results.join('\n')+'\n');
}
