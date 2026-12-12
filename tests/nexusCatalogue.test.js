import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {normalizeNexusSettings,normalizeNexusProductId} from '../src/utils/nexusStudio.js';
import {indexNexusPublishedProducts,resolveNexusProduct,searchNexusPublishedProducts} from '../src/utils/nexusCatalogue.js';
const key='nexus-demo:classic:shoes',cfg={version:1,mode:'demo',enabled:true,initialStyle:'classic'};
const row={id:'shoe-1',name:'Verified shoe',isPublished:true,stock:3,priceGEL:90,sku:'SKU-1'};
test('only known demo keys and canonical real product IDs can be explicitly mapped',()=>{
 assert.deepEqual(normalizeNexusSettings({...cfg,links:{[key]:'shoe-1',fake:'abc','nexus-demo:street:shoes':'nexus-demo:classic:shoes'}}).links,{[key]:'shoe-1'});
 for(const value of ['',' ../a','a/b','a\\b','..','nexus-demo:classic:shoes',{},NaN])assert.equal(normalizeNexusProductId(value),'');
 assert.equal(normalizeNexusProductId(12),'12');
});
test('unverified, missing, hidden and duplicate catalogue records cannot resolve',()=>{
 for(const [products,ready] of [[[row],false],[[],true],[[{...row,isPublished:false}],true],[[{...row,is_published:false}],true],[[row,{...row,isPublished:false}],true],[[{...row,isPublished:undefined}],true]])assert.equal(resolveNexusProduct(indexNexusPublishedProducts(products,ready),row.id),null);
 const index=indexNexusPublishedProducts([row],true);
 assert.deepEqual(resolveNexusProduct(index,row.id),{id:'shoe-1',name:'Verified shoe',path:'/product/shoe-1',available:true,price:90,hasVariants:false});
 assert.equal(resolveNexusProduct(index,'not-found'),null);
});
test('out of stock and invalid prices are not invented and admin search is bounded',()=>{
 const index=indexNexusPublishedProducts([{...row,stock:0,priceGEL:null}],true);
 assert.equal(resolveNexusProduct(index,row.id).available,false);assert.equal(resolveNexusProduct(index,row.id).price,null);
 assert.equal(searchNexusPublishedProducts(index,'sku-1').length,1);assert.equal(searchNexusPublishedProducts(index,'other').length,0);
 const many=indexNexusPublishedProducts(Array.from({length:130},(_,i)=>({...row,id:'item-'+i})),true);
 assert.equal(searchNexusPublishedProducts(many,'',1000).length,100);
});
test('existing product route is the only purchase entry and mapping editor uses verified catalogue',()=>{
 const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
 const store=read('src/components/StoreView.jsx'),scene=read('src/components/NexusExperience.jsx'),admin=read('src/components/NexusAdminEntry.jsx');
 assert.ok(store.includes('if(actual&&actual.id===id&&catalogueNavigation)onCatalogueNavigate?.(actual.path)'));
 assert.ok(scene.includes('href={linked.path}'));
 assert.ok(admin.includes('indexNexusPublishedProducts(products,catalogueReady)'));
 assert.doesNotMatch(scene,/addToCart|setProducts|supabase|fetch\(|localStorage|checkout/i);
});
