import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {nexusMaterial} from '../src/utils/nexusMaterial.js';
import {NEXUS_DEMO_ITEMS} from '../src/utils/nexusDemoData.js';
test('material palettes are deterministic bounded hex colors for all 108 demo pieces',()=>{
 for(const item of NEXUS_DEMO_ITEMS){const m=nexusMaterial(item.slot,item.artwork,item.color);assert.equal(m.base,item.color);for(const key of ['base','highlight','mid','shadow','deep','seam'])assert.match(m[key],/^#[0-9a-f]{6}$/i);assert.deepEqual(m,nexusMaterial(item.slot,item.artwork,item.color));}
 assert.equal(nexusMaterial('top','shirt','url(bad)').base,'#89919e');
});
test('metal leather satin technical and textile have different lighting profiles',()=>{
 const rows=[['accessory','watch','metal'],['bag','tote','leather'],['top','blouse','satin'],['shoes','trainer','technical'],['outer','blazer','textile']];
 for(const [slot,variant,kind] of rows)assert.equal(nexusMaterial(slot,variant,'#786756').kind,kind);
 assert.notEqual(nexusMaterial('accessory','watch','#786756').highlight,nexusMaterial('outer','blazer','#786756').highlight);
});
test('premium scene uses original bounded artwork, isolated patterns and lightweight fallback',()=>{
 const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
 const art=read('src/components/NexusArtwork.jsx'),css=read('src/components/nexusExperience.css'),scene=read('src/components/NexusExperience.jsx');
 assert.ok(art.includes('data-nexus-material={material.kind}'));assert.ok(art.includes("id={id+'-grain'}"));assert.ok(art.includes("id={id+'-surface'}"));
 assert.doesNotMatch(art,/https?:\/\/|fetch\(|<image\b|<foreignObject\b/);
 assert.ok(css.includes('[data-nexus-light="true"] :is(.gs-nexus-floor,.gs-nexus-lightbeam,.gs-nexus-portal){display:none}'));
 assert.ok(scene.includes('className="gs-nexus-piece-plinth" aria-hidden="true"'));
});
