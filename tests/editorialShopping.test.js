import test from 'node:test';
import assert from 'node:assert/strict';
import {buildEditorialShoppingSets,smartBudgetCents,smartAvailablePriceCents} from '../src/utils/editorialShopping.js';
import {readFileSync} from 'node:fs';
const categories=[{id:'c',name:'ტანსაცმელი'},{id:'s',name:'ფეხსაცმელი'},{id:'a',name:'აქსესუარები'},{id:'child',name:'clothes-child',parentId:'c'}];
const product=(id,category,priceGEL,extra={})=>({id,category,priceGEL,stock:2,name:id,isPublished:true,...extra});
const rows=[product('c1','clothes-child',50),product('s1','ფეხსაცმელი',70),product('a1','აქსესუარები',20),product('hidden','ტანსაცმელი',1,{isPublished:false}),product('out','ტანსაცმელი',1,{stock:0}),product('fake','other',1)];
test('budget is finite and bounded and suggestions use exact category ancestry and confirmed stock',()=>{
 assert.equal(smartBudgetCents('350.25'),35025);for(const invalid of ['',0,'-1','1e3','100001','3.001',NaN])assert.equal(smartBudgetCents(invalid),null);
 const sets=buildEditorialShoppingSets(rows,categories,true,'140');assert.deepEqual(sets[0].items.map(x=>x.id),['c1','s1','a1']);assert.equal(sets[0].totalCents,14000);
 assert.equal(buildEditorialShoppingSets(rows,categories,true,'120')[0].items.length,2);assert.deepEqual(buildEditorialShoppingSets(rows,categories,true,'119'),[]);assert.deepEqual(buildEditorialShoppingSets(rows,categories,false,'350'),[]);
 assert.deepEqual(buildEditorialShoppingSets([...rows,{...rows[0],isPublished:false}],categories,true,'350'),[]);
});
test('invalid stock or price cannot create an offer and ambiguous category ancestry fails closed',()=>{
 assert.equal(smartAvailablePriceCents(product('x','other',null)),null);assert.equal(smartAvailablePriceCents(product('x','other',1,{stock:0})),null);
 assert.deepEqual(buildEditorialShoppingSets(rows,[...categories,{id:'c2',name:'ტანსაცმელი'}],true,'350'),[]);
 assert.deepEqual(buildEditorialShoppingSets(rows,categories.map(c=>c.id==='child'?{...c,parentId:'child'}:c),true,'350'),[]);
});
test('homepage budget suggestions are isolated and use existing product detail handler',()=>{
 const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8'),s=read('src/components/StoreView.jsx'),c=read('src/components/EditorialSmartShopping.jsx');
 assert.ok(s.includes("fashionShopping=editorialFashion&&!hasActiveCatalogFilters&&catalogueRoute?.kind==='home'"));assert.ok(s.includes('onOpenProduct={handleOpenProduct}'));assert.ok(c.includes('formatPrice(set.totalCents/100)'));assert.ok(c.includes('productPath(row.id)'));assert.doesNotMatch(c,/addToCart|fetch\(|localStorage|supabase/);
});
