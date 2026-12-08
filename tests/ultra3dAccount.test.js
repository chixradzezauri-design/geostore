import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import postcss from 'postcss';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('ULTRA account retains owner gates, saved products and original auth actions',()=>{
 const app=read('src/App.jsx'),modals=read('src/components/Modals.jsx'),wardrobe=read('src/components/AIDigitalWardrobe.jsx');
 for(const token of ["activeTab === 'profile' && currentUser",'activeCartOwnerRef.current.userId===currentUser.id','handleRegisterPasskey','handleManageCustomerPasskeys','onClick={handleLogout}','CustomerAvatarStudio','CustomerMarketingConsent','CustomerPurchaseStatistics','CustomerPersonalOffers','CustomerOrderProgress','CustomerOrderRequest','handleFindSavedProduct(savedProd)','handleAddSavedProduct(savedProd)','toggleWishlist(savedProd)'])assert.ok(app.includes(token),token);
 for(const token of ['onSubmit={handleAuthSubmit}','onClick={onPasskeySignIn}','disabled={passkeyBusy}','markAllNotificationsAsRead','setNotificationFilter(filter)','onOpenOrderHistory'])assert.ok(modals.includes(token),token);
 for(const token of ['WARDROBE_SYNC_ENABLED&&wardrobeOwnerId&&syncClient&&getSyncScope','onSubmit={handleAddItem}','gs-wardrobe-item-grid'])assert.ok(wardrobe.includes(token),token);
});
test('ULTRA account styles never leak to admin or force hidden account panels visible',()=>{
 const css=postcss.parse(read('src/ultra3dAccount.css'));
 css.walkRules(rule=>{for(const selector of rule.selectors)assert.ok(selector.startsWith('[data-gs-storefront-theme="ultra-3d"].geostore-shell.geostore-fashion-store'),selector);rule.walkDecls('display',()=>assert.fail('Do not override account visibility'));});
 for(const token of ['gs-wardrobe-add-form','gs-wishlist-sync-panel','gs-profile-marketing','gs-passkey-manager','[data-notification-unread="true"]','[aria-pressed="true"]','font-size:16px!important','prefers-reduced-motion:reduce'])assert.ok(css.toString().includes(token),token);
 assert.ok(read('src/main.jsx').includes("import './ultra3dAccount.css'"));
 assert.ok(read('src/components/WishlistSyncPanel.jsx').includes('gs-wishlist-sync-panel'));
 assert.ok(read('src/components/WardrobeAccountPanel.jsx').includes('gs-wardrobe-sync-panel'));
});
