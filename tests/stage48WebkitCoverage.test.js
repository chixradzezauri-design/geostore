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
  // Both engines and their OS dependencies must still be installed. The
  // split commands are equivalent to --with-deps, with bounded diagnostics.
  assert.match(workflow, /npm install --no-save --package-lock=false --ignore-scripts --no-audit --no-fund playwright@1\.56\.1/);
  const deps = /^\s*\.\/node_modules\/\.bin\/playwright install-deps chromium webkit\s*$/m;
  const browsers = /^\s*run: \.\/node_modules\/\.bin\/playwright install chromium webkit\s*$/m;
  assert.match(workflow, deps);
  assert.match(workflow, browsers);
  assert.ok(workflow.search(deps) < workflow.search(browsers), 'OS dependencies precede browser installation');
  assert.match(workflow, /name: Install Chromium and WebKit OS dependencies\n\s+timeout-minutes: 15/);
  assert.match(workflow, /name: Download pinned Chromium and WebKit browsers\n\s+timeout-minutes: 8/);
  assert.match(workflow, /^\s*run: node tests\/browser\/realStorefrontSmoke\.mjs\s*$/m);
  assert.doesNotMatch(workflow, /continue-on-error:\s*true/);
});
