import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read = p=>readFileSync(new URL(p,import.meta.url),'utf8');
test('CHROMA header reuses existing controls and a single search row',()=>{
 const h=read('../components/Header.jsx');
 assert.ok(h.includes("chromaStorefrontScope(visualDesign, activeTab) === 'chroma'"));
 assert.ok(h.includes('const searchVisible = editorial || chroma || !signature'));
 assert.equal((h.match(/data-visual-editor-target="header.search.input"/g)||[]).length,1);
 assert.ok(h.includes('{(chroma || ultra) && searchRow}'));
 assert.ok(h.includes('{!chroma && !ultra && searchRow}'));
 for(const handler of ["goTo('cart')","goTo('wishlist')","onClick={openProfile}","runAction(setIsImageSearchOpen)","setSelectedCategory?.(name)","!mobileNavBlocked"]) assert.ok(h.includes(handler),handler);
});
test('CHROMA header stylesheet is scoped and loaded after legacy styles',()=>{
 const css=read('../chromaHeader.css').replace(/\/\*[\s\S]*?\*\//g,'');
 for(const m of css.matchAll(/([^{}]+)\{/g)){
  const selector=m[1].trim();
  assert.ok(selector.startsWith('@media')||selector.startsWith('[data-gs-storefront-theme="chroma"]'),selector);
 }
 const main=read('../main.jsx');
 assert.ok(main.indexOf("import './chromaHeader.css'")>main.indexOf("import './storefrontVideoRedesign.css'"));
 assert.ok(read('../components/StorefrontVisualEditor.jsx').includes("|| Boolean(storefrontThemeScope(previewDesign))"));
});
