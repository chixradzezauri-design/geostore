// Deterministic offline conversion of the licensed source asset, vendored in binary chunks.
// No network, credentials or new dependencies. Original geometry and textures remain intact.
import {readFileSync,mkdirSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {createNexusSunglasses} from './prepareNexusSunglasses.mjs';
export const SOURCE_SHA='696dee7a453ec86294ed11f3f516f9cce79bc99b';
const PARTS=["973f4f47368178590d414f5489f02cecd0f68416","2703e4fa674341082f51bd0a2e48984f4ac09851","d727f646c241b46e4f3993715ad98de1689d13e5","7a1fa6fef859a0f865de0adb08d91ece865a69bc","ebf602d665e858dbdab246743e113c537179048f","90caa9d81667d736650914bfaeff84ca602d2c77","ea0aac05af77aa977f11e5b49e88851d97f7101a","06ca01b847530886d441e5eb4c428d422bc8508f","20bead1df309be2c555a8bcdd62d75b0707996f1","acda0117fa7bc8f3d45ad8ec213890f94379d944"];
const VARIANTS=[["midnight",5,"street"],["beach",7,"classic"],["street",8,"travel"]];
const hash=b=>createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex');
export function readSource(){
 const chunks=PARTS.map((sha,i)=>{const path=new URL('../assets/nexus-source/shopify-sneaker-'+String(i).padStart(2,'0')+'.bin',import.meta.url),b=readFileSync(path);if(hash(b)!==sha)throw Error('NEXUS asset part mismatch: '+i);return b;});
 const source=Buffer.concat(chunks);if(source.length!==7833592||hash(source)!==SOURCE_SHA)throw Error('NEXUS source integrity mismatch');return source;
}
export function createNexusAuthoredModels(){
 const source=readSource(),size=source.readUInt32LE(12),j=JSON.parse(source.subarray(20,20+size).toString('utf8')),start=28+size;
 if(source.readUInt32LE(0)!==0x46546c67||source.readUInt32LE(4)!==2||source.readUInt32LE(8)!==source.length||source.readUInt32LE(16)!==0x4e4f534a||source.readUInt32LE(24+size)!==0x004e4942||start+j.buffers[0].byteLength!==source.length)throw Error('Invalid source GLB');
 if(j.accessors[3].count!==68100||j.meshes.length!==1||j.meshes[0].primitives.length!==1)throw Error('Unexpected authored geometry');
 return VARIANTS.map(([variant,colorView,style])=>{
  const ids=[0,1,2,3,colorView,6];let offset=0;
  const views=ids.map(id=>{const v=j.bufferViews[id],next={...v,byteOffset:offset};if(v.buffer!==0||v.byteOffset+v.byteLength>j.buffers[0].byteLength)throw Error('Invalid source range');offset=(offset+v.byteLength+3)&~3;return next;});
  const bin=Buffer.alloc(offset);ids.forEach((id,i)=>{const v=j.bufferViews[id];source.copy(bin,views[i].byteOffset,start+v.byteOffset,start+v.byteOffset+v.byteLength);});
  const mat={name:variant,alphaMode:'OPAQUE',pbrMetallicRoughness:{baseColorFactor:[1,1,1,1],baseColorTexture:{index:0},roughnessFactor:.72,metallicFactor:0},normalTexture:{index:1,scale:1}};
  const model={asset:{version:'2.0',generator:'GEOSTORE NEXUS asset adaptation',copyright:'2021 Shopify, CC BY 4.0; adapted from Khronos Materials Variants Shoe'},buffers:[{byteLength:bin.length}],bufferViews:views,accessors:j.accessors,images:[{mimeType:'image/jpeg',bufferView:4},{mimeType:'image/jpeg',bufferView:5}],textures:[{source:0},{source:1}],materials:[mat],meshes:[{primitives:[{attributes:j.meshes[0].primitives[0].attributes,indices:3,material:0,mode:4}]}],nodes:[{mesh:0}],scenes:[{nodes:[0]}],scene:0};
  const json=Buffer.from(JSON.stringify(model)),jsonSize=(json.length+3)&~3,glb=Buffer.alloc(28+jsonSize+bin.length);
  glb.writeUInt32LE(0x46546c67,0);glb.writeUInt32LE(2,4);glb.writeUInt32LE(glb.length,8);glb.writeUInt32LE(jsonSize,12);glb.writeUInt32LE(0x4e4f534a,16);glb.fill(32,20,20+jsonSize);json.copy(glb,20);glb.writeUInt32LE(bin.length,20+jsonSize);glb.writeUInt32LE(0x004e4942,24+jsonSize);bin.copy(glb,28+jsonSize);
  return {variant,style,filename:'shopify-sneaker-'+variant+'-v1.glb',glb};
 });
}
export function prepareNexusAssets(){
 const dir=new URL('../public/nexus-models/',import.meta.url);mkdirSync(dir,{recursive:true});
 for(const {filename,glb} of [...createNexusAuthoredModels(),createNexusSunglasses()])writeFileSync(new URL(filename,dir),glb);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)prepareNexusAssets();
