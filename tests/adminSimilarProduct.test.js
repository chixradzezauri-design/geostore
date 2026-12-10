import test from 'node:test';
import assert from 'node:assert/strict';
import {buildSimilarProductDraft} from '../src/utils/adminSimilarProduct.js';
const source=Object.freeze({id:'original',sku:'GEO-OLD',name:'Shirt',category:'ტანსაცმელი',brand:'Example',priceGEL:89,purchaseCost:20,stock:15,isFeatured:true,oldPriceGEL:99,flashSaleEndsAt:'future',gallery:['stored-url'],availableSizes:['M'],availableColors:['შავი'],variants:[{id:'old-variant',name:'M / შავი',size:'M',color:'შავი',variantType:'size_color',priceGEL:89,stock:15}]});
test('similar draft whitelists attributes and resets price, stock, images and identities',()=>{
 const result=buildSimilarProductDraft(source,prefix=>prefix+'-new',true);
 assert.equal(result.ok,true);
 assert.equal(result.form.brand,'Example');
 assert.equal(result.form.category,source.category);
 assert.deepEqual(result.form.availableSizes,['M']);
 assert.equal(result.form.name,'');
 assert.equal(result.form.stock,'0');
 assert.equal(result.form.priceGEL,'');
 assert.equal(result.form.purchaseCost,'');
 assert.equal(result.form.isFeatured,false);
 for(const field of ['id','sku','gallery','image','flashSaleEndsAt'])assert.equal(field in result.form,false);
 assert.deepEqual(result.sizeColorStock,[{id:'szc-new',name:'M / შავი',size:'M',color:'შავი',variantType:'size_color',priceGEL:0,stock:0}]);
 assert.equal(source.variants[0].stock,15);
});
test('reject invalid matrix, reused IDs and unsupported categories',()=>{
 assert.equal(buildSimilarProductDraft(source,()=> 'old-variant',true).ok,false);
 assert.equal(buildSimilarProductDraft(source,()=> 'new',false).ok,false);
 assert.equal(buildSimilarProductDraft({...source,availableSizes:['M','L']},()=> 'new',true).ok,false);
 assert.equal(buildSimilarProductDraft({...source,availableSizes:['M','m']},()=> 'new',true).ok,false);
});
test('custom variants keep only names and new IDs with zero stock and price',()=>{
 const result=buildSimilarProductDraft({...source,variants:[{id:'a',name:'Set',priceGEL:15,stock:4,sku:'old',image:'old'}]},()=> 'new',false);
 assert.equal(result.ok,true);
 assert.deepEqual(result.customVariants,[{id:'new',name:'Set',priceGEL:0,stock:0}]);
 assert.deepEqual(result.sizeColorStock,[]);
});
