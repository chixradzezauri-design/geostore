import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {NEXUS_DEMO_ITEMS,NEXUS_DEMO_LOOKS} from '../src/utils/nexusDemoData.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('NEXUS uses isolated vector artwork for all six slots and six scenes',()=>{
 const art=read('src/components/NexusArtwork.jsx'),scene=read('src/components/NexusExperience.jsx'),css=read('src/components/nexusExperience.css');
 for(const slot of new Set(NEXUS_DEMO_ITEMS.map(x=>x.slot)))assert.ok(art.includes("case '"+slot+"'"),slot);
 for(const look of NEXUS_DEMO_LOOKS)if(look.key!=='classic')assert.ok(css.includes('data-nexus-world="'+look.key+'"'),look.key);
 assert.ok(scene.includes('<NexusArtwork item={item}/>'));
 assert.ok(art.includes('useId()'));
 assert.doesNotMatch(art,/https?:\/\/|fetch\(|<image\b|<foreignObject\b/);
 assert.ok(css.includes('prefers-reduced-motion:reduce'));
 assert.ok(css.includes('min-height:44px'));
 assert.ok(css.includes('@container nexus'));
});
test('legacy fast-shopping contract remains intact and NEXUS is lazy',()=>{
 const app=read('src/App.jsx'),store=read('src/components/StoreView.jsx');
 assert.match(app,/<StoreView\s+shoppingMode=\{effectiveShoppingMode\}/);
 assert.ok(store.includes("React.lazy(()=>import('./NexusExperience.jsx'))"));
 assert.ok(store.includes('canShowNexus({settings:publishedNexusSettings'));
});
