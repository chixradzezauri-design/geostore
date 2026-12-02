import {normalizeAdminPanelVisualDesign} from './adminPanelVisualDesign.js';
import {applyAdminProfessionalDesign} from './adminProfessionalDesign.js';

// Emerald 3D Studio: a complete display projection, independent of historic per-device paint.
// Do not persist it merely because a user visits the admin.
export const ADMIN_STUDIO_PALETTE=Object.freeze({
 canvas:'#f0f1f2',panel:'#ffffff',surface:'#e9eeed',text:'#152229',muted:'#4d5d63',
 border:'#d8dfe0',accent:'#08765b',nav:'#202a32',navText:'#eef5f3',
 active:'#08765b',activeText:'#ffffff',inputBorder:'#718187'
});
const p=ADMIN_STUDIO_PALETTE;
export function resolveAdminStudioAppearance(raw){
 const saved=normalizeAdminPanelVisualDesign(raw);
 const baseline=applyAdminProfessionalDesign({});
 const theme={...baseline.theme,accent:p.accent,canvas:p.canvas,panel:p.panel,surface:p.surface,text:p.text,muted:p.muted,border:p.border,
  navActiveBackground:p.active,navActiveText:p.activeText,navInactiveBackground:p.nav,navInactiveText:p.navText,
  headerBackground:p.canvas,headerBorder:p.border,tableHeaderBackground:p.surface,tableHeaderText:p.muted,tableRowBackground:p.panel,tableRowHover:'#e2f3ec',
  filterBackground:p.panel,filterText:p.text,filterBorder:p.inputBorder,
  primaryButtonBackground:p.accent,primaryButtonText:'#ffffff',primaryButtonBorder:p.accent,
  inputBackground:p.panel,inputText:p.text,inputPlaceholder:p.muted,inputBorder:p.inputBorder,inputFocus:p.accent,
  contentCardBackground:p.panel,contentCardBorder:p.border,cardTitleText:p.text,cardMutedText:p.muted,cardShadowColor:'#b8c6c3',cardHoverBorder:p.accent,
  modalBackground:p.panel,modalText:p.text,modalBorder:p.border,modalOverlayBackground:'#152229',
  ...Object.fromEntries(['staff','inventory','analytics','orders','support','discounts','banners','categories','coupons'].flatMap(k=>[[k+'SectionBackground',p.panel],[k+'SectionBorder',p.border]]))
 };
 const layout={...baseline.layout,fontFamily:'georgian',titleFontSize:24,sidebarWidth:248,sectionGap:20,cardRadius:14,cardPadding:16,cardShadowBlur:10,headerRadius:12,headerPadding:14,navItemRadius:6,navItemPaddingY:9,buttonRadius:6,inputRadius:6,modalRadius:10};
 const components=Object.fromEntries(Object.entries(baseline.components).map(([k,v])=>[k,{...v,radius:14,padding:16,shadowBlur:10,backgroundColor:p.panel,borderColor:p.border,textColor:p.text}]));
 const elementStyles=Object.fromEntries(Object.entries(baseline.elementStyles).map(([k,v])=>[k,{...v,backgroundColor:p.panel,borderColor:p.border,textColor:p.text,borderRadius:12}]));
 return normalizeAdminPanelVisualDesign({...saved,theme,layout,components,elementStyles,responsive:{tablet:{},mobile:{}}});
}
