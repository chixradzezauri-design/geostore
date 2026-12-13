import test from 'node:test';
import assert from 'node:assert/strict';
import {nexusGestureView,nexusKeyboardView} from '../src/utils/nexusGestures.js';
import {readFileSync} from 'node:fs';
const view={angle:350,tilt:12,zoom:1},p=(x,y)=>({x,y});
test('direct drag wraps horizontal angle and clamps vertical tilt',()=>{
 assert.deepEqual(nexusGestureView(view,[p(0,0)],[p(20,200)],360),{angle:10,tilt:30,zoom:1});
 assert.deepEqual(nexusGestureView(view,[p(0,0)],[p(-360,-200)],360),{angle:350,tilt:-30,zoom:1});
 assert.equal(nexusGestureView(view,[p(0,0)],[p(NaN,0)],360),null);
});
test('pinch shares the five bounded zoom steps, not browser zoom',()=>{
 const initial=[p(0,0),p(100,0)];
 assert.deepEqual(nexusGestureView(view,initial,[p(0,0),p(150,0)],320),{...view,zoom:1.5});
 assert.equal(nexusGestureView(view,initial,[p(0,0),p(900,0)],320).zoom,2);
 assert.equal(nexusGestureView({...view,zoom:2},initial,[p(0,0),p(10,0)],320).zoom,1);
 assert.deepEqual(nexusGestureView(view,[p(0,0),p(2,0)],initial,320),view);
 assert.equal(nexusGestureView(view,initial,[p(0,0)],320),null);
});
test('keyboard has bounded rotation, tilt, zoom and reset without global interception',()=>{
 assert.equal(nexusKeyboardView(view,'ArrowRight').angle,5);assert.equal(nexusKeyboardView({...view,tilt:30},'ArrowUp').tilt,30);
 assert.equal(nexusKeyboardView(view,'=').zoom,1.25);assert.equal(nexusKeyboardView({...view,zoom:2},'+').zoom,2);
 assert.deepEqual(nexusKeyboardView(view,'Home'),{angle:0,tilt:12,zoom:1});assert.equal(nexusKeyboardView(view,'Tab'),null);
 const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8'),viewer=read('src/components/NexusModelViewer.jsx');
 for(const token of ['setPointerCapture','onPointerCancel={pointerEnd}','onLostPointerCapture={pointerEnd}','aria-describedby={hintId}','onZoomChange?.(next.zoom)'])assert.ok(viewer.includes(token));
 assert.ok(read('src/components/NexusExperience.jsx').includes('onZoomChange={setZoom}'));assert.ok(read('tests/browser/adminWorkspaceSmoke.mjs').includes('Mouse drag rotates the actual model'));
});
