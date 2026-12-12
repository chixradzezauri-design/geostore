// Offline, non-mutating candidate assessment. A report is not a licence or visual approval.
import {readFileSync,statSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {NEXUS_GLB_MAX_BYTES,NEXUS_GLB_MAX_VERTICES,parseNexusGlb,inspectNexusImageBudget} from '../src/utils/nexusGlb.js';
const MAX_SOURCE_BYTES=64*1024*1024;
const maxTriangles=NEXUS_GLB_MAX_VERTICES/3;
const arr=(x)=>Array.isArray(x)?x:[];
const integer=x=>Number.isSafeInteger(x)&&x>=0;
export function assessNexusCandidate(j,byteLength=null){
 if(!j||typeof j!=='object'||j.asset?.version!=='2.0')throw Error('Expected glTF 2.0');
 const blockers=new Set(),parts=[],meshes=arr(j.meshes),nodes=arr(j.nodes),accessors=arr(j.accessors),materials=arr(j.materials);
 if(meshes.length!==1||nodes.length!==1||arr(j.scenes).length!==1)blockers.add('bake-static-single-mesh');
 if(nodes.some(n=>['matrix','translation','rotation','scale','skin','weights','extensions'].some(k=>n?.[k]!==undefined)||arr(n?.children).length))blockers.add('bake-node-transforms');
 if(arr(j.animations).length||arr(j.skins).length||meshes.some(m=>m.weights!==undefined))blockers.add('remove-animation-and-rigging');
 if(arr(j.extensionsUsed).length||arr(j.extensionsRequired).length)blockers.add('adapt-extensions');
 if(arr(j.buffers).some(b=>b.uri!==undefined)||arr(j.images).some(i=>i.uri!==undefined))blockers.add('embed-external-resources');
 if(materials.some(m=>m.extensions||m.alphaMode&&m.alphaMode!=='OPAQUE'||m.pbrMetallicRoughness?.baseColorFactor?.[3]!==undefined&&m.pbrMetallicRoughness.baseColorFactor[3]!==1))blockers.add('adapt-opaque-materials');
 if(arr(j.images).length>8||arr(j.textures).length>8)blockers.add('reduce-texture-count');
 if(arr(j.bufferViews).length>128||accessors.length>128||materials.length>16)blockers.add('reduce-resource-count');
 if(byteLength!==null&&(!integer(byteLength)||byteLength>NEXUS_GLB_MAX_BYTES))blockers.add('reduce-file-size');
 let expanded=0,primitiveCount=0;
 // Count mesh instances, not merely unique mesh definitions. Orphan meshes remain an adaptation blocker.
 const instances=nodes.filter(n=>n?.mesh!==undefined);
 const selected=instances.length?instances.map(n=>n.mesh):meshes.map((_,i)=>i);
 for(const [instance,mi] of selected.entries()){
  if(!integer(mi)||!meshes[mi])throw Error('Invalid mesh reference');
  for(const [pi,p] of arr(meshes[mi].primitives).entries()){
   primitiveCount++;
   const pos=accessors[p.attributes?.POSITION],normal=accessors[p.attributes?.NORMAL],index=p.indices===undefined?pos:accessors[p.indices];
   if(!pos||!integer(pos.count)||!index||!integer(index.count))throw Error('Invalid accessor count');
   if(!normal||normal.count!==pos.count)blockers.add('supply-valid-normals');
   if((p.mode??4)!==4||index.count%3)blockers.add('triangulate');
   if(p.targets||p.extensions)blockers.add('adapt-primitive');
   expanded+=index.count;if(!Number.isSafeInteger(expanded))throw Error('Vertex count overflow');
   parts.push({instance,mesh:mi,primitive:pi,name:meshes[mi].name||null,material:materials[p.material]?.name||null,expandedVertices:index.count,triangles:(p.mode??4)===4&&index.count%3===0?index.count/3:null});
  }
 }
 if(!expanded)blockers.add('empty-geometry');
 if(expanded>NEXUS_GLB_MAX_VERTICES)blockers.add('reduce-expanded-geometry');
 if(primitiveCount>16)blockers.add('merge-compatible-primitives');
 const triangles=parts.every(p=>p.triangles!==null)?expanded/3:null;
 return {triangles,expandedVertices:expanded,primitiveCount,triangleBudget:maxTriangles,minimumTriangleReduction:triangles===null?null:Math.max(0,triangles-maxTriangles),blockers:[...blockers].sort(),parts:parts.sort((a,b)=>b.expandedVertices-a.expandedVertices),requiresBinaryValidation:true,requiresLicenceAndVisualReview:true};
}
export function auditNexusFile(file){
 const size=statSync(file).size;if(size>MAX_SOURCE_BYTES)throw Error('Candidate exceeds offline inspection budget');
 const bytes=readFileSync(file);
 if(bytes.length>=20&&bytes.readUInt32LE(0)===0x46546c67){
  if(bytes.readUInt32LE(4)!==2||bytes.readUInt32LE(8)!==bytes.length||bytes.readUInt32LE(16)!==0x4e4f534a)throw Error('Invalid GLB header');
  const n=bytes.readUInt32LE(12);if(n%4||20+n>bytes.length||n>1024*1024)throw Error('Invalid JSON chunk');
  const report=assessNexusCandidate(JSON.parse(bytes.subarray(20,20+n).toString('utf8')),bytes.length);
  try{const batches=parseNexusGlb(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength));report.imageBudget=inspectNexusImageBudget(batches);report.binaryCompatible=true;}
  catch{report.binaryCompatible=false;}
  return report;
 }
 const report=assessNexusCandidate(JSON.parse(bytes.toString('utf8')));return {...report,binaryCompatible:false};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 try{if(!process.argv[2])throw Error('Usage: node scripts/auditNexusCandidate.mjs <model.glb|model.gltf>');const report=auditNexusFile(process.argv[2]);console.log(JSON.stringify(report,null,2));if(!report.binaryCompatible)process.exitCode=2;}
 catch(error){console.error(error.message);process.exitCode=1;}
}
