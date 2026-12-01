import assert from 'node:assert/strict';
import {buildChromaDraft} from '../../src/utils/chromaDesign.js';
import {stage49FixtureProductRows} from './stage46PurchaseScenarios.mjs';
export async function runChromaMobileSmoke(browser,host,widths=[320,375,390,430]){
 for(const width of widths){
  const context=await browser.newContext({serviceWorkers:'block',viewport:{width,height:850},reducedMotion:'reduce'});
  const page=await context.newPage(),errors=[],writes=[];
  page.on('pageerror',e=>errors.push(String(e.message||e)));
  try{
   const published={is_published:true,published_config:{categories:[{id:'accessories',name:'აქსესუარები'},{id:'clothing',name:'ტანსაცმელი'},{id:'shoes',name:'ფეხსაცმელი'},{id:'bags',name:'ჩანთები'}],banners:[],siteSettings:{storeName:'GEOSTORE',visualDesign:buildChromaDraft({})}}};
   await context.route('https://xmtnszxtnfxnrojionoa.supabase.co/**',route=>{
    const req=route.request(),path=new URL(req.url()).pathname;
    if(req.method()==='GET'&&path==='/rest/v1/storefront_config')return route.fulfill({status:200,contentType:'application/json',body:JSON.stringify([published])});
    if(req.method()==='GET'&&path==='/rest/v1/products')return route.fulfill({status:200,contentType:'application/json',body:JSON.stringify(stage49FixtureProductRows)});
    if(req.method()!=='GET'&&!/^\/rest\/v1\/rpc\/(?:get_|list_|lookup_)/.test(path)){writes.push(req.method()+' '+path);return route.fulfill({status:403,contentType:'application/json',body:'{}'});}
    return route.fulfill({status:200,contentType:'application/json',body:'[]'});
   });
   await page.addInitScript(()=>{localStorage.setItem('geostore_lang','ka');localStorage.setItem('geostore_cart:guest','[]');localStorage.setItem('geostore_wishlist:guest','[]');});
   await page.goto(host,{waitUntil:'domcontentloaded',timeout:30000});
   await page.locator('.geostore-shell[data-gs-storefront-theme="chroma"]').waitFor({state:'visible',timeout:30000});
   const nav=page.locator('.gs-signature-mobile-nav[data-chroma-deals="true"]');
   await nav.waitFor({state:'visible'});
   assert.equal(await nav.getByRole('button',{name:'კატეგორიები'}).locator('span').innerText(),'კატალოგი');
   assert.equal(await nav.getByRole('button',{name:'ფავორიტები'}).locator('span').innerText(),'რჩეული');
   assert.ok(await nav.locator('button span').evaluateAll(nodes=>nodes.every(el=>getComputedStyle(el).whiteSpace==='nowrap'&&el.scrollWidth<=el.clientWidth+2)),'Compact labels fit at '+width);
   const trigger=page.locator('.gs-chroma-filter-trigger');
   const dialog=page.locator('#gs-chroma-filter-sheet');
   await trigger.waitFor({state:'visible'});
   await trigger.click();
   await dialog.waitFor({state:'visible'});
   assert.equal(await trigger.getAttribute('aria-expanded'),'true');
   assert.ok(await dialog.evaluate(el=>el.matches(':modal')&&el.getBoundingClientRect().left>=-1&&el.getBoundingClientRect().right<=innerWidth+1&&el.getBoundingClientRect().bottom<=innerHeight+1));
   const min=dialog.locator('.gs-price-input').nth(0),max=dialog.locator('.gs-price-input').nth(1);
   await min.fill('100');await max.fill('10');
   await dialog.locator('[role="alert"]').waitFor({state:'visible'});
   assert.equal(await min.getAttribute('aria-invalid'),'true');
   await dialog.locator('.gs-sort-select').selectOption('price-desc');
   await dialog.locator('.gs-filter-reset-all').click();
   await dialog.locator('.gs-filter-reset-all').waitFor({state:'detached'});
   assert.equal(await min.inputValue(),'');
   assert.equal(await max.inputValue(),'');
   assert.equal(await dialog.locator('.gs-sort-select').inputValue(),'default');
   await min.fill('100');
   await dialog.locator('.gs-price-filter-clear').click();
   assert.equal(await min.inputValue(),'');
   await dialog.locator('.gs-sort-select').selectOption('price-asc');
   await page.keyboard.press('Escape');
   await dialog.waitFor({state:'hidden'});
   await page.waitForFunction(()=>document.activeElement?.classList.contains('gs-chroma-filter-trigger'));
   await trigger.click();
   assert.equal(await dialog.locator('.gs-sort-select').inputValue(),'price-asc');
   await dialog.locator('.gs-chroma-filter-done').click();
   await dialog.waitFor({state:'hidden'});
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
   if(width===widths.at(-1)){
    for(const wide of [768,1024,1280,1440,1920]){
     await page.setViewportSize({width:wide,height:900});
     const expected=wide<=1023?'3':'5';
     await page.waitForFunction(n=>document.querySelector('.geostore-shell')?.style.getPropertyValue('--gs-product-columns')===n,expected);
     assert.equal(await trigger.count(),0,'Desktop and tablet retain inline filters');
     const grid=page.locator('[data-chroma-products="true"]');
     await grid.waitFor({state:'visible'});
     const measured=await grid.evaluate(el=>{
      const r=el.getBoundingClientRect();
      return {columns:getComputedStyle(el).gridTemplateColumns.trim().split(/\s+/).length,left:r.left,right:r.right,viewport:innerWidth,document:document.documentElement.scrollWidth};
     });
     assert.ok(measured.columns===Number(expected)&&measured.left>=-2&&measured.right<=wide+2&&measured.document<=wide+2,'CHROMA resized grid '+wide+': '+JSON.stringify(measured));
     const geometry=await page.locator('[data-chroma-hero="true"]').evaluate(el=>{
      const outer=el.getBoundingClientRect(),text=el.querySelector('.gs-fashion-hero__content').getBoundingClientRect(),image=el.querySelector('.gs-fashion-hero__image').getBoundingClientRect();
      return {contained:text.left>=outer.left-2&&text.right<=outer.right+2&&image.right<=outer.right+2,separate:text.right<=image.left+2,imageWidth:image.width,textRight:text.right,imageLeft:image.left,layout:getComputedStyle(el).display};
     });
     assert.ok(geometry.layout==='grid'&&geometry.contained&&geometry.separate&&geometry.imageWidth>0,'CHROMA hero geometry '+wide+': '+JSON.stringify(geometry));
     process.stdout.write('PASS CHROMA resized wide '+wide+'px\n');
    }
   }
   assert.deepEqual(errors,[]);assert.deepEqual(writes,[]);
   process.stdout.write('PASS CHROMA phone '+width+'px\n');
  }finally{await context.close();}
 }
}
