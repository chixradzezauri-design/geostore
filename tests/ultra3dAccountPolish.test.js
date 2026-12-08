import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import postcss from 'postcss';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('account, navigation and empty-state polish is scoped to ULTRA',()=>{
 for(const name of ['ultra3dAccount','ultra3dNavigation','ultra3dCheckout']){
  const css=postcss.parse(read('src/'+name+'.css'));
  css.walkRules(rule=>{for(const s of rule.selectors)assert.ok(s.startsWith('[data-gs-storefront-theme="ultra-3d"]'),s);});
 }
 const account=read('src/ultra3dAccount.css'),navigation=read('src/ultra3dNavigation.css'),checkout=read('src/ultra3dCheckout.css');
 for(const token of ['repeat(3,minmax(0,1fr))','repeat(2,minmax(0,1fr))','gs-avatar-grid button[aria-pressed="true"]','gs-video-wishlist-empty .gs-wishlist-empty-icon'])assert.ok(account.includes(token),token);
 assert.ok(navigation.includes('.gs-menu-languages button[aria-pressed="true"]'));
 assert.ok(checkout.includes('.gs-cart-remove{min-width:44px!important;min-height:44px!important;}'));
});
test('existing account ownership and wishlist callbacks remain in place',()=>{
 const app=read('src/App.jsx'),avatar=read('src/components/CustomerAvatarStudio.jsx'),header=read('src/components/Header.jsx');
 for(const token of ['ownerAccess={adminAccess.is_admin===true}','isCurrentOwner={()=>activeCartOwnerRef.current.userId===currentUser.id}','onClick={() => handleAddSavedProduct(savedProd)}','onClick={() => toggleWishlist(savedProd)}'])assert.ok(app.includes(token),token);
 assert.ok(avatar.includes('if(!config.isCurrentOwner())return;'));
 assert.ok(avatar.includes('OWNER_AVATAR_IDS.includes(draft.id)'));
 assert.ok(header.includes('onClick={() => handleLangChange(lang)}'));
});
