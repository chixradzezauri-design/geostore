import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdir,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {chromium,webkit} from 'playwright';
import {chromaPublishedPurchaseFixture,stage49FixtureProductRows} from './stage46PurchaseScenarios.mjs';
// Actual built SPA, isolated synthetic catalogue; never submit orders.
const dir=process.env.ULTRA_VISUAL_CAPTURE_DIR;
assert.ok(dir,'ULTRA_VISUAL_CAPTURE_DIR required');
await mkdir(dir,{recursive:true});
const host='http://127.0.0.1:4176/';
const server=spawn(process.execPath,['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port','4176','--strictPort'],{stdio:['ignore','pipe','pipe']});
let output='';
server.stdout.on('data',v=>output+=v);server.stderr.on('data',v=>output+=v);
const results=[];
async function ready(){
 for(let i=0;i<80;i++){
  if(server.exitCode!==null)throw Error(output.slice(-2000));
  try{if((await fetch(host,{signal:AbortSignal.timeout(1000)})).ok)return;}catch{}
  await new Promise(r=>setTimeout(r,250));
 }
 throw Error('Preview unavailable '+output.slice(-2000));
}
async function review(browser,engine,width){
 const context=await browser.newContext({serviceWorkers:'block',viewport:{width,height:900},reducedMotion:'reduce'});
 const page=await context.newPage(),errors=[],writes=[],privateReads=[],legacyRequests=[];
 page.on('pageerror',e=>errors.push(e.message));
 const prefix=engine+'-'+width;
 async function capture(name,fullPage=false){
  await page.evaluate(()=>document.fonts.ready);
  await page.screenshot({path:join(dir,prefix+'-'+name+'.png'),fullPage,animations:'disabled',timeout:15000});
 }
 try{
  await context.route('**/*',route=>{
   const url=new URL(route.request().url());
   if(url.origin===new URL(host).origin)return route.continue();
   if(url.hostname==='example.invalid')legacyRequests.push(url.pathname);
   return route.abort();
  });
  await context.route('https://xmtnszxtnfxnrojionoa.supabase.co/**',route=>{
   const req=route.request(),path=new URL(req.url()).pathname;
   const reply=(status,data)=>route.fulfill({status,contentType:'application/json',body:JSON.stringify(data)});
   if(/\/rest\/v1\/(?:orders|expenses)(?:\/|$)/.test(path)||path==='/rest/v1/rpc/has_staff_permission')privateReads.push(path);
   if(req.method()==='GET'&&path==='/rest/v1/storefront_config'){
    const data=chromaPublishedPurchaseFixture();
    data[0].published_config.siteSettings.shoppingMode={enabled:true};
    data[0].published_config.siteSettings.visualDesign={ultra3d2026:true,luxury3d2026:true,chroma2026:true,signature2026:true,theme:{canvas:'#ff0000'},hero:{imageUrl:'https://example.invalid/legacy.webp'},sectionGeometry:{hero:{maxWidth:50}},...(width===390?{ultraStudio:{mobile:{heroTitleSize:30,productColumns:2,categoryColumns:3}}}:{})};
    return reply(200,data);
   }
   if(req.method()==='GET'&&path==='/rest/v1/products')return reply(200,stage49FixtureProductRows);
   if(req.method()!=='GET'&&!/^\/rest\/v1\/rpc\/(?:get_|list_|lookup_)/.test(path)){writes.push(req.method()+' '+path);return reply(403,{});}
   return reply(200,[]);
  });
  await context.routeWebSocket('wss://xmtnszxtnfxnrojionoa.supabase.co/**',socket=>socket.close());
  await page.addInitScript(()=>{localStorage.setItem('geostore_lang','ka');localStorage.setItem('geostore_cart:guest','[]');localStorage.setItem('geostore_wishlist:guest','[]');});
  assert.equal((await page.goto(host,{waitUntil:'domcontentloaded',timeout:30000}))?.status(),200);
  const root=page.locator('.geostore-shell[data-gs-storefront-theme="ultra-3d"]');
  await root.locator('.gs-catalog-product-card').first().waitFor({state:'visible',timeout:30000});
  const hero=root.locator('[data-ultra-hero="true"]');
  await hero.waitFor({state:'visible'});
  await page.waitForFunction(()=>{const img=document.querySelector('.gs-ultra-hero-art');return img?.complete&&img.naturalWidth>0;});
  // The shopping mode switch must not revert to the white legacy surface.
  const modeSurface=root.locator('.gs-shopping-mode-switch');
  await modeSurface.waitFor({state:'visible',timeout:10000});
  const modeColors=await modeSurface.evaluate(el=>({surface:getComputedStyle(el).backgroundColor,active:getComputedStyle(el.querySelector('[aria-pressed="true"]')).color}));
  assert.equal(modeColors.surface,'rgb(29, 26, 41)','Mode switch theme surface '+prefix);
  assert.equal(modeColors.active,'rgb(255, 255, 255)','Active mode text contrast '+prefix);
  await capture('top');await capture('storefront',true);
  const brand=await root.locator('.gs-brand-name').evaluate(el=>{const range=document.createRange();range.selectNodeContents(el);return {lines:new Set([...range.getClientRects()].map(r=>Math.round(r.top))).size,whiteSpace:getComputedStyle(el).whiteSpace};});
  assert.equal(brand.whiteSpace,'nowrap','Store name must not wrap');
  assert.equal(brand.lines,1,'Single-line wordmark');
  if(width<=640){const position=await hero.evaluate(el=>{const r=el.getBoundingClientRect(),c=el.querySelector('.gs-fashion-hero__content').getBoundingClientRect();return {bottom:r.bottom-c.bottom,top:c.top-r.top};});assert.ok(position.bottom>=-2&&position.bottom<=30,'Mobile hero copy must anchor to bottom');}
  const numericBadges=await root.locator('.gs-catalog-sale-badge').evaluateAll(nodes=>nodes.filter(n=>/%/.test(n.textContent)).map(n=>getComputedStyle(n).whiteSpace));assert.ok(numericBadges.every(v=>v==='nowrap'),'Numeric badge must not break');
  // Require real pointer hit targets; a visually visible button can still be covered.
  const actions=await root.locator('.gs-signature-actions button').evaluateAll(nodes=>nodes.filter(n=>n.getClientRects().length).map(n=>{const r=n.getBoundingClientRect();const hit=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return {label:n.getAttribute('aria-label')||n.textContent.trim(),left:r.left,right:r.right,width:r.width,hit:Boolean(hit&&n.contains(hit))};}));
  await writeFile(join(dir,prefix+'-header-actions.json'),JSON.stringify(actions,null,2));
  assert.ok(actions.every(a=>a.hit&&a.width>=44),'Header actions must have unobstructed click targets: '+JSON.stringify(actions));
  for(let i=1;i<actions.length;i++)assert.ok(actions[i-1].right<=actions[i].left+1,'Header buttons overlap: '+JSON.stringify(actions));
  assert.equal(await root.locator('[data-chroma-header="true"],[data-luxury-header="true"]').count(),0);
  assert.equal(await hero.getAttribute('data-ultra-generated'),'true');
  assert.match(await hero.locator('.gs-ultra-hero-art').getAttribute('src'),/hero-fashion|data:image\/avif/);
  assert.equal(await root.locator('.geostore-storefront').getAttribute('data-gs-first-section'),'hero','ULTRA reference order '+prefix);
  assert.equal(await hero.locator('.gs-ultra-hero-art').getAttribute('fetchpriority'),'high','Hero request priority '+prefix);
  const categoryRequests=await root.locator('[data-ultra-categories] .gs-category-card:not(.gs-category-card--all)').evaluateAll(cards=>cards.map((card,index)=>{const image=card.querySelector('img.gs-category-photo');return image?{index,priority:image.getAttribute('fetchpriority'),loading:image.getAttribute('loading')}:null;}).filter(Boolean));
  assert.ok(categoryRequests.length>0,'Category artwork is present '+prefix);
  for(const image of categoryRequests){
   assert.equal(image.priority,'auto','Hero-first category must not compete '+prefix);
   assert.equal(image.loading,image.index<2?'eager':'lazy','Category loading policy '+prefix);
  }
  assert.equal(await hero.getAttribute('data-gs-section-width'),null);
  assert.deepEqual(legacyRequests,[]);
  const layout=await root.evaluate(el=>{
   const bounds=s=>{const r=el.querySelector(s)?.getBoundingClientRect();return r?{top:r.top,left:r.left,right:r.right,width:r.width,height:r.height}:null;};
   const grid=s=>{const n=el.querySelector(s);return n?getComputedStyle(n).gridTemplateColumns.trim().split(/\s+/).length:0;};
   return {hero:bounds('[data-ultra-hero]'),categories:bounds('[data-ultra-categories]'),offers:bounds('[data-ultra-flash]'),products:bounds('[data-ultra-products]'),productColumns:grid('[data-ultra-products]'),categoryColumns:grid('[data-ultra-categories] .gs-category-grid'),titleSize:getComputedStyle(el.querySelector('[data-ultra-hero] h1')).fontSize,scrollWidth:document.documentElement.scrollWidth};
  });
  await writeFile(join(dir,prefix+'-layout.json'),JSON.stringify(layout,null,2));
  assert.ok(layout.scrollWidth<=width+2,'Horizontal overflow '+prefix);
  assert.ok(layout.hero.width>width*.5,'Legacy geometry leak');
  assert.ok(layout.categories.top>=layout.hero.top&&layout.offers.top>=layout.categories.top&&layout.products.top>=layout.offers.top,'Reference order '+prefix);
  assert.equal(layout.productColumns,width<=640?2:width<=1023?3:5);
  assert.equal(layout.categoryColumns,width<=640?3:width<=1023?4:8);
  if(width===390)assert.equal(layout.titleSize,'30px');
  // Readability and touch targets of the actual service links, including long Georgian labels.
  const services=await root.locator('.gs-signature-service-strip').evaluate(el=>{
   const frame=el.getBoundingClientRect();
   return {columns:getComputedStyle(el).gridTemplateColumns.trim().split(/\s+/).length,links:[...el.querySelectorAll('button')].map(button=>{const b=button.getBoundingClientRect(),s=button.querySelector('span').getBoundingClientRect();return {height:b.height,inside:b.left>=frame.left-1&&b.right<=frame.right+1&&s.left>=b.left-1&&s.right<=b.right+1&&s.top>=b.top-1&&s.bottom<=b.bottom+1};})};
  });
  assert.ok(services.links.length>0&&services.links.every(b=>b.height>=44&&b.inside),'Service layout '+prefix+' '+JSON.stringify(services));
  if(width<=640)assert.equal(services.columns,2,'Compact mobile service grid '+prefix);
  await writeFile(join(dir,prefix+'-services.json'),JSON.stringify(services,null,2));

  // Reject the oversized empty category rectangles from the production recording.
  const categoryGeometry=await root.locator('[data-ultra-categories] .gs-category-grid > .gs-category-card:not(.gs-category-card--all)').evaluateAll(cards=>cards.map(card=>{
   const rect=card.getBoundingClientRect(),copy=card.querySelector('.gs-signature-category-copy'),label=copy?.getBoundingClientRect(),media=card.querySelector('img.gs-category-photo')?.getBoundingClientRect()||card.querySelector('.gs-category-artwork-meta')?.getBoundingClientRect();
   return {name:card.getAttribute('aria-label'),height:rect.height,media:media?.height,label:label?.height,unusedBottom:label?rect.bottom-label.bottom:null,mediaOverlap:media&&label?media.bottom-label.top:null};
  }));
  assert.ok(categoryGeometry.length>0,'Category cards must render '+prefix);
  for(const g of categoryGeometry){
   assert.ok(g.media>0&&g.label>0&&g.height<=g.media+g.label+42,'Oversized category card '+prefix+' '+JSON.stringify(g));
   assert.ok(g.unusedBottom>=-1&&g.unusedBottom<=22&&g.mediaOverlap<=1,'Category whitespace or overlap '+prefix+' '+JSON.stringify(g));
  }
  await writeFile(join(dir,prefix+'-category-geometry.json'),JSON.stringify(categoryGeometry,null,2));

  // Video regression: actual catalogue media controls must not overlap,
  // purchase action stays within its card; carousel is tested when supplied.
  const geometry=await root.locator('.gs-catalog-product-card').evaluateAll(cards=>cards.map(card=>{
   const rect=n=>{const r=n.getBoundingClientRect();return {left:r.left,right:r.right,top:r.top,bottom:r.bottom,width:r.width,height:r.height};};
   const wish=card.querySelector('.gs-catalog-wishlist-toggle'),compare=card.querySelector('.gs-catalog-comparison-toggle'),cta=card.querySelector('.gs-catalog-product-cta');
   return {card:rect(card),wish:rect(wish),compare:rect(compare),cta:rect(cta)};
  }));
  for(const g of geometry){
   assert.ok(g.wish.width>=44&&g.wish.height>=44&&g.compare.width>=44&&g.compare.height>=44,'Catalogue touch targets '+prefix);
   assert.ok(g.wish.bottom<=g.compare.top+1,'Catalogue media controls overlap '+prefix);
   assert.ok(g.cta.height>=44&&g.cta.left>=g.card.left-1&&g.cta.right<=g.card.right+1,'Purchase action outside card '+prefix);
  }
  const carousel=hero.locator('.gs-signature-hero-controls');
  if(await carousel.count()){
   const bounds=await carousel.evaluate(el=>{const c=el.getBoundingClientRect(),content=el.parentElement.querySelector('.gs-fashion-hero__content').getBoundingClientRect();return {top:c.top,bottom:content.bottom,buttons:[...el.querySelectorAll('button')].map(b=>b.getBoundingClientRect().height)};});
   assert.ok(bounds.top>=bounds.bottom-1&&bounds.buttons.every(h=>h>=44),'Hero controls overlap content '+prefix);
  }

  if(width<=640){
   const nav=root.locator('.gs-signature-mobile-nav[data-ultra-nav]');
   await nav.waitFor({state:'visible'});assert.equal(await nav.locator('button').count(),4);
   assert.ok(await nav.locator('button').evaluateAll(nodes=>nodes.every(el=>el.getBoundingClientRect().height>=44)));
   const categoryNav=nav.getByRole('button',{name:'კატეგორიები'});
   await categoryNav.click();
   const mainMenu=root.locator('#geostore-main-menu');await mainMenu.waitFor({state:'visible'});
   const languageGroup=mainMenu.locator('.gs-menu-languages');await languageGroup.scrollIntoViewIfNeeded();
   const languageStyle=await languageGroup.evaluate(el=>({background:getComputedStyle(el).backgroundColor,buttons:[...el.querySelectorAll('button')].map(b=>({height:b.getBoundingClientRect().height,width:b.getBoundingClientRect().width})),selected:el.querySelectorAll('[aria-pressed="true"]').length}));
   assert.equal(languageStyle.background,'rgb(32, 27, 45)','ULTRA language capsule '+prefix);
   assert.ok(languageStyle.buttons.length===3&&languageStyle.buttons.every(b=>b.width>=43&&b.height>=43)&&languageStyle.selected===1,'Language control geometry '+prefix);
   await page.keyboard.press('Escape');await mainMenu.waitFor({state:'detached'});
   await root.locator('.gs-signature-wishlist-action').waitFor({state:'visible'});
   await root.locator('.gs-signature-wishlist-action').click();
   await root.locator('.gs-wishlist-page').waitFor({state:'visible'});
   const savedNav=await nav.locator('button').evaluateAll(buttons=>buttons.map(b=>{const r=b.getBoundingClientRect();return {top:r.top,left:r.left,right:r.right,height:r.height,width:r.width};}));
   assert.ok(savedNav.length>=4&&savedNav.every(b=>Math.abs(b.top-savedNav[0].top)<=2&&b.width>=44&&b.height>=44&&b.left>=-1&&b.right<=width+1),'Wishlist navigation must stay in one row '+prefix+' '+JSON.stringify(savedNav));
   await capture('wishlist');
   await nav.getByRole('button',{name:'მთავარი',exact:true}).click();
   await hero.waitFor({state:'visible'});

   await nav.getByRole('button',{name:'აქციები',exact:true}).click();await capture('deals');
  }
  if(width>=1024){
   const launcher=root.locator('.gs-floating-action--support');
   await launcher.waitFor({state:'visible'});
   const size=await launcher.boundingBox();assert.ok(size.width>=44&&size.width<=54,'Compact support launcher');
   await launcher.click();
   const support=root.locator('.gs-support-panel');await support.waitFor({state:'visible'});
   assert.equal(await root.locator('.gs-floating-ai').isVisible(),false,'AI hidden while support is open');
   await capture('support');
   await support.locator('.gs-support-close').click();
   await support.waitFor({state:'detached'});
   await root.locator('.gs-floating-action--ai').click();
   const ai=root.locator('.gs-ai-dialog');await ai.waitFor({state:'visible'});
   assert.ok(await ai.getByRole('button',{name:'აქსესუარები',exact:true}).isVisible(),'Fashion prompts');
   assert.equal(await ai.getByRole('button',{name:/სმარტფონები|ლეპტოპები/}).count(),0);
   await capture('assistant');
   await ai.locator('.gs-ai-close').click();
   await ai.waitFor({state:'detached'});
  }
  const filters=root.locator('[data-ultra-filters]');await filters.scrollIntoViewIfNeeded();
  if(width<=640){const d=filters.locator('.gs-ultra-filter-disclosure');assert.equal(await d.evaluate(el=>el.open),false);await d.locator('summary').click();}
  const min=filters.locator('.gs-price-input').first(),max=filters.locator('.gs-price-input').last(),sort=filters.locator('.gs-sort-select');
  const stockInput=filters.locator(':is(.gs-luxury-stock-filter,.gs-fast-stock-filter) input[type="checkbox"]');
  if(await stockInput.count()){
   const stockStyle=await stockInput.evaluate(el=>{const s=getComputedStyle(el);return {scheme:s.colorScheme,appearance:s.appearance,width:el.getBoundingClientRect().width};});
   assert.ok(stockStyle.scheme.includes('dark')&&stockStyle.appearance!=='none'&&stockStyle.width>=19,'Native stock checkbox styling '+prefix+' '+JSON.stringify(stockStyle));
  }
  await sort.selectOption('price-desc');await min.fill('120');await max.fill('20');
  await root.locator('#gs-price-range-error').waitFor({state:'visible'});assert.equal(await min.getAttribute('aria-invalid'),'true');await capture('filters');
  await filters.locator('.gs-filter-reset-all').click();assert.equal(await min.inputValue(),'');assert.equal(await max.inputValue(),'');assert.equal(await sort.inputValue(),'default');
  await root.locator('.gs-catalog-product-card').filter({hasText:'Stage46 Everyday Wallet'}).locator('.gs-catalog-product-title-action').click();
  await root.locator('[data-ultra-detail] .gs-product-dialog').waitFor({state:'visible'});await capture('detail');
  await root.locator('.gs-modal-add-to-cart').click();await root.locator('.gs-product-dialog').waitFor({state:'detached'});
  await root.locator('.gs-signature-actions button').filter({has:page.locator('svg.lucide-shopping-cart')}).click();
  await root.locator('.gs-cart-item').filter({hasText:'Stage46 Everyday Wallet'}).waitFor({state:'visible'});
  const cartGeometry=await root.locator('.gs-cart-item').evaluateAll(cards=>cards.map(card=>{
   const rect=n=>{const r=n.getBoundingClientRect();return {top:r.top,bottom:r.bottom,left:r.left,right:r.right,width:r.width,height:r.height};};
   return {card:rect(card),media:rect(card.querySelector('.gs-cart-item-media')),details:rect(card.querySelector('.gs-video-cart-item-details')),remove:rect(card.querySelector('.gs-cart-remove')),quantity:[...card.querySelectorAll('.gs-cart-quantity-controls button')].map(rect)};
  }));
  for(const g of cartGeometry){
   assert.ok(g.quantity.every(b=>b.width>=43&&b.height>=43),'Cart quantity targets '+prefix);
   assert.ok(g.remove.width>=43&&g.remove.height>=43,'Cart remove target '+prefix);
   if(width<=640){assert.ok(Math.abs(g.media.top-g.details.top)<=3&&g.media.right<=g.details.left+1,'Cart media and details alignment '+prefix);assert.ok(g.remove.top>=g.details.bottom-1,'Cart remove overlaps details '+prefix);}
  }
  await writeFile(join(dir,prefix+'-cart-geometry.json'),JSON.stringify(cartGeometry,null,2));
  for(const label of await root.locator('.gs-cart-line-total-label').all())assert.ok(await label.isVisible(),'Cart line total label '+prefix);
  assert.equal(await root.locator('.gs-cart-line-total-label').count(),await root.locator('.gs-cart-item').count());
  await capture('cart',true);
  await root.locator('.gs-cart-checkout').click();await page.locator('.gs-checkout-dialog').waitFor({state:'visible'});
  assert.equal(await page.locator('.gs-commerce-overlay--checkout').getAttribute('data-gs-storefront-theme'),'ultra-3d');
  const checkoutColors=await page.locator('.gs-checkout-form').evaluate(form=>{
   const luminance=rgb=>{const a=rgb.match(/[\d.]+/g).slice(0,3).map(v=>{const n=Number(v)/255;return n<=.04045?n/12.92:((n+.055)/1.055)**2.4;});return .2126*a[0]+.7152*a[1]+.0722*a[2];};
   const bg=getComputedStyle(form).backgroundColor,L=luminance(bg);
   const labels=[...form.querySelectorAll('label>span:first-child')].map(n=>{const text=getComputedStyle(n).color,F=luminance(text);return {text,contrast:(Math.max(L,F)+.05)/(Math.min(L,F)+.05)};});
   return {bg,labels};
  });
  assert.equal(checkoutColors.bg,'rgb(33, 29, 45)','Checkout form cannot revert to light legacy canvas '+prefix);
  assert.ok(checkoutColors.labels.length>=5&&checkoutColors.labels.every(x=>x.contrast>=4.5),'Checkout label contrast '+prefix+' '+JSON.stringify(checkoutColors));
  await capture('checkout');
  await page.locator('.gs-checkout-close').click();
  assert.deepEqual(writes,[]);assert.deepEqual(privateReads,[]);assert.deepEqual(errors,[]);
  results.push(prefix+' PASS');console.log('PASS ULTRA '+prefix+' '+JSON.stringify(layout));
 }finally{await context.close();}
}
let browser;
try{
 await ready();browser=await chromium.launch({headless:true});
 for(const width of [320,390,768,1440])await review(browser,'chromium',width);
 await browser.close();browser=await webkit.launch({headless:true});await review(browser,'webkit',390);
}finally{
 if(browser)await browser.close();server.kill('SIGTERM');
 await writeFile(join(dir,'README.txt'),'Actual built ULTRA, synthetic isolated catalogue. Screenshots support manual comparison; not pixel parity.\n'+results.join('\n')+'\n');
}
