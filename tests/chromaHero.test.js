import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import postcss from 'postcss';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('CHROMA editorial mode uses existing real content, safe campaign links and custom sections',()=>{
 const v=read('src/components/StoreView.jsx');
 for(const token of ["const editorialHero = signatureHero || chromaHero", "editorialHero && siteSettings?.visualDesign?.sections?.banners !== false ? getSignatureCampaignSlides(banners)", "heroCampaign?.title", "heroCampaign.subtitle", "heroCampaign.link", "['https:', 'http:'].includes(parsed.protocol)", "renderCustomSections('after-hero')", "renderCustomSections('after-banners')", "sectionOrder.map(id=>", "data-chroma-hero={chromaHero", "data-chroma-banners={chromaHero"]) assert.ok(v.includes(token),token);
 assert.ok(v.includes('data-signature-products={editorialHero'));
});
test('CHROMA hero overrides are scoped, retain editor tokens and do not force hidden sections visible',()=>{
 const css=postcss.parse(read('src/chromaHero.css'));
 css.walkRules(rule=>{
  for(const selector of rule.selectors) assert.ok(selector.startsWith('[data-gs-storefront-theme="chroma"]'),selector);
  rule.walkDecls('display',()=>assert.fail('Do not override configured section visibility'));
 });
 for(const token of ['--gs-video-hero-title-fontSize','--gs-video-hero-title-color','--gs-video-hero-button-backgroundColor','--gs-video-banner-title-color','--gs-hero-image-x','[data-gs-storefront-viewport="mobile"]','clip-path:polygon','clip-path:none']) assert.ok(css.toString().includes(token),token);
 const main=read('src/main.jsx');
 assert.ok(main.indexOf("import './chromaHero.css'")>main.indexOf("import './storefrontVideoRedesign.css'"));
});
