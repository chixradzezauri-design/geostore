// Bounded GLB 2.0 subset for reviewed, baked static assets only.
// No external buffers, URLs, scripts, animations, extensions or node transforms.
import {normalizeNexusModel} from './nexusStudio.js';
export const NEXUS_GLB_MAX_BYTES=8*1024*1024;
const MAX_VERTICES=180000;
const fail=()=>{throw Error('Unsupported or invalid NEXUS GLB');};
const integer=(x,min,max)=>Number.isInteger(x)&&x>=min&&x<=max;
const finite=(x,min,max)=>Number.isFinite(x)&&x>=min&&x<=max;
const list=(x,max)=>Array.isArray(x)&&x.length<=max?x:fail();
const lookup=(a,i)=>integer(i,0,a.length-1)?a[i]:fail();
export function parseNexusGlb(buffer){
 if(!(buffer instanceof ArrayBuffer)||buffer.byteLength<28||buffer.byteLength>NEXUS_GLB_MAX_BYTES)fail();
 const d=new DataView(buffer),n=buffer.byteLength;
 if(d.getUint32(0,true)!==0x46546c67||d.getUint32(4,true)!==2||d.getUint32(8,true)!==n)fail();
 let p=12,json=null,bin=null;
 while(p<n){if(p+8>n)fail();const size=d.getUint32(p,true),type=d.getUint32(p+4,true);p+=8;if(size%4||p+size>n)fail();if(type===0x4e4f534a&&json===null&&bin===null){if(size>256*1024)fail();json=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(new Uint8Array(buffer,p,size)).trim());}else if(type===0x004e4942&&json&&bin===null)bin=new Uint8Array(buffer,p,size);else fail();p+=size;}
 if(!json||!bin||json.asset?.version!=='2.0'||json.extensionsUsed?.length||json.extensionsRequired?.length||json.animations?.length||json.skins?.length||json.cameras?.length)fail();
 const buffers=list(json.buffers,1);
 if(buffers.length!==1||buffers[0].uri!==undefined||!integer(buffers[0].byteLength,1,bin.byteLength)||bin.byteLength-buffers[0].byteLength>3)fail();
 const views=list(json.bufferViews,128),accessors=list(json.accessors,128),materials=list(json.materials||[],16),images=list(json.images||[],8),textures=list(json.textures||[],8);
 const meshes=list(json.meshes,1),nodes=list(json.nodes,1),scenes=list(json.scenes,1);
 if(meshes.length!==1||nodes.length!==1||scenes.length!==1||json.scene!==undefined&&json.scene!==0||nodes[0].mesh!==0||nodes[0].children?.length||['matrix','translation','rotation','scale','skin','weights','extensions'].some(k=>nodes[0][k]!==undefined)||scenes[0].nodes?.length!==1||scenes[0].nodes[0]!==0||meshes[0].weights!==undefined)fail();
 function view(id){const v=lookup(views,id),offset=v.byteOffset??0;if(v.buffer!==0||!integer(offset,0,buffers[0].byteLength)||!integer(v.byteLength,1,buffers[0].byteLength-offset))fail();return {v,offset};}
 function accessor(id,type,components){
  const a=lookup(accessors,id);if(a.type!==type||a.sparse||a.normalized||!integer(a.count,1,MAX_VERTICES))fail();
  const bytes={5121:1,5123:2,5125:4,5126:4}[a.componentType];
  if(!bytes||type==='SCALAR'&&a.componentType===5126||type!=='SCALAR'&&a.componentType!==5126)fail();
  const {v,offset}=view(a.bufferView),start=a.byteOffset??0,stride=v.byteStride??bytes*components;
  if(!integer(start,0,v.byteLength)||!integer(stride,bytes*components,252)||stride%bytes||start%bytes||(offset+start)%bytes||start+(a.count-1)*stride+bytes*components>v.byteLength)fail();
  const dv=new DataView(bin.buffer,bin.byteOffset+offset+start,v.byteLength-start);
  return {count:a.count,get(i,k=0){if(!integer(i,0,a.count-1))fail();const at=i*stride+k*bytes;return a.componentType===5126?dv.getFloat32(at,true):a.componentType===5125?dv.getUint32(at,true):a.componentType===5123?dv.getUint16(at,true):dv.getUint8(at);}};
 }
 function imageBytes(id){const image=lookup(images,id);if(image.uri!==undefined||!['image/png','image/jpeg'].includes(image.mimeType))fail();const {v,offset}=view(image.bufferView);if(v.byteStride!==undefined||v.byteLength>3*1024*1024)fail();return {mime:image.mimeType,bytes:bin.slice(offset,offset+v.byteLength)};}
 const batches=[];let total=0,min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];
 for(const primitive of list(meshes[0].primitives,16)){
  if((primitive.mode??4)!==4||primitive.targets||primitive.extensions)fail();
  const attrs=primitive.attributes||{},pos=accessor(attrs.POSITION,'VEC3',3),normal=accessor(attrs.NORMAL,'VEC3',3),uv=attrs.TEXCOORD_0===undefined?null:accessor(attrs.TEXCOORD_0,'VEC2',2),idx=primitive.indices===undefined?null:accessor(primitive.indices,'SCALAR',1);
  if(normal.count!==pos.count||uv&&uv.count!==pos.count)fail();
  const count=idx?idx.count:pos.count;if(count%3||total+count>MAX_VERTICES)fail();total+=count;
  const mat=primitive.material===undefined?{}:lookup(materials,primitive.material);
  if(mat.extensions||mat.alphaMode&&mat.alphaMode!=='OPAQUE')fail();
  const pbr=mat.pbrMetallicRoughness||{},factor=pbr.baseColorFactor||[1,1,1,1],rough=pbr.roughnessFactor??1,metal=pbr.metallicFactor??1;
  if(!Array.isArray(factor)||factor.length!==4||!factor.every(x=>finite(x,0,1))||factor[3]!==1||!finite(rough,0,1)||!finite(metal,0,1))fail();
  let texture=null;
  if(pbr.baseColorTexture){if(!uv||pbr.baseColorTexture.extensions||(pbr.baseColorTexture.texCoord??0)!==0)fail();const t=lookup(textures,pbr.baseColorTexture.index);if(t.extensions)fail();texture=imageBytes(t.source);}
  const vertices=new Float32Array(count*13);
  for(let i=0;i<count;i++){const k=idx?idx.get(i):i,xyz=[0,1,2].map(c=>pos.get(k,c)),norm=[0,1,2].map(c=>normal.get(k,c)),length=Math.hypot(...norm),u=uv?uv.get(k,0):0,v=uv?uv.get(k,1):0;
   if(!xyz.every(x=>finite(x,-100000,100000))||!finite(length,.001,100)||!finite(u,-16,16)||!finite(v,-16,16))fail();
   for(let c=0;c<3;c++){min[c]=Math.min(min[c],xyz[c]);max[c]=Math.max(max[c],xyz[c]);}
   // Standard glTF is Y-up. Convert into the showroom's Y-down coordinate system.
   vertices.set([xyz[0],-xyz[1],xyz[2],norm[0]/length,-norm[1]/length,norm[2]/length,...factor.slice(0,3).map(x=>Math.sqrt(x)),rough,metal,u,v],i*13);
  }
  batches.push({vertices,texture});
 }
 if(!total)fail();const center=min.map((x,i)=>(x+max[i])/2),span=Math.max(...max.map((x,i)=>x-min[i]));if(!finite(span,.00001,200000))fail();
 for(const b of batches)for(let i=0;i<b.vertices.length;i+=13){b.vertices[i]=(b.vertices[i]-center[0])*1.85/span;b.vertices[i+1]=(b.vertices[i+1]+center[1])*1.85/span;b.vertices[i+2]=(b.vertices[i+2]-center[2])*1.85/span;}
 return batches;
}
export async function loadNexusGlb(path,signal){
 const safe=normalizeNexusModel(path);if(!safe)fail();
 const response=await fetch(safe,{signal,credentials:'omit',redirect:'error',referrerPolicy:'no-referrer'});
 if(!response.ok||!response.body||Number(response.headers.get('content-length')||0)>NEXUS_GLB_MAX_BYTES)fail();
 const reader=response.body.getReader(),chunks=[];let total=0;
 try{while(true){const {done,value}=await reader.read();if(done)break;total+=value.byteLength;if(total>NEXUS_GLB_MAX_BYTES){await reader.cancel();fail();}chunks.push(value);}}finally{reader.releaseLock();}
 const result=new Uint8Array(total);let offset=0;for(const chunk of chunks){result.set(chunk,offset);offset+=chunk.byteLength;}
 const batches=parseNexusGlb(result.buffer),decoded=[];
 try{for(const batch of batches){let bitmap=null;if(batch.texture){if(typeof createImageBitmap!=='function')fail();bitmap=await createImageBitmap(new Blob([batch.texture.bytes],{type:batch.texture.mime}));if(bitmap.width>2048||bitmap.height>2048||bitmap.width*bitmap.height>4194304){bitmap.close();fail();}}decoded.push({vertices:batch.vertices,bitmap});if(signal?.aborted)fail();}return decoded;}
 catch(error){for(const b of decoded)b.bitmap?.close();throw error;}
}
