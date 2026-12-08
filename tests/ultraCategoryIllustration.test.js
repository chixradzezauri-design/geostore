import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {ultraCategoryIllustration} from '../src/utils/ultraCategoryIllustration.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('category illustrations distinguish clothing and footwear audiences without changing identity',()=>{
 const images=[];
 for(const parent of ['ტანსაცმელი','ფეხსაცმელი','აქსესუარები']){
  for(const label of ['ქალი','მამაკაცი','ბავშვი']){
   const child={id:'42',parentId:'12',name:parent+' · '+label,displayName:label};
   const original={...child};
   const image=ultraCategoryIllustration(child,parent);
   assert.match(image,/^data:image\/svg\+xml,/);
   assert.deepEqual(child,original);
   const svg=decodeURIComponent(image.split(',')[1]);
   assert.match(svg,/viewBox="0 0 240 204"/);
   assert.ok(!/<script|<foreignObject|\bhref=|\bonload=/i.test(svg));
   assert.ok(image.length<6500);
   images.push(image);
  }
 }
 assert.equal(new Set(images).size,9);
});
test('illustrations match localized aliases, qualified legacy keys, and fail closed for unknown labels',()=>{
 assert.equal(ultraCategoryIllustration({name:'ფეხსაცმელი · ქალი'},'ფეხსაცმელი'),ultraCategoryIllustration({displayName:'Women'},'Shoes'));
 assert.equal(ultraCategoryIllustration({name:'ტანსაცმელი · ბავშვი'},'ტანსაცმელი'),ultraCategoryIllustration({displayName:'ბავში'},'ტანსაცმელი'));
 assert.equal(ultraCategoryIllustration({name:'უცნობი'}),'');
 assert.equal(ultraCategoryIllustration({name:'ზამთრის კოლექცია'},'ტანსაცმელი'),'');
 assert.equal(ultraCategoryIllustration({name:'<script>alert(1)</script>'},'ტანსაცმელი'),'');
 assert.match(ultraCategoryIllustration({name:'ტელევიზორები'}),/^data:image\/svg\+xml,/);
});
test('storefront uses existing owner artwork before local fallback and scopes new art to ULTRA discovery',()=>{
 const view=read('src/components/StoreView.jsx');
 for(const token of ["ultraHero&&!fastShopping ? ultraCategoryIllustration(sub,selectedCategory) : ''","const subPhoto = sub.image||sub.img||subArt","src={subPhoto} fallback={subArt}","ultraCategoryPhoto(cat,luxuryCategoryImage(catName)) || (!fastShopping?ultraCategoryIllustration(cat):'')"])assert.ok(view.includes(token),token);
 const config=JSON.parse(read('vercel.json'));
 const csp=config.headers[0].headers.find(h=>h.key==='Content-Security-Policy').value;
 assert.match(csp,/img-src[^;]*data:/);
 assert.equal(config.images.dangerouslyAllowSVG,false);
});

test('fallback electronics images depict distinct devices and child accessories use a backpack',()=>{
 const devices=['ტელევიზორები','სმარტფონები','ლეპტოპები'].map(name=>ultraCategoryIllustration({name}));
 assert.equal(new Set(devices).size,3);
 assert.ok(devices.every(s=>s.startsWith('data:image/svg+xml,')&&s.length<6500));
 const bag=ultraCategoryIllustration({name:'ქალი'},'აქსესუარები');
 const pack=ultraCategoryIllustration({name:'ბავშვი'},'აქსესუარები');
 assert.ok(decodeURIComponent(pack).includes('M91 74V60'));
 assert.notEqual(bag,pack);
});
