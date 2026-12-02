import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('dedicated performer visual gate uses built app and isolated browser fixture',()=>{
 const workflow=read('.github/workflows/performer-visual-review.yml'),test=read('tests/browser/performerVisualReview.mjs');
 for(const token of ['npm run build','playwright@1.56.1','mcr.microsoft.com/playwright:v1.56.1-noble','import {chromium,webkit} from "playwright"','for (const engine of [chromium,webkit])','await engine.launch({headless:true})','await browser.close()','run: node tests/browser/performerVisualReview.mjs','PERFORMER_CAPTURE_DIR','actions/upload-artifact@'])assert.ok(workflow.includes(token),token);
 assert.doesNotMatch(workflow,/playwright install --with-deps/,'visual gate must use preinstalled browsers');
 for(const token of ['chromaPublishedPurchaseFixture','stage49FixtureProductRows','gl.readPixels','probe.maxWidth<=384','probe.frames,1','geometry.hit,false','gs-product-dialog','assert.deepEqual(writes,[])','mode:\'unavailable\'','width:320','width:390','width:768','width:1440'])assert.ok(test.includes(token),token);
});
