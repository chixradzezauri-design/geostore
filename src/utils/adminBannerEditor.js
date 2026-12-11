import { isValidImageDataUrl } from './imageSafety.js';

export function validateBannerEditorFields(form = {}) {
  const title=String(form.title || '').trim();
  const subtitle=String(form.subtitle || '').trim();
  const image=String(form.image || '').trim();
  if(!title || title.length>120 || subtitle.length>240) return {ok:false,message:'ბანერის სათაური სავალდებულოა (მაქსიმუმ 120 სიმბოლო), აღწერა კი მაქსიმუმ 240 სიმბოლო.'};
  if(image.startsWith('data:')) {
    if(!isValidImageDataUrl(image)) return {ok:false,message:'ფოტოს ფორმატი ან ზომა არასწორია (მაქს. 5 MB).'};
    return {ok:true,title,subtitle,image};
  }
  if(image){
    try{
      const url=new URL(image);
      if(image.length>2048 || !['http:','https:'].includes(url.protocol) || url.username || url.password) throw Error('Invalid image URL');
    }catch{return {ok:false,message:'ბანერის ფოტოსთვის მიუთითეთ სწორი HTTPS ან HTTP ბმული (მაქს. 2048 სიმბოლო, ავტორიზაციის მონაცემების გარეშე).'};}
  }
  return {ok:true,title,subtitle,image};
}
