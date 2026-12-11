import { isValidImageDataUrl } from './imageSafety.js';

export function validateBannerEditorFields(form = {}) {
  const title=String(form.title || '').trim();
  const subtitle=String(form.subtitle || '').trim();
  const image=String(form.image || '').trim();
  if(!title || title.length>120 || subtitle.length>240) return {ok:false,message:'ბანერის სათაური სავალდებულოა (მაქსიმუმ 120 სიმბოლო), აღწერა კი მაქსიმუმ 240 სიმბოლო.'};
  if(image.startsWith('data:')) {
    if(image.length > 64 + 4 * Math.ceil((5 * 1024 * 1024) / 3) || !isValidImageDataUrl(image)) return {ok:false,message:'ფოტოს ფორმატი ან ზომა არასწორია (მაქს. 5 MB).'};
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

export function validateBannerDestination(value){
 const link=String(value||'').trim();
 if(!link)return {ok:true,link};
 try{
  const url=new URL(link);
  if(link.length>2048||!['http:','https:'].includes(url.protocol)||url.username||url.password)return {ok:false};
  return {ok:true,link};
 }catch{return {ok:false};}
}

export function bannerEditMatches(expected,current){
 return typeof expected==='string' && Boolean(current) && JSON.stringify(current)===expected;
}

export function bannerDraftStatus({photoBusy,formDirty,saving,publishing,conflict,revision,matches,published}={}){
 if(conflict)return {key:'conflict',title:'სხვა მოწყობილობაზე მონახაზი შეიცვალა',message:'თქვენი ცვლილებები არ გადაწერილა. შეადარეთ ახალი საერთო მონახაზი; ავტომატური გამოქვეყნება არ ხდება.'};
 if(publishing)return {key:'publishing',title:'გამოქვეყნება მიმდინარეობს…',message:'დაელოდეთ სერვერის დადასტურებას.'};
 if(saving)return {key:'saving',title:'მონახაზი ინახება…',message:'დაელოდეთ სერვერის დადასტურებას.'};
 if(photoBusy)return {key:'photo',title:'ფოტო მუშავდება…',message:'შენახვა დროებით შეჩერებულია.'};
 if(formDirty)return {key:'form',title:'ფორმაში შეუნახავი ცვლილებებია',message:'დაამატეთ ცვლილებები ადგილობრივ მონახაზში ან გააუქმეთ ფორმა.'};
 if(typeof revision!=='string'||!Number.isFinite(Date.parse(revision)))return {key:'unknown',title:'სერვერის მონახაზი დაუდასტურებელია',message:'სერვერზე შენახვის ან გამოქვეყნების წარმატება ჯერ არ დადასტურებულა.'};
 if(!matches)return {key:'local',title:'ადგილობრივი ცვლილებებია',message:'საერთო მონახაზი განსხვავდება ბოლო დადასტურებული ვერსიისგან.'};
 if(published)return {key:'published',title:'გამოქვეყნება დადასტურებულია',message:'ამ სესიაში სერვერმა დაადასტურა მიმდინარე საერთო ვერსიის გამოქვეყნება.'};
 return {key:'saved',title:'საერთო მონახაზი დადასტურებულია',message:'ადგილობრივი მონაცემები ემთხვევა ბოლო მიღებულ სერვერის მონახაზს. გამოქვეყნების სტატუსი ცალკე დასადასტურებელია.'};
}

export function bannerOrderMatches(rows,expected){
 if(!Array.isArray(rows)||!Array.isArray(expected)||rows.length!==expected.length)return false;
 return new Set(expected).size===expected.length && rows.every((row,i)=>row && typeof row.id==='string' && row.id===expected[i]);
}

export function removeBannerFromDirectory(rows,id,expected){
 if(!Array.isArray(rows))return rows;
 const matches=rows.filter(row=>row?.id===id);
 if(matches.length!==1||!bannerEditMatches(expected,matches[0]))return rows;
 return rows.filter(row=>row?.id!==id);
}
