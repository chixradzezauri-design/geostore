import assert from 'node:assert/strict';
import {mkdir,readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {stage49FixtureProductRows} from './stage46PurchaseScenarios.mjs';
import {normalizeNexusImage} from '../../src/utils/nexusStudio.js';
const supabaseOrigin='https://xmtnszxtnfxnrojionoa.supabase.co';
// Reserved public example domain, intercepted locally. .test is intentionally rejected by the production media policy.
const fixtureOrigin='https://example.com';
const photoFor=category=>fixtureOrigin+'/editorial-'+(category==='ტანსაცმელი'?'clothing':category==='ფეხსაცმელი'?'shoes':'accessories')+'.webp';
const photoFixtures=new Map(await Promise.all(['clothing','shoes','accessories'].map(async name=>['/editorial-'+name+'.webp',await readFile(new URL('../../src/assets/luxury3d/category-'+name+'.webp',import.meta.url))])));
const categories=[{id:'c',name:'ტანსაცმელი'},{id:'s',name:'ფეხსაცმელი'},{id:'a',name:'აქსესუარები'}];
const products=[...stage49FixtureProductRows.map(p=>({...p,image:photoFor(p.category),is_published:true})),{id:'editorial-shoe',name:'Editorial fixture shoe',category:'ფეხსაცმელი',price_gel:50,stock:4,image:photoFor('ფეხსაცმელი'),variants:[],available_sizes:[],available_colors:[],created_at:new Date(Date.now()-1000).toISOString(),is_published:true}];
for(const p of products)assert.equal(normalizeNexusImage(p.image),p.image,'Fixture media must satisfy the production URL policy');
const config={is_published:true,published_config:{categories,banners:[],siteSettings:{storeName:'GEOSTORE',visualDesign:{editorialFashion2026:true},nexusStudio:{version:1,mode:'demo',enabled:true,initialStyle:'classic',links:{'nexus-demo:classic:shoes':'editorial-shoe'}}}}};
export async function runEditorialStorefrontSmoke(browser,host,widths){
 for(const width of widths){
  const context=await browser.newContext({serviceWorkers:'block',viewport:{width,height:850},reducedMotion:'reduce'});
  const page=await context.newPage(),errors=[],writes=[];
  const dir=process.env.EDITORIAL_VISUAL_CAPTURE_DIR||'artifacts/browser',engine=browser.browserType().name();await mkdir(dir,{recursive:true});
  page.on('pageerror',e=>errors.push(String(e.message||e)));
  try{
   await context.route(fixtureOrigin+'/**',r=>{const body=photoFixtures.get(new URL(r.request().url()).pathname);return body?r.fulfill({status:200,contentType:'image/webp',body}):r.fulfill({status:404,body:''});});
   await context.route(supabaseOrigin+'/**',r=>{const req=r.request(),path=new URL(req.url()).pathname;
    if(req.method()==='GET'&&path==='/rest/v1/storefront_config')return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify([config])});
    if(req.method()==='GET'&&path==='/rest/v1/products')return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(products)});
    if(req.method()!=='GET'&&!/^\/rest\/v1\/rpc\/(?:get_|list_|lookup_)/.test(path)){writes.push(req.method()+' '+path);return r.fulfill({status:403,contentType:'application/json',body:'{}'});}
    return r.fulfill({status:200,contentType:'application/json',body:'[]'});
   });
   await page.addInitScript(()=>{localStorage.setItem('geostore_lang','ka');localStorage.setItem('geostore_cart:guest','[]');localStorage.setItem('geostore_wishlist:guest','[]');});
   assert.equal((await page.goto(host,{waitUntil:'domcontentloaded',timeout:30000}))?.status(),200);
   const root=page.locator('[data-editorial-fashion="true"]'),header=page.locator('[data-editorial-header="true"]');
   await root.waitFor({state:'visible',timeout:30000});
   await header.waitFor({state:'visible'});
   await root.locator('.gs-fashion-arrival-card').first().waitFor({state:'visible',timeout:20000});
   const hero=root.locator('[data-fashion-hero="true"]'),heroImage=hero.locator('.gs-fashion-editorial-photo');
   await heroImage.waitFor({state:'visible'});
   await page.waitForFunction(()=>{const img=document.querySelector('.gs-fashion-editorial-photo');return img?.complete&&img.naturalWidth>0;});
   assert.equal(await root.locator('[data-fashion-categories="true"] [data-fashion-category-kind]').count(),3);
   const showroom=root.locator('[data-nexus-editorial="true"]'),shopping=root.locator('.gs-editorial-shopping');
   await showroom.waitFor({state:'visible',timeout:20000});await shopping.waitFor({state:'visible'});
   await page.locator('[data-editorial-footer="true"]').waitFor({state:'visible'});
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'No document overflow at '+width);
   for(const selector of ['.gs-site-header-inner','.gs-fashion-arrivals-grid','.gs-category-grid','.gs-editorial-shopping-results']){
    const node=page.locator(selector).first();
    assert.ok(await node.evaluate(el=>el.scrollWidth<=el.clientWidth+2),selector+' overflow at '+width);
   }
   const actions=header.locator('.gs-signature-actions button');
   assert.equal(await actions.count(),4);
   const actionGeometry=await actions.evaluateAll(buttons=>buttons.map(b=>{const r=b.getBoundingClientRect(),s=getComputedStyle(b);return {label:b.getAttribute('aria-label'),width:r.width,height:r.height,left:r.left,right:r.right,viewport:innerWidth,display:s.display,visibility:s.visibility};}));
   assert.ok(actionGeometry.every(r=>r.width>=43&&r.height>=43&&r.left>=-1&&r.right<=r.viewport+1&&r.display!=='none'&&r.visibility==='visible'),'Accessible header actions at '+width+': '+JSON.stringify(actionGeometry));
   assert.ok(await heroImage.evaluate(img=>img.currentSrc.includes('hero-models')),'Approved hero is loaded');
   assert.equal(await hero.locator('h1').evaluate(el=>getComputedStyle(el).color),'rgb(255, 248, 238)','High-contrast hero title');
   assert.ok(await root.locator('[data-fashion-category-kind] h4').evaluateAll(nodes=>nodes.every(el=>getComputedStyle(el).color==='rgb(255, 248, 238)')),'Readable category titles');
   await page.evaluate(async()=>{await document.fonts.ready;const images=[...document.querySelectorAll('[data-editorial-fashion="true"] img')];for(const image of images)image.loading='eager';await Promise.race([Promise.allSettled(images.map(image=>image.decode())),new Promise(resolve=>setTimeout(resolve,4000))]);});
   if(width>=1200){
    const geometry=await root.evaluate(el=>{
     const cards=[...el.querySelectorAll('[data-fashion-category-kind]')];
     const region=el.getBoundingClientRect();
     const launchers=[...document.querySelectorAll('.gs-assistance-launchers > :is(.gs-floating-ai,.gs-floating-support):not(.gs-video-support-open)')];
     return {frame:region.width,categoryHeights:cards.map(c=>c.getBoundingClientRect().height),imageWidths:cards.map(c=>c.querySelector('img')?.getBoundingClientRect().width||0),assistance:launchers.map(x=>({position:getComputedStyle(x).position,visible:x.getClientRects().length>0}))};
    });
    assert.ok(geometry.frame<=1162&&geometry.categoryHeights.every(h=>h>=100&&h<=155)&&geometry.imageWidths.every(w=>w<=158),'Compact reference proportions: '+JSON.stringify(geometry));
    assert.equal(geometry.assistance.length,2);
    assert.ok(geometry.assistance.every(x=>x.visible&&x.position==='static'),'Desktop help does not cover catalogue: '+JSON.stringify(geometry));
   }
   await page.screenshot({path:join(dir,'editorial-home-'+engine+'-'+width+'.png'),fullPage:true,animations:'disabled'});
   await page.screenshot({path:join(dir,'editorial-viewport-'+engine+'-'+width+'.png'),animations:'disabled'});
   await showroom.locator('.gs-nexus-editorial-copy button').click();
   const shoe=showroom.locator('[data-nexus-slot="shoes"]');
   await shoe.scrollIntoViewIfNeeded();
   const shoePhoto=shoe.locator('.gs-nexus-piece-photo[data-nexus-photo-ready="true"]');
   await shoePhoto.waitFor({state:'visible'});
   assert.ok(await shoePhoto.evaluate(img=>img.complete&&img.naturalWidth>0),'Verified linked product image actually decoded');
   assert.equal(await shoePhoto.getAttribute('src'),photoFor('ფეხსაცმელი'));
   assert.ok((await shoe.innerText()).includes('Editorial fixture shoe'));
   await shoe.locator('.gs-nexus-inspect-button').click();
   const linked=showroom.locator('.gs-nexus-linked-product a');
   await linked.waitFor({state:'visible'});
   assert.equal(await linked.getAttribute('href'),'/product/editorial-shoe');
   await showroom.locator('.gs-nexus-inspector-heading button').click();
   await showroom.locator('.gs-nexus-editorial-copy button').click();
   assert.equal(await showroom.locator('.gs-nexus-scene').count(),0,'Collapsed workshop releases scene');
   const budget=shopping.locator('input');
   await budget.fill('1');await shopping.locator('button[type="submit"]').click();assert.equal(await shopping.locator('.gs-editorial-shopping-set').count(),0);
   await budget.fill('350');await shopping.locator('button[type="submit"]').click();await shopping.locator('.gs-editorial-shopping-set').first().waitFor({state:'visible'});
   const card=root.locator('.gs-fashion-arrival-card').filter({hasText:'Editorial fixture shoe'});
   const heart=card.locator('.gs-fashion-arrival-heart');
   await heart.click();assert.equal(await heart.getAttribute('aria-pressed'),'true');
   await heart.click();assert.equal(await heart.getAttribute('aria-pressed'),'false');
   await card.locator('.gs-fashion-arrival-name').click();
   await page.locator('.gs-product-dialog .gs-product-detail-title').filter({hasText:'Editorial fixture shoe'}).waitFor({state:'visible'});
   await page.locator('.gs-product-modal-close').click();
   await page.locator('.gs-product-dialog').waitFor({state:'detached'});
   const menu=header.locator('.gs-menu-toggle');await menu.click();await page.locator('#geostore-main-menu').waitFor({state:'visible'});
   await page.keyboard.press('Escape');await page.locator('#geostore-main-menu').waitFor({state:'detached'});
   assert.equal(await menu.getAttribute('aria-expanded'),'false');
   assert.deepEqual(errors,[],'Editorial browser errors');assert.deepEqual(writes,[],'No live writes');
   console.log('EDITORIAL_VISUAL_PASS '+engine+' '+width);
  }catch(error){await page.screenshot({path:join(dir,'editorial-failure-'+engine+'-'+width+'.png'),fullPage:true,animations:'disabled'}).catch(captureError=>console.warn('Editorial failure capture unavailable: '+captureError.message));throw error;}finally{await context.close();}
 }
}
