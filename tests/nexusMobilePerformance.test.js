import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {canShowNexus} from '../src/utils/nexusStudio.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('visibility gate avoids touching presentation overrides and is fail closed',()=>{
 const settings={version:1,mode:'demo',enabled:true,get pieces(){throw Error('unneeded');}};
 const context={settings,route:{kind:'home'},selectedCategory:'ყველა',shoppingMode:'discovery'};
 assert.equal(canShowNexus(context),true);
 assert.equal(canShowNexus({...context,shoppingMode:'fast'}),false);
 assert.equal(canShowNexus({...context,settings:Object.create(settings)}),false);
});
test('optional scene is isolated and media has explicit light mode and loading fallback',()=>{
 const scene=read('src/components/NexusExperience.jsx'),media=read('src/components/NexusPieceMedia.jsx'),store=read('src/components/StoreView.jsx'),admin=read('src/components/NexusAdminEntry.jsx');
 assert.ok(scene.includes('inspectorOpen?catalogueProducts:[]'));
 assert.ok(scene.includes('data-nexus-light-toggle'));
 assert.ok(scene.indexOf('className="gs-nexus-action-bar"')<scene.indexOf('className="gs-nexus-scene"'));
 assert.ok(media.includes('if(light||!src)return fallback'));assert.ok(media.includes('if(failed)return fallback'));
 assert.ok(media.includes('{!loaded&&fallback}'));
 for(const source of [store,admin])assert.ok(source.includes('<NexusErrorBoundary><React.Suspense'));
 assert.ok(read('src/components/NexusErrorBoundary.jsx').includes('this.state.failed?null:this.props.children'));
 assert.ok(read('tests/browser/adminWorkspaceSmoke.mjs').includes('NEXUS controls stay bounded'));
});
