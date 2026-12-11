// Never fall back to the public anon token on a price-writing request.
export async function getFlashMutationHeaders({loadSession,apiKey,expectedUserId}){
 if(typeof expectedUserId!=='string'||!expectedUserId.trim()||typeof loadSession!=='function'||!apiKey)throw Error('ადმინისტრატორის სესია ვერ დადასტურდა.');
 const {data,error}=await loadSession();
 const session=data?.session;
 if(error||typeof session?.access_token!=='string'||!session.access_token.trim()||session.user?.id!==expectedUserId)throw Error('ადმინისტრატორის სესია შეიცვალა ან აღარ არის აქტიური.');
 return {apikey:apiKey,Authorization:'Bearer '+session.access_token,'Content-Type':'application/json',Prefer:'return=representation'};
}
// PostgREST scalar integer responses are JSON numbers, not coerced arrays/objects.
export function parseFlashUpdatedCount(value,maximum=null){
 return Number.isSafeInteger(value)&&value>=0&&(maximum===null||Number.isSafeInteger(maximum)&&maximum>=0&&value<=maximum)?value:null;
}
