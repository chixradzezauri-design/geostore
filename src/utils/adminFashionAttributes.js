import {isClothingProductCategory,isShoesProductCategory} from './productCategories.js';
// Category ancestry is for presentation only. Never rewrite stored category keys.
const profiles={
 clothing:{title:'ტანსაცმლის მახასიათებლები',materials:['ბამბა','პოლიესტერი','თეთრეული','შალი','დენიმი','ვისკოზა'],groups:[
 {label:'სტილი',values:['კლასიკური','ყოველდღიური','სპორტული','ოფიციალური']},
 {label:'თარგი',values:['Oversize','Regular fit','Slim fit','Relaxed fit']},
 {label:'სეზონი',values:['ზაფხული','ზამთარი','გაზაფხული','შემოდგომა']}]},
 shoes:{title:'ფეხსაცმლის მახასიათებლები',materials:['ნატურალური ტყავი','ხელოვნური ტყავი','ზამში','ტექსტილი','ბადე','რეზინი'],groups:[
 {label:'დანიშნულება',values:['ყოველდღიური','სპორტული','სარბენი','კლასიკური']},
 {label:'შეკვრა',values:['თასმები','ელვა','Velcro','შესაკრავის გარეშე']},
 {label:'სეზონი',values:['ზაფხული','ზამთარი','გაზაფხული','შემოდგომა']}]},
 accessories:{title:'აქსესუარების მახასიათებლები',materials:['ნატურალური ტყავი','ხელოვნური ტყავი','ტექსტილი','ლითონი','სილიკონი','პლასტმასი'],groups:[
 {label:'სტილი',values:['კლასიკური','ყოველდღიური','სპორტული','მინიმალისტური']},
 {label:'დანიშნულება',values:['მოგზაურობა','საჩუქარი','სამუშაო','ყოველდღიური გამოყენება']}]}
};
const norm=value=>String(value??'').normalize('NFC').trim().toLocaleLowerCase();
const family=value=>isShoesProductCategory(value)?'shoes':isClothingProductCategory(value)?'clothing':/აქსესუარ|accessor|ჩანთა|ჩანთ|ქამარ|საფულ|სამკაულ|საათ|სათვალ/i.test(norm(value))?'accessories':null;
export function fashionAttributeProfile(categories,storageName){
 const rows=Array.isArray(categories)?categories:[];
 let node=rows.find(row=>row?.name===storageName);
 const seen=new Set();
 // A matched parent family takes precedence over an ambiguous child label.
 let result=null;
 while(node&&!seen.has(String(node.id))){
  seen.add(String(node.id));
  result=family(node.name)||family(node.displayName)||result;
  if(!node.parentId)break;
  node=rows.find(row=>String(row?.id)===String(node.parentId));
 }
 const key=result||family(storageName);
 return key?profiles[key]:null;
}
export function fashionMaterialChoices(profile){return profile?.materials??[];}
const parsedTags=raw=>String(raw??'').split(',').map(value=>value.trim()).filter(Boolean);
export function fashionTagSelected(raw,value){return parsedTags(raw).some(tag=>norm(tag)===norm(value));}
export function appendFashionTag(raw,value){
 const tags=parsedTags(raw);
 const next=String(value??'').trim();
 if(!next||next.includes(',')||next.length>40||tags.length>=30||tags.some(tag=>tag.length>40)||new Set(tags.map(norm)).size!==tags.length||fashionTagSelected(raw,next))return null;
 const result=[...tags,next].join(', ');
 return result.length<=1000?result:null;
}
