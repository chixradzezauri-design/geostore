import test from 'node:test';
import assert from 'node:assert/strict';
import {assessNexusCandidate,auditNexusFile} from '../scripts/auditNexusCandidate.mjs';
import {createNexusSunglasses} from '../scripts/prepareNexusSunglasses.mjs';
import {mkdtempSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const fixture=()=>({asset:{version:'2.0'},meshes:[{name:'part',primitives:[{attributes:{POSITION:0,NORMAL:1},indices:2,material:0}]}],accessors:[{count:40000},{count:40000},{count:150003}],nodes:[{mesh:0},{mesh:0,translation:[1,0,0]}],scenes:[{nodes:[0,1]}],materials:[{name:'glass',alphaMode:'BLEND'}],extensionsUsed:['KHR_materials_transmission'],buffers:[{uri:'mesh.bin'}]});
test('candidate audit counts instanced triangles and reports minimum reduction without changing budgets',()=>{
 const j=fixture(),before=JSON.stringify(j),r=assessNexusCandidate(j,9000000);
 assert.equal(r.triangles,100002);assert.equal(r.triangleBudget,60000);assert.equal(r.minimumTriangleReduction,40002);
 for(const key of ['reduce-expanded-geometry','bake-static-single-mesh','bake-node-transforms','adapt-extensions','adapt-opaque-materials','embed-external-resources','reduce-file-size'])assert.ok(r.blockers.includes(key),key);
 assert.equal(JSON.stringify(j),before);assert.equal(r.requiresLicenceAndVisualReview,true);assert.equal(r.parts.length,2);
});
test('offline audit validates generated sunglasses binary against the real runtime parser',()=>{
 const folder=mkdtempSync(join(tmpdir(),'nexus-audit-'));
 try{const {filename,glb}=createNexusSunglasses(),file=join(folder,filename);writeFileSync(file,glb);const r=auditNexusFile(file);assert.equal(r.binaryCompatible,true);assert.equal(r.triangles,13396);assert.equal(r.minimumTriangleReduction,0);assert.deepEqual(r.blockers,[]);assert.equal(r.imageBudget.pixels,0);assert.equal(r.requiresLicenceAndVisualReview,true);}
 finally{rmSync(folder,{recursive:true,force:true});}
});
test('invalid references and missing counts cannot pass the candidate assessment',()=>{
 const j=fixture();j.nodes[0].mesh=999;assert.throws(()=>assessNexusCandidate(j));
 const k=fixture();k.accessors[2].count=NaN;assert.throws(()=>assessNexusCandidate(k));
});
