import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {editorialHeroCopy} from '../src/utils/editorialFashion.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('fashion hero copy is localized with safe fallback',()=>{
 for(const lang of ['ka','en','ru'])assert.ok(Object.values(editorialHeroCopy(lang)).every(s=>typeof s==='string'&&s.length>0));
 assert.equal(editorialHeroCopy('__proto__'),editorialHeroCopy('ka'));assert.notEqual(editorialHeroCopy('ka').collection,editorialHeroCopy('en').collection);
});
test('editorial hero retains owner photo priority and existing catalogue action',()=>{
 const s=read('src/components/StoreView.jsx'),css=read('src/components/editorialFashion.css');
 for(const token of ['fashionDefaultHero=editorialFashion&&!heroCampaign','src={siteSettings?.visualDesign?.hero?.imageUrl||editorialHeroImage}','fashionDefaultHero&&fashionNexusAvailable','fashionNexusAvailable=editorialFashion&&canShowNexus','heroCampaign.image'])assert.ok(s.includes(token),token);
 assert.ok(css.includes('display:var(--gs-show-hero,flex)!important'));assert.ok(css.includes('object-position:50% 35%'));
});
