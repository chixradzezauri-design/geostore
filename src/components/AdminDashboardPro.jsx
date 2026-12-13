import {categoryDisplayName,categoryLabelConflict,newCategoryStorageName,categoryChoiceLabel,categoryLabelByStorageName} from '../utils/categoryIdentity.js';
import {localVendorDirectory} from '../utils/localVendorReview.js';
// src/components/AdminDashboardPro.jsx - Ultimate Full Elite Edition with Advanced Order Details Modal
import React, { useState, useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { 
  Shield, TrendingUp, DollarSign, PackageCheck, Bell, LogOut, 
  Plus, Trash2, Users, Store, Tag, Search, Star, Settings, Image as ImageIcon, Percent, Download, FolderTree, Megaphone, Send, Activity, Zap, Printer, HelpCircle,
  Smartphone, Laptop, Headphones, Watch, Tv, Speaker, Sparkles, Gamepad2, Tablet, LayoutDashboard, ShoppingCart, BarChart3, Truck, ShieldAlert, Footprints, Shirt, Gem, Cpu, ChevronRight, ChevronUp, ChevronDown, CornerDownRight, KeyRound, Layers, UserX, UserCheck, Edit3, Calculator, Wallet, UserCog, CheckSquare, Square, Eye, EyeOff, X 
} from 'lucide-react';

import { createClient } from '@supabase/supabase-js';
import { EMPTY_ADMIN_ACCESS, hasAdminPermission, hasAnyAdminAccess } from '../utils/adminAccess';
import { supabase } from '../supabaseClient';
import { matchesCustomerOrderRequestFilter } from '../utils/customerOrderRequest.js';
import { ADMIN_MFA_ROLLOUT_ENABLED } from '../utils/adminAuthCoordinator.js';
import { createSystemHistoryReader, SYSTEM_HISTORY_ENABLED } from '../utils/systemHistory.js';
const SystemMonitoringPanel = React.lazy(() => import('./SystemMonitoringPanel.jsx'));
import { listReactivationTotpFactors, verifyReactivationTotp } from '../utils/adminOrderReactivationMfa.js';
import { normalizeMfaCode } from '../utils/adminMfaView.js';
import { validateImageFile, isValidImageDataUrl } from '../utils/imageSafety';
import { optimizeProductImage, optimizeCategoryImage, readImageDataUrl } from '../utils/optimizeProductImage.js';
import { validateProductVariants, validateSizeColorInventoryVariants } from '../utils/productValidation';
import { getLowStockInventory, groupLowStockInventory, resolveProductCreatedAt } from '../utils/productOrdering';
import { collectReferencedProductImageUrls, collectReferencedOrderImageUrls, collectOrderProductIdsWithoutImageSnapshot } from '../utils/productImageCleanup';
import { normalizeOrderItems, normalizeOrderTotal, splitOrderRevenue } from '../utils/orderSafety';
import { getFinancialOrderEventDate, getFinancialDeliveryCharge, isReconciledOrderRevenue } from '../utils/financeOrderReconciliation.js';
import { getPaginationItems } from '../utils/pagination.js';
import { createAdminProductMatcher } from '../utils/adminProductSearch.js';
import { matchesAdminProductStatus, summarizeAdminProductStatuses } from '../utils/adminProductStatus.js';
import { adminCatalogueBrands, adminCataloguePriceRange, matchesAdminCatalogueFacets, compareAdminCatalogueProducts , adminCatalogueCategoryNames } from '../utils/adminCatalogueFacets.js';
import { validateAdminOptionDraft, countAdminVariantPairs, hasRemovedStockedPair } from '../utils/adminVariantDraftSafety.js';
import { adminVariantStockSummary, adminVariantDimensionValues, adminVariantVisibleRows, adminVariantPresetDraft, adminVariantColorSwatch } from '../utils/adminVariantStudio.js';
import { isConfirmedExpenseInsert, isConfirmedExpenseDelete, isExpenseAccessDeniedStatus } from '../utils/expenseMutationSafety.js';
import { getAuthenticatedExpenseHeaders, getRevalidatedExpenseAccessHeaders, getRevalidatedExpenseWriteHeaders, requireExpensePermission, requireExpensePrincipal } from '../utils/expenseRequestSecurity.js';
import { invalidateAdminSessionOperations } from '../utils/adminSessionLifecycle.js';
import { escapeSpreadsheetCsvCell, hasVerifiedExpenseLedgerRows } from '../utils/financeExportSafety.js';
import { createSecureId } from '../utils/secureId.js';
import { parseDeliveryFeeDrafts } from '../utils/deliveryFeeSafety.js';
import { buildLegacyMessagesPageUrl, getLegacyMessageCursor, mergeLegacyMessagePages } from '../utils/legacyMessageHistory.js';
import { isClothingProductCategory, isShoesProductCategory, supportsSizeColorInventoryCategory } from '../utils/productCategories.js';
import { mergeCrmCustomersFromOrders } from '../utils/adminCrm.js';
const StorefrontVisualEditor = React.lazy(() => import('./StorefrontVisualEditor'));
const AdminCharacterStudio = React.lazy(() => import('./AdminCharacterStudio.jsx'));
const NexusAdminEntry=React.lazy(()=>import('./NexusAdminEntry.jsx'));
import { fetchAdminCustomerDirectory, saveAdminCustomerCrmProfile } from '../utils/adminCustomerCrmApi.js';
import { buildInventoryReplenishmentPlan, filterInventoryReplenishmentPlan, calculateReplenishmentDraftPreview, sortInventoryReplenishmentPlan, calculateReplenishmentCoverage } from '../utils/inventoryReplenishment.js';
import { validateReplenishmentSettingsResponse, validateReplenishmentSaveResponse } from '../utils/replenishmentApiValidation.js';
const AdminPanelVisualEditor = React.lazy(() => import('./AdminPanelVisualEditor'));
import { ADMIN_PANEL_VISUAL_STORAGE_KEY, buildAdminPanelVisualStyle, DEFAULT_ADMIN_PANEL_VISUAL_DESIGN, loadAdminPanelVisualDesign, normalizeAdminPanelVisualDesign, saveAdminPanelVisualDesign } from '../utils/adminPanelVisualDesign.js';
import { fetchAdminPanelVisualDesign, saveAdminPanelVisualDesignToCloud } from '../utils/adminPanelVisualDesignApi.js';
import '../adminPanelVisualDesign.css';
import '../adminVideoRedesign.css';
import '../adminUnifiedWorkspace.css';
import { suggestedStaffPermissions, staffAccessChange } from '../utils/adminStaffRolePresets.js';
import {resolveAdminWorkspaceAppearance} from '../utils/adminProfessionalDesign.js';
import {resolveAdminStudioAppearance} from '../utils/adminStudioDesign.js';
import '../adminStudioWorkspace.css';
import '../adminBannerStudio.css';
import { validateBannerEditorFields, bannerDirectory, moveBannerInDirectory, bannerDraftStatus, bannerEditMatches, validateBannerDestination, removeBannerFromDirectory, bannerOrderMatches } from '../utils/adminBannerEditor.js';
import '../adminProductsStudio.css';
import '../adminCommandDisclosure.css';
import {activateAdminCommandDisclosure} from '../utils/adminCommandDisclosure.js';
import { galleryMovePhoto, galleryMovedIndex, galleryRemovedIndex, galleryReplacePhoto } from '../utils/adminProductGallery.js';
import { buildSimilarProductDraft } from '../utils/adminSimilarProduct.js';
import { fashionAttributeProfile, appendFashionTag, fashionTagSelected, fashionMaterialChoices } from '../utils/adminFashionAttributes.js';
import { reviewAdminProductQuality, summarizeAdminProductQuality, matchesAdminProductQuality } from '../utils/adminProductQuality.js';
import { groupAdminWorkspaceNavigation, adminWorkspaceNavigationLabel } from '../utils/adminWorkspaceNavigation.js';
import AdminEmeraldToolbar, { AdminEmeraldBrand, AdminEmeraldMobileNav } from './AdminEmeraldToolbar.jsx';
import AdminEmeraldOverview from './AdminEmeraldOverview.jsx';
import AdminFlashSchedule from './AdminFlashSchedule.jsx';
import AdminFlashPricePreview from './AdminFlashPricePreview.jsx';
import {previewFlashPrices,selectedFlashRows,isMalformedFlashSelection} from '../utils/adminFlashPricePreview.js';
import {getFlashMutationHeaders,parseFlashUpdatedCount} from '../utils/adminFlashMutationSafety.js';
import { classifyAdminFlashSales, previewFlashSaleWindow, formatFlashSaleTime, FLASH_SALE_HOURS } from '../utils/adminFlashSalePlanning.js';
import { compareBusinessPeriods, forecastBusinessSales, georgianBusinessDay } from '../utils/businessPeriodComparison.js';
import { analyzeBusinessCustomers } from '../utils/businessCustomerAnalytics.js';
import { analyzeBusinessCampaigns } from '../utils/businessCampaignAnalytics.js';
import { financeVisualWidths, financeVisualShare, financeBreakdownShares } from '../utils/financeVisualWidths.js';
import { financialPeriodContains, financialTrendBucket } from '../utils/financialReportingPeriod.js';
import { filterFinanceStockGroups } from '../utils/financeStockAlerts.js';
const AdminSupplierWorkspace = React.lazy(() => import('./AdminSupplierWorkspace'));
const AdminPurchaseWorkspace = React.lazy(() => import('./AdminPurchaseWorkspace'));
const AdminMarketingSegments = React.lazy(() => import('./AdminMarketingSegments.jsx'));

// Local Suspense keeps the surrounding workspace and navigation available.
function AdminSectionLoading({ label = 'განყოფილება იტვირთება…' } = {}){
  return <div data-admin-pro-feedback="loading" role="status" aria-live="polite" className="rounded-2xl border border-slate-700 bg-slate-900 p-4 text-sm text-slate-300"><span aria-hidden="true" className="admin-pro-loading-indicator" />{label}</div>;
}

// Display-only local fallback: never alters saved image data.
const ADMIN_THUMBNAIL_FALLBACK = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" rx="8" fill="#e7edf3"/><g fill="none" stroke="#526174" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="20" y="20" width="40" height="40" rx="5"/><circle cx="33" cy="33" r="4"/><path d="M21 53l12-12 9 9 8-8 10 10"/></g></svg>');
function AdminThumbnailImage({ src, alt = '', ...props }) {
  const [failed, setFailed] = useState(false);
  return <img {...props} src={failed ? ADMIN_THUMBNAIL_FALLBACK : src} alt={alt} data-admin-pro-image-fallback={failed ? 'true' : undefined} onError={failed ? undefined : () => setFailed(true)} />;
}
function AdminThumbnail({ src, ...props }) {
  return <AdminThumbnailImage key={src} src={src} {...props} />;
}

// Banner preview never mutates the draft and only requests an image after explicit action.
function BannerEditorPreview({image,title,subtitle}) {
  const [phase,setPhase] = useState('idle');
  const valid = useMemo(() => validateBannerEditorFields({title:'preview',subtitle:'',image}),[image]);
  const canLoad = valid.ok && image && (image.startsWith('data:') || new URL(image).protocol === 'https:');
  const [dimensions,setDimensions] = useState(null);
  return <section className="admin-banner-editor-preview" aria-label="ბანერის წინასწარი ნახვა">
    <div className="admin-banner-preview-copy"><strong>{title.trim() || 'ბანერის სათაური'}</strong>{subtitle.trim() && <p>{subtitle}</p>}</div>
    {canLoad && (phase === 'idle' || phase === 'error') && <button type="button" className="admin-workspace-secondary-action" onClick={() => setPhase('loading')}>ფოტოს წინასწარი ნახვა</button>}
    {canLoad && (phase === 'loading' || phase === 'ready') && <img src={image} alt="ბანერის წინასწარი ნახვა" referrerPolicy="no-referrer" decoding="async" onLoad={e => {setDimensions([e.currentTarget.naturalWidth,e.currentTarget.naturalHeight]);setPhase('ready');}} onError={() => {setDimensions(null);setPhase('error');}} />}
    {dimensions && phase === 'ready' && <p>ფოტოს ზომა: {dimensions[0]} × {dimensions[1]} px</p>}
    <p role="status">{!image ? 'ფოტოს ბმული არ არის მითითებული — დამატებისას გამოიყენება არსებული ნაგულისხმევი ფოტო.' : !valid.ok ? valid.message : !canLoad ? 'HTTP ფოტოს წინასწარი ნახვა არ არის ხელმისაწვდომი უსაფრთხო კავშირზე. გამოიყენეთ HTTPS.' : phase === 'loading' ? 'ფოტო იტვირთება…' : phase === 'error' ? 'ფოტო ვერ ჩაიტვირთა. შეამოწმეთ ბმული.' : phase === 'ready' ? 'ფოტო ჩაიტვირთა. ეს მხოლოდ წინასწარი ნახვაა.' : 'ფოტო ჩაიტვირთება მხოლოდ ღილაკზე დაჭერის შემდეგ.'}</p>
  </section>;
}

// Preview state is isolated from the category draft and the existing upload pipeline.
function CategoryStudioPhotoPreview({src,alt,pending,disabled,onRemove,removeLabel,originalSrc='',onApply,onUndo,canUndo=false,productPhoto=false}) {
  const [fit,setFit]=useState('contain');
  const [compare,setCompare]=useState(false);
  const [loaded,setLoaded]=useState(null);
  const [ratio,setRatio]=useState('original');
  const [positionX,setPositionX]=useState(50);
  const [positionY,setPositionY]=useState(50);
  const [quality,setQuality]=useState(90);
  const [edge,setEdge]=useState(1600);
  const [notice,setNotice]=useState('');
  const imageRef=useRef(null);
  const activeSource=compare&&originalSrc?originalSrc:src;
  const info=loaded?.src===activeSource?loaded:null;
  const dataHeader=activeSource.match(/^data:image\/(jpeg|png|webp|gif);base64,/i);
  const bytes=dataHeader?Math.floor((activeSource.length-dataHeader[0].length)*3/4)-(activeSource.endsWith('==')?2:activeSource.endsWith('=')?1:0):null;
  const canEdit=!compare&&Boolean(dataHeader)&&dataHeader[1].toLowerCase()!=='gif';
  const targetRatio=ratio==='square'?1:ratio==='landscape'?4/3:ratio==='wide'?16/9:null;
  const cropActive=canEdit&&targetRatio!==null;
  const applyPhoto=()=>{
    if(disabled||pending||!canEdit||!info?.width||!info?.height||info.error)return;
    const image=imageRef.current?.querySelector('img');
    if(!image||image.dataset.adminProImageFallback==='true'||!image.complete||image.naturalWidth!==info.width||image.naturalHeight!==info.height)return;
    if(info.width*info.height>20_000_000){setNotice('ფოტო ზედმეტად დიდია რედაქტირებისთვის; ორიგინალი უცვლელია.');return;}
    let canvas;
    try {
      let width=info.width,height=info.height;
      if(targetRatio!==null){
        if(width/height>targetRatio)width=height*targetRatio;
        else height=width/targetRatio;
      }
      const x=(info.width-width)*positionX/100,y=(info.height-height)*positionY/100;
      const scale=Math.min(1,edge/Math.max(width,height));
      canvas=document.createElement('canvas');
      canvas.width=Math.max(1,Math.round(width*scale));canvas.height=Math.max(1,Math.round(height*scale));
      const ctx=canvas.getContext('2d');
      if(!ctx)throw Error('ფოტოს რედაქტირება ამ ბრაუზერში მიუწვდომელია.');
      ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
      ctx.drawImage(image,x,y,width,height,0,0,canvas.width,canvas.height);
      const result=canvas.toDataURL('image/webp',quality/100);
      if(!result.startsWith('data:image/webp;base64,')||!isValidImageDataUrl(result,MAX_PRODUCT_IMAGE_BYTES))throw Error('WEBP ექსპორტი ვერ მოხერხდა ან ზომა 5 MB-ს აჭარბებს.');
      if(!window.confirm('გამოვიყენოთ ფოტოს ახალი WEBP ვერსია მონახაზში? ანიმაციური ფოტო სტატიკური გახდება.'))return;
      onApply(result);
    }catch(error){setNotice(error.message||'ფოტოს შეცვლა ვერ მოხერხდა; ორიგინალი უცვლელია.');}
    finally{if(canvas){canvas.width=0;canvas.height=0;}}
  };
  return <div className="gs-category-photo-preview" aria-label={productPhoto ? "პროდუქტის ფოტოს წინასწარი ნახვა" : "კატეგორიის ფოტოს წინასწარი ნახვა"}>
    <div className="gs-category-photo-top"><strong>Photo Studio ULTRA</strong><span>{compare?'თავდაპირველი ფოტო':'არჩეული ფოტო'}</span></div>
    <div ref={imageRef} className={'gs-category-photo-stage'+(cropActive?' gs-category-photo-crop':'')} style={cropActive?{aspectRatio:String(targetRatio)}:undefined}>
      <AdminThumbnail data-admin-pro-category-photo={productPhoto?undefined:"true"} data-admin-pro-product-photo-preview={productPhoto?"true":undefined} src={activeSource} alt={alt}
        decoding="async" style={{objectFit:cropActive?'cover':fit,objectPosition:cropActive?positionX+'% '+positionY+'%':'center'}}
        onLoad={event=>setLoaded(event.currentTarget.dataset.adminProImageFallback==='true'?{src:activeSource,error:true}:{src:activeSource,width:event.currentTarget.naturalWidth,height:event.currentTarget.naturalHeight})}/>
      {info?.error&&<p role="status">ფოტოს ჩვენება ვერ მოხერხდა. გადაამოწმეთ ფაილი ან ბმული.</p>}
    </div>
    <div className="gs-category-photo-meta">
      <span>{info?.width&&info?.height?info.width+' × '+info.height+' px':info?.error?'ზომა მიუწვდომელია':'ზომა მოწმდება…'}</span>
      <span>{dataHeader?dataHeader[1].toUpperCase():'შენახული ბმული'}</span>
      {bytes!==null&&<span>{(bytes/1024).toFixed(0)} KB</span>}
    </div>
    <div className="gs-category-photo-tools" role="group" aria-label="ფოტოს ნახვის რეჟიმი">
      <button type="button" aria-pressed={!cropActive&&fit==='contain'} onClick={()=>{setRatio('original');setFit('contain');}}>სრული ფოტო</button>
      <button type="button" aria-pressed={!cropActive&&fit==='cover'} onClick={()=>{setRatio('original');setFit('cover');}}>შევსება</button>
      {originalSrc&&originalSrc!==src&&<button type="button" aria-pressed={compare} onClick={()=>{setCompare(v=>!v);setLoaded(null);}}>{compare?'ახალი ფოტო':'ძველი ფოტო'}</button>}
      {canUndo&&<button type="button" disabled={disabled||pending} onClick={onUndo}>წინა ფოტოს აღდგენა</button>}
      <button type="button" aria-label={removeLabel} disabled={disabled||pending} onClick={onRemove} className="gs-category-photo-remove">ფოტოს მოცილება</button>
    </div>
    {canEdit?<details className="gs-category-photo-editor">
      <summary>მოჭრა და ხარისხი</summary>
      <p className="text-xs">შექმნის სტატიკურ WEBP ასლს. საწყისი ფაილი არ იცვლება; შედეგი მხოლოდ დადასტურების შემდეგ მოხვდება მონახაზში.</p>
      <div className="gs-category-photo-editor-grid">
        <label>პროპორცია<select value={ratio} onChange={e=>setRatio(e.target.value)}><option value="original">ორიგინალი</option><option value="square">1:1 კვადრატი</option><option value="landscape">4:3</option><option value="wide">16:9</option></select></label>
        <label>მაქს. ზომა<select value={edge} onChange={e=>setEdge(Number(e.target.value))}>{[640,960,1280,1600,2048].map(n=><option key={n} value={n}>{n} px</option>)}</select></label>
        {cropActive&&<><label>ჰორიზონტალურად · {positionX}%<input type="range" min="0" max="100" value={positionX} onChange={e=>setPositionX(Number(e.target.value))}/></label>
        <label>ვერტიკალურად · {positionY}%<input type="range" min="0" max="100" value={positionY} onChange={e=>setPositionY(Number(e.target.value))}/></label></>}
        <label>ხარისხი · {quality}%<input type="range" min="60" max="100" step="5" value={quality} onChange={e=>setQuality(Number(e.target.value))}/></label>
      </div>
      <div className="gs-category-photo-tools"><button type="button" disabled={disabled||pending||!info?.width||!info?.height||info?.error} onClick={applyPhoto}>ასლის გამოყენება</button><button type="button" onClick={()=>{setRatio('original');setPositionX(50);setPositionY(50);setEdge(1600);setQuality(90);setNotice('');}}>პარამეტრების აღდგენა</button></div>
      {notice&&<p role="status" className="text-xs">{notice}</p>}
    </details>:<p className="text-xs">{compare?'შედარების რეჟიმი.':'მოჭრისთვის ატვირთეთ JPG, PNG ან WEBP ფაილი. GIF და შენახული ბმულები უცვლელი რჩება.'}</p>}
  </div>;
}

const SUPABASE_URL = 'https://xmtnszxtnfxnrojionoa.supabase.co';
const getLocalDateInputValue = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};
const ADMIN_TAB_PERMISSION = Object.freeze({
  command: 'owner',
  analytics: 'analytics',
  calculator: 'analytics',
  expenses: 'expenses',
  ai_analyst: 'owner',
  staff: 'owner',
  orders: 'orders',
  products: 'products',
  inventory: 'products',
  replenishment: 'products',
  support: 'support',
  messages: 'crm',
  discounts: 'owner',
  logs: 'owner',
  broadcasts: 'owner',
  banners: 'settings',
  categories: 'settings',
  visual_editor: 'settings',
  admin_visual_editor: 'owner',
  coupons: 'settings',
  // Vendor planning stays owner-only; customer CRM is backed by authenticated RPCs.
  vendors: 'owner',
  users: 'crm',
  settings: 'settings'
});
const STAFF_DEFAULT_TAB_ORDER = [
  'orders', 'products', 'support', 'messages', 'expenses',
  'analytics', 'inventory', 'replenishment', 'settings',
  'banners', 'categories', 'visual_editor', 'coupons', 'vendors', 'calculator', 'users'
];

const SUPABASE_ANON_KEY = supabase.supabaseKey;

const getSupabaseHeaders = async () => {
  const {
    data: { session }
  } = await supabase.auth.getSession();

  return {
    apikey: SUPABASE_ANON_KEY,
    Authorization: `Bearer ${session?.access_token || SUPABASE_ANON_KEY}`,
    'Content-Type': 'application/json',
    Prefer: 'return=representation'
  };
};

// Expenses never fall back to an anonymous token, unlike public storefront reads.
const getExpenseSessionHeaders = (expectedUserId) =>
  getAuthenticatedExpenseHeaders({
    loadSession: () => supabase.auth.getSession(),
    apiKey: SUPABASE_ANON_KEY,
    expectedUserId: requireExpensePrincipal(expectedUserId)
  });

const PRODUCT_IMAGE_BUCKET = 'storefront-media';
const MAX_PRODUCT_IMAGE_BYTES = 5 * 1024 * 1024;
const MAX_PRODUCT_GALLERY_IMAGES = 10;
const createAdminId = (prefix) => {
  try { return createSecureId(prefix); }
  catch (error) { console.error('GEOSTORE secure identifier generation failed:', error); return null; }
};
const secureIdError = 'უსაფრთხო იდენტიფიკატორის შექმნა ვერ მოხერხდა. განაახლეთ ბრაუზერი და სცადეთ თავიდან.';

const buildSizeColorStockVariants = (sizes, colors, existing = [], priceGEL = 0) => {
  const normalizedSizes = Array.isArray(sizes) ? sizes.map(value => String(value ?? '').trim()).filter(Boolean) : [];
  const normalizedColors = Array.isArray(colors) ? colors.map(value => String(value ?? '').trim()).filter(Boolean) : [];
  const pairs = normalizedSizes.length && normalizedColors.length
    ? normalizedSizes.flatMap(size => normalizedColors.map(color => ({ size, color })))
    : normalizedSizes.length
      ? normalizedSizes.map(size => ({ size, color: null }))
      : normalizedColors.map(color => ({ size: null, color }));
  const currentRows = Array.isArray(existing) ? existing : [];
  return pairs.map(({ size, color }) => {
    const current = currentRows.find(row =>
      (String(row?.size ?? '').trim() || null) === size &&
      (String(row?.color ?? '').trim() || null) === color
    );
    const label = [size, color].filter(Boolean).join(' / ');
    return current
      ? { ...current, name: label, size, color, priceGEL: Number(priceGEL) || 0, variantType: 'size_color' }
      : {
          id: createAdminId('szc'),
          name: label,
          priceGEL: Number(priceGEL) || 0,
          stock: 0,
          variantType: 'size_color',
          size,
          color
        };
  });
};
const PRODUCT_IMAGE_TYPES = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif'
};

const uploadProductImage = async (imageData, productId, index) => {
  const value = String(imageData || '').trim();
  if (!value.startsWith('data:')) return value;

  const match = value.match(/^data:(image\/(?:jpeg|png|webp|gif));base64,([a-z0-9+/=]+)$/i);
  if (!match || !isValidImageDataUrl(value, MAX_PRODUCT_IMAGE_BYTES)) {
    throw new Error('ფოტოს რეალური ფორმატი არასწორია. ატვირთეთ ნამდვილი JPG, PNG, WEBP ან GIF ფოტო.');
  }

  const mimeType = match[1].toLowerCase();
  const base64 = match[2];
  const estimatedBytes = Math.floor((base64.length * 3) / 4) - (base64.endsWith('==') ? 2 : base64.endsWith('=') ? 1 : 0);
  if (estimatedBytes <= 0 || estimatedBytes > MAX_PRODUCT_IMAGE_BYTES) {
    throw new Error('თითოეული ფოტოს ზომა არ უნდა აღემატებოდეს 5 MB-ს.');
  }

  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let offset = 0; offset < binary.length; offset += 1) bytes[offset] = binary.charCodeAt(offset);

  if (!window.crypto?.getRandomValues) {
    throw new Error('უსაფრთხო ფოტოს ატვირთვისთვის ბრაუზერის კრიპტოგრაფიული ფუნქცია მიუწვდომელია.');
  }
  const randomBytes = new Uint8Array(16);
  window.crypto.getRandomValues(randomBytes);
  const randomSuffix = Array.from(randomBytes, byte => byte.toString(16).padStart(2, '0')).join('');
  const safeProductId = encodeURIComponent(String(productId));
  const path = `products/${safeProductId}/${Date.now()}-${index}-${randomSuffix}.${PRODUCT_IMAGE_TYPES[mimeType]}`;
  const headers = await getSupabaseHeaders();
  delete headers.Prefer;
  headers['Content-Type'] = mimeType;
  headers['x-upsert'] = 'false';

  const response = await fetch(
    `${SUPABASE_URL}/storage/v1/object/${PRODUCT_IMAGE_BUCKET}/${path}`,
    {
      method: 'POST',
      headers,
      body: new Blob([bytes], { type: mimeType })
    }
  );
  if (!response.ok) {
    const detail = await response.text();
    throw new Error('ფოტოს Storage-ში ატვირთვა ვერ მოხერხდა: ' + detail);
  }

  const encodedPath = path.split('/').map(encodeURIComponent).join('/');
  return `${SUPABASE_URL}/storage/v1/object/public/${PRODUCT_IMAGE_BUCKET}/${encodedPath}`;
};

const deleteProductImages = async (imageUrls, productId) => {
  const publicPrefix = `${SUPABASE_URL}/storage/v1/object/public/${PRODUCT_IMAGE_BUCKET}/`;
  const productPrefix = `products/${String(productId)}/`;
  const paths = [...new Set((Array.isArray(imageUrls) ? imageUrls : []).filter(url => typeof url === 'string' && url.startsWith(publicPrefix)).map(url => {
    try {
      const encodedPath = url.slice(publicPrefix.length).split('?')[0];
      const path = encodedPath.split('/').map(segment => decodeURIComponent(segment)).join('/');
      return path.startsWith(productPrefix) ? path : null;
    } catch { return null; }
  }).filter(Boolean))];
  if (!paths.length) return true;
  try {
    // A product-owned Storage path can still be referenced by another product.
    // Read the lightweight image references first and fail closed if this check fails.
    // Paginate the complete catalogue: a default PostgREST response can be
    // capped at 1,000 rows. A partial reference scan must never authorize deletion.
    const productRows = [];
    const pageSize = 1000;
    for (let offset = 0; offset < 100000; offset += pageSize) {
      const productHeaders = await getSupabaseHeaders();
      productHeaders.Range = `${offset}-${offset + pageSize - 1}`;
      productHeaders['Range-Unit'] = 'items';
      const productResponse = await fetch(
        `${SUPABASE_URL}/rest/v1/products?select=id,image,gallery&order=id.asc`,
        { headers: productHeaders }
      );
      if (!productResponse.ok) throw new Error('პროდუქტის ფოტოების გამოყენების შემოწმება ვერ მოხერხდა.');
      const page = await productResponse.json();
      if (!Array.isArray(page)) throw new Error('პროდუქტის ფოტოების სია არასწორია.');
      productRows.push(...page);
      if (page.length < pageSize) break;
      if (offset + pageSize >= 100000) throw new Error('პროდუქტების სრული სიის შემოწმება ვერ დასრულდა; ფოტოს წაშლა შეჩერდა.');
    }

    // Historical order snapshots are independent references to their original
    // photos. Never remove a Storage object while any order still references it.
    const orderRows = [];
    for (let offset = 0; offset < 100000; offset += pageSize) {
      const orderHeaders = await getSupabaseHeaders();
      orderHeaders['Content-Type'] = 'application/json';
      const orderResponse = await fetch(
        `${SUPABASE_URL}/rest/v1/rpc/admin_order_image_refs_page`,
        {
          method: 'POST', headers: orderHeaders,
          body: JSON.stringify({ p_offset: offset, p_limit: pageSize })
        }
      );
      if (!orderResponse.ok) throw new Error('შეკვეთებში ფოტოების გამოყენების შემოწმება ვერ მოხერხდა.');
      const page = await orderResponse.json();
      if (!Array.isArray(page)) throw new Error('შეკვეთების ფოტოების სია არასწორია.');
      orderRows.push(...page);
      if (page.length < pageSize) break;
      if (offset + pageSize >= 100000) throw new Error('შეკვეთების სრული სიის შემოწმება ვერ დასრულდა; ფოტოს წაშლა შეჩერდა.');
    }

    // Include the current product too: a lost save response may follow a committed write.
    const referencedUrls = collectReferencedProductImageUrls(productRows);
    for (const orderUrl of collectReferencedOrderImageUrls(orderRows)) referencedUrls.add(orderUrl);
    // Older orders may not contain an image snapshot. Their detail view falls
    // back to the catalogue photo, so retain this product's existing images.
    const legacyOrderProductIds = collectOrderProductIdsWithoutImageSnapshot(orderRows);
    const hasLegacyOrderFallback = legacyOrderProductIds.has(String(productId));
    const safePaths = hasLegacyOrderFallback ? [] : paths.filter(path => {
      const canonicalUrl = publicPrefix + path.split('/').map(encodeURIComponent).join('/');
      return !referencedUrls.has(canonicalUrl);
    });
    if (!safePaths.length) return true;
    const headers = await getSupabaseHeaders();
    delete headers.Prefer;
    const response = await fetch(`${SUPABASE_URL}/storage/v1/object/${PRODUCT_IMAGE_BUCKET}`, {
      method: 'DELETE', headers, body: JSON.stringify({ prefixes: safePaths })
    });
    if (!response.ok) throw new Error(await response.text());
    return true;
  } catch (error) {
    console.warn('GEOSTORE product image cleanup failed:', error);
    return false;
  }
};

const getOrderStatusClasses = (status) => {
  switch (String(status || '').trim().toLowerCase()) {
    case 'ახალი':
    case 'new':
      return 'bg-blue-500/10 text-blue-300 border border-blue-500/40';
    case 'მუშავდება':
    case 'processing':
      return 'bg-amber-500/10 text-amber-300 border border-amber-500/40';
    case 'გაგზავნილი':
    case 'გზაშია':
    case 'shipped':
    case 'on the way':
    case 'отправлен':
    case 'в пути':
      return 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/40';
    case 'დასრულებული':
    case 'ჩაბარებულია':
    case 'delivered':
    case 'completed':
    case 'доставлен':
    case 'завершён':
      return 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/40';
    case 'გაუქმებული':
    case 'cancelled':
    case 'canceled':
    case 'отменён':
      return 'bg-rose-500/10 text-rose-300 border border-rose-500/40';
    default:
      return 'bg-slate-500/10 text-slate-300 border border-slate-500/40';
  }
};

const resolveOrderItemImage = (item, products) => {
  const savedOrderImage = String(item?.image || item?.image_url || item?.imageUrl || '').trim();
  if (savedOrderImage) return savedOrderImage;

  // Order snapshots retain the original gallery even if the catalogue product
  // is later edited or removed. Prefer that historical image before live data.
  const savedGalleryImage = Array.isArray(item?.gallery)
    ? item.gallery.find(image => String(image ?? '').trim())
    : '';
  if (savedGalleryImage) return String(savedGalleryImage).trim();

  const productId = String(item?.id ?? item?.product_id ?? '').trim();
  if (!productId || !Array.isArray(products)) return '';

  const matchingProduct = products.find(product =>
    String(product?.id ?? '').trim() === productId
  );
  return String(
    matchingProduct?.image ||
    matchingProduct?.img ||
    matchingProduct?.image_url ||
    matchingProduct?.imageUrl ||
    ''
  ).trim();
};

const normalizeOrderStatus = (status) => String(status || '').trim().toLowerCase();
const isDeliveredOrderStatus = (status) =>
  ['დასრულებული', 'ჩაბარებულია', 'delivered', 'completed', 'доставлен', 'завершён'].includes(normalizeOrderStatus(status));
const isShippedOrderStatus = (status) =>
  ['გაგზავნილი', 'გზაშია', 'shipped', 'on the way', 'отправлен', 'в пути'].includes(normalizeOrderStatus(status));
const isCancelledOrderStatus = (status) =>
  ['გაუქმებული', 'cancelled', 'canceled', 'отменён'].includes(normalizeOrderStatus(status));

const getOrderStatusFilterKey = (status) => {
  if (isDeliveredOrderStatus(status)) return 'დასრულებული';
  if (isShippedOrderStatus(status)) return 'გაგზავნილი';
  if (isCancelledOrderStatus(status)) return 'გაუქმებული';
  const normalized = normalizeOrderStatus(status);
  if (['ახალი', 'new'].includes(normalized)) return 'ახალი';
  if (['მუშავდება', 'processing', 'в обработке'].includes(normalized)) return 'მუშავდება';
  return String(status || '');
};

function StaffAnalyticsSummary() {
  const [periodDays, setPeriodDays] = useState('30');
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    const loadSummary = async () => {
      setLoading(true);
      setError('');
      try {
        const to = new Date();
        const from = new Date(to.getTime() - Number(periodDays) * 24 * 60 * 60 * 1000);
        const { data, error: rpcError } = await supabase.rpc('get_staff_analytics_summary', {
          p_from: from.toISOString(),
          p_to: to.toISOString()
        });
        if (rpcError) throw rpcError;
        if (!active) return;
        setSummary(data && typeof data === 'object' ? data : null);
      } catch (loadError) {
        if (!active) return;
        setSummary(null);
        setError('ანალიტიკის შეჯამება ვერ ჩაიტვირთა. გადაამოწმეთ თანამშრომლის უფლება და სერვერული განახლების სტატუსი.');
        console.error('Staff analytics summary failed:', loadError);
      } finally {
        if (active) setLoading(false);
      }
    };
    void loadSummary();
    return () => { active = false; };
  }, [periodDays]);

  const money = (value) => new Intl.NumberFormat('ka-GE', {
    style: 'currency',
    currency: 'GEL',
    maximumFractionDigits: 2
  }).format(Number(value) || 0);
  const count = (value) => new Intl.NumberFormat('ka-GE').format(Number(value) || 0);
  const metrics = [
    { label: 'შეკვეთები', value: count(summary?.order_count), detail: `გაუქმებული: ${count(summary?.cancelled_count)}` },
    { label: 'შემოსავალი', value: money(summary?.revenue) },
    { label: 'დასრულებული გაყიდვები', value: money(summary?.completed_revenue) },
    { label: 'საშუალო შეკვეთა', value: money(summary?.average_order_value) },
    ...(summary?.financials_available ? [
      { label: 'შესყიდვის ღირებულება', value: money(summary?.cost_of_goods) },
      { label: 'ხარჯები', value: money(summary?.expenses) },
      { label: 'სავარაუდო წმინდა მოგება', value: money(summary?.net_profit_estimate) },
      { label: 'მოგება ხარჯებამდე', value: money(summary?.gross_profit_before_expenses) }
    ] : [])
  ];

  return (
    <section className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-2xl border border-emerald-500/20 bg-slate-900/80 p-4">
        <div>
          <h3 className="text-lg font-black text-white">ანალიტიკის შეჯამება</h3>
          <p className="mt-1 text-xs text-slate-400">მხოლოდ შეჯამებული მონაცემები — მომხმარებლის პირადი ინფორმაცია და შეკვეთების დეტალები არ ჩანს.</p>
        </div>
        <label className="flex items-center gap-2 text-xs font-bold text-slate-300">
          პერიოდი
          <select
            value={periodDays}
            onChange={(event) => setPeriodDays(event.target.value)}
            className="rounded-xl border border-emerald-500/25 bg-slate-950 px-3 py-2 text-white"
          >
            <option value="7">ბოლო 7 დღე</option>
            <option value="30">ბოლო 30 დღე</option>
            <option value="90">ბოლო 90 დღე</option>
            <option value="365">ბოლო 365 დღე</option>
          </select>
        </label>
      </div>

      {loading && <div role="status" className="rounded-xl border border-slate-700 bg-slate-900 p-4 text-sm text-slate-300">ანალიტიკა იტვირთება…</div>}
      {error && <div role="alert" className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-200">{error}</div>}

      {summary && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
            {metrics.map((metric) => (
              <article key={metric.label} className="rounded-2xl border border-emerald-500/15 bg-slate-900/80 p-4">
                <p className="text-[11px] font-bold text-slate-400">{metric.label}</p>
                <strong className="mt-2 block text-xl font-black text-white tabular-nums">{metric.value}</strong>
                {metric.detail && <p className="mt-1 text-[10px] text-slate-500">{metric.detail}</p>}
              </article>
            ))}
          </div>

          {summary.financials_available && Number(summary.uncosted_item_lines) > 0 && (
            <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-200">
              {count(summary.uncosted_item_lines)} გაყიდულ პოზიციას ისტორიულ ჩანაწერში შესყიდვის ღირებულება აკლია; მოგების შეფასება შესაძლოა არასრული იყოს.
            </div>
          )}

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            <section className="rounded-2xl border border-emerald-500/15 bg-slate-900/80 p-4">
              <h4 className="font-black text-white">სტატუსების მიხედვით</h4>
              <div className="mt-3 space-y-2">
                {Object.entries(summary.status_counts || {}).map(([status, value]) => (
                  <div key={status} className="flex items-center justify-between gap-3 text-xs">
                    <span className="text-slate-300">{status}</span>
                    <strong className="text-white tabular-nums">{count(value)}</strong>
                  </div>
                ))}
              </div>
            </section>
            <section className="rounded-2xl border border-emerald-500/15 bg-slate-900/80 p-4">
              <h4 className="font-black text-white">ტოპ პროდუქტები</h4>
              <div className="mt-3 space-y-2">
                {(summary.top_products || []).map((product) => (
                  <div key={product.product_id} className="flex items-center justify-between gap-3 border-b border-slate-800 pb-2 text-xs">
                    <span className="min-w-0 whitespace-normal [overflow-wrap:anywhere] text-slate-300">{product.product_name}</span>
                    <span className="shrink-0 text-right text-white">{count(product.units)} ც. · {money(product.revenue)}</span>
                  </div>
                ))}
                {!summary.top_products?.length && <p className="text-xs text-slate-500">ამ პერიოდში გაყიდვები არ არის.</p>}
              </div>
            </section>
          </div>

          <section className="rounded-2xl border border-emerald-500/15 bg-slate-900/80 p-4">
            <h4 className="font-black text-white">დღიური გაყიდვები</h4>
            <div className="mt-3 max-h-72 overflow-auto space-y-2">
              {(summary.daily || []).slice(-31).map((day) => (
                <div key={day.day} className="grid grid-cols-[minmax(0,1fr)_auto_auto] gap-3 border-b border-slate-800 pb-2 text-xs">
                  <span className="text-slate-400">{day.day}</span>
                  <span className="text-slate-300">{count(day.orders)} შეკვეთა</span>
                  <strong className="text-white tabular-nums">{money(day.revenue)}</strong>
                </div>
              ))}
              {!summary.daily?.length && <p className="text-xs text-slate-500">ამ პერიოდში შეკვეთები არ არის.</p>}
            </div>
          </section>
        </>
      )}
    </section>
  );
}

async function callStaffAdminApi(body) {
  const { data, error } = await supabase.functions.invoke('manage-admin-staff', { body });
  if (error) {
    let message = error.message || 'თანამშრომლების სერვერული მოქმედება ვერ შესრულდა.';
    const response = error.context;
    if (response && typeof response.clone === 'function') {
      const payload = await response.clone().json().catch(() => null);
      if (payload?.error) message = payload.error;
    }
    throw new Error(message);
  }
  if (data?.error) throw new Error(data.error);
  return data || {};
}

const STAFF_ROLE_OPTIONS = [
  { value: 'manager', label: 'მენეჯერი' },
  { value: 'operator', label: 'ოპერატორი' },
  { value: 'finance', label: 'ფინანსისტი' },
  { value: 'product_manager', label: 'პროდუქტების მენეჯერი' }
];

const STAFF_PERMISSION_OPTIONS = [
  { key: 'products', label: 'პროდუქტები' },
  { key: 'orders', label: 'შეკვეთები' },
  { key: 'analytics', label: 'ანალიტიკა' },
  { key: 'expenses', label: 'ხარჯები და ფინანსები' },
  { key: 'crm', label: 'CRM მომხმარებლები' },
  { key: 'support', label: 'მხარდაჭერა' },
  { key: 'settings', label: 'საიტის პარამეტრები' }
];

const createStaffPermissions = (source = {}) => Object.fromEntries(
  STAFF_PERMISSION_OPTIONS.map(({ key }) => [key, source?.[key] === true])
);

const STAFF_ROLE_LABELS = Object.fromEntries(
  STAFF_ROLE_OPTIONS.map(({ value, label }) => [value, label])
);

function StaffRoleSuggestion({ form, setForm, busy, original = null }) {
  const suggested = suggestedStaffPermissions(form.role);
  const change = staffAccessChange(original || { role: form.role, permissions: {} }, form);
  const differs = STAFF_PERMISSION_OPTIONS.some(({ key }) => suggested[key] !== form.permissions[key]);
  const labels = keys => STAFF_PERMISSION_OPTIONS.filter(({ key }) => keys.includes(key)).map(({ label }) => label).join(', ');
  return (
    <div className="admin-staff-role-review space-y-2" aria-label="როლისა და უფლებების მიმოხილვა">
      <div className="admin-staff-role-preset">
        <div className="min-w-0">
          <strong>{STAFF_ROLE_LABELS[form.role]} — რეკომენდებული უფლებები</strong>
          <p>{labels(Object.keys(suggested).filter(key => suggested[key]))}</p>
        </div>
        <button type="button" disabled={busy || !differs} onClick={() => setForm(current => ({ ...current, permissions: suggestedStaffPermissions(current.role) }))}>
          {differs ? 'შაბლონის გამოყენება' : 'შაბლონი შერჩეულია'}
        </button>
      </div>
      <div className="admin-staff-access-diff" aria-live="polite">
        {original && change.roleChanged && <p><strong>როლი:</strong> {STAFF_ROLE_LABELS[original.role] || original.role} → {STAFF_ROLE_LABELS[form.role]}</p>}
        {change.added.length > 0 && <p data-staff-diff="added"><strong>დაემატება:</strong> {labels(change.added)}</p>}
        {change.removed.length > 0 && <p data-staff-diff="removed"><strong>გაუქმდება:</strong> {labels(change.removed)}</p>}
        {original && !change.changed && <p>როლი და უფლებები უცვლელია.</p>}
        <p>ცვლილებები ძალაში შევა მხოლოდ სერვერზე შენახვის შემდეგ.</p>
      </div>
    </div>
  );
}

function AdminStaffManagement({ usersList = [], logActivity, isOwner, visualContent = {} }) {
  const [staffList, setStaffList] = useState([]);
  const [legacyStaffList] = useState(() => {
    try {
      const saved = localStorage.getItem('geostore_staff_list');
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [staffListLoading, setStaffListLoading] = useState(false);
  const [staffListReady, setStaffListReady] = useState(false);
  const [staffSearch, setStaffSearch] = useState('');
  const [staffStatusFilter, setStaffStatusFilter] = useState('all');
  const staffListRequestRef = useRef(0);
  const staffMutationRef = useRef(false);
  const [staffActionBusy, setStaffActionBusy] = useState(false);
  const [staffListError, setStaffListError] = useState('');
  const [staffListNotice, setStaffListNotice] = useState('');
  const [selectedUserEmail, setSelectedUserEmail] = useState('');
  const [existingUserSearch, setExistingUserSearch] = useState('');
  const [staffRoleFilter, setStaffRoleFilter] = useState('all');
  const [editingStaffId, setEditingStaffId] = useState(null);
  const [editForm, setEditForm] = useState({
    display_name: '',
    role: 'manager',
    permissions: createStaffPermissions()
  });
  const [staffForm, setStaffForm] = useState({
    display_name: '',
    email: '',
    role: 'manager',
    permissions: createStaffPermissions()
  });

  const refreshStaffList = async (silent = false) => {
    if (!isOwner) return false;
    const requestId = ++staffListRequestRef.current;
    setStaffListLoading(true);
    setStaffListReady(false);
    setStaffListError('');
    try {
      const result = await callStaffAdminApi({ action: 'list' });
      if (!Array.isArray(result.staff) || result.staff.some(member =>
        !member || typeof member.id !== 'string' || typeof member.email !== 'string' ||
        typeof member.is_active !== 'boolean' || !member.permissions || typeof member.permissions !== 'object' ||
        Array.isArray(member.permissions))) {
        throw new Error('სერვერული სიის ფორმატი ვერ დადასტურდა.');
      }
      if (requestId !== staffListRequestRef.current) return false;
      setStaffList(result.staff);
      setStaffListReady(true);
      return result.staff;
    } catch (error) {
      if (requestId === staffListRequestRef.current) {
        setStaffListError(error?.message || 'თანამშრომლების სია ვერ ჩაიტვირთა.');
      }
      return false;
    } finally {
      if (requestId === staffListRequestRef.current) setStaffListLoading(false);
    }
  };

  useEffect(() => {
    if (!isOwner) {
      setStaffList([]);
      setStaffListReady(false);
      setStaffListLoading(false);
      return undefined;
    }
    void refreshStaffList();
    return () => { staffListRequestRef.current++; };
  }, [isOwner]);

  // Verify the persisted record independently of the mutation response.
  const verifyStaffMutation = async (result, expected, expectedId = null) => {
    const members = await refreshStaffList(true);
    const saved = members && members.find(member => member.id === result?.staff?.id);
    if (!saved || (expectedId && saved.id !== expectedId) ||
        (expected.email && saved.email.toLowerCase() !== expected.email) ||
        (expected.display_name !== undefined && saved.display_name !== expected.display_name) ||
        (expected.role !== undefined && saved.role !== expected.role) ||
        (expected.is_active !== undefined && saved.is_active !== expected.is_active) ||
        (expected.permissions && STAFF_PERMISSION_OPTIONS.some(({ key }) =>
          saved.permissions?.[key] !== expected.permissions[key]))) {
      setStaffListReady(false);
      throw new Error('სერვერმა მოქმედება მიიღო, მაგრამ შენახული უფლებები ვერ დადასტურდა. ხელახლა განაახლეთ სია და გადაამოწმეთ ჩანაწერი, სანამ მოქმედებას გაიმეორებთ.');
    }
    return saved;
  };

  const recordStaffActivity = async (message) => {
    try {
      if (typeof logActivity === 'function') await logActivity(message);
    } catch {
      setStaffListNotice(current => current + ' აქტივობის ჟურნალში ჩაწერა ვერ დადასტურდა.');
    }
  };

  const inviteStaff = async ({ email, display_name, role, permissions }) => {
    if (!isOwner || !staffListReady || staffMutationRef.current) return;
    const normalizedEmail = String(email || '').trim().toLowerCase();
    const normalizedName = String(display_name || '').trim();
    const normalizedPermissions = createStaffPermissions(permissions);
    if (!normalizedEmail || normalizedName.length < 2 || normalizedName.length > 100) {
      setStaffListError('შეავსეთ თანამშრომლის სახელი და ელფოსტა.');
      return;
    }
    if (!Object.values(normalizedPermissions).some(Boolean)) {
      setStaffListError('მიანიჭეთ მინიმუმ ერთი მოდულის უფლება.');
      return;
    }

    staffMutationRef.current = true;
    setStaffActionBusy(true);
    setStaffListError('');
    setStaffListNotice('');
    try {
      const result = await callStaffAdminApi({
        action: 'invite',
        email: normalizedEmail,
        display_name: normalizedName,
        role,
        permissions: normalizedPermissions
      });
      await verifyStaffMutation(result, { email: normalizedEmail, display_name: normalizedName, role, permissions: normalizedPermissions, is_active: true });
      setStaffListNotice(result.invited
        ? `მოწვევა გაიგზავნა მისამართზე ${normalizedEmail}. ანგარიშის მფლობელმა უნდა დაასრულოს რეგისტრაცია.`
        : `არსებული Supabase Auth ანგარიში (${normalizedEmail}) თანამშრომლის ჩანაწერს დაუკავშირდა.`);
      await recordStaffActivity(`თანამშრომლის Auth ანგარიში დაემატა: ${normalizedEmail}`);
      return result;
    } catch (error) {
      setStaffListError(error?.message || 'თანამშრომლის მოწვევა ვერ შესრულდა.');
      return null;
    } finally {
      staffMutationRef.current = false;
      setStaffActionBusy(false);
    }
  };

  const handleInviteStaff = async (event) => {
    event.preventDefault();
    const result = await inviteStaff(staffForm);
    if (result) {
      setStaffForm({
        display_name: '',
        email: '',
        role: 'manager',
        permissions: createStaffPermissions()
      });
    }
  };

  const handleAddExistingUser = async (event) => {
    event.preventDefault();
    const target = (usersList || []).find((user) =>
      user.email === selectedUserEmail || user.id === selectedUserEmail
    );
    if (!target?.email) {
      setStaffListError('მომხმარებლის ელფოსტა ვერ მოიძებნა.');
      return;
    }
    // Choosing an account does not grant access before explicit review.
    setStaffForm({
      email: target.email,
      display_name: target.name || target.display_name || target.email.split('@')[0],
      role: 'manager',
      permissions: createStaffPermissions()
    });
    setSelectedUserEmail('');
    setExistingUserSearch('');
    setStaffListError('');
    setStaffListNotice('აირჩიეთ როლი და მოდულების უფლებები, შემდეგ დაადასტურეთ დაკავშირება.');
    document.getElementById('admin-staff-invite-name')?.focus();
  };

  const beginEdit = (staff) => {
    setEditingStaffId(staff.id);
    setEditForm({
      display_name: staff.display_name || '',
      role: staff.role || 'manager',
      permissions: createStaffPermissions(staff.permissions)
    });
  };

  const saveStaff = async (staff) => {
    if (!isOwner || !staffListReady || staffMutationRef.current) return;
    const cleanName = String(editForm.display_name || '').trim();
    if (cleanName.length < 2 || cleanName.length > 100) {
      setStaffListError('სახელი უნდა შეიცავდეს 2-100 სიმბოლოს.');
      return;
    }
    if (!Object.values(editForm.permissions).some(Boolean) && staff.is_active) {
      setStaffListError('აქტიურ თანამშრომელს მინიმუმ ერთი მოდულის უფლება უნდა ჰქონდეს.');
      return;
    }
    const change = staffAccessChange(staff, editForm);
    if (change.changed && !window.confirm('დადასტურება: შეცვალოთ თანამშრომლის როლი ან მოდულების უფლებები?')) return;
    staffMutationRef.current = true;
    setStaffActionBusy(true);
    setStaffListError('');
    setStaffListNotice('');
    try {
      const result = await callStaffAdminApi({
        action: 'update',
        id: staff.id,
        display_name: cleanName,
        role: editForm.role,
        permissions: editForm.permissions,
        is_active: staff.is_active
      });
      await verifyStaffMutation(result, { display_name: cleanName, role: editForm.role, permissions: editForm.permissions, is_active: staff.is_active }, staff.id);
      setEditingStaffId(null);
      setStaffListNotice('თანამშრომლის როლი და მოდულების უფლებები Supabase-ში განახლდა.');
      await recordStaffActivity(`თანამშრომლის უფლებები განახლდა: ${staff.email}`);
    } catch (error) {
      setStaffListError(error?.message || 'თანამშრომლის უფლებების განახლება ვერ მოხერხდა.');
    } finally {
      staffMutationRef.current = false;
      setStaffActionBusy(false);
    }
  };

  const revokeStaff = async (staff) => {
    if (!isOwner || !staffListReady || staffMutationRef.current) return;
    if (!window.confirm(`გაუქმდეს ${staff.display_name || staff.email}-ის სისტემაში წვდომა? Auth ანგარიში არ წაიშლება.`)) return;
    staffMutationRef.current = true;
    setStaffActionBusy(true);
    setStaffListError('');
    setStaffListNotice('');
    try {
      const result = await callStaffAdminApi({ action: 'revoke', id: staff.id });
      await verifyStaffMutation(result, { is_active: false }, staff.id);
      setStaffListNotice('თანამშრომლის სერვერული წვდომა გაუქმდა. Supabase Auth ანგარიში შენარჩუნებულია.');
      await recordStaffActivity(`თანამშრომლის წვდომა გაუქმდა: ${staff.email}`);
    } catch (error) {
      setStaffListError(error?.message || 'წვდომის გაუქმება ვერ მოხერხდა.');
    } finally {
      staffMutationRef.current = false;
      setStaffActionBusy(false);
    }
  };

  const reactivateStaff = async (staff) => {
    if (!isOwner || !staffListReady || staffMutationRef.current) return;
    if (!Object.values(createStaffPermissions(staff.permissions)).some(Boolean)) {
      setStaffListError('რეაქტივაციამდე მიანიჭეთ მინიმუმ ერთი მოდულის უფლება.');
      return;
    }
    staffMutationRef.current = true;
    setStaffActionBusy(true);
    setStaffListError('');
    setStaffListNotice('');
    try {
      const result = await callStaffAdminApi({
        action: 'update',
        id: staff.id,
        display_name: staff.display_name,
        role: staff.role,
        permissions: createStaffPermissions(staff.permissions),
        is_active: true
      });
      await verifyStaffMutation(result, { role: staff.role, permissions: createStaffPermissions(staff.permissions), is_active: true }, staff.id);
      setStaffListNotice('თანამშრომლის სერვერული წვდომა ხელახლა გააქტიურდა.');
      await recordStaffActivity(`თანამშრომლის წვდომა აღდგა: ${staff.email}`);
    } catch (error) {
      setStaffListError(error?.message || 'წვდომის აღდგენა ვერ მოხერხდა.');
    } finally {
      staffMutationRef.current = false;
      setStaffActionBusy(false);
    }
  };

  if (!isOwner) return null;
  const staffSearchTerm = staffSearch.trim().toLocaleLowerCase();
  const existingSearchTerm = existingUserSearch.trim().toLocaleLowerCase();
  const existingCandidates = (Array.isArray(usersList) ? usersList : []).filter(user => user?.email &&
    (!existingSearchTerm || [user.name, user.display_name, user.email].some(value => String(value || '').toLocaleLowerCase().includes(existingSearchTerm))));
  const staffStats = [
    { key: 'all', label: 'სულ თანამშრომლები', value: staffList.length, Icon: Users },
    { key: 'active', label: 'დადასტურებული წვდომა', value: staffList.filter(staff => staff.is_active && staff.auth_confirmed === true && !staff.auth_account_missing).length, Icon: UserCheck },
    { key: 'auth', label: 'Auth დასადასტურებელია', value: staffList.filter(staff => staff.is_active && (staff.auth_account_missing || staff.auth_confirmed !== true)).length, Icon: KeyRound },
    { key: 'inactive', label: 'წვდომა გაუქმებულია', value: staffList.filter(staff => !staff.is_active).length, Icon: UserX }
  ];
  const jumpToStaff = id => {
    const target = document.getElementById(id);
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: 'start', behavior: 'auto' });
  };
  const filteredStaff = staffList.filter(staff => {
    const matchesSearch = !staffSearchTerm || [staff.display_name, staff.email, STAFF_ROLE_LABELS[staff.role] || staff.role]
      .some(value => String(value || '').toLocaleLowerCase().includes(staffSearchTerm));
    const matchesStatus = staffStatusFilter === 'all' ||
      (staffStatusFilter === 'active' && staff.is_active && staff.auth_confirmed === true && !staff.auth_account_missing) ||
      (staffStatusFilter === 'inactive' && !staff.is_active) ||
      (staffStatusFilter === 'auth' && staff.is_active && (staff.auth_account_missing || staff.auth_confirmed !== true));
    const matchesRole = staffRoleFilter === 'all' || staff.role === staffRoleFilter;
    return staff.id === editingStaffId || (matchesSearch && matchesStatus && matchesRole);
  });

  return (
    <div className="admin-staff space-y-4" data-admin-pro-staff>
      <section className="admin-staff-studio-hero" aria-label="თანამშრომლების მართვის ცენტრი">
        <div className="admin-staff-studio-title">
          <span className="admin-staff-studio-emblem" aria-hidden="true"><UserCog /></span>
          <div className="min-w-0"><p>GEOSTORE · ADMIN PRO</p><h2>თანამშრომლები და როლები</h2><span>ანგარიშები, მოდულები და სერვერული წვდომა</span></div>
        </div>
        <div className="admin-staff-studio-kpis" role="group" aria-label="თანამშრომლების სტატისტიკა">
          {staffStats.map(({ key, label, value, Icon }) => (
            <button key={key} type="button" data-staff-kpi={key} disabled={!staffListReady || staffActionBusy} aria-pressed={staffStatusFilter === key}
              onClick={() => { setStaffStatusFilter(key); setStaffSearch(''); setStaffRoleFilter('all'); jumpToStaff('admin-staff-directory'); }}>
              <Icon aria-hidden="true" /><span>{label}</span><strong>{staffListReady ? value : '—'}</strong>
            </button>
          ))}
        </div>
        <div className="admin-staff-studio-jumps" role="group" aria-label="სწრაფი მოქმედებები">
          <button type="button" onClick={() => jumpToStaff('admin-staff-existing')}><Users aria-hidden="true" /> არსებული ანგარიში</button>
          <button type="button" onClick={() => jumpToStaff('admin-staff-invite-name')}><Plus aria-hidden="true" /> მოწვევა</button>
          <button type="button" onClick={() => jumpToStaff('admin-staff-directory')}><Search aria-hidden="true" /> თანამშრომლების სია</button>
          {legacyStaffList.length > 0 && <button type="button" onClick={() => jumpToStaff('admin-staff-legacy')}><Layers aria-hidden="true" /> ძველი ჩანაწერები ({legacyStaffList.length})</button>}
        </div>
      </section>
      <div role="note" className="admin-unified-staff-context border p-3 text-xs leading-6">
        <strong className="block mb-1">თანამშრომლების რეალური ავტორიზაცია ჩართულია.</strong>
        მოწვევა ქმნის ან აკავშირებს Supabase Auth ანგარიშს. როლი და მოდულების უფლებები ინახება სერვერზე და მოწმდება მონაცემთა ბაზის RLS/RPC წესებით. წვდომის გაუქმება თანამშრომელს სისტემიდან თიშავს, მაგრამ მის Auth ანგარიშსა და არსებულ მონაცემებს არ შლის.
      </div>

      {staffListError && <div role="alert" className="admin-staff-feedback admin-staff-feedback-error border p-3 text-xs">{staffListError}</div>}
      {staffListNotice && <div role="status" className="admin-staff-feedback admin-staff-feedback-success border p-3 text-xs">{staffListNotice}</div>}

      <section id="admin-staff-existing" tabIndex={-1} className="admin-staff-panel min-w-0 border space-y-3">
        <h3 className="font-black text-white text-base flex items-center gap-2"><Users className="w-5 h-5 text-emerald-400" /> {visualContent.staffExistingUsersTitle || 'არსებული მომხმარებლის დაკავშირება'}</h3>
        <label className="admin-staff-existing-search"><Search aria-hidden="true" /><input type="search" aria-label="არსებული ანგარიშის ძიება" placeholder="სახელი ან ელფოსტა" value={existingUserSearch} onChange={event => { setExistingUserSearch(event.target.value); setSelectedUserEmail(''); }} /></label>
        <p className="admin-staff-candidate-count" role="status">ნაპოვნია {existingCandidates.length} ანგარიში</p>
        <form onSubmit={handleAddExistingUser} className="admin-staff-existing-form grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_auto] gap-3">
          <span className="admin-pro-native-control-boundary">
          <select aria-label="არსებული მომხმარებლის არჩევა" value={selectedUserEmail} onChange={(event) => setSelectedUserEmail(event.target.value)} className="min-w-0 bg-slate-950 border border-emerald-500/20 p-3 rounded-xl text-white">
            <option value="">აირჩიეთ საიტზე არსებული მომხმარებელი</option>
            {existingCandidates.map((user) => (
              <option key={user.id || user.email} value={user.email}>{user.name || user.email} — {user.email}</option>
            ))}
          </select>
          </span>
          <button type="submit" disabled={staffActionBusy || !staffListReady || !selectedUserEmail} className="rounded-xl bg-emerald-500 px-5 py-3 text-xs font-black text-slate-950 disabled:opacity-50">
            <span className="admin-pro-control-caption">{staffActionBusy ? 'მუშავდება…' : 'როლისა და უფლებების არჩევა'}</span>
          </button>
        </form>
      </section>

      <section className="admin-staff-panel min-w-0 border space-y-3">
        <h3 className="font-black text-white text-base flex items-center gap-2"><UserCog className="w-5 h-5 text-emerald-400" /> {visualContent.staffInviteTitle || 'ახალი თანამშრომლის მოწვევა'}</h3>
        <form onSubmit={handleInviteStaff} aria-label="ახალი თანამშრომლის მოწვევა" className="admin-staff-create-form space-y-4 text-xs">
          <div className="admin-staff-create-fields grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input id="admin-staff-invite-name" aria-label="თანამშრომლის სახელი" type="text" required minLength={2} maxLength={100} value={staffForm.display_name} onChange={(event) => setStaffForm((current) => ({ ...current, display_name: event.target.value }))} placeholder="თანამშრომლის სახელი" className="bg-slate-950 border border-emerald-500/20 p-3 rounded-xl text-white" />
            <input aria-label="თანამშრომლის ელფოსტა" type="email" required maxLength={254} value={staffForm.email} onChange={(event) => setStaffForm((current) => ({ ...current, email: event.target.value }))} placeholder="ელფოსტა" className="bg-slate-950 border border-emerald-500/20 p-3 rounded-xl text-white" />
            <select aria-label="თანამშრომლის როლი" value={staffForm.role} onChange={(event) => setStaffForm((current) => ({ ...current, role: event.target.value }))} className="bg-slate-950 border border-emerald-500/20 p-3 rounded-xl text-white">
              {STAFF_ROLE_OPTIONS.map((role) => <option key={role.value} value={role.value}>{role.label}</option>)}
            </select>
          </div>
          <div className="admin-unified-staff-permissions rounded-2xl border border-emerald-500/15 bg-slate-950 p-4 space-y-3">
            <p className="font-bold text-slate-300">მიანიჭეთ მხოლოდ საჭირო მოდულები: {Object.values(staffForm.permissions).filter(Boolean).length} / {STAFF_PERMISSION_OPTIONS.length}</p>
            <p className="text-xs text-slate-400">როლის არჩევა უფლებებს ავტომატურად არ ცვლის. გამოიყენეთ შაბლონი ან აირჩიეთ მოდულები ხელით.</p>
            <StaffRoleSuggestion form={staffForm} setForm={setStaffForm} busy={staffActionBusy || !staffListReady} />
            <div className="admin-staff-permission-grid grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
              {STAFF_PERMISSION_OPTIONS.map((permission) => (
                <label key={permission.key} className="flex items-center gap-2 text-slate-300 cursor-pointer">
                  <input type="checkbox" checked={staffForm.permissions[permission.key]} onChange={(event) => setStaffForm((current) => ({
                    ...current,
                    permissions: { ...current.permissions, [permission.key]: event.target.checked }
                  }))} className="accent-emerald-400" />
                  <span className="admin-pro-control-caption">{permission.label}</span>
                </label>
              ))}
            </div>
          </div>
          <button type="submit" disabled={staffActionBusy || !staffListReady || !Object.values(staffForm.permissions).some(Boolean)} className="admin-staff-create-submit rounded-xl bg-emerald-500 px-5 py-3 font-black text-slate-950 disabled:opacity-50">
            <span className="admin-pro-control-caption">{staffActionBusy ? 'მოწვევა იგზავნება…' : 'Supabase Auth-ში მოწვევა და უფლებების მინიჭება'}</span>
          </button>
        </form>
      </section>

      {legacyStaffList.length > 0 && (
        <section id="admin-staff-legacy" tabIndex={-1} className="admin-staff-legacy rounded-2xl border border-amber-500/25 bg-amber-500/5 p-4 space-y-2">
          <h3 className="text-sm font-black text-amber-200">ძველი localStorage ჩანაწერები შენარჩუნებულია ({legacyStaffList.length})</h3>
          <p className="text-xs leading-5 text-amber-100/80">ეს ძველი ჩანაწერები არ იშლება, მაგრამ რეალურ წვდომას არ ანიჭებს. აირჩიეთ ჩანაწერი, გადაიტანეთ ფორმაში და გაგზავნეთ მოწვევა, რომ შეიქმნას ან დაუკავშირდეს Auth ანგარიში.</p>
          <div className="space-y-2">
            {legacyStaffList.map((legacy, index) => (
              <div key={legacy.id || legacy.email || index} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl bg-slate-950/70 p-3">
                <span className="min-w-0 text-xs text-slate-300">{legacy.name || 'თანამშრომელი'} · {legacy.email || 'ელფოსტა მითითებული არ არის'}</span>
                <button type="button" disabled={!legacy.email} onClick={() => setStaffForm((current) => ({
                  ...current,
                  display_name: legacy.name || current.display_name,
                  email: legacy.email || current.email,
                  role: 'manager',
                  permissions: createStaffPermissions(legacy.permissions)
                }))} className="shrink-0 rounded-lg border border-amber-500/30 px-3 py-2 text-[11px] font-bold text-amber-200 disabled:opacity-40">
                  ფორმაში გადატანა
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      <section id="admin-staff-directory" tabIndex={-1} className="admin-staff-list-panel min-w-0 border space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-black text-white text-base">{visualContent.staffListTitle || 'სერვერზე დაკავშირებული თანამშრომლები'} ({staffListReady ? staffList.length : '—'})</h3>
          <button type="button" onClick={() => refreshStaffList()} disabled={staffListLoading || staffActionBusy} className="rounded-xl border border-emerald-500/25 px-3 py-2 text-xs font-bold text-emerald-200 disabled:opacity-50">
            {staffListLoading ? 'იტვირთება…' : 'სიის განახლება'}
          </button>
        </div>
        {staffListLoading && <p role="status" className="text-xs text-slate-400">სერვერული სია იტვირთება…</p>}
        {!staffListLoading && !staffListReady && <p role="status" className="text-xs text-amber-200">სია დაუდასტურებელია. წვდომის შეცვლამდე ხელახლა განაახლეთ.</p>}
        <div className="admin-workspace-staff-filters grid gap-2 sm:grid-cols-[repeat(3,minmax(0,1fr))] items-end">
          <div className="min-w-0"><label htmlFor="admin-workspace-staff-search" className="block text-xs text-slate-300 mb-1">თანამშრომლის ძიება</label><input id="admin-workspace-staff-search" type="search" value={staffSearch} onChange={e => setStaffSearch(e.target.value)} placeholder="სახელი, ელფოსტა ან როლი" className="w-full min-w-0 rounded-xl border border-slate-700 bg-slate-950 px-3 text-white text-xs" /></div>
          <div className="min-w-0"><label htmlFor="admin-workspace-staff-status" className="block text-xs text-slate-300 mb-1">წვდომის სტატუსი</label><select id="admin-workspace-staff-status" value={staffStatusFilter} onChange={e => setStaffStatusFilter(e.target.value)} className="w-full min-w-0 rounded-xl border border-slate-700 bg-slate-950 px-3 text-white text-xs"><option value="all">ყველა</option><option value="active">დადასტურებული წვდომა</option><option value="inactive">წვდომა გაუქმებულია</option><option value="auth">Auth დასადასტურებელია</option></select></div>
          <div className="min-w-0"><label htmlFor="admin-staff-role-filter" className="block text-xs text-slate-300 mb-1">როლი</label><select id="admin-staff-role-filter" value={staffRoleFilter} onChange={event => setStaffRoleFilter(event.target.value)} className="w-full min-w-0 rounded-xl border border-slate-700 bg-slate-950 px-3 text-white text-xs"><option value="all">ყველა როლი</option>{STAFF_ROLE_OPTIONS.map(role => <option key={role.value} value={role.value}>{role.label}</option>)}</select></div>
          {(staffSearch || staffStatusFilter !== 'all' || staffRoleFilter !== 'all') && <button type="button" onClick={() => { setStaffSearch(''); setStaffStatusFilter('all'); setStaffRoleFilter('all'); }} className="rounded-xl bg-slate-800 px-3 text-xs text-slate-200 font-bold">გასუფთავება</button>}
        </div>
        {staffListReady && <p role="status" className="text-xs text-slate-400">ნაჩვენებია {filteredStaff.length} / {staffList.length} თანამშრომელი</p>}
        {staffListReady && filteredStaff.length === 0 && <p className="text-xs text-slate-400">{staffList.length === 0 ? 'სერვერზე თანამშრომლები ჯერ არ არის დამატებული.' : 'თანამშრომელი ვერ მოიძებნა.'}</p>}
        <div className="space-y-3">
          {filteredStaff.map((staff) => {
            const editing = editingStaffId === staff.id;
            const grantedCount = STAFF_PERMISSION_OPTIONS.filter(({ key }) => staff.permissions?.[key] === true).length;
            return (
              <article key={staff.id} data-admin-pro-staff-card className="rounded-2xl border border-emerald-500/15 bg-slate-950/60 p-4 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="admin-staff-profile min-w-0"><span className="admin-staff-profile-avatar" aria-hidden="true"><UserCog /></span><div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <strong className="text-sm text-white">{staff.display_name || staff.email}</strong>
                      <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-bold text-emerald-200">{STAFF_ROLE_LABELS[staff.role] || staff.role}</span>
                      <span data-admin-pro-staff-state={staff.is_active ? "active" : "inactive"} className={`rounded-full border px-2.5 py-1 text-[10px] font-bold ${staff.is_active ? 'border-emerald-500/25 text-emerald-200' : 'border-rose-500/25 text-rose-200'}`}>{!staff.is_active ? 'წვდომა გაუქმებულია' : staff.auth_confirmed === true && !staff.auth_account_missing ? 'აქტიური' : 'Auth დასადასტურებელია'}</span>
                    </div>
                    <p className="admin-unified-staff-email mt-1 text-xs text-slate-400">{staff.email}</p>
                    <span className="admin-unified-staff-auth" data-admin-staff-auth={staff.auth_account_missing ? "missing" : staff.auth_confirmed ? "confirmed" : "pending"}>Auth: {staff.auth_account_missing ? 'ანგარიში ვერ დადასტურდა' : staff.auth_confirmed ? 'ანგარიში დადასტურებულია' : 'მოწვევა ელოდება დადასტურებას'}</span>
                    {staff.last_sign_in_at && <p className="mt-1 text-[10px] text-slate-500">ბოლო შესვლა: {new Date(staff.last_sign_in_at).toLocaleString('ka-GE')}</p>}
                  </div></div>
                  <div className="admin-unified-staff-actions flex flex-wrap gap-2">
                    <button type="button" aria-expanded={editing} disabled={staffActionBusy || !staffListReady} onClick={() => editing ? setEditingStaffId(null) : beginEdit(staff)} className="rounded-xl border border-amber-500/25 px-3 py-2 text-xs font-bold text-amber-200 disabled:opacity-50">
                      {editing ? 'დახურვა' : 'როლის/უფლებების შეცვლა'}
                    </button>
                    {staff.is_active ? (
                      <button type="button" disabled={staffActionBusy || !staffListReady} data-admin-staff-action="revoke" onClick={() => revokeStaff(staff)} className="rounded-xl border border-rose-500/25 bg-rose-500/10 px-3 py-2 text-xs font-bold text-rose-200 disabled:opacity-50">წვდომის გაუქმება</button>
                    ) : (
                      <button type="button" disabled={staffActionBusy || !staffListReady} data-admin-staff-action="reactivate" onClick={() => reactivateStaff(staff)} className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3 py-2 text-xs font-bold text-emerald-200 disabled:opacity-50">წვდომის აღდგენა</button>
                    )}
                  </div>
                </div>

                {!editing && (
                  <div className="admin-staff-permission-meter"><div><span>მინიჭებული მოდულები</span><strong>{grantedCount} / 7</strong></div><div className="admin-staff-permission-track" role="meter" aria-label="მინიჭებული მოდულები" aria-valuemin={0} aria-valuemax={7} aria-valuenow={grantedCount}>{STAFF_PERMISSION_OPTIONS.map(({ key }) => <span key={key} data-granted={staff.permissions?.[key] === true} />)}</div></div>
                )}
                {!editing && (
                  <div className="admin-unified-staff-permission-summary flex flex-wrap gap-1.5" aria-label="მოდულების უფლებები" role="group">
                    {STAFF_PERMISSION_OPTIONS.map((permission) => (
                      <span key={permission.key} data-admin-pro-permission={staff.permissions?.[permission.key] ? "granted" : "not-granted"} className={`rounded-lg border px-2.5 py-1 text-[10px] ${staff.permissions?.[permission.key] ? 'border-emerald-500/25 bg-emerald-500/10 text-emerald-200' : 'border-slate-800 bg-slate-900 text-slate-500'}`}>
                        {permission.label}: {staff.permissions?.[permission.key] ? '✓' : '—'}
                      </span>
                    ))}
                  </div>
                )}

                {editing && (
                  <div className="admin-unified-staff-permissions rounded-xl border border-amber-500/20 bg-slate-900 p-4 space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input value={editForm.display_name} onChange={(event) => setEditForm((current) => ({ ...current, display_name: event.target.value }))} minLength={2} maxLength={100} className="rounded-lg border border-slate-700 bg-slate-950 p-2.5 text-xs text-white" aria-label="თანამშრომლის სახელი" />
                      <select aria-label="თანამშრომლის როლის შეცვლა" value={editForm.role} onChange={(event) => setEditForm((current) => ({ ...current, role: event.target.value }))} className="rounded-lg border border-slate-700 bg-slate-950 p-2.5 text-xs text-white">
                        {STAFF_ROLE_OPTIONS.map((role) => <option key={role.value} value={role.value}>{role.label}</option>)}
                      </select>
                    </div>
                    <StaffRoleSuggestion form={editForm} setForm={setEditForm} busy={staffActionBusy || !staffListReady} original={staff} />
                    <p className="text-xs text-slate-300">არჩეული უფლებები: {Object.values(editForm.permissions).filter(Boolean).length} / {STAFF_PERMISSION_OPTIONS.length}</p>
                    <div className="admin-staff-permission-grid grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2">
                      {STAFF_PERMISSION_OPTIONS.map((permission) => (
                        <label key={permission.key} className="flex items-center gap-2 text-xs text-slate-300">
                          <input type="checkbox" checked={editForm.permissions[permission.key]} onChange={(event) => setEditForm((current) => ({
                            ...current,
                            permissions: { ...current.permissions, [permission.key]: event.target.checked }
                          }))} className="accent-amber-400" />
                          {permission.label}
                        </label>
                      ))}
                    </div>
                    <div className="flex justify-end gap-2">
                      <button type="button" onClick={() => setEditingStaffId(null)} className="rounded-lg bg-slate-950 px-3 py-2 text-xs text-slate-300">გაუქმება</button>
                      <button type="button" disabled={staffActionBusy || !staffListReady || (staff.is_active && !Object.values(editForm.permissions).some(Boolean)) || (!staffAccessChange(staff, editForm).changed && editForm.display_name.trim() === staff.display_name)} data-admin-staff-action="save" onClick={() => saveStaff(staff)} className="rounded-lg bg-amber-400 px-4 py-2 text-xs font-black text-slate-950 disabled:opacity-50">სერვერზე შენახვა</button>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default function AdminDashboardPro({
  adminLoggedIn,
  adminUserId = null,
  currentLang = 'ka',
  adminAccess = EMPTY_ADMIN_ACCESS,
  setAdminLoggedIn,
  adminLoginForm,
  setAdminLoginForm,
  handleAdminLogin,
  handleLogout,
  adminError,
  orders = [],
  ordersReady = false,
  ordersError = '',
  setOrders,
  usersList = [],
  setUsersList,
  products = [],
  setProducts,
  refreshProducts,
  vendorsList = [],
  setVendorsList,
  coupons = [],
  setCoupons,
  categoriesList = [],
  setCategoriesList,
  bannersList = [],
  setBannersList,
  onSaveStorefrontDraft,
  onRestoreStorefrontVersion,
  storefrontDraftBusy = false,
  onPublishStorefront,
  storefrontPublishBusy = false,
  storefrontDraftRevision = null,
  storefrontDraftMatchesServer = false,
  storefrontDraftConflict = false,
  storefrontPublishConfirmed = false,
  publishedShoppingModeSettings = null,
  publishedNexusSettings = null,
  nexusCatalogueReady = false,
  publishedCharacterSettings = null,
  onTestPublishedCharacter,
  characterMobile = false,
  siteSettings,
  setSiteSettings,
  formatPrice,
  deliveryFees,
  setDeliveryFees
}) {
  const [adminTab, setAdminTab] = useState('command');
  const [flashWorkspaceTab,setFlashWorkspaceTab]=useState('pricing');
  const [flashDesignOpened,setFlashDesignOpened]=useState(false);
  const [adminVisualPreviewTab, setAdminVisualPreviewTab] = useState('orders');
  const adminSessionVersion = useRef(0);
  const adminSessionActiveRef = useRef(Boolean(adminLoggedIn));
  const isCurrentAdminSession = (version) => adminSessionActiveRef.current && version === adminSessionVersion.current;
  const isOwner = adminAccess?.is_admin === true;
  const historyScopeRef=useRef({ownerId:null,isOwner:false});
  useLayoutEffect(()=>{
    historyScopeRef.current={ownerId:adminUserId,isOwner:isOwner&&adminLoggedIn===true};
    return ()=>{historyScopeRef.current={ownerId:null,isOwner:false};};
  },[adminUserId,isOwner,adminLoggedIn]);
  const readSystemHistory=useMemo(()=>createSystemHistoryReader({
    enabled:SYSTEM_HISTORY_ENABLED&&ADMIN_MFA_ROLLOUT_ENABLED,
    client:supabase,getContext:()=>({...historyScopeRef.current,epoch:adminSessionVersion.current,
      isOwner:historyScopeRef.current.isOwner&&adminSessionActiveRef.current})
  }),[]);
  const hasModulePermission = (permission) => hasAdminPermission(adminAccess, permission);
  const hasProductsPermission = hasModulePermission('products');
  const hasOrdersPermission = hasModulePermission('orders');
  const hasExpensesPermission = hasModulePermission('expenses');
  const hasCrmPermission = hasModulePermission('crm');
  const hasSupportPermission = hasModulePermission('support');
  const hasSettingsPermission = hasModulePermission('settings');
  const canAccessAdminTab = (tabId) => {
    const permission = ADMIN_TAB_PERMISSION[tabId];
    if (permission === 'owner') return isOwner;
    return Boolean(permission && hasModulePermission(permission));
  };
  const getDefaultAdminTab = () => {
    if (isOwner) return 'command';
    return STAFF_DEFAULT_TAB_ORDER.find(canAccessAdminTab) || 'command';
  };
  // Render a permitted tab immediately; the effect below only synchronizes state.
  const visibleAdminTab = canAccessAdminTab(adminTab) ? adminTab : getDefaultAdminTab();
  // Keep a real, read-only admin module mounted behind the visual editor for live inspection.
  const adminContentTab = visibleAdminTab === 'admin_visual_editor' ? adminVisualPreviewTab : visibleAdminTab;
  useEffect(() => { if (adminTab !== 'admin_visual_editor' && adminTab !== 'visual_editor' && canAccessAdminTab(adminTab)) setAdminVisualPreviewTab(adminTab); }, [adminTab, adminAccess]);
  const [adminVisualDesign, setAdminVisualDesign] = useState(() => normalizeAdminPanelVisualDesign(DEFAULT_ADMIN_PANEL_VISUAL_DESIGN));
  const [adminVisualDesignReady, setAdminVisualDesignReady] = useState(false);
  // New workspace is the default; saved custom appearance remains available.
  const [adminAppearanceMode, setAdminAppearanceMode] = useState('studio');
  const [adminVisualSyncStatus, setAdminVisualSyncStatus] = useState('idle');
  const [adminVisualReloadKey, setAdminVisualReloadKey] = useState(0);
  const adminVisualSkipNextSaveRef = useRef(false);
  const adminVisualSaveQueueRef = useRef(Promise.resolve());
  const adminVisualSaveVersionRef = useRef(0);
  const adminVisualUpdatedAtRef = useRef(null);
  const adminVisualDesignRef = useRef(adminVisualDesign);
  const adminVisualSyncStatusRef = useRef(adminVisualSyncStatus);
  const adminVisualHasLocalChangesRef = useRef(false);
  adminVisualSyncStatusRef.current = adminVisualSyncStatus;
  const handleAdminVisualDesignChange = (value) => {
    setAdminAppearanceMode('saved');
    const normalized = normalizeAdminPanelVisualDesign(value);
    adminVisualSaveVersionRef.current += 1;
    adminVisualHasLocalChangesRef.current = true;
    // Never display a successful cloud save during the debounce window.
    setAdminVisualSyncStatus('saving');
    adminVisualDesignRef.current = normalized;
    setAdminVisualDesign(normalized);
  };
  const retryAdminVisualSave = () => {
    handleAdminVisualDesignChange({ ...adminVisualDesign });
  };
  const savedAdminAppearance = useMemo(() => resolveAdminWorkspaceAppearance(adminVisualDesign), [adminVisualDesign]);
  const effectiveAdminVisualDesign = useMemo(() => adminAppearanceMode === 'saved' ? savedAdminAppearance : resolveAdminStudioAppearance(adminVisualDesign), [adminVisualDesign, adminAppearanceMode, savedAdminAppearance]);
  const adminVisualStyle = useMemo(() => buildAdminPanelVisualStyle(effectiveAdminVisualDesign), [effectiveAdminVisualDesign]);
  // Staff receive a presentation-only default; never load or save owner design on their behalf.
  const staffWorkspaceVisualStyle = useMemo(() => buildAdminPanelVisualStyle(resolveAdminStudioAppearance(DEFAULT_ADMIN_PANEL_VISUAL_DESIGN)), []);

  useEffect(() => {
    let active = true;
    if (!adminLoggedIn || !isOwner) {
      setAdminVisualDesignReady(false);
      setAdminVisualSyncStatus('idle');
      return () => { active = false; };
    }

    setAdminVisualDesignReady(false);
    setAdminVisualSyncStatus('loading');
    const loadSharedDesign = async () => {
      try {
        const sharedState = await fetchAdminPanelVisualDesign();
        if (!active) return;
        adminVisualUpdatedAtRef.current = sharedState.updatedAt;

        let nextDesign = sharedState.design;
        if (!nextDesign) {
          // One-time migration: preserve settings made in the original browser
          // when the shared record does not exist yet.
          nextDesign = loadAdminPanelVisualDesign();
          let hasLegacySettings = false;
          try {
            hasLegacySettings = Boolean(window.localStorage.getItem(ADMIN_PANEL_VISUAL_STORAGE_KEY));
          } catch {
            hasLegacySettings = false;
          }
          if (hasLegacySettings) {
            const savedState = await saveAdminPanelVisualDesignToCloud(nextDesign, adminVisualUpdatedAtRef.current);
            adminVisualUpdatedAtRef.current = savedState.updatedAt;
            if (!active) return;
          }
        }

        adminVisualSkipNextSaveRef.current = true;
        const normalized = normalizeAdminPanelVisualDesign(nextDesign || DEFAULT_ADMIN_PANEL_VISUAL_DESIGN);
        adminVisualDesignRef.current = normalized;
        adminVisualHasLocalChangesRef.current = false;
        setAdminVisualDesign(normalized);
        saveAdminPanelVisualDesign(normalized);
        setAdminVisualDesignReady(true);
        setAdminVisualSyncStatus('saved');
      } catch (error) {
        if (!active) return;
        // Keep the last local appearance visible, but never pretend it synced.
        adminVisualSkipNextSaveRef.current = true;
        const localFallback = loadAdminPanelVisualDesign();
        adminVisualDesignRef.current = localFallback;
        adminVisualHasLocalChangesRef.current = false;
        setAdminVisualDesign(localFallback);
        setAdminVisualSyncStatus('error');
        setAdminVisualDesignReady(false);
        console.error('GEOSTORE shared admin visual settings failed to load:', error);
      }
    };

    void loadSharedDesign();
    return () => { active = false; };
  }, [adminLoggedIn, isOwner, adminVisualReloadKey]);

  useEffect(() => {
    if (!adminLoggedIn || !isOwner || !adminVisualDesignReady) return;
    if (adminVisualSkipNextSaveRef.current) {
      adminVisualSkipNextSaveRef.current = false;
      return;
    }

    saveAdminPanelVisualDesign(adminVisualDesign);
    const saveVersion = ++adminVisualSaveVersionRef.current;
    let active = true;
    const timer = window.setTimeout(() => {
      setAdminVisualSyncStatus('saving');
      adminVisualSaveQueueRef.current = adminVisualSaveQueueRef.current
        .catch(() => undefined)
        .then(() => {
          if (!active || saveVersion !== adminVisualSaveVersionRef.current) return null;
          return saveAdminPanelVisualDesignToCloud(adminVisualDesign, adminVisualUpdatedAtRef.current);
        })
        .then(savedState => {
          if (!savedState) return;
          adminVisualUpdatedAtRef.current = savedState.updatedAt;
          if (active && saveVersion === adminVisualSaveVersionRef.current) {
            adminVisualHasLocalChangesRef.current = false;
            setAdminVisualSyncStatus('saved');
          }
        })
        .catch(error => {
          if (active && saveVersion === adminVisualSaveVersionRef.current) {
            setAdminVisualSyncStatus(error?.code === '40001' ? 'conflict' : 'error');
          }
          console.error('GEOSTORE shared admin visual settings failed to save:', error);
        });
    }, 650);

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [adminVisualDesign, adminVisualDesignReady, adminLoggedIn, isOwner]);

  // Keep already-open owner sessions in sync with changes saved from another device.
  // A local unsaved draft always wins over a background refresh.
  useEffect(() => {
    if (!adminLoggedIn || !isOwner || !adminVisualDesignReady || adminVisualSyncStatus !== 'saved') return;
    let active = true;
    let inFlight = false;

    const refreshSharedDesign = async () => {
      if (
        inFlight ||
        !active ||
        document.visibilityState === 'hidden' ||
        adminVisualHasLocalChangesRef.current ||
        adminVisualSyncStatusRef.current !== 'saved'
      ) return;

      inFlight = true;
      const requestVersion = adminVisualSaveVersionRef.current;
      try {
        const sharedState = await fetchAdminPanelVisualDesign();
        if (
          !active ||
          !sharedState.design ||
          requestVersion !== adminVisualSaveVersionRef.current ||
          adminVisualHasLocalChangesRef.current ||
          adminVisualSyncStatusRef.current !== 'saved'
        ) return;

        adminVisualUpdatedAtRef.current = sharedState.updatedAt;
        const normalized = normalizeAdminPanelVisualDesign(sharedState.design);
        if (JSON.stringify(normalized) === JSON.stringify(adminVisualDesignRef.current)) return;

        adminVisualSkipNextSaveRef.current = true;
        adminVisualDesignRef.current = normalized;
        saveAdminPanelVisualDesign(normalized);
        setAdminVisualDesign(normalized);
      } catch (error) {
        // A transient background refresh failure must not overwrite a valid local draft
        // or misreport the last successful save as failed.
        console.warn('GEOSTORE shared admin visual refresh failed:', error);
      } finally {
        inFlight = false;
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') void refreshSharedDesign();
    };
    window.addEventListener('focus', refreshSharedDesign);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    void refreshSharedDesign();
    const interval = window.setInterval(refreshSharedDesign, 30000);

    return () => {
      active = false;
      window.clearInterval(interval);
      window.removeEventListener('focus', refreshSharedDesign);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [adminLoggedIn, isOwner, adminVisualDesignReady, adminVisualSyncStatus]);

  useEffect(() => {
    if (!adminLoggedIn) return;
    if (!canAccessAdminTab(adminTab)) setAdminTab(getDefaultAdminTab());
  }, [adminLoggedIn, adminAccess, adminTab]); 
  const [userSearchQuery, setUserSearchQuery] = useState('');
  const [crmStatusFilter, setCrmStatusFilter] = useState('all');
  const [crmReady, setCrmReady] = useState(false);
  const [crmSaving, setCrmSaving] = useState(false);
  const crmFetchRef = useRef(null);
  const crmWriteRef = useRef(null);
  const [crmPage, setCrmPage] = useState(1);
  const [serverCustomers, setServerCustomers] = useState([]);
  const [crmLoading, setCrmLoading] = useState(false);
  const [crmError, setCrmError] = useState('');
  const crmSessionVersion = useRef(0);
  const crmHasLoadedRef = useRef(false);
  const [productSearchQuery, setProductSearchQuery] = useState('');
  const [productCategoryFilter, setProductCategoryFilter] = useState('ყველა');
  const [productPage, setProductPage] = useState(1);
  const [productStatusFilter, setProductStatusFilter] = useState('all');
  const [productQualityFilter,setProductQualityFilter]=useState('all');
  const [productCatalogueMode, setProductCatalogueMode] = useState('compact');
  const [productBrandFilter, setProductBrandFilter] = useState('');
  const [productMinPrice, setProductMinPrice] = useState('');
  const [productMaxPrice, setProductMaxPrice] = useState('');
  const [productSort, setProductSort] = useState('newest');
  const [productPublishBusyIds, setProductPublishBusyIds] = useState({});
  const productSaveInFlight = useRef(null);
  const [productSaveBusy, setProductSaveBusy] = useState(false);
  const productRowInFlight = useRef(new Map());
  const [productDeleteBusy, setProductDeleteBusy] = useState(() => new Set());
  const [productSaveNotice, setProductSaveNotice] = useState(null);
  const [quickProductDrafts, setQuickProductDrafts] = useState({});
  const quickProductInFlight = useRef(new Map());
  const [quickProductBusy, setQuickProductBusy] = useState(() => new Set());
  const [quickProductNotice, setQuickProductNotice] = useState(null);

  const [orderSearchQuery, setOrderSearchQuery] = useState('');
  const orderStatusOptions = ['ყველა', 'ახალი', 'მუშავდება', 'გაგზავნილი', 'დასრულებული', 'გაუქმებული'];
  const [orderStatusFilter, setOrderStatusFilter] = useState('ყველა');
  const [orderPageByStatus, setOrderPageByStatus] = useState({});
  const [analyticsPeriod, setAnalyticsPeriod] = useState('all');
  const [financeStockQuery, setFinanceStockQuery] = useState('');
  const [financeStockFilter, setFinanceStockFilter] = useState('all');
  const [businessComparisonDays, setBusinessComparisonDays] = useState(30);
  const [businessForecastHorizon, setBusinessForecastHorizon] = useState(7);
  const [businessCustomerDays, setBusinessCustomerDays] = useState(30);
  const [businessCampaignDays, setBusinessCampaignDays] = useState(30);
  const [inventoryMovementRows, setInventoryMovementRows] = useState([]);
  const [inventoryMovementLoading, setInventoryMovementLoading] = useState(false);
  const [inventoryMovementError, setInventoryMovementError] = useState('');
  const [inventoryMovementCursor, setInventoryMovementCursor] = useState(null);
  const [inventoryMovementHasMore, setInventoryMovementHasMore] = useState(false);
  const [inventoryMovementProductQuery, setInventoryMovementProductQuery] = useState('');
  const [inventoryMovementProductFilter, setInventoryMovementProductFilter] = useState('');
  const inventoryMovementRequestRef = useRef(0);
  const [replenishmentSettings, setReplenishmentSettings] = useState([]);
  // Prevent writes before server revisions have been loaded and validated.
  const [replenishmentSettingsReady, setReplenishmentSettingsReady] = useState(false);
  const [replenishmentLoading, setReplenishmentLoading] = useState(false);
  const [replenishmentError, setReplenishmentError] = useState('');
  const [replenishmentQuery, setReplenishmentQuery] = useState('');
  const [replenishmentStockFilter, setReplenishmentStockFilter] = useState('all');
  const [replenishmentSort, setReplenishmentSort] = useState('priority');
  const [replenishmentPage, setReplenishmentPage] = useState(1);
  const [replenishmentDrafts, setReplenishmentDrafts] = useState({});
  const [replenishmentConflictKeys, setReplenishmentConflictKeys] = useState({});
  const [replenishmentSavingKey, setReplenishmentSavingKey] = useState('');
  const [replenishmentSavedKey, setReplenishmentSavedKey] = useState('');
  const replenishmentReadBusyRef = useRef(false);
  const replenishmentRequestRef = useRef(0);
  const replenishmentSavingRef = useRef(false);
  const replenishmentRecoveryRef = useRef(false);
  const ORDERS_PER_PAGE = 5;
  const PRODUCTS_PER_PAGE = 10;
  const REPLENISHMENT_PER_PAGE = 10;
  const CRM_PER_PAGE = 10;
  const EXPENSES_PER_PAGE = 10;

  // 🌟 შეკვეთის დეტალების ნახვის მოდალის სახელმწიფო (Order Details Modal)
  const [selectedOrderForModal, setSelectedOrderForModal] = useState(null);
  const [orderAdminNoteInput, setOrderAdminNoteInput] = useState('');
  const [isSavingOrderNote, setIsSavingOrderNote] = useState(false);
  const orderStatusInFlight = useRef(new Map());
  const [orderStatusBusy, setOrderStatusBusy] = useState(() => new Set());
  const [orderStatusNotice, setOrderStatusNotice] = useState(null);
  const [orderNoteNotice, setOrderNoteNotice] = useState(null);
  const orderNoteInFlight = useRef(null);
  const [reactivationOrder, setReactivationOrder] = useState(null);
  const [reactivationPassword, setReactivationPassword] = useState('');
  const [reactivationCode,setReactivationCode]=useState('');
  const [reactivationFactors,setReactivationFactors]=useState([]);
  const [reactivationFactorId,setReactivationFactorId]=useState('');
  const [reactivationFactorsLoading,setReactivationFactorsLoading]=useState(false);
  const reactivationSubmitRef=useRef(false);
  const [reactivationError, setReactivationError] = useState('');
  const [isReactivatingOrder, setIsReactivatingOrder] = useState(false);

  const orderDetailDialogRef = useRef(null);
  const orderDetailCloseButtonRef = useRef(null);
  const orderDetailTriggerRef = useRef(null);
  const orderDetailWasOpenRef = useRef(false);
  const reactivationTriggerRef = useRef(null);
  const reactivationDialogWasOpenRef = useRef(false);

  // Keep keyboard focus inside the topmost order-related dialog and restore the
  // exact order-row trigger when the order detail dialog closes.
  useEffect(() => {
    if (selectedOrderForModal && !orderDetailWasOpenRef.current) {
      orderDetailWasOpenRef.current = true;
      const frame = window.requestAnimationFrame(() => {
        if (!reactivationOrder) orderDetailCloseButtonRef.current?.focus();
      });
      return () => window.cancelAnimationFrame(frame);
    }

    if (reactivationOrder) {
      reactivationDialogWasOpenRef.current = true;
    } else if (reactivationDialogWasOpenRef.current) {
      reactivationDialogWasOpenRef.current = false;
      const trigger = reactivationTriggerRef.current;
      if (trigger?.isConnected) {
        trigger.focus();
      } else if (orderDetailCloseButtonRef.current?.isConnected) {
        orderDetailCloseButtonRef.current.focus();
      }
    }

    if (!selectedOrderForModal && orderDetailWasOpenRef.current) {
      orderDetailWasOpenRef.current = false;
      const trigger = orderDetailTriggerRef.current;
      if (trigger?.isConnected) trigger.focus();
    }
  }, [selectedOrderForModal, reactivationOrder]);

  useEffect(() => {
    if (!selectedOrderForModal && !reactivationOrder) return undefined;

    const handleOrderDialogKeyDown = (event) => {
      const activeDialog = reactivationOrder
        ? document.querySelector('[aria-labelledby="reactivation-title"]')
        : orderDetailDialogRef.current;
      if (!activeDialog) return;

      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        if (reactivationOrder) {
          // The password confirmation is the topmost dialog. Never dismiss
          // the underlying order details while reactivation is in progress.
          if (!isReactivatingOrder) {
            setReactivationOrder(null);
            setReactivationPassword('');
            setReactivationError('');
          }
          return;
        }
        setSelectedOrderForModal(null);
        return;
      }

      if (event.key !== 'Tab') return;
      const focusable = Array.from(activeDialog.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )).filter(element =>
        !element.matches(':disabled') &&
        element.getAttribute('aria-hidden') !== 'true' &&
        !element.hasAttribute('hidden') &&
        element.getClientRects().length > 0
      );

      if (focusable.length === 0) {
        event.preventDefault();
        activeDialog.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const current = document.activeElement;
      if (!activeDialog.contains(current)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && (current === first || current === activeDialog)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && current === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleOrderDialogKeyDown);
    return () => document.removeEventListener('keydown', handleOrderDialogKeyDown);
  }, [selectedOrderForModal, reactivationOrder, isReactivatingOrder]);

  const [editingUserId, setEditingUserId] = useState(null);
  const [editUserDiscount, setEditUserDiscount] = useState('');
  const [editUserNotes, setEditUserNotes] = useState('');

  const [editingCatId, setEditingCatId] = useState(null);
  const [editCatName, setEditCatName] = useState('');
  const [editCatIcon, setEditCatIcon] = useState('Shirt');
  const [editCatImage, setEditCatImage] = useState('');

  const [calcForm, setCalcForm] = useState({
    purchaseCost: '45',
    sellingPrice: '99',
    discountPercent: '0',
    shippingCost: '5',
    packagingCost: '2',
    processingFee: '2',
    otherExpenses: '0',
    quantity: '1'
  });

  const [expenses, setExpenses] = useState([]);
  const [expensesError, setExpensesError] = useState('');
  const [expensesReady, setExpensesReady] = useState(false);
  const [expensesLoading, setExpensesLoading] = useState(false);
  const [expensesLastVerifiedAt, setExpensesLastVerifiedAt] = useState(null);
  const [expenseMutationBusy, setExpenseMutationBusy] = useState('');
  const [expenseMutationNotice, setExpenseMutationNotice] = useState(null);
  const expenseMutationInFlightRef = useRef(false);
  const expenseMutationVersionRef = useRef(0);
  // A slow 15-second poll must never replace a newer refresh or post-mutation ledger.
  const expenseFetchRequestRef = useRef(0);
  const expenseFetchInFlightRef = useRef(false);
  const expenseExportInFlightRef = useRef(false);
  const [expenseExportBusy, setExpenseExportBusy] = useState(false);
  const expenseExportMountedRef = useRef(false);
  useEffect(() => {
    expenseExportMountedRef.current = true;
    return () => { expenseExportMountedRef.current = false; };
  }, []);
  const [expenseSearchQuery, setExpenseSearchQuery] = useState('');
  const [expenseCategoryFilter, setExpenseCategoryFilter] = useState('all');
  const [expensePage, setExpensePage] = useState(1);
  const [expenseForm, setExpenseForm] = useState({ category: 'რეკლამა & მარკეტინგი', amount: '', date: getLocalDateInputValue(), description: '' });

  const [aiQuery, setAiQuery] = useState('');
  const [deliveryFeeDraft, setDeliveryFeeDraft] = useState(null);
  const [deliveryFeeSaving, setDeliveryFeeSaving] = useState(false);
  const deliveryFeeWriteRef = useRef(null);
  const aiFinanceSnapshotRef = useRef(null);
  const [aiChatLogs, setAiChatLogs] = useState([
    { role: 'assistant', text: 'მოგესალმებით! ეს არის წესებზე დაფუძნებული ფინანსური ასისტენტი. შეგიძლიათ იკითხოთ შემოსავალი, მოგება, ხარჯები, გაუქმებები და დამატებითი მომსახურება.' }
  ]);
  const [isAiThinking, setIsAiThinking] = useState(false);
  // Discard scheduled financial replies when the admin session ends or this view unmounts.
  const aiResponseVersionRef = useRef(0);
  const aiResponseInFlightRef = useRef(false);
  useEffect(() => () => {
    aiResponseVersionRef.current += 1;
    aiResponseInFlightRef.current = false;
  }, []);

  const fetchInventoryReplenishmentSettings = async () => {
    const requestSessionVersion = adminSessionVersion.current;
    if (!hasProductsPermission || !isCurrentAdminSession(requestSessionVersion)) return false;
    const requestId = ++replenishmentRequestRef.current;
    replenishmentReadBusyRef.current = true;
    setReplenishmentLoading(true);
    setReplenishmentError('');
    try {
      const headers = await getSupabaseHeaders();
      if (requestId !== replenishmentRequestRef.current || !isCurrentAdminSession(requestSessionVersion)) return false;
      const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/admin_list_inventory_replenishment_settings`, {
        method: 'POST', headers, body: JSON.stringify({ p_limit: 1000 })
      });
      if (requestId !== replenishmentRequestRef.current || !isCurrentAdminSession(requestSessionVersion)) return false;
      if (!response.ok) {
        const detail = await response.text().catch(() => '');
        let message = detail;
        try { message = JSON.parse(detail)?.message || detail; } catch { /* Keep plain-text errors. */ }
        throw new Error(message || `HTTP ${response.status}`);
      }
      const result = await response.json();
      if (requestId !== replenishmentRequestRef.current || !isCurrentAdminSession(requestSessionVersion)) return false;
      const settings = validateReplenishmentSettingsResponse(result);
      setReplenishmentSettings(settings);
      setReplenishmentSettingsReady(true);
      return true;
    } catch (error) {
      if (requestId !== replenishmentRequestRef.current || !isCurrentAdminSession(requestSessionVersion)) return false;
      setReplenishmentError(error?.message || 'შევსების პარამეტრების ჩატვირთვა ვერ მოხერხდა.');
      return false;
    } finally {
      if (requestId === replenishmentRequestRef.current && isCurrentAdminSession(requestSessionVersion)) {
        replenishmentReadBusyRef.current = false;
        setReplenishmentLoading(false);
      }
    }
  };

  const refreshInventoryReplenishmentFromToolbar = () => {
    if (replenishmentReadBusyRef.current || replenishmentSavingRef.current || replenishmentRecoveryRef.current) return;
    setReplenishmentSavedKey('');
    void fetchInventoryReplenishmentSettings();
  };

  const recoverInventoryReplenishmentConflict = async positionKey => {
    const requestSessionVersion = adminSessionVersion.current;
    if (!hasProductsPermission || !replenishmentSettingsReady || replenishmentLoading || replenishmentSavingRef.current || replenishmentRecoveryRef.current || replenishmentReadBusyRef.current || !isCurrentAdminSession(requestSessionVersion)) return;
    replenishmentRecoveryRef.current = true;
    try {
      // Discard a stale local draft only after the authoritative list loaded.
      if (await fetchInventoryReplenishmentSettings() !== true || !isCurrentAdminSession(requestSessionVersion)) return;
      setReplenishmentDrafts(current => {
        const next = { ...current };
        delete next[positionKey];
        return next;
      });
      setReplenishmentConflictKeys(current => {
        const next = { ...current };
        delete next[positionKey];
        return next;
      });
    } finally {
      if (isCurrentAdminSession(requestSessionVersion)) replenishmentRecoveryRef.current = false;
    }
  };

  const saveInventoryReplenishmentSetting = async (position) => {
    const requestSessionVersion = adminSessionVersion.current;
    if (!hasProductsPermission || replenishmentSavingRef.current || replenishmentSavingKey || replenishmentLoading || !replenishmentSettingsReady || !isCurrentAdminSession(requestSessionVersion) || replenishmentReadBusyRef.current || replenishmentRecoveryRef.current || replenishmentConflictKeys[position.key]) return;
    const draft = replenishmentDrafts[position.key] || {};
    const expectedUpdatedAt = Object.prototype.hasOwnProperty.call(draft, 'expectedUpdatedAt') ? draft.expectedUpdatedAt : position.updatedAt;
    if (position.hasCustomSetting && !expectedUpdatedAt) {
      setReplenishmentError('შენახულ პარამეტრს ვერსიის ინფორმაცია აკლია. განაახლეთ მონაცემები ხელახლა შენახვამდე.');
      return;
    }
    const rawThreshold = draft.threshold ?? position.threshold;
    const rawTarget = draft.target ?? position.target;
    const threshold = Number(rawThreshold);
    const target = Number(rawTarget);
    if (String(rawThreshold).trim() === '' || String(rawTarget).trim() === '' ||
        !Number.isSafeInteger(threshold) || threshold < 0 ||
        threshold > 100000 || !Number.isSafeInteger(target) || target <= threshold || target > 1000000) {
      setReplenishmentError('დაბალი მარაგის ზღვარი უნდა იყოს 0–100000, ხოლო სამიზნე — მასზე მეტი და არაუმეტეს 1000000.');
      return;
    }
    replenishmentSavingRef.current = true;
    setReplenishmentSavingKey(position.key);
    setReplenishmentSavedKey('');
    setReplenishmentError('');
    // Keep the saved values stable even if a new refresh starts while the request is in flight.
    const savedThreshold = threshold;
    const savedTarget = target;
    try {
      const headers = await getSupabaseHeaders();
      if (!isCurrentAdminSession(requestSessionVersion)) return;
      const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/admin_save_inventory_replenishment_setting`, {
        method: 'POST', headers,
        body: JSON.stringify({
          p_product_id: position.productId,
          p_variant_id: position.variantId,
          p_low_stock_threshold: savedThreshold,
          p_target_stock: savedTarget,
          p_expected_updated_at: expectedUpdatedAt
        })
      });
      if (!isCurrentAdminSession(requestSessionVersion)) return;
      if (!response.ok) {
        const detail = await response.text().catch(() => '');
        if (!isCurrentAdminSession(requestSessionVersion)) return;
        let message = detail;
        let isConflict = false;
        try {
          const payload = JSON.parse(detail);
          message = payload?.message || detail;
          isConflict = payload?.code === '40001';
        } catch { /* Keep plain-text errors. */ }
        if (isConflict) {
          setReplenishmentConflictKeys(current => ({ ...current, [position.key]: true }));
        }
        throw new Error(message || `HTTP ${response.status}`);
      }
      const saveResult = await response.json();
      if (!isCurrentAdminSession(requestSessionVersion)) return;
      const savedSetting = validateReplenishmentSaveResponse(saveResult, position, savedThreshold, savedTarget, expectedUpdatedAt);
      const refreshed = await fetchInventoryReplenishmentSettings();
      if (!isCurrentAdminSession(requestSessionVersion)) return;
      if (!refreshed) {
        // The save was confirmed. Preserve the authoritative returned version for this
        // row instead of leaving an old revision behind after a failed list refresh.
        setReplenishmentSettings(current => [
          ...current.filter(item =>
            String(item.product_id) !== String(position.productId) ||
            (item.variant_id ?? null) !== (position.variantId ?? null)
          ),
          savedSetting
        ]);
        setReplenishmentError('პარამეტრი შენახულია, მაგრამ სრული სიის განახლება ვერ მოხერხდა. დანარჩენი მონაცემების გადასამოწმებლად დააჭირეთ „განახლება“.');
      }
      setReplenishmentDrafts(current => {
        const next = { ...current };
        delete next[position.key];
        return next;
      });
      setReplenishmentConflictKeys(current => {
        const next = { ...current };
        delete next[position.key];
        return next;
      });
      if (refreshed) setReplenishmentSavedKey(position.key);
    } catch (error) {
      if (isCurrentAdminSession(requestSessionVersion)) setReplenishmentError(error?.message || 'შევსების პარამეტრების შენახვა ვერ მოხერხდა.');
    } finally {
      if (isCurrentAdminSession(requestSessionVersion)) {
        replenishmentSavingRef.current = false;
        setReplenishmentSavingKey('');
      }
    }
  };

  const fetchInventoryMovements = async (beforeId = null, append = false) => {
    if (!hasProductsPermission) return;
    const requestId = ++inventoryMovementRequestRef.current;
    setInventoryMovementLoading(true);
    if (!append) {
      // Never show rows or pagination from a previous product after a filter change.
      setInventoryMovementRows([]);
      setInventoryMovementCursor(null);
      setInventoryMovementHasMore(false);
      setInventoryMovementError('');
    }
    try {
      const headers = await getSupabaseHeaders();
      const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/admin_list_inventory_movements`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          p_product_id: inventoryMovementProductFilter || null,
          p_before_id: beforeId,
          p_limit: 50
        })
      });
      if (requestId !== inventoryMovementRequestRef.current) return;
      if (!response.ok) {
        const detail = await response.text().catch(() => '');
        throw new Error(detail || `HTTP ${response.status}`);
      }
      const result = await response.json();
      if (requestId !== inventoryMovementRequestRef.current) return;
      const rows = Array.isArray(result?.items) ? result.items : [];
      setInventoryMovementRows(current => append
        ? [...current, ...rows.filter(row => !current.some(existing => String(existing.id) === String(row.id)))]
        : rows
      );
      const nextCursor = result?.next_cursor ?? null;
      // A missing or unchanged cursor must not keep offering the same page forever.
      const canLoadNextPage = result?.has_more === true && nextCursor !== null && String(nextCursor) !== String(beforeId ?? '');
      setInventoryMovementCursor(canLoadNextPage ? nextCursor : null);
      setInventoryMovementHasMore(canLoadNextPage);
      setInventoryMovementError('');
    } catch (error) {
      if (requestId !== inventoryMovementRequestRef.current) return;
      setInventoryMovementError(error?.message || 'მარაგის ისტორიის ჩატვირთვა ვერ მოხერხდა.');
    } finally {
      if (requestId === inventoryMovementRequestRef.current) setInventoryMovementLoading(false);
    }
  };

  useEffect(() => {
    if (!hasProductsPermission) {
      inventoryMovementRequestRef.current += 1;
      setInventoryMovementRows([]);
      setInventoryMovementCursor(null);
      setInventoryMovementHasMore(false);
      setInventoryMovementError('');
      return undefined;
    }
    if (visibleAdminTab !== 'inventory') {
      inventoryMovementRequestRef.current += 1;
      return undefined;
    }
    void fetchInventoryMovements(null, false);
    return () => { inventoryMovementRequestRef.current += 1; };
  }, [hasProductsPermission, visibleAdminTab, inventoryMovementProductFilter]);

  useEffect(() => {
    if (!hasProductsPermission) {
      replenishmentRequestRef.current += 1;
      setReplenishmentSettings([]);
      setReplenishmentSettingsReady(false);
      replenishmentReadBusyRef.current = false;
      setReplenishmentLoading(false);
      setReplenishmentSavedKey('');
      setReplenishmentError('');
      setReplenishmentDrafts({});
      setReplenishmentConflictKeys({});
      return undefined;
    }
    void fetchInventoryReplenishmentSettings();
    return () => { replenishmentRequestRef.current += 1; };
  }, [hasProductsPermission]);

  const fetchAdminCustomers = async (sessionVersion = crmSessionVersion.current) => {
    if (sessionVersion !== crmSessionVersion.current || !adminLoggedIn || !hasCrmPermission) return false;
    if (crmFetchRef.current === sessionVersion || crmWriteRef.current === sessionVersion) return false;
    crmFetchRef.current = sessionVersion;
    if (!crmHasLoadedRef.current) setCrmLoading(true);
    try {
      const { headers } = await getExpenseSessionHeaders(adminUserId);
      if (sessionVersion !== crmSessionVersion.current) return false;
      const rows = await fetchAdminCustomerDirectory({ supabaseUrl: SUPABASE_URL, headers });
      if (sessionVersion !== crmSessionVersion.current) return false;
      setServerCustomers(rows);
      setCrmReady(true);
      setCrmError('');
      return true;
    } catch (error) {
      if (sessionVersion !== crmSessionVersion.current) return false;
      console.error('GEOSTORE persistent CRM fetch failed:', error);
      setCrmReady(false);
      setServerCustomers([]);
      setCrmError(error?.message || 'CRM მომხმარებლების ჩატვირთვა ვერ მოხერხდა.');
      return false;
    } finally {
      if (crmFetchRef.current === sessionVersion) crmFetchRef.current = null;
      if (sessionVersion === crmSessionVersion.current) {
        crmHasLoadedRef.current = true;
        setCrmLoading(false);
      }
    }
  };

  useEffect(() => {
    crmSessionVersion.current += 1;
    const sessionVersion = crmSessionVersion.current;
    crmHasLoadedRef.current = false;
    setServerCustomers([]);
    setCrmReady(false);
    setCrmSaving(false);
    setEditingUserId(null);
    setEditUserNotes('');
    setEditUserDiscount('');
    if (!adminLoggedIn || !hasCrmPermission) {
      setServerCustomers([]);
      crmHasLoadedRef.current = true;
      setCrmLoading(false);
      setCrmError('');
      return () => { crmSessionVersion.current += 1; };
    }
    void fetchAdminCustomers(sessionVersion);
    const interval = setInterval(() => { void fetchAdminCustomers(sessionVersion); }, 30000);
    return () => {
      crmSessionVersion.current += 1;
      clearInterval(interval);
    };
  }, [adminLoggedIn, hasCrmPermission, adminUserId]);

  // A denied server request overrides any earlier successful ledger snapshot.
  // Cached finance data must not stay on screen after a 401/403 response.
  const discardUnauthorizedExpenseData = () => {
    setExpenses([]);
    setExpensesReady(false);
    setExpensesLastVerifiedAt(null);
    setExpenseMutationNotice(null);
  };

  const fetchExpenses = async (requestMode = 'manual') => {
    const requestSessionVersion = adminSessionVersion.current;
    if (!isCurrentAdminSession(requestSessionVersion) || !hasExpensesPermission) return false;
    // A mutation may have committed but not yet reconciled. Never publish a
    // previous ledger as complete until that write's outcome is checked.
    if (expenseMutationInFlightRef.current) return false;
    // A slow full-ledger fetch may exceed the polling period. Skip overlapping
    // timer ticks; explicit refresh and post-mutation refresh can supersede it.
    if (requestMode === 'poll' && expenseFetchInFlightRef.current) return false;
    const requestId = ++expenseFetchRequestRef.current;
    expenseFetchInFlightRef.current = true;
    setExpensesLoading(true);
    const isLatestExpenseRequest = () =>
      isCurrentAdminSession(requestSessionVersion) && requestId === expenseFetchRequestRef.current;
    try {
      // RLS may return HTTP 200 with [] when a staff permission is revoked.
      // Verify authorization on the server before trusting any zero-row ledger.
      const initialExpenseSession = await getExpenseSessionHeaders(adminUserId);
      if (!isLatestExpenseRequest()) return false;
      await requireExpensePermission({ supabaseUrl: SUPABASE_URL, headers: initialExpenseSession.headers, fetchImpl: fetch });
      if (!isLatestExpenseRequest()) return false;
      // PostgREST commonly caps one response at 1,000 rows. Fetch the complete
      // expense ledger in stable pages so older expenses are not silently
      // omitted from financial-period totals or CSV exports.
      const allExpenses = [];
      const pageSize = 1000;
      let completed = false;
      for (let offset = 0; offset < 100000; offset += pageSize) {
        const { headers } = await getExpenseSessionHeaders(initialExpenseSession.userId);
        if (!isLatestExpenseRequest()) return false;
        headers.Range = `${offset}-${offset + pageSize - 1}`;
        headers['Range-Unit'] = 'items';
        const res = await fetch(
          `${SUPABASE_URL}/rest/v1/expenses?select=*&order=created_at.desc,id.desc`,
          { headers }
        );
        if (!isLatestExpenseRequest()) return false;
        if (!res.ok) {
          if (isExpenseAccessDeniedStatus(res.status)) discardUnauthorizedExpenseData();
          throw new Error(`ხარჯების ისტორიის ჩატვირთვა ვერ მოხერხდა (HTTP ${res.status}).`);
        }
        const page = await res.json();
        if (!isLatestExpenseRequest()) return false;
        if (!Array.isArray(page)) throw new Error('ხარჯების ისტორიის მონაცემების ფორმატი არასწორია.');
        allExpenses.push(...page);
        if (page.length < pageSize) {
          completed = true;
          break;
        }
        if (offset + pageSize >= 100000) {
          throw new Error('ხარჯების სრული ისტორიის შემოწმება ვერ დასრულდა; ნაჩვენებია ბოლო წარმატებული სია.');
        }
      }
      if (!completed) throw new Error('ხარჯების სრული ისტორიის ჩატვირთვა ვერ დასრულდა.');
      if (!isLatestExpenseRequest()) return false;
      // Detect permission revocation or account switching during pagination.
      const finalExpenseSession = await getExpenseSessionHeaders(initialExpenseSession.userId);
      if (!isLatestExpenseRequest()) return false;
      await requireExpensePermission({ supabaseUrl: SUPABASE_URL, headers: finalExpenseSession.headers, fetchImpl: fetch });
      if (!isLatestExpenseRequest()) return false;
      if (!hasVerifiedExpenseLedgerRows(allExpenses)) {
        throw new Error('ხარჯების ისტორიაში თანხის არასწორი მნიშვნელობა ან განმეორებული ID აღმოჩნდა; ფინანსური ანგარიშები არ დასტურდება.');
      }
      setExpenses(allExpenses);
      setExpensesError('');
      setExpensesReady(true);
      setExpensesLastVerifiedAt(new Date().toISOString());
      return true;
    } catch (error) {
      if (!isLatestExpenseRequest()) return false;
      if (error?.expenseAccessDenied) discardUnauthorizedExpenseData();
      console.error('GEOSTORE expense history fetch failed:', error);
      setExpensesReady(false);
      setExpensesError(error?.message || 'ხარჯების ისტორიის ჩატვირთვა ვერ მოხერხდა.');
      return false;
    } finally {
      if (requestId === expenseFetchRequestRef.current) {
        expenseFetchInFlightRef.current = false;
        if (isCurrentAdminSession(requestSessionVersion)) setExpensesLoading(false);
      }
    }
  };

  useEffect(() => {
    // Do not poll private finance data without a live session and expenses permission.
    if (!adminLoggedIn || !hasExpensesPermission) {
      expenseMutationVersionRef.current += 1;
      expenseMutationInFlightRef.current = false;
      setExpenseMutationBusy('');
      setExpenseMutationNotice(null);
      expenseFetchRequestRef.current += 1;
      expenseFetchInFlightRef.current = false;
      setExpenses([]);
      setExpensesError('');
      setExpensesReady(false);
      setExpensesLoading(false);
      setExpensesLastVerifiedAt(null);
      setExpenseForm({ category: 'რეკლამა & მარკეტინგი', amount: '', date: getLocalDateInputValue(), description: '' });
      setExpenseSearchQuery('');
      setExpenseCategoryFilter('all');
      setExpensePage(1);
      return undefined;
    }

    void fetchExpenses();
    const interval = setInterval(() => { void fetchExpenses('poll'); }, 15000);
    return () => {
      clearInterval(interval);
      expenseFetchRequestRef.current += 1;
      expenseFetchInFlightRef.current = false;
      // Invalidate a pending request; a future effect owns its loading state.
    };
  }, [adminLoggedIn, hasExpensesPermission]);



  // Order data is refreshed centrally by App.jsx; this function remains for post-mutation refreshes.


  const safeCategories = React.useMemo(() => {
    try {
      if (!Array.isArray(categoriesList)) return [{ id: 'c1', name: 'ტანსაცმელი', icon: 'Shirt', parentId: null, image: '' }];
      return categoriesList.map((cat, idx) => {
        if (!cat) return null;
        if (typeof cat === 'string') {
          return { id: `cat-str-${idx}`, name: cat, icon: 'Shirt', parentId: null, image: '', img: '' };
        }
        if (typeof cat === 'object') {
          const catImg = cat.image || cat.img || '';
          return {
            ...cat,
            id: cat.id || `cat-obj-${idx}`,
            name: String(cat.name || 'კატეგორია'),
            icon: cat.icon || 'Shirt',
            parentId: cat.parentId || null,
            image: catImg,
            img: catImg
          };
        }
        return null;
      }).filter(Boolean);
    } catch {
      return [{ id: 'c1', name: 'ტანსაცმელი', icon: 'Shirt', parentId: null, image: '', img: '' }];
    }
  }, [categoriesList]);
  
  const productFormInitial = {
    name: '', category: safeCategories[0]?.name || 'ტანსაცმელი', priceGEL: '', oldPriceGEL: '', purchaseCost: '', stock: '', vendor: 'GEOSTORE ოფიციალური', description: '', tags: '',
    material: '',
    durability: '',
    brand: 'GEOSTORE',
    model: '',
    cpu: '',
    ram: '',
    storage: '',
    gpu: '',
    screenSize: '',
    os: '',
    availableSizes: ['S', 'M', 'L', 'XL'],
    availableColors: ['შავი', 'თეთრი'],
    isFeatured: false
  };

  const [productForm, setProductForm] = useState(productFormInitial);
  // Keep comma-separated text drafts separate from parsed arrays so typing does not reset the caret.
  const [productOptionDrafts, setProductOptionDrafts] = useState({
    availableSizes: productFormInitial.availableSizes.join(', '),
    availableColors: productFormInitial.availableColors.join(', ')
  });
  const [stockDrafts, setStockDrafts] = useState({});
  const [editingProductId, setEditingProductId] = useState(null);
  const [similarProductSource,setSimilarProductSource]=useState('');
  const [selectedImages, setSelectedImages] = useState([]);
  const [galleryPreviewIndex,setGalleryPreviewIndex]=useState(0);
  const [galleryPhotoBackup,setGalleryPhotoBackup]=useState(null);
  const [productImagesBusy,setProductImagesBusy]=useState(false);
  const productImageBatchRef=useRef(null);
  const invalidateProductImageBatch=()=>{productImageBatchRef.current=null;setProductImagesBusy(false);setGalleryPreviewIndex(0);setGalleryPhotoBackup(null);};
  useEffect(()=>()=>{productImageBatchRef.current=null;},[]);
  const [productVariants, setProductVariants] = useState([]);
  const [initialCustomVariantStock, setInitialCustomVariantStock] = useState([]);
  const [sizeColorStock, setSizeColorStock] = useState(() => buildSizeColorStockVariants(productFormInitial.availableSizes, productFormInitial.availableColors, [], 0));
  const [initialSizeColorStock, setInitialSizeColorStock] = useState([]);
  const [variantStudioSize, setVariantStudioSize] = useState('');
  const [variantStudioColor, setVariantStudioColor] = useState('');
  useEffect(() => { setVariantStudioSize(''); setVariantStudioColor(''); }, [editingProductId, productForm.category]);
  const [newVarName, setNewVarName] = useState('');
  const [newVarPrice, setNewVarPrice] = useState('');
  const [newVarStock, setNewVarStock] = useState('');

  const handleAddCustomVariant = (e) => {
    e.preventDefault();
    if (sizeColorStock.length > 0) {
      return alert('ამ პროდუქტზე ზომებისა და ფერების მარაგის მატრიცა უკვე ჩართულია. ინდივიდუალური ვარიანტები მასთან ერთად არ გამოიყენება.');
    }
    const name = String(newVarName || '').trim();
    const priceText = String(newVarPrice ?? '').trim();
    const stockText = String(newVarStock ?? '').trim();
    const price = Number(priceText);
    const stock = stockText === '' ? 10 : Number(stockText);

    if (!name || name.length > 80) return alert('ვარიანტის სახელი აუცილებელია და მაქსიმუმ 80 სიმბოლო უნდა იყოს.');
    if (!Number.isFinite(price) || price < 0 || price > 1000000000 || !/^\d+(?:\.\d{1,2})?$/.test(priceText)) {
      return alert('ვარიანტის ფასი უნდა იყოს 0-დან 1,000,000,000-მდე და მაქსიმუმ 2 ათწილადი ნიშნით.');
    }
    if (!Number.isSafeInteger(stock) || stock < 0 || stock > 1000000) {
      return alert('ვარიანტის მარაგი უნდა იყოს მთელი რიცხვი 0-დან 1,000,000-მდე.');
    }
    if (productVariants.length >= 50) return alert('ერთ პროდუქტზე მაქსიმუმ 50 ვარიანტია დაშვებული.');
    if (productVariants.some(variant => String(variant.name || '').trim().toLocaleLowerCase() === name.toLocaleLowerCase())) return alert('ამ პროდუქტზე ასეთი ვარიანტის სახელი უკვე არსებობს.');

    const generatedVariantId = createAdminId('var');
    if (!generatedVariantId) return alert(secureIdError);
    const varObj = {
      id: generatedVariantId,
      name,
      priceGEL: price,
      stock
    };
    setProductVariants(prev => [...prev, varObj]);
    setNewVarName('');
    setNewVarPrice('');
    setNewVarStock('');
  };

  const handleRemoveCustomVariant = (id) => {
    setProductVariants(prev => prev.filter(v => v.id !== id));
  };

  const handleSizeColorStockChange = (variantId, rawStock) => {
    const stockText = String(rawStock ?? '');
    if (stockText !== '' && (!/^\d+$/.test(stockText) || Number(stockText) > 1000000)) return;
    setSizeColorStock(prev => prev.map(variant => variant.id === variantId
      ? { ...variant, stock: stockText === '' ? 0 : Number(stockText) }
      : variant));
  };

  const handleCustomVariantStockChange = (variantId, rawStock) => {
    const stockText = String(rawStock ?? '');
    if (stockText !== '' && (!/^\d+$/.test(stockText) || Number(stockText) > 1000000)) return;
    setProductVariants(prev => prev.map(variant => String(variant.id) === String(variantId)
      ? { ...variant, stock: stockText === '' ? 0 : Number(stockText) }
      : variant));
  };

  const handleSimilarVariantPrice = (variantId,raw) => {
    if(!similarProductSource || editingProductId || productSaveInFlight.current)return;
    const value=String(raw??'');
    if(value!==''&&(!/^\d+(?:\.\d{0,2})?$/.test(value)||Number(value)>1000000000))return;
    setProductVariants(prev=>prev.map(variant=>String(variant.id)===String(variantId)?{...variant,priceGEL:value}:variant));
  };

  const handleEnableSizeColorStock = () => {
    if (productVariants.length > 0) {
      return alert('ამ პროდუქტს უკვე აქვს ინდივიდუალური ვარიანტები. ზომებისა და ფერების მარაგის მატრიცა მათთან ერთად არ გამოიყენება.');
    }
    const pairCount = countAdminVariantPairs(productForm.availableSizes, productForm.availableColors);
    if (pairCount < 1 || pairCount > 50) return alert('ზომებისა და ფერების კომბინაციები უნდა იყოს 1-დან 50-მდე.');
    const rows = buildSizeColorStockVariants(
      productForm.availableSizes,
      productForm.availableColors,
      sizeColorStock,
      Number(productForm.priceGEL) || 0
    );
    if (!rows.length || rows.length > 50) {
      return alert('ზომებისა და ფერების კომბინაციები უნდა იყოს 1-დან 50-მდე.');
    }
    if (rows.some(row => !row.id)) return alert(secureIdError);
    setSizeColorStock(rows);
  };

  const handleProductOptionChange = (field, rawValue) => {
    if (field !== 'availableSizes' && field !== 'availableColors') return;
    const restore = message => {
      setProductOptionDrafts(prev => ({ ...prev, [field]: productForm[field].join(', ') }));
      alert(message);
    };
    const result = validateAdminOptionDraft(rawValue);
    if (!result.valid) return restore('გამოიყენეთ მაქსიმუმ 30 უნიკალური მნიშვნელობა, თითოეული 40 სიმბოლომდე.');
    const nextOptions = result.options;
    const nextSizes = field === 'availableSizes' ? nextOptions : productForm.availableSizes;
    const nextColors = field === 'availableColors' ? nextOptions : productForm.availableColors;
    if (sizeColorStock.length > 0) {
      const pairCount = countAdminVariantPairs(nextSizes, nextColors);
      if (pairCount < 1 || pairCount > 50) return restore('მარაგის ცხრილში დაშვებულია 1–50 კომბინაცია.');
      if (hasRemovedStockedPair(sizeColorStock, nextSizes, nextColors)) return restore('ჯერ გაანულეთ მოსაშორებელი კომბინაციების მარაგი.');
      const rows = buildSizeColorStockVariants(nextSizes, nextColors, sizeColorStock, Number(productForm.priceGEL) || 0);
      if (rows.some(row => !row.id)) return restore(secureIdError);
      setSizeColorStock(rows);
    }
    setProductForm(prev => ({ ...prev, [field]: nextOptions }));
  };

  const appendVariantStudioPreset = (field, value) => {
    const next = adminVariantPresetDraft(productOptionDrafts[field], value);
    if (next === null) return;
    setProductOptionDrafts(prev => ({ ...prev, [field]: next }));
    handleProductOptionChange(field, next);
  };

  const handleCategoryChange = (catName) => {
    if(catName===productForm.category)return;
    if(!editingProductId&&sizeColorStock.some(row=>Number(row.stock)>0))return alert('კატეგორიის შეცვლამდე გაანულეთ მონახაზში მითითებული ზომა/ფერის მარაგი, რათა მონაცემები შემთხვევით არ დაიკარგოს.');
    // Category changes on saved products must not regenerate variant IDs or erase stock.
    if (editingProductId) {
      if (sizeColorStock.length > 0 && !supportsSizeColorInventoryCategory(catName)) {
        return alert('არსებული ზომა/ფერის მარაგის მქონე პროდუქტისთვის აირჩიეთ ტანსაცმლის ან ფეხსაცმლის კატეგორია.');
      }
      setProductForm(prev => ({ ...prev, category: catName }));
      return;
    }
    const nameLower = catName.toLowerCase();
    let defaultSizes = ['S', 'M', 'L', 'XL'];
    let defaultColors = ['შავი', 'თეთრი'];

    if (isShoesProductCategory(catName)) {
      defaultSizes = ['38', '39', '40', '41', '42', '43', '44'];
    } else if (isClothingProductCategory(catName)) {
      defaultSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
    } else if (nameLower.includes('სმარტფონ') || nameLower.includes('ტელეფონ')) {
      defaultSizes = ['128GB', '256GB', '512GB', '1TB'];
      defaultColors = ['ტიტანი', 'ვერცხლისფერი', 'შავი', 'ოქროსფერი'];
    } else if (nameLower.includes('ლეპტოპ') || nameLower.includes('კომპიუტერ')) {
      defaultSizes = ['8GB RAM / 256GB SSD', '16GB RAM / 512GB SSD', '32GB RAM / 1TB SSD'];
    } else if (nameLower.includes('აქსესუარ') || nameLower.includes('საათ')) {
      defaultSizes = ['Standard / One Size'];
    }

    setProductForm(prev => ({
      ...prev,
      category: catName,
      availableSizes: defaultSizes,
      availableColors: defaultColors
    }));
    setProductOptionDrafts({
      availableSizes: defaultSizes.join(', '),
      availableColors: defaultColors.join(', ')
    });
    const isClothingOrShoes = supportsSizeColorInventoryCategory(catName);
    setSizeColorStock(isClothingOrShoes && productVariants.length === 0
      ? buildSizeColorStockVariants(defaultSizes, defaultColors, [], Number(productForm.priceGEL) || 0)
      : []);
  };

  const [couponForm, setCouponForm] = useState({ code: '', discountPercent: '', minOrderGEL: '' });
  const [couponSearch, setCouponSearch] = useState('');
  const [couponBusy, setCouponBusy] = useState(false);
  const couponMutationRef = useRef(null);
  const [vendorForm, setVendorForm] = useState({ name: '', commission: '' });
  const [vendorSearch, setVendorSearch] = useState('');
  const [vendorSort, setVendorSort] = useState('name');
  const [vendorPage, setVendorPage] = useState(1);
  const localVendorView = useMemo(() => localVendorDirectory(vendorsList,{search:vendorSearch,sort:vendorSort,page:vendorPage}),[vendorsList,vendorSearch,vendorSort,vendorPage]);
  const [editingVendorId, setEditingVendorId] = useState(null);
  
  const [newCatName, setNewCatName] = useState('');
  const [categorySearch, setCategorySearch] = useState('');
  const [categoryPhotoFilter,setCategoryPhotoFilter]=useState('all');
  const [categoryLevelFilter,setCategoryLevelFilter]=useState('all');
  const [categoryOrderTarget,setCategoryOrderTarget]=useState('');
  const [categoryOrderNotice,setCategoryOrderNotice]=useState('');
  const [collapsedCategoryGroups,setCollapsedCategoryGroups]=useState(()=>new Set());
  const categoryPhotoRequestRef = useRef({ create: 0, edit: 0 });
  const categoryPhotoPendingRef = useRef({ create: false, edit: false });
  const [categoryPhotoBackup,setCategoryPhotoBackup]=useState({create:null,edit:null});
  const applyCategoryPhotoCopy=(slot,source,result)=>{
    if(categoryPhotoPendingRef.current[slot]||storefrontDraftBusy||storefrontPublishBusy||!isValidImageDataUrl(result,MAX_PRODUCT_IMAGE_BYTES))return;
    setCategoryPhotoBackup(previous=>({...previous,[slot]:{before:previous[slot]?.after===source?previous[slot].before:source,after:result}}));
    if(slot==='edit')setEditCatImage(result);else setNewCatImage(result);
  };
  const undoCategoryPhotoCopy=(slot,source)=>{
    const backup=categoryPhotoBackup[slot];
    if(!backup||backup.after!==source||categoryPhotoPendingRef.current[slot]||storefrontDraftBusy||storefrontPublishBusy)return;
    if(slot==='edit')setEditCatImage(backup.before);else setNewCatImage(backup.before);
    setCategoryPhotoBackup(previous=>({...previous,[slot]:null}));
  };
  const [categoryPhotoPending, setCategoryPhotoPending] = useState({ create: false, edit: false });
  const setCategoryPhotoBusy = (slot, busy) => {
    categoryPhotoPendingRef.current[slot] = busy;
    setCategoryPhotoPending(current => ({ ...current, [slot]: busy }));
  };
  const cancelCategoryPhoto = slot => {
    if (slot === 'edit') categoryPhotoRequestRef.current.edit++;
    else categoryPhotoRequestRef.current.create++;
    setCategoryPhotoBusy(slot, false);
    setCategoryPhotoBackup(previous=>({...previous,[slot]:null}));
  };
  const [newCatIcon, setNewCatIcon] = useState('Shirt');
  const [newCatImage, setNewCatImage] = useState('');
  const [selectedParentId, setSelectedParentId] = useState('');

  const [nexusUnappliedEdits,setNexusUnappliedEdits]=useState(false);
  const [bannerForm, setBannerForm] = useState({ title: '', subtitle: '', image: '', link: '' });
  const [editingBannerId, setEditingBannerId] = useState(null);
  const bannerEditorHeadingRef = useRef(null);
  const bannerEditSnapshotRef = useRef(null);
  const [bannerFeedback, setBannerFeedback] = useState(null);
  const [bannerSearch, setBannerSearch] = useState('');
  const [bannerFilter, setBannerFilter] = useState('all');
  const bannerDirectoryView = useMemo(() => bannerDirectory(bannersList,bannerSearch,bannerFilter),[bannersList,bannerSearch,bannerFilter]);
  const bannerApplyPendingRef = useRef(null);
  const [bannerApplyPending,setBannerApplyPending] = useState(false);
  const [bannerPhotoBusy, setBannerPhotoBusy] = useState(false);
  const bannerPhotoRequest = useRef(0);
  const bannerPhotoLock = useRef(false);
  const cancelBannerPhoto = () => {
    bannerPhotoRequest.current++;
    bannerPhotoLock.current = false;
    setBannerPhotoBusy(false);
  };
  useEffect(() => {
    if (!hasSettingsPermission || !adminLoggedIn) {
      cancelBannerPhoto();
      setBannerForm({title:'',subtitle:'',image:'',link:''});
      setEditingBannerId(null);
      bannerEditSnapshotRef.current = null;
      bannerApplyPendingRef.current = null;
      setBannerApplyPending(false);
      setBannerFeedback(null);
      setBannerSearch('');
      setBannerFilter('all');
    }
  }, [hasSettingsPermission, adminLoggedIn]);
  useEffect(() => {
    const pending = bannerApplyPendingRef.current;
    if (!pending || !bannerApplyPending) return;
    bannerApplyPendingRef.current = null;
    setBannerApplyPending(false);
    if (!hasSettingsPermission || !isCurrentAdminSession(pending.session)) return;
    if (pending.operation === 'delete') {
      if ((bannersList || []).some(b=>b.id===pending.id)) {
        setBannerFeedback({type:'error',message:'ბანერის წაშლა ვერ დადასტურდა. შესაძლოა ჩანაწერი შეიცვალა; გადაამოწმეთ სია.'});
        return;
      }
      if (editingBannerId === pending.id) {
        setEditingBannerId(null);
        bannerEditSnapshotRef.current = null;
        setBannerForm({title:'',subtitle:'',image:'',link:''});
      }
      logActivity(`წაიშალა ბანერი (ID: ${pending.id})`);
      setBannerFeedback({type:'success',message:'ბანერი წაიშალა ადგილობრივი მონახაზიდან. სერვერზე შესანახად გამოიყენეთ „მონახაზის შენახვა“.'});
      return;
    }
    const applied = (bannersList || []).find(b => b.id === pending.banner.id);
    if (!bannerEditMatches(JSON.stringify(pending.banner),applied)) {
      setBannerFeedback({type:'error',message:'ცვლილება ადგილობრივ მონახაზში ვერ დადასტურდა. ფორმა შენარჩუნებულია; გადაამოწმეთ სია.'});
      return;
    }
    setEditingBannerId(null);
    bannerEditSnapshotRef.current = null;
    setBannerForm({title:'',subtitle:'',image:'',link:''});
    logActivity(`${pending.editing ? 'განახლდა' : 'დაემატა'} ბანერის მონახაზი: ${pending.banner.title}`);
    setBannerFeedback({type:'success',message:'ცვლილება დადასტურდა ადგილობრივ მონახაზში. სერვერზე შესანახად გამოიყენეთ „მონახაზის შენახვა“, საიტზე გამოსაჩენად — „ცვლილებების გამოქვეყნება“.'});
  }, [bannerApplyPending,bannersList,hasSettingsPermission]);
  const [broadcastForm, setBroadcastForm] = useState({ title: '', message: '' });
  const [flashSaleForm, setFlashSaleForm] = useState({ discountPercent: '', category: 'ყველა', durationHours: '12' });
  const [flashSalePlannedStart, setFlashSalePlannedStart] = useState('');
  const [isApplyingFlashSale, setIsApplyingFlashSale] = useState(false);
  const flashSaleMutationRef = useRef(null);

  const [flashSaleStatusClock, setFlashSaleStatusClock] = useState(() => Date.now());
  const flashSaleAdminSummary = useMemo(() => classifyAdminFlashSales(products, flashSaleStatusClock), [products, flashSaleStatusClock]);
  const flashSaleWindow = previewFlashSaleWindow(flashSaleForm.durationHours, flashSalePlannedStart, flashSaleStatusClock);


  useEffect(() => {
    const timer = setInterval(() => setFlashSaleStatusClock(Date.now()), 30000);
    return () => clearInterval(timer);
  }, []);

  const [supportTickets, setSupportTickets] = useState([]);
  const [supportTicketsReady, setSupportTicketsReady] = useState(false);
  const [supportTicketsLoading, setSupportTicketsLoading] = useState(false);
  const [supportSearch, setSupportSearch] = useState('');
  const [supportStatusFilter, setSupportStatusFilter] = useState('all');
  const [supportRequestFilter, setSupportRequestFilter] = useState('all');
  const [supportStatusBusy, setSupportStatusBusy] = useState({});
  const supportStatusInFlight = useRef(new Set());
  const [legacyMessageSearch, setLegacyMessageSearch] = useState('');
  const [legacyMessagesReady, setLegacyMessagesReady] = useState(false);
  const [supportTicketsError, setSupportTicketsError] = useState('');
  const [selectedSupportTicketId, setSelectedSupportTicketId] = useState(null);
  const [supportTicketThreads, setSupportTicketThreads] = useState({});
  const [supportTicketThreadLoading, setSupportTicketThreadLoading] = useState({});
  const [supportTicketThreadErrors, setSupportTicketThreadErrors] = useState({});
  const [legacyMessages, setLegacyMessages] = useState([]);
  const [legacyMessagesError, setLegacyMessagesError] = useState('');
  const [legacyMessagesHasMore, setLegacyMessagesHasMore] = useState(false);
  const [legacyMessagesLoadingMore, setLegacyMessagesLoadingMore] = useState(false);
  const legacyMessagesCursorRef = useRef(null);
  const legacyMessagesLoadedMoreRef = useRef(false);
  const legacyMessagesFetchInFlightRef = useRef(false);
  const legacyMessagesRefreshPendingRef = useRef(false);
  const legacyMessagesSessionRef = useRef(0);
  const [replyInputs, setReplyInputs] = useState({});
  const [replySending, setReplySending] = useState({});
  const supportReplyInFlight = useRef(new Set());
  const supportReplyRequestIds = useRef({});
  const supportThreadFetchInFlight = useRef(new Set());
  const supportThreadRefreshPending = useRef(new Set());
  const supportThreadSessionRef = useRef(0);
  const supportTicketListRequestRef = useRef(0);
  const [storefrontVersions, setStorefrontVersions] = useState([]);
  const [storefrontVersionsLoading, setStorefrontVersionsLoading] = useState(false);
  const [storefrontVersionsError, setStorefrontVersionsError] = useState('');

  const fetchTickets = async (sessionId = supportThreadSessionRef.current) => {
    if (!hasSupportPermission || sessionId !== supportThreadSessionRef.current) return;
    const requestId = ++supportTicketListRequestRef.current;
    setSupportTicketsLoading(true);
    const isCurrentRequest = () => (
      sessionId === supportThreadSessionRef.current
      && requestId === supportTicketListRequestRef.current
    );

    try {
      // PostgREST may cap a response at 1,000 rows. Read the complete ticket
      // history in stable pages so older open/unread tickets remain visible.
      const allTickets = [];
      const pageSize = 1000;
      let completed = false;
      for (let offset = 0; offset < 100000; offset += pageSize) {
        const headers = await getSupabaseHeaders();
        if (!isCurrentRequest()) return;
        headers.Range = `${offset}-${offset + pageSize - 1}`;
        headers['Range-Unit'] = 'items';
        const res = await fetch(
          `${SUPABASE_URL}/rest/v1/support_tickets?select=*&order=created_at.desc,id.asc`,
          { headers }
        );
        if (!isCurrentRequest()) return;
        if (!res.ok) {
          const detail = await res.text().catch(() => '');
          if (!isCurrentRequest()) return;
          throw new Error(detail || `HTTP ${res.status}`);
        }
        const page = await res.json();
        if (!isCurrentRequest()) return;
        if (!Array.isArray(page)) throw new Error('მხარდაჭერის ტიკეტების პასუხის ფორმატი არასწორია.');
        allTickets.push(...page);
        if (page.length < pageSize) {
          completed = true;
          break;
        }
        if (offset + pageSize >= 100000) {
          throw new Error('მხარდაჭერის ტიკეტების სრული ისტორიის შემოწმება ვერ დასრულდა; ბოლო წარმატებული სია შენარჩუნებულია.');
        }
      }
      if (!completed) throw new Error('მხარდაჭერის ტიკეტების სრული ისტორიის ჩატვირთვა ვერ დასრულდა.');
      if (!isCurrentRequest()) return;
      setSupportTickets(allTickets.map(t => ({
        id: t.id,
        customerName: t.customer_name,
        email: t.email,
        subject: t.subject,
        message: t.message,
        status: t.status || 'ღია',
        reply: t.reply || '',
        date: t.created_at ? new Date(t.created_at).toLocaleDateString('ka-GE') : 'თარიღი უცნობია',
      createdAt: t.created_at || null
      })));
      setSupportTicketsReady(true);
      setSupportTicketsError('');
    } catch (error) {
      console.error('GEOSTORE support tickets fetch failed:', error);
      if (isCurrentRequest()) {
        setSupportTicketsReady(false);
        setSupportTicketsError(error?.message || 'მხარდაჭერის ტიკეტების ჩატვირთვა ვერ მოხერხდა.');
      }
    } finally {
      if (isCurrentRequest()) setSupportTicketsLoading(false);
    }
  };

  const fetchSupportTicketThread = async (ticketId, sessionId = supportThreadSessionRef.current) => {
    const normalizedTicketId = String(ticketId || '').trim();
    if (!normalizedTicketId || sessionId !== supportThreadSessionRef.current) return;
    if (supportThreadFetchInFlight.current.has(normalizedTicketId)) {
      supportThreadRefreshPending.current.add(normalizedTicketId);
      return;
    }
    supportThreadFetchInFlight.current.add(normalizedTicketId);
    setSupportTicketThreadLoading(prev => ({ ...prev, [normalizedTicketId]: true }));
    setSupportTicketThreadErrors(prev => ({ ...prev, [normalizedTicketId]: '' }));
    try {
      const response = await fetch(SUPABASE_URL + '/rest/v1/rpc/get_support_ticket_messages', {
        method: 'POST', headers: await getSupabaseHeaders(),
        body: JSON.stringify({ p_ticket_id: normalizedTicketId })
      });
      if (!response.ok) {
        const detail = await response.text().catch(() => '');
        throw new Error(detail || ('HTTP ' + response.status));
      }
      const rows = await response.json();
      if (sessionId !== supportThreadSessionRef.current) return;
      if (!Array.isArray(rows)) throw new Error('მიმოწერის პასუხის ფორმატი არასწორია.');
      const uniqueRows = [...new Map(rows.filter(row => row?.id != null).map(row => [String(row.id), row])).values()];
      uniqueRows.sort((a, b) => {
        const aTime = Date.parse(a.created_at || '') || 0;
        const bTime = Date.parse(b.created_at || '') || 0;
        return aTime - bTime || String(a.id).localeCompare(String(b.id));
      });
      if (sessionId !== supportThreadSessionRef.current) return;
      setSupportTicketThreads(prev => ({ ...prev, [normalizedTicketId]: uniqueRows }));

      // Mark customer messages as read only while this administrator has the
      // matching conversation open and the page is visible. A receipt failure
      // must never hide the already-loaded conversation.
      if (hasSupportPermission
        && String(selectedSupportTicketId || '') === normalizedTicketId
        && document.visibilityState === 'visible') {
        try {
          const readResponse = await fetch(SUPABASE_URL + '/rest/v1/rpc/mark_support_ticket_messages_read', {
            method: 'POST',
            headers: await getSupabaseHeaders(),
            body: JSON.stringify({ p_ticket_id: normalizedTicketId, p_access_token: null })
          });
          if (!readResponse.ok) {
            const detail = await readResponse.text().catch(() => '');
            throw new Error(detail || ('HTTP ' + readResponse.status));
          }
        } catch (readError) {
          console.warn('GEOSTORE admin support read receipt failed:', readError);
        }
      }
    } catch (error) {
      if (sessionId === supportThreadSessionRef.current) {
        console.error('GEOSTORE support ticket thread fetch failed:', error);
        setSupportTicketThreadErrors(prev => ({ ...prev, [normalizedTicketId]: error?.message || 'მიმოწერის ჩატვირთვა ვერ მოხერხდა.' }));
      }
    } finally {
      if (sessionId !== supportThreadSessionRef.current) return;
      supportThreadFetchInFlight.current.delete(normalizedTicketId);
      setSupportTicketThreadLoading(prev => ({ ...prev, [normalizedTicketId]: false }));
      if (supportThreadRefreshPending.current.delete(normalizedTicketId) && hasSupportPermission) {
        // If a Realtime event arrived while this fetch was running, make one
        // follow-up read so the newest message cannot be hidden until polling.
        void Promise.resolve().then(() => fetchSupportTicketThread(normalizedTicketId));
      }
    }
  };

  useEffect(() => {
    supportThreadSessionRef.current += 1;
    supportTicketListRequestRef.current += 1;
    supportThreadFetchInFlight.current.clear();
    supportThreadRefreshPending.current.clear();
    // Release UI locks from the previous login, but retain idempotency keys:
    // an uncertain network result must be safely retryable in the next session.
    supportReplyInFlight.current.clear();
    supportStatusInFlight.current.clear();
    setSupportStatusBusy({});
    setSupportTicketsReady(false);
    setSupportTicketsLoading(false);
    setReplySending({});
  }, [hasSupportPermission, adminUserId]);

  useEffect(() => {
    if (!hasSupportPermission) {
      setSelectedSupportTicketId(null);
      setSupportTicketThreads({});
      setSupportTicketThreadErrors({});
      supportThreadRefreshPending.current.clear();
      return undefined;
    }
    let active = true;
    const channel = supabase
      .channel('geostore-support-admin', { config: { private: true } })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'support_tickets' }, () => {
        if (!active) return;
        // Keep the existing status-change signal; the recovery poll remains active.
        void fetchTickets();
      })
      .subscribe(status => {
        // Reconnects trigger a fresh protected snapshot, never trust event data.
        if (active && status === 'SUBSCRIBED' && hasSupportPermission) {
          void fetchTickets();
          if (selectedSupportTicketId) void fetchSupportTicketThread(selectedSupportTicketId);
        }
      });
    return () => {
      active = false;
      void supabase.removeChannel(channel);
    };
  }, [hasSupportPermission, selectedSupportTicketId]);

  useEffect(() => {
    if (!hasSupportPermission) return undefined;
    const refreshAdminSupport = () => {
      void fetchTickets();
      if (selectedSupportTicketId) void fetchSupportTicketThread(selectedSupportTicketId);
    };
    refreshAdminSupport();
    const interval = setInterval(refreshAdminSupport, 15000);
    const refreshWhenVisible = () => {
      if (document.visibilityState === 'visible') refreshAdminSupport();
    };
    document.addEventListener('visibilitychange', refreshWhenVisible);
    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', refreshWhenVisible);
    };
  }, [hasSupportPermission, selectedSupportTicketId]);

  const fetchLegacyMessages = async ({ loadMore = false, sessionId = legacyMessagesSessionRef.current } = {}) => {
    if (sessionId !== legacyMessagesSessionRef.current) return;
    if (legacyMessagesFetchInFlightRef.current) {
      if (!loadMore) legacyMessagesRefreshPendingRef.current = true;
      return;
    }
    const cursor = loadMore ? legacyMessagesCursorRef.current : null;
    if (loadMore && !cursor) return;
    legacyMessagesFetchInFlightRef.current = true;
    if (loadMore) setLegacyMessagesLoadingMore(true);
    try {
      const response = await fetch(buildLegacyMessagesPageUrl(SUPABASE_URL, cursor, 100), {
        headers: await getSupabaseHeaders()
      });
      if (!response.ok) {
        const detail = await response.text().catch(() => '');
        throw new Error(detail || `HTTP ${response.status}`);
      }
      const rows = await response.json();
      if (!Array.isArray(rows)) throw new Error('მიმოწერების მონაცემების ფორმატი არასწორია.');
      const nextCursor = getLegacyMessageCursor(rows);
      if (rows.length === 100 && !nextCursor) throw new Error('მიმოწერის ისტორიის შემდეგი გვერდის კურსორი ვერ დადასტურდა.');
      if (sessionId !== legacyMessagesSessionRef.current) return;
      if (loadMore) {
        setLegacyMessages(previous => mergeLegacyMessagePages(previous, rows));
        legacyMessagesLoadedMoreRef.current = true;
        legacyMessagesCursorRef.current = nextCursor;
        setLegacyMessagesHasMore(Boolean(nextCursor));
      } else if (legacyMessagesLoadedMoreRef.current) {
        setLegacyMessages(previous => mergeLegacyMessagePages(previous, rows));
      } else {
        setLegacyMessages(rows);
        legacyMessagesCursorRef.current = nextCursor;
        setLegacyMessagesHasMore(Boolean(nextCursor));
      }
      setLegacyMessagesReady(true);
      setLegacyMessagesError('');
    } catch (error) {
      if (sessionId === legacyMessagesSessionRef.current) {
        console.error('GEOSTORE legacy messages fetch failed:', error);
        setLegacyMessagesReady(false);
        setLegacyMessagesError(error?.message || 'მიმოწერების ჩატვირთვა ვერ მოხერხდა.');
      }
    } finally {
      legacyMessagesFetchInFlightRef.current = false;
      if (sessionId === legacyMessagesSessionRef.current) {
        if (loadMore) setLegacyMessagesLoadingMore(false);
        if (legacyMessagesRefreshPendingRef.current) {
          legacyMessagesRefreshPendingRef.current = false;
          void Promise.resolve().then(() => fetchLegacyMessages({ sessionId }));
        }
      }
    }
  };

  useEffect(() => {
    legacyMessagesSessionRef.current += 1;
    const sessionId = legacyMessagesSessionRef.current;
    setLegacyMessagesReady(false);
    if (!hasCrmPermission) {
      setLegacyMessages([]);
      setLegacyMessagesError('');
      setLegacyMessagesHasMore(false);
      setLegacyMessagesLoadingMore(false);
      legacyMessagesCursorRef.current = null;
      legacyMessagesLoadedMoreRef.current = false;
      legacyMessagesRefreshPendingRef.current = false;
      return () => {
        if (legacyMessagesSessionRef.current === sessionId) legacyMessagesSessionRef.current += 1;
      };
    }
    void fetchLegacyMessages({ sessionId });
    const interval = setInterval(() => { void fetchLegacyMessages({ sessionId }); }, 15000);
    return () => {
      clearInterval(interval);
      if (legacyMessagesSessionRef.current === sessionId) legacyMessagesSessionRef.current += 1;
    };
  }, [hasCrmPermission]);

  useEffect(() => {
    if (!hasCrmPermission) return undefined;
    const channel = supabase
      .channel('geostore-admin-legacy-messages')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'messages' },
        () => {
          void fetchLegacyMessages();
        }
      )
      .subscribe((status) => {
        if (status === 'SUBSCRIBED' && hasCrmPermission) {
          void fetchLegacyMessages();
        }
      });
    return () => {
      void supabase.removeChannel(channel);
    };
  }, [hasCrmPermission]);

  useEffect(() => {
    let active = true;
    if (!hasSettingsPermission) {
      setStorefrontVersions([]);
      setStorefrontVersionsError('');
      setStorefrontVersionsLoading(false);
      return () => { active = false; };
    }
    if (storefrontPublishBusy) return () => { active = false; };
    const loadStorefrontVersions = async () => {
      const requestSessionVersion = adminSessionVersion.current;
      if (!isCurrentAdminSession(requestSessionVersion)) return;
      setStorefrontVersionsLoading(true);
      setStorefrontVersionsError('');
      try {
        const response = await fetch(
          `${SUPABASE_URL}/rest/v1/storefront_versions?config_key=eq.storefront&select=id,snapshot,version_label,created_at&order=created_at.desc&limit=20`,
          { headers: await getSupabaseHeaders() }
        );
        if (!active || !isCurrentAdminSession(requestSessionVersion)) return;
        if (!response.ok) throw new Error(await response.text());
        const rows = await response.json();
        if (!active || !isCurrentAdminSession(requestSessionVersion)) return;
        if (!Array.isArray(rows)) throw new Error('ვერსიების ისტორიის ფორმატი არასწორია.');
        setStorefrontVersions(rows);
      } catch (error) {
        if (active && isCurrentAdminSession(requestSessionVersion)) setStorefrontVersionsError(error.message || 'ვერსიების ისტორიის ჩატვირთვა ვერ მოხერხდა.');
      } finally {
        if (active && isCurrentAdminSession(requestSessionVersion)) setStorefrontVersionsLoading(false);
      }
    };
    loadStorefrontVersions();
    return () => { active = false; };
  }, [hasSettingsPermission, storefrontPublishBusy]);

  const [activityLogs, setActivityLogs] = useState([]);
  const [activityLogsLoading, setActivityLogsLoading] = useState(false);
  const [activityLogsError, setActivityLogsError] = useState('');
  const ACTIVITY_LOGS_PER_PAGE = 20;
  const [activityLogsPage, setActivityLogsPage] = useState(1);
  const [activityLogSearch, setActivityLogSearch] = useState('');
  const activityLogSearchTerm = activityLogSearch.trim().toLocaleLowerCase();
  const filteredActivityLogs = activityLogs.filter(log => [log.action, log.time, log.id].some(value =>
    String(value ?? '').toLocaleLowerCase().includes(activityLogSearchTerm)));
  const activityLogsTotalPages = Math.max(1, Math.ceil(filteredActivityLogs.length / ACTIVITY_LOGS_PER_PAGE));
  const safeActivityLogsPage = Math.min(activityLogsPage, activityLogsTotalPages);
  const paginatedActivityLogs = filteredActivityLogs.slice(
    (safeActivityLogsPage - 1) * ACTIVITY_LOGS_PER_PAGE,
    safeActivityLogsPage * ACTIVITY_LOGS_PER_PAGE
  );

  useLayoutEffect(() => {
    adminSessionActiveRef.current = Boolean(adminLoggedIn);
    adminSessionVersion.current += 1;
    // The parent uses a principal-keyed AdminDashboardPro. A new account
    // unmounts this instance without a logged-out render. Invalidate *all*
    // pending async guards on effect cleanup, including owner/staff switches.
    const invalidatePendingAdminWork = () => invalidateAdminSessionOperations({
      adminSessionActiveRef,
      adminSessionVersion,
      expenseMutationVersionRef,
      expenseMutationInFlightRef,
      expenseFetchRequestRef,
      expenseFetchInFlightRef,
      expenseExportInFlightRef,
      aiResponseVersionRef,
      aiResponseInFlightRef
    });
    if (adminLoggedIn) return invalidatePendingAdminWork;

    // Clear private admin snapshots before the logged-out UI is painted.
    expenseMutationVersionRef.current += 1;
    expenseMutationInFlightRef.current = false;
    setExpenseMutationBusy('');
    setExpenseMutationNotice(null);
    expenseFetchRequestRef.current += 1;
    expenseFetchInFlightRef.current = false;
    setExpenses([]);
    setExpensesError('');
    setExpensesReady(false);
    setExpensesLoading(false);
    setExpensesLastVerifiedAt(null);
    setExpenseForm({ category: 'რეკლამა & მარკეტინგი', amount: '', date: getLocalDateInputValue(), description: '' });
    setExpenseSearchQuery('');
    setExpenseCategoryFilter('all');
    setExpensePage(1);
    aiResponseVersionRef.current += 1;
    aiResponseInFlightRef.current = false;
    setAiQuery('');
    setAiChatLogs([{ role: 'assistant', text: 'მოგესალმებით! ეს არის წესებზე დაფუძნებული ფინანსური ასისტენტი. შეგიძლიათ იკითხოთ შემოსავალი, მოგება, ხარჯები, გაუქმებები და დამატებითი მომსახურება.' }]);
    setIsAiThinking(false);
    setServerCustomers([]);
    setCrmLoading(false);
    setCrmError('');
    setSupportTickets([]);
    setSupportTicketsReady(false);
    setSupportTicketsLoading(false);
    setSupportStatusBusy({});
    supportStatusInFlight.current.clear();
    setSupportTicketsError('');
    setSelectedSupportTicketId(null);
    setSupportTicketThreads({});
    setSupportTicketThreadLoading({});
    setSupportTicketThreadErrors({});
    setLegacyMessages([]);
    setLegacyMessagesError('');
    setLegacyMessagesHasMore(false);
    setLegacyMessagesLoadingMore(false);
    setReplyInputs({});
    setReplySending({});
    setActivityLogs([]);
    setActivityLogsLoading(false);
    setActivityLogsError('');
    setStorefrontVersions([]);
    setStorefrontVersionsLoading(false);
    setStorefrontVersionsError('');
    setInventoryMovementRows([]);
    setInventoryMovementLoading(false);
    setInventoryMovementError('');
    setInventoryMovementCursor(null);
    setInventoryMovementHasMore(false);
    setReplenishmentSettings([]);
    setReplenishmentSettingsReady(false);
    setReplenishmentLoading(false);
    setReplenishmentError('');
    setReplenishmentDrafts({});
    setReplenishmentConflictKeys({});
    setReplenishmentSavingKey('');
    setReplenishmentSavedKey('');
    replenishmentReadBusyRef.current = false;
    replenishmentSavingRef.current = false;
    replenishmentRecoveryRef.current = false;
    invalidateProductImageBatch();
    setSelectedImages([]);
    setSimilarProductSource('');
    productSaveInFlight.current = null;
    setProductSaveBusy(false);
    setProductSaveNotice(null);
    productRowInFlight.current.clear();
    setProductDeleteBusy(new Set());
    setProductPublishBusyIds({});
    quickProductInFlight.current.clear();
    setQuickProductBusy(new Set());
    setQuickProductNotice(null);
    setQuickProductDrafts({});
    setStockDrafts({});
    orderStatusInFlight.current.clear();
    setOrderStatusBusy(new Set());
    setOrderStatusNotice(null);
    setOrderNoteNotice(null);
    orderNoteInFlight.current = null;
    setIsSavingOrderNote(false);
    setSelectedOrderForModal(null);
    setOrderAdminNoteInput('');
    setReactivationOrder(null);
    setReactivationPassword('');
    setReactivationError('');
    setIsReactivatingOrder(false);

    crmSessionVersion.current += 1;
    supportThreadSessionRef.current += 1;
    supportTicketListRequestRef.current += 1;
    legacyMessagesSessionRef.current += 1;
    legacyMessagesFetchInFlightRef.current = false;
    legacyMessagesRefreshPendingRef.current = false;
    legacyMessagesCursorRef.current = null;
    legacyMessagesLoadedMoreRef.current = false;
    inventoryMovementRequestRef.current += 1;
    replenishmentRequestRef.current += 1;
    supportThreadFetchInFlight.current.clear();
    supportThreadRefreshPending.current.clear();
    supportReplyInFlight.current.clear();
    return invalidatePendingAdminWork;
  }, [adminLoggedIn]);

  const fetchActivityLogs = async () => {
    const requestSessionVersion = adminSessionVersion.current;
    if (!isCurrentAdminSession(requestSessionVersion) || !isOwner) return;
    setActivityLogsLoading(true);
    try {
      const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/list_admin_activity_logs`, {
        method: 'POST',
        headers: await getSupabaseHeaders(),
        body: JSON.stringify({ p_limit: 200 })
      });
      if (!isCurrentAdminSession(requestSessionVersion)) return;
      if (!response.ok) throw new Error(await response.text());
      const rows = await response.json();
      if (!isCurrentAdminSession(requestSessionVersion)) return;
      if (!Array.isArray(rows)) throw new Error('აქტივობების ისტორიის ფორმატი არასწორია.');
      setActivityLogs(rows.map(log => ({
        id: String(log.id),
        action: log.action,
        time: log.created_at ? new Date(log.created_at).toLocaleString('ka-GE') : ''
      })));
      setActivityLogsPage(1);
      setActivityLogsError('');
    } catch (error) {
      if (isCurrentAdminSession(requestSessionVersion)) setActivityLogsError(error?.message || 'აქტივობების ისტორიის ჩატვირთვა ვერ მოხერხდა.');
    } finally {
      if (isCurrentAdminSession(requestSessionVersion)) setActivityLogsLoading(false);
    }
  };

  useEffect(() => {
    if (!isOwner) {
      setActivityLogs([]);
      setActivityLogsError('');
      setActivityLogsLoading(false);
      return;
    }
    fetchActivityLogs();
  }, [isOwner]);

  const logActivity = async (actionText) => {
    const requestSessionVersion = adminSessionVersion.current;
    const action = String(actionText || '').trim().slice(0, 500);
    if (!action || !isCurrentAdminSession(requestSessionVersion)) return;

    try {
      const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/write_admin_activity_log`, {
        method: 'POST',
        headers: await getSupabaseHeaders(),
        body: JSON.stringify({ p_action: action })
      });
      if (!isCurrentAdminSession(requestSessionVersion)) return;
      if (!response.ok) throw new Error(await response.text());
      const rows = await response.json();
      if (!isCurrentAdminSession(requestSessionVersion)) return;
      const saved = Array.isArray(rows) ? rows[0] : rows;
      if (!saved?.id) throw new Error('სერვერმა აქტივობის ჩანაწერი არ დააბრუნა.');
      setActivityLogs(prev => [{
        id: String(saved.id),
        action: saved.action,
        time: saved.created_at ? new Date(saved.created_at).toLocaleString('ka-GE') : ''
      }, ...(prev || []).filter(log => String(log.id) !== String(saved.id))].slice(0, 200));
      setActivityLogsError('');
    } catch (error) {
      if (!isCurrentAdminSession(requestSessionVersion)) return;
      setActivityLogsError('აქტივობის შენახვა ვერ მოხერხდა. ' + (error?.message || ''));
      console.error('GEOSTORE admin activity log write failed:', error);
    }
  };

  const calculatedSalesMetrics = useMemo(() => {
    const toNonNegative = value => {
      const parsed = Number(value);
      return Number.isFinite(parsed) ? Math.max(0, parsed) : 0;
    };
    const pCost = toNonNegative(calcForm.purchaseCost);
    const sPrice = toNonNegative(calcForm.sellingPrice);
    const discPct = Math.min(100, toNonNegative(calcForm.discountPercent));
    const ship = toNonNegative(calcForm.shippingCost);
    const pack = toNonNegative(calcForm.packagingCost);
    const proc = toNonNegative(calcForm.processingFee);
    const other = toNonNegative(calcForm.otherExpenses);
    const qty = Math.max(1, Math.floor(Number.isFinite(Number(calcForm.quantity)) ? Number(calcForm.quantity) : 1));

    const discountedPrice = sPrice * (1 - discPct / 100);
    const revenue = discountedPrice * qty;
    const grossProfit = (discountedPrice - pCost) * qty;
    const netProfit = grossProfit - ((ship + pack + proc + other) * qty);
    const profitMargin = revenue > 0 ? (netProfit / revenue) * 100 : 0;
    const markup = pCost > 0 ? ((discountedPrice - pCost) / pCost) * 100 : 0;

    return { discountedPrice, revenue, grossProfit, netProfit, profitMargin, markup };
  }, [calcForm]);

  // Report periods follow the Georgian calendar, including the current day.
  const businessReportingDay = georgianBusinessDay(new Date(flashSaleStatusClock).toISOString());
  const analyticsData = useMemo(() => {
    const isCancelled = order => [
      'გაუქმებული', 'cancelled', 'canceled', 'отменён', 'отменен'
    ].includes(String(order?.status || '').trim().toLowerCase());
    const isDelivered = order => [
      'დასრულებული', 'ჩაბარებულია', 'delivered', 'completed', 'доставлен', 'завершён', 'завершен'
    ].includes(String(order?.status || '').trim().toLowerCase());
    const inPeriod = value => financialPeriodContains(value, analyticsPeriod, businessReportingDay);
    const undatedOrderCount = (orders || []).filter(order => georgianBusinessDay(getFinancialOrderEventDate(order, isCancelled(order) || isDelivered(order))) === null).length;
    const undatedExpenseCount = (expenses || []).filter(expense => georgianBusinessDay(expense.date || expense.created_at || expense.createdAt) === null).length;

    const periodOrders = (orders || []).filter(order => {
      const closed = isCancelled(order) || isDelivered(order);
      return inPeriod(getFinancialOrderEventDate(order, closed));
    });
    const deliveredOrders = periodOrders.filter(order => !isCancelled(order) && isDelivered(order));
    const cancelledOrders = periodOrders.filter(isCancelled);
    const cancelledOrderValue = cancelledOrders.reduce(
      (sum, order) => sum + normalizeOrderTotal(order.totalGEL ?? order.total_gel),
      0
    );
    const pipelineOrders = periodOrders.filter(order => !isCancelled(order) && !isDelivered(order));
    // Legacy rows may predate status/stock audit columns. Keep them in sales
    // history, but expose the missing audit metadata instead of implying it exists.
    const deliveredOrdersMissingStatusDate = deliveredOrders.filter(order =>
      !(order.status_changed_at || order.statusChangedAt)
    ).length;
    const deliveredOrdersWithoutStockTracking = deliveredOrders.filter(order =>
      !(order.stock_deducted_at || order.stockDeductedAt)
    ).length;
    const periodExpenses = (expenses || []).filter(expense => inPeriod(expense.date || expense.created_at || expense.createdAt));
    const productById = new Map((products || []).map(product => [String(product.id), product]));

    let totalSalesRevenue = 0;
    let totalDeliveryRevenue = 0;
    let totalProductRevenue = 0;
    let totalAddonRevenue = 0;
    let totalCogs = 0;
    let estimatedCogsItems = 0;
    let unknownCogsItems = 0;
    let unreconciledDeliveredOrders = 0;
    const incomeTotals = new Map();
    const productProfitTotals = new Map();
    const vendorProfitTotals = new Map();

    deliveredOrders.forEach(order => {
      const rawOrderTotal = Object.prototype.hasOwnProperty.call(order, 'rawTotalGEL')
        ? order.rawTotalGEL
        : (order.totalGEL ?? order.total_gel);
      const orderTotal = normalizeOrderTotal(rawOrderTotal);
      totalSalesRevenue += orderTotal;
      const rawItems = Array.isArray(order.items) ? order.items : [];
      const invalidItemCount = rawItems.filter(item => !item || typeof item !== 'object' || Array.isArray(item)).length;
      const items = rawItems.filter(item => item && typeof item === 'object' && !Array.isArray(item));
      if (invalidItemCount > 0) unknownCogsItems += invalidItemCount;
      const deliveryCharge = getFinancialDeliveryCharge(order);
      const revenueSplit = splitOrderRevenue(items, orderTotal, deliveryCharge);
      if (!isReconciledOrderRevenue(rawOrderTotal, revenueSplit, order.checkoutBreakdown)) {
        unreconciledDeliveredOrders += 1;
      }
      totalDeliveryRevenue += revenueSplit.deliveryRevenue;
      totalProductRevenue += revenueSplit.productRevenue;
      totalAddonRevenue += revenueSplit.addonRevenue;

      if (!items.length) {
        const label = 'ძველი შეკვეთა — პროდუქტის დეტალები არ არის';
        incomeTotals.set(label, (incomeTotals.get(label) || 0) + orderTotal);
        unknownCogsItems += 1;
        return;
      }

      items.forEach((item, itemIndex) => {
        const productId = item.id ?? item.product_id;
        const product = productId === null || productId === undefined ? undefined : productById.get(String(productId));
        const quantity = Math.max(1, Number(item.quantity) || 1);
        const allocatedRevenue = revenueSplit.itemProductRevenue[itemIndex] || 0;
        const vendor = item.vendor || product?.vendor || 'ვენდორი უცნობია';
        const category = item.category || product?.category || 'კატეგორია უცნობია';
        const label = `${vendor} · ${category}`;
        incomeTotals.set(label, (incomeTotals.get(label) || 0) + allocatedRevenue);

        const snapshotCost = item.purchase_cost ?? item.purchaseCost;
        const currentCost = product?.purchaseCost ?? product?.purchase_cost;
        const hasSnapshotCost = snapshotCost !== null && snapshotCost !== undefined && snapshotCost !== '' && Number.isFinite(Number(snapshotCost)) && Number(snapshotCost) >= 0;
        const hasCurrentCost = currentCost !== null && currentCost !== undefined && currentCost !== '' && Number.isFinite(Number(currentCost)) && Number(currentCost) >= 0;
        let itemCost = null;
        const isEstimatedCost = !hasSnapshotCost && hasCurrentCost;
        if (hasSnapshotCost) itemCost = Number(snapshotCost);
        else if (isEstimatedCost) {
          itemCost = Number(currentCost);
          estimatedCogsItems += quantity;
        } else unknownCogsItems += quantity;
        if (itemCost !== null) totalCogs += itemCost * quantity;

        const productKey = String(item.id || item.product_id || item.name || 'unknown-product');
        const productLabel = item.name || product?.name || `პროდუქტი ${productKey}`;
        const productEntry = productProfitTotals.get(productKey) || {
          key: productKey, name: productLabel, vendor, category,
          quantity: 0, revenue: 0, cogs: 0, unknownCostItems: 0, estimatedCostItems: 0
        };
        productEntry.quantity += quantity;
        productEntry.revenue += allocatedRevenue;
        if (itemCost === null) productEntry.unknownCostItems += quantity;
        else productEntry.cogs += itemCost * quantity;
        if (isEstimatedCost) productEntry.estimatedCostItems += quantity;
        productProfitTotals.set(productKey, productEntry);

        const vendorEntry = vendorProfitTotals.get(vendor) || {
          name: vendor, quantity: 0, revenue: 0, cogs: 0, unknownCostItems: 0, estimatedCostItems: 0, productCount: new Set()
        };
        vendorEntry.quantity += quantity;
        vendorEntry.revenue += allocatedRevenue;
        vendorEntry.productCount.add(productKey);
        if (itemCost === null) vendorEntry.unknownCostItems += quantity;
        else vendorEntry.cogs += itemCost * quantity;
        if (isEstimatedCost) vendorEntry.estimatedCostItems += quantity;
        vendorProfitTotals.set(vendor, vendorEntry);
      });
      if (revenueSplit.addonRevenue > 0) {
        incomeTotals.set('დამატებითი მომსახურებები', (incomeTotals.get('დამატებითი მომსახურებები') || 0) + revenueSplit.addonRevenue);
      }
      if (revenueSplit.deliveryRevenue > 0) {
        incomeTotals.set('მიწოდების საფასური', (incomeTotals.get('მიწოდების საფასური') || 0) + revenueSplit.deliveryRevenue);
      }
    });

    const trendBuckets = new Map();
    const useDailyTrend = analyticsPeriod === '30' || analyticsPeriod === '90';
    deliveredOrders.forEach(order => {
      const bucket = financialTrendBucket(getFinancialOrderEventDate(order, true), useDailyTrend);
      if (!bucket) return;
      const {key,label} = bucket;
      const current = trendBuckets.get(key) || { key, label, revenue: 0, orders: 0 };
      current.revenue += normalizeOrderTotal(order.totalGEL ?? order.total_gel);
      current.orders += 1;
      trendBuckets.set(key, current);
    });
    const allTrendBuckets = Array.from(trendBuckets.values()).sort((a,b)=>a.key.localeCompare(b.key));
    const salesTrend = allTrendBuckets.slice(useDailyTrend ? -90 : -24);
    const hiddenTrendBuckets = allTrendBuckets.length - salesTrend.length;
    const undatedDeliveredOrders = deliveredOrders.filter(order => georgianBusinessDay(getFinancialOrderEventDate(order,true)) === null).length;
    const bestSellingProducts = Array.from(productProfitTotals.values())
      .sort((a, b) => b.quantity - a.quantity || b.revenue - a.revenue).slice(0, 5);
    const lowStockProducts = getLowStockInventory(products, 5);
    const totalExpenses = periodExpenses.reduce((sum, expense) => sum + (Number(expense.amount) || 0), 0);
    // Add-on revenue is disclosed separately but excluded from profit until
    // its fulfilment costs can be recorded. Delivery is tracked separately.
    const grossProfit = unknownCogsItems === 0 && estimatedCogsItems === 0 && unreconciledDeliveredOrders === 0 ? totalProductRevenue - totalCogs : null;
    const netProfit = grossProfit === null ? null : grossProfit + totalDeliveryRevenue - totalExpenses;
    const expenseTotals = new Map();
    periodExpenses.forEach(expense => {
      const label = expense.category || 'კატეგორია მითითებული არ არის';
      const current = expenseTotals.get(label) || { label, amount: 0, count: 0 };
      current.amount += Number(expense.amount) || 0;
      current.count += 1;
      expenseTotals.set(label, current);
    });

    return {
      periodOrders, deliveredOrders, cancelledOrders, cancelledOrderValue, pipelineOrders, periodExpenses, salesTrend, bestSellingProducts, lowStockProducts,
      deliveredOrdersMissingStatusDate, deliveredOrdersWithoutStockTracking, unreconciledDeliveredOrders,
      undatedOrderCount, undatedExpenseCount, undatedDeliveredOrders, hiddenTrendBuckets,
      totalSalesRevenue, totalDeliveryRevenue, totalProductRevenue, totalAddonRevenue,
      totalExpenses, totalCogs, grossProfit, netProfit,
      estimatedCogsItems, unknownCogsItems,
      averageOrderValue: deliveredOrders.length ? totalSalesRevenue / deliveredOrders.length : 0,
      incomeSources: Array.from(incomeTotals, ([label, amount]) => ({ label, amount })).sort((x, y) => y.amount - x.amount),
      productProfitability: Array.from(productProfitTotals.values()).map(item => ({
        ...item,
        grossProfit: item.unknownCostItems > 0 || item.estimatedCostItems > 0 || unreconciledDeliveredOrders > 0 ? null : item.revenue - item.cogs,
        margin: item.unknownCostItems > 0 || item.estimatedCostItems > 0 || unreconciledDeliveredOrders > 0 || item.revenue <= 0 ? null : ((item.revenue - item.cogs) / item.revenue) * 100
      })).sort((a, b) => (b.grossProfit ?? -Infinity) - (a.grossProfit ?? -Infinity)),
      vendorProfitability: Array.from(vendorProfitTotals.values()).map(item => ({
        ...item,
        productCount: item.productCount.size,
        grossProfit: item.unknownCostItems > 0 || item.estimatedCostItems > 0 || unreconciledDeliveredOrders > 0 ? null : item.revenue - item.cogs,
        margin: item.unknownCostItems > 0 || item.estimatedCostItems > 0 || unreconciledDeliveredOrders > 0 || item.revenue <= 0 ? null : ((item.revenue - item.cogs) / item.revenue) * 100
      })).sort((a, b) => (b.grossProfit ?? -Infinity) - (a.grossProfit ?? -Infinity)),
      expenseBreakdown: Array.from(expenseTotals.values()).sort((x, y) => y.amount - x.amount)
    };
  }, [orders, expenses, products, analyticsPeriod, businessReportingDay]);

  const financialOverview = analyticsData;
  const salesTrendMaxRevenue = financialOverview.salesTrend.reduce((max, item) => Math.max(max, item.revenue), 1);
  // Never describe missing, inaccessible or stale expense data as verified profit.
  // Computed finance datasets remain unchanged; this gates report presentation/export.
  const expensesVerifiedForReports = hasExpensesPermission && expensesReady && !expensesError;
  const ordersVerifiedForReports = hasOrdersPermission && ordersReady && !ordersError;
  const verifiedFinanceSnapshot = ordersVerifiedForReports && expensesVerifiedForReports;
  // The reporting day is shared with the financial period above.
  const businessComparison = useMemo(() => compareBusinessPeriods({ orders, verified: isOwner && ordersVerifiedForReports, days: businessComparisonDays, now: new Date(businessReportingDay) }), [orders, isOwner, ordersVerifiedForReports, businessComparisonDays, businessReportingDay]);
  const businessForecast = useMemo(() => forecastBusinessSales({ orders, verified: isOwner && ordersVerifiedForReports, horizon: businessForecastHorizon, now: new Date(businessReportingDay) }), [orders, isOwner, ordersVerifiedForReports, businessForecastHorizon, businessReportingDay]);
  const businessCustomers = useMemo(() => analyzeBusinessCustomers({ orders, verified: isOwner && ordersVerifiedForReports, days: businessCustomerDays, now: new Date(businessReportingDay) }), [orders, isOwner, ordersVerifiedForReports, businessCustomerDays, businessReportingDay]);
  const businessCampaigns = useMemo(() => analyzeBusinessCampaigns({ orders, verified: isOwner && ordersVerifiedForReports, days: businessCampaignDays, now: new Date(businessReportingDay) }), [orders, isOwner, ordersVerifiedForReports, businessCampaignDays, businessReportingDay]);
  aiFinanceSnapshotRef.current = { financialOverview, ordersVerifiedForReports, expensesVerifiedForReports, analyticsPeriod };
  const ordersVerifiedForReportsRef = useRef(ordersVerifiedForReports);
  ordersVerifiedForReportsRef.current = ordersVerifiedForReports;
  const lowStockGroups = useMemo(
    () => groupLowStockInventory(financialOverview.lowStockProducts),
    [financialOverview.lowStockProducts]
  );
  const financeStockCounts = useMemo(() => {
    const all = financialOverview.lowStockProducts.length;
    const out = financialOverview.lowStockProducts.filter(position => position._stockValue === 0).length;
    return {all,out,low:all-out};
  }, [financialOverview.lowStockProducts]);
  const filteredFinanceStockGroups = useMemo(() => filterFinanceStockGroups(lowStockGroups,financeStockQuery,financeStockFilter),[lowStockGroups,financeStockQuery,financeStockFilter]);
  const financeStockVisibleCount = filteredFinanceStockGroups.reduce((sum,group)=>sum+group.positions.length,0);
  const incomeSources = analyticsData.incomeSources;
  const expenseBreakdown = analyticsData.expenseBreakdown;
  const incomeSourceShares = useMemo(()=>financeBreakdownShares(incomeSources.map(source=>source.amount)),[incomeSources]);
  const expenseCategoryShares = useMemo(()=>financeBreakdownShares(expenseBreakdown.map(expense=>expense.amount)),[expenseBreakdown]);

  const exportCsv = (filename, headers, rows) => {
    const csv = [headers, ...rows].map(row => row.map(escapeSpreadsheetCsvCell).join(';')).join('\r\n');
    const blob = new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleExportAnalytics = async () => {
    if (!expensesVerifiedForReports || expenseMutationInFlightRef.current || expenseFetchInFlightRef.current || !ordersVerifiedForReports) {
      alert('ფინანსური CSV ვერ მომზადდება: შეკვეთების ან ხარჯების სრული ისტორია არ არის დადასტურებული. გადაამოწმეთ მონაცემები, წვდომა და განაახლეთ ორივე ისტორია.');
      return;
    }
    if (expenseExportInFlightRef.current) return;
    const exportSessionVersion = adminSessionVersion.current;
    const exportRequestId = expenseFetchRequestRef.current;
    const isCurrentExport = () =>
      expenseExportMountedRef.current &&
      isCurrentAdminSession(exportSessionVersion) &&
      exportRequestId === expenseFetchRequestRef.current &&
      !expenseMutationInFlightRef.current &&
      !expenseFetchInFlightRef.current &&
      ordersVerifiedForReportsRef.current &&
      aiFinanceSnapshotRef.current.expensesVerifiedForReports &&
      aiFinanceSnapshotRef.current.analyticsPeriod === analyticsPeriod &&
      aiFinanceSnapshotRef.current.financialOverview === financialOverview;
    expenseExportInFlightRef.current = true;
    setExpenseExportBusy(true);
    try {
      const { headers } = await getExpenseSessionHeaders(adminUserId);
      if (!isCurrentExport()) return;
      await requireExpensePermission({ supabaseUrl: SUPABASE_URL, headers, fetchImpl: fetch });
      if (!isCurrentExport()) return;
      // Reject account switching and recheck server authorization if token
      // rotation happened while the CSV preflight was in flight.
      await getRevalidatedExpenseAccessHeaders({
        loadSession: () => supabase.auth.getSession(),
        apiKey: SUPABASE_ANON_KEY,
        expectedUserId: adminUserId,
        previousHeaders: headers,
        supabaseUrl: SUPABASE_URL,
        fetchImpl: fetch
      });
      if (!isCurrentExport()) return;
    } catch (error) {
      if (isCurrentExport()) {
        if (error?.expenseAccessDenied) discardUnauthorizedExpenseData();
        setExpensesReady(false);
        setExpensesLastVerifiedAt(null);
        setExpensesError(error?.message || 'CSV ექსპორტის ნებართვა ვერ გადამოწმდა.');
        alert('ფინანსური CSV ვერ მომზადდა: ანგარიშის სესია ან ხარჯების ნებართვა ვერ დადასტურდა. გადაამოწმეთ ფინანსური ისტორია.');
      }
      return;
    } finally {
      expenseExportInFlightRef.current = false;
      if (expenseExportMountedRef.current && isCurrentAdminSession(exportSessionVersion)) setExpenseExportBusy(false);
    }
    if (!isCurrentExport()) return;
    const periodLabel = analyticsPeriod === 'all' ? 'all-period' : 'last-' + analyticsPeriod + '-days';
    exportCsv(`geostore-financial-summary-${periodLabel}.csv`,
      ['მაჩვენებელი', 'თანხა (GEL)'],
      [
        ['საანგარიშო დროის სარტყელი', 'Asia/Tbilisi'],
        ['შეკვეთები უცნობი თარიღით (შეზღუდულ პერიოდში გამორიცხულია)', financialOverview.undatedOrderCount],
        ['ხარჯები უცნობი თარიღით (შეზღუდულ პერიოდში გამორიცხულია)', financialOverview.undatedExpenseCount],
        ['ჩაბარებული შეკვეთები', financialOverview.deliveredOrders.length],
        ['გაუქმებული შეკვეთები', financialOverview.cancelledOrders.length],
        ['გაუქმებული შეკვეთების ნომინალური ღირებულება (არ არის დაბრუნების თანხა)', financialOverview.cancelledOrderValue.toFixed(2)],
        ['ბრუნვა', financialOverview.totalSalesRevenue.toFixed(2)],
        ['პროდუქტის შემოსავალი', financialOverview.totalProductRevenue.toFixed(2)],
        ['დამატებითი მომსახურებების შემოსავალი (მოგებაში არ არის ჩათვლილი)', financialOverview.totalAddonRevenue.toFixed(2)],
        ['მიწოდების შემოსავალი', financialOverview.totalDeliveryRevenue.toFixed(2)],
        ['თვითღირებულება', financialOverview.unknownCogsItems ? 'უცნობია/არასრულია' : financialOverview.estimatedCogsItems ? 'შეფასებულია' : financialOverview.totalCogs.toFixed(2)],
        ['მიმდინარე პროდუქტის ფასით შეფასებული ერთეულები', financialOverview.estimatedCogsItems],
        ['უცნობი თვითღირებულების ერთეულები', financialOverview.unknownCogsItems],
        ['შემოსავლების გაყოფით შეუსაბამო ჩაბარებული შეკვეთები', financialOverview.unreconciledDeliveredOrders],
        ['მთლიანი მოგება', financialOverview.grossProfit === null ? 'ვერ განისაზღვრება — თვითღირებულება არასრულია ან შეკვეთების თანხები არ ემთხვევა' : financialOverview.grossProfit.toFixed(2)],
        ['ოპერაციული ხარჯები', financialOverview.totalExpenses.toFixed(2)],
        ['წმინდა მოგება', financialOverview.netProfit === null ? 'ვერ განისაზღვრება — თვითღირებულება არასრულია ან შეკვეთების თანხები არ ემთხვევა' : financialOverview.netProfit.toFixed(2)]
      ]);
    exportCsv(`geostore-product-profitability-${periodLabel}.csv`,
      ['პროდუქტი', 'მომწოდებელი', 'კატეგორია', 'რაოდენობა', 'შემოსავალი (GEL)', 'თვითღირებულება (GEL)', 'მოგება (GEL)', 'მარჟა (%)', 'უცნობი თვითღირებულების ერთეულები', 'შეფასებული თვითღირებულების ერთეულები'],
      financialOverview.productProfitability.map(item => [item.name, item.vendor, item.category, item.quantity, item.revenue.toFixed(2), item.unknownCostItems ? 'არასრულია' : item.estimatedCostItems ? 'შეფასებულია' : item.cogs.toFixed(2), item.grossProfit === null ? 'ვერ განისაზღვრება' : item.grossProfit.toFixed(2), item.margin === null ? 'ვერ განისაზღვრება' : item.margin.toFixed(2), item.unknownCostItems, item.estimatedCostItems]));
    exportCsv(`geostore-vendor-profitability-${periodLabel}.csv`,
      ['მომწოდებელი', 'პროდუქტების რაოდენობა', 'გაყიდული ერთეულები', 'შემოსავალი (GEL)', 'თვითღირებულება (GEL)', 'მოგება (GEL)', 'მარჟა (%)', 'უცნობი თვითღირებულების ერთეულები', 'შეფასებული თვითღირებულების ერთეულები'],
      financialOverview.vendorProfitability.map(item => [item.name, item.productCount, item.quantity, item.revenue.toFixed(2), item.unknownCostItems ? 'არასრულია' : item.estimatedCostItems ? 'შეფასებულია' : item.cogs.toFixed(2), item.grossProfit === null ? 'ვერ განისაზღვრება' : item.grossProfit.toFixed(2), item.margin === null ? 'ვერ განისაზღვრება' : item.margin.toFixed(2), item.unknownCostItems, item.estimatedCostItems]));
    exportCsv(`geostore-expenses-${periodLabel}.csv`,
      ['თარიღი', 'კატეგორია', 'აღწერა', 'თანხა (GEL)'],
      financialOverview.periodExpenses.map(item => [item.date || item.created_at || '', item.category || '', item.description || '', Number(item.amount || 0).toFixed(2)]));
  };

  const handleAiAsk = async (e) => {
    e.preventDefault();
    const requestSessionVersion = adminSessionVersion.current;
    if (!isOwner || !isCurrentAdminSession(requestSessionVersion) || !aiQuery.trim() || aiQuery.trim().length > 500 || aiResponseInFlightRef.current) return;
    const responseVersion = ++aiResponseVersionRef.current;
    aiResponseInFlightRef.current = true;
    const userQuestion = aiQuery.trim();
    const requestedPeriod = analyticsPeriod;
    setAiQuery('');
    setAiChatLogs(prev => [...prev, { role: 'user', text: userQuestion }]);
    setIsAiThinking(true);

    setTimeout(() => {
      if (!isCurrentAdminSession(requestSessionVersion) || responseVersion !== aiResponseVersionRef.current) return;
      const { financialOverview, ordersVerifiedForReports, expensesVerifiedForReports, analyticsPeriod: responsePeriod } = aiFinanceSnapshotRef.current;
      let answer = `🤖 არჩეულ პერიოდში ჩაბარებულია ${financialOverview.deliveredOrders.length} შეკვეთა. რეალიზებული ბრუნვა: ${financialOverview.totalSalesRevenue.toFixed(2)} ₾. წმინდა მოგება: ${!expensesVerifiedForReports ? 'ვერ განისაზღვრება — ხარჯების სრული ისტორია არ არის დადასტურებული' : financialOverview.netProfit === null ? 'ვერ განისაზღვრება — ისტორიული თვითღირებულება აკლია ან შეფასებულია' : financialOverview.netProfit.toFixed(2) + ' ₾'}.`;
      const qLower = userQuestion.toLowerCase();
      if (responsePeriod !== requestedPeriod) answer = 'ანგარიშის პერიოდი შეიცვალა. გაიმეორეთ კითხვა.';
      else if (!ordersVerifiedForReports && (!qLower.includes('ხარჯ') || /მომსახურ|შეფუთვა|დაზღვევა|შემოსავალ|მოგებ|გაუქმ/.test(qLower))) answer = 'შეკვეთების სრული ისტორია ჯერ არ არის დადასტურებული. გადაამოწმეთ შეკვეთების მონაცემები და შემდეგ გაიმეორეთ ფინანსური კითხვა.';
      else if (qLower.includes('მომსახურ') || qLower.includes('შეფუთვა') || qLower.includes('დაზღვევა')) answer = `✨ დამატებითი მომსახურებების შემოსავალია ${financialOverview.totalAddonRevenue.toFixed(2)} ₾. ეს თანხა ცალკეა ნაჩვენები და მოგებაში არ შედის, რადგან მომსახურების თვითღირებულება ჯერ არ აღირიცხება.`;
      else if (qLower.includes('შემოსავალ')) answer = `📊 ჩაბარებული შეკვეთების რეალიზებული შემოსავალია ${financialOverview.totalSalesRevenue.toFixed(2)} ₾.`;
      else if (qLower.includes('მოგებ')) answer = `💰 წმინდა მოგება არის ${!expensesVerifiedForReports ? 'ვერ განისაზღვრება — ხარჯების სრული ისტორია არ არის დადასტურებული' : financialOverview.netProfit === null ? 'ვერ განისაზღვრება — ისტორიული თვითღირებულება აკლია ან შეფასებულია' : financialOverview.netProfit.toFixed(2) + ' ₾'}${financialOverview.estimatedCogsItems > 0 ? '. შენიშვნა: ნაწილის თვითღირებულება მიმდინარე პროდუქტის ფასითაა შეფასებული და არა შეკვეთის ისტორიული ჩანაწერით' : ''}.`;
      else if (qLower.includes('გაუქმ')) answer = `🛑 გაუქმებულია ${financialOverview.cancelledOrders.length} შეკვეთა, ნომინალური ღირებულებით ${financialOverview.cancelledOrderValue.toFixed(2)} ₾. ეს თანხა არ ითვლება გაყიდვად ან დადასტურებულ დაბრუნებად.`;
      else if (qLower.includes('ხარჯ')) answer = expensesVerifiedForReports
        ? `📉 არჩეულ პერიოდში აღრიცხული ხარჯებია ${financialOverview.totalExpenses.toFixed(2)} ₾.`
        : '📉 ხარჯების სრული ისტორია არ არის დადასტურებული. გადაამოწმეთ ფინანსების წვდომა ან სცადეთ ისტორიის განახლება.';

      setAiChatLogs(prev => [...prev, { role: 'assistant', text: answer }]);
      setIsAiThinking(false);
      aiResponseInFlightRef.current = false;
    }, 800);
  };

  const handleAddExpense = async (e) => {
    e.preventDefault();
    if (expenseMutationInFlightRef.current) return;
    const amountText = String(expenseForm.amount ?? '').trim();
    const description = String(expenseForm.description ?? '').trim();
    const category = String(expenseForm.category ?? '').trim();
    const amount = Number(amountText);
    const dateParts = String(expenseForm.date || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    const parsedExpenseDate = dateParts
      ? new Date(Number(dateParts[1]), Number(dateParts[2]) - 1, Number(dateParts[3]))
      : null;
    const validDate = Boolean(dateParts && parsedExpenseDate
      && parsedExpenseDate.getFullYear() === Number(dateParts[1])
      && parsedExpenseDate.getMonth() === Number(dateParts[2]) - 1
      && parsedExpenseDate.getDate() === Number(dateParts[3]));

    if (!description || !category) {
      alert('ხარჯის კატეგორია და აღწერა სავალდებულოა.');
      return;
    }
    if (category.length > 80 || description.length > 300) {
      alert('კატეგორია მაქსიმუმ 80, ხოლო აღწერა მაქსიმუმ 300 სიმბოლო უნდა იყოს.');
      return;
    }
    if (!/^\d+(?:\.\d{1,2})?$/.test(amountText) || !Number.isFinite(amount) || amount <= 0 || amount > 1000000000) {
      alert('ხარჯის თანხა უნდა იყოს 0-ზე მეტი, მაქსიმუმ 1,000,000,000 და არაუმეტეს 2 ათწილადი ნიშნით.');
      return;
    }
    if (!validDate) {
      alert('ხარჯის თარიღი არასწორია.');
      return;
    }

    const expenseId = createAdminId('exp');
    if (!expenseId) return alert(secureIdError);
    const mutationSession = adminSessionVersion.current;
    if (!hasExpensesPermission || !isCurrentAdminSession(mutationSession)) return;
    const newExp = {
      id: expenseId,
      category,
      amount,
      date: expenseForm.date,
      description
    };

    // Prevent duplicate POSTs and invalidate any read that started before
    // this write. The report stays unverified until full reconciliation.
    const mutationVersion = ++expenseMutationVersionRef.current;
    expenseMutationInFlightRef.current = true;
    setExpenseMutationBusy('create');
    setExpenseMutationNotice(null);
    expenseFetchRequestRef.current += 1;
    expenseFetchInFlightRef.current = false;
    setExpensesReady(false);
    const isCurrentMutation = () =>
      mutationVersion === expenseMutationVersionRef.current && isCurrentAdminSession(mutationSession);
    try {
      const { headers: verifiedHeaders } = await getExpenseSessionHeaders(adminUserId);
      if (!isCurrentMutation()) return;
      await requireExpensePermission({ supabaseUrl: SUPABASE_URL, headers: verifiedHeaders, fetchImpl: fetch });
      if (!isCurrentMutation()) return;
      const currentHeaders = await getRevalidatedExpenseWriteHeaders({
        loadSession: () => supabase.auth.getSession(),
        apiKey: SUPABASE_ANON_KEY,
        expectedUserId: adminUserId,
        previousHeaders: verifiedHeaders,
        supabaseUrl: SUPABASE_URL,
        fetchImpl: fetch
      });
      if (!isCurrentMutation()) return;
      const headers = new Headers(currentHeaders);
      headers.set('Prefer', 'return=representation');
      const res = await fetch(`${SUPABASE_URL}/rest/v1/expenses`, {
        method: 'POST',
        headers,
        body: JSON.stringify(newExp)
      });
      if (!isCurrentMutation()) return;
      if (!res.ok) {
        if (isExpenseAccessDeniedStatus(res.status)) {
          discardUnauthorizedExpenseData();
          const error = new Error('ხარჯის შენახვის უფლება არ დადასტურდა.');
          error.expenseAccessDenied = true;
          throw error;
        }
        throw new Error(`შენახვა ვერ დადასტურდა (HTTP ${res.status}).`);
      }
      const rows = await res.json().catch(() => null);
      if (!isCurrentMutation()) return;
      if (!isConfirmedExpenseInsert(rows, newExp)) {
        throw new Error('სერვერმა შექმნილი ხარჯის ზუსტი ჩანაწერი არ დააბრუნა.');
      }
      setExpenses(prev => [newExp, ...prev]);
      setExpenseForm({ category: 'რეკლამა & მარკეტინგი', amount: '', date: getLocalDateInputValue(), description: '' });
      setExpenseMutationNotice({ type: 'success', action: 'create', text: 'ხარჯის შენახვა დადასტურებულია სერვერის მიერ. სრული ისტორია ახლდება.' });
      logActivity(`დაემატა ახალი ხარჯი: ${newExp.description} (${newExp.amount} ₾)`);
    } catch (error) {
      if (!isCurrentMutation()) return;
      if (error?.expenseAccessDenied) discardUnauthorizedExpenseData();
      console.error('GEOSTORE expense insert failed or not confirmed:', error);
      setExpenseMutationNotice({
        type: 'error',
        action: 'create',
        text: error?.expenseAccessDenied
          ? 'ხარჯის შენახვა სერვერმა უარყო. გადაამოწმეთ ანგარიშის სესია და ხარჯების ნებართვა.'
          : `შენახვა ვერ დადასტურდა: ${error?.message || 'ქსელის შეცდომა'}. ჩანაწერი შესაძლოა მაინც შეიქმნა. ხელახლა დამატებამდე გადაამოწმეთ განახლებული ისტორია, რათა დუბლიკატი არ გაჩნდეს.`
      });
    } finally {
      if (isCurrentMutation()) {
        expenseMutationInFlightRef.current = false;
        setExpenseMutationBusy('');
        void fetchExpenses();
      }
    }
  };

  const handleDeleteExpense = async (id) => {
    const normalizedId = String(id ?? '').trim();
    if (!normalizedId || expenseMutationInFlightRef.current || !window.confirm('ნამდვილად გსურთ ამ ხარჯის წაშლა ბაზიდან?')) return;
    const mutationSession = adminSessionVersion.current;
    if (!hasExpensesPermission || !isCurrentAdminSession(mutationSession)) return;
    const mutationVersion = ++expenseMutationVersionRef.current;
    expenseMutationInFlightRef.current = true;
    setExpenseMutationBusy(`delete:${normalizedId}`);
    setExpenseMutationNotice(null);
    expenseFetchRequestRef.current += 1;
    expenseFetchInFlightRef.current = false;
    setExpensesReady(false);
    const isCurrentMutation = () =>
      mutationVersion === expenseMutationVersionRef.current && isCurrentAdminSession(mutationSession);
    try {
      const { headers: verifiedHeaders } = await getExpenseSessionHeaders(adminUserId);
      if (!isCurrentMutation()) return;
      await requireExpensePermission({ supabaseUrl: SUPABASE_URL, headers: verifiedHeaders, fetchImpl: fetch });
      if (!isCurrentMutation()) return;
      const currentHeaders = await getRevalidatedExpenseWriteHeaders({
        loadSession: () => supabase.auth.getSession(),
        apiKey: SUPABASE_ANON_KEY,
        expectedUserId: adminUserId,
        previousHeaders: verifiedHeaders,
        supabaseUrl: SUPABASE_URL,
        fetchImpl: fetch
      });
      if (!isCurrentMutation()) return;
      const headers = new Headers(currentHeaders);
      headers.set('Prefer', 'return=representation');
      const res = await fetch(`${SUPABASE_URL}/rest/v1/expenses?id=eq.${encodeURIComponent(normalizedId)}&select=id`, {
        method: 'DELETE',
        headers
      });
      if (!isCurrentMutation()) return;
      if (!res.ok) {
        if (isExpenseAccessDeniedStatus(res.status)) {
          discardUnauthorizedExpenseData();
          const error = new Error('ხარჯის წაშლის უფლება არ დადასტურდა.');
          error.expenseAccessDenied = true;
          throw error;
        }
        throw new Error(`ხარჯის წაშლა ვერ დადასტურდა (HTTP ${res.status}).`);
      }
      const deletedRows = await res.json().catch(() => null);
      if (!isCurrentMutation()) return;
      if (!isConfirmedExpenseDelete(deletedRows, normalizedId)) {
        throw new Error('სერვერმა ერთი კონკრეტული ხარჯის წაშლა ვერ დაადასტურა.');
      }
      setExpenses(prev => prev.filter(expense => String(expense.id) !== normalizedId));
      setExpensesError('');
      setExpenseMutationNotice({ type: 'success', action: 'delete', text: 'ხარჯის წაშლა სერვერმა დაადასტურა. სრული ისტორია ახლდება.' });
      logActivity(`წაიშალა ხარჯი (ID: ${normalizedId})`);
    } catch (error) {
      if (!isCurrentMutation()) return;
      if (error?.expenseAccessDenied) discardUnauthorizedExpenseData();
      console.error('GEOSTORE expense delete failed:', error);
      setExpenseMutationNotice({
        type: 'error',
        action: 'delete',
        text: error?.expenseAccessDenied
          ? 'ხარჯის წაშლა სერვერმა უარყო. გადაამოწმეთ ანგარიშის სესია და ხარჯების ნებართვა.'
          : `წაშლა ვერ დადასტურდა: ${error?.message || 'ქსელის შეცდომა'}. წაშლის ხელახლა ცდამდე გადაამოწმეთ ხარჯების ისტორია.`
      });
    } finally {
      if (isCurrentMutation()) {
        expenseMutationInFlightRef.current = false;
        setExpenseMutationBusy('');
        void fetchExpenses();
      }
    }
  };

  if (!adminLoggedIn || !hasAnyAdminAccess(adminAccess)) {
    return (
      <div className="max-w-sm mx-auto bg-slate-900/80 border border-emerald-500/35 rounded-[2.5rem] p-6 sm:p-8 space-y-4 shadow-2xl backdrop-blur-3xl text-center my-16">
        <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl flex items-center justify-center mx-auto shadow-inner">
          <Shield className="w-8 h-8 text-emerald-400" />
        </div>
        <h2 className="text-lg font-black text-white tracking-tight">ადმინისტრატორის პანელი</h2>
        <p className="text-xs text-slate-400">
          პანელზე წვდომისთვის შედით GEOSTORE-ში იმ ანგარიშით, რომელსაც Supabase-ში მინიჭებული აქვს ადმინისტრატორის როლი.
        </p>
        <p className="text-xs text-amber-300">
          PIN-ით ან ბრაუზერში შენახული პაროლით შესვლა გამორთულია.
        </p>
      </div>
    );
  }

  const persistCategoryList = (updatedCategories) => {
    if (typeof setCategoriesList === 'function') setCategoriesList(updatedCategories);
    try {
      localStorage.setItem('geostore_cats', JSON.stringify(updatedCategories));
    } catch {
      alert('კატეგორიები განახლდა მიმდინარე სესიაში, მაგრამ მოწყობილობის დროებით მეხსიერებაში შენახვა ვერ მოხერხდა. შეინახეთ მონახაზი Supabase-ში.');
    }
  };

  const handleCategoryFileChange = async (e, isEditing = false) => {
    const input = e.target;
    const file = input.files?.[0];
    if (!file) return;
    const slot = isEditing ? 'edit' : 'create';
    if (categoryPhotoPendingRef.current[slot] || storefrontDraftBusy || storefrontPublishBusy) return;
    const request = ++categoryPhotoRequestRef.current[slot];
    const isCurrent = () => categoryPhotoRequestRef.current[slot] === request;
    setCategoryPhotoBusy(slot, true);
    try {
      await validateImageFile(file, MAX_PRODUCT_IMAGE_BYTES);
      if (!isCurrent()) return;
      const optimized=await optimizeCategoryImage(file);
      if (!isCurrent()) return;
      const result = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : '');
        reader.onerror = () => reject(new Error('ფოტოს წაკითხვა ვერ მოხერხდა. სცადეთ სხვა ფაილი.'));
        reader.onabort = () => reject(new Error('ფოტოს წაკითხვა შეწყდა.'));
        reader.readAsDataURL(optimized);
      });
      if (!isCurrent()) return;
      if (!result || !isValidImageDataUrl(result, MAX_PRODUCT_IMAGE_BYTES)) throw new Error('ფოტოს შიგთავსის შემოწმება ვერ მოხერხდა. აირჩიეთ სწორი JPG, PNG, WEBP ან GIF.');
      setCategoryPhotoBackup(previous=>({...previous,[slot]:null}));
      if (isEditing) setEditCatImage(result);
      else setNewCatImage(result);
    } catch (error) {
      if (isCurrent()) alert(error.message || 'ფოტოს ატვირთვა ვერ მოხერხდა.');
    } finally {
      if (isCurrent()) {
        input.value = '';
        setCategoryPhotoBusy(slot, false);
      }
    }
  };

  const handleAddCategory = (e) => {
    e.preventDefault();
    if (categoryPhotoPendingRef.current.create || storefrontDraftBusy || storefrontPublishBusy) return;
    if (safeCategories.length >= 100) return alert('მაქსიმუმ 100 კატეგორია და სუბკატეგორიაა შესაძლებელი.');
    const cleanName = String(newCatName || '').trim();
    if (cleanName.length < 2 || cleanName.length > 60) {
      alert('კატეგორიის სახელი უნდა შეიცავდეს 2-დან 60 სიმბოლომდე.');
      return;
    }
    const parent = selectedParentId ? safeCategories.find(category => category.id === selectedParentId && !category.parentId) : null;
    if (selectedParentId && !parent) {
      alert('არჩეული მთავარი კატეგორია აღარ არსებობს. განაახლეთ არჩევანი.');
      return;
    }
    if (categoryLabelConflict(safeCategories,cleanName,parent?.id||null)) {
      alert('ამ ჯგუფში ასეთი სახელის კატეგორია უკვე არსებობს.');
      return;
    }
    const catId = createAdminId('cat');
    if (!catId) return alert(secureIdError);
    const storageName=newCategoryStorageName(safeCategories,cleanName,parent,catId);
    if(!storageName)return alert('კატეგორიის დამოუკიდებელი გასაღების შექმნა ვერ მოხერხდა.');
    const cleanImage = newCatImage.trim() || '';
    const newCatObj = {
      id: catId,
      name: storageName,
      ...(parent?{displayName:cleanName}:{}),
      icon: newCatIcon,
      parentId: parent?.id || null,
      image: cleanImage,
      img: cleanImage
    };

    persistCategoryList([...safeCategories, newCatObj]);
    cancelCategoryPhoto('create');
    setNewCatName('');
    setNewCatImage('');
    setSelectedParentId('');
    logActivity(`დაემატა ${parent ? 'სუბკატეგორია' : 'მთავარი კატეგორია'}: ${cleanName}`);
    alert('კატეგორია დაემატა. ცვლილების საიტზე შესანახად გამოიყენეთ „მონახაზის შენახვა“, ხოლო ვიზიტორებისთვის გამოსაჩენად — „გამოქვეყნება“.');
  };

  const handleSaveEditedCategory = (catId) => {
    if (categoryPhotoPendingRef.current.edit || storefrontDraftBusy || storefrontPublishBusy || editingCatId !== catId) return;
    const existing = safeCategories.find(category => category.id === catId);
    const cleanName = String(editCatName || '').trim();
    if (!existing) {
      alert('კატეგორია ვეღარ მოიძებნა. განაახლეთ გვერდი და სცადეთ თავიდან.');
      return;
    }
    if (cleanName.length < 2 || cleanName.length > 60) {
      alert('კატეგორიის სახელი უნდა შეიცავდეს 2-დან 60 სიმბოლომდე.');
      return;
    }
    if (categoryLabelConflict(safeCategories,cleanName,existing.parentId,catId)||
      (!existing.parentId&&safeCategories.some(category=>category.id!==catId&&category.name.trim().toLocaleLowerCase()===cleanName.toLocaleLowerCase()))) {
      alert('ამ ჯგუფში ასეთი სახელის კატეგორია უკვე არსებობს ან შიდა გასაღები დაკავებულია.');
      return;
    }
    const oldName = String(existing.name || '').trim();
    if (!existing.parentId && cleanName !== oldName) {
      const assignedCount = (products || []).filter(product => String(product.category || '').trim() === oldName).length;
      if (assignedCount > 0) {
        alert(`კატეგორიაზე „${oldName}“ მიბმულია ${assignedCount} პროდუქტი. ჯერ გადაიტანეთ ეს პროდუქტები სხვა კატეგორიაში, შემდეგ შეცვალეთ სახელი, რათა პროდუქტები კატალოგიდან არ გაქრეს.`);
        return;
      }
    }

    const cleanImg = editCatImage.trim();
    const updatedCategories = safeCategories.map(category => category.id === catId
      ? { ...category, ...(existing.parentId?{displayName:cleanName}:{name:cleanName}), icon: editCatIcon, image: cleanImg, img: cleanImg }
      : category
    );
    persistCategoryList(updatedCategories);
    cancelCategoryPhoto('edit');
    setEditingCatId(null);
    setEditCatName('');
    setEditCatImage('');
    logActivity(`განახლდა კატეგორია (ID: ${catId})`);
    alert('კატეგორია განახლდა. შეინახეთ მონახაზი Supabase-ში, შემდეგ კი გამოაქვეყნეთ ცვლილება.');
  };

  const handleDeleteCategory = (targetId, targetName) => {
    const target = safeCategories.find(category => category.id === targetId);
    if (!target) return;
    const idsToDelete = new Set([targetId]);
    if (!target.parentId) {
      safeCategories.filter(category => category.parentId === targetId).forEach(category => idsToDelete.add(category.id));
    }
    const namesToDelete = new Set(safeCategories.filter(category => idsToDelete.has(category.id)).map(category => category.name.trim()));
    const assignedProducts = (products || []).filter(product => namesToDelete.has(String(product.category || '').trim()));
    if (assignedProducts.length > 0) {
      alert(`კატეგორიაზე „${targetName}“ ან მის ქვეკატეგორიაზე მიბმულია ${assignedProducts.length} პროდუქტი. წაშლა დაბლოკილია, რათა პროდუქტები კატალოგიდან არ დაიკარგოს. ჯერ გადაიტანეთ პროდუქტები სხვა კატეგორიაში.`);
      return;
    }
    const childCount = idsToDelete.size - 1;
    const confirmation = childCount > 0
      ? `ნამდვილად გსურთ „${targetName}“-ისა და მისი ${childCount} ქვეკატეგორიის წაშლა? ეს ქმედება ვერ წაშლის პროდუქტებს.`
      : `ნამდვილად გსურთ კატეგორიის „${targetName}“ წაშლა?`;
    if (!window.confirm(confirmation)) return;

    persistCategoryList(safeCategories.filter(category => !idsToDelete.has(category.id)));
    logActivity(`წაიშალა კატეგორია: ${targetName}`);
  };

  // Move within sibling slots only: parentId, IDs, images and other groups remain intact.
  const moveCategoryToPosition = (categoryId, position) => {
    if (!hasSettingsPermission || storefrontDraftBusy || storefrontPublishBusy || editingCatId || categoryPhotoPendingRef.current.create || categoryPhotoPendingRef.current.edit) return;
    const current=safeCategories.find(category=>category.id===categoryId);
    if(!current||!Number.isInteger(position))return;
    const parentId=current.parentId||null;
    const indexes=safeCategories.map((category,index)=>({category,index})).filter(item=>(item.category.parentId||null)===parentId).map(item=>item.index);
    const siblings=indexes.map(index=>safeCategories[index]);
    const from=siblings.findIndex(category=>category.id===categoryId);
    if(from<0||position<0||position>=siblings.length||from===position)return;
    const [moved]=siblings.splice(from,1);
    siblings.splice(position,0,moved);
    const reordered=[...safeCategories];
    indexes.forEach((index,i)=>{reordered[index]=siblings[i];});
    persistCategoryList(reordered);
    setCategoryOrderNotice(moved.name+' — '+(position+1)+' პოზიცია. შეინახეთ მონახაზი.');
  };

  const moveCategory = (categoryId, direction) => {
    const current = safeCategories.findIndex(category => category.id === categoryId);
    if (current < 0) return;
    const parentId = safeCategories[current].parentId || null;
    const siblingIndexes = safeCategories
      .map((category, index) => ({ category, index }))
      .filter(item => (item.category.parentId || null) === parentId)
      .map(item => item.index);
    const siblingPosition = siblingIndexes.indexOf(current);
    const targetPosition = siblingPosition + direction;
    if (targetPosition < 0 || targetPosition >= siblingIndexes.length) return;

    const reordered = [...safeCategories];
    const targetIndex = siblingIndexes[targetPosition];
    [reordered[current], reordered[targetIndex]] = [reordered[targetIndex], reordered[current]];
    persistCategoryList(reordered);
  };

  const handleDeleteProduct = async (id) => {
    const requestSessionVersion = adminSessionVersion.current;
    const key = String(id);
    if (!hasProductsPermission || !isCurrentAdminSession(requestSessionVersion) || productSaveInFlight.current || productRowInFlight.current.has(key) || [...quickProductInFlight.current.keys()].some(k => k.endsWith(':' + key))) return;
    if (!window.confirm('ნამდვილად გსურთ ამ პროდუქტის წაშლა ბაზიდან?')) return;
    const operation = {};
    productRowInFlight.current.set(key, operation);
    setProductDeleteBusy(prev => new Set(prev).add(key));
    const productToDelete = (products || []).find(product => String(product.id) === String(id));
    try {
      const headers = await getSupabaseHeaders();
      if (!isCurrentAdminSession(requestSessionVersion)) return;
      const res = await fetch(SUPABASE_URL + '/rest/v1/rpc/admin_delete_product', {
        method: 'POST', headers,
        body: JSON.stringify({ p_product_id: String(id) })
      });
      if (!res.ok) throw new Error(await res.text());
      if (await res.json() !== true) throw new Error('პროდუქტი ვერ წაიშალა ან აღარ არსებობს.');
      if (!isCurrentAdminSession(requestSessionVersion)) return;
      if (String(editingProductId) === key) resetProductEditor();
      if (typeof setProducts === 'function') setProducts(prev => (prev || []).filter(p => String(p.id) !== String(id)));
      const productImages = [
        ...(Array.isArray(productToDelete?.gallery) ? productToDelete.gallery : []),
        productToDelete?.image
      ].filter(Boolean);
      const imagesCleaned = await deleteProductImages(productImages, id);
      if (!isCurrentAdminSession(requestSessionVersion)) return;
      logActivity('წაიშალა პროდუქტი ბაზიდან (ID: ' + id + ')');
      alert(imagesCleaned
        ? 'პროდუქტი წაიშალა. გამოყენებული ისტორიული ფოტოები დაცულია.'
        : 'პროდუქტი წაიშალა, მაგრამ ზოგი ფოტო Storage-დან ვერ წაიშალა. პროდუქტი აღარ ჩანს მაღაზიაში; დარჩენილი ფოტოების გასუფთავება ცალკე იქნება საჭირო.');
    } catch (error) {
      if (isCurrentAdminSession(requestSessionVersion)) alert('წაშლა ვერ დადასტურდა. გადაამოწმეთ პროდუქტის სია.');
    } finally {
      if (productRowInFlight.current.get(key) === operation) {
        productRowInFlight.current.delete(key);
        if (isCurrentAdminSession(requestSessionVersion)) setProductDeleteBusy(prev => { const next = new Set(prev); next.delete(key); return next; });
      }
    }
  };

  const handleToggleProductPublished = async (id) => {
    const requestSessionVersion = adminSessionVersion.current;
    if (!hasProductsPermission || !isCurrentAdminSession(requestSessionVersion) || productSaveInFlight.current) return;
    const product = (products || []).find(item => String(item.id) === String(id));
    if (!product) return alert('პროდუქტი ვერ მოიძებნა. განაახლეთ სია და სცადეთ თავიდან.');
    const key = String(id);
    if (productPublishBusyIds[key] || productRowInFlight.current.has(key) || [...quickProductInFlight.current.keys()].some(k => k.endsWith(':' + key))) return;
    const operation = {};
    productRowInFlight.current.set(key, operation);

    const currentPublished = product.isPublished !== false && product.is_published !== false;
    const nextPublished = !currentPublished;
    setProductPublishBusyIds(prev => ({ ...prev, [key]: true }));

    try {
      const headers = await getSupabaseHeaders();
      if (!isCurrentAdminSession(requestSessionVersion)) return;
      const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/admin_quick_update_product`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          p_product_id: key,
          p_field: 'is_published',
          p_expected_value: currentPublished,
          p_new_value: nextPublished
        })
      });
      if (!response.ok) throw new Error(await response.text());
      const savedProduct = await response.json();
      if (!isCurrentAdminSession(requestSessionVersion)) return;
      if (!savedProduct || String(savedProduct.id) !== key || savedProduct.is_published !== nextPublished) {
        throw new Error('სტატუსი ვერ დადასტურდა. შესაძლოა პროდუქტი სხვა ადმინისტრატორმა პარალელურად შეცვალა. განაახლეთ სია.');
      }

      if (typeof setProducts === 'function') {
        setProducts(prev => (prev || []).map(item => String(item.id) === key
          ? { ...item, isPublished: nextPublished, is_published: nextPublished }
          : item
        ));
      }
      logActivity((nextPublished ? 'გამოქვეყნდა' : 'დაიმალა') + ' პროდუქტი: ' + (product.name || key));
    } catch (error) {
      if (isCurrentAdminSession(requestSessionVersion)) alert('გამოქვეყნების სტატუსი ვერ დადასტურდა. გადაამოწმეთ პროდუქტის სია.');
    } finally {
      if (productRowInFlight.current.get(key) === operation) {
        productRowInFlight.current.delete(key);
        if (isCurrentAdminSession(requestSessionVersion)) setProductPublishBusyIds(prev => { const next = { ...prev }; delete next[key]; return next; });
      }
    }
  };

  const handleQuickUpdateProduct = async (id, field, value) => {
    const requestSessionVersion = adminSessionVersion.current;
    if (!hasProductsPermission || !isCurrentAdminSession(requestSessionVersion)) return;
    if (productSaveInFlight.current || productRowInFlight.current.has(String(id))) return;
    const busyKey = field + ':' + String(id);
    if (quickProductInFlight.current.get(busyKey) === requestSessionVersion) return;
    const current = (products || []).find(p => String(p.id) === String(id));
    if (!current) return alert('პროდუქტი ვერ მოიძებნა. განაახლეთ გვერდი და სცადეთ თავიდან.');
    if (field === 'stock' && Array.isArray(current.variants) && current.variants.length > 0) {
      return alert('ამ პროდუქტს აქვს ზომის/ფერის ან ინდივიდუალური ვარიანტები. მარაგი შეცვალეთ პროდუქტის რედაქტირების ფანჯარაში თითოეული ვარიანტისთვის.');
    }
    const columnByField = { priceGEL: 'price_gel', purchaseCost: 'purchase_cost', stock: 'stock' };
    const column = columnByField[field];
    if (!column) return;
    const val = String(value ?? '').trim() === '' ? NaN : Number(value);
    if (!Number.isFinite(val) || val < 0 || val > 1000000000) return alert('შეიყვანეთ სწორი რიცხვი 0-დან 1,000,000,000-მდე.');
    if ((field === 'priceGEL' || field === 'purchaseCost') && !/^\d+(?:\.\d{1,2})?$/.test(String(value).trim())) return alert('ფასი და თვითღირებულება მაქსიმუმ 2 ათწილადი ნიშნით უნდა შეიყვანოთ.');
    if (field === 'stock' && (!Number.isSafeInteger(val) || val > 1000000)) return alert('მარაგი უნდა იყოს მთელი რიცხვი 0-დან 1,000,000-მდე.');
    const currentOldPrice = Number(current.oldPriceGEL ?? current.old_price_gel ?? 0);
    if (field === 'priceGEL' && currentOldPrice > 0 && currentOldPrice <= val) return alert('ჯერ გაასუფთავეთ ან გაზარდეთ ძველი ფასი, შემდეგ შეცვალეთ მიმდინარე ფასი.');
    const activeFlashSaleEnd = Date.parse(current.flashSaleEndsAt ?? current.flash_sale_ends_at ?? '');
    if (field === 'priceGEL' && Number.isFinite(activeFlashSaleEnd) && activeFlashSaleEnd > Date.now()) {
      return alert('პროდუქტზე მოქმედებს ფლეშ-აქცია. ფასის სწრაფი შეცვლა შესაძლებელი იქნება აქციის დასრულების შემდეგ, რათა ავტომატურმა აღდგენამ ახალი ფასი არ გადაფაროს.');
    }
    const currentValue = current[column] ?? current[field] ?? null;
    quickProductInFlight.current.set(busyKey, requestSessionVersion);
    setQuickProductBusy(prev => new Set(prev).add(busyKey));
    setQuickProductNotice(null);
    try {
      const headers = await getSupabaseHeaders();
      if (!isCurrentAdminSession(requestSessionVersion)) return;
      const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/admin_quick_update_product`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          p_product_id: String(id),
          p_field: column,
          p_expected_value: currentValue,
          p_new_value: val
        })
      });
      if (!isCurrentAdminSession(requestSessionVersion)) return;
      if (!response.ok) throw new Error('განახლება ვერ დადასტურდა.');
      const savedProduct = await response.json();
      if (!isCurrentAdminSession(requestSessionVersion)) return;
      if (!savedProduct || String(savedProduct.id) !== String(id) || savedProduct[column] == null) {
        throw new Error('მონაცემი პარალელურად შეიცვალა ან სერვერმა განახლებული პროდუქტი ვერ დაადასტურა. განაახლეთ სია.');
      }
      const savedValue = Number(savedProduct[column]);
      if (!Number.isFinite(savedValue) || savedValue !== val || savedValue < 0 || (field === 'stock' && !Number.isInteger(savedValue))) {
        throw new Error('სერვერმა არასწორი მნიშვნელობა დააბრუნა. განაახლეთ პროდუქტის სია.');
      }
      if (typeof setProducts === 'function') {
        setProducts(prev => (prev || []).map(p => {
          if (String(p.id) !== String(id)) return p;
          if (field === 'priceGEL') return { ...p, priceGEL: savedValue, price_gel: savedValue };
          if (field === 'purchaseCost') return { ...p, purchaseCost: savedValue, purchase_cost: savedValue };
          return { ...p, stock: savedValue };
        }));
      }
      if (field === 'stock') setStockDrafts(prev => { const next = { ...prev }; delete next[String(id)]; return next; });
      setQuickProductDrafts(prev => { const next = { ...prev }; delete next[field + ':' + String(id)]; return next; });
      setQuickProductNotice({ id: String(id), type: 'success', text: 'ცვლილება შენახულია.' });
    } catch (error) {
      if (isCurrentAdminSession(requestSessionVersion)) setQuickProductNotice({ id: String(id), type: 'error', text: 'შენახვა ვერ დადასტურდა. გადაამოწმეთ მონაცემი და სცადეთ თავიდან.' });
    } finally {
      if (quickProductInFlight.current.get(busyKey) === requestSessionVersion) {
        quickProductInFlight.current.delete(busyKey);
        if (isCurrentAdminSession(requestSessionVersion)) setQuickProductBusy(prev => { const next = new Set(prev); next.delete(busyKey); return next; });
      }
    }
  };

  const handleImageChange = async (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    const requestSessionVersion = adminSessionVersion.current;
    if (!hasProductsPermission || !isCurrentAdminSession(requestSessionVersion) || files.length === 0 || productImageBatchRef.current) return;

    const currentCount = (selectedImages || []).length;
    if (currentCount + files.length > MAX_PRODUCT_GALLERY_IMAGES) {
      alert(`პროდუქტის გალერეაში მაქსიმუმ ${MAX_PRODUCT_GALLERY_IMAGES} ფოტოს დამატებაა შესაძლებელი.`);
      return;
    }

    const batch={};
    productImageBatchRef.current=batch;
    setProductImagesBusy(true);
    const isCurrent=()=>productImageBatchRef.current===batch && isCurrentAdminSession(requestSessionVersion);
    try {
      await Promise.all(files.map(file => validateImageFile(file, MAX_PRODUCT_IMAGE_BYTES)));
      const base64Images=[];
      for(const file of files){
        if(!isCurrent())return;
        const optimized=await optimizeProductImage(file);
        if(!isCurrent())return;
        const result=await readImageDataUrl(optimized);
        if(!isCurrent())return;
        if(!isValidImageDataUrl(result,MAX_PRODUCT_IMAGE_BYTES))throw Error('ფოტოს შიგთავსის შემოწმება ვერ მოხერხდა.');
        base64Images.push(result);
      }
      if(isCurrent())setSelectedImages(prev => [...(prev || []), ...base64Images].slice(0,MAX_PRODUCT_GALLERY_IMAGES));
    } catch (error) {
      if(isCurrent())alert(error.message || 'ფოტოს დამუშავება ვერ მოხერხდა.');
    }finally{
      if(isCurrent()){productImageBatchRef.current=null;setProductImagesBusy(false);}
    }
  };

  const handleRemoveGalleryPhoto = (idx) => {
    if (!hasProductsPermission || !isCurrentAdminSession(adminSessionVersion.current) || productImageBatchRef.current || productSaveInFlight.current || !Number.isInteger(idx) || idx < 0 || idx >= selectedImages.length) return;
    if (editingProductId && selectedImages.length === 1 && !window.confirm('ეს პროდუქტის ბოლო ფოტოა. ნამდვილად გსურთ მისი მოცილება? ცვლილება მხოლოდ შენახვის შემდეგ აისახება.')) return;
    setSelectedImages(prev => prev.filter((_, i) => i !== idx));
    setGalleryPreviewIndex(index=>galleryRemovedIndex(index,idx,selectedImages.length));
    setGalleryPhotoBackup(backup=>!backup||backup.index===idx?null:{...backup,index:backup.index>idx?backup.index-1:backup.index});
  };

  const canChangeGallery = () => hasProductsPermission && isCurrentAdminSession(adminSessionVersion.current) && !productImageBatchRef.current && !productSaveInFlight.current;
  const handleMoveGalleryPhoto = (from,to) => {
    if(!canChangeGallery()||from===to||!Number.isInteger(from)||!Number.isInteger(to)||from<0||to<0||from>=selectedImages.length||to>=selectedImages.length)return;
    setSelectedImages(prev=>galleryMovePhoto(prev,from,to));
    setGalleryPreviewIndex(to);
    setGalleryPhotoBackup(backup=>backup?{...backup,index:galleryMovedIndex(backup.index,from,to)}:null);
  };
  const handleGalleryPhotoCopy = (index,source,result) => {
    if(!canChangeGallery()||selectedImages[index]!==source||typeof source!=='string'||!/^data:image\/(jpeg|png|webp);base64,/i.test(source)||typeof result!=='string'||!result.startsWith('data:image/webp;base64,')||!isValidImageDataUrl(result,MAX_PRODUCT_IMAGE_BYTES))return;
    if(source===result)return;
    setSelectedImages(prev=>galleryReplacePhoto(prev,index,source,result));
    setGalleryPhotoBackup({index,before:source,after:result});
  };
  const handleUndoGalleryPhoto = () => {
    const backup=galleryPhotoBackup;
    if(!canChangeGallery()||!backup||selectedImages[backup.index]!==backup.after)return;
    setSelectedImages(prev=>galleryReplacePhoto(prev,backup.index,backup.after,backup.before));
    setGalleryPhotoBackup(null);
  };

  const handleEditProduct = (p) => {
    if (!hasProductsPermission || !isCurrentAdminSession(adminSessionVersion.current) || productSaveInFlight.current || productRowInFlight.current.size || [...quickProductInFlight.current.keys()].some(k => k.endsWith(':' + String(p.id)))) return;
    setProductSaveNotice(null);
    setNewVarName(''); setNewVarPrice(''); setNewVarStock('');
    invalidateProductImageBatch();
    const savedSizes = Array.isArray(p.availableSizes)
      ? p.availableSizes
      : Array.isArray(p.available_sizes) ? p.available_sizes : [];
    const savedColors = Array.isArray(p.availableColors)
      ? p.availableColors
      : Array.isArray(p.available_colors) ? p.available_colors : [];
    setSimilarProductSource('');
    setEditingProductId(String(p.id));
    setProductOptionDrafts({
      availableSizes: savedSizes.join(', '),
      availableColors: savedColors.join(', ')
    });
    setProductForm({
      ...productFormInitial, name: p.name || '', category: p.category || productFormInitial.category,
      priceGEL: String(p.priceGEL ?? p.price_gel ?? ''), oldPriceGEL: String(p.oldPriceGEL ?? p.old_price_gel ?? ''),
      purchaseCost: String(p.purchaseCost ?? p.purchase_cost ?? ''), stock: String(p.stock ?? 0),
      vendor: p.vendor || '', description: p.description || '', tags: Array.isArray(p.tags) ? p.tags.join(', ') : '',
      material: p.material || '', durability: p.durability || '', brand: p.brand || '',
      model: p.model || '', cpu: p.cpu || '', ram: p.ram || '', storage: p.storage || '',
      gpu: p.gpu || '', screenSize: p.screenSize || p.screen_size || '', os: p.os || '',
      availableSizes: savedSizes,
      availableColors: savedColors,
      isFeatured: Boolean(p.isFeatured ?? p.is_featured)
    });
    setSelectedImages(p.gallery?.length ? p.gallery : (p.image ? [p.image] : []));
    const savedVariants = Array.isArray(p.variants) ? p.variants : [];
    const savedSizeColorVariants = savedVariants.filter(variant => variant?.variantType === 'size_color');
    setInitialSizeColorStock(savedSizeColorVariants.map(variant => ({
      id: String(variant.id),
      stock: Number(variant.stock)
    })));
    const savedCustomVariants = savedVariants.filter(variant => variant?.variantType !== 'size_color');
    setInitialCustomVariantStock(savedCustomVariants.map(variant => ({
      id: String(variant.id),
      stock: Number(variant.stock)
    })));
    setProductVariants(savedCustomVariants);
    setSizeColorStock(savedSizeColorVariants);
    document.getElementById('geostore-product-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCreateSimilarProduct = (source) => {
    if(!hasProductsPermission || !isCurrentAdminSession(adminSessionVersion.current) || productSaveInFlight.current || productImageBatchRef.current || productRowInFlight.current.size || quickProductInFlight.current.size) return;
    if(!safeCategories.some(category=>category.name===source.category))return alert('წყაროს კატეგორია აღარ არის ხელმისაწვდომი. ჯერ გაასწორეთ კატეგორია.');
    const draft=buildSimilarProductDraft(source,createAdminId,supportsSizeColorInventoryCategory(source.category));
    if(!draft.ok)return alert('წყაროს მახასიათებლების უსაფრთხოდ გადატანა ვერ მოხერხდა. გადაამოწმეთ ზომები, ფერები და ვარიანტები.');
    if(!window.confirm('შეიქმნას მსგავსი პროდუქტის ახალი მონახაზი? მიმდინარე რედაქტორის მონახაზი შეიცვლება. ფოტოები, ფასები, მარაგი და აქციები არ გადმოვა; ინდივიდუალური ვარიანტების ფასები იქნება 0 და უნდა გადაამოწმოთ.'))return;
    invalidateProductImageBatch();
    setProductSaveNotice(null);
    setEditingProductId(null);
    setSimilarProductSource(String(source.name||'პროდუქტი'));
    setNewVarName('');setNewVarPrice('');setNewVarStock('');
    setProductForm({...productFormInitial,...draft.form});
    setProductOptionDrafts({availableSizes:draft.form.availableSizes.join(', '),availableColors:draft.form.availableColors.join(', ')});
    setSelectedImages([]);
    setInitialSizeColorStock([]);
    setInitialCustomVariantStock([]);
    setSizeColorStock(draft.sizeColorStock);
    setProductVariants(draft.customVariants);
    const form=document.getElementById('geostore-product-form');
    form?.scrollIntoView({block:'start',behavior:'auto'});
    form?.focus({preventScroll:true});
  };

  const resetProductEditor = () => {
    setNewVarName(''); setNewVarPrice(''); setNewVarStock('');
    invalidateProductImageBatch();
    setEditingProductId(null);
    setSimilarProductSource('');
    setProductForm(productFormInitial);
    setProductOptionDrafts({
      availableSizes: productFormInitial.availableSizes.join(', '),
      availableColors: productFormInitial.availableColors.join(', ')
    });
    setSelectedImages([]);
    setProductVariants([]);
    setInitialCustomVariantStock([]);
    setInitialSizeColorStock([]);
    setSizeColorStock(buildSizeColorStockVariants(productFormInitial.availableSizes, productFormInitial.availableColors, [], 0));
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    const requestSessionVersion = adminSessionVersion.current;
    if (!hasProductsPermission || !isCurrentAdminSession(requestSessionVersion) || productSaveInFlight.current) return;
    if (productRowInFlight.current.size || quickProductInFlight.current.size) return alert('დაელოდეთ კატალოგის მიმდინარე ცვლილებების დასრულებას.');
    if(productImageBatchRef.current)return alert('დაელოდეთ ფოტოების დამუშავების დასრულებას.');
    if(similarProductSource && !editingProductId && productForm.stock === '' && sizeColorStock.length === 0) return alert('მსგავსი პროდუქტის მარაგი მიუთითეთ პირდაპირ — 0 დასაშვებია.');
    const productName = String(productForm.name || '').trim();
    if (!productName || productForm.priceGEL === '') return alert('შეავსეთ პროდუქტის სახელი და ფასი.');
    if (productName.length > 160) return alert('პროდუქტის სახელი მაქსიმუმ 160 სიმბოლოს უნდა შეიცავდეს.');
    if (!String(productForm.category || '').trim() || String(productForm.category).trim().length > 80) return alert('აირჩიეთ სწორი კატეგორია (მაქსიმუმ 80 სიმბოლო).');
    const priceValue = Number(productForm.priceGEL);
    if (!Number.isFinite(priceValue) || String(productForm.priceGEL).trim() === '' || priceValue < 0 || priceValue > 1000000000 || !/^\d+(?:\.\d{1,2})?$/.test(String(productForm.priceGEL).trim())) return alert('ფასი უნდა იყოს 0-დან 1,000,000,000-მდე და მაქსიმუმ 2 ათწილადი ნიშნით.');
    const purchaseCost = productForm.purchaseCost === '' ? 0 : Number(productForm.purchaseCost);
    if (!Number.isFinite(purchaseCost) || purchaseCost < 0 || purchaseCost > 1000000000 || (productForm.purchaseCost !== '' && !/^\d+(?:\.\d{1,2})?$/.test(String(productForm.purchaseCost).trim()))) return alert('თვითღირებულება უნდა იყოს 0-დან 1,000,000,000-მდე და მაქსიმუმ 2 ათწილადი ნიშნით.');
    if (String(productForm.description || '').length > 5000) return alert('აღწერა მაქსიმუმ 5000 სიმბოლოს უნდა შეიცავდეს.');
    if (String(productForm.tags || '').length > 1000) return alert('ტეგების ველი ზედმეტად გრძელია.');
    const normalizeProductOptions = (value, label) => {
      if (!Array.isArray(value)) {
        alert(`${label}: მონაცემები არასწორ ფორმატშია.`);
        return null;
      }
      const options = value.map(item => String(item ?? '').trim()).filter(Boolean);
      if (options.length > 30 || options.some(item => item.length > 40)) {
        alert(`${label}: დასაშვებია მაქსიმუმ 30 ჩანაწერი, თითოეული არაუმეტეს 40 სიმბოლოსი.`);
        return null;
      }
      const normalized = options.map(item => item.toLocaleLowerCase());
      if (new Set(normalized).size !== normalized.length) {
        alert(`${label}: ერთი და იგივე მნიშვნელობა ორჯერ არ უნდა იყოს მითითებული.`);
        return null;
      }
      return options;
    };
    const parseProductOptionDraft = value => String(value ?? '').split(',').map(item => item.trim()).filter(Boolean);
    const availableSizes = normalizeProductOptions(parseProductOptionDraft(productOptionDrafts.availableSizes), 'ზომები');
    if (availableSizes === null) return;
    const availableColors = normalizeProductOptions(parseProductOptionDraft(productOptionDrafts.availableColors), 'ფერები');
    if (availableColors === null) return;
    if (sizeColorStock.length > 0 && (countAdminVariantPairs(availableSizes, availableColors) > 50 || hasRemovedStockedPair(sizeColorStock, availableSizes, availableColors))) {
      return alert('გადაამოწმეთ კომბინაციების რაოდენობა და მოსაშორებელი კომბინაციების მარაგი.');
    }
    const effectiveSizeColorStock = sizeColorStock.length > 0
      ? buildSizeColorStockVariants(availableSizes, availableColors, sizeColorStock, priceValue)
      : [];
    if (sizeColorStock.length > 0 && effectiveSizeColorStock.length === 0) {
      return alert('ზომებისა და ფერების მარაგის ცხრილში მინიმუმ ერთი ზომა ან ფერი უნდა დარჩეს.');
    }
    const originalPrice = productForm.oldPriceGEL === '' ? 0 : Number(productForm.oldPriceGEL);
    if (!Number.isFinite(originalPrice) || originalPrice < 0 || originalPrice > 1000000000 || (productForm.oldPriceGEL !== '' && !/^\d+(?:\.\d{1,2})?$/.test(String(productForm.oldPriceGEL).trim()))) return alert('ძველი ფასი უნდა იყოს 0-დან 1,000,000,000-მდე და მაქსიმუმ 2 ათწილადი ნიშნით.');
    if (originalPrice > 0 && originalPrice <= priceValue) return alert('ძველი ფასი მიმდინარე ფასზე მეტი უნდა იყოს. თუ ფასდაკლება არ მოქმედებს, ძველი ფასი გაასუფთავეთ.');
    const editingProductForPriceGuard = editingProductId
      ? (products || []).find(product => String(product.id) === String(editingProductId))
      : null;
    const activeFlashSaleEnd = Date.parse(
      editingProductForPriceGuard?.flashSaleEndsAt ??
      editingProductForPriceGuard?.flash_sale_ends_at ??
      ''
    );
    if (
      editingProductForPriceGuard &&
      Number.isFinite(activeFlashSaleEnd) &&
      activeFlashSaleEnd > Date.now() &&
      (
        priceValue !== Number(editingProductForPriceGuard.priceGEL ?? editingProductForPriceGuard.price_gel) ||
        originalPrice !== Number(editingProductForPriceGuard.oldPriceGEL ?? editingProductForPriceGuard.old_price_gel ?? 0)
      )
    ) {
      return alert('პროდუქტზე მოქმედებს ფლეშ-აქცია. მიმდინარე ან ძველი ფასის შეცვლა შესაძლებელი იქნება აქციის დასრულების შემდეგ, რათა ავტომატურმა აღდგენამ ახალი ფასი არ გადაფაროს.');
    }
    if (productForm.stock !== '' && (!/^\d+$/.test(String(productForm.stock).trim()) || !Number.isSafeInteger(Number(productForm.stock)) || Number(productForm.stock) > 1000000)) return alert('მარაგი უნდა იყოს მთელი რიცხვი 0-დან 1,000,000-მდე.');

    const tagsArray = productForm.tags ? productForm.tags.split(',').map(t => t.trim()).filter(Boolean) : [];
    if (tagsArray.length > 30 || tagsArray.some(tag => tag.length > 40) ||
        new Set(tagsArray.map(tag => tag.toLocaleLowerCase())).size !== tagsArray.length) {
      return alert('ტეგები უნდა იყოს უნიკალური: მაქსიმუმ 30 ტეგი, თითოეული არაუმეტეს 40 სიმბოლოსი.');
    }
    const isSizeColorInventoryCategory = supportsSizeColorInventoryCategory(productForm.category);
    if (sizeColorStock.length > 0 && !isSizeColorInventoryCategory) {
      return alert('ზომებისა და ფერების მარაგი გამოიყენება მხოლოდ ტანსაცმლისა და ფეხსაცმლის კატეგორიებისთვის.');
    }
    if (sizeColorStock.length > 0 && productVariants.length > 0) {
      return alert('ერთი პროდუქტი გამოიყენებს ან ზომა/ფერის მარაგის მატრიცას, ან ინდივიდუალურ ვარიანტებს — ორივეს ერთად არა.');
    }
    const normalizedSizeColorStock = effectiveSizeColorStock.map(variant => ({
      ...variant,
      priceGEL: priceValue,
      stock: Number(variant.stock)
    }));
    const initialStockByVariantId = new Map(initialSizeColorStock.map(variant => [
      String(variant.id),
      Number(variant.stock)
    ]));
    const changedSizeColorStocks = normalizedSizeColorStock
      .filter(variant => {
        const initialStock = initialStockByVariantId.get(String(variant.id));
        return initialStock === undefined
          ? Number(variant.stock) > 0
          : initialStock !== Number(variant.stock);
      })
      .map(variant => ({ id: variant.id, stock: Number(variant.stock) }));
    const initialCustomStockByVariantId = new Map(initialCustomVariantStock.map(variant => [
      String(variant.id), Number(variant.stock)
    ]));
    const changedCustomVariantStocks = productVariants
      .filter(variant => {
        const initialStock = initialCustomStockByVariantId.get(String(variant.id));
        return initialStock === undefined || initialStock !== Number(variant.stock);
      })
      .map(variant => ({ id: String(variant.id), stock: Number(variant.stock) }));
    const sizeColorValidation = validateSizeColorInventoryVariants(normalizedSizeColorStock, availableSizes, availableColors);
    if (!sizeColorValidation.valid) {
      const sizeColorErrors = {
        count: 'ზომისა და ფერის მარაგის კომბინაციები მაქსიმუმ 50 უნდა იყოს.',
        coverage: 'მარაგის ცხრილში ყველა ზომისა და ფერის კომბინაცია უნდა იყოს მითითებული. გადაამოწმეთ ზომები და ფერები.',
        shape: 'ზომისა და ფერის მარაგის ჩანაწერი არასწორია.',
        identity: 'თითოეულ კომბინაციას უნდა ჰქონდეს უნიკალური ID და სახელი.',
        combination: 'ზომისა და ფერის კომბინაცია დუბლირებულია ან აღარ არის ხელმისაწვდომი.',
        price: 'კომბინაციის ფასი არასწორია.',
        stock: 'თითოეული კომბინაციის მარაგი უნდა იყოს მთელი რიცხვი 0-დან 1,000,000-მდე.'
      };
      return alert(sizeColorErrors[sizeColorValidation.reason] || 'ზომისა და ფერის მარაგის შემოწმება ვერ მოხერხდა.');
    }
    if(similarProductSource && !editingProductId && productVariants.some(variant=>variant.priceGEL===''||Number(variant.priceGEL)<=0))return alert('მსგავსი პროდუქტის თითოეულ ინდივიდუალურ ვარიანტს მიუთითეთ დადებითი ფასი ან წაშალეთ არასაჭირო ვარიანტი.');
    const variantsValidation = validateProductVariants([...productVariants, ...normalizedSizeColorStock]);
    if (!variantsValidation.valid) {
      const variantErrors = {
        count: 'ერთ პროდუქტზე მაქსიმუმ 50 ვარიანტია დაშვებული.',
        shape: 'პროდუქტის ვარიანტის მონაცემები არასწორია.',
        identity: 'თითოეულ ვარიანტს უნდა ჰქონდეს უნიკალური ID და სახელი (მაქსიმუმ 80 სიმბოლო).',
        price: 'ვარიანტის ფასი არასწორია.',
        stock: 'ვარიანტის მარაგი უნდა იყოს მთელი რიცხვი 0-დან 1,000,000-მდე.'
      };
      return alert(variantErrors[variantsValidation.reason] || 'პროდუქტის ვარიანტების შემოწმება ვერ მოხერხდა.');
    }
    const prodId = editingProductId || createAdminId('prod');
    if (!prodId) return alert(secureIdError);
    const newProductSku = editingProductId
      ? ((products || []).find(p => String(p.id) === String(editingProductId))?.sku || null)
      : createAdminId('GEO');
    if (!editingProductId && !newProductSku) return alert(secureIdError);
    let galleryImages = [];
    let newlyUploadedImages = [];
    let newProdPayload;
    // Once the catalogue row is committed, uploaded photos may already be live references.
    // Never roll them back if a later variant-stock step fails.
    let productSaveCommitted = false;
    let productSaveDispatched = false;
    const operation = {};
    productSaveInFlight.current = operation;
    setProductSaveBusy(true);
    setProductSaveNotice(null);
    const currentSession = () => isCurrentAdminSession(requestSessionVersion) && productSaveInFlight.current === operation;

    try {
      const sourceImages = selectedImages.length > 0 ? selectedImages : [];
      if (sourceImages.length === 0 && !editingProductId) {
        throw new Error('ახალი პროდუქტის შესანახად ატვირთეთ მინიმუმ ერთი ფოტო.');
      }
      if (sourceImages.length > MAX_PRODUCT_GALLERY_IMAGES) {
        throw new Error(`პროდუქტის გალერეაში მაქსიმუმ ${MAX_PRODUCT_GALLERY_IMAGES} ფოტოა დაშვებული.`);
      }
      newlyUploadedImages = [];
      for (let index = 0; index < sourceImages.length; index += 1) {
        if (!currentSession()) return;
        const sourceImage = sourceImages[index];
        const uploadedImage = await uploadProductImage(sourceImage, prodId, index);
        galleryImages.push(uploadedImage);
        if (String(sourceImage || '').startsWith('data:')) newlyUploadedImages.push(uploadedImage);
        if (!currentSession()) return;
      }
      const mainImage = galleryImages[0] || null;
      newProdPayload = {
      id: prodId,
      sku: newProductSku,
      name: productName,
      category: String(productForm.category).trim(),
      vendor: productForm.vendor || 'GEOSTORE ოფიციალური',
      price_gel: priceValue,
      old_price_gel: originalPrice > 0 ? originalPrice : null,
      purchase_cost: purchaseCost,
      stock: normalizedSizeColorStock.length > 0
        ? normalizedSizeColorStock.reduce((total, variant) => total + variant.stock, 0)
        : (productForm.stock === '' ? 1 : Number(productForm.stock)),
      image: mainImage,
      gallery: galleryImages,
      tags: tagsArray,
      description: productForm.description || '',
      available_sizes: availableSizes,
      available_colors: availableColors,
      variants: [...productVariants.map(variant=>({...variant,priceGEL:Number(variant.priceGEL)})), ...normalizedSizeColorStock],
      material: productForm.material || '',
      durability: productForm.durability || '',
      brand: productForm.brand || 'GEOSTORE',
      model: productForm.model || '',
      cpu: productForm.cpu || '',
      ram: productForm.ram || '',
      storage: productForm.storage || '',
      gpu: productForm.gpu || '',
      screen_size: productForm.screenSize || '',
      os: productForm.os || '',
      is_featured: productForm.isFeatured || false
    };

      let savedProductRow = null;
      let savedVariantStockResult = null;
      let savedCustomVariantStockResult = null;
      if (editingProductId) {
        // Route all edits through the protected RPC. Direct authenticated table
        // UPDATE is intentionally revoked by the staff-permission migration.
        const updatePayload = { ...newProdPayload };
        delete updatePayload.stock;
        const headers = await getSupabaseHeaders();
        if (!currentSession()) return;
        productSaveDispatched = true;
        const updateResponse = await fetch(`${SUPABASE_URL}/rest/v1/rpc/admin_update_product_with_stock`, {
          method: 'POST',
          headers,
          body: JSON.stringify({
            p_product: updatePayload,
            p_size_color_stocks: changedSizeColorStocks,
            p_custom_variant_stocks: changedCustomVariantStocks
          })
        });
        if (!updateResponse.ok) throw new Error(await updateResponse.text());
        productSaveCommitted = true;
        const updateResult = await updateResponse.json();
        if (!currentSession()) return;
        savedProductRow = updateResult?.product || null;
        savedVariantStockResult = updateResult?.stock?.size_color ?? null;
        savedCustomVariantStockResult = updateResult?.stock?.custom ?? null;
        if (!savedProductRow || typeof savedProductRow !== 'object' || String(savedProductRow.id ?? '') !== String(prodId)) {
          throw new Error('სერვერმა განახლებული პროდუქტის დადასტურებული ჩანაწერი ვერ დააბრუნა. განაახლეთ სია და გადაამოწმეთ პროდუქტი.');
        }
      } else {
        const headers = await getSupabaseHeaders();
        if (!currentSession()) return;
        productSaveDispatched = true;
        const createResponse = await fetch(SUPABASE_URL + '/rest/v1/rpc/admin_save_product', {
          method: 'POST', headers, body: JSON.stringify({ p_product: newProdPayload })
        });
        if (!createResponse.ok) throw new Error(await createResponse.text());
        productSaveCommitted = true;
        const createdResult = await createResponse.json();
        if (!currentSession()) return;
        savedProductRow = Array.isArray(createdResult) ? createdResult[0] : createdResult;
        if (
          !savedProductRow ||
          typeof savedProductRow !== 'object' ||
          String(savedProductRow.id ?? '') !== String(prodId) ||
          !savedProductRow.created_at
        ) {
          throw new Error('სერვერმა შექმნილი პროდუქტის დადასტურებული ჩანაწერი ვერ დააბრუნა. განაახლეთ სია და გადაამოწმეთ პროდუქტი.');
        }
      }
      if (editingProductId && changedSizeColorStocks.length > 0 && (
        !savedVariantStockResult ||
        Number(savedVariantStockResult.updated) !== changedSizeColorStocks.length ||
        Number(savedVariantStockResult.stock) < 0 ||
        !Number.isSafeInteger(Number(savedVariantStockResult.stock))
      )) {
        throw new Error('ზომებისა და ფერების მარაგის ყველა ცვლილება ვერ დადასტურდა. განაახლეთ პროდუქტის სია.');
      }
      if (editingProductId && changedCustomVariantStocks.length > 0 && (
        !savedCustomVariantStockResult ||
        Number(savedCustomVariantStockResult.updated) !== changedCustomVariantStocks.length ||
        Number(savedCustomVariantStockResult.stock) < 0 ||
        !Number.isSafeInteger(Number(savedCustomVariantStockResult.stock))
      )) {
        throw new Error('ინდივიდუალური ვარიანტების მარაგის ყველა ცვლილება ვერ დადასტურდა. განაახლეთ პროდუქტის სია.');
      }

      const existingProduct = (products || []).find(p => String(p.id) === String(prodId));
      let imageCleanupWarning = false;
      if (editingProductId && existingProduct) {
        const previousImages = [...new Set([
          ...(Array.isArray(existingProduct.gallery) ? existingProduct.gallery : []),
          existingProduct.image
        ].filter(Boolean))];
        const removedImages = previousImages.filter(url => !galleryImages.includes(url));
        if (removedImages.length > 0) {
          imageCleanupWarning = !(await deleteProductImages(removedImages, prodId));
          if (!currentSession()) return;
        }
      }
      const savedVariants = Array.isArray(savedProductRow?.variants) ? savedProductRow.variants : newProdPayload.variants;
      // Keep the database's latest stock for untouched variants. The editor may
      // have been open while checkout deducted stock, so only overlay quantities
      // that the admin explicitly changed and the stock RPC confirmed.
      const explicitlyChangedStockById = new Map([
        ...changedSizeColorStocks,
        ...changedCustomVariantStocks
      ].map(variant => [String(variant.id), Number(variant.stock)]));
      const localVariants = savedVariants.map(variant => {
        const changedStock = explicitlyChangedStockById.get(String(variant.id));
        return changedStock === undefined ? variant : { ...variant, stock: changedStock };
      });
      const localSizeColorStock = localVariants.filter(variant => variant?.variantType === 'size_color');
      const localProdObject = {
        id: prodId, createdAt: resolveProductCreatedAt({ isEditing: Boolean(editingProductId), savedRow: savedProductRow, existingProduct }),
        sku: newProdPayload.sku, name: newProdPayload.name, category: newProdPayload.category,
        vendor: newProdPayload.vendor, priceGEL: newProdPayload.price_gel,
        oldPriceGEL: newProdPayload.old_price_gel, purchaseCost: savedProductRow?.purchase_cost ?? existingProduct?.purchaseCost ?? null,
        stock: localVariants.length > 0
          ? localVariants.reduce((total, variant) => total + (Number(variant.stock) || 0), 0)
          : (editingProductId ? Number(savedProductRow?.stock ?? 0) : newProdPayload.stock),
        image: newProdPayload.image, gallery: galleryImages, tags: tagsArray,
        description: newProdPayload.description, availableSizes: newProdPayload.available_sizes,
        availableColors: newProdPayload.available_colors,
        variants: localVariants,
        material: newProdPayload.material, durability: newProdPayload.durability,
        brand: newProdPayload.brand, isFeatured: newProdPayload.is_featured,
        isPublished: existingProduct ? (existingProduct.isPublished ?? existingProduct.is_published ?? true) !== false : true,
        model: newProdPayload.model, cpu: newProdPayload.cpu, ram: newProdPayload.ram,
        storage: newProdPayload.storage, gpu: newProdPayload.gpu,
        screenSize: newProdPayload.screen_size, os: newProdPayload.os
      };
      if (typeof setProducts === 'function') {
        setProducts(prev => editingProductId ? (prev || []).map(p => String(p.id) === String(editingProductId) ? localProdObject : p) : [localProdObject, ...(prev || [])]);
      }
      const wasEditing = Boolean(editingProductId);
      resetProductEditor();
      setProductSaveNotice({ type: 'success', text: wasEditing ? 'პროდუქტი განახლდა.' : 'პროდუქტი დაემატა.' });
      logActivity((wasEditing ? 'განახლდა' : 'დაემატა') + ' პროდუქტი: ' + newProdPayload.name);
      alert(imageCleanupWarning
        ? (wasEditing
          ? 'პროდუქტი განახლდა და მარაგი შენარჩუნებულია, მაგრამ ძველი ფოტოების ნაწილი Storage-დან ვერ წაიშალა.'
          : 'პროდუქტი დაემატა, მაგრამ ძველი ფოტოების ნაწილი Storage-დან ვერ წაიშალა.')
        : (wasEditing ? 'პროდუქტი სრულად განახლდა! მარაგი შენარჩუნებულია.' : 'პროდუქტი წარმატებით დაემატა!'));
    } catch (error) {
      if (!currentSession()) return;
      // A lost RPC response can be ambiguous. Preserve uploaded images after dispatch.
      if (!productSaveCommitted && !productSaveDispatched && newlyUploadedImages.length > 0) {
        await deleteProductImages(newlyUploadedImages, prodId);
      }
      if (currentSession()) setProductSaveNotice({ type: 'error', text: productSaveDispatched ? 'შენახვის შედეგი ვერ დადასტურდა. ხელახლა შენახვამდე გადაამოწმეთ პროდუქტის სია.' : (error.message || 'პროდუქტის ან ფოტოს შენახვა ვერ მოხერხდა.') });
    } finally {
      if (productSaveInFlight.current === operation) {
        productSaveInFlight.current = null;
        if (isCurrentAdminSession(requestSessionVersion)) setProductSaveBusy(false);
      }
    }
  };

  const handleExportProducts = () => {
    if (!products || products.length === 0) {
      alert('ექსპორტისთვის პროდუქტები არ არის.');
      return;
    }

    exportCsv(
      `geostore_products_${Date.now()}.csv`,
      ['ID', 'SKU', 'Name', 'Category', 'Price (GEL)', 'Stock', 'Vendor'],
      products.map(p => [
        p.id,
        p.sku || 'N/A',
        p.name,
        p.category,
        p.priceGEL,
        p.stock ?? 0,
        p.vendor || 'GEOSTORE'
      ])
    );
    logActivity('გადმოიწერა პროდუქტების CSV ექსპორტი');
  };

  const handleApplyFlashSale = async (e) => {
    e.preventDefault();

    const percent = Number(flashSaleForm.discountPercent);
    const category = typeof flashSaleForm.category === 'string' ? flashSaleForm.category.trim() : '';
    const durationHours = Number(flashSaleForm.durationHours);
    const allowedDurations = FLASH_SALE_HOURS;

    if (flashSalePlannedStart) {
      alert('მომავალი თარიღი მხოლოდ წინასწარი დაგეგმვისთვისაა. გასაშვებად გაასუფთავეთ თარიღი და დაადასტურეთ დაუყოვნებელი აქტივაცია.');
      return;
    }

    if (!Number.isFinite(percent) || percent <= 0 || percent >= 100 || !/^\d+(?:\.\d{1,2})?$/.test(String(flashSaleForm.discountPercent).trim())) {
      alert('ფასდაკლება უნდა იყოს 0%-ზე მეტი და 100%-ზე ნაკლები.');
      return;
    }

    if (!category || category.length > 200) {
      alert('აირჩიეთ პროდუქტის კატეგორია.');
      return;
    }

    if (!allowedDurations.includes(durationHours)) {
      alert('აირჩიეთ აქციის ხანგრძლივობა 1-დან 48 საათამდე.');
      return;
    }

    if (typeof setProducts !== 'function') {
      alert('პროდუქტების განახლება ამჟამად მიუწვდომელია. განაახლეთ გვერდი და სცადეთ თავიდან.');
      return;
    }

    const sessionVersion = adminSessionVersion.current;
    if (!isOwner || !isCurrentAdminSession(sessionVersion) || isApplyingFlashSale || flashSaleMutationRef.current === sessionVersion) return;
    const immediateWindow = previewFlashSaleWindow(durationHours, '', Date.now());
    const overlap = classifyAdminFlashSales(products, Date.now()).activeProducts.filter(product => category === 'ყველა' || product.category === category).length;
    const pricePreview = previewFlashPrices(products, flashSaleForm);
    if (isMalformedFlashSelection(flashSaleForm.selectedIds)) { alert('პროდუქტების არჩევანი არასწორია. თავიდან აირჩიეთ მოქმედების არეალი.'); return; }
    const selectedMode = Array.isArray(flashSaleForm.selectedIds);
    const selectedRows = selectedMode ? selectedFlashRows(pricePreview, flashSaleForm.selectedIds) : null;
    if (selectedMode && !selectedRows) { alert('მონიშნეთ მოქმედი პროდუქტები; ცარიელი არჩევანი არ გაააქტიურებს კატეგორიას.'); return; }
    const priceIncreaseCount = selectedMode ? selectedRows.filter(row=>row.raisesPrice).length : pricePreview?.raisesPrice;
    const scopeDescription = selectedMode ? selectedRows.length + ' მონიშნულ პროდუქტზე (' + category + ')' : 'კატეგორიაზე „' + category + '“';
    if (!window.confirm(`გააქტიურდეს ${percent}% ფასდაკლება ${scopeDescription} ${durationHours} საათით?\nსავარაუდო დასრულება (თბილისი): ${formatFlashSaleTime(immediateWindow.endsAt)}${priceIncreaseCount ? '\nყურადღება: ჩატვირთული პროდუქტებიდან '  + priceIncreaseCount + ' პროდუქტზე ახალი ფასი მიმდინარე ფასზე მაღალია.' : ''}${overlap ? '\nარჩეულ კატეგორიაში უკვე აქტიურია ' + overlap + ' პროდუქტი; მათ აქციას ახალი პირობები ჩაანაცვლებს.' : ''}`)) return;
    flashSaleMutationRef.current = sessionVersion;
    setIsApplyingFlashSale(true);

    let requestSent = false;
    try {
      const headers = await getFlashMutationHeaders({loadSession:()=>supabase.auth.getSession(),apiKey:SUPABASE_ANON_KEY,expectedUserId:adminUserId});
      if (!isCurrentAdminSession(sessionVersion)) return;
      requestSent = true;
      const response = await fetch(SUPABASE_URL + (selectedMode ? '/rest/v1/rpc/admin_apply_selected_flash_sale' : '/rest/v1/rpc/admin_apply_flash_sale'), {
        method: 'POST',
        headers,
        body: JSON.stringify({
          p_discount_percent: percent,
          p_category: category,
          p_duration_hours: durationHours,
          ...(selectedMode ? {p_product_ids:selectedRows.map(row=>row.id)} : {})
        })
      });

      if (!isCurrentAdminSession(sessionVersion)) return;
      if (!response.ok) {
        const errorText = await response.text().catch(() => '');
        throw new Error(errorText || 'ფასდაკლების შენახვა ვერ მოხერხდა.');
      }

      const rawCount = await response.json();
      if (!isCurrentAdminSession(sessionVersion)) return;
      const updatedCount = parseFlashUpdatedCount(rawCount,selectedMode?selectedRows.length:null);
      if (updatedCount === null) {
        throw new Error('სერვერისგან მიღებულია არასწორი განახლების პასუხი.');
      }

      if (updatedCount === 0) {
        alert('არჩეულ კატეგორიაში ფასდაკლებისთვის პროდუქტები ვერ მოიძებნა.');
        return;
      }

      // Re-read the server's final values: some products may be skipped when
      // rounding would leave their price unchanged, and concurrent admin edits may occur.
      let refreshedRows = null;
      try {
        const refreshResponse = await fetch(
          SUPABASE_URL + '/rest/v1/products?select=id,price_gel,old_price_gel,flash_sale_started_at,flash_sale_ends_at,flash_sale_percent,stock&' +
          (category === 'ყველა' ? 'order=id.asc' : 'category=eq.' + encodeURIComponent(category) + '&order=id.asc'),
          { headers }
        );
        if (refreshResponse.ok) {
          const rows = await refreshResponse.json();
          if (Array.isArray(rows)) refreshedRows = rows;
        }
      } catch (refreshError) {
        console.warn('Flash sale saved, but product refresh failed:', refreshError);
      }

      if (!isCurrentAdminSession(sessionVersion)) return;
      if (refreshedRows) {
        const savedById = new Map(refreshedRows.map(row => [String(row.id), row]));
        setProducts(prev => (prev || []).map(product => {
          const saved = savedById.get(String(product.id));
          if (!saved) return product;
          return {
            ...product,
            priceGEL: Number(saved.price_gel),
            price_gel: Number(saved.price_gel),
            oldPriceGEL: saved.old_price_gel == null ? null : Number(saved.old_price_gel),
            old_price_gel: saved.old_price_gel,
            flashSaleStartedAt: saved.flash_sale_started_at || null,
            flashSaleEndsAt: saved.flash_sale_ends_at || null,
            flashSalePercent: saved.flash_sale_percent == null ? null : Number(saved.flash_sale_percent),
            stock: saved.stock
          };
        }));
      }

      logActivity(`გააქტიურდა ფლეშ-აქცია (${percent}%) ${scopeDescription}; განახლდა ${updatedCount} პროდუქტი`);
      alert(refreshedRows
        ? `⚡ ფასდაკლება ბაზაში წარმატებით შეინახა! განახლდა ${updatedCount} პროდუქტი.`
        : `ფასდაკლება ბაზაში შენახულია (${updatedCount} პროდუქტი), თუმცა სიის განახლება ვერ მოხერხდა. განაახლეთ გვერდი, რომ ფასები ზუსტად გამოჩნდეს.`);
      setFlashSaleForm({ discountPercent: '', category: 'ყველა', durationHours: '12' });
    } catch (error) {
      console.error('Flash sale update failed:', error);
      if (isCurrentAdminSession(sessionVersion)) alert(requestSent ? 'ფასდაკლების შედეგი ვერ დადასტურდა. განაახლეთ პროდუქტების სია და გადაამოწმეთ ფასები ხელახლა გააქტიურებამდე.' : 'ფასდაკლება არ გაგზავნილა: ' + (error?.message || 'სესია ვერ დადასტურდა'));
    } finally {
      if (flashSaleMutationRef.current === sessionVersion) flashSaleMutationRef.current = null;
      if (isCurrentAdminSession(sessionVersion)) setIsApplyingFlashSale(false);
    }
  };

  const handlePrintInvoice = (order) => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      alert('გთხოვთ დაუშვათ Popup ფანჯრები ბრაუზერში.');
      return;
    }
    // Prevent the invoice window from navigating the admin tab.
    try { printWindow.opener = null; } catch {}

    const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[char]);

    const safeImageSrc = (value) => {
      const image = String(value ?? '').trim();
      if (/^https:\/\//i.test(image)) return escapeHtml(image);
      if (/^data:image\/(?:png|jpe?g|webp|gif);base64,[a-z0-9+/=]+$/i.test(image)) return escapeHtml(image);
      return '';
    };

    const numericValue = (value) => {
      const number = Number(value);
      return Number.isFinite(number) && number >= 0 ? number : 0;
    };

    const safeOrderItems = normalizeOrderItems(order.items);
    const itemsRows = safeOrderItems.length > 0
      ? safeOrderItems.map((item) => {
          const imageSrc = safeImageSrc(
            item.image || item.image_url || item.imageUrl ||
            (Array.isArray(item.gallery) ? item.gallery[0] : '')
          );
          const quantity = Math.max(1, Math.floor(numericValue(item.quantity) || 1));
          const unitPrice = numericValue(item.priceGEL ?? item.price);
          return `
            <tr>
              <td>${imageSrc ? `<img src="${imageSrc}" width="40" height="40" alt="" style="object-fit:contain; border-radius:8px;" />` : ''} ${escapeHtml(item.name)} ${item.selectedSize ? `(ზომა: ${escapeHtml(item.selectedSize)})` : ''} ${item.selectedColor ? `(ფერი: ${escapeHtml(item.selectedColor)})` : '' } ${(item.customVariantName || item.custom_variant_name) ? `(ვარიანტი: ${escapeHtml(item.customVariantName || item.custom_variant_name)})` : ''} ${item.gift_wrap ? '(სასაჩუქრე შეფუთვა +5 ₾)' : ''} ${item.vip_warranty ? '(VIP გარანტია +15 ₾)' : ''} ${item.gift_message ? `<br/><small>სასაჩუქრე ტექსტი: ${escapeHtml(item.gift_message)}</small>` : ''}</td>
              <td>${quantity}</td>
              <td>${unitPrice.toFixed(2)} ₾</td>
              <td>${(unitPrice * quantity).toFixed(2)} ₾</td>
            </tr>
          `;
        }).join('')
      : `<tr><td>${escapeHtml(order.itemSummary || 'პროდუქტები')}</td><td>1</td><td>${numericValue(order.totalGEL).toFixed(2)} ₾</td><td>${numericValue(order.totalGEL).toFixed(2)} ₾</td></tr>`;

    const formattedTotal = typeof formatPrice === 'function'
      ? escapeHtml(formatPrice(order.totalGEL))
      : `${numericValue(order.totalGEL).toFixed(2)} ₾`;

    // Keep invoice totals consistent with the server-calculated checkout breakdown.
    // Older orders may not have a persisted breakdown, so retain their total-only invoice.
    const breakdown = order.checkoutBreakdown && typeof order.checkoutBreakdown === 'object'
      ? order.checkoutBreakdown
      : null;
    const breakdownRows = breakdown
      && Number.isFinite(Number(breakdown.subtotalGEL))
      && Number(breakdown.subtotalGEL) >= 0
      && Number.isFinite(Number(breakdown.discountGEL))
      && Number(breakdown.discountGEL) >= 0
      && Number.isFinite(Number(breakdown.deliveryGEL))
      && Number(breakdown.deliveryGEL) >= 0
      ? `
          <div class="totals-breakdown">
            <div><span>პროდუქტებისა და დამატებითი სერვისების ჯამი:</span><b>${escapeHtml(formatPrice ? formatPrice(breakdown.subtotalGEL) : numericValue(breakdown.subtotalGEL).toFixed(2) + ' ₾')}</b></div>
            ${numericValue(breakdown.discountGEL) > 0 ? `<div class="discount"><span>ფასდაკლება${breakdown.couponCode ? ' (' + escapeHtml(breakdown.couponCode) + ')' : ''}:</span><b>−${escapeHtml(formatPrice ? formatPrice(breakdown.discountGEL) : numericValue(breakdown.discountGEL).toFixed(2) + ' ₾')}</b></div>` : ''}
            <div><span>მიტანის საფასური:</span><b>${escapeHtml(formatPrice ? formatPrice(breakdown.deliveryGEL) : numericValue(breakdown.deliveryGEL).toFixed(2) + ' ₾')}</b></div>
          </div>
        `
      : '';

    const htmlContent = `
      <!doctype html>
      <html lang="ka">
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <title>ინვოისი #${escapeHtml(order.id)}</title>
          <style>
            body { font-family: 'Noto Sans Georgian', sans-serif; padding: 30px; color: #111; }
            .header { display: flex; justify-content: space-between; gap: 20px; border-bottom: 2px solid #10b981; padding-bottom: 20px; margin-bottom: 20px; }
            .store-name { font-size: 24px; font-weight: 900; color: #059669; }
            @media screen and (max-width: 640px) {
              body { padding: 12px; }
              .header { flex-direction: column; align-items: flex-start; gap: 8px; }
              .header > div:last-child { text-align: left !important; }
              table { display: block; width: 100%; max-width: 100%; overflow-x: auto; -webkit-overflow-scrolling: touch; }
              th, td { white-space: nowrap; padding: 8px; font-size: 12px; }
              .totals-breakdown { width: 100%; max-width: 100%; }
              .total { font-size: 16px; }
            }
            @media print {
              body { padding: 12mm; }
              table { display: table; width: 100%; overflow: visible; }
              th, td { white-space: normal; }
            }
            .order-info { margin-bottom: 20px; font-size: 14px; line-height: 1.6; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th, td { border: 1px solid #ddd; padding: 10px; text-align: left; font-size: 13px; }
            th { background-color: #f8fafc; }
            .totals-breakdown { max-width: 420px; margin: 20px 0 0 auto; display: grid; gap: 8px; font-size: 13px; }
            .totals-breakdown > div { display: flex; justify-content: space-between; gap: 16px; }
            .totals-breakdown .discount { color: #059669; }
            .total { font-size: 18px; font-weight: bold; text-align: right; margin-top: 14px; }
          </style>
        </head>
        <body>
          <div class="header">
            <div>
              <div class="store-name">GEOSTORE</div>
              <p>ონლაინ მაღაზია</p>
            </div>
            <div style="text-align: right;">
              <h2>შეკვეთა #${escapeHtml(order.id)}</h2>
              <p>თარიღი: ${escapeHtml(order.date)} ${escapeHtml(order.time || '')}</p>
            </div>
          </div>
          <div class="order-info">
            <p><b>მყიდველი:</b> ${escapeHtml(order.customerName)}</p>
            <p><b>ტელეფონი:</b> ${escapeHtml(order.phone)}</p>
            <p><b>ელ-ფოსტა:</b> ${escapeHtml(order.user_email || 'მითითებული არ არის')}</p>
            <p><b>მიტანის მისამართი:</b> ${escapeHtml(order.address)}</p>
            <p><b>სტატუსი:</b> ${escapeHtml(order.status || 'ახალი')}</p>
          </div>
          <table>
            <thead>
              <tr>
                <th>პროდუქტი / დეტალები</th>
                <th>რაოდენობა</th>
                <th>ერთ. ფასი</th>
                <th>ჯამი</th>
              </tr>
            </thead>
            <tbody>
              ${itemsRows}
            </tbody>
          </table>
          ${breakdownRows}
          <div class="total">
            სულ გადასახდელი: ${formattedTotal}
          </div>
        </body>
      </html>
    `;

    printWindow.document.open();
    printWindow.document.write(htmlContent);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
      printWindow.close();
    }, 500);

    logActivity(`დაიბეჭდა ინვოისი შეკვეთისთვის #${escapeHtml(order.id)}`);
  };

  const handleUpdateTicketStatus = async (ticketId, newStatus) => {
    const requestSessionVersion = adminSessionVersion.current;
    if (!isCurrentAdminSession(requestSessionVersion) || !hasSupportPermission || !supportTicketsReady || supportTicketsError) return;
    const key = String(ticketId);
    if (!['ღია', 'მუშავდება', 'მოგვარებული'].includes(newStatus) ||
        supportStatusInFlight.current.has(key) || supportReplyInFlight.current.has(key)) return;
    supportStatusInFlight.current.add(key);
    setSupportStatusBusy(prev => ({ ...prev, [key]: true }));
    try {
      const headers = await getSupabaseHeaders();
      if (!isCurrentAdminSession(requestSessionVersion)) return;
      const response = await fetch(`${SUPABASE_URL}/rest/v1/support_tickets?id=eq.${encodeURIComponent(key)}&select=id,status`, {
        method: 'PATCH', headers,
        body: JSON.stringify({ status: newStatus })
      });
      if (!isCurrentAdminSession(requestSessionVersion)) return;
      if (!response.ok) throw new Error('ტიკეტის სტატუსის განახლება ვერ მოხერხდა.');
      const rows = await response.json();
      if (!isCurrentAdminSession(requestSessionVersion)) return;
      if (!Array.isArray(rows) || rows.length !== 1 || String(rows[0].id) !== key || rows[0].status !== newStatus) {
        throw new Error('სტატუსის ცვლილება სერვერმა ვერ დაადასტურა. განაახლეთ სია.');
      }
      setSupportTickets(previous => previous.map(ticket => String(ticket.id) === key ? { ...ticket, status: newStatus } : ticket));
      await fetchTickets();
      if (!isCurrentAdminSession(requestSessionVersion)) return;
      logActivity(`ტიკეტის #${ticketId} სტატუსი შეიცვალა: ${newStatus}`);
    } catch (error) {
      if (isCurrentAdminSession(requestSessionVersion)) alert(error?.message || 'შეცდომა სტატუსის განახლებისას');
    } finally {
      if (isCurrentAdminSession(requestSessionVersion)) {
        supportStatusInFlight.current.delete(key);
        setSupportStatusBusy(prev => ({ ...prev, [key]: false }));
      }
    }
  };

  const handleSendTicketReply = async (ticketId) => {
    const requestSessionVersion = adminSessionVersion.current;
    if (!isCurrentAdminSession(requestSessionVersion) || !hasSupportPermission) return;
    const normalizedTicketId = String(ticketId);
    const replyText = String(replyInputs[ticketId] || '').trim();
    if (!supportTicketsReady || supportTicketsError || !replyText || replyText.length > 4000 || supportReplyInFlight.current.has(normalizedTicketId) || supportStatusInFlight.current.has(normalizedTicketId)) return;

    const replySessionId = supportThreadSessionRef.current;
    supportReplyInFlight.current.add(normalizedTicketId);
    setReplySending(prev => ({ ...prev, [normalizedTicketId]: true }));
    let requestId = null;
    try {
      const pendingRequest = supportReplyRequestIds.current[normalizedTicketId];
      if (!pendingRequest || pendingRequest.message !== replyText) {
        if (!window.crypto?.randomUUID) {
          throw new Error('უსაფრთხო მოთხოვნის ID ვერ შეიქმნა. განაახლეთ ბრაუზერი და სცადეთ თავიდან.');
        }
        supportReplyRequestIds.current[normalizedTicketId] = {
          id: window.crypto.randomUUID(),
          message: replyText
        };
      }
      requestId = supportReplyRequestIds.current[normalizedTicketId].id;
      const headers = await getSupabaseHeaders();
      if (!isCurrentAdminSession(requestSessionVersion)) return;
      const response = await fetch(SUPABASE_URL + '/rest/v1/rpc/add_support_ticket_message_idempotent', {
        method: 'POST', headers,
        body: JSON.stringify({
          p_ticket_id: normalizedTicketId,
          p_message: replyText,
          p_access_token: null,
          p_request_id: requestId
        })
      });
      if (!isCurrentAdminSession(requestSessionVersion)) return;
      if (!response.ok) {
        const detail = await response.text().catch(() => '');
        if (!isCurrentAdminSession(requestSessionVersion)) return;
        throw new Error(detail || 'ტიკეტში პასუხის შენახვა ვერ მოხერხდა.');
      }

      // The RPC confirmed persistence. Clear only the exact key used by this
      // request; a newer session may already have installed a different key.
      if (supportReplyRequestIds.current[normalizedTicketId]?.id === requestId) {
        delete supportReplyRequestIds.current[normalizedTicketId];
      }
      if (replySessionId !== supportThreadSessionRef.current) return;

      setReplyInputs(prev => String(prev[ticketId] || '').trim() === replyText ? { ...prev, [ticketId]: '' } : prev);
      setSelectedSupportTicketId(normalizedTicketId);
      await Promise.allSettled([
        fetchTickets(replySessionId),
        fetchSupportTicketThread(normalizedTicketId, replySessionId)
      ]);
      if (replySessionId !== supportThreadSessionRef.current) return;
      logActivity(`გაიგზავნა პასუხი ტიგეტზე #${normalizedTicketId}`);
      alert('✅ პასუხი წარმატებით შეინახა მხარდაჭერის მიმოწერაში. მომხმარებლისთვის ელფოსტით გაგზავნა ამ მოქმედებით არ ხდება.');
    } catch (error) {
      if (isCurrentAdminSession(requestSessionVersion) && replySessionId === supportThreadSessionRef.current) {
        console.error('GEOSTORE support ticket reply failed:', error);
        alert(error?.message || 'შეცდომა პასუხის გაგზავნისას');
      }
    } finally {
      // A stale request must never release a lock owned by a newer session.
      if (isCurrentAdminSession(requestSessionVersion) && replySessionId === supportThreadSessionRef.current) {
        supportReplyInFlight.current.delete(normalizedTicketId);
        setReplySending(prev => ({ ...prev, [normalizedTicketId]: false }));
      }
    }
  };

  const handleCreateCoupon = async (e) => {
    e.preventDefault();
    const sessionVersion = adminSessionVersion.current;
    if (!isCurrentAdminSession(sessionVersion) || !hasSettingsPermission || couponMutationRef.current === sessionVersion) return;
    const code = String(couponForm.code || '').trim().toUpperCase().replace(/\s+/g, '');
    const discountText = String(couponForm.discountPercent ?? '').trim();
    const minOrderText = String(couponForm.minOrderGEL ?? '').trim();
    const discountPercent = Number(discountText);
    const minOrderGEL = minOrderText === '' ? 0 : Number(minOrderText);

    const validDiscount = /^\d+(?:\.\d{1,2})?$/.test(discountText)
      && Number.isFinite(discountPercent)
      && discountPercent > 0
      && discountPercent <= 100;
    const validMinimum = (minOrderText === '' || /^\d+(?:\.\d{1,2})?$/.test(minOrderText))
      && Number.isFinite(minOrderGEL)
      && minOrderGEL >= 0
      && minOrderGEL <= 1000000000;

    if (!/^[A-Z0-9_-]{3,64}$/.test(code) || !validDiscount || !validMinimum) {
      alert('კოდი უნდა შეიცავდეს 3-64 ლათინურ ასოს/ციფრს. ფასდაკლება: 0-ზე მეტი და მაქსიმუმ 100% (2 ათწილადი); მინიმალური შეკვეთა: 0-1,000,000,000 ₾ (2 ათწილადი).');
      return;
    }

    const duplicateCode = (coupons || []).some((coupon) =>
      String(coupon?.code || '').trim().toUpperCase() === code
    );
    if (duplicateCode) {
      alert('ეს კუპონის კოდი უკვე არსებობს. გამოიყენეთ სხვა კოდი.');
      return;
    }

    const couponId = createAdminId('c');
    if (!couponId) return alert(secureIdError);
    const newC = {
      id: couponId,
      code,
      discountPercent,
      minOrderGEL,
      status: 'აქტიური'
    };

    couponMutationRef.current = sessionVersion;
    setCouponBusy(true);
    try {
      const response = await fetch(`${SUPABASE_URL}/rest/v1/store_coupons`, {
        method: 'POST',
        headers: await getSupabaseHeaders(),
        body: JSON.stringify({
          id: newC.id,
          code: newC.code,
          discount_percent: newC.discountPercent,
          min_order_gel: newC.minOrderGEL,
          active: true
        })
      });
      if (!response.ok) {
        const errorBody = await response.text().catch(() => '');
        throw new Error(errorBody || 'კუპონის ბაზაში შენახვა ვერ მოხერხდა.');
      }

      const savedRows = await response.json();
      if (!isCurrentAdminSession(sessionVersion)) return;
      if (!Array.isArray(savedRows) || savedRows.length !== 1 || String(savedRows[0].id) !== String(newC.id) ||
          savedRows[0].code !== newC.code || Number(savedRows[0].discount_percent) !== newC.discountPercent ||
          Number(savedRows[0].min_order_gel) !== newC.minOrderGEL || savedRows[0].active !== true) {
        throw new Error('კუპონის შენახვის პასუხი ვერ დადასტურდა. განაახლეთ გვერდი.');
      }
      if (typeof setCoupons === 'function') {
        setCoupons(prev => [newC, ...(prev || []).filter(c => String(c.code || '').trim().toUpperCase() !== newC.code)]);
      }
      setCouponForm({ code: '', discountPercent: '', minOrderGEL: '' });
      logActivity(`შეიქმნა ახალი კუპონი: ${newC.code}`);
      alert('კუპონი წარმატებით შეინახა ბაზაში.');
    } catch (error) {
      console.error('Coupon creation error:', error);
      if (isCurrentAdminSession(sessionVersion)) alert(error.message || 'კუპონის შექმნა ვერ მოხერხდა.');
    } finally {
      if (couponMutationRef.current === sessionVersion) couponMutationRef.current = null;
      if (isCurrentAdminSession(sessionVersion)) setCouponBusy(false);
    }
  };

  const handleDeleteCoupon = async (id) => {
    const sessionVersion = adminSessionVersion.current;
    if (!isCurrentAdminSession(sessionVersion) || !hasSettingsPermission || couponMutationRef.current === sessionVersion) return;
    if (!window.confirm('ნამდვილად გსურთ ამ კუპონის წაშლა?')) return;
    couponMutationRef.current = sessionVersion;
    setCouponBusy(true);
    try {
      const response = await fetch(`${SUPABASE_URL}/rest/v1/store_coupons?id=eq.${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: {
          ...(await getSupabaseHeaders()),
          Prefer: 'return=representation'
        }
      });
      if (!response.ok) {
        const errorBody = await response.text().catch(() => '');
        throw new Error(errorBody || 'კუპონის წაშლა ვერ მოხერხდა.');
      }
      const deletedRows = await response.json();
      if (!isCurrentAdminSession(sessionVersion)) return;
      if (!Array.isArray(deletedRows) || deletedRows.length !== 1 || String(deletedRows[0].id) !== String(id)) {
        throw new Error('კუპონი ბაზაში ვერ მოიძებნა ან წაშლის უფლება არ გაქვთ.');
      }
      if (typeof setCoupons === 'function') {
        setCoupons(prev => (prev || []).filter(c => c.id !== id));
      }
      logActivity(`წაიშალა კუპონი (ID: ${id})`);
    } catch (error) {
      console.error('Coupon deletion error:', error);
      if (isCurrentAdminSession(sessionVersion)) alert(error.message || 'კუპონის წაშლა ვერ მოხერხდა.');
    } finally {
      if (couponMutationRef.current === sessionVersion) couponMutationRef.current = null;
      if (isCurrentAdminSession(sessionVersion)) setCouponBusy(false);
    }
  };

  const handleSaveDeliveryFees = async () => {
    const sessionVersion = adminSessionVersion.current;
    if (!hasSettingsPermission || !isCurrentAdminSession(sessionVersion) || deliveryFeeWriteRef.current === sessionVersion || !deliveryFeeDraft) return;
    let rows;
    try {
      rows = parseDeliveryFeeDrafts(deliveryFeeDraft);
    } catch (error) {
      alert(error?.message || 'მიწოდების ტარიფები არასწორია.');
      return;
    }

    deliveryFeeWriteRef.current = sessionVersion;
    setDeliveryFeeSaving(true);
    try {
      const response = await fetch(`${SUPABASE_URL}/rest/v1/store_delivery_fees?on_conflict=region`, {
        method: 'POST',
        headers: {
          ...(await getExpenseSessionHeaders(adminUserId)).headers,
          Prefer: 'resolution=merge-duplicates,return=representation'
        },
        body: JSON.stringify(rows.map(row => ({ ...row, updated_at: new Date().toISOString() })))
      });
      if (!response.ok) {
        const errorBody = await response.text().catch(() => '');
        throw new Error(errorBody || 'მიწოდების ტარიფების ბაზაში შენახვა ვერ მოხერხდა.');
      }
      const savedRows = await response.json();
      if (!isCurrentAdminSession(sessionVersion)) return;
      if (!Array.isArray(savedRows) || savedRows.length !== rows.length ||
          !rows.every(row => savedRows.some(saved => saved.region === row.region && saved.fee_gel != null && Number(saved.fee_gel) === row.fee_gel))) {
        throw new Error('სამივე ტარიფის შენახვა ვერ დადასტურდა. განაახლეთ გვერდი.');
      }
      if (typeof setDeliveryFees === 'function') setDeliveryFees(previous => ({ ...previous, ...Object.fromEntries(rows.map(row => [row.region, row.fee_gel])) }));
      setDeliveryFeeDraft(null);
      logActivity('განახლდა მიწოდების ტარიფები');
      alert('მიწოდების ტარიფები წარმატებით შეინახა ბაზაში.');
    } catch (error) {
      console.error('Delivery fee save error:', error);
      if (isCurrentAdminSession(sessionVersion)) alert(error.message || 'მიწოდების ტარიფების შენახვა ვერ მოხერხდა.');
    } finally {
      if (deliveryFeeWriteRef.current === sessionVersion) deliveryFeeWriteRef.current = null;
      if (isCurrentAdminSession(sessionVersion)) setDeliveryFeeSaving(false);
    }
  };

  const handleAddVendor = (e) => {
    e.preventDefault();
    if (!isOwner || typeof setVendorsList !== 'function') return;
    const vendorName = String(vendorForm.name || '').trim();
    const commissionText = String(vendorForm.commission ?? '').trim();
    const commission = Number(commissionText);

    if (!vendorName || vendorName.length > 100) {
      alert('ვენდორის სახელი სავალდებულოა და მაქსიმუმ 100 სიმბოლოს უნდა შეიცავდეს.');
      return;
    }
    if (!/^\d+(?:\.\d{1,2})?$/.test(commissionText) || !Number.isFinite(commission) || commission < 0 || commission > 100) {
      alert('კომისია უნდა იყოს 0-დან 100%-მდე და მაქსიმუმ 2 ათწილადი ნიშნით.');
      return;
    }
    const existingVendor = editingVendorId === null ? null : (vendorsList || []).find(v => v.id === editingVendorId);
    if (editingVendorId !== null && !existingVendor) return alert('მომწოდებელი აღარ მოიძებნა.');
    if (existingVendor && vendorName !== String(existingVendor.name || '').trim()) return alert('არსებული მომწოდებლის სახელი უცვლელი უნდა დარჩეს.');
    if ((vendorsList || []).some(v => v.id !== editingVendorId && String(v?.name || '').trim().toLocaleLowerCase() === vendorName.toLocaleLowerCase())) {
      alert('ასეთი სახელის ვენდორი უკვე არსებობს.');
      return;
    }

    const vendorId = existingVendor?.id || createAdminId('v');
    if (!vendorId) return alert(secureIdError);
    const newV = {
      ...existingVendor,
      id: vendorId,
      name: vendorName,
      commission,
      status: existingVendor?.status || 'აქტიური'
    };
    if (typeof setVendorsList === 'function') {
      setVendorsList(prev => existingVendor ? (prev || []).map(v => v.id === vendorId ? newV : v) : [...(prev || []), newV]);
    }
    setEditingVendorId(null);
    setVendorForm({ name: '', commission: '' });
    logActivity(`${existingVendor ? 'განახლდა' : 'დაემატა'} ლოკალური მომწოდებელი: ${newV.name}`);
    alert('მომწოდებლის ჩანაწერი ამ მოწყობილობაზე შეინახა.');
  };

  const handleDeleteVendor = (id) => {
    if (!isOwner) return;
    if (window.confirm('წაიშალოს ლოკალური მომწოდებლის ჩანაწერი? პროდუქტის მონაცემები და შეკვეთები არ შეიცვლება.')) {
      if (typeof setVendorsList === 'function') {
        setVendorsList(prev => (prev || []).filter(v => v.id !== id));
      }
      if (editingVendorId === id) { setEditingVendorId(null); setVendorForm({ name: '', commission: '' }); }
      logActivity(`წაიშალა ლოკალური მომწოდებელი (ID: ${id})`);
    }
  };

  const handleBannerPhoto = async (e) => {
    const input = e.target;
    const file = input.files?.[0];
    input.value = '';
    const session = adminSessionVersion.current;
    if (!file || bannerApplyPendingRef.current || bannerPhotoLock.current || !hasSettingsPermission || storefrontDraftBusy || storefrontPublishBusy || !isCurrentAdminSession(session)) return;
    const request = ++bannerPhotoRequest.current;
    const current = () => request === bannerPhotoRequest.current && isCurrentAdminSession(session);
    bannerPhotoLock.current = true;
    setBannerPhotoBusy(true);
    setBannerFeedback(null);
    try {
      await validateImageFile(file, MAX_PRODUCT_IMAGE_BYTES);
      if (!current()) return;
      const optimized = await optimizeProductImage(file);
      if (!current()) return;
      const image = await readImageDataUrl(optimized);
      if (!current()) return;
      if (!isValidImageDataUrl(image, MAX_PRODUCT_IMAGE_BYTES)) throw Error('ფოტოს შიგთავსის შემოწმება ვერ მოხერხდა.');
      setBannerForm(previous => ({...previous,image}));
      setBannerFeedback({type:'success',message:optimized.size < file.size ? 'ფოტო ოპტიმიზებულია და მზადაა მონახაზში დასამატებლად.' : 'ფოტო მზადაა მონახაზში დასამატებლად. ორიგინალური ხარისხი შენარჩუნებულია.'});
    } catch(error) {
      if (current()) setBannerFeedback({type:'error',message:error.message || 'ფოტოს დამუშავება ვერ მოხერხდა.'});
    } finally {
      if (current()) {bannerPhotoLock.current = false;setBannerPhotoBusy(false);}
    }
  };

  const handleAddBanner = (e) => {
    e.preventDefault();
    if (!hasSettingsPermission || typeof setBannersList !== 'function' || storefrontDraftBusy || storefrontPublishBusy || bannerPhotoLock.current || bannerApplyPendingRef.current || !isCurrentAdminSession(adminSessionVersion.current)) return;
    const validated = validateBannerEditorFields(bannerForm);
    if (!validated.ok) {
      setBannerFeedback({ type: 'error', message: validated.message });
      return;
    }
    const {title, subtitle, image} = validated;
    const destination = validateBannerDestination(bannerForm.link);
    if (!destination.ok) return setBannerFeedback({type:'error',message:'ბანერის გადასასვლელი ბმული უნდა იყოს სწორი HTTP ან HTTPS მისამართი.'});
    const existingBanner = editingBannerId === null ? null : (bannersList || []).find(b => b.id === editingBannerId);
    if (editingBannerId !== null && !existingBanner) return setBannerFeedback({type:'error',message:'ბანერი აღარ მოიძებნა. განაახლეთ სია.'});
    if (existingBanner && !bannerEditMatches(bannerEditSnapshotRef.current,existingBanner)) return setBannerFeedback({type:'error',message:'ბანერი შეიცვალა რედაქტირების დაწყების შემდეგ. მიმდინარე ფორმა შენარჩუნებულია; გადაამოწმეთ ახალი ვერსია და თავიდან გახსენით რედაქტირება.'});
    if (!existingBanner && (Array.isArray(bannersList) ? bannersList.length : 0) >= 20) {
      setBannerFeedback({type:'error',message:'ერთდროულად მაქსიმუმ 20 ბანერის შენახვა შეიძლება.'});
      return;
    }
    const bannerId = existingBanner?.id || createAdminId('b');
    if (!bannerId) return setBannerFeedback({type:'error',message:secureIdError});
    const newB = {
      ...existingBanner,
      id: bannerId,
      title,
      subtitle,
      image: image || 'https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?auto=format&fit=crop&q=80&w=1200',
      link: destination.link
    };
    const expectedBanner = bannerEditSnapshotRef.current;
    bannerApplyPendingRef.current = {banner:newB,editing:Boolean(existingBanner),session:adminSessionVersion.current};
    setBannerApplyPending(true);
    setBannerFeedback(null);
    setBannersList(prev => existingBanner ? (prev || []).map(b => b.id === bannerId && bannerEditMatches(expectedBanner,b) ? newB : b) : (prev || []).length < 20 && !(prev || []).some(b=>b.id===bannerId) ? [...(prev || []), newB] : prev);
  };

  const beginBannerEdit = (banner) => {
    if (!hasSettingsPermission) return;
    if (bannerApplyPendingRef.current || bannerPhotoLock.current || storefrontDraftBusy || storefrontPublishBusy || !isCurrentAdminSession(adminSessionVersion.current)) return;
    if (bannerHasUnappliedEdits && !window.confirm('მიმდინარე ფორმის შეუნახავი ცვლილებები გაუქმდება. გსურთ გაგრძელება?')) return;
    setBannerFeedback(null);
    setEditingBannerId(banner.id);
    bannerEditSnapshotRef.current = JSON.stringify(banner);
    setBannerForm({ title: banner.title || "", subtitle: banner.subtitle || "", image: banner.image || "", link: banner.link || "" });
    const heading = bannerEditorHeadingRef.current;
    if (heading) {
      heading.focus({ preventScroll: true });
      heading.scrollIntoView({ block: 'center', behavior: 'instant' });
    }
  };

  const duplicateBannerToForm = (banner) => {
    if (!hasSettingsPermission || bannerApplyPendingRef.current || bannerPhotoLock.current || storefrontDraftBusy || storefrontPublishBusy || (bannersList || []).length >= 20 || !isCurrentAdminSession(adminSessionVersion.current)) return;
    if (bannerHasUnappliedEdits && !window.confirm('მიმდინარე ფორმის შეუნახავი ცვლილებები გაუქმდება. გსურთ გაგრძელება?')) return;
    setEditingBannerId(null);
    bannerEditSnapshotRef.current = null;
    setBannerForm({title: String(banner.title || ''), subtitle: String(banner.subtitle || ''), image: String(banner.image || ''), link: String(banner.link || '')});
    setBannerFeedback({type:'success',message:'ასლი მზადაა ფორმაში. ახალი ბანერი შეიქმნება მხოლოდ დამატების ღილაკით.'});
    bannerEditorHeadingRef.current?.focus({preventScroll:true});
    bannerEditorHeadingRef.current?.scrollIntoView({block:'center',behavior:'instant'});
  };

  const moveBanner = (id, direction) => {
    if (!hasSettingsPermission || typeof setBannersList !== 'function' || bannerApplyPendingRef.current || bannerPhotoLock.current || storefrontDraftBusy || storefrontPublishBusy || bannerDirectoryView.filtered || bannerHasUnappliedEdits || !isCurrentAdminSession(adminSessionVersion.current)) return;
    const expectedOrder = (bannersList || []).map(b=>b.id);
    setBannersList(previous => bannerOrderMatches(previous,expectedOrder) ? moveBannerInDirectory(previous,id,direction) : previous);
  };

  const handleDeleteBanner = (id) => {
    const session = adminSessionVersion.current;
    if (!hasSettingsPermission || bannerApplyPendingRef.current || bannerPhotoLock.current || storefrontDraftBusy || storefrontPublishBusy || typeof setBannersList !== 'function' || !isCurrentAdminSession(session)) return;
    const target = (bannersList || []).find(b=>b.id===id);
    if (!target) return;
    const expected = JSON.stringify(target);
    if (window.confirm('ნამდვილად გსურთ ამ ბანერის წაშლა?')) {
      if (!isCurrentAdminSession(session)) return;
      bannerApplyPendingRef.current = {operation:'delete',id,session};
      setBannerApplyPending(true);
      setBannerFeedback(null);
      setBannersList(prev => removeBannerFromDirectory(prev,id,expected));
    }
  };

  const handleSendBroadcast = (e) => {
    e.preventDefault();
    if (!isOwner) return;
    const title = String(broadcastForm.title || '').trim();
    const message = String(broadcastForm.message || '').trim();
    if (!title || !message) {
      alert('შეავსეთ შეტყობინების სათაური და ტექსტი.');
      return;
    }
    if (title.length > 120 || message.length > 2000) {
      alert('სათაური მაქსიმუმ 120, ხოლო ტექსტი მაქსიმუმ 2000 სიმბოლოს უნდა შეიცავდეს.');
      return;
    }

    const notificationId = createAdminId('notif');
    if (!notificationId) return alert(secureIdError);
    const newNotification = {
      id: notificationId,
      title,
      message,
      date: new Date().toLocaleDateString('ka-GE')
    };

    try {
      const parsed = JSON.parse(localStorage.getItem('geostore_broadcasts') || '[]');
      const existing = Array.isArray(parsed) ? parsed : [];
      localStorage.setItem('geostore_broadcasts', JSON.stringify([newNotification, ...existing]));
    } catch (error) {
      console.error('Local test notification save failed:', error);
      alert('სატესტო შეტყობინება ამ მოწყობილობაზე ვერ შეინახა. შეამოწმეთ მოწყობილობის მეხსიერება და სცადეთ თავიდან.');
      return;
    }

    setBroadcastForm({ title: '', message: '' });
    logActivity(`შეინახა სატესტო შეტყობინება ამ მოწყობილობაზე: ${title}`);
    alert('სატესტო შეტყობინება შეინახა მხოლოდ ამ მოწყობილობაზე. სხვა მომხმარებლებს არ ეგზავნება.');
  };

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    const requestSessionVersion = adminSessionVersion.current;
    if (!isCurrentAdminSession(requestSessionVersion) || !hasOrdersPermission) return;
    const orderKey = String(orderId);
    if (orderStatusInFlight.current.get(orderKey) === requestSessionVersion) return;
    const existingOrder = (orders || []).find(order => String(order.id) === orderKey);
    if (!existingOrder) return;
    const currentStatus = normalizeOrderStatus(existingOrder?.status);
    const nextStatus = normalizeOrderStatus(newStatus);

    if (isDeliveredOrderStatus(currentStatus) && !isDeliveredOrderStatus(nextStatus)) {
      if (!isOwner) {
        alert('დასრულებული შეკვეთის ხელახლა გააქტიურება მხოლოდ მთავარ ადმინისტრატორს შეუძლია.');
        return;
      }
      if (nextStatus !== 'ახალი') {
        alert('დასრულებული შეკვეთის ხელახლა გასააქტიურებლად ჯერ აირჩიეთ „ხელახლა გააქტიურება“. შემდეგ სტატუსებს ჩვეულებრივ შეცვლით.');
        return;
      }
      reactivationTriggerRef.current = document.activeElement;
      setReactivationOrder(existingOrder);
      setReactivationPassword('');
      setReactivationError('');
      return;
    }
    if (isCancelledOrderStatus(currentStatus) && !isCancelledOrderStatus(nextStatus)) {
      if (!isOwner) {
        alert('გაუქმებული შეკვეთის ხელახლა გააქტიურება მხოლოდ მთავარ ადმინისტრატორს შეუძლია.');
        return;
      }
      if (nextStatus !== 'ახალი') {
        alert('გაუქმებული შეკვეთის აღსადგენად ჯერ აირჩიეთ „ხელახლა გააქტიურება“.');
        return;
      }
      reactivationTriggerRef.current = document.activeElement;
      setReactivationOrder(existingOrder);
      setReactivationPassword('');
      setReactivationError('');
      return;
    }
    if (isShippedOrderStatus(currentStatus) && !isShippedOrderStatus(nextStatus) && !isDeliveredOrderStatus(nextStatus)) {
      alert('შეკვეთა უკვე გაგზავნილია. მისი წინა სტატუსზე დაბრუნება ან გაუქმება დაუშვებელია; საჭიროების შემთხვევაში გამოიყენეთ დაბრუნების ცალკე პროცესი.');
      return;
    }

    // Lock synchronously, before any await, so rapid clicks cannot queue duplicate writes.
    orderStatusInFlight.current.set(orderKey, requestSessionVersion);
    setOrderStatusNotice(null);
    setOrderStatusBusy(prev => new Set(prev).add(orderKey));
    try {
      const headers = await getSupabaseHeaders({ authenticated: true });
      if (!isCurrentAdminSession(requestSessionVersion)) return;
      const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/admin_update_order_status`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          p_order_id: orderId,
          p_new_status: newStatus
        })
      });

      if (!isCurrentAdminSession(requestSessionVersion)) return;
      if (!response.ok) {
        const errorBody = await response.text().catch(() => '');
        if (!isCurrentAdminSession(requestSessionVersion)) return;
        throw new Error(errorBody || 'ვერ მოხერხდა შეკვეთის სტატუსის განახლება.');
      }

      const statusResult = await response.json().catch(() => null);
      if (!isCurrentAdminSession(requestSessionVersion)) return;
      const statusChangedAt = typeof statusResult?.status_changed_at === 'string'
        ? statusResult.status_changed_at
        : new Date().toISOString();

      if (typeof setOrders === 'function') {
        setOrders(prev => (prev || []).map(order =>
          String(order.id) === String(orderId)
            ? { ...order, status: newStatus, status_changed_at: statusChangedAt }
            : order
        ));
      }
      setSelectedOrderForModal(prev =>
        prev && String(prev.id) === String(orderId)
          ? { ...prev, status: newStatus, status_changed_at: statusChangedAt }
          : prev
      );

      try {
        const localOrders = JSON.parse(localStorage.getItem('geostore_local_orders') || '[]');
        const updatedLocal = localOrders.map(o => String(o.id) === String(orderId)
          ? { ...o, status: newStatus, status_changed_at: statusChangedAt }
          : o);
        localStorage.setItem('geostore_local_orders', JSON.stringify(updatedLocal));
      } catch {}

      logActivity(`შეკვეთის #${orderId} სტატუსი შეიცვალა: ${newStatus}`);
      setOrderStatusNotice({ type: 'success', text: `შეკვეთა #${orderId} — სტატუსი განახლდა: ${newStatus}` });
    } catch (error) {
      if (isCurrentAdminSession(requestSessionVersion)) {
        setOrderStatusNotice({ type: 'error', text: `შეკვეთა #${orderId} — სტატუსის განახლება ვერ დადასტურდა. გადაამოწმეთ მიმდინარე სტატუსი და სცადეთ თავიდან.` });
      }
    } finally {
      // An older session must never unlock a newer request for this order.
      if (orderStatusInFlight.current.get(orderKey) === requestSessionVersion) {
        orderStatusInFlight.current.delete(orderKey);
        if (isCurrentAdminSession(requestSessionVersion)) setOrderStatusBusy(prev => {
          const next = new Set(prev);
          next.delete(orderKey);
          return next;
        });
      }
    }
  };

  useEffect(()=>{
    if(!ADMIN_MFA_ROLLOUT_ENABLED||!reactivationOrder||!isOwner)return undefined;
    let active=true;
    const version=adminSessionVersion.current;
    setReactivationCode('');
    setReactivationFactors([]);
    setReactivationFactorId('');
    setReactivationFactorsLoading(true);
    void (async()=>{
      try {
        const user=await supabase.auth.getUser();
        if(!active||!isCurrentAdminSession(version))return;
        if(user.error||user.data?.user?.id!=='1060de3d-d28a-45f8-9a64-5e0368cffc4b')throw Error('სესია ვერ დადასტურდა.');
        const factors=await listReactivationTotpFactors(supabase);
        if(!active||!isCurrentAdminSession(version))return;
        setReactivationFactors(factors);
        setReactivationFactorId(factors.length===1?factors[0].id:'');
        if(!factors.length)setReactivationError('არ მოიძებნა დადასტურებული ავტორიზაციის მოწყობილობა.');
      }catch{
        if(active&&isCurrentAdminSession(version))setReactivationError('ავტორიზაციის მოწყობილობების შემოწმება ვერ მოხერხდა.');
      }finally{if(active&&isCurrentAdminSession(version))setReactivationFactorsLoading(false);}
    })();
    return ()=>{active=false;};
  },[reactivationOrder?.id,isOwner]);

  const handleConfirmOrderReactivation = async (event) => {
    event.preventDefault();
    if (!isOwner) {
      setReactivationError('ამ მოქმედების შესრულება მხოლოდ მთავარ ადმინისტრატორს შეუძლია.');
      return;
    }
    const requestSessionVersion = adminSessionVersion.current;
    if (!isCurrentAdminSession(requestSessionVersion)) return;
    if (!reactivationOrder || !reactivationPassword || isReactivatingOrder || reactivationSubmitRef.current) return;
    if (ADMIN_MFA_ROLLOUT_ENABLED && (!reactivationFactorId || reactivationCode.length!==6 || reactivationFactorsLoading)) return;
    reactivationSubmitRef.current=true;
    let isolatedMfaClient=null;

    setIsReactivatingOrder(true);
    setReactivationError('');
    const wasDelivered = isDeliveredOrderStatus(reactivationOrder.status);
    const reactivationRpc = wasDelivered
      ? 'admin_reopen_completed_order'
      : 'admin_reactivate_cancelled_order';
    try {
      const { data: userData, error: userError } = await supabase.auth.getUser();
      if (!isCurrentAdminSession(requestSessionVersion)) return;
      if (userError || !userData?.user?.email) {
        throw new Error('ადმინისტრატორის სესია ვერ დადასტურდა. ხელახლა შედით სისტემაში.');
      }

      // Use an isolated auth client so password reauthentication always creates
      // a fresh session/auth_time without mutating the admin dashboard's main session.
      const reauthClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
          detectSessionInUrl: false,
          ...(ADMIN_MFA_ROLLOUT_ENABLED?{storageKey:'geostore-order-reauth-'+crypto.randomUUID() }:{})
        }
      });
      if(ADMIN_MFA_ROLLOUT_ENABLED)isolatedMfaClient=reauthClient;
      const { data: reauthData, error: passwordError } = await reauthClient.auth.signInWithPassword({
        email: userData.user.email,
        password: reactivationPassword
      });
      if (!isCurrentAdminSession(requestSessionVersion)) return;
      if (passwordError) {
        throw new Error('პაროლი არასწორია. შეკვეთა არ გააქტიურებულა.');
      }

      // Use the exact session returned by the fresh password check.
      // Do not re-read a possibly stale session from storage for this sensitive RPC.
      const reauthSession = reauthData?.session;
      if (
        !reauthSession?.access_token ||
        reauthData?.user?.id !== userData.user.id ||
        reauthData?.user?.app_metadata?.role !== 'admin' ||
        reauthData?.user?.id !== '1060de3d-d28a-45f8-9a64-5e0368cffc4b'
      ) {
        throw new Error('პაროლის დადასტურება ვერ მოხერხდა. ხელახლა შედით ადმინისტრატორის ანგარიშში.');
      }

      if (!isCurrentAdminSession(requestSessionVersion)) return;
      const verifiedToken=ADMIN_MFA_ROLLOUT_ENABLED
        ? await verifyReactivationTotp({client:reauthClient,ownerId:userData.user.id,factorId:reactivationFactorId,code:reactivationCode,isCurrent:()=>isCurrentAdminSession(requestSessionVersion)})
        : reauthSession.access_token;
      if (!isCurrentAdminSession(requestSessionVersion)) return;
      const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${reactivationRpc}`, {
        method: 'POST',
        headers: {
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${verifiedToken}`,
          'Content-Type': 'application/json',
          Prefer: 'return=representation'
        },
        body: JSON.stringify({ p_order_id: reactivationOrder.id })
      });

      if (!isCurrentAdminSession(requestSessionVersion)) return;
      if (!response.ok) {
        const errorBody = await response.text().catch(() => '');
        if (!isCurrentAdminSession(requestSessionVersion)) return;
        throw new Error(errorBody || 'შეკვეთის ხელახლა გააქტიურება ვერ მოხერხდა.');
      }

      const reactivationResult = await response.json().catch(() => null);
      if (!isCurrentAdminSession(requestSessionVersion)) return;
      const statusChangedAt = typeof reactivationResult?.status_changed_at === 'string'
        ? reactivationResult.status_changed_at
        : new Date().toISOString();

      if (typeof setOrders === 'function') {
        setOrders(prev => (prev || []).map(order =>
          String(order.id) === String(reactivationOrder.id)
            ? { ...order, status: 'ახალი', status_changed_at: statusChangedAt }
            : order
        ));
      }
      setSelectedOrderForModal(prev =>
        prev && String(prev.id) === String(reactivationOrder.id)
          ? { ...prev, status: 'ახალი', status_changed_at: statusChangedAt }
          : prev
      );
      try {
        const localOrders = JSON.parse(localStorage.getItem('geostore_local_orders') || '[]');
        localStorage.setItem('geostore_local_orders', JSON.stringify(
          localOrders.map(order => String(order.id) === String(reactivationOrder.id)
            ? { ...order, status: 'ახალი', status_changed_at: statusChangedAt }
            : order)
        ));
      } catch {}

      logActivity(`${wasDelivered ? 'დასრულებული' : 'გაუქმებული'} შეკვეთა #${reactivationOrder.id} ხელახლა გააქტიურდა პაროლის დადასტურებით`);
      setReactivationOrder(null);
      setReactivationPassword('');
      alert(wasDelivered
        ? `✅ შეკვეთა #${reactivationOrder.id} ხელახლა გააქტიურდა. არსებული მარაგი უცვლელი დარჩა — განმეორებითი ჩამოჭრა არ მომხდარა.`
        : `✅ შეკვეთა #${reactivationOrder.id} ხელახლა გააქტიურდა. მარაგი შემოწმდა და ხელახლა ჩამოიჭრა.`);
    } catch (error) {
      if (isCurrentAdminSession(requestSessionVersion)) setReactivationError(error.message || 'შეკვეთის ხელახლა გააქტიურება ვერ მოხერხდა.');
    } finally {
      if(isolatedMfaClient){
        try{await isolatedMfaClient.auth.signOut({scope:'local'});}catch{/* Token expires; no global sign-out or retry. */}
      }
      reactivationSubmitRef.current=false;
      if (isCurrentAdminSession(requestSessionVersion)) {
        setIsReactivatingOrder(false);
        if(ADMIN_MFA_ROLLOUT_ENABLED){setReactivationPassword('');setReactivationCode('');}
      }
    }
  };

  const handleSaveOrderAdminNote = async (orderId) => {
    const requestSessionVersion = adminSessionVersion.current;
    if (!isCurrentAdminSession(requestSessionVersion) || !hasOrdersPermission || isSavingOrderNote || orderNoteInFlight.current === requestSessionVersion) return;
    const noteToSave = String(orderAdminNoteInput ?? '');
    orderNoteInFlight.current = requestSessionVersion;
    setOrderNoteNotice(null);
    setIsSavingOrderNote(true);
    try {
      const headers = await getSupabaseHeaders({ authenticated: true });
      if (!isCurrentAdminSession(requestSessionVersion)) return;
      const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/admin_save_order_note`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          p_order_id: String(orderId),
          p_admin_note: noteToSave
        })
      });
      if (!isCurrentAdminSession(requestSessionVersion)) return;
      if (!response.ok) {
        const errorBody = await response.text().catch(() => '');
        if (!isCurrentAdminSession(requestSessionVersion)) return;
        throw new Error(errorBody || 'შენიშვნის ბაზაში შენახვა ვერ მოხერხდა.');
      }
      if (typeof setOrders === 'function') {
        setOrders(prev => (prev || []).map(o =>
          String(o.id) === String(orderId) ? { ...o, adminNote: noteToSave } : o
        ));
      }
      // The modal may have been switched while the request was in flight.
      // Update it only if it still displays the order that was actually saved.
      setSelectedOrderForModal(prev =>
        prev && String(prev.id) === String(orderId) ? { ...prev, adminNote: noteToSave } : prev
      );
      setOrderNoteNotice({ orderId: String(orderId), type: 'success', text: `შეკვეთა #${orderId} — შენიშვნა შენახულია.` });
    } catch (error) {
      if (isCurrentAdminSession(requestSessionVersion)) {
        console.error('Admin order note save failed:', error);
        setOrderNoteNotice({ orderId: String(orderId), type: 'error', text: `შეკვეთა #${orderId} — შენიშვნის შენახვა ვერ დადასტურდა. გადაამოწმეთ შენახული ჩანაწერი და სცადეთ თავიდან.` });
      }
    } finally {
      if (orderNoteInFlight.current === requestSessionVersion) {
        orderNoteInFlight.current = null;
        if (isCurrentAdminSession(requestSessionVersion)) setIsSavingOrderNote(false);
      }
    }
  };

  const handleExportOrders = () => {
    if (!hasOrdersPermission || !ordersReady || ordersError) {
      alert('შეკვეთების სრული სია ჯერ არ არის დადასტურებული. ექსპორტი დროებით მიუწვდომელია.');
      return;
    }
    if (!orders || orders.length === 0) {
      alert('გადმოსაწერი შეკვეთები არ არის.');
      return;
    }

    exportCsv(
      `geostore_orders_${Date.now()}.csv`,
      ['ID', 'Date', 'Customer', 'Phone', 'Address', 'Total (GEL)', 'Status'],
      orders.map(o => [
        o.id,
        o.date,
        o.customerName,
        o.phone,
        o.address,
        o.totalGEL,
        o.status || 'ახალი'
      ])
    );
    logActivity('გადმოიწერა შეკვეთების CSV ექსპორტი');
  };

  const persistServerCustomerProfile = async (customer, changes = {}) => {
    const requestVersion = crmSessionVersion.current;
    if (!adminLoggedIn || !hasCrmPermission || !crmReady || crmFetchRef.current === requestVersion || crmWriteRef.current === requestVersion) return false;
    const profile = {
      id: customer.id,
      isVip: Boolean(changes.isVip ?? customer.isVip),
      isBlocked: Boolean(changes.isBlocked ?? customer.isBlocked),
      discountPercent: Number(changes.discountPercent ?? customer.discountPercent) || 0,
      adminNotes: String(changes.adminNotes ?? customer.adminNotes ?? '')
    };
    crmWriteRef.current = requestVersion;
    setCrmSaving(true);
    try {
    const { headers } = await getExpenseSessionHeaders(adminUserId);
    if (requestVersion !== crmSessionVersion.current) return false;
    const saved = await saveAdminCustomerCrmProfile({ supabaseUrl: SUPABASE_URL, headers, profile });
    if (requestVersion !== crmSessionVersion.current) return false;
    if (!saved || String(saved.user_id) !== String(customer.id) ||
        typeof saved.is_vip !== 'boolean' || typeof saved.is_blocked !== 'boolean' ||
        !Number.isFinite(Number(saved.discount_percent)) || typeof saved.admin_notes !== 'string') {
      throw new Error('CRM შენახვის პასუხი ვერ დადასტურდა. განაახლეთ სია.');
    }
    setServerCustomers(previous => previous.map(row => String(row.id) === String(customer.id)
      ? {
          ...row,
          isVip: Boolean(saved?.is_vip ?? profile.isVip),
          isBlocked: Boolean(saved?.is_blocked ?? profile.isBlocked),
          discountPercent: Number(saved?.discount_percent ?? profile.discountPercent) || 0,
          adminNotes: String(saved?.admin_notes ?? profile.adminNotes)
        }
      : row
    ));
    return true;
    } finally {
      if (crmWriteRef.current === requestVersion) crmWriteRef.current = null;
      if (requestVersion === crmSessionVersion.current) setCrmSaving(false);
    }
  };

  const handleToggleVipUser = async (userId) => {
    const customer = crmUsers.find(user => user.id === userId || user.email === userId);
    if (!canEditCrmCustomer(customer) || crmWriteRef.current === crmSessionVersion.current || crmFetchRef.current === crmSessionVersion.current) return;
    if (customer?.isServerCustomer) {
      const requestVersion = crmSessionVersion.current;
      try {
        const saved = await persistServerCustomerProfile(customer, { isVip: !customer.isVip });
        if (!saved || requestVersion !== crmSessionVersion.current) return;
        logActivity(`შეიცვალა ბაზაში შენახული მომხმარებლის VIP სტატუსი (ID: ${userId})`);
      } catch (error) {
        if (requestVersion === crmSessionVersion.current) alert(error?.message || 'CRM VIP სტატუსის შენახვა ვერ მოხერხდა.');
      }
      return;
    }
    if (typeof setUsersList === 'function') {
      setUsersList(previous => (previous || []).map(user =>
        user.id === userId || user.email === userId ? { ...user, isVip: !user.isVip } : user
      ));
    }
    logActivity(`შეიცვალა მომხმარებლის (ID: ${userId}) VIP სტატუსი`);
  };

  const handleToggleBlockUser = async (userId) => {
    const customer = crmUsers.find(user => user.id === userId || user.email === userId);
    if (!canEditCrmCustomer(customer) || crmWriteRef.current === crmSessionVersion.current || crmFetchRef.current === crmSessionVersion.current) return;
    if (customer?.isServerCustomer) {
      const requestVersion = crmSessionVersion.current;
      try {
        const saved = await persistServerCustomerProfile(customer, { isBlocked: !customer.isBlocked });
        if (!saved || requestVersion !== crmSessionVersion.current) return;
        logActivity(`შეიცვალა ბაზაში შენახული CRM შეზღუდვის ნიშანი (ID: ${userId})`);
      } catch (error) {
        if (requestVersion === crmSessionVersion.current) alert(error?.message || 'CRM შეზღუდვის ნიშნის შენახვა ვერ მოხერხდა.');
      }
      return;
    }
    if (typeof setUsersList === 'function') {
      setUsersList(previous => (previous || []).map(user =>
        user.id === userId || user.email === userId ? { ...user, isBlocked: !user.isBlocked } : user
      ));
    }
    logActivity(`შეიცვალა მხოლოდ CRM ჩანაწერის შეზღუდვის ნიშანი (ID: ${userId})`);
  };

  const handleDeleteUser = (userId, userName) => {
    const customer = crmUsers.find(user => user.id === userId || user.email === userId);
    if (!canEditCrmCustomer(customer) || crmWriteRef.current === crmSessionVersion.current || crmFetchRef.current === crmSessionVersion.current) return;
    if (customer?.isServerCustomer) {
      alert('რეალური Supabase Auth მომხმარებლის ანგარიშის წაშლა CRM-იდან დაუშვებელია.');
      return;
    }
    if (window.confirm(`წაიშლება მხოლოდ ამ მოწყობილობაზე შენახული CRM ჩანაწერი "${userName || userId}". Supabase Auth ანგარიში და შეკვეთები არ წაიშლება. გავაგრძელოთ?`)) {
      if (typeof setUsersList === 'function') {
        setUsersList(previous => (previous || []).filter(user => user.id !== userId && user.email !== userId));
      }
      logActivity(`წაიშალა მხოლოდ ლოკალური CRM ჩანაწერი: ${userName || userId}`);
    }
  };

  const handleSaveUserCrm = async (userId) => {
    const discount = Number(editUserDiscount);
    if (!Number.isFinite(discount) || discount < 0 || discount > 100 || String(editUserNotes).length > 1000) {
      alert('ფასდაკლება უნდა იყოს 0–100%-ის ფარგლებში, შენიშვნა კი მაქსიმუმ 1000 სიმბოლო.');
      return;
    }
    const customer = crmUsers.find(user => user.id === userId || user.email === userId);
    if (!canEditCrmCustomer(customer) || crmWriteRef.current === crmSessionVersion.current || crmFetchRef.current === crmSessionVersion.current) return;
    if (customer?.isServerCustomer) {
      const requestVersion = crmSessionVersion.current;
      try {
        const saved = await persistServerCustomerProfile(customer, {
          discountPercent: editUserDiscount,
          adminNotes: editUserNotes
        });
        if (!saved || requestVersion !== crmSessionVersion.current) return;
      } catch (error) {
        if (requestVersion === crmSessionVersion.current) alert(error?.message || 'CRM მონაცემების ბაზაში შენახვა ვერ მოხერხდა.');
        return;
      }
      setEditingUserId(null);
      setEditUserDiscount('');
      setEditUserNotes('');
      logActivity(`განახლდა ბაზაში შენახული CRM მონაცემები (ID: ${userId})`);
      alert('CRM მონაცემები წარმატებით შეინახა Supabase-ში!');
      return;
    }
    if (typeof setUsersList === 'function') {
      setUsersList(previous => (previous || []).map(user => {
        if (user.id === userId || user.email === userId) {
          return {
            ...user,
            discountPercent: Number(editUserDiscount) || 0,
            adminNotes: editUserNotes
          };
        }
        return user;
      }));
    }
    setEditingUserId(null);
    setEditUserDiscount('');
    setEditUserNotes('');
    logActivity(`განახლდა CRM მონაცემები მომხმარებლისთვის (ID: ${userId})`);
    alert('მომხმარებლის CRM ჩანაწერი განახლდა ამ მოწყობილობაზე.');
  };

  const handleRestoreStorefrontVersion = (version) => {
    if (!isOwner || !version?.snapshot || typeof version.snapshot !== 'object' || Array.isArray(version.snapshot)) return;
    const snapshot = version.snapshot;
    if (!Array.isArray(snapshot.categories) || !Array.isArray(snapshot.banners) ||
        !snapshot.siteSettings || typeof snapshot.siteSettings !== 'object' || Array.isArray(snapshot.siteSettings)) {
      alert('ამ ვერსიის მონაცემები არასრულია და უსაფრთხოდ ვერ აღდგება.');
      return;
    }
    const label = String(version.version_label || version.created_at || 'არჩეული ვერსია');
    if (!window.confirm(`გსურთ „${label}“-ის ჩატვირთვა მონახაზში? გამოქვეყნება ავტომატურად არ მოხდება.`)) return;
    if (typeof setCategoriesList === 'function') setCategoriesList(snapshot.categories);
    if (typeof setBannersList === 'function') setBannersList(snapshot.banners);
    if (typeof setSiteSettings === 'function') setSiteSettings(snapshot.siteSettings);
    alert('ვერსია ჩაიტვირთა რედაქტორში. ცვლილებების შესანახად დააჭირეთ „მონახაზის შენახვას“, ხოლო საიტზე გამოსაჩენად ცალკე გამოაქვეყნეთ.');
  };

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    if (nexusUnappliedEdits) return;
    if (!hasSettingsPermission || !isCurrentAdminSession(adminSessionVersion.current) || storefrontDraftBusy || storefrontPublishBusy) return;
    const normalized = {
      ...siteSettings,
      storeName: String(siteSettings?.storeName || '').trim(),
      topBarText: String(siteSettings?.topBarText || '').trim(),
      heroTitle: String(siteSettings?.heroTitle || '').trim(),
      heroSubtitle: String(siteSettings?.heroSubtitle || '').trim()
    };
    if (normalized.storeName.length < 2 || normalized.storeName.length > 60 ||
        normalized.topBarText.length > 160 || normalized.heroTitle.length > 120 ||
        normalized.heroSubtitle.length > 240) {
      alert('შეამოწმეთ ველების სიგრძე: მაღაზიის სახელი 2–60, ზედა ზოლი 160, მთავარი სათაური 120, აღწერა 240 სიმბოლო.');
      return;
    }
    if (typeof setSiteSettings === 'function') setSiteSettings(normalized);
    if (typeof onSaveStorefrontDraft !== 'function') {
      alert('Supabase-ის მონახაზის შენახვა მიუწვდომელია. ცვლილებები დარჩება მხოლოდ ამ მოწყობილობაზე.');
      return;
    }
    logActivity('მზადდება საიტის პარამეტრების მონახაზის შენახვა');
    await onSaveStorefrontDraft(normalized);
  };

  const mergedCrmCustomers = mergeCrmCustomersFromOrders(
    [...(Array.isArray(usersList) ? usersList : []), ...(Array.isArray(serverCustomers) ? serverCustomers : [])],
    Array.isArray(orders) ? orders : []
  );
  const crmUsers = mergedCrmCustomers.map(customer => {
    const server = serverCustomers.find(row =>
      String(row.id) === String(customer.id) ||
      (row.email && String(row.email).toLowerCase() === String(customer.email || '').toLowerCase())
    );
    return server ? { ...customer, ...server, isServerCustomer: true } : customer;
  });
  // The current directory RPC returns at most 500 rows. Never treat a capped or
  // unavailable directory as proof that a customer is local-only.
  const crmDirectoryCapped = serverCustomers.length >= 500;
  const canEditCrmCustomer = customer => Boolean(adminLoggedIn && hasCrmPermission && crmReady &&
    customer && (customer.isServerCustomer || (!crmDirectoryCapped && customer.isLocalCrmRecord &&
      (usersList || []).some(user => user.id === customer.id || (customer.email && user.email === customer.email)))));
  const crmSearchTerm = userSearchQuery.trim().toLocaleLowerCase();
  const filteredUsers = crmUsers.filter(u => {
    const matchesSearch = [u.name, u.email, u.phone].some(value => String(value || '').toLocaleLowerCase().includes(crmSearchTerm));
    const matchesStatus = crmStatusFilter === 'all' ||
      (crmStatusFilter === 'vip' && u.isVip) ||
      (crmStatusFilter === 'restricted' && u.isBlocked) ||
      (crmStatusFilter === 'server' && u.isServerCustomer) ||
      (crmStatusFilter === 'local' && !u.isServerCustomer);
    return matchesSearch && matchesStatus;
  });

  // Derived after the early login view, so no conditional React hook is introduced.
  // Pagination affects only the rendered CRM rows, never server/customer permissions.
  const totalCrmPages = Math.max(1, Math.ceil(filteredUsers.length / CRM_PER_PAGE));
  const safeCrmPage = Math.min(Math.max(1, crmPage), totalCrmPages);
  const paginatedCrmUsers = filteredUsers.slice((safeCrmPage - 1) * CRM_PER_PAGE, safeCrmPage * CRM_PER_PAGE);
  const crmPaginationItems = getPaginationItems(safeCrmPage, totalCrmPages);

  // Expense filters affect presentation only: the complete server ledger remains
  // in expenses for revenue/profit reports, exports and financial reconciliation.
  const expenseCategoryOptions = Array.from(new Set(expenses.map(exp =>
    String(exp.category || '').trim()).filter(Boolean)
  )).sort((a, b) => a.localeCompare(b, 'ka'));
  const normalizedExpenseSearch = String(expenseSearchQuery || '').trim().toLocaleLowerCase();
  const filteredExpenses = expenses.filter(exp => {
    const category = String(exp.category || '').trim();
    const categoryMatch = expenseCategoryFilter === 'all' || category === expenseCategoryFilter;
    const searchMatch = !normalizedExpenseSearch || [
      exp.description, exp.category, exp.date, exp.amount
    ].some(value => String(value ?? '').toLocaleLowerCase().includes(normalizedExpenseSearch));
    return categoryMatch && searchMatch;
  });
  const totalExpensePages = Math.max(1, Math.ceil(filteredExpenses.length / EXPENSES_PER_PAGE));
  const safeExpensePage = Math.min(Math.max(1, expensePage), totalExpensePages);
  const paginatedExpenses = filteredExpenses.slice(
    (safeExpensePage - 1) * EXPENSES_PER_PAGE,
    safeExpensePage * EXPENSES_PER_PAGE
  );
  const expensePaginationItems = getPaginationItems(safeExpensePage, totalExpensePages);

  const matchesProductSearch = createAdminProductMatcher(productSearchQuery);
  const selectedProductCategory = safeCategories.find(category => category.name === productCategoryFilter);
  const productCategoryNames = adminCatalogueCategoryNames(safeCategories,productCategoryFilter);

  const productStatusSummary = summarizeAdminProductStatuses(products);
  const catalogueBrands = adminCatalogueBrands(products);
  const qualityReviews = new Map((products||[]).filter(Boolean).map(product=>[product,reviewAdminProductQuality(product,safeCategories)]));
  const qualitySummary = summarizeAdminProductQuality([...qualityReviews.values()]);
  const cataloguePriceRange = adminCataloguePriceRange(productMinPrice, productMaxPrice);
  const activeProductFilters = Boolean(productSearchQuery || productCategoryFilter !== 'ყველა' || productStatusFilter !== 'all' || productQualityFilter !== 'all' || productBrandFilter || productMinPrice || productMaxPrice || productSort !== 'newest');
  const clearProductFilters = () => { setProductSearchQuery(''); setProductCategoryFilter('ყველა'); setProductStatusFilter('all'); setProductQualityFilter('all'); setProductBrandFilter(''); setProductMinPrice(''); setProductMaxPrice(''); setProductSort('newest'); setProductPage(1); };
  const filteredProducts = (products || []).filter(product => {
    const matchesCategory = !productCategoryNames ||
      productCategoryNames.includes(String(product.category || '').trim());
    return matchesCategory && matchesProductSearch(product) && matchesAdminProductStatus(product, productStatusFilter)
      && matchesAdminCatalogueFacets(product, productBrandFilter, cataloguePriceRange) && matchesAdminProductQuality(qualityReviews.get(product),productQualityFilter);
  }).sort((left, right) => compareAdminCatalogueProducts(left, right, productSort));

  const totalProductPages = Math.max(1, Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE));
  const safeProductPage = Math.min(Math.max(1, productPage), totalProductPages);
  const paginatedProducts = filteredProducts.slice(
    (safeProductPage - 1) * PRODUCTS_PER_PAGE,
    safeProductPage * PRODUCTS_PER_PAGE
  );
  const productPaginationItems = getPaginationItems(safeProductPage, totalProductPages);

  // Keep this as a derived value, not a hook: the login view returns
  // before this section, so a useMemo here would change hook order
  // when adminLoggedIn switches from false to true and crash React.
  const normalizedOrderSearch = String(orderSearchQuery || '').trim().toLocaleLowerCase().replace(/\s+/g, ' ');
  // Phone punctuation is ignored only for phone-shaped queries.
  const orderPhoneQuery = /^[+\d\s().-]+$/.test(normalizedOrderSearch)
    ? normalizedOrderSearch.replace(/\D/g, '') : '';
  const orderNumberQuery = normalizedOrderSearch.startsWith('#')
    ? normalizedOrderSearch.slice(1).trim() : '';
  const filteredOrders = (orders || []).filter(o => {
    // Preserve legacy status normalization and avoid parsing irrelevant items.
    const matchesStatus = orderStatusFilter === 'ყველა' ||
      getOrderStatusFilterKey(o.status) === orderStatusFilter;
    if (!matchesStatus) return false;
    if (!normalizedOrderSearch) return true;
    if (orderNumberQuery && String(o.id ?? '').toLocaleLowerCase().includes(orderNumberQuery)) return true;
    if (orderPhoneQuery.length >= 4 && String(o.phone ?? '').replace(/\D/g, '').includes(orderPhoneQuery)) return true;
    const orderItems = normalizeOrderItems(o.items);
    const searchableOrderValues = [
      o.id,
      o.customerName,
      o.phone,
      o.user_email,
      o.email,
      o.address,
      ...orderItems.flatMap(item => [item.name, item.sku, item.selectedSize, item.selectedColor, item.customVariantName, item.custom_variant_name])
    ];
    const matchesSearch = searchableOrderValues.some(value =>
      String(value ?? '').toLocaleLowerCase().replace(/\s+/g, ' ').includes(normalizedOrderSearch)
    );
    return matchesSearch;
  }).sort((a, b) => {
    const aTime = Date.parse(a.status_changed_at || '') || Date.parse(a.created_at || '') || 0;
    const bTime = Date.parse(b.status_changed_at || '') || Date.parse(b.created_at || '') || 0;
    if (bTime !== aTime) return bTime - aTime;
    return String(b.id).localeCompare(String(a.id));
  });

  const currentOrderPage = Math.max(1, orderPageByStatus[orderStatusFilter] || 1);
  const totalOrderPages = Math.max(1, Math.ceil(filteredOrders.length / ORDERS_PER_PAGE));
  const safeOrderPage = Math.min(currentOrderPage, totalOrderPages);
  const orderPaginationItems = getPaginationItems(safeOrderPage, totalOrderPages);
  const paginatedOrders = filteredOrders.slice((safeOrderPage - 1) * ORDERS_PER_PAGE, safeOrderPage * ORDERS_PER_PAGE);
  const setCurrentOrderPage = (page) => setOrderPageByStatus(prev => ({ ...prev, [orderStatusFilter]: page }));

  const mainCategories = safeCategories.filter(c => !c.parentId);
  const categoryOrderSelected=safeCategories.find(category=>category.id===categoryOrderTarget);
  const categoryOrderSiblings=categoryOrderSelected?safeCategories.filter(category=>(category.parentId||null)===(categoryOrderSelected.parentId||null)):[];
  const categoryOrderPosition=categoryOrderSiblings.findIndex(category=>category.id===categoryOrderTarget);
  const categoryOrderLocked=!hasSettingsPermission||storefrontDraftBusy||storefrontPublishBusy||Boolean(editingCatId)||categoryPhotoPending.create||categoryPhotoPending.edit;
  const categorySearchTerm = categorySearch.trim().toLocaleLowerCase();
  const categoryHasPhoto=category=>Boolean(String(category.image||category.img||'').trim());
  const categoryPhotoCount=safeCategories.filter(categoryHasPhoto).length;
  const categoryMissingPhotoCount=safeCategories.length-categoryPhotoCount;
  const categoryFilterActive=categoryPhotoFilter!=='all'||categoryLevelFilter!=='all';
  const categoryMatchesFilters=category=>{
    if(categoryLevelFilter==='parent'&&category.parentId)return false;
    if(categoryLevelFilter==='child'&&!category.parentId)return false;
    if(categoryPhotoFilter==='missing'&&categoryHasPhoto(category))return false;
    if(categoryPhotoFilter==='present'&&!categoryHasPhoto(category))return false;
    const parent=category.parentId?mainCategories.find(item=>item.id===category.parentId):null;
    return !categorySearchTerm||(category.name.toLocaleLowerCase().includes(categorySearchTerm)||String(category.displayName||'').toLocaleLowerCase().includes(categorySearchTerm))||Boolean(parent?.name.toLocaleLowerCase().includes(categorySearchTerm));
  };
  const categoryMatchingIds=new Set(safeCategories.filter(categoryMatchesFilters).map(category=>category.id));
  const categoryVisibleChildren=parentId=>safeCategories.filter(child=>child.parentId===parentId&&(categoryMatchingIds.has(child.id)||child.id===editingCatId));
  const resetCategoryFilters=()=>{setCategorySearch('');setCategoryPhotoFilter('all');setCategoryLevelFilter('all');};
  const categoryCreateLocked=!hasSettingsPermission||storefrontDraftBusy||storefrontPublishBusy||Boolean(editingCatId)||categoryPhotoPending.create||categoryPhotoPending.edit||safeCategories.length>=100;
  const openSubcategoryCreate=(event,parentId)=>{
    if(categoryCreateLocked||!mainCategories.some(parent=>parent.id===parentId))return;
    if(selectedParentId!==parentId&&(newCatName.trim()||newCatImage)&&!window.confirm('მიმდინარე ახალი კატეგორიის ფორმა გადავიტანოთ არჩეული მთავარი კატეგორიის ქვეშ?'))return;
    setSelectedParentId(parentId);
    const field=event.currentTarget.closest('[data-category-studio-ultra]')?.querySelector('input[aria-label="კატეგორიის სახელწოდება"]');
    field?.scrollIntoView({block:'center',behavior:'auto'});
    field?.focus({preventScroll:true});
  };
  const toggleCategoryGroup=(parentId)=>{
    setCollapsedCategoryGroups(previous=>{
      const next=new Set(previous);
      if(next.has(parentId))next.delete(parentId);else next.add(parentId);
      return next;
    });
  };
  const collapseAllCategoryGroups=()=>{
    if(categorySearchTerm||categoryFilterActive||editingCatId)return;
    setCollapsedCategoryGroups(new Set(mainCategories.map(parent=>parent.id)));
  };
  const filteredMainCategories = mainCategories.filter(parent =>
    categoryMatchingIds.has(parent.id)||parent.id===editingCatId||categoryVisibleChildren(parent.id).length>0
  );

  const catLower = productForm.category.toLowerCase();
  const isClothing = isClothingProductCategory(productForm.category);
  const isShoes = isShoesProductCategory(productForm.category);
  const fashionProfile = fashionAttributeProfile(safeCategories,productForm.category);
  const materialChoices = fashionMaterialChoices(fashionProfile);
  const fashionTagGroups = fashionProfile?.groups || [];
  const isLaptop = catLower.includes('ლეპტოპ') || catLower.includes('კომპიუტერ');
  const isPhone = catLower.includes('სმარტფონ') || catLower.includes('ტელეფონ');
  const variantSizeOptions = adminVariantDimensionValues(sizeColorStock, 'size');
  const variantColorOptions = adminVariantDimensionValues(sizeColorStock, 'color');
  const effectiveVariantSize = variantSizeOptions.includes(variantStudioSize) ? variantStudioSize : '';
  const effectiveVariantColor = variantColorOptions.includes(variantStudioColor) ? variantStudioColor : '';
  const variantVisibleRows = adminVariantVisibleRows(sizeColorStock, effectiveVariantSize, effectiveVariantColor);
  const variantStockSummary = adminVariantStockSummary(sizeColorStock);
  const customStockSummary = adminVariantStockSummary(productVariants);
  const activeGalleryIndex = Math.max(0,Math.min(galleryPreviewIndex,selectedImages.length-1));
  const activeGallerySource = selectedImages[activeGalleryIndex];
  const draftQuality = reviewAdminProductQuality({...productForm,availableSizes:validateAdminOptionDraft(productOptionDrafts.availableSizes).valid?validateAdminOptionDraft(productOptionDrafts.availableSizes).options:[],availableColors:validateAdminOptionDraft(productOptionDrafts.availableColors).valid?validateAdminOptionDraft(productOptionDrafts.availableColors).options:[],image:selectedImages[0],gallery:selectedImages},safeCategories);
  const activeGalleryBackup = galleryPhotoBackup?.index===activeGalleryIndex && galleryPhotoBackup?.after===activeGallerySource ? galleryPhotoBackup : null;
  const sizePresets = isShoes ? ['35','36','37','38','39','40','41','42','43','44','45','46','47'] : isClothing ? ['XXS','XS','S','M','L','XL','XXL','3XL','4XL'] : ['One Size'];
  const colorPresets = ['შავი','თეთრი','ნაცრისფერი','ლურჯი','წითელი','მწვანე','ბეჟი','ყავისფერი','ვარდისფერი'];

  const replenishmentPositions = buildInventoryReplenishmentPlan(products, replenishmentSettings);
  const replenishmentSummaryVerified = replenishmentSettingsReady && !replenishmentError && !replenishmentLoading;
  const filteredReplenishmentPositions = sortInventoryReplenishmentPlan(filterInventoryReplenishmentPlan(replenishmentPositions, replenishmentQuery).filter(position =>
    replenishmentStockFilter === 'all' ||
    (replenishmentStockFilter === 'out' && position.isOutOfStock) ||
    (replenishmentStockFilter === 'low' && position.isLowStock) ||
    (replenishmentStockFilter === 'healthy' && !position.isLowStock)
  ), replenishmentSort, replenishmentSummaryVerified);
  const replenishmentSummary = replenishmentPositions.reduce((total, position) => {
    total.low += Number(position.isLowStock);
    total.out += Number(position.isOutOfStock);
    total.quantity += position.suggestedQuantity;
    return total;
  }, { low: 0, out: 0, quantity: 0 });
  const toggleReplenishmentSummaryFilter = filter => {
    if (filter !== 'out' && (filter !== 'low' || !replenishmentSummaryVerified)) return;
    setReplenishmentStockFilter(current => current === filter ? 'all' : filter);
    setReplenishmentPage(1);
  };
  const totalReplenishmentPages = Math.max(1, Math.ceil(filteredReplenishmentPositions.length / REPLENISHMENT_PER_PAGE));
  const safeReplenishmentPage = Math.min(Math.max(1, replenishmentPage), totalReplenishmentPages);
  const paginatedReplenishmentPositions = filteredReplenishmentPositions.slice(
    (safeReplenishmentPage - 1) * REPLENISHMENT_PER_PAGE,
    safeReplenishmentPage * REPLENISHMENT_PER_PAGE
  );
  const replenishmentPaginationItems = getPaginationItems(safeReplenishmentPage, totalReplenishmentPages);

  // Command Center uses only the data already loaded by the existing admin workflows.
  // It is a read-only operational overview: no stock, order or ticket state is mutated here.
  const commandCenterPendingOrders = (Array.isArray(orders) ? orders : [])
    .filter(order => ['ახალი', 'მუშავდება'].includes(getOrderStatusFilterKey(order?.status)))
    .sort((left, right) => {
      const leftTime = Date.parse(left?.created_at || left?.createdAt || '') || 0;
      const rightTime = Date.parse(right?.created_at || right?.createdAt || '') || 0;
      return rightTime - leftTime || String(right?.id ?? '').localeCompare(String(left?.id ?? ''));
    });
  const commandCenterNewOrders = commandCenterPendingOrders.filter(order => getOrderStatusFilterKey(order?.status) === 'ახალი');
  const supportSearchTerm = supportSearch.trim().toLocaleLowerCase();
  const filteredSupportTickets = supportTickets.filter(ticket =>
    (supportStatusFilter === 'all' || ticket.status === supportStatusFilter) &&
    matchesCustomerOrderRequestFilter(ticket.subject, supportRequestFilter) &&
    [ticket.id, ticket.subject, ticket.customerName, ticket.email, ticket.message].some(value =>
      String(value ?? '').toLocaleLowerCase().includes(supportSearchTerm))
  );
  const visibleSupportTickets = supportTickets.filter(ticket =>
    String(ticket.id) === String(selectedSupportTicketId) || filteredSupportTickets.includes(ticket));
  const legacyMessageSearchTerm = legacyMessageSearch.trim().toLocaleLowerCase();
  const filteredLegacyMessages = legacyMessages.filter(message =>
    [message.id, message.client_name, message.sender, message.text].some(value =>
      String(value ?? '').toLocaleLowerCase().includes(legacyMessageSearchTerm)));
  const commandCenterOpenTickets = (Array.isArray(supportTickets) ? supportTickets : [])
    .filter(ticket => ['ღია', 'მუშავდება', 'open', 'in progress', 'pending', 'new'].includes(normalizeOrderStatus(ticket?.status)));
  const commandCenterSupportVerified = hasSupportPermission && supportTicketsReady && !supportTicketsError;
  const commandCenterOverdueTickets = commandCenterOpenTickets.filter(ticket => {
    const createdAt = Date.parse(ticket?.createdAt || '');
    return Number.isFinite(createdAt) && flashSaleStatusClock - createdAt >= 24 * 60 * 60 * 1000;
  });
  // Match the replenishment planner, including each saved variant threshold.
  const commandCenterLowStockPositions = replenishmentPositions.filter(position => position.isLowStock);
  const commandCenterLowStockByProduct = new Map();
  for (const position of commandCenterLowStockPositions) {
    const group = commandCenterLowStockByProduct.get(position.productId) || {
      key: position.productId, name: position.productName, sku: position.sku, positions: []
    };
    group.positions.push(position);
    commandCenterLowStockByProduct.set(position.productId, group);
  }
  const commandCenterLowStockGroups = [...commandCenterLowStockByProduct.values()];
  const commandCenterRecentEvents = [
    ...(Array.isArray(orders) ? orders : []).map(order => ({
      id: `order-${order?.id ?? ''}`,
      title: `შეკვეთა #${order?.id ?? '—'}`,
      detail: order?.customerName || order?.user_email || 'მომხმარებელი',
      timestamp: Date.parse(order?.created_at || order?.createdAt || ''),
      tab: 'orders',
      kind: 'შეკვეთა'
    })),
    ...(Array.isArray(supportTickets) ? supportTickets : []).map(ticket => ({
      id: `ticket-${ticket?.id ?? ''}`,
      title: ticket?.subject || 'მხარდაჭერის მოთხოვნა',
      detail: ticket?.customerName || ticket?.email || 'მომხმარებელი',
      timestamp: Date.parse(ticket?.createdAt || ''),
      tab: 'support',
      kind: 'მხარდაჭერა'
    }))
  ].filter(event => event.id && !event.id.endsWith('-') && Number.isFinite(event.timestamp))
    .sort((left, right) => right.timestamp - left.timestamp)
    .slice(0, 6);

  // All permitted modules use one shared list for the desktop buttons and phone picker.
  const visibleAdminNavigationItems = [
            { id: 'command', label: '🚀 მთავარი მართვის ცენტრი', icon: LayoutDashboard },
            { id: 'analytics', label: '📊 ანალიტიკა & ფინანსები', icon: BarChart3 },
            { id: 'calculator', label: '🧮 მოგების კალკულატორი', icon: Calculator },
            { id: 'expenses', label: '💸 ხარჯების მართვა', count: expenses.length, icon: Wallet },
            { id: 'ai_analyst', label: '🤖 AI ბიზნეს ასისტენტი', icon: Sparkles },
            { id: 'staff', label: '👔 თანამშრომლები & როლები', icon: UserCog },
            { id: 'orders', label: '📦 შეკვეთები', count: orders?.length || 0, icon: PackageCheck },
            { id: 'products', label: '🏷️ პროდუქტები & მახასიათებლები', count: products?.length || 0, icon: Store },
            { id: 'inventory', label: `📚 ${adminVisualDesign.content.inventoryTitle}`, icon: Layers },
            { id: 'replenishment', label: '📦 მარაგის შევსების გეგმა', count: replenishmentPositions.filter(position => position.isLowStock).length, icon: Truck },
            { id: 'support', label: '💬 მხარდაჭერა', count: supportTickets?.filter(t => t.status === 'ღია' || t.status === 'მუშავდება')?.length || 0, icon: HelpCircle },
            { id: 'messages', label: '📨 მიმოწერები', count: legacyMessages?.length || 0, icon: HelpCircle },
            { id: 'discounts', label: '⚡ ფლეშ-აქციები', icon: Zap },
            { id: 'logs', label: '📋 აქტივობები', count: activityLogs?.length || 0, icon: Activity },
            { id: 'broadcasts', label: '📢 შეტყობინებები', icon: Send },
            { id: 'banners', label: '🖼️ ბანერები', count: bannersList?.length || 0, icon: Megaphone },
            { id: 'categories', label: '📂 კატეგორიები & სუბკატეგორიები', count: safeCategories.length, icon: FolderTree },
            { id: 'visual_editor', label: '🎨 მთავარი გვერდის დიზაინი', icon: ImageIcon },
            { id: 'admin_visual_editor', label: '🛠️ ადმინ პანელის დიზაინი', icon: Settings },
            { id: 'coupons', label: '🎫 კუპონები', count: coupons?.length || 0, icon: Tag },
            { id: 'vendors', label: '🏪 ვენდორები', count: vendorsList?.length || 0, icon: Store },
            { id: 'users', label: '👥 CRM მომხმარებლები', count: crmUsers.length, icon: Users },
            { id: 'settings', label: '⚙️ პარამეტრები & უსაფრთხოება', icon: Settings }
  ].filter(tab => canAccessAdminTab(tab.id));
  const adminNavigationGroups = groupAdminWorkspaceNavigation(visibleAdminNavigationItems);
  const orderedAdminNavigationItems = adminNavigationGroups.flatMap(group => group.items.map((tab, index) => ({ ...tab, groupHeading: index === 0 ? group.label : null })));
  const currentAdminNavigationItem = visibleAdminNavigationItems.find(tab => tab.id === visibleAdminTab);
  const CurrentAdminModuleIcon = currentAdminNavigationItem?.icon || LayoutDashboard;
  const studioAppearance = !isOwner || adminAppearanceMode !== 'saved';
  const referenceCommand = studioAppearance && isOwner && visibleAdminTab === 'command';
  const CommandOperationsContainer = referenceCommand ? 'details' : 'div';
  // Preserve DOM/tab order in both themes; keyed sections keep their existing form state.
  const orderProductWorkspace = sections => studioAppearance ? [sections[1], sections[0]] : sections;
  const currentAdminNavigationLabel = adminWorkspaceNavigationLabel(currentAdminNavigationItem?.label || 'მართვის პანელი');
  const currentAdminNavigationGroup = adminNavigationGroups.find(group => group.items.some(tab => tab.id === visibleAdminTab));
  const categoryWorkspaceActive = visibleAdminTab === 'categories' || adminContentTab === 'categories';
  const categoryHasUnappliedEdits = categoryWorkspaceActive && (Boolean(editingCatId) || Boolean(newCatName.trim()) || Boolean(newCatImage) || categoryPhotoPending.create || categoryPhotoPending.edit);
  const bannerHasUnappliedEdits = bannerApplyPending || bannerPhotoBusy || editingBannerId !== null || Boolean(bannerForm.title.trim() || bannerForm.subtitle.trim() || bannerForm.image.trim() || bannerForm.link.trim());
  const bannerPublicationStatus = bannerDraftStatus({photoBusy:bannerPhotoBusy,formDirty:bannerHasUnappliedEdits,saving:storefrontDraftBusy,publishing:storefrontPublishBusy,conflict:storefrontDraftConflict,revision:storefrontDraftRevision,matches:storefrontDraftMatchesServer,published:storefrontPublishConfirmed});
  const bannerReorderLocked = !hasSettingsPermission || bannerDirectoryView.filtered || bannerHasUnappliedEdits || storefrontDraftBusy || storefrontPublishBusy;
  const showStorefrontActions = hasSettingsPermission && (categoryWorkspaceActive || ['banners', 'settings', 'visual_editor', 'discounts'].includes(visibleAdminTab));

  return (
    <div className="admin-dashboard-pro admin-dashboard-shell flex flex-col lg:flex-row gap-6 sm:gap-8 w-full pb-16 items-start px-2 sm:px-0" style={isOwner ? adminVisualStyle : staffWorkspaceVisualStyle} data-admin-visual-design="enabled" data-admin-video-layout="v1" data-admin-appearance={isOwner && adminAppearanceMode === 'saved' ? 'saved' : 'studio'}>
      
      {/* 🧭 SIDEBAR NAVIGATION MENU */}
      <div data-admin-sidebar="true" className="admin-studio-sidebar w-full lg:w-72 min-w-0 border shrink-0">
        <div className="admin-pro-brand flex items-center gap-2.5 pb-3 border-b">
          <div className="admin-pro-brand-mark shrink-0">
            {studioAppearance ? <AdminEmeraldBrand /> : <Shield className="w-5 h-5" />}
          </div>
          <div>
            <h3 className="font-bold text-sm">{studioAppearance ? <>GEOSTORE <span className="admin-reference-brand-sub">Admin PRO</span></> : "GEOSTORE Admin PRO"}</h3>
            {!studioAppearance && <p className="text-xs">მართვის პანელი</p>}
          </div>
        </div>

        <div id="geostore-admin-desktop-modules" className="space-y-1.5" role="navigation" aria-label="ადმინისტრატორის მოდულები">
          {orderedAdminNavigationItems.map(tab => {
            const IconComp = tab.icon;
            const isActive = visibleAdminTab === tab.id;
            return (
              <React.Fragment key={tab.id}>
              {tab.groupHeading && <p className="admin-workspace-nav-group" aria-hidden="true">{tab.groupHeading}</p>}
              <button
                type="button"
                aria-current={isActive ? "page" : undefined}
                data-admin-visual-nav-item="true"
                data-admin-visual-nav-active={isActive ? 'true' : 'false'}
                onClick={() => setAdminTab(tab.id)}
                className="admin-workspace-nav-button w-full min-w-0 px-3 py-2 rounded-lg border text-left flex items-center justify-between gap-2 cursor-pointer transition-colors"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <IconComp className={`w-4 h-4 shrink-0 ${isActive ? 'text-slate-950' : 'text-emerald-400'}`} />
                  <span className="min-w-0 break-words">{adminWorkspaceNavigationLabel(tab.label)}</span>
                </div>
                {tab.count !== undefined && tab.count > 0 && (
                  <span className={`shrink-0 px-2 py-0.5 rounded-full text-[10px] font-black ${isActive ? 'bg-slate-950 text-emerald-400' : 'bg-slate-900 text-slate-300'}`}>
                    {tab.count}
                  </span>
                )}
              </button>
              </React.Fragment>
            );
          })}
        </div>

        <div className="admin-mobile-section-picker">
          <label htmlFor="geostore-admin-mobile-section">
            {studioAppearance && <span className="admin-studio-mobile-icon" data-admin-mobile-module-icon={visibleAdminTab} aria-hidden="true"><CurrentAdminModuleIcon /></span>}
            <span>სექციაზე გადასვლა</span>
            {studioAppearance && Number(currentAdminNavigationItem?.count) > 0 && <span className="admin-studio-mobile-count" aria-hidden="true">{currentAdminNavigationItem.count}</span>}
          </label>
          <select
            id="geostore-admin-mobile-section"
            aria-label="ადმინისტრატორის სექციის არჩევა"
            value={visibleAdminTab}
            onChange={(event) => setAdminTab(event.target.value)}
          >
            {adminNavigationGroups.map(group => (
              <optgroup key={group.id} label={group.label}>
                {group.items.map(tab => <option key={tab.id} value={tab.id}>{adminWorkspaceNavigationLabel(tab.label)}</option>)}
              </optgroup>
            ))}
          </select>
        </div>

        <button type="button"
          onClick={() => { if (typeof handleLogout === 'function') handleLogout(); }} 
          aria-label="სისტემიდან გასვლა"
          className="admin-video-logout w-full border px-4 py-3 text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
        >
          <LogOut className="w-4 h-4 shrink-0" /> <span>გასვლა</span>
        </button>
      </div>

      {/* 🖥️ MAIN CONTENT AREA */}
      <div className="admin-workspace-main flex-1 w-full min-w-0 space-y-4">
        {studioAppearance && <AdminEmeraldToolbar key={visibleAdminTab} items={visibleAdminNavigationItems} onNavigate={setAdminTab} isOwner={isOwner} />}

        <div data-admin-visual-header="true" className="w-full min-w-0 border rounded-xl admin-studio-page-header gap-3">
          <div className="admin-pro-page-identity">
            {currentAdminNavigationGroup && <span className={studioAppearance ? "admin-pro-section-context sr-only" : "admin-pro-section-context"}>{currentAdminNavigationGroup.label}</span>}
            <h2 className="text-base sm:text-lg font-black text-white tracking-tight">
              {studioAppearance && <span className="admin-studio-module-title-icon" data-admin-title-module-icon={visibleAdminTab} aria-hidden="true"><CurrentAdminModuleIcon /></span>}
              {referenceCommand ? 'მთავარი დაფა' : currentAdminNavigationLabel}
            </h2>
            <p className="admin-pro-access-caption text-xs mt-1">
              {isOwner ? (studioAppearance ? 'GEOSTORE ადმინისტრაციული პანელი' : 'მთავარი ადმინისტრატორი · სრული სისტემური წვდომა') : `თანამშრომელი · ${adminAccess?.display_name || STAFF_ROLE_LABELS[adminAccess?.role] || 'მომხმარებელი'}`}
            </p>
          </div>
          {showStorefrontActions && <div aria-label="მაღაზიის დიზაინის მოქმედებები" role="group" className="admin-pro-header-actions grid w-full min-w-0 grid-cols-2 items-stretch gap-2 lg:flex lg:w-auto lg:flex-row lg:items-center">
            {hasModulePermission('settings') && (
              <button
                type="button"
                onClick={() => { if (!nexusUnappliedEdits && typeof onSaveStorefrontDraft === 'function') onSaveStorefrontDraft(); }}
                disabled={categoryHasUnappliedEdits || storefrontDraftBusy || storefrontPublishBusy || bannerHasUnappliedEdits || nexusUnappliedEdits || typeof onSaveStorefrontDraft !== 'function'}
                className="min-w-0 rounded-xl bg-slate-700 px-2.5 py-2.5 text-[11px] font-black leading-snug text-white transition hover:bg-slate-600 disabled:cursor-wait disabled:opacity-50 sm:px-4 sm:text-xs"
              >
                {storefrontDraftBusy ? 'მონახაზის შენახვა...' : 'მონახაზის შენახვა'}
              </button>
            )}
            {isOwner && (
              <button
                type="button"
                onClick={() => { if (!nexusUnappliedEdits && typeof onPublishStorefront === 'function') onPublishStorefront(); }}
                disabled={categoryHasUnappliedEdits || storefrontDraftBusy || storefrontPublishBusy || bannerHasUnappliedEdits || nexusUnappliedEdits || typeof onPublishStorefront !== 'function'}
                className="min-w-0 rounded-xl bg-emerald-500 px-2.5 py-2.5 text-[11px] font-black leading-snug text-slate-950 transition hover:bg-emerald-400 disabled:cursor-wait disabled:opacity-50 sm:px-4 sm:text-xs"
              >
                {storefrontPublishBusy ? 'გამოქვეყნება...' : 'ცვლილებების გამოქვეყნება'}
              </button>
            )}
          </div>}
        </div>

        {!isOwner && (
          <section className="rounded-2xl border border-emerald-500/20 bg-gradient-to-r from-slate-900 via-slate-900/95 to-emerald-950/30 p-4 sm:p-5 shadow-lg">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[.18em] text-emerald-300">STAFF ACCESS</p>
                <h3 className="mt-1 text-sm font-black text-white">{STAFF_ROLE_LABELS[adminAccess?.role] || 'თანამშრომელი'} · აქტიური მოდულები</h3>
                <p className="mt-1 text-[11px] text-slate-400">წვდომა მოწმდება Supabase-ში; ბრაუზერის ლოკალური ჩანაწერები უფლებებს არ განსაზღვრავს.</p>
              </div>
              <span className="shrink-0 rounded-xl border border-emerald-400/25 bg-emerald-400/10 px-3 py-2 text-xs font-black text-emerald-200">
                {STAFF_PERMISSION_OPTIONS.filter((permission) => hasModulePermission(permission.key)).length} მოდული
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {STAFF_PERMISSION_OPTIONS.filter((permission) => hasModulePermission(permission.key)).map((permission) => (
                <span key={permission.key} className="rounded-lg border border-emerald-400/20 bg-slate-950/70 px-3 py-1.5 text-[11px] font-bold text-emerald-100">
                  {permission.label}
                </span>
              ))}
            </div>
          </section>
        )}

        {(visibleAdminTab === 'command' || adminContentTab === 'command') && (
          <section className="admin-command-center space-y-3 sm:space-y-5" aria-labelledby={referenceCommand ? "admin-reference-operations-label" : "admin-command-title"}>
            {referenceCommand && <AdminEmeraldOverview orders={orders} ordersVerified={ordersVerifiedForReports} verified={ordersVerifiedForReports && hasModulePermission('analytics')} reportingDay={businessReportingDay} netProfit={verifiedFinanceSnapshot ? financialOverview.netProfit : null} period={analyticsPeriod} products={hasProductsPermission ? products : null} lowStock={hasProductsPermission && replenishmentSummaryVerified ? commandCenterLowStockGroups : null} Thumbnail={AdminThumbnail} getOrderStatus={getOrderStatusFilterKey} onNavigate={setAdminTab} canNavigate={canAccessAdminTab} />}
            <CommandOperationsContainer className={referenceCommand ? "admin-reference-operations" : "space-y-3 sm:space-y-5"}>
              {referenceCommand && <summary id="admin-reference-operations-label" className="admin-reference-operations-summary" onClick={activateAdminCommandDisclosure}><span className="admin-reference-operations-row"><span><Activity size={18} aria-hidden="true"/> დღის ამოცანები და ოპერაციული კონტროლი</span><span className="admin-reference-operations-hint">დეტალები</span></span></summary>}
            <div className="admin-reference-operations-body space-y-3 sm:space-y-5">
            <div className="admin-command-hero admin-pro-overview-intro rounded-xl border p-3 sm:p-4 admin-studio-overview-intro">
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
                <div className="min-w-0">
                  
                  <h3 id="admin-command-title" className="text-lg font-bold tracking-normal">დღის ამოცანები</h3>
                  <p className="mt-1 max-w-2xl text-[11px] sm:text-xs leading-5 text-slate-300">ახალი შეკვეთები, საყურადღებო მოთხოვნები და მარაგის საჭიროებები.</p>
                </div>
                <button type="button" onClick={() => setAdminTab('analytics')} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-emerald-300/30 bg-slate-950/50 px-4 py-3 text-xs font-black text-emerald-200 transition hover:bg-emerald-400/10">
                  <BarChart3 className="h-4 w-4" /> ფინანსური ანალიტიკა
                </button>
              </div>
            </div>

            <div className="admin-command-kpis grid grid-cols-2 2xl:grid-cols-4 gap-2 sm:gap-3" aria-label="მთავარი ოპერაციული მაჩვენებლები">
              <button type="button" onClick={() => setAdminTab('orders')} data-admin-kpi-tone="primary" className="admin-command-kpi group min-w-0 text-left rounded-xl border p-3 sm:p-4">
                <span className="flex min-w-0 items-start justify-between gap-1.5 text-[11px] leading-4 font-bold text-slate-300"><span>ახალი შეკვეთები</span><PackageCheck className="h-4 w-4 shrink-0 text-emerald-300" /></span>
                <strong className="mt-2 block text-2xl sm:text-3xl font-black tabular-nums text-white">{ordersVerifiedForReports ? commandCenterNewOrders.length : "—"}</strong>
                <span className="mt-1 block break-words text-[10px] leading-4 text-slate-400">{ordersVerifiedForReports ? `მოლოდინში: ${commandCenterPendingOrders.length} შეკვეთა` : "მონაცემები ჯერ არ დადასტურებულა"}</span>
              </button>
              <button type="button" onClick={() => setAdminTab('support')} data-admin-kpi-tone="warning" className="admin-command-kpi group min-w-0 text-left rounded-xl border p-3 sm:p-4">
                <span className="flex min-w-0 items-start justify-between gap-1.5 text-[11px] leading-4 font-bold text-slate-300"><span>ვადაგადაცილებული მოთხოვნები</span><HelpCircle className="h-4 w-4 shrink-0 text-amber-300" /></span>
                <strong className="mt-2 block text-2xl sm:text-3xl font-black tabular-nums text-white">{commandCenterSupportVerified ? commandCenterOverdueTickets.length : "—"}</strong>
                <span className="mt-1 block break-words text-[10px] leading-4 text-slate-400">{supportTicketsError ? "ჩატვირთვის შეცდომა" : !commandCenterSupportVerified ? "მონაცემები დასადასტურებელია" : "ღიაა 24 საათზე მეტხანს"}</span>
              </button>
              <button type="button" onClick={() => setAdminTab('replenishment')} data-admin-kpi-tone="danger" className="admin-command-kpi group min-w-0 text-left rounded-xl border p-3 sm:p-4">
                <span className="flex min-w-0 items-start justify-between gap-1.5 text-[11px] leading-4 font-bold text-slate-300"><span>დაბალი მარაგი</span><Store className="h-4 w-4 shrink-0 text-rose-300" /></span>
                <strong className="mt-2 block text-2xl sm:text-3xl font-black tabular-nums text-white">{replenishmentSettingsReady && !replenishmentError ? commandCenterLowStockPositions.length : "—"}</strong>
                <span className="mt-1 block break-words text-[10px] leading-4 text-slate-400">{replenishmentSettingsReady && !replenishmentError ? "შესავსები პოზიციები" : "პარამეტრები დასადასტურებელია"}</span>
              </button>
              <button type="button" onClick={() => setAdminTab('discounts')} data-admin-kpi-tone="info" className="admin-command-kpi group min-w-0 text-left rounded-xl border p-3 sm:p-4">
                <span className="flex min-w-0 items-start justify-between gap-1.5 text-[11px] leading-4 font-bold text-slate-300"><span>აქციები იწურება</span><Zap className="h-4 w-4 shrink-0 text-sky-300" /></span>
                <strong className="mt-2 block text-2xl sm:text-3xl font-black tabular-nums text-white">{flashSaleAdminSummary.expiringCount || 0}</strong>
                <span className="mt-1 block break-words text-[10px] leading-4 text-slate-400">მომდევნო 24 საათში</span>
              </button>
            </div>

            

            <div className="admin-command-panels grid grid-cols-1 xl:grid-cols-2 gap-2.5 sm:gap-4">
              <div className="admin-command-panel min-w-0 rounded-2xl border p-3 sm:p-5">
                <div className="mb-3 flex min-w-0 items-start justify-between gap-2">
                  <div className="min-w-0"><h4 className="text-xs sm:text-sm font-black text-white">შეკვეთების რიგი</h4><p className="mt-1 break-words text-[10px] leading-4 text-slate-400">ახალი და დამუშავების პროცესში მყოფი შეკვეთები</p></div>
                  <button type="button" onClick={() => setAdminTab('orders')} className="shrink-0 rounded-lg border border-emerald-400/25 px-3 py-2 text-[11px] font-bold text-emerald-200 hover:bg-emerald-400/10">ყველა</button>
                </div>
                {!ordersVerifiedForReports ? (
                  <p role="status" className="admin-workspace-command-notice rounded-xl border border-amber-400/30 bg-amber-500/10 p-3 text-xs text-amber-200">{ordersError ? "შეკვეთების ჩატვირთვა ვერ მოხერხდა. გახსენით შეკვეთების სექცია." : "შეკვეთების მონაცემები ჯერ არ დადასტურებულა."}</p>
                ) : commandCenterPendingOrders.length === 0 ? (
                  <p className="rounded-xl border border-slate-700/70 bg-slate-950/50 p-4 text-xs text-slate-400">ამჟამად დასამუშავებელი შეკვეთები არ არის.</p>
                ) : (
                  <div className="space-y-2">
                    {commandCenterPendingOrders.slice(0, 5).map(order => (
                      <button type="button" key={String(order.id)} onClick={() => setAdminTab('orders')} className="flex w-full min-w-0 items-center justify-between gap-3 rounded-xl border border-slate-700/70 bg-slate-950/45 p-3 text-left transition hover:border-emerald-400/40">
                        <span className="min-w-0"><strong className="admin-workspace-command-row-title block text-xs text-white">#{order.id} · {order.customerName || 'მომხმარებელი'}</strong><span className="mt-1 block text-[10px] text-slate-400">{order.status || 'სტატუსი უცნობია'}</span></span>
                        <span data-admin-command-status="primary" className="shrink-0 rounded-full bg-emerald-400/10 px-2.5 py-1 text-[10px] font-bold text-emerald-200">ნახვა</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="admin-command-panel min-w-0 rounded-2xl border p-3 sm:p-5">
                <div className="mb-3 flex min-w-0 items-start justify-between gap-2">
                  <div className="min-w-0"><h4 className="text-xs sm:text-sm font-black text-white">მხარდაჭერის პრიორიტეტები</h4><p className="mt-1 break-words text-[10px] leading-4 text-slate-400">ღია მოთხოვნები და 24 საათზე ძველი ტიკეტები</p></div>
                  <button type="button" onClick={() => setAdminTab('support')} className="shrink-0 rounded-lg border border-amber-400/25 px-3 py-2 text-[11px] font-bold text-amber-200 hover:bg-amber-400/10">ყველა</button>
                </div>
                {supportTicketsError ? (
                  <p role="alert" className="rounded-xl border border-rose-400/30 bg-rose-500/10 p-4 text-xs text-rose-200">მხარდაჭერის მონაცემები ვერ ჩაიტვირთა. გახსენით მხარდაჭერის განყოფილება და შეამოწმეთ კავშირი.</p>
                ) : !commandCenterSupportVerified ? (
                  <p role="status" className="admin-workspace-command-notice rounded-xl border border-amber-400/30 bg-amber-500/10 p-3 text-xs text-amber-200">მხარდაჭერის მონაცემები ჯერ არ დადასტურებულა.</p>
                ) : commandCenterOpenTickets.length === 0 ? (
                  <p className="rounded-xl border border-slate-700/70 bg-slate-950/50 p-4 text-xs text-slate-400">ღია მხარდაჭერის მოთხოვნები არ არის.</p>
                ) : (
                  <div className="space-y-2">
                    {commandCenterOpenTickets.slice(0, 5).map(ticket => {
                      const isOverdue = commandCenterOverdueTickets.some(item => String(item.id) === String(ticket.id));
                      return (
                        <button type="button" key={String(ticket.id)} onClick={() => setAdminTab('support')} className="flex w-full min-w-0 items-center justify-between gap-3 rounded-xl border border-slate-700/70 bg-slate-950/45 p-3 text-left transition hover:border-amber-400/40">
                          <span className="min-w-0"><strong className="admin-workspace-command-row-title block text-xs text-white">{ticket.subject || 'მხარდაჭერის მოთხოვნა'}</strong><span className="mt-1 block text-[10px] text-slate-400">{ticket.customerName || ticket.email || 'მომხმარებელი'}</span></span>
                          <span data-admin-command-status={isOverdue ? "warning" : "neutral"} className={`max-w-[45%] shrink-0 break-words rounded-full px-2 py-1 text-right text-[10px] leading-4 font-bold ${isOverdue ? 'bg-amber-400/15 text-amber-200' : 'bg-slate-800 text-slate-300'}`}>{isOverdue ? 'ვადაგადაცილებული' : ticket.status}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="admin-command-panel min-w-0 rounded-2xl border p-3 sm:p-5">
                <div className="mb-3 flex min-w-0 items-start justify-between gap-2">
                  <div className="min-w-0"><h4 className="text-xs sm:text-sm font-black text-white">მარაგის კონტროლი</h4><p className="mt-1 break-words text-[10px] leading-4 text-slate-400">შევსების ინდივიდუალური ზღვრების მიხედვით</p></div>
                  <button type="button" onClick={() => setAdminTab('replenishment')} className="shrink-0 rounded-lg border border-rose-400/25 px-3 py-2 text-[11px] font-bold text-rose-200 hover:bg-rose-400/10">შევსების გეგმა</button>
                </div>
                {!replenishmentSettingsReady || replenishmentError ? (
                  <p role="status" className="admin-workspace-command-notice rounded-xl border border-amber-400/30 bg-amber-500/10 p-3 text-xs text-amber-200">მარაგის პარამეტრები ჯერ არ დადასტურებულა. გახსენით შევსების გეგმა.</p>
                ) : commandCenterLowStockGroups.length === 0 ? (
                  <p className="rounded-xl border border-slate-700/70 bg-slate-950/50 p-4 text-xs text-slate-400">შევსების საჭიროების მქონე პოზიციები არ იძებნება.</p>
                ) : (
                  <div className="space-y-2">
                    {commandCenterLowStockGroups.slice(0, 5).map(group => (
                      <div key={group.key} className="flex min-w-0 items-center justify-between gap-3 rounded-xl border border-slate-700/70 bg-slate-950/45 p-3">
                        <span className="min-w-0"><strong className="admin-workspace-command-row-title block text-xs text-white">{group.name}</strong><span className="mt-1 block break-words text-[10px] text-slate-400">{group.positions.map(position => position.variantName).filter(Boolean).join(', ') || group.sku}</span></span>
                        <span data-admin-command-status="danger" className="shrink-0 rounded-full bg-rose-400/10 px-2.5 py-1 text-[10px] font-bold text-rose-200">{group.positions.length} პოზიცია</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="admin-command-panel min-w-0 rounded-2xl border p-3 sm:p-5">
                <div className="mb-3 flex min-w-0 items-start justify-between gap-2">
                  <div className="min-w-0"><h4 className="text-xs sm:text-sm font-black text-white">ბოლო მოვლენები</h4><p className="mt-1 break-words text-[10px] leading-4 text-slate-400">შეკვეთებისა და მხარდაჭერის უახლესი ჩანაწერები</p></div>
                  <Activity className="h-5 w-5 text-sky-300" />
                </div>
                {commandCenterRecentEvents.length === 0 ? (
                  <p className="rounded-xl border border-slate-700/70 bg-slate-950/50 p-4 text-xs text-slate-400">მოვლენების ისტორია ჯერ არ არის ხელმისაწვდომი.</p>
                ) : (
                  <div className="space-y-2">
                    {commandCenterRecentEvents.map(event => (
                      <button type="button" key={event.id} onClick={() => setAdminTab(event.tab)} className="flex w-full min-w-0 items-center justify-between gap-3 rounded-xl border border-slate-700/70 bg-slate-950/45 p-3 text-left transition hover:border-sky-400/40">
                        <span className="min-w-0"><strong className="admin-workspace-command-row-title block text-xs text-white">{event.title}</strong><span className="mt-1 block text-[10px] text-slate-400">{event.kind} · {event.detail}</span></span>
                        <time dateTime={new Date(event.timestamp).toISOString()} className="max-w-[45%] shrink-0 break-words text-right text-[10px] leading-4 text-slate-500">{new Date(event.timestamp).toLocaleString('ka-GE', { dateStyle: 'short', timeStyle: 'short' })}</time>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
            </div>
            </CommandOperationsContainer>
          </section>
        )}

        {(visibleAdminTab === 'inventory' || adminContentTab === 'inventory') && (
          <section className="admin-inventory-panel min-w-0 space-y-4 rounded-xl border p-3 sm:p-4" data-admin-inventory-view="history" aria-labelledby="admin-inventory-title" aria-busy={inventoryMovementLoading}>
            <div className="flex flex-col xl:flex-row xl:items-end xl:justify-between gap-4 border-b border-emerald-500/20 pb-5">
              <div className="min-w-0">
                <p className="text-[10px] font-black uppercase tracking-[.2em] text-emerald-400">მარაგების კონტროლი</p>
                <h3 id="admin-inventory-title" className="mt-1 text-lg sm:text-xl font-black text-white">მარაგის მოძრაობების ისტორია</h3>
                <p className="mt-1 max-w-2xl text-xs leading-5 text-slate-400">{adminVisualDesign.content.inventoryDescription}</p>
              </div>
              <div role="group" aria-label="მარაგის ისტორიის ფილტრები" className="admin-inventory-history-toolbar flex w-full flex-col sm:flex-row gap-2 xl:max-w-xl">
                <input
                  type="search"
                  list="admin-workspace-inventory-products"
                  value={inventoryMovementProductQuery}
                  onChange={event => setInventoryMovementProductQuery(event.target.value)}
                  onKeyDown={event => {
                    if (event.key === 'Enter') {
                      const nextFilter = inventoryMovementProductQuery.trim();
                      if (nextFilter === inventoryMovementProductFilter) void fetchInventoryMovements(null, false);
                      else setInventoryMovementProductFilter(nextFilter);
                    }
                  }}
                  placeholder="პროდუქტის ID ან სიის არჩევა"
                  aria-label="პროდუქტის ID-ით ფილტრაცია"
                  className="min-w-0 flex-1 rounded-xl border border-emerald-500/25 bg-slate-950 px-3 py-3 text-xs font-semibold text-white placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none"
                />
                <datalist id="admin-workspace-inventory-products">
                  {(products || []).filter(product => product?.id != null).map(product => <option key={String(product.id)} value={String(product.id)} label={`${product.name || "უსახელო პროდუქტი"}${product.sku ? " · " + product.sku : ""}`} />)}
                </datalist>
                <button
                  type="button"
                  onClick={() => {
                    const nextFilter = inventoryMovementProductQuery.trim();
                    if (nextFilter === inventoryMovementProductFilter) void fetchInventoryMovements(null, false);
                    else setInventoryMovementProductFilter(nextFilter);
                  }}
                  disabled={inventoryMovementLoading}
                  className="min-h-11 rounded-xl bg-emerald-500 px-4 py-3 text-xs font-black text-slate-950 transition hover:bg-emerald-400 disabled:opacity-50"
                >ფილტრი</button>
                <button
                  type="button"
                  onClick={() => void fetchInventoryMovements(null, false)}
                  disabled={inventoryMovementLoading}
                  className="admin-stock-refresh min-h-11 border px-4 py-3 text-xs font-semibold disabled:opacity-50"
                >{inventoryMovementLoading ? 'იტვირთება…' : 'განახლება'}</button>
              </div>
            </div>
            {inventoryMovementProductFilter && <div className="admin-workspace-inventory-filter-state"><span>აქტიური ფილტრი: {(products || []).find(product => String(product.id) === inventoryMovementProductFilter)?.name || inventoryMovementProductFilter}</span><button type="button" onClick={() => { setInventoryMovementProductQuery(''); setInventoryMovementProductFilter(''); }}>გასუფთავება</button></div>}
            <p className="admin-workspace-inventory-hint">მაჩვენებლები ასახავს მხოლოდ ჩატვირთულ ჩანაწერებს, არა სრულ ისტორიულ ჯამს.</p>

            <div data-admin-pro-inventory-summary="history" className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="admin-inventory-history-metric rounded-2xl border border-white/5 bg-slate-950/70 p-4">
                <p className="text-[10px] font-bold text-slate-400">ჩატვირთული ჩანაწერები</p>
                <strong className="mt-2 block text-2xl font-black tabular-nums text-white">{inventoryMovementRows.length}</strong>
              </div>
              <div className="admin-inventory-history-metric rounded-2xl border border-emerald-500/15 bg-emerald-500/5 p-4">
                <p className="text-[10px] font-bold text-slate-400"><TrendingUp aria-hidden="true" className="admin-pro-inventory-icon" /> მარაგის ზრდის ჩანაწერები</p>
                <strong className="mt-2 block text-2xl font-black tabular-nums text-emerald-300">{inventoryMovementRows.filter(row => Number(row.quantity_delta) > 0).length}</strong>
              </div>
              <div className="admin-inventory-history-metric rounded-2xl border border-rose-500/15 bg-rose-500/5 p-4">
                <p className="text-[10px] font-bold text-slate-400"><Activity aria-hidden="true" className="admin-pro-inventory-icon" /> მარაგის შემცირების ჩანაწერები</p>
                <strong className="mt-2 block text-2xl font-black tabular-nums text-rose-300">{inventoryMovementRows.filter(row => Number(row.quantity_delta) < 0).length}</strong>
              </div>
            </div>

            {inventoryMovementError && (
              <div role="alert" className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-xs leading-5 text-rose-200">
                მარაგის ისტორიის ჩატვირთვა ვერ მოხერხდა: {inventoryMovementError}. {inventoryMovementRows.length > 0 ? 'სცადეთ „მეტი ჩანაწერის ჩატვირთვა“ ხელახლა.' : 'სცადეთ „განახლება“ ხელახლა.'}
              </div>
            )}

            {inventoryMovementLoading && inventoryMovementRows.length === 0 ? (
              <div role="status" className="rounded-2xl border border-white/5 bg-slate-950/50 p-8 text-center text-xs font-bold text-slate-400" data-admin-pro-feedback="loading"><span aria-hidden="true" className="admin-pro-loading-indicator" />მარაგის ისტორია იტვირთება…</div>
            ) : inventoryMovementRows.length === 0 && !inventoryMovementError ? (
              <div className="rounded-2xl border border-dashed border-emerald-500/25 bg-slate-950/40 p-8 text-center">
                <Layers className="mx-auto h-8 w-8 text-emerald-400" />
                <p className="mt-3 text-sm font-black text-white">ჩანაწერები ჯერ არ არის</p>
                <p className="mt-1 text-xs text-slate-400">{inventoryMovementProductFilter ? 'ამ პროდუქტის ჩატვირთულ ისტორიაში ცვლილებები არ მოიძებნა.' : 'მარაგის ახალი მოძრაობები აქ გამოჩნდება, როცა სისტემაში ჩაიწერება.'}</p>
              </div>
            ) : inventoryMovementRows.length > 0 && (
              <>
              <p className="admin-unified-inventory-scroll-hint">ცხრილის დამატებითი სვეტების სანახავად გადაახვიეთ გვერდზე.</p>
              <div className="admin-inventory-table-scroll overflow-x-auto rounded-2xl border border-emerald-500/15" role="region" aria-label="მარაგის მოძრაობების ცხრილი — ჰორიზონტალური გადახვევა" tabIndex={0}>
                <table data-admin-pro-inventory-table="true" className="w-full text-left text-xs">
                  <thead className="bg-slate-950 text-[10px] uppercase tracking-wide text-slate-400">
                    <tr>
                      <th className="px-4 py-3">თარიღი</th>
                      <th className="px-4 py-3">პროდუქტი / ვარიანტი</th>
                      <th className="px-4 py-3">მარაგი</th>
                      <th className="px-4 py-3">ცვლილება</th>
                      <th className="px-4 py-3">მიზეზი</th>
                      <th className="px-4 py-3">შეკვეთა</th>
                      <th className="px-4 py-3">ადმინისტრატორი</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {inventoryMovementRows.map(movement => (
                      <tr key={movement.id} className="admin-inventory-movement-row bg-slate-900/60 transition hover:bg-slate-800/70">
                        <td className="whitespace-nowrap px-4 py-3 text-slate-400">{movement.occurred_at ? new Date(movement.occurred_at).toLocaleString('ka-GE', { dateStyle: 'short', timeStyle: 'short' }) : '—'}</td>
                        <td className="px-4 py-3">
                          <strong className="admin-workspace-inventory-name block max-w-[260px] text-white">{movement.product_name || movement.product_id}</strong>
                          <span className="mt-1 block text-[10px] text-slate-400">{movement.variant_name || movement.variant_id || 'ძირითადი მარაგი'}</span>
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 font-bold tabular-nums text-slate-300">{movement.before_quantity} → {movement.after_quantity}</td>
                        <td data-admin-pro-inventory-delta={Number(movement.quantity_delta) > 0 ? "increase" : Number(movement.quantity_delta) < 0 ? "decrease" : "neutral"} className={`whitespace-nowrap px-4 py-3 font-black tabular-nums ${Number(movement.quantity_delta) > 0 ? 'text-emerald-300' : Number(movement.quantity_delta) < 0 ? 'text-rose-300' : 'text-slate-400'}`}>{Number(movement.quantity_delta) > 0 ? '+' : ''}{movement.quantity_delta}</td>
                        <td className="px-4 py-3 text-slate-300">
                          {movement.reason === 'order_deduction' ? 'შეკვეთის გაფორმება' :
                           movement.reason === 'order_cancellation' ? 'შეკვეთის გაუქმება' :
                           movement.reason === 'order_reactivation' ? 'შეკვეთის რეაქტივაცია' :
                           movement.reason === 'manual_adjustment' ? 'ადმინისტრატორის ცვლილება' :
                           movement.reason === 'product_created' ? 'პროდუქტის დამატება' :
                           movement.reason === 'product_deleted' ? 'პროდუქტის წაშლა' : 'სხვა ცვლილება'}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-emerald-300">{movement.related_order_id ? `#${movement.related_order_id}` : '—'}</td>
                        <td className="whitespace-nowrap px-4 py-3 text-slate-400">{movement.actor_id ? String(movement.actor_id).slice(0, 8) : 'სტუმარი / სისტემა'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              </>
            )}

            {inventoryMovementHasMore && (
              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={() => void fetchInventoryMovements(inventoryMovementCursor, true)}
                  disabled={inventoryMovementLoading}
                  className="min-h-11 rounded-xl border border-emerald-500/30 bg-slate-950 px-5 py-3 text-xs font-black text-emerald-300 transition hover:bg-emerald-500/10 disabled:opacity-50"
                >{inventoryMovementLoading ? 'იტვირთება…' : 'მეტი ჩანაწერის ჩატვირთვა'}</button>
              </div>
            )}
          </section>
        )}

        {(visibleAdminTab === 'replenishment' || adminContentTab === 'replenishment') && (
          <section className="admin-inventory-panel min-w-0 space-y-4 rounded-xl border p-3 sm:p-4" data-admin-inventory-view="planning" aria-labelledby="admin-replenishment-title" aria-busy={replenishmentLoading}>
            <div className="admin-video03-heading flex flex-col xl:flex-row xl:items-end xl:justify-between gap-4 border-b border-emerald-500/20 pb-5">
              <div className="min-w-0">
                <p className="text-[10px] font-black uppercase tracking-[.2em] text-emerald-400">მარაგების დაგეგმვა</p>
                <h3 id="admin-replenishment-title" className="mt-1 text-lg sm:text-xl font-black text-white">მარაგის შევსების გეგმა</h3>
                <p className="mt-1 max-w-2xl text-xs leading-5 text-slate-400">დაგეგმეთ შევსება პროდუქტისა და ვარიანტის მიხედვით. სისტემა მარაგს ავტომატურად არ ცვლის.</p>
              </div>
              <div className="admin-video03-search flex w-full min-w-0 flex-col gap-2 sm:flex-row xl:max-w-lg">
                <input type="search" value={replenishmentQuery} onChange={event => { setReplenishmentQuery(event.target.value); setReplenishmentPage(1); }} placeholder="სახელი, SKU, ზომა, ფერი..." aria-label="მარაგის შევსების გეგმის ძიება" className="min-w-0 flex-1 min-h-11 rounded-xl border border-emerald-500/25 bg-slate-950 px-4 py-3 text-xs text-white outline-none focus:border-emerald-400" />
                <button type="button" onClick={refreshInventoryReplenishmentFromToolbar} disabled={replenishmentLoading || Boolean(replenishmentSavingKey)} className="admin-stock-refresh min-h-11 border px-4 py-2 text-xs font-semibold disabled:opacity-50">{replenishmentLoading ? 'იტვირთება…' : 'განახლება'}</button>
              </div>
            </div>
            <div role="group" aria-label="მარაგის შევსების ფილტრები" className="admin-workspace-replenishment-filters">
              <label htmlFor="admin-workspace-replenishment-filter">მარაგის მდგომარეობა</label>
              <select id="admin-workspace-replenishment-filter" value={replenishmentStockFilter} onChange={event => { setReplenishmentStockFilter(event.target.value); setReplenishmentPage(1); }}>
                <option value="all">ყველა პოზიცია</option><option value="low">შევსება საჭიროა</option><option value="out">ამოწურული მარაგი</option><option value="healthy">მარაგი ნორმაშია</option>
              </select>
              <label htmlFor="admin-video03-sort">დახარისხება</label>
              <select id="admin-video03-sort" value={!replenishmentSummaryVerified && replenishmentSort === 'quantity' ? 'priority' : replenishmentSort} onChange={event => { setReplenishmentSort(event.target.value); setReplenishmentPage(1); }}>
                <option value="priority">შევსების პრიორიტეტი</option><option value="quantity" disabled={!replenishmentSummaryVerified}>ყველაზე მეტი შესავსები</option><option value="stock">მარაგი: მცირედან</option><option value="name">დასახელება: ანბანით</option>
              </select>
              {(replenishmentQuery || replenishmentStockFilter !== 'all' || replenishmentSort !== 'priority') && <button type="button" onClick={() => { setReplenishmentQuery(''); setReplenishmentStockFilter('all'); setReplenishmentSort('priority'); setReplenishmentPage(1); }}>ფილტრების გასუფთავება</button>}
              <span role="status">ნაპოვნია {filteredReplenishmentPositions.length} / {replenishmentPositions.length} პოზიცია</span>
            </div>
            <p className="admin-workspace-inventory-hint">{replenishmentSummaryVerified ? 'ჯამური რეკომენდაციები ეფუძნება შენახულ პარამეტრებს; დაუმახსოვრებელი ცვლილებები ჩანს შესაბამის ბარათზე.' : 'შევსების რეკომენდაციები ჯერ არ არის დადასტურებული. განაახლეთ პარამეტრები.'}</p>
            <div data-admin-pro-inventory-summary="planning" className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="admin-video03-summary-card rounded-2xl border p-4" data-admin-video03-tone="warning" data-active={replenishmentStockFilter === 'low' ? 'true' : undefined}>
                <p className="text-xs font-bold">დაბალი მარაგის პოზიციები</p>
                <button type="button" className="admin-video03-summary-action" aria-label="დაბალი მარაგის ფილტრი" aria-pressed={replenishmentStockFilter === 'low'} disabled={!replenishmentSummaryVerified} onClick={() => toggleReplenishmentSummaryFilter('low')}>
                  <strong className="tabular-nums">{replenishmentSummaryVerified ? replenishmentSummary.low : "—"}</strong><span className="admin-video03-summary-symbol"><Truck aria-hidden="true" className="w-5 h-5" /></span><span className="admin-video03-summary-action-label">{replenishmentStockFilter === 'low' ? 'ყველას ნახვა' : 'ნახვა'}<ChevronRight aria-hidden="true" className="w-3 h-3" /></span>
                </button>
              </div>
              <div className="admin-video03-summary-card rounded-2xl border p-4" data-admin-video03-tone="danger" data-active={replenishmentStockFilter === 'out' ? 'true' : undefined}>
                <p className="text-xs font-bold">ნულოვანი მარაგი (ჩატვირთული)</p>
                <button type="button" className="admin-video03-summary-action" aria-label="ამოწურული მარაგის ფილტრი" aria-pressed={replenishmentStockFilter === 'out'} onClick={() => toggleReplenishmentSummaryFilter('out')}>
                  <strong className="tabular-nums">{replenishmentSummary.out}</strong><span className="admin-video03-summary-symbol"><Truck aria-hidden="true" className="w-5 h-5" /></span><span className="admin-video03-summary-action-label">{replenishmentStockFilter === 'out' ? 'ყველას ნახვა' : 'ნახვა'}<ChevronRight aria-hidden="true" className="w-3 h-3" /></span>
                </button>
              </div>
              <div className="admin-video03-summary-card admin-video03-summary-total rounded-2xl border p-4" data-admin-video03-tone="positive">
                <p className="text-xs font-bold">სულ შესავსები ერთეულები</p>
                <strong className="mt-2 block text-2xl font-black tabular-nums">{replenishmentSummaryVerified ? replenishmentSummary.quantity : "—"}</strong>
                <span className="admin-video03-summary-symbol"><PackageCheck aria-hidden="true" className="w-5 h-5" /></span>
                <span className="admin-video03-summary-caption">ყველა პოზიციის ჯამი</span>
              </div>
            </div>
            {replenishmentError && <div role="alert" className="admin-stock-feedback admin-stock-feedback-error border p-3 text-xs leading-5">{replenishmentError}</div>}
            {replenishmentLoading && <p role="status" className="admin-stock-feedback admin-stock-feedback-pending border p-3 text-xs">შევსების პარამეტრები იტვირთება…</p>}
            {!replenishmentSettingsReady && !replenishmentLoading && <p role="status" className="admin-stock-feedback admin-stock-feedback-warning border p-3 text-xs leading-5">სერვერის პარამეტრების ჩატვირთვა ჯერ არ დადასტურებულა. რედაქტირება დროებით შეზღუდულია — სცადეთ „განახლება“.</p>}
            <div className="admin-video03-list space-y-3">
              {filteredReplenishmentPositions.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-emerald-500/25 bg-slate-950/40 p-8 text-center"><Truck className="mx-auto h-8 w-8 text-emerald-400" /><p className="mt-3 text-sm font-black text-white">შესაბამისი მარაგის პოზიცია ვერ მოიძებნა</p><p className="mt-1 text-xs text-slate-400">შეამოწმეთ ძიება ან დაამატეთ პროდუქტის მარაგი.</p></div>
              ) : paginatedReplenishmentPositions.map(position => {
                const draft = replenishmentDrafts[position.key] || {};
                const thresholdValue = draft.threshold ?? position.threshold;
                const targetValue = draft.target ?? position.target;
                const draftPreview = calculateReplenishmentDraftPreview(position.stock, thresholdValue, targetValue);
                const hasUnsavedChanges = Object.prototype.hasOwnProperty.call(replenishmentDrafts, position.key);
                const hasConflict = Boolean(replenishmentConflictKeys[position.key]);
                const coverage = calculateReplenishmentCoverage(position.stock, thresholdValue, targetValue, replenishmentSummaryVerified && !hasConflict);
                return (
                  <article key={position.key} className="admin-replenishment-row grid min-w-0 grid-cols-2 xl:grid-cols-[minmax(0,1.5fr)_repeat(4,minmax(0,.7fr))_auto] gap-2 sm:gap-3 rounded-xl border p-3 sm:p-4">
                    <div className="admin-replenishment-product col-span-2 min-w-0 xl:col-span-1"><strong className="block break-words text-sm font-black text-white">{position.productName}</strong><span className="mt-1 block break-words text-[10px] text-slate-400">{position.sku || position.category || 'პროდუქტი'}{position.variantName ? ' · ' + position.variantName : ' · ძირითადი მარაგი'}</span><span data-admin-pro-replenishment-status={position.isOutOfStock ? "out" : !replenishmentSummaryVerified ? "pending" : !draftPreview.valid ? "invalid" : draftPreview.isLowStock ? "low" : "healthy"} className={`mt-2 inline-flex rounded-full px-2.5 py-1 text-[10px] font-black ${position.isOutOfStock ? 'bg-rose-500/15 text-rose-300' : !draftPreview.valid ? 'bg-rose-500/15 text-rose-200' : draftPreview.isLowStock ? 'bg-amber-500/15 text-amber-200' : 'bg-emerald-500/15 text-emerald-200'}`}>{position.isOutOfStock ? 'მარაგი ამოწურულია' : !replenishmentSummaryVerified ? 'პარამეტრები დასადასტურებელია' : !draftPreview.valid ? 'გადაამოწმეთ პარამეტრები' : draftPreview.isLowStock ? 'შევსება საჭიროა' : 'მარაგი ნორმაშია'}</span></div>
                    <div data-admin-video03-metric="stock" className="admin-replenishment-metric min-w-0 rounded-lg border p-3"><span className="block text-[10px] text-slate-400">არსებული მარაგი</span><strong className="mt-1 block text-lg font-black tabular-nums text-white">{position.stock}</strong>
                      {coverage && <div className="admin-video03-coverage">
                        <div className="admin-video03-coverage-caption"><span>{hasUnsavedChanges ? 'ახალი სამიზნის მიხედვით' : 'სამიზნის შევსება'}</span><b>{coverage.percent}%</b></div>
                        <div className="admin-video03-coverage-track" data-admin-video03-coverage={draftPreview.isLowStock ? 'low' : 'healthy'} role="meter" aria-label="არსებული მარაგის შეფარდება სამიზნე რაოდენობასთან" aria-valuemin={0} aria-valuemax={coverage.target} aria-valuenow={coverage.filled} aria-valuetext={`${position.stock} / ${coverage.target} ერთეული; დაბალი მარაგის ზღვარი ${coverage.threshold}`}>
                          <span className="admin-video03-coverage-fill" aria-hidden="true" style={{width: `${coverage.fillWidth}%`}} />
                          <span className="admin-video03-coverage-threshold" aria-hidden="true" style={{left: `${coverage.thresholdWidth}%`}} />
                        </div>
                      </div>}
                    </div>
                    <div data-admin-replenishment-metric="recommended" className="admin-replenishment-metric rounded-xl border border-emerald-500/15 bg-emerald-500/5 p-3"><span className="block text-[10px] text-slate-400">შესავსები რაოდენობა</span><strong className="mt-1 block text-lg font-black tabular-nums text-emerald-300">{replenishmentSummaryVerified && !hasConflict ? (draftPreview.valid ? draftPreview.suggestedQuantity : '—') : '—'}</strong>
                      {hasUnsavedChanges && !hasConflict && replenishmentSummaryVerified && <span className="admin-video03-preview-label">წინასწარი გამოთვლა</span>}
                    </div>
                    <div className="admin-replenishment-metric min-w-0 rounded-lg border p-3"><label className="block text-[10px] text-slate-400" htmlFor={`replenishment-threshold-${position.key}`}>დაბალი მარაგის ზღვარი</label><input id={`replenishment-threshold-${position.key}`} type="number" disabled={!replenishmentSettingsReady || Boolean(replenishmentSavingKey) || replenishmentLoading} inputMode="numeric" min="0" max="100000" step="1" value={thresholdValue} onChange={event => setReplenishmentDrafts(current => ({ ...current, [position.key]: { ...current[position.key], threshold: event.target.value, expectedUpdatedAt: Object.prototype.hasOwnProperty.call(current[position.key] || {}, 'expectedUpdatedAt') ? current[position.key].expectedUpdatedAt : position.updatedAt } }))} className="mt-1 w-full min-w-0 rounded-lg border border-slate-700 disabled:opacity-60 bg-slate-950 px-2 py-2 text-sm font-bold text-white" /></div>
                    <div className="admin-replenishment-metric min-w-0 rounded-lg border p-3"><label className="block text-[10px] text-slate-400" htmlFor={`replenishment-target-${position.key}`}>სამიზნე მარაგი</label><input id={`replenishment-target-${position.key}`} type="number" disabled={!replenishmentSettingsReady || Boolean(replenishmentSavingKey) || replenishmentLoading} inputMode="numeric" min="1" max="1000000" step="1" value={targetValue} onChange={event => setReplenishmentDrafts(current => ({ ...current, [position.key]: { ...current[position.key], target: event.target.value, expectedUpdatedAt: Object.prototype.hasOwnProperty.call(current[position.key] || {}, 'expectedUpdatedAt') ? current[position.key].expectedUpdatedAt : position.updatedAt } }))} className="mt-1 w-full min-w-0 rounded-lg border border-slate-700 disabled:opacity-60 bg-slate-950 px-2 py-2 text-sm font-bold text-white" /></div>
                    <div className="admin-replenishment-save col-span-2 flex flex-col gap-1 xl:col-span-1"><button type="button" onClick={() => void saveInventoryReplenishmentSetting(position)} disabled={!replenishmentSettingsReady || Boolean(replenishmentSavingKey) || replenishmentLoading || !hasProductsPermission || hasConflict || !draftPreview.valid} aria-busy={replenishmentSavingKey === position.key} className="min-h-11 w-full rounded-xl bg-emerald-500 px-4 py-3 text-xs font-black text-slate-950 transition hover:bg-emerald-400 disabled:cursor-wait disabled:opacity-50">{replenishmentSavingKey === position.key ? 'ინახება…' : 'შენახვა'}</button>{replenishmentSavedKey === position.key && !hasUnsavedChanges && !hasConflict && replenishmentSummaryVerified && <p className="admin-video03-saved-feedback" role="status">პარამეტრები შენახულია</p>}{!draftPreview.valid && <p className="admin-video03-validation" role="alert">შეიყვანეთ მთელი რიცხვები: ზღვარი 0–100000; სამიზნე ზღვარზე მეტი, მაქს. 1000000.</p>}{(hasUnsavedChanges || hasConflict) && <div className="flex flex-wrap items-center gap-2">{hasConflict ? <span className="text-[10px] text-rose-300" role="alert">კონფლიქტი: სერვერის ვერსიის ჩატვირთვა გააუქმებს ამ პოზიციის ძველ ადგილობრივ ცვლილებებს</span> : <span className="text-[10px] text-amber-200" role="status">შეუნახავი ცვლილება</span>}{hasConflict ? <button type="button" disabled={Boolean(replenishmentSavingKey) || replenishmentLoading} onClick={() => void recoverInventoryReplenishmentConflict(position.key)} className="text-[10px] font-bold text-emerald-200 underline underline-offset-2 disabled:opacity-50">სერვერის ვერსიით ჩანაცვლება</button> : <button type="button" disabled={Boolean(replenishmentSavingKey) || replenishmentLoading} onClick={() => setReplenishmentDrafts(current => { const next = { ...current }; delete next[position.key]; return next; })} className="text-[10px] font-bold text-slate-300 underline underline-offset-2 disabled:opacity-50">ცვლილების გაუქმება</button>}</div>}</div>
                  </article>
                );
              })}
            </div>
            {totalReplenishmentPages > 1 && (
              <div className="admin-video03-pagination space-y-3 border-t border-emerald-500/15 pt-4">
                <p className="text-center text-[10px] text-slate-400" aria-live="polite">
                  ნაჩვენებია {(safeReplenishmentPage - 1) * REPLENISHMENT_PER_PAGE + 1}–{Math.min(safeReplenishmentPage * REPLENISHMENT_PER_PAGE, filteredReplenishmentPositions.length)} / {filteredReplenishmentPositions.length} პოზიცია
                </p>
                <nav aria-label="მარაგის შევსების გეგმის გვერდები" className="flex flex-wrap items-center justify-center gap-1.5">
                  <button type="button" onClick={() => setReplenishmentPage(Math.max(1, safeReplenishmentPage - 1))} disabled={safeReplenishmentPage === 1} className="min-h-10 rounded-xl border border-emerald-500/20 px-3 py-2 text-[10px] font-bold text-slate-200 disabled:cursor-not-allowed disabled:opacity-35 hover:border-emerald-400">წინა</button>
                  {replenishmentPaginationItems.map((page, index) => page === '…' ? (
                    <span key={`replenishment-gap-${index}`} className="px-1 text-slate-500" aria-hidden="true">…</span>
                  ) : (
                    <button key={page} type="button" onClick={() => setReplenishmentPage(page)} aria-current={safeReplenishmentPage === page ? 'page' : undefined} className={`min-h-10 min-w-9 rounded-xl border px-3 py-2 text-[10px] font-black transition ${safeReplenishmentPage === page ? 'border-emerald-400 bg-emerald-400 text-slate-950' : 'border-emerald-500/20 text-slate-200 hover:border-emerald-400'}`}>{page}</button>
                  ))}
                  <button type="button" onClick={() => setReplenishmentPage(Math.min(totalReplenishmentPages, safeReplenishmentPage + 1))} disabled={safeReplenishmentPage === totalReplenishmentPages} className="min-h-10 rounded-xl border border-emerald-500/20 px-3 py-2 text-[10px] font-bold text-slate-200 disabled:cursor-not-allowed disabled:opacity-35 hover:border-emerald-400">შემდეგი</button>
                </nav>
              </div>
            )}
            <p className="admin-video03-note text-[10px] leading-5 text-slate-500">საწყისი პარამეტრებია 5 ერთეული (დაბალი მარაგის ზღვარი) და 20 ერთეული (სამიზნე მარაგი). შენახული პარამეტრები გამოიყენება კონკრეტულ პროდუქტზე ან ვარიანტზე. რეკომენდაცია არ ქმნის შესყიდვის შეკვეთას და არ ცვლის მარაგს.</p>
            <p className="admin-video03-note admin-video03-note-warning text-[10px] leading-5 text-amber-200/90">სხვა მოწყობილობაზე შეცვლილი პარამეტრების სანახავად გამოიყენეთ „განახლება“. მოძველებული ვერსიით შენახვა დაიბლოკება; კონფლიქტისას განაახლეთ მონაცემები და საჭიროების შემთხვევაში გააუქმეთ ძველი ცვლილება.</p>
          </section>
        )}

        {visibleAdminTab === 'analytics' && !isOwner && <StaffAnalyticsSummary />}
        {(visibleAdminTab === 'analytics' && isOwner && (adminContentTab === 'analytics' || visibleAdminTab === 'analytics') || visibleAdminTab === 'admin_visual_editor' && isOwner && adminContentTab === 'analytics') && (
          <div className="admin-analytics space-y-6">
            <div className="admin-analytics-toolbar flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 min-w-0 border">
              <div className="admin-analytics-heading min-w-0">
                <h3 className="text-white font-black text-sm">{adminVisualDesign.content.analyticsPeriodTitle}</h3>
                <p className="text-slate-400 text-[10px] mt-1">{adminVisualDesign.content.analyticsPeriodDescription}</p>
              </div>
              <div className="admin-analytics-actions flex w-full min-w-0 flex-col gap-2 sm:w-auto sm:flex-row sm:items-center">
                <label className="sr-only" htmlFor="admin-analytics-period">ანალიტიკის პერიოდი</label>
                <select id="admin-analytics-period" aria-label="ანალიტიკის პერიოდი" value={analyticsPeriod} onChange={e => setAnalyticsPeriod(e.target.value)} className="bg-slate-950 border border-emerald-500/30 text-white rounded-xl px-4 py-3 text-xs font-bold">
                  <option value="all">მთელი პერიოდი</option>
                  <option value="30">ბოლო 30 დღე</option>
                  <option value="90">ბოლო 90 დღე</option>
                  <option value="365">ბოლო 12 თვე</option>
                </select>
                <button type="button" onClick={handleExportAnalytics} disabled={expenseExportBusy || !verifiedFinanceSnapshot || expensesLoading || Boolean(expenseMutationBusy)} aria-busy={expenseExportBusy} className="bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 text-slate-950 rounded-xl px-4 py-3 text-xs font-black inline-flex items-center justify-center gap-2">
                  <Download className="w-4 h-4" /> {expenseExportBusy ? 'CSV ნებართვა მოწმდება…' : 'ანგარიშების CSV ექსპორტი'}
                </button>
              </div>
            </div>
            <p data-admin-pro-finance-state={verifiedFinanceSnapshot ? "verified" : "pending"} role="status" className="admin-workspace-finance-state text-xs text-slate-300">{verifiedFinanceSnapshot ? "შეკვეთებისა და ხარჯების სრული ისტორია დადასტურებულია." : "ანგარიში ნაწილობრივ ან სრულად დაუდასტურებელია."} პერიოდის მიხედვით ნაჩვენებია მხოლოდ შესაბამისი ჩანაწერები.</p>
            {!ordersVerifiedForReports && (
              <div role="alert" aria-live="polite" className="admin-finance-orders-warning rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs leading-relaxed text-amber-200">
                <strong className="block mb-1">შეკვეთების სრული ისტორია არ არის დადასტურებული</strong>
                <p>ბრუნვა და მოგება დროებით არ ჩანს, ფინანსური CSV კი დაბლოკილია, სანამ შეკვეთების ყველა გვერდი და წვდომა სერვერზე არ გადამოწმდება.</p>
                {ordersError && <p className="mt-1">შეკვეთების ჩატვირთვის შეცდომა: {ordersError}</p>}
              </div>
            )}
            {!expensesVerifiedForReports && (
              <div role={expensesError || !hasExpensesPermission ? 'alert' : 'status'} aria-live="polite" className="admin-finance-data-warning rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs leading-relaxed text-amber-200">
                <strong className="block mb-1">{expensesLoading ? 'ხარჯების სრული ისტორია მოწმდება' : 'ხარჯების სრული ისტორია არ არის დადასტურებული'}</strong>
                <p>ხარჯები და წმინდა მოგება დროებით არ ჩანს, ხოლო ფინანსური CSV ექსპორტი დაცულია, სანამ Supabase-დან სრული ხარჯების ისტორია წარმატებით არ ჩაიტვირთება.</p>
                {expensesError && <p className="mt-1">ჩატვირთვის შეცდომა: {expensesError}</p>}
                {!hasExpensesPermission && <p className="mt-1">ფინანსური მონაცემების წაკითხვის უფლება საჭიროა.</p>}
                {expensesLastVerifiedAt && <p className="mt-1">ბოლო წარმატებული შემოწმება: <time dateTime={expensesLastVerifiedAt}>{new Date(expensesLastVerifiedAt).toLocaleString('ka-GE')}</time></p>}
                {hasExpensesPermission && <button type="button" onClick={() => void fetchExpenses()} aria-busy={expensesLoading} className="admin-finance-retry mt-2 min-h-11 rounded-xl border border-amber-500/30 px-4 py-2 text-xs font-bold">ხელახლა გადამოწმება</button>}
              </div>
            )}
            {ordersVerifiedForReports && (financialOverview.deliveredOrdersMissingStatusDate > 0 || financialOverview.deliveredOrdersWithoutStockTracking > 0 || financialOverview.unreconciledDeliveredOrders > 0) && (
              <div role="status" className="admin-finance-reconciliation-warning border px-4 py-3 text-xs leading-relaxed">
                <strong className="block mb-1">შეკვეთების ფინანსური მონაცემების შემოწმება</strong>
                {financialOverview.unreconciledDeliveredOrders > 0 && (
                  <span className="block">{financialOverview.unreconciledDeliveredOrders} ჩაბარებულ შეკვეთაზე დადასტურებული ჯამი არ ემთხვევა პროდუქტის, მომსახურებისა და მიწოდების შემოსავლების გაყოფას. მოგება დროებით არ ითვლება; შეამოწმეთ შეკვეთების დეტალები.</span>
                )}
                {financialOverview.deliveredOrdersMissingStatusDate > 0 && (
                  <span className="block">{financialOverview.deliveredOrdersMissingStatusDate} ჩაბარებულ შეკვეთას სტატუსის ცვლილების თარიღი არ აქვს; პერიოდისთვის გამოყენებულია შეკვეთის შექმნის თარიღი.</span>
                )}
                {financialOverview.deliveredOrdersWithoutStockTracking > 0 && (
                  <span className="block">{financialOverview.deliveredOrdersWithoutStockTracking} ჩაბარებულ შეკვეთაზე მარაგის ჩამოჭრის ჩანაწერი არ არსებობს; ეს ძველი შეკვეთები ფინანსურ ბრუნვაში რჩება, მაგრამ მარაგის ისტორია დადასტურებული არ არის.</span>
                )}
              </div>
            )}
            <p className="text-xs text-slate-400">ფინანსური პერიოდი: თბილისის კალენდარი · მიმდინარე დღე ჩათვლილია.</p>
            {((ordersVerifiedForReports && financialOverview.undatedOrderCount>0) || (expensesVerifiedForReports && financialOverview.undatedExpenseCount>0)) && <p role="status" className="admin-finance-reconciliation-warning border px-4 py-3 text-xs">უცნობი თარიღი: {ordersVerifiedForReports ? financialOverview.undatedOrderCount : '—'} შეკვეთა · {expensesVerifiedForReports ? financialOverview.undatedExpenseCount : '—'} ხარჯი. {analyticsPeriod==='all'?'მთელი პერიოდის ანგარიშში ჩათვლილია, გრაფიკზე თარიღის გარეშე ვერ განთავსდება.':'არჩეული დღეების ანგარიშიდან გამორიცხულია; სრული ისტორიისთვის აირჩიეთ მთელი პერიოდი.'}</p>}
            <h3 className="admin-unified-finance-section-title">ძირითადი ფინანსური მაჩვენებლები</h3>
            <div role="group" aria-label="ძირითადი ფინანსური მაჩვენებლები" className="admin-analytics-kpis grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-3">
              <div data-admin-pro-finance-kpi="revenue" className="admin-analytics-card min-w-0 border space-y-2">
                <p className="text-slate-400 text-xs font-bold flex items-center gap-2"><TrendingUp className="w-4 h-4 text-emerald-400" /> შეკვეთების ბრუნვა</p>
                <p className="admin-analytics-value text-xl sm:text-2xl font-black text-emerald-400">{ordersVerifiedForReports ? financialOverview.totalSalesRevenue.toFixed(2) + ' ₾' : '—'}</p>
                <span className="admin-analytics-note text-[10px] text-emerald-500 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-md">მხოლოდ ჩაბარებული შეკვეთები</span>
              </div>
              <div data-admin-pro-finance-kpi="gross" className="admin-analytics-card min-w-0 border space-y-2">
                <p className="text-slate-400 text-xs font-bold flex items-center gap-2"><DollarSign className="w-4 h-4 text-cyan-400" /> მთლიანი მოგება</p>
                <p className="admin-analytics-value text-xl sm:text-2xl font-black text-cyan-400">{!ordersVerifiedForReports || financialOverview.grossProfit === null ? '—' : financialOverview.grossProfit.toFixed(2) + ' ₾'}</p>
                <span className="admin-analytics-note text-[10px] text-cyan-500 font-bold bg-cyan-500/10 px-2 py-0.5 rounded-md">{financialOverview.unreconciledDeliveredOrders > 0 ? 'შეკვეთების თანხების შეუსაბამობა' : financialOverview.unknownCogsItems > 0 ? 'თვითღირებულება არასრულია' : financialOverview.estimatedCogsItems > 0 ? 'ნაწილობრივ მიმდინარე თვითღირებულებით' : 'შეკვეთაში დაფიქსირებული თვითღირებულება'}</span>
              </div>
              <div data-admin-pro-finance-kpi="expense" className="admin-analytics-card min-w-0 border space-y-2">
                <p className="text-slate-400 text-xs font-bold flex items-center gap-2"><Wallet className="w-4 h-4 text-rose-400" /> სულ ხარჯები</p>
                <p className="admin-analytics-value text-xl sm:text-2xl font-black text-rose-400">{expensesVerifiedForReports ? financialOverview.totalExpenses.toFixed(2) + ' ₾' : '—'}</p>
                <span className="admin-analytics-note text-[10px] text-rose-400 font-bold bg-rose-500/10 px-2 py-0.5 rounded-md">ოპერაციული</span>
              </div>
              <div data-admin-pro-finance-kpi="delivered" className="admin-analytics-card min-w-0 border space-y-2">
                <p className="text-slate-400 text-xs font-bold flex items-center gap-2"><PackageCheck className="w-4 h-4 text-blue-400" /> ჩაბარებული შეკვეთები</p>
                <p className="admin-analytics-value text-xl sm:text-2xl font-black text-blue-400">{ordersVerifiedForReports ? financialOverview.deliveredOrders.length : '—'}</p>
                <span className="admin-analytics-note text-[10px] text-slate-400">მიმდინარე შეკვეთები: {ordersVerifiedForReports ? financialOverview.pipelineOrders.length : "—"}</span>
              </div>
              <div data-admin-pro-finance-kpi="cancelled" className="admin-analytics-card min-w-0 border space-y-2">
                <p className="text-slate-400 text-xs font-bold flex items-center gap-2"><X className="w-4 h-4 text-rose-400" /> გაუქმებული შეკვეთები</p>
                <p className="admin-analytics-value text-xl sm:text-2xl font-black text-rose-400">{ordersVerifiedForReports ? financialOverview.cancelledOrders.length : '—'}</p>
                <span className="admin-analytics-note text-[10px] text-rose-300">ნომინალური ღირებულება: {ordersVerifiedForReports ? financialOverview.cancelledOrderValue.toFixed(2) + " ₾" : "—"} · არ არის დადასტურებული დაბრუნება</span>
              </div>
              <div data-admin-pro-finance-kpi="average" className="admin-analytics-card min-w-0 border space-y-2">
                <p className="text-slate-400 text-xs font-bold flex items-center gap-2"><TrendingUp className="w-4 h-4 text-indigo-400" /> საშუალო შეკვეთა</p>
                <p className="admin-analytics-value text-xl sm:text-2xl font-black text-indigo-400">{ordersVerifiedForReports ? financialOverview.averageOrderValue.toFixed(2) + ' ₾' : '—'}</p>
                <span className="admin-analytics-note text-[10px] text-slate-400">ჩაბარებული შეკვეთების საშუალო ღირებულება</span>
              </div>
              <div data-admin-pro-finance-kpi="addons" className="admin-analytics-card min-w-0 border space-y-2">
                <p className="text-slate-400 text-xs font-bold flex items-center gap-2"><Sparkles className="w-4 h-4 text-violet-400" /> დამატებითი მომსახურებები</p>
                <p className="admin-analytics-value text-xl sm:text-2xl font-black text-violet-300">{ordersVerifiedForReports ? financialOverview.totalAddonRevenue.toFixed(2) + ' ₾' : '—'}</p>
                <span className="admin-analytics-note text-[10px] text-violet-300">შეფუთვა და VIP დაზღვევა · მოგებაში არ არის ჩათვლილი</span>
              </div>
              <div data-admin-pro-finance-kpi="net" data-admin-unified-net={!verifiedFinanceSnapshot || financialOverview.netProfit === null ? "pending" : financialOverview.netProfit < 0 ? "loss" : "nonnegative"} className="admin-analytics-card min-w-0 border space-y-2">
                <p className="text-slate-400 text-xs font-bold flex items-center gap-2"><Sparkles className="w-4 h-4 text-amber-400" /> წმინდა მოგება (Net)</p>
                <p className="admin-analytics-value text-xl sm:text-2xl font-black text-amber-400">{!verifiedFinanceSnapshot || financialOverview.netProfit === null ? '—' : financialOverview.netProfit.toFixed(2) + ' ₾'}</p>
                <span className="admin-analytics-note text-[10px] text-amber-400 font-bold bg-amber-500/10 px-2 py-0.5 rounded-md">{!expensesVerifiedForReports ? 'ხარჯების სრული ისტორია არ არის დადასტურებული' : financialOverview.netProfit === null ? 'მოგება ვერ განისაზღვრება — თვითღირებულება ან შეკვეთების გაყოფა არასრულია' : financialOverview.estimatedCogsItems > 0 ? 'შეფასებითი მოგება — ძველი შეკვეთების თვითღირებულება მიმდინარე ფასითაა' : 'მთლიანი მოგება + მიწოდება − ხარჯები; მომსახურების ხარჯი უცნობია'}</span>
              </div>
            </div>

            <section className="admin-business-comparison min-w-0 border space-y-3" aria-labelledby="admin-business-comparison-title">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="min-w-0">
                  <h3 id="admin-business-comparison-title" className="text-white text-sm font-black">ბიზნესის დინამიკა</h3>
                  <p className="text-xs text-slate-400">თანაბარი სრული პერიოდები · თბილისის დრო · მიმდინარე დღე გამორიცხულია</p>
                </div>
                <select aria-label="შედარების პერიოდი" value={businessComparisonDays} onChange={e => setBusinessComparisonDays(Number(e.target.value))} className="min-h-11 rounded-xl bg-slate-950 border border-emerald-500/30 px-3 text-white text-sm">
                  <option value={7}>7 დღე</option><option value={30}>30 დღე</option><option value={90}>90 დღე</option>
                </select>
              </div>
              {!businessComparison ? <p role="status" className="text-xs text-amber-200">შედარებისთვის საჭიროა შეკვეთების დადასტურებული სრული ისტორია.</p> : <>
                <p className="text-xs text-slate-400">ახლანდელი: {businessComparison.current.from} — {businessComparison.current.to} · წინა: {businessComparison.previous.from} — {businessComparison.previous.to}</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {[{key:'revenue',label:'ჩაბარებული შეკვეთების ბრუნვა',money:true},{key:'orders',label:'ჩაბარებული შეკვეთები',money:false},{key:'averageOrder',label:'საშუალო შეკვეთა',money:true}].map(metric => {
                    const current=businessComparison.current[metric.key], previous=businessComparison.previous[metric.key], change=businessComparison.change[metric.key];
                    const display=value=>value===null?'—':metric.money?value.toFixed(2)+' ₾':String(value);
                    const widths=financeVisualWidths([current,previous]);
                    return <div key={metric.key} className="min-w-0 rounded-xl border border-slate-700 p-3 space-y-1">
                      <p className="text-xs text-slate-400">{metric.label}</p>
                      <strong className="block text-lg font-black tabular-nums text-white break-words">{display(current)}</strong>
                      <p className="text-xs text-slate-300 break-words">წინა: {display(previous)}</p>
                      <p data-finance-change={change===null?"unknown":change>0?"up":change<0?"down":"flat"} className={'text-xs font-bold break-words '+(change===null?'text-slate-400':change>0?'text-emerald-300':change<0?'text-rose-300':'text-slate-300')}>{change===null?'ცვლილება ვერ განისაზღვრა':(change>0?'+':'')+change.toFixed(1)+'%'}</p>
                      {widths && <div className="admin-finance-compare-bars" aria-hidden="true">{['ახლა','წინა'].map((label,index)=><div key={label} className="admin-finance-relief-row"><span>{label}</span><span className="admin-finance-relief-track"><span data-finance-series={index===0?'current':'previous'} style={{width:widths[index]+'%'}} /></span></div>)}</div>}
                    </div>;
                  })}
                </div>
                {businessComparison.missingDates>0 && <p role="status" className="text-xs text-amber-200">შედარება შეჩერებულია: {businessComparison.missingDates} ჩაბარებული შეკვეთის თარიღი ვერ დადასტურდა.</p>}
                {businessComparison.current.missingTotals+businessComparison.previous.missingTotals>0 && <p role="status" className="text-xs text-amber-200">თანხა არასრულია; შესაბამისი პერიოდის ბრუნვა და საშუალო შეკვეთა დამალულია.</p>}
                {businessComparison.current.legacyDates+businessComparison.previous.legacyDates>0 && <p className="text-xs text-amber-200">ძველი შეკვეთების ნაწილზე გამოყენებულია შექმნის თარიღი, რადგან ჩაბარების თარიღი არ არის შენახული.</p>}
              </>}
              <p className="text-xs text-slate-400">ბრუნვა არ არის წმინდა მოგება. ეს შედარება დამოუკიდებელია ზემოთ არჩეული ფინანსური ანგარიშის პერიოდისგან.</p>
            </section>
            <section className="admin-business-comparison min-w-0 border space-y-3" aria-labelledby="admin-business-forecast-title">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="min-w-0">
                  <h3 id="admin-business-forecast-title" className="text-white text-sm font-black">გაყიდვების საორიენტაციო პროგნოზი</h3>
                  <p className="text-xs text-slate-400">ბოლო ოთხი სრული 7-დღიანი პერიოდის საშუალო · თბილისის დრო</p>
                </div>
                <select aria-label="პროგნოზის პერიოდი" value={businessForecastHorizon} onChange={e => setBusinessForecastHorizon(Number(e.target.value))} className="min-h-11 rounded-xl bg-slate-950 border border-emerald-500/30 px-3 text-white text-sm">
                  <option value={7}>7 დღე</option><option value={30}>30 დღე</option>
                </select>
              </div>
              {businessForecast.status==='ready' ? <>
                <p className="text-xs text-slate-400">ისტორია: {businessForecast.historyFrom} — {businessForecast.historyTo} · შეფასება: {businessForecast.forecastFrom} — {businessForecast.forecastTo} · {businessForecast.observedOrders} ჩაბარებული შეკვეთა</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {[{key:'revenue',label:'სავარაუდო ბრუნვა',format:v=>v.toFixed(2)+' ₾'},{key:'orders',label:'სავარაუდო ჩაბარებული შეკვეთები',format:v=>v.toFixed(1)}].map(metric=>{
                    const values=businessForecast[metric.key];
                    const widths=financeVisualWidths([values.low,values.baseline,values.high]);
                    return <div key={metric.key} className="min-w-0 rounded-xl border border-slate-700 p-3 space-y-1">
                      <p className="text-xs text-slate-400">{metric.label}</p>
                      <strong className="block text-lg font-black text-white tabular-nums break-words">{metric.format(values.baseline)}</strong>
                      <p className="text-xs text-slate-300 break-words">ისტორიული დაბალი / მაღალი სცენარი: {metric.format(values.low)} — {metric.format(values.high)}</p>
                      {widths && <div className="admin-finance-forecast-bars" aria-hidden="true">{['დაბალი','საშუალო','მაღალი'].map((label,index)=><div key={label} className="admin-finance-relief-row"><span>{label}</span><span className="admin-finance-relief-track"><span data-finance-series={['low','current','high'][index]} style={{width:widths[index]+'%'}} /></span></div>)}</div>}
                    </div>;
                  })}
                </div>
              </> : <div role="status" className="text-xs text-amber-200 space-y-1">
                <p>{businessForecast.status==='unverified'?'შეკვეთების სრული ისტორია არ არის დადასტურებული.':businessForecast.status==='data-quality'?'პროგნოზი შეჩერებულია: ისტორიული თანხები ან თარიღები არასრულია.':businessForecast.status==='insufficient'?'პროგნოზისთვის ისტორია ჯერ არასაკმარისია. საჭიროა მინიმუმ 28 დღის ისტორია, 12 ჩაბარებული შეკვეთა და მინიმუმ სამი აქტიური კვირა.':'პროგნოზის პერიოდი ვერ დადასტურდა.'}</p>
                {businessForecast.status==='insufficient' && <p>ბოლო 28 დღეში: {businessForecast.observedOrders} შეკვეთა · {businessForecast.activeWeeks}/4 აქტიური კვირა.</p>}
                {businessForecast.status==='data-quality' && <p>უცნობი თარიღები: {businessForecast.missingDates} · არასრული თანხები: {businessForecast.missingTotals} · ჩაბარების თარიღის გარეშე: {businessForecast.legacyDates}</p>}
              </div>}
              <p className="text-xs text-slate-400">ეს არის ისტორიული საშუალოს გაგრძელება და არა გარანტირებული გაყიდვა ან მოგება. დაბალი და მაღალი სცენარები ეფუძნება ისტორიულ კვირებს და არ წარმოადგენს სტატისტიკურ სანდოობის ინტერვალს. დღეს მიმდინარე გაყიდვები არ შედის სასწავლო მონაცემებში; აქციები, სეზონურობა და სამომავლო ცვლილებები არ არის მოდელირებული.</p>
            </section>
            <section className="admin-business-comparison min-w-0 border space-y-3" aria-labelledby="admin-business-customer-title">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="min-w-0"><h3 id="admin-business-customer-title" className="text-white text-sm font-black">მომხმარებლებისა და კატეგორიების ანალიტიკა</h3><p className="text-xs text-slate-400">ჩაბარებული შეკვეთები · სრული დღეები · თბილისის დრო</p></div>
                <select aria-label="მომხმარებლების ანალიტიკის პერიოდი" value={businessCustomerDays} onChange={e=>setBusinessCustomerDays(Number(e.target.value))} className="min-h-11 rounded-xl bg-slate-950 border border-emerald-500/30 px-3 text-white text-sm"><option value={30}>30 დღე</option><option value={90}>90 დღე</option><option value={365}>365 დღე</option></select>
              </div>
              {!businessCustomers ? <p role="status" className="text-xs text-amber-200">საჭიროა შეკვეთების დადასტურებული სრული ისტორია.</p> : businessCustomers.status!=='ready' ? <p role="status" className="text-xs text-amber-200">ანგარიში შეჩერებულია: {businessCustomers.missingDates} ჩაბარებული შეკვეთის თარიღი ვერ დადასტურდა.</p> : <>
                <p className="text-xs text-slate-400">{businessCustomers.from} — {businessCustomers.to} · ჩაბარებული: {businessCustomers.deliveredOrders} · ანგარიშთან დაუკავშირებელი შეკვეთები: {businessCustomers.unlinkedOrders}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2">
                  {[['აქტიური ანგარიშები',businessCustomers.activeAccounts],['პირველად დაფიქსირებული ანგარიშები',businessCustomers.firstObservedAccounts],['ადრე შემძენი ანგარიშები',businessCustomers.returningAccounts],['განმეორებით შემძენი პერიოდში',businessCustomers.repeatInPeriod]].map(([label,value])=><div key={label} className="min-w-0 rounded-xl border border-slate-700 p-3"><p className="text-xs text-slate-400">{label}</p><strong className="text-lg font-black text-white tabular-nums">{value}</strong></div>)}
                </div>
                <div className="admin-finance-share-grid">{[['ადრე შემძენი ანგარიშების წილი',businessCustomers.returningRate],['პერიოდში განმეორებითი შესყიდვა',businessCustomers.repeatRate]].map(([label,value])=>{const share=financeVisualShare(value);return <div key={label} className="admin-finance-share-card"><p className="text-xs text-slate-300">{label}: <strong>{share===null?'—':share.toFixed(1)+'%'}</strong></p>{share!==null&&<span className="admin-finance-relief-track" aria-hidden="true"><span data-finance-series="current" style={{width:share+'%'}} /></span>}</div>;})}</div>
                <p className="text-xs text-slate-400">დათვლილია მხოლოდ ანგარიშის სერვერული ID-ით დაკავშირებული შეკვეთები. სტუმრები და ძველი დაუკავშირებელი ჩანაწერები არ განიხილება უნიკალურ მომხმარებლებად. პირველად დაფიქსირება ნიშნავს პირველ ჩაბარებულ შეკვეთას ხელმისაწვდომ ისტორიაში.</p>
                {businessCustomers.legacyDates>0&&<p className="text-xs text-amber-200">{businessCustomers.legacyDates} ძველ შეკვეთაზე გამოყენებულია შექმნის თარიღი.</p>}
                <div className="rounded-xl border border-slate-700 p-3 space-y-2">
                  <h4 className="text-white text-xs font-black">პოპულარული კატეგორიები — შეკვეთის ისტორიული ჩანაწერებიდან</h4>
                  {businessCustomers.categories.length===0?<p className="text-xs text-slate-400">დადასტურებული კატეგორიის ჩანაწერები არ არის.</p>:businessCustomers.categories.slice(0,10).map(entry=><div key={entry.category} className="flex flex-wrap justify-between gap-2 border-b border-slate-700 pb-2 text-xs"><span className="min-w-0 break-words text-white">{entry.category}</span><span className="text-slate-300 tabular-nums">{entry.units} ერთეული · {entry.orders} შეკვეთა</span></div>)}
                  <p className="text-xs text-slate-400">ნაჩვენებია მაქსიმუმ 10 / {businessCustomers.categories.length} კატეგორია · ცნობილი კატეგორიების ერთეულები: {businessCustomers.knownUnits}</p>
                  {(businessCustomers.unknownCategoryUnits>0||businessCustomers.missingLines>0||businessCustomers.invalidQuantityLines>0)&&<p className="text-xs text-amber-200">არასრული ისტორია: კატეგორიის გარეშე {businessCustomers.unknownCategoryUnits} ერთეული · დეტალების გარეშე {businessCustomers.missingLines} შეკვეთა · არასწორი რაოდენობის {businessCustomers.invalidQuantityLines} ჩანაწერი. რეიტინგი მოიცავს მხოლოდ ცნობილ მონაცემებს.</p>}
                </div>
              </>}
            </section>
            <section className="admin-business-comparison min-w-0 border space-y-3" aria-labelledby="admin-business-campaign-title">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="min-w-0"><h3 id="admin-business-campaign-title" className="text-white text-sm font-black">კუპონებისა და კამპანიების შედეგები</h3><p className="text-xs text-slate-400">დადასტურებული ჩაბარებული შეკვეთების ისტორია · თბილისის დრო</p></div>
                <select aria-label="კამპანიის ანალიტიკის პერიოდი" value={businessCampaignDays} onChange={e=>setBusinessCampaignDays(Number(e.target.value))} className="min-h-11 rounded-xl bg-slate-950 border border-emerald-500/30 px-3 text-white text-sm"><option value={30}>30 დღე</option><option value={90}>90 დღე</option><option value={365}>365 დღე</option></select>
              </div>
              {!businessCampaigns?<p role="status" className="text-xs text-amber-200">საჭიროა შეკვეთების დადასტურებული სრული ისტორია.</p>:businessCampaigns.status!=='ready'?<p role="status" className="text-xs text-amber-200">ანგარიში შეჩერებულია: {businessCampaigns.missingDates>0?'შეკვეთების თარიღები არასრულია.':'თანხების ჯამი დასაშვებ დიაპაზონს აჭარბებს.'}</p>:<>
                <p className="text-xs text-slate-400">{businessCampaigns.from} — {businessCampaigns.to} · ჩაბარებული შეკვეთები: {businessCampaigns.deliveredOrders} · კლასიფიცირებული: {businessCampaigns.classifiedOrders}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2">
                  {[['კუპონით შეკვეთები',String(businessCampaigns.withCoupon.orders)],['კუპონით ბრუნვა',businessCampaigns.withCoupon.revenue.toFixed(2)+' ₾'],['კუპონის ფასდაკლება',businessCampaigns.withCoupon.discount.toFixed(2)+' ₾'],['კუპონის წილი კლასიფიცირებულ შეკვეთებში',businessCampaigns.couponShare===null?'—':businessCampaigns.couponShare.toFixed(1)+'%']].map(([label,value])=><div key={label} className="min-w-0 rounded-xl border border-slate-700 p-3"><p className="text-xs text-slate-400">{label}</p><strong className="block text-lg font-black text-white tabular-nums break-words">{value}</strong></div>)}
                </div>
                {financeVisualShare(businessCampaigns.couponShare)!==null && <div className="admin-finance-share-card" aria-hidden="true"><p className="text-xs">კუპონის წილი კლასიფიცირებულ შეკვეთებში</p><span className="admin-finance-relief-track"><span data-finance-series="current" style={{width:businessCampaigns.couponShare+'%'}} /></span></div>}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="min-w-0 rounded-xl border border-slate-700 p-3"><p className="text-slate-400">კუპონის გარეშე დაფიქსირებული ბრუნვა</p><strong className="text-white break-words">{businessCampaigns.withoutRecordedCoupon.revenue.toFixed(2)} ₾</strong><p className="text-slate-400">{businessCampaigns.withoutRecordedCoupon.orders} შეკვეთა · საშუალო: {businessCampaigns.withoutRecordedCoupon.averageOrder===null?'—':businessCampaigns.withoutRecordedCoupon.averageOrder.toFixed(2)+' ₾'}</p></div>
                  <div className="min-w-0 rounded-xl border border-slate-700 p-3"><p className="text-slate-400">კუპონით საშუალო შეკვეთა</p><strong className="text-white break-words">{businessCampaigns.withCoupon.averageOrder===null?'—':businessCampaigns.withCoupon.averageOrder.toFixed(2)+' ₾'}</strong><p className="text-slate-400">ბრუნვა მოიცავს მიწოდებასა და დამატებით მომსახურებას.</p></div>
                </div>
                <div className="rounded-xl border border-slate-700 p-3 space-y-2"><h4 className="text-white text-xs font-black">კუპონების რეიტინგი — ჩაბარებული შეკვეთებით</h4>
                  {businessCampaigns.byCode.length===0?<p className="text-xs text-slate-400">დადასტურებული კუპონის გამოყენება არ არის.</p>:businessCampaigns.byCode.slice(0,10).map(entry=><div key={entry.code} className="flex flex-wrap justify-between gap-2 border-b border-slate-700 pb-2 text-xs"><span className="min-w-0 break-all text-white font-bold">{entry.code}</span><span className="text-slate-300 tabular-nums break-words">{entry.orders} შეკვეთა · {entry.revenue.toFixed(2)} ₾ · ფასდაკლება {entry.discount.toFixed(2)} ₾</span></div>)}
                  <p className="text-xs text-slate-400">მაქსიმუმ 10 / {businessCampaigns.byCode.length} კოდი. ფასდაკლება არის შეკვეთის ისტორიული თანხა და არა კუპონის მიმდინარე განაკვეთი.</p>
                </div>
                {businessCampaigns.unknownOrders>0&&<p role="status" className="text-xs text-amber-200">კლასიფიკაციის გარეშე: {businessCampaigns.unknownOrders} შეკვეთა (დეტალების გარეშე {businessCampaigns.missingBreakdown}, თანხის/კოდის შეუსაბამობა {businessCampaigns.mismatch}, ფასდაკლება კოდის გარეშე {businessCampaigns.unattributedDiscount}, კოდი ფასდაკლების გარეშე {businessCampaigns.zeroDiscountCode}). ჯამები მოიცავს მხოლოდ კლასიფიცირებულ ჩანაწერებს.</p>}
                {businessCampaigns.legacyDates>0&&<p className="text-xs text-amber-200">{businessCampaigns.legacyDates} ძველ შეკვეთაზე გამოყენებულია შექმნის თარიღი.</p>}
              </>}
              <p className="text-xs text-slate-400">კუპონით ბრუნვა არ ადასტურებს აქციის მიერ გამოწვეულ დამატებით გაყიდვას ან მოგებას. სარეკლამო ხარჯი, ვიზიტები, კონვერსია, ROI და კონკრეტულ Flash Sale კამპანიასთან კავშირი ჯერ არ იზომება.</p>
            </section>
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
              <div className="admin-finance-trend-panel min-w-0 bg-slate-900/80 border border-cyan-500/30 p-4 sm:p-5 rounded-2xl space-y-3 shadow-lg">
                <div className="flex items-center justify-between gap-3 border-b border-cyan-500/20 pb-3">
                  <h3 className="font-black text-white text-sm">გაყიდვების დინამიკა</h3>
                  <span className="text-[10px] text-slate-400">{analyticsPeriod === '30' || analyticsPeriod === '90' ? 'დღეების მიხედვით' : 'თვეების მიხედვით'}</span>
                </div>
                {!ordersVerifiedForReports ? <p className="text-amber-200 text-xs py-4">შეკვეთების სრული ისტორია ჯერ არ არის დადასტურებული.</p> : financialOverview.salesTrend.length === 0 ? <p className="text-slate-500 text-xs py-6">არჩეულ პერიოდში ჩაბარებული გაყიდვები არ არის.</p> : (
                  <div className="admin-analytics-trend-scroll max-w-full overflow-x-auto" role="region" aria-label="გაყიდვების დინამიკის გადახვევადი გრაფიკი" tabIndex={0}>
                    <div className="admin-analytics-trend-bars flex items-end gap-1.5 h-44 pt-3" style={{ minWidth: `max(100%, ${financialOverview.salesTrend.length * 96}px)` }} role="list">
                      {financialOverview.salesTrend.map(point => {
                        const height = Math.max(0, Math.min(100, (point.revenue / salesTrendMaxRevenue) * 100));
                        return (
                          <div key={point.key} role="listitem" aria-label={`${point.label}: ${point.revenue.toFixed(2)} ₾ · ${point.orders} შეკვეთა`} className="flex-1 min-w-0 h-full flex flex-col justify-end items-center gap-1" title={`${point.label}: ${point.revenue.toFixed(2)} ₾ · ${point.orders} შეკვეთა`}>
                            <span className="admin-finance-trend-value text-xs font-bold tabular-nums" aria-hidden="true">{point.revenue.toFixed(2)} ₾</span>
                            <div className="admin-unified-chart-column" aria-hidden="true"><div data-admin-pro-finance-bar="true" data-finance-bar-positive={height > 0 ? "true" : "false"} className="w-full rounded-t-md bg-cyan-400/80 hover:bg-cyan-300 transition-colors" style={{ height: `${height}%` }} /></div>
                            <span aria-hidden="true" className="admin-finance-trend-label text-[8px] text-slate-500 whitespace-nowrap">{point.label}</span>
                            <span aria-hidden="true" className="admin-finance-trend-orders text-xs text-slate-400">{point.orders} შეკვეთა</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
                <p className="text-[10px] text-slate-400">გრაფიკზე ნაჩვენები ბრუნვა: <b className="text-cyan-300">{ordersVerifiedForReports ? financialOverview.salesTrend.reduce((sum, point) => sum + point.revenue, 0).toFixed(2) + " ₾" : "—"}</b> · ჩაბარებული შეკვეთები: {ordersVerifiedForReports ? financialOverview.salesTrend.reduce((sum, point) => sum + point.orders, 0) : "—"}</p>
                {ordersVerifiedForReports && (financialOverview.hiddenTrendBuckets>0 || financialOverview.undatedDeliveredOrders>0) && <p role="status" className="text-xs text-amber-300">გრაფიკი მთელ ანგარიშს არ მოიცავს: გამოტოვებული ძველი პერიოდები — {financialOverview.hiddenTrendBuckets}; თარიღის გარეშე ჩაბარებული შეკვეთები — {financialOverview.undatedDeliveredOrders}.</p>}
              </div>
              <div className="admin-finance-stock-panel min-w-0 bg-slate-900/80 border border-amber-500/30 p-3 sm:p-4 rounded-2xl space-y-3 shadow-xl">
                <div className="flex items-start justify-between gap-2 border-b border-amber-500/20 pb-2">
                  <div className="min-w-0">
                    <h3 className="font-black text-white text-sm">მარაგის გაფრთხილებები</h3>
                    <p className="text-[10px] text-slate-500 mt-1">მხოლოდ 5 ან ნაკლები ერთეული</p>
                  </div>
                  <div className="shrink-0 text-right">
                    <b className="block text-amber-300 text-sm tabular-nums">{lowStockGroups.length}</b>
                    <span className="text-[9px] text-slate-500">პროდუქტი</span>
                  </div>
                </div>
                {financialOverview.lowStockProducts.length === 0 ? (
                  <p className="text-emerald-300 text-xs py-3">ხელმისაწვდომ მონაცემებში 0–5 ერთეულის მარაგის პოზიცია არ მოიძებნა. მიუთითებელი მარაგი ამ ანგარიშში არ ითვლება.</p>
                ) : (
                  <>
                    <div className="admin-finance-stock-filters">
                      <div role="group" aria-label="მარაგის გაფრთხილების ფილტრი" className="admin-finance-stock-segments">
                        {[['all','ყველა'],['out','ნულოვანი'],['low','1–5 ცალი']].map(([key,label])=><button key={key} type="button" aria-pressed={financeStockFilter===key} data-finance-stock-filter={key} onClick={()=>setFinanceStockFilter(key)}><span>{label}</span><strong>{financeStockCounts[key]}</strong></button>)}
                      </div>
                      <label className="admin-finance-stock-search"><span>პროდუქტის ან ვარიანტის ძიება</span><input type="search" value={financeStockQuery} onChange={e=>setFinanceStockQuery(e.target.value)} placeholder="სახელი, SKU, ვარიანტი" /></label>
                      {(financeStockQuery || financeStockFilter!=='all') && <button type="button" className="admin-finance-stock-reset" onClick={()=>{setFinanceStockQuery('');setFinanceStockFilter('all');}}>ფილტრების გასუფთავება</button>}
                    </div>
                    <div className="admin-finance-stock-result flex flex-wrap items-center justify-between text-xs text-slate-500" role="status">
                      <span>{filteredFinanceStockGroups.length} პროდუქტი · {financeStockVisibleCount} / {financeStockCounts.all} პოზიცია</span>
                      <span>გახსენი პროდუქტი დეტალებისთვის</span>
                    </div>
                    {filteredFinanceStockGroups.length===0 && <p className="admin-finance-stock-empty text-xs">ამ ფილტრებით პოზიცია ვერ მოიძებნა.</p>}
                    <div className="admin-finance-stock-list max-h-[320px] overflow-y-auto overscroll-contain pr-1 space-y-1.5" role="region" aria-label="მარაგის გაფრთხილების შედეგები" tabIndex={0}>
                      {filteredFinanceStockGroups.map(group => {
                        const zeroCount = group.positions.filter(position => position._stockValue === 0).length;
                        return (
                          <details key={group.key} data-finance-stock-status={zeroCount>0?"out":"low"} className="group rounded-xl border border-slate-800 bg-slate-950/50">
                            <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer flex flex-col items-stretch gap-2 px-3 py-2.5 sm:flex-row sm:items-center">
                              <div className="min-w-0 flex-1">
                                <b className="block whitespace-normal [overflow-wrap:anywhere] text-xs text-slate-100">{group.name}</b>
                                <span className="block whitespace-normal [overflow-wrap:anywhere] text-[10px] text-slate-500">{group.sku} · {group.positions.length} ნაჩვენები პოზიცია</span>
                              </div>
                              <div className="flex shrink-0 items-center gap-1.5">
                                {zeroCount > 0 && <span className="rounded-full bg-rose-500/10 px-2 py-1 text-[9px] font-bold text-rose-300">{zeroCount} ნული</span>}
                                <span className="rounded-full bg-amber-500/10 px-2 py-1 text-[9px] font-bold text-amber-300">{group.positions.length-zeroCount} დაბალი</span>
                                <ChevronDown className="h-3.5 w-3.5 text-slate-500 transition-transform group-open:rotate-180" />
                              </div>
                            </summary>
                            <div className="border-t border-slate-800 px-3 py-2 space-y-1.5">
                              {group.positions.map(position => (
                                <div key={position._inventoryKey} data-finance-stock-position={position._stockValue===0?"out":"low"} className="admin-finance-stock-position flex items-center justify-between gap-3 text-[11px]">
                                  <span className="min-w-0 whitespace-normal [overflow-wrap:anywhere] text-slate-400">{position.variantName || 'საერთო მარაგი'}</span>
                                  <span className={position._stockValue === 0 ? 'shrink-0 font-bold text-rose-300' : 'shrink-0 font-bold text-amber-300'}>
                                    {position._stockValue === 0 ? 'ნულოვანი მარაგი' : `${position._stockValue} ცალი`}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </details>
                        );
                      })}
                    </div>
                  </>
                )}
              </div>
            </div>
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
              <div className="bg-slate-900/80 border border-indigo-500/30 p-4 sm:p-5 rounded-2xl space-y-3 shadow-lg">
                <div className="flex items-center justify-between gap-3 border-b border-indigo-500/20 pb-3">
                  <h3 className="font-black text-white text-sm">ყველაზე გაყიდვადი პროდუქტები</h3>
                  <span className="text-[10px] text-slate-400">ჩაბარებული შეკვეთები</span>
                </div>
                {!ordersVerifiedForReports ? <p className="text-amber-200 text-xs py-4">შეკვეთების სრული ისტორია ჯერ არ არის დადასტურებული.</p> : financialOverview.bestSellingProducts.length === 0 ? <p className="text-slate-500 text-xs py-4">გაყიდვები ჯერ არ არის.</p> : financialOverview.bestSellingProducts.map((item, index) => (
                  <div key={item.key} className="flex items-center justify-between gap-3 border-b border-slate-800 pb-2 text-xs">
                    <div className="min-w-0"><b className="text-white block whitespace-normal [overflow-wrap:anywhere]">{index + 1}. {item.name}</b><span className="text-slate-500">{item.vendor} · {item.revenue.toFixed(2)} ₾</span></div>
                    <b className="text-indigo-300 whitespace-nowrap">{item.quantity} ც.</b>
                  </div>
                ))}
              </div>
              <div className="admin-finance-stock-stats min-w-0 bg-slate-900/80 border border-emerald-500/30 p-4 sm:p-5 rounded-2xl space-y-3 shadow-lg">
                <h3 className="font-black text-white text-sm">მარაგის სტატისტიკა</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-slate-950/70 rounded-2xl p-4"><p className="text-[10px] text-slate-400">დაბალი მარაგი (1–5)</p><b className="text-2xl text-amber-300">{financeStockCounts.low}</b></div>
                  <div className="bg-slate-950/70 rounded-2xl p-4"><p className="text-[10px] text-slate-400">ნულოვანი მარაგი</p><b className="text-2xl text-rose-300">{financeStockCounts.out}</b></div>
                </div>
                <p className="text-[10px] text-slate-500">მონაცემები ითვალისწინებს როგორც პროდუქტის საერთო მარაგს, ისე თითოეული ინდივიდუალური ვარიანტის მარაგს.</p>
              </div>
            </div>
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
              <div role="region" aria-label="შემოსავლის წყაროები" className="admin-finance-sources-panel min-w-0 border space-y-3">
                <div className="flex items-center justify-between gap-3 border-b border-emerald-500/20 pb-3">
                  <h3 className="font-black text-white text-sm">შემოსავლის წყაროები</h3>
                  <span className="text-[10px] text-slate-400">პროდუქტი, დამატებითი მომსახურება და მიწოდება</span>
                </div>
                {!ordersVerifiedForReports ? <p className="text-amber-200 text-xs py-4">შეკვეთების სრული ისტორია ჯერ არ არის დადასტურებული.</p> : incomeSources.length === 0 ? <p className="text-slate-500 text-xs py-4">შემოსავლის წყარო ჯერ არ არის.</p> : incomeSources.map((source,index) => (
                  <div key={source.label} className="admin-finance-breakdown-row flex justify-between gap-3 text-xs border-b border-slate-800 pb-2">
                    <span className="text-slate-300">{source.label}</span>
                    <b className="text-emerald-400 whitespace-nowrap">{source.amount.toFixed(2)} ₾</b>
                    {incomeSourceShares && <div className="admin-finance-breakdown-share"><span>წილი: {incomeSourceShares[index].toFixed(1)}%</span><span className="admin-finance-relief-track" aria-hidden="true"><span data-finance-series="current" style={{width:incomeSourceShares[index]+'%'}} /></span></div>}
                  </div>
                ))}
                {ordersVerifiedForReports && financialOverview.unknownCogsItems > 0 && <p className="text-amber-300 text-[10px]">თვითღირებულება უცნობია {financialOverview.unknownCogsItems} შეკვეთის/პროდუქტის ჩანაწერზე.</p>}
                {ordersVerifiedForReports && financialOverview.estimatedCogsItems > 0 && <p className="text-amber-300 text-[10px]">ძველი შეკვეთების {financialOverview.estimatedCogsItems} ერთეულზე გამოყენებულია პროდუქტის მიმდინარე თვითღირებულება და არა გაყიდვის დღის ისტორიული ფასი.</p>}
              </div>
              <div role="region" aria-label="გასავლები — კატეგორიების მიხედვით" className="admin-finance-expenses-panel min-w-0 border space-y-3">
                <div className="flex items-center justify-between gap-3 border-b border-rose-500/20 pb-3">
                  <h3 className="font-black text-white text-sm">გასავლები — კატეგორიების მიხედვით</h3>
                  <span className="text-[10px] text-slate-400">პერიოდის ჩანაწერები: {expensesVerifiedForReports ? financialOverview.periodExpenses.length : "—"}</span>
                </div>
                {!expensesVerifiedForReports ? <p className="text-amber-200 text-xs py-4">ხარჯების სრული ისტორია ჯერ არ არის დადასტურებული.</p> : expenseBreakdown.length === 0 ? <p className="text-slate-500 text-xs py-4">არჩეულ პერიოდში ხარჯები არ არის.</p> : expenseBreakdown.map((expense,index) => (
                  <div key={expense.label} className="admin-finance-breakdown-row flex justify-between gap-3 text-xs border-b border-slate-800 pb-2">
                    <span className="text-slate-300">{expense.label} <span className="text-slate-500">({expense.count} ჩანაწერი)</span></span>
                    <b className="text-rose-400 whitespace-nowrap">{expense.amount.toFixed(2)} ₾</b>
                    {expenseCategoryShares && <div className="admin-finance-breakdown-share"><span>წილი: {expenseCategoryShares[index].toFixed(1)}%</span><span className="admin-finance-relief-track" aria-hidden="true"><span data-finance-series="expense" style={{width:expenseCategoryShares[index]+'%'}} /></span></div>}
                  </div>
                ))}
                {expensesVerifiedForReports && <div className="admin-finance-recent-list border-t border-rose-500/20 pt-3 space-y-2">
                  <p className="text-[10px] font-black text-slate-300">ბოლო ხარჯების ჩანაწერები</p>
                  {financialOverview.periodExpenses.slice(0,5).map(expense => (
                    <div key={expense.id} className="admin-finance-recent-row flex justify-between gap-3 text-[10px]">
                      <span className="text-slate-400">{expense.date || 'თარიღი უცნობია'} · {expense.description || expense.category}</span>
                      <b className="text-rose-300 whitespace-nowrap">-{(Number(expense.amount)||0).toFixed(2)} ₾</b>
                    </div>
                  ))}
                </div>}
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
              <div role="region" aria-label="პროდუქტების მომგებიანობა" className="admin-finance-products-panel min-w-0 border space-y-3">
                <div className="flex items-center justify-between gap-3 border-b border-cyan-500/20 pb-3">
                  <h3 className="font-black text-white text-sm">პროდუქტების მომგებიანობა</h3>
                  <span className="text-[10px] text-slate-400">არჩეული პერიოდი</span>
                </div>
                {!ordersVerifiedForReports ? <p className="text-amber-200 text-xs py-4">შეკვეთების სრული ისტორია ჯერ არ არის დადასტურებული.</p> : financialOverview.productProfitability.length === 0 ? <p className="text-slate-500 text-xs py-4">პროდუქტის გაყიდვები არ არის.</p> : financialOverview.productProfitability.map(item => (
                  <article key={item.key} aria-label={`პროდუქტი: ${item.name}`} className="admin-profitability-row border-b border-slate-800 pb-3 space-y-1.5">
                    <div className="admin-profitability-heading flex justify-between gap-3 text-xs"><b className="text-white">{item.name}</b><span className="text-slate-400">{item.quantity} ც.</span></div>
                    <p className="text-[10px] text-slate-400">{item.vendor} · {item.category}</p>
                    <div className="admin-profitability-metrics flex flex-wrap justify-between gap-2 text-[11px]"><span className="text-slate-300">შემოსავალი: {item.revenue.toFixed(2)} ₾</span><span className="text-slate-300">თვითღირებულება: {item.unknownCostItems ? 'არასრულია' : item.estimatedCostItems ? 'შეფასებულია' : item.cogs.toFixed(2) + ' ₾'}</span></div>
                    <div data-finance-profit-state={item.grossProfit === null ? "unknown" : item.grossProfit < 0 ? "loss" : "nonnegative"} className="admin-profitability-results flex justify-between gap-2 text-xs"><b className={item.grossProfit === null ? 'text-amber-300' : item.grossProfit >= 0 ? 'text-emerald-400' : 'text-rose-400'}>მოგება: {item.grossProfit === null ? '—' : item.grossProfit.toFixed(2) + ' ₾'}</b><span className="text-slate-400">მარჟა: {item.margin === null ? '—' : item.margin.toFixed(1) + '%'}</span></div>
                    {item.grossProfit !== null && financeVisualShare(item.margin)!==null && <span className="admin-finance-relief-track admin-finance-profit-track" aria-hidden="true"><span data-finance-series="current" style={{width:item.margin+'%'}} /></span>}
                    {item.unknownCostItems > 0 && <p className="text-[10px] text-amber-300">თვითღირებულება აკლია {item.unknownCostItems} ერთეულს.</p>}
                    {item.estimatedCostItems > 0 && <p className="text-[10px] text-amber-300">მიმდინარე ფასით შეფასებულია {item.estimatedCostItems} ერთეული; მოგება დადასტურებული არ არის.</p>}
                  </article>
                ))}
              </div>
              <div role="region" aria-label="მომწოდებლების მომგებიანობა" className="admin-finance-vendors-panel min-w-0 border space-y-3">
                <div className="flex items-center justify-between gap-3 border-b border-indigo-500/20 pb-3">
                  <h3 className="font-black text-white text-sm">მომწოდებლების მომგებიანობა</h3>
                  <span className="text-[10px] text-slate-400">პროდუქტები და გაყიდვები</span>
                </div>
                {!ordersVerifiedForReports ? <p className="text-amber-200 text-xs py-4">შეკვეთების სრული ისტორია ჯერ არ არის დადასტურებული.</p> : financialOverview.vendorProfitability.length === 0 ? <p className="text-slate-500 text-xs py-4">მომწოდებლის გაყიდვები არ არის.</p> : financialOverview.vendorProfitability.map(item => (
                  <article key={item.name} aria-label={`მომწოდებელი: ${item.name}`} className="admin-profitability-row border-b border-slate-800 pb-3 space-y-1.5">
                    <div className="admin-profitability-heading flex justify-between gap-3 text-xs"><b className="text-white">{item.name}</b><span className="text-slate-400">{item.productCount} პროდუქტი · {item.quantity} ც.</span></div>
                    <div className="admin-profitability-metrics flex flex-wrap justify-between gap-2 text-[11px]"><span className="text-slate-300">შემოსავალი: {item.revenue.toFixed(2)} ₾</span><span className="text-slate-300">თვითღირებულება: {item.unknownCostItems ? 'არასრულია' : item.estimatedCostItems ? 'შეფასებულია' : item.cogs.toFixed(2) + ' ₾'}</span></div>
                    <div data-finance-profit-state={item.grossProfit === null ? "unknown" : item.grossProfit < 0 ? "loss" : "nonnegative"} className="admin-profitability-results flex justify-between gap-2 text-xs"><b className={item.grossProfit === null ? 'text-amber-300' : item.grossProfit >= 0 ? 'text-emerald-400' : 'text-rose-400'}>მოგება: {item.grossProfit === null ? '—' : item.grossProfit.toFixed(2) + ' ₾'}</b><span className="text-slate-400">მარჟა: {item.margin === null ? '—' : item.margin.toFixed(1) + '%'}</span></div>
                    {item.grossProfit !== null && financeVisualShare(item.margin)!==null && <span className="admin-finance-relief-track admin-finance-profit-track" aria-hidden="true"><span data-finance-series="current" style={{width:item.margin+'%'}} /></span>}
                    {item.unknownCostItems > 0 && <p className="text-[10px] text-amber-300">თვითღირებულება აკლია {item.unknownCostItems} ერთეულს.</p>}
                    {item.estimatedCostItems > 0 && <p className="text-[10px] text-amber-300">მიმდინარე ფასით შეფასებულია {item.estimatedCostItems} ერთეული; მოგება დადასტურებული არ არის.</p>}
                  </article>
                ))}
              </div>
            </div>

            <div className="admin-finance-recent-orders min-w-0 border space-y-3">
              <div className="admin-finance-recent-header flex flex-wrap justify-between items-center border-b border-emerald-500/20 pb-4">
                <h3 className="font-black text-white text-base flex items-center gap-2.5">
                  <PackageCheck className="w-5 h-5 text-emerald-400" /> ბოლო შეკვეთები ვიტრინიდან
                </h3>
                <button type="button" onClick={() => setAdminTab('orders')} className="admin-finance-orders-link text-xs text-emerald-400 font-bold hover:underline cursor-pointer">ყველას ნახვა →</button>
              </div>

              <p className="text-xs text-slate-400">ბოლო 5 შეკვეთა · ფინანსური პერიოდის ფილტრისგან დამოუკიდებლად</p>
              <div className="admin-finance-recent-order-list space-y-3">
                {!ordersVerifiedForReports ? <p className="text-amber-200 text-xs py-4">შეკვეთების სრული ისტორია ჯერ არ არის დადასტურებული.</p> : (!orders || orders.length === 0) ? (
                  <p className="text-slate-500 text-xs py-6 text-center">შეკვეთები ჯერ არ ფიქსირდება.</p>
                ) : (
                  orders.slice(0, 5).map(o => (
                    <div key={o.id} className="admin-finance-recent-order min-w-0 border grid gap-2 text-xs">
                      <div className="admin-finance-order-identity min-w-0">
                        <span className="admin-finance-order-id font-black text-emerald-400">#{o.id}</span>
                        <span className="text-white font-bold">{o.customerName}</span>
                        <span className="text-slate-500 text-xs">({o.date})</span>
                      </div>
                      <div className="admin-finance-order-total flex flex-wrap items-center justify-between gap-2 min-w-0">
                        <span className="font-black text-white">{typeof formatPrice === 'function' ? formatPrice(o.totalGEL) : o.totalGEL + ' ₾'}</span>
                        <span data-admin-order-status={getOrderStatusFilterKey(o.status)} className={`admin-order-status-badge ${getOrderStatusClasses(o.status || 'ახალი')} px-3 py-1 rounded-xl text-[10px] font-bold`}>{o.status || 'ახალი'}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {(visibleAdminTab === 'calculator' || adminContentTab === 'calculator') && (
          <div className="admin-profit-calculator min-w-0 border space-y-4">
            <h3 className="font-black text-white text-base flex items-center gap-2.5 border-b border-emerald-500/20 pb-4">
              <Calculator className="w-5 h-5 text-emerald-400" /> გაყიდვებისა და მოგების კალკულატორი
            </h3>
            <div className="admin-calculator-layout grid grid-cols-1 lg:grid-cols-2 gap-6 text-xs">
              <div className="admin-calculator-fields space-y-4">
                <p id="admin-calculator-units-help" className="text-[11px] leading-relaxed text-slate-400">ყველა ფასი და ხარჯი მითითებულია ერთეულზე. ჯამური შემოსავალი და მოგება ითვალისწინებს რაოდენობას.</p>
                <div className="admin-calculator-field-grid grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="admin-calc-purchase-cost" className="text-slate-400 font-bold block mb-1">თვითღირებულება ერთეულზე (₾)</label>
                    <input id="admin-calc-purchase-cost" type="number" min="0" step="0.01" inputMode="decimal" aria-describedby="admin-calculator-units-help" value={calcForm.purchaseCost} onChange={e => setCalcForm({...calcForm, purchaseCost: e.target.value})} className="w-full bg-slate-950 border border-emerald-500/20 p-3 rounded-xl text-white outline-none" />
                  </div>
                  <div>
                    <label htmlFor="admin-calc-selling-price" className="text-slate-400 font-bold block mb-1">გასაყიდი ფასი ერთეულზე (₾)</label>
                    <input id="admin-calc-selling-price" type="number" min="0" step="0.01" inputMode="decimal" aria-describedby="admin-calculator-units-help" value={calcForm.sellingPrice} onChange={e => setCalcForm({...calcForm, sellingPrice: e.target.value})} className="w-full bg-slate-950 border border-emerald-500/20 p-3 rounded-xl text-emerald-400 font-black outline-none" />
                  </div>
                </div>
                <div className="admin-calculator-field-grid grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="admin-calc-discount-percent" className="text-slate-400 font-bold block mb-1">ფასდაკლება (%)</label>
                    <input id="admin-calc-discount-percent" type="number" min="0" max="100" step="0.01" inputMode="decimal" value={calcForm.discountPercent} onChange={e => setCalcForm({...calcForm, discountPercent: e.target.value})} className="w-full bg-slate-950 border border-emerald-500/20 p-3 rounded-xl text-white outline-none" />
                  </div>
                  <div>
                    <label htmlFor="admin-calc-shipping-cost" className="text-slate-400 font-bold block mb-1">მიწოდების ხარჯი ერთეულზე (₾)</label>
                    <input id="admin-calc-shipping-cost" type="number" min="0" step="0.01" inputMode="decimal" aria-describedby="admin-calculator-units-help" value={calcForm.shippingCost} onChange={e => setCalcForm({...calcForm, shippingCost: e.target.value})} className="w-full bg-slate-950 border border-emerald-500/20 p-3 rounded-xl text-white outline-none" />
                  </div>
                </div>
                <section className="admin-calculator-extra-fields space-y-3" aria-labelledby="admin-calc-extra-title">
                  <div className="min-w-0 border-t border-emerald-500/15 pt-3">
                    <h4 id="admin-calc-extra-title" className="font-black text-slate-200 text-xs">დამატებითი ხარჯები და რაოდენობა</h4>
                    <p className="mt-1 text-[10px] leading-relaxed text-slate-400">ეს ოთხი პარამეტრი უკვე მონაწილეობს მოგების გამოთვლაში. შეცვალეთ რეალური მონაცემების მიხედვით.</p>
                  </div>
                  <div className="admin-calculator-field-grid grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="admin-calc-packaging-cost" className="text-slate-400 font-bold block mb-1">შეფუთვის ხარჯი (₾/ერთ.)</label>
                      <input id="admin-calc-packaging-cost" type="number" min="0" step="0.01" inputMode="decimal" value={calcForm.packagingCost} onChange={e => setCalcForm({...calcForm, packagingCost: e.target.value})} className="w-full bg-slate-950 border border-emerald-500/20 p-3 rounded-xl text-white outline-none" />
                    </div>
                    <div>
                      <label htmlFor="admin-calc-processing-fee" className="text-slate-400 font-bold block mb-1">დამუშავების საკომისიო (₾/ერთ.)</label>
                      <input id="admin-calc-processing-fee" type="number" min="0" step="0.01" inputMode="decimal" value={calcForm.processingFee} onChange={e => setCalcForm({...calcForm, processingFee: e.target.value})} className="w-full bg-slate-950 border border-emerald-500/20 p-3 rounded-xl text-white outline-none" />
                    </div>
                  </div>
                  <div className="admin-calculator-field-grid grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="admin-calc-other-expenses" className="text-slate-400 font-bold block mb-1">სხვა ხარჯი (₾/ერთ.)</label>
                      <input id="admin-calc-other-expenses" type="number" min="0" step="0.01" inputMode="decimal" value={calcForm.otherExpenses} onChange={e => setCalcForm({...calcForm, otherExpenses: e.target.value})} className="w-full bg-slate-950 border border-emerald-500/20 p-3 rounded-xl text-white outline-none" />
                    </div>
                    <div>
                      <label htmlFor="admin-calc-quantity" className="text-slate-400 font-bold block mb-1">რაოდენობა (ცალი)</label>
                      <input id="admin-calc-quantity" type="number" min="1" step="1" inputMode="numeric" value={calcForm.quantity} onChange={e => setCalcForm({...calcForm, quantity: e.target.value})} className="w-full bg-slate-950 border border-emerald-500/20 p-3 rounded-xl text-white outline-none" />
                    </div>
                  </div>
                </section>
              </div>
              <div className="admin-calculator-results min-w-0 border space-y-3 flex flex-col">
                <h4 className="font-black text-emerald-400 text-sm mb-1">გამოთვლილი მონაცემები</h4>
                <p className="text-xs text-slate-300">სავარაუდო შედეგი — არ ცვლის ფინანსურ ანგარიშს ან შენახულ მონაცემებს.</p>
                <div className="flex justify-between"><span>ფასდაკლებული ფასი ერთეულზე:</span><b className="text-white">{calculatedSalesMetrics.discountedPrice.toFixed(2)} ₾</b></div>
                <div className="flex justify-between"><span>ჯამური შემოსავალი:</span><b className="text-white">{calculatedSalesMetrics.revenue.toFixed(2)} ₾</b></div>
                <div data-admin-pro-calculator-gross={calculatedSalesMetrics.grossProfit < 0 ? "loss" : "nonnegative"} className="flex justify-between"><span>მთლიანი მოგება:</span><b className={calculatedSalesMetrics.grossProfit < 0 ? "text-rose-300" : "text-emerald-400"}>{calculatedSalesMetrics.grossProfit.toFixed(2)} ₾</b></div>
                <div data-admin-pro-calculator-net={calculatedSalesMetrics.netProfit < 0 ? "loss" : "nonnegative"} className="flex justify-between"><span>წმინდა მოგება:</span><b className={calculatedSalesMetrics.netProfit < 0 ? "text-rose-300 text-base" : "text-cyan-400 text-base"}>{calculatedSalesMetrics.netProfit.toFixed(2)} ₾</b></div>
                <div className="flex justify-between"><span>მარჟა (Margin):</span><b className="text-amber-400">{calculatedSalesMetrics.revenue > 0 ? calculatedSalesMetrics.profitMargin.toFixed(1) + "%" : "—"}</b></div>
                <div className="flex justify-between"><span>მარკაპი (Markup):</span><b className="text-indigo-400">{Number(calcForm.purchaseCost) > 0 ? calculatedSalesMetrics.markup.toFixed(1) + "%" : "—"}</b></div>
                <p className="text-xs text-slate-300">მარჟა = წმინდა მოგება / შემოსავალი; მარკაპი = ფასდაკლებული ფასისა და თვითღირებულების სხვაობა / თვითღირებულება. ნულოვანი გამყოფისას მაჩვენებელი არ განისაზღვრება.</p>
                <p className="text-[10px] leading-relaxed text-slate-400">მთლიანი მოგება = (ფასდაკლებული ფასი − თვითღირებულება) × რაოდენობა. წმინდა მოგებას დამატებით აკლდება მიწოდება, შეფუთვა, დამუშავება და სხვა ხარჯები თითოეულ ერთეულზე.</p>
              </div>
            </div>
          </div>
        )}

        {(visibleAdminTab === 'expenses' || adminContentTab === 'expenses') && (
          <div className="admin-expenses space-y-6">
            <div className="admin-staff-panel admin-expense-entry-panel min-w-0 border space-y-4">
              <h3 id="admin-expense-add-title" className="font-black text-white text-base flex items-center gap-2.5 border-b border-emerald-500/20 pb-4">
                <Wallet className="w-5 h-5 text-emerald-400" /> ახალი ხარჯის დამატება (Supabase ბაზაში)
              </h3>
              <form onSubmit={handleAddExpense} className="admin-expense-form space-y-4 text-xs" aria-labelledby="admin-expense-add-title" aria-busy={expenseMutationBusy === 'create'}>
                <div className="admin-expense-fields grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="admin-expense-field">
                    <label htmlFor="admin-expense-category" className="block text-slate-300 font-bold mb-1.5">კატეგორია</label>
                    <select id="admin-expense-category" required value={expenseForm.category} onChange={e => setExpenseForm({...expenseForm, category: e.target.value})} className="w-full bg-slate-950 border border-emerald-500/20 p-3.5 rounded-2xl text-white outline-none">
                      <option value="რეკლამა & მარკეტინგი">რეკლამა & მარკეტინგი</option>
                      <option value="საიტი & ჰოსტინგი">საიტი & ჰოსტინგი</option>
                      <option value="მიწოდება">მიწოდება</option>
                      <option value="ხელფასები">ხელფასები</option>
                      <option value="შეფუთვა">შეფუთვა</option>
                      <option value="სხვა ოპერაციული">სხვა ოპერაციული</option>
                    </select>
                  </div>
                  <div className="admin-expense-field">
                    <label htmlFor="admin-expense-amount" className="block text-slate-300 font-bold mb-1.5">თანხა (₾)</label>
                    <input id="admin-expense-amount" type="number" inputMode="decimal" min="0.01" max="1000000000" step="0.01" required aria-describedby="admin-expense-amount-help" placeholder="მაგ: 150.00" value={expenseForm.amount} onChange={e => setExpenseForm({...expenseForm, amount: e.target.value})} className="w-full bg-slate-950 border border-emerald-500/20 p-3.5 rounded-2xl text-white outline-none" />
                  </div>
                  <div className="admin-expense-field">
                    <label htmlFor="admin-expense-date" className="block text-slate-300 font-bold mb-1.5">თარიღი</label>
                    <input id="admin-expense-date" type="date" required value={expenseForm.date} onChange={e => setExpenseForm({...expenseForm, date: e.target.value})} className="w-full bg-slate-950 border border-emerald-500/20 p-3.5 rounded-2xl text-white outline-none" />
                  </div>
                </div>
                <div className="admin-expense-field">
                  <label htmlFor="admin-expense-description" className="block text-slate-300 font-bold mb-1.5">ხარჯის აღწერა</label>
                  <input id="admin-expense-description" type="text" maxLength={300} required aria-describedby="admin-expense-description-help" placeholder="მაგ: Facebook Ads" value={expenseForm.description} onChange={e => setExpenseForm({...expenseForm, description: e.target.value})} className="w-full bg-slate-950 border border-emerald-500/20 p-3.5 rounded-2xl text-white outline-none" />
                  <p id="admin-expense-description-help" className="mt-1 text-[10px] text-slate-400">მაქსიმუმ 300 სიმბოლო.</p>
                </div>
                <p id="admin-expense-amount-help" className="text-[10px] leading-relaxed text-slate-400">თანხა უნდა იყოს 0-ზე მეტი, მაქსიმუმ 1,000,000,000 ₾ და შეიცავდეს არაუმეტეს 2 ათწილადს.</p>
                <button type="submit" disabled={Boolean(expenseMutationBusy)} className="admin-expense-submit bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-6 py-3.5 rounded-2xl transition cursor-pointer shadow-lg disabled:cursor-not-allowed disabled:opacity-60">{expenseMutationBusy === 'create' ? 'ხარჯის შენახვა მოწმდება…' : '+ ხარჯის დამატება ბაზაში'}</button>
              </form>
              {expenseMutationNotice?.action === 'create' && (
                <p role={expenseMutationNotice.type === 'error' ? 'alert' : 'status'} aria-live="polite" className="admin-expense-mutation-notice rounded-xl border border-emerald-500/20 px-3 py-3 text-xs leading-relaxed text-slate-200">{expenseMutationNotice.text}</p>
              )}
            </div>
            <div className="admin-expense-history-panel min-w-0 space-y-4">
              {expenseMutationBusy.startsWith('delete:') && (
                <p role="status" aria-live="polite" className="admin-expense-mutation-notice rounded-xl border border-emerald-500/20 px-3 py-3 text-xs text-slate-300">მიმდინარეობს ხარჯის წაშლის დადასტურება სერვერზე…</p>
              )}
              {expenseMutationNotice?.action === 'delete' && (
                <p role={expenseMutationNotice.type === 'error' ? 'alert' : 'status'} aria-live="polite" className="admin-expense-mutation-notice rounded-xl border border-emerald-500/20 px-3 py-3 text-xs leading-relaxed text-slate-200">{expenseMutationNotice.text}</p>
              )}
              <div className="admin-expense-history-heading flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <h3 id="admin-expense-history-title" className="font-black text-white text-base">ხარჯების ისტორია ბაზიდან ({expenses.length})</h3>
                  <p className="mt-1 text-[10px] text-slate-400">ძებნა და გვერდები მხოლოდ ამ სიას ცვლის — ფინანსური ჯამები და CSV იყენებს სრულ ისტორიას.</p>
                </div>
                <button type="button" onClick={() => void fetchExpenses()} aria-busy={expensesLoading} className="admin-expense-refresh min-h-11 rounded-xl border border-emerald-500/25 px-4 py-2 text-xs font-bold text-emerald-300">{expensesLoading ? 'ახლდება… ხელახლა შემოწმება' : 'ისტორიის განახლება'}</button>
              </div>
              <p data-admin-unified-expense-state={expensesLoading ? "loading" : expensesError ? "error" : expensesReady ? "verified" : "pending"} className="admin-expense-sync-state text-[11px] leading-relaxed text-slate-400" role="status" aria-live="polite">
                {expensesLoading ? 'მიმდინარეობს სრული ისტორიის შემოწმება… ' : expensesError ? 'ისტორია ვერ განახლდა. ' : expensesReady ? 'ისტორია სრულად დადასტურებულია. ' : 'ისტორია ჯერ არ არის დადასტურებული. '}
                {expensesLastVerifiedAt && <>ბოლო წარმატებული შემოწმება: <time dateTime={expensesLastVerifiedAt}>{new Date(expensesLastVerifiedAt).toLocaleString('ka-GE')}</time>.</>}
                {!expensesReady && expenses.length > 0 && <span className="block text-amber-300">ნაჩვენები ძველი ჩანაწერები დროებით დაუდასტურებელია.</span>}
              </p>
              <div className="admin-expense-history-filters grid grid-cols-1 sm:grid-cols-2 gap-2" role="search" aria-label="ხარჯების ისტორიის ფილტრები">
                <div className="min-w-0">
                  <label htmlFor="admin-expense-history-search" className="mb-1 block text-[10px] font-bold text-slate-300">მოძებნე ხარჯი</label>
                  <input id="admin-expense-history-search" type="search" placeholder="აღწერა, კატეგორია, თარიღი ან თანხა" value={expenseSearchQuery} onChange={e => { setExpenseSearchQuery(e.target.value); setExpensePage(1); }} className="w-full min-w-0 min-h-11 rounded-xl border border-emerald-500/25 bg-slate-950 px-3 py-2 text-sm text-white outline-none" />
                </div>
                <div className="min-w-0">
                  <label htmlFor="admin-expense-history-category" className="mb-1 block text-[10px] font-bold text-slate-300">კატეგორიის ფილტრი</label>
                  <select id="admin-expense-history-category" value={expenseCategoryFilter} onChange={e => { setExpenseCategoryFilter(e.target.value); setExpensePage(1); }} className="w-full min-w-0 min-h-11 rounded-xl border border-emerald-500/25 bg-slate-950 px-3 py-2 text-sm text-white outline-none">
                    <option value="all">ყველა კატეგორია</option>
                    {expenseCategoryOptions.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="admin-workspace-expense-summary flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs text-slate-300" role="status" aria-live="polite">ნაპოვნია {filteredExpenses.length} / {expenses.length} ჩანაწერი · გაფილტრული ჯამი: {expensesVerifiedForReports ? filteredExpenses.reduce((sum, expense) => sum + (Number(expense.amount) || 0), 0).toFixed(2) + " ₾" : "—"}</p>
                {(expenseSearchQuery || expenseCategoryFilter !== 'all') && <button type="button" className="min-h-11 px-3 rounded-xl bg-slate-800 text-slate-200 text-xs font-bold" onClick={() => { setExpenseSearchQuery(''); setExpenseCategoryFilter('all'); setExpensePage(1); }}>ფილტრების გასუფთავება</button>}
              </div>
              {expensesError && (
                <div role="alert" className="admin-expense-load-error rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-3 text-xs leading-relaxed text-rose-200">
                  ხარჯების ისტორიის ჩატვირთვა ვერ მოხერხდა. ბოლო წარმატებით მიღებული ჩანაწერები შენარჩუნებულია. დეტალი: {expensesError}
                  <button type="button" onClick={() => void fetchExpenses()} aria-busy={expensesLoading} className="admin-expense-error-retry ml-2 underline underline-offset-2">ხელახლა ცდა</button>
                </div>
              )}
              <div className="admin-expense-history-list space-y-3" aria-labelledby="admin-expense-history-title">
                {filteredExpenses.length === 0 ? (
                  <p className="text-slate-500 text-xs text-center py-4">{!expensesReady && expenses.length === 0 ? (expensesLoading ? 'ხარჯების ისტორია იტვირთება…' : 'ხარჯების ისტორია ჯერ არ არის დადასტურებული.') : expenses.length === 0 ? 'ხარჯები ჯერ არ არის დამატებული.' : 'მითითებული ფილტრებით ხარჯი ვერ მოიძებნა.'}</p>
                ) : (
                  paginatedExpenses.map(exp => (
                    <div key={exp.id} className="admin-expense-row min-w-0 p-3 rounded-xl border text-xs">
                      <div className="admin-expense-details min-w-0">
                        <div className="admin-expense-heading flex flex-wrap items-start gap-x-2 gap-y-1 min-w-0">
                          <b className="admin-expense-description text-white break-words">{exp.description || 'ხარჯი'}</b>
                          <span className="admin-expense-category text-slate-300 break-words">({exp.category || 'კატეგორია უცნობია'})</span>
                        </div>
                        <span className="admin-expense-date block text-slate-400 text-[11px] mt-2">{exp.date || 'თარიღი მითითებული არ არის'}</span>
                      </div>
                      <div className="admin-expense-actions flex items-center gap-3">
                        <span className="admin-expense-amount font-black text-rose-300 whitespace-nowrap">-{(Number(exp.amount) || 0).toFixed(2)} ₾</span>
                        <button type="button" onClick={() => handleDeleteExpense(exp.id)} disabled={Boolean(expenseMutationBusy)} aria-busy={expenseMutationBusy === `delete:${String(exp.id)}`} className="admin-expense-delete disabled:cursor-not-allowed disabled:opacity-50" aria-label={`ხარჯის წაშლა: ${exp.description || exp.id}`} title="ხარჯის წაშლა">
                          <Trash2 className="w-4 h-4" />
                          <span>წაშლა</span>
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
              {filteredExpenses.length > EXPENSES_PER_PAGE && (
                <nav aria-label="ხარჯების ისტორიის გვერდები" className="admin-expense-pagination flex flex-wrap items-center justify-between gap-3 border-t border-emerald-500/20 pt-4">
                  <p className="text-[11px] text-slate-400" aria-live="polite">
                    ნაჩვენებია {(safeExpensePage - 1) * EXPENSES_PER_PAGE + 1}–{Math.min(safeExpensePage * EXPENSES_PER_PAGE, filteredExpenses.length)} / {filteredExpenses.length}
                  </p>
                  <div className="admin-expense-pagination-controls flex flex-wrap items-center gap-1.5">
                    <button type="button" onClick={() => setExpensePage(Math.max(1, safeExpensePage - 1))} disabled={safeExpensePage === 1} className="min-h-11 rounded-xl border border-emerald-500/20 px-3 py-2 text-xs font-bold text-slate-300 disabled:opacity-35">წინა</button>
                    {expensePaginationItems.map((page, index) => page === '…' ? (
                      <span key={`expense-gap-${index}`} className="px-1 text-slate-500" aria-hidden="true">…</span>
                    ) : (
                      <button key={page} type="button" onClick={() => setExpensePage(page)} aria-current={safeExpensePage === page ? 'page' : undefined} aria-label={`ხარჯების გვერდი ${page}`} className={`min-h-11 min-w-11 rounded-xl border px-3 py-2 text-xs font-bold ${safeExpensePage === page ? 'border-emerald-400 bg-emerald-500 text-slate-950' : 'border-emerald-500/20 text-slate-300'}`}>{page}</button>
                    ))}
                    <button type="button" onClick={() => setExpensePage(Math.min(totalExpensePages, safeExpensePage + 1))} disabled={safeExpensePage === totalExpensePages} className="min-h-11 rounded-xl border border-emerald-500/20 px-3 py-2 text-xs font-bold text-slate-300 disabled:opacity-35">შემდეგი</button>
                  </div>
                </nav>
              )}
            </div>
          </div>
        )}

        {(visibleAdminTab === 'ai_analyst' || adminContentTab === 'ai_analyst') && (
          <div className="admin-ai-analyst min-w-0 border space-y-4">
            <h3 className="font-black text-white text-base flex items-center gap-2.5 border-b border-emerald-500/20 pb-4">
              <Sparkles className="w-5 h-5 text-emerald-400" /> AI ბიზნეს ასისტენტი & ანალიტიკოსი
            </h3>
            <p className="text-xs text-slate-300">წესებზე დაფუძნებული ასისტენტი — გარე AI მოდელი დაკავშირებული არ არის. პასუხები ეფუძნება არჩეულ პერიოდსა და დადასტურებულ მონაცემებს.</p>
            <div className="flex flex-wrap gap-2" aria-label="სწრაფი კითხვები">{['შემოსავალი','წმინდა მოგება','ხარჯები','გაუქმებული შეკვეთები','დამატებითი მომსახურება'].map(question => <button key={question} type="button" disabled={isAiThinking} onClick={() => setAiQuery(question)} className="rounded-xl border border-slate-700 bg-slate-950 px-3 text-xs text-slate-200">{question}</button>)}</div>
            <div role="log" aria-label="ფინანსური ასისტენტის პასუხები" aria-live="polite" className="admin-ai-chat min-w-0 border space-y-3 max-h-[400px] overflow-y-auto text-xs">
              {aiChatLogs.map((log, idx) => (
                <div key={idx} className={`admin-ai-message flex ${log.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div data-admin-pro-assistant-role={log.role === "user" ? "user" : "assistant"} className="admin-ai-bubble min-w-0 border">
                    {log.text}
                  </div>
                </div>
              ))}
              {isAiThinking && <div className="admin-ai-thinking text-xs" role="status">მზადდება ფინანსური პასუხი…</div>}
            </div>
            <form onSubmit={handleAiAsk} className="admin-ai-composer flex gap-3">
              <input type="text" aria-label="ფინანსური კითხვა" maxLength={500} placeholder="დასვით კითხვა (მაგ: რა არის ჩვენი სუფთა მოგება?)..." value={aiQuery} onChange={e => setAiQuery(e.target.value)} className="flex-1 bg-slate-950 border border-emerald-500/25 p-4 rounded-2xl text-xs text-white outline-none shadow-inner" />
              <button type="submit" disabled={isAiThinking || !aiQuery.trim()} aria-busy={isAiThinking} className="bg-emerald-500 text-slate-950 font-black px-6 py-4 rounded-2xl cursor-pointer shadow-lg">გაგზავნა</button>
            </form>
          </div>
        )}

        {(visibleAdminTab === 'staff' || adminContentTab === 'staff') && (
          <AdminStaffManagement
            usersList={usersList}
            logActivity={logActivity}
            isOwner={isOwner}
            visualContent={adminVisualDesign.content}
          />
        )}

        {/* 📦 შეკვეთების სრული და პროფესიონალური მართვის პანელი */}
        {(visibleAdminTab === 'orders' || adminContentTab === 'orders') && (
          <div className="admin-orders-panel min-w-0 border rounded-xl p-3 sm:p-4 space-y-4">
            <div className="admin-orders-header admin-orders-heading flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-emerald-500/20 pb-5">
              <div>
                <h3 className="font-black text-white text-lg flex items-center gap-2.5">
                  <PackageCheck className="w-6 h-6 text-emerald-400" /> {adminVisualDesign.content.ordersTitle} ({ordersReady && !ordersError ? filteredOrders.length : "—"})
                </h3>
                <p className="text-xs text-slate-400 mt-1">{adminVisualDesign.content.ordersDescription}</p>
              </div>
              <button 
                type="button"
                onClick={handleExportOrders}
                disabled={!hasOrdersPermission || !ordersReady || Boolean(ordersError) || !orders?.length}
                title="ყველა დადასტურებული შეკვეთის CSV ექსპორტი (ფილტრებისგან დამოუკიდებლად)"
                className="bg-slate-950 hover:bg-slate-900 text-emerald-400 border border-emerald-500/30 px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-2 transition cursor-pointer shadow"
              >
                <Download className="w-4 h-4" /> {adminVisualDesign.content.ordersExportLabel}
              </button>
            </div>

            {orderStatusNotice && <div className="flex items-start gap-2 rounded-xl border px-3 py-2 shadow-sm min-w-0" data-admin-unified-feedback={orderStatusNotice.type} style={orderStatusNotice.type === 'success' ? {background:'#e5f4eb',color:'#145c40',borderColor:'#a8d6bc'} : {background:'#fce5e8',color:'#9c2538',borderColor:'#e4b4bf'}}><p role={orderStatusNotice.type === 'error' ? 'alert' : 'status'} className="flex-1 min-w-0 break-words text-xs leading-relaxed">{orderStatusNotice.text}</p><button type="button" aria-label="შეტყობინების დახურვა" onClick={() => setOrderStatusNotice(null)} className="shrink-0 min-h-11 min-w-11 grid place-items-center rounded-lg"><X className="w-4 h-4" aria-hidden="true" /></button></div>}
            {orderNoteNotice && !selectedOrderForModal && <div className="flex items-start gap-2 rounded-xl border px-3 py-2 shadow-sm min-w-0" data-admin-unified-feedback={orderNoteNotice.type} style={orderNoteNotice.type === 'success' ? {background:'#e5f4eb',color:'#145c40',borderColor:'#a8d6bc'} : {background:'#fce5e8',color:'#9c2538',borderColor:'#e4b4bf'}}><p role={orderNoteNotice.type === 'error' ? 'alert' : 'status'} className="flex-1 min-w-0 break-words text-xs leading-relaxed">{orderNoteNotice.text}</p><button type="button" aria-label="შეტყობინების დახურვა" onClick={() => setOrderNoteNotice(null)} className="shrink-0 min-h-11 min-w-11 grid place-items-center rounded-lg"><X className="w-4 h-4" aria-hidden="true" /></button></div>}
            {/* ძებნა და სტატუსების ფილტრაცია */}
            <div aria-label="შეკვეთების ძიება და ფილტრები" role="group" className="admin-orders-toolbar admin-orders-controls flex flex-col sm:flex-row gap-3 items-center justify-between">
              <div className="admin-order-search admin-orders-search relative w-full sm:w-80">
                <input 
                  type="text" 
                  placeholder="ნომერი, სახელი, ტელეფონი, პროდუქტი..." 
                  aria-label="შეკვეთების ძებნა"
                  value={orderSearchQuery} 
                  onChange={e => { setOrderSearchQuery(e.target.value); setOrderPageByStatus({}); }} 
                  className="w-full bg-slate-950 border border-emerald-500/20 rounded-2xl pl-10 pr-4 py-3 text-xs text-white outline-none focus:border-emerald-400 shadow-inner" 
                />
                <Search aria-hidden="true" className="w-4 h-4 text-emerald-400 absolute left-3.5 top-3.5" />
                {orderSearchQuery && <button type="button" className="admin-workspace-order-clear" aria-label="ძიების გასუფთავება" onClick={() => { setOrderSearchQuery(''); setOrderPageByStatus({}); }}><X className="w-4 h-4" aria-hidden="true" /></button>}
              </div>

              <div className="admin-order-status-picker">
                <label htmlFor="admin-order-status-filter">შეკვეთის სტატუსი</label>
                <select id="admin-order-status-filter" value={orderStatusFilter} onChange={event => setOrderStatusFilter(event.target.value)}>
                  {orderStatusOptions.map(status => <option key={status} value={status}>{status}</option>)}
                </select>
              </div>

              <div className="admin-order-status-filters flex items-center gap-1.5 bg-slate-950 p-1.5 rounded-2xl border border-emerald-500/20 w-full sm:w-auto overflow-x-auto" role="group" aria-label="შეკვეთების სტატუსის ფილტრები">
                {orderStatusOptions.map(st => (
                  <button 
                    key={st}
                    type="button"
                    aria-pressed={orderStatusFilter === st}
                    data-admin-order-filter={st}
                    onClick={() => setOrderStatusFilter(st)}
                    className={`px-3 py-2 rounded-xl font-bold text-[11px] cursor-pointer transition whitespace-nowrap ${orderStatusFilter === st ? 'bg-emerald-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'}`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {!ordersReady || ordersError ? <p role={ordersError ? "alert" : "status"} className="admin-workspace-orders-notice rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-200">{ordersError ? "შეკვეთების სრული სია ვერ ჩაიტვირთა. ნაჩვენები ჩანაწერები შესაძლოა არასრული იყოს." : "შეკვეთების სრული სია ჯერ არ დადასტურებულა."}</p> : <div className="admin-pro-order-result-row"><p className="admin-workspace-orders-result text-xs text-slate-400" role="status">ნაპოვნია {filteredOrders.length} / {orders.length} შეკვეთა</p>{filteredOrders.length > 0 && (orderSearchQuery || orderStatusFilter !== "ყველა") && <button type="button" data-admin-pro-order-reset="true" className="admin-workspace-orders-reset" onClick={() => { setOrderSearchQuery(""); setOrderStatusFilter("ყველა"); setOrderPageByStatus({}); }}>ფილტრების გასუფთავება</button>}</div>}
            {/* შეკვეთების სია */}
            <div className="admin-orders-list space-y-4">
              {filteredOrders.length === 0 ? (
                <div data-admin-pro-feedback="empty" className="admin-workspace-orders-empty text-center py-8"><p className="text-slate-400 text-xs">{!ordersReady || ordersError ? "დადასტურებული ჩანაწერები ჯერ არ არის ხელმისაწვდომი." : orderSearchQuery || orderStatusFilter !== "ყველა" ? "შერჩეული ფილტრებით შეკვეთები ვერ მოიძებნა." : "შეკვეთები ჯერ არ არის."}</p>{(orderSearchQuery || orderStatusFilter !== "ყველა") && <button type="button" className="admin-workspace-orders-reset" onClick={() => { setOrderSearchQuery(""); setOrderStatusFilter("ყველა"); setOrderPageByStatus({}); }}>ფილტრების გასუფთავება</button>}</div>
              ) : (
                paginatedOrders.map(o => (
                  <div key={o.id} className="admin-order-card min-w-0 p-3 rounded-xl border flex flex-col gap-3 text-xs transition-colors">
                    <div data-admin-pro-order-heading="true" className="admin-order-card-heading flex min-w-0 flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-slate-800/80 pb-3">
                      <div>
                        <span data-admin-pro-order-number="true" className="font-black text-emerald-400 text-sm">#{o.id}</span>
                        <span data-admin-pro-order-date="true" className="text-slate-400 text-[11px] ml-2">({o.date} {o.time || ''})</span>
                      </div>
                      <div className="text-left sm:text-right">
                        <span className="admin-unified-order-amount-label">ჯამი</span>
                        <span data-admin-pro-order-total="true" className="font-black text-white text-base">{typeof formatPrice === 'function' ? formatPrice(o.totalGEL) : o.totalGEL + ' ₾'}</span>
                      </div>
                    </div>

                    <div className="admin-order-card-customer grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-300">
                      <p><span className="admin-unified-order-field-label">მყიდველი</span><b className="text-white">{o.customerName}</b></p>
                      <p><span className="admin-unified-order-field-label">ტელეფონი</span><b className="text-emerald-300">{o.phone}</b></p>
                      <p className="sm:col-span-2 text-slate-400 text-[11px]"><span className="admin-unified-order-field-label">მისამართი</span><span className="admin-unified-order-field-value">{o.address}</span></p>
                      {o.adminNote && <p className="sm:col-span-2 text-amber-300 text-[11px] italic"><span className="admin-unified-order-field-label">შენიშვნა</span><span className="admin-unified-order-field-value">{o.adminNote}</span></p>}
                    </div>

                    {!o.stock_deducted_at && (
                      <div role="note" className="admin-order-stock-warning rounded-2xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-amber-200 text-[11px] leading-relaxed">
                        ⚠️ ძველი შეკვეთა — მარაგის ჩამოჭრა სისტემაში დადასტურებული არ არის. გაუქმებისას მარაგი ავტომატურად არ აღდგება. გაუქმებამდე გადაამოწმეთ პროდუქტის რეალური მარაგი.
                      </div>
                    )}

                    <div className="admin-order-card-footer flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800/60">
                      <div className="flex items-center gap-2">
                        <span className="text-slate-400 text-[11px]">სტატუსი:</span>
                        <span data-admin-order-status={getOrderStatusFilterKey(o.status)} className={`admin-order-status-badge ${getOrderStatusClasses(getOrderStatusFilterKey(o.status))} px-3 py-1 rounded-xl text-[10px] font-black`}>
                          {getOrderStatusFilterKey(o.status) || 'სტატუსი უცნობია'}
                        </span>
                      </div>

                      {orderStatusBusy.has(String(o.id)) && <p role="status" className="text-xs text-slate-400">სტატუსი ახლდება…</p>}
                      <div className="admin-order-actions flex flex-wrap items-center gap-2 w-full sm:w-auto justify-end">
                        <button 
                          type="button"
                          data-admin-order-action="details"
                          aria-label={`შეკვეთა #${o.id} — სრული დეტალები`}
                          onClick={(event) => {
                            orderDetailTriggerRef.current = event.currentTarget;
                            setSelectedOrderForModal(o);
                            setOrderAdminNoteInput(o.adminNote || '');
                          }} 
                          className="bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 font-bold text-xs cursor-pointer shadow"
                        >
                          <Eye className="w-4 h-4 text-emerald-400" /> სრული დეტალები
                        </button>

                        <button 
                          type="button"
                          onClick={() => handlePrintInvoice(o)} 
                          data-admin-order-action="invoice"
                          aria-label={`შეკვეთა #${o.id} — ინვოისის ბეჭდვა`}
                          title="ინვოისის ბეჭდვა"
                          className="bg-slate-900 hover:bg-slate-800 text-emerald-400 border border-emerald-500/20 px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 font-bold text-xs cursor-pointer shadow"
                        >
                          <Printer className="w-4 h-4" /> ინვოისი
                        </button>

                        {(isCancelledOrderStatus(o.status) || isDeliveredOrderStatus(o.status)) ? (
                          (isDeliveredOrderStatus(o.status)
                            ? Boolean(o.stock_deducted_at) && !o.stock_restored_at
                            : Boolean(o.stock_deducted_at) && Boolean(o.stock_restored_at)) ? (
                            isOwner ? (
                              <button
                                type="button"
                                onClick={() => handleUpdateOrderStatus(o.id, 'ახალი')}
                                aria-label={`შეკვეთა #${o.id} ხელახლა გააქტიურება`}
                                disabled={orderStatusBusy.has(String(o.id))}
                                title={isDeliveredOrderStatus(o.status)
                                  ? 'მთავარი ადმინისტრატორის პაროლის დადასტურებით დაბრუნდება ახალ სტატუსზე; მარაგი უცვლელი დარჩება.'
                                  : 'მთავარი ადმინისტრატორის პაროლის დადასტურებით შემოწმდება და აღდგება მარაგი.'}
                                className="admin-order-reactivate-button min-h-11 w-full sm:w-auto px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs transition cursor-pointer inline-flex items-center justify-center gap-1.5"
                              >
                                <KeyRound className="w-4 h-4 shrink-0" />
                                {isDeliveredOrderStatus(o.status) ? 'დასრულებულის ხელახლა გააქტიურება' : 'გაუქმებულის ხელახლა გააქტიურება'}
                              </button>
                            ) : (
                              <span className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-slate-400 text-[10px] leading-relaxed">
                                ხელახლა გააქტიურება მხოლოდ მთავარ ადმინისტრატორს შეუძლია
                              </span>
                            )
                          ) : (
                            <span
                              className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-amber-200 text-[10px] leading-relaxed"
                              title="რეაქტივაცია მოითხოვს მარაგის ისტორიის დადასტურებულ ჩანაწერებს."
                            >
                              რეაქტივაცია მიუწვდომელია — მარაგის ისტორია არასრულია
                            </span>
                          )
                        ) : (
                          <div className="admin-order-status-actions flex flex-wrap items-center justify-start sm:justify-end gap-1 bg-slate-900 p-1 rounded-2xl border border-emerald-500/20 w-full sm:w-auto" role="group" aria-label={`შეკვეთა #${o.id} — სტატუსის ცვლილება`} aria-busy={orderStatusBusy.has(String(o.id))}>
                            <button type="button" data-admin-order-status="ახალი" aria-pressed={getOrderStatusFilterKey(o.status) === 'ახალი'} aria-disabled={orderStatusBusy.has(String(o.id)) || undefined} onClick={() => handleUpdateOrderStatus(o.id, 'ახალი')} disabled={isDeliveredOrderStatus(o.status) || isShippedOrderStatus(o.status)} className={`px-2.5 py-1.5 rounded-xl font-bold text-[10px] cursor-pointer transition disabled:opacity-40 disabled:cursor-not-allowed aria-disabled:opacity-40 aria-disabled:cursor-not-allowed ${getOrderStatusFilterKey(o.status) === 'ახალი' ? 'bg-blue-400 text-slate-950 shadow' : 'text-slate-400 hover:text-white'}`}>ახალი</button>
                            <button type="button" data-admin-order-status="მუშავდება" aria-pressed={getOrderStatusFilterKey(o.status) === 'მუშავდება'} aria-disabled={orderStatusBusy.has(String(o.id)) || undefined} onClick={() => handleUpdateOrderStatus(o.id, 'მუშავდება')} disabled={isDeliveredOrderStatus(o.status) || isShippedOrderStatus(o.status)} className={`px-2.5 py-1.5 rounded-xl font-bold text-[10px] cursor-pointer transition disabled:opacity-40 disabled:cursor-not-allowed aria-disabled:opacity-40 aria-disabled:cursor-not-allowed ${getOrderStatusFilterKey(o.status) === 'მუშავდება' ? 'bg-amber-400 text-slate-950 shadow' : 'text-slate-400 hover:text-white'}`}>მუშავდება</button>
                            <button type="button" data-admin-order-status="გაგზავნილი" aria-pressed={getOrderStatusFilterKey(o.status) === 'გაგზავნილი'} aria-disabled={orderStatusBusy.has(String(o.id)) || undefined} onClick={() => handleUpdateOrderStatus(o.id, 'გაგზავნილი')} disabled={isDeliveredOrderStatus(o.status)} className={`px-2.5 py-1.5 rounded-xl font-bold text-[10px] cursor-pointer transition disabled:opacity-40 disabled:cursor-not-allowed aria-disabled:opacity-40 aria-disabled:cursor-not-allowed ${getOrderStatusFilterKey(o.status) === 'გაგზავნილი' ? 'bg-cyan-400 text-slate-950 shadow' : 'text-slate-400 hover:text-white'}`}>გაგზავნილი</button>
                            <button type="button" data-admin-order-status="დასრულებული" aria-pressed={getOrderStatusFilterKey(o.status) === 'დასრულებული'} aria-disabled={orderStatusBusy.has(String(o.id)) || undefined} onClick={() => handleUpdateOrderStatus(o.id, 'დასრულებული')} disabled={isDeliveredOrderStatus(o.status)} className={`px-2.5 py-1.5 rounded-xl font-bold text-[10px] cursor-pointer transition disabled:opacity-40 disabled:cursor-not-allowed aria-disabled:opacity-40 aria-disabled:cursor-not-allowed ${isDeliveredOrderStatus(o.status) ? 'bg-emerald-400 text-slate-950 shadow' : 'text-slate-400 hover:text-white'}`}>ჩაბარებული</button>
                            <button type="button" data-admin-order-status="გაუქმებული" aria-pressed={getOrderStatusFilterKey(o.status) === 'გაუქმებული'} aria-disabled={orderStatusBusy.has(String(o.id)) || undefined} onClick={() => handleUpdateOrderStatus(o.id, 'გაუქმებული')} disabled={isShippedOrderStatus(o.status) || isDeliveredOrderStatus(o.status)} title={isShippedOrderStatus(o.status) || isDeliveredOrderStatus(o.status) ? 'გაგზავნილი ან ჩაბარებული შეკვეთის გაუქმება დაბრუნების პროცესის გარეშე დაუშვებელია.' : undefined} className="px-2.5 py-1.5 rounded-xl font-bold text-[10px] cursor-pointer transition disabled:opacity-40 disabled:cursor-not-allowed aria-disabled:opacity-40 aria-disabled:cursor-not-allowed text-slate-400 hover:text-white">გაუქმება</button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
              {filteredOrders.length > ORDERS_PER_PAGE && (
                <nav aria-label="შეკვეთების გვერდები" className="admin-orders-pagination flex flex-wrap items-center justify-between gap-3 border-t border-emerald-500/20 pt-4">
                  <p className="text-[11px] text-slate-400">ნაჩვენებია {(safeOrderPage - 1) * ORDERS_PER_PAGE + 1}–{Math.min(safeOrderPage * ORDERS_PER_PAGE, filteredOrders.length)} / {filteredOrders.length}</p>
                  <div className="flex flex-wrap items-center justify-center gap-1.5">
                    <button type="button" onClick={() => setCurrentOrderPage(Math.max(1, safeOrderPage - 1))} disabled={safeOrderPage === 1} className="px-3 py-2 rounded-xl border border-emerald-500/20 text-slate-300 text-xs font-bold disabled:opacity-30 disabled:cursor-not-allowed">წინა</button>
                    {orderPaginationItems.map((page, index) => page === '…' ? (
                      <span key={`orders-gap-${index}`} className="px-1 text-slate-500" aria-hidden="true">…</span>
                    ) : (
                      <button key={page} type="button" onClick={() => setCurrentOrderPage(page)} aria-label={`შეკვეთების გვერდი ${page}`} aria-current={safeOrderPage === page ? 'page' : undefined} className={`min-w-9 px-3 py-2 rounded-xl text-xs font-black transition ${safeOrderPage === page ? 'bg-emerald-500 text-slate-950' : 'border border-emerald-500/20 text-slate-300 hover:bg-slate-900'}`}>{page}</button>
                    ))}
                    <button type="button" onClick={() => setCurrentOrderPage(Math.min(totalOrderPages, safeOrderPage + 1))} disabled={safeOrderPage === totalOrderPages} className="px-3 py-2 rounded-xl border border-emerald-500/20 text-slate-300 text-xs font-bold disabled:opacity-30 disabled:cursor-not-allowed">შემდეგი</button>
                  </div>
                </nav>
              )}
            </div>
          </div>
        )}

        {/* 🌟 ORDER DETAILS FULL MODAL (შეკვეთის დეტალური ხედვის მოდალი) */}
        {selectedOrderForModal && (
          <div ref={orderDetailDialogRef} tabIndex="-1" className="admin-order-detail-overlay fixed inset-0 z-[9999] bg-slate-950/90 backdrop-blur-md flex items-start sm:items-center justify-center p-2 sm:p-4 overflow-y-auto overscroll-contain animate-in fade-in" role="dialog" aria-modal="true" aria-labelledby="admin-order-detail-title">
            <div className="admin-order-detail-modal bg-[#0d0d10] border border-emerald-500/50 rounded-2xl sm:rounded-[2.5rem] p-4 sm:p-8 max-w-3xl w-full space-y-5 sm:space-y-6 text-xs text-white shadow-2xl relative max-h-[calc(100dvh-1rem)] sm:max-h-[92vh] overflow-y-auto overscroll-contain">
              
              <div className="admin-order-detail-header flex justify-between items-center border-b border-emerald-500/20 pb-4">
                <div className="flex items-center gap-3">
                  <div className="bg-emerald-500/20 p-3 rounded-2xl border border-emerald-500/30">
                    <PackageCheck className="w-6 h-6 text-emerald-400" />
                  </div>
                  <div>
                    <h3 id="admin-order-detail-title" className="font-black text-base text-white">შეკვეთა #{selectedOrderForModal.id}</h3>
                    <p className="text-[11px] text-slate-400">თარიღი: {selectedOrderForModal.date} {selectedOrderForModal.time || ''}</p>
                  </div>
                </div>
                <button
                  ref={orderDetailCloseButtonRef}
                  type="button"
                  onClick={() => setSelectedOrderForModal(null)}
                  aria-label="შეკვეთის დეტალების დახურვა"
                  className="p-2.5 bg-slate-900 hover:bg-rose-500/20 text-slate-300 hover:text-rose-400 rounded-2xl border border-emerald-500/20 transition cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* 1. მომხმარებლის სრული ინფორმაცია */}
              <div className="admin-order-customer min-w-0 border space-y-2">
                <h4 className="font-black text-emerald-400 text-sm mb-3">მომხმარებლის ინფორმაცია</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-300">
                  <p><span className="admin-unified-order-field-label">სახელი და გვარი</span><b className="text-white">{selectedOrderForModal.customerName}</b></p>
                  <p><span className="admin-unified-order-field-label">ტელეფონი</span><a href={`tel:${selectedOrderForModal.phone}`} className="text-emerald-300 font-black hover:underline">{selectedOrderForModal.phone}</a></p>
                  <p><span className="admin-unified-order-field-label">ელფოსტა</span><b className="text-white">{selectedOrderForModal.user_email || 'მითითებული არ არის'}</b></p>
                  <p>სტატუსი: <span data-admin-order-status={getOrderStatusFilterKey(selectedOrderForModal.status)} className={`admin-order-status-badge ${getOrderStatusClasses(getOrderStatusFilterKey(selectedOrderForModal.status))} px-2.5 py-0.5 rounded-full font-bold`}>{getOrderStatusFilterKey(selectedOrderForModal.status) || 'სტატუსი უცნობია'}</span></p>
                  <p className="sm:col-span-2 text-slate-300 pt-1"><span className="admin-unified-order-field-label">სრული მისამართი</span><b className="text-white">{selectedOrderForModal.address}</b></p>
                </div>
              </div>

              {/* 2. პროდუქტების სრული ინფორმაცია და ფოტოები */}
              <div className="admin-order-items-section space-y-3">
                <h4 className="font-black text-emerald-400 text-sm">შეკვეთილი პროდუქტები ({normalizeOrderItems(selectedOrderForModal.items).length})</h4>
                
                <div className="space-y-3">
                  {normalizeOrderItems(selectedOrderForModal.items).length > 0 ? (
                    normalizeOrderItems(selectedOrderForModal.items).map((item, idx) => (
                      <div key={idx} className="admin-order-item bg-slate-950 p-4 rounded-3xl border border-emerald-500/20 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                        {resolveOrderItemImage(item, products) ? (
                          <AdminThumbnail data-admin-pro-order-image="true" src={resolveOrderItemImage(item, products)} alt={item.name || 'შეკვეთილი პროდუქტი'} className="w-16 h-16 object-contain bg-slate-900 p-1.5 rounded-2xl border border-emerald-500/20 shrink-0" />
                        ) : (
                          <div data-admin-pro-order-image="true" className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center text-slate-500 text-[10px] shrink-0">ფოტო არ არის</div>
                        )}
                        <div className="admin-order-item-info flex-1 space-y-1">
                          <h5 className="font-black text-white text-sm">{item.name}</h5>
                          <div className="flex flex-wrap gap-2 text-[11px] text-slate-300">
                            {item.sku && <span className="bg-slate-900 px-2 py-0.5 rounded border border-slate-800">SKU: <b>{item.sku}</b></span>}
                            {item.selectedSize && <span className="bg-slate-900 px-2 py-0.5 rounded border border-slate-800">ზომა: <b>{item.selectedSize}</b></span>}
                            {item.selectedColor && <span className="bg-slate-900 px-2 py-0.5 rounded border border-slate-800">ფერი: <b>{item.selectedColor}</b></span>}
                            {item.customVariantName && <span className="bg-slate-900 px-2 py-0.5 rounded border border-amber-500/30">ვარიანტი: <b>{item.customVariantName}</b></span>}
                            {item.gift_wrap === true && <span className="bg-amber-950/40 text-amber-200 px-2 py-0.5 rounded border border-amber-800/60">სასაჩუქრე შეფუთვა (+5 ₾)</span>}
                            {item.vip_warranty === true && <span className="bg-amber-950/40 text-amber-200 px-2 py-0.5 rounded border border-amber-800/60">VIP გარანტია (+15 ₾)</span>}
                            <span>რაოდენობა: <b>{item.quantity || 1}</b></span>
                          </div>
                          {item.gift_message && <p className="text-amber-200 text-[11px] break-words">სასაჩუქრე ტექსტი: {item.gift_message}</p>}
                        </div>
                        <div className="admin-order-item-price text-right w-full sm:w-auto flex sm:flex-col justify-between items-center sm:items-end pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-900">
                          <span className="text-slate-400 text-[10px]">ერთეულის ფასი: {item.priceGEL || item.price || 0} ₾</span>
                          <span className="font-black text-emerald-400 text-sm">{formatPrice ? formatPrice((item.priceGEL || item.price || 0) * (item.quantity || 1)) : ((item.priceGEL || item.price || 0) * (item.quantity || 1)) + ' ₾'}</span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="bg-slate-950 p-4 rounded-2xl border border-emerald-500/20 text-slate-300">
                      <p>{selectedOrderForModal.itemSummary || 'პროდუქტების დეტალური სია არ არის ხელმისაწვდომი.'}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* 3. შეკვეთის ფინანსური დეტალები */}
              <div className="admin-order-financials min-w-0 border space-y-2">
                <h4 className="font-black text-emerald-400 text-sm mb-2">შეკვეთის თანხა</h4>
                <p className="text-slate-400 text-[11px] leading-relaxed">გადახდის მეთოდი და გადახდის სტატუსი ამ შეკვეთის მონაცემებში ხელმისაწვდომი არ არის.</p>
                {selectedOrderForModal.checkoutBreakdown && (
                  <div className="space-y-2 border-y border-slate-800 py-3 text-sm">
                    <div className="flex justify-between gap-3 text-slate-300">
                      <span>პროდუქტებისა და დამატებითი სერვისების ჯამი:</span>
                      <b>{formatPrice ? formatPrice(selectedOrderForModal.checkoutBreakdown.subtotalGEL) : selectedOrderForModal.checkoutBreakdown.subtotalGEL.toFixed(2) + ' ₾'}</b>
                    </div>
                    {selectedOrderForModal.checkoutBreakdown.discountGEL > 0 && (
                      <div className="flex justify-between gap-3 text-emerald-300">
                        <span>ფასდაკლება{selectedOrderForModal.checkoutBreakdown.couponCode ? ` (${selectedOrderForModal.checkoutBreakdown.couponCode})` : ''}:</span>
                        <b>−{formatPrice ? formatPrice(selectedOrderForModal.checkoutBreakdown.discountGEL) : selectedOrderForModal.checkoutBreakdown.discountGEL.toFixed(2) + ' ₾'}</b>
                      </div>
                    )}
                    <div className="flex justify-between gap-3 text-slate-300">
                      <span>მიტანის საფასური:</span>
                      <b>{formatPrice ? formatPrice(selectedOrderForModal.checkoutBreakdown.deliveryGEL) : selectedOrderForModal.checkoutBreakdown.deliveryGEL.toFixed(2) + ' ₾'}</b>
                    </div>
                  </div>
                )}
                <div className="flex justify-between text-base font-black text-white pt-2 border-t border-slate-800">
                  <span>შეკვეთის ჯამი:</span>
                  <span className="text-emerald-400 text-lg">{formatPrice ? formatPrice(selectedOrderForModal.totalGEL) : selectedOrderForModal.totalGEL + ' ₾'}</span>
                </div>
              </div>

              {/* 4. ადმინისტრატორის პირადი შენიშვნა */}
              <div className="admin-order-note-editor space-y-2">
                <label htmlFor="admin-workspace-order-note" className="text-slate-300 font-bold block">ადმინისტრატორის შენიშვნა შეკვეთაზე:</label>
                {orderNoteNotice && orderNoteNotice.orderId === String(selectedOrderForModal.id) && <div className="flex items-start gap-2 rounded-xl border px-3 py-2 shadow-sm min-w-0" data-admin-unified-feedback={orderNoteNotice.type} style={orderNoteNotice.type === 'success' ? {background:'#e5f4eb',color:'#145c40',borderColor:'#a8d6bc'} : {background:'#fce5e8',color:'#9c2538',borderColor:'#e4b4bf'}}><p role={orderNoteNotice.type === 'error' ? 'alert' : 'status'} className="flex-1 min-w-0 break-words text-xs leading-relaxed">{orderNoteNotice.text}</p><button type="button" aria-label="შეტყობინების დახურვა" onClick={() => setOrderNoteNotice(null)} className="shrink-0 min-h-11 min-w-11 grid place-items-center rounded-lg"><X className="w-4 h-4" aria-hidden="true" /></button></div>}
                <div className="admin-order-note-controls flex flex-col sm:flex-row gap-2">
                  <input 
                    id="admin-workspace-order-note"
                    type="text" 
                    maxLength={5000}
                    placeholder="ჩაწერეთ შენიშვნა (მაგ: კლიენტმა ითხოვა 14:00 საათზე მოტანა)..." 
                    value={orderAdminNoteInput}
                    disabled={isSavingOrderNote}
                    onChange={e => setOrderAdminNoteInput(e.target.value)}
                    className="flex-1 bg-slate-950 border border-emerald-500/20 p-3 rounded-2xl text-white outline-none focus:border-emerald-400"
                  />
                  <button
                    type="button"
                    onClick={() => handleSaveOrderAdminNote(selectedOrderForModal.id)}
                    disabled={isSavingOrderNote}
                    className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-5 py-3 rounded-2xl transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSavingOrderNote ? 'ინახება…' : 'შენახვა'}
                  </button>
                </div>
              </div>

              {/* მოდალის ქვედა ღილაკები */}
              <div className="admin-order-detail-footer flex flex-col sm:flex-row gap-3 pt-2">
                <button 
                  type="button"
                  onClick={() => handlePrintInvoice(selectedOrderForModal)} 
                  className="flex-1 bg-slate-900 hover:bg-slate-800 text-emerald-400 border border-emerald-500/30 font-black py-3.5 rounded-2xl transition cursor-pointer flex items-center justify-center gap-2"
                >
                  <Printer className="w-4 h-4" /> ინვოისის ბეჭდვა / PDF
                </button>
                <button type="button"
                  onClick={() => setSelectedOrderForModal(null)} 
                  className="flex-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black py-3.5 rounded-2xl transition cursor-pointer"
                >
                  დახურვა
                </button>
              </div>

            </div>
          </div>
        )}

        {(visibleAdminTab === 'support' || adminContentTab === 'support') && (
          <div className="admin-support-panel min-w-0 border space-y-4">
            <h3 className="font-black text-white text-base flex items-center gap-2.5 border-b border-emerald-500/20 pb-4">
              <HelpCircle className="w-5 h-5 text-emerald-400" /> {adminVisualDesign.content.supportTitle} ({supportTicketsReady ? supportTickets.length : "—"})
            </h3>
            {supportTicketsError && (
              <div role="alert" className="rounded-2xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-200">
                მხარდაჭერის შეტყობინებების ჩატვირთვა ვერ მოხერხდა. ბოლო წარმატებით მიღებული მონაცემები შენარჩუნებულია. დეტალი: {supportTicketsError}
                <button type="button" onClick={() => void fetchTickets()} className="ml-2 underline underline-offset-2">ხელახლა ცდა</button>
              </div>
            )}
            <div role="group" aria-label="მხარდაჭერის ფილტრები" className="admin-workspace-support-filters grid gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] items-end">
              <div className="min-w-0"><label htmlFor="admin-workspace-support-search" className="block text-xs text-slate-300 mb-1">მოთხოვნის ძიება</label><input id="admin-workspace-support-search" type="search" value={supportSearch} onChange={e => { setSupportSearch(e.target.value); setSelectedSupportTicketId(null); }} placeholder="სახელი, ელფოსტა, თემა ან ID" className="w-full min-w-0 rounded-xl border border-slate-700 bg-slate-950 px-3 text-white text-xs" /></div>
              <div className="min-w-0"><label htmlFor="admin-workspace-support-status" className="block text-xs text-slate-300 mb-1">სტატუსი</label><select id="admin-workspace-support-status" value={supportStatusFilter} onChange={e => { setSupportStatusFilter(e.target.value); setSelectedSupportTicketId(null); }} className="w-full min-w-0 rounded-xl border border-slate-700 bg-slate-950 px-3 text-white text-xs"><option value="all">ყველა</option><option value="ღია">ღია</option><option value="მუშავდება">მუშავდება</option><option value="მოგვარებული">მოგვარებული</option></select></div>
              <button type="button" disabled={supportTicketsLoading} onClick={() => void fetchTickets()} className="rounded-xl border border-slate-700 px-3 text-xs text-slate-200">განახლება</button>
            </div>
            <div className="min-w-0"><label htmlFor="admin-workspace-support-type" className="block text-xs text-slate-300 mb-1">მოთხოვნის ტიპი</label><select id="admin-workspace-support-type" value={supportRequestFilter} onChange={e => { setSupportRequestFilter(e.target.value); setSelectedSupportTicketId(null); }} className="w-full min-w-0 rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-white text-xs"><option value="all">ყველა მიმართვა</option><option value="requests">დაბრუნება და გაცვლა</option><option value="return">დაბრუნება</option><option value="exchange">გაცვლა</option></select></div>
            {supportRequestFilter !== 'all' && <p className="text-xs text-slate-400">ტიპი მითითებულია მიმართვის თემის მიხედვით. გადაწყვეტილებამდე გადაამოწმეთ შეკვეთა და მისი მფლობელი. მხარდაჭერის სტატუსი არ ცვლის ფინანსურ ან მარაგის მონაცემებს.</p>}
            {(supportSearch || supportStatusFilter !== 'all' || supportRequestFilter !== 'all') && <button type="button" onClick={() => { setSupportSearch(''); setSupportStatusFilter('all'); setSupportRequestFilter('all'); setSelectedSupportTicketId(null); }} className="rounded-xl bg-slate-800 px-3 text-xs text-slate-200">ფილტრების გასუფთავება</button>}
            <p data-admin-pro-support-summary="true" role="status" className="text-xs text-slate-300">{supportTicketsReady && !supportTicketsError ? `ღია: ${supportTickets.filter(ticket => ticket.status === 'ღია').length} · მუშავდება: ${supportTickets.filter(ticket => ticket.status === 'მუშავდება').length} · მოგვარებული: ${supportTickets.filter(ticket => ticket.status === 'მოგვარებული').length} · ნაჩვენებია: ${visibleSupportTickets.length}` : supportTicketsLoading ? 'მოთხოვნები იტვირთება…' : 'მოთხოვნების სია ჯერ არ არის დადასტურებული.'}</p>
            <div className="admin-support-list space-y-3">
              {visibleSupportTickets.length === 0 ? (
                <p data-admin-pro-feedback={supportTicketsLoading ? "loading" : supportTicketsError ? "error" : !supportTicketsReady ? "pending" : "empty"} className="text-slate-500 text-xs py-8 text-center">{supportTicketsLoading ? 'მოთხოვნები იტვირთება…' : supportTicketsError ? 'მოთხოვნების სია ვერ განახლდა. სცადეთ ხელახლა.' : !supportTicketsReady ? 'სია დასადასტურებელია.' : supportTickets.length ? 'ფილტრებით მოთხოვნა ვერ მოიძებნა.' : adminVisualDesign.content.supportEmptyLabel}</p>
              ) : (
                visibleSupportTickets.map(t => (
                  <div key={t.id} className="admin-support-ticket min-w-0 border space-y-3 text-xs">
                    <div className="admin-support-ticket-header flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-emerald-500/20 pb-4">
                      <div className="admin-support-ticket-meta flex items-center gap-3 flex-wrap">
                        <span className="font-black text-emerald-400 text-sm">#{t.id}</span>
                        <span className="text-white font-black text-sm">{t.subject}</span>
                        <span data-admin-pro-ticket-status={t.status === "ღია" ? "open" : t.status === "მუშავდება" ? "working" : t.status === "მოგვარებული" ? "resolved" : "unknown"}>{t.status === "ღია" || t.status === "მუშავდება" || t.status === "მოგვარებული" ? t.status : "უცნობი სტატუსი"}</span>
                        <span className="text-slate-500 text-[10px]">({t.date})</span>
                      </div>
                      
                      <div className="admin-support-ticket-controls flex items-center gap-2.5 flex-wrap">
                        <div className="admin-support-status-actions flex items-center gap-1 bg-slate-950 p-1.5 rounded-2xl border border-emerald-500/20" role="group" aria-label={`ტიკეტი #${t.id} — სტატუსი`}>
                          <button type="button" aria-pressed={t.status === 'ღია'} disabled={!supportTicketsReady || !!supportTicketsError || !!supportStatusBusy[String(t.id)] || !!replySending[String(t.id)] || t.status === 'ღია'} onClick={() => handleUpdateTicketStatus(t.id, 'ღია')} className={`px-3 py-1.5 rounded-xl font-bold text-[10px] cursor-pointer transition ${t.status === 'ღია' ? 'bg-emerald-400 text-slate-950 shadow' : 'text-slate-400 hover:text-white'}`}>ღია</button>
                          <button type="button" aria-pressed={t.status === 'მუშავდება'} disabled={!supportTicketsReady || !!supportTicketsError || !!supportStatusBusy[String(t.id)] || !!replySending[String(t.id)] || t.status === 'მუშავდება'} onClick={() => handleUpdateTicketStatus(t.id, 'მუშავდება')} className={`px-3 py-1.5 rounded-xl font-bold text-[10px] cursor-pointer transition ${t.status === 'მუშავდება' ? 'bg-emerald-500/80 text-slate-950 shadow' : 'text-slate-400 hover:text-white'}`}>მუშავდება</button>
                          <button type="button" aria-pressed={t.status === 'მოგვარებული'} disabled={!supportTicketsReady || !!supportTicketsError || !!supportStatusBusy[String(t.id)] || !!replySending[String(t.id)] || t.status === 'მოგვარებული'} onClick={() => handleUpdateTicketStatus(t.id, 'მოგვარებული')} className={`px-3 py-1.5 rounded-xl font-bold text-[10px] cursor-pointer transition ${t.status === 'მოგვარებული' ? 'bg-emerald-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'}`}>მოგვარებული</button>
                        </div>
                        <button type="button" onClick={() => {
                          const ticketId = String(t.id);
                          if (String(selectedSupportTicketId) === ticketId) setSelectedSupportTicketId(null);
                          else { setSelectedSupportTicketId(ticketId); fetchSupportTicketThread(ticketId); }
                        }} aria-expanded={String(selectedSupportTicketId) === String(t.id)} aria-controls={`admin-support-thread-${t.id}`} className="rounded-2xl border border-cyan-500/30 bg-cyan-500/10 px-3 py-2.5 font-bold text-cyan-200 transition hover:bg-cyan-500/20">
                          {String(selectedSupportTicketId) === String(t.id) ? 'მიმოწერის დამალვა' : 'მიმოწერის ნახვა'}
                        </button>
                      </div>
                    </div>

                    <div className="admin-support-ticket-content space-y-1.5">
                      <div className="admin-unified-support-customer"><span>მომხმარებელი</span><b>{t.customerName}</b><span>{t.email}</span></div>
                      <p className="admin-support-ticket-message border mt-2">
                        <b className="text-emerald-400 block mb-1">მომხმარებლის შეტყობინება</b> {t.message}
                      </p>
                    </div>

                    {t.reply && (
                      <div className="admin-support-ticket-reply border space-y-1">
                        <b className="text-emerald-400 block text-xs">ადმინისტრატორის პასუხი:</b>
                        <p className="text-slate-200">{t.reply}</p>
                      </div>
                    )}

                    {String(selectedSupportTicketId) === String(t.id) && (
                      <div id={`admin-support-thread-${t.id}`} role="region" aria-label={`ტიკეტი #${t.id} — მიმოწერის ისტორია`} className="admin-unified-support-thread min-w-0 border space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <b className="text-cyan-200 text-xs">მიმოწერის სრული ისტორია</b>
                          <button type="button" onClick={() => fetchSupportTicketThread(t.id)} className="text-cyan-300 underline underline-offset-2">განახლება</button>
                        </div>
                        {supportTicketThreadLoading[String(t.id)] ? <p className="text-slate-400 py-3">მიმოწერა იტვირთება…</p>
                          : supportTicketThreadErrors[String(t.id)] ? (
                            <div role="alert" className="text-rose-300 space-y-2">
                              <p>{supportTicketThreadErrors[String(t.id)]}</p>
                              <button type="button" onClick={() => fetchSupportTicketThread(t.id)} className="underline underline-offset-2">ხელახლა ცდა</button>
                            </div>
                          ) : (supportTicketThreads[String(t.id)] || []).length === 0 ? <p className="text-slate-400 py-3">მიმოწერის ჩანაწერები ჯერ არ არის.</p>
                          : (
                            <div className="admin-unified-support-thread-list space-y-2.5 max-h-96 overflow-y-auto" role="log" aria-label="მიმოწერის ჩანაწერები" aria-live="polite">
                              {(supportTicketThreads[String(t.id)] || []).map(entry => (
                                <div key={entry.id} data-admin-pro-thread-role={entry.sender_role === "admin" ? "admin" : "customer"} className={`rounded-xl border p-3 ${entry.sender_role === 'admin' ? 'border-emerald-500/30 bg-emerald-950/20' : 'border-slate-700 bg-slate-950/70'}`}>
                                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                                    <b className={entry.sender_role === 'admin' ? 'text-emerald-300' : 'text-cyan-200'}>{entry.sender_role === 'admin' ? 'ადმინისტრატორი' : (entry.sender_name || 'მომხმარებელი')}</b>
                                    <span className="text-[10px] text-slate-500">{entry.created_at ? new Date(entry.created_at).toLocaleString('ka-GE') : ''}</span>
                                  </div>
                                  <p className="text-slate-200 whitespace-pre-wrap break-words">{entry.message}</p>
                                </div>
                              ))}
                            </div>
                          )}
                      </div>
                    )}

                    <h4 className="admin-unified-support-reply-title">პასუხის დაწერა</h4>
                    <div className="admin-support-reply-form flex flex-col sm:flex-row gap-3 pt-2">
                      <textarea
                        rows={3} 
                        placeholder="დაწერეთ პასუხი მომხმარებლისთვის..." 
                        aria-label={`ტიკეტი #${t.id} — პასუხის ტექსტი`}
                        maxLength={4000}
                        value={replyInputs[t.id] !== undefined ? replyInputs[t.id] : ''}
                        onChange={e => setReplyInputs(prev => ({ ...prev, [t.id]: e.target.value }))}
                        className="admin-support-reply-input min-w-0 flex-1 resize-y bg-slate-950 border border-emerald-500/20 p-3.5 rounded-2xl text-white outline-none focus:border-emerald-400 shadow-inner"
                      />
                      <button 
                        type="button"
                        onClick={() => handleSendTicketReply(t.id)}
                        aria-label={`ტიკეტი #${t.id} — პასუხის გაგზავნა`}
                        disabled={!supportTicketsReady || !!supportTicketsError || !!supportStatusBusy[String(t.id)] || !!replySending[String(t.id)] || !String(replyInputs[t.id] || '').trim()}
                        aria-busy={!!replySending[String(t.id)]}
                        className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-6 py-3.5 rounded-2xl transition flex items-center justify-center gap-2 shrink-0 cursor-pointer shadow-lg shadow-emerald-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Send className="w-4 h-4" /> {replySending[String(t.id)] ? 'იგზავნება…' : 'გაგზავნა'}
                      </button>
                    </div>
                    <p className="text-xs text-slate-400 break-words">{String(replyInputs[t.id] || '').length} / 4000 · პასუხი ინახება მხარდაჭერის მიმოწერაში; ელფოსტით არ იგზავნება.</p>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {(visibleAdminTab === 'products' || adminContentTab === 'products') && (
          <div className="admin-products-panel space-y-6">
            {orderProductWorkspace([
            <div key="editor" className="admin-unified-product-editor min-w-0 border space-y-4">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-emerald-500/20 pb-4">
                <div className="min-w-0"><h3 className="font-black text-white text-base flex items-center gap-2.5">
                  <Plus className="w-5 h-5 text-emerald-400" /> {editingProductId ? 'პროდუქტის სრული რედაქტირება' : similarProductSource ? 'მსგავსი პროდუქტის შექმნა' : 'პროდუქტის დამატება'}
                </h3><p className="admin-pro-product-helper">ძირითადი ინფორმაცია, მახასიათებლები და ფოტოები.</p></div>
                <button 
                  onClick={handleExportProducts}
                  className="bg-slate-950 hover:bg-slate-900 text-emerald-400 border border-emerald-500/30 px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-2 transition cursor-pointer shadow"
                >
                  <Download className="w-4 h-4" /> პროდუქტების ექსპორტი (CSV)
                </button>
              </div>

              <nav className="admin-unified-product-jumps" aria-label="პროდუქტის მართვის სწრაფი გადასვლები">
                {[['geostore-product-form', 'ძირითადი'], ['admin-unified-product-description', 'აღწერა'], ['admin-unified-product-attributes', 'მახასიათებლები'], ...((isClothing || isShoes) ? [['admin-unified-size-color-stock', 'ზომები და მარაგი']] : []), ['admin-unified-product-variants', 'ვარიანტები'], ['admin-unified-product-gallery', 'ფოტოები'], ['admin-pro-catalogue-title', 'კატალოგი']].map(([target, label]) => (
                  <button key={target} type="button" onClick={() => { const section = document.getElementById(target); section?.scrollIntoView({block: 'start', behavior: 'auto'}); section?.focus({preventScroll: true}); }}>{label}</button>
                ))}
              </nav>
              {(productSaveBusy || productSaveNotice) && <div className="admin-video02-save-feedback" role={productSaveNotice?.type === "error" ? "alert" : "status"} data-result={productSaveBusy ? "pending" : productSaveNotice.type}>{productSaveBusy ? "პროდუქტი ინახება…" : productSaveNotice.text}</div>}
              <form id="geostore-product-form" tabIndex={-1} onSubmit={handleSaveProduct} inert={productSaveBusy ? "" : undefined} aria-busy={productSaveBusy} className="admin-product-form space-y-5 text-xs">
                {similarProductSource && !editingProductId && <div className="admin-similar-draft-note" role="status"><strong>ახალი მონახაზი · {similarProductSource}</strong><p>გადმოტანილია აღწერა, კატეგორია და მახასიათებლები. შეავსეთ ახალი სახელი, ფასი, თვითღირებულება, ფოტოები და რეალური მარაგი. ინდივიდუალური ვარიანტების ფასები საწყისად 0 ₾-ია.</p><button type="button" onClick={()=>{if(window.confirm("გაუქმდეს მსგავსი პროდუქტის მონახაზი?"))resetProductEditor();}}>მონახაზის გაუქმება</button></div>}
                <details className="admin-product-quality-review" data-quality-state={draftQuality.issues.length?'review':'complete'}>
                  <summary><span>მონახაზის ხარისხის შემოწმება</span><strong>{draftQuality.score}%</strong></summary>
                  <progress max="100" value={draftQuality.score} aria-label="მონახაზის შევსების ხარისხი"/>
                  <p>შევსების შეფასება ეფუძნება მხოლოდ ველების არსებობასა და ფორმატს. ეს არ არის ფოტოების რეალური ჩატვირთვის ან სერვერის ვალიდაციის ტესტი.</p>
                  {draftQuality.issues.length?<div className="admin-quality-issues">{draftQuality.issues.map(issue=><button key={issue.key} type="button" onClick={()=>{const section=document.getElementById(issue.target);section?.scrollIntoView({block:'start',behavior:'auto'});section?.focus({preventScroll:true});}}><span>{issue.label}</span><span aria-hidden="true">→</span></button>)}</div>:<p>შემოწმებული ველები შევსებულია.</p>}
                  <p>რეკომენდაციები არ ბლოკავს შენახვას; არსებული სავალდებულო ვალიდაცია უცვლელია.</p>
                </details>
                <h4 className="admin-pro-product-section-title">ძირითადი ინფორმაცია</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div>
                    <label htmlFor="admin-workspace-product-name" className="text-slate-400 font-bold block mb-1">პროდუქტის დასახელება *</label>
                    <input id="admin-workspace-product-name" type="text" required maxLength={160} placeholder="მაგ: ჰუდი / iPhone" value={productForm.name} onChange={e => setProductForm({...productForm, name: e.target.value})} className="w-full bg-slate-950 border border-emerald-500/20 p-3.5 rounded-2xl text-white outline-none focus:border-emerald-400 shadow-inner" />
                  </div>
                  <div>
                    <label htmlFor="admin-workspace-product-price" className="text-slate-400 font-bold block mb-1">გასაყიდი ფასი (GEL) *</label>
                    <input id="admin-workspace-product-price" type="number" min="0" max="1000000000" step="0.01" inputMode="decimal" required placeholder="99" value={productForm.priceGEL} onChange={e => setProductForm({...productForm, priceGEL: e.target.value})} className="w-full bg-slate-950 border border-emerald-500/20 p-3.5 rounded-2xl text-emerald-400 font-black outline-none focus:border-emerald-400 shadow-inner" />
                  </div>
                  <div>
                    <label htmlFor="admin-workspace-product-cost" className="text-slate-400 font-bold block mb-1">თვითღირებულება (₾)</label>
                    <input id="admin-workspace-product-cost" type="number" min="0" max="1000000000" step="0.01" inputMode="decimal" placeholder="45" value={productForm.purchaseCost} onChange={e => setProductForm({...productForm, purchaseCost: e.target.value})} className="w-full bg-slate-950 border border-emerald-500/20 p-3.5 rounded-2xl text-cyan-400 font-bold outline-none focus:border-emerald-400 shadow-inner" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div>
                    <label htmlFor="admin-workspace-product-category" className="text-slate-400 font-bold block mb-1">კატეგორია *</label>
                    <select id="admin-workspace-product-category"
                      value={productForm.category} 
                      onChange={e => handleCategoryChange(e.target.value)} 
                      className="w-full bg-slate-950 border border-emerald-500/20 p-3.5 rounded-2xl text-emerald-400 font-bold outline-none focus:border-emerald-400 shadow-inner cursor-pointer"
                    >
                      {safeCategories.map(cat => (
                        <option key={cat.id} value={cat.name}>{categoryChoiceLabel(cat,safeCategories)}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="admin-workspace-product-brand" className="text-slate-400 font-bold block mb-1">ბრენდი</label>
                    <input id="admin-workspace-product-brand" type="text" placeholder="Apple / Nike" value={productForm.brand} onChange={e => setProductForm({...productForm, brand: e.target.value})} className="w-full bg-slate-950 border border-emerald-500/20 p-3.5 rounded-2xl text-white outline-none focus:border-emerald-400 shadow-inner" />
                  </div>
                  <div>
                    <label htmlFor="admin-workspace-product-stock" className="text-slate-400 font-bold block mb-1">მარაგი</label>
                    <input id="admin-workspace-product-stock" type="number" min="0" max="1000000" step="1" inputMode="numeric" placeholder="10" value={productForm.stock} disabled={Boolean(editingProductId)} onChange={e => setProductForm({...productForm, stock: e.target.value})} className="w-full bg-slate-950 border border-emerald-500/20 p-3.5 rounded-2xl text-white outline-none focus:border-emerald-400 shadow-inner disabled:opacity-60 disabled:cursor-not-allowed" />
                    {editingProductId && <p className="mt-1 text-[11px] leading-relaxed text-amber-300">მარაგი შეცვალეთ კატალოგში, შეკვეთების უსაფრთხო აღრიცხვისთვის.</p>}
                  </div>
                </div>

                <section id="admin-unified-product-description" tabIndex={-1} className="admin-workspace-product-content space-y-3" aria-labelledby="admin-workspace-product-content-title">
                  <h4 id="admin-workspace-product-content-title" className="font-bold text-white text-sm">აღწერა და დამატებითი ინფორმაცია</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className="admin-workspace-product-field">ძველი ფასი (₾)
                      <input type="number" min="0" max="1000000000" step="0.01" inputMode="decimal" value={productForm.oldPriceGEL} onChange={e => setProductForm(prev => ({ ...prev, oldPriceGEL: e.target.value }))} placeholder="არასავალდებულო" />
                      <small>ფასდაკლების გარეშე დატოვეთ ცარიელი.</small>
                    </label>
                    <label className="admin-workspace-product-field">მომწოდებელი
                      <input type="text" value={productForm.vendor} onChange={e => setProductForm(prev => ({ ...prev, vendor: e.target.value }))} />
                    </label>
                    <label className="admin-workspace-product-field sm:col-span-2">პროდუქტის აღწერა
                      <textarea rows={4} maxLength={5000} value={productForm.description} onChange={e => setProductForm(prev => ({ ...prev, description: e.target.value }))} placeholder="მასალა, დეტალები, გამოყენება…" />
                      <small>{String(productForm.description || '').length} / 5000</small>
                    </label>
                    <label className="admin-workspace-product-field sm:col-span-2">ტეგები
                      <input type="text" maxLength={1000} value={productForm.tags} onChange={e => setProductForm(prev => ({ ...prev, tags: e.target.value }))} placeholder="ახალი, საზაფხულო, კლასიკური" />
                      <small>გამოყავით მძიმეებით; მაქსიმუმ 30 უნიკალური ტეგი.</small>
                    </label>
                  </div>
                  <label className="admin-workspace-product-featured flex items-center gap-2"><input type="checkbox" checked={Boolean(productForm.isFeatured)} onChange={e => setProductForm(prev => ({ ...prev, isFeatured: e.target.checked }))} /> გამორჩეული პროდუქტი</label>
                </section>
                <div id="admin-unified-product-attributes" tabIndex={-1} className="admin-product-attributes min-w-0 border rounded-xl p-3 space-y-3">
                  <h4 className="font-black text-amber-400 text-sm flex items-center gap-2">
                    <Sparkles className="w-4 h-4" /> 
                    <span>კატეგორიის მახასიათებლები: {productForm.category}</span>
                  </h4>

                  {isClothing && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="text-slate-400 font-bold block mb-1">ზომები</label>
                        <input type="text" aria-label="ზომები" value={productOptionDrafts.availableSizes} onChange={e => setProductOptionDrafts(prev => ({ ...prev, availableSizes: e.target.value }))} onBlur={e => handleProductOptionChange('availableSizes', e.target.value)} className="w-full bg-slate-900 border border-emerald-500/20 p-3 rounded-xl text-white text-base sm:text-xs min-h-[48px] admin-product-option-input outline-none focus:border-emerald-400" />
                      </div>
                      <div>
                        <label className="text-slate-400 font-bold block mb-1">მასალა</label>
                        <input type="text" aria-label="მასალა" placeholder="100% ბამბა" value={productForm.material} onChange={e => setProductForm({...productForm, material: e.target.value})} className="w-full bg-slate-900 border border-emerald-500/20 p-3 rounded-xl text-white outline-none" />
                      </div>
                      <div>
                        <label className="text-slate-400 font-bold block mb-1">ფერები</label>
                        <input type="text" aria-label="ფერები" value={productOptionDrafts.availableColors} onChange={e => setProductOptionDrafts(prev => ({ ...prev, availableColors: e.target.value }))} onBlur={e => handleProductOptionChange('availableColors', e.target.value)} className="w-full bg-slate-900 border border-emerald-500/20 p-3 rounded-xl text-white text-base sm:text-xs min-h-[48px] admin-product-option-input outline-none focus:border-emerald-400" />
                      </div>
                    </div>
                  )}

                  {isShoes && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="text-slate-400 font-bold block mb-1">ზომები (EU)</label>
                        <input type="text" aria-label="ზომები (EU)" value={productOptionDrafts.availableSizes} onChange={e => setProductOptionDrafts(prev => ({ ...prev, availableSizes: e.target.value }))} onBlur={e => handleProductOptionChange('availableSizes', e.target.value)} className="w-full bg-slate-900 border border-emerald-500/20 p-3 rounded-xl text-white text-base sm:text-xs min-h-[48px] admin-product-option-input outline-none focus:border-emerald-400" />
                      </div>
                      <div>
                        <label className="text-slate-400 font-bold block mb-1">მასალა</label>
                        <input type="text" aria-label="მასალა" placeholder="ტყავი" value={productForm.material} onChange={e => setProductForm({...productForm, material: e.target.value})} className="w-full bg-slate-900 border border-emerald-500/20 p-3 rounded-xl text-white outline-none" />
                      </div>
                      <div>
                        <label className="text-slate-400 font-bold block mb-1">ფერები</label>
                        <input type="text" aria-label="ფერები" value={productOptionDrafts.availableColors} onChange={e => setProductOptionDrafts(prev => ({ ...prev, availableColors: e.target.value }))} onBlur={e => handleProductOptionChange('availableColors', e.target.value)} className="w-full bg-slate-900 border border-emerald-500/20 p-3 rounded-xl text-white text-base sm:text-xs min-h-[48px] admin-product-option-input outline-none focus:border-emerald-400" />
                      </div>
                    </div>
                  )}

                  {isLaptop && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="text-slate-400 font-bold block mb-1">პროცესორი (CPU)</label>
                        <input type="text" aria-label="პროცესორი (CPU)" placeholder="Apple M3 / Intel i7" value={productForm.cpu} onChange={e => setProductForm({...productForm, cpu: e.target.value})} className="w-full bg-slate-900 border border-emerald-500/20 p-3 rounded-xl text-white outline-none" />
                      </div>
                      <div>
                        <label className="text-slate-400 font-bold block mb-1">RAM</label>
                        <input type="text" aria-label="RAM" placeholder="16GB" value={productForm.ram} onChange={e => setProductForm({...productForm, ram: e.target.value})} className="w-full bg-slate-900 border border-emerald-500/20 p-3 rounded-xl text-white outline-none" />
                      </div>
                      <div>
                        <label className="text-slate-400 font-bold block mb-1">SSD</label>
                        <input type="text" aria-label="SSD" placeholder="512GB" value={productForm.storage} onChange={e => setProductForm({...productForm, storage: e.target.value})} className="w-full bg-slate-900 border border-emerald-500/20 p-3 rounded-xl text-white outline-none" />
                      </div>
                    </div>
                  )}

                  {isPhone && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="text-slate-400 font-bold block mb-1">მეხსიერება</label>
                        <input type="text" aria-label="მეხსიერება" value={productOptionDrafts.availableSizes} onChange={e => setProductOptionDrafts(prev => ({ ...prev, availableSizes: e.target.value }))} onBlur={e => handleProductOptionChange('availableSizes', e.target.value)} className="w-full bg-slate-900 border border-emerald-500/20 p-3 rounded-xl text-white text-base sm:text-xs min-h-[48px] admin-product-option-input outline-none focus:border-emerald-400" />
                      </div>
                      <div>
                        <label className="text-slate-400 font-bold block mb-1">RAM</label>
                        <input type="text" aria-label="RAM" placeholder="8GB" value={productForm.ram} onChange={e => setProductForm({...productForm, ram: e.target.value})} className="w-full bg-slate-900 border border-emerald-500/20 p-3 rounded-xl text-white outline-none" />
                      </div>
                      <div>
                        <label className="text-slate-400 font-bold block mb-1">ფერები</label>
                        <input type="text" aria-label="ფერები" value={productOptionDrafts.availableColors} onChange={e => setProductOptionDrafts(prev => ({ ...prev, availableColors: e.target.value }))} onBlur={e => handleProductOptionChange('availableColors', e.target.value)} className="w-full bg-slate-900 border border-emerald-500/20 p-3 rounded-xl text-white text-base sm:text-xs min-h-[48px] admin-product-option-input outline-none focus:border-emerald-400" />
                      </div>
                    </div>
                  )}

                  {!isClothing && !isShoes && !isLaptop && !isPhone && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-slate-400 font-bold block mb-1">ზომები</label>
                        <input type="text" aria-label="ზომები" value={productOptionDrafts.availableSizes} onChange={e => setProductOptionDrafts(prev => ({ ...prev, availableSizes: e.target.value }))} onBlur={e => handleProductOptionChange('availableSizes', e.target.value)} className="w-full bg-slate-900 border border-emerald-500/20 p-3 rounded-xl text-white text-base sm:text-xs min-h-[48px] admin-product-option-input outline-none focus:border-emerald-400" />
                      </div>
                      <div>
                        <label className="text-slate-400 font-bold block mb-1">ფერები</label>
                        <input type="text" aria-label="ფერები" value={productOptionDrafts.availableColors} onChange={e => setProductOptionDrafts(prev => ({ ...prev, availableColors: e.target.value }))} onBlur={e => handleProductOptionChange('availableColors', e.target.value)} className="w-full bg-slate-900 border border-emerald-500/20 p-3 rounded-xl text-white text-base sm:text-xs min-h-[48px] admin-product-option-input outline-none focus:border-emerald-400" />
                      </div>
                    </div>
                  )}
                  {fashionProfile && !isLaptop && !isPhone && (
                    <div className="admin-fashion-attribute-studio">
                      <div className="admin-fashion-attribute-heading"><Sparkles className="w-5 h-5" aria-hidden="true"/><div><h5>{fashionProfile.title}</h5><p>მახასიათებლები ინახება არსებულ ველებსა და პროდუქტის საძიებო ტეგებში.</p></div></div>
                      {!isClothing&&!isShoes&&<label className="admin-fashion-field">მასალა<input type="text" aria-label="აქსესუარის ან პროდუქტის მასალა" value={productForm.material} onChange={e=>setProductForm(prev=>({...prev,material:e.target.value}))} placeholder="მაგ: ტყავი, ბამბა"/></label>}
                      <div className="admin-fashion-choice-group" role="group" aria-label="მასალის სწრაფი არჩევა">
                        <strong>მასალის სწრაფი არჩევა</strong>
                        <div className="admin-fashion-choice-buttons">{materialChoices.map(value=><button key={value} type="button" aria-pressed={productForm.material===value} disabled={Boolean(String(productForm.material||'').trim())&&productForm.material!==value} onClick={()=>setProductForm(prev=>String(prev.material||'').trim()?prev:{...prev,material:value})}>{value}</button>)}</div>
                        <p>არსებული მასალა ავტომატურად არ ჩანაცვლდება. სხვა მასალისთვის შეცვალეთ ტექსტური ველი.</p>
                      </div>
                      <div className="admin-fashion-field-grid">
                        <label className="admin-fashion-field">მოდელი / სერია<input type="text" value={productForm.model} onChange={e=>setProductForm(prev=>({...prev,model:e.target.value}))} placeholder="მოდელის დასახელება"/></label>
                        <label className="admin-fashion-field">გამძლეობა / მოვლა<input type="text" value={productForm.durability} onChange={e=>setProductForm(prev=>({...prev,durability:e.target.value}))} placeholder="მხოლოდ დადასტურებული ინფორმაცია"/></label>
                      </div>
                      <div className="admin-fashion-tag-section">
                        <strong>დამატებითი მახასიათებლები · საძიებო ტეგები</strong>
                        <p>აირჩიეთ მხოლოდ რეალური მახასიათებლები. ტეგები ემატება არსებულ ტეგებს, ახალი მონაცემთა ველები არ იქმნება.</p>
                        {fashionTagGroups.map(group=><div key={group.label} className="admin-fashion-choice-group" role="group" aria-label={group.label}><b>{group.label}</b><div className="admin-fashion-choice-buttons">{group.values.map(value=>{
                          const selected=fashionTagSelected(productForm.tags,value);
                          const available=appendFashionTag(productForm.tags,value)!==null;
                          return <button key={value} type="button" aria-pressed={selected} disabled={selected||!available} onClick={()=>setProductForm(prev=>{const next=appendFashionTag(prev.tags,value);return next===null?prev:{...prev,tags:next};})}>{value}{selected&&<span aria-hidden="true"> ✓</span>}</button>;
                        })}</div></div>)}
                        <p>ტეგების შეცვლა ან წაშლა შეგიძლიათ აღწერის განყოფილებაში. მაქსიმუმ 30 უნიკალური ტეგი.</p>
                      </div>
                    </div>
                  )}
                </div>

                {!isLaptop && !isPhone && (
                  <div className="admin-variant-preset-panel" aria-label="მახასიათებლების სწრაფი დამატება">
                    <h4>ზომებისა და ფერების სწრაფი დამატება</h4>
                    <p>აირჩიეთ მხოლოდ ის ზომები და ფერები, რომლებიც პროდუქტს ნამდვილად აქვს. არჩევა არ ანაწილებს მარაგს.</p>
                    {[['availableSizes','ზომები',sizePresets],['availableColors','ფერები',colorPresets]].map(([field,label,presets]) => (
                      <div key={field} className="admin-variant-preset-group" role="group" aria-label={label}>
                        <b>{label}</b><div className="admin-variant-preset-buttons">
                          {presets.map(value => {
                            const selected = validateAdminOptionDraft(productOptionDrafts[field]).options.some(item => item.toLocaleLowerCase() === value.toLocaleLowerCase());
                            const next = adminVariantPresetDraft(productOptionDrafts[field], value);
                            const swatch = field === 'availableColors' ? adminVariantColorSwatch(value) : null;
                            return <button key={value} type="button" disabled={selected || next === null} aria-label={selected ? label + ': ' + value + ' — უკვე დამატებულია' : label + ': ' + value + ' — დამატება'} className="admin-variant-preset-button" data-option-selected={selected ? 'true' : 'false'} onClick={() => appendVariantStudioPreset(field,value)}>{swatch && <span aria-hidden="true" className="admin-variant-color-swatch" style={{backgroundColor:swatch}}/>}{value}{selected && <span aria-hidden="true">✓</span>}</button>;
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {(isClothing || isShoes) && (
                  <div id="admin-unified-size-color-stock" tabIndex={-1} className="admin-size-color-stock-editor min-w-0 border rounded-xl p-3 space-y-3">
                    <h4 className="text-cyan-300 font-black text-sm flex items-center gap-2"><Layers className="w-4 h-4" /> ზომისა და ფერის მარაგი <span className="admin-video02-section-count">{sizeColorStock.length}</span></h4>
                    <p className="text-slate-400 text-xs leading-relaxed">თითოეული ზომა/ფერი ცალკე აღირიცხება. 0 — მიუწვდომელია. საერთო მარაგი ავტომატურად არ ნაწილდება.</p>
                    <div className="admin-video02-variant-summary" aria-label="მარაგის შეჯამება">
                      <span>კომბინაციები <b>{sizeColorStock.length} / 50</b></span>
                      <span>ჯამური მარაგი <b>{variantStockSummary.total} ც.</b></span>
                      <span>მარაგშია <b>{variantStockSummary.available}</b></span>
                      <span>ამოწურული <b>{variantStockSummary.out}</b></span>
                    </div>
                    {sizeColorStock.length === 0 ? (
                      <button type="button" onClick={handleEnableSizeColorStock} className="w-full rounded-xl border border-cyan-400/40 bg-cyan-500/10 px-4 py-3 text-xs font-black text-cyan-200">შექმენი ზომებისა და ფერების მარაგის ცხრილი</button>
                    ) : (
                      <>
                        <div className="admin-variant-studio-filter">
                          <label>ზომა<select value={effectiveVariantSize} onChange={event => setVariantStudioSize(event.target.value)}><option value="">ყველა ზომა</option>{variantSizeOptions.map(value => <option key={value} value={value}>{value}</option>)}</select></label>
                          <label>ფერი<select value={effectiveVariantColor} onChange={event => setVariantStudioColor(event.target.value)}><option value="">ყველა ფერი</option>{variantColorOptions.map(value => <option key={value} value={value}>{value}</option>)}</select></label>
                          <button type="button" onClick={() => {setVariantStudioSize('');setVariantStudioColor('');}}>გასუფთავება</button>
                        </div>
                        <p role="status" className="admin-pro-product-helper">ნაჩვენებია {variantVisibleRows.length} / {sizeColorStock.length} კომბინაცია. ფილტრები მარაგს არ ცვლის.</p>
                        <div className="admin-variant-studio-grid grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {variantVisibleRows.map(variant => (
                            <div key={variant.id} className="admin-size-color-stock-row flex items-center justify-between gap-3 rounded-xl border border-cyan-500/20 bg-slate-900 p-3">
                              <div className="admin-size-color-stock-identity min-w-0">
                                <b className="block text-white text-xs">{variant.size || '—'} / {variant.color || '—'}</b>
                                <span className="admin-variant-stock-state" data-variant-stock={Number(variant.stock)>0?'available':'out'}>{adminVariantColorSwatch(variant.color) && <span className="admin-variant-color-swatch" aria-hidden="true" style={{backgroundColor:adminVariantColorSwatch(variant.color)}}/>}{Number(variant.stock)>0?'მარაგშია':'ამოწურული'}</span>
                                <span className="text-[10px] text-slate-500">{Number(variant.priceGEL ?? productForm.priceGEL ?? 0).toFixed(2)} ₾</span>
                              </div>
                              <label className="admin-size-color-stock-control flex items-center gap-2 text-[10px] text-slate-400">
                                მარაგი
                                <input type="number" min="0" max="1000000" step="1" inputMode="numeric" aria-label={`მარაგი: ${variant.size || "—"} / ${variant.color || "—"}`} value={variant.stock} onChange={event => handleSizeColorStockChange(variant.id, event.target.value)} className="w-20 bg-slate-950 border border-cyan-500/30 p-2 rounded-lg text-white text-xs outline-none" />
                              </label>
                            </div>
                          ))}
                        </div>
                        <button type="button" onClick={handleEnableSizeColorStock} className="w-full rounded-xl border border-cyan-400/30 bg-cyan-500/10 px-4 py-3 text-xs font-bold text-cyan-200">ზომებისა და ფერების კომბინაციების განახლება</button>
                      </>
                    )}
                  </div>
                )}

                <div id="admin-unified-product-variants" tabIndex={-1} className="admin-product-variants-editor min-w-0 border rounded-xl p-3 space-y-3">
                  <h4 className="text-amber-400 font-black text-sm flex items-center gap-2"><Layers className="w-4 h-4" /> ინდივიდუალური ვარიანტები <span className="admin-video02-section-count">{productVariants.length}</span></h4>
                  <p className="text-slate-400 text-xs leading-relaxed">თითოეულ ვარიანტს აქვს საკუთარი ფასი და მარაგი — ორივე სერვერზე მოწმდება.</p>
                  <div className="admin-video02-variant-summary" aria-label="ვარიანტების შეჯამება">
                    <span>ვარიანტები <b>{productVariants.length} / 50</b></span>
                    <span>ჯამური მარაგი <b>{customStockSummary.total} ც.</b></span>
                    <span>მარაგშია <b>{customStockSummary.available}</b></span>
                    <span>ამოწურული <b>{customStockSummary.out}</b></span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                    <input aria-label="ვარიანტის სახელი" value={newVarName} onChange={e => setNewVarName(e.target.value)} maxLength={80} placeholder="ვარიანტის სახელი" className="sm:col-span-2 min-w-0 bg-slate-900 border border-amber-500/20 p-3 rounded-xl text-white text-xs outline-none" />
                    <input aria-label="ვარიანტის ფასი ლარში" value={newVarPrice} onChange={e => setNewVarPrice(e.target.value)} inputMode="decimal" placeholder="ფასი ₾" className="min-w-0 bg-slate-900 border border-amber-500/20 p-3 rounded-xl text-white text-xs outline-none" />
                    <input aria-label="ვარიანტის მარაგი" value={newVarStock} onChange={e => setNewVarStock(e.target.value)} inputMode="numeric" placeholder="მარაგი (ც.)" className="min-w-0 bg-slate-900 border border-amber-500/20 p-3 rounded-xl text-white text-xs outline-none" />
                    <button type="button" disabled={sizeColorStock.length > 0 || productVariants.length >= 50} onClick={() => handleAddCustomVariant({ preventDefault: () => {} })} className="sm:col-span-4 rounded-xl bg-amber-400 px-4 py-3 text-xs font-black text-slate-950">ვარიანტის დამატება</button>
                  </div>
                  {sizeColorStock.length > 0 && <p className="admin-variant-mode-note">ამ პროდუქტზე ზომა/ფერის მარაგის რეჟიმია ჩართული. ინდივიდუალური ვარიანტები ამ რეჟიმთან ერთად არ გამოიყენება.</p>}
                  {productVariants.length ? <div className="space-y-2">{productVariants.map(variant => (
                    <div key={variant.id} className="admin-custom-variant-row flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-slate-900 p-3 text-xs">
                      <div className="admin-custom-variant-identity min-w-0 flex-1"><b className="text-white">{variant.name}</b><span className="ml-2 text-amber-300">{Number(variant.priceGEL).toFixed(2)} ₾</span></div>
                      {similarProductSource&&!editingProductId&&<label className="admin-similar-variant-price">ფასი (₾)<input type="number" min="0" max="1000000000" step="0.01" inputMode="decimal" aria-label={`ახალი ვარიანტის ფასი: ${variant.name}`} value={variant.priceGEL} onChange={event=>handleSimilarVariantPrice(variant.id,event.target.value)}/></label>}
                      <label className="admin-custom-variant-stock flex items-center gap-2 text-[10px] text-slate-400">
                        მარაგი
                        <input type="number" min="0" max="1000000" step="1" inputMode="numeric" aria-label={`ვარიანტის მარაგი: ${variant.name}`} value={variant.stock} onChange={event => handleCustomVariantStockChange(variant.id, event.target.value)} className="w-20 bg-slate-950 border border-amber-500/30 p-2 rounded-lg text-white text-xs outline-none" />
                      </label>
                      <button type="button" aria-label={`ვარიანტის წაშლა: ${variant.name}`} onClick={() => handleRemoveCustomVariant(variant.id)} className="rounded-lg bg-rose-500/10 px-3 py-2 font-bold text-rose-300">წაშლა</button>
                    </div>
                  ))}</div> : <p className="text-slate-500 text-xs">ვარიანტები ჯერ არ არის დამატებული.</p>}
                </div>

                <div id="admin-unified-product-gallery" tabIndex={-1} aria-busy={productImagesBusy} className="admin-product-gallery min-w-0 space-y-3 border rounded-xl p-3">
                  <label htmlFor="admin-workspace-product-gallery" className="text-slate-300 font-bold flex items-center gap-2 cursor-pointer">
                    <ImageIcon className="w-4 h-4 text-emerald-400" /> პროდუქტის ფოტოები <span className="admin-video02-section-count">{selectedImages.length} / {MAX_PRODUCT_GALLERY_IMAGES}</span>
                  </label>
                  
                  <input id="admin-workspace-product-gallery" aria-label="პროდუქტის ფოტოების არჩევა" type="file" multiple accept="image/jpeg,image/png,image/webp,image/gif" disabled={productImagesBusy} onChange={handleImageChange} className="w-full text-slate-400 text-xs file:mr-4 file:py-2.5 file:px-5 file:rounded-xl file:border-0 file:text-xs file:font-black file:bg-emerald-500 file:text-slate-950 hover:file:bg-emerald-400 cursor-pointer" />
                  
                  <p className="admin-workspace-gallery-help text-slate-400 text-xs">თითოეული მაქსიმუმ 5 MB. პირველი ფოტო მთავარია. ცვლილებები ინახება პროდუქტის შენახვისას.</p>
                  {selectedImages.length === 0 && <div className="admin-video02-gallery-empty"><ImageIcon className="w-6 h-6" aria-hidden="true" /><span>ფოტოები ჯერ არ არის დამატებული</span></div>}
                  {productImagesBusy&&<p role="status" aria-live="polite" className="text-xs text-slate-300">ფოტოები მუშავდება…</p>}
                  {selectedImages.length > 0 && (
                    <div className="admin-product-photo-studio">
                      <div className="admin-product-photo-studio-heading"><strong>ფოტო სტუდია</strong><span>ფოტო {activeGalleryIndex+1} / {selectedImages.length}{activeGalleryIndex===0?' · მთავარი ფოტო':''}</span></div>
                      <div className="admin-product-photo-nav" role="group" aria-label="გალერეის პრევიუს არჩევა">
                        <button type="button" disabled={activeGalleryIndex===0} onClick={()=>setGalleryPreviewIndex(activeGalleryIndex-1)}>წინა ფოტო</button>
                        <button type="button" disabled={activeGalleryIndex===selectedImages.length-1} onClick={()=>setGalleryPreviewIndex(activeGalleryIndex+1)}>შემდეგი ფოტო</button>
                      </div>
                      <CategoryStudioPhotoPreview productPhoto key={activeGalleryIndex+':'+activeGallerySource} src={activeGallerySource} alt={'პროდუქტის ფოტო '+(activeGalleryIndex+1)} pending={productImagesBusy} disabled={productSaveBusy} originalSrc={activeGalleryBackup?.before||''} canUndo={Boolean(activeGalleryBackup)} onUndo={handleUndoGalleryPhoto} onApply={result=>handleGalleryPhotoCopy(activeGalleryIndex,activeGallerySource,result)} onRemove={()=>handleRemoveGalleryPhoto(activeGalleryIndex)} removeLabel={'არჩეული ფოტოს მოცილება: '+(activeGalleryIndex+1)}/>
                      <p className="admin-pro-product-helper">ფოტოების რიგი და დამუშავებული ასლი ინახება მხოლოდ პროდუქტის შენახვის შემდეგ. GIF და შენახული ბმულები არ გადაკეთდება.</p>
                    </div>
                  )}
                  {selectedImages.length > 0 && (
                    <div className="admin-workspace-gallery-grid">
                      {selectedImages.map((img, idx) => (
                        <div key={idx} data-admin-video02-primary={idx === 0 ? "true" : undefined} data-gallery-selected={idx===activeGalleryIndex?"true":undefined} className="admin-workspace-gallery-card">
                        <div className="admin-gallery-reorder" role="group" aria-label={'ფოტო '+(idx+1)+' — რიგის შეცვლა'}>
                          <button type="button" disabled={productImagesBusy||idx===0} aria-label={'ფოტო '+(idx+1)+' — წინ გადატანა'} onClick={()=>handleMoveGalleryPhoto(idx,idx-1)}>←</button>
                          <button type="button" disabled={productImagesBusy||idx===selectedImages.length-1} aria-label={'ფოტო '+(idx+1)+' — უკან გადატანა'} onClick={()=>handleMoveGalleryPhoto(idx,idx+1)}>→</button>
                        </div>
                        <div className="admin-product-gallery-thumbnail relative w-20 h-20 bg-slate-900 border border-emerald-500/20 rounded-2xl p-1.5 shrink-0 shadow-lg">
                          <AdminThumbnail data-admin-pro-gallery-image="true" src={img} alt="" className="w-full h-full object-cover rounded-xl" />
                          <button type="button" onClick={() => handleRemoveGalleryPhoto(idx)} disabled={productImagesBusy} aria-label={`ფოტო ${idx + 1} — წაშლა`} className="admin-product-gallery-remove absolute -top-1.5 -right-1.5 bg-rose-500 text-white rounded-full w-5 h-5 text-[11px] font-black flex items-center justify-center shadow cursor-pointer"><Trash2 className="w-4 h-4 shrink-0" aria-hidden="true" /><span>წაშლა</span></button>
                        </div>
                        <button type="button" className="admin-gallery-preview-select" aria-label={'ფოტო '+(idx+1)+' — წინასწარი ნახვა'} aria-pressed={idx===activeGalleryIndex} onClick={()=>setGalleryPreviewIndex(idx)}>ნახვა · {idx+1}</button>
                        {idx === 0 ? <span className="admin-workspace-gallery-primary">მთავარი ფოტო</span> : <button type="button" disabled={productImagesBusy} className="admin-workspace-gallery-select" onClick={() => { if (!canChangeGallery())return; setSelectedImages(prev => [prev[idx], ...prev.filter((_, i) => i !== idx)]); setGalleryPreviewIndex(0); setGalleryPhotoBackup(backup=>backup?{...backup,index:galleryMovedIndex(backup.index,idx,0)}:null); }}>მთავრად არჩევა</button>}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {editingProductId && <button type="button" onClick={resetProductEditor} className="w-full bg-slate-700 hover:bg-slate-600 text-white font-bold p-3 rounded-2xl">რედაქტირების გაუქმება</button>}
                <button type="submit" disabled={productImagesBusy} className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black p-4 rounded-2xl shadow-xl shadow-emerald-500/20 transition cursor-pointer text-xs">
                  {editingProductId ? 'ცვლილებების შენახვა' : 'პროდუქტის შენახვა'}
                </button>
              </form>
            </div>,
            <div key="catalogue" className="bg-slate-900/80 border border-emerald-500/30 p-6 sm:p-8 rounded-[2rem] sm:rounded-[2.5rem] space-y-5 shadow-2xl backdrop-blur-2xl">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-emerald-500/20 pb-4">
                <div>
                  <h3 tabIndex={-1} id="admin-pro-catalogue-title" className="admin-product-inventory-title font-black text-white text-base">პროდუქტების კატალოგი ({products?.length || 0})</h3>
                  <p className="mt-1 text-[10px] text-slate-400">
                    გამოქვეყნებული: {(products || []).filter(product => (product.isPublished ?? product.is_published) !== false).length}
                    {' · '}დამალული: {(products || []).filter(product => (product.isPublished ?? product.is_published) === false).length}
                  </p>
                </div>
                {studioAppearance && <button type="button" className="admin-reference-add-product" onClick={() => { const form = document.getElementById('geostore-product-form'); form?.scrollIntoView({block:'start',behavior:'auto'}); form?.focus({preventScroll:true}); }}><Plus className="w-4 h-4" aria-hidden="true"/>{editingProductId ? 'რედაქტორზე გადასვლა' : 'პროდუქტის დამატება'}</button>}
                <div aria-label="კატალოგის ფილტრები" role="group" className="admin-product-list-filters flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                  <select
                    aria-label="პროდუქტის კატეგორიის ფილტრი"
                    value={productCategoryFilter}
                    onChange={e => { setProductCategoryFilter(e.target.value); setProductPage(1); }}
                    className="w-full sm:w-52 bg-slate-950 border border-emerald-500/20 rounded-2xl px-3 py-2.5 text-xs text-white outline-none focus:border-emerald-400 shadow-inner"
                  >
                    <option value="ყველა">ყველა კატეგორია</option>
                    {safeCategories.map(category => (
                      <option key={category.id} value={category.name}>
                        {categoryChoiceLabel(category,safeCategories)}
                      </option>
                    ))}
                  </select>
                  <div className="admin-product-search relative w-full sm:w-72">
                    <input
                      type="search"
                      placeholder="ძებნა პროდუქტებში..."
                      aria-label="პროდუქტის ძებნა"
                      aria-describedby="admin-video02-search-help"
                      value={productSearchQuery}
                      onChange={e => { setProductSearchQuery(e.target.value); setProductPage(1); }}
                      className="w-full bg-slate-950 border border-emerald-500/20 rounded-2xl pl-10 pr-4 py-2.5 text-xs text-white outline-none focus:border-emerald-400 shadow-inner"
                    />
                    <Search className="w-4 h-4 text-emerald-400 absolute left-3.5 top-3" />
                  </div>
                </div>
              </div>

              {studioAppearance && <div className="admin-reference-category-tabs" role="group" aria-label="კატეგორიების სწრაფი ფილტრი">
                <button type="button" aria-pressed={productCategoryFilter === 'ყველა'} onClick={() => {setProductCategoryFilter('ყველა');setProductPage(1);}}>ყველა ({(products || []).length})</button>
                {safeCategories.filter(category=>!category.parentId).map(category=><button type="button" key={category.id} aria-pressed={productCategoryFilter===category.name} onClick={()=>{setProductCategoryFilter(category.name);setProductPage(1);}}>{category.name}</button>)}
              </div>}
              <div className="admin-catalogue-status-strip grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2" role="group" aria-label="პროდუქტის სტატუსით გაფილტვრა">
                {[['all','ყველა',PackageCheck],['published','გამოქვეყნებული',Eye],['hidden','დამალული',EyeOff],['low','მცირე მარაგი',Layers],['out','ამოწურული',ShieldAlert]].map(([status,label,StatusIcon]) => (
                  <button key={status} type="button" className={`min-w-0 min-h-[44px] rounded-xl border p-2 text-xs font-semibold flex flex-wrap items-center gap-1.5 ${productStatusFilter === status ? "bg-emerald-500 text-slate-950 border-emerald-400" : "bg-slate-900 text-slate-200 border-slate-600"}`} aria-pressed={productStatusFilter === status} onClick={() => {setProductStatusFilter(status);setProductPage(1);}}><StatusIcon aria-hidden="true" className="w-4 h-4" /><span>{label}</span><b>{productStatusSummary[status]}</b></button>
                ))}
              </div>
              {selectedProductCategory && safeCategories.some(category => category.parentId === selectedProductCategory.id) && (
                <div className="admin-catalogue-subcategories flex flex-wrap gap-2" role="group" aria-label="ქვეკატეგორიების სწრაფი ფილტრი">
                  {safeCategories.filter(category => category.parentId === selectedProductCategory.id).map(category => <button key={category.id} type="button" className="rounded-xl border px-3 py-2 text-xs min-h-[44px]" onClick={() => {setProductCategoryFilter(category.name);setProductPage(1);}}>{categoryChoiceLabel(category,safeCategories)}</button>)}
                </div>
              )}
              <div className="admin-catalogue-quality" aria-label="ჩატვირთული კატალოგის ხარისხის შეჯამება">
                <div className="admin-catalogue-quality-heading"><strong>კატალოგის ხარისხის კონტროლი</strong><span>{qualitySummary.total} ჩატვირთული პროდუქტი</span></div>
                <div className="admin-catalogue-quality-filters" role="group" aria-label="ხარისხის ფილტრები">
                  {[['all','ყველა',qualitySummary.total],['complete','შევსებული',qualitySummary.complete],['review','გადასამოწმებელი',qualitySummary.review],['photos','ფოტოები აკლია',qualitySummary.photos],['attributes','მახასიათებლები აკლია',qualitySummary.attributes]].map(([key,label,count])=><button key={key} type="button" aria-pressed={productQualityFilter===key} onClick={()=>{setProductQualityFilter(key);setProductPage(1);}}><span>{label}</span><b>{count}</b></button>)}
                </div>
                <p>მაჩვენებლები არ ნიშნავს გამოქვეყნების სტატუსს ან რეალური ფოტოს შემოწმებას.</p>
              </div>
              <div className="admin-catalogue-tools grid gap-3">
                <div className="admin-catalogue-mode flex flex-wrap gap-2" role="group" aria-label="კატალოგის ხედის არჩევა">
                  <button type="button" className="rounded-xl border px-3 py-2 min-h-[44px] flex items-center gap-2" aria-pressed={productCatalogueMode === 'compact'} onClick={() => setProductCatalogueMode('compact')}><Layers className="w-4 h-4" aria-hidden="true"/> კომპაქტური სია</button>
                  <button type="button" className="rounded-xl border px-3 py-2 min-h-[44px] flex items-center gap-2" aria-pressed={productCatalogueMode === 'cards'} onClick={() => setProductCatalogueMode('cards')}><LayoutDashboard className="w-4 h-4" aria-hidden="true"/> 3D ბარათები</button>
                </div>
                <div className="admin-catalogue-facets grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                  <label>ბრენდი<select className="w-full min-w-0 rounded-lg border p-2" value={productBrandFilter} onChange={e => {setProductBrandFilter(e.target.value);setProductPage(1);}}><option value="">ყველა ბრენდი</option>{productBrandFilter && !catalogueBrands.includes(productBrandFilter) && <option value={productBrandFilter}>{productBrandFilter}</option>}{catalogueBrands.map(brand => <option key={brand} value={brand}>{brand}</option>)}</select></label>
                  <label>ფასი მინ. (₾)<input type="number" min="0" max="1000000000" step="0.01" inputMode="decimal" className="w-full min-w-0 rounded-lg border p-2" value={productMinPrice} aria-invalid={!cataloguePriceRange.valid} onChange={e => {setProductMinPrice(e.target.value);setProductPage(1);}} /></label>
                  <label>ფასი მაქს. (₾)<input type="number" min="0" max="1000000000" step="0.01" inputMode="decimal" className="w-full min-w-0 rounded-lg border p-2" value={productMaxPrice} aria-invalid={!cataloguePriceRange.valid} onChange={e => {setProductMaxPrice(e.target.value);setProductPage(1);}} /></label>
                  <label>დალაგება<select className="w-full min-w-0 rounded-lg border p-2" value={productSort} onChange={e => {setProductSort(e.target.value);setProductPage(1);}}><option value="newest">უახლესი</option><option value="price-asc">ფასი: ზრდადობით</option><option value="price-desc">ფასი: კლებადობით</option><option value="name">სახელით</option><option value="stock">მარაგი: მცირე პირველად</option></select></label>
                </div>
                {!cataloguePriceRange.valid && <p role="alert" className="admin-pro-product-helper">შეამოწმეთ ფასის დიაპაზონი: მინიმალური ფასი არ უნდა აღემატებოდეს მაქსიმალურს.</p>}
              </div>
              <p id="admin-video02-search-help" className="admin-pro-product-helper">ძიება სახელით, SKU-ით, ბრენდით, კატეგორიით ან მახასიათებლებით.</p>
              <div className="admin-pro-product-result-row"><p role="status" className="admin-pro-product-helper">ნაპოვნია {filteredProducts.length} / {(products || []).length} ჩატვირთული პროდუქტი</p>{filteredProducts.length > 0 && activeProductFilters && <button type="button" data-admin-pro-product-reset="true" className="admin-workspace-product-reset" onClick={clearProductFilters}>ფილტრების გასუფთავება</button>}</div>
              <p className="admin-pro-product-helper admin-catalogue-quick-help">ფასი და მარაგი ინახება ველიდან გასვლისას. Enter — შენახვა; Escape — გაუქმება.</p>
              <div data-admin-catalogue-view={productCatalogueMode} className="admin-products-list space-y-3.5">
                {filteredProducts.length === 0 ? (
                  <div data-admin-pro-feedback="empty" className="rounded-2xl border border-dashed border-emerald-500/20 px-4 py-10 text-center text-xs text-slate-400">
                    <p>{activeProductFilters ? "შერჩეული ფილტრებით პროდუქტები ვერ მოიძებნა." : "პროდუქტები ჯერ არ არის."}</p>
                    {activeProductFilters && <button type="button" className="admin-workspace-product-reset" onClick={clearProductFilters}>ფილტრების გასუფთავება</button>}
                  </div>
                ) : paginatedProducts.map(p => (
                  <div key={p.id} data-admin-catalogue-stock={matchesAdminProductStatus(p, "out") ? "out" : matchesAdminProductStatus(p, "low") ? "low" : "normal"} className="admin-product-row min-w-0 border rounded-xl p-3 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs">
                    <div className="admin-product-identity flex min-w-0 items-center gap-3.5">
                      {p.image ? <AdminThumbnail data-admin-pro-product-image="true" src={p.image} alt="" loading="lazy" decoding="async" className="w-14 h-14 object-cover bg-slate-950 p-1 rounded-2xl border border-emerald-500/20 shrink-0" /> : <div data-admin-pro-product-image="true" className="w-14 h-14 flex items-center justify-center bg-slate-950 rounded-2xl border border-emerald-500/20 shrink-0 text-emerald-400"><ImageIcon className="w-5 h-5" /></div>}
                      <div>
                        <h4 className="font-bold text-white text-sm">{p.name}</h4>
                        <div className="admin-unified-product-meta"><span>{categoryLabelByStorageName(safeCategories,p.category)}</span><span>SKU: {p.sku || '—'}</span></div>
                        <span data-admin-pro-publication={(p.isPublished ?? p.is_published) === false ? "hidden" : "published"} className={`inline-flex mt-1 rounded-full px-2 py-1 text-[10px] font-bold ${(p.isPublished ?? p.is_published) === false ? 'bg-amber-500/10 text-amber-300 border border-amber-400/20' : 'bg-emerald-500/10 text-emerald-300 border border-emerald-400/20'}`}>
                          {(p.isPublished ?? p.is_published) === false ? 'დამალულია მაღაზიაში' : 'გამოქვეყნებულია'}
                        </span>
                        {quickProductNotice?.id === String(p.id) && <p role={quickProductNotice.type === "error" ? "alert" : "status"} className="mt-1 text-xs leading-relaxed" style={{color: quickProductNotice.type === "error" ? "#9c2538" : "#14594a"}}>{quickProductNotice.text}</p>}
                        {["priceGEL","purchaseCost","stock"].some(field => quickProductBusy.has(field + ":" + String(p.id))) && <p role="status" className="mt-1 text-xs">ინახება…</p>}
                        <span className="admin-quality-row-status" data-quality-state={qualityReviews.get(p)?.issues.length?"review":"complete"}>{qualityReviews.get(p)?.issues.length?`გადასამოწმებელი: ${qualityReviews.get(p).issues.length}`:"შემოწმებული ველები შევსებულია"} · {qualityReviews.get(p)?.score ?? 0}%</span>
                        <button type="button" className="admin-similar-product-button" disabled={productSaveBusy||productImagesBusy||productDeleteBusy.size>0||Object.keys(productPublishBusyIds).length>0||quickProductBusy.size>0} aria-label={`მსგავსი პროდუქტის შექმნა: ${p.name}`} onClick={()=>handleCreateSimilarProduct(p)}>მსგავსი პროდუქტი</button>
                      </div>
                    </div>

                    <div aria-label={`პროდუქტის მართვა: ${p.name}`} role="group" inert={productSaveBusy || productDeleteBusy.has(String(p.id)) ? "" : undefined} aria-busy={productDeleteBusy.has(String(p.id)) || productSaveBusy} className="admin-product-controls flex flex-wrap items-center gap-3 w-full sm:w-auto justify-end">
                      <div className="flex items-center gap-2">
                        <span className="admin-unified-product-field-label text-slate-400 text-[11px]">თვითღირებულება (₾)</span>
                        <input 
                          type="number"
                          min="0"
                          step="0.01"
                          inputMode="decimal"
                          aria-label={`თვითღირებულება: ${p.name}`}
                          readOnly={quickProductBusy.has('purchaseCost:' + String(p.id))}
                          aria-busy={quickProductBusy.has('purchaseCost:' + String(p.id))}
                          value={quickProductDrafts['purchaseCost:' + String(p.id)] ?? String(p.purchaseCost !== undefined ? p.purchaseCost : (p.purchase_cost ?? 0))}
                          onChange={e => setQuickProductDrafts(prev => ({ ...prev, ['purchaseCost:' + String(p.id)]: e.target.value }))}
                          onBlur={e => {
                            const key = 'purchaseCost:' + String(p.id);
                            const draft = quickProductDrafts[key];
                            if (draft === undefined) return;
                            if (draft.trim() === '' || Number(draft) === Number(p.purchaseCost ?? p.purchase_cost ?? 0)) {
                              setQuickProductDrafts(prev => { const next = { ...prev }; delete next[key]; return next; });
                              return;
                            }
                            handleQuickUpdateProduct(p.id, 'purchaseCost', draft);
                          }}
                          onKeyDown={e => {
                            const key = 'purchaseCost:' + String(p.id);
                            if (e.key === 'Enter') e.currentTarget.blur();
                            if (e.key === 'Escape') setQuickProductDrafts(prev => { const next = { ...prev }; delete next[key]; return next; });
                          }}
                          className="w-20 bg-slate-950 border border-emerald-500/20 rounded-2xl p-2.5 text-cyan-400 font-black text-center outline-none shadow-inner"
                        />
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="admin-unified-product-field-label text-slate-400 text-[11px]">ფასი (₾)</span>
                        <input 
                          type="number"
                          min="0"
                          step="0.01"
                          inputMode="decimal"
                          aria-label={`ფასი ლარში: ${p.name}`}
                          readOnly={quickProductBusy.has('priceGEL:' + String(p.id))}
                          aria-busy={quickProductBusy.has('priceGEL:' + String(p.id))}
                          value={quickProductDrafts['priceGEL:' + String(p.id)] ?? String(p.priceGEL ?? p.price_gel ?? '')}
                          onChange={e => setQuickProductDrafts(prev => ({ ...prev, ['priceGEL:' + String(p.id)]: e.target.value }))}
                          onBlur={e => {
                            const key = 'priceGEL:' + String(p.id);
                            const draft = quickProductDrafts[key];
                            if (draft === undefined) return;
                            if (draft.trim() === '' || Number(draft) === Number(p.priceGEL ?? p.price_gel)) {
                              setQuickProductDrafts(prev => { const next = { ...prev }; delete next[key]; return next; });
                              return;
                            }
                            handleQuickUpdateProduct(p.id, 'priceGEL', draft);
                          }}
                          onKeyDown={e => {
                            const key = 'priceGEL:' + String(p.id);
                            if (e.key === 'Enter') e.currentTarget.blur();
                            if (e.key === 'Escape') setQuickProductDrafts(prev => { const next = { ...prev }; delete next[key]; return next; });
                          }}
                          className="w-24 bg-slate-950 border border-emerald-500/20 rounded-2xl p-2.5 text-emerald-400 font-black text-center outline-none shadow-inner"
                        />
                      </div>

                      <div className="flex items-center gap-2 bg-slate-900/70 border border-emerald-500/20 rounded-2xl px-2.5 py-1.5">
                        <span className="admin-unified-product-field-label text-slate-300 text-[11px] font-bold">მარაგი (ც.)</span>
                        <input
                          type="number"
                          min="0"
                          step="1"
                          inputMode="numeric"
                          aria-label={`მარაგი: ${p.name}`}
                          readOnly={quickProductBusy.has('stock:' + String(p.id))}
                          aria-busy={quickProductBusy.has('stock:' + String(p.id))}
                          disabled={Array.isArray(p.variants) && p.variants.length > 0}
                          title={Array.isArray(p.variants) && p.variants.length > 0 ? 'ვარიანტების მარაგი შეცვალეთ პროდუქტის რედაქტირების ფანჯარაში.' : 'მარაგის სწრაფი შეცვლა'}
                          value={stockDrafts[String(p.id)] ?? String(p.stock ?? 0)}
                          onChange={e => setStockDrafts(prev => ({ ...prev, [String(p.id)]: e.target.value }))}
                          onBlur={e => {
                            const draft = stockDrafts[String(p.id)];
                            if (draft === undefined) return;
                            if (draft.trim() === '' || Number(draft) === Number(p.stock ?? 0)) {
                              setStockDrafts(prev => { const next = { ...prev }; delete next[String(p.id)]; return next; });
                              return;
                            }
                            handleQuickUpdateProduct(p.id, 'stock', draft);
                          }}
                          onKeyDown={e => {
                            if (e.key === 'Enter') e.currentTarget.blur();
                            if (e.key === 'Escape') setStockDrafts(prev => { const next = { ...prev }; delete next[String(p.id)]; return next; });
                          }}
                          className="w-16 bg-slate-950 border border-emerald-500/20 rounded-xl p-2 text-center font-black text-white outline-none focus:border-emerald-400 disabled:opacity-50 disabled:cursor-not-allowed"
                        />
                        <span data-admin-pro-stock={Number(p.stock ?? 0) <= 0 ? "out" : Number(p.stock ?? 0) <= 3 ? "low" : "available"} className={`text-[10px] font-black whitespace-nowrap ${Number(p.stock ?? 0) <= 0 ? 'text-rose-400' : Number(p.stock ?? 0) <= 3 ? 'text-amber-400' : 'text-emerald-400'}`}>
                          {Number(p.stock ?? 0) <= 0 ? 'არ არის' : Number(p.stock ?? 0) <= 3 ? 'ცოტაა' : 'მარაგშია'}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleToggleProductPublished(p.id)}
                        aria-label={`${(p.isPublished ?? p.is_published) === false ? 'გამოქვეყნება' : 'დამალვა'}: ${p.name}`}
                        disabled={Boolean(productPublishBusyIds[String(p.id)]) || productDeleteBusy.has(String(p.id)) || productSaveBusy}
                        className={`admin-video-publish inline-flex items-center gap-1.5 rounded-2xl border px-3 py-2.5 text-[10px] font-bold transition disabled:opacity-50 disabled:cursor-wait ${(p.isPublished ?? p.is_published) === false ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20' : 'border-amber-400/30 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20'}`}
                        title={(p.isPublished ?? p.is_published) === false ? 'პროდუქტის მაღაზიაში გამოქვეყნება' : 'პროდუქტის მაღაზიიდან დამალვა'}
                      >
                        {(p.isPublished ?? p.is_published) === false ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                        {productPublishBusyIds[String(p.id)] ? 'ინახება…' : (p.isPublished ?? p.is_published) === false ? 'გამოქვეყნება' : 'დამალვა'}
                      </button>
                      <button type="button" onClick={() => handleEditProduct(p)} disabled={productSaveBusy || productDeleteBusy.size > 0 || Object.keys(productPublishBusyIds).length > 0} aria-label={`რედაქტირება: ${p.name}`} className="admin-video-edit inline-flex items-center justify-center gap-2 text-sky-300 hover:text-sky-200 p-2.5 bg-sky-500/10 rounded-2xl cursor-pointer transition" title="პროდუქტის სრული რედაქტირება"><Edit3 className="w-4 h-4 shrink-0" /><span>რედაქტირება</span></button>
                      <button type="button" onClick={() => handleDeleteProduct(p.id)} disabled={productSaveBusy || productDeleteBusy.has(String(p.id)) || Boolean(productPublishBusyIds[String(p.id)])} aria-label={`წაშლა: ${p.name}`} className="admin-video-delete inline-flex items-center justify-center gap-2 text-rose-400 hover:text-rose-300 p-2.5 bg-rose-500/10 rounded-2xl cursor-pointer transition"><Trash2 className="w-4 h-4 shrink-0" /><span>წაშლა</span></button>
                    </div>
                  </div>
                ))}
              </div>
              {filteredProducts.length > 0 && (
                <div className="admin-product-pagination flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-emerald-500/15 pt-4">
                  <p className="text-[10px] text-slate-400 text-center sm:text-left">
                    ნაჩვენებია {(safeProductPage - 1) * PRODUCTS_PER_PAGE + 1}–{Math.min(safeProductPage * PRODUCTS_PER_PAGE, filteredProducts.length)} / {filteredProducts.length}
                  </p>
                  {totalProductPages > 1 && (
                    <nav aria-label="პროდუქტების გვერდები" className="flex flex-wrap items-center justify-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setProductPage(Math.max(1, safeProductPage - 1))}
                        disabled={safeProductPage === 1}
                        className="rounded-xl border border-emerald-500/20 px-3 py-2 text-[10px] font-bold text-slate-200 disabled:opacity-35 disabled:cursor-not-allowed hover:border-emerald-400"
                      >წინა</button>
                      {productPaginationItems.map((page, index) => page === '…' ? (
                        <span key={`gap-${index}`} className="px-1 text-slate-500" aria-hidden="true">…</span>
                      ) : (
                        <button
                          key={page}
                          type="button"
                          onClick={() => setProductPage(page)}
                          aria-current={safeProductPage === page ? 'page' : undefined}
                          className={`min-w-9 rounded-xl border px-3 py-2 text-[10px] font-black transition ${safeProductPage === page ? 'border-emerald-400 bg-emerald-400 text-slate-950' : 'border-emerald-500/20 text-slate-200 hover:border-emerald-400'}`}
                        >{page}</button>
                      ))}
                      <button
                        type="button"
                        onClick={() => setProductPage(Math.min(totalProductPages, safeProductPage + 1))}
                        disabled={safeProductPage === totalProductPages}
                        className="rounded-xl border border-emerald-500/20 px-3 py-2 text-[10px] font-bold text-slate-200 disabled:opacity-35 disabled:cursor-not-allowed hover:border-emerald-400"
                      >შემდეგი</button>
                    </nav>
                  )}
                </div>
              )}
            </div>
            ])}
          </div>
        )}

        {(visibleAdminTab === 'messages' || adminContentTab === 'messages') && (
          <div className="admin-support-panel min-w-0 border space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-emerald-500/20 pb-4">
              <div>
                <h3 className="font-black text-white text-base flex items-center gap-2.5">
                  <HelpCircle className="w-5 h-5 text-emerald-400" /> ჩატვირთული მიმოწერები ({legacyMessages.length})
                </h3>
                <p className="text-slate-400 text-xs mt-1">ახალი შეტყობინებები ახლდება ავტომატურად ყოველ 15 წამში; ძველი ისტორია იტვირთება 100-100 ჩანაწერად.</p>
              </div>
              <button type="button" onClick={() => void fetchLegacyMessages()} className="rounded-xl border border-emerald-500/30 px-4 py-2 text-xs font-bold text-emerald-300 hover:bg-emerald-500/10">განახლება</button>
            </div>
            {legacyMessagesError && (
              <div role="alert" className="rounded-2xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-200">
                მიმოწერების ჩატვირთვა ვერ მოხერხდა. არსებული ეკრანის მონაცემები არ შეცვლილა. დეტალი: {legacyMessagesError}
              </div>
            )}
            <div className="admin-workspace-support-filters flex flex-wrap items-end gap-2">
              <div className="min-w-0 flex-1"><label htmlFor="admin-workspace-legacy-search" className="block text-xs text-slate-300 mb-1">ძიება ჩატვირთულ მიმოწერებში</label><input id="admin-workspace-legacy-search" type="search" value={legacyMessageSearch} onChange={e => setLegacyMessageSearch(e.target.value)} placeholder="მომხმარებელი ან ტექსტი" className="w-full min-w-0 rounded-xl border border-slate-700 bg-slate-950 px-3 text-white text-xs" /></div>
              {legacyMessageSearch && <button type="button" onClick={() => setLegacyMessageSearch('')} className="rounded-xl bg-slate-800 px-3 text-xs text-slate-200">გასუფთავება</button>}
            </div>
            <p role="status" className="text-xs text-slate-300">ნაპოვნია {filteredLegacyMessages.length} / {legacyMessages.length} ჩატვირთული ჩანაწერი{legacyMessagesHasMore ? ' · ძველი გვერდები ჯერ ჩასატვირთია' : ''}.</p>
            {legacyMessages.length === 0 ? (
              <p className="text-slate-400 text-xs py-8 text-center">{legacyMessagesReady ? 'შენახული მიმოწერები არ მოიძებნა. ახალი მხარდაჭერის მოთხოვნები იხილეთ „მხარდაჭერა“ განყოფილებაში.' : 'მიმოწერების სია ჯერ არ არის დადასტურებული.'}</p>
            ) : (
              <div className="space-y-3">
                {filteredLegacyMessages.length === 0 && <p className="text-xs text-slate-400">ჩატვირთულ ჩანაწერებში შედეგი ვერ მოიძებნა.</p>}
                {filteredLegacyMessages.map((message) => (
                  <article key={message.id} className="admin-legacy-message-card min-w-0 border space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-black text-white">{message.client_name || 'მომხმარებელი'}</p>
                      <span className="text-[10px] text-slate-400">{message.created_at ? new Date(message.created_at).toLocaleString('ka-GE') : (message.time || '')}</span>
                    </div>
                    <p data-admin-pro-legacy-sender="true" className="text-[10px] uppercase tracking-wide text-emerald-300">{message.sender || 'უცნობი გამომგზავნი'}</p>
                    <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-slate-200">{message.text || 'ტექსტური შეტყობინება არ არის.'}</p>
                    {message.image && <p className="text-[10px] text-slate-400">მიმაგრებულია სურათი</p>}
                    <p className="text-[10px] text-slate-500">ჩანაწერის ID: {message.id}</p>
                  </article>
                ))}
                {legacyMessagesHasMore && (
                  <button type="button" disabled={legacyMessagesLoadingMore}
                    onClick={() => { void fetchLegacyMessages({ loadMore: true }); }}
                    className="w-full rounded-xl border border-emerald-500/30 px-4 py-3 text-xs font-bold text-emerald-200 hover:bg-emerald-500/10 disabled:cursor-not-allowed disabled:opacity-50">
                    {legacyMessagesLoadingMore ? 'იტვირთება...' : 'ძველი შეტყობინებების ჩატვირთვა'}
                  </button>
                )}
              </div>
            )}
          </div>
        )}

        {(visibleAdminTab === 'discounts' || adminContentTab === 'discounts') && (
          <div className="admin-discounts-panel min-w-0 space-y-4">
            <h3 className="font-black text-white text-base flex items-center gap-2.5 border-b border-emerald-500/20 pb-4">
              <Zap className="w-5 h-5 text-emerald-400" /> {adminVisualDesign.content.discountsTitle}
            </h3>
            {visibleAdminTab==='discounts'&&isOwner&&<div className="admin-flash-workspace-panel min-w-0 border space-y-3" data-gs-flash-workspace="true">
              <div className="min-w-0"><p className="admin-unified-promo-eyebrow text-xs">აქციების მართვა</p><h4 className="text-sm font-black text-white break-words">{siteSettings?.visualDesign?.copy?.flashSaleTitle||'ფლეშ აქციის მართვა'}</h4><p className="text-xs text-slate-300">სახელი, დიზაინი, პროდუქტები და განრიგი ერთ განყოფილებაში.</p></div>
              <div className="grid grid-cols-2 gap-2" role="group" aria-label="აქციის სამუშაო სივრცე">
                <button type="button" aria-pressed={flashWorkspaceTab==='pricing'} onClick={()=>setFlashWorkspaceTab('pricing')} className="min-h-11 rounded-lg border border-slate-600 px-2 py-2 text-xs font-bold text-slate-200 aria-pressed:bg-emerald-400 aria-pressed:text-slate-950">ფასები და განრიგი</button>
                <button type="button" aria-pressed={flashWorkspaceTab==='design'} onClick={()=>{setFlashDesignOpened(true);setFlashWorkspaceTab('design');}} className="min-h-11 rounded-lg border border-slate-600 px-2 py-2 text-xs font-bold text-slate-200 aria-pressed:bg-amber-300 aria-pressed:text-slate-950">სახელი და დიზაინი</button>
              </div>
            </div>}
            <div data-gs-flash-pricing="true" hidden={visibleAdminTab==='discounts'&&isOwner&&flashWorkspaceTab==='design'} className="space-y-4">
            {flashSaleAdminSummary.count > 0 && (
              <div className="gs-admin-flash-sale-active" data-admin-pro-promotion-state="active" aria-live="polite">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[10px] font-black uppercase tracking-[0.14em]">{adminVisualDesign.content.discountsActiveLabel}</span>
                  <strong>{flashSaleAdminSummary.count} პროდუქტი</strong>
                </div>
                {flashSaleAdminSummary.nextEndsAt !== null && (
                  <p>უახლოესი დასრულება: {formatFlashSaleTime(flashSaleAdminSummary.nextEndsAt)} (თბილისი)</p>
                )}
                <p>24 საათში სრულდება: {flashSaleAdminSummary.expiringCount}</p>
                <details className="text-xs"><summary className="cursor-pointer py-2 font-bold">აქტიური პროდუქტების ნახვა</summary>
                  <div className="space-y-2 max-h-72 overflow-y-auto">
                    {flashSaleAdminSummary.activeProducts.map(product => <div key={product.id} className="flex flex-wrap justify-between gap-2 border-t border-slate-700 pt-2"><span className="min-w-0 break-words">{product.name || product.title || product.id}</span><span>{Number(product.oldPriceGEL).toFixed(2)} ₾ → {Number(product.priceGEL).toFixed(2)} ₾ · {formatFlashSaleTime(Date.parse(product.flashSaleEndsAt ?? product.flash_sale_ends_at))}</span></div>)}
                  </div>
                </details>
              </div>
            )}
            {flashSaleAdminSummary.upcomingProducts.length > 0 && <div data-admin-pro-promotion-state="scheduled" className="rounded-xl border border-sky-400/30 bg-sky-950/30 p-3 text-xs text-sky-100">
              <strong>მომავალი აქციის ჩანაწერები: {flashSaleAdminSummary.upcomingProducts.length} პროდუქტი</strong>
              <p className="mt-1">უახლოესი დაწყება: {formatFlashSaleTime(flashSaleAdminSummary.nextStartsAt)} (თბილისი)</p>
            </div>}
            <p className="text-xs text-slate-300">სტატისტიკა ასახავს ჩატვირთულ პროდუქტებს. მოქმედება ცვლის ფასებს სერვერზე; საბოლოო რაოდენობას სერვერი ადასტურებს.</p>
            <form onSubmit={handleApplyFlashSale} className="admin-flash-sale-form space-y-4 text-xs">
              <h4 className="admin-unified-promo-heading">ფასდაკლების პარამეტრები</h4>
              <div className="admin-flash-sale-fields grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="admin-workspace-flash-percent" className="text-slate-300 font-bold">ფასდაკლება პროცენტულად (%)</label>
                  <input id="admin-workspace-flash-percent" disabled={isApplyingFlashSale} type="number" placeholder="მაგ: 20" required min="0.01" max="99.99" step="0.01" inputMode="decimal" value={flashSaleForm.discountPercent} onChange={e => setFlashSaleForm({...flashSaleForm, discountPercent: e.target.value})} className="w-full bg-slate-950 border border-emerald-500/20 p-3.5 rounded-2xl text-white outline-none focus:border-emerald-400 shadow-inner" />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="admin-workspace-flash-category" className="text-slate-300 font-bold">კატეგორია</label>
                  <select id="admin-workspace-flash-category" disabled={isApplyingFlashSale} value={flashSaleForm.category} onChange={e => setFlashSaleForm({...flashSaleForm, category: e.target.value, selectedIds:Array.isArray(flashSaleForm.selectedIds)?[]:null})} className="w-full bg-slate-950 border border-emerald-500/20 p-3.5 rounded-2xl text-white outline-none focus:border-emerald-400 shadow-inner cursor-pointer">
                    <option value="ყველა">ყველა კატეგორია</option>
                    {safeCategories.map(cat => (
                      <option key={cat.id} value={cat.name}>{categoryChoiceLabel(cat,safeCategories)}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="admin-workspace-flash-duration" className="text-slate-300 font-bold">აქციის ხანგრძლივობა</label>
                  <select id="admin-workspace-flash-duration" disabled={isApplyingFlashSale} value={flashSaleForm.durationHours} onChange={e => setFlashSaleForm({...flashSaleForm, durationHours: e.target.value})} className="w-full bg-slate-950 border border-emerald-500/20 p-3.5 rounded-2xl text-white outline-none focus:border-emerald-400 shadow-inner cursor-pointer">
                    <option value="1">1 საათი</option>
                    <option value="3">3 საათი</option>
                    <option value="6">6 საათი</option>
                    <option value="12">12 საათი</option>
                    <option value="24">24 საათი</option>
                    <option value="48">48 საათი</option>
                  </select>
                </div>
              </div>
              <div data-admin-pro-flash-window className="rounded-xl border border-slate-700 bg-slate-950/60 p-3 space-y-2">
                <h4 className="font-bold text-white">აქციის დროის წინასწარი ნახვა</h4>
                <label htmlFor="admin-flash-planned-start" className="block text-slate-300">მომავალი დაწყების თარიღი (თბილისი)</label>
                <div className="flex flex-wrap items-center gap-2">
                  <input id="admin-flash-planned-start" type="datetime-local" disabled={isApplyingFlashSale} value={flashSalePlannedStart} onChange={event=>setFlashSalePlannedStart(event.target.value)} className="min-h-11 min-w-0 max-w-full flex-1 rounded-xl border border-slate-700 bg-slate-950 p-2 text-white" />
                  {flashSalePlannedStart && <button type="button" onClick={()=>setFlashSalePlannedStart('')} className="min-h-11 rounded-xl border border-slate-600 px-3 text-slate-200">გასუფთავება</button>}
                </div>
                {flashSaleWindow ? <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-200">
                  <p className="admin-unified-flash-time"><span>დაწყება</span><strong>{formatFlashSaleTime(flashSaleWindow.startsAt)}</strong></p>
                  <p className="admin-unified-flash-time"><span>დასრულება</span><strong>{formatFlashSaleTime(flashSaleWindow.endsAt)}</strong></p>
                </div> : <p role="alert" className="text-amber-200">აირჩიეთ მომავალი დრო.</p>}
                <p className="text-[11px] leading-relaxed text-slate-400">თარიღის არჩევისას გამოიყენეთ ქვემოთ მოცემული დაგეგმვის ღილაკი. თარიღის გარეშე აქცია დაუყოვნებლივ დაიწყება დადასტურების შემდეგ.</p>
              </div>
              <AdminFlashPricePreview products={products} form={flashSaleForm} scheduled={Boolean(flashSalePlannedStart)} disabled={isApplyingFlashSale} onSelectionChange={ids=>setFlashSaleForm(previous=>({...previous,selectedIds:ids}))} />
              <button type="submit" disabled={isApplyingFlashSale || Boolean(flashSalePlannedStart) || isMalformedFlashSelection(flashSaleForm.selectedIds) || (Array.isArray(flashSaleForm.selectedIds)&&!selectedFlashRows(previewFlashPrices(products,flashSaleForm),flashSaleForm.selectedIds))} className="admin-flash-sale-submit bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 disabled:cursor-not-allowed text-slate-950 font-black px-6 py-4 rounded-2xl shadow-xl shadow-emerald-500/20 transition flex items-center gap-2 cursor-pointer">
                <Zap className="w-4 h-4" /> {isApplyingFlashSale ? 'მუშავდება...' : (Array.isArray(flashSaleForm.selectedIds)?'მონიშნული პროდუქტების აქციის გააქტიურება':'ფასდაკლების მასობრივად გააქტიურება')}
              </button>
              <p className="admin-flash-sale-expiry-note text-xs leading-relaxed">
                აქციის დასრულებისას სისტემა ავტომატურად დააბრუნებს პროდუქტების წინა ფასებს. დრო ბაზაში ინახება და გვერდის განახლება ათვლას აღარ გაანულებს.
              </p>
            </form>
            {isOwner && <AdminFlashSchedule client={supabase} form={flashSaleForm} products={products} plannedStart={flashSalePlannedStart} immediateBusy={isApplyingFlashSale} sessionVersion={adminSessionVersion.current} isCurrentSession={isCurrentAdminSession} onScheduled={()=>setFlashSalePlannedStart('')} />}
            </div>
            {visibleAdminTab==='discounts'&&isOwner&&flashDesignOpened&&<div hidden={flashWorkspaceTab!=='design'} data-gs-flash-design="true" className="min-w-0">
              <React.Suspense fallback={<AdminSectionLoading/>}>
                <StorefrontVisualEditor campaignOnly key={'flash-design-'+adminUserId}
                  siteSettings={siteSettings} setSiteSettings={setSiteSettings}
                  categoriesList={safeCategories} bannersList={bannersList||[]} products={products||[]} formatPrice={formatPrice}
                  isOwner={isOwner} onSaveStorefrontDraft={onSaveStorefrontDraft} onRestoreStorefrontVersion={onRestoreStorefrontVersion}
                  storefrontDraftBusy={storefrontDraftBusy} onPublishStorefront={onPublishStorefront} storefrontPublishBusy={storefrontPublishBusy}/>
              </React.Suspense>
            </div>}
          </div>
        )}

        {(visibleAdminTab === 'logs' || adminContentTab === 'logs') && (
          <div className="admin-audit-logs-panel min-w-0 border space-y-4">
            <h3 className="font-black text-white text-base flex items-center gap-2.5 border-b border-emerald-500/20 pb-4">
              <Activity className="w-5 h-5 text-emerald-400" /> სისტემური აქტივობების ჟურნალი (Audit Logs)
            </h3>
            <p className="text-xs text-slate-300">ძიება მუშაობს სერვერიდან მიღებულ ბოლო 200 ჩანაწერში.</p>
            <div className="admin-workspace-log-tools flex flex-wrap items-end gap-2">
              <div className="min-w-0 flex-1"><label htmlFor="admin-workspace-log-search" className="block text-xs text-slate-300 mb-1">აქტივობის ძიება</label><input id="admin-workspace-log-search" type="search" value={activityLogSearch} onChange={e => { setActivityLogSearch(e.target.value); setActivityLogsPage(1); }} placeholder="მოქმედება, თარიღი ან ID" className="w-full min-w-0 rounded-xl border border-slate-700 bg-slate-950 px-3 text-white text-xs" /></div>
              {activityLogSearch && <button type="button" onClick={() => { setActivityLogSearch(''); setActivityLogsPage(1); }} className="rounded-xl bg-slate-800 px-3 text-xs text-slate-200">გასუფთავება</button>}
              <button type="button" disabled={activityLogsLoading} onClick={() => void fetchActivityLogs()} className="rounded-xl border border-slate-700 px-3 text-xs text-slate-200">განახლება</button>
            </div>
            <p role="status" className="text-xs text-slate-400">ნაპოვნია {filteredActivityLogs.length} / {activityLogs.length} ჩატვირთული ჩანაწერი</p>
            <div className="space-y-3">
              {activityLogsLoading && <p className="text-xs text-slate-400">აქტივობების ისტორია იტვირთება...</p>}
              {activityLogsError && <p role="alert" className="text-xs text-amber-300 break-words">{activityLogsError}</p>}
              {!activityLogsLoading && activityLogs.length === 0 && !activityLogsError && (
                <p className="text-xs text-slate-400">შენახული აქტივობები ჯერ არ არის.</p>
              )}
              {!activityLogsLoading && !activityLogsError && activityLogs.length > 0 && filteredActivityLogs.length === 0 && <p className="text-xs text-slate-400">ჩატვირთულ ჟურნალში შედეგი ვერ მოიძებნა.</p>}
              {paginatedActivityLogs.map(log => (
                <div key={log.id} className="admin-audit-log-row bg-slate-950/60 p-4 rounded-2xl border border-emerald-500/20 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-xs shadow-inner">
                  <span data-admin-pro-log-action className="font-bold text-slate-200 break-words min-w-0">{log.action}</span>
                  <span data-admin-pro-log-time className="text-slate-500 text-[10px] shrink-0">{log.time}</span>
                </div>
              ))}
              {filteredActivityLogs.length > 0 && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-emerald-500/15 pt-3">
                  <p className="text-[10px] text-slate-500">
                    ნაპოვნია {filteredActivityLogs.length} ჩანაწერი · გვერდი {safeActivityLogsPage}/{activityLogsTotalPages}
                  </p>
                  {activityLogsTotalPages > 1 && (
                    <nav aria-label="აქტივობების ისტორიის გვერდები" className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setActivityLogsPage(Math.max(1, safeActivityLogsPage - 1))}
                        disabled={safeActivityLogsPage === 1}
                        className="rounded-lg border border-emerald-500/20 px-3 py-2 text-[10px] font-bold text-slate-200 disabled:opacity-40"
                      >წინა</button>
                      {Array.from({ length: activityLogsTotalPages }, (_, index) => index + 1).map(page => (
                        <button
                          key={page}
                          type="button"
                          onClick={() => setActivityLogsPage(page)}
                          aria-current={safeActivityLogsPage === page ? 'page' : undefined}
                          className={`min-w-8 rounded-lg border px-3 py-2 text-[10px] font-black ${safeActivityLogsPage === page ? 'border-emerald-400 bg-emerald-400 text-slate-950' : 'border-emerald-500/20 text-slate-200'}`}
                        >{page}</button>
                      ))}
                      <button
                        type="button"
                        onClick={() => setActivityLogsPage(Math.min(activityLogsTotalPages, safeActivityLogsPage + 1))}
                        disabled={safeActivityLogsPage === activityLogsTotalPages}
                        className="rounded-lg border border-emerald-500/20 px-3 py-2 text-[10px] font-bold text-slate-200 disabled:opacity-40"
                      >შემდეგი</button>
                    </nav>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {(visibleAdminTab === 'broadcasts' || adminContentTab === 'broadcasts') && (
          <div className="admin-broadcasts-panel min-w-0 border space-y-4">
            <h3 className="font-black text-white text-base flex items-center gap-2.5 border-b border-emerald-500/20 pb-4">
              <Send className="w-5 h-5 text-emerald-400" /> სატესტო შეტყობინება (მხოლოდ ამ მოწყობილობაზე)
            </h3>
            <p data-admin-pro-delivery-disabled className="text-xs text-amber-300 leading-6">ეს ფუნქცია შეტყობინებას მხოლოდ ამ მოწყობილობის ბრაუზერში ინახავს. მომხმარებლებისთვის რეალური გაგზავნა ჯერ დაკავშირებული არ არის.</p>
            <form onSubmit={handleSendBroadcast} className="admin-unified-broadcast-form space-y-4 text-xs">
              <div className="space-y-1.5">
                <label htmlFor="admin-broadcast-title" className="text-slate-400 font-bold">შეტყობინების სათაური</label>
                <input id="admin-broadcast-title" type="text" maxLength={120} placeholder="მაგ: ახალი კოლექცია უკვე საიტზეა!" required value={broadcastForm.title} onChange={e => setBroadcastForm({...broadcastForm, title: e.target.value})} className="w-full bg-slate-950 border border-emerald-500/20 p-3.5 rounded-2xl text-white outline-none focus:border-emerald-400 shadow-inner" />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="admin-broadcast-message" className="text-slate-400 font-bold">შეტყობინების ტექსტი</label>
                <textarea id="admin-broadcast-message" rows="4" maxLength={2000} placeholder="დაწერეთ შეტყობინება..." required value={broadcastForm.message} onChange={e => setBroadcastForm({...broadcastForm, message: e.target.value})} className="w-full bg-slate-950 border border-emerald-500/20 p-3.5 rounded-2xl text-white outline-none focus:border-emerald-400 resize-none shadow-inner" />
              </div>
              <p className="text-xs text-slate-400">სათაური: {broadcastForm.title.length} / 120 · ტექსტი: {broadcastForm.message.length} / 2000</p>
              <div data-admin-pro-message-preview className="rounded-xl border border-slate-700 bg-slate-950 p-3 space-y-2" aria-label="სატესტო შეტყობინების წინასწარი ნახვა">
                <p className="text-xs font-bold text-slate-400">წინასწარი ნახვა — მხოლოდ ეს მოწყობილობა</p>
                <p className="text-sm font-bold text-white break-words">{broadcastForm.title.trim() || "შეტყობინების სათაური"}</p>
                <p className="text-xs text-slate-300 whitespace-pre-wrap break-words">{broadcastForm.message.trim() || "შეტყობინების ტექსტი"}</p>
              </div>
              <button type="submit" disabled={!broadcastForm.title.trim() || !broadcastForm.message.trim()} className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-6 py-4 rounded-2xl shadow-xl shadow-emerald-500/20 transition flex items-center gap-2 cursor-pointer">
                <Send className="w-4 h-4" /> სატესტო შეტყობინების შენახვა
              </button>
            </form>
          </div>
        )}

        {visibleAdminTab === 'visual_editor' && (
          <React.Suspense fallback={<AdminSectionLoading label="ვიზუალური რედაქტორი იტვირთება…"/>}>
            <StorefrontVisualEditor
              siteSettings={siteSettings}
              setSiteSettings={setSiteSettings}
              categoriesList={safeCategories}
              bannersList={bannersList || []}
              products={products || []}
              formatPrice={formatPrice}
              isOwner={isOwner}
              onSaveStorefrontDraft={onSaveStorefrontDraft}
              onRestoreStorefrontVersion={onRestoreStorefrontVersion}
              storefrontDraftBusy={storefrontDraftBusy}
              onPublishStorefront={onPublishStorefront}
              storefrontPublishBusy={storefrontPublishBusy}
              publishedShoppingModeSettings={publishedShoppingModeSettings}
            />
          </React.Suspense>
        )}

        {visibleAdminTab === 'admin_visual_editor' && isOwner && (
          adminVisualDesignReady ? (
            <React.Suspense fallback={<AdminSectionLoading />}>
            <div className="admin-studio-appearance-control" role="group" aria-label="ადმინპანელის გარეგნობა">
              <div><strong>სამუშაო სივრცის დიზაინი</strong><p>ახალი დიზაინი არ ცვლის შენახულ პარამეტრებს. შენახული დიზაინის რედაქტირება შესაძლებელია ცალკე.</p></div>
              <div className="admin-studio-appearance-options">
                <button type="button" data-admin-appearance-choice="studio" aria-pressed={adminAppearanceMode === 'studio'} onClick={() => setAdminAppearanceMode('studio')}>ახალი Studio</button>
                <button type="button" data-admin-appearance-choice="saved" aria-pressed={adminAppearanceMode === 'saved'} onClick={() => setAdminAppearanceMode('saved')}>შენახული დიზაინი</button>
              </div>
            </div>
            <AdminPanelVisualEditor
              previewTab={adminVisualPreviewTab}
              onPreviewTabChange={setAdminVisualPreviewTab}
              design={savedAdminAppearance}
              syncStatus={adminVisualSyncStatus}
              onChange={handleAdminVisualDesignChange}
              onRetrySave={retryAdminVisualSave}
              onReloadRemote={() => setAdminVisualReloadKey(value => value + 1)}
            />
            </React.Suspense>
          ) : (
            <section data-admin-pro-feedback={adminVisualSyncStatus === 'error' ? "error" : "loading"} role="status" aria-live="polite" className="w-full rounded-2xl border border-slate-700 bg-slate-900/90 p-5 text-sm text-slate-200">
              <p>{adminVisualSyncStatus === 'error' ? 'საერთო დიზაინის ჩატვირთვა ვერ მოხერხდა. ცვლილებების დაკარგვის თავიდან ასაცილებლად რედაქტორი დროებით დაბლოკილია.' : 'ადმინპანელის საერთო დიზაინი იტვირთება…'}</p>
              {adminVisualSyncStatus === 'error' && (
                <button type="button" onClick={() => setAdminVisualReloadKey(value => value + 1)} className="mt-3 rounded-xl border border-emerald-400/40 px-4 py-2 text-xs font-bold text-emerald-200">
                  ხელახლა ცდა
                </button>
              )}
            </section>
          )
        )}

        {(visibleAdminTab === 'banners' || adminContentTab === 'banners') && (
          <div className="admin-banners space-y-4" data-banner-studio-pro="true">
            <section className="admin-banner-publication-status" data-banner-publication-status={bannerPublicationStatus.key} role="status">
              <strong>{bannerPublicationStatus.title}</strong>
              <p>{bannerPublicationStatus.message}</p>
              <p>საერთო მონახაზი მოიცავს ბანერებს, კატეგორიებსა და საიტის პარამეტრებს. შენახვისა და გამოქვეყნების ღილაკები გვერდის ზედა ნაწილშია.</p>
            </section>
            <div className="admin-banners-entry-surface min-w-0 border space-y-4">
              <h3 ref={bannerEditorHeadingRef} tabIndex={-1} className="font-black text-white text-base flex items-center gap-2.5 border-b border-emerald-500/20 pb-4">
                <Megaphone className="w-5 h-5 text-emerald-400" /> {editingBannerId !== null ? "ბანერის რედაქტირება" : adminVisualDesign.content.bannersCreateTitle}
              </h3>
              <form onSubmit={handleAddBanner} onChange={e => {if(e.target.type !== "file")setBannerFeedback(null);}} className="admin-banner-form space-y-4 text-xs">
                <div className="admin-banner-fields grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <label className="admin-unified-promo-field"><span>სათაური *</span><input type="text" aria-label="ბანერის სათაური" placeholder="სათაური" required maxLength={120} disabled={bannerApplyPending || storefrontDraftBusy || storefrontPublishBusy} value={bannerForm.title} onChange={e => setBannerForm(previous=>({...previous, title: e.target.value}))} className="bg-slate-950 border border-emerald-500/20 p-3.5 rounded-2xl text-white outline-none focus:border-emerald-400 shadow-inner" /></label>
                  <label className="admin-unified-promo-field"><span>აღწერა</span><input type="text" aria-label="ბანერის აღწერა" placeholder="ქვესათაური / აღწერა" maxLength={240} disabled={bannerApplyPending || storefrontDraftBusy || storefrontPublishBusy} value={bannerForm.subtitle} onChange={e => setBannerForm(previous=>({...previous, subtitle: e.target.value}))} className="bg-slate-950 border border-emerald-500/20 p-3.5 rounded-2xl text-white outline-none focus:border-emerald-400 shadow-inner" /></label>
                </div>
                <label className="admin-unified-promo-field admin-banner-photo-url"><span>ფოტოს ბმული</span><input type="text" aria-label="ბანერის ფოტოს ბმული" placeholder="ბანერის ფოტოს URL (HTTP/HTTPS)" maxLength={2048} disabled={bannerApplyPending || bannerPhotoBusy || storefrontDraftBusy || storefrontPublishBusy} value={bannerForm.image.startsWith('data:') ? '' : bannerForm.image} onChange={e => setBannerForm(previous=>({...previous, image: e.target.value}))} className="w-full bg-slate-950 border border-emerald-500/20 p-3.5 rounded-2xl text-white outline-none focus:border-emerald-400 shadow-inner" /></label>
                <label className="admin-unified-promo-field admin-banner-destination"><span>გადასასვლელი ბმული (არასავალდებულო)</span><input type="text" aria-label="ბანერის გადასასვლელი ბმული" maxLength={2048} disabled={bannerApplyPending || storefrontDraftBusy || storefrontPublishBusy} value={bannerForm.link} onChange={e=>setBannerForm(previous=>({...previous,link:e.target.value}))} placeholder="https://..." /></label>
                <div className="admin-banner-upload">
                  <label className="admin-unified-promo-field"><span>ფოტო მოწყობილობიდან · მაქს. 5 MB</span><input type="file" accept="image/jpeg,image/png,image/webp,image/gif" disabled={bannerApplyPending || !hasSettingsPermission || bannerPhotoBusy || storefrontDraftBusy || storefrontPublishBusy} onChange={handleBannerPhoto} aria-label="ბანერის ფოტოს არჩევა" /></label>
                  {bannerPhotoBusy && <p role="status">ფოტო მუშავდება…</p>}
                  {bannerForm.image.startsWith('data:') && <p>არჩეულია ადგილობრივი ფოტო; სერვერზე ჯერ არ ატვირთულა.</p>}
                  {bannerForm.image && <button type="button" disabled={bannerApplyPending || bannerPhotoBusy || storefrontDraftBusy || storefrontPublishBusy} className="admin-workspace-secondary-action" onClick={()=>{setBannerForm(previous=>({...previous,image:''}));setBannerFeedback(null);}}>ფოტოს მოცილება ფორმიდან</button>}
                </div>
                <div className="admin-banner-field-counts" aria-label="სიმბოლოების რაოდენობა"><span>სათაური: {bannerForm.title.length}/120</span><span>აღწერა: {bannerForm.subtitle.length}/240</span></div>
                <BannerEditorPreview key={bannerForm.image.trim()} image={bannerForm.image.trim()} title={bannerForm.title} subtitle={bannerForm.subtitle} />
                {bannerApplyPending && <p role="status">ცვლილება მოწმდება ადგილობრივ მონახაზში…</p>}
                <p className="admin-unified-promo-note text-xs text-slate-300">მაქსიმუმ 20 ბანერი. ფოტო: ფაილი ან HTTP/HTTPS ბმული. ჯერ დაამატეთ ფორმის ცვლილებები მონახაზში, შემდეგ შეინახეთ ან გამოაქვეყნეთ.</p>
                {bannerFeedback && <p data-banner-feedback={bannerFeedback.type} role={bannerFeedback.type === 'error' ? 'alert' : 'status'}>{bannerFeedback.message}</p>}
                <div className="admin-banner-form-actions flex flex-wrap gap-2">
                {bannerHasUnappliedEdits && <button type="button" disabled={bannerApplyPending || storefrontDraftBusy || storefrontPublishBusy} onClick={() => { cancelBannerPhoto(); setEditingBannerId(null); bannerEditSnapshotRef.current = null; setBannerForm({ title: '', subtitle: '', image: '', link: '' }); setBannerFeedback(null); }} className="rounded-xl bg-slate-800 px-4 text-xs text-slate-200">გაუქმება</button>}
                <button type="submit" disabled={bannerApplyPending || !hasSettingsPermission || bannerPhotoBusy || storefrontDraftBusy || storefrontPublishBusy} className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-6 py-4 rounded-2xl shadow-xl shadow-emerald-500/20 transition cursor-pointer">{editingBannerId !== null ? "მონახაზის განახლება" : adminVisualDesign.content.bannersSubmitLabel}</button>
                </div>
              </form>
            </div>
            <div className="admin-banners-list-surface min-w-0 border space-y-4">
              <h3 className="font-black text-white text-base">{adminVisualDesign.content.bannersListTitle} ({bannersList?.length || 0})</h3>
              <p className="text-xs text-slate-300">თანმიმდევრობა და რედაქტირება შეინახეთ საერთო მონახაზით, შემდეგ გამოაქვეყნეთ.</p>
              <div className="admin-banner-directory-metrics" aria-label="ბანერების მონახაზის რაოდენობა">
                <div><span>სულ</span><strong>{bannerDirectoryView.total}/20</strong></div>
                <div><span>ფოტოთი</span><strong>{bannerDirectoryView.withImage}</strong></div>
                <div><span>თავისუფალი ადგილი</span><strong>{Math.max(0,20-bannerDirectoryView.total)}</strong></div>
              </div>
              <div className="admin-banner-directory-controls">
                <label className="admin-unified-promo-field"><span>ძიება</span><input type="search" value={bannerSearch} maxLength={240} onChange={e=>setBannerSearch(e.target.value)} placeholder="სათაური ან აღწერა" /></label>
                <label className="admin-unified-promo-field"><span>ფოტოს ფილტრი</span><select value={bannerFilter} onChange={e=>setBannerFilter(e.target.value)}><option value="all">ყველა</option><option value="with">ფოტოთი</option><option value="without">ფოტოს გარეშე</option></select></label>
                <button type="button" className="admin-workspace-secondary-action" onClick={()=>{setBannerSearch('');setBannerFilter('all');}}>გასუფთავება</button>
              </div>
              <p role="status" className="text-xs">ნაჩვენებია {bannerDirectoryView.rows.length} / {bannerDirectoryView.total}{bannerDirectoryView.filtered ? ' · რიგის შესაცვლელად გაასუფთავეთ ფილტრები.' : bannerHasUnappliedEdits ? ' · რიგის შეცვლამდე დაასრულეთ ან გააუქმეთ ფორმა.' : ''}</p>
              {!bannerDirectoryView.total && <p className="text-xs text-slate-400">ბანერები ჯერ არ არის.</p>}
              {bannerDirectoryView.total > 0 && !bannerDirectoryView.rows.length && <p className="text-xs text-slate-400">ძიების შესაბამისი ბანერი ვერ მოიძებნა.</p>}
              <div className="admin-banner-list grid grid-cols-1 sm:grid-cols-2 gap-4">
                {bannerDirectoryView.rows.map(({banner:b,index}) => (
                  <div key={b.id} data-banner-editing={editingBannerId === b.id ? "true" : undefined} className="admin-banner-card min-w-0 border flex flex-col items-stretch text-xs gap-3">
                    <div className="admin-banner-media flex items-center gap-3.5">
                      <AdminThumbnail data-admin-pro-banner-image src={b.image} alt="" loading="lazy" decoding="async" className="w-16 h-12 object-cover rounded-2xl border border-emerald-500/20 shrink-0" />
                      <div className="min-w-0 flex-1">
                        <div className="admin-banner-position" aria-label={`ბანერის პოზიცია: ${index + 1}`}>№ {index + 1}</div>
                        <h4 className="font-black text-white text-sm break-words [overflow-wrap:anywhere]">{b.title}</h4>
                        <p className="text-slate-400 text-[11px] mt-0.5 [overflow-wrap:anywhere]">{b.subtitle}</p>
                        {editingBannerId === b.id && <span data-banner-editing-label="true" className="mt-1 inline-block font-semibold text-emerald-700">რედაქტირდება</span>}
                      </div>
                    </div>
                    <div className="admin-unified-banner-actions flex flex-wrap gap-2" role="group" aria-label={`ბანერის მართვა: ${b.title}`}>
                      <button type="button" disabled={bannerApplyPending || bannerReorderLocked || index === 0} aria-label={`ბანერის ზემოთ აწევა: ${b.title}`} onClick={() => moveBanner(b.id, -1)} className="admin-workspace-secondary-action rounded-xl bg-slate-800 p-2 text-slate-200"><ChevronUp className="w-4 h-4" /></button>
                      <button type="button" disabled={bannerApplyPending || bannerReorderLocked || index === bannerDirectoryView.total - 1} aria-label={`ბანერის ქვემოთ ჩამოწევა: ${b.title}`} onClick={() => moveBanner(b.id, 1)} className="admin-workspace-secondary-action rounded-xl bg-slate-800 p-2 text-slate-200"><ChevronDown className="w-4 h-4" /></button>
                      <button type="button" disabled={bannerApplyPending || bannerPhotoBusy || storefrontDraftBusy || storefrontPublishBusy} onClick={() => beginBannerEdit(b)} className="admin-workspace-secondary-action rounded-xl bg-slate-800 px-3 text-slate-200">რედაქტირება</button>
                    <button type="button" aria-label={`ბანერის წაშლა: ${b.title}`} disabled={bannerApplyPending || bannerPhotoBusy || storefrontDraftBusy || storefrontPublishBusy} onClick={() => handleDeleteBanner(b.id)} className="admin-workspace-danger-action text-rose-400 hover:text-rose-300 p-2.5 bg-rose-500/10 rounded-2xl cursor-pointer transition"><Trash2 className="w-4 h-4" /></button>
                    </div>
                    <button type="button" className="admin-workspace-secondary-action admin-banner-duplicate" aria-label={`ბანერის ასლის შექმნა: ${b.title}`} disabled={bannerApplyPending || !hasSettingsPermission || bannerPhotoBusy || storefrontDraftBusy || storefrontPublishBusy || bannerDirectoryView.total >= 20} onClick={()=>duplicateBannerToForm(b)}>ასლის შექმნა</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {(visibleAdminTab === 'categories' || adminContentTab === 'categories') && (
          <div className="admin-category-manager space-y-4" data-category-studio-ultra="true">
            <style>{`
              [data-category-studio-ultra] .gs-category-workflow {display:grid;gap:8px;padding:12px;border:1px solid var(--av-border,#ccd8d4);border-radius:14px;background:var(--av-surface,#fff);box-shadow:0 3px 0 rgba(20,48,40,.10),0 8px 20px rgba(20,48,40,.08);min-width:0;}
              [data-category-studio-ultra] .gs-category-steps {display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,130px),1fr));gap:6px;}
              [data-category-studio-ultra] .gs-category-steps > div {padding:9px;border:1px solid var(--av-border,#ccd8d4);border-radius:9px;background:var(--av-inset,#edf4f0);overflow-wrap:anywhere;box-shadow:inset 0 1px 3px rgba(20,48,40,.10);}
              [data-category-studio-ultra] .gs-category-steps b {display:block;font-size:13px;line-height:1.5;}
              [data-category-studio-ultra] .gs-category-steps span {display:block;font-size:11px;line-height:1.5;}
              [data-category-studio-ultra] .gs-category-workflow p {overflow-wrap:anywhere;line-height:1.5;}
              [data-category-studio-ultra] .gs-category-photo-pending {padding:8px;border:1px solid var(--av-border,#ccd8d4);border-radius:8px;font-size:12px;overflow-wrap:anywhere;}
              .admin-dashboard-pro.admin-dashboard-shell[data-admin-video-layout="v1"] [data-category-studio-ultra] :is(.admin-category-entry-surface,.admin-category-list-surface) {
                border:1px solid var(--av-border,#ccd8d4) !important;
                border-radius:15px !important;
                box-shadow:0 2px 0 rgba(20,48,40,.09),0 8px 20px rgba(20,48,40,.08) !important;
                padding:clamp(10px,1.5vw,18px) !important;min-inline-size:0;
              }
              .admin-dashboard-pro.admin-dashboard-shell[data-admin-video-layout="v1"] [data-category-studio-ultra] .admin-category-card {
                border-radius:12px !important;
                box-shadow:0 2px 0 rgba(20,48,40,.10),0 5px 12px rgba(20,48,40,.08) !important;
              }
              .admin-dashboard-pro.admin-dashboard-shell[data-admin-video-layout="v1"] [data-category-studio-ultra] .admin-subcategory-card {
                border-radius:9px !important;
                box-shadow:0 1px 0 rgba(20,48,40,.08) !important;
              }
              .admin-dashboard-pro.admin-dashboard-shell[data-admin-video-layout="v1"] [data-category-studio-ultra] .admin-video-category-actions > button:not(:disabled) {
                box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 2px 0 rgba(20,48,40,.13) !important;
                transition:box-shadow 120ms ease,transform 120ms ease;
              }
              .admin-dashboard-pro.admin-dashboard-shell[data-admin-video-layout="v1"] [data-category-studio-ultra] .admin-video-category-actions > button:not(:disabled):active {
                transform:translateY(1px);box-shadow:inset 0 2px 3px rgba(20,48,40,.12) !important;
              }
              .admin-dashboard-pro.admin-dashboard-shell[data-admin-video-layout="v1"] [data-category-studio-ultra] :is(button,input,select):focus-visible {
                outline:2px solid var(--av-focus,#126b59) !important;outline-offset:2px;
              }
              .admin-dashboard-pro.admin-dashboard-shell[data-admin-video-layout="v1"] [data-category-studio-ultra] .admin-video-category-identity [data-admin-pro-category-photo] {
                border:1px solid var(--av-border,#ccd8d4) !important;border-radius:10px !important;
                box-shadow:0 2px 5px rgba(20,48,40,.16) !important;
              }
              .admin-dashboard-pro.admin-dashboard-shell[data-admin-video-layout="v1"] [data-category-studio-ultra] .admin-unified-category-edit {
                border-radius:12px !important;box-shadow:inset 0 1px 4px rgba(20,48,40,.10) !important;
              }
              [data-category-studio-ultra] .admin-unified-category-edit :is(input,select),[data-category-studio-ultra] .admin-unified-category-fields :is(input,select) {
                min-inline-size:0;max-inline-size:100%;min-height:44px;box-sizing:border-box;
              }
              [data-category-studio-ultra] .admin-subcategory-list {padding-inline-start:clamp(6px,1.5vw,16px) !important;min-inline-size:0;}
              [data-category-studio-ultra] .gs-category-metrics {display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,110px),1fr));gap:6px;}
              [data-category-studio-ultra] .gs-category-metrics > div {min-width:0;padding:8px;border:1px solid var(--av-border,#ccd8d4);border-radius:9px;background:var(--av-inset,#edf4f0);box-shadow:inset 0 1px 3px rgba(20,48,40,.08);overflow-wrap:anywhere;}
              [data-category-studio-ultra] .gs-category-metrics strong {display:block;font-size:20px;line-height:1.3;font-variant-numeric:tabular-nums;}
              [data-category-studio-ultra] .gs-category-metrics span {display:block;font-size:11px;line-height:1.5;}
              [data-category-studio-ultra] .gs-category-photo-preview {display:grid;gap:8px;min-width:0;padding:10px;border:1px solid var(--av-border,#ccd8d4);border-radius:12px;background:var(--av-surface,#fff);box-shadow:0 3px 0 rgba(20,48,40,.09),0 7px 18px rgba(20,48,40,.09);overflow-wrap:anywhere;}
              [data-category-studio-ultra] .gs-category-photo-top {display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:5px;font-size:12px;}
              [data-category-studio-ultra] .gs-category-photo-stage {position:relative;min-width:0;aspect-ratio:16/10;max-height:280px;display:grid;place-items:center;border:1px solid var(--av-border,#ccd8d4);border-radius:8px;background:var(--av-inset,#edf4f0);box-shadow:inset 0 2px 6px rgba(20,48,40,.12);}
              [data-category-studio-ultra] .gs-category-photo-stage > img {display:block;width:100%;height:100%;min-width:0;min-height:0;max-width:100%;max-height:280px;border-radius:7px;}
              [data-category-studio-ultra] .gs-category-photo-stage > p {position:absolute;inset-inline:8px;bottom:8px;padding:8px;border-radius:6px;background:var(--av-surface,#fff);font-size:12px;}
              [data-category-studio-ultra] .gs-category-photo-meta {display:flex;flex-wrap:wrap;gap:5px;}
              [data-category-studio-ultra] .gs-category-photo-meta > span {padding:4px 6px;border-radius:6px;background:var(--av-inset,#edf4f0);font-size:11px;line-height:1.5;}
              [data-category-studio-ultra] .gs-category-photo-tools {display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,105px),1fr));gap:6px;}
              [data-category-studio-ultra] .gs-category-photo-tools > button {min-height:44px;min-width:0;white-space:normal;overflow-wrap:anywhere;padding:6px;border:1px solid var(--av-border,#ccd8d4);border-radius:8px;background:var(--av-inset,#edf4f0);font-size:12px;box-shadow:0 2px 0 rgba(20,48,40,.12);}
              [data-category-studio-ultra] .gs-category-photo-tools > button[aria-pressed="true"] {outline:2px solid var(--av-focus,#126b59);outline-offset:-2px;}
              [data-category-studio-ultra] .gs-category-photo-tools > .gs-category-photo-remove {color:#9c2538 !important;background:#fce5e8 !important;}
              [data-category-studio-ultra] .gs-category-photo-stage.gs-category-photo-crop {width:min(100%,280px);max-height:none;justify-self:center;}
              [data-category-studio-ultra] .gs-category-photo-stage.gs-category-photo-crop > img {max-height:none;}
              [data-category-studio-ultra] .gs-category-photo-editor {padding:9px;border:1px solid var(--av-border,#ccd8d4);border-radius:9px;background:var(--av-inset,#edf4f0);min-width:0;}
              [data-category-studio-ultra] .gs-category-photo-editor > summary {min-height:44px;padding:9px 0;font-size:13px;font-weight:700;cursor:pointer;}
              [data-category-studio-ultra] .gs-category-photo-editor-grid {display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,130px),1fr));gap:8px;margin-block:8px;}
              [data-category-studio-ultra] .gs-category-photo-editor-grid label {display:grid;gap:4px;min-width:0;font-size:12px;overflow-wrap:anywhere;}
              [data-category-studio-ultra] .gs-category-photo-editor-grid :is(select,input) {width:100%;min-width:0;max-width:100%;min-height:44px;box-sizing:border-box;}
              [data-category-studio-ultra] .gs-category-photo-editor-grid select {font-size:16px;}
              [data-category-studio-ultra] .gs-category-photo-editor-grid input[type="range"] {accent-color:var(--av-accent,#126b59);}
              [data-category-studio-ultra] .gs-category-order {min-width:0;padding:10px;border:1px solid var(--av-border,#ccd8d4);border-radius:12px;background:var(--av-surface,#fff);box-shadow:0 3px 0 rgba(20,48,40,.09),0 7px 16px rgba(20,48,40,.08);overflow-wrap:anywhere;}
              [data-category-studio-ultra] .gs-category-order > summary {min-height:44px;display:flex;align-items:center;gap:8px;font-size:13px;font-weight:800;cursor:pointer;}
              [data-category-studio-ultra] .gs-category-order-fields {display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:8px;}
              [data-category-studio-ultra] .gs-category-order-fields label {display:grid;gap:4px;min-width:0;font-size:12px;}
              [data-category-studio-ultra] .gs-category-order-fields select {width:100%;min-width:0;max-width:100%;min-height:44px;font-size:16px;box-sizing:border-box;border:1px solid var(--av-border,#ccd8d4);border-radius:8px;background:var(--av-inset,#edf4f0);padding:6px;}
              [data-category-studio-ultra] .gs-category-order-list {display:grid;gap:4px;max-height:260px;overflow-y:auto;margin:0;padding:0;list-style:none;}
              [data-category-studio-ultra] .gs-category-order-list li {display:grid;grid-template-columns:26px minmax(0,1fr);align-items:center;gap:7px;min-width:0;padding:6px;border:1px solid var(--av-border,#ccd8d4);border-radius:7px;background:var(--av-inset,#edf4f0);font-size:12px;overflow-wrap:anywhere;box-shadow:0 1px 0 rgba(20,48,40,.09);}
              [data-category-studio-ultra] .gs-category-order-list li[aria-current="true"] {outline:2px solid var(--av-focus,#126b59);outline-offset:-2px;}
              [data-category-studio-ultra] .gs-category-order-list li b {display:grid;place-items:center;min-height:26px;border-radius:5px;background:#126b59;color:#fff!important;-webkit-text-fill-color:currentColor!important;font-variant-numeric:tabular-nums;}
              [data-category-studio-ultra] .gs-category-order-list li span {min-width:0;overflow-wrap:anywhere;}
              [data-category-studio-ultra] .gs-category-group-toolbar,
              [data-category-studio-ultra] .gs-category-group-actions {display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,120px),1fr));gap:6px;min-width:0;}
              [data-category-studio-ultra] :is(.gs-category-group-toolbar,.gs-category-group-actions) > button {
                min-height:44px;min-width:0;display:flex;align-items:center;justify-content:center;gap:5px;
                padding:6px;border:1px solid var(--av-border,#ccd8d4);border-radius:8px;
                background:var(--av-inset,#edf4f0);font-size:12px;line-height:1.5;font-weight:700;
                white-space:normal;overflow-wrap:anywhere;box-shadow:0 2px 0 rgba(20,48,40,.10);
              }
              [data-category-studio-ultra] :is(.gs-category-group-toolbar,.gs-category-group-actions) > button svg {flex-shrink:0;}
              [data-category-studio-ultra] :is(.gs-category-group-toolbar,.gs-category-group-actions) > button:disabled {opacity:.55;cursor:not-allowed;}
              [data-category-studio-ultra] .gs-category-empty-group {padding:8px;border:1px dashed var(--av-border,#ccd8d4);border-radius:8px;font-size:12px;overflow-wrap:anywhere;}
              [data-category-studio-ultra] .admin-subcategory-list[hidden] {display:none!important;}
              [data-category-studio-ultra] .gs-category-filter-panel {display:grid;gap:8px;padding:10px;border:1px solid var(--av-border,#ccd8d4);border-radius:12px;background:var(--av-surface,#fff);min-width:0;box-shadow:0 2px 0 rgba(20,48,40,.09),0 6px 14px rgba(20,48,40,.08);}
              [data-category-studio-ultra] .gs-category-filter-grid {display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,160px),1fr));gap:8px;}
              [data-category-studio-ultra] .gs-category-filter-grid label {display:grid;gap:4px;min-width:0;font-size:12px;font-weight:700;}
              [data-category-studio-ultra] .gs-category-filter-grid select {min-height:44px;width:100%;min-width:0;max-width:100%;font-size:16px;box-sizing:border-box;padding:6px;border:1px solid var(--av-border,#ccd8d4);border-radius:8px;background:var(--av-inset,#edf4f0);}
              [data-category-studio-ultra] .gs-category-filter-panel button[aria-pressed="true"] {outline:2px solid var(--av-focus,#126b59);outline-offset:-2px;}
              [data-category-studio-ultra] .gs-category-context {opacity:.8;overflow-wrap:anywhere;}
              /* Category Studio responsive layout: adapt to workspace width, not viewport alone. */
              .admin-dashboard-pro.admin-dashboard-shell[data-admin-video-layout="v1"] [data-category-studio-ultra] {
                container-name:gs-category-studio;container-type:inline-size;min-width:0;max-width:100%;
              }
              [data-category-studio-ultra] :is(.admin-category-entry-surface,.admin-category-list-surface,.admin-category-form,.admin-category-tree,.admin-category-card,.admin-subcategory-card,.admin-unified-category-edit) {min-inline-size:0;max-inline-size:100%;box-sizing:border-box;}
              [data-category-studio-ultra] :is(.admin-category-entry-surface,.admin-category-list-surface) > h3 {line-height:1.5;overflow-wrap:anywhere;min-width:0;}
              [data-category-studio-ultra] .admin-category-entry-surface > h3 svg {flex-shrink:0;}
              [data-category-studio-ultra] :is(.admin-category-form,.admin-unified-category-edit) :is(input,select) {min-inline-size:0;max-inline-size:100%;min-height:44px;box-sizing:border-box;}
              [data-category-studio-ultra] :is(input[type="text"],input[type="search"],select) {font-size:16px!important;}
              [data-category-studio-ultra] input[type="file"] {width:100%;max-width:100%;min-width:0;min-height:44px;padding:4px;box-sizing:border-box;}
              [data-category-studio-ultra] input[type="file"]::file-selector-button {min-height:36px;max-width:100%;margin-inline-end:6px;padding-inline:8px;}
              [data-category-studio-ultra] .admin-unified-category-edit > div {min-width:0;max-width:100%;}
              [data-category-studio-ultra] .admin-unified-category-edit .gs-category-photo-preview {grid-column:1/-1;width:100%;box-sizing:border-box;}
              [data-category-studio-ultra] .gs-category-photo-stage {width:100%;height:auto;box-sizing:border-box;grid-template: minmax(0,1fr)/minmax(0,1fr);}
              [data-category-studio-ultra] .gs-category-photo-stage > img {grid-area:1/1;width:100%;height:100%;min-width:0;min-height:0;}
              [data-category-studio-ultra] .gs-category-photo-meta > span {max-width:100%;overflow-wrap:anywhere;}
              [data-category-studio-ultra] .gs-category-photo-tools > button:disabled {opacity:.55;cursor:not-allowed;}
              [data-category-studio-ultra] :is(.gs-category-photo-top,.gs-category-steps,.gs-category-metrics,.gs-category-filter-panel,.gs-category-order) {min-width:0;max-width:100%;box-sizing:border-box;}
              [data-category-studio-ultra] :is(.gs-category-steps span,.gs-category-metrics span,.gs-category-context) {line-height:1.5;overflow-wrap:anywhere;}
              @container gs-category-studio (max-width:420px) {
                .admin-dashboard-pro.admin-dashboard-shell[data-admin-video-layout="v1"] [data-category-studio-ultra] :is(.admin-category-entry-surface,.admin-category-list-surface) {padding:10px!important;}
                [data-category-studio-ultra] .gs-category-workflow {padding:8px;gap:6px;}
                [data-category-studio-ultra] .gs-category-steps {grid-template-columns:minmax(0,1fr);}
                [data-category-studio-ultra] .gs-category-steps > div {padding:6px 8px;}
                [data-category-studio-ultra] .gs-category-metrics {grid-template-columns:repeat(2,minmax(0,1fr));}
                [data-category-studio-ultra] .gs-category-metrics > div:last-child {grid-column:1/-1;}
                [data-category-studio-ultra] .gs-category-metrics strong {font-size:18px;}
                [data-category-studio-ultra] .admin-unified-category-edit > .grid,
                [data-category-studio-ultra] .gs-category-order-fields,
                [data-category-studio-ultra] .gs-category-filter-grid {grid-template-columns:minmax(0,1fr)!important;}
                [data-category-studio-ultra] .gs-category-photo-preview {padding:7px;}
                [data-category-studio-ultra] .gs-category-photo-tools {grid-template-columns:repeat(auto-fit,minmax(min(100%,105px),1fr));}
                [data-category-studio-ultra] .admin-subcategory-list {padding-inline-start:4px!important;}
              }
              @container gs-category-studio (min-width:720px) {
                [data-category-studio-ultra] .gs-category-metrics {grid-template-columns:repeat(5,minmax(0,1fr));}
                [data-category-studio-ultra] .gs-category-photo-preview {max-width:640px;}
                [data-category-studio-ultra] .gs-category-photo-stage:not(.gs-category-photo-crop) {max-height:320px;}
                [data-category-studio-ultra] .gs-category-photo-stage:not(.gs-category-photo-crop) > img {max-height:320px;}
              }
              @media (prefers-reduced-motion:reduce) {
                .admin-dashboard-pro.admin-dashboard-shell[data-admin-video-layout="v1"] [data-category-studio-ultra] .admin-video-category-actions > button {transition:none !important;transform:none !important;}
              }
            `}</style>
            <section className="gs-category-workflow" aria-label="კატეგორიების გამოქვეყნების ეტაპები">
              <h3 className="text-sm font-black">Category Studio ULTRA</h3>
              <div className="gs-category-steps">
                <div><b>1 · რედაქტირება</b><span>დაამატეთ ან შეცვალეთ კატეგორია</span></div>
                <div><b>2 · მონახაზი</b><span>შეინახეთ Supabase-ში</span></div>
                <div><b>3 · გამოქვეყნება</b><span>მომხმარებლებისთვის ხილული</span></div>
              </div>
              <p role="status" className="text-xs">{categoryPhotoPending.create || categoryPhotoPending.edit ? 'ფოტო მუშავდება — შენახვა დროებით შეჩერებულია.' : categoryHasUnappliedEdits ? 'ჯერ დაასრულეთ ან გააუქმეთ მიმდინარე რედაქტირება.' : storefrontDraftBusy ? 'მონახაზი ინახება…' : storefrontPublishBusy ? 'გამოქვეყნება მიმდინარეობს…' : hasSettingsPermission ? 'შენახვისა და გამოქვეყნების მოქმედებები გვერდის ზედა ნაწილშია.' : 'სერვერზე შენახვისთვის საჭიროა პარამეტრების მართვის უფლება.'}</p>
              {!isOwner&&<p className="text-xs">გამოქვეყნება მხოლოდ მთავარ ადმინისტრატორს შეუძლია.</p>}
            </section>
            <div className="admin-category-entry-surface min-w-0 border space-y-4">
              <h3 className="font-black text-white text-base flex items-center gap-2.5 border-b border-emerald-500/20 pb-4">
                <FolderTree className="w-5 h-5 text-emerald-400" /> {adminVisualDesign.content.categoriesCreateTitle === 'ახალი მთავარი კატეგორიის ან სუბკატეგორიის დამატება (ფოტოს ატვირთვა კომპიუტერიდან/მობილურიდან)' ? 'ახალი კატეგორიის დამატება' : adminVisualDesign.content.categoriesCreateTitle}
              </h3>
              <form onSubmit={handleAddCategory} aria-label="კატეგორიის დამატება" className="admin-category-form space-y-4 text-xs">
                <div className="admin-unified-category-fields grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <label className="admin-unified-category-field"><span>სახელწოდება *</span><input aria-label="კატეგორიის სახელწოდება" type="text" placeholder="სახელწოდება *" required maxLength={60} value={newCatName} onChange={e => setNewCatName(e.target.value)} className="bg-slate-950 border border-emerald-500/20 p-3.5 rounded-2xl text-white outline-none focus:border-emerald-400 shadow-inner" /></label>
                  <label className="admin-unified-category-field"><span>მდებარეობა</span><select aria-label="მთავარი კატეგორიის არჩევა" value={selectedParentId} onChange={e => setSelectedParentId(e.target.value)} className="bg-slate-950 border border-emerald-500/20 p-3.5 rounded-2xl text-white outline-none focus:border-emerald-400 shadow-inner cursor-pointer font-bold">
                    <option value="">მთავარი კატეგორია</option>
                    {mainCategories.map(cat => (
                      <option key={cat.id} value={cat.id}>↳ ქვეშ: {cat.name}</option>
                    ))}
                  </select></label>
                  <label className="admin-unified-category-field"><span>ხატულა</span><select aria-label="კატეგორიის ხატულა" value={newCatIcon} onChange={e => setNewCatIcon(e.target.value)} className="bg-slate-950 border border-emerald-500/20 p-3.5 rounded-2xl text-white outline-none focus:border-emerald-400 shadow-inner cursor-pointer">
                    <option value="Shirt">👕 ტანსაცმელი</option>
                    <option value="Footprints">👟 ფეხსაცმელი</option>
                    <option value="Gem">💎 აქსესუარები</option>
                    <option value="Smartphone">📱 სმარტფონი</option>
                    <option value="Laptop">💻 ლეპტოპი</option>
                    <option value="Watch">⌚ საათი</option>
                    <option value="Sparkles">✨ სხვა</option>
                  </select></label>
                </div>
                <p className="admin-unified-category-help">{selectedParentId ? "ახალი ჩანაწერი დაემატება არჩეული მთავარი კატეგორიის ქვეშ." : "ახალი ჩანაწერი დაემატება მთავარ კატეგორიად."}</p>

                <div className="admin-unified-category-photo-field min-w-0 space-y-2 border">
                  <label htmlFor="admin-category-create-photo" className="text-slate-300 font-bold flex items-center gap-2 cursor-pointer">
                    <ImageIcon className="w-4 h-4 text-emerald-400" /> კატეგორიის ფოტო ან ბანერი
                  </label>
                  <input 
                    type="file" 
                    accept="image/jpeg,image/png,image/webp,image/gif" 
                    id="admin-category-create-photo" disabled={categoryPhotoPending.create || storefrontDraftBusy || storefrontPublishBusy} onChange={e => handleCategoryFileChange(e, false)} 
                    className="w-full text-slate-400 text-xs file:mr-4 file:py-2.5 file:px-5 file:rounded-xl file:border-0 file:text-xs file:font-black file:bg-emerald-500 file:text-slate-950 hover:file:bg-emerald-400 cursor-pointer" 
                  />
                  {categoryPhotoPending.create && <p className="gs-category-photo-pending" role="status">ფოტო მუშავდება…</p>}
                  {newCatImage && <CategoryStudioPhotoPreview key={newCatImage} src={newCatImage} canUndo={categoryPhotoBackup.create?.after===newCatImage} onUndo={()=>undoCategoryPhotoCopy('create',newCatImage)} onApply={result=>applyCategoryPhotoCopy('create',newCatImage,result)} alt="ახალი კატეგორიის ფოტო" pending={categoryPhotoPending.create} disabled={storefrontDraftBusy||storefrontPublishBusy} removeLabel="ახალი ფოტოს წაშლა" onRemove={()=>{cancelCategoryPhoto('create');setNewCatImage('');}}/>}
                </div>

                <button type="submit" disabled={categoryPhotoPending.create || storefrontDraftBusy || storefrontPublishBusy} className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black p-4 rounded-2xl shadow-xl shadow-emerald-500/20 transition cursor-pointer disabled:opacity-50">{adminVisualDesign.content.categoriesSubmitLabel}</button>
                <button type="button" onClick={()=>{cancelCategoryPhoto('create');setNewCatName('');setNewCatImage('');setSelectedParentId('');}} className="min-h-11 w-full rounded-xl border border-slate-600 text-xs font-bold text-slate-300">ფორმის გასუფთავება</button>
              </form>
            </div>

            <div className="admin-category-list-surface min-w-0 border space-y-4">
              <h3 className="font-black text-white text-base">{adminVisualDesign.content.categoriesTreeTitle}</h3>
              <p className="admin-unified-category-publication text-xs leading-relaxed text-slate-400 bg-slate-950/70 border border-slate-700 rounded-xl p-3">კატეგორიების დამატება, რედაქტირება და დალაგება ჯერ მონახაზში ინახება. ცვლილებების Supabase-ში შესანახად გამოიყენეთ „მონახაზის შენახვა“, ხოლო მომხმარებლებისთვის გამოსაჩენად — „გამოქვეყნება“.</p>
              <div className="admin-workspace-category-toolbar grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto] items-end">
                <div className="min-w-0">
                  <label htmlFor="admin-workspace-category-search" className="block mb-1 text-xs text-slate-300 font-bold">კატეგორიის ძიება</label>
                  <input id="admin-workspace-category-search" type="search" value={categorySearch} onChange={e => setCategorySearch(e.target.value)} placeholder="კატეგორია ან სუბკატეგორია" className="w-full min-h-11 min-w-0 bg-slate-950 text-white border border-slate-700 rounded-xl px-3 text-sm" />
                </div>
                {categorySearch && <button type="button" onClick={() => setCategorySearch('')} className="min-h-11 px-3 rounded-xl bg-slate-800 text-slate-200 text-xs font-bold">ძიების გასუფთავება</button>}
              </div>
              <div className="gs-category-metrics" aria-label="კატეგორიების სტატისტიკა">
                <div><strong>{safeCategories.length}</strong><span>სულ კატეგორია</span></div>
                <div><strong>{mainCategories.length}</strong><span>მთავარი</span></div>
                <div><strong>{safeCategories.filter(category=>Boolean(category.parentId)).length}</strong><span>სუბკატეგორია</span></div>
                <div><strong>{categoryPhotoCount}</strong><span>ფოტოს ბმულით</span></div>
                <div><strong>{categoryMissingPhotoCount}</strong><span>ფოტოს გარეშე</span></div>
              </div>
              <div className="gs-category-filter-panel" aria-label="კატეგორიების ჭკვიანი ფილტრები">
                <div className="gs-category-filter-grid">
                  <label>ფოტო<select aria-label="ფოტოს ფილტრი" value={categoryPhotoFilter} onChange={event=>setCategoryPhotoFilter(event.target.value)}>
                    <option value="all">ყველა ფოტო</option><option value="present">ფოტოთი</option><option value="missing">ფოტოს გარეშე</option>
                  </select></label>
                  <label>იერარქია<select aria-label="კატეგორიის დონის ფილტრი" value={categoryLevelFilter} onChange={event=>setCategoryLevelFilter(event.target.value)}>
                    <option value="all">ყველა დონე</option><option value="parent">მთავარი კატეგორიები</option><option value="child">სუბკატეგორიები</option>
                  </select></label>
                </div>
                <div className="gs-category-group-toolbar">
                  <button type="button" aria-pressed={categoryPhotoFilter==='missing'} onClick={()=>setCategoryPhotoFilter(current=>current==='missing'?'all':'missing')}><ImageIcon aria-hidden="true" className="w-4 h-4"/> ფოტოს გარეშე · {categoryMissingPhotoCount}</button>
                  <button type="button" disabled={!categoryFilterActive&&!categorySearch} onClick={resetCategoryFilters}>ყველა ფილტრის გასუფთავება</button>
                </div>
                <p className="text-xs">ფოტოს სტატუსი ეფუძნება ჩანაწერში მითითებულ ბმულს და არა ქსელურ ხელმისაწვდომობას.</p>
              </div>
              <p data-admin-pro-category-summary="true" role="status" className="text-xs text-slate-300 break-words">მთავარი: {mainCategories.length} · სუბკატეგორიები: {safeCategories.filter(category => category.parentId).length}{categorySearchTerm||categoryFilterActive ? ' · შედეგი: '+categoryMatchingIds.size+' · ნაჩვენები ჯგუფები: '+filteredMainCategories.length : ''}</p>
              <details className="gs-category-order">
                <summary><Layers aria-hidden="true" className="w-4 h-4 shrink-0"/> სწრაფი გადაადგილება</summary>
                <div className="space-y-2">
                  <p className="text-xs">აირჩიეთ კატეგორია და ახალი პოზიცია. გადაადგილება მხოლოდ იმავე დონის რიგს ცვლის; პროდუქტები და მთავარი კატეგორია უცვლელია.</p>
                  <div className="gs-category-order-fields">
                    <label>კატეგორია<select aria-label="გადასაადგილებელი კატეგორია" value={categoryOrderSelected?categoryOrderTarget:''} disabled={categoryOrderLocked} onChange={event=>{setCategoryOrderTarget(event.target.value);setCategoryOrderNotice('');}}>
                      <option value="">აირჩიეთ კატეგორია</option>
                      {mainCategories.map(parent=><optgroup key={parent.id} label={parent.name}>
                        <option value={parent.id}>{parent.name} · მთავარი</option>
                        {safeCategories.filter(child=>child.parentId===parent.id).map(child=><option key={child.id} value={child.id}>{categoryDisplayName(child)}</option>)}
                      </optgroup>)}
                    </select></label>
                    <label>ახალი პოზიცია<select aria-label="კატეგორიის ახალი პოზიცია" value={categoryOrderPosition>=0?String(categoryOrderPosition):''} disabled={categoryOrderLocked||categoryOrderSiblings.length<2} onChange={event=>{if(event.target.value!=='')moveCategoryToPosition(categoryOrderTarget,Number(event.target.value));}}>
                      {!categoryOrderSelected&&<option value="">ჯერ აირჩიეთ კატეგორია</option>}
                      {categoryOrderSiblings.map((category,index)=><option key={category.id} value={String(index)}>{index+1} · {categoryDisplayName(category)}</option>)}
                    </select></label>
                  </div>
                  {categoryOrderSelected&&<><p className="text-xs font-bold">{categoryOrderSelected.parentId?'სუბკატეგორიების რიგი':'მთავარი კატეგორიების რიგი'} · {categoryOrderSiblings.length}</p>
                    <ol className="gs-category-order-list" aria-label="კატეგორიების მიმდინარე რიგი">
                      {categoryOrderSiblings.map((category,index)=><li key={category.id} aria-current={category.id===categoryOrderTarget?'true':undefined}><b>{index+1}</b><span>{categoryDisplayName(category)}</span></li>)}
                    </ol></>}
                  {categoryOrderLocked&&<p className="text-xs">გადაადგილებამდე დაასრულეთ მიმდინარე რედაქტირება ან შენახვა.</p>}
                  {categoryOrderNotice&&<p role="status" className="text-xs">{categoryOrderNotice}</p>}
                </div>
              </details>
              <div className="gs-category-group-toolbar" role="group" aria-label="სუბკატეგორიების ჯგუფების მართვა">
                <button type="button" onClick={()=>setCollapsedCategoryGroups(new Set())}><ChevronDown aria-hidden="true" className="w-4 h-4"/> ყველა ჯგუფის გაშლა</button>
                <button type="button" disabled={Boolean(categorySearchTerm)||categoryFilterActive||Boolean(editingCatId)} onClick={collapseAllCategoryGroups}><ChevronUp aria-hidden="true" className="w-4 h-4"/> ყველა ჯგუფის დაკეცვა</button>
              </div>
              <div className="admin-category-tree space-y-3">
                {filteredMainCategories.length === 0 ? (
                  <p className="text-slate-500 text-xs text-center py-6">{categorySearchTerm||categoryFilterActive ? "ძიების შედეგი არ მოიძებნა." : "მთავარი კატეგორიები არ არის."}</p>
                ) : (
                  filteredMainCategories.map(parentCat => {
                    const subCats = safeCategories.filter(c => c.parentId === parentCat.id);
                    const isEditingParent = editingCatId === parentCat.id;
                    const displayImage = parentCat.image || parentCat.img;
                    const visibleSubCats=categoryVisibleChildren(parentCat.id);
                    const groupMustStayOpen=Boolean(categorySearchTerm)||categoryFilterActive||subCats.some(child=>child.id===editingCatId);
                    const groupExpanded=groupMustStayOpen||!collapsedCategoryGroups.has(parentCat.id);

                    return (
                      <div key={parentCat.id} data-admin-category-level="parent" className="admin-category-card min-w-0 border rounded-xl p-3 sm:p-4 space-y-3">
                        <div className="admin-video-category-row flex justify-between items-center flex-wrap gap-3">
                          <div className="admin-video-category-identity flex items-center gap-3">
                            {displayImage ? (
                              <AdminThumbnail data-admin-pro-category-photo="true" src={displayImage} alt="" loading="lazy" decoding="async" className="w-14 h-14 object-cover rounded-2xl border border-emerald-500/30 shrink-0 shadow-md" />
                            ) : (
                              <div className="admin-unified-category-placeholder w-14 h-14 bg-slate-900 rounded-2xl border border-emerald-500/20 flex items-center justify-center text-emerald-400 text-[10px] font-bold text-center" aria-label="ფოტო არ არის"><ImageIcon aria-hidden="true" className="w-5 h-5" /></div>
                            )}
                            <div>
                              <div className="min-w-0">
                                <h4 className="font-black text-white text-sm break-words">{parentCat.name}</h4>
                                <p className="text-slate-300 text-xs mt-1">მთავარი · {subCats.length} სუბკატეგორია</p>
                                {(categoryFilterActive||categorySearchTerm)&&!categoryMatchingIds.has(parentCat.id)&&<p className="text-xs gs-category-context">იერარქიის კონტექსტი</p>}
                              </div>
                            </div>
                          </div>

                          <div role="group" aria-label={`კატეგორიის მართვა: ${parentCat.name}`} className="admin-video-category-actions flex items-center gap-2">
                            <button type="button" onClick={() => moveCategory(parentCat.id, -1)} disabled={mainCategories[0]?.id === parentCat.id} className="p-2 bg-slate-900 text-slate-300 border border-slate-700 rounded-xl disabled:opacity-30 disabled:cursor-not-allowed" title="კატეგორიის ზემოთ აწევა" aria-label={`კატეგორიის ${parentCat.name} ზემოთ აწევა`}><ChevronUp className="w-4 h-4" /></button>
                            <button type="button" onClick={() => moveCategory(parentCat.id, 1)} disabled={mainCategories[mainCategories.length - 1]?.id === parentCat.id} className="p-2 bg-slate-900 text-slate-300 border border-slate-700 rounded-xl disabled:opacity-30 disabled:cursor-not-allowed" title="კატეგორიის ქვემოთ ჩამოწევა" aria-label={`კატეგორიის ${parentCat.name} ქვემოთ ჩამოწევა`}><ChevronDown className="w-4 h-4" /></button>
                            {!isEditingParent && (
                              <button 
                                onClick={() => { cancelCategoryPhoto('edit'); setEditingCatId(parentCat.id); setEditCatName(parentCat.name); setEditCatIcon(parentCat.icon || 'Shirt'); setEditCatImage(displayImage || ''); }} 
                                className="p-2 bg-slate-900 hover:bg-slate-800 text-amber-400 border border-amber-500/20 rounded-xl cursor-pointer transition"
                                type="button" aria-label={`კატეგორიის ${parentCat.name} რედაქტირება`} title="რედაქტირება"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                            )}
                            <button type="button" aria-label={`კატეგორიის ${parentCat.name} წაშლა`} onClick={() => handleDeleteCategory(parentCat.id, parentCat.name)} className="text-rose-400 hover:text-rose-300 p-2 bg-rose-500/10 rounded-xl cursor-pointer transition"><Trash2 className="w-4 h-4" /></button>
                          </div>
                        </div>

                        {isEditingParent && (
                          <div className="admin-unified-category-edit bg-slate-900 p-4 rounded-2xl border border-amber-500/30 space-y-3 animate-in fade-in">
                            <h5 className="font-black text-amber-400 text-xs">კატეგორიის რედაქტირება: {parentCat.name}</h5>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <div>
                                <label className="text-slate-400 text-[10px] block mb-1">სახელწოდება</label>
                                <input 
                                  aria-label="რედაქტირებული სახელწოდება" type="text" maxLength={60}
                                  value={editCatName} 
                                  onChange={e => setEditCatName(e.target.value)} 
                                  className="w-full bg-slate-950 border border-amber-500/20 p-2.5 rounded-xl text-white outline-none text-xs"
                                />
                              </div>
                              <div>
                                <label className="text-slate-400 text-[10px] block mb-1">ახალი ფოტო</label>
                                <input 
                                  type="file" 
                                  accept="image/jpeg,image/png,image/webp,image/gif" 
                                  aria-label="ახალი კატეგორიის ფოტო" disabled={categoryPhotoPending.edit || storefrontDraftBusy || storefrontPublishBusy} onChange={e => handleCategoryFileChange(e, true)} 
                                  className="w-full text-slate-400 text-[10px] file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-amber-400 file:text-slate-950 file:font-black cursor-pointer"
                                />
                              </div>
                            </div>
                            <div className="grid gap-2 sm:grid-cols-2 items-start">
                              <select aria-label="რედაქტირებული კატეგორიის ხატულა" value={editCatIcon} onChange={e => setEditCatIcon(e.target.value)} className="w-full min-h-11 min-w-0 bg-slate-950 text-white border border-slate-700 rounded-xl px-3 text-xs">
                                <option value="Shirt">👕 ტანსაცმელი</option>
                    <option value="Footprints">👟 ფეხსაცმელი</option>
                    <option value="Gem">💎 აქსესუარები</option>
                    <option value="Smartphone">📱 სმარტფონი</option>
                    <option value="Laptop">💻 ლეპტოპი</option>
                    <option value="Watch">⌚ საათი</option>
                    <option value="Sparkles">✨ სხვა</option>
                              </select>
                              {categoryPhotoPending.edit && <p className="gs-category-photo-pending" role="status">ფოტო მუშავდება…</p>}
                              {editCatImage && <CategoryStudioPhotoPreview key={editCatImage} src={editCatImage} originalSrc={displayImage||''} canUndo={categoryPhotoBackup.edit?.after===editCatImage} onUndo={()=>undoCategoryPhotoCopy('edit',editCatImage)} onApply={result=>applyCategoryPhotoCopy('edit',editCatImage,result)} alt="არჩეული კატეგორიის ფოტო" pending={categoryPhotoPending.edit} disabled={storefrontDraftBusy||storefrontPublishBusy} removeLabel="ფოტოს წაშლა" onRemove={()=>{cancelCategoryPhoto('edit');setEditCatImage('');}}/>}
                            </div>
                            <div className="flex justify-end gap-2 pt-1">
                              <button type="button" onClick={() => { cancelCategoryPhoto('edit'); setEditingCatId(null); }} className="px-3 py-1.5 bg-slate-950 text-slate-400 rounded-xl font-bold text-xs">გაუქმება</button>
                              <button type="button" data-admin-category-action="save" disabled={categoryPhotoPending.edit || storefrontDraftBusy || storefrontPublishBusy} onClick={() => handleSaveEditedCategory(parentCat.id)} className="px-4 py-1.5 bg-amber-400 text-slate-950 rounded-xl font-black text-xs">შენახვა</button>
                            </div>
                          </div>
                        )}

                        <div className="gs-category-group-actions" role="group" aria-label={parentCat.name+' — სუბკატეგორიები'}>
                          {subCats.length>0&&<button type="button" aria-expanded={groupExpanded} aria-controls={'gs-category-children-'+parentCat.id} disabled={groupMustStayOpen} onClick={()=>toggleCategoryGroup(parentCat.id)}>
                            {groupExpanded?<ChevronUp aria-hidden="true" className="w-4 h-4"/>:<ChevronDown aria-hidden="true" className="w-4 h-4"/>}
                            <span>{groupExpanded?'დაკეცვა':'გაშლა'} · {subCats.length}</span>
                          </button>}
                          <button type="button" disabled={categoryCreateLocked} onClick={event=>openSubcategoryCreate(event,parentCat.id)}><Plus aria-hidden="true" className="w-4 h-4"/><span>სუბკატეგორიის დამატება</span></button>
                        </div>
                        {subCats.length===0&&<p className="gs-category-empty-group">სუბკატეგორია ჯერ არ არის.</p>}
                        {subCats.length>0&&visibleSubCats.length===0&&<p className="gs-category-empty-group">ფილტრის შესაბამისი სუბკატეგორია არ არის.</p>}
                        {subCats.length > 0 && (
                          <div id={'gs-category-children-'+parentCat.id} hidden={!groupExpanded} className="admin-subcategory-list pl-6 border-l-2 border-emerald-500/30 space-y-2 pt-2">
                            {visibleSubCats.map(sub => {
                              const isEditingSub = editingCatId === sub.id;
                              const subImg = sub.image || sub.img;
                              return (
                                <div key={sub.id} data-admin-category-level="child" className="admin-subcategory-card min-w-0 p-3 rounded-lg border space-y-2">
                                  <div className="admin-video-category-row flex justify-between items-center text-xs gap-2">
                                    <div className="admin-video-category-identity admin-subcategory-identity flex items-center gap-2.5 flex-1">
                                      <CornerDownRight className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                                      {subImg && <AdminThumbnail data-admin-pro-category-photo="true" src={subImg} alt="" loading="lazy" decoding="async" className="w-10 h-10 object-cover rounded-xl border border-emerald-500/20 shrink-0 shadow" />}
                                      <span className="font-bold text-slate-200 min-w-0 break-words">{categoryDisplayName(sub)}</span>
                                    </div>

                                    <div role="group" aria-label={`ქვეკატეგორიის მართვა: ${categoryDisplayName(sub)}`} className="admin-video-category-actions flex items-center gap-1.5">
                                      <button type="button" onClick={() => moveCategory(sub.id, -1)} disabled={subCats[0]?.id === sub.id} className="p-1.5 bg-slate-900 text-slate-300 rounded-lg disabled:opacity-30 disabled:cursor-not-allowed" title="სუბკატეგორიის ზემოთ აწევა" aria-label={`სუბკატეგორიის ${categoryDisplayName(sub)} ზემოთ აწევა`}><ChevronUp className="w-3.5 h-3.5" /></button>
                                      <button type="button" onClick={() => moveCategory(sub.id, 1)} disabled={subCats[subCats.length - 1]?.id === sub.id} className="p-1.5 bg-slate-900 text-slate-300 rounded-lg disabled:opacity-30 disabled:cursor-not-allowed" title="სუბკატეგორიის ქვემოთ ჩამოწევა" aria-label={`სუბკატეგორიის ${categoryDisplayName(sub)} ქვემოთ ჩამოწევა`}><ChevronDown className="w-3.5 h-3.5" /></button>
                                      {!isEditingSub && (
                                        <button 
                                          onClick={() => { cancelCategoryPhoto('edit'); setEditingCatId(sub.id); setEditCatName(categoryDisplayName(sub)); setEditCatIcon(sub.icon || 'Shirt'); setEditCatImage(subImg || ''); }} 
                                          className="p-1.5 bg-slate-900 text-amber-400 rounded-lg cursor-pointer"
                                          type="button" aria-label={`სუბკატეგორიის ${categoryDisplayName(sub)} რედაქტირება`} title="სუბკატეგორიის რედაქტირება"
                                        >
                                          <Edit3 className="w-3.5 h-3.5" />
                                        </button>
                                      )}
                                      <button type="button" aria-label={`სუბკატეგორიის ${categoryDisplayName(sub)} წაშლა`} onClick={() => handleDeleteCategory(sub.id, categoryDisplayName(sub))} className="text-rose-400 hover:text-rose-300 p-1.5 bg-rose-500/10 rounded-xl cursor-pointer transition"><Trash2 className="w-3.5 h-3.5" /></button>
                                    </div>
                                  </div>

                                  {isEditingSub && (
                                    <div className="admin-unified-category-edit bg-slate-900 p-3 rounded-xl border border-amber-500/30 space-y-2.5 animate-in fade-in">
                                      <h5 className="text-sm font-bold text-white">ქვეკატეგორიის რედაქტირება: {categoryDisplayName(sub)}</h5>
                                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                        <input 
                                          aria-label="რედაქტირებული სახელწოდება" type="text" maxLength={60}
                                          value={editCatName} 
                                          onChange={e => setEditCatName(e.target.value)} 
                                          placeholder="სახელი"
                                          className="bg-slate-950 border border-amber-500/20 p-2 rounded-lg text-white text-xs outline-none w-full"
                                        />
                                        <input 
                                          type="file" 
                                          accept="image/jpeg,image/png,image/webp,image/gif" 
                                          aria-label="ახალი კატეგორიის ფოტო" disabled={categoryPhotoPending.edit || storefrontDraftBusy || storefrontPublishBusy} onChange={e => handleCategoryFileChange(e, true)} 
                                          className="w-full text-slate-400 text-[10px] file:py-1.5 file:px-2.5 file:rounded-lg file:border-0 file:bg-amber-400 file:text-slate-950 file:font-black cursor-pointer"
                                        />
                                      </div>
                                      <div className="grid gap-2 sm:grid-cols-2 items-start">
                              <select aria-label="რედაქტირებული კატეგორიის ხატულა" value={editCatIcon} onChange={e => setEditCatIcon(e.target.value)} className="w-full min-h-11 min-w-0 bg-slate-950 text-white border border-slate-700 rounded-xl px-3 text-xs">
                                <option value="Shirt">👕 ტანსაცმელი</option>
                    <option value="Footprints">👟 ფეხსაცმელი</option>
                    <option value="Gem">💎 აქსესუარები</option>
                    <option value="Smartphone">📱 სმარტფონი</option>
                    <option value="Laptop">💻 ლეპტოპი</option>
                    <option value="Watch">⌚ საათი</option>
                    <option value="Sparkles">✨ სხვა</option>
                              </select>
                              {categoryPhotoPending.edit && <p className="gs-category-photo-pending" role="status">ფოტო მუშავდება…</p>}
                              {editCatImage && <CategoryStudioPhotoPreview key={editCatImage} src={editCatImage} originalSrc={subImg||''} canUndo={categoryPhotoBackup.edit?.after===editCatImage} onUndo={()=>undoCategoryPhotoCopy('edit',editCatImage)} onApply={result=>applyCategoryPhotoCopy('edit',editCatImage,result)} alt="არჩეული კატეგორიის ფოტო" pending={categoryPhotoPending.edit} disabled={storefrontDraftBusy||storefrontPublishBusy} removeLabel="ფოტოს წაშლა" onRemove={()=>{cancelCategoryPhoto('edit');setEditCatImage('');}}/>}
                            </div>
                                      <div className="flex justify-end gap-2">
                                        <button type="button" onClick={() => { cancelCategoryPhoto('edit'); setEditingCatId(null); }} className="px-2.5 py-1 bg-slate-950 text-slate-400 rounded-lg text-[10px]">გაუქმება</button>
                                        <button type="button" data-admin-category-action="save" disabled={categoryPhotoPending.edit || storefrontDraftBusy || storefrontPublishBusy} onClick={() => handleSaveEditedCategory(sub.id)} className="px-3 py-1 bg-amber-400 text-slate-950 rounded-lg font-black text-[10px]">შენახვა</button>
                                      </div>
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        )}

        {(visibleAdminTab === 'coupons' || adminContentTab === 'coupons') && (
          <div className="admin-coupons-panel space-y-4">
            <div className="admin-coupons-panel-entry-surface min-w-0 border space-y-4">
              <h3 className="font-black text-white text-base flex items-center gap-2.5 border-b border-emerald-500/20 pb-4">
                <Tag className="w-5 h-5 text-emerald-400" /> {adminVisualDesign.content.couponsCreateTitle}
              </h3>
              <form onSubmit={handleCreateCoupon} className="admin-coupon-form grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 text-xs">
                <label className="admin-unified-promo-field"><span>კუპონის კოდი *</span><input type="text" placeholder="კოდი" aria-label="კუპონის კოდი" required maxLength={64} disabled={couponBusy} value={couponForm.code} onChange={e => setCouponForm({...couponForm, code: e.target.value})} className="bg-slate-950 border border-emerald-500/20 p-3.5 rounded-2xl text-white outline-none focus:border-emerald-400 uppercase shadow-inner" /></label>
                <label className="admin-unified-promo-field"><span>ფასდაკლება (%) *</span><input type="number" placeholder="ფასდაკლება %" aria-label="ფასდაკლება პროცენტებში" required min="0.01" max="100" step="0.01" inputMode="decimal" disabled={couponBusy} value={couponForm.discountPercent} onChange={e => setCouponForm({...couponForm, discountPercent: e.target.value})} className="bg-slate-950 border border-emerald-500/20 p-3.5 rounded-2xl text-white outline-none focus:border-emerald-400 shadow-inner" /></label>
                <label className="admin-unified-promo-field"><span>მინ. შეკვეთა (₾)</span><input type="number" placeholder="მინ. შეკვეთა (₾)" aria-label="მინიმალური შეკვეთის თანხა ლარში" min="0" max="1000000000" step="0.01" inputMode="decimal" disabled={couponBusy} value={couponForm.minOrderGEL} onChange={e => setCouponForm({...couponForm, minOrderGEL: e.target.value})} className="bg-slate-950 border border-emerald-500/20 p-3.5 rounded-2xl text-white outline-none focus:border-emerald-400 shadow-inner" /></label>
                <button type="submit" disabled={couponBusy} aria-busy={couponBusy} className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black p-3.5 rounded-2xl shadow-xl shadow-emerald-500/20 transition cursor-pointer">{couponBusy ? "მუშავდება…" : adminVisualDesign.content.couponsSubmitLabel}</button>
              </form>
            </div>
            <div className="admin-coupons-panel-list-surface min-w-0 border space-y-4">
              <h3 className="font-black text-white text-base">{adminVisualDesign.content.couponsListTitle} ({coupons?.length || 0})</h3>
              <p className="text-xs text-slate-300">ნაჩვენებია ჩატვირთული აქტიური კუპონები. მინიმუმი ეხება პროდუქციის ჯამს.</p>
              <div className="flex flex-wrap gap-2 items-end"><div className="min-w-0 flex-1"><label htmlFor="admin-workspace-coupon-search" className="block text-xs text-slate-300 mb-1">კუპონის კოდი</label><input id="admin-workspace-coupon-search" type="search" value={couponSearch} onChange={e => setCouponSearch(e.target.value)} className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 text-white text-xs" placeholder="კოდის ძიება" /></div>{couponSearch && <button type="button" onClick={() => setCouponSearch('')} className="rounded-xl bg-slate-800 px-3 text-xs text-slate-200">გასუფთავება</button>}</div>
              {!(coupons || []).some(c => String(c.code || '').toLowerCase().includes(couponSearch.trim().toLowerCase())) && <p role="status" className="text-xs text-slate-400">{couponSearch.trim() ? "კუპონი ვერ მოიძებნა." : "აქტიური კუპონები ჯერ არ არის."}</p>}
              <div className="admin-coupon-list grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {(coupons || []).filter(c => String(c.code || '').toLowerCase().includes(couponSearch.trim().toLowerCase())).map(c => (
                  <div key={c.id} className="admin-coupon-card min-w-0 border flex justify-between items-center text-xs">
                    <div>
                      <h4 data-admin-pro-coupon-code className="font-black text-emerald-400 text-sm tracking-wider">{c.code}</h4>
                      <p className="text-slate-300 font-bold mt-0.5">ფასდაკლება: <strong data-admin-pro-coupon-value>{c.discountPercent}%</strong></p>
                      <p className="text-xs text-slate-300 mt-1">მინიმუმი: {Number(c.minOrderGEL || 0).toFixed(2)} ₾</p>
                    </div>
                    <button type="button" disabled={couponBusy} aria-label={`კუპონის წაშლა: ${c.code}`} onClick={() => handleDeleteCoupon(c.id)} className="text-rose-400 hover:text-rose-300 p-2.5 bg-rose-500/10 rounded-2xl cursor-pointer transition"><Trash2 className="w-4 h-4" /></button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {(visibleAdminTab === 'vendors' || adminContentTab === 'vendors') && (
          <div className="admin-vendors-panel space-y-4">
            <div className="admin-unified-supply-context admin-video05-command">
              <div className="admin-video05-hero">
                <svg className="admin-video05-supply-art" viewBox="0 0 112 96" aria-hidden="true" focusable="false">
                  <ellipse cx="57" cy="84" rx="49" ry="8" fill="#123c2d" opacity=".13"/>
                  <path d="M9 61 56 40 103 61 56 83Z" fill="#d1bd91"/>
                  <path d="M9 61 56 83 56 88 9 66Z" fill="#9c8055"/><path d="M56 83 103 61 103 66 56 88Z" fill="#755c38"/>
                  <path d="M16 35 48 20 79 35 47 51Z" fill="#b5e5ca"/><path d="M16 35 47 51 47 75 16 59Z" fill="#378f70"/><path d="M47 51 79 35 79 59 47 75Z" fill="#176047"/>
                  <path d="M31 28 63 43 56 47 24 32Z" fill="#e3f6de"/><path d="M56 47 63 43 63 55 56 59Z" fill="#a9c8ae"/>
                  <path d="M54 16 76 5 99 16 77 28Z" fill="#f8e5b3"/><path d="M54 16 77 28 77 49 54 37Z" fill="#caa461"/><path d="M77 28 99 16 99 37 77 49Z" fill="#9c753b"/>
                  <path d="M64 11 87 22 81 25 58 14Z" fill="#fff4d7"/><path d="M81 25 87 22 87 34 81 37Z" fill="#e5d1a0"/>
                  <circle cx="91" cy="67" r="13" fill="#0d5744" stroke="#90d8b4" strokeWidth="2"/><path d="m85 67 4 4 8-9" fill="none" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <div className="min-w-0"><span className="admin-video05-eyebrow">SUPPLY · 3D PRO</span><h3>მომარაგების მართვა</h3><p>სერვერული მომწოდებლები, შესყიდვები და მხოლოდ ამ მოწყობილობაზე შენახული დაგეგმვის ჩანაწერები ერთმანეთისგან გამოყოფილია.</p></div>
              </div>
              {isOwner && visibleAdminTab === 'vendors' && <nav aria-label="მომარაგების სწრაფი ნავიგაცია" className="admin-video05-nav">
                {[['admin-supplier-workspace-title','მომწოდებლები'],['admin-purchase-title','შესყიდვები'],['admin-video05-local-title','ლოკალური დაგეგმვა']].map(([id,label])=><button key={id} type="button" onClick={()=>{const section=document.getElementById(id);if(section){section.focus({preventScroll:true});section.scrollIntoView({block:'start',behavior:'auto'});}}}>{label}</button>)}
              </nav>}
            </div>
            {isOwner && visibleAdminTab === 'vendors' && <React.Suspense fallback={<AdminSectionLoading />}><AdminSupplierWorkspace key={adminUserId} adminUserId={adminUserId} loadSession={()=>supabase.auth.getSession()} supabaseUrl={SUPABASE_URL} apiKey={SUPABASE_ANON_KEY} localRows={vendorsList}/></React.Suspense>}
            {isOwner && visibleAdminTab === 'vendors' && <React.Suspense fallback={<AdminSectionLoading />}><AdminPurchaseWorkspace key={'purchases-'+adminUserId} adminUserId={adminUserId} loadSession={()=>supabase.auth.getSession()} supabaseUrl={SUPABASE_URL} apiKey={SUPABASE_ANON_KEY} products={products} refreshProducts={refreshProducts}/></React.Suspense>}
            {visibleAdminTab === 'admin_visual_editor' && <p className="text-xs text-slate-400">სერვერული მომწოდებლების მართვა ხელმისაწვდომია რეალურ განყოფილებაში, არა დიზაინის წინასწარ ხედში.</p>}
            <div className="admin-local-vendor-entry-panel min-w-0 border space-y-4">
              <h3 id="admin-video05-local-title" tabIndex={-1} className="font-black text-white text-base flex items-center gap-2.5 border-b border-emerald-500/20 pb-4">
                <Store className="w-5 h-5 text-emerald-400" /> {editingVendorId !== null ? "ლოკალური საკომისიოს რედაქტირება" : "ლოკალური დაგეგმვის ჩანაწერი"}
              </h3>
              <p className="admin-unified-local-supply-notice text-xs text-amber-200">მომწოდებლების დაგეგმვის სია ინახება მხოლოდ ამ მოწყობილობაზე. საკომისიო არ ცვლის შეკვეთების ფასებსა და ფინანსურ ანგარიშებს.</p>
              <form onSubmit={handleAddVendor} className="admin-vendor-form grid grid-cols-1 sm:grid-cols-3 gap-3.5 text-xs">
                <input type="text" aria-label="მომწოდებლის სახელი" readOnly={editingVendorId !== null} placeholder="მომწოდებლის სახელი *" required maxLength={100} value={vendorForm.name} onChange={e => setVendorForm({...vendorForm, name: e.target.value})} className="bg-slate-950 border border-emerald-500/20 p-3.5 rounded-2xl text-white outline-none focus:border-emerald-400 shadow-inner" />
                <input type="number" min="0" max="100" step="0.01" inputMode="decimal" aria-label="საკომისიო პროცენტებში" placeholder="საკომისიო %" required value={vendorForm.commission} onChange={e => setVendorForm({...vendorForm, commission: e.target.value})} className="bg-slate-950 border border-emerald-500/20 p-3.5 rounded-2xl text-white outline-none focus:border-emerald-400 shadow-inner" />
                <button type="submit" className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black p-3.5 rounded-2xl shadow-xl shadow-emerald-500/20 transition cursor-pointer flex items-center justify-center gap-1.5">
                  <Percent className="w-4 h-4 shrink-0" /> <span className="admin-pro-control-caption">{editingVendorId !== null ? "საკომისიოს შენახვა" : "მომწოდებლის დამატება"}</span>
                </button>
              </form>
              {editingVendorId !== null && <button type="button" onClick={() => { setEditingVendorId(null); setVendorForm({ name: '', commission: '' }); }} className="rounded-xl bg-slate-800 px-4 text-xs text-slate-200">რედაქტირების გაუქმება</button>}
            </div>
            <div className="admin-local-vendor-list-panel min-w-0 border space-y-4">
              <h3 className="font-black text-white text-base">ლოკალური მომწოდებლები ({vendorsList?.length || 0})</h3>
              <div className="admin-video05-local-summary" aria-label="ლოკალური ჩანაწერების ხარისხი">{[['სულ',localVendorView.total],['დუბლირებული სახელები (ჩანაწერები)',localVendorView.duplicates],['შესასწორებელი',localVendorView.invalid]].map(([label,count])=><div key={label}><span>{label}</span><strong>{count}</strong></div>)}</div>
              <div className="admin-video05-local-controls"><label htmlFor="admin-workspace-vendor-search">მომწოდებლის ძიება<input id="admin-workspace-vendor-search" type="search" value={vendorSearch} onChange={e => {setVendorSearch(e.target.value);setVendorPage(1);}} placeholder="სახელის ძიება" className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 text-white text-xs" /></label><label>დალაგება<select aria-label="ლოკალური მომწოდებლების დალაგება" value={vendorSort} onChange={e=>{setVendorSort(e.target.value);setVendorPage(1);}} className="w-full"><option value="name">სახელის მიხედვით</option><option value="commission-high">მაღალი საკომისიო</option><option value="commission-low">დაბალი საკომისიო</option></select></label>{(vendorSearch||vendorSort!=='name')&&<button type="button" onClick={()=>{setVendorSearch('');setVendorSort('name');setVendorPage(1);}} className="rounded-xl bg-slate-800 px-3 text-xs text-slate-200">გასუფთავება</button>}</div>
              <p role="status">ნაპოვნია {localVendorView.matched} / {localVendorView.total}</p>
              {localVendorView.matched===0&&<p className="admin-video05-empty text-xs text-slate-400">{localVendorView.total===0?'ამ მოწყობილობაზე ჩანაწერები არ არის.':'მომწოდებელი ვერ მოიძებნა.'}</p>}
              <div className="admin-vendor-list grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {localVendorView.rows.map(({row:v,index,valid,duplicate}) => (
                  <div key={String(v?.id??'invalid')+'-'+index} className="admin-vendor-card min-w-0 p-3 rounded-xl border flex flex-col gap-2 text-xs">
                    <div>
                      <h4 className="font-bold text-white text-sm">{String(v?.name??'უსახელო ჩანაწერი')}</h4>
                      <p className="text-emerald-400 font-bold mt-0.5">კომისია: {valid?valid.commission+'%':'—'}</p>
                      {valid&&<div className="admin-video05-local-track" aria-hidden="true"><span style={{width:valid.commission+'%'}}/></div>}
                      {(!valid||duplicate)&&<p className="admin-video05-local-warning">{!valid?'მონაცემები შესასწორებელია. ':''}{duplicate?'სახელი მეორდება — იმპორტი დაბლოკილია.':''}</p>}
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="admin-video05-local-tag">მხოლოდ ამ მოწყობილობაზე</span>
                      {v?.id!=null&&<><button type="button" disabled={!isOwner} onClick={() => { if(!isOwner)return; if((vendorForm.name||vendorForm.commission)&&editingVendorId!==v.id&&!window.confirm('შეუნახავი მონახაზი შეიცვალოს?'))return; if(editingVendorId!==v.id){setEditingVendorId(v.id); setVendorForm({ name: String(v.name||""), commission: String(v.commission ?? "") });} const heading=document.getElementById('admin-video05-local-title');heading?.focus({preventScroll:true});heading?.scrollIntoView({block:'start',behavior:'auto'}); }} aria-label={`საკომისიოს შეცვლა: ${v.name}`} className="admin-workspace-secondary-action rounded-xl bg-slate-800 px-3 text-slate-200">რედაქტირება</button>
                      <button type="button" disabled={!isOwner} aria-label={`მომწოდებლის წაშლა: ${v.name}`} onClick={() => handleDeleteVendor(v.id)} className="admin-workspace-danger-action text-rose-400 hover:text-rose-300 p-2.5 bg-rose-500/10 rounded-2xl cursor-pointer transition"><Trash2 className="w-4 h-4" /></button></>}
                    </div>
                  </div>
                ))}
              </div>
              {localVendorView.pages>1&&<nav className="admin-video05-local-pages" aria-label="ლოკალური მომწოდებლების გვერდები"><button type="button" disabled={localVendorView.page===1} onClick={()=>setVendorPage(localVendorView.page-1)}>წინა</button><span role="status">{localVendorView.page} / {localVendorView.pages}</span><button type="button" disabled={localVendorView.page===localVendorView.pages} onClick={()=>setVendorPage(localVendorView.page+1)}>შემდეგი</button></nav>}
            </div>
          </div>
        )}

        {(visibleAdminTab === 'users' || adminContentTab === 'users') && (
          <div className="admin-crm-panel min-w-0 space-y-4">
            {isOwner && visibleAdminTab === 'users' && <React.Suspense fallback={<AdminSectionLoading />}><AdminMarketingSegments key={adminUserId} adminUserId={adminUserId} loadSession={()=>supabase.auth.getSession()} supabaseUrl={SUPABASE_URL} apiKey={SUPABASE_ANON_KEY}/></React.Suspense>}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-emerald-500/20 pb-4">
              <h3 className="font-black text-white text-base flex items-center gap-2.5">
                <Users className="w-5 h-5 text-emerald-400" /> CRM მომხმარებლები — {crmReady ? "სინქრონიზებული სია" : "სია დასადასტურებელია"} ({crmUsers.length})
              </h3>
              <div className="admin-crm-search relative w-full sm:w-72">
                <input type="search" aria-label="CRM მომხმარებლების ძებნა" placeholder="ძებნა სახელით, ელფოსტით ან ტელეფონით..." value={userSearchQuery} onChange={e => { setUserSearchQuery(e.target.value); setCrmPage(1); }} className="w-full bg-slate-950 border border-emerald-500/20 rounded-2xl pl-10 pr-4 py-2.5 text-xs text-white outline-none focus:border-emerald-400 shadow-inner" />
                <Search className="w-4 h-4 text-emerald-400 absolute left-3.5 top-3" />
              </div>
            </div>
            <p className="admin-unified-crm-context text-amber-200/90 text-[11px] leading-relaxed bg-amber-500/10 border border-amber-500/20 rounded-xl px-3 py-2">
              რეგისტრირებული მომხმარებლები და CRM პროფილები იტვირთება Supabase-იდან. ძველი ლოკალური ჩანაწერები შენარჩუნებულია და გაერთიანებულია სიაში; CRM შეზღუდვის ნიშანი არ ცვლის Auth ანგარიშის უფლებებს.
            </p>
            {crmLoading && <p role="status" aria-live="polite" className="text-emerald-300 text-xs">CRM მონაცემები იტვირთება...</p>}
            {crmError && <p role="alert" className="text-amber-200 text-xs bg-amber-500/10 border border-amber-500/20 rounded-xl px-3 py-2">Supabase CRM: {crmError} ძველი ლოკალური ჩანაწერები არ შეცვლილა.</p>}

            {crmDirectoryCapped && <p role="status" className="text-xs text-amber-200">სერვერული სია შეზღუდულია 500 ანგარიშით; ლოკალური ცვლილებები დროებით დაბლოკილია.</p>}
            <div role="group" aria-label="CRM ფილტრები" className="admin-workspace-crm-filters flex flex-wrap items-end gap-2">
              <div className="min-w-0 flex-1"><label htmlFor="admin-workspace-crm-filter" className="block text-xs text-slate-300 mb-1">მომხმარებლის სტატუსი</label><select id="admin-workspace-crm-filter" value={crmStatusFilter} onChange={e => { setCrmStatusFilter(e.target.value); setCrmPage(1); }} className="w-full bg-slate-950 text-white border border-slate-700 rounded-xl px-3 text-xs"><option value="all">ყველა</option><option value="vip">VIP</option><option value="restricted">CRM შეზღუდვა</option><option value="server">სერვერული პროფილი</option><option value="local">არასერვერული ჩანაწერი</option></select></div>
              {(userSearchQuery || crmStatusFilter !== 'all') && <button type="button" onClick={() => { setUserSearchQuery(''); setCrmStatusFilter('all'); setCrmPage(1); }} className="rounded-xl bg-slate-800 px-3 text-xs text-slate-200">გასუფთავება</button>}
              <button type="button" disabled={crmLoading || crmSaving} onClick={() => void fetchAdminCustomers()} className="rounded-xl border border-slate-700 px-3 text-xs text-slate-200">განახლება</button>
            </div>
            <p data-admin-pro-crm-summary="true" role="status" className="text-xs text-slate-300">ნაპოვნია {filteredUsers.length} / {crmUsers.length} · სერვერული პროფილები: {crmReady ? serverCustomers.length : "—"}</p>
            <div className="admin-crm-list space-y-3">
              {(!filteredUsers || filteredUsers.length === 0) ? (
                <p data-admin-pro-feedback={crmLoading ? "loading" : crmError ? "error" : !crmReady ? "pending" : "empty"} className="text-slate-500 text-xs py-8 text-center">{crmLoading ? "მომხმარებლები იტვირთება…" : crmError ? "სერვერული სია ვერ განახლდა. სცადეთ ხელახლა." : !crmReady ? "სერვერული სია ჯერ არ არის დადასტურებული." : "მომხმარებლები ვერ მოიძებნა."}</p>
              ) : (
                paginatedCrmUsers.map((u, i) => {
                  const uId = u.id || u.email || (safeCrmPage - 1) * CRM_PER_PAGE + i;
                  const isEditing = editingUserId === uId;
                  const canEdit = canEditCrmCustomer(u) && !crmSaving;

                  return (
                    <div key={uId} className="admin-crm-user-card min-w-0 border space-y-3">
                      <div className="admin-unified-crm-card-header flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                        <div className="admin-unified-crm-identity">
                          <div className="flex items-center gap-2.5 flex-wrap">
                            <h4 className="font-black text-white text-sm break-words">{u.name || "მომხმარებელი"}</h4>
                            {u.isVip && <span data-admin-pro-crm-badge="vip" className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2.5 py-0.5 rounded-full text-[9px] font-black flex items-center gap-1"><Star className="w-3 h-3 fill-emerald-400" /> VIP</span>}
                            {u.isBlocked && <span data-admin-pro-crm-badge="restricted" className="bg-rose-500/20 text-rose-300 border border-emerald-500/30 px-2.5 py-0.5 rounded-full text-[9px] font-black">CRM შეზღუდვის ნიშანი</span>}
                            {u.discountPercent > 0 && <span data-admin-pro-crm-badge="discount" className="bg-amber-500/20 text-amber-300 border border-emerald-500/30 px-2.5 py-0.5 rounded-full text-[9px] font-black">ფასდაკლება: {u.discountPercent}%</span>}
                          </div>
                          <div className="admin-unified-crm-contact"><p className="admin-crm-contact-line"><span>ელფოსტა</span><b>{u.email || "—"}</b></p><p className="admin-crm-contact-line"><span>ტელეფონი</span><b>{u.phone || "—"}</b></p></div>
                          <p className="text-xs text-slate-300 mt-1"><span data-admin-pro-crm-badge={u.isServerCustomer ? "server" : u.isLocalCrmRecord ? "local" : "order"}>{u.isServerCustomer ? "სერვერული პროფილი" : u.isLocalCrmRecord ? "ლოკალური ჩანაწერი" : "შეკვეთიდან მიღებული ჩანაწერი"}</span></p>
                          {u.isServerCustomer && <p className="text-xs text-slate-300">შეკვეთები (სერვერული რაოდენობა): {crmReady ? u.orderCount : "—"}</p>}
                          {u.adminNotes && <p className="admin-unified-crm-note text-xs"><b>შენიშვნა:</b> {u.adminNotes}</p>}
                        </div>

                        <div role="group" aria-label={`CRM მართვა: ${u.name || u.email || "მომხმარებელი"}`} className="admin-crm-user-actions flex flex-wrap items-center gap-2 w-full sm:w-auto justify-end">
                          <button 
                            type="button"
                            aria-label={`${u.name || u.email || "მომხმარებელი"} — ${u.isVip ? "VIP მოხსნა" : "VIP მინიჭება"}`}
                            data-admin-crm-action="vip" aria-pressed={Boolean(u.isVip)} disabled={!canEdit} onClick={() => handleToggleVipUser(u.id || u.email)} 
                            className={`px-3 py-2 rounded-xl font-bold text-xs flex items-center gap-1 cursor-pointer transition shadow ${u.isVip ? 'bg-emerald-500 text-slate-950' : 'bg-slate-900 text-slate-300 border border-emerald-500/20 hover:text-white'}`}
                            title="VIP სტატუსი"
                          >
                            <Star className="w-3.5 h-3.5" /> {u.isVip ? 'VIP მოხსნა' : 'VIP მინიჭება'}
                          </button>

                          <button 
                            type="button"
                            aria-label={`${u.name || u.email || "მომხმარებელი"} — ${u.isBlocked ? "CRM შეზღუდვის ნიშნის მოხსნა" : "CRM-ში შეზღუდულად მონიშვნა"}`}
                            data-admin-crm-action="restrict" aria-pressed={Boolean(u.isBlocked)} disabled={!canEdit} onClick={() => handleToggleBlockUser(u.id || u.email)} 
                            className={`px-3 py-2 rounded-xl font-bold text-xs flex items-center gap-1 cursor-pointer transition shadow ${u.isBlocked ? 'bg-rose-500 text-white' : 'bg-slate-900 text-rose-400 border border-rose-500/20 hover:bg-rose-500/10'}`}
                            title="CRM შეზღუდვის ნიშანი; Auth ანგარიშს არ ბლოკავს"
                          >
                            {u.isBlocked ? <UserCheck className="w-3.5 h-3.5" /> : <UserX className="w-3.5 h-3.5" />}
                            {u.isBlocked ? 'ნიშნის მოხსნა' : 'CRM-ში შეზღუდულად მონიშვნა'}
                          </button>

                          <button 
                            type="button"
                            aria-label={`${u.name || u.email || "მომხმარებელი"} — პერსონალური CRM პარამეტრების რედაქტირება`}
                            disabled={!canEdit} aria-expanded={isEditing}
                            onClick={() => {
                              if (isEditing) {
                                setEditingUserId(null);
                              } else {
                                setEditingUserId(uId);
                                setEditUserDiscount(u.discountPercent || '');
                                setEditUserNotes(u.adminNotes || '');
                              }
                            }} 
                            className="p-2 bg-slate-900 hover:bg-slate-800 text-amber-400 border border-amber-500/20 rounded-xl cursor-pointer transition"
                            title="პერსონალური ფასდაკლება & შენიშვნები"
                          >
                            <Edit3 className="w-4 h-4" /> <span>რედაქტირება</span>
                          </button>

                          {!u.isServerCustomer && u.isLocalCrmRecord && (<button data-admin-crm-action="delete-local" disabled={!canEdit} type="button" aria-label={`${u.name || u.email || "მომხმარებელი"} — ლოკალური CRM ჩანაწერის წაშლა`} onClick={() => handleDeleteUser(u.id || u.email, u.name)} 
                            className="p-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 rounded-xl cursor-pointer transition"
                            title="მხოლოდ ლოკალური CRM ჩანაწერის წაშლა; Auth ანგარიშს არ შლის"
                          >
                            <Trash2 className="w-4 h-4" /> <span>ლოკალური წაშლა</span>
                          </button>)}
                        </div>
                      </div>

                      {isEditing && (
                        <div className="admin-crm-edit-panel min-w-0 p-3 rounded-xl border space-y-3">
                          <h5 className="font-black text-amber-400 text-xs">პერსონალური CRM პარამეტრები კლიენტისთვის: {u.name}</h5>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label htmlFor={`crm-discount-${uId}`} className="text-slate-400 text-[10px] block mb-1">პერსონალური ფასდაკლება (%)</label>
                              <input 
                                id={`crm-discount-${uId}`}
                                type="number" min="0" max="100" step="0.01" inputMode="decimal"
                                placeholder="მაგ: 10" 
                                value={editUserDiscount} 
                                onChange={e => setEditUserDiscount(e.target.value)} 
                                className="w-full bg-slate-950 border border-amber-500/20 p-2.5 rounded-xl text-white outline-none text-xs"
                              />
                            </div>
                            <div>
                              <label htmlFor={`crm-note-${uId}`} className="text-slate-400 text-[10px] block mb-1">ადმინისტრატორის შენიშვნა</label>
                              <input 
                                id={`crm-note-${uId}`}
                                type="text" maxLength={1000}
                                placeholder="მაგ: VIP კლიენტი" 
                                value={editUserNotes} 
                                onChange={e => setEditUserNotes(e.target.value)} 
                                className="w-full bg-slate-950 border border-amber-500/20 p-2.5 rounded-xl text-white outline-none text-xs"
                              />
                            </div>
                          </div>
                          <div className="flex justify-end gap-2 pt-1">
                            <button onClick={() => setEditingUserId(null)} className="px-3 py-1.5 bg-slate-950 text-slate-400 rounded-xl font-bold text-xs">გაუქმება</button>
                            <button type="button" data-admin-crm-action="save" disabled={!canEdit} onClick={() => handleSaveUserCrm(u.id || u.email)} className="px-4 py-1.5 bg-amber-400 text-slate-950 rounded-xl font-black text-xs">{crmSaving ? "ინახება…" : u.isServerCustomer ? "სერვერზე შენახვა" : "ლოკალურად შენახვა"}</button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
            {filteredUsers.length > CRM_PER_PAGE && (
              <nav aria-label="CRM მომხმარებლების გვერდები" className="admin-crm-pagination flex flex-wrap items-center justify-between gap-3 border-t border-emerald-500/20 pt-4">
                <p className="text-[11px] text-slate-400">
                  ნაჩვენებია {(safeCrmPage - 1) * CRM_PER_PAGE + 1}–{Math.min(safeCrmPage * CRM_PER_PAGE, filteredUsers.length)} / {filteredUsers.length}
                </p>
                <div className="flex flex-wrap items-center gap-1.5">
                  <button type="button" onClick={() => setCrmPage(Math.max(1, safeCrmPage - 1))} disabled={safeCrmPage === 1} className="px-3 py-2 rounded-xl border border-emerald-500/20 text-slate-300 text-xs font-bold disabled:opacity-30 disabled:cursor-not-allowed">წინა</button>
                  {crmPaginationItems.map((page, index) => page === '…' ? (
                    <span key={`crm-gap-${index}`} className="px-1 text-slate-500" aria-hidden="true">…</span>
                  ) : (
                    <button key={page} type="button" onClick={() => setCrmPage(page)} aria-current={safeCrmPage === page ? 'page' : undefined} aria-label={`CRM გვერდი ${page}`} className={`min-w-9 px-3 py-2 rounded-xl text-xs font-bold ${safeCrmPage === page ? 'bg-emerald-500 text-slate-950' : 'border border-emerald-500/20 text-slate-300 hover:bg-slate-900'}`}>{page}</button>
                  ))}
                  <button type="button" onClick={() => setCrmPage(Math.min(totalCrmPages, safeCrmPage + 1))} disabled={safeCrmPage === totalCrmPages} className="px-3 py-2 rounded-xl border border-emerald-500/20 text-slate-300 text-xs font-bold disabled:opacity-30 disabled:cursor-not-allowed">შემდეგი</button>
                </div>
              </nav>
            )}
          </div>
        )}

        {(visibleAdminTab === 'settings' || adminContentTab === 'settings') && (
          <div className="admin-settings-panel space-y-4">
            {visibleAdminTab === 'settings' && <nav className="admin-settings-jumps" aria-label="პარამეტრების სწრაფი გადასვლები">{[['security','ანგარიშის დაცვა'],['delivery','მიწოდების ტარიფები'],['global','საიტის პარამეტრები'],...(hasSettingsPermission?[['nexus','NEXUS'],['characters','პერსონაჟები']]:[])].map(([key,label])=><button key={key} type="button" onClick={event=>{const target=event.currentTarget.closest('.admin-settings-panel')?.querySelector('[data-admin-settings-target="'+key+'"]');target?.scrollIntoView({block:'start',behavior:'auto'});target?.focus({preventScroll:true});}}>{label}</button>)}</nav>}
            {hasSettingsPermission && visibleAdminTab === 'settings' && <React.Suspense fallback={<AdminSectionLoading/>}><NexusAdminEntry products={products} catalogueReady={nexusCatalogueReady} onPendingChange={setNexusUnappliedEdits} settings={siteSettings?.nexusStudio} published={publishedNexusSettings} busy={storefrontDraftBusy||storefrontPublishBusy} lang={currentLang} onChange={next=>{if(hasSettingsPermission&&isCurrentAdminSession(adminSessionVersion.current)&&!storefrontDraftBusy&&!storefrontPublishBusy&&typeof setSiteSettings==='function')setSiteSettings(previous=>({...previous,nexusStudio:next}));}}/></React.Suspense>}
            {hasSettingsPermission && visibleAdminTab === 'settings' && <React.Suspense fallback={<AdminSectionLoading/>}><AdminCharacterStudio siteSettings={siteSettings} publishedSettings={publishedCharacterSettings} onTestPublishedCharacter={onTestPublishedCharacter} actualMobile={characterMobile} setSiteSettings={setSiteSettings} busy={storefrontDraftBusy || storefrontPublishBusy} lang={currentLang}/></React.Suspense>}

            {SYSTEM_HISTORY_ENABLED && ADMIN_MFA_ROLLOUT_ENABLED && isOwner && adminLoggedIn && adminUserId && visibleAdminTab==='settings' && (
              <React.Suspense fallback={<AdminSectionLoading/>}>
                <SystemMonitoringPanel key={adminUserId+':'+adminSessionVersion.current} enabled read={readSystemHistory} lang={currentLang}/>
              </React.Suspense>
            )}
            <div data-admin-settings-target="security" tabIndex={-1} className="admin-security-notice min-w-0 border space-y-4">
              <h3 className="font-black text-white text-base">ადმინისტრატორის ანგარიშის დაცვა</h3>
              <div className="admin-unified-security-summary"><span>სერვერული ავტორიზაცია</span><strong>Supabase Auth</strong></div>
              <p className="text-xs text-slate-300 leading-6">
                ადმინისტრატორის წვდომა მოწმდება Supabase Auth-ის სერვერული სესიით და დაცული app_metadata.role მნიშვნელობით.
                ბრაუზერში შენახული PIN/პაროლი და სატესტო Face ID/Passkey ავტორიზაცია გამორთულია.
              </p>
              <p data-admin-pro-security-warning className="text-xs text-amber-300 leading-6">
                რეალური Passkey-ის დასამატებლად საჭიროა სერვერული challenge და კრედენციალის ვერიფიკაცია.
                მანამდე ეს ფუნქცია უსაფრთხოების მიზნით გათიშულია.
              </p>
            </div>

            <div data-admin-settings-target="delivery" tabIndex={-1} className="admin-delivery-settings min-w-0 border space-y-4">
              <h3 className="font-black text-white text-base flex items-center gap-2.5 border-b border-emerald-500/20 pb-4">
                <Truck className="w-5 h-5 text-emerald-400" /> მიწოდების ტარიფების რედაქტირება
              </h3>
              <div className="admin-delivery-fee-fields grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div className="admin-delivery-fee-card min-w-0 border space-y-1.5">
                  <label htmlFor="admin-workspace-delivery-tbilisi" className="text-slate-300 font-bold">🏙️ თბილისი / რუსთავი (₾):</label>
                  <input id="admin-workspace-delivery-tbilisi" type="number" inputMode="decimal" disabled={deliveryFeeSaving} value={(deliveryFeeDraft || deliveryFees)?.tbilisi ?? 0} min="0" step="0.01" onChange={e => { const value = e.target.value; setDeliveryFeeDraft(previous => ({ ...(previous || deliveryFees), tbilisi: value })); }} className="w-full bg-slate-950 border border-emerald-500/30 p-3 rounded-xl text-emerald-400 font-black outline-none" />
                </div>
                <div className="admin-delivery-fee-card min-w-0 border space-y-1.5">
                  <label htmlFor="admin-workspace-delivery-bigCities" className="text-slate-300 font-bold">🌆 დიდი ქალაქები (₾):</label>
                  <input id="admin-workspace-delivery-bigCities" type="number" inputMode="decimal" disabled={deliveryFeeSaving} value={(deliveryFeeDraft || deliveryFees)?.bigCities ?? 10} min="0" step="0.01" onChange={e => { const value = e.target.value; setDeliveryFeeDraft(previous => ({ ...(previous || deliveryFees), bigCities: value })); }} className="w-full bg-slate-950 border border-emerald-500/30 p-3 rounded-xl text-emerald-400 font-black outline-none" />
                </div>
                <div className="admin-delivery-fee-card min-w-0 border space-y-1.5">
                  <label htmlFor="admin-workspace-delivery-other" className="text-slate-300 font-bold">🏔️ სხვა რეგიონები (₾):</label>
                  <input id="admin-workspace-delivery-other" type="number" inputMode="decimal" disabled={deliveryFeeSaving} value={(deliveryFeeDraft || deliveryFees)?.other ?? 15} min="0" step="0.01" onChange={e => { const value = e.target.value; setDeliveryFeeDraft(previous => ({ ...(previous || deliveryFees), other: value })); }} className="w-full bg-slate-950 border border-emerald-500/30 p-3 rounded-xl text-emerald-400 font-black outline-none" />
                </div>
              </div>
              <p data-admin-pro-settings-draft className="text-xs text-slate-300">ტარიფები მოქმედ ფასებს მხოლოდ სერვერზე წარმატებული შენახვის შემდეგ შეცვლის.</p>
              <div className="flex flex-wrap gap-2">
              {deliveryFeeDraft && <button type="button" disabled={deliveryFeeSaving} onClick={() => setDeliveryFeeDraft(null)} className="rounded-xl bg-slate-800 px-4 text-xs text-slate-200">მონახაზის გაუქმება</button>}
              <button type="button" disabled={!deliveryFeeDraft || deliveryFeeSaving} aria-busy={deliveryFeeSaving} onClick={handleSaveDeliveryFees} className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-6 py-3 rounded-xl text-xs transition cursor-pointer shadow-lg shadow-emerald-500/20">
                {deliveryFeeSaving ? "ინახება…" : "ტარიფების შენახვა"}
              </button>
              </div>
            </div>

            <div data-admin-settings-target="global" tabIndex={-1} className="admin-global-settings min-w-0 border space-y-4">
              <h3 className="font-black text-white text-base flex items-center gap-2.5 border-b border-emerald-500/20 pb-4">
                <Settings className="w-5 h-5 text-emerald-400" /> საიტის გლობალური პარამეტრები
              </h3>
              <p data-admin-pro-settings-draft className="text-xs text-slate-300">პარამეტრები ინახება საერთო მონახაზში; საიტზე გამოჩნდება ცალკე გამოქვეყნების შემდეგ.</p>
              <form onSubmit={handleSaveSettings} className="admin-global-settings-form space-y-4 text-xs">
                <div className="space-y-1.5">
                  <label htmlFor="admin-workspace-setting-storeName" className="text-slate-300 font-bold">მაღაზიის დასახელება</label>
                  <input id="admin-workspace-setting-storeName" type="text" maxLength={60} value={siteSettings?.storeName ?? 'GEOSTORE'} onChange={e => setSiteSettings({...siteSettings, storeName: e.target.value})} className="w-full bg-slate-950 border border-emerald-500/20 p-3.5 rounded-2xl text-white outline-none focus:border-emerald-400 shadow-inner" />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="admin-workspace-setting-topBarText" className="text-slate-300 font-bold">ზედა ზოლის ტექსტი (მაქს. 160)</label>
                  <input id="admin-workspace-setting-topBarText" type="text" maxLength={160} value={siteSettings?.topBarText || ''} onChange={e => setSiteSettings({...siteSettings, topBarText: e.target.value})} className="w-full bg-slate-950 border border-emerald-500/20 p-3.5 rounded-2xl text-white outline-none focus:border-emerald-400 shadow-inner" />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="admin-workspace-setting-heroTitle" className="text-slate-300 font-bold">მთავარი სათაური (მაქს. 120)</label>
                  <input id="admin-workspace-setting-heroTitle" type="text" maxLength={120} value={siteSettings?.heroTitle || ''} onChange={e => setSiteSettings({...siteSettings, heroTitle: e.target.value})} className="w-full bg-slate-950 border border-emerald-500/20 p-3.5 rounded-2xl text-white outline-none focus:border-emerald-400 shadow-inner" />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="admin-workspace-setting-heroSubtitle" className="text-slate-300 font-bold">მთავარი აღწერა (მაქს. 240)</label>
                  <textarea id="admin-workspace-setting-heroSubtitle" maxLength={240} rows={3} value={siteSettings?.heroSubtitle || ''} onChange={e => setSiteSettings({...siteSettings, heroSubtitle: e.target.value})} className="w-full bg-slate-950 border border-emerald-500/20 p-3.5 rounded-2xl text-white outline-none focus:border-emerald-400 shadow-inner resize-y" />
                </div>
                <button type="submit" disabled={storefrontDraftBusy || storefrontPublishBusy} aria-busy={storefrontDraftBusy} className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-6 py-4 rounded-2xl shadow-xl shadow-emerald-500/20 transition cursor-pointer">
                  {storefrontDraftBusy ? "ინახება…" : "პარამეტრების მონახაზის შენახვა"}
                </button>
              </form>
              <div className="border-t border-emerald-500/20 pt-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-bold text-white">გამოქვეყნების ვერსიების ისტორია</h4>
                </div>
                {storefrontVersionsLoading ? (
                  <p className="text-xs text-slate-400">ვერსიები იტვირთება…</p>
                ) : storefrontVersionsError ? (
                  <p role="alert" className="text-xs text-rose-300">{storefrontVersionsError}</p>
                ) : storefrontVersions.length === 0 ? (
                  <p className="text-xs text-slate-400">შენახული გამოქვეყნების ვერსიები ჯერ არ არსებობს.</p>
                ) : (
                  <div className="space-y-2">
                    {storefrontVersions.map(version => (
                      <div key={version.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-slate-700 bg-slate-950/70 p-3">
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-white break-words">{version.version_label || 'გამოქვეყნების ვერსია'}</p>
                          <p className="text-[10px] text-slate-400">{version.created_at ? new Date(version.created_at).toLocaleString('ka-GE') : ''}</p>
                        </div>
                        <button type="button" onClick={() => handleRestoreStorefrontVersion(version)} className="shrink-0 rounded-lg border border-emerald-400/40 px-3 py-2 text-[10px] font-bold text-emerald-300 hover:bg-emerald-500/10">მონახაზში აღდგენა</button>
                      </div>
                    ))}
                  </div>
                )}
                <p className="text-[10px] leading-5 text-slate-500">აღდგენა მხოლოდ რედაქტორში ჩატვირთავს ძველ ვერსიას. ის ავტომატურად არ გამოქვეყნდება და არსებულ ისტორიას არ წაშლის.</p>
              </div>
            </div>
          </div>
        )}

      {isOwner && reactivationOrder && (
        <div tabIndex="-1" className="admin-order-reactivation-overlay fixed inset-0 z-[10000] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="reactivation-title" aria-describedby="admin-reactivation-explanation">
          <form onSubmit={handleConfirmOrderReactivation} aria-busy={isReactivatingOrder} className="admin-order-reactivation-form w-full max-w-md bg-slate-950 border border-amber-400/40 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-center">
                <KeyRound className="w-5 h-5 text-amber-300" />
              </div>
              <div>
                <h3 id="reactivation-title" className="text-white font-black">შეკვეთის ხელახლა გააქტიურება</h3>
                <p className="text-slate-400 text-xs">შეკვეთა #{reactivationOrder.id}</p>
              </div>
            </div>
            <p id="admin-reactivation-explanation" className="admin-unified-dialog-explanation text-slate-300 text-xs leading-5">
              უსაფრთხოებისთვის შეიყვანეთ თქვენი ადმინისტრატორის ანგარიშის მიმდინარე პაროლი.
              {isDeliveredOrderStatus(reactivationOrder.status)
                ? ' დასრულებული შეკვეთა დაბრუნდება აქტიურ სტატუსზე; უკვე ჩამოჭრილი მარაგი უცვლელი დარჩება და მეორედ არ ჩამოიჭრება.'
                : ' გაუქმებული შეკვეთისთვის სისტემა შეამოწმებს მარაგს და მხოლოდ საკმარისი რაოდენობის არსებობისას ჩამოჭრის შეკვეთის რაოდენობას.'}
            </p>
            <label className="block text-xs font-bold text-slate-300" htmlFor="reactivation-password">ადმინისტრატორის პაროლი</label>
            <input
              id="reactivation-password"
              aria-describedby={reactivationError ? "admin-reactivation-explanation admin-reactivation-error" : "admin-reactivation-explanation"}
              type="password"
              autoComplete="current-password"
              value={reactivationPassword}
              onChange={event => setReactivationPassword(event.target.value)}
              required
              autoFocus
              className="w-full bg-slate-900 border border-slate-700 focus:border-amber-400 p-3.5 rounded-xl text-white outline-none"
              placeholder="შეიყვანეთ პაროლი"
            />
            {ADMIN_MFA_ROLLOUT_ENABLED && <div className="space-y-2">
              <label htmlFor="reactivation-factor" className="block text-xs font-bold text-slate-300">ავტორიზაციის მოწყობილობა</label>
              <select id="reactivation-factor" value={reactivationFactorId} disabled={isReactivatingOrder||reactivationFactorsLoading} onChange={event=>{setReactivationFactorId(event.target.value);setReactivationCode('');}} required className="w-full bg-slate-900 border border-slate-700 p-3 rounded-xl text-white">
                <option value="">{reactivationFactorsLoading?'იტვირთება...':'აირჩიეთ მოწყობილობა'}</option>
                {reactivationFactors.map((factor,i)=><option key={factor.id} value={factor.id}>{factor.label||'მოწყობილობა '+(i+1)}</option>)}
              </select>
              <label htmlFor="reactivation-code" className="block text-xs font-bold text-slate-300">ექვსნიშნა უსაფრთხოების კოდი</label>
              <input id="reactivation-code" type="text" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} value={reactivationCode} disabled={isReactivatingOrder} onChange={event=>setReactivationCode(normalizeMfaCode(event.target.value))} required className="w-full bg-slate-900 border border-slate-700 p-3 rounded-xl text-white"/>
            </div>}
            {reactivationError && <p id="admin-reactivation-error" data-admin-unified-feedback="error" role="alert" className="text-rose-300 text-xs bg-rose-500/10 border border-rose-500/30 rounded-xl p-3">{reactivationError}</p>}
            <div className="admin-unified-dialog-actions flex justify-end gap-2">
              <button type="button" disabled={isReactivatingOrder} onClick={() => { setReactivationOrder(null); setReactivationPassword(''); setReactivationCode(''); setReactivationError(''); }} className="px-4 py-3 rounded-xl border border-slate-700 text-slate-300 text-xs font-bold disabled:opacity-50">გაუქმება</button>
              <button type="submit" disabled={isReactivatingOrder || !reactivationPassword || (ADMIN_MFA_ROLLOUT_ENABLED && (!reactivationFactorId || reactivationCode.length!==6 || reactivationFactorsLoading))} className="px-4 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black disabled:opacity-50">
                {isReactivatingOrder ? 'მოწმდება...' : 'დადასტურება და გააქტიურება'}
              </button>
            </div>
          </form>
        </div>
      )}
      </div>
      {studioAppearance && !selectedOrderForModal && !reactivationOrder && <AdminEmeraldMobileNav items={visibleAdminNavigationItems} activeTab={visibleAdminTab} onNavigate={setAdminTab} />}
    </div>
  );
}
