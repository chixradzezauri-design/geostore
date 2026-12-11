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

export function bannerDirectory(list,search='',filter='all'){
 const rows=Array.isArray(list)?list:[];
 const query=String(search||'').trim().toLocaleLowerCase();
 const mode=['with','without'].includes(filter)?filter:'all';
 const hasImage=b=>Boolean(String(b?.image||'').trim());
 return {total:rows.length,withImage:rows.filter(hasImage).length,filtered:Boolean(query||mode!=='all'),
 rows:rows.map((banner,index)=>({banner,index})).filter(({banner})=>banner && (!query||[banner.title,banner.subtitle].some(v=>String(v||'').toLocaleLowerCase().includes(query))) && (mode==='all'||(mode==='with')===hasImage(banner)))};
}

export function moveBannerInDirectory(previous,id,direction){
 if(!Array.isArray(previous)||![-1,1].includes(direction))return previous;
 const index=previous.findIndex(b=>b?.id===id),target=index+direction;
 if(index<0||target<0||target>=previous.length)return previous;
 const rows=[...previous];
 [rows[index],rows[target]]=[rows[target],rows[index]];
 return rows;
}
