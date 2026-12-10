import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('operations disclosure keeps native summary activation and decorative content does not intercept pointer hits',()=>{
 const app=read('src/components/AdminDashboardPro.jsx');
 const css=read('src/adminCommandDisclosure.css');
 assert.ok(app.includes("import '../adminCommandDisclosure.css';"));
 const summary=app.match(/<summary id="admin-reference-operations-label"[^>]*>/)?.[0];
 assert.ok(summary);
 assert.doesNotMatch(summary,/onClick|onKeyDown|onPointerDown/);
 assert.match(css,/\.admin-reference-operations > summary > \.admin-reference-operations-row \*\s*\{\s*pointer-events: none !important;/);
 assert.ok(read('tests/browser/adminWorkspaceSmoke.mjs').includes('Keyboard opens operations'));
});
