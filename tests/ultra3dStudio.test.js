import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeUltraStudio,patchUltraStudio,resetUltraStudioDevice,ultraStudioVariables} from '../src/utils/ultra3dStudio.js';
import {normalizeStorefrontVisualDesign,buildStorefrontVisualStyle} from '../src/utils/storefrontVisualDesign.js';
import {setUltra3dDraft} from '../src/utils/ultra3dDesign.js';
test('ULTRA studio stores safe isolated per-device settings and preserves legacy fields',()=>{
 const old=normalizeStorefrontVisualDesign({theme:{canvas:'#ff0000'},hero:{imageUrl:'https://example.com/old.webp'}});
 const active=setUltra3dDraft(old,true);
 const edited=normalizeStorefrontVisualDesign(patchUltraStudio(active,'mobile','productColumns',99));
 assert.equal(edited.ultraStudio.mobile.productColumns,2);
 assert.deepEqual(edited.theme,old.theme);assert.deepEqual(edited.hero,old.hero);
 assert.equal(buildStorefrontVisualStyle(edited,'mobile')['--u-product-cols'],'2');
 assert.equal(buildStorefrontVisualStyle(edited,'desktop')['--u-product-cols'],undefined);
 assert.equal(buildStorefrontVisualStyle(setUltra3dDraft(edited,false),'mobile')['--u-product-cols'],undefined);
 assert.equal(setUltra3dDraft(edited,false).ultraStudio.mobile.productColumns,2);
 assert.deepEqual(normalizeStorefrontVisualDesign(resetUltraStudioDevice(edited,'mobile')).theme,old.theme);
 assert.equal(patchUltraStudio(old,'mobile','shadow',10),null);
});
test('ULTRA settings reject unsafe values and exclude content from templates',()=>{
 const safe=normalizeUltraStudio({mobile:{palette:'unknown',heroImageUrl:'javascript:alert(1)',heroTitle:'hello',heroHeight:99999,categoryColumns:9,shadow:-9,random:'x'}});
 assert.deepEqual(safe,{mobile:{heroHeight:620,categoryColumns:3,shadow:0,heroTitle:'hello'}});
 assert.deepEqual(normalizeUltraStudio(safe,{presentationOnly:true}),{mobile:{heroHeight:620,categoryColumns:3,shadow:0}});
 assert.equal(ultraStudioVariables({ultra3d2026:false,ultraStudio:safe},'mobile')['--gs-hero-height'],undefined);
});

test('ULTRA copy allows typing Georgian multiword text without deleting trailing spaces',()=>{
 const d={ultra3d2026:true};const first=patchUltraStudio(d,'mobile','heroTitle','ახალი ');assert.equal(first.ultraStudio.mobile.heroTitle,'ახალი ');assert.equal(patchUltraStudio(first,'mobile','heroTitle','ახალი კოლექცია').ultraStudio.mobile.heroTitle,'ახალი კოლექცია');
});


test('shared polish follows per-device palette and shadow without affecting other themes',()=>{
 const design={ultra3d2026:true,ultraStudio:{mobile:{palette:'midnight',shadow:0,cardRadius:22},desktop:{palette:'plum',shadow:75}}};
 const mobile=ultraStudioVariables(design,'mobile'),desktop=ultraStudioVariables(design,'desktop');
 assert.equal(mobile['--u-polish-surface'],mobile['--ultra-panel']);
 assert.equal(mobile['--u-polish-edge'],'#a7c7ff');
 assert.equal(desktop['--u-polish-edge'],'#d3a0e9');
 assert.equal(mobile['--u-polish-depth'],mobile['--ultra-shadow']);
 assert.match(mobile['--u-polish-depth'],/rgba\(8,6,18,0\)/);
 assert.match(desktop['--u-polish-depth'],/rgba\(8,6,18,0\.75\)/);
 assert.equal(mobile['--u-studio-radius'],'22px');
 assert.deepEqual(ultraStudioVariables({...design,ultra3d2026:false},'mobile'),{});
 assert.deepEqual(ultraStudioVariables(design,'tablet'),{});
});
