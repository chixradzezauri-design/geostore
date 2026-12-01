import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CHROMA_COLORS, CHROMA_THEME, buildChromaDraft, chromaStorefrontScope } from './chromaDesign.js';
import { normalizeStorefrontVisualDesign, buildStorefrontVisualStyle, getStorefrontSectionOrder } from './storefrontVisualDesign.js';

test('CHROMA uses approved colors and supported responsive grid settings', () => {
  const draft = buildChromaDraft({});
  assert.deepEqual(draft.theme, CHROMA_THEME);
  for (const [viewport, products, categories] of [['desktop',5,5],['tablet',3,4],['mobile',2,2]]) {
    const style = buildStorefrontVisualStyle(draft, viewport);
    assert.equal(style['--gs-product-columns'], String(products));
    assert.equal(style['--gs-category-columns'], String(categories));
    assert.equal(style['--gs-button-bg'], CHROMA_COLORS.indigo);
    assert.match(style['--gs-font-family'], /Noto Sans Georgian/);
  }
  assert.equal(normalizeStorefrontVisualDesign({}).theme.canvas, '#f7f4ef');
  assert.equal(draft.signature2026, undefined);
  assert.equal(draft.chroma2026, true);
});

test('CHROMA draft transform preserves content, mode, campaign and granular editor overrides', () => {
  const raw = {
    signature2026: true, hero: { imageUrl: 'https://example.com/hero.jpg', overlayOpacity: 33 },
    copy: { heroButton: 'აღმოაჩინე', flashSaleTitle: 'აქცია' },
    sections: { flashSale: false }, productOrder: ['one','two'],
    sectionOrder: ['hero','flashSale','categories','filters','products','banners'],
    elementStyles: { 'hero.title': { fontSize: 40, textColor: '#112233' } },
    responsive: { mobile: {
      sectionOrder: ['hero','categories','flashSale','filters','products','banners'],
      elementStyles: { 'product.title': { fontSize: 15 } }
    } }
  };
  const before = normalizeStorefrontVisualDesign(raw);
  const snapshot = JSON.stringify(before);
  const after = buildChromaDraft(before);
  for (const key of Object.keys(before).filter(k => !['theme','typography','layout','responsive'].includes(k))) {
    assert.deepEqual(after[key], before[key], key);
  }
  for (const viewport of ['desktop','tablet','mobile']) {
    assert.deepEqual(getStorefrontSectionOrder(after,viewport), getStorefrontSectionOrder(before,viewport));
    if (viewport !== 'desktop') {
      assert.deepEqual(after.responsive[viewport].elementStyles, before.responsive[viewport].elementStyles);
      assert.deepEqual(after.responsive[viewport].sectionGeometry, before.responsive[viewport].sectionGeometry);
    }
  }
  assert.equal(JSON.stringify(before), snapshot);
  assert.deepEqual(buildChromaDraft(after), after);
});

function luminance(hex) {
  const rgb = hex.slice(1).match(/../g).map(v => parseInt(v,16)/255)
    .map(v => v <= 0.04045 ? v/12.92 : ((v+0.055)/1.055)**2.4);
  return rgb[0]*0.2126 + rgb[1]*0.7152 + rgb[2]*0.0722;
}
test('CHROMA intended text pairs meet 4.5:1 contrast', () => {
  const c=CHROMA_COLORS;
  for(const [fg,bg] of [[c.white,c.indigo],[c.ink,c.lime],[c.ink,c.canvas],
    [c.muted,c.canvas],[c.muted,c.white],[c.indigo,c.lavender],[c.indigo,c.canvas]]) {
    const a=luminance(fg), b=luminance(bg);
    assert.ok((Math.max(a,b)+0.05)/(Math.min(a,b)+0.05)>=4.5, fg+' on '+bg);
  }
});
test('CHROMA token CSS is scoped and palette matches JS without global activation', () => {
  const css=readFileSync(new URL('../chromaTokens.css',import.meta.url),'utf8');
  for(const [key,value] of Object.entries(CHROMA_COLORS)) {
    assert.ok(css.includes('--gs-chroma-'+key+': '+value+';'), key);
  }
  const clean=css.replace(/\/\*[\s\S]*?\*\//g,'');
  const selectors=[...clean.matchAll(/([^{}]+)\{/g)].map(m=>m[1].trim());
  assert.ok(selectors.every(s=>s.startsWith('@media ')||s.startsWith('[data-gs-storefront-theme="chroma"]')));
  assert.ok(!clean.includes('!important'));
  const main=readFileSync(new URL('../main.jsx',import.meta.url),'utf8');
  assert.ok(main.indexOf("import './chromaTokens.css'") > main.indexOf("import './storefrontVideoRedesign.css'"));
});

test('CHROMA requires a real boolean opt-in and never scopes the admin shell', () => {
  for (const raw of [undefined, {}, {chroma2026:false}, {chroma2026:'true'}, {chroma2026:1}, {signature2026:true}]) {
    assert.equal(chromaStorefrontScope(raw), undefined);
    assert.equal(normalizeStorefrontVisualDesign(raw).chroma2026, undefined);
  }
  const draft=buildChromaDraft({});
  assert.equal(normalizeStorefrontVisualDesign(draft).chroma2026,true);
  assert.equal(chromaStorefrontScope(draft,'admin'),undefined);
  assert.equal(chromaStorefrontScope(draft,'store'),'chroma');
  assert.equal(chromaStorefrontScope(draft,'profile'),'chroma');
});
test('live shell and isolated editor preview share strict CHROMA scoping', () => {
  const app=readFileSync(new URL('../App.jsx',import.meta.url),'utf8');
  const editor=readFileSync(new URL('../components/StorefrontVisualEditor.jsx',import.meta.url),'utf8');
  assert.ok(app.includes('data-gs-storefront-theme={chromaStorefrontScope(siteSettings?.visualDesign, activeTab)}'));
  assert.ok(editor.includes('data-gs-storefront-theme={chromaStorefrontScope(previewDesign)}'));
  assert.ok(editor.includes('data-gs-storefront-viewport={chromaStorefrontScope(previewDesign) ? previewMode : undefined}'));
  const css=readFileSync(new URL('../chromaTokens.css',import.meta.url),'utf8');
  assert.ok(css.includes('[data-gs-storefront-viewport="mobile"]'));
  assert.ok(css.includes(':not([data-gs-storefront-viewport])'));
  // Preset application is routed through the owner-only template component.
  const templates=readFileSync(new URL('../components/StorefrontDesignTemplates.jsx',import.meta.url),'utf8');
  assert.ok(editor.includes('!campaignOnly&&isOwner && <StorefrontDesignTemplates'));
  assert.ok(templates.includes('commit(buildChromaDraft(design)'));
});
