import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import postcss from 'postcss';
const css=postcss.parse(readFileSync(new URL('../src/ultra3dNavigation.css',import.meta.url),'utf8'));
test('ULTRA menu language capsule uses a scoped dark surface and retains native controls',()=>{
 let found=false;css.walkRules(rule=>{if(rule.selector==='[data-gs-storefront-theme="ultra-3d"].geostore-shell.geostore-fashion-store .gs-site-header[data-ultra-header] .gs-main-menu .gs-menu-languages')rule.walkDecls('background',d=>{if(d.value==='#201b2d'&&d.important)found=true;});});assert.ok(found);
 const header=readFileSync(new URL('../src/components/Header.jsx',import.meta.url),'utf8');assert.ok(header.includes('handleLangChange(lang)'));assert.ok(header.includes('aria-pressed={currentLang === lang}'));
});
