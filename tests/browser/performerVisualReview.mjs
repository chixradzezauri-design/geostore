import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdir,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {chromium,webkit} from 'playwright';
import {chromaPublishedPurchaseFixture,stage49FixtureProductRows} from './stage46PurchaseScenarios.mjs';
const captureDir=process.env.PERFORMER_CAPTURE_DIR;
if(!captureDir)throw Error('PERFORMER_CAPTURE_DIR required');
await mkdir(captureDir,{recursive:true});
const host='http://127.0.0.1:4175/';
const server=spawn(process.execPath,['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port','4175','--strictPort'],{stdio:['ignore','pipe','pipe']});
let output='';
server.stdout.on('data',x=>output+=x);server.stderr.on('data',x=>output+=x);
const report=[];
async function waitServer(){
 for(let i=0;i<100;i++){
  if(server.exitCode!==null)throw Error('Preview exited: '+output.slice(-1500));
  try{if((await fetch(host,{signal:AbortSignal.timeout(1000)})).ok)return;}catch{}
  await new Promise(r=>setTimeout(r,250));
 }
 throw Error('Preview unavailable: '+output.slice(-1500));
}
async function scenario(browser,{engine,width,character,action,mode='webgl',reduced=false}){
 const name=[engine,width,character,action,mode,reduced?'reduced':'motion'].join('-');
 const context=await browser.newContext({viewport:{width,height:850},serviceWorkers:'block',reducedMotion:reduced?'reduce':'no-preference'});
 const page=await context.newPage(),errors=[],writes=[];
 const backend='https://xmtnszxtnfxnrojionoa.supabase.co';
 page.on('pageerror',e=>errors.push(e.message));
 try{
  const published=chromaPublishedPurchaseFixture();
  published[0].published_config.siteSettings.characterStudio={enabled:true,presentation:'performer',character,rotation:'fixed',season:'winter',delay:0,duration:12,frequency:'session',side:'left',appearance:{renderMode:'auto'},performer:{actions:[action],mobileSize:144,desktopSize:220,travel:true},scenarios:{flash:{enabled:true,message:'Forbidden greeting fixture'}}};
  await context.route(backend+'/**',route=>{
   const req=route.request(),path=new URL(req.url()).pathname;
   const reply=(status,data)=>route.fulfill({status,contentType:'application/json',body:JSON.stringify(data)});
   if(req.method()!=='GET'&&!['HEAD','OPTIONS'].includes(req.method())){
    if(/^\/rest\/v1\/rpc\/(get_|list_|lookup_)/.test(path))return reply(200,[]);
    writes.push(req.method()+' '+path);return reply(403,{});
   }
   if(path==='/rest/v1/storefront_config')return reply(200,published);
   if(path==='/rest/v1/products')return reply(200,stage49FixtureProductRows);
   return reply(200,[]);
  });
  await context.routeWebSocket('wss://xmtnszxtnfxnrojionoa.supabase.co/**',s=>s.close());
  await context.addInitScript(({mode})=>{
   localStorage.setItem('geostore_lang','ka');
   window.__performerProbe={contexts:0,frames:0,maxWidth:0,maxHeight:0,pixels:0};
   const original=HTMLCanvasElement.prototype.getContext;
   HTMLCanvasElement.prototype.getContext=function(type,options){
    if(type!=='webgl')return original.call(this,type,options);
    const probe=window.__performerProbe;probe.contexts++;
    if(mode==='unavailable')return null;
    // Software WebGL in CI only, never change the production renderer's policy.
    const gl=original.call(this,type,{...options,failIfMajorPerformanceCaveat:false});
    if(!gl)return null;
    if(gl.__performerInstrumented)return gl;
    gl.__performerInstrumented=true;
    const getError=gl.getError.bind(gl);let sampled=false;
    gl.getError=function(){
     const result=getError();probe.frames++;
     probe.maxWidth=Math.max(probe.maxWidth,gl.drawingBufferWidth);
     probe.maxHeight=Math.max(probe.maxHeight,gl.drawingBufferHeight);
     if(!sampled&&result===gl.NO_ERROR){
      const pixels=new Uint8Array(gl.drawingBufferWidth*gl.drawingBufferHeight*4);
      gl.readPixels(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight,gl.RGBA,gl.UNSIGNED_BYTE,pixels);
      let visible=0;for(let i=3;i<pixels.length;i+=4)if(pixels[i]>128)visible++;
      probe.pixels=Math.max(probe.pixels,visible);sampled=true;
     }
     return result;
    };
    return gl;
   };
  },{mode});
  await page.goto(host,{waitUntil:'domcontentloaded',timeout:30000});
  const performer=page.locator('.geostore-shell [data-character-performance="true"]');
  const track=performer.locator('[data-performance-action="'+action+'"]');
  await performer.waitFor({state:'visible',timeout:20000});
  await track.waitFor({state:'attached'});
  if(mode==='webgl')await performer.locator('[data-character-3d="ready"]').waitFor({state:'visible',timeout:12000});
  else await performer.locator('[data-character-3d="fallback"] svg[data-character-model]').waitFor({state:'visible',timeout:12000});
  assert.equal(await performer.locator('button,.gs-character-bubble,.gs-character-message').count(),0);
  assert.equal(await performer.getAttribute('aria-hidden'),'true');
  assert.equal(await page.getByText('Forbidden greeting fixture',{exact:true}).count(),0);
  assert.equal(await performer.evaluate(el=>getComputedStyle(el).pointerEvents),'none');
  if(reduced){
   assert.equal(await track.evaluate(el=>getComputedStyle(el).animationName),'none');
  }else{
   // Inspect a reproducible midpoint of the real CSS choreography for visual review.
   // This pauses only the test page's CSS animations, not production code.
   await track.evaluate(el=>{for(const animation of el.getAnimations()){animation.pause();const d=animation.effect.getTiming().duration;if(typeof d==='number')animation.currentTime=d*.68;}});
  }
  const geometry=await track.evaluate(el=>{
   const r=el.getBoundingClientRect(),model=el.querySelector('.gs-character-performer-model').getBoundingClientRect();
   const x=Math.max(1,Math.min(innerWidth-1,model.left+model.width/2)),y=Math.max(1,Math.min(innerHeight-1,model.top+model.height/2));
   return {width:r.width,modelWidth:model.width,modelHeight:model.height,visible:model.right>0&&model.left<innerWidth&&model.bottom>0&&model.top<innerHeight,hit:!!document.elementFromPoint(x,y)?.closest('.gs-character-performer'),pageWidth:document.documentElement.scrollWidth,viewport:innerWidth};
  });
  assert.ok(geometry.modelWidth>50&&geometry.width<=width);
  assert.ok(geometry.visible,'Performer is visible at sampled pose');
  assert.equal(geometry.hit,false,'Decorative layer never intercepts pointer');
  assert.ok(geometry.pageWidth<=width+2,'No horizontal page overflow');
  const probe=await page.evaluate(()=>({...window.__performerProbe}));
  if(mode==='webgl'){
   assert.ok(probe.pixels>300,'Actual opaque WebGL pixels');
   assert.ok(probe.maxWidth<=384&&probe.maxHeight<=434,'Bounded framebuffer');
   if(reduced)assert.equal(probe.frames,1,'Reduced motion renders one frame');
  }else assert.ok(probe.contexts>0,'Fallback exercised by unavailable WebGL');
  await page.screenshot({path:join(captureDir,name+'.png'),animations:'allow',timeout:15000});
  // Opening an ordinary product must not be blocked by decoration.
  const card=page.locator('.gs-catalog-product-card').filter({hasText:'Stage46 Everyday Wallet'});
  await card.locator('.gs-catalog-product-title-action').click({timeout:10000});
  await page.locator('.gs-product-dialog').waitFor({state:'visible',timeout:10000});
  assert.equal(await performer.isVisible(),false,'No performer over open product dialog');
  assert.deepEqual(errors,[]);assert.deepEqual(writes,[]);
  report.push({name,geometry,probe,passed:true});
  console.log('PASS performer visual '+name+' '+JSON.stringify(probe));
 }catch(err){
  await page.screenshot({path:join(captureDir,name+'-failure.png'),timeout:8000}).catch(()=>{});
  report.push({name,passed:false,error:String(err.message||err)});
  throw err;
 }finally{await context.close();}
}
let browser;
try{
 await waitServer();
 browser=await chromium.launch({headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 for(const spec of [
  {engine:'chromium',width:390,character:'santa',action:'rope'},
  {engine:'chromium',width:1440,character:'fox',action:'swing'},
  {engine:'chromium',width:768,character:'santa',action:'dance'},
  {engine:'chromium',width:390,character:'fox',action:'flip'},
  {engine:'chromium',width:320,character:'santa',action:'wave',reduced:true}
 ])await scenario(browser,spec);
 await browser.close();
 browser=await webkit.launch({headless:true});
 await scenario(browser,{engine:'webkit',width:390,character:'santa',action:'run',mode:'unavailable'});
 await scenario(browser,{engine:'webkit',width:768,character:'fox',action:'rope',mode:'unavailable',reduced:true});
}finally{
 if(browser)await browser.close();
 server.kill('SIGTERM');
 await writeFile(join(captureDir,'report.json'),JSON.stringify({fixture:'actual built app; isolated synthetic catalogue; paused CSS at 68% for screenshot; Chromium software WebGL and WebKit forced vector fallback; no real writes',cases:report},null,2));
}
