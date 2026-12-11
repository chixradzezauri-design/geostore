import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const view=readFileSync(new URL('../src/components/StoreView.jsx',import.meta.url),'utf8');
test('ULTRA category fetch priority defers to hero and open product, without disabling eager category loading',()=>{
 const match=view.match(/highPriority=\{(categoryIndex<2[^}]+)\}/);assert.ok(match);
 const priority=new Function('categoryIndex','ultraHero','visualEditorViewport','sectionOrder','selectedProduct','return '+match[1]);
 assert.equal(priority(0,true,null,['hero'],null),false);
 assert.equal(priority(0,true,null,['categories'],null),true);
 assert.equal(priority(1,true,null,['categories'],{}),false);
 assert.equal(priority(0,true,'mobile',['categories'],null),false);
 assert.equal(priority(2,true,null,['categories'],null),false);
 assert.equal(priority(0,false,null,['hero'],null),true);
 assert.ok(view.includes("loading={priority?'eager':'lazy'}"));
});
test('indexed child category membership retains the original filtering result and ordering',()=>{
 const start=view.indexOf('const subNames = new Set(getSubCategories(pId).map(s => s.name));');assert.ok(start>=0);
 const end=view.indexOf(';',view.indexOf('result = result.filter',start))+1;const filter=new Function('getSubCategories','pId','selectedCategory','result',view.slice(start,end)+';return result');
 const children=[{name:'woman'},{name:'child'},{name:'woman'}],products=[{id:1,category:'clothing'},{id:2,category:'shoes'},{id:3,category:'woman'},{id:4,category:'child'},{id:5,category:'Woman'}];
 assert.deepEqual(filter(()=>children,'parent','clothing',products),products.filter(p=>p.category==='clothing'||children.map(c=>c.name).includes(p.category)));
 assert.deepEqual(filter(()=>[],'parent','clothing',products),[products[0]]);
});
