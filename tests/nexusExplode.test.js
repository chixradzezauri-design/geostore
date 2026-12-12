import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {getNexusDemoLook} from '../src/utils/nexusDemoData.js';
import {NEXUS_ZOOM_LEVELS,stepNexusZoom,stepNexusSlot,getNexusInspectedPiece} from '../src/utils/nexusExplode.js';
const rows=getNexusDemoLook('classic').items;
test('inspection selects only a demo item in the current look and follows anchored identity',()=>{
 assert.equal(getNexusInspectedPiece(rows,'shoes'),rows[3]);
 for(const slot of [null,'unknown','__proto__'])assert.equal(getNexusInspectedPiece(rows,slot),null);
 assert.equal(getNexusInspectedPiece([{slot:'shoes',demoOnly:false}],'shoes'),null);
 const next=getNexusDemoLook('street',rows[3].demoKey).items;
 assert.equal(getNexusInspectedPiece(next,'shoes'),rows[3]);
});
test('six-slot navigation wraps safely, filters invalid slots and does not mutate the look',()=>{
 assert.equal(stepNexusSlot(rows,'outer',-1),'accessory');
 assert.equal(stepNexusSlot(rows,'accessory',1),'outer');
 assert.equal(stepNexusSlot(rows,'top',1),'bottom');
 assert.equal(stepNexusSlot(rows,null,1),'outer');
 assert.equal(stepNexusSlot([],null,1),null);
 assert.equal(stepNexusSlot(rows,'outer',0),null);
 assert.equal(rows.length,6);
});
test('inspection zoom stays between 100 and 200 percent',()=>{
 let value=1;for(let i=0;i<30;i++)value=stepNexusZoom(value,1);
 assert.equal(value,2);for(let i=0;i<30;i++)value=stepNexusZoom(value,-1);
 assert.equal(value,1);assert.equal(stepNexusZoom(NaN,1),1);
 assert.equal(NEXUS_ZOOM_LEVELS.length,5);
});
test('inspection controls are inline, keyboard accessible and independent of commerce',()=>{
 const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
 const scene=read('src/components/NexusExperience.jsx'),css=read('src/components/nexusExperience.css');
 for(const token of ['aria-expanded={selectedSlot===item.slot}','aria-controls={selectedSlot===item.slot?inspectorId:undefined}','event.key===\'Escape\'','focus({preventScroll:true})','stepNexusZoom','stepNexusSlot','data-nexus-selected'])assert.ok(scene.includes(token),token);
 assert.ok(css.includes('translate3d(0,-2px,0) scale(1)'));assert.ok(css.includes('prefers-reduced-motion:reduce'));
 assert.doesNotMatch(scene,/addToCart|setProducts|supabase|fetch\(|localStorage|checkout/i);
});
