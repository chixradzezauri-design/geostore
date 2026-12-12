import {NEXUS_STYLES,NEXUS_SLOTS,nexusLanguage} from './nexusStudio.js';
import {NEXUS_EXTRA_COLLECTIONS} from './nexusExtraCollections.js';
import {getNexusAuthoredAsset} from './nexusAuthoredAssets.js';
const rows=[
 [
  "classic",
  [
   "კლასიკური",
   "Classic",
   "Классика"
  ],
  "#c6b18a",
  [
   [
    "outer",
    "ქვიშისფერი პიჯაკი",
    "Sand blazer",
    "Песочный пиджак",
    "#c6b18a"
   ],
   [
    "top",
    "თეთრი პერანგი",
    "White shirt",
    "Белая рубашка",
    "#eee9dd"
   ],
   [
    "bottom",
    "კლასიკური შარვალი",
    "Tailored trousers",
    "Классические брюки",
    "#343a45"
   ],
   [
    "shoes",
    "თეთრი სნიკერი",
    "White sneakers",
    "Белые кеды",
    "#e8e2d6"
   ],
   [
    "bag",
    "ყავისფერი ჩანთა",
    "Brown satchel",
    "Коричневая сумка",
    "#8b5434"
   ],
   [
    "accessory",
    "ვერცხლისფერი საათი",
    "Silver watch",
    "Серебристые часы",
    "#aab3c1"
   ]
  ]
 ],
 [
  "street",
  [
   "ქუჩის სტილი",
   "Street",
   "Стрит"
  ],
  "#899ab9",
  [
   [
    "outer",
    "შავი ბომბერი",
    "Black bomber",
    "Чёрный бомбер",
    "#252830"
   ],
   [
    "top",
    "ნაცრისფერი ჰუდი",
    "Grey hoodie",
    "Серое худи",
    "#9da3a5"
   ],
   [
    "bottom",
    "კარგო შარვალი",
    "Cargo trousers",
    "Карго",
    "#6d775c"
   ],
   [
    "shoes",
    "შავი სნიკერი",
    "Black sneakers",
    "Чёрные кеды",
    "#363b46"
   ],
   [
    "bag",
    "ქროსბოდი ჩანთა",
    "Crossbody bag",
    "Сумка кросс-боди",
    "#565863"
   ],
   [
    "accessory",
    "შავი ქუდი",
    "Black cap",
    "Чёрная кепка",
    "#33333a"
   ]
  ]
 ],
 [
  "travel",
  [
   "მოგზაურობა",
   "Travel",
   "Путешествие"
  ],
  "#c4a47a",
  [
   [
    "outer",
    "მსუბუქი ქურთუკი",
    "Light jacket",
    "Лёгкая куртка",
    "#ac9677"
   ],
   [
    "top",
    "ზოლიანი მაისური",
    "Striped tee",
    "Полосатая футболка",
    "#d8cab5"
   ],
   [
    "bottom",
    "ბეჟი ჩინოსი",
    "Beige chinos",
    "Бежевые чиносы",
    "#b9a389"
   ],
   [
    "shoes",
    "სამოგზაურო ბოტასი",
    "Travel trainers",
    "Кроссовки для поездок",
    "#afadb0"
   ],
   [
    "bag",
    "ზურგჩანთა",
    "Backpack",
    "Рюкзак",
    "#596955"
   ],
   [
    "accessory",
    "მზის სათვალე",
    "Sunglasses",
    "Солнцезащитные очки",
    "#72503e"
   ]
  ]
 ],
 [
  "minimal",
  [
   "მინიმალიზმი",
   "Minimal",
   "Минимализм"
  ],
  "#d5d8cd",
  [
   [
    "outer",
    "ღია ნაცრისფერი პალტო",
    "Grey coat",
    "Серое пальто",
    "#b8b9b4"
   ],
   [
    "top",
    "კრემისფერი მაისური",
    "Cream tee",
    "Кремовая футболка",
    "#e8dcc7"
   ],
   [
    "bottom",
    "შავი სწორი შარვალი",
    "Black straight trousers",
    "Чёрные прямые брюки",
    "#34363b"
   ],
   [
    "shoes",
    "კრემისფერი ლოფერი",
    "Cream loafers",
    "Кремовые лоферы",
    "#c8b99d"
   ],
   [
    "bag",
    "მინიმალისტური ჩანთა",
    "Minimal tote",
    "Сумка тоут",
    "#a49680"
   ],
   [
    "accessory",
    "სადა სამაჯური",
    "Simple bracelet",
    "Лаконичный браслет",
    "#c7b488"
   ]
  ]
 ],
 [
  "sport",
  [
   "სპორტული",
   "Sport",
   "Спорт"
  ],
  "#79b4ac",
  [
   [
    "outer",
    "სპორტული ქურთუკი",
    "Track jacket",
    "Спортивная куртка",
    "#32685e"
   ],
   [
    "top",
    "სავარჯიშო მაისური",
    "Training tee",
    "Тренировочная футболка",
    "#6b9790"
   ],
   [
    "bottom",
    "ჯოგერი",
    "Joggers",
    "Джоггеры",
    "#465668"
   ],
   [
    "shoes",
    "სარბენი ფეხსაცმელი",
    "Running shoes",
    "Беговые кроссовки",
    "#d5ddd5"
   ],
   [
    "bag",
    "სპორტული ჩანთა",
    "Gym bag",
    "Спортивная сумка",
    "#53727b"
   ],
   [
    "accessory",
    "სპორტული ქუდი",
    "Sport cap",
    "Спортивная кепка",
    "#d0ccbe"
   ]
  ]
 ],
 [
  "luxury",
  [
   "პრემიუმ კეჟუალი",
   "Luxury casual",
   "Премиум кэжуал"
  ],
  "#c99c60",
  [
   [
    "outer",
    "შოკოლადისფერი ჟაკეტი",
    "Chocolate jacket",
    "Шоколадный жакет",
    "#624334"
   ],
   [
    "top",
    "ნაქსოვი პოლო",
    "Knit polo",
    "Трикотажное поло",
    "#d6c4a4"
   ],
   [
    "bottom",
    "მუქი ჯინსი",
    "Dark denim",
    "Тёмные джинсы",
    "#29394d"
   ],
   [
    "shoes",
    "ყავისფერი ლოფერი",
    "Brown loafers",
    "Коричневые лоферы",
    "#83543c"
   ],
   [
    "bag",
    "ელეგანტური ჩანთა",
    "Elegant bag",
    "Элегантная сумка",
    "#704c3f"
   ],
   [
    "accessory",
    "ოქროსფერი საათი",
    "Gold-tone watch",
    "Часы золотистого цвета",
    "#c69b5e"
   ]
  ]
 ]
];
const labels=(ka,en,ru)=>Object.freeze({ka,en,ru});
export const NEXUS_AUDIENCES=Object.freeze(['men','women','kids']);
export const NEXUS_AUDIENCE_LABELS=Object.freeze({
 men:labels('მამაკაცი','Men','Мужчины'),women:labels('ქალი','Women','Женщины'),kids:labels('ბავშვი','Kids','Дети')
});
export function normalizeNexusAudience(value){return NEXUS_AUDIENCES.includes(value)?value:'men';}
const demoKey=(audience,style,slot)=>'nexus-demo:'+(audience==='men'?'':audience+':')+style+':'+slot;
const makeItem=(audience,style,slot,ka,en,ru,color,artwork)=>{
 const key=demoKey(audience,style,slot),asset=getNexusAuthoredAsset(key);
 const label=asset?.kind==='garment'?labels(...asset.labels):asset?.kind==='sunglasses'?labels('მზის სათვალე — Smoke','Sunglasses — Smoke','Солнцезащитные очки — Smoke'):asset?labels('სნიკერი — '+asset.variant,'Sneaker — '+asset.variant,'Кроссовки — '+asset.variant):labels(ka,en,ru);
 return Object.freeze({demoKey:key,audience,style,slot,label,color:asset?.color||color,artwork:asset?.artwork||artwork||null,demoOnly:true,...(asset?{model:asset.path}:{})});
};
const items=rows.flatMap(([style,,,parts])=>parts.map(([slot,ka,en,ru,color])=>makeItem('men',style,slot,ka,en,ru,color)));
for(const audience of ['women','kids']){
 for(const [style,parts] of NEXUS_EXTRA_COLLECTIONS[audience]){
  if(parts.length!==NEXUS_SLOTS.length)throw Error('Incomplete NEXUS collection');
  parts.forEach(([ka,en,ru,color,artwork],index)=>items.push(makeItem(audience,style,NEXUS_SLOTS[index],ka,en,ru,color,artwork)));
 }
}
export const NEXUS_DEMO_ITEMS=Object.freeze(items);
const byKey=new Map(items.map(item=>[item.demoKey,item]));
export const NEXUS_DEMO_LOOKS=Object.freeze(rows.map(([key,names,accent])=>Object.freeze({key,label:labels(...names),accent,demoKeys:Object.freeze(NEXUS_SLOTS.map(slot=>demoKey('men',key,slot)))})));
export const NEXUS_COLLECTION_LOOKS=Object.freeze(NEXUS_AUDIENCES.flatMap(audience=>NEXUS_DEMO_LOOKS.map(look=>Object.freeze({...look,audience,demoKeys:Object.freeze(NEXUS_SLOTS.map(slot=>demoKey(audience,look.key,slot)))}))));
export function getNexusDemoLook(style,anchor=null,audience='men'){
 const group=normalizeNexusAudience(audience);
 const look=NEXUS_COLLECTION_LOOKS.find(row=>row.audience===group&&row.key===style)||NEXUS_COLLECTION_LOOKS.find(row=>row.audience===group);
 const locked=byKey.get(anchor);
 return {look,items:look.demoKeys.map(key=>byKey.get(key)).map(item=>locked?.audience===group&&locked.slot===item.slot?locked:item)};
}
export function nexusLabel(item,lang){return item?.label?.[nexusLanguage(lang)]||'';}
