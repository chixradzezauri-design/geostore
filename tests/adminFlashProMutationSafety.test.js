import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {getFlashMutationHeaders,parseFlashUpdatedCount} from '../src/utils/adminFlashMutationSafety.js';
const args={apiKey:'public-key',expectedUserId:'owner',loadSession:async()=>({data:{session:{access_token:'token',user:{id:'owner'}}}})};
test('price writes require the mounted authenticated principal without anon fallback',async()=>{
 assert.equal((await getFlashMutationHeaders(args)).Authorization,'Bearer token');
 for(const session of [null,{access_token:'token',user:{id:'other'}},{access_token:'',user:{id:'owner'}}])await assert.rejects(getFlashMutationHeaders({...args,loadSession:async()=>({data:{session}})}));
 await assert.rejects(getFlashMutationHeaders({...args,expectedUserId:null}));
 await assert.rejects(getFlashMutationHeaders({...args,loadSession:async()=>({error:Error('network')})}));
});
test('integer acknowledgement cannot be coerced from invalid JSON',()=>{
 for(const value of [null,false,'1',[],[1],{},-1,1.1,Infinity,Number.MAX_SAFE_INTEGER+1])assert.equal(parseFlashUpdatedCount(value),null);
 assert.equal(parseFlashUpdatedCount(0),0);
 assert.equal(parseFlashUpdatedCount(4,4),4);
 assert.equal(parseFlashUpdatedCount(5,4),null);
});
test('immediate price write rechecks mounted session after auth and warns on ambiguous response',()=>{
 const file=readFileSync(new URL('../src/components/AdminDashboardPro.jsx',import.meta.url),'utf8');
 const handler=file.split('const handleApplyFlashSale =')[1].split('const handlePrintInvoice')[0];
 assert.match(handler,/getFlashMutationHeaders/);
 assert.match(handler,/if \(!isCurrentAdminSession\(sessionVersion\)\) return;\s*requestSent = true;/);
 assert.doesNotMatch(handler,/getSupabaseHeaders\(/);
 assert.match(handler,/requestSent \?/);
});
