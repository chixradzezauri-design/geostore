// WebGL 1 renderer with depth testing, smooth normals and studio material shading.
// Owns only one optional canvas; no persistent animation or global side effects.
import {createNexusSurfaceMap,NEXUS_SURFACE_SIZE,addNexusTangents} from './nexusSurfaceMaps.js';
const VS=`
attribute vec3 aPosition;
attribute vec3 aNormal;
attribute vec3 aColor;
attribute vec2 aMaterial;
attribute vec2 aUV;
attribute vec4 aTangent;
uniform vec2 uRotation;
uniform float uZoom;
uniform float uAspect;
varying vec3 vNormal;
varying vec3 vColor;
varying vec3 vPos;
varying vec2 vMaterial;
varying vec3 vLocal;
varying vec2 vUV;
varying vec3 vLocalNormal;
varying vec4 vTangent;
vec3 rotate(vec3 p){
 float a=uRotation.x,b=uRotation.y;
 float x=p.x*cos(a)+p.z*sin(a),z=p.z*cos(a)-p.x*sin(a);
 return vec3(x,-(p.y*cos(b)-z*sin(b)),p.y*sin(b)+z*cos(b));
}
void main(){
 vec3 p=rotate(aPosition);
 float w=4.5-p.z;
 float fit=min(1.,uAspect);
 gl_Position=vec4(p.x*3.4*uZoom*fit/uAspect,p.y*3.4*uZoom*fit,w*.96-.45,w);
 vNormal=rotate(aNormal);vColor=aColor;vPos=p;vMaterial=aMaterial;vLocal=aPosition;vUV=aUV;vLocalNormal=aNormal;vTangent=vec4(rotate(aTangent.xyz),-aTangent.w);
}`;
const FS=`
precision mediump float;
varying vec3 vNormal;
varying vec3 vColor;
varying vec3 vPos;
varying vec2 vMaterial;
varying vec3 vLocal;
varying vec2 vUV;
varying vec3 vLocalNormal;
varying vec4 vTangent;
uniform sampler2D uTexture;
uniform sampler2D uNormalMap;
uniform sampler2D uMetalRoughMap;
uniform sampler2D uSurfaceMap;
uniform vec4 uMapFlags; // base, normal, metallic-roughness, procedural
uniform float uNormalScale;
const float PI=3.14159265;
vec3 studioLight(vec3 n,vec3 v,vec3 l,vec3 base,float rough,float metal,vec3 intensity){
 vec3 h=normalize(l+v);
 float nv=max(dot(n,v),.001),nl=max(dot(n,l),0.),nh=max(dot(n,h),0.),vh=max(dot(v,h),0.);
 float a=rough*rough,a2=a*a,d=nh*nh*(a2-1.)+1.;
 float D=a2/max(PI*d*d,.001);
 float k=(rough+1.)*(rough+1.)*.125;
 float G=(nv/(nv*(1.-k)+k))*(nl/(nl*(1.-k)+k));
 vec3 f0=mix(vec3(.04),base,metal),F=f0+(1.-f0)*pow(1.-vh,5.);
 vec3 spec=D*G*F/max(4.*nv*nl,.001);
 vec3 diffuse=(1.-F)*(1.-metal)*base/PI;
 return (diffuse+spec)*nl*intensity;
}
void main(){
 vec3 n=normalize(vNormal),v=normalize(vec3(0.,0.,4.5)-vPos);
 float rough=clamp(vMaterial.x,.09,1.),metal=clamp(vMaterial.y,0.,1.);
 vec3 tex=texture2D(uTexture,fract(vUV)).rgb;
 vec3 base=vColor*vColor*mix(vec3(1.),tex*tex,uMapFlags.x);
 if(uMapFlags.y>.5&&abs(vTangent.w)>.5){
  vec3 t=normalize(vTangent.xyz-n*dot(n,vTangent.xyz)),b=cross(n,t)*sign(vTangent.w);
  vec3 map=texture2D(uNormalMap,fract(vUV)).rgb*2.-1.;
  map.xy*=uNormalScale;n=normalize(t*map.x+b*map.y+n*map.z);
 }
 if(uMapFlags.z>.5){vec3 mr=texture2D(uMetalRoughMap,fract(vUV)).rgb;rough=clamp(rough*mr.g,.09,1.);metal=clamp(metal*mr.b,0.,1.);}
 if(uMapFlags.w>.5){
  vec3 weight=pow(abs(normalize(vLocalNormal)),vec3(4.));weight/=max(dot(weight,vec3(1.)),.001);
  vec3 p=vLocal*3.;
  vec4 grain=texture2D(uSurfaceMap,fract(p.yz))*weight.x+texture2D(uSurfaceMap,fract(p.xz))*weight.y+texture2D(uSurfaceMap,fract(p.xy))*weight.z;
  float surface=mix(grain.g,grain.r,smoothstep(.44,.72,rough));
  surface=mix(surface,grain.a,smoothstep(.84,1.,rough));
  surface=mix(surface,grain.b,metal);
  base*=mix(.81,1.12,surface);rough=clamp(rough+(surface-.82)*.16,.09,1.);
 }
 vec3 rgb=studioLight(n,v,normalize(vec3(-.5,.75,.85)),base,rough,metal,vec3(3.1,2.95,2.7));
 rgb+=studioLight(n,v,normalize(vec3(.85,.15,.55)),base,rough,metal,vec3(1.05,1.20,1.48));
 rgb+=studioLight(n,v,normalize(vec3(.4,.5,-.9)),base,rough,metal,vec3(1.6,1.4,1.15));
 float hemi=.20+.15*(n.y*.5+.5);
 vec3 f0=mix(vec3(.04),base,metal),f=f0+(1.-f0)*pow(1.-max(dot(n,v),0.),5.);
 rgb+=base*hemi*(1.-metal*.55)+f*mix(.22,.08,rough);
 // Soft highlight roll-off instead of hard clipping.
 rgb=rgb/(vec3(1.)+rgb*.55);
 gl_FragColor=vec4(pow(clamp(rgb,0.,1.),vec3(.4545)),1.);
}`;
export function createNexusGpuRenderer(canvas,geometry){
 const gl=canvas.getContext('webgl',{alpha:true,antialias:true,depth:true,premultipliedAlpha:true,powerPreference:'low-power'});
 const batches=geometry instanceof Float32Array?[{vertices:geometry,bitmap:null,layout:11}]:Array.isArray(geometry)?geometry.map(b=>({...b,vertices:addNexusTangents(b.vertices),layout:17})):[];
 if(!gl||!batches.length||batches.some(b=>!b.vertices.length))return null;
 const shaders=[],resources=[],textures=[];let program=null,disposed=false;
 const dispose=()=>{if(disposed)return;disposed=true;for(const {buffer} of resources){if(buffer)gl.deleteBuffer(buffer);}for(const texture of textures)if(texture)gl.deleteTexture(texture);if(program)gl.deleteProgram(program);for(const s of shaders)gl.deleteShader(s);};
 function compile(type,source){const s=gl.createShader(type);if(!s)throw Error('shader');shaders.push(s);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error('shader compile');return s;}
 try{
  const vs=compile(gl.VERTEX_SHADER,VS),fs=compile(gl.FRAGMENT_SHADER,FS);
  program=gl.createProgram();gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('shader link');
  gl.useProgram(program);
  const attributes=[['aPosition',3,0],['aNormal',3,3],['aColor',3,6],['aMaterial',2,9],['aUV',2,11],['aTangent',4,13]].map(([name,size,offset])=>({loc:gl.getAttribLocation(program,name),size,offset}));
  if(attributes.some(a=>a.loc<0))throw Error('attribute');
  function makeTexture(bitmap,pixels,w=1,h=1,mip=false){
   const texture=gl.createTexture();textures.push(texture);if(!texture)throw Error('texture');
   gl.bindTexture(gl.TEXTURE_2D,texture);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
   if(bitmap)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,bitmap);else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,pixels);
   if(mip)gl.generateMipmap(gl.TEXTURE_2D);
   return texture;
  }
  const white=makeTexture(null,new Uint8Array([255,255,255,255])),flat=makeTexture(null,new Uint8Array([128,128,255,255]));
  const surfaceMap=makeTexture(null,createNexusSurfaceMap(),NEXUS_SURFACE_SIZE,NEXUS_SURFACE_SIZE,true),cache=new Map();
  const textureFor=(bitmap,fallback)=>{if(!bitmap)return fallback;if(!cache.has(bitmap))cache.set(bitmap,makeTexture(bitmap));return cache.get(bitmap);};
  for(const batch of batches){
   const buffer=gl.createBuffer();if(!buffer)throw Error('buffer');
   const resource={buffer,count:batch.vertices.length/batch.layout,layout:batch.layout};resources.push(resource);
   gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,batch.vertices,gl.STATIC_DRAW);
   resource.maps=[textureFor(batch.bitmap,white),textureFor(batch.normalBitmap,flat),textureFor(batch.metalRoughBitmap,white),surfaceMap];
   resource.flags=[batch.bitmap?1:0,batch.normalBitmap?1:0,batch.metalRoughBitmap?1:0,batch.layout===11?1:0];
   resource.normalScale=batch.normalScale??1;
  }
  for(const [i,name] of ['uTexture','uNormalMap','uMetalRoughMap','uSurfaceMap'].entries())gl.uniform1i(gl.getUniformLocation(program,name),i);
  const mapFlags=gl.getUniformLocation(program,'uMapFlags'),normalScale=gl.getUniformLocation(program,'uNormalScale');
  const rotation=gl.getUniformLocation(program,'uRotation'),zoomLoc=gl.getUniformLocation(program,'uZoom'),aspect=gl.getUniformLocation(program,'uAspect');
  gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.clearColor(0,0,0,0);
  return {dispose,draw(angle,tilt,zoom){
   if(disposed||gl.isContextLost())return false;
   const dpr=Math.min(2,Math.max(1,window.devicePixelRatio||1)),w=Math.max(1,Math.min(960,Math.round((canvas.clientWidth||320)*dpr))),h=Math.max(1,Math.min(720,Math.round((canvas.clientHeight||240)*dpr)));
   if(canvas.width!==w)canvas.width=w;if(canvas.height!==h)canvas.height=h;
   gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniform2f(rotation,angle*Math.PI/180,tilt*Math.PI/180);gl.uniform1f(zoomLoc,zoom);gl.uniform1f(aspect,w/h);for(const batch of resources){
    gl.bindBuffer(gl.ARRAY_BUFFER,batch.buffer);for(const [i,map] of batch.maps.entries()){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,map);}gl.uniform4fv(mapFlags,batch.flags);gl.uniform1f(normalScale,batch.normalScale);
    for(const {loc,size,offset} of attributes){if(offset>=11&&batch.layout===11){gl.disableVertexAttribArray(loc);if(size===4)gl.vertexAttrib4f(loc,1,0,0,0);else gl.vertexAttrib2f(loc,0,0);}else{gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,size,gl.FLOAT,false,batch.layout*4,offset*4);}}
    gl.drawArrays(gl.TRIANGLES,0,batch.count);
   }return gl.getError()===gl.NO_ERROR;
  }};
 }catch{dispose();return null;}
}
