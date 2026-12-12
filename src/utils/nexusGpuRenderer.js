// WebGL 1 renderer with depth testing, smooth normals and studio material shading.
// Owns only one optional canvas; no persistent animation or global side effects.
const VS=`
attribute vec3 aPosition;
attribute vec3 aNormal;
attribute vec3 aColor;
attribute vec2 aMaterial;
attribute vec2 aUV;
uniform vec2 uRotation;
uniform float uZoom;
uniform float uAspect;
varying vec3 vNormal;
varying vec3 vColor;
varying vec3 vPos;
varying vec2 vMaterial;
varying vec3 vLocal;
varying vec2 vUV;
vec3 rotate(vec3 p){
 float a=uRotation.x,b=uRotation.y;
 float x=p.x*cos(a)+p.z*sin(a),z=p.z*cos(a)-p.x*sin(a);
 return vec3(x,-(p.y*cos(b)-z*sin(b)),p.y*sin(b)+z*cos(b));
}
void main(){
 vec3 p=rotate(aPosition);
 float w=4.5-p.z;
 gl_Position=vec4(p.x*3.8*uZoom/uAspect,p.y*3.8*uZoom,w*.96-.45,w);
 vNormal=rotate(aNormal);vColor=aColor;vPos=p;vMaterial=aMaterial;vLocal=aPosition;vUV=aUV;
}`;
const FS=`
precision mediump float;
varying vec3 vNormal;
varying vec3 vColor;
varying vec3 vPos;
varying vec2 vMaterial;
varying vec3 vLocal;
varying vec2 vUV;
uniform sampler2D uTexture;
uniform float uHasTexture;
void main(){
 vec3 n=normalize(vNormal),v=normalize(vec3(0.,0.,4.5)-vPos);
 vec3 key=normalize(vec3(-.5,.75,.85)),fill=normalize(vec3(.85,.15,.55)),rim=normalize(vec3(.4,.5,-.9));
 float rough=vMaterial.x,metal=vMaterial.y;
 vec3 h=normalize(key+v);
 float diffuse=.30+.67*max(dot(n,key),0.)+.23*max(dot(n,fill),0.);
 float spec=pow(max(dot(n,h),0.),mix(85.,8.,rough))*mix(.55,.10,rough);
 float edge=pow(1.-max(dot(n,v),0.),3.)*.16+max(dot(n,rim),0.)*.15;
 float grain=(sin(vLocal.x*190.)*sin(vLocal.y*210.)*sin(vLocal.z*160.))*.025*rough;
 vec3 tex=texture2D(uTexture,fract(vUV)).rgb;
 vec3 base=vColor*vColor*mix(vec3(1.),tex*tex,uHasTexture);
 vec3 rgb=base*(diffuse+grain)*(1.-metal*.18)+spec*mix(vec3(.96,.95,.9),base,metal)+edge*vec3(.32,.39,.48);
 gl_FragColor=vec4(sqrt(clamp(rgb,0.,1.)),1.);
}`;
export function createNexusGpuRenderer(canvas,geometry){
 const gl=canvas.getContext('webgl',{alpha:true,antialias:true,depth:true,premultipliedAlpha:true,powerPreference:'low-power'});
 const batches=geometry instanceof Float32Array?[{vertices:geometry,bitmap:null,layout:11}]:Array.isArray(geometry)?geometry.map(b=>({...b,layout:13})):[];
 if(!gl||!batches.length||batches.some(b=>!b.vertices.length))return null;
 const shaders=[],resources=[];let program=null,disposed=false;
 const dispose=()=>{if(disposed)return;disposed=true;for(const {buffer,texture} of resources){if(buffer)gl.deleteBuffer(buffer);if(texture)gl.deleteTexture(texture);}if(program)gl.deleteProgram(program);for(const s of shaders)gl.deleteShader(s);};
 function compile(type,source){const s=gl.createShader(type);if(!s)throw Error('shader');shaders.push(s);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error('shader compile');return s;}
 try{
  const vs=compile(gl.VERTEX_SHADER,VS),fs=compile(gl.FRAGMENT_SHADER,FS);
  program=gl.createProgram();gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('shader link');
  gl.useProgram(program);
  const attributes=[['aPosition',3,0],['aNormal',3,3],['aColor',3,6],['aMaterial',2,9],['aUV',2,11]].map(([name,size,offset])=>({loc:gl.getAttribLocation(program,name),size,offset}));
  if(attributes.some(a=>a.loc<0))throw Error('attribute');
  for(const batch of batches){
   const buffer=gl.createBuffer(),texture=gl.createTexture();resources.push({buffer,texture,count:batch.vertices.length/batch.layout,layout:batch.layout,hasTexture:!!batch.bitmap});
   gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,batch.vertices,gl.STATIC_DRAW);
   gl.bindTexture(gl.TEXTURE_2D,texture);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
   if(batch.bitmap)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,batch.bitmap);else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([255,255,255,255]));
  }
  const sampler=gl.getUniformLocation(program,'uTexture'),hasTexture=gl.getUniformLocation(program,'uHasTexture');
  gl.uniform1i(sampler,0);
  const rotation=gl.getUniformLocation(program,'uRotation'),zoomLoc=gl.getUniformLocation(program,'uZoom'),aspect=gl.getUniformLocation(program,'uAspect');
  gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.clearColor(0,0,0,0);
  return {dispose,draw(angle,tilt,zoom){
   if(disposed||gl.isContextLost())return false;
   const dpr=Math.min(2,Math.max(1,window.devicePixelRatio||1)),w=Math.max(1,Math.min(960,Math.round((canvas.clientWidth||320)*dpr))),h=Math.max(1,Math.min(720,Math.round((canvas.clientHeight||240)*dpr)));
   if(canvas.width!==w)canvas.width=w;if(canvas.height!==h)canvas.height=h;
   gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniform2f(rotation,angle*Math.PI/180,tilt*Math.PI/180);gl.uniform1f(zoomLoc,zoom);gl.uniform1f(aspect,w/h);for(const batch of resources){
    gl.bindBuffer(gl.ARRAY_BUFFER,batch.buffer);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,batch.texture);gl.uniform1f(hasTexture,batch.hasTexture?1:0);
    for(const {loc,size,offset} of attributes){if(offset===11&&batch.layout===11){gl.disableVertexAttribArray(loc);gl.vertexAttrib2f(loc,0,0);}else{gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,size,gl.FLOAT,false,batch.layout*4,offset*4);}}
    gl.drawArrays(gl.TRIANGLES,0,batch.count);
   }return gl.getError()===gl.NO_ERROR;
  }};
 }catch{dispose();return null;}
}
