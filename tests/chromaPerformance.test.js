import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('CHROMA, Luxury and ULTRA prioritize only the live first hero campaign and defer lower campaigns',()=>{
 const v=read('src/components/StoreView.jsx');
 assert.ok(v.includes("loading={(chromaHero || luxuryArtworkEnabled || ultraHero) && !visualEditorViewport && sectionOrder[0] !== 'hero' ? 'lazy' : 'eager'}"));
 assert.ok(v.includes("fetchPriority={(chromaHero || luxuryArtworkEnabled || ultraHero) && !visualEditorViewport && sectionOrder[0] === 'hero' && !selectedProduct ? 'high' : 'auto'}"));
 assert.ok(v.includes('loading="eager" fetchPriority={catalogueNavigation && !visualEditorViewport ? "high" : "auto"}'));
 for(const cls of ['gs-catalog-product-image','gs-video-flash-image','gs-flash-campaign-banner']) {
  const line=v.split('\n').find(s=>s.includes('loading="lazy"')&&s.includes(cls));
  assert.ok(line,cls);
 }
});
test('performance measurement uses built assets without changing SEO routes or private cache isolation',()=>{
 assert.ok(read('.github/workflows/build.yml').includes('node scripts/reportBuildPerformance.mjs'));
 const report=read('scripts/reportBuildPerformance.mjs');
 for(const token of ['gzipSync','INITIAL ','ALL_JS_CSS '])assert.ok(report.includes(token));
 const config=JSON.parse(read('vercel.json'));
 assert.equal(config.rewrites[0].destination,'/api/sitemap');
 assert.equal(config.rewrites.find(r=>r.source==='/product/:id').destination,'/api/catalogue-page?kind=product&value=:id');
 assert.equal(config.rewrites.find(r=>r.source==='/category/:name').destination,'/api/catalogue-page?kind=category&value=:name');
 assert.equal(config.git.deploymentEnabled['internal-chroma-storefront-2026-12-01'],false);
 const worker=read('public/geostore-sw.js');
 assert.equal((worker.match(/cache\.put\(/g)||[]).length,1);
 assert.ok(worker.includes('cache.put(OFFLINE,response)'));
 assert.ok(worker.includes("request.method!=='GET'||request.mode!=='navigate'"));
});
