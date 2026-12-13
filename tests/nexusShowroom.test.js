import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {nexusShowroomProfile} from '../src/utils/nexusShowroom.js';
import {NEXUS_DEMO_LOOKS} from '../src/utils/nexusDemoData.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('six showroom profiles are distinct, localized and fail closed',()=>{
 const arch=NEXUS_DEMO_LOOKS.map(x=>nexusShowroomProfile(x.key,'en').architecture);
 assert.deepEqual(arch,['atelier','urban','horizon','gallery','track','salon']);
 for(const {key} of NEXUS_DEMO_LOOKS){const labels=['ka','en','ru'].map(lang=>nexusShowroomProfile(key,lang).label);assert.equal(new Set(labels).size,3);assert.ok(labels.every(Boolean));}
 assert.deepEqual(nexusShowroomProfile('__proto__','constructor'),nexusShowroomProfile('classic','ka'));
 const css=read('src/components/nexusExperience.css');for(const a of arch)assert.ok(css.includes('data-nexus-architecture="'+a+'"'));
});
test('showroom transitions are decorative only and light mode disables extra layers',()=>{
 const scene=read('src/components/NexusExperience.jsx'),css=read('src/components/nexusExperience.css'),smoke=read('tests/browser/adminWorkspaceSmoke.mjs');
 assert.ok(scene.includes('<div key={look.key} className="gs-nexus-world-backdrop" aria-hidden="true">'));
 assert.ok(scene.includes('<article key={item.slot}'));assert.ok(scene.includes('data-nexus-architecture={showroom.architecture}'));
 assert.ok(css.includes('data-nexus-motion="full"][data-nexus-light="false"]'));assert.ok(css.includes('prefers-reduced-motion:no-preference'));
 assert.ok(css.includes('data-nexus-light="true"] :is(.gs-nexus-stage-panels,.gs-nexus-stage-horizon){display:none}'));
 assert.ok(smoke.includes('Showroom controls do not overlap'));assert.ok(smoke.includes('nexus-showroom-'));
});
