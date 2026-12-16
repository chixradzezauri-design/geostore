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

const categoryCopy=Object.freeze({
 ka:Object.freeze({title:'შეარჩიე კატეგორია',clothing:'ტანსაცმელი ყველა შემთხვევისთვის',shoes:'კომფორტი და სტილი',accessories:'დეტალები, რომლებიც ქმნის სტილს'}),
 en:Object.freeze({title:'Shop by category',clothing:'Apparel for every occasion',shoes:'Comfort meets style',accessories:'The details that define you'}),
 ru:Object.freeze({title:'Выбор категории',clothing:'Одежда на каждый случай',shoes:'Комфорт и стиль',accessories:'Детали, создающие стиль'})
});
export function editorialCategoryCopy(lang){return Object.hasOwn(categoryCopy,lang)?categoryCopy[lang]:categoryCopy.ka;}
export function editorialCategoryKind(name){
 const label=String(name??'').trim().toLowerCase();
 if(/^(ტანსაცმელი|clothing|apparel|одежда)$/.test(label))return 'clothing';
 if(/^(ფეხსაცმელი|shoes|footwear|обувь)$/.test(label))return 'shoes';
 if(/^(აქსესუარები|accessories|аксессуары)$/.test(label))return 'accessories';
 return null;
}
// Keep actual category identities and their order, never invent an entry or merge duplicate names.
export function editorialCategoryPhoto(category,local=''){
 return category?.image||category?.img||local||'';
}

const arrivalsCopy=Object.freeze({
 ka:Object.freeze({title:'ახალი პროდუქტები',description:'ბოლოს დამატებული პროდუქტები',all:'ყველა პროდუქტი',missing:'ფოტო არ არის',featured:'რჩეული პროდუქტები'}),
 en:Object.freeze({title:'New arrivals',description:'Recently added to the catalogue',all:'Explore all',missing:'No photo',featured:'Featured products'}),
 ru:Object.freeze({title:'Новинки',description:'Недавно добавлено в каталог',all:'Все товары',missing:'Нет фото',featured:'Избранные товары'})
});
export function editorialArrivalsCopy(lang){return Object.hasOwn(arrivalsCopy,lang)?arrivalsCopy[lang]:arrivalsCopy.ka;}
// Only confirmed public items with actual creation dates. No guessed freshness or inventory.
export function selectEditorialArrivals(products,ready,now=Date.now()){
 if(ready!==true||!Array.isArray(products)||!Number.isFinite(now))return [];
 const seen=new Set(),duplicate=new Set(),rows=[];
 for(const product of products){
  if(product?.id==null)continue;
  const id=String(product.id).trim();if(!id)continue;
  if(seen.has(id)){duplicate.add(id);continue;}seen.add(id);
  if(product.isPublished!==true||product.is_published===false||typeof product.name!=='string'||!product.name.trim())continue;
  const date=Date.parse(product.createdAt||'');
  if(!Number.isFinite(date)||date<=0||date>now)continue;
  rows.push({id,date,product});
 }
 return rows.filter(row=>!duplicate.has(row.id)).sort((a,b)=>b.date-a.date||a.id.localeCompare(b.id)).slice(0,6).map(row=>row.product);
}

// On the standard unfiltered home layout, present the editorial feature bands
// before the full catalogue. Custom section order and filtered browsing stay intact.
export function editorialFeatureAnchor(order,enabled,filtered){
 const expected=['hero','categories','filters','products','flashSale','banners'];
 return enabled===true&&!filtered&&Array.isArray(order)&&order.length===expected.length&&expected.every((id,i)=>order[i]===id)?'filters':'products';
}
