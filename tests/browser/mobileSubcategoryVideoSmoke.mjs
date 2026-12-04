import assert from 'node:assert/strict';
import {applySignature2026Design} from '../../src/utils/signature2026Design.js';
import {setLuxury3dDraft} from '../../src/utils/luxury3dDesign.js';
import {stage49FixtureProductRows} from './stage46PurchaseScenarios.mjs';

export async function runMobileSubcategoryVideoSmoke(browser,host,widths=[320,375,430,640,641,768,1024,1440,1920]){
 const image='https://example.test/category-video.png';
 const roots=[{id:'cl',name:'ტანსაცმელი'},{id:'sh',name:'ფეხსაცმელი'},{id:'accessories',name:'აქსესუარები'}];
 const labels=['ქალის','მამაკაცის','ბავშვის ყოველდღიური და სადღესასწაულო კოლექცია'];
 const children=roots.slice(0,2).flatMap(parent=>labels.map((displayName,i)=>({id:parent.id+'-'+i,parentId:parent.id,name:parent.name+' · '+displayName,displayName,image:i===2?'https://example.test/broken-category.png':image})));
 const published={is_published:true,published_config:{categories:[...roots,...children],banners:[{id:'audit-banner',title:'ახალი კოლექცია',subtitle:'აღმოაჩინე ახალი სეზონის შერჩეული მოდელები',image,link:'https://example.test/collection'}],siteSettings:{storeName:'GEOSTORE',visualDesign:setLuxury3dDraft(applySignature2026Design({}),true)}}};
 for(const width of widths){
  const context=await browser.newContext({serviceWorkers:'block',viewport:{width,height:850},reducedMotion:'reduce'});
  const page=await context.newPage(),errors=[],writes=[];
  page.on('pageerror',e=>errors.push(String(e.message||e)));
  try{
   await context.route('https://example.test/**',route=>route.fulfill({status:200,contentType:'image/png',body:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jkN0AAAAASUVORK5CYII=','base64')}));
   await context.route('https://example.test/broken-category.png',route=>route.fulfill({status:404,contentType:'text/plain',body:'missing fixture image'}));
   await context.route('https://xmtnszxtnfxnrojionoa.supabase.co/**',route=>{
    const req=route.request(),path=new URL(req.url()).pathname;
    const fulfill=body=>route.fulfill({status:200,contentType:'application/json',body:JSON.stringify(body)});
    if(req.method()==='GET'&&path==='/rest/v1/storefront_config')return fulfill([published]);
    if(req.method()==='GET'&&path==='/rest/v1/products')return fulfill(stage49FixtureProductRows);
    if(req.method()!=='GET'&&!/^\/rest\/v1\/rpc\/(?:get_|list_|lookup_)/.test(path)){writes.push(req.method()+' '+path);return route.fulfill({status:403,contentType:'application/json',body:'{}'});}
    return fulfill([]);
   });
   await page.addInitScript(()=>localStorage.setItem('geostore_lang','ka'));
   await page.goto(host,{waitUntil:'domcontentloaded',timeout:30000});
   await page.locator('.geostore-shell[data-gs-storefront-theme="luxury-3d"]').waitFor({state:'visible',timeout:30000});
   for(const parent of roots.slice(0,2)){
    const card=page.locator('.gs-category-card:not(.gs-category-card--all)').filter({has:page.locator('h4').getByText(parent.name,{exact:true})});
    await card.scrollIntoViewIfNeeded();
    const mainGeometry=await card.evaluate(el=>{
     const image=el.querySelector('img.gs-category-photo'),copy=el.querySelector('.gs-signature-category-copy'),meta=el.querySelector('.gs-category-artwork-meta');
     const r=el.getBoundingClientRect(),i=image.getBoundingClientRect(),c=copy.getBoundingClientRect(),m=meta.getBoundingClientRect();
     return {layout:getComputedStyle(el).display,fit:getComputedStyle(image).objectFit,ratio:i.width/i.height,copyBelow:c.top>=i.bottom-2,contained:[i,c,m].every(x=>x.left>=r.left-2&&x.right<=r.right+2),titleFits:copy.querySelector('h4').scrollWidth<=copy.querySelector('h4').clientWidth+2,overflow:document.documentElement.scrollWidth-innerWidth};
    });
    assert.ok(mainGeometry.layout==='grid'&&mainGeometry.fit==='contain'&&Math.abs(mainGeometry.ratio-4/3)<.08&&mainGeometry.copyBelow&&mainGeometry.contained&&mainGeometry.titleFits&&mainGeometry.overflow<=2,'Main category artwork and caption geometry '+width+': '+JSON.stringify(mainGeometry));
    await card.click();
    const panel=page.locator('#gs-subcategory-panel');
    await panel.waitFor({state:'visible'});
    const tiles=panel.locator('.gs-home-subcategory-tile');
    assert.equal(await tiles.count(),3);
    assert.deepEqual(await tiles.locator('.gs-subcategory-name').allTextContents(),labels);
    await tiles.last().scrollIntoViewIfNeeded();
    await tiles.last().locator('img').waitFor({state:'detached',timeout:10000});
    assert.equal(await tiles.last().locator('.gs-home-subcategory-placeholder').isVisible(),true,'Missing photo retains visible fallback');
    const geometry=await panel.evaluate(el=>{
     const grid=el.querySelector('.gs-home-subcategory-grid'),all=el.querySelector('.gs-home-subcategory-all'),bounds=grid.getBoundingClientRect(),ar=all.getBoundingClientRect();
     const cards=[...grid.querySelectorAll('.gs-home-subcategory-tile')];
     return {display:getComputedStyle(grid).display,columns:getComputedStyle(grid).gridTemplateColumns.trim().split(/\s+/).length,overflow:grid.scrollWidth-grid.clientWidth,documentOverflow:document.documentElement.scrollWidth-innerWidth,allHeight:ar.height,allWidth:ar.width,gridWidth:bounds.width,allOutside:all.parentElement===el,contained:cards.every((c,index)=>{const r=c.getBoundingClientRect(),label=c.querySelector('.gs-subcategory-name'),lr=label.getBoundingClientRect();return r.left>=bounds.left-2&&r.right<=bounds.right+2&&r.height>=43&&(index===2||r.height<=r.width+65)&&lr.left>=r.left-1&&lr.right<=r.right+1&&lr.bottom<=r.bottom+1&&label.scrollWidth<=label.clientWidth+2;}),images:cards.every((c,index)=>{const img=c.querySelector('img'),frame=c.querySelector('.gs-home-subcategory-image').getBoundingClientRect();return (index===2?!img&&Boolean(c.querySelector('.gs-home-subcategory-placeholder')):img&&getComputedStyle(img).objectFit==='contain')&&Math.abs(frame.width-frame.height)<=2;})};
    });
    assert.equal(geometry.display,'grid');
    if(width<=640)assert.equal(geometry.columns,width<360?2:3);
    assert.ok(geometry.allOutside&&geometry.allHeight>=43&&geometry.allHeight<=70&&Math.abs(geometry.allWidth-geometry.gridWidth)<=2&&geometry.overflow<=2&&geometry.documentOverflow<=2&&geometry.contained&&geometry.images,'Opened category geometry '+width+': '+JSON.stringify(geometry));
    await tiles.first().click();
    await page.waitForFunction(()=>document.querySelector('.gs-home-subcategory-tile')?.getAttribute('aria-pressed')==='true');
    const empty=page.locator('#gs-catalog-products[data-gs-empty-kind="category"]');
    await empty.waitFor({state:'visible',timeout:15000});
    const recovery=await empty.evaluate(el=>{
     const r=el.getBoundingClientRect(),title=el.querySelector('.gs-empty-products-title'),help=el.querySelector('.gs-empty-products-help'),button=el.querySelector('.gs-empty-products-reset'),t=title.getBoundingClientRect(),h=help.getBoundingClientRect(),b=button.getBoundingClientRect();
     return {column:getComputedStyle(el).flexDirection==='column',stacked:t.bottom<=h.top+1&&h.bottom<=b.top+1,contained:[t,h,b].every(x=>x.left>=r.left-1&&x.right<=r.right+1),touch:b.height>=43,overflow:document.documentElement.scrollWidth-innerWidth,heading:title.textContent};
    });
    assert.ok(recovery.column&&recovery.stacked&&recovery.contained&&recovery.touch&&recovery.overflow<=2,'Empty catalogue recovery '+width+': '+JSON.stringify(recovery));
    assert.equal(recovery.heading,'ამ კატეგორიაში პროდუქტები ჯერ არ არის');
    await panel.locator('.gs-home-subcategory-all').click();
    assert.equal(await panel.locator('.gs-home-subcategory-all').getAttribute('aria-pressed'),'true');
   }
   const services=page.locator('.gs-signature-service-strip');
   await services.waitFor({state:'visible'});
   const serviceGeometry=await services.evaluate(el=>{
    const r=el.getBoundingClientRect(),buttons=[...el.querySelectorAll('button')];
    const measurements=buttons.map(b=>{const x=b.getBoundingClientRect();return {label:b.textContent,left:x.left,right:x.right,height:x.height,scrollWidth:b.scrollWidth,clientWidth:b.clientWidth,inside:x.left>=r.left-2&&x.right<=r.right+2&&x.height>=44&&b.scrollWidth<=b.clientWidth+2};});
    return {columns:getComputedStyle(el).gridTemplateColumns.trim().split(/\s+/).length,count:buttons.length,contained:measurements.every(b=>b.inside),bounds:{left:r.left,right:r.right},measurements};
   });
   assert.ok(serviceGeometry.count===4&&serviceGeometry.contained&&serviceGeometry.columns===(width<=1023?2:4),'Service grid '+width+': '+JSON.stringify(serviceGeometry));
   const banner=page.locator('.gs-published-banners .gs-signature-banner-card').first();
   await banner.waitFor({state:'visible'});
   assert.ok(await banner.evaluate(el=>{const r=el.getBoundingClientRect(),copy=el.querySelector('.gs-signature-banner-copy'),c=copy.getBoundingClientRect();return c.left>=r.left-2&&c.right<=r.right+2&&c.top>=r.top-2&&c.bottom<=r.bottom+2&&copy.scrollWidth<=copy.clientWidth+2;}),'Banner copy fits '+width);
   const footer=page.locator('.geostore-site-footer');
   assert.equal(await footer.locator('.geostore-footer-links > button').count(),3);
   assert.ok(await footer.evaluate(el=>{const r=el.getBoundingClientRect();return [...el.querySelectorAll('.geostore-footer-links > button,.gs-video-footer-support')].every(b=>{const x=b.getBoundingClientRect();return x.left>=r.left-2&&x.right<=r.right+2&&x.height>=43&&b.scrollWidth<=b.clientWidth+2;});}),'Footer actions fit '+width);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Lower content has no document overflow '+width);
   assert.deepEqual(errors,[]);assert.deepEqual(writes,[]);
   console.log('PASS opened mobile subcategory geometry '+width+'px');
  }finally{await context.close();}
 }
}
