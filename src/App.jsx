import CustomerOrderProgress from './components/CustomerOrderProgress.jsx';
import CustomerPersonalOffers from './components/CustomerPersonalOffers.jsx';
import CustomerPurchaseStatistics from './components/CustomerPurchaseStatistics.jsx';
import {readLoginFields,offerBrowserPasswordSave} from './utils/customerPasswordManager.js';
import {customerPasskeyAvailable,registerCustomerPasskey,signInCustomerPasskey,manageCustomerPasskeys} from './utils/customerPasskeys.js';
import CustomerPasskeyManager from './components/CustomerPasskeyManager.jsx';
import CustomerAvatarStudio from './components/CustomerAvatarStudio.jsx';
import './components/customerPasskeys.css';
import CustomerOrderRequest from './components/CustomerOrderRequest.jsx';
import { buildCustomerOrderRequest, matchesCustomerOrderRequestFilter } from './utils/customerOrderRequest.js';
import InstallAppDialog from './components/InstallAppDialog.jsx';
import {captureCheckoutCart,planConfirmedLocalCartCleanup,checkoutCartUnchanged} from './utils/checkoutCartCleanup.js';
import PwaStatusNotice from './components/PwaStatusNotice.jsx';
import { WISHLIST_SYNC_ENABLED } from './utils/wishlistSyncReview.js';
import { CART_SYNC_ENABLED, validateCartReviewStock, planCartReviewRestore, matchesCartRestorePreview } from './utils/cartSyncReview.js';
const CartSyncPanel = React.lazy(()=>import('./components/CartSyncPanel.jsx'));
import { projectWishlistIds } from './utils/wishlistSyncContract.js';
const WishlistSyncPanel = React.lazy(()=>import('./components/WishlistSyncPanel.jsx'));
import {getInstallPlatform,isStandaloneApp} from './utils/pwaInstall.js';
// src/App.jsx
// GEOSTORE — Supabase Auth integration
// არსებული მაღაზიის ფუნქციები და დიზაინი შენარჩუნებულია.

import React, { lazy, Suspense, useState, useEffect, useMemo, useRef } from 'react';
import { supabase } from './supabaseClient';
import {systemMonitor} from './utils/systemMonitor.js';
import { ADMIN_MFA_ROLLOUT_ENABLED, runAdminAuthExclusive } from './utils/adminAuthCoordinator.js';
import { createDeferredAuthResolution, advanceMfaScope, isMfaScopeCurrent } from './utils/adminAuthEventSafety.js';
import { createAdminMfaAccessResolver } from './utils/adminMfaAccessResolver.js';
import { createAdminMfaTransport } from './utils/adminMfaTransport.js';
const AdminMfaPanel = lazy(() => import('./components/AdminMfaPanel.jsx'));
const AdminBackupMfaPanel = lazy(() => import('./components/AdminBackupMfaPanel.jsx'));
import {createAdminBackupMfa} from './utils/adminBackupMfa.js';

import Header from './components/Header';
import { normalizeCharacterSettings, canDisplayCharacter, getCharacterScenario, canShowCharacterReaction } from './utils/characterStudio.js';
const CharacterMascot = lazy(() => import('./components/CharacterMascot.jsx'));
const CharacterContextCard = lazy(() => import('./components/CharacterMascot.jsx').then(module=>({default:module.CharacterContextCard})));
const CharacterReaction = lazy(() => import('./components/CharacterMascot.jsx').then(module=>({default:module.CharacterReaction})));
import StorefrontFooter from './components/StorefrontFooter';
import ProductMediaImage from './components/ProductMediaImage';
import {loadAdminCss} from './utils/loadAdminCss.js';
import CustomerMarketingConsent from './components/CustomerMarketingConsent.jsx';
const StoreView = lazy(() => import('./components/StoreView'));
const PrivacyPolicyPage = lazy(() => import('./components/PrivacyPolicyPage'));

import {
  MessageSquare,
  Heart,
  ShoppingBag,
  User,
  ShieldCheck,
  FileText,
  Bot,
  Sparkles,
  Tag,
  X,
  Share2,
  Truck,
  Smartphone
} from 'lucide-react';

import { translations } from './utils/translations';
import { fetchMySupportTickets, mergeSupportTicketPages } from './utils/supportTicketHistory';
import { fetchSupportTicketStatus } from './utils/supportTicketStatus';
import { calculateCartSubtotalGEL, calculateCheckoutTotals, createSecureOrderId, groupCheckoutItems, isReusableCheckout, normalizeOrderItems, normalizeOrderTotal, redactCustomerCheckoutItems, normalizeTrackingLookup, reconcileCartWithCatalog, validateOrderCreationResponse, CHECKOUT_CATALOG_SELECT } from './utils/orderSafety';
import { AdminOrderLedgerAccessError, fetchVerifiedAdminOrderLedger } from './utils/adminOrderLedgerSafety.js';
import { buildOrderDeliveryAddress, validateCheckoutContact, validateCheckoutItems } from './utils/checkoutValidation';
import { validateRegistrationPassword, checkPwnedPassword } from './utils/passwordSafety';
import { getCheckoutErrorMessage, CHECKOUT_SESSION_UNAVAILABLE } from './utils/checkoutMessages';
import { isAuthRestoreCurrent, isCheckoutOwnerContextCurrent, validateCheckoutSessionIdentity } from './utils/authSafety';
import { EMPTY_ADMIN_ACCESS, OWNER_ADMIN_ACCESS, isOwnerAdmin, normalizeAdminAccess, hasAdminPermission as hasServerAdminPermission, hasAnyAdminAccess } from './utils/adminAccess';
import { addProductToCart, removeProductFromCart, updateProductCartQuantity, sanitizeCartSnapshot, getCartStorageKey, switchCartStorageOwner, canPersistCartForOwner, getCurrentCartItemStock, sanitizeProductCollection, getUserScopedCollectionStorageKey, switchUserScopedCollectionOwner } from './utils/cartSafety';
import { getCartFeedbackMessage } from './utils/cartFeedback.js';
import { getAvailableProductColors, getAvailableProductSizes, getCustomProductVariant, hasCustomProductVariants, hasSizeColorInventory, getProductSizeColorVariant, hasProductVariantOptions, getProductAvailableStock, getProductStartingPrice } from './utils/productVariants.js';
import { matchesProductSearch } from './utils/productSearch.js';
import { findCurrentSavedProduct } from './utils/savedProductNavigation.js';
import { normalizeNexusSettings } from './utils/nexusStudio.js';
import { catalogueRouteFromLocation, catalogueNavigationTarget, categoryPath, catalogueMetadata } from './utils/catalogueSeo.js';
import { buildStorefrontVisualStyle, storefrontViewportForWidth } from './utils/storefrontVisualDesign.js';
import { normalizeShoppingModeSettings, resolveShoppingMode, readShoppingMode, isShoppingMode, persistShoppingMode, shoppingModeFromStorageEvent, allowsShoppingDecorations } from './utils/shoppingMode.js';
import { chromaStorefrontScope } from './utils/chromaDesign.js';
import { storefrontThemeScope } from './utils/luxury3dDesign.js';
import {flashSaleMetadataChanged,FLASH_SALE_METADATA_QUERY} from './utils/flashSaleMetadataRefresh.js';

// Heavy, infrequently used screens are loaded only when the user opens them.
const AdminDashboardPro = lazy(() => Promise.all([import('./components/AdminDashboardPro'),loadAdminCss()]).then(([module])=>module));
const AIDigitalWardrobe = lazy(() => import('./components/AIDigitalWardrobe'));
const ProductCompareModal = lazy(() => import('./components/ProductCompareModal'));
const ImageSearchModal = lazy(() => import('./components/ImageSearchModal'));
const AiAssistantModal = lazy(() => import('./components/AiAssistantModal'));
const Modals = lazy(() => import('./components/Modals'));


class AdminDashboardErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() { return { hasError: true }; }

  componentDidCatch() {
    try { systemMonitor.record('react_admin_render_error'); } catch {}
  }

  handleRetry = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div role="alert" className="mx-auto my-10 w-full max-w-xl rounded-2xl border border-rose-500/30 bg-slate-950 p-6 text-left text-slate-100 shadow-xl">
          <h2 className="text-center text-lg font-black">ადმინ პანელი ვერ ჩაიტვირთა</h2>
          <p className="mt-2 text-center text-sm text-slate-300">ტექნიკური შეცდომა დაფიქსირდა. მაღაზიის დანარჩენი ნაწილი ხელმისაწვდომი რჩება.</p>
          <p className="mt-4 text-center text-xs text-slate-400">ტექნიკური კოდი: react_admin_render_error</p>
          <button type="button" onClick={this.handleRetry} className="mt-5 block w-full rounded-xl bg-emerald-400 px-5 py-3 text-sm font-bold text-slate-950">
            ხელახლა ცდა
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

const SUPABASE_URL = 'https://xmtnszxtnfxnrojionoa.supabase.co';

// ეს გასაღები მხოლოდ Supabase-ის საჯარო anon/publishable გასაღები უნდა იყოს.
// არასოდეს გამოიყენო აქ service_role გასაღები.
const SUPABASE_ANON_KEY = supabase.supabaseKey;

const getSupabaseHeaders = async ({ authenticated = false } = {}) => {
  const {
    data: { session }
  } = await supabase.auth.getSession();

  return {
    apikey: SUPABASE_ANON_KEY,
    Authorization: `Bearer ${authenticated && session?.access_token ? session.access_token : SUPABASE_ANON_KEY}`,
    'Content-Type': 'application/json'
  };
};

// Mark administrator replies as read only after the customer conversation has
// been successfully loaded while the support panel is visible. Older database
// deployments may not have the additive read-receipt RPC yet.
const markCustomerSupportMessagesRead = async (ticketId, accessToken) => {
  const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/mark_support_ticket_messages_read`, {
    method: 'POST',
    headers: await getSupabaseHeaders({ authenticated: true }),
    body: JSON.stringify({ p_ticket_id: ticketId, p_access_token: accessToken })
  });

  if (response.ok) return true;
  const detail = await response.text().catch(() => '');
  if (response.status === 404 && /PGRST202|could not find the function|function .* does not exist|schema cache/i.test(detail)) {
    return false;
  }
  throw new Error(detail || `Support read receipt failed (HTTP ${response.status}).`);
};

const STOREFRONT_MEDIA_BUCKET = 'storefront-media';
const STOREFRONT_IMAGE_TYPES = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif'
};
const STOREFRONT_IMAGE_MAX_BYTES = 5 * 1024 * 1024;

const uploadStorefrontImage = async (imageData, folder, index, userId, uploadedAssets) => {
  const value = String(imageData || '').trim();
  if (!value.startsWith('data:')) {
    if (!value) return '';
    try {
      const parsedUrl = new URL(value, window.location.origin);
      if (!['http:', 'https:'].includes(parsedUrl.protocol)) throw new Error('Unsupported image URL protocol');
      return parsedUrl.href;
    } catch {
      throw new Error('მაღაზიის ფოტოს ბმული არასწორია. გამოიყენეთ HTTP ან HTTPS მისამართი.');
    }
  }

  const match = value.match(/^data:(image\/(?:jpeg|png|webp|gif));base64,([a-z0-9+/=]+)$/i);
  if (!match) throw new Error('მაღაზიის ფოტოს ფორმატი არასწორია. გამოიყენეთ JPG, PNG, WEBP ან GIF.');
  const mimeType = match[1].toLowerCase();
  const base64 = match[2];
  const sizeBytes = Math.floor((base64.length * 3) / 4) - (base64.endsWith('==') ? 2 : base64.endsWith('=') ? 1 : 0);
  if (sizeBytes <= 0 || sizeBytes > STOREFRONT_IMAGE_MAX_BYTES) {
    throw new Error('მაღაზიის თითოეული ფოტო მაქსიმუმ 5 MB უნდა იყოს.');
  }

  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let offset = 0; offset < binary.length; offset += 1) bytes[offset] = binary.charCodeAt(offset);

  const startsWithBytes = signature => signature.every((byte, offset) => bytes[offset] === byte);
  const isJpeg = mimeType === 'image/jpeg' && startsWithBytes([0xff, 0xd8, 0xff]);
  const isPng = mimeType === 'image/png' && startsWithBytes([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  const isGif = mimeType === 'image/gif' && (
    startsWithBytes([0x47, 0x49, 0x46, 0x38, 0x37, 0x61]) ||
    startsWithBytes([0x47, 0x49, 0x46, 0x38, 0x39, 0x61])
  );
  const isWebp = mimeType === 'image/webp' && bytes.length >= 12 &&
    startsWithBytes([0x52, 0x49, 0x46, 0x46]) &&
    bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50;
  if (!(isJpeg || isPng || isGif || isWebp)) {
    throw new Error('ფაილის რეალური ფორმატი მითითებულ ტიპს არ ემთხვევა. ატვირთეთ ნამდვილი JPG, PNG, WEBP ან GIF ფოტო.');
  }

  const extension = STOREFRONT_IMAGE_TYPES[mimeType];
  const safeFolder = ['categories', 'banners', 'hero'].includes(folder) ? folder : 'categories';
  if (!window.crypto?.getRandomValues) throw new Error('უსაფრთხო ატვირთვისთვის ბრაუზერის კრიპტოგრაფიული ფუნქცია მიუწვდომელია.');
  const randomBytes = new Uint8Array(12);
  window.crypto.getRandomValues(randomBytes);
  const randomSuffix = Array.from(randomBytes, byte => byte.toString(16).padStart(2, '0')).join('');
  const path = `storefront/${safeFolder}/${Date.now()}-${index}-${randomSuffix}.${extension}`;
  const headers = await getSupabaseHeaders({ authenticated: true });
  headers['Content-Type'] = mimeType;
  headers['x-upsert'] = 'false';

  const response = await fetch(`${SUPABASE_URL}/storage/v1/object/${STOREFRONT_MEDIA_BUCKET}/${path}`, {
    method: 'POST',
    headers,
    body: new Blob([bytes], { type: mimeType })
  });
  if (!response.ok) throw new Error('ფოტოს ატვირთვა ვერ მოხერხდა: ' + (await response.text()));

  const encodedPath = path.split('/').map(encodeURIComponent).join('/');
  const publicUrl = `${SUPABASE_URL}/storage/v1/object/public/${STOREFRONT_MEDIA_BUCKET}/${encodedPath}`;
  uploadedAssets.push({ path, publicUrl });

  const metadataResponse = await fetch(`${SUPABASE_URL}/rest/v1/storefront_media`, {
    method: 'POST',
    headers: await getSupabaseHeaders({ authenticated: true }),
    body: JSON.stringify({
      storage_path: path,
      public_url: publicUrl,
      file_name: path.split('/').pop(),
      mime_type: mimeType,
      size_bytes: sizeBytes,
      alt_text: '',
      folder: safeFolder,
      is_public: true,
      created_by: userId
    })
  });
  if (!metadataResponse.ok) throw new Error('ფოტო აიტვირთა, მაგრამ მედიის ჩანაწერი ვერ შეინახა: ' + (await metadataResponse.text()));
  return publicUrl;
};

const cleanupStorefrontUploads = async (uploadedAssets) => {
  const assets = Array.isArray(uploadedAssets) ? uploadedAssets : [];
  await Promise.allSettled(assets.map(async ({ path }) => {
    const safePath = String(path || '').replace(/^\/+/, '');
    const isManagedStorefrontPath =
      safePath.startsWith('storefront/categories/') ||
      safePath.startsWith('storefront/banners/') ||
      safePath.startsWith('storefront/hero/');
    if (!isManagedStorefrontPath) return;

    const encodedPath = safePath.split('/').map(encodeURIComponent).join('/');
    const storageResponse = await fetch(`${SUPABASE_URL}/storage/v1/object/${STOREFRONT_MEDIA_BUCKET}/${encodedPath}`, {
      method: 'DELETE',
      headers: await getSupabaseHeaders({ authenticated: true })
    });

    // Keep the media row if Storage deletion failed. Removing its metadata
    // while the public object still exists would create an untracked orphan.
    // A 404 means the object is already absent, so metadata cleanup is safe.
    if (!storageResponse.ok && storageResponse.status !== 404) {
      console.error('Storefront upload cleanup failed:', safePath, await storageResponse.text());
      return;
    }

    const metadataResponse = await fetch(
      `${SUPABASE_URL}/rest/v1/storefront_media?storage_path=eq.${encodeURIComponent(safePath)}`,
      { method: 'DELETE', headers: await getSupabaseHeaders({ authenticated: true }) }
    );
    if (!metadataResponse.ok) {
      console.error('Storefront media metadata cleanup failed:', safePath, await metadataResponse.text());
    }
  }));
};

const DEFAULT_CATEGORIES = [
  { id: 'c1', name: 'ტანსაცმელი', icon: 'Shirt', parentId: null },
  { id: 'c1-women', name: 'ქალის ტანსაცმელი', icon: 'Shirt', parentId: 'c1' },
  { id: 'c1-men', name: 'მამაკაცის ტანსაცმელი', icon: 'Shirt', parentId: 'c1' },
  { id: 'c2', name: 'ფეხსაცმელი', icon: 'Footprints', parentId: null },
  { id: 'c3', name: 'აქსესუარები', icon: 'Sparkles', parentId: null }
];

const validateStorefrontCategorySnapshot = (rawCategories, catalogProducts = []) => {
  if (!Array.isArray(rawCategories) || rawCategories.length > 100) {
    throw new Error('კატეგორიების სია არასწორია ან 100 კატეგორიაზე მეტია.');
  }

  const normalized = rawCategories.map((category, index) => {
    if (typeof category === 'string') {
      const name = category.trim();
      return { id: `cat-legacy-${index}`, name, icon: 'Shirt', parentId: null, image: '', img: '' };
    }
    if (!category || typeof category !== 'object' || Array.isArray(category)) {
      throw new Error('კატეგორიების სიაში აღმოჩნდა არასწორი ჩანაწერი.');
    }
    const image = typeof category.image === 'string' ? category.image : (typeof category.img === 'string' ? category.img : '');
    return {
      ...category,
      id: String(category.id || `cat-legacy-${index}`).trim(),
      name: String(category.name || '').trim(),
      icon: String(category.icon || 'Shirt'),
      parentId: category.parentId ? String(category.parentId) : null,
      image,
      img: image
    };
  });

  const ids = new Set();
  const names = new Set();
  for (const category of normalized) {
    const normalizedName = category.name.toLocaleLowerCase();
    if (!category.id || category.id.length > 120 || ids.has(category.id)) {
      throw new Error('კატეგორიის ID ცარიელია ან დუბლირებულია.');
    }
    if (category.name.length < 2 || category.name.length > 60 || names.has(normalizedName)) {
      throw new Error('კატეგორიის სახელი უნდა იყოს 2-60 სიმბოლო და უნიკალური.');
    }
    ids.add(category.id);
    names.add(normalizedName);
  }

  // Labels are scoped to their parent; globally unique names remain product keys.
  const siblingLabels = new Set();
  for (const category of normalized) {
    if (Object.hasOwn(category,'displayName')) {
      if (!category.parentId || typeof category.displayName !== 'string' ||
        category.displayName.trim().length < 2 || category.displayName.trim().length > 60) {
        throw new Error('სუბკატეგორიის საჩვენებელი სახელი არასწორია.');
      }
      category.displayName=category.displayName.trim();
    }
    const labelKey=JSON.stringify([category.parentId||null,(category.displayName||category.name).toLocaleLowerCase()]);
    if(siblingLabels.has(labelKey))throw new Error('ერთ ჯგუფში სუბკატეგორიის დასახელება უნდა იყოს უნიკალური.');
    siblingLabels.add(labelKey);
  }

  const rootIds = new Set(normalized.filter(category => !category.parentId).map(category => category.id));
  for (const category of normalized) {
    if (category.parentId && (!rootIds.has(category.parentId) || category.parentId === category.id)) {
      throw new Error(`„${category.name}“ კატეგორიის მთავარი კატეგორია არასწორია. შეასწორეთ იერარქია და ხელახლა სცადეთ.`);
    }
  }

  const categoryNames = new Set(normalized.map(category => category.name));
  const missingProductCategories = [...new Set(
    (Array.isArray(catalogProducts) ? catalogProducts : [])
      .map(product => String(product?.category || '').trim())
      .filter(name => name && !categoryNames.has(name))
  )];
  if (missingProductCategories.length) {
    throw new Error(`არსებობს პროდუქტები, რომელთა კატეგორია აღარ არსებობს: ${missingProductCategories.slice(0, 5).join(', ')}. ჯერ გადაიტანეთ ეს პროდუქტები არსებულ კატეგორიებში.`);
  }

  return normalized;
};

const DEFAULT_SITE_SETTINGS = {
  storeName: 'GEOSTORE',
  topBarText: 'GEOSTORE — ტანსაცმელი, ფეხსაცმელი და აქსესუარები',
  heroTitle: 'შენი სტილი. შენი არჩევანი.',
  heroSubtitle: 'აღმოაჩინე ტანსაცმლის, ფეხსაცმლისა და აქსესუარების შერჩეული კოლექცია.'
};

const validateStorefrontSiteSettings = (rawSettings) => {
  if (!rawSettings || typeof rawSettings !== 'object' || Array.isArray(rawSettings)) {
    throw new Error('საიტის პარამეტრების ფორმატი არასწორია.');
  }
  const settings = { ...DEFAULT_SITE_SETTINGS, ...rawSettings };
  if (Object.hasOwn(rawSettings, 'characterStudio')) settings.characterStudio = normalizeCharacterSettings(rawSettings.characterStudio);
  if (Object.hasOwn(rawSettings, 'shoppingMode')) settings.shoppingMode = normalizeShoppingModeSettings(rawSettings.shoppingMode);
  if (Object.hasOwn(rawSettings, 'nexusStudio')) settings.nexusStudio = normalizeNexusSettings(rawSettings.nexusStudio);
  const limits = { storeName: 60, topBarText: 160, heroTitle: 120, heroSubtitle: 240 };
  for (const [key, maxLength] of Object.entries(limits)) {
    if (typeof settings[key] !== 'string') settings[key] = String(settings[key] ?? '');
    settings[key] = settings[key].trim();
    if (settings[key].length > maxLength) {
      throw new Error(`საიტის პარამეტრი „${key}“ მაქსიმუმ ${maxLength} სიმბოლო უნდა იყოს.`);
    }
  }
  if (settings.storeName.length < 2) throw new Error('მაღაზიის დასახელება მინიმუმ 2 სიმბოლო უნდა იყოს.');
  return settings;
};

const validateStorefrontBannerSnapshot = (rawBanners) => {
  if (!Array.isArray(rawBanners) || rawBanners.length > 20) {
    throw new Error('ბანერების სია არასწორია ან 20 ბანერზე მეტია.');
  }
  const ids = new Set();
  return rawBanners.map((raw, index) => {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
      throw new Error('ბანერების სიაში აღმოჩნდა არასწორი ჩანაწერი.');
    }
    const banner = { ...raw };
    banner.id = String(banner.id || '').trim();
    banner.title = String(banner.title || '').trim();
    banner.subtitle = String(banner.subtitle || '').trim();
    banner.image = String(banner.image || '').trim();
    banner.link = String(banner.link || '').trim();
    if (!banner.id || banner.id.length > 120 || ids.has(banner.id)) {
      throw new Error('ბანერის ID ცარიელია ან დუბლირებულია.');
    }
    ids.add(banner.id);
    if (!banner.title || banner.title.length > 120 || banner.subtitle.length > 240) {
      throw new Error(`ბანერი №${index + 1}: სათაური სავალდებულოა (მაქს. 120), აღწერა კი მაქს. 240 სიმბოლო.`);
    }
    if (banner.link) {
      try {
        const url = new URL(banner.link);
        if (!['https:', 'http:'].includes(url.protocol)) throw new Error('Invalid protocol');
      } catch {
        throw new Error(`ბანერი „${banner.title}“ შეიცავს არასწორ ბმულს.`);
      }
    }
    return banner;
  });
};

const DEFAULT_VENDORS = [
  { id: 'v1', name: 'GEOSTORE ოფიციალური', commission: 0, status: 'აქტიური' },
  { id: 'v2', name: 'TechHub Georgia', commission: 10, status: 'აქტიური' }
];

// Do not seed a demo product into the live storefront. Catalogue items
// must come from Supabase so displayed price and stock match server checkout.
const DEFAULT_PRODUCTS = [];

// Never invent a live coupon. Active coupons are loaded from Supabase.
const DEFAULT_COUPONS = [];

// Supabase Auth მომხმარებლის ფორმატის შენარჩუნება,
// რათა არსებული Header და პროფილის კომპონენტები იმუშაოს.
const normalizeAuthUser = (user) => {
  if (!user) return null;

  return {
    id: user.id,
    email: user.email || '',
    name: user.user_metadata?.name || '',
    phone: user.user_metadata?.phone || ''
  };
};

// ადმინისტრატორს ვამოწმებთ Supabase-ის სანდო app_metadata.role-ით
// და უცვლელი Auth user ID-ით — ელფოსტის ცვლილება/შეცდომა წვდომას აღარ არღვევს.
const isAuthorizedAdmin = isOwnerAdmin;

const normalizeOrderStatus = (status) => String(status || '').trim().toLowerCase();

const getOrderStatusClasses = (status) => {
  switch (normalizeOrderStatus(status)) {
    case 'ახალი': case 'new': case 'новый':
      return 'bg-blue-500/10 text-blue-300 border border-blue-500/40';
    case 'მუშავდება': case 'processing': case 'в обработке':
      return 'bg-amber-500/10 text-amber-300 border border-amber-500/40';
    case 'გაგზავნილი': case 'გზაშია': case 'shipped': case 'on the way': case 'отправлен': case 'в пути':
      return 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/40';
    case 'დასრულებული': case 'ჩაბარებულია': case 'delivered': case 'completed': case 'доставлен': case 'завершён':
      return 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/40';
    case 'გაუქმებული': case 'cancelled': case 'canceled': case 'отменён':
      return 'bg-rose-500/10 text-rose-300 border border-rose-500/40';
    default:
      return 'bg-slate-500/10 text-slate-300 border border-slate-500/40';
  }
};

const localizeOrderStatus = (status, lang = 'ka') => {
  const key = normalizeOrderStatus(status);
  const labels = {
    'ახალი': ['ახალი', 'New', 'Новый'], new: ['ახალი', 'New', 'Новый'], 'новый': ['ახალი', 'New', 'Новый'],
    'მუშავდება': ['მუშავდება', 'Processing', 'В обработке'], processing: ['მუშავდება', 'Processing', 'В обработке'], 'в обработке': ['მუშავდება', 'Processing', 'В обработке'],
    'გაგზავნილი': ['გაგზავნილი', 'Shipped', 'Отправлен'], shipped: ['გაგზავნილი', 'Shipped', 'Отправлен'], 'გზაშია': ['გზაშია', 'On the way', 'В пути'], 'on the way': ['გზაშია', 'On the way', 'В пути'], 'в пути': ['გზაშია', 'On the way', 'В пути'], 'отправлен': ['გაგზავნილი', 'Shipped', 'Отправлен'],
    'დასრულებული': ['ჩაბარებულია', 'Delivered', 'Доставлен'], completed: ['ჩაბარებულია', 'Delivered', 'Доставлен'], 'ჩაბარებულია': ['ჩაბარებულია', 'Delivered', 'Доставлен'], delivered: ['ჩაბარებულია', 'Delivered', 'Доставлен'], 'доставлен': ['ჩაბარებულია', 'Delivered', 'Доставлен'], 'завершён': ['ჩაბარებულია', 'Delivered', 'Доставлен'],
    'გაუქმებული': ['გაუქმებული', 'Cancelled', 'Отменён'], cancelled: ['გაუქმებული', 'Cancelled', 'Отменён'], canceled: ['გაუქმებული', 'Cancelled', 'Отменён'], 'отменён': ['გაუქმებული', 'Cancelled', 'Отменён']
  };
  const languageIndex = lang === 'en' ? 1 : lang === 'ru' ? 2 : 0;
  return labels[key]?.[languageIndex] || status || labels.new[languageIndex];
};

export default function App() {
  const loadSafeStorage = (key, fallback) => {
    try {
      const item = localStorage.getItem(key);

      if (item !== null && item !== 'undefined' && item !== 'null') {
        return JSON.parse(item);
      }

      return fallback;
    } catch {
      try {
        localStorage.removeItem(key);
      } catch {
        // localStorage შეიძლება მიუწვდომელი იყოს.
      }

      return fallback;
    }
  };

  const [currentLang, setCurrLang] = useState(() => {
    try {
      return localStorage.getItem('geostore_lang') || 'ka';
    } catch {
      return 'ka';
    }
  });

  const t = translations[currentLang] || translations.ka;

  const [publishedCharacterSettings, setPublishedCharacterSettings] = useState(null);
  // Only the published configuration can enable the new storefront; drafts and local preferences cannot.
  const [publishedShoppingModeSettings, setPublishedShoppingModeSettings] = useState(() => normalizeShoppingModeSettings(null));
  const [publishedNexusSettings,setPublishedNexusSettings] = useState(()=>normalizeNexusSettings(null));
  const [shoppingModePreference, setShoppingModePreference] = useState(() => readShoppingMode());
  const effectiveShoppingMode = resolveShoppingMode(publishedShoppingModeSettings, shoppingModePreference);
  const shoppingDecorationsAllowed = allowsShoppingDecorations(effectiveShoppingMode);
  const changeShoppingMode = (mode) => {
    if (!publishedShoppingModeSettings.enabled || !isShoppingMode(mode)) return;
    setShoppingModePreference(mode);
    // Storage can fail without preventing the in-session choice.
    persistShoppingMode(mode);
  };
  useEffect(() => {
    const syncShoppingMode = event => {
      try {
        const mode = shoppingModeFromStorageEvent(event, window.localStorage);
        if (mode !== null) setShoppingModePreference(mode);
      } catch {
        // Unavailable browser storage must not reset the current in-session choice.
      }
    };
    window.addEventListener('storage', syncShoppingMode);
    return () => window.removeEventListener('storage', syncShoppingMode);
  }, []);
  const publishedCharacterGeneration=useRef(0);
  const [characterTestRequest,setCharacterTestRequest]=useState(null);
  // Recompute shell and portal visual tokens at both responsive breakpoints.
  // State only changes when the viewport class changes, not on every resize.
  const [storefrontViewport,setStorefrontViewport] = useState(()=>typeof window==='undefined'?'desktop':storefrontViewportForWidth(window.innerWidth));
  useEffect(()=>{
    const sync=()=>setStorefrontViewport(storefrontViewportForWidth(window.innerWidth));
    sync();
    window.addEventListener('resize',sync);
    return()=>window.removeEventListener('resize',sync);
  },[]);
  const [characterMobile, setCharacterMobile] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches);
  useEffect(() => {
    const media = window.matchMedia('(max-width: 767px)');
    const update = () => setCharacterMobile(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  const [siteSettings, setSiteSettings] = useState(() => {
    const saved = loadSafeStorage('geostore_site_settings', DEFAULT_SITE_SETTINGS);
    const settings = {
      ...DEFAULT_SITE_SETTINGS,
      ...(saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {})
    };
    // Replace only the exact legacy technology-marketplace defaults; preserve user edits.
    if (settings.topBarText === 'GEOSTORE - N1 ტექნიკის ონლაინ მარკეტფლეისი') {
      settings.topBarText = DEFAULT_SITE_SETTINGS.topBarText;
    }
    if (/მრავალვენდერიანი|მარკეტფლეისი|ტექნიკის/i.test(settings.heroTitle || '')) {
      settings.heroTitle = DEFAULT_SITE_SETTINGS.heroTitle;
    }
    if (/მომწოდებლ|ბრენდები და მომწოდებლ|ტექნიკის/i.test(settings.heroSubtitle || '')) {
      settings.heroSubtitle = DEFAULT_SITE_SETTINGS.heroSubtitle;
    }
    return settings;
  });

  const [deliveryFees, setDeliveryFees] = useState(() =>
    loadSafeStorage('geostore_delivery_fees', {
      tbilisi: 0,
      bigCities: 10,
      other: 15
    })
  );

  const [selectedRegion, setSelectedRegion] = useState('tbilisi');

  const [categories, setCategoriesList] = useState(() =>
    loadSafeStorage('geostore_cats', DEFAULT_CATEGORIES)
  );

  const [vendorsList, setVendorsList] = useState(() =>
    loadSafeStorage('geostore_vendors', DEFAULT_VENDORS)
  );

  const [products, setProducts] = useState(() =>
    loadSafeStorage('geostore_products', DEFAULT_PRODUCTS)
  );

  const [coupons, setCoupons] = useState(() =>
    loadSafeStorage('geostore_coupons', DEFAULT_COUPONS).filter((coupon) =>
      !(coupon?.id === 'c1' &&
        String(coupon?.code || '').trim().toUpperCase() === 'GEOSTORE2026' &&
        Number(coupon?.discountPercent) === 10)
  ));

  const [bannersList, setBannersList] = useState(() =>
    loadSafeStorage('geostore_banners', [])
  );

  // Notifications are server-owned and scoped to the authenticated account.
  const [notifications, setNotifications] = useState([]);
  const [notificationsLoading, setNotificationsLoading] = useState(false);
  const [notificationsError, setNotificationsError] = useState('');

  const [activeTab, setActiveTab] = useState('store');
  const [chromaDealsAvailable,setChromaDealsAvailable]=useState(false);

  // ეს URL პარამეტრი მხოლოდ ძველი ინტერფეისის გადართვას აკეთებს.
  // ის არ არის უსაფრთხო ადმინისტრატორის ავტორიზაცია.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    if (params.get('admin') === 'secret') {
      setActiveTab('admin');
    } else {
      setActiveTab((current) =>
        current === 'admin' ? 'store' : current
      );
    }
  }, []);

  const [selectedVendorFilter] = useState('ყველა');
  const [selectedCategory, setSelectedCategory] = useState('ყველა');
  const [searchQuery, setSearchQuery] = useState('');
  const [requestedSavedProductId, setRequestedSavedProductId] = useState(null);
  const [catalogueRoute,setCatalogueRoute]=useState(()=>catalogueRouteFromLocation(window.location));
  const [catalogueVerifiedEpoch,setCatalogueVerifiedEpoch]=useState(-1);
  const catalogueRouteRef=useRef(catalogueRoute);
  catalogueRouteRef.current=catalogueRoute;
  const navigateCatalogue=(path,{replace=false}={})=>{
    const target=catalogueNavigationTarget(window.location,path);
    if(!target)return false;
    if(window.location.pathname===path)return true;
    window.history[replace?'replaceState':'pushState'](window.history.state,'',target);
    const next=catalogueRouteFromLocation(window.location);
    catalogueRouteRef.current=next;setCatalogueRoute(next);
    return true;
  };
  useEffect(()=>{
    const onPop=()=>{
      const next=catalogueRouteFromLocation(window.location);
      catalogueRouteRef.current=next;setCatalogueRoute(next);
      if(next){setActiveTab('store');setSearchQuery('');}
    };
    window.addEventListener('popstate',onPop);
    return()=>window.removeEventListener('popstate',onPop);
  },[]);
  useEffect(()=>{
    if(activeTab!=='store'&&catalogueRouteRef.current?.kind!=='home'&&catalogueRouteRef.current){
      navigateCatalogue('/',{replace:true});
    }
  },[activeTab]);
  const selectHeaderCategory=name=>{
    setSelectedCategory(name);
    navigateCatalogue(categoryPath(name)||'/');
  };

  const [cart, setCart] = useState(() =>
    sanitizeCartSnapshot(loadSafeStorage('geostore_cart:guest', loadSafeStorage('geostore_cart', [])))
  );

  const cartRef = useRef(cart);
  const activeCartOwnerRef = useRef({ initialized: false, userId: null });
  const checkoutOwnerEpochRef = useRef(0);
  useEffect(() => {
    cartRef.current = cart;
  }, [cart]);

  const [wishlist, setWishlistState] = useState(() =>
    sanitizeProductCollection(loadSafeStorage('geostore_wishlist:guest', loadSafeStorage('geostore_wishlist', [])), 100)
  );
  const wishlistRef = useRef(wishlist);
  const setWishlist = (nextValue) => {
    const nextItems = sanitizeProductCollection(
      typeof nextValue === 'function' ? nextValue(wishlistRef.current) : nextValue,
      100
    );
    wishlistRef.current = nextItems;
    setWishlistState(nextItems);
  };

  const [comparisonList, setComparisonListState] = useState(() =>
    sanitizeProductCollection(loadSafeStorage('geostore_comparison:guest', loadSafeStorage('geostore_comparison', [])), 4)
  );
  const comparisonListRef = useRef(comparisonList);
  const setComparisonList = (nextValue) => {
    const nextItems = sanitizeProductCollection(
      typeof nextValue === 'function' ? nextValue(comparisonListRef.current) : nextValue,
      4
    );
    comparisonListRef.current = nextItems;
    setComparisonListState(nextItems);
  };

  const [promoInput, setPromoInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);

  // მომხმარებლების ძველი ადგილობრივი სია შენარჩუნებულია
  // ადმინისტრაციული კომპონენტის თავსებადობისთვის.
  // ის აღარ გამოიყენება მომხმარებლის შესვლის ან რეგისტრაციისთვის.
  const [usersList, setUsersList] = useState(() =>
    loadSafeStorage('geostore_users_list', [])
  );

  // მომხმარებლის მდგომარეობა ახლა Supabase Auth-ის სესიიდან მოდის.
  const [currentUser, setCurrentUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const wishlistSyncScopeRef=useRef({ownerId:null,epoch:0,authLoading:true});
  const suspendWishlistSync=()=>{const old=wishlistSyncScopeRef.current;wishlistSyncScopeRef.current={ownerId:null,epoch:old.epoch+1,authLoading:true};};
  React.useLayoutEffect(()=>{
    const owner=activeCartOwnerRef.current;
    const old=wishlistSyncScopeRef.current;
    const id=!authLoading&&owner.initialized&&owner.userId===currentUser?.id?currentUser?.id:null;
    wishlistSyncScopeRef.current={ownerId:id||null,epoch:old.epoch,authLoading:!id};
    return suspendWishlistSync;
  },[currentUser?.id,authLoading]);
  const mfaScopeRef = useRef({ownerId:null,epoch:0,authLoading:true,adminEligible:false});
  const [mfaEntry,setMfaEntry] = useState(null);
  const coordinatedAuth = (method,...args) => ADMIN_MFA_ROLLOUT_ENABLED
    ? runAdminAuthExclusive(() => supabase.auth[method](...args))
    : supabase.auth[method](...args);
  const mfaTransport = useMemo(() => createAdminMfaTransport({
    enabled:ADMIN_MFA_ROLLOUT_ENABLED,client:supabase,
    getContext:()=>mfaScopeRef.current,runAuthExclusive:runAdminAuthExclusive
  }),[]);
  const backupMfa = useMemo(() => createAdminBackupMfa({
    enabled:ADMIN_MFA_ROLLOUT_ENABLED,client:supabase,getContext:()=>mfaScopeRef.current,runAuthExclusive:runAdminAuthExclusive
  }),[]);
  const mfaResolve = useMemo(() => createAdminMfaAccessResolver({
    enabled:ADMIN_MFA_ROLLOUT_ENABLED,client:supabase,
    getContext:()=>mfaScopeRef.current,runAuthExclusive:runAdminAuthExclusive
  }),[]);
  const invalidateMfaScope = (userId,event) => {
    if (!ADMIN_MFA_ROLLOUT_ENABLED) return;
    mfaTransport.forgetEnrollment();
    backupMfa.forget();
    mfaScopeRef.current=advanceMfaScope(mfaScopeRef.current,userId,event);
    setMfaEntry(null);
  };

  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');

  const [authForm, setAuthForm] = useState({
    name: '',
    phone: '',
    email: '',
    password: ''
  });

  // Admin access is resolved from the fixed owner identity or the server-side
  // get_my_admin_access RPC. Browser storage and editable user metadata never grant access.
  const [adminLoggedIn, setAdminLoggedIn] = useState(false);
  const [adminAccess, setAdminAccess] = useState(EMPTY_ADMIN_ACCESS);
  const hasAdminPermission = (permission) => hasServerAdminPermission(adminAccess, permission);
  const hasOrdersAccess = hasAdminPermission('orders');
  const hasSettingsAccess = hasAdminPermission('settings');
  const resolveAdminAccess = async (user) => {
    if (!user?.id) return EMPTY_ADMIN_ACCESS;
    if (ADMIN_MFA_ROLLOUT_ENABLED) {
      const scope=mfaScopeRef.current;
      if(scope.ownerId!==user.id||scope.recovery===true) return EMPTY_ADMIN_ACCESS;
      const resolved=await mfaResolve();
      const now=mfaScopeRef.current;
      if(!isMfaScopeCurrent(scope,now)) return EMPTY_ADMIN_ACCESS;
      mfaScopeRef.current={...now,adminEligible:resolved.eligible===true};
      setMfaEntry(resolved.eligible&&resolved.status!=='authorized'?{ownerId:scope.ownerId,epoch:scope.epoch}:null);
      return resolved.status==='authorized'?resolved.access:EMPTY_ADMIN_ACCESS;
    }
    if (isAuthorizedAdmin(user)) return OWNER_ADMIN_ACCESS;
    try {
      const { data, error } = await supabase.rpc('get_my_admin_access');
      if (error) throw error;
      return normalizeAdminAccess(data, user);
    } catch (error) {
      // A missing/unavailable permission RPC fails closed; customer storefront
      // access remains available and no browser-side role is trusted.
      console.warn('Server-side admin access lookup failed:', error);
      return EMPTY_ADMIN_ACCESS;
    }
  };

  // Serialize catalogue refreshes and discard results from a previous access set.
  const productsFetchLock = useRef(false);
  const flashMetadataProductsRef = useRef(products);
  flashMetadataProductsRef.current = products;
  const flashMetadataVerifiedRef = useRef(catalogueVerifiedEpoch);
  flashMetadataVerifiedRef.current = catalogueVerifiedEpoch;
  const productsFetchQueued = useRef(false);
  const productsAccessEpoch = useRef(0);
  const adminAccessRef = useRef(adminAccess);
  if (adminAccessRef.current !== adminAccess) {
    adminAccessRef.current = adminAccess;
    productsAccessEpoch.current += 1;
  }
  const [storefrontDraftBusy, setStorefrontDraftBusy] = useState(false);
  const [storefrontPublishBusy, setStorefrontPublishBusy] = useState(false);
  const storefrontSaveLock = useRef(false);
  const storefrontPublishLock = useRef(false);
  const storefrontDraftUpdatedAtRef = useRef(null);
  const storefrontDraftBaselineRef = useRef(null);
  const storefrontVerifiedPublishRevisionRef = useRef(null);
  const storefrontDraftLocalDirtyRef = useRef(false);
  const storefrontRemoteConflictRef = useRef('');
  const [storefrontRemoteConflict, setStorefrontRemoteConflict] = useState(false);
  // Read the latest rendered editor values after asynchronous network responses.
  const storefrontCurrentSnapshotRef = useRef(null);
  storefrontCurrentSnapshotRef.current = JSON.stringify({ categories, banners: bannersList, siteSettings });

  const [adminLoginForm, setAdminLoginForm] = useState({
    username: '',
    password: '',
    remember: false
  });

  const [adminError, setAdminError] = useState('');

  const [orders, setOrders] = useState([]);
  const [adminOrdersReady, setAdminOrdersReady] = useState(false);
  const [adminOrdersError, setAdminOrdersError] = useState('');
  const [adminOrdersVerifiedPrincipal, setAdminOrdersVerifiedPrincipal] = useState(null);
  const adminOrdersFetchLock = useRef(false);
  // Remember refreshes requested while a previous order snapshot is still loading.
  // Store the session version so a queued read cannot cross an admin logout/login boundary.
  const adminOrdersFetchQueuedVersion = useRef(null);
  const adminOrdersSessionActive = useRef(false);
  const adminOrdersSessionVersion = useRef(0);
  const [myOrders, setMyOrders] = useState([]);
  const [myOrdersLoading, setMyOrdersLoading] = useState(false);
  const [myOrdersError, setMyOrdersError] = useState('');
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isSubmittingOrder, setIsSubmittingOrder] = useState(false);
  const orderSubmitLock = useRef(false);
  const authSubmitLock = useRef(false);
  const [passkeyBusy,setPasskeyBusy]=useState(false);
  const [passkeyFeedback,setPasskeyFeedback]=useState('');
  const [passkeyRevision,setPasskeyRevision]=useState(0);
  const passkeyAvailable=customerPasskeyAvailable(typeof window==='undefined'?null:window,supabase.auth);
  useEffect(()=>{setPasskeyFeedback('');},[currentUser?.id]);
  const pendingCheckoutRef = useRef(null);
  const [checkoutError, setCheckoutError] = useState('');
  const [checkoutErrorField, setCheckoutErrorField] = useState(null);
  const [orderConfirmation, setOrderConfirmation] = useState(null);

  const [checkoutForm, setCheckoutForm] = useState({
    name: '',
    phone: '',
    email: '',
    address: ''
  });

  const [quickBuyProduct] = useState(null);

  const [isAiAssistantOpen, setIsAiAssistantOpen] = useState(false);
  const [isComparisonOpen, setIsComparisonOpen] = useState(false);
  const [isTrackerOpen, setIsTrackerOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [isWarrantyOpen, setIsWarrantyOpen] = useState(false);
  const [isImageSearchOpen, setIsImageSearchOpen] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);
  const supportHistoryOpen = supportOpen || isNotificationsOpen;
  const [isSubmittingSupport, setIsSubmittingSupport] = useState(false);
  const [supportSubmission, setSupportSubmission] = useState(null);
  const [orderRequestDraft, setOrderRequestDraft] = useState(null);
  const [supportRequestFilter, setSupportRequestFilter] = useState('all');
  useEffect(() => { if (!supportOpen) setSupportRequestFilter('all'); }, [supportOpen]);
  useEffect(() => { setSupportRequestFilter('all'); }, [currentUser?.id]);
  const activeOrderRequestDraft = orderRequestDraft?.ownerId === currentUser?.id ? orderRequestDraft : null;
  useEffect(() => { setOrderRequestDraft(null); }, [currentUser?.id]);
  useEffect(() => { if (!supportOpen) setOrderRequestDraft(null); }, [supportOpen]);
  const [supportLookupTicketId, setSupportLookupTicketId] = useState('');
  const [supportLookupAccessToken, setSupportLookupAccessToken] = useState('');
  const [supportThreadMessages, setSupportThreadMessages] = useState([]);
  const [mySupportTickets, setMySupportTickets] = useState([]);
  const [mySupportTicketsLoading, setMySupportTicketsLoading] = useState(false);
  const [mySupportTicketsLoadingMore, setMySupportTicketsLoadingMore] = useState(false);
  const [mySupportTicketsHasMore, setMySupportTicketsHasMore] = useState(false);
  const [mySupportTicketsCursor, setMySupportTicketsCursor] = useState(null);
  const [mySupportTicketsError, setMySupportTicketsError] = useState('');
  const hasLoadedMoreSupportTicketsRef = useRef(false);
  const supportHistoryOwnerRef = useRef(null);
  const supportHistorySessionRef = useRef(0);
  const supportHistoryLoadMoreSessionRef = useRef(null);
  const [supportTicketStatus, setSupportTicketStatus] = useState(null);
  const [supportThreadLoaded, setSupportThreadLoaded] = useState(false);
  const supportThreadMessagesRef = useRef(null);
  const [supportThreadLoading, setSupportThreadLoading] = useState(false);
  const [supportThreadSending, setSupportThreadSending] = useState(false);
  const supportReplyInFlightRef = useRef(false);
  const supportReplyRequestRef = useRef(new Map());
  const supportThreadSessionRef = useRef(0);
  const beginSupportThreadSession = () => {
    supportThreadSessionRef.current += 1;
    supportReplyInFlightRef.current = false;
    setSupportThreadSending(false);
    setSupportThreadLoading(false);
    return supportThreadSessionRef.current;
  };
  useEffect(() => {
    supportThreadSessionRef.current += 1;
    supportReplyInFlightRef.current = false;
    setSupportThreadSending(false);
    setSupportThreadLoading(false);
  }, [currentUser?.id]);
  const supportCreateRequestRef = useRef(null);
  const supportCreateLockRef = useRef(null);
  const customerPrivateEpochRef = useRef(0);
  const markNotificationsLockRef = useRef(null);
  const clearSupportPrivateState = () => {
    customerPrivateEpochRef.current += 1;
    supportCreateRequestRef.current = null;
    supportCreateLockRef.current = null;
    markNotificationsLockRef.current = null;
    setIsSubmittingSupport(false);
    setSupportSubmission(null);
    setOrderRequestDraft(null);
    setSupportOpen(false);
    setSupportLookupTicketId('');
    setSupportLookupAccessToken('');
    setSupportThreadMessages([]);
    setSupportTicketStatus(null);
    setSupportThreadLoaded(false);
    setSupportThreadError('');
    beginSupportThreadSession();
    supportHistorySessionRef.current += 1;
    supportHistoryOwnerRef.current = null;
    setMySupportTickets([]);
  };
  const [supportThreadError, setSupportThreadError] = useState('');
  const [hasLoadedModals, setHasLoadedModals] = useState(false);
  const [hasLoadedAiAssistant, setHasLoadedAiAssistant] = useState(false);

  useEffect(() => {
    const historySessionId = ++supportHistorySessionRef.current;
    if (!supportHistoryOpen || !currentUser?.id) {
      supportHistoryLoadMoreSessionRef.current = null;
      supportHistoryOwnerRef.current = null;
      setMySupportTickets([]);
      setMySupportTicketsCursor(null);
      setMySupportTicketsHasMore(false);
      setMySupportTicketsLoading(false);
      setMySupportTicketsLoadingMore(false);
      setMySupportTicketsError('');
      hasLoadedMoreSupportTicketsRef.current = false;
      return () => {
        if (supportHistorySessionRef.current === historySessionId) {
          supportHistorySessionRef.current += 1;
          supportHistoryLoadMoreSessionRef.current = null;
        }
      };
    }
    const ownerId = String(currentUser.id);
    if (supportHistoryOwnerRef.current !== ownerId) {
      supportHistoryOwnerRef.current = ownerId;
      setMySupportTickets([]);
      setMySupportTicketsCursor(null);
      setMySupportTicketsHasMore(false);
      setMySupportTicketsLoadingMore(false);
      setMySupportTicketsError('');
      hasLoadedMoreSupportTicketsRef.current = false;
      supportHistoryLoadMoreSessionRef.current = null;
    }
    let active = true;
    let requestInFlight = false;
    const loadMySupportTickets = async () => {
      if (!active || historySessionId !== supportHistorySessionRef.current || requestInFlight || document.visibilityState !== 'visible') return;
      requestInFlight = true;
      setMySupportTicketsLoading(true);
      try {
        const page = await fetchMySupportTickets({
          supabaseUrl: SUPABASE_URL,
          headers: await getSupabaseHeaders({ authenticated: true })
        });
        if (active && historySessionId === supportHistorySessionRef.current && String(activeCartOwnerRef.current.userId ?? '') === ownerId) {
          if (page === null) {
            setMySupportTickets([]);
            setMySupportTicketsCursor(null);
            setMySupportTicketsHasMore(false);
            hasLoadedMoreSupportTicketsRef.current = false;
            setMySupportTicketsError(currentLang === 'en'
              ? 'Support history will appear after the support database update is installed.'
              : currentLang === 'ru'
                ? 'История обращений появится после установки обновления базы поддержки.'
                : 'მიმართვების ისტორია გამოჩნდება მხარდაჭერის მონაცემთა ბაზის განახლების შემდეგ.');
          } else {
            if (hasLoadedMoreSupportTicketsRef.current) {
              setMySupportTickets(previous => mergeSupportTicketPages(previous, page.rows));
            } else {
              setMySupportTickets(page.rows);
              setMySupportTicketsCursor(page.nextCursor);
              setMySupportTicketsHasMore(Boolean(page.nextCursor));
            }
            setMySupportTicketsError('');
          }
        }
      } catch (error) {
        if (active) {
          console.warn('Customer support ticket history unavailable:', error);
          setMySupportTicketsError(currentLang === 'en'
            ? 'Your account-linked support history is temporarily unavailable.'
            : currentLang === 'ru'
              ? 'История обращений аккаунта временно недоступна.'
              : 'ანგარიშთან დაკავშირებული მიმართვების ისტორია დროებით მიუწვდომელია.');
        }
      } finally {
        requestInFlight = false;
        if (active) setMySupportTicketsLoading(false);
      }
    };
    loadMySupportTickets();
    const interval = window.setInterval(loadMySupportTickets, 30000);
    const onVisibility = () => { if (document.visibilityState === 'visible') loadMySupportTickets(); };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      active = false;
      if (supportHistorySessionRef.current === historySessionId) {
        supportHistorySessionRef.current += 1;
        supportHistoryLoadMoreSessionRef.current = null;
      }
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [supportHistoryOpen, currentUser?.id, currentLang]);

  useEffect(() => {
    if (!supportOpen || !supportThreadLoaded) return undefined;
    const frame = window.requestAnimationFrame(() => {
      const container = supportThreadMessagesRef.current;
      if (container) {
        container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' });
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [supportOpen, supportThreadLoaded, supportThreadMessages]);

  useEffect(() => {
    if (!supportOpen || !supportThreadLoaded || supportThreadSending) return undefined;

    const ticketId = String(supportLookupTicketId || '').trim();
    const accessToken = String(supportLookupAccessToken || '').trim();
    if (!/^t-[a-f0-9]{32}$/i.test(ticketId) || (!/^[a-f0-9]{64}$/i.test(accessToken) && !currentUser?.id)) {
      return undefined;
    }

    let active = true;
    let requestInFlight = false;
    let refreshRequested = false;
    const refreshSupportThread = async () => {
      if (!active || document.visibilityState !== 'visible') return;
      if (requestInFlight) {
        // Coalesce overlapping poll/visibility refreshes into one follow-up read.
        refreshRequested = true;
        return;
      }
      requestInFlight = true;
      try {
        const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/get_support_ticket_messages`, {
          method: 'POST',
          headers: await getSupabaseHeaders({ authenticated: true }),
          body: JSON.stringify({ p_ticket_id: ticketId, p_access_token: accessToken })
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const rows = await response.json();
        if (!Array.isArray(rows)) throw new Error('Invalid support conversation response');
        const statusSnapshot = await fetchSupportTicketStatus({
          supabaseUrl: SUPABASE_URL,
          headers: await getSupabaseHeaders({ authenticated: true }),
          ticketId,
          accessToken
        }).catch(error => {
          console.warn('Support ticket status refresh failed:', error);
          return null;
        });
        if (active) {
          const uniqueRows = [...new Map(rows.filter(row => row?.id != null).map(row => [String(row.id), row])).values()];
          uniqueRows.sort((a, b) => {
            const aTime = Date.parse(a.created_at || '') || 0;
            const bTime = Date.parse(b.created_at || '') || 0;
            return aTime - bTime || String(a.id).localeCompare(String(b.id));
          });
          setSupportThreadMessages(uniqueRows);
          try {
            await markCustomerSupportMessagesRead(ticketId, accessToken);
          } catch (readReceiptError) {
            // Read receipts must never hide or interrupt an otherwise valid conversation.
            console.warn('Support read receipt update failed:', readReceiptError);
          }
          setSupportTicketStatus(statusSnapshot);
        }
      } catch (error) {
        // Keep the last successfully loaded conversation visible during a
        // temporary network failure; the next poll will retry automatically.
        if (active) console.error('Support conversation refresh failed:', error);
      } finally {
        requestInFlight = false;
        if (active && refreshRequested && document.visibilityState === 'visible') {
          refreshRequested = false;
          void refreshSupportThread();
        } else if (!active) {
          refreshRequested = false;
        }
      }
    };

    const refreshWhenVisible = () => {
      if (document.visibilityState === 'visible') void refreshSupportThread();
    };

    // Poll the protected conversation RPC; refresh immediately when the tab returns.
    void refreshSupportThread();
    const interval = window.setInterval(() => void refreshSupportThread(), 15000);
    document.addEventListener('visibilitychange', refreshWhenVisible);

    return () => {
      active = false;
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', refreshWhenVisible);
    };
  }, [supportOpen, supportThreadLoaded, supportThreadSending, supportLookupTicketId, supportLookupAccessToken, currentUser?.id]);

  useEffect(() => {
    if (!hasSettingsAccess) return undefined;
    let active = true;
    const snapshotBeforeLoad = storefrontCurrentSnapshotRef.current;
    const loadStorefrontDraft = async () => {
      try {
        const response = await fetch(
          `${SUPABASE_URL}/rest/v1/storefront_config?config_key=eq.storefront&select=draft_config,draft_updated_at`,
          { headers: await getSupabaseHeaders({ authenticated: true }) }
        );
        if (!response.ok) throw new Error(await response.text());
        const rows = await response.json();
        const draft = rows?.[0]?.draft_config;
        // A late initial response must not erase edits made while the request was pending.
        if (!active || storefrontCurrentSnapshotRef.current !== snapshotBeforeLoad ||
            storefrontSaveLock.current || storefrontPublishLock.current ||
            !draft || typeof draft !== 'object' || Array.isArray(draft)) return;
        storefrontDraftUpdatedAtRef.current = typeof rows?.[0]?.draft_updated_at === 'string' ? rows[0].draft_updated_at : null;
        const sharedSnapshot = {
          categories: Array.isArray(draft.categories) ? draft.categories : categories,
          banners: Array.isArray(draft.banners) ? draft.banners : bannersList,
          siteSettings: draft.siteSettings && typeof draft.siteSettings === 'object' && !Array.isArray(draft.siteSettings) ? draft.siteSettings : siteSettings
        };
        storefrontDraftBaselineRef.current = JSON.stringify(sharedSnapshot);
        storefrontDraftLocalDirtyRef.current = false;
        storefrontRemoteConflictRef.current = '';
        setStorefrontRemoteConflict(false);
        setCategoriesList(sharedSnapshot.categories);
        setBannersList(sharedSnapshot.banners);
        setSiteSettings(sharedSnapshot.siteSettings);
      } catch (error) {
        console.error('Storefront draft load error:', error);
      }
    };
    loadStorefrontDraft();
    return () => { active = false; };
  }, [hasSettingsAccess]);

  useEffect(() => {
    if (!hasSettingsAccess || !storefrontDraftBaselineRef.current) return;
    const currentSnapshot = JSON.stringify({ categories, banners: bannersList, siteSettings });
    storefrontDraftLocalDirtyRef.current = currentSnapshot !== storefrontDraftBaselineRef.current;
  }, [hasSettingsAccess, categories, bannersList, siteSettings]);

  useEffect(() => {
    if (!hasSettingsAccess) return undefined;
    let active = true;
    let inFlight = false;
    const refreshSharedStorefrontDraft = async () => {
      if (!active || document.visibilityState !== 'visible' || inFlight ||
          storefrontSaveLock.current || storefrontPublishLock.current ||
          !storefrontDraftBaselineRef.current) return;
      inFlight = true;
      try {
        const response = await fetch(
          `${SUPABASE_URL}/rest/v1/storefront_config?config_key=eq.storefront&select=draft_config,draft_updated_at`,
          { headers: await getSupabaseHeaders({ authenticated: true }) }
        );
        if (!response.ok) throw new Error(await response.text());
        const rows = await response.json();
        const row = rows?.[0];
        const remoteUpdatedAt = typeof row?.draft_updated_at === 'string' ? row.draft_updated_at : null;
        if (!row?.draft_config || typeof row.draft_config !== 'object' || Array.isArray(row.draft_config) ||
            !remoteUpdatedAt || remoteUpdatedAt === storefrontDraftUpdatedAtRef.current) return;
        // Warn about a newer remote draft without overwriting unsaved local edits.
        // De-duplicate warnings for the same remote revision.
        const latestSnapshot = storefrontCurrentSnapshotRef.current;
        if (storefrontDraftLocalDirtyRef.current || latestSnapshot !== storefrontDraftBaselineRef.current) {
          if (active && storefrontRemoteConflictRef.current !== remoteUpdatedAt) {
            storefrontRemoteConflictRef.current = remoteUpdatedAt;
            setStorefrontRemoteConflict(true);
          }
          return;
        }
        if (!active || storefrontDraftLocalDirtyRef.current || latestSnapshot !== storefrontDraftBaselineRef.current ||
            storefrontSaveLock.current || storefrontPublishLock.current) return;
        const draft = row.draft_config;
        const nextSnapshot = {
          categories: Array.isArray(draft.categories) ? draft.categories : categories,
          banners: Array.isArray(draft.banners) ? draft.banners : bannersList,
          siteSettings: draft.siteSettings && typeof draft.siteSettings === 'object' && !Array.isArray(draft.siteSettings) ? draft.siteSettings : siteSettings
        };
        storefrontDraftUpdatedAtRef.current = remoteUpdatedAt;
        storefrontDraftBaselineRef.current = JSON.stringify(nextSnapshot);
        storefrontDraftLocalDirtyRef.current = false;
        storefrontRemoteConflictRef.current = '';
        setStorefrontRemoteConflict(false);
        setCategoriesList(nextSnapshot.categories);
        setBannersList(nextSnapshot.banners);
        setSiteSettings(nextSnapshot.siteSettings);
      } catch (error) {
        console.warn('Shared storefront draft refresh failed:', error);
      } finally {
        inFlight = false;
      }
    };
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') void refreshSharedStorefrontDraft();
    };
    window.addEventListener('focus', refreshSharedStorefrontDraft);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    const interval = window.setInterval(() => void refreshSharedStorefrontDraft(), 30000);
    return () => {
      active = false;
      window.clearInterval(interval);
      window.removeEventListener('focus', refreshSharedStorefrontDraft);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [hasSettingsAccess, categories, bannersList, siteSettings]);

  useEffect(() => {
    let active=true,loading=false,lastAppliedPublicSnapshot=null;
    // All visitors, including authenticated staff browsing the shop, read the published config.
    // Staff editor state is never replaced by public configuration.
    const loadPublishedStorefront = async () => {
      if(!active||loading)return;
      loading=true;
      const generation=publishedCharacterGeneration.current;
      try {
        const response=await fetch(
          `${SUPABASE_URL}/rest/v1/storefront_config?config_key=eq.storefront&select=published_config,is_published`,
          {headers:await getSupabaseHeaders(),cache:'no-store'}
        );
        if(!response.ok)return;
        const rows=await response.json();
        if(!active||generation!==publishedCharacterGeneration.current)return;
        const config=rows?.[0]?.is_published?rows[0].published_config:null;
        if(!config||typeof config!=='object'||Array.isArray(config)){
          setPublishedCharacterSettings(normalizeCharacterSettings(null));
          setPublishedNexusSettings(previous=>JSON.stringify(previous)===JSON.stringify(normalizeNexusSettings(null))?previous:normalizeNexusSettings(null));
          setPublishedShoppingModeSettings(previous => previous.enabled ? normalizeShoppingModeSettings(null) : previous);
          return;
        }
        const nextNexus=normalizeNexusSettings(config.siteSettings?.nexusStudio);
        setPublishedNexusSettings(previous=>JSON.stringify(previous)===JSON.stringify(nextNexus)?previous:nextNexus);
        const nextShoppingMode = normalizeShoppingModeSettings(config.siteSettings?.shoppingMode);
        setPublishedShoppingModeSettings(previous => previous.enabled === nextShoppingMode.enabled ? previous : nextShoppingMode);
        const next=normalizeCharacterSettings(config.siteSettings?.characterStudio);
        setPublishedCharacterSettings(previous=>JSON.stringify(previous)===JSON.stringify(next)?previous:next);
        if(!hasSettingsAccess){
          // Reapply a changed published snapshot on focus/poll, never an admin draft.
          const nextPublicSnapshot=JSON.stringify(config);
          if(nextPublicSnapshot!==lastAppliedPublicSnapshot){
            lastAppliedPublicSnapshot=nextPublicSnapshot;
            if(Array.isArray(config.categories))setCategoriesList(config.categories);
            if(Array.isArray(config.banners))setBannersList(config.banners);
            if(config.siteSettings&&typeof config.siteSettings==='object'&&!Array.isArray(config.siteSettings))setSiteSettings(config.siteSettings);
          }
        }
      }catch(error){console.error('Published storefront config load error:',error);}
      finally{loading=false;}
    };
    const refresh=()=>{if(document.visibilityState==='visible')void loadPublishedStorefront();};
    void loadPublishedStorefront();
    const interval=window.setInterval(refresh,30000);
    window.addEventListener('focus',refresh);
    document.addEventListener('visibilitychange',refresh);
    return()=>{active=false;window.clearInterval(interval);window.removeEventListener('focus',refresh);document.removeEventListener('visibilitychange',refresh);};
  },[hasSettingsAccess]);

  useEffect(() => {
    if (isCheckoutOpen || orderConfirmation || isAuthOpen || isTermsOpen || isWarrantyOpen || isTrackerOpen || isNotificationsOpen) {
      setHasLoadedModals(true);
    }
  }, [isCheckoutOpen, orderConfirmation, isAuthOpen, isTermsOpen, isWarrantyOpen, isTrackerOpen, isNotificationsOpen]);

  useEffect(() => {
    if (isAiAssistantOpen) setHasLoadedAiAssistant(true);
  }, [isAiAssistantOpen]);

  const deferredPromptRef = useRef(null);
  const installBusyRef = useRef(false);
  const [appInstalled,setAppInstalled]=useState(()=>isStandaloneApp(window));
  const [showInstallModal, setShowInstallModal] = useState(false);
  const installPlatform=getInstallPlatform(window.navigator);

  // Supabase Auth: სესიის აღდგენა და ცვლილებების მოსმენა.
  useEffect(() => {
    let mounted = true;
    let authEventVersion = 0;
    const deferredAuth=createDeferredAuthResolution();

    // ძველი localStorage მომხმარებლის მონაცემი აღარ გამოიყენება.
    try {
      localStorage.removeItem('geostore_current_user');
    } catch {
      // არაფერია გასაკეთებელი.
    }

    // Customer contact data and order confirmations must never survive
    // an account switch, including during initial session restoration.
    const clearPrivateCheckout = () => {
      checkoutOwnerEpochRef.current += 1;
      setIsCheckoutOpen(false);
      setCheckoutForm({ name: '', phone: '', email: '', address: '' });
      setCheckoutError('');
      setCheckoutErrorField(null);
      setOrderConfirmation(null);
      pendingCheckoutRef.current = null;
      try { window.sessionStorage.removeItem('geostore.pendingCheckout'); } catch {}
    };

    const activateCartOwner = (userId) => {
      const nextOwnerId = userId || null;
      const activeOwner = activeCartOwnerRef.current;
      if (activeOwner.initialized && String(activeOwner.userId ?? '') === String(nextOwnerId ?? '')) return;
      if (String(activeOwner.userId ?? '') !== String(nextOwnerId ?? '')) {
        clearPrivateCheckout();
        clearSupportPrivateState();
      }
      try {
        const switched = switchCartStorageOwner({
          storage: window.localStorage,
          previousOwnerId: activeOwner.userId,
          nextOwnerId,
          currentCart: cartRef.current,
          isInitial: !activeOwner.initialized
        });
        cartRef.current = switched.cart;
        setCart(switched.cart);

        const switchedWishlist = switchUserScopedCollectionOwner({
          storage: window.localStorage, baseKey: 'geostore_wishlist',
          previousOwnerId: activeOwner.userId, nextOwnerId,
          currentItems: wishlistRef.current, isInitial: !activeOwner.initialized, maxItems: 100
        });
        wishlistRef.current = switchedWishlist.items;
        setWishlist(switchedWishlist.items);

        const switchedComparison = switchUserScopedCollectionOwner({
          storage: window.localStorage, baseKey: 'geostore_comparison',
          previousOwnerId: activeOwner.userId, nextOwnerId,
          currentItems: comparisonListRef.current, isInitial: !activeOwner.initialized, maxItems: 4
        });
        comparisonListRef.current = switchedComparison.items;
        setComparisonList(switchedComparison.items);

        // Personal checkout details must not carry over to another account.
        if (activeOwner.initialized && String(activeOwner.userId ?? '') !== String(nextOwnerId ?? '')) {
          // Customer-private data must disappear immediately on account changes,
          // before the next profile/notification requests finish loading.
          setMyOrders([]);
          setMyOrdersError('');
          setMyOrdersLoading(false);
          setNotifications([]);
          setNotificationsError('');
          setNotificationsLoading(false);
          setIsNotificationsOpen(false);
          setAppliedCoupon(null);
          setPromoInput('');
        }
        activeCartOwnerRef.current = { initialized: true, userId: nextOwnerId };
      } catch (error) {
        // Storage failures must not leave private checkout details visible.
        clearPrivateCheckout();
        clearSupportPrivateState();
        // Fail closed: never persist the outgoing owner's cart under a new account.
        console.error('Cart owner switch failed:', error);
        cartRef.current = [];
        setCart([]);
        wishlistRef.current = [];
        setWishlist([]);
        comparisonListRef.current = [];
        setComparisonList([]);
        setMyOrders([]);
        setMyOrdersError('');
        setMyOrdersLoading(false);
        setNotifications([]);
        setNotificationsError('');
        setNotificationsLoading(false);
        setIsNotificationsOpen(false);
        activeCartOwnerRef.current = { initialized: false, userId: null };
      }
    };

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (!mounted) return;
      authEventVersion += 1;
      suspendWishlistSync();

      if (event === 'PASSWORD_RECOVERY') {
        setAuthForm((current) => ({ ...current, email: session?.user?.email || current.email, password: '' }));
        setAuthMode('reset-password');
        setIsAuthOpen(true);
      }

      const eventVersion = authEventVersion;
      const authUser = session?.user || null;
      invalidateMfaScope(authUser?.id,event);
      activateCartOwner(authUser?.id || null);
      setCurrentUser(normalizeAuthUser(authUser));
      setAdminAccess(EMPTY_ADMIN_ACCESS);
      setAdminLoggedIn(false);
      setAuthLoading(Boolean(authUser));

      deferredAuth.cancel();
      if (!authUser) {
        setActiveTab((current) => current === 'admin' ? 'store' : current);
        setAuthLoading(false);
        return;
      }

      // Supabase auth callbacks stay synchronous; resolve the database permission
      // after the callback returns, and discard stale results after account switches.
      deferredAuth.schedule(async()=>{
      if(!mounted||eventVersion!==authEventVersion)return;
      await Promise.resolve().then(() => resolveAdminAccess(authUser)).then((access) => {
        if (!mounted || eventVersion !== authEventVersion) return;
        const authorized = hasAnyAdminAccess(access);
        setAdminAccess(access);
        setAdminLoggedIn(authorized);
        setActiveTab((current) =>
          authorized ? 'admin' : current === 'admin' ? 'store' : current
        );
        setAuthLoading(false);
      }).catch((error) => {
        if (!mounted || eventVersion !== authEventVersion) return;
        console.error('Admin access resolution failed:', error);
        setAdminAccess(EMPTY_ADMIN_ACCESS);
        setAdminLoggedIn(false);
        setActiveTab((current) => current === 'admin' ? 'store' : current);
        setAuthLoading(false);
      });
      });
    });

    const restoreSession = async () => {
      const restoreVersion = authEventVersion;
      try {
        // getUser() ამოწმებს მომხმარებელს Supabase Auth სერვერზე;
        // მხოლოდ სანდო app_metadata.role='admin' ანიჭებს პანელზე წვდომას.
        const { data, error } = await supabase.auth.getUser();

        if (error && error.name !== 'AuthSessionMissingError') {
          throw error;
        }

        const authUser = data?.user || null;
        if (ADMIN_MFA_ROLLOUT_ENABLED && isAuthRestoreCurrent({ mounted, restoreVersion, currentVersion: authEventVersion })
          && mfaScopeRef.current.ownerId!==authUser?.id) invalidateMfaScope(authUser?.id);
        const access = await resolveAdminAccess(authUser);
        if (isAuthRestoreCurrent({ mounted, restoreVersion, currentVersion: authEventVersion })) {
          const authorized = hasAnyAdminAccess(access);
          activateCartOwner(authUser?.id || null);
          setCurrentUser(normalizeAuthUser(authUser));
          setAdminAccess(access);
          setAdminLoggedIn(authorized);
          setActiveTab((current) =>
            authorized ? 'admin' : current === 'admin' ? 'store' : current
          );
        }
      } catch (error) {
        if (isAuthRestoreCurrent({ mounted, restoreVersion, currentVersion: authEventVersion })) {
          console.error('Supabase session restore error:', error);
          // Fail closed if the server cannot verify the restored session.
          // Clear every privilege-related UI state, not only the profile.
          activateCartOwner(null);
          invalidateMfaScope(null,'SIGNED_OUT');
          setCurrentUser(null);
          setAdminAccess(EMPTY_ADMIN_ACCESS);
          setAdminLoggedIn(false);
          setActiveTab((current) => current === 'admin' ? 'store' : current);
        }
      } finally {
        if (isAuthRestoreCurrent({ mounted, restoreVersion, currentVersion: authEventVersion })) {
          setAuthLoading(false);
        }
      }
    };

    restoreSession();

    return () => {
      mounted = false;
      deferredAuth.cancel();
      suspendWishlistSync();
      subscription.unsubscribe();
    };
  }, []);


  // Revalidate active staff permissions periodically and whenever the app returns
  // to the foreground. Server-side RPC/RLS checks remain authoritative; this
  // refresh removes stale tabs and admin UI state after an owner revokes access.
  useEffect(() => {
    if (!currentUser?.id || !adminLoggedIn) return undefined;
    let active = true;
    let inFlight = false;

    const refreshAdminAccess = async () => {
      if (!active || inFlight) return;
      inFlight = true;
      try {
        const { data, error } = await supabase.auth.getUser();
        if (error) throw error;
        const authUser = data?.user || null;
        if (!authUser || authUser.id !== currentUser.id) {
          throw new Error('The authenticated user changed during permission refresh.');
        }

        const access = await resolveAdminAccess(authUser);
        if (!active) return;
        const authorized = hasAnyAdminAccess(access);
        setAdminAccess(access);
        setAdminLoggedIn(authorized);
        if (!authorized) {
          setActiveTab((current) => current === 'admin' ? 'store' : current);
        }
      } catch (error) {
        if (!active) return;
        // Fail closed when the session or permission lookup cannot be verified.
        console.warn('Admin permission refresh failed; clearing cached access:', error);
        setAdminAccess(EMPTY_ADMIN_ACCESS);
        setAdminLoggedIn(false);
        setActiveTab((current) => current === 'admin' ? 'store' : current);
      } finally {
        inFlight = false;
      }
    };

    void refreshAdminAccess();
    const interval = window.setInterval(() => void refreshAdminAccess(), 60000);
    const refreshWhenVisible = () => {
      if (document.visibilityState === 'visible') void refreshAdminAccess();
    };
    document.addEventListener('visibilitychange', refreshWhenVisible);

    return () => {
      active = false;
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', refreshWhenVisible);
    };
  }, [currentUser?.id, adminLoggedIn]);


  useEffect(() => {
    const media=window.matchMedia('(display-mode: standalone)');
    const sync=()=>setAppInstalled(isStandaloneApp(window));
    const onPrompt=e=>{e.preventDefault();deferredPromptRef.current=e;};
    const onInstalled=()=>{deferredPromptRef.current=null;setAppInstalled(true);setShowInstallModal(false);};
    window.addEventListener('beforeinstallprompt',onPrompt);
    window.addEventListener('appinstalled',onInstalled);
    media.addEventListener?.('change',sync);
    return ()=>{window.removeEventListener('beforeinstallprompt',onPrompt);window.removeEventListener('appinstalled',onInstalled);media.removeEventListener?.('change',sync);};
  },[]);
  const handleInstallClick=async()=>{
    if(installBusyRef.current)return;
    if(appInstalled||isStandaloneApp(window)){setShowInstallModal(true);return;}
    const prompt=deferredPromptRef.current;
    deferredPromptRef.current=null;
    if(!prompt){setShowInstallModal(true);return;}
    installBusyRef.current=true;
    try{await prompt.prompt();await prompt.userChoice;}catch{setShowInstallModal(true);}
    finally{installBusyRef.current=false;}
  };

  const [toastMessage, setToastMessage] = useState('');
  const [toastTone, setToastTone] = useState('success');
  const [toastCharacterKey,setToastCharacterKey]=useState(null);
  const lastCharacterReactionRef=useRef(null);
  const toastTimerRef = useRef(null);
  useEffect(() => () => {
    if (toastTimerRef.current !== null) clearTimeout(toastTimerRef.current);
  }, []);
  const showToast = (msg, tone = 'success', characterKey = null) => {
    const now=Date.now();
    const reaction=shoppingDecorationsAllowed&&tone==='success'&&['cartAdded','wishlistAdded'].includes(characterKey)&&getCharacterScenario(publishedCharacterSettings,characterKey,{mobile:characterMobile,eligible:['store','cart','wishlist'].includes(activeTab)});
    const allowed=Boolean(reaction)&&canShowCharacterReaction(lastCharacterReactionRef.current,now);
    if(allowed)lastCharacterReactionRef.current=now;
    setToastCharacterKey(allowed?characterKey:null);
    if (toastTimerRef.current !== null) clearTimeout(toastTimerRef.current);
    setToastTone(tone);
    setToastMessage(msg);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('');
      toastTimerRef.current = null;
    }, 3000);
  };

  const markAllNotificationsAsRead = async () => {
    const requestOwnerId = currentUser?.id;
    if (!requestOwnerId || String(activeCartOwnerRef.current.userId ?? '') !== String(requestOwnerId) ||
        notificationsLoading || notificationsError || markNotificationsLockRef.current || !notifications.some((n) => !n.read)) return;
    const epoch = customerPrivateEpochRef.current;
    const lock = {};
    markNotificationsLockRef.current = lock;
    const snapshotIds = new Set(notifications.filter(n=>!n.read).map(n=>n.id));
    const stillCurrent = () => customerPrivateEpochRef.current === epoch && String(activeCartOwnerRef.current.userId ?? '') === String(requestOwnerId);
    try {
      const {data:{session},error:sessionError}=await supabase.auth.getSession();
      if (!stillCurrent()) return;
      if (sessionError || !session?.access_token || session.user?.id !== requestOwnerId) throw new Error('Notification session changed');
      const response = await fetch(
        `${SUPABASE_URL}/rest/v1/rpc/mark_my_order_notifications_read`,
        {
          method: 'POST',
          headers: {apikey:SUPABASE_ANON_KEY,Authorization:`Bearer ${session.access_token}`,'Content-Type':'application/json'},
          body: JSON.stringify({})
        }
      );
      if (!response.ok) {
        const errorBody = await response.text().catch(() => '');
        throw new Error(errorBody || 'შეტყობინებების განახლება ვერ მოხერხდა.');
      }
      if (!stillCurrent()) return;
      setNotifications((prev) => prev.map((n) => snapshotIds.has(n.id) ? { ...n, read: true } : n));
      showToast(currentLang === 'en' ? '🔔 All notifications marked as read.' : currentLang === 'ru' ? '🔔 Все уведомления отмечены как прочитанные.' : '🔔 ყველა შეტყობინება მონიშნულია წაკითხულად');
    } catch (error) {
      if (!stillCurrent()) return;
      console.error('Mark notifications read failed:', error);
      showToast(currentLang === 'en' ? 'Could not update notifications.' : currentLang === 'ru' ? 'Не удалось обновить уведомления.' : 'შეტყობინებების განახლება ვერ მოხერხდა.');
    } finally {
      if (markNotificationsLockRef.current === lock) markNotificationsLockRef.current = null;
    }
  };

  const unreadNotificationsCount = useMemo(() => {
    return notifications.filter((n) => !n.read).length;
  }, [notifications]);

  const handleSaveStorefrontDraft = async (settingsOverride = siteSettings) => {
    if (!hasSettingsAccess || storefrontDraftBusy || storefrontPublishBusy || storefrontSaveLock.current || storefrontPublishLock.current) return;
    storefrontSaveLock.current = true;
    setStorefrontDraftBusy(true);
    const uploadedAssets = [];
    let draftSaveCommitted = false;
    let draftSaveRequestStarted = false;
    const saveEditorSnapshotAtStart = storefrontCurrentSnapshotRef.current;
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.user?.id || !isAuthorizedAdmin(session.user)) {
        throw new Error('ადმინისტრატორის სესია ვერ დადასტურდა.');
      }

      const validatedCategories = validateStorefrontCategorySnapshot(categories, products);
      const draftCategories = [];
      for (let index = 0; index < validatedCategories.length; index += 1) {
        const category = validatedCategories[index];
        const image = category.image || category.img || '';
        const uploaded = await uploadStorefrontImage(image, 'categories', index, session.user.id, uploadedAssets);
        draftCategories.push({ ...category, image: uploaded, img: uploaded });
      }

      const draftBanners = [];
      const validatedBanners = validateStorefrontBannerSnapshot(bannersList);
      for (let index = 0; index < validatedBanners.length; index += 1) {
        const banner = validatedBanners[index];
        const image = await uploadStorefrontImage(banner.image || '', 'banners', index, session.user.id, uploadedAssets);
        draftBanners.push({ ...banner, image });
      }

      const draftSiteSettings = validateStorefrontSiteSettings(settingsOverride);
      const draftHeroImage = draftSiteSettings?.visualDesign?.hero?.imageUrl;
      if (typeof draftHeroImage === 'string' && draftHeroImage.startsWith('data:')) {
        const uploadedHeroImage = await uploadStorefrontImage(draftHeroImage, 'hero', 0, session.user.id, uploadedAssets);
        draftSiteSettings.visualDesign = {
          ...draftSiteSettings.visualDesign,
          hero: { ...(draftSiteSettings.visualDesign.hero || {}), imageUrl: uploadedHeroImage }
        };
      }
      const snapshot = {
        categories: draftCategories,
        banners: draftBanners,
        siteSettings: draftSiteSettings
      };
      // Do not commit a stale snapshot when edits arrive during image uploads.
      if (storefrontCurrentSnapshotRef.current !== saveEditorSnapshotAtStart) {
        throw new Error('მონახაზის შენახვა შეჩერდა: ატვირთვის მიმდინარეობისას ახალი ცვლილებები გაკეთდა. მიმდინარე ცვლილებები შენარჩუნებულია; სცადეთ ხელახლა შენახვა.');
      }
      draftSaveRequestStarted = true;
      const response = await fetch(
        `${SUPABASE_URL}/rest/v1/rpc/save_storefront_draft`,
        {
          method: 'POST',
          headers: await getSupabaseHeaders({ authenticated: true }),
          body: JSON.stringify({
            p_snapshot: snapshot,
            p_expected_draft_updated_at: storefrontDraftUpdatedAtRef.current
          })
        }
      );
      if (!response.ok) {
        const errorText = await response.text();
        let errorCode = '';
        try { errorCode = JSON.parse(errorText)?.code || ''; } catch {}
        // A confirmed Postgres rejection is safe to clean up. Gateway/network errors are ambiguous.
        if (errorCode === '40001' || (response.status >= 400 && response.status < 500 && response.status !== 408 && /^[0-9A-Z]{5}$/.test(errorCode))) {
          draftSaveRequestStarted = false;
        }
        if (errorCode === '40001') {
          throw new Error('მონახაზის კონფლიქტი: სხვა მოწყობილობაზე ახალი ვერსია შეინახა. თქვენი ცვლილებები ამჯერად არ გადაგვიწერია. განაახლეთ გვერდი, ჩაიტვირთეთ საერთო მონახაზი და შემდეგ გააკეთეთ თქვენი ცვლილებები ხელახლა.');
        }
        throw new Error('მონახაზის შენახვა ვერ მოხერხდა: ' + errorText);
      }
      // A successful RPC response means Postgres committed the draft. Never
      // delete uploaded media after this point, even if response parsing fails.
      draftSaveCommitted = true;
      let savedDraftState;
      try {
        savedDraftState = await response.json();
      } catch {
        throw new Error('მონახაზი შესაძლოა შენახულია, მაგრამ სერვერის პასუხი ვერ წავიკითხეთ. ატვირთული სურათები უსაფრთხოდ დავტოვეთ; განაახლეთ გვერდი საერთო მონახაზის ჩასატვირთად.');
      }
      const savedDraftUpdatedAt = savedDraftState?.draft_updated_at;
      if (typeof savedDraftUpdatedAt !== 'string' || !Number.isFinite(Date.parse(savedDraftUpdatedAt))) {
        throw new Error('მონახაზი სერვერმა შეინახა, მაგრამ მისი ახალი ვერსიის დრო ვერ დადასტურდა. ატვირთული სურათები უსაფრთხოდ დავტოვეთ; განაახლეთ გვერდი საერთო მონახაზის ჩასატვირთად.');
      }
      storefrontDraftUpdatedAtRef.current = savedDraftUpdatedAt;
      storefrontRemoteConflictRef.current = '';
      setStorefrontRemoteConflict(false);
      storefrontDraftBaselineRef.current = JSON.stringify({ categories: draftCategories, banners: draftBanners, siteSettings: draftSiteSettings });
      const editsArrivedDuringSave = storefrontCurrentSnapshotRef.current !== saveEditorSnapshotAtStart;
      storefrontDraftLocalDirtyRef.current = editsArrivedDuringSave;
      if (editsArrivedDuringSave) {
        alert('მონახაზი სერვერზე შეინახა, მაგრამ შენახვის დროს დამატებითი ცვლილებები გაკეთდა. ეს ცვლილებები რედაქტორში შენარჩუნებულია; ხელახლა შეინახეთ.');
        return false;
      }

      // Commit the uploaded Hero URL to editor state only after the draft RPC succeeds.
      if (typeof draftHeroImage === 'string' && draftHeroImage.startsWith('data:')) {
        setSiteSettings(draftSiteSettings);
      }
      setCategoriesList(draftCategories);
      setBannersList(draftBanners);
      alert('მონახაზი უსაფრთხოდ შეინახა Supabase-ში. საიტის ვიზიტორებს ცვლილებები ჯერ არ უჩანთ.');
      return true;
    } catch (error) {
      if (!draftSaveCommitted && uploadedAssets.length) {
        if (draftSaveRequestStarted) {
          // The server may have committed even when the browser lost its response.
          console.warn('Storefront draft save outcome is unknown; uploaded assets were retained for safety.');
        } else {
          await cleanupStorefrontUploads(uploadedAssets);
        }
      } else if (draftSaveCommitted && uploadedAssets.length) {
        console.warn('Storefront draft save was committed; uploaded assets were retained for safety.');
      }
      alert(error.message || 'მონახაზის შენახვა ვერ მოხერხდა.');
      return false;
    } finally {
      storefrontSaveLock.current = false;
      setStorefrontDraftBusy(false);
    }
  };

  const handleRestoreStorefrontVersion = async (versionId, versionSnapshot) => {
    if (!hasSettingsAccess || storefrontDraftBusy || storefrontPublishBusy || storefrontSaveLock.current || storefrontPublishLock.current) return false;
    if (storefrontDraftLocalDirtyRef.current || (storefrontDraftBaselineRef.current && JSON.stringify({ categories, banners: bannersList, siteSettings }) !== storefrontDraftBaselineRef.current)) {
      alert('ამ მოწყობილობაზე შეუნახავი ცვლილებები გაქვთ. ჯერ შეინახეთ მონახაზი ან განაახლეთ გვერდი ცვლილებების გაუქმების შემდეგ; ძველი ვერსიის აღდგენა შეჩერებულია.');
      return false;
    }
    if (!versionId || !storefrontDraftUpdatedAtRef.current) {
      alert('მონახაზის მიმდინარე ვერსიის დრო ვერ დადასტურდა. განაახლეთ გვერდი და სცადეთ თავიდან.');
      return false;
    }
    let restoredCategories;
    let restoredBanners;
    let restoredSettings;
    try {
      if (!versionSnapshot || typeof versionSnapshot !== 'object' || Array.isArray(versionSnapshot)) throw new Error('არჩეული ვერსიის მონაცემები არასწორია.');
      restoredCategories = validateStorefrontCategorySnapshot(versionSnapshot.categories, products);
      restoredBanners = validateStorefrontBannerSnapshot(versionSnapshot.banners);
      restoredSettings = validateStorefrontSiteSettings(versionSnapshot.siteSettings);
    } catch (error) {
      alert(error?.message || 'არჩეული ვერსიის მონაცემები ვერ გადამოწმდა.');
      return false;
    }
    storefrontSaveLock.current = true;
    setStorefrontDraftBusy(true);
    try {
      const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/restore_storefront_draft_from_version`, {
        method: 'POST',
        headers: await getSupabaseHeaders({ authenticated: true }),
        body: JSON.stringify({
          p_version_id: versionId,
          p_expected_draft_updated_at: storefrontDraftUpdatedAtRef.current
        })
      });
      if (!response.ok) {
        const detail = await response.text();
        let code = '';
        try { code = JSON.parse(detail)?.code || ''; } catch {}
        if (code === '40001') throw new Error('აღდგენა შეჩერდა: სხვა მოწყობილობაზე მონახაზი შეიცვალა. განაახლეთ გვერდი და ხელახლა აირჩიეთ ვერსია.');
        throw new Error('ვერსიის მონახაზში აღდგენა ვერ მოხერხდა: ' + detail);
      }
      const result = await response.json();
      if (String(result?.version_id || '') !== String(versionId) || typeof result?.draft_updated_at !== 'string') {
        throw new Error('აღდგენის პასუხი არასრულია. განაახლეთ გვერდი, რათა საერთო მონახაზის მიმდინარე ვერსია ჩაიტვირთოს.');
      }
      storefrontDraftUpdatedAtRef.current = result.draft_updated_at;
      storefrontRemoteConflictRef.current = '';
      setStorefrontRemoteConflict(false);
      storefrontDraftBaselineRef.current = JSON.stringify({ categories: restoredCategories, banners: restoredBanners, siteSettings: restoredSettings });
      storefrontDraftLocalDirtyRef.current = false;
      setCategoriesList(restoredCategories);
      setBannersList(restoredBanners);
      setSiteSettings(restoredSettings);
      alert('ძველი ვერსია აღდგა საერთო მონახაზში. საიტზე ცვლილებები ჯერ არ გამოქვეყნებულა.');
      return true;
    } catch (error) {
      alert(error?.message || 'ვერსიის აღდგენა ვერ მოხერხდა.');
      return false;
    } finally {
      storefrontSaveLock.current = false;
      setStorefrontDraftBusy(false);
    }
  };

  const handlePublishStorefront = async () => {
    if (!adminAccess.is_admin || storefrontPublishBusy || storefrontDraftBusy || storefrontPublishLock.current || storefrontSaveLock.current) return;
    storefrontPublishLock.current = true;
    setStorefrontPublishBusy(true);
    const uploadedAssets = [];
    let storefrontPublished = false;
    let publishRequestStarted = false;
    const publishEditorSnapshotAtStart = storefrontCurrentSnapshotRef.current;
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.user?.id || !isAuthorizedAdmin(session.user)) throw new Error('ადმინისტრატორის სესია ვერ დადასტურდა.');

      const validatedCategories = validateStorefrontCategorySnapshot(categories, products);
      const publishedCategories = [];
      for (let index = 0; index < validatedCategories.length; index += 1) {
        const category = validatedCategories[index];
        const image = category.image || category.img || '';
        const uploaded = await uploadStorefrontImage(image, 'categories', index, session.user.id, uploadedAssets);
        publishedCategories.push({ ...category, image: uploaded, img: uploaded });
      }

      const publishedBanners = [];
      const validatedBanners = validateStorefrontBannerSnapshot(bannersList);
      for (let index = 0; index < validatedBanners.length; index += 1) {
        const banner = validatedBanners[index];
        const image = await uploadStorefrontImage(banner.image || '', 'banners', index, session.user.id, uploadedAssets);
        publishedBanners.push({ ...banner, image });
      }

      const publishedSiteSettings = validateStorefrontSiteSettings(siteSettings);
      const publishedHeroImage = publishedSiteSettings?.visualDesign?.hero?.imageUrl;
      if (typeof publishedHeroImage === 'string' && publishedHeroImage.startsWith('data:')) {
        const uploadedHeroImage = await uploadStorefrontImage(publishedHeroImage, 'hero', 0, session.user.id, uploadedAssets);
        publishedSiteSettings.visualDesign = {
          ...publishedSiteSettings.visualDesign,
          hero: { ...(publishedSiteSettings.visualDesign.hero || {}), imageUrl: uploadedHeroImage }
        };
      }
      const snapshot = {
        categories: publishedCategories,
        banners: publishedBanners,
        siteSettings: publishedSiteSettings
      };
      const versionLabel = `გამოქვეყნება ${new Date().toLocaleString('ka-GE')}`;
      // Uploads may take time. Never publish an obsolete snapshot if the editor changed meanwhile.
      if (storefrontCurrentSnapshotRef.current !== publishEditorSnapshotAtStart) {
        throw new Error('გამოქვეყნება შეჩერდა: ატვირთვის მიმდინარეობისას რედაქტორში ცვლილებები გაკეთდა. გადაამოწმეთ მიმდინარე მონახაზი და ხელახლა გამოაქვეყნეთ.');
      }
      publishRequestStarted = true;
      const publishResponse = await fetch(
        `${SUPABASE_URL}/rest/v1/rpc/publish_storefront_config`,
        {
          method: 'POST',
          headers: await getSupabaseHeaders({ authenticated: true }),
          body: JSON.stringify({
            p_snapshot: snapshot,
            p_version_label: versionLabel,
            p_expected_draft_updated_at: storefrontDraftUpdatedAtRef.current
          })
        }
      );
      if (!publishResponse.ok) {
        const publishErrorText = await publishResponse.text();
        let publishErrorCode = '';
        try { publishErrorCode = JSON.parse(publishErrorText)?.code || ''; } catch {}
        // Only a confirmed rejection permits deleting newly uploaded assets.
        if (publishErrorCode === '40001' || (publishResponse.status >= 400 && publishResponse.status < 500 && publishResponse.status !== 408 && /^[0-9A-Z]{5}$/.test(publishErrorCode))) {
          publishRequestStarted = false;
        }
        if (publishErrorCode === '40001') {
          throw new Error('გამოქვეყნება შეჩერდა: სხვა მოწყობილობაზე მონახაზი შეიცვალა. თქვენი ცვლილებები არ გადაგვიწერია. განაახლეთ საერთო მონახაზი და ხელახლა გადაამოწმეთ ცვლილებები.');
        }
        throw new Error('საიტის გამოქვეყნება ვერ მოხერხდა: ' + publishErrorText);
      }
      // The database transaction has committed both the published config
      // and its immutable history row. Do not clean up referenced uploads
      // if response parsing or a later UI update fails.
      storefrontPublished = true;
      publishedCharacterGeneration.current+=1;
      setPublishedCharacterSettings(normalizeCharacterSettings(publishedSiteSettings.characterStudio));
      setPublishedShoppingModeSettings(normalizeShoppingModeSettings(publishedSiteSettings.shoppingMode));
      setPublishedNexusSettings(normalizeNexusSettings(publishedSiteSettings.nexusStudio));
      const publishResult = await publishResponse.json();
      if (
        !publishResult?.version_id
        || typeof publishResult?.draft_updated_at !== 'string'
        || !Number.isFinite(Date.parse(publishResult.draft_updated_at))
      ) {
        throw new Error('საიტი გამოქვეყნდა, თუმცა ახალი საერთო ვერსიის დრო ვერ დადასტურდა. ატვირთული ფაილები უსაფრთხოდ დავტოვეთ; განაახლეთ გვერდი.');
      }
      storefrontDraftUpdatedAtRef.current = publishResult.draft_updated_at;
      storefrontVerifiedPublishRevisionRef.current = publishResult.draft_updated_at;
      storefrontRemoteConflictRef.current = '';
      setStorefrontRemoteConflict(false);
      // Publishing also advances the shared draft version; keep the local baseline in sync.
      storefrontDraftBaselineRef.current = JSON.stringify({ categories: publishedCategories, banners: publishedBanners, siteSettings: publishedSiteSettings });
      const editsArrivedDuringPublish = storefrontCurrentSnapshotRef.current !== publishEditorSnapshotAtStart;
      storefrontDraftLocalDirtyRef.current = editsArrivedDuringPublish;
      if (editsArrivedDuringPublish) {
        alert('საიტი გამოქვეყნდა, მაგრამ გამოქვეყნების დროს დამატებითი ცვლილებები გაკეთდა. ეს ცვლილებები რედაქტორში შენარჩუნებულია და ჯერ არ გამოქვეყნებულა; შეინახეთ ახალი მონახაზი.');
        return false;
      }

      // Commit the uploaded Hero URL to editor state only after publish is confirmed.
      if (typeof publishedHeroImage === 'string' && publishedHeroImage.startsWith('data:')) {
        setSiteSettings(publishedSiteSettings);
      }
      setCategoriesList(publishedCategories);
      setBannersList(publishedBanners);
      alert('საიტის ცვლილებები წარმატებით გამოქვეყნდა და ვერსიის ისტორიაშიც უსაფრთხოდ შეინახა.');
      return true;
    } catch (error) {
      if (!storefrontPublished && uploadedAssets.length) {
        if (publishRequestStarted) {
          // A network failure after sending the RPC has an ambiguous outcome.
          // Keep uploaded files rather than risk deleting assets used by a committed publish.
          console.warn('Storefront publish outcome is unknown; uploaded assets were retained for safety.');
        } else {
          await cleanupStorefrontUploads(uploadedAssets);
        }
      }
      alert(error.message || 'საიტის გამოქვეყნება ვერ მოხერხდა.');
      return false;
    } finally {
      storefrontPublishLock.current = false;
      setStorefrontPublishBusy(false);
    }
  };

  useEffect(() => {
    let active = true;
    let requestInFlight = false;
    const requestOwnerId = currentUser?.id || null;
    const isCurrentOwner = () => Boolean(active) && Boolean(requestOwnerId) &&
      String(activeCartOwnerRef.current.userId ?? '') === String(requestOwnerId);
    const loadOwnOrders = async () => {
      if (!currentUser?.id) {
        setMyOrders([]);
        setMyOrdersError('');
        setMyOrdersLoading(false);
        return;
      }
      if (requestInFlight) return;
      requestInFlight = true;
      setMyOrdersLoading(true);
      try {
        const response = await fetch(
          `${SUPABASE_URL}/rest/v1/rpc/get_my_orders`,
          {
            method: 'POST',
            headers: await getSupabaseHeaders({ authenticated: true }),
            body: JSON.stringify({})
          }
        );
        if (!response.ok) {
          const errorBody = await response.text().catch(() => '');
          throw new Error(errorBody || 'შეკვეთების ისტორიის მიღება ვერ მოხერხდა.');
        }
        const rows = await response.json();
        if (!Array.isArray(rows)) throw new Error('შეკვეთების ისტორიის მონაცემები არასწორია.');
        if (!isCurrentOwner()) return;
        setMyOrdersError('');
        setMyOrders(rows.map((o) => {
          const parsedDate = o.created_at ? new Date(o.created_at) : null;
          const validDate = parsedDate && Number.isFinite(parsedDate.getTime()) ? parsedDate : null;
          return {
            id: typeof o.id === 'string' ? o.id : '',
            created_at: validDate ? validDate.toISOString() : null,
            date: validDate
              ? validDate.toLocaleDateString(currentLang === 'en' ? 'en-US' : currentLang === 'ru' ? 'ru-RU' : 'ka-GE')
              : '',
            totalGEL: normalizeOrderTotal(o.total_gel),
            totalVerified: (typeof o.total_gel === 'number' || (typeof o.total_gel === 'string' && o.total_gel.trim() !== '')) && Number.isFinite(Number(o.total_gel)) && Number(o.total_gel) >= 0,
            status: typeof o.status === 'string' && o.status.trim() ? o.status : 'ახალი',
            items: normalizeOrderItems(o.items),
            status_changed_at: o.status_changed_at || null
          };
        }).filter((order) => order.id));
      } catch (error) {
        if (isCurrentOwner()) {
          console.error('My orders fetch error:', error);
          // Preserve the last successful order snapshot during transient failures.
          // Account changes and sign-out clear this private state separately.
          setMyOrdersError(currentLang === 'en'
            ? 'Order history is temporarily unavailable. Please try again shortly.'
            : currentLang === 'ru'
              ? 'История заказов временно недоступна. Повторите попытку позже.'
              : 'შეკვეთების ისტორია დროებით მიუწვდომელია. სცადეთ მოგვიანებით.');
        }
      } finally {
        requestInFlight = false;
        if (isCurrentOwner()) setMyOrdersLoading(false);
      }
    };

    if (!currentUser?.id) {
      setMyOrders([]);
      setMyOrdersError('');
      setMyOrdersLoading(false);
      return () => { active = false; };
    }
    if (activeTab !== 'profile') return () => { active = false; };

    const refreshWhenVisible = () => {
      if (document.visibilityState === 'visible') void loadOwnOrders();
    };
    const refreshFromRealtimeOrder = () => {
      if (document.visibilityState === 'visible') void loadOwnOrders();
    };
    void loadOwnOrders();
    const interval = window.setInterval(() => void loadOwnOrders(), 30000);
    document.addEventListener('visibilitychange', refreshWhenVisible);
    window.addEventListener('geostore:customer-order-updated', refreshFromRealtimeOrder);

    return () => {
      active = false;
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', refreshWhenVisible);
      window.removeEventListener('geostore:customer-order-updated', refreshFromRealtimeOrder);
    };
  }, [currentUser?.id, activeTab, currentLang]);

  useEffect(() => {
    let active = true;
    let requestInFlight = false;
    const requestOwnerId = currentUser?.id || null;
    const isCurrentOwner = () => Boolean(active) && Boolean(requestOwnerId) &&
      String(activeCartOwnerRef.current.userId ?? '') === String(requestOwnerId);
    const loadNotifications = async () => {
      if (!currentUser?.id) {
        setNotifications([]);
        setNotificationsLoading(false);
        return;
      }
      if (requestInFlight) return;
      requestInFlight = true;
      setNotificationsLoading(true);
      try {
        const response = await fetch(
          `${SUPABASE_URL}/rest/v1/rpc/get_my_order_notifications`,
          {
            method: 'POST',
            headers: await getSupabaseHeaders({ authenticated: true }),
            body: JSON.stringify({})
          }
        );
        if (!response.ok) {
          const errorBody = await response.text().catch(() => '');
          throw new Error(errorBody || 'შეტყობინებების მიღება ვერ მოხერხდა.');
        }
        const rows = await response.json();
        if (!Array.isArray(rows)) throw new Error('შეტყობინებების მონაცემები არასწორია.');
        if (!isCurrentOwner()) return;
        setNotificationsError('');
        setNotifications(rows.map((n) => ({
          id: String(n.id),
          orderId: n.order_id,
          status: n.status,
          title: '',
          message: '',
          date: n.created_at ? new Date(n.created_at).toLocaleString(currentLang === 'en' ? 'en-GB' : currentLang === 'ru' ? 'ru-RU' : 'ka-GE') : '',
          read: Boolean(n.read_at),
          readAt: n.read_at || null
        })));
      } catch (error) {
        if (isCurrentOwner()) {
          console.error('Order notifications fetch failed:', error);
          // Keep the last successful notification snapshot during temporary network failures.
          setNotificationsError(currentLang === 'en'
            ? 'Notifications are temporarily unavailable. Please try again shortly.'
            : currentLang === 'ru'
              ? 'Уведомления временно недоступны. Повторите попытку позже.'
              : 'შეტყობინებები დროებით მიუწვდომელია. სცადეთ მოგვიანებით.');
        }
      } finally {
        requestInFlight = false;
        if (isCurrentOwner()) setNotificationsLoading(false);
      }
    };

    if (!currentUser?.id) {
      setNotifications([]);
      setNotificationsError('');
      setNotificationsLoading(false);
      return () => { active = false; };
    }
    void loadNotifications();
    const notificationChannel = supabase
      .channel(`geostore-customer-order-notifications-${requestOwnerId}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'order_notifications',
          filter: `recipient_user_id=eq.${requestOwnerId}`
        },
        () => {
          if (!isCurrentOwner()) return;
          void loadNotifications();
          window.dispatchEvent(new Event('geostore:customer-order-updated'));
        }
      )
      .subscribe((status) => {
        if (status === 'SUBSCRIBED' && isCurrentOwner()) {
          void loadNotifications();
          window.dispatchEvent(new Event('geostore:customer-order-updated'));
        }
      });
    const interval = window.setInterval(() => void loadNotifications(), 30000);
    const refreshWhenVisible = () => {
      if (document.visibilityState === 'visible') void loadNotifications();
    };
    document.addEventListener('visibilitychange', refreshWhenVisible);
    return () => {
      active = false;
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', refreshWhenVisible);
      void supabase.removeChannel(notificationChannel);
    };
  }, [currentUser?.id, currentLang]);

  const fetchOrders = async () => {
    if (!adminOrdersSessionActive.current) return;
    // Coalesce overlapping refreshes instead of dropping a Realtime event.
    if (adminOrdersFetchLock.current) {
      adminOrdersFetchQueuedVersion.current = adminOrdersSessionVersion.current;
      return;
    }
    const requestSessionVersion = adminOrdersSessionVersion.current;
    const requestPrincipal = currentUser?.id || null;
    adminOrdersFetchLock.current = true;
    try {
      // Exercise the same verified multi-page loader as the automated
      // simulated E2E tests. A null result means the old principal/session
      // was superseded before publication.
      const data = await fetchVerifiedAdminOrderLedger({
        loadSession: () => supabase.auth.getSession(),
        apiKey: SUPABASE_ANON_KEY,
        expectedUserId: requestPrincipal,
        supabaseUrl: SUPABASE_URL,
        fetchImpl: fetch,
        isCurrent: () => adminOrdersSessionActive.current &&
          requestSessionVersion === adminOrdersSessionVersion.current
      });
      if (data === null) return;
      // Do not restore private admin data after logout while a request is pending.
      if (!adminOrdersSessionActive.current || requestSessionVersion !== adminOrdersSessionVersion.current) return;
      setOrders(data.map((o) => {
        const items = normalizeOrderItems(o.items);
        const checkoutResult = o.checkout_result && typeof o.checkout_result === 'object' && !Array.isArray(o.checkout_result)
          ? o.checkout_result
          : null;
        const checkoutRequest = o.checkout_request && typeof o.checkout_request === 'object' && !Array.isArray(o.checkout_request)
          ? o.checkout_request
          : null;
        const optionalAmount = (value) => {
          if (value === null || value === undefined || value === '') return null;
          const amount = Number(value);
          return Number.isFinite(amount) && amount >= 0 ? amount : null;
        };
        const subtotalGEL = optionalAmount(checkoutResult?.subtotal_gel);
        const discountGEL = optionalAmount(checkoutResult?.discount_gel);
        const deliveryGEL = optionalAmount(checkoutResult?.delivery_gel);
        const checkoutBreakdown = subtotalGEL !== null && discountGEL !== null && deliveryGEL !== null
          ? {
              subtotalGEL,
              discountGEL,
              deliveryGEL,
              couponCode: String(checkoutRequest?.coupon_code || '').trim()
            }
          : null;
        return {
          id: o.id,
          created_at: o.created_at || null,
          date: o.created_at ? new Date(o.created_at).toLocaleDateString('ka-GE') : 'დღეს',
          time: o.created_at ? new Date(o.created_at).toLocaleTimeString('ka-GE') : '',
          customerName: o.customer_name || '',
          user_email: o.customer_email || o.user_email || '',
          phone: o.phone || '',
          address: o.address || '',
          totalGEL: normalizeOrderTotal(o.total_gel),
          // Preserve the persisted amount for finance integrity checks; display
          // normalization can otherwise hide malformed historical values as 0.
          rawTotalGEL: o.total_gel,
          // Verified admin ledger supplies the account ID; never merge buyers by phone/email.
          user_id: o.user_id ?? null,
          checkoutBreakdown,
          status: o.status || 'ახალი',
          adminNote: o.admin_note || '',
          items,
          stock_deducted_at: o.stock_deducted_at || null,
          stock_restored_at: o.stock_restored_at || null,
          status_changed_at: o.status_changed_at || null,
          itemSummary: items.length > 0
            ? items.map((i) => `${i.name || 'პროდუქტი'} (x${i.quantity || 1})`).join(', ')
            : 'პროდუქტები'
        };
      }));
      setAdminOrdersReady(true);
      setAdminOrdersError('');
      setAdminOrdersVerifiedPrincipal(requestPrincipal);
    } catch (error) {
      if (adminOrdersSessionActive.current && requestSessionVersion === adminOrdersSessionVersion.current) {
        setAdminOrdersReady(false);
        setAdminOrdersError(error?.message || 'შეკვეთების სრული ისტორია ვერ დადასტურდა.');
        setAdminOrdersVerifiedPrincipal(null);
        if (error instanceof AdminOrderLedgerAccessError) {
          // Revoked or changed permissions must not leave a stale, privileged
          // finance-bearing order list visible in the admin UI.
          setOrders([]);
        }
      }
      console.error('Orders fetch error:', error);
    } finally {
      adminOrdersFetchLock.current = false;
      const queuedSessionVersion = adminOrdersFetchQueuedVersion.current;
      if (queuedSessionVersion !== null) {
        adminOrdersFetchQueuedVersion.current = null;
        if (adminOrdersSessionActive.current && queuedSessionVersion === adminOrdersSessionVersion.current) {
          void fetchOrders();
        }
      }
    }
  };

  const fetchProductsFromDatabase = async () => {
    if (productsFetchLock.current) {
      // Coalesce overlapping triggers into one fresh follow-up request.
      productsFetchQueued.current = true;
      return;
    }

    productsFetchLock.current = true;
    const requestAccessEpoch = productsAccessEpoch.current;
    const requestAdminAccess = adminAccessRef.current || EMPTY_ADMIN_ACCESS;
    const requestAdminLoggedIn = hasAnyAdminAccess(requestAdminAccess);
    const requestHasProductPermission = hasServerAdminPermission(requestAdminAccess, 'products');
    const requestHasExpensesPermission = hasServerAdminPermission(requestAdminAccess, 'expenses');

    try {
      let res;
      if (requestAdminLoggedIn && requestHasExpensesPermission) {
        const requestAdminProducts = async () => fetch(`${SUPABASE_URL}/rest/v1/rpc/admin_list_products`, {
          method: 'POST',
          headers: await getSupabaseHeaders({ authenticated: true }),
          body: JSON.stringify({})
        });

        res = await requestAdminProducts();
        if (!res.ok) {
          const errorBody = await res.text().catch(() => '');
          const isAuthFailure = res.status === 401 || res.status === 403 ||
            errorBody.includes('42501') ||
            errorBody.includes('Not authorized to read admin product data');

          if (isAuthFailure) {
            // A revoked/rotated access token can briefly race the auth listener.
            // Refresh once, then verify the refreshed identity with the Auth server
            // before retrying the privileged RPC. Never weaken the database guard.
            const { data: { session: refreshedSession } = {}, error: refreshError } =
              await coordinatedAuth('refreshSession');

            if (refreshError || !refreshedSession?.access_token) {
              setAdminAccess(EMPTY_ADMIN_ACCESS);
              setAdminLoggedIn(false);
              setActiveTab((current) => current === 'admin' ? 'store' : current);
              throw new Error('ადმინისტრატორის სესია განახლდა ვერ მოხერხდა. ხელახლა შედით ანგარიშში.');
            }

            const { data: { user: verifiedUser } = {}, error: verifyError } =
              await supabase.auth.getUser(refreshedSession.access_token);

            if (verifyError || !verifiedUser?.id) {
              setAdminAccess(EMPTY_ADMIN_ACCESS);
              setAdminLoggedIn(false);
              setActiveTab((current) => current === 'admin' ? 'store' : current);
              throw new Error('ანგარიშის უფლებები ვერ დადასტურდა. ხელახლა შედით სისტემაში.');
            }

            const refreshedAccess = await resolveAdminAccess(verifiedUser);
            setAdminAccess(refreshedAccess);
            setAdminLoggedIn(hasAnyAdminAccess(refreshedAccess));
            if (!hasServerAdminPermission(refreshedAccess, 'expenses')) {
              // The new permission snapshot will trigger a safe REST catalogue reload.
              return;
            }
            res = await requestAdminProducts();
          } else {
            throw new Error(errorBody || 'პროდუქტების ჩატვირთვა ვერ მოხერხდა.');
          }
        }
      } else {
        // Product-authorized staff use RLS to read the complete safe catalogue
        // columns; other staff/customers receive the public published catalogue.
        const safeProductColumns = 'id,sku,name,category,brand,vendor,price_gel,old_price_gel,flash_sale_started_at,flash_sale_ends_at,flash_sale_percent,stock,image,description,available_sizes,available_colors,material,durability,created_at,gallery,variants,tags,model,cpu,ram,storage,gpu,screen_size,os,is_featured';
        // Only product-authorized staff need draft/published state. Ordinary
        // customers keep the public catalogue column allowlist unchanged.
        const productColumns = requestHasProductPermission
          ? `${safeProductColumns},is_published`
          : safeProductColumns;
        res = await fetch(
          `${SUPABASE_URL}/rest/v1/products?select=${productColumns}&order=created_at.desc,id.asc`,
          { headers: await getSupabaseHeaders({ authenticated: requestHasProductPermission }) }
        );
      }

      if (!res.ok) {
        const errorBody = await res.text().catch(() => '');
        throw new Error(errorBody || 'პროდუქტების ჩატვირთვა ვერ მოხერხდა.');
      }

      const data = await res.json();
      if (Array.isArray(data)) {
        const formatted = data.map((p) => ({
          id: p.id,
          createdAt: p.created_at || null,
          sku: p.sku || `GEO-${p.id}`,
          name: p.name,
          category: p.category || 'ტანსაცმელი',
          priceGEL: Number(p.price_gel),
          oldPriceGEL: p.old_price_gel ? Number(p.old_price_gel) : null,
          flashSaleStartedAt: p.flash_sale_started_at || null,
          flashSaleEndsAt: p.flash_sale_ends_at || null,
          flashSalePercent: p.flash_sale_percent == null ? null : Number(p.flash_sale_percent),
          stock: Array.isArray(p.variants) && p.variants.some(variant => variant?.variantType === 'size_color')
            ? p.variants.filter(variant => variant?.variantType === 'size_color').reduce((total, variant) => {
                const quantity = Number(variant?.stock);
                return total + (Number.isSafeInteger(quantity) && quantity > 0 ? quantity : 0);
              }, 0)
            : (p.stock === null || p.stock === undefined ? 0 : Number(p.stock)),
          vendor: p.vendor || 'GEOSTORE',
          description: p.description || '',
          image: p.image || null,
          availableSizes: Array.isArray(p.available_sizes) ? p.available_sizes : [],
          availableColors: Array.isArray(p.available_colors) ? p.available_colors : [],
          gallery: p.gallery || (p.image ? [p.image] : []),
          variants: p.variants || [],
          tags: p.tags || [],
          // purchase_cost is returned only by the admin-only RPC.
          purchaseCost: p.purchase_cost === null || p.purchase_cost === undefined ? null : Number(p.purchase_cost),
          material: p.material || '',
          durability: p.durability || '',
          brand: p.brand || '',
          model: p.model || '',
          cpu: p.cpu || '',
          ram: p.ram || '',
          storage: p.storage || '',
          gpu: p.gpu || '',
          screenSize: p.screen_size || '',
          os: p.os || '',
          isFeatured: Boolean(p.is_featured),
          isPublished: p.is_published !== false
        }));

        // Keep product order deterministic when several rows share a timestamp.
        formatted.sort((left, right) => {
          const leftTime = Date.parse(left.createdAt || '') || 0;
          const rightTime = Date.parse(right.createdAt || '') || 0;
          return rightTime - leftTime || String(left.id ?? '').localeCompare(String(right.id ?? ''));
        });

        // Never let an old auth session or superseded request replace fresh catalogue data.
        if (
          requestAccessEpoch !== productsAccessEpoch.current ||
          productsFetchQueued.current
        ) return;

        // The products state persistence effect below owns the local cache write.
        setProducts(formatted);
        setCatalogueVerifiedEpoch(requestAccessEpoch);
      }
    } catch (error) {
      if(requestAccessEpoch===productsAccessEpoch.current)setCatalogueVerifiedEpoch(-1);
      console.error('Products fetch error:', error);
    } finally {
      productsFetchLock.current = false;
      if (productsFetchQueued.current) {
        productsFetchQueued.current = false;
        void fetchProductsFromDatabase();
      }
    }
  };

  // Small public metadata reads detect scheduled starts and server-side expiry
  // while a customer leaves the page open. Never poll the full image catalogue.
  const flashMetadataRefreshRef = useRef(fetchProductsFromDatabase);
  flashMetadataRefreshRef.current = fetchProductsFromDatabase;
  useEffect(()=>{
    let disposed=false,busy=false;
    const controller=new AbortController();
    const check=async()=>{
      const epoch=productsAccessEpoch.current;
      if(disposed||busy||document.visibilityState!=='visible'||productsFetchLock.current||flashMetadataVerifiedRef.current!==epoch)return;
      busy=true;
      try{
        const response=await fetch(SUPABASE_URL+'/rest/v1/products?'+FLASH_SALE_METADATA_QUERY,{
          headers:{apikey:SUPABASE_ANON_KEY,Authorization:'Bearer '+SUPABASE_ANON_KEY},
          cache:'no-store',signal:controller.signal
        });
        if(!response.ok)return;
        const rows=await response.json();
        if(disposed||document.visibilityState!=='visible'||epoch!==productsAccessEpoch.current||productsFetchLock.current||flashMetadataVerifiedRef.current!==epoch)return;
        if(flashSaleMetadataChanged(flashMetadataProductsRef.current,rows))void flashMetadataRefreshRef.current();
      }catch(error){/* Normal catalogue refresh on visibility remains the recovery path. */}
      finally{busy=false;}
    };
    const interval=window.setInterval(()=>void check(),60000);
    return ()=>{disposed=true;controller.abort();window.clearInterval(interval);};
  },[]);

  const lookupOrderForTracking = async (orderId, phone) => {
    const normalized = normalizeTrackingLookup(orderId, phone);
    if (!normalized.valid) {
      throw new Error(normalized.reason === 'order_id'
        ? 'შეკვეთის კოდი არასწორია.'
        : 'ტელეფონის ნომერი უნდა შეიცავდეს 9–15 ციფრს.');
    }
    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/rpc/lookup_order_for_tracking`,
      {
        method: 'POST',
        headers: await getSupabaseHeaders({ authenticated: true }),
        body: JSON.stringify({ p_order_id: normalized.orderId, p_phone: normalized.phone })
      }
    );

    if (!response.ok) {
      const errorBody = await response.text().catch(() => '');
      throw new Error(errorBody || 'შეკვეთის მოძებნა ვერ მოხერხდა.');
    }

    const result = await response.json();
    if (result?.rateLimited === true) {
      throw new Error('ORDER_TRACKING_RATE_LIMITED');
    }
    return result;
  };

  const fetchStorePricingSettings = async () => {
    try {
      const headers = await getSupabaseHeaders();
      const [couponResponse, deliveryResponse] = await Promise.all([
        fetch(`${SUPABASE_URL}/rest/v1/store_coupons?select=id,code,discount_percent,min_order_gel,active&active=eq.true&order=code.asc`, { headers }),
        fetch(`${SUPABASE_URL}/rest/v1/store_delivery_fees?select=region,fee_gel`, { headers })
      ]);

      if (couponResponse.ok) {
        const rows = await couponResponse.json();
        setCoupons(Array.isArray(rows) ? rows
          .filter((row) => row && row.active === true && typeof row.code === 'string')
          .map((row) => ({
            id: row.id,
            code: row.code.trim().toUpperCase(),
            discountPercent: Number(row.discount_percent),
            minOrderGEL: Number(row.min_order_gel) || 0,
            status: 'აქტიური'
          })) : []);
      } else {
        // Never leave stale local coupons usable when the authoritative DB request fails.
        setCoupons([]);
        setAppliedCoupon(null);
      }

      if (deliveryResponse.ok) {
        const rows = await deliveryResponse.json();
        if (Array.isArray(rows)) {
          setDeliveryFees((current) => {
            const next = { ...current };
            rows.forEach((row) => {
              if (Object.prototype.hasOwnProperty.call(next, row.region)) {
                next[row.region] = Number(row.fee_gel);
              }
            });
            return next;
          });
        }
      }
    } catch (error) {
      // A failed authoritative fetch must not leave cached coupon eligibility active.
      setCoupons([]);
      setAppliedCoupon(null);
      console.error('Store pricing settings fetch error:', error);
    }
  };

  useEffect(() => {
    fetchStorePricingSettings();
  }, []);

  useEffect(() => {
    // Product data (including potentially large product images) is fetched on
    // load and when the visitor returns to the active tab, not every 15 seconds.
    fetchProductsFromDatabase();

    const refreshProductsWhenVisible = () => {
      if (document.visibilityState === 'visible') {
        fetchProductsFromDatabase();
      }
    };
    document.addEventListener('visibilitychange', refreshProductsWhenVisible);

    // An access/principal transition invalidates the previous finance ledger.
    setAdminOrdersReady(false);
    setAdminOrdersError('');
    setAdminOrdersVerifiedPrincipal(null);
    if (!hasOrdersAccess) {
      adminOrdersSessionActive.current = false;
      adminOrdersSessionVersion.current += 1;
      // Never retain private administrator order snapshots after access is lost.
      setOrders([]);
      return () => document.removeEventListener('visibilitychange', refreshProductsWhenVisible);
    }

    adminOrdersSessionActive.current = true;
    adminOrdersSessionVersion.current += 1;
    setOrders([]);
    // Realtime delivers new/updated orders immediately. Keep the 15-second
    // refresh as a recovery path if the websocket disconnects or an event is missed.
    fetchOrders();
    const orderChannel = supabase
      .channel('geostore-admin-orders')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'orders' },
        () => {
          // Re-fetch through the authenticated REST path so RLS and
          // session-version checks remain active; never trust event payloads.
          void fetchOrders();
        }
      )
      .subscribe((status) => {
        if (status === 'SUBSCRIBED' && adminOrdersSessionActive.current) {
          void fetchOrders();
        }
      });
    const interval = setInterval(fetchOrders, 15000);

    return () => {
      adminOrdersSessionActive.current = false;
      adminOrdersSessionVersion.current += 1;
      clearInterval(interval);
      void supabase.removeChannel(orderChannel);
      document.removeEventListener('visibilitychange', refreshProductsWhenVisible);
    };
  }, [adminLoggedIn, adminAccess, hasOrdersAccess, currentUser?.id]);

  useEffect(() => {
    try {
      localStorage.setItem(
        'geostore_users_list',
        JSON.stringify(usersList)
      );
    } catch {
      // localStorage შეიძლება მიუწვდომელი იყოს.
    }
  }, [usersList]);

  useEffect(() => {
    try {
      localStorage.setItem(
        'geostore_products',
        JSON.stringify(products)
      );
    } catch {}
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem(
        'geostore_cats',
        JSON.stringify(categories)
      );
    } catch {}
  }, [categories]);

  useEffect(() => {
    try {
      localStorage.setItem(
        'geostore_vendors',
        JSON.stringify(vendorsList)
      );
    } catch {}
  }, [vendorsList]);

  useEffect(() => {
    const activeOwner = activeCartOwnerRef.current;
    if (!canPersistCartForOwner({
      authLoading,
      activeOwner,
      currentUserId: currentUser?.id
    })) return;
    try {
      localStorage.setItem(
        getCartStorageKey(activeOwner.userId),
        JSON.stringify(sanitizeCartSnapshot(cart))
      );
    } catch {}
  }, [cart, currentUser?.id, authLoading]);

  useEffect(() => {
    const activeOwner = activeCartOwnerRef.current;
    if (!canPersistCartForOwner({ authLoading, activeOwner, currentUserId: currentUser?.id })) return;
    try {
      localStorage.setItem(
        getUserScopedCollectionStorageKey('geostore_wishlist', activeOwner.userId),
        JSON.stringify(sanitizeProductCollection(wishlist, 100))
      );
    } catch {}
  }, [wishlist, currentUser?.id, authLoading]);

  useEffect(() => {
    const activeOwner = activeCartOwnerRef.current;
    if (!canPersistCartForOwner({ authLoading, activeOwner, currentUserId: currentUser?.id })) return;
    try {
      localStorage.setItem(
        getUserScopedCollectionStorageKey('geostore_comparison', activeOwner.userId),
        JSON.stringify(sanitizeProductCollection(comparisonList, 4))
      );
    } catch {}
  }, [comparisonList, currentUser?.id, authLoading]);

  useEffect(() => {
    try {
      localStorage.setItem(
        'geostore_coupons',
        JSON.stringify(coupons)
      );
    } catch {}
  }, [coupons]);

  useEffect(() => {
    try {
      localStorage.setItem(
        'geostore_site_settings',
        JSON.stringify(siteSettings)
      );
    } catch {}
  }, [siteSettings]);

  useEffect(() => {
    try {
      localStorage.setItem(
        'geostore_delivery_fees',
        JSON.stringify(deliveryFees)
      );
    } catch {}
  }, [deliveryFees]);

  useEffect(() => {
    try {
      localStorage.setItem(
        'geostore_banners',
        JSON.stringify(bannersList)
      );
    } catch {}
  }, [bannersList]);

  const cartSubtotalGEL = useMemo(() => calculateCartSubtotalGEL(
    quickBuyProduct ? [quickBuyProduct] : cart
  ), [cart, quickBuyProduct]);

  const currentDeliveryCost = useMemo(() => {
    if (selectedRegion === 'tbilisi') {
      return deliveryFees.tbilisi;
    }

    if (selectedRegion === 'bigCities') {
      return deliveryFees.bigCities;
    }

    return deliveryFees.other;
  }, [selectedRegion, deliveryFees]);

  const eligibleAppliedCoupon = useMemo(() => {
    if (!appliedCoupon) return null;
    const minimum = Number(appliedCoupon.minOrderGEL ?? 0);
    return Number.isFinite(minimum) && minimum >= 0 && cartSubtotalGEL >= minimum
      ? appliedCoupon
      : null;
  }, [appliedCoupon, cartSubtotalGEL]);

  const cartTotalGEL = useMemo(() => calculateCheckoutTotals({
    subtotal: cartSubtotalGEL,
    discountPercent: eligibleAppliedCoupon?.discountPercent,
    deliveryFee: currentDeliveryCost
  }).totalGEL, [cartSubtotalGEL, eligibleAppliedCoupon, currentDeliveryCost]);

  const handleApplyCoupon = (e) => {
    e.preventDefault();

    const cleanCode = promoInput.trim().toUpperCase();

    if (!cleanCode) return;

    const found = (Array.isArray(coupons) ? coupons : []).find(
      (coupon) =>
        typeof coupon?.code === 'string' &&
        coupon.code.trim().toUpperCase() === cleanCode &&
        (coupon.status === 'აქტიური' || !coupon.status)
    );

    const discountPercent = Number(found?.discountPercent);
    const minOrderGEL = Number(found?.minOrderGEL ?? 0);
    if (
      found &&
      Number.isFinite(discountPercent) &&
      discountPercent > 0 &&
      discountPercent <= 100 &&
      Number.isFinite(minOrderGEL) &&
      minOrderGEL >= 0
    ) {
      if (cartSubtotalGEL < minOrderGEL) {
        const message = currentLang === 'en'
          ? `This coupon requires a minimum product subtotal of ${minOrderGEL} ₾.`
          : currentLang === 'ru'
            ? `Для этого купона минимальная сумма товаров — ${minOrderGEL} ₾.`
            : `ამ კუპონისთვის პროდუქციის მინიმალური ღირებულებაა ${minOrderGEL} ₾.`;
        showToast(message);
        return;
      }

      setAppliedCoupon({ ...found, discountPercent, minOrderGEL });
      showToast(`🎉 პრომო-კოდი გააქტიურდა (-${discountPercent}%)!`);
      setPromoInput('');
    } else {
      setAppliedCoupon(null);
      alert(currentLang === 'en' ? 'Invalid or inactive coupon code.' : currentLang === 'ru' ? 'Недействительный или отключённый промокод.' : 'არასწორი ან გაუქმებული პრომო-კოდი!');
    }
  };

  const addToCart = (product, quantity = 1) => {
    const requestedQuantity = Number(quantity);
    if (!Number.isInteger(requestedQuantity) || requestedQuantity < 1 || requestedQuantity > 100) {
      showToast(getCartFeedbackMessage(currentLang, 'invalidQuantity'), 'error');
      return false;
    }

    const selectedSize = String(product?.selectedSize || '').trim();
    const selectedColor = String(product?.selectedColor || '').trim();
    const customVariantId = String(product?.customVariantId || '').trim();
    const customVariant = customVariantId ? getCustomProductVariant(product, customVariantId) : null;
    const sizeColorInventory = hasSizeColorInventory(product);
    const sizeColorVariant = sizeColorInventory
      ? getProductSizeColorVariant(product, selectedSize, selectedColor)
      : null;
    const selectedInventoryVariant = customVariant || sizeColorVariant;
    const allowedSizes = getAvailableProductSizes(product);
    const allowedColors = getAvailableProductColors(product);

    if (selectedSize && !allowedSizes.includes(selectedSize)) {
      showToast(getCartFeedbackMessage(currentLang, 'invalidSize'), 'error');
      return false;
    }
    if (selectedColor && !allowedColors.includes(selectedColor)) {
      showToast(getCartFeedbackMessage(currentLang, 'invalidColor'), 'error');
      return false;
    }
    if (sizeColorInventory && (
      !sizeColorVariant ||
      sizeColorVariant.stock <= 0 ||
      sizeColorVariant.id !== customVariantId
    )) {
      showToast(getCartFeedbackMessage(currentLang, 'invalidCombination'), 'error');
      return false;
    }
    if (customVariantId && !selectedInventoryVariant) {
      showToast(getCartFeedbackMessage(currentLang, 'unavailableVariant'), 'error');
      return false;
    }
    if (hasCustomProductVariants(product) && !customVariant) {
      showToast(getCartFeedbackMessage(currentLang, 'selectVariant'), 'error');
      return false;
    }

    // Use the latest cart snapshot synchronously so rapid taps cannot
    // bypass stock limits before React has committed the previous update.
    const result = addProductToCart(cartRef.current, {
      ...product,
      selectedSize: selectedSize || null,
      selectedColor: selectedColor || null,
      customVariantId: selectedInventoryVariant?.id || null,
      customVariantName: selectedInventoryVariant?.name || '',
      stock: selectedInventoryVariant ? selectedInventoryVariant.stock : product.stock
    }, requestedQuantity);

    if (!result.valid) {
      if (result.reason === 'stock') {
        showToast(getCartFeedbackMessage(currentLang, 'outOfStock'), 'error');
      } else if (result.reason === 'limit') {
        showToast(getCartFeedbackMessage(currentLang, 'stockLimit', { remaining: result.remaining }), 'error');
      } else {
        showToast(getCartFeedbackMessage(currentLang, 'invalidQuantity'), 'error');
      }
      return false;
    }

    cartRef.current = result.cart;
    setCart(result.cart);
    showToast(getCartFeedbackMessage(currentLang, 'added', { name: product.name }), 'success', 'cartAdded');
    return true;
  };

  const changeCartQuantity = (item, nextQuantity) => {
    const currentProduct = products.find(product => String(product.id) === String(item.id));
    const currentVariant = item.customVariantId ? getCustomProductVariant(currentProduct, item.customVariantId) : null;
    const result = updateProductCartQuantity(cartRef.current, {
      ...item,
      // Never trust the stock snapshot stored in localStorage when the live
      // product or selected custom variant has disappeared from the catalogue.
      stock: getCurrentCartItemStock(currentProduct, item)
    }, nextQuantity);
    if (!result.valid) {
      if (result.reason === 'limit') {
        showToast(currentLang === 'en' ? 'No more stock is available.' : currentLang === 'ru' ? 'Больше товара нет в наличии.' : 'მარაგში მეტი რაოდენობა აღარ არის.');
      }
      return;
    }
    cartRef.current = result.cart;
    setCart(result.cart);
  };

  const removeFromCart = (item) => {
    const nextCart = removeProductFromCart(cartRef.current, item);
    cartRef.current = nextCart;
    setCart(nextCart);
  };

  const planSyncedCartRestore=(line,scope)=>{
    const now=wishlistSyncScopeRef.current;
    if(!CART_SYNC_ENABLED||now.authLoading||now.ownerId!==scope.ownerId||now.epoch!==scope.epoch||activeCartOwnerRef.current.userId!==scope.ownerId||catalogueVerifiedEpoch!==productsAccessEpoch.current||orderSubmitLock.current||isCheckoutOpen||pendingCheckoutRef.current)return {status:'blocked'};
    try{if(window.sessionStorage.getItem('geostore.pendingCheckout'))return {status:'blocked'};}catch{return {status:'blocked'};}
    return planCartReviewRestore(cartRef.current,line,products);
  };
  const restoreSyncedCartLine=(line,scope,expected)=>{
    const plan=planSyncedCartRestore(line,scope);
    if(plan.status!=='ready'||!matchesCartRestorePreview(expected,plan.preview))return false;
    try{
      // Never silently replace a cart written by another tab since this view loaded.
      const key=getCartStorageKey(scope.ownerId),raw=window.localStorage.getItem(key);
      if(raw===null||JSON.stringify(sanitizeCartSnapshot(JSON.parse(raw)))!==JSON.stringify(sanitizeCartSnapshot(cartRef.current)))return false;
      window.localStorage.setItem(key,JSON.stringify(plan.cart));
    }catch{return false;}
    cartRef.current=plan.cart;setCart(plan.cart);return true;
  };
  const importSyncedFavorite=(id,scope)=>{
    if(!WISHLIST_SYNC_ENABLED)return false;
    const now=wishlistSyncScopeRef.current;
    if(now.authLoading||now.ownerId!==scope.ownerId||now.epoch!==scope.epoch||activeCartOwnerRef.current.userId!==scope.ownerId||catalogueVerifiedEpoch!==productsAccessEpoch.current)return false;
    const current=wishlistRef.current;
    if(current.some(item=>item.id===id))return true;
    if(current.length>=100)return false;
    const product=products.find(p=>p.id===id&&p.isPublished!==false&&p.is_published!==false);
    if(!product)return false;
    const next=sanitizeProductCollection([...current,product],100);
    if(!next.some(p=>p.id===id))return false;
    try{window.localStorage.setItem(getUserScopedCollectionStorageKey('geostore_wishlist',scope.ownerId),JSON.stringify(next));}
    catch{return false;}
    setWishlist(next);return true;
  };
  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.some(
        (item) => item.id === product.id
      );

      if (exists) {
        showToast('წაიშალა სურვილების სიიდან');

        return prev.filter(
          (item) => item.id !== product.id
        );
      }

      showToast('❤️ დაემატა სურვილების სიაში!', 'success', 'wishlistAdded');

      return [...prev, product];
    });
  };

  const toggleComparison = (product) => {
    setComparisonList((prev) => {
      const exists = prev.some(
        (item) => item.id === product.id
      );

      if (exists) {
        showToast('წაიშალა შედარების სიიდან');

        return prev.filter(
          (item) => item.id !== product.id
        );
      }

      if (prev.length >= 4) {
        alert(
          'შედარებაში შესაძლებელია მაქსიმუმ 4 პროდუქტის დამატება!'
        );

        return prev;
      }

      showToast('⚖️ დაემატა შედარების სიაში!');

      return [...prev, product];
    });
  };

  const handleFindSavedProduct = (product) => {
    // Match by stable ID, not a non-unique name or persisted price/stock snapshot.
    const currentProduct = findCurrentSavedProduct(products, product);
    if (!currentProduct) {
      showToast(currentLang === 'en' ? 'This product is no longer available in the catalog.' :
        currentLang === 'ru' ? 'Товар больше не доступен в каталоге.' : 'ეს პროდუქტი კატალოგში აღარ არის.');
      return false;
    }
    setSelectedCategory('ყველა');
    setSearchQuery('');
    setRequestedSavedProductId(String(currentProduct.id));
    setActiveTab('store');
    setIsComparisonOpen(false);
    return true;
  };

  const handleAddSavedProduct = (savedProduct) => {
    const currentProduct = findCurrentSavedProduct(products, savedProduct);
    if (!currentProduct) {
      showToast(currentLang === 'en' ? 'This product is no longer available in the catalog.' :
        currentLang === 'ru' ? 'Товар больше не доступен в каталоге.' : 'ეს პროდუქტი კატალოგში აღარ არის.');
      return false;
    }
    return hasProductVariantOptions(currentProduct) ? handleFindSavedProduct(currentProduct) : addToCart(currentProduct);
  };

  const handleShareWishlist = () => {
    if (wishlist.length === 0) {
      alert('სურვილების სია ცარიელია!');
      return;
    }

    const wishlistText =
      `🎁 ჩემი ფავორიტი პროდუქტების სია GEOSTORE-დან:\n` +
      wishlist
        .map(
          (w, idx) =>
            `${idx + 1}. ${w.name} - ${w.priceGEL} ₾`
        )
        .join('\n') +
      `\n\nაღმოაჩინე საუკეთესო ტექნოლოგიები!`;

    if (navigator.clipboard) {
      navigator.clipboard
        .writeText(wishlistText)
        .then(() => {
          showToast(
            '📋 სურვილების სიის ტექსტი დაკოპირდა ბუფერში!'
          );
        })
        .catch(() => {
          alert(wishlistText);
        });
    } else {
      alert(wishlistText);
    }
  };

  const passkeyMessage = (success) => success
    ? (currentLang==='en'?'Passkey registered.':currentLang==='ru'?'Ключ доступа зарегистрирован.':'სწრაფი შესვლის გასაღები დაემატა.')
    : (currentLang==='en'?'Passkey could not be verified. Try again or use your password.':currentLang==='ru'?'Не удалось проверить ключ доступа. Повторите попытку или используйте пароль.':'სწრაფი შესვლის დადასტურება ვერ მოხერხდა. სცადე ხელახლა ან გამოიყენე პაროლი.');
  const handleRegisterPasskey = async () => {
    const owner=currentUser?.id;
    const epoch=customerPrivateEpochRef.current;
    const stillCurrent=()=>customerPrivateEpochRef.current===epoch&&activeCartOwnerRef.current.userId===owner;
    if(!passkeyAvailable||!owner||authLoading||adminLoggedIn||authSubmitLock.current||!stillCurrent())return;
    authSubmitLock.current=true;setPasskeyBusy(true);setPasskeyFeedback('');
    try{
      await registerCustomerPasskey(supabase.auth,owner,()=>{
        if(!stillCurrent())throw new Error('passkey_session_changed');
        return coordinatedAuth('registerPasskey');
      });
      if(stillCurrent()){setPasskeyFeedback(passkeyMessage(true));setPasskeyRevision(value=>value+1);}
    }catch{if(stillCurrent())setPasskeyFeedback(passkeyMessage(false));}
    finally{authSubmitLock.current=false;setPasskeyBusy(false);}
  };
  const handleManageCustomerPasskeys = async (action,options) => {
    const owner=currentUser?.id;
    const epoch=customerPrivateEpochRef.current;
    const stillCurrent=()=>customerPrivateEpochRef.current===epoch&&activeCartOwnerRef.current.userId===owner;
    if(!passkeyAvailable||!owner||authLoading||adminLoggedIn||authSubmitLock.current||!stillCurrent())throw new Error('passkey_unavailable');
    authSubmitLock.current=true;setPasskeyBusy(true);
    try{
      const task=()=>manageCustomerPasskeys(supabase.auth,owner,action,options,stillCurrent);
      return await (ADMIN_MFA_ROLLOUT_ENABLED?runAdminAuthExclusive(task):task());
    }finally{authSubmitLock.current=false;setPasskeyBusy(false);}
  };
  const handlePasskeySignIn = async () => {
    if(!passkeyAvailable||currentUser?.id||authLoading||authMode!=='login'||authSubmitLock.current)return;
    authSubmitLock.current=true;setPasskeyBusy(true);setPasskeyFeedback('');
    try{
      const {data,error}=await supabase.auth.getSession();
      if(error||data?.session)throw new Error('passkey_session_changed');
      await signInCustomerPasskey(()=>coordinatedAuth('signInWithPasskey'));
      // SIGNED_IN from the Auth SDK is the only authority for account state.
      // Existing permission resolution and admin MFA remain unchanged.
      setIsAuthOpen(false);
      setAuthForm({name:'',phone:'',email:'',password:''});
    }catch{setPasskeyFeedback(passkeyMessage(false));}
    finally{authSubmitLock.current=false;setPasskeyBusy(false);}
  };

  // Supabase Auth რეგისტრაცია და შესვლა.
  const handleAuthSubmit = async (e) => {
    e.preventDefault();

    // Safari and password managers may autofill DOM fields without a React change event.
    const loginFields = authMode === 'login' ? readLoginFields(e.currentTarget, authForm) : null;
    const email = loginFields ? loginFields.email : authForm.email.trim().toLowerCase();
    const password = loginFields ? loginFields.password : authForm.password;

    if ((authMode !== 'reset-password' && !email) || (authMode !== 'reset-request' && !password)) {
      alert(currentLang === 'en' ? 'Enter your email and password.' : currentLang === 'ru' ? 'Введите электронную почту и пароль.' : 'შეიყვანეთ ელ-ფოსტა და პაროლი.');
      return;
    }

    if (authMode === 'reset-request' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert(currentLang === 'en' ? 'Enter a valid email address.' : currentLang === 'ru' ? 'Введите корректный адрес электронной почты.' : 'შეიყვანეთ სწორი ელ-ფოსტა.');
      return;
    }

    if (authMode === 'reset-request') {
      if (authSubmitLock.current) return;
      authSubmitLock.current = true;
      try {
        const { error } = await coordinatedAuth('resetPasswordForEmail', email, {
          redirectTo: 'https://geostore.vercel.app/'
        });
        if (error) throw error;
        setIsAuthOpen(false);
        showToast(currentLang === 'en'
          ? 'If an account exists for this email, a password reset link has been sent.'
          : currentLang === 'ru'
            ? 'Если аккаунт с таким адресом существует, ссылка для сброса пароля отправлена.'
            : 'თუ ამ ელ-ფოსტით ანგარიში არსებობს, პაროლის აღდგენის ბმული გამოგზავნილია.');
      } catch (error) {
        console.error('Password reset request failed:', error);
        alert(currentLang === 'en' ? 'Could not send the reset email. Please try again later.' : currentLang === 'ru' ? 'Не удалось отправить письмо. Попробуйте позже.' : 'აღდგენის წერილის გაგზავნა ვერ მოხერხდა. სცადეთ მოგვიანებით.');
      } finally {
        authSubmitLock.current = false;
      }
      return;
    }

    if (password.length < (authMode === 'reset-password' || authMode === 'register' ? 10 : 6)) {
      alert(authMode === 'reset-password' || authMode === 'register' ? (currentLang === 'en' ? 'Password must contain at least 10 characters.' : currentLang === 'ru' ? 'Пароль должен содержать не менее 10 символов.' : 'პაროლი უნდა შეიცავდეს მინიმუმ 10 სიმბოლოს.') : (currentLang === 'en' ? 'Password must contain at least 6 characters.' : currentLang === 'ru' ? 'Пароль должен содержать не менее 6 символов.' : 'პაროლი უნდა შეიცავდეს მინიმუმ 6 სიმბოლოს.'));
      return;
    }

    // Prevent duplicate Supabase auth requests from rapid taps or repeated submits.
    if (authSubmitLock.current) return;
    authSubmitLock.current = true;

    try {
      if (authMode === 'reset-password') {
        const passwordCheck = validateRegistrationPassword(password);
        if (!passwordCheck.valid) {
          const message = currentLang === 'en'
            ? 'Use at least 10 characters with uppercase, lowercase, a number and a symbol.'
            : currentLang === 'ru'
              ? 'Используйте не менее 10 символов, включая заглавные и строчные буквы, цифру и символ.'
              : 'გამოიყენეთ მინიმუმ 10 სიმბოლო, დიდი და პატარა ასოებით, ციფრითა და სპეციალური სიმბოლოთი.';
          alert(message);
          return;
        }
        const pwned = await checkPwnedPassword(password);
        if (!pwned.valid) {
          alert(currentLang === 'en' ? 'Choose a different password; this password is unsafe or could not be checked.' : currentLang === 'ru' ? 'Выберите другой пароль: этот пароль небезопасен или его не удалось проверить.' : 'აირჩიეთ სხვა პაროლი — ეს პაროლი არასაიმედოა ან მისი შემოწმება ვერ მოხერხდა.');
          return;
        }
        const { error } = await coordinatedAuth('updateUser', { password });
        if (error) throw error;
        const { error: signOutError } = await coordinatedAuth('signOut');
        if (signOutError) throw signOutError;
        setCurrentUser(null);
        setAdminAccess(EMPTY_ADMIN_ACCESS);
        setAdminLoggedIn(false);
        setActiveTab('store');
        setAuthMode('login');
        setAuthForm({ name: '', phone: '', email: '', password: '' });
        setIsAuthOpen(false);
        showToast(currentLang === 'en' ? 'Password updated. Please sign in again.' : currentLang === 'ru' ? 'Пароль обновлён. Войдите снова.' : 'პაროლი განახლდა. გთხოვთ, ხელახლა შეხვიდეთ.');
      } else if (authMode === 'register') {
        const passwordCheck = validateRegistrationPassword(password);
        if (!passwordCheck.valid) {
          const passwordMessages = {
            length: {
              ka: 'პაროლი უნდა შეიცავდეს მინიმუმ 10 სიმბოლოს.',
              en: 'Password must contain at least 10 characters.',
              ru: 'Пароль должен содержать не менее 10 символов.'
            },
            lowercase: {
              ka: 'პაროლში დაამატეთ მინიმუმ ერთი პატარა ლათინური ასო.',
              en: 'Add at least one lowercase letter.',
              ru: 'Добавьте хотя бы одну строчную латинскую букву.'
            },
            uppercase: {
              ka: 'პაროლში დაამატეთ მინიმუმ ერთი დიდი ლათინური ასო.',
              en: 'Add at least one uppercase letter.',
              ru: 'Добавьте хотя бы одну заглавную латинскую букву.'
            },
            number: {
              ka: 'პაროლში დაამატეთ მინიმუმ ერთი ციფრი.',
              en: 'Add at least one number.',
              ru: 'Добавьте хотя бы одну цифру.'
            },
            symbol: {
              ka: 'პაროლში დაამატეთ მინიმუმ ერთი სპეციალური სიმბოლო.',
              en: 'Add at least one special character.',
              ru: 'Добавьте хотя бы один специальный символ.'
            },
            common: {
              ka: 'ეს პაროლი ძალიან გავრცელებულია. აირჩიეთ განსხვავებული პაროლი.',
              en: 'This password is too common. Choose a different password.',
              ru: 'Этот пароль слишком распространён. Выберите другой пароль.'
            }
          };
          alert(passwordMessages[passwordCheck.reason]?.[currentLang] || passwordMessages.length.ka);
          return;
        }

        const pwnedPasswordCheck = await checkPwnedPassword(password);
        if (!pwnedPasswordCheck.valid) {
          const pwnedMessages = {
            pwned: {
              ka: 'ეს პაროლი ცნობილია მონაცემთა გაჟონვებიდან. უსაფრთხოებისთვის აირჩიეთ სხვა პაროლი.',
              en: 'This password appears in known data breaches. Choose a different password.',
              ru: 'Этот пароль найден в известных утечках данных. Выберите другой пароль.'
            },
            unavailable: {
              ka: 'პაროლის უსაფრთხოების შემოწმება დროებით ვერ შესრულდა. სცადეთ ხელახლა.',
              en: 'The password safety check is temporarily unavailable. Please try again.',
              ru: 'Проверка безопасности пароля временно недоступна. Попробуйте ещё раз.'
            }
          };
          alert(pwnedMessages[pwnedPasswordCheck.reason]?.[currentLang] || pwnedMessages.unavailable.ka);
          return;
        }

        const name = authForm.name.trim();
        const phone = authForm.phone.trim();

        if (name.length < 2 || name.length > 100 || /[\u0000-\u001f\u007f]/.test(name)) {
          alert(currentLang === 'en' ? 'Name must contain 2–100 valid characters.' : currentLang === 'ru' ? 'Имя должно содержать 2–100 допустимых символов.' : 'სახელი უნდა შეიცავდეს 2–100 დასაშვებ სიმბოლოს.');
          return;
        }
        const normalizedPhone = phone.replace(/\D/g, '');
        if (!/^\+?[0-9()\s-]+$/.test(phone) || !/^\d{9,15}$/.test(normalizedPhone)) {
          alert(currentLang === 'en' ? 'Enter a valid phone number with 9–15 digits.' : currentLang === 'ru' ? 'Введите корректный номер телефона из 9–15 цифр.' : 'შეიყვანეთ სწორი ტელეფონის ნომერი 9–15 ციფრით.');
          return;
        }

        const { data, error } = await coordinatedAuth('signUp', {
          email,
          password,
          options: {
            data: {
              name,
              phone
            }
          }
        });

        if (error) {
          throw error;
        }

        // თუ Supabase-ში Email Confirmation ჩართულია,
        // მომხმარებელი შესული არ არის მანამ, სანამ სესია არ შეიქმნება.
        if (data.session && data.user) {
          setCurrentUser(normalizeAuthUser(data.user));
          setIsAuthOpen(false);

          setAuthForm({
            name: '',
            phone: '',
            email: '',
            password: ''
          });

          showToast(currentLang === 'en' ? '🎉 Registration successful!' : currentLang === 'ru' ? '🎉 Регистрация прошла успешно!' : '🎉 რეგისტრაცია წარმატებულია!');
        } else {
          setIsAuthOpen(false);

          setAuthForm({
            name: '',
            phone: '',
            email: '',
            password: ''
          });

          alert(
            currentLang === 'en' ? 'Registration received. Check your email and confirm your account to finish signing in.' : currentLang === 'ru' ? 'Заявка на регистрацию принята. Проверьте почту и подтвердите аккаунт, чтобы завершить вход.' : 'რეგისტრაცია მიღებულია. შესვლის დასასრულებლად შეამოწმეთ ელ-ფოსტა და დაადასტურეთ ანგარიში.'
          );
        }
      } else {
        const { data, error } =
          await coordinatedAuth('signInWithPassword', {
            email,
            password
          });

        if (error) {
          throw error;
        }

        if (!data.session || !data.user) {
          throw new Error(
            currentLang === 'en' ? 'Could not create a sign-in session. Please try again.' : currentLang === 'ru' ? 'Не удалось создать сеанс входа. Попробуйте еще раз.' : 'ავტორიზაციის სესია ვერ შეიქმნა. სცადეთ ხელახლა.'
          );
        }

        setCurrentUser(normalizeAuthUser(data.user));
        setIsAuthOpen(false);

        setAuthForm({
          name: '',
          phone: '',
          email: '',
          password: ''
        });

        showToast(currentLang === 'en' ? '🔑 Signed in successfully!' : currentLang === 'ru' ? '🔑 Вход выполнен успешно!' : '🔑 ავტორიზაცია წარმატებულია!');
        // Only an explicitly selected, successful password login may offer native storage.
        // Do not block authentication or write passwords to app storage.
        if (loginFields?.offerSave) void offerBrowserPasswordSave(window,{email,password});
      }
    } catch (error) {
      console.error('Supabase authentication error:', error);

      const message = error?.message || '';

      if (
        message.toLowerCase().includes('invalid login credentials')
      ) {
        alert(currentLang === 'en' ? 'Incorrect email or password.' : currentLang === 'ru' ? 'Неверная почта или пароль.' : 'არასწორი ელ-ფოსტა ან პაროლი.');
      } else if (
        message.toLowerCase().includes('user already registered')
      ) {
        alert(currentLang === 'en' ? 'This email is already registered. Please sign in.' : currentLang === 'ru' ? 'Этот адрес электронной почты уже зарегистрирован. Войдите в аккаунт.' : 'ეს ელ-ფოსტა უკვე რეგისტრირებულია. სცადეთ შესვლა.');
      } else if (
        message.toLowerCase().includes('email not confirmed')
      ) {
        alert(currentLang === 'en' ? 'Please confirm your email address first.' : currentLang === 'ru' ? 'Сначала подтвердите адрес электронной почты.' : 'გთხოვთ, ჯერ დაადასტუროთ ელ-ფოსტა.');
      } else if (
        message.toLowerCase().includes('email rate limit') ||
        message.toLowerCase().includes('too many requests')
      ) {
        alert(currentLang === 'en' ? 'Too many attempts. Please wait a few minutes and try again.' : currentLang === 'ru' ? 'Слишком много попыток. Подождите несколько минут и повторите.' : 'ძალიან ბევრი მცდელობაა. მოიცადეთ რამდენიმე წუთი და სცადეთ ხელახლა.');
      } else if (
        message.toLowerCase().includes('signup is disabled') ||
        message.toLowerCase().includes('signups not allowed')
      ) {
        alert(currentLang === 'en' ? 'New registrations are temporarily unavailable.' : currentLang === 'ru' ? 'Новая регистрация временно недоступна.' : 'ახალი რეგისტრაცია დროებით მიუწვდომელია.');
      } else if (
        message.toLowerCase().includes('password should be at least') ||
        message.toLowerCase().includes('weak password')
      ) {
        alert(currentLang === 'en' ? 'Choose a stronger password with at least 10 characters and mixed character types.' : currentLang === 'ru' ? 'Выберите более надёжный пароль длиной не менее 10 символов с разными типами символов.' : 'აირჩიეთ უფრო ძლიერი პაროლი — მინიმუმ 10 სიმბოლო, დიდი და პატარა ასო, ციფრი და სპეციალური სიმბოლო.');
      } else {
        alert(
          currentLang === 'en' ? `Sign-in error: ${message || 'Unknown error'}` : currentLang === 'ru' ? `Ошибка входа: ${message || 'Неизвестная ошибка'}` : `ავტორიზაციის შეცდომა: ${message || 'უცნობი შეცდომა'}`
        );
      }
    } finally {
      authSubmitLock.current = false;
    }
  };

  const handleLogout = async () => {
    if(passkeyBusy||authSubmitLock.current)return;
    try {
      const { error } = await coordinatedAuth('signOut');

      if (error) {
        throw error;
      }

      setCurrentUser(null);
      setAdminAccess(EMPTY_ADMIN_ACCESS);
      setAdminLoggedIn(false);
      setOrders([]);
      setMyOrders([]);
      setCheckoutForm({ name: '', phone: '', email: '', address: '' });
      setAuthForm({ name: '', phone: '', email: '', password: '' });
      setAppliedCoupon(null);
      setPromoInput('');
      setActiveTab('store');

      showToast(currentLang === 'en' ? 'Signed out successfully.' : currentLang === 'ru' ? 'Вы успешно вышли из аккаунта.' : 'ანგარიშიდან წარმატებით გამოხვედით.');
    } catch (error) {
      console.error('Supabase logout error:', error);

      alert(
        currentLang === 'en' ? 'Could not sign out. Please try again.' : currentLang === 'ru' ? 'Не удалось выйти из аккаунта. Попробуйте еще раз.' : 'ანგარიშიდან გამოსვლა ვერ მოხერხდა. სცადეთ ხელახლა.'
      );
    }
  };

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setAdminError('');
    const start=mfaScopeRef.current;
    const current=()=>!ADMIN_MFA_ROLLOUT_ENABLED||isMfaScopeCurrent(start,mfaScopeRef.current);
    try {
      const { data, error } = await supabase.auth.getUser();
      if(!current())return;
      if (error) throw error;

      const access = await resolveAdminAccess(data?.user);
      if(!current())return;
      if (!hasAnyAdminAccess(access)) {
        setAdminAccess(EMPTY_ADMIN_ACCESS);
        setAdminLoggedIn(false);
        setAdminError('ამ ანგარიშს ადმინისტრატორის ან თანამშრომლის აქტიური უფლებები არ აქვს.');
        return;
      }

      setAdminAccess(access);
      setAdminLoggedIn(true);
      setActiveTab('admin');
      showToast(access.is_admin
        ? '🔓 მთავარი ადმინისტრატორის წვდომა დადასტურებულია.'
        : '🔓 თანამშრომლის წვდომა დადასტურებულია.');
    } catch (error) {
      if(!current())return;
      setAdminAccess(EMPTY_ADMIN_ACCESS);
      setAdminLoggedIn(false);
      setAdminError(error.message || 'ვერ მოხერხდა ანგარიშის შემოწმება.');
    }
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    // Synchronous lock prevents rapid double taps before React rerenders.
    if (orderSubmitLock.current) return;
    orderSubmitLock.current = true;
    const checkoutStartEpoch = checkoutOwnerEpochRef.current;
    const checkoutStartOwnerId = activeCartOwnerRef.current.userId;
    const checkoutStartCart=captureCheckoutCart(cartRef.current);
    const checkoutWasQuickBuy=Boolean(quickBuyProduct);
    const cartChangedMessage=currentLang==='en'?'Your cart changed. Review it before placing the order.':currentLang==='ru'?'Корзина изменилась. Проверьте её перед оформлением.':'კალათა შეიცვალა. შეკვეთის გაფორმებამდე გადაამოწმეთ.';
    const abandonCheckoutIfOwnerChanged = () => {
      if (isCheckoutOwnerContextCurrent({
        startEpoch: checkoutStartEpoch,
        currentEpoch: checkoutOwnerEpochRef.current,
        startOwnerId: checkoutStartOwnerId,
        currentOwnerId: activeCartOwnerRef.current.userId
      })) return false;
      // An in-flight request may already have reached the server. Never show
      // its private receipt or change the newly active user's cart.
      pendingCheckoutRef.current = null;
      try { window.sessionStorage.removeItem('geostore.pendingCheckout'); } catch {}
      orderSubmitLock.current = false;
      setIsSubmittingOrder(false);
      return true;
    };
    setIsSubmittingOrder(true);
    setCheckoutError('');
    setCheckoutErrorField(null);
    // The submit button already shows the loading state; avoid a stale toast
    // covering the order confirmation dialog after the server commits.

    const customerName = checkoutForm.name?.trim() || '';
    const customerPhone = checkoutForm.phone?.trim() || '';
    const customerEmail = checkoutForm.email?.trim().toLowerCase() || '';
    const customerAddress = checkoutForm.address?.trim() || '';

    const contactValidation = validateCheckoutContact({
      name: customerName,
      phone: customerPhone,
      email: currentUser?.email || customerEmail,
      address: customerAddress,
      requireEmail: !currentUser?.email
    });

    if (!contactValidation.valid) {
      const messages = {
        ka: {
          name: 'სახელი უნდა შეიცავდეს 2–100 სიმბოლოს.',
          phone: 'ტელეფონის ნომერი უნდა შეიცავდეს 9–15 ციფრს.',
          email: 'სტუმრის შეკვეთისთვის მიუთითეთ სწორი ელ-ფოსტა.',
          address: 'მისამართი უნდა შეიცავდეს 3–300 სიმბოლოს.'
        },
        en: {
          name: 'Name must contain 2–100 characters.',
          phone: 'Phone number must contain 9–15 digits.',
          email: 'Enter a valid email address for guest checkout.',
          address: 'Address must contain 3–300 characters.'
        },
        ru: {
          name: 'Имя должно содержать 2–100 символов.',
          phone: 'Номер телефона должен содержать 9–15 цифр.',
          email: 'Для гостевого заказа укажите корректный адрес электронной почты.',
          address: 'Адрес должен содержать 3–300 символов.'
        }
      };
      const message = (messages[currentLang] || messages.ka)[contactValidation.field];
      setCheckoutError(message);
      setCheckoutErrorField(contactValidation.field);
      showToast(message, 'error');
      setIsSubmittingOrder(false);
      orderSubmitLock.current = false;
      return;
    }

    const buildOrderItemSnapshot = (item, quantity) => {
      const catalogProduct = (products || []).find(product => String(product.id) === String(item.id));
      const rawPurchaseCost = catalogProduct?.purchaseCost ?? catalogProduct?.purchase_cost;
      const purchaseCost = rawPurchaseCost === null || rawPurchaseCost === undefined || rawPurchaseCost === ''
        ? null
        : (Number.isFinite(Number(rawPurchaseCost)) && Number(rawPurchaseCost) >= 0 ? Number(rawPurchaseCost) : null);
      return {
        id: item.id,
        name: item.name,
        image: catalogProduct?.image || item.image || item.img || '',
        // Keep the full image set in the order snapshot so historical order photos
        // remain available after the catalogue gallery is edited.
        gallery: Array.isArray(catalogProduct?.gallery)
          ? [...catalogProduct.gallery]
          : (Array.isArray(item.gallery) ? [...item.gallery] : []),
        price: Number(item.basePriceGEL ?? item.priceGEL ?? item.price) || 0,
        quantity: Number(quantity ?? 1),
        selected_size: item.selectedSize || null,
        selected_color: item.selectedColor || null,
        custom_variant_id: item.customVariantId || null,
        custom_variant_name: item.customVariantName || null,
        gift_wrap: item.giftWrap === true,
        vip_warranty: item.vipWarranty === true,
        gift_message: item.giftWrap === true ? String(item.giftMessage ?? '').trim().slice(0, 240) : '',
        purchase_cost: purchaseCost,
        category: catalogProduct?.category || item.category || '',
        vendor: catalogProduct?.vendor || item.vendor || ''
      };
    };

    const itemsToOrder = quickBuyProduct
      ? [buildOrderItemSnapshot(quickBuyProduct, 1)]
      : cartRef.current.map(item => buildOrderItemSnapshot(item, item.quantity));

    if (itemsToOrder.length === 0) {
      const message = currentLang === 'en'
        ? 'Your cart is empty. Add a product before checkout.'
        : currentLang === 'ru'
          ? 'Корзина пуста. Добавьте товар перед оформлением заказа.'
          : 'კალათა ცარიელია. დაამატეთ პროდუქტი შეკვეთამდე.';
      setCheckoutError(message);
      showToast(message, 'error');
      setIsSubmittingOrder(false);
      orderSubmitLock.current = false;
      return;
    }

    const itemValidation = validateCheckoutItems(itemsToOrder);
    if (!itemValidation.valid) {
      const messages = {
        ka: 'შეკვეთის პროდუქტების ან რაოდენობის მონაცემები არასწორია. გადაამოწმეთ კალათა.',
        en: 'Some product or quantity details are invalid. Please review your cart.',
        ru: 'Данные товара или количество указаны неверно. Проверьте корзину.'
      };
      const message = messages[currentLang] || messages.ka;
      setCheckoutError(message);
      showToast(message, 'error');
      setIsSubmittingOrder(false);
      orderSubmitLock.current = false;
      return;
    }

    const regionText =
      selectedRegion === 'tbilisi'
        ? t.tbilisiDelivery
        : selectedRegion === 'bigCities'
          ? t.bigCitiesDelivery
          : t.otherDelivery;

    let orderUserEmail = 'guest';
    let serverOrderResult = null;
    // Keep the order ID in the outer scope: it is needed after the RPC succeeds.
    let orderId = '';

    try {
      // ერთი და იგივე Supabase სესია განსაზღვრავს მომხმარებლის ელფოსტასაც
      // და Authorization ტოკენსაც, რათა RLS შემოწმება თანმიმდევრული იყოს.
      const {
        data: { session },
        error: sessionError
      } = await supabase.auth.getSession();

      if (abandonCheckoutIfOwnerChanged()) return;
      // Never silently turn a signed-in checkout into a guest order when a
      // refresh token expires, network auth fails, or another identity is read.
      if (sessionError || !validateCheckoutSessionIdentity({
        uiUserId: currentUser?.id || null,
        activeOwnerId: checkoutStartOwnerId,
        session
      }).valid) {
        throw new Error(CHECKOUT_SESSION_UNAVAILABLE);
      }

      const orderSession = session?.access_token && session?.user?.email ? session : null;

      // Refresh the public catalogue immediately before checkout. This is a
      // customer-facing stale-cart guard; the SQL RPC still rechecks price
      // and stock under row locks and remains the source of truth.
      const catalogueResponse = await fetch(
        `${SUPABASE_URL}/rest/v1/products?select=${CHECKOUT_CATALOG_SELECT}`,
        { headers: await getSupabaseHeaders() }
      );
      if (!catalogueResponse.ok) {
        throw new Error('პროდუქტების მიმდინარე ფასისა და მარაგის შემოწმება ვერ მოხერხდა. გთხოვთ, სცადოთ თავიდან.');
      }
      const latestCatalogue = await catalogueResponse.json();
      if (abandonCheckoutIfOwnerChanged()) return;
      if (!Array.isArray(latestCatalogue)) {
        throw new Error('პროდუქტების მიმდინარე მონაცემები არასწორია. გთხოვთ, სცადოთ თავიდან.');
      }
      if(!checkoutWasQuickBuy&&!checkoutCartUnchanged(checkoutStartCart,cartRef.current))throw new Error(cartChangedMessage);
      const checkoutCart = quickBuyProduct ? [quickBuyProduct] : cartRef.current;
      const reconciliation = reconcileCartWithCatalog(checkoutCart, latestCatalogue);
      if (reconciliation.hasChanges) {
        if (!quickBuyProduct) {
          cartRef.current = reconciliation.cartItems;
          setCart(reconciliation.cartItems);
        }
        setProducts((previous) => previous.map((product) => {
          const current = latestCatalogue.find((entry) => String(entry.id) === String(product.id));
          if (!current) return product;

          const latestVariants = Array.isArray(current.variants) ? current.variants : [];
          const hasSizeColorInventory = latestVariants.some((variant) => variant?.variantType === 'size_color');
          const latestStock = hasSizeColorInventory
            ? latestVariants.reduce((total, variant) => {
                const quantity = Number(variant?.stock);
                return total + (Number.isSafeInteger(quantity) && quantity > 0 ? quantity : 0);
              }, 0)
            : Math.max(0, Math.floor(Number(current.stock) || 0));

          // Keep the in-memory catalogue in sync with the exact option matrix
          // used by checkout, so customers can select a newly available variant
          // without refreshing the entire page.
          return {
            ...product,
            name: current.name || product.name,
            priceGEL: Number(current.price_gel),
            stock: latestStock,
            availableSizes: Array.isArray(current.available_sizes) ? current.available_sizes : [],
            availableColors: Array.isArray(current.available_colors) ? current.available_colors : [],
            variants: latestVariants
          };
        }));
        const changedNames = [...new Set(reconciliation.changes.map((change) => change.name).filter(Boolean))].slice(0, 3).join(', ');
        const hasVariantChange = reconciliation.changes.some((change) =>
          String(change.type || '').startsWith('variant_')
        );
        const message = currentLang === 'en'
          ? hasVariantChange
            ? `A selected size or color is no longer available for: ${changedNames}. Remove that item from your cart or choose an available option, then try again.`
            : `The price or stock changed for: ${changedNames}. Your cart has been refreshed. Please review it and place the order again.`
          : currentLang === 'ru'
            ? hasVariantChange
              ? `Выбранный размер или цвет больше недоступен для: ${changedNames}. Удалите товар из корзины или выберите доступный вариант, затем повторите заказ.`
              : `Цена или наличие изменились для: ${changedNames}. Корзина обновлена. Проверьте её и повторите оформление заказа.`
            : hasVariantChange
              ? `არჩეული ზომა ან ფერი აღარ არის ხელმისაწვდომი: ${changedNames}. წაშალეთ ეს ნივთი კალათიდან ან აირჩიეთ ხელმისაწვდომი ვარიანტი და სცადეთ თავიდან.`
              : `შეიცვალა ფასი ან მარაგი: ${changedNames}. კალათა განახლდა. გადაამოწმეთ მონაცემები და ხელახლა გააფორმეთ შეკვეთა.`;
        setCheckoutError(message);
        showToast(message, 'error');
        setIsSubmittingOrder(false);
        orderSubmitLock.current = false;
        return;
      }

      // Recheck live coupon and delivery settings immediately before order creation.
      // Any change refreshes the UI and requires the customer to confirm again.
      const pricingHeaders = await getSupabaseHeaders();
      const [freshCouponResponse, freshDeliveryResponse] = await Promise.all([
        fetch(`${SUPABASE_URL}/rest/v1/store_coupons?select=id,code,discount_percent,min_order_gel,active&active=eq.true&order=code.asc`, { headers: pricingHeaders }),
        fetch(`${SUPABASE_URL}/rest/v1/store_delivery_fees?select=region,fee_gel`, { headers: pricingHeaders })
      ]);
      if (!freshCouponResponse.ok || !freshDeliveryResponse.ok) {
        throw new Error(currentLang === 'en'
          ? 'Current delivery and coupon settings could not be verified. Please try again.'
          : currentLang === 'ru'
            ? 'Не удалось проверить актуальные условия доставки и купона. Повторите попытку.'
            : 'მიწოდებისა და კუპონის მიმდინარე პირობების შემოწმება ვერ მოხერხდა. სცადეთ თავიდან.');
      }

      const [freshCouponRows, freshDeliveryRows] = await Promise.all([
        freshCouponResponse.json(),
        freshDeliveryResponse.json()
      ]);
      if (abandonCheckoutIfOwnerChanged()) return;
      if (!Array.isArray(freshCouponRows) || !Array.isArray(freshDeliveryRows)) {
        throw new Error('Checkout pricing settings are invalid.');
      }

      const freshFees = { ...deliveryFees };
      let selectedFeeFound = false;
      freshDeliveryRows.forEach((row) => {
        if (!Object.prototype.hasOwnProperty.call(freshFees, row.region)) return;
        const fee = Number(row.fee_gel);
        if (!Number.isFinite(fee) || fee < 0) return;
        freshFees[row.region] = fee;
        if (row.region === selectedRegion) selectedFeeFound = true;
      });
      if (!selectedFeeFound) {
        throw new Error(currentLang === 'en'
          ? 'Delivery price for the selected region is unavailable. Please contact support.'
          : currentLang === 'ru'
            ? 'Стоимость доставки для выбранного региона недоступна. Свяжитесь с поддержкой.'
            : 'არჩეული რეგიონის მიწოდების ფასი ვერ მოიძებნა. დაუკავშირდით მხარდაჭერას.');
      }

      const freshCoupons = freshCouponRows.map((row) => ({
        id: row.id,
        code: row.code,
        discountPercent: Number(row.discount_percent),
        minOrderGEL: Number(row.min_order_gel) || 0,
        status: row.active ? 'აქტიური' : 'გამორთული'
      }));
      const oldSelectedFee = Number(currentDeliveryCost);
      const newSelectedFee = Number(freshFees[selectedRegion]);
      let pricingChanged = !Number.isFinite(oldSelectedFee) || oldSelectedFee !== newSelectedFee;
      let freshAppliedCoupon = null;

      if (eligibleAppliedCoupon) {
        freshAppliedCoupon = freshCoupons.find((coupon) =>
          typeof coupon.code === 'string' &&
          coupon.code.trim().toUpperCase() === eligibleAppliedCoupon.code.trim().toUpperCase()
        ) || null;
        if (!freshAppliedCoupon ||
            freshAppliedCoupon.discountPercent !== Number(eligibleAppliedCoupon.discountPercent) ||
            freshAppliedCoupon.minOrderGEL !== Number(eligibleAppliedCoupon.minOrderGEL ?? 0) ||
            cartSubtotalGEL < freshAppliedCoupon.minOrderGEL) {
          pricingChanged = true;
        }
      }

      if (pricingChanged) {
        setDeliveryFees(freshFees);
        setCoupons(freshCoupons);
        setAppliedCoupon(freshAppliedCoupon && cartSubtotalGEL >= freshAppliedCoupon.minOrderGEL
          ? freshAppliedCoupon
          : null);
        const message = currentLang === 'en'
          ? 'Delivery or coupon terms have changed. The latest prices are now shown. Please review your order and submit it again.'
          : currentLang === 'ru'
            ? 'Условия доставки или купона изменились. Показаны актуальные цены. Проверьте заказ и отправьте его повторно.'
            : 'მიწოდების ან კუპონის პირობები შეიცვალა. ნაჩვენებია განახლებული ფასები. გადაამოწმეთ შეკვეთა და ხელახლა დაადასტურეთ.';
        setCheckoutError(message);
        showToast(message, 'error');
        setIsSubmittingOrder(false);
        orderSubmitLock.current = false;
        return;
      }

      setDeliveryFees(freshFees);
      setCoupons(freshCoupons);

      orderUserEmail = orderSession?.user?.email || customerEmail;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(orderUserEmail)) {
        throw new Error('შეკვეთისთვის საჭიროა სწორი ელ-ფოსტა.');
      }

      // Keep one idempotency key for the same checkout payload across retries
      // and page reloads. Only a SHA-256 digest (never contact details) is persisted.
      const checkoutFingerprintPayload = {
        customer_name: customerName,
        phone: customerPhone,
        address: customerAddress,
        user_email: orderSession?.user?.email || 'guest',
        customer_email: orderUserEmail.toLowerCase(),
        items: groupCheckoutItems(itemsToOrder),
        coupon_code: (eligibleAppliedCoupon?.code || '').trim().toUpperCase(),
        delivery_region: selectedRegion
      };
      const fingerprintSource = JSON.stringify(checkoutFingerprintPayload);
      let checkoutFingerprint = fingerprintSource;
      let canPersistFingerprint = false;
      if (window.crypto?.subtle?.digest && typeof TextEncoder !== 'undefined') {
        try {
          const digest = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(fingerprintSource));
          checkoutFingerprint = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
          canPersistFingerprint = true;
        } catch {
          // Keep checkout available; this attempt is protected in memory only.
        }
      }

      let storedPendingCheckout = null;
      if (canPersistFingerprint) {
        try {
          storedPendingCheckout = JSON.parse(window.sessionStorage.getItem('geostore.pendingCheckout') || 'null');
        } catch {
          storedPendingCheckout = null;
        }
      }
      const reusableCheckout = [pendingCheckoutRef.current, storedPendingCheckout]
        .find((entry) => isReusableCheckout(entry, checkoutFingerprint));

      if (reusableCheckout) {
        orderId = reusableCheckout.orderId;
      } else {
        // 128-bit random ID prevents predictable order references; legacy IDs remain valid.
        orderId = createSecureOrderId(window.crypto);
      }

      if(!checkoutWasQuickBuy&&!checkoutCartUnchanged(checkoutStartCart,cartRef.current))throw new Error(cartChangedMessage);
      pendingCheckoutRef.current = { fingerprint: checkoutFingerprint, orderId };
      if (canPersistFingerprint) {
        try {
          window.sessionStorage.setItem('geostore.pendingCheckout', JSON.stringify(pendingCheckoutRef.current));
        } catch {
          // In-memory retry protection remains active if browser storage is unavailable.
        }
      }

      // Never start a server-side order for an account that has switched.
      if (abandonCheckoutIfOwnerChanged()) return;
      const response = await fetch(
        `${SUPABASE_URL}/rest/v1/rpc/create_order_with_stock`,
        {
          method: 'POST',
          headers: {
            apikey: SUPABASE_ANON_KEY,
            Authorization: `Bearer ${orderSession?.access_token || SUPABASE_ANON_KEY}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            p_order: {
              id: orderId,
              customer_name: customerName,
              phone: customerPhone,
              address: buildOrderDeliveryAddress({ address: customerAddress, regionText, deliveryFee: currentDeliveryCost }),
              // სტუმრის იდენტობა ბაზის ფუნქციას ცალკე sentinel-ით გადაეცემა;
              // საკონტაქტო ელფოსტა ინახება customer_email ველში.
              user_email: orderSession?.user?.email || 'guest',
              customer_email: orderUserEmail,
              items: itemsToOrder,
              coupon_code: eligibleAppliedCoupon?.code || '',
              delivery_region: selectedRegion,
              total_gel: cartTotalGEL
            }
          })
        }
      );

      if (!response.ok) {
        const errorBody = await response.text().catch(() => '');
        throw new Error(
          errorBody || 'შეკვეთა ბაზაში ვერ შეინახა. გთხოვთ, სცადოთ თავიდან.'
        );
      }

      serverOrderResult = await response.json();
      if (abandonCheckoutIfOwnerChanged()) return;
      const orderConfirmationCheck = validateOrderCreationResponse(serverOrderResult, orderId);
      if (!orderConfirmationCheck.valid) {
        throw new Error('სერვერისგან შეკვეთის დადასტურება ვერ მივიღეთ.');
      }
      orderId = orderConfirmationCheck.orderId;
    } catch (err) {
      if (abandonCheckoutIfOwnerChanged()) return;
      console.error('Order submission failed:', err);
      const message = getCheckoutErrorMessage(err, currentLang);
      setCheckoutError(message);
      showToast(message, 'error');
      setIsSubmittingOrder(false);
      orderSubmitLock.current = false;
      return;
    }

    if (abandonCheckoutIfOwnerChanged()) return;
    const confirmedItems = normalizeOrderItems(
      redactCustomerCheckoutItems(Array.isArray(serverOrderResult.items) ? serverOrderResult.items : itemsToOrder)
    );
    const confirmedTotal = Number(serverOrderResult.total_gel);
    const confirmedDelivery = Number(serverOrderResult.delivery_gel);
    const safeConfirmedTotal = Number.isFinite(confirmedTotal) && confirmedTotal >= 0 ? confirmedTotal : 0;
    const safeConfirmedDelivery = Number.isFinite(confirmedDelivery) && confirmedDelivery >= 0 ? confirmedDelivery : 0;
    const newOrderObj = {
      id: orderId,
      date: new Date().toLocaleDateString('ka-GE'),
      customer_name: customerName,
      phone: customerPhone,
      address: `${customerAddress} (${regionText}, მიწოდება: ${safeConfirmedDelivery} ₾)`,
      user_email: orderUserEmail,
      items: confirmedItems,
      totalGEL: safeConfirmedTotal,
      total_gel: safeConfirmedTotal,
      checkoutBreakdown: {
        subtotalGEL: Number(serverOrderResult.subtotal_gel),
        discountGEL: Number(serverOrderResult.discount_gel),
        deliveryGEL: safeConfirmedDelivery,
        couponCode: String(eligibleAppliedCoupon?.code || '').trim()
      },
      status: 'ახალი',
      itemSummary: confirmedItems.length > 0
        ? confirmedItems.map((item) => `${item.name || 'პროდუქტი'}${item.customVariantName ? ` — ${item.customVariantName}` : ''} (x${item.quantity || 1})`).join(', ')
        : 'პროდუქტები'
    };

    setOrders((prev) => [
      newOrderObj,
      ...(prev || [])
    ]);

    // The order is already committed by the server. Never block the
    // customer confirmation on a separate product/stock refresh request.
    // Refresh the storefront in the background after acknowledging the order.
    void fetchProductsFromDatabase();


    setIsCheckoutOpen(false);
    setCheckoutError('');
    setIsSubmittingOrder(false);
    orderSubmitLock.current = false;
    setOrderConfirmation({ id: orderId, email: orderUserEmail, totalGEL: safeConfirmedTotal });
    if (pendingCheckoutRef.current?.orderId === orderId) pendingCheckoutRef.current = null;
    try {
      const savedPendingCheckout = JSON.parse(window.sessionStorage.getItem('geostore.pendingCheckout') || 'null');
      if (savedPendingCheckout?.orderId === orderId) window.sessionStorage.removeItem('geostore.pendingCheckout');
    } catch {
      // Confirmation is already committed; storage cleanup must not block checkout.
    }
    // Quick buy is independent of the saved cart. A normal checkout may
    // clear only the exact submitted cart, never a later local or tab edit.
    let persistedCart=null;
    try{persistedCart=JSON.parse(window.localStorage.getItem(getCartStorageKey(checkoutStartOwnerId))||'null');}catch{}
    const cleanup=planConfirmedLocalCartCleanup({
      quickBuy:checkoutWasQuickBuy,submitted:checkoutStartCart,current:cartRef.current,persisted:persistedCart,
      requestedItems:itemsToOrder,receipt:serverOrderResult,orderId
    });
    if(cleanup.status==='clear'){cartRef.current=[];setCart([]);}
    else if(cleanup.status==='review'){
      // Order already committed; never resubmit automatically or erase other changes.
      setOrderConfirmation({id:orderId,email:orderUserEmail,totalGEL:safeConfirmedTotal,cartReviewRequired:true});
    }
    setAppliedCoupon(null);

    // The confirmation dialog is the single success surface and displays the full order code.
  };

  // Category and subcategory filtering belongs to StoreView, which has the
  // parent/child category tree. Filtering by the parent name here first would
  // discard products assigned to its subcategories before StoreView can include them.
  const adminDashboardProducts = useMemo(() => {
    if (hasAdminPermission('expenses')) return Array.isArray(products) ? products : [];
    return (Array.isArray(products) ? products : []).map((product) => {
      if (!product || typeof product !== 'object') return product;
      const { purchase_cost, purchaseCost, ...safeProduct } = product;
      return safeProduct;
    });
  }, [products, adminAccess]);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      if(p?.isPublished===false||p?.is_published===false)return false;
      const matchesVendor =
        selectedVendorFilter === t.allVendors ||
        selectedVendorFilter === 'ყველა' ||
        p.vendor === selectedVendorFilter;

      return matchesVendor && matchesProductSearch(p, searchQuery);
    });
  }, [
    products,
    selectedVendorFilter,
    searchQuery,
    t
  ]);

  // Client metadata supplements crawlable HTML; server-side metadata/status and
  // the verified canonical domain are a separate SEO release gate.
  useEffect(()=>{
    const ready=catalogueVerifiedEpoch===productsAccessEpoch.current;
    const existingCanonical=document.head.querySelector('link[data-gs-canonical]');
    const routePath=catalogueRoute?.kind==='home'?'/':catalogueRoute?window.location.pathname:null;
    // Do not transiently noindex a valid server-rendered page while data loads.
    if(activeTab==='store'&&catalogueRoute?.kind!=='home'&&catalogueRoute&&!ready&&existingCanonical?.getAttribute('href')==='https://geostore.vercel.app'+routePath)return;
    const meta=catalogueMetadata(catalogueRoute,products,ready,categories);
    document.title=meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content',meta.description);
    let robots=document.head.querySelector('meta[data-gs-route-robots]');
    const noIndex=activeTab!=='store'||!catalogueRoute||!meta.indexable;
    for(const [property,content] of [['og:title',meta.title],['og:description',meta.description]]){
      let node=document.head.querySelector('meta[property="'+property+'"]');
      if(!node){node=document.createElement('meta');node.setAttribute('property',property);document.head.appendChild(node);}
      node.setAttribute('content',content);
    }
    if(activeTab==='store'&&routePath&&meta.indexable){
      let canonical=existingCanonical;
      if(!canonical){canonical=document.createElement('link');canonical.rel='canonical';canonical.dataset.gsCanonical='true';document.head.appendChild(canonical);}
      canonical.href='https://geostore.vercel.app'+routePath;
    }else existingCanonical?.remove();
    if(noIndex){
      if(!robots){robots=document.createElement('meta');robots.name='robots';robots.dataset.gsRouteRobots='true';document.head.appendChild(robots);}
      robots.content='noindex, follow';
    }else robots?.remove();
  },[activeTab,catalogueRoute,products,catalogueVerifiedEpoch,categories,adminAccess]);

  const testPublishedCharacter=()=>{
    if(!hasSettingsAccess||!currentUser?.id||!canDisplayCharacter(publishedCharacterSettings,{route:'home',mobile:characterMobile,blocked:false}))return;
    setCharacterTestRequest({id:Date.now(),owner:currentUser.id});
    setSearchQuery('');
    setSelectedCategory('ყველა');
    navigateCatalogue('/');
    setActiveTab('store');
  };
  const activeCharacterTest=hasSettingsAccess&&currentUser?.id===characterTestRequest?.owner&&activeTab==='store'?characterTestRequest?.id:null;
  useEffect(()=>{
    if(!characterTestRequest)return;
    if(!hasSettingsAccess||currentUser?.id!==characterTestRequest.owner||activeTab!=='store'){
      setCharacterTestRequest(null);return;
    }
    const timer=window.setTimeout(()=>setCharacterTestRequest(null),25000);
    return()=>window.clearTimeout(timer);
  },[characterTestRequest,hasSettingsAccess,currentUser?.id,activeTab]);

  const toastCharacter=shoppingDecorationsAllowed&&toastTone==='success'&&getCharacterScenario(publishedCharacterSettings,toastCharacterKey,{mobile:characterMobile,eligible:['store','cart','wishlist'].includes(activeTab)});
  const emptyCartCharacter=shoppingDecorationsAllowed&&getCharacterScenario(publishedCharacterSettings,'cart',{mobile:characterMobile,eligible:activeTab==='cart'&&cart.length===0&&!authLoading});
  const emptyWishlistCharacter=shoppingDecorationsAllowed&&getCharacterScenario(publishedCharacterSettings,'wishlist',{mobile:characterMobile,eligible:activeTab==='wishlist'&&wishlist.length===0&&!authLoading});
  const showAdminWorkspace = activeTab === 'admin' && adminLoggedIn && !authLoading;
  const formatPrice = (p) =>
    `${Number(p || 0).toLocaleString('ka-GE')} ₾`;

  // Only the silent mobile performer is placed in the storefront document flow.
  // Interactive greeting and desktop rendering retain their original overlay contract.
  const inlineMobilePerformer=characterMobile&&publishedCharacterSettings?.presentation==='performer';
  const storefrontCharacter=(!authLoading && activeTab === 'store' && !searchQuery && (shoppingDecorationsAllowed || activeCharacterTest != null) && canDisplayCharacter(publishedCharacterSettings, { route: catalogueRoute?.kind, mobile: characterMobile, blocked: Boolean(supportOpen || isCheckoutOpen || orderConfirmation || isAuthOpen || isAiAssistantOpen || isComparisonOpen || isTrackerOpen || isNotificationsOpen || isTermsOpen || isWarrantyOpen || isImageSearchOpen || showInstallModal) }) && (
        <Suspense fallback={null}><CharacterMascot settings={publishedCharacterSettings} lang={currentLang} forceReplay={activeCharacterTest} products={filteredProducts} catalogueReady={catalogueVerifiedEpoch===productsAccessEpoch.current} category={selectedCategory} onOpenProduct={navigateCatalogue}/></Suspense>
      ));
  return (
    <div data-editorial-fashion-shell={activeTab!=='admin'&&effectiveShoppingMode!=='fast'&&siteSettings?.visualDesign?.editorialFashion2026===true?'true':undefined} data-gs-shopping-mode={activeTab === 'store' && effectiveShoppingMode !== 'legacy' ? effectiveShoppingMode : undefined} data-gs-storefront-theme={storefrontThemeScope(siteSettings?.visualDesign, activeTab)} data-signature-commerce={activeTab !== 'admin' && (siteSettings?.visualDesign?.signature2026 === true || Boolean(storefrontThemeScope(siteSettings?.visualDesign, activeTab))) ? "true" : undefined} className={`geostore-shell ${activeTab !== 'admin' ? 'geostore-fashion-store' : ''} min-h-screen bg-slate-950 text-slate-100 font-sans antialiased ${showAdminWorkspace ? 'pb-6' : 'pb-20'} flex flex-col justify-between w-full overflow-x-hidden`} style={activeTab !== 'admin' ? buildStorefrontVisualStyle(siteSettings?.visualDesign, storefrontViewport) : undefined}>
      {!inlineMobilePerformer && storefrontCharacter}
      {activeTab === 'admin' && hasSettingsAccess && storefrontRemoteConflict && (
        <div role="alert" className="fixed top-2 left-2 right-2 z-[60] mx-auto max-h-[35vh] max-w-2xl overflow-y-auto rounded-xl border border-amber-400 bg-amber-950 px-3 py-2 text-xs leading-relaxed text-amber-50 shadow-xl sm:top-3 sm:left-3 sm:right-3 sm:px-4 sm:py-3 sm:text-sm" aria-live="assertive">
          <strong className="block font-bold">სხვა მოწყობილობაზე ახალი მონახაზია შენახული</strong>
          <span>თქვენი შეუნახავი ცვლილებები შენარჩუნებულია. თავიდან ჩატვირთვამდე გადაამოწმეთ ვერსიები; შენახვისას კონფლიქტისგან დაცვა მოქმედებს.</span>
        </div>
      )}
      {toastMessage && (
        <div
          role={toastTone === 'error' ? 'alert' : 'status'}
          aria-live={toastTone === 'error' ? 'assertive' : 'polite'}
          className={`fixed ${storefrontRemoteConflict && activeTab === 'admin' ? 'bottom-4 right-3 left-3 sm:left-auto sm:right-6' : 'top-4 left-3 right-3 sm:left-auto sm:top-6 sm:right-6'} z-50 max-w-[min(480px,calc(100vw-24px))] break-words font-bold px-4 py-3 rounded-2xl shadow-2xl border motion-reduce:animate-none flex items-center gap-2.5 text-xs ${toastTone === 'error' ? 'bg-rose-100 text-rose-900 border-rose-300' : 'bg-emerald-500 text-slate-950 border-emerald-300'}`}
        >
          {toastCharacter?<><span className="min-w-0 flex-1">{toastMessage}</span><Suspense fallback={null}><CharacterReaction scenario={toastCharacter} lang={currentLang}/></Suspense></>:toastMessage}
        </div>
      )}

      {showAdminWorkspace ? (
        <header className="border-b border-slate-700 bg-slate-900">
          <div className="mx-auto flex min-h-14 w-full max-w-[1440px] flex-wrap items-center justify-between gap-x-3 px-4 sm:px-6">
            <span className="font-semibold tracking-wide">GEOSTORE</span>
            <button type="button" onClick={() => { navigateCatalogue('/'); setActiveTab('store'); }} className="min-h-11 rounded-lg px-2 text-sm font-medium text-slate-100 hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-300">
              მაღაზიაში გადასვლა
            </button>
          </div>
        </header>
      ) : <div className="w-full max-w-full overflow-visible">
        <Header
          shoppingMode={effectiveShoppingMode}
          onShoppingModeChange={changeShoppingMode}
          chromaDealsAvailable={activeTab==='store'&&chromaDealsAvailable}
          mobileNavBlocked={Boolean(supportOpen || isCheckoutOpen || orderConfirmation || isAuthOpen || isAiAssistantOpen || isComparisonOpen || isTrackerOpen || isNotificationsOpen || isTermsOpen || isWarrantyOpen || isImageSearchOpen || showInstallModal)}
          siteSettings={siteSettings}
          visualDesign={activeTab !== 'admin' ? siteSettings?.visualDesign : null}
          setActiveTab={setActiveTab}
          activeTab={activeTab}
          wishlistCount={wishlist.length}
          cartCount={cart.reduce(
            (a, b) => a + b.quantity,
            0
          )}
          comparisonCount={comparisonList.length}
          currentUser={currentUser}
          setIsAuthOpen={setIsAuthOpen}
          setAuthMode={setAuthMode}
          setIsAiAssistantOpen={setIsAiAssistantOpen}
          setIsImageSearchOpen={setIsImageSearchOpen}
          setIsComparisonOpen={setIsComparisonOpen}
          setIsTrackerOpen={setIsTrackerOpen}
          setIsNotificationsOpen={setIsNotificationsOpen}
          setSupportOpen={setSupportOpen}
          setIsTermsOpen={setIsTermsOpen}
          setIsWarrantyOpen={setIsWarrantyOpen}
          adminLoggedIn={adminLoggedIn}
          unreadNotificationsCount={unreadNotificationsCount}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          categories={categories}
          selectedCategory={selectedCategory}
          setSelectedCategory={selectHeaderCategory}
          handleInstallClick={handleInstallClick}
          currentLang={currentLang}
          setCurrLang={setCurrLang}
        />
      </div>}

      <PwaStatusNotice lang={currentLang}/>

      {adminLoggedIn && !authLoading && !showAdminWorkspace && (
        <div className="geostore-admin-shortcut w-full max-w-[1440px] mx-auto px-4 sm:px-6 pt-3 flex justify-end box-border">
          <button
            onClick={() => setActiveTab('admin')}
            aria-label="ადმინ პანელის გახსნა"
            className={`px-4 py-2 rounded-xl font-bold text-xs transition flex items-center gap-2 cursor-pointer border ${activeTab === 'admin' ? 'bg-amber-400 text-slate-950 border-amber-400' : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-50'}`}
          >
            <ShieldCheck className="w-4 h-4" />
            ადმინ პანელი
          </button>
        </div>
      )}

      <main className={`w-full max-w-[1440px] min-w-0 mx-auto flex-1 space-y-8 box-border ${showAdminWorkspace ? "px-2 py-3 sm:px-6 sm:py-5" : "px-4 py-6 sm:px-6"}`}>
        {ADMIN_MFA_ROLLOUT_ENABLED && mfaEntry && !authLoading && !adminLoggedIn && !isAuthOpen && currentUser?.id===mfaEntry.ownerId && (
          <Suspense fallback={<p role="status">იტვირთება...</p>}>
            <AdminMfaPanel enabled transport={mfaTransport} ownerId={mfaEntry.ownerId} epoch={mfaEntry.epoch}
              lang={currentLang} onSignOut={handleLogout} onRecheck={async()=>{
                const scope=mfaScopeRef.current;
                const access=await resolveAdminAccess({id:scope.ownerId});
                if(!isMfaScopeCurrent(scope,mfaScopeRef.current))return;
                setAdminAccess(access);
                setAdminLoggedIn(hasAnyAdminAccess(access));
                if(hasAnyAdminAccess(access))setActiveTab('admin');
              }}/>
          </Suspense>
        )}
        {ADMIN_MFA_ROLLOUT_ENABLED && activeTab==='admin' && adminLoggedIn && !authLoading && !isAuthOpen && currentUser?.id===mfaScopeRef.current.ownerId && (
          <Suspense fallback={null}><AdminBackupMfaPanel key={currentUser.id+':'+mfaScopeRef.current.epoch} transport={backupMfa} lang={currentLang}/></Suspense>
        )}
        {activeTab === 'store' && (
          <Suspense
            fallback={(
              <div role="status" aria-live="polite" className="w-full min-h-[40vh] flex items-center justify-center text-sm text-stone-500">
                {currentLang === 'ka' ? 'მაღაზია იტვირთება...' : currentLang === 'ru' ? 'Магазин загружается...' : 'Loading store...'}
              </div>
            )}
          >
          <StoreView
            shoppingMode={effectiveShoppingMode}
            publishedNexusSettings={publishedNexusSettings}
            onChromaDealsAvailability={setChromaDealsAvailable}
            onOpenTracker={() => setIsTrackerOpen(true)}
            onOpenTerms={() => setIsTermsOpen(true)}
            onOpenPrivacy={() => setActiveTab('privacy')}
            onOpenSupport={() => { setSupportSubmission(null); setSupportOpen(true); }}
            currentLang={currentLang}
            siteSettings={siteSettings}
            banners={bannersList || []}
            categories={categories}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            filteredProducts={filteredProducts}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            catalogueNavigation
            publishedCharacterSettings={publishedCharacterSettings}
            characterMobile={characterMobile}
            mobilePerformer={inlineMobilePerformer?storefrontCharacter:null}
            catalogueRoute={catalogueRoute}
            catalogueReady={catalogueVerifiedEpoch===productsAccessEpoch.current}
            catalogueProducts={products}
            onCatalogueNavigate={navigateCatalogue}
            requestedSavedProductId={requestedSavedProductId}
            onSavedProductRequestHandled={setRequestedSavedProductId}
            wishlist={wishlist}
            toggleWishlist={toggleWishlist}
            comparisonList={comparisonList}
            toggleComparison={toggleComparison}
            addToCart={addToCart}
            formatPrice={formatPrice}
          />
          </Suspense>
        )}

        {activeTab === 'privacy' && (
          <Suspense fallback={(
            <div role="status" aria-live="polite" className="mx-auto my-10 flex min-h-[30vh] w-full max-w-4xl items-center justify-center rounded-2xl border border-slate-800 bg-slate-950/80 px-4 text-sm text-slate-300">
              {currentLang === 'ka' ? 'კონფიდენციალურობის გვერდი იტვირთება...' : currentLang === 'ru' ? 'Загрузка политики конфиденциальности…' : 'Loading privacy policy…'}
            </div>
          )}>
            <PrivacyPolicyPage
              currentLang={currentLang}
              onClose={() => setActiveTab('store')}
              onContact={() => setSupportOpen(true)}
            />
          </Suspense>
        )}

        {activeTab === 'wardrobe' && authLoading && <p role="status">გარდერობი იტვირთება...</p>}
        {activeTab === 'wardrobe' && !authLoading && (
          <Suspense fallback={null}>
            <AIDigitalWardrobe
              key={currentUser?.id ? 'user:'+currentUser.id : 'guest'}
              wardrobeOwnerId={currentUser?.id || null}
              syncClient={supabase}
              getSyncScope={()=>wishlistSyncScopeRef.current}
              syncLang={currentLang}
              products={products}
              addToCart={addToCart}
              formatPrice={formatPrice}
            />
          </Suspense>
        )}

        {activeTab === 'admin' && (!ADMIN_MFA_ROLLOUT_ENABLED || (adminLoggedIn && !authLoading && hasAnyAdminAccess(adminAccess))) && (
          <AdminDashboardErrorBoundary>
          <Suspense
            fallback={(
              <div role="status" aria-live="polite" className="mx-auto my-10 flex min-h-[30vh] w-full items-center justify-center rounded-2xl border border-slate-700 bg-slate-950/80 px-4 text-sm text-slate-300">
                ადმინ პანელი იტვირთება...
              </div>
            )}
          >
            <AdminDashboardPro
            key={`${currentUser?.id || 'anonymous'}-${adminAccess.is_admin ? 'owner' : Object.keys(adminAccess.permissions || {}).filter((permission) => adminAccess.permissions[permission]).sort().join('-')}`}
            adminLoggedIn={adminLoggedIn}
            adminUserId={currentUser?.id || null}
            currentLang={currentLang}
            adminAccess={adminAccess}
            setAdminLoggedIn={setAdminLoggedIn}
            adminLoginForm={
              adminLoginForm || {
                username: '',
                password: '',
                remember: false
              }
            }
            setAdminLoginForm={setAdminLoginForm}
            handleAdminLogin={handleAdminLogin}
            handleLogout={handleLogout}
            adminError={adminError}
            orders={orders || []}
            ordersReady={adminOrdersReady && adminOrdersVerifiedPrincipal === currentUser?.id}
            ordersError={adminOrdersError}
            setOrders={setOrders}
            usersList={usersList || []}
            setUsersList={setUsersList}
            products={adminDashboardProducts}
            nexusCatalogueReady={catalogueVerifiedEpoch===productsAccessEpoch.current}
            setProducts={setProducts}
            refreshProducts={fetchProductsFromDatabase}
            vendorsList={vendorsList || []}
            setVendorsList={setVendorsList}
            coupons={coupons || []}
            setCoupons={setCoupons}
            categoriesList={categories}
            setCategoriesList={setCategoriesList}
            bannersList={bannersList || []}
            setBannersList={setBannersList}
            onSaveStorefrontDraft={handleSaveStorefrontDraft}
            onRestoreStorefrontVersion={handleRestoreStorefrontVersion}
            storefrontDraftBusy={storefrontDraftBusy}
            onPublishStorefront={handlePublishStorefront}
            storefrontPublishBusy={storefrontPublishBusy}
            storefrontDraftRevision={storefrontDraftUpdatedAtRef.current}
            storefrontDraftMatchesServer={Boolean(storefrontDraftBaselineRef.current && storefrontCurrentSnapshotRef.current === storefrontDraftBaselineRef.current)}
            storefrontDraftConflict={storefrontRemoteConflict}
            storefrontPublishConfirmed={Boolean(storefrontDraftUpdatedAtRef.current && storefrontVerifiedPublishRevisionRef.current === storefrontDraftUpdatedAtRef.current)}
            publishedShoppingModeSettings={publishedShoppingModeSettings}
            publishedNexusSettings={publishedNexusSettings}
            publishedCharacterSettings={publishedCharacterSettings}
            onTestPublishedCharacter={testPublishedCharacter}
            characterMobile={characterMobile}
            siteSettings={siteSettings}
            setSiteSettings={setSiteSettings}
            formatPrice={formatPrice}
            deliveryFees={deliveryFees}
            setDeliveryFees={setDeliveryFees}
            />
          </Suspense>
          </AdminDashboardErrorBoundary>
        )}

        {activeTab === 'wishlist' && (
          <div className="gs-wishlist-page space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <h2 className="gs-wishlist-title text-xl font-black tracking-tight flex items-center gap-2">
                <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
                {t.wishlist} ({wishlist.length})
              </h2>

              {wishlist.length > 0 && (
                <button
                  type="button"
                  onClick={handleShareWishlist}
                  className="gs-wishlist-share bg-amber-500 hover:bg-amber-400 text-slate-950 font-black px-5 py-2.5 rounded-2xl text-xs flex items-center gap-2 shadow-lg shadow-amber-500/20 transition cursor-pointer"
                >
                  <Share2 className="w-4 h-4" />
                  {t.shareList}
                </button>
              )}
            </div>

            {WISHLIST_SYNC_ENABLED && !authLoading && currentUser?.id && activeCartOwnerRef.current.userId===currentUser.id && <Suspense fallback={null}><WishlistSyncPanel key={currentUser.id+':'+wishlistSyncScopeRef.current.epoch} client={supabase} getScope={()=>wishlistSyncScopeRef.current} getLocalIds={()=>projectWishlistIds(wishlistRef.current)} importFavorite={importSyncedFavorite} lang={currentLang}/></Suspense>}
            {wishlist.length === 0 ? (
              <div className="gs-video-wishlist-empty">{emptyWishlistCharacter&&<Suspense fallback={null}><CharacterContextCard scenario={emptyWishlistCharacter} lang={currentLang}/></Suspense>}<span className="gs-wishlist-empty-icon" aria-hidden="true"><Heart size={26}/></span><p className="gs-wishlist-empty text-slate-500 text-xs py-8">{t.emptyWishlist}</p><p className="gs-commerce-empty-help">{currentLang === 'en' ? 'Save products with the heart button to find them here later.' : currentLang === 'ru' ? 'Нажмите на сердечко, чтобы сохранить товары здесь.' : 'დააჭირე გულის ღილაკს, რომ სასურველი პროდუქტები აქ შეინახო.'}</p><button type="button" className="gs-video-continue-shopping" onClick={() => setActiveTab('store')}>{currentLang === 'en' ? 'Continue shopping' : currentLang === 'ru' ? 'Продолжить покупки' : 'შეძენის გაგრძელება'}</button></div>
            ) : (
              <div className="gs-wishlist-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {wishlist.map((savedProd) => {
                  const liveProduct = findCurrentSavedProduct(products, savedProd);
                  const prod = liveProduct || savedProd;
                  const savedPrice = liveProduct ? getProductStartingPrice(prod) : null;
                  const savedAction = !liveProduct ? (currentLang === 'en' ? 'Unavailable' : currentLang === 'ru' ? 'Недоступен' : 'მიუწვდომელია')
                    : getProductAvailableStock(prod) <= 0 ? (currentLang === 'en' ? 'Out of stock' : currentLang === 'ru' ? 'Нет в наличии' : 'მარაგში არ არის')
                    : hasProductVariantOptions(prod) ? (currentLang === 'en' ? 'Choose options' : currentLang === 'ru' ? 'Выбрать вариант' : 'აირჩიეთ ვარიანტი') : t.addToCart;
                  return (
                  <div
                    key={savedProd.id}
                    className="gs-wishlist-card gs-wishlist-card--actions bg-slate-900/40 border border-slate-800/80 p-4 rounded-3xl flex items-center justify-between backdrop-blur-2xl shadow-xl"
                  >
                    <div className="gs-wishlist-main flex items-center gap-3.5 min-w-0">
                      <ProductMediaImage
                        src={prod.image}
                        alt={prod.name || 'GEOSTORE product'}
                        width={64}
                        height={64}
                        className="gs-wishlist-image w-16 h-16 object-contain bg-slate-950/80 rounded-2xl p-1.5 border border-slate-800/80 shadow-inner"
                        fallbackClassName="gs-wishlist-image flex w-16 h-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-950/80 text-[9px] font-bold tracking-wide text-amber-300/70"
                      />

                      <div className="gs-wishlist-meta min-w-0">
                        <h4 className="gs-wishlist-product-title font-bold text-xs">
                          <button type="button" className="gs-wishlist-detail-link text-left" onClick={() => handleFindSavedProduct(savedProd)}
                            disabled={!liveProduct} aria-label={`${currentLang === 'en' ? 'View details' : currentLang === 'ru' ? 'Подробнее' : 'დეტალურად ნახვა'}: ${prod.name}`}>
                            {prod.name}
                          </button>
                        </h4>

                        <p className="gs-wishlist-product-price font-black text-xs mt-1">
                          {savedPrice === null ? '—' : formatPrice(savedPrice)}
                        </p>
                        {(!liveProduct || getProductAvailableStock(prod) <= 0) && <p className="gs-wishlist-stock-note">{savedAction}</p>}
                      </div>
                    </div>

                    <div className="gs-wishlist-actions flex flex-wrap gap-2">
                      <button type="button"
                        onClick={() => handleAddSavedProduct(savedProd)}
                        disabled={!liveProduct || getProductAvailableStock(prod) <= 0}
                        aria-label={`${savedAction}: ${prod.name}`}
                        className="gs-wishlist-add bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-4 py-2 rounded-2xl text-xs font-black shadow-lg shadow-emerald-500/20 transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
                        {savedAction}
                      </button>
                      <button type="button" className="gs-wishlist-remove inline-flex items-center justify-center rounded-xl border px-3 cursor-pointer"
                        onClick={() => toggleWishlist(savedProd)} aria-label={`${currentLang === 'en' ? 'Remove from wishlist' : currentLang === 'ru' ? 'Удалить из избранного' : 'სურვილებიდან წაშლა'}: ${prod.name}`}>
                        <X className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                );
                })}
              </div>
            )}
          </div>
        )}

        {activeTab === 'cart' && (
          <div data-ultra-cart={storefrontThemeScope(siteSettings?.visualDesign, activeTab)==='ultra-3d'?"true":undefined} data-chroma-cart={chromaStorefrontScope(siteSettings?.visualDesign, activeTab) === 'chroma' ? "true" : undefined} className="gs-cart-page gs-cart-layout space-y-6">
            <h2 className="gs-cart-title text-xl font-black text-white tracking-tight flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-emerald-400" />
              {t.cart} <span className="gs-cart-count">{cart.reduce((sum,item)=>sum + Number(item.quantity || 0),0)}</span>
            </h2>

            {CART_SYNC_ENABLED && !authLoading && !adminLoggedIn && currentUser?.id && activeCartOwnerRef.current.userId===currentUser.id && <Suspense fallback={null}><CartSyncPanel key={currentUser.id+':'+wishlistSyncScopeRef.current.epoch} client={supabase} getScope={()=>wishlistSyncScopeRef.current} getCart={()=>cartRef.current} validateStock={lines=>catalogueVerifiedEpoch===productsAccessEpoch.current&&validateCartReviewStock(lines,products)} planRestore={planSyncedCartRestore} restoreLine={restoreSyncedCartLine} lang={currentLang}/></Suspense>}
            {cart.length === 0 ? (
              <div className="gs-cart-empty flex flex-col items-center justify-center gap-3 text-center px-5 py-12 sm:py-16">
                <span className="gs-cart-empty-icon flex items-center justify-center w-14 h-14 rounded-full border border-slate-200 bg-slate-50 text-slate-500">
                  <ShoppingBag className="w-6 h-6" aria-hidden="true" />
                </span>
                {emptyCartCharacter&&<Suspense fallback={null}><CharacterContextCard scenario={emptyCartCharacter} lang={currentLang}/></Suspense>}
                <p className="text-slate-500 text-sm font-medium">{t.emptyCart}</p>
                <p className="gs-commerce-empty-help">{currentLang === 'en' ? 'Explore the catalogue and add products you like.' : currentLang === 'ru' ? 'Откройте каталог и добавьте понравившиеся товары.' : 'დაათვალიერე კატალოგი და დაამატე სასურველი პროდუქტები.'}</p>
                <button type="button" className="gs-video-continue-shopping" onClick={() => setActiveTab('store')}>{currentLang === 'en' ? 'Continue shopping' : currentLang === 'ru' ? 'Продолжить покупки' : 'შეძენის გაგრძელება'}</button>
              </div>
            ) : (
              <div className="gs-cart-content-grid grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="gs-cart-items-list lg:col-span-2 space-y-3">
                  {cart.map((item) => {
                    // Older saved cart entries may not contain an image snapshot.
                    // Fall back to the current catalogue record without changing the saved order/cart data.
                    const matchingProduct = products.find((product) => String(product.id) === String(item.id));
                    const itemImage = item.image || item.img || matchingProduct?.image || matchingProduct?.img || matchingProduct?.gallery?.[0] || '';

                    return (
                    <div
                      key={`${item.id}-${item.customVariantId || ''}-${item.name}-${item.selectedSize || ''}-${item.selectedColor || ''}-${item.giftWrap ? 'gift' : ''}-${item.vipWarranty ? 'vip' : ''}-${item.giftMessage || ''}`}
                      className="gs-cart-item bg-slate-900/40 border border-slate-800/80 p-4 rounded-3xl flex items-start sm:items-center gap-3 text-xs backdrop-blur-2xl shadow-xl"
                    >
                      <div className="gs-cart-item-media relative flex h-20 w-20 sm:h-24 sm:w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-700/70 bg-slate-950/70">
                        <ProductMediaImage
                          src={itemImage}
                          alt={item.name || 'GEOSTORE product'}
                          width={96}
                          height={96}
                          className="h-full w-full object-contain p-1"
                          fallbackClassName="flex h-full w-full items-center justify-center text-center text-[9px] font-black tracking-widest text-amber-400/60"
                        />
                      </div>
                      <div className="gs-video-cart-item-details min-w-0 flex-1 space-y-1">
                        <h4 className="gs-cart-item-title break-words font-bold text-xs text-white">
                          {item.name}
                        </h4>
                        {item.customVariantName && <p className="gs-cart-item-variant text-amber-300 text-[11px]">{currentLang === 'en' ? 'Variant' : currentLang === 'ru' ? 'Вариант' : 'ვარიანტი'}: {item.customVariantName}</p>}

                        {(item.selectedSize || item.selectedColor) && (
                          <p className="gs-cart-item-variant text-slate-400 text-[11px]">
                            {[
                              item.selectedSize ? `${currentLang === 'en' ? 'Size' : currentLang === 'ru' ? 'Размер' : 'ზომა'}: ${item.selectedSize}` : null,
                              item.selectedColor ? `${currentLang === 'en' ? 'Color' : currentLang === 'ru' ? 'Цвет' : 'ფერი'}: ${item.selectedColor}` : null
                            ].filter(Boolean).join(' · ')}
                          </p>
                        )}

                        {(item.giftWrap || item.vipWarranty) && (
                          <p className="gs-cart-item-options text-slate-400 text-[10px]">
                            {[
                              item.giftWrap ? (currentLang === 'en' ? 'Gift wrapping (+5 ₾)' : currentLang === 'ru' ? 'Подарочная упаковка (+5 ₾)' : 'სასაჩუქრე შეფუთვა (+5 ₾)') : null,
                              item.vipWarranty ? (currentLang === 'en' ? 'VIP warranty (+15 ₾)' : currentLang === 'ru' ? 'VIP-гарантия (+15 ₾)' : 'VIP გარანტია (+15 ₾)') : null
                            ].filter(Boolean).join(' · ')}
                          </p>
                        )}
                        {item.giftMessage && (
                          <p className="gs-cart-gift-message text-slate-400 text-[10px] break-words">
                            {currentLang === 'en' ? 'Gift message:' : currentLang === 'ru' ? 'Текст открытки:' : 'სასაჩუქრე ტექსტი:'} {item.giftMessage}
                          </p>
                        )}
                        <div className="gs-cart-line-pricing">
                          <p className="gs-cart-item-price text-emerald-400 font-bold">{formatPrice(item.priceGEL)} × {item.quantity}</p>
                          <strong className="gs-cart-line-total" aria-label={currentLang === 'en' ? 'Item total' : currentLang === 'ru' ? 'Сумма позиции' : 'პროდუქტის ჯამი'}>{storefrontThemeScope(siteSettings?.visualDesign, activeTab)==='ultra-3d' && <span className="gs-cart-line-total-label" aria-hidden="true">{currentLang === 'en' ? 'Total:' : currentLang === 'ru' ? 'Итого:' : 'ჯამი:'}</span>}{formatPrice(calculateCartSubtotalGEL([item]))}</strong>
                        </div>
                        <div role="group" className="gs-cart-quantity-controls flex items-center gap-2 pt-1" aria-label={currentLang === 'en' ? `Quantity for ${item.name}` : currentLang === 'ru' ? `Количество: ${item.name}` : `რაოდენობა: ${item.name}`}>
                          <button type="button" onClick={() => changeCartQuantity(item, Number(item.quantity) - 1)} disabled={Number(item.quantity) <= 1} aria-label={currentLang === 'en' ? `Decrease quantity: ${item.name}` : currentLang === 'ru' ? `Уменьшить количество: ${item.name}` : `რაოდენობის შემცირება: ${item.name}`} className="w-8 h-8 rounded-lg border border-slate-700 text-white disabled:opacity-40 disabled:cursor-not-allowed">−</button>
                          <span aria-live="polite" aria-atomic="true" className="min-w-5 text-center text-white font-semibold tabular-nums">{item.quantity}</span>
                          <button type="button" onClick={() => changeCartQuantity(item, Number(item.quantity) + 1)} aria-label={currentLang === 'en' ? `Increase quantity: ${item.name}` : currentLang === 'ru' ? `Увеличить количество: ${item.name}` : `რაოდენობის გაზრდა: ${item.name}`} className="w-8 h-8 rounded-lg border border-slate-700 text-white">+</button>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item)}
                        aria-label={currentLang === 'en' ? `Remove ${item.name} from cart` : currentLang === 'ru' ? `Удалить ${item.name} из корзины` : `წაშალე ${item.name} კალათიდან`}
                        className="gs-cart-remove shrink-0 self-start text-rose-400 hover:text-rose-300 font-bold p-2 bg-rose-500/10 rounded-xl transition cursor-pointer"
                      >
                        {t.remove}
                      </button>
                    </div>
                    );
                  })}
                </div>

                <div className="gs-cart-summary bg-slate-900/40 border border-slate-800/80 p-6 rounded-[2.5rem] h-fit space-y-5 shadow-2xl backdrop-blur-2xl">
                  <h3 className="gs-cart-summary-heading">{currentLang === 'en' ? 'Order summary' : currentLang === 'ru' ? 'Итого заказа' : 'შეკვეთის შეჯამება'}</h3>
                  <div className="space-y-2 border-b border-slate-800 pb-4">
                    <span className="text-amber-400 font-bold flex items-center gap-1.5 text-xs">
                      <Truck className="w-3.5 h-3.5" />
                      {t.deliveryRegion}
                    </span>

                    <select
                      value={selectedRegion}
                      aria-label={t.deliveryRegion}
                      onChange={(e) =>
                        setSelectedRegion(e.target.value)
                      }
                      className="w-full bg-slate-950/80 border border-slate-800 p-2.5 rounded-xl text-xs text-white outline-none focus:border-amber-400 font-bold cursor-pointer"
                    >
                      <option value="tbilisi">
                        {t.tbilisiDelivery} ({deliveryFees.tbilisi} ₾)
                      </option>

                      <option value="bigCities">
                        {t.bigCitiesDelivery} ({deliveryFees.bigCities} ₾)
                      </option>

                      <option value="other">
                        {t.otherDelivery} ({deliveryFees.other} ₾)
                      </option>
                    </select>
                  </div>

                  <div className="space-y-2 border-b border-slate-800 pb-4">
                    <span className="text-amber-400 font-bold flex items-center gap-1.5 text-xs">
                      <Tag className="w-3.5 h-3.5" />
                      {t.promoCode}
                    </span>

                    {eligibleAppliedCoupon ? (
                      <div className="gs-video-applied-coupon bg-amber-500/10 border border-amber-500/30 p-3 rounded-2xl flex items-center justify-between text-xs">
                        <div>
                          <b className="text-amber-300 uppercase">
                            {eligibleAppliedCoupon.code}
                          </b>

                          <span className="text-emerald-400 block text-[10px]">
                            (-{eligibleAppliedCoupon.discountPercent}% {t.discount})
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => setAppliedCoupon(null)}
                          aria-label={currentLang === 'en' ? 'Remove promo code' : currentLang === 'ru' ? 'Удалить промокод' : 'პრომოკოდის წაშლა'}
                          className="text-rose-400 hover:text-rose-300 p-1 cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <form
                        onSubmit={handleApplyCoupon}
                        className="gs-cart-coupon-form flex gap-2"
                      >
                        <input
                          type="text"
                          aria-label={t.promoCode}
                          autoComplete="off"
                          placeholder={currentLang === 'en' ? 'Promo code' : currentLang === 'ru' ? 'Промокод' : 'პრომოკოდი'}
                          value={promoInput}
                          onChange={(e) =>
                            setPromoInput(e.target.value)
                          }
                          className="flex-1 bg-slate-950/80 border border-slate-800 p-2.5 rounded-xl text-xs text-white outline-none focus:border-amber-400"
                        />

                        <button
                          type="submit"
                          className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black px-4 py-2.5 rounded-xl text-xs transition cursor-pointer"
                        >
                          {t.apply}
                        </button>
                      </form>
                    )}
                  </div>

                  <div className="gs-cart-totals space-y-1.5 text-xs text-slate-300" aria-live="polite" aria-atomic="true">
                    <div className="flex justify-between">
                      <span>{t.subtotal}</span>
                      <span>{formatPrice(cartSubtotalGEL)}</span>
                    </div>

                    {eligibleAppliedCoupon && (
                      <div className="flex justify-between text-emerald-400">
                        <span>
                          {t.discount} (-{eligibleAppliedCoupon.discountPercent}%):
                        </span>

                        <span>
                          -{formatPrice(calculateCheckoutTotals({
                            subtotal: cartSubtotalGEL,
                            discountPercent: eligibleAppliedCoupon.discountPercent,
                            deliveryFee: 0
                          }).discountGEL)}
                        </span>
                      </div>
                    )}

                    <div className="flex justify-between">
                      <span>{t.deliveryCost}</span>

                      <span>
                        {currentDeliveryCost === 0
                          ? t.free
                          : formatPrice(currentDeliveryCost)}
                      </span>
                    </div>

                    <div className="text-xl font-black text-amber-400 flex justify-between items-center pt-2 border-t border-slate-800">
                      <span>{t.total}</span>
                      <span>{formatPrice(cartTotalGEL)}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setCheckoutError('');
                      setCheckoutErrorField(null);
                      setIsCheckoutOpen(true);
                    }}
                    className="gs-cart-checkout w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black py-3.5 rounded-2xl text-xs shadow-xl shadow-emerald-500/20 transition cursor-pointer"
                  >
                    {t.checkout}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'profile' && currentUser && (
          <div className="gs-profile-page gs-profile-pro mx-auto space-y-6 animate-in fade-in duration-300">
            <div className="gs-profile-card gs-profile-pro-account bg-slate-900/40 border border-slate-800/80 p-8 rounded-[2.5rem] space-y-4 text-xs shadow-2xl backdrop-blur-2xl">
              <h2 className="text-base font-black text-white flex items-center gap-2 border-b border-slate-800/80 pb-4">
                <User className="w-5 h-5 text-emerald-400" />
                {t.profile}
              </h2>

              {!authLoading&&currentUser.id===activeCartOwnerRef.current.userId&&<CustomerAvatarStudio key={currentUser.id+':'+customerPrivateEpochRef.current+':'+(adminAccess.is_admin===true?'owner':'public')} ownerId={currentUser.id} ownerAccess={adminAccess.is_admin===true} lang={currentLang} auth={supabase.auth} supabaseUrl={SUPABASE_URL} apiKey={SUPABASE_ANON_KEY} isCurrentOwner={()=>activeCartOwnerRef.current.userId===currentUser.id}/>}
              <div className="gs-video-profile-identity grid grid-cols-1 sm:grid-cols-3 gap-4 text-slate-300 pt-2">
                <div className="bg-slate-950/60 p-4 rounded-2xl border border-slate-800/60">
                  <span className="text-slate-500 block text-[10px] font-bold uppercase">
                    {currentLang === 'en' ? 'Name' : currentLang === 'ru' ? 'Имя' : 'სახელი'}
                  </span>

                  <b className="text-white text-sm mt-1 block">
                    {currentUser.name || "—"}
                  </b>
                </div>

                <div className="bg-slate-950/60 p-4 rounded-2xl border border-slate-800/60">
                  <span className="text-slate-500 block text-[10px] font-bold uppercase">
                    {currentLang === 'en' ? 'Email' : currentLang === 'ru' ? 'Эл. почта' : 'ელ-ფოსტა'}
                  </span>

                  <b className="gs-video-profile-email text-white text-sm mt-1 block">
                    {currentUser.email || "—"}
                  </b>
                </div>

                <div className="bg-slate-950/60 p-4 rounded-2xl border border-slate-800/60">
                  <span className="text-slate-500 block text-[10px] font-bold uppercase">
                    {currentLang === 'en' ? 'Phone' : currentLang === 'ru' ? 'Телефон' : 'ტელეფონი'}
                  </span>

                  <b className="text-white text-sm mt-1 block">
                    {currentUser.phone || "—"}
                  </b>
                </div>
              </div>

              <nav className="gs-profile-pro-shortcuts" aria-label={currentLang==='en'?'Account shortcuts':currentLang==='ru'?'Быстрые действия':'სწრაფი მოქმედებები'}>
                <button type="button" className="gs-profile-pro-primary" disabled={authLoading || supportOpen || isNotificationsOpen} onClick={()=>setIsNotificationsOpen(true)}>
                  <span>{currentLang==='en'?'Notifications':currentLang==='ru'?'Уведомления':'შეტყობინებები'}</span>{unreadNotificationsCount>0&&<span className="gs-profile-pro-count" aria-label={String(unreadNotificationsCount)}>{unreadNotificationsCount}</span>}
                </button>
                <button type="button" className="gs-profile-pro-secondary" onClick={()=>{const target=document.getElementById('gs-profile-pro-orders');target?.focus({preventScroll:true});target?.scrollIntoView({block:'start',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}}>{t.orderHistory}</button>
                {!authLoading && currentUser.id && activeCartOwnerRef.current.userId === currentUser.id && <button type="button" className="gs-profile-pro-secondary gs-profile-statistics-shortcut" onClick={()=>{const target=document.getElementById('gs-profile-statistics');target?.focus({preventScroll:true});target?.scrollIntoView({block:'start',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}}>{currentLang==='en'?'Purchase statistics':currentLang==='ru'?'Статистика покупок':'შენაძენების სტატისტიკა'}</button>}
              </nav>
              <div className="gs-video-profile-security pt-4 border-t border-slate-800/80 space-y-3">
                <h3 className="font-black text-amber-400 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4" />
                  {t.security}
                </h3>

                <p className="gs-passkey-description">{currentLang==='en'?'Your device verifies Face ID or PIN. GEOSTORE never collects them.':currentLang==='ru'?'Face ID или PIN проверяет ваше устройство. GEOSTORE их не получает.':'Face ID-სა და PIN-ს შენი მოწყობილობა ამოწმებს. GEOSTORE მათ არ ინახავს.'}</p>
                {passkeyAvailable&&!adminLoggedIn&&!authLoading&&<button type="button" className="gs-passkey-action" disabled={passkeyBusy} onClick={handleRegisterPasskey}>{currentLang==='en'?'Add Face ID / device passkey':currentLang==='ru'?'Добавить Face ID / ключ устройства':'Face ID / სწრაფი შესვლის გააქტიურება'}</button>}
                {!passkeyAvailable&&<p className="gs-passkey-description">{currentLang==='en'?'Quick sign-in is not available on this device or version yet. Password login remains available.':currentLang==='ru'?'Быстрый вход пока недоступен на этом устройстве или в этой версии. Вход по паролю доступен.':'სწრაფი შესვლა ამ მოწყობილობაზე ან ვერსიაში ჯერ მიუწვდომელია. პაროლით შესვლა კვლავ შესაძლებელია.'}</p>}
                {passkeyAvailable&&!adminLoggedIn&&!authLoading&&currentUser.id===activeCartOwnerRef.current.userId&&<CustomerPasskeyManager key={currentUser.id+':'+customerPrivateEpochRef.current+':'+passkeyRevision} lang={currentLang} busy={passkeyBusy} onManage={handleManageCustomerPasskeys}/>}
                {passkeyFeedback&&<p role="status" className="gs-passkey-description">{passkeyFeedback}</p>}
              </div>


              <CustomerMarketingConsent key={currentUser.id+':'+currentUser.email} userId={currentUser.id} lang={currentLang} loadSession={()=>supabase.auth.getSession()} supabaseUrl={SUPABASE_URL} apiKey={SUPABASE_ANON_KEY}/>
              <button
                type="button"
                onClick={handleLogout}
                disabled={passkeyBusy}
                className="gs-video-profile-logout w-full bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 px-4 py-3 rounded-2xl font-bold transition cursor-pointer mt-4"
              >
                {t.logout}
              </button>
            </div>

            {!authLoading && currentUser.id && activeCartOwnerRef.current.userId === currentUser.id && !adminLoggedIn && <CustomerPersonalOffers key={currentUser.id} products={products} wishlist={wishlist} ready={catalogueVerifiedEpoch===productsAccessEpoch.current} lang={currentLang} formatPrice={formatPrice} onOpenProduct={handleFindSavedProduct}/>}
            {!authLoading && currentUser.id && activeCartOwnerRef.current.userId === currentUser.id && <div id="gs-profile-statistics" tabIndex={-1}><CustomerPurchaseStatistics key={currentUser.id} orders={myOrders} loading={myOrdersLoading} error={myOrdersError} lang={currentLang} formatPrice={formatPrice}/></div>}
            <div id="gs-profile-pro-orders" tabIndex={-1} className="gs-profile-orders bg-slate-900/40 border border-slate-800/80 p-8 rounded-[2.5rem] space-y-4 text-xs shadow-2xl backdrop-blur-2xl">
              <h3 className="text-sm font-black text-white flex items-center gap-2 border-b border-slate-800/80 pb-4">
                <ShoppingBag className="w-4 h-4 text-emerald-400" />
                {t.orderHistory}
                {!myOrdersLoading && !myOrdersError && <span className="gs-profile-order-count">{myOrders.length}</span>}
              </h3>

              <button type="button" disabled={supportOpen || isSubmittingSupport} className="gs-profile-pro-secondary w-full min-h-11 rounded-xl border border-slate-700 bg-slate-950/60 px-3 py-2 text-xs font-bold text-emerald-200 disabled:opacity-50" onClick={() => { setOrderRequestDraft(null); setSupportSubmission(null); setSupportRequestFilter('requests'); setSupportOpen(true); }}>
                {currentLang === 'en' ? 'My returns & exchanges' : currentLang === 'ru' ? 'Мои возвраты и обмены' : 'ჩემი დაბრუნება და გაცვლა'}
              </button>
              <div className="gs-video-profile-order-list space-y-3" aria-busy={myOrdersLoading}>
                {myOrdersError && myOrders.length > 0 && <p role="status" className="gs-video-profile-history-warning">{myOrdersError}</p>}
                {myOrdersLoading && myOrders.length === 0 ? (
                  <p className="text-slate-500 text-xs py-6 text-center">
                    {currentLang === 'en' ? 'Loading orders…' : currentLang === 'ru' ? 'Загрузка заказов…' : 'შეკვეთები იტვირთება…'}
                  </p>
                ) : myOrdersError && myOrders.length === 0 ? (
                  <p role="status" className="text-amber-300 text-xs py-6 text-center">
                    {myOrdersError}
                  </p>
                ) : myOrders.length === 0 ? (
                  <div className="gs-profile-empty-orders text-center">
                    <span aria-hidden="true" className="gs-profile-empty-icon"><ShoppingBag size={26}/></span>
                    <p>{t.noOrders}</p>
                    <button type="button" className="gs-profile-pro-secondary" onClick={()=>setActiveTab('store')}>{currentLang==='en'?'Explore products':currentLang==='ru'?'Посмотреть товары':'პროდუქტების დათვალიერება'}</button>
                  </div>
                ) : (
                  myOrders.map((order) => (
                      <div
                        key={order.id}
                        className="gs-profile-order-row bg-slate-950/60 border border-slate-800/80 p-5 rounded-3xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-inner flex-wrap"
                      >
                        <div className="gs-video-profile-order-info space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="gs-profile-order-code font-black text-emerald-400">#{order.id}</span>

                            <span className="gs-profile-order-date text-slate-500 text-[10px]">{order.date}</span>
                          </div>

                          {Array.isArray(order.items) && order.items.length > 0 && (
                            <p className="text-slate-300 text-[11px] leading-relaxed break-words">
                              {order.items.slice(0, 3).map((item) =>
                                `${item.name || (currentLang === 'en' ? 'Product' : currentLang === 'ru' ? 'Товар' : 'პროდუქტი')}${item.customVariantName ? ` — ${item.customVariantName}` : ''} ×${Math.max(1, Number(item.quantity) || 1)}`
                              ).join(' · ')}
                              {order.items.length > 3 ? ` +${order.items.length - 3}` : ''}
                            </p>
                          )}
                          {Array.isArray(order.items) && order.items.length > 3 && <details className="gs-profile-order-more"><summary>{currentLang === 'en' ? 'All products in this order' : currentLang === 'ru' ? 'Все товары заказа' : 'შეკვეთის ყველა პროდუქტი'} ({order.items.length})</summary><ul>{order.items.map((item,index)=><li key={index}><span>{item.name || (currentLang === 'en' ? 'Product' : currentLang === 'ru' ? 'Товар' : 'პროდუქტი')}{item.customVariantName ? ` — ${item.customVariantName}` : ''}</span><b>×{Math.max(1,Number(item.quantity)||1)}</b></li>)}</ul></details>}
                        </div>

                        <div className="gs-video-profile-order-summary text-right flex sm:flex-col justify-between items-center sm:items-end w-full sm:w-auto">
                          <span className="font-black text-white text-sm">
                            {formatPrice(order.totalGEL)}
                          </span>

                          <span className={`gs-video-profile-status ${getOrderStatusClasses(order.status || 'New')} px-3 py-1 rounded-xl text-[10px] font-bold mt-1`}>
                            {localizeOrderStatus(order.status || 'New', currentLang)}
                          </span>
                        </div>
                        <CustomerOrderProgress order={order} lang={currentLang}/>
                        <CustomerOrderRequest order={order} lang={currentLang} disabled={supportOpen || isSubmittingSupport || !!myOrdersError || myOrdersLoading} onRequest={(kind) => {
                          if (supportOpen || isSubmittingSupport || myOrdersError || myOrdersLoading || !currentUser?.id || String(activeCartOwnerRef.current.userId ?? '') !== String(currentUser.id)) return;
                          const request = buildCustomerOrderRequest(order, kind, currentLang);
                          if (!request) return;
                          setOrderRequestDraft({ ...request, ownerId: currentUser.id });
                          setSupportRequestFilter('requests');
                          setSupportSubmission(null);
                          setSupportOpen(true);
                        }}/>
                      </div>
                    ))
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      <div className="gs-assistance-launchers contents">
      <div className={`gs-floating-ai${supportOpen || isCheckoutOpen || isAuthOpen || isAiAssistantOpen || isComparisonOpen || isTrackerOpen || isNotificationsOpen || isTermsOpen || isWarrantyOpen || isImageSearchOpen ? " gs-video-assistance-obscured" : ""}`}>
        <button
          type="button"
          onClick={() => setIsAiAssistantOpen(true)}
          className="gs-floating-action gs-floating-action--ai"
          aria-label={currentLang === 'en' ? 'Open AI assistant' : currentLang === 'ru' ? 'Открыть AI-помощника' : 'AI ასისტენტის გახსნა'}
        >
          <span className="gs-floating-action-icon">
            <Bot aria-hidden="true" />
            <Sparkles className="gs-floating-sparkle" aria-hidden="true" />
          </span>
          <span className="gs-floating-action-copy">
            <strong>{currentLang === 'en' ? 'AI Assistant' : currentLang === 'ru' ? 'AI-помощник' : 'AI ასისტენტი'}</strong>
            <small>{currentLang === 'en' ? 'Style & recommendations' : currentLang === 'ru' ? 'Стиль и рекомендации' : 'რჩევები და შერჩევა'}</small>
          </span>
          <span className="gs-floating-action-arrow" aria-hidden="true">↗</span>
        </button>
      </div>

      <div className={`gs-floating-support${supportOpen ? " gs-video-support-open" : ""}${isCheckoutOpen || isAuthOpen || isAiAssistantOpen || isComparisonOpen || isTrackerOpen || isNotificationsOpen || isTermsOpen || isWarrantyOpen || isImageSearchOpen ? " gs-video-assistance-obscured" : ""}`}>
        {supportOpen ? (
          <div className="gs-support-panel" role="region" aria-labelledby="gs-support-panel-title">
            <div className="gs-support-panel-heading">
              <span className="gs-support-heading-icon"><MessageSquare aria-hidden="true" /></span>
              <span className="gs-support-heading-copy">
                <strong id="gs-support-panel-title">{t.supportChat}</strong>
                <small>{currentLang === 'en' ? 'GEOSTORE · Customer care' : currentLang === 'ru' ? 'GEOSTORE · Поддержка клиентов' : 'GEOSTORE · მომხმარებელთა დახმარება'}</small>
              </span>
              <button
                type="button"
                onClick={() => { beginSupportThreadSession(); setSupportOpen(false); }}
                className="gs-support-close"
                aria-label={currentLang === 'en' ? 'Close' : currentLang === 'ru' ? 'Закрыть' : 'დახურვა'}
              >
                <X aria-hidden="true" />
              </button>
            </div>
            {supportSubmission ? (
              <div className="gs-support-form space-y-3" role="status" aria-live="polite">
                <p className="text-emerald-300 font-bold">
                  {currentLang === 'en' ? 'Your support request was sent.' : currentLang === 'ru' ? 'Ваше обращение отправлено.' : 'მოთხოვნა წარმატებით გაიგზავნა.'}
                </p>
                <p className="text-slate-300 text-xs leading-relaxed">
                  {currentLang === 'en' ? 'Save these details. The access code is shown only once and is needed to reopen this conversation.' : currentLang === 'ru' ? 'Сохраните эти данные. Код доступа показывается только один раз и нужен для повторного открытия переписки.' : 'შეინახე ეს მონაცემები. წვდომის კოდი მხოლოდ ერთხელ ჩანს და საჭიროა მიმოწერის ხელახლა გასახსნელად.'}
                </p>
                <label className="block text-xs text-slate-300">
                  {currentLang === 'en' ? 'Ticket number' : currentLang === 'ru' ? 'Номер обращения' : 'მიმართვის ნომერი'}
                  <input readOnly value={supportSubmission.ticketId} onFocus={(event) => event.target.select()} className="gs-support-field mt-1 w-full" />
                </label>
                <button type="button" onClick={async () => { try { await navigator.clipboard.writeText(supportSubmission.ticketId); alert(currentLang === 'en' ? 'Ticket number copied.' : currentLang === 'ru' ? 'Номер скопирован.' : 'ნომერი დაკოპირდა.'); } catch { alert(currentLang === 'en' ? 'Select and copy the ticket number above.' : currentLang === 'ru' ? 'Выделите и скопируйте номер выше.' : 'მონიშნე და დააკოპირე ზემოთ მოცემული ნომერი.'); } }} className="gs-support-submit">
                  {currentLang === 'en' ? 'Copy ticket number' : currentLang === 'ru' ? 'Копировать номер' : 'ნომრის კოპირება'}
                </button>
                <label className="block text-xs text-slate-300">
                  {currentLang === 'en' ? 'Private access code' : currentLang === 'ru' ? 'Личный код доступа' : 'პირადი წვდომის კოდი'}
                  <input readOnly value={supportSubmission.accessToken} onFocus={(event) => event.target.select()} className="gs-support-field mt-1 w-full" />
                </label>
                <button type="button" onClick={async () => { try { await navigator.clipboard.writeText(supportSubmission.accessToken); alert(currentLang === 'en' ? 'Access code copied.' : currentLang === 'ru' ? 'Код доступа скопирован.' : 'წვდომის კოდი დაკოპირდა.'); } catch { alert(currentLang === 'en' ? 'Select and copy the access code above.' : currentLang === 'ru' ? 'Выделите и скопируйте код выше.' : 'მონიშნე და დააკოპირე ზემოთ მოცემული კოდი.'); } }} className="gs-support-submit">
                  {currentLang === 'en' ? 'Copy access code' : currentLang === 'ru' ? 'Копировать код' : 'წვდომის კოდის კოპირება'}
                </button>
                <button type="button" onClick={() => setSupportSubmission(null)} className="w-full rounded-xl border border-slate-700 px-4 py-3 text-slate-200 font-bold">
                  {currentLang === 'en' ? 'Send another request' : currentLang === 'ru' ? 'Отправить ещё одно обращение' : 'ახალი მიმართვის გაგზავნა'}
                </button>
              </div>
            ) : (
            <form
              key={JSON.stringify([currentUser?.id ?? null, activeOrderRequestDraft?.subject ?? null])}
              onSubmit={async (e) => {
                e.preventDefault();
                if (isSubmittingSupport || supportCreateLockRef.current || authLoading) return;
                const requestOwnerId = currentUser?.id ?? null;
                const epoch = customerPrivateEpochRef.current;
                const stillCurrent = () => customerPrivateEpochRef.current === epoch && (activeCartOwnerRef.current.userId ?? null) === requestOwnerId;
                if (!stillCurrent()) return;

                const name = e.target.cname.value.trim();
                const email = e.target.cemail.value.trim();
                const subject = e.target.csubject.value.trim();
                const message = e.target.cmessage.value.trim();

                if (!name || !message || name.length > 100 || message.length > 4000 || subject.length > 150 || email.length > 254) return;
                const lock = {};
                supportCreateLockRef.current = lock;
                setIsSubmittingSupport(true);

                try {
                  const {data:{session},error:sessionError} = await supabase.auth.getSession();
                  if (!stillCurrent()) return;
                  if (sessionError || (session?.user?.id ?? null) !== requestOwnerId || (requestOwnerId && !session?.access_token)) throw new Error(currentLang === 'en' ? 'Session changed. Please reopen support.' : currentLang === 'ru' ? 'Сессия изменилась. Откройте поддержку снова.' : 'სესია შეიცვალა. ხელახლა გახსენი მხარდაჭერა.');
                  if (!window.crypto?.getRandomValues) {
                    throw new Error(currentLang === 'en'
                      ? 'Secure ticket creation is unavailable in this browser.'
                      : currentLang === 'ru'
                        ? 'Создание безопасного номера обращения недоступно в этом браузере.'
                        : 'ამ ბრაუზერში მიმართვის უსაფრთხო ნომრის შექმნა მიუწვდომელია.');
                  }
                  const requestSignature = JSON.stringify([name, email || null, subject || null, message]);
                  let pendingRequest = supportCreateRequestRef.current;

                  // Reuse the same ticket ID, access code and request key when
                  // the same form is retried after a timeout or lost response.
                  if (!pendingRequest || pendingRequest.signature !== requestSignature) {
                    const ticketBytes = new Uint8Array(16);
                    window.crypto.getRandomValues(ticketBytes);
                    const ticketId = `t-${Array.from(ticketBytes, byte => byte.toString(16).padStart(2, '0')).join('')}`;

                    const accessBytes = new Uint8Array(32);
                    window.crypto.getRandomValues(accessBytes);
                    const accessToken = Array.from(accessBytes, byte => byte.toString(16).padStart(2, '0')).join('');

                    const requestBytes = new Uint8Array(16);
                    window.crypto.getRandomValues(requestBytes);
                    requestBytes[6] = (requestBytes[6] & 0x0f) | 0x40;
                    requestBytes[8] = (requestBytes[8] & 0x3f) | 0x80;
                    const requestHex = Array.from(requestBytes, byte => byte.toString(16).padStart(2, '0')).join('');
                    const requestId = `${requestHex.slice(0, 8)}-${requestHex.slice(8, 12)}-${requestHex.slice(12, 16)}-${requestHex.slice(16, 20)}-${requestHex.slice(20)}`;

                    pendingRequest = { signature: requestSignature, ticketId, accessToken, requestId };
                    supportCreateRequestRef.current = pendingRequest;
                  }

                  const { ticketId, accessToken, requestId } = pendingRequest;
                  const response = await fetch(
                    `${SUPABASE_URL}/rest/v1/rpc/create_support_ticket_idempotent`,
                    {
                      method: 'POST',
                      headers: {apikey:SUPABASE_ANON_KEY,Authorization:`Bearer ${session?.access_token || SUPABASE_ANON_KEY}`,'Content-Type':'application/json'},
                      body: JSON.stringify({
                        p_id: ticketId,
                        p_customer_name: name,
                        p_email: email || null,
                        p_subject: subject || null,
                        p_message: message,
                        p_access_token: accessToken,
                        p_request_id: requestId
                      })
                    }
                  );

                  if (!response.ok) {
                    if (response.status === 429) {
                      throw new Error(currentLang === 'en'
                        ? 'Too many support requests. Please try again later.'
                        : currentLang === 'ru'
                          ? 'Слишком много обращений. Попробуйте позже.'
                          : 'ძალიან ბევრი მოთხოვნა გაიგზავნა. გთხოვთ, სცადოთ მოგვიანებით.');
                    }
                    throw new Error(currentLang === 'en'
                      ? 'Could not send the support request. Please try again later.'
                      : currentLang === 'ru'
                        ? 'Не удалось отправить обращение. Попробуйте позже.'
                        : 'მხარდაჭერის შეტყობინების გაგზავნა ვერ მოხერხდა. სცადეთ მოგვიანებით.');
                  }

                  const createdTicket = await response.json();
                  if (!createdTicket || createdTicket.ticket_id !== ticketId) {
                    throw new Error(currentLang === 'en'
                      ? 'The support request response could not be verified. Please retry.'
                      : currentLang === 'ru'
                        ? 'Не удалось проверить ответ сервера. Повторите попытку.'
                        : 'სერვერის პასუხის გადამოწმება ვერ მოხერხდა. ხელახლა სცადე.');
                  }

                  if (!stillCurrent()) return;
                  supportCreateRequestRef.current = null;
                  setSupportSubmission({ ticketId, accessToken });
                  setOrderRequestDraft(null);
                  e.target.reset();
                } catch (error) {
                  if (!stillCurrent()) return;
                  console.error('Support ticket error:', error);
                  alert(
                    error.message || (currentLang === 'en'
                      ? 'Could not send the support request.'
                      : currentLang === 'ru'
                        ? 'Не удалось отправить обращение в поддержку.'
                        : 'მხარდაჭერის შეტყობინების გაგზავნა ვერ მოხერხდა.')
                  );
                } finally {
                  if (supportCreateLockRef.current === lock) {
                    supportCreateLockRef.current = null;
                    setIsSubmittingSupport(false);
                  }
                }
              }}
              className="gs-support-form"
            >
              <input
                type="text"
                name="cname"
                aria-label={currentLang === 'en' ? 'Your name' : currentLang === 'ru' ? 'Ваше имя' : 'თქვენი სახელი'}
                placeholder={currentLang === 'en' ? 'Your name *' : currentLang === 'ru' ? 'Ваше имя *' : 'თქვენი სახელი *'}
                required
                maxLength={100}
                className="gs-support-field"
              />

              <input
                type="email"
                name="cemail"
                maxLength={254}
                aria-label={currentLang === 'en' ? 'Email' : currentLang === 'ru' ? 'Эл. почта' : 'ელფოსტა'}
                placeholder={currentLang === 'en' ? 'Email' : currentLang === 'ru' ? 'Эл. почта' : 'ელფოსტა'}
                className="gs-support-field"
              />

              <input
                type="text"
                name="csubject"
                defaultValue={activeOrderRequestDraft?.subject || ''}
                readOnly={!!activeOrderRequestDraft}
                maxLength={150}
                aria-label={currentLang === 'en' ? 'Subject' : currentLang === 'ru' ? 'Тема' : 'თემა'}
                placeholder={currentLang === 'en' ? 'Subject' : currentLang === 'ru' ? 'Тема' : 'თემა'}
                className="gs-support-field"
              />

              <textarea
                name="cmessage"
                rows="3"
                maxLength={4000}
                aria-label={currentLang === 'en' ? 'Message' : currentLang === 'ru' ? 'Сообщение' : 'შეტყობინება'}
                placeholder={currentLang === 'en' ? 'Write your message...' : currentLang === 'ru' ? 'Напишите сообщение...' : 'დაწერე შეტყობინება...'}
                required
                className="gs-support-field"
              />

              <button
                type="submit"
                disabled={isSubmittingSupport}
                aria-busy={isSubmittingSupport}
                className="gs-support-submit disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmittingSupport
                  ? (currentLang === 'en' ? 'Sending…' : currentLang === 'ru' ? 'Отправка…' : 'იგზავნება…')
                  : t.sendMessage}
              </button>
            </form>
            )}

              {currentUser?.id && (
<section className="gs-support-form mt-4 border-t border-slate-700 pt-4 space-y-3" aria-labelledby="gs-my-support-tickets-title">
                <div className="flex items-center justify-between gap-2">
                  <p id="gs-my-support-tickets-title" className="text-sm font-bold text-white">
                    {currentLang === 'en' ? 'My support requests' : currentLang === 'ru' ? 'Мои обращения' : 'ჩემი მხარდაჭერის მიმართვები'}
                  </p>
                  <span className="text-[10px] text-slate-400">{mySupportTickets.filter(ticket => matchesCustomerOrderRequestFilter(ticket.subject, supportRequestFilter)).length}</span>
                </div>
                <label className="block text-xs text-slate-300">
                  {currentLang === 'en' ? 'Request type' : currentLang === 'ru' ? 'Тип обращения' : 'მიმართვის ტიპი'}
                  <select className="gs-support-field mt-1 w-full" value={supportRequestFilter} onChange={event=>setSupportRequestFilter(event.target.value)}>
                    <option value="all">{currentLang === 'en' ? 'All requests' : currentLang === 'ru' ? 'Все обращения' : 'ყველა მიმართვა'}</option>
                    <option value="requests">{currentLang === 'en' ? 'Returns & exchanges' : currentLang === 'ru' ? 'Возвраты и обмены' : 'დაბრუნება და გაცვლა'}</option>
                    <option value="return">{currentLang === 'en' ? 'Returns' : currentLang === 'ru' ? 'Возвраты' : 'დაბრუნება'}</option>
                    <option value="exchange">{currentLang === 'en' ? 'Exchanges' : currentLang === 'ru' ? 'Обмены' : 'გაცვლა'}</option>
                  </select>
                </label>
                {supportRequestFilter !== 'all' && <p className="text-xs text-slate-400">{currentLang === 'en' ? 'These are support requests, not refund or exchange approvals. Results cover loaded requests only.' : currentLang === 'ru' ? 'Это обращения в поддержку, а не одобрение возврата или обмена. Показаны загруженные обращения.' : 'ეს მხარდაჭერის მიმართვებია და არა დაბრუნების ან გაცვლის დამტკიცება. ფილტრი მუშაობს ჩატვირთულ მიმართვებზე.'}</p>}
                {!mySupportTicketsLoading && !mySupportTicketsError && supportRequestFilter !== 'all' && !mySupportTickets.some(ticket=>matchesCustomerOrderRequestFilter(ticket.subject,supportRequestFilter)) && <p role="status" className="text-xs text-slate-300">{currentLang === 'en' ? 'No matching loaded requests.' : currentLang === 'ru' ? 'Нет подходящих загруженных обращений.' : 'ჩატვირთულ მიმართვებში შესაბამისი მოთხოვნა არ მოიძებნა.'}</p>}
                {mySupportTicketsLoading && !mySupportTickets.length && <p className="text-xs text-slate-400">{currentLang === 'en' ? 'Loading requests…' : currentLang === 'ru' ? 'Загрузка обращений…' : 'მიმართვები იტვირთება…'}</p>}
                {mySupportTicketsError && <p role="alert" className="text-xs text-rose-300">{mySupportTicketsError}</p>}
                {!mySupportTicketsLoading && !mySupportTicketsError && supportRequestFilter === 'all' && mySupportTickets.length === 0 && (
                  <p className="text-xs text-slate-400">{currentLang === 'en' ? 'No account-linked requests yet. Guest requests can still be opened below with their ticket number and access code.' : currentLang === 'ru' ? 'Пока нет обращений, связанных с аккаунтом. Гостевые обращения можно открыть ниже по номеру и коду доступа.' : 'ანგარიშთან დაკავშირებული მიმართვები ჯერ არ გაქვს. სტუმრის მიმართვის გახსნა კვლავ შეგიძლია ქვემოთ ნომრითა და წვდომის კოდით.'}</p>
                )}
                <div className="space-y-2">
                  {mySupportTickets.filter(ticket => matchesCustomerOrderRequestFilter(ticket.subject, supportRequestFilter)).map((ticket) => (
                    <div key={ticket.ticket_id} className="rounded-xl border border-slate-700 bg-slate-900/70 p-3 space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-white break-words">{ticket.subject || (currentLang === 'en' ? 'Support request' : currentLang === 'ru' ? 'Обращение в поддержку' : 'მხარდაჭერის მიმართვა')}</p>
                          <p className="text-[10px] text-slate-400 mt-1">{ticket.ticket_id}</p>
                        </div>
                        <span className="shrink-0 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2 py-1 text-[10px] text-cyan-200">
                          {ticket.status === 'მუშავდება' ? (currentLang === 'en' ? 'In progress' : currentLang === 'ru' ? 'В работе' : 'მუშავდება') : ticket.status === 'მოგვარებული' ? (currentLang === 'en' ? 'Resolved' : currentLang === 'ru' ? 'Решено' : 'მოგვარებული') : ticket.status === 'ღია' ? (currentLang === 'en' ? 'Open' : currentLang === 'ru' ? 'Открыто' : 'ღია') : ticket.status}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] text-slate-400">
                          {ticket.last_message_at ? new Date(ticket.last_message_at).toLocaleString(currentLang === 'en' ? 'en-US' : currentLang === 'ru' ? 'ru-RU' : 'ka-GE') : ''}
                          {Number(ticket.unread_count) > 0 ? ` · ${currentLang === 'en' ? 'New reply' : currentLang === 'ru' ? 'Новый ответ' : 'ახალი პასუხი'}` : ''}
                        </span>
                        <button type="button" disabled={supportThreadLoading} onClick={async () => {
                          const sessionId = beginSupportThreadSession();
                          setSupportLookupTicketId(ticket.ticket_id);
                          setSupportLookupAccessToken('');
                          setSupportThreadError('');
                          setSupportThreadLoaded(false);
                          setSupportThreadLoading(true);
                          try {
                            const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/get_support_ticket_messages`, {
                              method: 'POST',
                              headers: await getSupabaseHeaders({ authenticated: true }),
                              body: JSON.stringify({ p_ticket_id: ticket.ticket_id, p_access_token: null })
                            });
                            if (!response.ok) throw new Error('ACCESS_DENIED');
                            const rows = await response.json();
                            if (!Array.isArray(rows)) throw new Error('INVALID_RESPONSE');
                            if (sessionId !== supportThreadSessionRef.current) return;
                            setSupportThreadMessages(rows);
                            setSupportThreadLoaded(true);
                          } catch (error) {
                            if (sessionId === supportThreadSessionRef.current) {
                              console.error('Account-linked support conversation open failed:', error);
                              setSupportThreadError(currentLang === 'en' ? 'Could not open this request. Please try again.' : currentLang === 'ru' ? 'Не удалось открыть обращение. Попробуйте ещё раз.' : 'მიმართვის გახსნა ვერ მოხერხდა. სცადე ხელახლა.');
                            }
                          } finally {
                            if (sessionId === supportThreadSessionRef.current) setSupportThreadLoading(false);
                          }
                        }} className="rounded-lg border border-cyan-500/30 px-3 py-1.5 text-[10px] font-bold text-cyan-200 disabled:opacity-50">
                          {currentLang === 'en' ? 'Open' : currentLang === 'ru' ? 'Открыть' : 'გახსნა'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                {mySupportTicketsHasMore && (
                  <button
                    type="button"
                    disabled={mySupportTicketsLoadingMore || mySupportTicketsLoading}
                    onClick={async () => {
                      const requestSessionId = supportHistorySessionRef.current;
                      if (!mySupportTicketsCursor
                        || mySupportTicketsLoadingMore
                        || supportHistoryLoadMoreSessionRef.current === requestSessionId) return;
                      const requestOwnerId = String(currentUser?.id || '');
                      if (!requestOwnerId || supportHistoryOwnerRef.current !== requestOwnerId) return;
                      supportHistoryLoadMoreSessionRef.current = requestSessionId;
                      setMySupportTicketsLoadingMore(true);
                      setMySupportTicketsError('');
                      try {
                        const page = await fetchMySupportTickets({
                          supabaseUrl: SUPABASE_URL,
                          headers: await getSupabaseHeaders({ authenticated: true }),
                          cursor: mySupportTicketsCursor
                        });
                        if (requestSessionId !== supportHistorySessionRef.current
                          || supportHistoryOwnerRef.current !== requestOwnerId) return;
                        if (page === null) {
                          setMySupportTicketsHasMore(false);
                          setMySupportTicketsError(currentLang === 'en'
                            ? 'Support history pagination is not available until the database update is installed.'
                            : currentLang === 'ru'
                              ? 'Постраничная история обращений станет доступна после обновления базы данных.'
                              : 'მიმართვების გვერდებად ჩატვირთვა მონაცემთა ბაზის განახლების შემდეგ იქნება ხელმისაწვდომი.');
                        } else {
                          hasLoadedMoreSupportTicketsRef.current = true;
                          setMySupportTickets(previous => mergeSupportTicketPages(previous, page.rows));
                          setMySupportTicketsCursor(page.nextCursor);
                          setMySupportTicketsHasMore(Boolean(page.nextCursor));
                        }
                      } catch (error) {
                        if (requestSessionId === supportHistorySessionRef.current
                          && supportHistoryOwnerRef.current === requestOwnerId) {
                          console.warn('Could not load the next support history page:', error);
                          setMySupportTicketsError(currentLang === 'en'
                            ? 'Could not load more requests. Please try again.'
                            : currentLang === 'ru'
                              ? 'Не удалось загрузить следующие обращения. Попробуйте ещё раз.'
                              : 'შემდეგი მიმართვების ჩატვირთვა ვერ მოხერხდა. სცადე ხელახლა.');
                        }
                      } finally {
                        if (supportHistoryLoadMoreSessionRef.current === requestSessionId) {
                          supportHistoryLoadMoreSessionRef.current = null;
                          if (requestSessionId === supportHistorySessionRef.current) {
                            setMySupportTicketsLoadingMore(false);
                          }
                        }
                      }
                    }}
                    className="w-full rounded-lg border border-slate-600 px-3 py-2 text-xs font-semibold text-cyan-200 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {mySupportTicketsLoadingMore
                      ? (currentLang === 'en' ? 'Loading…' : currentLang === 'ru' ? 'Загрузка…' : 'იტვირთება…')
                      : (currentLang === 'en' ? 'Load more requests' : currentLang === 'ru' ? 'Загрузить ещё' : 'მეტის ჩატვირთვა')}
                  </button>
                )}
              </section>
              )}
            <div className="gs-support-form mt-4 border-t border-slate-700 pt-4 space-y-3">
              <p className="text-sm font-bold text-white">
                {currentLang === 'en' ? 'Continue an existing conversation' : currentLang === 'ru' ? 'Продолжить переписку' : 'არსებული მიმოწერის გაგრძელება'}
              </p>
              <p className="text-xs text-slate-400">
                {currentLang === 'en' ? 'Enter your ticket number and private access code.' : currentLang === 'ru' ? 'Введите номер обращения и личный код доступа.' : 'შეიყვანე მიმართვის ნომერი და პირადი წვდომის კოდი.'}
              </p>
              <form
                onSubmit={async (event) => {
                  event.preventDefault();
                  if (supportThreadLoading) return;
                  const sessionId = beginSupportThreadSession();
                  const ticketId = supportLookupTicketId.trim();
                  const accessToken = supportLookupAccessToken.trim();
                  if (!/^t-[a-f0-9]{32}$/i.test(ticketId) || (!/^[a-f0-9]{64}$/i.test(accessToken) && !currentUser?.id)) {
                    setSupportThreadError(currentLang === 'en' ? 'Check the ticket number and access code.' : currentLang === 'ru' ? 'Проверьте номер обращения и код доступа.' : 'შეამოწმე მიმართვის ნომერი და წვდომის კოდი.');
                    setSupportThreadLoaded(false);
                    setSupportThreadMessages([]);
                    setSupportTicketStatus(null);
                    return;
                  }
                  setSupportThreadLoading(true);
                  setSupportThreadError('');
                  setSupportThreadLoaded(false);
                  try {
                    const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/get_support_ticket_messages`, {
                      method: 'POST',
                      headers: await getSupabaseHeaders({ authenticated: true }),
                      body: JSON.stringify({ p_ticket_id: ticketId, p_access_token: accessToken })
                    });
                    if (!response.ok) throw new Error('ACCESS_DENIED');
                    const rows = await response.json();
                    if (!Array.isArray(rows)) throw new Error('INVALID_RESPONSE');
                    if (sessionId !== supportThreadSessionRef.current) return;
                    const statusSnapshot = await fetchSupportTicketStatus({
                      supabaseUrl: SUPABASE_URL,
                      headers: await getSupabaseHeaders({ authenticated: true }),
                      ticketId,
                      accessToken
                    }).catch(error => {
                      console.warn('Support ticket status lookup failed:', error);
                      return null;
                    });
                    if (sessionId !== supportThreadSessionRef.current) return;
                    setSupportTicketStatus(statusSnapshot);
                    setSupportThreadMessages(rows);
                    setSupportThreadLoaded(true);
                  } catch (error) {
                    if (sessionId === supportThreadSessionRef.current) {
                      console.error('Support conversation lookup error:', error);
                      setSupportThreadMessages([]);
                      setSupportTicketStatus(null);
                      setSupportThreadLoaded(false);
                      setSupportThreadError(currentLang === 'en'
                        ? 'Conversation not found or the access details are incorrect.'
                        : currentLang === 'ru'
                          ? 'Переписка не найдена или данные доступа неверны.'
                          : 'მიმოწერა ვერ მოიძებნა ან წვდომის მონაცემები არასწორია.');
                    }
                  } finally {
                    if (sessionId === supportThreadSessionRef.current) setSupportThreadLoading(false);
                  }
                }}
                className="space-y-2"
              >
                <input
                  type="text"
                  value={supportLookupTicketId}
                  onChange={(event) => setSupportLookupTicketId(event.target.value)}
                  placeholder={currentLang === 'en' ? 'Ticket number (t-...)' : currentLang === 'ru' ? 'Номер обращения (t-...)' : 'მიმართვის ნომერი (t-...)'}
                  aria-label={currentLang === 'en' ? 'Ticket number' : currentLang === 'ru' ? 'Номер обращения' : 'მიმართვის ნომერი'}
                  autoComplete="off"
                  maxLength={34}
                  className="gs-support-field w-full"
                  required
                />
                <input
                  type="password"
                  value={supportLookupAccessToken}
                  onChange={(event) => setSupportLookupAccessToken(event.target.value)}
                  placeholder={currentLang === 'en' ? 'Private access code' : currentLang === 'ru' ? 'Личный код доступа' : 'პირადი წვდომის კოდი'}
                  aria-label={currentLang === 'en' ? 'Private access code' : currentLang === 'ru' ? 'Личный код доступа' : 'პირადი წვდომის კოდი'}
                  autoComplete="off"
                  maxLength={64}
                  className="gs-support-field w-full"
                  required={!currentUser?.id}
                />
                <button type="submit" disabled={supportThreadLoading} className="gs-support-submit disabled:opacity-60">
                  {supportThreadLoading
                    ? (currentLang === 'en' ? 'Loading…' : currentLang === 'ru' ? 'Загрузка…' : 'იტვირთება…')
                    : (currentLang === 'en' ? 'Open conversation' : currentLang === 'ru' ? 'Открыть переписку' : 'მიმოწერის გახსნა')}
                </button>
              </form>

              {supportThreadError && <p role="alert" className="text-xs text-rose-300">{supportThreadError}</p>}

              {supportThreadLoaded && (
                <div className="space-y-3">
                  {supportTicketStatus?.status && (
                    <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/5 px-3 py-2 text-xs space-y-1" role="status" aria-live="polite">
                      <p className="text-slate-300">
                        {currentLang === 'en' ? 'Request status:' : currentLang === 'ru' ? 'Статус обращения:' : 'მიმართვის სტატუსი:'}{' '}
                        <strong className={supportTicketStatus.status === 'მოგვარებული' ? 'text-emerald-300' : 'text-cyan-200'}>
                          {supportTicketStatus.status === 'ღია'
                            ? (currentLang === 'en' ? 'Open' : currentLang === 'ru' ? 'Открыто' : 'ღია')
                            : supportTicketStatus.status === 'მუშავდება'
                              ? (currentLang === 'en' ? 'In progress' : currentLang === 'ru' ? 'В работе' : 'მუშავდება')
                              : supportTicketStatus.status === 'მოგვარებული'
                                ? (currentLang === 'en' ? 'Resolved' : currentLang === 'ru' ? 'Решено' : 'მოგვარებული')
                                : supportTicketStatus.status}
                        </strong>
                      </p>
                      {supportTicketStatus.last_message_at && (
                        <p className="text-[10px] text-slate-400">
                          {currentLang === 'en' ? 'Last update:' : currentLang === 'ru' ? 'Последнее обновление:' : 'ბოლო განახლება:'}{' '}
                          {new Date(supportTicketStatus.last_message_at).toLocaleString(currentLang === 'en' ? 'en-US' : currentLang === 'ru' ? 'ru-RU' : 'ka-GE')}
                        </p>
                      )}
                    </div>
                  )}
                  <div ref={supportThreadMessagesRef} className="gs-support-conversation max-h-64 overflow-y-auto space-y-2 pr-1" role="log" aria-live="polite" aria-label={currentLang === 'en' ? 'Conversation' : currentLang === 'ru' ? 'Переписка' : 'მიმოწერა'}>
                    {supportThreadMessages.length ? supportThreadMessages.map((item) => (
                      <div key={item.id} data-support-sender={item.sender_role === 'admin' ? 'support' : 'customer'} className={`gs-support-message rounded-xl p-3 text-xs ${item.sender_role === 'admin' ? 'bg-emerald-500/10 border border-emerald-500/20' : 'bg-slate-800 border border-slate-700'}`}>
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <strong className="text-slate-100">{item.sender_role === 'admin' ? (currentLang === 'en' ? 'GEOSTORE Support' : currentLang === 'ru' ? 'Поддержка GEOSTORE' : 'GEOSTORE მხარდაჭერა') : (item.sender_name || (currentLang === 'en' ? 'You' : currentLang === 'ru' ? 'Вы' : 'თქვენ'))}</strong>
                          <time className="text-[10px] text-slate-400">{item.created_at ? new Date(item.created_at).toLocaleString(currentLang === 'en' ? 'en-US' : currentLang === 'ru' ? 'ru-RU' : 'ka-GE') : ''}</time>
                        </div>
                        <p className="text-slate-200 whitespace-pre-wrap break-words">{item.message}</p>
                      </div>
                    )) : <p className="text-xs text-slate-400">{currentLang === 'en' ? 'No messages yet.' : currentLang === 'ru' ? 'Сообщений пока нет.' : 'შეტყობინებები ჯერ არ არის.'}</p>}
                  </div>
                  <form
                    onSubmit={async (event) => {
                      event.preventDefault();
                      if (supportReplyInFlightRef.current || supportThreadSending) return;
                      const replyForm = event.currentTarget;
                      const message = String(new FormData(replyForm).get('supportReply') || '').trim();
                      if (!message || message.length > 4000) return;
                      const ticketId = String(supportLookupTicketId || '').trim();
                      const accessToken = String(supportLookupAccessToken || '').trim();
                      if (!/^t-[a-f0-9]{32}$/i.test(ticketId) || (!/^[a-f0-9]{64}$/i.test(accessToken) && !currentUser?.id)) {
                        setSupportThreadError(currentLang === 'en'
                          ? 'The support ticket access details are invalid. Reopen the ticket and try again.'
                          : currentLang === 'ru'
                            ? 'Данные доступа к обращению недействительны. Откройте обращение заново.'
                            : 'მხარდაჭერის მოთხოვნის წვდომის მონაცემები არასწორია. ხელახლა გახსენი მოთხოვნა.');
                        return;
                      }
                      const replySessionId = supportThreadSessionRef.current;
                      supportReplyInFlightRef.current = true;
                      setSupportThreadSending(true);
                      setSupportThreadError('');
                      let requestId = null;
                      try {
                        const pendingRequest = supportReplyRequestRef.current.get(ticketId);
                        if (!pendingRequest || pendingRequest.message !== message) {
                          if (!window.crypto?.randomUUID) {
                            throw new Error('უსაფრთხო მოთხოვნის ID ვერ შეიქმნა. განაახლეთ ბრაუზერი და სცადეთ თავიდან.');
                          }
                          supportReplyRequestRef.current.set(ticketId, {
                            id: window.crypto.randomUUID(),
                            message
                          });
                        }
                        requestId = supportReplyRequestRef.current.get(ticketId).id;
                        const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/add_support_ticket_message_idempotent`, {
                          method: 'POST',
                          headers: await getSupabaseHeaders({ authenticated: true }),
                          body: JSON.stringify({
                            p_ticket_id: ticketId,
                            p_message: message,
                            p_access_token: accessToken,
                            p_request_id: requestId
                          })
                        });
                        if (!response.ok) throw new Error(await response.text());

                        // Persistence is confirmed. Remove only this request key,
                        // even if the customer has already navigated to another thread.
                        if (supportReplyRequestRef.current.get(ticketId)?.id === requestId) {
                          supportReplyRequestRef.current.delete(ticketId);
                        }
                        if (replySessionId !== supportThreadSessionRef.current) return;

                        // The message is already committed. Clear the composer now so
                        // a refresh failure cannot make the customer resend a duplicate.
                        replyForm.reset();

                        try {
                          const refreshResponse = await fetch(`${SUPABASE_URL}/rest/v1/rpc/get_support_ticket_messages`, {
                            method: 'POST',
                            headers: await getSupabaseHeaders({ authenticated: true }),
                            body: JSON.stringify({
                              p_ticket_id: ticketId,
                              p_access_token: accessToken
                            })
                          });
                          if (!refreshResponse.ok) throw new Error('REFRESH_FAILED');
                          const rows = await refreshResponse.json();
                          if (!Array.isArray(rows)) throw new Error('INVALID_RESPONSE');
                          if (replySessionId !== supportThreadSessionRef.current) return;
                          setSupportThreadMessages(rows);
                        } catch (refreshError) {
                          if (replySessionId !== supportThreadSessionRef.current) return;
                          console.warn('Support reply saved but conversation refresh failed:', refreshError);
                          setSupportThreadError(currentLang === 'en'
                            ? 'Your reply was sent, but the conversation could not refresh. Reopen it or try refreshing.'
                            : currentLang === 'ru'
                              ? 'Ответ отправлен, но переписка не обновилась. Откройте её заново или обновите.'
                              : 'პასუხი გაიგზავნა, მაგრამ მიმოწერის განახლება ვერ მოხერხდა. ხელახლა გახსენი ან განაახლე.');
                        }
                      } catch (error) {
                        if (replySessionId === supportThreadSessionRef.current) {
                          console.error('Support reply error:', error);
                          setSupportThreadError(currentLang === 'en'
                            ? 'Your reply could not be sent. Please try again.'
                            : currentLang === 'ru'
                              ? 'Не удалось отправить ответ. Попробуйте ещё раз.'
                              : 'პასუხის გაგზავნა ვერ მოხერხდა. სცადე ხელახლა.');
                        }
                      } finally {
                        if (replySessionId === supportThreadSessionRef.current) {
                          supportReplyInFlightRef.current = false;
                          setSupportThreadSending(false);
                        }
                      }
                    }}
                    className="space-y-2"
                  >
                    <textarea
                      name="supportReply"
                      aria-label={currentLang === 'en' ? 'Write a reply' : currentLang === 'ru' ? 'Напишите ответ' : 'დაწერე პასუხი'}
                      rows={2}
                      maxLength={4000}
                      required
                      placeholder={currentLang === 'en' ? 'Write a reply…' : currentLang === 'ru' ? 'Напишите ответ…' : 'დაწერე პასუხი…'}
                      className="gs-support-field w-full"
                    />
                    <button type="submit" disabled={supportThreadSending} className="gs-support-submit disabled:opacity-60">
                      {supportThreadSending
                        ? (currentLang === 'en' ? 'Sending…' : currentLang === 'ru' ? 'Отправка…' : 'იგზავნება…')
                        : (currentLang === 'en' ? 'Send reply' : currentLang === 'ru' ? 'Отправить ответ' : 'პასუხის გაგზავნა')}
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => { setSupportSubmission(null); setSupportOpen(true); }}
            className="gs-floating-action gs-floating-action--support"
            aria-label={currentLang === 'en' ? 'Open support chat' : currentLang === 'ru' ? 'Открыть чат поддержки' : 'მხარდაჭერის ჩატის გახსნა'}
          >
            <span className="gs-floating-action-icon"><MessageSquare aria-hidden="true" /></span>
            <span className="gs-floating-action-copy">
              <strong>{currentLang === 'en' ? 'Support' : currentLang === 'ru' ? 'Поддержка' : 'დახმარება'}</strong>
              <small>{currentLang === 'en' ? 'We are here to help' : currentLang === 'ru' ? 'Мы готовы помочь' : 'მოგვწერე ნებისმიერ დროს'}</small>
            </span>
            <span className="gs-support-online-dot" aria-label={currentLang === 'en' ? 'Online' : currentLang === 'ru' ? 'В сети' : 'ონლაინ'} />
          </button>
        )}
      </div>

      </div>

      {hasLoadedModals && (
        <Suspense fallback={null}>
          <Modals
        storefrontThemeScope={storefrontThemeScope(siteSettings?.visualDesign, activeTab)}
        storefrontThemeStyle={buildStorefrontVisualStyle(siteSettings?.visualDesign, storefrontViewport)}
        currentLang={currentLang}
        isCheckoutOpen={isCheckoutOpen}
        setIsCheckoutOpen={setIsCheckoutOpen}
        checkoutForm={checkoutForm}
        checkoutDisplayTotal={formatPrice(cartTotalGEL)}
        setCheckoutForm={setCheckoutForm}
        handlePlaceOrder={handlePlaceOrder}
        isSubmittingOrder={isSubmittingOrder}
        orderConfirmation={orderConfirmation}
        setOrderConfirmation={setOrderConfirmation}
        checkoutError={checkoutError}
        checkoutErrorField={checkoutErrorField}
        onCheckoutValidationEdit={() => {
          setCheckoutError('');
          setCheckoutErrorField(null);
        }}
        isAuthOpen={isAuthOpen}
        setIsAuthOpen={setIsAuthOpen}
        authMode={authMode}
        setAuthMode={setAuthMode}
        authForm={authForm}
        setAuthForm={setAuthForm}
        handleAuthSubmit={handleAuthSubmit}
        passkeyAvailable={passkeyAvailable&&!currentUser?.id&&!authLoading}
        passkeyBusy={passkeyBusy}
        passkeyFeedback={passkeyFeedback}
        onPasskeySignIn={handlePasskeySignIn}
        isTermsOpen={isTermsOpen}
        setIsTermsOpen={setIsTermsOpen}
        isWarrantyOpen={isWarrantyOpen}
        setIsWarrantyOpen={setIsWarrantyOpen}
        isTrackerOpen={isTrackerOpen}
        setIsTrackerOpen={setIsTrackerOpen}
        isNotificationsOpen={isNotificationsOpen}
        setIsNotificationsOpen={setIsNotificationsOpen}
        notifications={notifications}
        notificationsLoading={notificationsLoading}
        notificationsError={notificationsError}
        markAllNotificationsAsRead={markAllNotificationsAsRead}
        supportNotificationTickets={currentUser?.id && supportHistoryOwnerRef.current === String(currentUser.id) ? mySupportTickets : []}
        supportNotificationsLoading={mySupportTicketsLoading}
        supportNotificationsError={mySupportTicketsError}
        supportNotificationsHasMore={mySupportTicketsHasMore}
        onOpenSupportNotifications={()=>{setIsNotificationsOpen(false);setSupportSubmission(null);setSupportOpen(true);}}
        onOpenOrderHistory={()=>{setIsNotificationsOpen(false);setActiveTab('profile');}}
        orders={orders}
        lookupOrderForTracking={lookupOrderForTracking}
        selectedRegion={selectedRegion}
        setSelectedRegion={setSelectedRegion}
        deliveryFees={deliveryFees}
        currentUser={currentUser}
          />
        </Suspense>
      )}

      {isImageSearchOpen && (
        <Suspense fallback={null}>
          <ImageSearchModal
            currentLang={currentLang}
            isImageSearchOpen={isImageSearchOpen}
            setIsImageSearchOpen={setIsImageSearchOpen}
            products={products}
            addToCart={addToCart}
            formatPrice={formatPrice}
          />
        </Suspense>
      )}

      {hasLoadedAiAssistant && !authLoading && (
        <Suspense fallback={null}>
          <AiAssistantModal
        key={currentUser?.id ? 'user:'+currentUser.id : 'guest'}
        wardrobeOwnerId={currentUser?.id || null}
        currentLang={currentLang}
        isAiAssistantOpen={isAiAssistantOpen}
        setIsAiAssistantOpen={setIsAiAssistantOpen}
        products={products}
        categories={categories}
        vendorsList={vendorsList}
        lookupOrderForTracking={lookupOrderForTracking}
        coupons={coupons}
        siteSettings={siteSettings}
        deliveryFees={deliveryFees}
        addToCart={addToCart}
        formatPrice={formatPrice}
          />
        </Suspense>
      )}

      {isComparisonOpen && (
        <Suspense fallback={null}>
          <ProductCompareModal
            isComparisonOpen={isComparisonOpen}
            setIsComparisonOpen={setIsComparisonOpen}
            comparisonList={comparisonList}
            setComparisonList={setComparisonList}
            catalogProducts={products}
            onFindProduct={handleFindSavedProduct}
            currentLang={currentLang}
            addToCart={addToCart}
            formatPrice={formatPrice}
          />
        </Suspense>
      )}

      {showInstallModal && <InstallAppDialog platform={installPlatform} installed={appInstalled} lang={currentLang} onClose={()=>setShowInstallModal(false)}/>}

      {!showAdminWorkspace && <StorefrontFooter
        shoppingMode={effectiveShoppingMode}
        siteSettings={siteSettings}
        visualDesign={activeTab !== 'admin' ? siteSettings?.visualDesign : null}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        setIsTermsOpen={setIsTermsOpen}
        setIsWarrantyOpen={setIsWarrantyOpen}
        onOpenSupport={() => { setSupportSubmission(null); setSupportOpen(true); }}
        currentLang={currentLang}
      />}
    </div>
  );
}
