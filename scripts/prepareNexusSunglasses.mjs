// Offline adaptation of Eric Chadwick's CC BY 4.0 sunglasses geometry.
// Bake rigid transforms and remove all trademark textures from the delivered GLB.
// Original optical extensions are replaced with opaque, tinted PBR materials.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
export const SUNGLASSES_SOURCE_SHA='c4e26fe077a52cb7be504f4f381074f46711d2b1';
export function createNexusSunglasses(){
 const source=readFileSync(new URL('../assets/nexus-source/chadwick-sunglasses.glb',import.meta.url));
 const hash=createHash('sha1').update('blob '+source.length+'\0').update(source).digest('hex');
 if(hash!==SUNGLASSES_SOURCE_SHA||source.length!==371188||source.readUInt32LE(0)!==0x46546c67||source.readUInt32LE(4)!==2||source.readUInt32LE(8)!==source.length)throw Error('Sunglasses integrity mismatch');
 const size=source.readUInt32LE(12),j=JSON.parse(source.subarray(20,20+size).toString('utf8')),start=28+size;
 if(j.meshes.length!==8||j.nodes.length!==16||j.scenes[0].nodes.length!==8||source.readUInt32LE(24+size)!==0x004e4942)throw Error('Unexpected sunglasses structure');
 const views=[],accessors=[],chunks=[],primitives=[];let offset=0,triangles=0;
 function append(bytes,type,count,componentType,target){
  const index=views.length;views.push({buffer:0,byteOffset:offset,byteLength:bytes.length,target});chunks.push(bytes);
  const padded=(bytes.length+3)&~3;if(padded>bytes.length)chunks.push(Buffer.alloc(padded-bytes.length));offset+=padded;
  accessors.push({bufferView:index,componentType,count,type});return accessors.length-1;
 }
 function readAccessor(id,type,componentType){
  const a=j.accessors[id],v=j.bufferViews[a.bufferView],components=type==='VEC3'?3:1,bytes=componentType===5126?4:2;
  if(a.type!==type||a.componentType!==componentType||a.sparse||a.normalized||v.buffer!==0||!Number.isInteger(a.count)||a.count<=0||(v.byteStride??components*bytes)!==components*bytes)throw Error('Invalid source accessor');
  const from=start+(v.byteOffset||0)+(a.byteOffset||0),length=a.count*components*bytes;if(from<start||from+length>source.length||length>v.byteLength)throw Error('Invalid source range');
  return {count:a.count,bytes:Buffer.from(source.subarray(from,from+length))};
 }
 for(const root of j.scenes[0].nodes){
  const parent=j.nodes[root],m=parent.matrix,child=j.nodes[parent.children[0]];
  if(m.length!==16||!m.every(Number.isFinite)||parent.children.length!==1||!child||child.matrix||child.translation||child.rotation||child.scale)throw Error('Unexpected node transform');
  const p=j.meshes[child.mesh].primitives[0];if(p.mode!==4||j.meshes[child.mesh].primitives.length!==1)throw Error('Unsupported primitive');
  const pos=readAccessor(p.attributes.POSITION,'VEC3',5126),norm=readAccessor(p.attributes.NORMAL,'VEC3',5126),idx=readAccessor(p.indices,'SCALAR',5123);
  if(pos.count!==norm.count||idx.count%3)throw Error('Invalid mesh count');
  for(let i=0;i<pos.count;i++){
   const k=i*12,x=pos.bytes.readFloatLE(k),y=pos.bytes.readFloatLE(k+4),z=pos.bytes.readFloatLE(k+8),nx=norm.bytes.readFloatLE(k),ny=norm.bytes.readFloatLE(k+4),nz=norm.bytes.readFloatLE(k+8);
   const xyz=[m[0]*x+m[4]*y+m[8]*z+m[12],m[1]*x+m[5]*y+m[9]*z+m[13],m[2]*x+m[6]*y+m[10]*z+m[14]],n=[m[0]*nx+m[4]*ny+m[8]*nz,m[1]*nx+m[5]*ny+m[9]*nz,m[2]*nx+m[6]*ny+m[10]*nz],len=Math.hypot(...n);
   if(!xyz.every(Number.isFinite)||!Number.isFinite(len)||len<.001)throw Error('Invalid vertex');
   xyz.forEach((v,c)=>pos.bytes.writeFloatLE(v,k+c*4));n.forEach((v,c)=>norm.bytes.writeFloatLE(v/len,k+c*4));
  }
  for(let i=0;i<idx.count;i++)if(idx.bytes.readUInt16LE(i*2)>=pos.count)throw Error('Invalid index');
  const POSITION=append(pos.bytes,'VEC3',pos.count,5126,34962),NORMAL=append(norm.bytes,'VEC3',norm.count,5126,34962),indices=append(idx.bytes,'SCALAR',idx.count,5123,34963);
  // Bounds are required for standard glTF POSITION accessors.
  const min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];for(let i=0;i<pos.count;i++)for(let c=0;c<3;c++){const x=pos.bytes.readFloatLE(i*12+c*4);min[c]=Math.min(min[c],x);max[c]=Math.max(max[c],x);}Object.assign(accessors[POSITION],{min,max});
  primitives.push({attributes:{POSITION,NORMAL},indices,material:p.material,mode:4});triangles+=idx.count/3;
 }
 if(triangles!==13396)throw Error('Unexpected triangle count');
 const materials=[
  ['unbranded charcoal earhooks',[.022,.025,.029,1],.32,0],
  ['brushed gunmetal frame',[.48,.50,.52,1],.28,.85],
  ['neutral nosepads',[.25,.23,.21,1],.45,0],
  ['smoke interior lens',[.018,.027,.035,1],.22,.15],
  ['smoke exterior lens',[.026,.038,.049,1],.18,.35]
 ].map(([name,baseColorFactor,roughnessFactor,metallicFactor])=>({name,alphaMode:'OPAQUE',pbrMetallicRoughness:{baseColorFactor,roughnessFactor,metallicFactor}}));
 const bin=Buffer.concat(chunks),model={asset:{version:'2.0',generator:'GEOSTORE NEXUS adaptation',copyright:'2024 Eric Chadwick / Darmstadt Graphics Group GmbH, CC BY 4.0; trademark textures removed, transforms baked, optical materials adapted'},buffers:[{byteLength:bin.length}],bufferViews:views,accessors,materials,meshes:[{primitives}],nodes:[{mesh:0}],scenes:[{nodes:[0]}],scene:0};
 const json=Buffer.from(JSON.stringify(model)),jsonSize=(json.length+3)&~3,glb=Buffer.alloc(28+jsonSize+bin.length);
 glb.writeUInt32LE(0x46546c67,0);glb.writeUInt32LE(2,4);glb.writeUInt32LE(glb.length,8);glb.writeUInt32LE(jsonSize,12);glb.writeUInt32LE(0x4e4f534a,16);glb.fill(32,20,20+jsonSize);json.copy(glb,20);glb.writeUInt32LE(bin.length,20+jsonSize);glb.writeUInt32LE(0x004e4942,24+jsonSize);bin.copy(glb,28+jsonSize);
 return {filename:'chadwick-sunglasses-smoke-v1.glb',glb};
}
