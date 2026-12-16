import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('editorial header independently opts in and keeps all commerce and search actions',()=>{
 const h=read('src/components/Header.jsx');
 for(const token of ["editorialFashionEnabled(visualDesign) && activeTab !== 'admin' && shoppingMode !== 'fast'","data-editorial-header={editorial?","const searchVisible = editorial ||","goTo('wishlist')","goTo('cart')","onClick={openProfile}","setSearchQuery?.(''); searchInputRef.current?.focus()","setSelectedCategory?.(name); goTo('store')","SignatureMobileNav"])assert.ok(h.includes(token),token);
});
test('editorial footer retains legal/support routes and mode isolation',()=>{
 const f=read('src/components/StorefrontFooter.jsx'),app=read('src/App.jsx'),css=read('src/components/editorialFashion.css');
 for(const token of ["editorialFashionEnabled(visualDesign)&&activeTab!=='admin'&&shoppingMode!=='fast'","setIsTermsOpen?.(true)","setActiveTab?.('privacy')","setIsWarrantyOpen?.(true)","onClick={onOpenSupport}"])assert.ok(f.includes(token),token);
 assert.ok(app.includes('<StorefrontFooter\n        shoppingMode={effectiveShoppingMode}'));
 assert.ok(css.includes('@container editorial-header (min-width:900px)'));assert.ok(css.includes('[data-editorial-footer="true"]'));
});
