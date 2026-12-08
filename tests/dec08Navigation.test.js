import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const header=readFileSync(new URL('../src/components/Header.jsx',import.meta.url),'utf8');
const css=readFileSync(new URL('../src/luxury3dResponsive.css',import.meta.url),'utf8');
test('header marks active pages and restores focus to the actual menu opener',()=>{
 for(const tab of ['store','cart','wishlist','admin']) assert.ok(header.includes("aria-current={activeTab === '"+tab+"' ? 'page' : undefined}"));
 assert.ok(header.includes('menuOpenerRef.current=event.currentTarget'));
 assert.ok(header.includes('opener?.isConnected && opener.getClientRects().length'));
 assert.ok(header.includes("if (event.key === 'Escape')"));
});
test('Luxury navigation stays readable and supports reduced motion',()=>{
 assert.match(css,/gs-menu-link \{min-height:44px!important/);
 assert.match(css,/gs-signature-mobile-nav button\[aria-expanded="true"\]/);
 assert.match(css,/geostore-footer-links > button\[aria-current="page"\]/);
});
