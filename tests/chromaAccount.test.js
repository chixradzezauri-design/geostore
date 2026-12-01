import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import postcss from 'postcss';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('CHROMA account styling leaves authenticated customer actions and password handling in existing components',()=>{
 const app=read('src/App.jsx'),modals=read('src/components/Modals.jsx');
 for(const token of ["activeTab === 'profile' && currentUser",'activeCartOwnerRef.current.userId===currentUser.id','handleRegisterPasskey','handleManageCustomerPasskeys','onClick={handleLogout}','CustomerPurchaseStatistics','CustomerPersonalOffers','CustomerOrderProgress','CustomerOrderRequest','handleFindSavedProduct(savedProd)','handleAddSavedProduct(savedProd)']) assert.ok(app.includes(token),token);
 for(const token of ['onSubmit={handleAuthSubmit}','onClick={onPasskeySignIn}','disabled={passkeyBusy}','supportsBrowserPasswordSave','autoComplete="on"','current-password','new-password','markAllNotificationsAsRead','setNotificationFilter(filter)','onOpenOrderHistory','onOpenSupportNotifications']) assert.ok(modals.includes(token),token);
});
test('CHROMA account styles are storefront-only and preserve stateful notification indicators',()=>{
 const css=postcss.parse(read('src/chromaAccount.css'));
 css.walkRules(rule=>{for(const s of rule.selectors)assert.ok(s.startsWith('[data-gs-storefront-theme="chroma"].geostore-shell.geostore-fashion-store'),s);rule.walkDecls('display',()=>assert.fail('Do not force account sections visible'));});
 for(const token of ['gs-password-manager','gs-passkey-action','gs-profile-order-row','gs-wishlist-actions'.replace('-actions','-add'),'[aria-pressed="true"]','[data-notification-unread="true"]','prefers-reduced-motion','font-size:16px'])assert.ok(css.toString().includes(token),token);
 assert.ok(read('src/main.jsx').includes("import './chromaAccount.css'"));
});
