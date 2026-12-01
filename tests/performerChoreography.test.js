import test from 'node:test';
import assert from 'node:assert/strict';
import {performerModelPose} from '../src/utils/mascotPerformerModel.js';
test('3D spin completes one turn and grip remains aligned in both rope actions',()=>{
 for(const action of ['rope','swing','spin','flip','stumble','sit','run'])for(const t of [0,.2,.75,1.5,3,6]){
  const p=performerModelPose('santa',t,'wave',action,false,3);
  assert.ok(Object.values(p).filter(v=>typeof v==='number').every(Number.isFinite));
  assert.ok(Math.abs(p.yaw)<=2*Math.PI);
  if(action==='rope'||action==='swing')assert.equal(p.grip,true);
  const reduced=performerModelPose('santa',t,'wave',action,true,3);
  assert.ok(Object.values(reduced).filter(v=>typeof v==='number').every(v=>v===0));
 }
 assert.equal(performerModelPose('santa',1.5,'wave','spin',false,3).yaw,Math.PI);
 assert.equal(performerModelPose('santa',3,'wave','spin',false,3).yaw,2*Math.PI);
});
