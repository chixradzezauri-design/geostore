import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const view=readFileSync(new URL('../src/components/StoreView.jsx',import.meta.url),'utf8');
test('category photo fallback state is scoped to its entire candidate chain',()=>{
 assert.ok(view.includes('<CategoryPhotoAttempt key={JSON.stringify(candidates)}'));
 assert.ok(view.includes('function CategoryPhotoAttempt({candidates,priority,highPriority,className})'));
 assert.ok(view.includes('categoryPhotoDeliveryUrl(src,width),src,fallback'));
 assert.ok(view.includes('onError={()=>{setReady(false);setFailed(value=>value+1);}}'));
});
