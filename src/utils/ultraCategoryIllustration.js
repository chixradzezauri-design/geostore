// Original, lightweight dimensional category illustrations. Fixed markup only:
// category names never enter SVG markup, URLs or CSS. No network or DB writes.
const families = [
 ['shoes', /ფეხსაცმელ|shoe|sneaker|обув/i],
 ['clothing', /ტანსაცმელ|clothing|apparel|одежд/i],
 ['accessories', /აქსესუარ|accessor|аксессуар/i],
 ['electronics', /ტექნიკ|ელექტრონიკ|ტელევიზ|სმარტფონ|ლეპტოპ|electronic|television|smartphone|laptop|техник|телевиз/i],
];
const audiences = [
 ['women', /^(?:ქალი|ქალის|ქალები|ქალებისთვის|women|woman|female|женщины|женская|женские)$/i],
 ['men', /^(?:კაცი|კაცის|მამაკაცი|მამაკაცის|მამაკაცები|მამაკაცებისთვის|men|man|male|мужчины|мужская|мужские)$/i],
 ['kids', /^(?:ბავშვი|ბავში|ბავშვის|ბავშვები|ბავშვებისთვის|საბავშვო|kids|children|child|дети|детская|детские)$/i],
];
const shapes={
 jacket:'<path d="M102 46 82 58 53 106 79 122 97 92 91 177 149 177 143 92 161 122 187 106 158 58 138 46 120 64Z" fill="url(#material)" stroke="#d7c8ef" stroke-width="1.5"/><path d="M102 46 120 64 112 88 95 62M138 46 120 64 128 88 145 62M120 65V176" fill="none" stroke="#34233f" stroke-width="3"/><path d="M99 130h15m12 0h15" stroke="#efdafe" stroke-width="2"/>',
 dress:'<path d="M104 40 92 51 99 89 69 174Q120 194 171 174L141 89 148 51 136 40Q120 62 104 40Z" fill="url(#material)" stroke="#f1cdee" stroke-width="1.5"/><path d="M99 89Q120 97 141 89M111 98 94 173M129 98 147 173" stroke="#e9c0ee" stroke-opacity=".6" stroke-width="2" fill="none"/>',
 hoodie:'<path d="M98 61Q85 26 120 28Q155 26 142 61L166 72 188 126 164 137 149 104 153 174H87L91 104 76 137 52 126 74 72Z" fill="url(#material)" stroke="#e9defb" stroke-width="1.5"/><path d="M102 61Q120 78 138 61M109 73v31m22-31v31M98 139h44l-7 18h-30Z" fill="none" stroke="#49365b" stroke-width="3"/>',
 sneaker:'<path d="M46 127Q63 119 76 87L97 72 119 91 143 116 193 130Q209 135 207 151L199 160H48Q29 151 46 127Z" fill="url(#material)" stroke="#eee4fb" stroke-width="2"/><path d="M38 150Q123 164 207 146L201 162Q120 175 42 164Z" fill="url(#sole)"/><path d="m92 94 27 7m-34 5 29 7m-36 5 29 7" stroke="#f3eafa" stroke-width="3" stroke-linecap="round"/><path d="m145 119-21 25 50-15" fill="#ddd0ed" opacity=".8"/>',
 heel:'<path d="M64 88Q76 80 91 91L122 132Q145 147 180 131L198 136Q203 146 186 153L139 157Q119 157 102 141L85 124 79 166H68L67 121Q51 106 64 88Z" fill="url(#material)" stroke="#f4d0ef" stroke-width="2"/><path d="M68 121 68 170 79 170 85 125" fill="#c9b6db"/><path d="M128 151q31 13 62-2" stroke="#f6dfbb" stroke-width="3" fill="none"/>',
 boot:'<path d="M74 43 131 47 127 106 153 130 190 139Q203 145 198 159H62Q55 150 61 128Z" fill="url(#material)" stroke="#d9caed" stroke-width="2"/><path d="M60 157H199V168H60Z" fill="url(#sole)"/><path d="m89 65 24 3m-25 11 24 3m-25 11 24 3" stroke="#e7dbf5" stroke-width="3"/>',
 bag:'<path d="M95 84V70Q95 40 120 40T145 70V84" stroke="#e9c996" stroke-width="7" fill="none"/><rect x="57" y="81" width="126" height="90" rx="15" fill="url(#material)" stroke="#e1ceef" stroke-width="2"/><path d="M60 96 120 131 180 96" fill="none" stroke="#ebc995" stroke-width="2"/><rect x="110" y="119" width="20" height="15" rx="4" fill="#e8ca95"/>',
 glasses:'<g transform="rotate(-10 120 120)"><rect x="46" y="93" width="64" height="47" rx="19" fill="url(#material)" stroke="#efcf9c" stroke-width="4"/><rect x="130" y="93" width="64" height="47" rx="19" fill="url(#material)" stroke="#efcf9c" stroke-width="4"/><path d="M110 108Q120 101 130 108M46 99 31 87M194 99 209 87" fill="none" stroke="#efcf9c" stroke-width="5" stroke-linecap="round"/><path d="M59 105 80 99M143 105 164 99" stroke="#fff" stroke-width="3" opacity=".5"/></g>',
 screen:'<rect x="37" y="48" width="166" height="101" rx="9" fill="url(#sole)" stroke="#c5b4e1" stroke-width="2"/><rect x="44" y="55" width="152" height="87" rx="5" fill="url(#material)"/><path d="M44 125 130 55H168L75 142H44Z" fill="#f4eaff" opacity=".2"/><path d="M107 149h26l5 17h-36Z" fill="#c0a8df"/><rect x="85" y="166" width="70" height="5" rx="2" fill="#e1d2f3"/>',
};
const palette={
 women:['#f7c6dc','#a05f9b','#503556'],men:['#d9d7f5','#7779b0','#34344e'],kids:['#ffe2ac','#b18de5','#65508b'],default:['#e4d7fa','#9877c4','#4d365f'],
};
const variants={clothing:{women:'dress',men:'jacket',kids:'hoodie',default:'jacket'},shoes:{women:'heel',men:'boot',kids:'sneaker',default:'sneaker'},accessories:{women:'bag',men:'glasses',kids:'bag',default:'bag'},electronics:{default:'screen'}};
function family(name){return families.find(([,pattern])=>pattern.test(String(name||'')))?.[0]||'';}
function audience(name){return audiences.find(([,pattern])=>pattern.test(String(name||'').trim()))?.[0]||'';}
const cache=new Map();
export function ultraCategoryIllustration(category,parentName=''){
 const label=String(category?.displayName||category?.name||'').trim();
 const group=parentName?family(parentName):family(label);
 if(!group)return '';
 const childLabel=label.split(' · ').pop().trim();
 const kind=parentName?audience(childLabel):'default';
 // Do not assign a generic gender illustration to unrelated subcategories.
 if(!kind)return '';
 const shape=variants[group]?.[kind]||variants[group]?.default;
 if(!shape)return '';
 const key=group+':'+kind;
 if(cache.has(key))return cache.get(key);
 const [light,mid,dark]=palette[kind]||palette.default;
 const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 204"><defs><radialGradient id="bg" cx=".5" cy=".32" r=".8"><stop stop-color="#55436e"/><stop offset="1" stop-color="#1a1728"/></radialGradient><linearGradient id="material" x1="0" y1="0" x2="1" y2="1"><stop stop-color="'+light+'"/><stop offset=".43" stop-color="'+mid+'"/><stop offset="1" stop-color="'+dark+'"/></linearGradient><linearGradient id="sole" x2="0" y2="1"><stop stop-color="#aa98c5"/><stop offset="1" stop-color="#30293d"/></linearGradient><linearGradient id="base" x2="0" y2="1"><stop stop-color="#8c76a6"/><stop offset="1" stop-color="#352b4a"/></linearGradient></defs><rect width="240" height="204" rx="13" fill="url(#bg)"/><ellipse cx="120" cy="184" rx="86" ry="13" fill="#0c0915" opacity=".65"/><path d="M35 174v7c0 10 38 16 85 16s85-6 85-16v-7" fill="url(#base)"/><ellipse cx="120" cy="174" rx="85" ry="13" fill="#807096" stroke="#b5a3cc" stroke-width="1"/><ellipse cx="120" cy="175" rx="47" ry="6" fill="#282037" opacity=".55"/>'+shapes[shape]+'</svg>';
 const url='data:image/svg+xml,'+encodeURIComponent(svg);
 cache.set(key,url);return url;
}
