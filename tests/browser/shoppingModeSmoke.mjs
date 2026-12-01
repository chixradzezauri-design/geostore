import assert from 'node:assert/strict';
import {buildChromaDraft} from '../../src/utils/chromaDesign.js';
import {stage49FixtureProductRows} from './stage46PurchaseScenarios.mjs';

export async function runShoppingModeSmoke(browser, host, widths=[320,375,640,768,1024,1440]) {
  const context=await browser.newContext({serviceWorkers:'block',viewport:{width:widths[0],height:850},reducedMotion:'reduce'});
  const page=await context.newPage(), errors=[], writes=[];
  let enabled=true;
  const products=stage49FixtureProductRows.map((row,index)=>index===1?{...row,name:'გრძელი დასახელების სატესტო აქსესუარი — '+row.name}:row);
  page.on('pageerror',error=>errors.push(String(error.message||error)));
  try {
    await context.route('https://xmtnszxtnfxnrojionoa.supabase.co/**',route=>{
      const req=route.request(),path=new URL(req.url()).pathname;
      const fulfill=body=>route.fulfill({status:200,contentType:'application/json',body:JSON.stringify(body)});
      if(req.method()==='GET'&&path==='/rest/v1/storefront_config')return fulfill([{is_published:true,published_config:{
        categories:[{id:'accessories',name:'აქსესუარები'},{id:'clothing',name:'ტანსაცმელი'},{id:'shoes',name:'ფეხსაცმელი'},{id:'bags',name:'ჩანთები'}],
        banners:[],siteSettings:{storeName:'GEOSTORE',visualDesign:buildChromaDraft({}),shoppingMode:{enabled}}
      }}]);
      if(req.method()==='GET'&&path==='/rest/v1/products')return fulfill(products);
      if(req.method()!=='GET'&&!/^\/rest\/v1\/rpc\/(?:get_|list_|lookup_)/.test(path)){
        writes.push(req.method()+' '+path);
        return route.fulfill({status:403,contentType:'application/json',body:'{}'});
      }
      return fulfill([]);
    });
    await page.addInitScript(()=>localStorage.setItem('geostore_lang','ka'));
    await page.goto(host,{waitUntil:'domcontentloaded',timeout:30000});
    const shell=page.locator('.geostore-shell'),sw=page.locator('.gs-shopping-mode-switch'),grid=page.locator('#gs-catalog-products.gs-catalog-product-grid');
    await page.locator('.geostore-shell[data-gs-shopping-mode="discovery"]').waitFor({state:'visible',timeout:30000});
    await grid.waitFor({state:'visible',timeout:30000});
    await page.waitForFunction(()=>document.querySelectorAll('.gs-catalog-product-card').length===4);
    const legacyOrder=await page.locator('.geostore-storefront').evaluate(el=>Array.from(el.children).filter(n=>n.matches('.gs-fashion-hero,#gs-video-collections,#gs-video-catalog-anchor,#gs-catalog-products')).map(n=>n.id||'hero'));
    const checkBounds=async(width,mode)=>{
      const result=await page.evaluate(()=>{
        const within=el=>{const r=el.getBoundingClientRect();return r.left>=-2&&r.right<=innerWidth+2;};
        const switches=[...document.querySelectorAll('.gs-shopping-mode-switch button')];
        const cards=[...document.querySelectorAll('.gs-catalog-product-card')];
        return {document:document.documentElement.scrollWidth,switches:switches.length===2&&switches.every(el=>within(el)&&el.getBoundingClientRect().height>=43&&el.scrollWidth<=el.clientWidth+2),cards:cards.length>0&&cards.every(within),columns:getComputedStyle(document.querySelector('#gs-catalog-products')).gridTemplateColumns.trim().split(/\s+/).length};
      });
      assert.ok(result.document<=width+2&&result.switches&&result.cards,mode+' '+width+': '+JSON.stringify(result));
      if(mode==='fast'){
        const expected=width<=340?1:width<=640?2:width<=1023?3:width<=1199?4:5;
        assert.equal(result.columns,expected,'Fast columns at '+width);
      }
    };
    for(const width of widths){
      await page.setViewportSize({width,height:850});
      await sw.getByRole('button',{name:'აღმოჩენა',exact:true}).click();
      await page.locator('.geostore-shell[data-gs-shopping-mode="discovery"]').waitFor();
      await checkBounds(width,'discovery');
      await sw.getByRole('button',{name:'სწრაფი შოპინგი',exact:true}).click();
      await page.locator('.geostore-shell[data-gs-shopping-mode="fast"]').waitFor();
      await page.locator('.gs-fast-stock-filter input:enabled').waitFor();
      await checkBounds(width,'fast');
      assert.ok(await page.locator('.gs-header-search input').isVisible());
      const order=await page.locator('.geostore-storefront').evaluate(el=>Array.from(el.children).filter(n=>n.matches('.gs-fashion-hero,#gs-video-collections,#gs-video-catalog-anchor,#gs-catalog-products')).map(n=>n.id||'hero'));
      assert.deepEqual(order.slice(0,3),['gs-video-collections','gs-video-catalog-anchor','gs-catalog-products']);
      process.stdout.write('PASS shopping modes '+width+'px\n');
    }
    // Verified catalogue only. Filter and search survive switching without a second cart.
    await page.locator('.gs-fast-stock-filter input').check();
    await page.waitForFunction(()=>document.querySelectorAll('.gs-catalog-product-card').length===3);
    await sw.getByRole('button',{name:'აღმოჩენა',exact:true}).click();
    await page.waitForFunction(()=>document.querySelectorAll('.gs-catalog-product-card').length===4);
    await sw.getByRole('button',{name:'სწრაფი შოპინგი',exact:true}).click();
    await page.waitForFunction(()=>document.querySelectorAll('.gs-catalog-product-card').length===3);
    await page.reload({waitUntil:'domcontentloaded'});
    await page.locator('.geostore-shell[data-gs-shopping-mode="fast"]').waitFor({timeout:30000});
    await grid.waitFor();
    enabled=false;
    await page.reload({waitUntil:'domcontentloaded'});
    await grid.waitFor({timeout:30000});
    await page.locator('.geostore-shell[data-gs-storefront-theme="chroma"]').waitFor({timeout:30000});
    assert.equal(await shell.getAttribute('data-gs-shopping-mode'),null);
    assert.equal(await sw.count(),0);
    assert.deepEqual(await page.locator('.geostore-storefront').evaluate(el=>Array.from(el.children).filter(n=>n.matches('.gs-fashion-hero,#gs-video-collections,#gs-video-catalog-anchor,#gs-catalog-products')).map(n=>n.id||'hero')),legacyOrder);
    assert.equal(await page.evaluate(()=>localStorage.getItem('geostore_shopping_mode_v1')),'fast');
    assert.deepEqual(errors,[]);assert.deepEqual(writes,[]);
    process.stdout.write('PASS shopping mode persistence and published rollback\n');
  }finally{await context.close();}
}
