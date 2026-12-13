// Independent opt-in presentation layer. Does not mutate the underlying theme.
export function editorialFashionEnabled(design){return Boolean(design&&Object.hasOwn(design,'editorialFashion2026')&&design.editorialFashion2026===true);}
export function editorialFashionOrder(order,design,shoppingMode='legacy'){
 const standard=['hero','banners','flashSale','categories','filters','products'];
 if(!editorialFashionEnabled(design)||shoppingMode==='fast'||!Array.isArray(order)||order.length!==standard.length||!standard.every((id,i)=>order[i]===id))return order;
 return ['hero','categories','filters','products','flashSale','banners'];
}
export function editorialFashionPalette(viewport){
 return {'--gs-canvas':'#f4f0ea','--gs-surface':'#faf8f4','--gs-surface-soft':'#e9e3db','--gs-ink':'#26211d','--gs-muted':'#645b50','--gs-line':'#d7cfc3','--gs-accent':'#96703c','--gs-accent-dark':'#725126','--gs-button-bg':'#b79054','--gs-button-text':'#20180f','--gs-hero-text':'#fff8ee','--gs-content-width':'1440px','--gs-section-gap':'16px','--gs-card-radius':'10px','--gs-button-radius':'7px','--gs-hero-height':viewport==='mobile'?'340px':'360px','--gs-product-columns':viewport==='mobile'?'2':viewport==='tablet'?'3':'6','--gs-category-columns':viewport==='mobile'?'2':'3'};
}

const heroCopy=Object.freeze({
 ka:Object.freeze({eyebrow:'მოდის ახალი თაობა',subtitle:'ტანსაცმელი · ფეხსაცმელი · აქსესუარები',description:'შეარჩიე შენი სტილი და აღმოაჩინე შოპინგის ახალი გამოცდილება.',collection:'კოლექციის ნახვა',nexus:'NEXUS-ის დათვალიერება'}),
 en:Object.freeze({eyebrow:'THE NEXT GENERATION OF FASHION',subtitle:'Apparel · Shoes · Accessories',description:'Discover your style and a new shopping experience.',collection:'Shop the collection',nexus:'Explore NEXUS'}),
 ru:Object.freeze({eyebrow:'НОВОЕ ПОКОЛЕНИЕ МОДЫ',subtitle:'Одежда · Обувь · Аксессуары',description:'Откройте свой стиль и новый опыт покупок.',collection:'Смотреть коллекцию',nexus:'Открыть NEXUS'})
});
export function editorialHeroCopy(lang){return Object.hasOwn(heroCopy,lang)?heroCopy[lang]:heroCopy.ka;}
