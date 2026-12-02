import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const smoke = readFileSync(new URL('./browser/realStorefrontSmoke.mjs', import.meta.url), 'utf8');
const journeys = readFileSync(new URL('./browser/stage46PurchaseScenarios.mjs', import.meta.url), 'utf8');
const workflow = readFileSync(new URL('../.github/workflows/responsive-browser-smoke.yml', import.meta.url), 'utf8');

test('Stage48 runs the exact same isolated checkout scenario in WebKit at phone width', () => {
  assert.match(smoke, /import \{ chromium, webkit \} from 'playwright'/);
  assert.match(smoke, /webkit\.launch\(\{ headless: true \}\)/);
  assert.match(smoke, /runStage46ProductPurchaseScenarios\(browser, host, \[390\]\)/);
  assert.match(journeys, /export async function runStage46ProductPurchaseScenarios\(browser, host, widths = \[320, 390, 768, 1440\], \{chroma=false\} = \{\}\)/);
  assert.match(smoke, /runStage46ProductPurchaseScenarios\(browser,host,\[390\],\{chroma:true\}\)/);
  assert.match(journeys, /context\.route\(supabaseOrigin \+ '\/\*\*'/);
  // The official image supplies both browser binaries and OS libraries.
  // The exact matching JS package and actual two-engine launch remain mandatory.
  assert.match(workflow, /^\s*image: mcr\.microsoft\.com\/playwright:v1\.56\.1-noble\s*$/m);
  assert.match(workflow, /npm install --no-save --package-lock=false --ignore-scripts --no-audit --no-fund playwright@1\.56\.1/);
  assert.match(workflow, /name: Verify preinstalled Chromium and WebKit launch\n\s+timeout-minutes: 3/);
  assert.match(workflow, /for \(const engine of \[chromium,webkit\]\) \{ const browser = await engine\.launch\(\{headless:true\}\)/);
  assert.ok(workflow.indexOf('Verify preinstalled Chromium and WebKit launch') < workflow.indexOf('Verify phone, tablet, desktop widths'));
  assert.doesNotMatch(workflow, /playwright install-deps|playwright install --with-deps/);

  assert.match(workflow, /^\s*run: node tests\/browser\/realStorefrontSmoke\.mjs\s*$/m);
  assert.doesNotMatch(workflow, /continue-on-error:\s*true/);
});
