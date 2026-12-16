import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import postcss from 'postcss';
import {chromaStorefrontScope,buildChromaDraft} from '../src/utils/chromaDesign.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('CHROMA footer uses existing legal and customer support actions in real and preview storefronts',()=>{
 const f=read('src/components/StorefrontFooter.jsx');
 for(const token of ['data-chroma-footer={!editorial&&chromaStorefrontScope(visualDesign, activeTab)','onClick={onOpenSupport}','setIsTermsOpen?.(true)',"setActiveTab?.('privacy')",'setIsWarrantyOpen?.(true)','footerTermsText','footerPrivacyText','footerWarrantyText','footerCopyrightText','styleFor(\'footer\')'])assert.ok(f.includes(token),token);
 assert.ok(read('src/App.jsx').includes('!showAdminWorkspace && <StorefrontFooter'));
 assert.ok(read('src/components/StorefrontVisualEditor.jsx').includes('!campaignOnly&&<StorefrontFooter'));
 const css=read('src/chromaFooter.css');
 for(const token of ['--gs-video-footer-backgroundColor','--gs-video-footer-color','--gs-video-footer-copyright-color','max-width:359px','data-gs-storefront-viewport="mobile"'])assert.ok(css.includes(token),token);
});
test('every CHROMA CSS rule has an explicit theme root and keeps lazy admin stylesheet slots unchanged',()=>{
 const names=readdirSync(new URL('../src/',import.meta.url)).filter(n=>/^chroma.*\.css$/.test(n));
 assert.ok(names.length>=10);
 const main=read('src/main.jsx');
 for(const name of names){
  assert.ok(main.indexOf("import './"+name+"'")>main.indexOf("import './storefrontVideoRedesign.css'"),name);
  postcss.parse(read('src/'+name)).walkRules(rule=>{
   for(const selector of rule.selectors)assert.ok(selector.startsWith('[data-gs-storefront-theme="chroma"]'),name+': '+selector);
  });
 }
 const order=['adminCssSlotStart.css','adminDashboard.css','adminDashboardSections.css','adminDashboardModals.css','adminDashboardPolish.css','adminCssSlotEnd.css','designSystemV2.css','videoAuditMobileAdmin.css','storefrontVideoRedesign.css'];
 for(let i=1;i<order.length;i++)assert.ok(main.indexOf("import './"+order[i]+"'")>main.indexOf("import './"+order[i-1]+"'"));
 assert.ok(read('src/utils/loadAdminCss.js').includes('slot.before(link)'));
 assert.equal(chromaStorefrontScope(buildChromaDraft({}),'admin'),undefined);
 assert.equal(chromaStorefrontScope({signature2026:true},'store'),undefined);
});
test('standalone CHROMA uses existing shared editorial layout without enabling admin styles',()=>{
 const app=read('src/App.jsx'),v=read('src/components/StoreView.jsx');
 assert.ok(app.includes("data-signature-commerce={activeTab !== 'admin' && (siteSettings?.visualDesign?.signature2026 === true || Boolean(storefrontThemeScope(siteSettings?.visualDesign, activeTab)))"));
 assert.ok(v.includes('const editorialHero = signatureHero || chromaHero || luxuryArtworkEnabled'));
 assert.ok(v.includes('data-signature-commerce={editorialHero ? "true" : undefined}'));
});
