import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import postcss from 'postcss';
import {buildChromaDraft} from '../src/utils/chromaDesign.js';
import {buildStorefrontVisualStyle,storefrontViewportForWidth} from '../src/utils/storefrontVisualDesign.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('CHROMA shared layout tokens use real viewport boundaries',()=>{
 const design=buildChromaDraft({});
 for(const [width,viewport,columns] of [[640,'mobile',2],[641,'tablet',3],[768,'tablet',3],[1023,'tablet',3],[1024,'desktop',5],[1280,'desktop',5],[1440,'desktop',5],[1920,'desktop',5]]){
  assert.equal(storefrontViewportForWidth(width),viewport);
  assert.equal(buildStorefrontVisualStyle(design,viewport)['--gs-product-columns'],String(columns));
 }
 const app=read('src/App.jsx');
 assert.ok(app.includes('window.addEventListener(\'resize\',sync)'));
 assert.equal(app.split('buildStorefrontVisualStyle(siteSettings?.visualDesign, storefrontViewport)').length,3);
 assert.ok(read('src/components/StoreView.jsx').includes('buildStorefrontElementStyle(siteSettings?.visualDesign, targetId, visualEditorViewport||liveSectionViewport)'));
});
test('wide hero uses one shared split for copy and image, with scoped preview overrides',()=>{
 const css=postcss.parse(read('src/chromaWide.css'));
 css.walkRules(r=>{for(const s of r.selectors)assert.ok(s.startsWith('[data-gs-storefront-theme="chroma"].geostore-fashion-store'),s);});
 for(const token of ['--gs-chroma-hero-split','grid-template-columns:minmax(0,var(--gs-chroma-hero-split)) minmax(0,1fr)','grid-area:1 / 1','grid-area:1 / 2','--gs-chroma-wide-hero-display',':not([data-gs-storefront-viewport])','[data-gs-storefront-viewport="tablet"]','[data-gs-storefront-viewport="desktop"]'])assert.ok(css.toString().includes(token),token);
 assert.ok(read('src/main.jsx').includes("import './chromaWide.css'"));
});

test('wide CHROMA grid never re-enables an explicitly hidden hero',()=>{
 const visible=buildChromaDraft({});
 const hidden=buildChromaDraft({sections:{hero:false}});
 assert.equal(buildStorefrontVisualStyle(visible,'tablet')['--gs-chroma-wide-hero-display'],'grid');
 assert.equal(buildStorefrontVisualStyle(hidden,'tablet')['--gs-chroma-wide-hero-display'],'none');
 assert.equal(buildStorefrontVisualStyle({},'tablet')['--gs-chroma-wide-hero-display'],undefined);
});
