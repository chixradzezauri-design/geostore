import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import postcss from 'postcss';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('ULTRA assistance is scoped, respects obscured guards and uses fashion prompts',()=>{
 const css=postcss.parse(read('src/ultra3dAssistance.css'));css.walkRules(rule=>{for(const selector of rule.selectors)assert.ok(selector.startsWith('[data-gs-storefront-theme="ultra-3d"].geostore-shell.geostore-fashion-store'),selector);});
 assert.match(css.toString(),/gs-video-assistance-obscured\{display:none!important/);
 assert.ok(css.toString().includes('min-width:52px!important'));
 const ai=read('src/components/AiAssistantModal.jsx');assert.ok(ai.includes('ultraFashion&&fashionPrompts?fashionPrompts:uiText.prompts||[]'));assert.ok(ai.includes("label:'აქსესუარები',query:'აქსესუარები'"));assert.ok(ai.includes('გარანტიისა და დაბრუნების პირობები პროდუქტის მიხედვით განსხვავდება'));
 assert.ok(read('src/ultra3dProducts.css').includes('mix-blend-mode:normal!important'));
 assert.ok(read('src/main.jsx').includes("import './ultra3dAssistance.css'"));
});
