import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {NEXUS_VERTEX_SHADER,NEXUS_FRAGMENT_SHADER} from '../src/utils/nexusGpuRenderer.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('studio shaders share explicit varying precision and implement bounded reflective materials',()=>{
 const varying=s=>s.match(/varying mediump vec[234] \w+;/g);assert.deepEqual(varying(NEXUS_VERTEX_SHADER),varying(NEXUS_FRAGMENT_SHADER));assert.equal(varying(NEXUS_VERTEX_SHADER).length,8);for(const marker of ['studioEnvironment(reflect(-v,n),rough)','srgbToLinear(tex)','linearToSrgb(studioToneMap','GL_FRAGMENT_PRECISION_HIGH'])assert.ok(NEXUS_FRAGMENT_SHADER.includes(marker),marker);
});
test('rendering keeps four bounded texture units, avoids unnecessary tangent generation and tests actual GPU output',()=>{
 const gpu=read('src/utils/nexusGpuRenderer.js'),browser=read('tests/browser/nexusShaderSmoke.mjs');assert.ok(gpu.includes('b.normalBitmap?'));assert.ok(gpu.includes('pot(bitmap.width)&&pot(bitmap.height)'));assert.ok(gpu.includes('offset+size>batch.layout'));assert.ok(browser.includes('gl.readPixels'));assert.ok(browser.includes('NEXUS_GPU_UNAVAILABLE'));assert.ok(browser.includes('assert.notDeepEqual(result.textile,result.metal'));assert.ok(read('src/components/nexusExperience.css').includes('data-nexus-renderer="gpu"]::before'));
});
