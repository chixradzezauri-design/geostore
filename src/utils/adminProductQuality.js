import {fashionAttributeProfile} from './adminFashionAttributes.js';
const text=value=>typeof value==='string'?value.trim():'';
const validOptions=(value,limit=30)=>Array.isArray(value)&&value.length>0&&value.length<=limit&&value.every(item=>text(item)&&text(item).length<=40)&&new Set(value.map(item=>text(item).normalize('NFC').toLocaleLowerCase())).size===value.length;
const validPrice=value=>value!=null&&String(value).trim()!==''&&/^\d+(?:\.\d{1,2})?$/.test(String(value).trim())&&Number(value)<=1000000000;
const basic='geostore-product-form',description='admin-unified-product-description',attributes='admin-unified-product-attributes',gallery='admin-unified-product-gallery';
export function reviewAdminProductQuality(product,categories) {
 const p=product||{};
 const issues=[];
 let checks=0;
 const check=(pass,key,label,target,group)=>{checks++;if(!pass)issues.push({key,label,target,group});};
 check(text(p.name).length>0&&text(p.name).length<=160,'name','შეამოწმეთ პროდუქტის სახელი',basic,'basic');
 const category=text(p.category);
 check(Boolean(category)&&category.length<=80&&(!Array.isArray(categories)||categories.length===0||categories.some(row=>row?.name===category)),'category','შეამოწმეთ კატეგორია',basic,'basic');
 check(validPrice(p.priceGEL??p.price_gel),'price','შეამოწმეთ მიმდინარე ფასი',basic,'basic');
 check(Boolean(text(p.description)),'description','დაამატეთ აღწერა',description,'description');
 const tags=Array.isArray(p.tags)?p.tags:typeof p.tags==='string'?p.tags.split(','):[];
 check(validOptions(tags.map(tag=>typeof tag==='string'?tag.trim():tag).filter(tag=>tag!=='')),'tags','დაამატეთ ან შეამოწმეთ საძიებო ტეგები',description,'description');
 const images=Array.isArray(p.gallery)?p.gallery:[];
 check(Boolean(text(p.image)||images.some(value=>text(value))),'photo','დაამატეთ პროდუქტის ფოტო',gallery,'photos');
 check(Boolean(text(p.brand)),'brand','მიუთითეთ ბრენდი, თუ ცნობილია',basic,'attributes');
 const profile=fashionAttributeProfile(categories,category);
 if(profile){
  check(Boolean(text(p.material)),'material','მიუთითეთ მასალა, თუ ცნობილია',attributes,'attributes');
  if(profile.title!=='აქსესუარების მახასიათებლები'){
   check(validOptions(p.availableSizes??p.available_sizes),'sizes','შეამოწმეთ ხელმისაწვდომი ზომები',attributes,'attributes');
   check(validOptions(p.availableColors??p.available_colors),'colors','შეამოწმეთ ხელმისაწვდომი ფერები',attributes,'attributes');
  }
 }
 return {issues,checks,score:Math.round((checks-issues.length)*100/checks)};
}
export function matchesAdminProductQuality(review,filter='all'){
 if(filter==='all')return true;
 if(!review)return false;
 if(filter==='complete')return review.issues.length===0;
 if(filter==='review')return review.issues.length>0;
 if(filter==='photos'||filter==='attributes')return review.issues.some(issue=>issue.group===filter);
 return false;
}
export function summarizeAdminProductQuality(reviews){
 const rows=Array.isArray(reviews)?reviews.filter(Boolean):[];
 return {total:rows.length,complete:rows.filter(row=>matchesAdminProductQuality(row,'complete')).length,review:rows.filter(row=>matchesAdminProductQuality(row,'review')).length,photos:rows.filter(row=>matchesAdminProductQuality(row,'photos')).length,attributes:rows.filter(row=>matchesAdminProductQuality(row,'attributes')).length};
}
