import assert from 'node:assert/strict';
import {NEXUS_VERTEX_SHADER,NEXUS_FRAGMENT_SHADER} from '../../src/utils/nexusGpuRenderer.js';
// Test the exact production shaders independently of the optional SVG fallback.
// A genuinely unavailable WebGL context is reported explicitly, not as a GPU pass.
export async function runNexusShaderSmoke(browser){
 const page=await browser.newPage();
 try{
  const result=await page.evaluate(({vertex,fragment})=>{
   const canvas=document.createElement('canvas');canvas.width=64;canvas.height=64;
   const gl=canvas.getContext('webgl',{antialias:false,alpha:true,depth:true});
   if(!gl)return {available:false};
   const shaders=[],buffers=[],textures=[];let program;
   try{
    const compile=(type,source)=>{const shader=gl.createShader(type);shaders.push(shader);gl.shaderSource(shader,source);gl.compileShader(shader);if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));return shader;};
    program=gl.createProgram();gl.attachShader(program,compile(gl.VERTEX_SHADER,vertex));gl.attachShader(program,compile(gl.FRAGMENT_SHADER,fragment));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));gl.useProgram(program);
    const position=gl.getAttribLocation(program,'aPosition'),buffer=gl.createBuffer();buffers.push(buffer);gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,0,1,-1,0,0,1,0]),gl.STATIC_DRAW);gl.enableVertexAttribArray(position);gl.vertexAttribPointer(position,3,gl.FLOAT,false,0,0);
    for(const [name,values] of [['aNormal',[0,0,1]],['aColor',[.7,.55,.3]],['aUV',[.5,.5]],['aTangent',[1,0,0,0]]]){const loc=gl.getAttribLocation(program,name);gl.disableVertexAttribArray(loc);gl['vertexAttrib'+values.length+'fv'](loc,new Float32Array(values));}
    for(const [i,name] of ['uTexture','uNormalMap','uMetalRoughMap','uSurfaceMap'].entries()){const texture=gl.createTexture();textures.push(texture);gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,texture);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([255,255,255,255]));gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.uniform1i(gl.getUniformLocation(program,name),i);}
    const u=name=>gl.getUniformLocation(program,name);gl.uniform2f(u('uRotation'),0,0);gl.uniform1f(u('uAspect'),1);gl.uniform1f(u('uZoom'),1);gl.uniform1f(u('uNormalScale'),1);gl.uniform4f(u('uMapFlags'),0,0,0,0);
    gl.viewport(0,0,64,64);gl.enable(gl.DEPTH_TEST);
    const sample=(rough,metal)=>{gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.vertexAttrib2f(gl.getAttribLocation(program,'aMaterial'),rough,metal);gl.drawArrays(gl.TRIANGLES,0,3);const p=new Uint8Array(4);gl.readPixels(32,32,1,1,gl.RGBA,gl.UNSIGNED_BYTE,p);return Array.from(p);};
    const textile=sample(.8,0),metal=sample(.25,1);return {available:true,textile,metal,error:gl.getError()};
   }catch(error){return {available:true,failure:String(error)};}finally{for(const b of buffers)gl.deleteBuffer(b);for(const t of textures)gl.deleteTexture(t);if(program)gl.deleteProgram(program);for(const s of shaders)gl.deleteShader(s);gl.getExtension('WEBGL_lose_context')?.loseContext();}
  },{vertex:NEXUS_VERTEX_SHADER,fragment:NEXUS_FRAGMENT_SHADER});
  const engine=browser.browserType().name();
  if(!result.available){console.warn('NEXUS_GPU_UNAVAILABLE '+engine);return;}
  assert.ok(!result.failure,engine+' shader compile/link '+result.failure);
  assert.equal(result.error,0,engine+' GPU draw error');
  for(const p of [result.textile,result.metal]){assert.equal(p[3],255,engine+' opaque shaded triangle');assert.ok(p.slice(0,3).some(x=>x>10),engine+' shaded triangle is not black');}
  assert.notDeepEqual(result.textile,result.metal,engine+' material response differs');
  console.log('NEXUS_GPU_RENDER_PASS '+engine+' '+JSON.stringify(result));
 }finally{await page.close();}
}
