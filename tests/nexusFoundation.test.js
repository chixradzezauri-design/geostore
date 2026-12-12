import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {normalizeNexusSettings,canShowNexus,NEXUS_SLOTS} from '../src/utils/nexusStudio.js';
import {NEXUS_DEMO_ITEMS,NEXUS_DEMO_LOOKS,getNexusDemoLook} from '../src/utils/nexusDemoData.js';
const on={version:1,mode:'demo',enabled:true,initialStyle:'street'};
test('NEXUS defaults off and malformed, legacy or inherited settings never enable',()=>{
 for(const value of [null,{},[],{enabled:true},{...on,version:2},{...on,mode:'live'},{...on,enabled:'true'},Object.create(on)])assert.equal(normalizeNexusSettings(value).enabled,false);
 assert.deepEqual(normalizeNexusSettings(on),on);
});
test('only published home scene without search, category or fast mode is eligible',()=>{
 const context={settings:on,route:{kind:'home'},selectedCategory:'ყველა',shoppingMode:'discovery'};
 assert.equal(canShowNexus(context),true);
 for(const patch of [{settings:null},{route:{kind:'product'}},{route:{kind:'category'}},{route:null},{search:'shoe'},{selectedCategory:'Shoes'},{shoppingMode:'fast'},{preview:true}])assert.equal(canShowNexus({...context,...patch}),false);
});
test('108 unique isolated demo pieces, six default styles, anchor only replaces its own slot',()=>{
 assert.equal(NEXUS_DEMO_ITEMS.length,108);assert.equal(new Set(NEXUS_DEMO_ITEMS.map(x=>x.demoKey)).size,108);assert.equal(NEXUS_DEMO_LOOKS.length,6);
 for(const item of NEXUS_DEMO_ITEMS){assert.equal(item.demoOnly,true);assert.match(item.demoKey,/^nexus-demo:/);for(const key of ['id','price','stock','quantity','sku','product_id'])assert.equal(Object.hasOwn(item,key),false);}
 for(const look of NEXUS_DEMO_LOOKS)assert.deepEqual(getNexusDemoLook(look.key).items.map(x=>x.slot),NEXUS_SLOTS);
 const shoe=getNexusDemoLook('classic').items.find(x=>x.slot==='shoes');
 const next=getNexusDemoLook('street',shoe.demoKey);assert.equal(next.items.find(x=>x.slot==='shoes'),shoe);assert.equal(next.items.filter(x=>x.demoKey.includes(':classic:')).length,1);
 assert.deepEqual(getNexusDemoLook('bad','bad').items,getNexusDemoLook('classic').items);
});
test('storefront reads a separate published setting and demo component has no commerce handlers',()=>{
 const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
 const app=read('src/App.jsx'),store=read('src/components/StoreView.jsx'),experience=read('src/components/NexusExperience.jsx');
 assert.ok(app.includes('normalizeNexusSettings(config.siteSettings?.nexusStudio)'));
 assert.ok(store.includes('settings:publishedNexusSettings'));
 assert.doesNotMatch(experience,/addToCart|setProducts|supabase|fetch\(|localStorage|checkout/i);
 assert.equal(JSON.parse(read('vercel.json')).git.deploymentEnabled['internal-nexus-studio-2026-12-12'],false);
});
