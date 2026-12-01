// Vite discovers only committed assets. An absent asset cannot trigger a broken
// URL; existing imagery remains available throughout the staged rollout.
const assets=import.meta.glob('../assets/luxury3d/*.webp',{eager:true,query:'?url',import:'default'});
const get=name=>assets['../assets/luxury3d/'+name+'.webp']||'';
export const luxuryHeroImage=get('hero-models');
export const luxuryCollectionImage=get('collection-showroom');
export function luxuryCategoryImage(name){
 const label=String(name||'').toLowerCase();
 if(/ფეხსაცმელ|shoe|sneaker|ბათინკ|обув/.test(label))return get('category-shoes');
 if(/აქსესუარ|accessor|bag|ჩანთა|аксессуар|сумк/.test(label))return get('category-accessories');
 if(/ტანსაცმ|clothing|apparel|одежд/.test(label))return get('category-clothing');
 return '';
}
