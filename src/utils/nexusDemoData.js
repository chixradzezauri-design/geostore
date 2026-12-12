import {NEXUS_STYLES,NEXUS_SLOTS,nexusLanguage} from './nexusStudio.js';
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
const items=rows.flatMap(([style,, ,parts])=>parts.map(([slot,ka,en,ru,color])=>Object.freeze({demoKey:'nexus-demo:'+style+':'+slot,slot,label:labels(ka,en,ru),color,demoOnly:true})));
export const NEXUS_DEMO_ITEMS=Object.freeze(items);
export const NEXUS_DEMO_LOOKS=Object.freeze(rows.map(([key,names,accent])=>Object.freeze({key,label:labels(...names),accent,demoKeys:Object.freeze(NEXUS_SLOTS.map(slot=>'nexus-demo:'+key+':'+slot))})));
export function getNexusDemoLook(style,anchor=null){
 const look=NEXUS_DEMO_LOOKS.find(row=>row.key===style)||NEXUS_DEMO_LOOKS[0];
 const locked=NEXUS_DEMO_ITEMS.find(item=>item.demoKey===anchor);
 return {look,items:look.demoKeys.map(key=>NEXUS_DEMO_ITEMS.find(item=>item.demoKey===key)).map(item=>locked?.slot===item.slot?locked:item)};
}
export function nexusLabel(item,lang){return item?.label?.[nexusLanguage(lang)]||'';}
