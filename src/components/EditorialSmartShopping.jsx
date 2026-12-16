import React,{useState,useMemo,useId} from 'react';
import {buildEditorialShoppingSets,smartBudgetCents} from '../utils/editorialShopping.js';
import {productPath,shouldHandleCatalogueClick} from '../utils/catalogueSeo.js';
import {normalizeNexusImage} from '../utils/nexusStudio.js';
const copy={
 ka:{title:'Smart Shopping',intro:'შეარჩიე ნივთების კომბინაცია შენი ბიუჯეტით.',budget:'ბიუჯეტი (₾)',apply:'შერჩევა',invalid:'მიუთითე დადებითი ბიუჯეტი, მაქსიმუმ 100,000 ₾.',empty:'ამ ბიუჯეტით ტანსაცმლისა და ფეხსაცმლის კომბინაცია ვერ მოიძებნა.',loading:'კატალოგი იტვირთება.',option:'კომბინაცია',total:'ჯამი, ფასები იწყება',note:'ფასები მარაგში არსებული ვარიანტების მიხედვით. ზომა, ფერი, სტილი და მიტანის ღირებულება ცალკე გადაამოწმე.',missing:'ფოტო არ არის',clothing:'ტანსაცმელი',shoes:'ფეხსაცმელი',accessories:'აქსესუარი',open:'პროდუქტის ნახვა'},
 en:{title:'Smart Shopping',intro:'Discover combinations within your budget.',budget:'Budget (GEL)',apply:'Find combinations',invalid:'Enter a positive budget up to 100,000 GEL.',empty:'No clothing and footwear combination found within this budget.',loading:'Loading catalogue.',option:'Combination',total:'Combined starting prices',note:'Prices use in-stock variants. Confirm size, colour, style and delivery separately.',missing:'No photo',clothing:'Clothing',shoes:'Shoes',accessories:'Accessory',open:'View product'},
 ru:{title:'Smart Shopping',intro:'Подберите комбинацию в рамках бюджета.',budget:'Бюджет (GEL)',apply:'Подобрать',invalid:'Укажите положительный бюджет до 100 000 GEL.',empty:'В этом бюджете не найдено сочетание одежды и обуви.',loading:'Загрузка каталога.',option:'Комплект',total:'Сумма начальных цен',note:'Цены вариантов в наличии. Размер, цвет, стиль и доставку уточняйте отдельно.',missing:'Нет фото',clothing:'Одежда',shoes:'Обувь',accessories:'Аксессуар',open:'Открыть товар'}
};
export default function EditorialSmartShopping({products,categories,ready,lang='ka',formatPrice,onOpenProduct}){
 const t=Object.hasOwn(copy,lang)?copy[lang]:copy.ka,id=useId(),[draft,setDraft]=useState('350'),[budget,setBudget]=useState('350'),[invalid,setInvalid]=useState(false);
 const sets=useMemo(()=>buildEditorialShoppingSets(products,categories,ready,budget),[products,categories,ready,budget]);
 function submit(event){event.preventDefault();if(smartBudgetCents(draft)===null){setInvalid(true);return;}setInvalid(false);setBudget(draft);}
 return <section className="gs-editorial-shopping" aria-labelledby={id+'-title'}>
  <div className="gs-editorial-shopping-heading"><div><h2 id={id+'-title'}>{t.title}</h2><p>{t.intro}</p></div><form onSubmit={submit} noValidate><label htmlFor={id+'-budget'}>{t.budget}</label><input id={id+'-budget'} inputMode="decimal" value={draft} maxLength={9} onChange={e=>{setDraft(e.target.value);setInvalid(false);}} aria-invalid={invalid}/><button type="submit">{t.apply}</button></form></div>
  {invalid&&<p role="alert">{t.invalid}</p>}
  <p className="gs-editorial-shopping-note">{t.note}</p>
  <div aria-live="polite" className="gs-editorial-shopping-results">
   {!ready?<p>{t.loading}</p>:sets.length===0?<p>{t.empty}</p>:sets.map((set,i)=><article key={set.items.map(row=>row.id).join('|')} className="gs-editorial-shopping-set">
    <header><h3>{t.option} {i+1}</h3><strong>{t.total}: {formatPrice(set.totalCents/100)}</strong></header>
    <div className="gs-editorial-shopping-pieces">{set.items.map(row=>{const p=row.product,photo=normalizeNexusImage(p.image);return <a key={row.id} href={productPath(row.id)} onClick={e=>{if(typeof onOpenProduct==='function'&&shouldHandleCatalogueClick(e)){e.preventDefault();onOpenProduct(p,e.currentTarget);}}} aria-label={t.open+': '+p.name}>
     <span className="gs-editorial-shopping-media">{photo&&<img src={photo} alt={p.name} loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={e=>{e.currentTarget.hidden=true;}}/>}<span aria-hidden="true">{t.missing}</span></span>
     <span className="gs-editorial-shopping-kind">{t[row.group]}</span><strong>{p.name}</strong><span>{formatPrice(row.cents/100)}</span>
    </a>;})}</div>
   </article>)}
  </div>
 </section>;
}
