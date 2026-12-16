import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const read=p=>readFileSync(new URL('../'+p,import.meta.url));
const expected={'category-accessories.webp':'f21f68c28818e07c94dda3797148911b603c67db42c4bda9cd139f8993ddd489','category-clothing.webp':'5d809c67109f68ff8d75594ae0312af0aba9306a8d4b16229106a4c469e0d040','category-shoes.webp':'3040a98af8007b00cf3c71e0792bd3914493094cb12ce46e5d16b921ddcbf37e','collection-showroom.webp':'665701c4d68c13985f0d9d7289b025ca0cc6fcd5af95c21db1ec1313509a8837','hero-models.webp':'947066156dd121d99bc51cc4f481d74995149ea14c6fe22247515c808034df38'};
test('approved concept crops are checked in unchanged, separate from legacy assets',()=>{
 for(const [name,hash] of Object.entries(expected)){const data=read('src/assets/editorial-fashion/'+name);assert.equal(createHash('sha256').update(data).digest('hex'),hash,name);assert.equal(data.toString('ascii',8,12),'WEBP');}
 const source=read('src/components/StoreView.jsx').toString();assert.ok(source.includes('hero?.imageUrl||editorialHeroImage'));assert.ok(source.includes('editorialCategoryImage(fashionKind)||luxuryCategoryImage(catName)'));
 assert.ok(read('src/components/NexusExperience.jsx').toString().includes('src={editorialShowroomImage}'));
});
test('mobile fixes are scoped and preserve four header actions and high contrast',()=>{
 const css=read('src/components/editorialFashion.css').toString();
 assert.ok(css.includes('[data-editorial-fashion-shell="true"] [data-editorial-header="true"].gs-signature-header .gs-signature-actions>button.gs-signature-wishlist-action'));
 assert.ok(css.includes('grid-template-columns:repeat(4,minmax(44px,1fr))!important'));
 assert.ok(css.includes('color:#fff8ee!important'));
});
