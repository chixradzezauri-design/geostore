// WebGL 1 renderer with depth testing, smooth normals and studio material shading.
// Owns only one optional canvas; no persistent animation or global side effects.
import {createNexusSurfaceMap,NEXUS_SURFACE_SIZE,addNexusTangents} from './nexusSurfaceMaps.js';
export const NEXUS_VERTEX_SHADER=`
precision highp float;
attribute vec3 aPosition;
attribute vec3 aNormal;
attribute vec3 aColor;
attribute vec2 aMaterial;
attribute vec2 aUV;
attribute vec4 aTangent;
uniform vec2 uRotation;
uniform float uZoom;
uniform float uAspect;
varying mediump vec3 vNormal;
varying mediump vec3 vColor;
varying mediump vec3 vPos;
varying mediump vec2 vMaterial;
varying mediump vec3 vLocal;
varying mediump vec2 vUV;
varying mediump vec3 vLocalNormal;
varying mediump vec4 vTangent;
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
export const NEXUS_FRAGMENT_SHADER=`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying mediump vec3 vNormal;
varying mediump vec3 vColor;
varying mediump vec3 vPos;
varying mediump vec2 vMaterial;
varying mediump vec3 vLocal;
varying mediump vec2 vUV;
varying mediump vec3 vLocalNormal;
varying mediump vec4 vTangent;
uniform sampler2D uTexture;
uniform sampler2D uNormalMap;
uniform sampler2D uMetalRoughMap;
uniform sampler2D uSurfaceMap;
uniform vec4 uMapFlags; // base, normal, metallic-roughness, procedural
uniform float uNormalScale;
const float PI=3.14159265;
vec3 srgbToLinear(vec3 c){return mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(vec3(.04045),c));}
vec3 linearToSrgb(vec3 c){return mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(vec3(.0031308),c));}
// Analytic studio softbox reflections, broadened by material roughness.
// This is an approximation, not a measured HDR environment or ray tracing.
float softbox(vec3 r,vec3 axis,float rough,float size){
 float exponent=mix(size,2.,rough*rough);
 return pow(max(dot(r,axis),0.),exponent)*mix(1.,.42,rough);
}
vec3 studioEnvironment(vec3 r,float rough){
 vec3 env=mix(vec3(.075,.085,.11),vec3(.24,.27,.31),smoothstep(-.65,.85,r.y));
 env+=vec3(1.25,1.16,1.02)*softbox(r,normalize(vec3(-.5,.75,.85)),rough,34.);
 env+=vec3(.48,.64,.85)*softbox(r,normalize(vec3(.85,.15,.55)),rough,20.);
 env+=vec3(.78,.68,.52)*softbox(r,normalize(vec3(.4,.5,-.9)),rough,26.);
 return env;
}
vec3 studioToneMap(vec3 c){return clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);}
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
 // Imported factors were square-root encoded by the GLB loader; demo colors are sRGB.
 vec3 base=mix(vColor*vColor,srgbToLinear(vColor),uMapFlags.w)*mix(vec3(1.),srgbToLinear(tex),uMapFlags.x);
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
 float hemi=.18+.18*(n.y*.5+.5);
 float nv=clamp(dot(n,v),0.,1.);
 vec3 f0=mix(vec3(.04),base,metal),f=f0+(max(vec3(1.-rough),f0)-f0)*pow(1.-nv,5.);
 vec3 reflection=studioEnvironment(reflect(-v,n),rough);
 rgb+=base*hemi*(1.-metal)*(1.-f)+reflection*f*mix(.78,.35,rough);
 // Exposure and filmic highlight roll-off, then explicit linear-to-sRGB conversion.
 gl_FragColor=vec4(linearToSrgb(studioToneMap(max(rgb,vec3(0.))*.8)),1.);
}`;
export function createNexusGpuRenderer(canvas,geometry){
 const gl=canvas.getContext('webgl',{alpha:true,antialias:true,depth:true,premultipliedAlpha:true,powerPreference:'low-power'});
 const batches=geometry instanceof Float32Array?[{vertices:geometry,bitmap:null,layout:11}]:Array.isArray(geometry)?geometry.map(b=>b.normalBitmap?({...b,vertices:addNexusTangents(b.vertices),layout:17}):({...b,layout:13})):[];
 if(!gl||!batches.length||batches.some(b=>!b.vertices.length))return null;
 const shaders=[],resources=[],textures=[];let program=null,disposed=false;
 const dispose=()=>{if(disposed)return;disposed=true;for(const {buffer} of resources){if(buffer)gl.deleteBuffer(buffer);}for(const texture of textures)if(texture)gl.deleteTexture(texture);if(program)gl.deleteProgram(program);for(const s of shaders)gl.deleteShader(s);};
 function compile(type,source){const s=gl.createShader(type);if(!s)throw Error('shader');shaders.push(s);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error('shader compile');return s;}
 try{
  const vs=compile(gl.VERTEX_SHADER,NEXUS_VERTEX_SHADER),fs=compile(gl.FRAGMENT_SHADER,NEXUS_FRAGMENT_SHADER);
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
  const pot=n=>n>0&&(n&(n-1))===0;
  const textureFor=(bitmap,fallback)=>{if(!bitmap)return fallback;if(!cache.has(bitmap))cache.set(bitmap,makeTexture(bitmap,null,bitmap.width,bitmap.height,pot(bitmap.width)&&pot(bitmap.height)));return cache.get(bitmap);};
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
    for(const {loc,size,offset} of attributes){if(offset+size>batch.layout){gl.disableVertexAttribArray(loc);if(size===4)gl.vertexAttrib4f(loc,1,0,0,0);else gl.vertexAttrib2f(loc,0,0);}else{gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,size,gl.FLOAT,false,batch.layout*4,offset*4);}}
    gl.drawArrays(gl.TRIANGLES,0,batch.count);
   }return gl.getError()===gl.NO_ERROR;
  }};
 }catch{dispose();return null;}
}
