import './storefrontCatalogRecovery.css';
import './editorialFashion.css';
import {editorialFashionEnabled,editorialFashionOrder,editorialHeroCopy,editorialCategoryCopy,editorialCategoryKind,editorialCategoryPhoto,editorialArrivalsCopy,selectEditorialArrivals,editorialFeatureAnchor} from '../utils/editorialFashion.js';
import {categoryDisplayName,categoryLabelByStorageName} from '../utils/categoryIdentity.js';
import {indexCategoryChildren,indexCategoryCounts,indexedCategoryCount,sortCatalogueByPrice} from '../utils/cataloguePerformance.js';
// src/components/StoreView.jsx - Premium Category & Subcategory UI/UX Redesign Edition (100% Full & Safe with Category Image Support)
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { normalizeFlashCampaignTheme, normalizeFlashCampaignLayout, normalizeFlashCampaignBanner, normalizeFlashTimerStyle, normalizeFlashTimerMotion, normalizeFlashProductAppearance, normalizeFlashBannerAppearance, flashBannerStyle, resolveFlashDiscountStyle } from '../utils/flashCampaignThemes.js';
import { getSignatureCampaignSlides, signatureSlideIndex } from '../utils/signatureHero.js';
import { chromaStorefrontScope } from '../utils/chromaDesign.js';
import {luxuryReferenceSectionOrder} from '../utils/luxury3dDesign.js';
import {ultraReferenceSectionOrder, ultraCategoryPhoto, ultraDiscountPercent, nextUltraHeroFallback} from '../utils/ultra3dDesign.js';
import {ultraCategoryIllustration} from '../utils/ultraCategoryIllustration.js';
import { luxuryHeroImage, luxuryCategoryImage, luxuryCollectionImage } from '../utils/luxury3dAssets.js';
import {editorialHeroImage,editorialCategoryImage} from '../utils/editorialFashionAssets.js';
import ultraHeroArtwork from '../assets/ultra3d/hero-fashion.avif?url';
import ultraHeroFallback from '../assets/luxury3d/hero-models.webp?url';
import {ultraStudioDevice} from '../utils/ultra3dStudio.js';
import { validateImageFile } from '../utils/imageSafety';
import { getPaginationItems } from '../utils/pagination.js';
import {productPath,categoryPath,findPublishedRouteProduct,resolveCatalogueCategory,shouldHandleCatalogueClick} from '../utils/catalogueSeo.js';
import { buildStorefrontElementStyle, withStorefrontVideoTokens, normalizeStorefrontCustomSections, getStorefrontSectionOrder, storefrontViewportForWidth, buildStorefrontSectionGeometryProps } from '../utils/storefrontVisualDesign.js';
import { isShoesProductCategory, supportsSizeColorInventoryCategory } from '../utils/productCategories.js';
import { getAvailableProductColors, getAvailableProductSizes, hasProductVariantOptions, getCustomProductVariants, getCustomProductVariant, getProductAvailableStock, getProductStartingPrice, hasCustomProductVariants, hasSizeColorInventory, getProductSizeColorVariant, getAvailableSizeColorSizes, getAvailableSizeColorColors, getFirstAvailableSizeColorVariant } from '../utils/productVariants.js';
import { getActiveFlashSaleProducts, getEarliestFlashSaleEnd, getFlashSaleCountdown, getFlashSaleNextTickDelay } from '../utils/flashSaleTime.js';
import { 
  Heart, ShoppingBag, Sparkles, ArrowUpRight, ShieldCheck, Zap, X, Tag, 
  CheckCircle2, Eye, Award, Star, Smartphone, Laptop, Headphones, Watch, 
  Camera as CameraIcon, Tv, Speaker, Shirt, Briefcase, Gem, UserRound, SlidersHorizontal, ArrowUpDown, Calculator, Scale, MessageSquare, Timer, Ruler, Image as ImageIcon, Gift, PackageCheck, FileText, ShieldAlert, Compass, Footprints, ChevronDown, FolderTree, CornerDownRight, ChevronLeft, ChevronRight, Truck, RotateCcw, MessageCircle 
} from 'lucide-react';


import {getCharacterScenario} from '../utils/characterStudio.js';
import { shoppingSectionOrder, allowsShoppingDecorations } from '../utils/shoppingMode.js';
import { filterAvailableShoppingProducts, canFastAddProduct } from '../utils/fastShoppingProducts.js';
// Optimize only generated public category PNG paths; arbitrary URLs are never forwarded.
function categoryPhotoDeliveryUrl(source, width=640) {
  if(typeof source!=='string'||!/^https:\/\/xmtnszxtnfxnrojionoa\.supabase\.co\/storage\/v1\/object\/public\/storefront-media\/storefront\/categories\/\d+-\d+-[a-f0-9]{24}\.png$/i.test(source))return '';
  return '/_vercel/image?url='+encodeURIComponent(source)+'&w='+(width===320?320:640)+'&q=80';
}
// Keep the category usable when an image is slow, missing or cannot decode.
function CategoryCardPhoto({src,fallback='',priority=false,highPriority=priority,width=640,className='gs-category-photo'}) {
  const candidates=[...new Set([categoryPhotoDeliveryUrl(src,width),src,fallback].filter(Boolean))];
  // Reset the fallback chain when a viewport/mode change produces a new URL.
  // An old decode failure must not hide a new valid thumbnail.
  return <CategoryPhotoAttempt key={JSON.stringify(candidates)} candidates={candidates} priority={priority} highPriority={highPriority} className={className}/>;
}
function CategoryPhotoAttempt({candidates,priority,highPriority,className}) {
  const [failed,setFailed]=useState(0);
  const [ready,setReady]=useState(false);
  const active=candidates[failed];
  if(!active)return null;
  return <img key={active} className={className} data-category-photo-ready={ready?'true':'false'} src={active} alt="" aria-hidden="true" loading={priority?'eager':'lazy'} fetchPriority={highPriority?'high':'auto'} decoding="async" onLoad={()=>setReady(true)} onError={()=>{setReady(false);setFailed(value=>value+1);}} style={{visibility:ready?undefined:'hidden'}}/>;
}

const CharacterContextCard = React.lazy(()=>import('./CharacterMascot.jsx').then(module=>({default:module.CharacterContextCard})));

const buildCustomSectionResponsiveCss = section => {
  const makeRule = viewport => {
    const value = section.responsive?.[viewport] || {};
    const declarations = [];
    const colors = { backgroundColor: 'background-color', textColor: 'color' };
    Object.entries(colors).forEach(([key, property]) => {
      if (value[key]) declarations.push(property + ':' + value[key] + ' !important;');
    });
    const numeric = {
      padding: 'padding', maxWidth: 'max-width', marginTop: 'margin-top',
      marginBottom: 'margin-bottom', borderRadius: 'border-radius', minHeight: 'min-height'
    };
    Object.entries(numeric).forEach(([key, property]) => {
      if (value[key] != null) declarations.push(property + ':' + value[key] + 'px !important;');
    });
    if (value.align) declarations.push('text-align:' + value.align + ' !important;');
    return declarations.length ? '[data-gs-custom-section="' + section.id + '"]{' + declarations.join('') + '}' : '';
  };
  const tablet = makeRule('tablet');
  const mobile = makeRule('mobile');
  return (tablet ? '@media (min-width:641px) and (max-width:1023px){' + tablet + '}' : '') +
    (mobile ? '@media (max-width:640px){' + mobile + '}' : '');
};

import { canShowNexus,normalizeNexusSettings } from '../utils/nexusStudio.js';
import {indexNexusPublishedProducts,resolveNexusProduct} from '../utils/nexusCatalogue.js';
import NexusErrorBoundary from './NexusErrorBoundary.jsx';
const NexusExperience=React.lazy(()=>import('./NexusExperience.jsx'));
const EditorialSmartShopping=React.lazy(()=>import('./EditorialSmartShopping.jsx'));

export default function StoreView({
  campaignPreviewOnly=false,
  publishedNexusSettings=null,
  shoppingMode='legacy',
  publishedCharacterSettings=null,
  characterMobile=false,
  mobilePerformer=null,
  currentLang = 'ka',
  siteSettings,
  visualEditorViewport = null,
  banners = [],
  categories = [],
  selectedCategory,
  setSelectedCategory,
  filteredProducts: initialFilteredProducts,
  requestedSavedProductId = null,
  onSavedProductRequestHandled,
  searchQuery = '',
  setSearchQuery,
  wishlist,
  toggleWishlist,
  comparisonList = [],
  toggleComparison,
  addToCart,
  formatPrice,
  onProductOrderChange,
  catalogueNavigation=false,
  catalogueRoute=null,
  catalogueReady=false,
  catalogueProducts=[],
  onCatalogueNavigate,
  onOpenTracker,
  onOpenTerms,
  onOpenPrivacy,
  onOpenSupport,
  onChromaDealsAvailability
}) {
  // პროდუქტების ერთადერთი წყარო App.jsx-ია — აქ აღარ იგზავნება მეორე, დამოუკიდებელი Supabase მოთხოვნა.
  const activeProducts = initialFilteredProducts || [];
  const [liveSectionViewport,setLiveSectionViewport]=useState(()=>typeof window==='undefined'?'desktop':storefrontViewportForWidth(window.innerWidth));
  useEffect(()=>{
    if(visualEditorViewport||typeof window==='undefined')return;
    const sync=()=>setLiveSectionViewport(storefrontViewportForWidth(window.innerWidth));
    sync();window.addEventListener('resize',sync);
    return()=>window.removeEventListener('resize',sync);
  },[visualEditorViewport]);
  const baseSectionOrder=shoppingSectionOrder(getStorefrontSectionOrder(siteSettings?.visualDesign,visualEditorViewport||liveSectionViewport), visualEditorViewport || campaignPreviewOnly ? 'legacy' : shoppingMode);
  const editorialFashion=editorialFashionEnabled(siteSettings?.visualDesign)&&shoppingMode!=='fast'&&!campaignPreviewOnly;
  const sectionOrder=editorialFashion?editorialFashionOrder(baseSectionOrder,siteSettings?.visualDesign,shoppingMode):ultraReferenceSectionOrder(luxuryReferenceSectionOrder(baseSectionOrder,siteSettings?.visualDesign,shoppingMode),siteSettings?.visualDesign,shoppingMode);
  const sectionGeometryProps=(id,base={},secondary=false)=>{
    const props=siteSettings?.visualDesign?.ultra3d2026===true?{style:{}}:buildStorefrontSectionGeometryProps(siteSettings?.visualDesign,id,visualEditorViewport||liveSectionViewport,{secondary});
    return {...props,style:{...base,...props.style}};
  };

  const storeText = ({
    ka: { allCategories: 'ყველა კატეგორია', fullCollection: 'სრული კოლექცია', subcategories: 'სუბკატეგორიები კატეგორიისთვის:', close: 'დახურვა', allItems: 'ყველა', sort: 'დალაგება:', defaultSort: 'ნაგულისხმევი', priceLow: 'ფასით: დაბლიდან მაღლა ⬆', priceHigh: 'ფასით: მაღლიდან დაბლა ⬇', nameSort: 'დასახელებით (A-Z)', chooseSize: 'ზომის არჩევა', viewAdd: 'ნახვა და დამატება', addToCart: 'კალათაში დამატება', sizePrompt: 'აირჩიეთ ზომა (მხოლოდ მარაგშია):', recommendedSize: 'რეკომენდებული ზომა თქვენი პარამეტრებით:', color: 'ფერი:', description: 'პროდუქტის აღწერა:', defaultDescription: 'უმაღლესი ხარისხის პრემიუმ პროდუქცია.', inStock: 'მარაგშია:', available: 'ხელმისაწვდომია', outOfStock: 'მარაგში არ არის', deliveryFit: '(მორგება მიტანისას)', reviews: 'მომხმარებელთა ფოტო-შეფასებები', leaveReview: 'დატოვეთ შეფასება და ატვირთეთ ფოტო:', rating: 'შეფასება:', yourName: 'თქვენი სახელი *', reviewPlaceholder: 'როგორ მოგეწონათ პროდუქტი?...', minPrice: 'Min', maxPrice: 'Max', smartSize: 'ჭკვიანი ზომის შერჩევა', styleKicker: 'შეარჩიე შენი სტილი', heroTitle: 'შენი სტილი. შენი არჩევანი.', heroSubtitle: 'აღმოაჩინე ტანსაცმლის, ფეხსაცმლისა და აქსესუარების შერჩეული კოლექცია.', productsOnDisplay: 'პროდუქტი ვიტრინაზე', addToCartShort: 'კალათაში', viewCollection: 'კოლექციის ნახვა', limitedOffer: 'დროში შეზღუდული შეთავაზება', hurryDiscount: 'იჩქარეთ, ფასდაკლება იწურება!', hours: 'საათი', minutes: 'წუთი', seconds: 'წამი', discoverCollections: 'აღმოაჩინე კოლექციები', collectionIntro: 'შერჩეული მიმართულებები — იპოვე შენი შემდეგი საყვარელი სტილი', navigation: 'ნავიგაცია:', publishReview: 'შეფასების და ფოტოს გამოქვეყნება', price: 'ფასი:', clear: 'გასუფთავება', noFilterResults: 'მითითებული ფილტრებით პროდუქტები ვერ მოიძებნა.', wishlistTitle: 'სურვილების სიაში დამატება', compareTitle: 'შედარებაში დამატება', discount: 'ფასდაკლება', viewDetails: 'დეტალურად ნახვა', productDetails: 'პროდუქტის დეტალური ხედი', vendor: 'მომწოდებელი:', variant: 'აირჩიეთ ინდივიდუალური ვარიანტი:', material: 'მასალა / შემადგენლობა', durability: 'მდგრადობა / მახასიათებელი', giftWrap: 'სასაჩუქრე პრემიუმ შეფუთვა', giftWrapInfo: 'ყუთი, ბაფთა და ბარათი (+5 ₾)', giftMessage: 'სასაჩუქრე ბარათის ტექსტი (უფასო):', giftPlaceholder: 'ჩაწერეთ თქვენი სურვილი...', vipWarranty: 'VIP დაზღვევა და გაფართოებული გარანტია (+1 წელი)', warrantyInfo: 'სრული დაცვა დაზიანებისგან (+15 ₾)', uploadPhoto: 'ატვირთეთ ფოტო:', photoSelected: 'ფოტო არჩეულია', noReviews: 'ამ პროდუქტზე ჯერ არ არის შეფასებები.', enterMeasurements: 'მიეთითეთ თქვენი პარამეტრები', height: 'თქვენი სიმაღლე (სმ):', weight: 'თქვენი წონა (კგ):', heightExample: 'მაგ: 178', weightExample: 'მაგ: 75', calculateSize: 'ზომის გამოთვლა და შერჩევა', sizeGuide: 'ზომების გიდი', sizeChart: 'ზომების ცხრილი', clothingSizes: 'ტანსაცმლის ზომები', chest: 'გულმკერდი', waist: 'წელი', understand: 'გასაგებია', subcategoryHint: 'აირჩიეთ სუბკატეგორია ▾', categoryHint: 'კატეგორიის ნახვა', subCount: 'სუბ' },
    en: { allCategories: 'All categories', fullCollection: 'Full collection', subcategories: 'Subcategories for:', close: 'Close', allItems: 'All', sort: 'Sort:', defaultSort: 'Default', priceLow: 'Price: low to high ⬆', priceHigh: 'Price: high to low ⬇', nameSort: 'Name (A-Z)', chooseSize: 'Choose size', viewAdd: 'View & add', addToCart: 'Add to cart', sizePrompt: 'Choose a size (in-stock sizes only):', recommendedSize: 'Recommended size based on your measurements:', color: 'Color:', description: 'Product description:', defaultDescription: 'Premium product of excellent quality.', inStock: 'In stock:', available: 'Available', outOfStock: 'Out of stock', deliveryFit: '(fit can be checked on delivery)', reviews: 'Customer photo reviews', leaveReview: 'Leave a review and upload a photo:', rating: 'Rating:', yourName: 'Your name *', reviewPlaceholder: 'How did you like the product?...', minPrice: 'Min', maxPrice: 'Max', smartSize: 'Smart size selection', styleKicker: 'Find your style', heroTitle: 'Your style. Your choice.', heroSubtitle: 'Discover a curated collection of clothing, footwear and accessories.', productsOnDisplay: 'products in store', addToCartShort: 'Add to cart', viewCollection: 'Explore collection', limitedOffer: 'Limited-time offer', hurryDiscount: 'Hurry, the discount is ending!', hours: 'Hours', minutes: 'Minutes', seconds: 'Seconds', discoverCollections: 'Discover collections', collectionIntro: 'Curated collections — find your next favourite style', navigation: 'Navigation:', publishReview: 'Publish review and photo', price: 'Price:', clear: 'Clear', noFilterResults: 'No products match the selected filters.', wishlistTitle: 'Add to wishlist', compareTitle: 'Add to comparison', discount: 'Sale', viewDetails: 'View details', productDetails: 'Product details', vendor: 'Vendor:', variant: 'Choose a product option:', material: 'Material / composition', durability: 'Durability / features', giftWrap: 'Premium gift wrapping', giftWrapInfo: 'Box, ribbon and card (+5 ₾)', giftMessage: 'Gift card message (free):', giftPlaceholder: 'Write your message...', vipWarranty: 'VIP protection and extended warranty (+1 year)', warrantyInfo: 'Protection against damage (+15 ₾)', uploadPhoto: 'Upload a photo:', photoSelected: 'Photo selected', noReviews: 'There are no reviews for this product yet.', enterMeasurements: 'Enter your measurements', height: 'Your height (cm):', weight: 'Your weight (kg):', heightExample: 'e.g. 178', weightExample: 'e.g. 75', calculateSize: 'Calculate & select size', sizeGuide: 'Size guide', sizeChart: 'Size chart', clothingSizes: 'Clothing sizes', chest: 'Chest', waist: 'Waist', understand: 'Got it', subcategoryHint: 'Choose a subcategory ▾', categoryHint: 'View category', subCount: 'sub' }, ru: { allCategories: 'Все категории', fullCollection: 'Полная коллекция', subcategories: 'Подкатегории:', close: 'Закрыть', allItems: 'Все', sort: 'Сортировка:', defaultSort: 'По умолчанию', priceLow: 'Цена: по возрастанию ⬆', priceHigh: 'Цена: по убыванию ⬇', nameSort: 'Название (А-Я)', chooseSize: 'Выбрать размер', viewAdd: 'Посмотреть и добавить', addToCart: 'Добавить в корзину', sizePrompt: 'Выберите размер (только в наличии):', recommendedSize: 'Рекомендуемый размер по вашим параметрам:', color: 'Цвет:', description: 'Описание товара:', defaultDescription: 'Премиальный товар отличного качества.', inStock: 'В наличии:', available: 'Доступен', outOfStock: 'Нет в наличии', deliveryFit: '(можно проверить при доставке)', reviews: 'Фотоотзывы покупателей', leaveReview: 'Оставьте отзыв и загрузите фото:', rating: 'Оценка:', yourName: 'Ваше имя *', reviewPlaceholder: 'Как вам понравился товар?...', minPrice: 'Мин', maxPrice: 'Макс', smartSize: 'Подбор размера', styleKicker: 'Найди свой стиль', heroTitle: 'Твой стиль. Твой выбор.', heroSubtitle: 'Откройте подборку одежды, обуви и аксессуаров.', productsOnDisplay: 'товаров в магазине', addToCartShort: 'В корзину', viewCollection: 'Смотреть коллекцию', limitedOffer: 'Предложение ограничено по времени', hurryDiscount: 'Поторопитесь, скидка скоро закончится!', hours: 'Часы', minutes: 'Минуты', seconds: 'Секунды', discoverCollections: 'Откройте коллекции', collectionIntro: 'Подборка направлений — найдите свой новый любимый стиль', navigation: 'Навигация:', publishReview: 'Опубликовать отзыв и фото', price: 'Цена:', clear: 'Очистить', noFilterResults: 'По выбранным фильтрам товары не найдены.', wishlistTitle: 'Добавить в избранное', compareTitle: 'Добавить к сравнению', discount: 'Скидка', viewDetails: 'Подробнее', productDetails: 'Информация о товаре', vendor: 'Поставщик:', variant: 'Выберите вариант товара:', material: 'Материал / состав', durability: 'Износостойкость / характеристики', giftWrap: 'Премиальная подарочная упаковка', giftWrapInfo: 'Коробка, лента и открытка (+5 ₾)', giftMessage: 'Текст подарочной открытки (бесплатно):', giftPlaceholder: 'Напишите пожелание...', vipWarranty: 'VIP-защита и расширенная гарантия (+1 год)', warrantyInfo: 'Полная защита от повреждений (+15 ₾)', uploadPhoto: 'Загрузить фото:', photoSelected: 'Фото выбрано', noReviews: 'Пока нет отзывов об этом товаре.', enterMeasurements: 'Укажите ваши параметры', height: 'Ваш рост (см):', weight: 'Ваш вес (кг):', heightExample: 'например, 178', weightExample: 'например, 75', calculateSize: 'Рассчитать и выбрать размер', sizeGuide: 'Таблица размеров', sizeChart: 'Таблица размеров', clothingSizes: 'Размеры одежды', chest: 'Грудь', waist: 'Талия', understand: 'Понятно', subcategoryHint: 'Выберите подкатегорию ▾', categoryHint: 'Смотреть категорию', subCount: 'подкат.' }
  })[currentLang] || { allCategories: 'ყველა კატეგორია', fullCollection: 'სრული კოლექცია', subcategories: 'სუბკატეგორიები კატეგორიისთვის:', close: 'დახურვა', allItems: 'ყველა', sort: 'დალაგება:', defaultSort: 'ნაგულისხმევი', priceLow: 'ფასით: დაბლიდან მაღლა ⬆', priceHigh: 'ფასით: მაღლიდან დაბლა ⬇', nameSort: 'დასახელებით (A-Z)', chooseSize: 'ზომის არჩევა', viewAdd: 'ნახვა და დამატება', addToCart: 'კალათაში დამატება', sizePrompt: 'აირჩიეთ ზომა (მხოლოდ მარაგშია):', recommendedSize: 'რეკომენდებული ზომა თქვენი პარამეტრებით:', color: 'ფერი:', description: 'პროდუქტის აღწერა:', defaultDescription: 'უმაღლესი ხარისხის პრემიუმ პროდუქცია.', inStock: 'მარაგშია:', available: 'ხელმისაწვდომია', outOfStock: 'მარაგში არ არის', deliveryFit: '(მორგება მიტანისას)', reviews: 'მომხმარებელთა ფოტო-შეფასებები', leaveReview: 'დატოვეთ შეფასება და ატვირთეთ ფოტო:', rating: 'შეფასება:', yourName: 'თქვენი სახელი *', reviewPlaceholder: 'როგორ მოგეწონათ პროდუქტი?...', minPrice: 'Min', maxPrice: 'Max' };

  const visualCopy = siteSettings?.visualDesign?.copy || {};
  const flashCampaignBanner = normalizeFlashCampaignBanner(siteSettings?.visualDesign?.flashCampaignBanner);
  const flashBannerAppearance = normalizeFlashBannerAppearance(siteSettings?.visualDesign?.flashBannerAppearance);
  const flashLabels = currentLang === 'en'
    ? { ends: 'Ends', locale: 'en-GB', remaining: 'Time remaining', hours: 'Hours', minutes: 'Minutes', seconds: 'Seconds', save: 'Save', last: n => `Only ${n} left`, soldOut: 'Sold out' }
    : currentLang === 'ru'
      ? { ends: 'До', locale: 'ru-RU', remaining: 'Осталось', hours: 'Часы', minutes: 'Минуты', seconds: 'Секунды', save: 'Экономия', last: n => `Осталось: ${n}`, soldOut: 'Нет в наличии' }
      : { ends: 'დასრულდება', locale: 'ka-GE', remaining: 'დარჩენილია', hours: 'საათი', minutes: 'წუთი', seconds: 'წამი', save: 'ზოგავ', last: n => `ბოლო ${n} ცალი`, soldOut: 'ამოიწურა' };
  const flashBannerNode = flashCampaignBanner ? <img key={flashCampaignBanner} src={flashCampaignBanner} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" style={flashBannerStyle(flashBannerAppearance,visualEditorViewport||liveSectionViewport)} className="gs-flash-campaign-banner" onError={event=>{event.currentTarget.hidden=true;}} /> : null;
  const signatureHero = siteSettings?.visualDesign?.signature2026 === true;
  const ultraHero=!editorialFashion&&siteSettings?.visualDesign?.ultra3d2026===true;
  const luxuryArtworkEnabled=!ultraHero&&(editorialFashion||siteSettings?.visualDesign?.luxury3d2026===true);
  const chromaHero = !luxuryArtworkEnabled && chromaStorefrontScope(siteSettings?.visualDesign) === 'chroma';
  const editorialHero = signatureHero || chromaHero || luxuryArtworkEnabled || ultraHero;
  // The live phone uses the native top layer, while the editor keeps its
  // controls in the preview frame (no modal outside the editor).
  const mobileFilterSheet = chromaHero && !visualEditorViewport && liveSectionViewport === 'mobile' &&
    typeof HTMLDialogElement !== 'undefined' && typeof HTMLDialogElement.prototype.showModal === 'function';
  const luxuryCompactFilters = luxuryArtworkEnabled && !campaignPreviewOnly && (visualEditorViewport || shoppingMode !== 'fast') && (visualEditorViewport || liveSectionViewport) === 'mobile';
  const ultraCompactFilters=ultraHero&&!campaignPreviewOnly&&(visualEditorViewport||shoppingMode!=='fast')&&(visualEditorViewport||liveSectionViewport)==='mobile';
  const FilterContainer = mobileFilterSheet ? 'dialog' : (luxuryCompactFilters||ultraCompactFilters) ? 'details' : React.Fragment;
  const filterDialogRef = useRef(null);
  const filterTriggerRef = useRef(null);
  const [filterSheetOpen,setFilterSheetOpen] = useState(false);
  useEffect(()=>{if(!mobileFilterSheet)setFilterSheetOpen(false);},[mobileFilterSheet]);
  const filterLabels = currentLang==='en'?['Filters','Done','Close filters']:currentLang==='ru'?['Фильтры','Готово','Закрыть фильтры']:['ფილტრები','მზადაა','ფილტრების დახურვა'];
  const serviceLabels = ({
    ka: [['მიწოდება','შეკვეთის სტატუსი'],['დაბრუნების პირობები','წესები და პირობები'],['კონფიდენციალურობა','მონაცემთა დაცვის პოლიტიკა'],['მხარდაჭერა','დაგვიკავშირდი']],
    en: [['Delivery','Track your order'],['Returns','Terms and conditions'],['Privacy','Data protection policy'],['Support','Contact us']],
    ru: [['Доставка','Статус заказа'],['Возврат','Условия и правила'],['Конфиденциальность','Политика защиты данных'],['Поддержка','Связаться с нами']]
  })[currentLang] || [['მიწოდება','შეკვეთის სტატუსი'],['დაბრუნების პირობები','წესები და პირობები'],['კონფიდენციალურობა','მონაცემთა დაცვის პოლიტიკა'],['მხარდაჭერა','დაგვიკავშირდი']];
  const signatureServices = [
    {Icon:Truck, action:onOpenTracker},
    {Icon:RotateCcw, action:onOpenTerms},
    {Icon:ShieldCheck, action:onOpenPrivacy},
    {Icon:MessageCircle, action:onOpenSupport}
  ].map((service,index)=>({...service, labels:serviceLabels[index]})).filter(service=>typeof service.action==='function');
  const [heroSlideIndex, setHeroSlideIndex] = useState(0);
  const campaignSlides = useMemo(() => editorialHero && siteSettings?.visualDesign?.sections?.banners !== false ? getSignatureCampaignSlides(banners) : [], [editorialHero, banners, siteSettings?.visualDesign?.sections?.banners]);
  const heroSlideCount = 1 + campaignSlides.length;
  const activeHeroIndex = signatureSlideIndex(heroSlideIndex, heroSlideCount);
  const heroCampaign = activeHeroIndex > 0 ? campaignSlides[activeHeroIndex - 1] : null;
  useEffect(() => { if (heroSlideIndex !== activeHeroIndex) setHeroSlideIndex(activeHeroIndex); }, [heroSlideIndex, activeHeroIndex]);
  const heroNavLabels = currentLang === 'en' ? ['Previous slide', 'Next slide', 'Slide'] : currentLang === 'ru' ? ['Предыдущий слайд', 'Следующий слайд', 'Слайд'] : ['წინა სლაიდი', 'შემდეგი სლაიდი', 'სლაიდი'];
  const videoElementStyle = targetId => withStorefrontVideoTokens(buildStorefrontElementStyle(siteSettings?.visualDesign, targetId, visualEditorViewport||liveSectionViewport), targetId);
  const customSections = normalizeStorefrontCustomSections(siteSettings?.visualDesign?.customSections);

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeImage, setActiveImage] = useState(null);
  const [failedDetailImage, setFailedDetailImage] = useState('');
  const productCloseButtonRef = useRef(null);
  const productReturnFocusRef = useRef(null);
  const productDialogRef = useRef(null);

  const [sortBy, setSortBy] = useState('default');
  const [minPrice, setMinPrice] = useState('');
  const [productPage, setProductPage] = useState(1);
  const PRODUCTS_PER_PAGE = 12;
  const [maxPrice, setMaxPrice] = useState('');
  const [stockOnly, setStockOnly] = useState(false);
  const fastShopping = shoppingMode === 'fast' && !visualEditorViewport && !campaignPreviewOnly;
  const stockFilterAvailable = fastShopping || (luxuryArtworkEnabled && catalogueNavigation && !visualEditorViewport && !campaignPreviewOnly) || (ultraHero&&catalogueNavigation&&!visualEditorViewport&&!campaignPreviewOnly);
  const stockFilterActive = stockFilterAvailable && catalogueReady && stockOnly;
  const shoppingDecorationsAllowed = allowsShoppingDecorations(fastShopping ? 'fast' : 'legacy');
  const fastLabels = ({ka:{stock:'მხოლოდ მარაგში',add:'კალათაში დამატება'},en:{stock:'In stock only',add:'Add to cart'},ru:{stock:'Только в наличии',add:'В корзину'}})[currentLang] || {stock:'მხოლოდ მარაგში',add:'კალათაში დამატება'};

  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedCustomVariantId, setSelectedCustomVariantId] = useState('');
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);

  // 🌟 ჭკვიანი ზომის შერჩევის სახელმწიფო (Smart Size Recommender)
  const [isSmartSizeModalOpen, setIsSmartSizeModalOpen] = useState(false);
  const [userHeight, setUserHeight] = useState('');
  const [userWeight, setUserWeight] = useState('');
  const [smartRecommendedSize, setSmartRecommendedSize] = useState(null);

  const [isGiftWrapped, setIsGiftWrapped] = useState(false);
  const [giftMessage, setGiftMessage] = useState('');
  const [hasVipWarranty, setHasVipWarranty] = useState(false);

  const [selectedSubCategory, setSelectedSubCategory] = useState(null);
  const [openParentCatId, setOpenParentCatId] = useState(null);
  const categoryPanelRef=useRef(null);
  const categoryReturnFocusRef=useRef(null);
  const pendingCategoryRevealRef=useRef(false);
  const [categoryRevealVersion,setCategoryRevealVersion]=useState(0);
  const requestCategoryReveal=(event,hasChildren)=>{
    if(!hasChildren||!catalogueNavigation)return;
    categoryReturnFocusRef.current=event.currentTarget;
    pendingCategoryRevealRef.current=true;
    setCategoryRevealVersion(value=>value+1);
  };

  const hasActiveCatalogFilters = Boolean(String(searchQuery || '').trim()) ||
    (Boolean(selectedCategory) && selectedCategory !== 'ყველა') ||
    Boolean(selectedSubCategory) || minPrice !== '' || maxPrice !== '' || sortBy !== 'default' || stockFilterActive;
  const resetCatalogFilters = () => {
    setSearchQuery?.('');
    selectCatalogueCategory('ყველა');
    setMinPrice('');
    setMaxPrice('');
    setSortBy('default');
    setStockOnly(false);
    setProductPage(1);
  };

  useEffect(() => {
    setProductPage(1);
  }, [selectedCategory, selectedSubCategory, minPrice, maxPrice, sortBy, searchQuery, stockFilterActive]);

  // Countdown is always derived from the server-persisted end timestamp.
  // Refreshing or reopening the storefront never starts a new sale timer.
  const [flashSaleClock, setFlashSaleClock] = useState(() => Date.now());

  useEffect(() => {
    let timer = null;
    const schedule = (now) => {
      // No active or scheduled promotion: do not rerender the whole store every second.
      if (document.visibilityState === 'hidden') return;
      const delay = getFlashSaleNextTickDelay(activeProducts, now);
      if (delay !== null) timer = window.setTimeout(tick, delay);
    };
    const tick = () => {
      const now = Date.now();
      setFlashSaleClock(now);
      schedule(now);
    };
    const refreshWhenVisible = () => {
      if (timer !== null) window.clearTimeout(timer);
      timer = null;
      if (document.visibilityState === 'visible') tick();
    };
    tick();
    document.addEventListener('visibilitychange', refreshWhenVisible);
    return () => {
      if (timer !== null) window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', refreshWhenVisible);
    };
  }, [activeProducts]);

  const [allReviews, setAllReviews] = useState(() => {
    try { const saved = localStorage.getItem('geostore_product_reviews'); return saved ? JSON.parse(saved) : {}; } catch { return {}; }
  });
  const [newReviewAuthor, setNewReviewAuthor] = useState('');
  const [newReviewComment, setNewReviewComment] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewImage, setNewReviewImage] = useState('');

  useEffect(() => {
    try { localStorage.setItem('geostore_product_reviews', JSON.stringify(allReviews)); } catch {}
  }, [allReviews]);

  // 🌟 შემოწმება: არის თუ არა პროდუქტი ტანსაცმელი ან ფეხსაცმელი
  const isClothingOrFootwear = (prod) => {
    if (!prod) return false;
    return supportsSizeColorInventoryCategory(prod.category) ||
      supportsSizeColorInventoryCategory(prod.name);
  };

  const handleOpenProduct = (prod, triggerNode = null, fromRoute=false) => {
    if(catalogueNavigation&&!fromRoute&&productPath(prod.id))onCatalogueNavigate?.(productPath(prod.id));
    // Keep a stable keyboard return target without changing any product data.
    productReturnFocusRef.current = triggerNode || (typeof document !== 'undefined' ? document.activeElement : null);
    setSelectedProduct(prod);
    setFailedDetailImage('');
    setActiveImage(prod.image || prod.gallery?.[0] || null);
    
    const availableSizes = getAvailableProductSizes(prod);
    const availableColors = getAvailableProductColors(prod);
    const firstSizeColorVariant = getFirstAvailableSizeColorVariant(prod);
    setSelectedSize(firstSizeColorVariant?.size || availableSizes[0] || '');
    setSelectedColor(firstSizeColorVariant?.color || availableColors[0] || '');
    const customVariants = getCustomProductVariants(prod);
    setSelectedCustomVariantId(customVariants.find(variant => variant.stock > 0)?.id || '');


    setIsGiftWrapped(false);
    setGiftMessage('');
    setHasVipWarranty(false);
    setSmartRecommendedSize(null);
    setUserHeight('');
    setUserWeight('');
    setNewReviewAuthor('');
    setNewReviewComment('');
    setNewReviewRating(5);
    setNewReviewImage('');
  };

  useEffect(() => {
    if (requestedSavedProductId === null || requestedSavedProductId === undefined) return;
    const currentProduct = activeProducts.find(product => String(product?.id) === String(requestedSavedProductId));
    if (currentProduct) handleOpenProduct(currentProduct);
    onSavedProductRequestHandled?.(null);
  }, [requestedSavedProductId, activeProducts, onSavedProductRequestHandled]);

  const closeProductDetails = (fromRoute=false) => {
    if(catalogueNavigation&&fromRoute!==true&&catalogueRoute?.kind==='product')onCatalogueNavigate?.(categoryPath(selectedSubCategory||selectedCategory)||'/',{replace:true});
    setSelectedProduct(null);
    setIsSmartSizeModalOpen(false);
    setIsSizeGuideOpen(false);
  };

  // Direct route resolution waits for a verified server catalogue, never cached
  // or hidden products. Editor instances opt out of browser navigation.
  useEffect(()=>{
    if(!catalogueNavigation||catalogueRoute?.kind!=='product')return;
    const product=findPublishedRouteProduct(catalogueProducts,catalogueRoute.value,catalogueReady);
    if(product&&String(selectedProduct?.id)!==String(product.id)){
      const trigger=Array.from(document.querySelectorAll('.gs-catalog-product-title-action[href]')).find(node=>node.getAttribute('href')===productPath(product.id));
      handleOpenProduct(product,trigger||null,true);
    }
    else if(!product&&selectedProduct&&catalogueReady)closeProductDetails(true);
  },[catalogueNavigation,catalogueRoute,catalogueReady,catalogueProducts]);
  // Product refreshes must not reopen a manually collapsed category panel.
  useEffect(()=>{
    if(!catalogueNavigation||!catalogueRoute||catalogueRoute.kind==='product')return;
    if(selectedProduct)closeProductDetails(true);
    if(catalogueRoute.kind==='category'){
      const target=resolveCatalogueCategory(categories,catalogueRoute.value);
      setSelectedCategory(target.category);setSelectedSubCategory(target.subcategory);setOpenParentCatId(target.parentId);
    }else{
      setSelectedCategory('ყველა');setSelectedSubCategory(null);setOpenParentCatId(null);
    }
  },[catalogueNavigation,catalogueRoute,categories]);
  const selectCatalogueCategory=(name,subcategory=null,parentId=null)=>{
    if(catalogueNavigation)onCatalogueNavigate?.(categoryPath(subcategory||name)||'/');
    setSelectedCategory(name);setSelectedSubCategory(subcategory);setOpenParentCatId(parentId);
  };
  const unavailableRoute=catalogueNavigation&&catalogueReady&&catalogueRoute?.kind==='product'&&!findPublishedRouteProduct(catalogueProducts,catalogueRoute.value,true);

  useEffect(() => {
    if (!selectedProduct) return undefined;
    // An actual control receives focus after opening (not the overlay itself).
    productCloseButtonRef.current?.focus();
    const returnTarget = productReturnFocusRef.current;
    return () => {
      if (returnTarget?.isConnected && typeof returnTarget.focus === 'function') {
        returnTarget.focus();
      }
    };
  }, [selectedProduct]);

  useEffect(() => {
    if (!selectedProduct) return undefined;
    const handleProductDialogKeyDown = (event) => {
      // Tab stays in the main product dialog; nested size overlays handle their own focus.
      if (event.key === 'Tab' && !isSmartSizeModalOpen && !isSizeGuideOpen) {
        const dialog = productDialogRef.current;
        if (!dialog) return;
        const focusables = [...dialog.querySelectorAll('button:not([disabled]), summary, a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')]
          .filter(node => node.getClientRects().length > 0 && getComputedStyle(node).visibility !== 'hidden');
        if (focusables.length === 0) {
          event.preventDefault();
          productCloseButtonRef.current?.focus();
          return;
        }
        const first = focusables[0], last = focusables[focusables.length - 1];
        const active = document.activeElement;
        if (!dialog.contains(active) || (event.shiftKey && active === first)) {
          event.preventDefault();
          (event.shiftKey ? last : first).focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first.focus();
        }
        return;
      }
      if (event.key !== 'Escape') return;
      event.preventDefault();
      if (isSmartSizeModalOpen) setIsSmartSizeModalOpen(false);
      else if (isSizeGuideOpen) setIsSizeGuideOpen(false);
      else closeProductDetails();
    };
    document.addEventListener('keydown', handleProductDialogKeyDown);
    return () => document.removeEventListener('keydown', handleProductDialogKeyDown);
  }, [selectedProduct, isSmartSizeModalOpen, isSizeGuideOpen]);

  const handleCalculateSmartSize = (e) => {
    e.preventDefault();
    const h = Number(userHeight);
    const w = Number(userWeight);
    if (!h || !w) return;

    let rec = 'M';
    const isShoe = isShoesProductCategory(selectedProduct?.category) ||
      isShoesProductCategory(selectedProduct?.name);

    if (isShoe && ultraHero) return; // Height does not establish shoe size.
    if (isShoe) {
      if (h < 165) rec = '39';
      else if (h < 172) rec = '40';
      else if (h < 178) rec = '41';
      else if (h < 184) rec = '42';
      else rec = '43';
    } else {
      if (w < 60) rec = 'S';
      else if (w < 72) rec = 'M';
      else if (w < 85) rec = 'L';
      else if (w < 98) rec = 'XL';
      else rec = 'XXL';
    }

    const available = hasSizeColorInventory(selectedProduct)
      ? getAvailableSizeColorSizes(selectedProduct, selectedColor)
      : getAvailableProductSizes(selectedProduct);
    if (!available.length) return;
    if (!available.includes(rec)) {
      if (ultraHero) { setSmartRecommendedSize(''); return; }
      rec = available[0];
    }

    setSmartRecommendedSize(rec);
    setSelectedSize(rec);
  };

  const handleReviewImageChange = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      await validateImageFile(file);
      const reader = new FileReader();
      reader.onload = () => setNewReviewImage(reader.result);
      reader.onerror = () => alert('ფოტოს წაკითხვა ვერ მოხერხდა.');
      reader.readAsDataURL(file);
    } catch (error) {
      alert(error.message || 'ფოტოს ატვირთვა ვერ მოხერხდა.');
    }
  };

  const handleAddReview = (e, productId) => {
    e.preventDefault();
    if (!newReviewAuthor.trim() || !newReviewComment.trim()) return;

    const reviewObj = {
      id: `rev-${Date.now()}`,
      author: newReviewAuthor.trim(),
      comment: newReviewComment.trim(),
      rating: Number(newReviewRating),
      image: newReviewImage || null,
      date: new Date().toLocaleDateString('ka-GE')
    };

    setAllReviews(prev => {
      const currentProdReviews = prev[productId] || [];
      return {
        ...prev,
        [productId]: [reviewObj, ...currentProdReviews]
      };
    });

    setNewReviewAuthor('');
    setNewReviewComment('');
    setNewReviewRating(5);
    setNewReviewImage('');
  };

  const mainCategories = useMemo(() => {
    return (categories || []).filter(c => !c?.parentId).map(c => typeof c === 'string' ? { id: c, name: c } : c);
  }, [categories]);

  const categoryChildrenIndex=useMemo(()=>indexCategoryChildren(categories),[categories]);
  const categoryCountsIndex=useMemo(()=>indexCategoryCounts(activeProducts),[activeProducts]);
  const getSubCategories = (parentId) => categoryChildrenIndex.get(String(parentId)) || [];
  const selectedCategoryParent=mainCategories.find(cat=>cat.name===selectedCategory);
  const selectedCategoryParentId=selectedCategoryParent?.id||selectedCategoryParent?.name;
  const visibleCategoryParentId=openParentCatId!=null&&String(openParentCatId)===String(selectedCategoryParentId)?selectedCategoryParentId:null;
  const selectedParentChildren=selectedCategoryParentId!=null?getSubCategories(selectedCategoryParentId):[];
  useEffect(()=>{
    if(!pendingCategoryRevealRef.current)return;
    pendingCategoryRevealRef.current=false;
    if(visibleCategoryParentId==null)return;
    const panel=categoryPanelRef.current;
    if(!panel||!panel.getClientRects().length)return;
    panel.focus({preventScroll:true});
    panel.scrollIntoView({block:'nearest',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  },[categoryRevealVersion,visibleCategoryParentId]);
  const closeCategoryPanel=()=>{
    pendingCategoryRevealRef.current=false;
    setOpenParentCatId(null);
    const trigger=categoryReturnFocusRef.current?.isConnected?categoryReturnFocusRef.current:categoryPanelRef.current?.closest('.gs-editorial-collections')?.querySelector('.gs-category-card[aria-pressed="true"]');
    trigger?.focus({preventScroll:true});
  };

  const revealCategoryProducts=event=>{
    const root=event.currentTarget.closest('.geostore-storefront');
    const target=['#gs-catalog-products','#gs-video-catalog-anchor'].map(selector=>root?.querySelector(selector)).find(node=>node?.getClientRects().length);
    if(!target)return;
    target.focus({preventScroll:true});
    target.scrollIntoView({block:'start',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  };
  const getCategoryProductCount = (catName, isSub = false) => {
    const matchedParent=!isSub?mainCategories.find(c=>c.name===catName):null;
    return indexedCategoryCount(categoryCountsIndex,catName,matchedParent?getSubCategories(matchedParent.id||matchedParent.name):[]);
  };

  const hasInvalidPriceRange = minPrice !== '' && maxPrice !== '' &&
    Number.isFinite(Number(minPrice)) && Number.isFinite(Number(maxPrice)) &&
    Number(minPrice) > Number(maxPrice);

  const processedProducts = useMemo(() => {
    let result = [...activeProducts];

    // External main-category navigation must not keep a stale child filter active.
    const selectedParent = mainCategories.find(c => (typeof c === 'object' ? c.name : c) === selectedCategory);
    const validSubcategory = selectedSubCategory && selectedParent &&
      getSubCategories(selectedParent.id || selectedParent.name).some(sub => sub.name === selectedSubCategory);
    if (validSubcategory) {
      result = result.filter(p => p.category === selectedSubCategory);
    } else if (selectedCategory && selectedCategory !== 'ყველა') {
      const matchedParent = mainCategories.find(c => (typeof c === 'object' ? c.name : c) === selectedCategory);
      if (matchedParent) {
        const pId = matchedParent.id || matchedParent.name;
        const subNames = new Set(getSubCategories(pId).map(s => s.name));
        result = result.filter(p => p.category === selectedCategory || subNames.has(p.category));
      } else {
        result = result.filter(p => p.category === selectedCategory);
      }
    }

    if (hasInvalidPriceRange) return [];
    if (stockFilterActive) result = filterAvailableShoppingProducts(result);

    if (minPrice !== '') {
      const min = Number(minPrice);
      result = result.filter(p => {
        const price = getProductStartingPrice(p);
        return price !== null && price >= min;
      });
    }
    if (maxPrice !== '') {
      const max = Number(maxPrice);
      result = result.filter(p => {
        const price = getProductStartingPrice(p);
        return price !== null && price <= max;
      });
    }

    if (sortBy === 'default' && Array.isArray(siteSettings?.visualDesign?.productOrder) && siteSettings.visualDesign.productOrder.length) {
      const orderIndex = new Map(siteSettings.visualDesign.productOrder.map((id, index) => [String(id), index]));
      result.sort((a, b) => {
        const aIndex = orderIndex.has(String(a.id)) ? orderIndex.get(String(a.id)) : Number.MAX_SAFE_INTEGER;
        const bIndex = orderIndex.has(String(b.id)) ? orderIndex.get(String(b.id)) : Number.MAX_SAFE_INTEGER;
        return aIndex - bIndex;
      });
    }

    if (sortBy === 'price-asc' || sortBy === 'price-desc') {
      const direction = sortBy === 'price-asc' ? 1 : -1;
      result=sortCatalogueByPrice(result,getProductStartingPrice,direction);
    } else if (sortBy === 'name-asc') {
      result.sort((a, b) => String(a.name || '').localeCompare(String(b.name || ''), currentLang || 'ka'));
    }

    return result;
  }, [activeProducts, selectedCategory, selectedSubCategory, minPrice, maxPrice, sortBy, mainCategories, categories, hasInvalidPriceRange, currentLang, siteSettings?.visualDesign?.productOrder, stockFilterActive]);

  const totalProductPages = Math.max(1, Math.ceil(processedProducts.length / PRODUCTS_PER_PAGE));
  const safeProductPage = Math.min(Math.max(1, productPage), totalProductPages);
  const paginatedProducts = processedProducts.slice(
    (safeProductPage - 1) * PRODUCTS_PER_PAGE,
    safeProductPage * PRODUCTS_PER_PAGE
  );
  const productPaginationItems = getPaginationItems(safeProductPage, totalProductPages);

  const handleProductReorder = (sourceId, targetId) => {
    if (typeof onProductOrderChange !== 'function' || sortBy !== 'default' || !sourceId || !targetId || sourceId === targetId) return;
    const ids = activeProducts.map(product => String(product.id)).filter(Boolean);
    const current = Array.isArray(siteSettings?.visualDesign?.productOrder)
      ? [...siteSettings.visualDesign.productOrder]
      : ids;
    ids.forEach(id => { if (!current.includes(id)) current.push(id); });
    const from = current.indexOf(String(sourceId));
    const to = current.indexOf(String(targetId));
    if (from < 0 || to < 0) return;
    current.splice(from, 1);
    current.splice(to, 0, String(sourceId));
    onProductOrderChange(current);
  };
  const paginationLabels = currentLang === 'en'
    ? { showing: 'Showing', of: 'of', products: 'products', previous: 'Previous', next: 'Next', aria: 'Product pages' }
    : currentLang === 'ru'
      ? { showing: 'Показано', of: 'из', products: 'товаров', previous: 'Назад', next: 'Далее', aria: 'Страницы товаров' }
      : { showing: 'ნაჩვენებია', of: '/', products: 'პროდუქტი', previous: 'წინა', next: 'შემდეგი', aria: 'პროდუქტების გვერდები' };

  const handleProductPageChange = (nextPage) => {
    const targetPage = Math.min(totalProductPages, Math.max(1, Number(nextPage) || 1));
    setProductPage(targetPage);
    if (typeof document !== 'undefined') {
      document.getElementById('gs-catalog-products')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    }
  };

  const flashSaleProducts = useMemo(
    () => getActiveFlashSaleProducts(activeProducts, flashSaleClock),
    [activeProducts, flashSaleClock]
  );
  const chromaDealsAvailable=(chromaHero||luxuryArtworkEnabled||ultraHero)&&flashSaleProducts.length>0&&siteSettings?.visualDesign?.sections?.flashSale!==false&&sectionOrder.includes('flashSale');
  useEffect(()=>{
    if(typeof onChromaDealsAvailability!=='function')return;
    onChromaDealsAvailability(chromaDealsAvailable);
    return ()=>onChromaDealsAvailability(false);
  },[chromaDealsAvailable,onChromaDealsAvailability]);
  const flashCharacter=shoppingDecorationsAllowed&&publishedCharacterSettings?.presentation==='greeting'&&getCharacterScenario(publishedCharacterSettings,'flash',{mobile:characterMobile,eligible:catalogueNavigation&&catalogueReady&&!campaignPreviewOnly&&flashSaleProducts.length>0});
  const flashSaleEndAt = getEarliestFlashSaleEnd(flashSaleProducts);
  const timeLeft = getFlashSaleCountdown(flashSaleEndAt, flashSaleClock);

  const getCategoryIcon = (catName) => {
    const name = (catName || '').toLowerCase();
    if (name.includes('ფეხსაცმელ') || name.includes('shoe') || name.includes('sneaker') || name.includes('ბათინკ')) return <Footprints className="w-5 h-5" />;
    if (name.includes('აქსესუარ') || name.includes('accessor') || name.includes('ჩანთა') || name.includes('bag')) return <Briefcase className="w-5 h-5" />;
    if (name.includes('სამკაულ') || name.includes('jewel') || name.includes('ბეჭედ') || name.includes('ყელსაბამ')) return <Gem className="w-5 h-5" />;
    if (name.includes('კაც') || name.includes('men') || name.includes('male')) return <UserRound className="w-5 h-5" />;
    if (name.includes('ქალ') || name.includes('women') || name.includes('female') || name.includes('ტანსაცმ') || name.includes('clothing') || name.includes('apparel')) return <Shirt className="w-5 h-5" />;
    if (name.includes('სმარტფონ') || name.includes('phone') || name.includes('მობილურ')) return <Smartphone className="w-5 h-5" />;
    if (name.includes('ლაპტოპ') || name.includes('computer') || name.includes('კომპიუტერ') || name.includes('notebook')) return <Laptop className="w-5 h-5" />;
    if (name.includes('ყურსასმენ') || name.includes('audio') || name.includes('sound') || name.includes('აუდიო')) return <Headphones className="w-5 h-5" />;
    if (name.includes('საათ') || name.includes('watch')) return <Watch className="w-5 h-5" />;
    if (name.includes('ფოტო') || name.includes('camera') || name.includes('ვიდეო')) return <CameraIcon className="w-5 h-5" />;
    if (name.includes('ტელევიზორ') || name.includes('tv')) return <Tv className="w-5 h-5" />;
    if (name.includes('დინამიკ') || name.includes('speaker')) return <Speaker className="w-5 h-5" />;
    return <Sparkles className="w-5 h-5" />;
  };

  const getCategoryImage = (catName) => {
    const name = (catName || '').toLowerCase();
    if (name.includes('ფეხსაცმელ') || name.includes('shoe') || name.includes('sneaker') || name.includes('ბათინკ')) return 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=88';
    if (name.includes('აქსესუარ') || name.includes('accessor') || name.includes('bag') || name.includes('ჩანთა')) return 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1000&q=88';
    if (name.includes('კაც') || name.includes('men') || name.includes('male')) return 'https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=1000&q=88';
    if (name.includes('ქალ') || name.includes('women') || name.includes('female')) return 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=88';
    if (name.includes('ტანსაცმ') || name.includes('clothing') || name.includes('apparel')) return 'https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?auto=format&fit=crop&w=1000&q=88';
    if (name.includes('სამკაულ') || name.includes('jewel')) return 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1000&q=88';
    return 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=88';
  };

  const selectedCustomVariant = selectedProduct ? getCustomProductVariant(selectedProduct, selectedCustomVariantId) : null;
  const selectedSizeColorVariant = selectedProduct && hasSizeColorInventory(selectedProduct)
    ? getProductSizeColorVariant(selectedProduct, selectedSize, selectedColor)
    : null;
  const selectedInventoryVariant = selectedSizeColorVariant || selectedCustomVariant;
  const availableSizesForSelectedColor = selectedProduct
    ? (hasSizeColorInventory(selectedProduct)
        ? getAvailableSizeColorSizes(selectedProduct, selectedColor)
        : getAvailableProductSizes(selectedProduct))
    : [];
  const ultraShoeDetail=ultraHero&&Boolean(selectedProduct)&&(isShoesProductCategory(selectedProduct.category)||isShoesProductCategory(selectedProduct.name));
  const fitNote=({ka:'ზომები ბრენდის მიხედვით განსხვავდება. შეამოწმე კონკრეტული პროდუქტის ზომები; ზოგადი ცხრილი ზუსტ მორგებას არ უზრუნველყოფს.',en:'Sizes vary by brand. Check the product-specific measurements; a general guide does not guarantee fit.',ru:'Размеры зависят от бренда. Проверьте мерки конкретного товара; общая таблица не гарантирует посадку.'})[currentLang];
  const currentBasePrice = selectedSizeColorVariant?.priceGEL ?? selectedCustomVariant?.priceGEL ?? selectedProduct?.priceGEL ?? 0;
  const currentAvailableStock = !selectedProduct
    ? 0
    : hasSizeColorInventory(selectedProduct)
      ? (selectedSizeColorVariant?.stock ?? 0)
      : hasCustomProductVariants(selectedProduct)
        ? (selectedCustomVariant?.stock ?? 0)
        : Number(selectedProduct.stock ?? 0);
  // Read-only guidance mirrors the existing checkout guard, not new inventory rules.
  const purchaseUnavailableReason = !selectedProduct ? ''
    : hasCustomProductVariants(selectedProduct) && !selectedCustomVariant ? storeText.variant
    : hasSizeColorInventory(selectedProduct) && !selectedSizeColorVariant ? storeText.sizePrompt
    : currentAvailableStock <= 0 ? storeText.outOfStock : '';
  const productCharacter=shoppingDecorationsAllowed&&getCharacterScenario(publishedCharacterSettings,'product',{mobile:characterMobile,eligible:catalogueNavigation&&catalogueReady&&!campaignPreviewOnly&&!!selectedProduct&&currentAvailableStock>0&&!purchaseUnavailableReason});
  const searchEmptyCharacter=shoppingDecorationsAllowed&&getCharacterScenario(publishedCharacterSettings,'searchEmpty',{mobile:characterMobile,eligible:catalogueNavigation&&catalogueReady&&!campaignPreviewOnly&&Boolean(String(searchQuery||'').trim())&&processedProducts.length===0});
  const productGallery = selectedProduct ? [...new Set([selectedProduct.image, ...(Array.isArray(selectedProduct.gallery) ? selectedProduct.gallery : [])].filter(image => typeof image === 'string' && image.trim()))] : [];
  const activeGalleryIndex = productGallery.indexOf(activeImage || selectedProduct?.image);
  const detailImageUrl = activeImage || selectedProduct?.image || '';
  const galleryPhotoLabel = currentLang === 'en' ? 'Photo' : currentLang === 'ru' ? 'Фото' : 'ფოტო';
  const galleryPhotosLabel = currentLang === 'en' ? 'Photos' : currentLang === 'ru' ? 'Фотографии' : 'ფოტოები';

  const renderCustomSections = placement => customSections.filter(section => section.visible && (section.placement || 'after-products') === placement).map(section => {
    const activeSectionStyle = visualEditorViewport && visualEditorViewport !== 'desktop'
      ? { ...section, ...(section.responsive?.[visualEditorViewport] || {}) }
      : section;
    const responsiveCss = !visualEditorViewport ? buildCustomSectionResponsiveCss(section) : '';
    return (
    <section key={section.id} data-gs-custom-section={section.id} aria-label={section.title || 'Custom storefront section'} className="gs-custom-storefront-section mx-auto w-full max-w-[var(--gs-content-width,1440px)] overflow-hidden" style={{ backgroundColor: activeSectionStyle.backgroundColor, color: activeSectionStyle.textColor, padding: activeSectionStyle.padding + 'px', textAlign: activeSectionStyle.align, maxWidth: activeSectionStyle.maxWidth + 'px', marginTop: activeSectionStyle.marginTop + 'px', marginBottom: activeSectionStyle.marginBottom + 'px', borderRadius: activeSectionStyle.borderRadius + 'px', minHeight: activeSectionStyle.minHeight ? activeSectionStyle.minHeight + 'px' : undefined }}>
      {responsiveCss ? <style>{responsiveCss}</style> : null}
      <div className="mx-auto flex w-full max-w-full flex-col gap-4">
        {section.blocks.map(block => {
          if (block.type === 'heading') return <h2 key={block.id} className="text-xl sm:text-2xl font-bold leading-tight">{block.text}</h2>;
          if (block.type === 'text') return <p key={block.id} className="whitespace-pre-line text-sm sm:text-base leading-relaxed">{block.text}</p>;
          if (block.type === 'image') return block.imageUrl ? <img key={block.id} src={block.imageUrl} alt={block.alt} loading="lazy" decoding="async" className="h-auto max-h-[560px] w-full rounded-xl object-cover" /> : null;
          if (block.type === 'video') return block.videoUrl ? <div key={block.id} className="aspect-video w-full overflow-hidden rounded-xl"><iframe src={block.videoUrl} title={section.title || 'GEOSTORE video'} loading="lazy" className="h-full w-full border-0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" /></div> : null;
          if (block.type === 'button') return block.url && block.label ? <a key={block.id} href={block.url} target={block.url.startsWith('http') ? '_blank' : undefined} rel={block.url.startsWith('http') ? 'noopener noreferrer' : undefined} className="inline-flex min-h-11 items-center justify-center self-start rounded-xl bg-[var(--gs-button-bg,#29241f)] px-5 py-3 text-sm font-bold text-[var(--gs-button-text,#ffffff)] no-underline">{block.label}</a> : null;
          if (block.type === 'spacer') return <div key={block.id} aria-hidden="true" className="h-6 sm:h-10" />;
          return null;
        })}
      </div>
    </section>
    );
  });

  // Keyed, wrapper-free groups keep DOM and keyboard order aligned; attached
  // custom blocks, filter errors and product pagination move with their section.
  const luxuryShowcase=Boolean(!editorialFashion&&luxuryArtworkEnabled && !fastShopping && !campaignPreviewOnly && !hasActiveCatalogFilters && safeProductPage===1 && luxuryCollectionImage && paginatedProducts.length>=2 && siteSettings?.visualDesign?.sections?.banners!==false);
  const ProductShowcaseLayout=luxuryShowcase?'div':React.Fragment;
  // Empty results are different from a catalogue that is not verified yet.
  const emptyCatalogKind=hasInvalidPriceRange?'price':catalogueNavigation&&!catalogueReady?'unverified':Boolean(String(searchQuery||'').trim())?'search':minPrice!==''||maxPrice!==''||stockFilterActive?'filters':selectedCategory&&selectedCategory!=='ყველა'?'category':'catalogue';
  const emptyCatalogCopy=({
    ka:{price:['შეამოწმეთ ფასის დიაპაზონი','მინიმალური ფასი მაქსიმალურზე მეტი არ უნდა იყოს.'],unverified:['კატალოგის მონაცემები მოწმდება','ხელმისაწვდომი პროდუქტების სია ჯერ არ არის დადასტურებული.'],search:['პროდუქტი ვერ მოიძებნა','სცადეთ სხვა საძიებო სიტყვა ან გაასუფთავეთ ფილტრები.'],filters:['შესაბამისი პროდუქტი ვერ მოიძებნა','შეცვალეთ ფილტრები ან დაათვალიერეთ სრული კოლექცია.'],category:['ამ კატეგორიაში პროდუქტები ჯერ არ არის','დაათვალიერეთ სხვა კატეგორიები ან სრული კოლექცია.'],catalogue:['პროდუქტები ჯერ არ არის','კოლექცია ამჟამად ცარიელია.']},
    en:{price:['Check the price range','The minimum price must not exceed the maximum.'],unverified:['Checking the catalogue','The available product list has not been verified yet.'],search:['No products found','Try another search or clear the filters.'],filters:['No matching products','Change the filters or browse the full collection.'],category:['No products in this category yet','Browse other categories or the full collection.'],catalogue:['No products yet','The collection is currently empty.']},
    ru:{price:['Проверьте диапазон цен','Минимальная цена не должна превышать максимальную.'],unverified:['Проверяем каталог','Список доступных товаров ещё не подтверждён.'],search:['Товары не найдены','Измените запрос или сбросьте фильтры.'],filters:['Нет подходящих товаров','Измените фильтры или откройте весь каталог.'],category:['В этой категории пока нет товаров','Посмотрите другие категории или весь каталог.'],catalogue:['Пока нет товаров','Коллекция пока пуста.']}
  })[currentLang]||null;
  const [emptyCatalogTitle,emptyCatalogHelp]=emptyCatalogCopy?.[emptyCatalogKind]||[storeText.noFilterResults,''];
  const serviceStrip = signatureServices.length > 0 && (
    <section className="gs-signature-service-strip" aria-label={currentLang === 'en' ? 'Customer services' : currentLang === 'ru' ? 'Сервисы для покупателей' : 'მომხმარებლის სერვისები'}>
      {signatureServices.map(({Icon,action,labels}) => <button key={labels[0]} type="button" onClick={action} className="gs-signature-service-link">
        <Icon aria-hidden="true" size={24}/><span><strong>{labels[0]}</strong><small>{labels[1]}</small></span>
      </button>)}
    </section>
  );
  const ultraServicesAtHero=ultraHero&&sectionOrder.includes('hero')&&sectionOrder.includes('banners')&&siteSettings?.visualDesign?.sections?.hero!==false&&siteSettings?.visualDesign?.sections?.banners!==false;
  const ultraCopy=({ka:['შეიძინე საუკეთესო ერთ სივრცეში','ტანსაცმელი · ფეხსაცმელი · აქსესუარები','ყიდვა ახლა'],en:['Shop the best in one place','Clothing · Footwear · Accessories','Shop now'],ru:['Лучшие покупки в одном месте','Одежда · Обувь · Аксессуары','К покупкам']})[currentLang]||['შეიძინე საუკეთესო ერთ სივრცეში','ტანსაცმელი · ფეხსაცმელი · აქსესუარები','ყიდვა ახლა'];
  const ultraSettings=ultraStudioDevice(siteSettings?.visualDesign,visualEditorViewport||liveSectionViewport);
  const fashionCopy=editorialHeroCopy(currentLang);
  const fashionCategoriesCopy=editorialCategoryCopy(currentLang);
  const fashionDefaultHero=editorialFashion&&!heroCampaign;
  const fashionNexusAvailable=editorialFashion&&canShowNexus({settings:publishedNexusSettings,shoppingMode,route:catalogueRoute,search:searchQuery,selectedCategory,preview:!!visualEditorViewport||campaignPreviewOnly});
  const openFashionNexus=event=>{const target=event.currentTarget.closest('[data-editorial-fashion="true"]')?.querySelector('[data-gs-nexus="demo"]');if(target)target.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});};
  const arrivalCopy=editorialArrivalsCopy(currentLang);
  const fashionArrivals=useMemo(()=>editorialFashion&&!hasActiveCatalogFilters&&(!catalogueRoute||catalogueRoute.kind==='home')&&siteSettings?.visualDesign?.sections?.products!==false?selectEditorialArrivals(catalogueProducts,catalogueReady).filter(prod=>productPath(prod.id)):[],[editorialFashion,hasActiveCatalogFilters,catalogueRoute,catalogueProducts,catalogueReady,siteSettings?.visualDesign?.sections?.products]);
  const arrivalStrip=fashionArrivals.length>0&&<section className="gs-fashion-arrivals" aria-labelledby="gs-fashion-arrivals-title">
    <div className="gs-fashion-arrivals-heading"><h2 id="gs-fashion-arrivals-title">{arrivalCopy.title}</h2><p>{arrivalCopy.description}</p><button type="button" onClick={revealCategoryProducts}>{arrivalCopy.all} <ArrowUpRight size={15} aria-hidden="true"/></button></div>
    <div className="gs-fashion-arrivals-grid">{fashionArrivals.map(prod=><article key={prod.id} className="gs-fashion-arrival-card">
      <div className="gs-fashion-arrival-media">
        <a href={productPath(prod.id)} onClick={event=>{if(!shouldHandleCatalogueClick(event))return;event.preventDefault();handleOpenProduct(prod,event.currentTarget);}} aria-label={storeText.viewDetails+': '+prod.name}>
          {prod.image?<img src={prod.image} alt={prod.name} loading="lazy" decoding="async" onError={event=>{event.currentTarget.hidden=true;}}/>:null}<span className="gs-fashion-arrival-placeholder" aria-hidden="true">{arrivalCopy.missing}</span>
        </a>
        <button type="button" className="gs-fashion-arrival-heart" onClick={()=>toggleWishlist(prod)} aria-label={storeText.wishlistTitle+': '+prod.name} aria-pressed={wishlist.some(w=>w.id===prod.id)}><Heart size={17} fill={wishlist.some(w=>w.id===prod.id)?'currentColor':'none'} aria-hidden="true"/></button>
      </div>
      <a className="gs-fashion-arrival-name" href={productPath(prod.id)} onClick={event=>{if(!shouldHandleCatalogueClick(event))return;event.preventDefault();handleOpenProduct(prod,event.currentTarget);}}>{prod.name}</a>
      <strong className="gs-fashion-arrival-price">{getProductStartingPrice(prod)!==null?formatPrice(getProductStartingPrice(prod)):storeText.viewDetails}</strong>
      {getProductAvailableStock(prod)<=0&&<span className="gs-fashion-arrival-stock">{flashLabels.soldOut}</span>}
    </article>)}</div>
  </section>;
  const fashionShopping=editorialFashion&&!hasActiveCatalogFilters&&catalogueRoute?.kind==='home'&&siteSettings?.visualDesign?.sections?.products!==false;
  const fashionFeatureAnchor=editorialFeatureAnchor(sectionOrder,editorialFashion&&catalogueRoute?.kind==='home',hasActiveCatalogFilters);
  const sectionGroups = {
    hero: <>
      
      {/* GEOSTORE FASHION EDITORIAL HERO */}
      <section data-visual-editor-target="hero" {...sectionGeometryProps('hero',videoElementStyle('hero'))} className="gs-fashion-hero gs-editorial-hero" data-fashion-hero={fashionDefaultHero?'true':undefined} data-ultra-hero={ultraHero?'true':undefined} data-ultra-campaign={ultraHero&&heroCampaign?'true':undefined} data-ultra-art={ultraHero&&!heroCampaign?'true':undefined} data-ultra-generated={ultraHero&&!heroCampaign&&!ultraSettings.heroImageUrl?'true':undefined} data-luxury-hero={luxuryArtworkEnabled ? 'true' : undefined} data-signature-hero={editorialHero ? "true" : undefined} data-chroma-hero={chromaHero ? "true" : undefined} aria-label="GEOSTORE fashion collection">
        <div data-visual-editor-target="hero.image" style={videoElementStyle('hero.image')} className="gs-fashion-hero__image gs-editorial-hero-image" role="img" aria-label={heroCampaign?.title || (ultraHero?'GEOSTORE ULTRA 3D promotional illustration':'Fashion editorial collection')}>{ultraHero&&!heroCampaign&&<img key={ultraSettings.heroImageUrl||"ultra-fashion"} src={ultraSettings.heroImageUrl||ultraHeroArtwork} alt="" referrerPolicy="no-referrer" decoding="async" loading={sectionOrder[0]==='hero'?'eager':'lazy'} fetchPriority={!visualEditorViewport&&sectionOrder[0]==='hero'&&!selectedProduct?'high':'auto'} className="gs-ultra-hero-art" onError={event=>{const img=event.currentTarget;const attempt=Number(img.dataset.fallbackAttempted||0)+1;const next=nextUltraHeroFallback(ultraSettings.heroImageUrl,ultraHeroArtwork,ultraHeroFallback,attempt);img.dataset.fallbackAttempted=String(attempt);if(next)img.src=next;else img.hidden=true;}}/>}{fashionDefaultHero&&editorialHeroImage&&<img key={siteSettings?.visualDesign?.hero?.imageUrl||editorialHeroImage} src={siteSettings?.visualDesign?.hero?.imageUrl||editorialHeroImage} alt="" className="gs-fashion-editorial-photo" decoding="async" loading={sectionOrder[0]==='hero'?'eager':'lazy'} fetchPriority={!visualEditorViewport&&sectionOrder[0]==='hero'&&!selectedProduct?'high':'auto'} referrerPolicy="no-referrer" onError={event=>{const img=event.currentTarget;const attempt=Number(img.dataset.fallback||0);img.dataset.fallback=String(attempt+1);if(attempt===0&&siteSettings?.visualDesign?.hero?.imageUrl)img.src=editorialHeroImage;else if(attempt<2&&img.getAttribute('src')!==luxuryHeroImage)img.src=luxuryHeroImage;else img.hidden=true;}}/>}{!fashionDefaultHero && !heroCampaign && luxuryArtworkEnabled && !siteSettings?.visualDesign?.hero?.imageUrl && luxuryHeroImage && <img src={luxuryHeroImage} alt="" className="gs-luxury-hero-art" decoding="async" loading={sectionOrder[0]==='hero'?'eager':'lazy'} onError={event=>{event.currentTarget.hidden=true;}}/>}{heroCampaign && <img key={heroCampaign.image} src={heroCampaign.image} alt="" loading={(chromaHero || luxuryArtworkEnabled || ultraHero) && !visualEditorViewport && sectionOrder[0] !== 'hero' ? 'lazy' : 'eager'} fetchPriority={(chromaHero || luxuryArtworkEnabled || ultraHero) && !visualEditorViewport && sectionOrder[0] === 'hero' && !selectedProduct ? 'high' : 'auto'} decoding="async" className="gs-signature-campaign-image" onError={event=>{event.currentTarget.hidden=true;}} />}</div>
        <div className="gs-fashion-hero__content gs-editorial-hero-content">
          <span className="gs-fashion-eyebrow">{fashionDefaultHero?fashionCopy.eyebrow:ultraHero?'GEOSTORE ULTRA 3D':(visualCopy.heroEyebrow || 'GEOSTORE / NEW SEASON')}</span>
          {!fashionDefaultHero&&(!editorialHero || visualCopy.heroKicker) && <p className="gs-fashion-kicker">{visualCopy.heroKicker || storeText.styleKicker}</p>}
          <h1 data-visual-editor-target="hero.title" style={videoElementStyle('hero.title')}>{fashionDefaultHero?(siteSettings?.storeName||'GEOSTORE'):heroCampaign?.title || (ultraHero?((currentLang==='ka'&&ultraSettings.heroTitle)||ultraCopy[0]): (/მრავალვენდერიანი|მარკეტფლეისი|ტექნიკის/i.test(siteSettings?.heroTitle || '') ? storeText.heroTitle : (siteSettings?.heroTitle || storeText.heroTitle)))}</h1>
          {fashionDefaultHero&&<p className="gs-fashion-editorial-subtitle">{fashionCopy.subtitle}</p>}
          <p data-visual-editor-target="hero.description" style={videoElementStyle('hero.description')} className="gs-fashion-hero__description">{fashionDefaultHero?fashionCopy.description:heroCampaign ? heroCampaign.subtitle : ultraHero?((currentLang==='ka'&&ultraSettings.heroDescription)||ultraCopy[1]):(/მომწოდებლ|ბრენდები და მომწოდებლ|ტექნიკის/i.test(siteSettings?.heroSubtitle || '') ? storeText.heroSubtitle : (siteSettings?.heroSubtitle || storeText.heroSubtitle))}</p>
          <div className="gs-fashion-hero__actions gs-editorial-hero-actions">
            {heroCampaign?.link ? <a data-visual-editor-target="hero.button" style={videoElementStyle('hero.button')} href={heroCampaign.link} target="_blank" rel="noopener noreferrer" className="gs-fashion-primary">{visualCopy.bannerButtonText || storeText.viewCollection} <span aria-hidden="true">↗</span></a> : <button data-visual-editor-target="hero.button" style={videoElementStyle('hero.button')} type="button" onClick={() => { selectCatalogueCategory('ყველა'); const target = ['gs-video-collections', 'gs-video-catalog-anchor', 'gs-catalog-products'].map(id => document.getElementById(id)).find(node => node && node.getClientRects().length > 0); target?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); }} className="gs-fashion-primary">{fashionDefaultHero?fashionCopy.collection:ultraHero?((currentLang==='ka'&&ultraSettings.heroButton)||ultraCopy[2]):(visualCopy.heroButton || storeText.viewCollection)} <span aria-hidden="true">{ultraHero?'→':'↗'}</span></button>}
            {fashionDefaultHero&&fashionNexusAvailable&&<button type="button" className="gs-fashion-nexus-entry" onClick={openFashionNexus}><span aria-hidden="true">▷</span>{fashionCopy.nexus}</button>}
            {!fashionDefaultHero&&(!editorialHero || visualCopy.heroNote) && <span className="gs-fashion-hero__note">{visualCopy.heroNote || 'CLOTHING · SHOES · ACCESSORIES'}</span>}
          </div>
        </div>
        {!fashionDefaultHero&&(!editorialHero || visualCopy.heroStampTop || visualCopy.heroStampTitle || visualCopy.heroStampBottom) && <div className="gs-fashion-hero__stamp gs-editorial-hero-stamp"><span>{visualCopy.heroStampTop || 'CURATED'}</span><strong>{visualCopy.heroStampTitle || 'STYLE\nEDITION'}</strong><span>{visualCopy.heroStampBottom || 'GEORGIA · 2026'}</span></div>}
        {editorialHero && heroSlideCount > 1 && <div className="gs-signature-hero-controls" role="group" aria-label={heroNavLabels[2]}>
          <button type="button" aria-label={heroNavLabels[0]} onClick={() => setHeroSlideIndex((activeHeroIndex + heroSlideCount - 1) % heroSlideCount)}><ChevronLeft aria-hidden="true" /></button>
          {Array.from({length:heroSlideCount}, (_, index) => <button key={index} type="button" className="gs-signature-hero-dot" aria-label={`${heroNavLabels[2]} ${index + 1}`} aria-pressed={activeHeroIndex === index} onClick={() => setHeroSlideIndex(index)}><span aria-hidden="true" /></button>)}
          <button type="button" aria-label={heroNavLabels[1]} onClick={() => setHeroSlideIndex((activeHeroIndex + 1) % heroSlideCount)}><ChevronRight aria-hidden="true" /></button>
        </div>}
      </section>

      {ultraServicesAtHero&&serviceStrip}
      {renderCustomSections('after-hero')}
    </>,
    banners: <>
      {editorialHero && !ultraServicesAtHero && serviceStrip}

      {Array.isArray(banners) && banners.length > 0 && (
        <section data-visual-editor-target="banner" {...sectionGeometryProps('banners',videoElementStyle('banner'))} className="gs-published-banners grid grid-cols-1 md:grid-cols-2 gap-4" data-signature-banners={editorialHero ? "true" : undefined} data-chroma-banners={chromaHero ? "true" : undefined} aria-label="GEOSTORE featured collections">
          {banners.slice(0, 4).map((banner) => {
            const imageUrl = String(banner?.image || '').trim();
            const targetUrl = String(banner?.link || '').trim();
            let safeTarget = '';
            try {
              const parsed = new URL(targetUrl);
              if (['https:', 'http:'].includes(parsed.protocol)) safeTarget = parsed.href;
            } catch {}
            const content = (
              <div data-visual-editor-target="banner.card" style={videoElementStyle('banner.card')} className="gs-signature-banner-card relative min-h-[180px] sm:min-h-[220px] overflow-hidden rounded-2xl border border-white/10 bg-[#111116]">
                {imageUrl && (
                  <img data-visual-editor-target="banner.image" style={videoElementStyle('banner.image')} src={imageUrl} alt={String(banner?.title || 'GEOSTORE collection')} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" />
                )}
                {!imageUrl && luxuryArtworkEnabled && luxuryCollectionImage && <img src={luxuryCollectionImage} alt="" aria-hidden="true" loading="lazy" decoding="async" className="gs-luxury-collection-art absolute inset-y-0 right-0 h-full w-1/2 object-cover" onError={event=>{event.currentTarget.hidden=true;}}/>}
                <div className="gs-signature-banner-shade absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-black/10" />
                <div className="gs-signature-banner-copy relative z-10 flex min-h-[180px] sm:min-h-[220px] max-w-xl flex-col justify-center p-5 sm:p-7">
                  <h2 data-visual-editor-target="banner.title" style={videoElementStyle('banner.title')} className="text-lg sm:text-2xl font-semibold tracking-tight text-white line-clamp-2">{banner?.title}</h2>
                  {banner?.subtitle && <p data-visual-editor-target="banner.description" style={videoElementStyle('banner.description')} className="mt-2 max-w-md text-xs sm:text-sm leading-relaxed text-white/80 line-clamp-3">{banner.subtitle}</p>}
                  {safeTarget && <span data-visual-editor-target="banner.button" style={videoElementStyle('banner.button')} className="mt-4 text-[10px] font-bold uppercase tracking-[0.18em] text-white">{visualCopy.bannerButtonText || storeText.viewCollection} ↗</span>}
                </div>
              </div>
            );
            return safeTarget
              ? <a key={banner.id} href={safeTarget} target="_blank" rel="noopener noreferrer" className="block rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-amber-400">{content}</a>
              : <div key={banner.id}>{content}</div>;
          })}
        </section>
      )}

      {renderCustomSections('after-banners')}
    </>,
    flashSale: <>

      {/* ⚡ FLASH SALE COUNTDOWN SECTION */}
      {flashSaleProducts.length > 0 && (
        <div data-visual-editor-target="flashSale" data-ultra-flash={ultraHero?'true':undefined} data-luxury-flash={luxuryArtworkEnabled ? "true" : undefined} data-chroma-flash={chromaHero ? "true" : undefined} data-flash-card-style={normalizeFlashProductAppearance('flashCardStyle',siteSettings?.visualDesign?.flashCardStyle)} data-flash-discount-style={resolveFlashDiscountStyle(siteSettings?.visualDesign,visualEditorViewport||liveSectionViewport)} data-flash-button-style={normalizeFlashProductAppearance('flashButtonStyle',siteSettings?.visualDesign?.flashButtonStyle)} data-flash-campaign-theme={normalizeFlashCampaignTheme(siteSettings?.visualDesign?.flashCampaignTheme)} data-flash-campaign-layout={normalizeFlashCampaignLayout(siteSettings?.visualDesign?.flashCampaignLayout)} {...sectionGeometryProps('flashSale',videoElementStyle('flashSale'))} className="gs-flash-sale-section bg-gradient-to-r from-amber-950/40 via-[#0e0e12] to-amber-950/40 border border-amber-500/30 rounded-[2.5rem] p-5 sm:p-8 shadow-2xl space-y-6" aria-labelledby="gs-flash-sale-title">
          {flashBannerAppearance.placement==='above'&&flashBannerNode}
          <div className="gs-video-flash-heading flex flex-col md:flex-row items-center justify-between gap-4 border-b border-amber-500/20 pb-5">
            <div className="flex items-center gap-3">
              <div className="gs-video-flash-icon bg-amber-400 p-3 rounded-2xl text-slate-950">
                {ultraHero?<Zap className="w-6 h-6" aria-hidden="true"/>:<Timer className="w-6 h-6" />}
              </div>
              <div>
                <h3 data-visual-editor-target="flashSale.title" style={videoElementStyle('flashSale.title')} id="gs-flash-sale-title" className="text-base sm:text-lg font-black text-white flex items-center gap-2 flex-wrap">
                  {ultraHero?({ka:'საუკეთესო შეთავაზებები',en:'Best offers',ru:'Лучшие предложения'}[currentLang]||'პოპულარული შეთავაზებები'):(visualCopy.flashSaleTitle || '⚡ FLASH SALE')} <span data-visual-editor-target="flashSale.badge" style={videoElementStyle('flashSale.badge')} className="text-amber-400 text-[10px] sm:text-xs bg-amber-500/10 px-2.5 py-1 rounded-xl border border-amber-500/30">{visualCopy.flashSaleBadge || storeText.limitedOffer}</span>
                </h3>
                <p data-visual-editor-target="flashSale.description" style={videoElementStyle('flashSale.description')} className="text-slate-400 text-xs">{visualCopy.flashSaleSubtitle || storeText.hurryDiscount}</p>
                {flashSaleEndAt !== null && (
                  <p className="gs-flash-sale-deadline text-[10px] sm:text-xs text-amber-200/75 mt-1">
                    {flashLabels.ends}: {new Date(flashSaleEndAt).toLocaleString(flashLabels.locale, { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}
                  </p>
                )}
              </div>
            </div>

            <div className="gs-flash-sale-countdown flex items-center gap-2 text-xs font-black" data-flash-timer-style={normalizeFlashTimerStyle(siteSettings?.visualDesign?.flashTimerStyle)} data-flash-timer-motion={normalizeFlashTimerMotion(siteSettings?.visualDesign?.flashTimerMotion)} role="timer" aria-live="off" aria-label={`${flashLabels.remaining}: ${timeLeft.hours} ${flashLabels.hours}, ${timeLeft.minutes} ${flashLabels.minutes}, ${timeLeft.seconds} ${flashLabels.seconds}`}>
              <div data-visual-editor-target="flashSale.timer" style={videoElementStyle('flashSale.timer')} className="gs-flash-sale-timer bg-[#141418] border border-amber-500/30 px-3.5 py-2 rounded-2xl text-amber-400 shadow-inner text-center">
                <span className="text-sm sm:text-base">{String(timeLeft.hours).padStart(2, '0')}</span>
                <span className="block text-[8px] sm:text-[9px] text-slate-400 uppercase">{flashLabels.hours}</span>
              </div>
              <span className="text-amber-400 text-base">:</span>
              <div data-visual-editor-target="flashSale.timer" style={videoElementStyle('flashSale.timer')} className="gs-flash-sale-timer bg-[#141418] border border-amber-500/30 px-3.5 py-2 rounded-2xl text-amber-400 shadow-inner text-center">
                <span className="text-sm sm:text-base">{String(timeLeft.minutes).padStart(2, '0')}</span>
                <span className="block text-[8px] sm:text-[9px] text-slate-400 uppercase">{flashLabels.minutes}</span>
              </div>
              <span className="text-amber-400 text-base">:</span>
              <div data-visual-editor-target="flashSale.timer" style={videoElementStyle('flashSale.timer')} className="gs-flash-sale-timer bg-[#141418] border border-amber-500/30 px-3.5 py-2 rounded-2xl text-amber-400 shadow-inner text-center">
                <span className="text-sm sm:text-base">{String(timeLeft.seconds).padStart(2, '0')}</span>
                <span className="block text-[8px] sm:text-[9px] text-slate-400 uppercase">{flashLabels.seconds}</span>
              </div>
            </div>
          </div>

          {flashCharacter&&<React.Suspense fallback={null}><CharacterContextCard scenario={flashCharacter} lang={currentLang}/></React.Suspense>}
          {flashBannerAppearance.placement!=="above"&&flashBannerNode}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 gs-ultra-offers-grid">
            {flashSaleProducts.map(prod => {
              const originalPrice = Number(prod.oldPriceGEL);
              const salePrice = Number(prod.priceGEL);
              const savedAmount = Math.max(0, originalPrice - salePrice);
              const calculatedDiscount = originalPrice > 0
                ? Math.round(((originalPrice - salePrice) / originalPrice) * 100)
                : 0;
              const discountPercent = Number(prod.flashSalePercent) > 0
                ? Math.round(Number(prod.flashSalePercent))
                : calculatedDiscount;
              const availableStock = getProductAvailableStock(prod);
              return (
                <div key={`flash-${prod.id}`} data-visual-editor-target="flashSale.card" style={videoElementStyle('flashSale.card')} className="gs-flash-sale-card group bg-[#060608] border border-amber-500/20 rounded-3xl p-4 flex flex-col justify-between hover:border-amber-400 transition-all shadow-xl">
                  <button type="button" onClick={event => handleOpenProduct(prod, event.currentTarget)} aria-label={`${storeText.viewDetails}: ${prod.name}`} className="gs-flash-sale-media relative bg-[#0d0d12] rounded-2xl p-4 h-40 sm:h-44 w-full flex items-center justify-center cursor-pointer overflow-hidden">
                    {prod.image ? <img data-visual-editor-target="flashSale.image" style={videoElementStyle('flashSale.image')} src={prod.image} alt="" loading="lazy" decoding="async" className="gs-video-flash-image h-full object-contain group-hover:scale-110 transition-transform duration-500" /> : <div className="flex flex-col items-center justify-center gap-2 text-amber-400/70"><ImageIcon className="w-8 h-8" /><span className="text-[10px] font-black tracking-[0.2em]">GEOSTORE</span></div>}
                    <span data-visual-editor-target="flashSale.discount" style={videoElementStyle('flashSale.discount')} className="gs-flash-sale-discount absolute top-3 left-3 bg-rose-500 text-white px-2.5 py-0.5 rounded-lg text-[10px] font-black uppercase">{ultraHero?(hasCustomProductVariants(prod)||!ultraDiscountPercent(originalPrice,salePrice)?storeText.discount:`−${ultraDiscountPercent(originalPrice,salePrice)}%`):<>SALE −{discountPercent}%</>}</span>
                  </button>
                  {ultraHero&&<button type="button" className="gs-ultra-offer-wishlist" onClick={()=>toggleWishlist(prod)} aria-label={`${storeText.wishlistTitle}: ${prod.name}`} aria-pressed={wishlist.some(w=>w.id===prod.id)}><Heart aria-hidden="true" size={18} fill={wishlist.some(w=>w.id===prod.id)?"currentColor":"none"}/></button>}
                  <div className="gs-video-flash-copy py-3 space-y-1.5">
                    <h4 className="gs-flash-sale-product-name font-black text-white text-xs hover:text-amber-300">{catalogueNavigation&&productPath(prod.id)?<a href={productPath(prod.id)} className="gs-flash-sale-title-action" onClick={event=>{if(!shouldHandleCatalogueClick(event))return;event.preventDefault();handleOpenProduct(prod,event.currentTarget);}} aria-label={`${storeText.viewDetails}: ${prod.name}`}>{prod.name}</a>:<button type="button" className="gs-flash-sale-title-action" onClick={event => handleOpenProduct(prod, event.currentTarget)} aria-label={`${storeText.viewDetails}: ${prod.name}`}>{prod.name}</button>}</h4>
                    <div className="flex items-baseline gap-2">
                      <span className="text-amber-400 font-black text-sm">{formatPrice(getProductStartingPrice(prod))}</span>
                      {!hasCustomProductVariants(prod) && Number(prod.oldPriceGEL) > Number(prod.priceGEL) && <span className="text-slate-500 font-bold text-[11px] line-through">{formatPrice(prod.oldPriceGEL)}</span>}
                    </div>
                    {savedAmount > 0 && <span className="gs-flash-sale-savings">{flashLabels.save} {formatPrice(savedAmount)}</span>}
                    {availableStock > 0 && availableStock <= 5 && <span className="gs-flash-sale-stock-note">{flashLabels.last(availableStock)}</span>}
                  </div>
                  <button type="button" data-visual-editor-target="flashSale.button" style={videoElementStyle('flashSale.button')} onClick={(event) => (isClothingOrFootwear(prod) || hasProductVariantOptions(prod) ? handleOpenProduct(prod, event.currentTarget) : addToCart(prod))} aria-label={`${availableStock <= 0 ? flashLabels.soldOut : storeText.addToCartShort}: ${prod.name}`} disabled={availableStock <= 0} className="gs-video-flash-add w-full bg-[#16161a] hover:bg-amber-400 hover:text-slate-950 text-white font-black py-2.5 rounded-xl text-xs transition border border-amber-500/20 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40">
                    {availableStock <= 0 ? flashLabels.soldOut : storeText.addToCartShort}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {renderCustomSections('after-flash-sale')}
    </>,
    categories: <>

      {/* 🌟 PREMIUM REDESIGNED CATEGORIES & SUBCATEGORIES DISCOVERY SECTION (WITH UPLOADED PHOTO SUPPORT) */}
      <div id="gs-video-collections" data-visual-editor-target="categories" {...sectionGeometryProps('categories',videoElementStyle('categories'))} className="gs-editorial-collections space-y-6" data-fashion-categories={editorialFashion?'true':undefined} data-fashion-category-visible={editorialFashion&&siteSettings?.visualDesign?.sections?.categories!==false?'true':undefined} data-fashion-category-browsing={editorialFashion&&(selectedCategory!=='ყველა'||selectedSubCategory)?'true':undefined} data-ultra-categories={ultraHero?'true':undefined} data-signature-categories={editorialHero ? "true" : undefined} data-chroma-categories={chromaHero ? "true" : undefined} data-gs-category-premium={fastShopping?undefined:"true"}>
        <div className="gs-editorial-collections-heading flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 px-2 border-b border-amber-500/20 pb-4">
          <div>
            <h3 data-visual-editor-target="categories.title" style={videoElementStyle('categories.title')} className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
              <FolderTree className="w-4 h-4 text-amber-400" /> {editorialFashion?(visualCopy.categoriesTitle||fashionCategoriesCopy.title):ultraHero?({ka:'პოპულარული კატეგორიები',en:'Popular categories',ru:'Популярные категории'}[currentLang]||'პოპულარული კატეგორიები'):(visualCopy.categoriesTitle || storeText.discoverCollections)}
            </h3>
            <p data-visual-editor-target="categories.description" style={videoElementStyle('categories.description')} className="text-slate-400 text-xs mt-0.5">{visualCopy.categoriesSubtitle || storeText.collectionIntro}</p>
          </div>
          <div className="gs-signature-collection-tools">
            <span className="text-xs text-amber-400 font-bold bg-amber-500/10 px-4 py-2 rounded-2xl border border-amber-500/30 shadow-inner">{processedProducts?.length || 0} {storeText.productsOnDisplay}</span>
            {editorialHero && <button type="button" className="gs-signature-all-categories" aria-pressed={selectedCategory === 'ყველა' && !selectedSubCategory} onClick={() => selectCatalogueCategory('ყველა')}>{storeText.allCategories} <ArrowUpRight aria-hidden="true" size={16}/></button>}
          </div>
        </div>
        
        {(selectedCategory !== 'ყველა' || selectedSubCategory) && (
          <div className="gs-category-breadcrumb flex items-center gap-2 text-xs bg-[#121216] px-4 py-3 rounded-2xl border border-amber-500/30 shadow">
            <span className="text-slate-400 font-bold">{storeText.navigation}</span>
            <button 
              onClick={() => { selectCatalogueCategory('ყველა'); }}
              className="text-amber-400 hover:underline font-black cursor-pointer"
            >
              {storeText.allCategories}
            </button>
            <span className="text-slate-600">/</span>
            {selectedSubCategory ? <button type="button" className="gs-category-parent-back text-amber-400 font-bold" onClick={()=>selectCatalogueCategory(selectedCategory,null,selectedCategoryParentId)}>{selectedCategory}</button> : <span className="text-white font-bold">{selectedCategory}</span>}
            {selectedSubCategory && (
              <>
                <span className="text-slate-600">/</span>
                <span className="text-amber-300 font-bold">{categoryLabelByStorageName(categories,selectedSubCategory)}</span>
              </>
            )}
            <button 
              onClick={() => { selectCatalogueCategory('ყველა'); }}
              className="ml-auto text-rose-400 hover:text-rose-300 font-bold text-[11px] underline cursor-pointer"
            >
              {storeText.clear} ✕
            </button>
            {selectedParentChildren.length>0&&visibleCategoryParentId==null&&<button type="button" className="gs-category-reopen" onClick={event=>{setOpenParentCatId(selectedCategoryParentId);requestCategoryReveal(event,true);}}>{storeText.subcategories.replace(/:$/,'')} <ChevronDown size={16} aria-hidden="true"/></button>}
            <button type="button" className="gs-category-view-products" onClick={revealCategoryProducts}>{currentLang === 'en' ? 'View products' : currentLang === 'ru' ? 'Смотреть товары' : 'პროდუქტების ნახვა'} <ArrowUpRight size={16} aria-hidden="true"/></button>
          </div>
        )}

        <style>{`
          .geostore-storefront .gs-home-subcategory-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,120px),1fr));gap:8px;min-width:0;}
          .geostore-storefront .gs-home-subcategory-grid>.gs-home-subcategory-all{grid-column:1/-1;min-height:44px;white-space:normal;}
          .geostore-storefront .gs-home-subcategory-grid>.gs-home-subcategory-tile{display:grid!important;grid-template-columns:minmax(0,1fr) auto;gap:6px!important;min-width:0;min-height:44px;white-space:normal!important;overflow-wrap:anywhere;text-align:start;}
          .geostore-storefront .gs-home-subcategory-image{grid-column:1/-1;display:grid;place-items:center;aspect-ratio:16/9;min-width:0;overflow:hidden;border-radius:9px;background:rgba(140,120,90,.15);}
          .geostore-storefront .gs-home-subcategory-photo{width:100%;height:100%;object-fit:cover;display:block;min-width:0;}
          .geostore-storefront .gs-home-subcategory-tile .gs-subcategory-name{min-width:0;white-space:normal!important;overflow-wrap:anywhere;}
          .geostore-storefront .gs-home-subcategory-image{position:relative;grid-template: minmax(0,1fr)/minmax(0,1fr);}
          .geostore-storefront .gs-home-subcategory-placeholder,.geostore-storefront .gs-home-subcategory-photo{grid-area:1/1;}
          .geostore-storefront .gs-home-subcategory-photo{position:relative;z-index:1;}
          .geostore-storefront img[data-category-photo-ready="false"]{visibility:hidden!important;}
          .geostore-fashion-store .geostore-storefront .gs-editorial-collections[data-gs-category-premium="true"] .gs-category-grid .gs-category-card[data-gs-premium-photo="true"]{
            isolation:isolate;box-shadow:0 2px 0 rgba(78,56,35,.22),0 8px 18px rgba(39,31,22,.17),inset 0 1px 0 rgba(255,255,255,.25)!important;
          }
          .geostore-fashion-store .geostore-storefront .gs-editorial-collections[data-gs-category-premium="true"] .gs-category-grid .gs-category-card[data-gs-premium-photo="true"]::after{
            background:linear-gradient(0deg,rgba(15,18,17,.92) 0%,rgba(15,18,17,.76) 23%,rgba(15,18,17,.18) 47%,transparent 70%)!important;
          }
          .geostore-fashion-store .geostore-storefront .gs-editorial-collections[data-gs-category-premium="true"] .gs-category-grid .gs-category-card[data-gs-premium-photo="true"] > img.gs-category-photo{
            object-fit:cover!important;object-position:center!important;filter:none!important;opacity:1!important;
          }
          .geostore-fashion-store .geostore-storefront .gs-editorial-collections[data-gs-category-premium="true"] .gs-category-grid .gs-category-card[data-gs-premium-photo="true"] .gs-signature-category-copy{
            min-width:0;overflow-wrap:anywhere;text-shadow:0 1px 3px rgba(0,0,0,.65);
          }
          .geostore-fashion-store .geostore-storefront .gs-editorial-collections[data-gs-category-premium="true"] .gs-subcategory-panel .gs-home-subcategory-tile{
            border-radius:12px!important;box-shadow:0 2px 0 rgba(70,54,37,.15),0 5px 12px rgba(30,26,20,.10)!important;
            padding:7px!important;align-items:center;transition:box-shadow .18s ease,transform .18s ease;
          }
          .geostore-fashion-store .geostore-storefront .gs-editorial-collections[data-gs-category-premium="true"] .gs-subcategory-panel .gs-home-subcategory-tile[aria-pressed="true"]{outline:2px solid #b48b4d;outline-offset:-2px;}
          .geostore-storefront .gs-home-subcategory-tile:focus-visible{outline:2px solid currentColor!important;outline-offset:2px;}
          @media(hover:hover) and (pointer:fine){.geostore-storefront [data-gs-category-premium="true"] .gs-home-subcategory-tile:hover{transform:translateY(-2px);}}
          @media(prefers-reduced-motion:reduce){.geostore-storefront [data-gs-category-premium="true"] .gs-home-subcategory-tile{transition:none!important;transform:none!important;}}
          .geostore-storefront .gs-category-breadcrumb{flex-wrap:wrap;min-width:0;overflow-wrap:anywhere;}
          .geostore-storefront .gs-category-breadcrumb > *{min-width:0;max-width:100%;white-space:normal;}
          .geostore-storefront .gs-category-breadcrumb button,.geostore-storefront .gs-category-panel-close{min-height:44px;display:inline-flex;align-items:center;gap:5px;overflow-wrap:anywhere;}
          .geostore-storefront .gs-category-reopen{border:1px solid currentColor;border-radius:9px;padding:5px 9px;}
          .geostore-storefront .gs-category-panel-close{padding-inline:8px;}
          .geostore-storefront #gs-subcategory-panel{scroll-margin-block:88px;min-width:0;outline-offset:3px;}
          .geostore-storefront #gs-subcategory-panel:focus-visible{outline:2px solid currentColor;}
          @media(prefers-reduced-motion:reduce){.geostore-storefront #gs-subcategory-panel{animation:none!important;transition:none!important;}}
          .geostore-storefront .gs-home-subcategory-image{max-width:100%;box-sizing:border-box;}
          .geostore-storefront .gs-home-subcategory-tile .gs-subcategory-count{max-width:100%;font-variant-numeric:tabular-nums;overflow-wrap:anywhere;}
          .geostore-storefront .gs-subcategory-panel .gs-subcategory-heading{min-width:0;flex-wrap:wrap;overflow-wrap:anywhere;}
          .geostore-storefront .gs-subcategory-heading svg,.geostore-storefront .gs-category-panel-close svg{flex-shrink:0;}
          @media(max-width:640px){
            .geostore-storefront .gs-editorial-collections .gs-category-grid{min-width:0;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;}
            .geostore-storefront .gs-editorial-collections .gs-category-grid>.gs-category-card{min-width:0;max-width:100%;box-sizing:border-box;}
            .geostore-storefront .gs-editorial-collections[data-gs-category-premium="true"] .gs-category-grid>.gs-category-card{transform:none!important;}
            .geostore-storefront .gs-category-card-counts{min-width:0;flex-wrap:wrap;justify-content:flex-end;}
            .geostore-storefront .gs-category-card-counts>span{max-width:100%;white-space:normal;overflow-wrap:anywhere;}
            .geostore-storefront .gs-category-card .gs-signature-category-copy{min-width:0;max-width:100%;overflow-wrap:anywhere;}
            .geostore-storefront .gs-category-card .gs-signature-category-copy h4{white-space:normal;overflow-wrap:anywhere;line-height:1.45;}
            .geostore-storefront .gs-category-breadcrumb .gs-category-view-products{flex:1 1 100%;justify-content:center;}
            .geostore-storefront .gs-subcategory-panel{min-width:0;max-width:100%;box-sizing:border-box;}
            .geostore-storefront .gs-subcategory-panel>div:first-child{flex-wrap:wrap;gap:6px;}
            .geostore-storefront .gs-home-subcategory-grid>.gs-home-subcategory-tile{min-width:0;max-width:100%;box-sizing:border-box;}
          }
          @media(max-width:480px){
            .geostore-storefront .gs-home-subcategory-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;}
            .geostore-storefront .gs-home-subcategory-grid>.gs-home-subcategory-tile{padding:7px!important;}
            .geostore-storefront [data-gs-category-premium="true"] .gs-home-subcategory-image{aspect-ratio:1/1;}
            .geostore-storefront .gs-home-subcategory-tile .gs-subcategory-name{font-size:12px;line-height:1.45;}
            .geostore-storefront .gs-home-subcategory-tile .gs-subcategory-count{padding-inline:4px;}
          }
          @media(max-width:340px){
            .geostore-storefront .gs-home-subcategory-grid>.gs-home-subcategory-tile{grid-template-columns:minmax(0,1fr);}
            .geostore-storefront .gs-home-subcategory-tile .gs-subcategory-count{justify-self:start;}
          }
          /* Video audit: isolate the new layout from legacy flex/scroll and pill styles. */
          .geostore-storefront #gs-subcategory-panel{display:block!important;overflow:visible!important;width:100%!important;max-width:100%!important;box-sizing:border-box!important;padding:12px!important;}
          .geostore-storefront #gs-subcategory-panel>.gs-home-subcategory-all{display:flex!important;align-items:center!important;justify-content:center!important;width:100%!important;max-width:100%!important;min-width:0!important;height:auto!important;min-height:44px!important;max-height:none!important;padding:8px 12px!important;border-radius:10px!important;white-space:normal!important;line-height:1.4!important;flex:none!important;transform:none!important;}
          .geostore-storefront #gs-subcategory-panel>.gs-home-subcategory-grid{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(min(100%,132px),1fr))!important;grid-auto-flow:row!important;grid-auto-columns:auto!important;grid-auto-rows:auto!important;align-items:start!important;justify-items:stretch!important;width:100%!important;min-width:0!important;max-width:100%!important;height:auto!important;overflow:visible!important;gap:8px!important;scroll-snap-type:none!important;}
          .geostore-storefront #gs-subcategory-panel .gs-home-subcategory-grid>.gs-home-subcategory-tile{display:flex!important;flex-direction:column!important;align-items:stretch!important;justify-content:flex-start!important;position:relative!important;min-width:0!important;width:100%!important;max-width:100%!important;height:auto!important;max-height:none!important;min-height:44px!important;padding:5px!important;gap:5px!important;border-radius:10px!important;box-sizing:border-box!important;overflow:hidden!important;white-space:normal!important;flex:none!important;scroll-snap-align:none!important;transform:none!important;}
          .geostore-storefront #gs-subcategory-panel .gs-home-subcategory-image{display:block!important;position:relative!important;width:100%!important;min-width:0!important;max-width:100%!important;height:auto!important;aspect-ratio:1/1!important;overflow:hidden!important;flex:none!important;border-radius:7px!important;}
          .geostore-storefront #gs-subcategory-panel .gs-home-subcategory-image>.gs-home-subcategory-photo{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;max-width:100%!important;max-height:100%!important;object-fit:contain!important;object-position:center!important;display:block!important;}
          .geostore-storefront #gs-subcategory-panel .gs-home-subcategory-placeholder{position:absolute!important;left:50%!important;top:50%!important;transform:translate(-50%,-50%)!important;}
          .geostore-storefront #gs-subcategory-panel .gs-subcategory-name{display:block!important;width:100%!important;min-width:0!important;white-space:normal!important;overflow-wrap:anywhere!important;line-height:1.35!important;text-align:center!important;font-size:12px!important;}
          .geostore-storefront #gs-subcategory-panel .gs-subcategory-count{align-self:center!important;line-height:1.2!important;max-width:100%!important;}
          .geostore-storefront #gs-subcategory-panel .gs-subcategory-heading{font-size:13px!important;line-height:1.4!important;}
          .geostore-storefront #gs-subcategory-panel .gs-category-panel-close{border:1px solid currentColor!important;border-radius:8px!important;padding:4px 8px!important;min-height:44px!important;flex-shrink:0;}
          @media(max-width:640px){
            .geostore-storefront #gs-subcategory-panel>.gs-home-subcategory-grid{grid-template-columns:repeat(3,minmax(0,1fr))!important;}
          }
          @media(max-width:359px){
            .geostore-storefront #gs-subcategory-panel>.gs-home-subcategory-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;}
          }
          /* Editor previews use their own frame width, not the admin browser width. */
          .gs-visual-preview-frame--mobile .geostore-storefront #gs-subcategory-panel{container:gs-subcategory-preview / inline-size;}
          .gs-visual-preview-frame--mobile .geostore-storefront #gs-subcategory-panel>.gs-home-subcategory-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;}
          @container gs-subcategory-preview (min-width:275px){
            .gs-visual-preview-frame--mobile .geostore-storefront #gs-subcategory-panel>.gs-home-subcategory-grid{grid-template-columns:repeat(3,minmax(0,1fr))!important;}
          }
          .geostore-storefront #gs-subcategory-panel .gs-subcategory-heading b{color:inherit!important;min-width:0;overflow-wrap:anywhere;}
          .geostore-storefront #gs-subcategory-panel .gs-home-subcategory-tile .gs-subcategory-name{word-break:normal!important;}
          .geostore-storefront #gs-subcategory-panel .gs-home-subcategory-image .gs-home-subcategory-placeholder{max-width:75%;max-height:75%;}

        `}</style>
        {visibleCategoryParentId && getSubCategories(visibleCategoryParentId).length > 0 && (
          <div id="gs-subcategory-panel" ref={categoryPanelRef} tabIndex={-1} role="region" aria-label={storeText.subcategories+' '+selectedCategory} className="gs-subcategory-panel bg-[#0e0e12] border border-amber-500/40 p-5 rounded-3xl space-y-3 animate-in fade-in duration-300 shadow-2xl">
            <div className="flex items-center justify-between">
              <span className="gs-subcategory-heading text-xs text-amber-400 font-bold flex items-center gap-2">
                <CornerDownRight className="w-4 h-4" /> {storeText.subcategories} <b className="text-white underline">{selectedCategory}</b>
              </span>
              <button type="button" onClick={closeCategoryPanel} className="gs-category-panel-close text-slate-400 hover:text-white text-xs cursor-pointer">{storeText.close} ✕</button>
            </div>
            
              <button
                type="button"
                aria-pressed={!selectedSubCategory}
                onClick={() => selectCatalogueCategory(selectedCategory,null,visibleCategoryParentId)}
                className={`gs-subcategory-chip gs-home-subcategory-all px-4 py-2.5 rounded-2xl text-xs font-black transition cursor-pointer border ${!selectedSubCategory ? 'bg-amber-400 text-slate-950 border-amber-400 shadow-lg' : 'bg-[#141418] text-slate-300 border-amber-500/20 hover:text-white'}`}
              >
                {storeText.allItems} ({selectedCategory})
              </button>
            <div className="gs-home-subcategory-grid">
              {getSubCategories(visibleCategoryParentId).map(sub => {
                const subCount = getCategoryProductCount(sub.name, true);
                const subArt = ultraHero&&!fastShopping ? ultraCategoryIllustration(sub,selectedCategory) : '';
                const subPhoto = sub.image||sub.img||subArt;
                const isSubSel = selectedSubCategory === sub.name;
                const SubcategoryControl=catalogueNavigation&&categoryPath(sub.name)?'a':'button';
                return (
                  <SubcategoryControl
                    key={sub.id || sub.name}
                    href={SubcategoryControl==='a'?categoryPath(sub.name):undefined}
                    type={SubcategoryControl==='button'?'button':undefined}
                    role={SubcategoryControl==='a'?'button':undefined}
                    aria-pressed={isSubSel}
                    onKeyDown={event=>{if(SubcategoryControl==='a'&&event.key===' '){event.preventDefault();selectCatalogueCategory(selectedCategory,sub.name,visibleCategoryParentId);}}}
                    onClick={event=>{if(SubcategoryControl==='a'){if(!shouldHandleCatalogueClick(event))return;event.preventDefault();}selectCatalogueCategory(selectedCategory,sub.name,visibleCategoryParentId);}}
                    className={`gs-subcategory-chip gs-home-subcategory-tile px-4 py-2.5 rounded-2xl text-xs font-black transition cursor-pointer border flex items-center gap-2 ${isSubSel ? 'bg-amber-400 text-slate-950 border-amber-400 shadow-lg' : 'bg-[#141418] text-slate-300 border-amber-500/20 hover:text-white'}`}
                  >
                    <span className="gs-home-subcategory-image"><FolderTree className="gs-home-subcategory-placeholder" size={24} aria-hidden="true"/>{subPhoto?<CategoryCardPhoto key={subPhoto} src={subPhoto} fallback={subArt} width={320} className="gs-home-subcategory-photo"/>:null}</span>
                    <span className="gs-subcategory-name">{categoryDisplayName(sub)}</span>
                    <span className={`gs-subcategory-count text-[10px] px-2 py-0.5 rounded-lg ${isSubSel ? 'bg-slate-950 text-amber-400' : 'bg-slate-900 text-amber-400'}`}>{subCount}</span>
                  </SubcategoryControl>
                );
              })}
            </div>
            <button type="button" className="gs-category-view-products gs-subcategory-view-products" onClick={revealCategoryProducts}>
              {currentLang === 'en' ? 'View products' : currentLang === 'ru' ? 'Смотреть товары' : 'პროდუქტების ნახვა'} <ArrowUpRight size={16} aria-hidden="true"/>
            </button>
          </div>
        )}
        {/* 🌟 Premium Category Cards Grid with Uploaded Photos */}
        <div className="gs-category-grid gs-catalog-category-grid gs-editorial-category-grid grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {(!editorialHero || !(mainCategories.length || categories?.length)) && <div
            data-visual-editor-target="category.card"
            style={videoElementStyle('category.card')}
            role="button"
            tabIndex={0}
            aria-label={storeText.allCategories}
            aria-pressed={selectedCategory === 'ყველა' && !selectedSubCategory}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectCatalogueCategory('ყველა'); } }}
            onClick={() => { selectCatalogueCategory('ყველა'); }}
            className={`gs-category-card gs-editorial-category-card gs-category-card--all group relative overflow-hidden bg-gradient-to-br from-[#121216] to-[#08080a] border rounded-3xl p-5 flex flex-col justify-between h-36 sm:h-40 cursor-pointer transition-all duration-300 shadow-xl ${
              selectedCategory === 'ყველა' && !selectedSubCategory
                ? 'border-amber-400 ring-2 ring-amber-400/50 scale-[1.02]' 
                : 'border-amber-500/20 hover:border-amber-400 hover:scale-[1.02]'
            }`}
          >
            {!editorialFashion&&!ultraHero&&<img className="gs-category-photo gs-editorial-category-photo" src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=88" alt="" aria-hidden="true" loading="lazy" decoding="async" />}
            <div className="flex justify-between items-start z-10">
              <div className="gs-category-icon gs-category-icon--all"><Sparkles className="w-5 h-5" /></div>
              <span className="text-[10px] font-black text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-xl border border-amber-500/20">
                {activeProducts.length}
              </span>
            </div>
            <div className="relative z-10">
              <h4 data-visual-editor-target="category.title" style={videoElementStyle('category.title')} className="font-black text-white text-xs sm:text-sm group-hover:text-amber-300 transition-colors">{storeText.allCategories}</h4>
              <p data-visual-editor-target="category.description" style={videoElementStyle('category.description')} className="text-[10px] text-slate-400 mt-0.5">{storeText.fullCollection}</p>
            </div>
          </div>}

          {(mainCategories.length > 0 ? mainCategories : (categories || []).map(c => typeof c === 'object' ? c : { id: c, name: c })).map((cat,categoryIndex) => {
            const catName = cat.name;
            const catId = cat.id || catName;
            const fashionKind=editorialFashion?editorialCategoryKind(catName):null;
            const catImage = editorialFashion?editorialCategoryPhoto(cat,fashionKind?(editorialCategoryImage(fashionKind)||luxuryCategoryImage(catName)):''):ultraHero ? ultraCategoryPhoto(cat,luxuryCategoryImage(catName)) || (!fastShopping?ultraCategoryIllustration(cat):'') : (cat.image || cat.img || (luxuryArtworkEnabled ? luxuryCategoryImage(catName) : '') || getCategoryImage(catName)); // Admin-uploaded image takes priority
            const subCats = getSubCategories(catId);
            const isSelected = selectedCategory === catName;
            const isOpen = visibleCategoryParentId!=null && String(visibleCategoryParentId) === String(catId);
            const pCount = getCategoryProductCount(catName, false);
            const CategoryControl=catalogueNavigation&&categoryPath(catName)?'a':'div';

            return (
              <CategoryControl
                href={CategoryControl==='a'?categoryPath(catName):undefined}
                key={catId}
                data-visual-editor-target="category.card"
                style={videoElementStyle('category.card')}
                role="button"
                tabIndex={0}
                data-gs-premium-photo={catImage?"true":undefined}
                data-fashion-category-kind={fashionKind||undefined}
                aria-label={`${catName} — ${pCount} ${storeText.productsOnDisplay}`}
                aria-pressed={isSelected}
                aria-expanded={subCats.length > 0 ? isOpen : undefined}
                aria-controls={subCats.length > 0 && isOpen ? 'gs-subcategory-panel' : undefined}
                onKeyDown={(e) => { if (e.key === ' ' || (e.key === 'Enter'&&CategoryControl==='div')) { e.preventDefault(); selectCatalogueCategory(catName,null,subCats.length?catId:null); requestCategoryReveal(e,subCats.length>0); } }}
                onClick={(event) => {
                  if(CategoryControl==='a'){if(!shouldHandleCatalogueClick(event))return;event.preventDefault();}
                  selectCatalogueCategory(catName,null,subCats.length?catId:null);
                  requestCategoryReveal(event,subCats.length>0);
                }}
                className={`gs-category-card gs-editorial-category-card group relative overflow-hidden bg-gradient-to-br from-[#121216] to-[#08080a] border rounded-3xl p-5 flex flex-col justify-between h-36 sm:h-40 cursor-pointer transition-all duration-300 shadow-xl ${
                  isSelected 
                    ? 'border-amber-400 ring-2 ring-amber-400/50 scale-[1.02]' 
                    : 'border-amber-500/20 hover:border-amber-400 hover:scale-[1.02]'
                }`}
              >
                {/* 🌟 თუ ატვირთულია ფოტო, გამოჩნდეს ფონზე მსუბუქი გამჭვირვალობით */}
                {catImage ? <CategoryCardPhoto key={catImage} src={catImage} fallback={editorialFashion?(fashionKind?(editorialCategoryImage(fashionKind)||luxuryCategoryImage(catName)):''):ultraHero?(luxuryCategoryImage(catName)||(!fastShopping?ultraCategoryIllustration(cat):'')):((luxuryArtworkEnabled?luxuryCategoryImage(catName):'')||getCategoryImage(catName))} priority={categoryIndex<2} highPriority={categoryIndex<2&&(!ultraHero||(!visualEditorViewport&&sectionOrder[0]==='categories'&&!selectedProduct))} width={ultraHero&&!fastShopping?320:640}/> : null}
                <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/10 rounded-full blur-2xl group-hover:bg-amber-500/20 transition-all"></div>
                <div className="gs-category-artwork-meta flex justify-between items-start z-10">
                  <div className="gs-category-icon" aria-hidden="true">{getCategoryIcon(catName)}</div>
                  <div className="gs-category-card-counts flex items-center gap-1 z-10">
                    {subCats.length > 0 && <span className="text-[9px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded-lg border border-slate-700">{subCats.length} {storeText.subCount}</span>}
                    <span className="text-[10px] font-black text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-xl border border-amber-500/20">{pCount}</span>
                  </div>
                </div>
                <div className="z-10 gs-signature-category-copy">
                  <h4 data-visual-editor-target="category.title" style={videoElementStyle('category.title')} className="font-black text-white text-xs sm:text-sm group-hover:text-amber-300 transition-colors">{catName}</h4>
                  <p data-visual-editor-target="category.description" style={videoElementStyle('category.description')} className="text-[10px] text-slate-400 mt-0.5">{fashionKind?fashionCategoriesCopy[fashionKind]:subCats.length > 0 ? storeText.subcategoryHint : storeText.categoryHint}</p>
                  {editorialHero && <span className="gs-signature-category-arrow" aria-hidden="true"><ArrowUpRight size={17}/></span>}
                </div>
              </CategoryControl>
            );
          })}
        </div>


      </div>

      {renderCustomSections('after-categories')}
    </>,
    filters: <>

      {/* Filters & Sorting */}
      <div id="gs-video-catalog-anchor" tabIndex={-1} data-ultra-filters={ultraHero?"true":undefined} data-ultra-compact-filters={ultraCompactFilters?"true":undefined} data-luxury-compact-filters={luxuryCompactFilters ? "true" : undefined} data-chroma-filters={chromaHero ? "true" : undefined} data-visual-editor-target="filters" {...sectionGeometryProps('filters',videoElementStyle('filters'))} className="gs-filter-panel gs-catalog-controls bg-[#0e0e12] border border-amber-500/20 rounded-3xl p-4 sm:p-5 shadow-xl flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
        {mobileFilterSheet && <button ref={filterTriggerRef} type="button" className="gs-chroma-filter-trigger" aria-haspopup="dialog" aria-controls="gs-chroma-filter-sheet" aria-expanded={filterSheetOpen} onClick={()=>{const dialog=filterDialogRef.current;if(dialog&&!dialog.open){dialog.showModal();setFilterSheetOpen(true);}}}><SlidersHorizontal size={18} aria-hidden="true"/>{filterLabels[0]}{hasActiveCatalogFilters&&<span aria-hidden="true" className="gs-chroma-filter-active"/>}</button>}
        {luxuryArtworkEnabled && !fastShopping && <form className="gs-luxury-inline-search" role="search" onSubmit={event=>{event.preventDefault();revealCategoryProducts(event);}}><label><SlidersHorizontal size={17} aria-hidden="true"/><input type="search" value={searchQuery||''} onChange={event=>setSearchQuery?.(event.target.value)} aria-label={currentLang==='en'?'Search products':currentLang==='ru'?'Поиск товаров':'პროდუქტის ძებნა'} placeholder={currentLang==='en'?'Search products, brands or styles…':currentLang==='ru'?'Поиск товаров…':'მოძებნე პროდუქტი…'}/></label><button type="submit">{currentLang==='en'?'Search':currentLang==='ru'?'Поиск':'ძებნა'}</button></form>}
        <FilterContainer {...(mobileFilterSheet?{ref:filterDialogRef,id:'gs-chroma-filter-sheet',className:'gs-chroma-filter-sheet','aria-labelledby':'gs-chroma-filter-title',onClose:()=>{setFilterSheetOpen(false);filterTriggerRef.current?.focus({preventScroll:true});}}:luxuryCompactFilters?{className:'gs-luxury-filter-disclosure'}:ultraCompactFilters?{className:'gs-ultra-filter-disclosure'}:{})}>
        {(luxuryCompactFilters||ultraCompactFilters) && <summary className="gs-luxury-filter-summary" aria-label={filterLabels[0]}><SlidersHorizontal size={18} aria-hidden="true"/><span>{filterLabels[0]}</span>{hasActiveCatalogFilters&&<span className="gs-luxury-filter-indicator" aria-hidden="true"/>}<ChevronDown size={14} aria-hidden="true"/></summary>}
        {mobileFilterSheet && <div className="gs-chroma-filter-heading"><h2 id="gs-chroma-filter-title">{filterLabels[0]}</h2><button type="button" aria-label={filterLabels[2]} onClick={()=>filterDialogRef.current?.close()}><X size={20} aria-hidden="true"/></button></div>}
        <div role="group" aria-label={storeText.price} className="gs-price-filter flex items-center gap-2.5 w-full md:w-auto">
          <div data-visual-editor-target="filters.priceLabel" style={videoElementStyle('filters.priceLabel')} className="flex items-center gap-1.5 text-slate-400 font-bold shrink-0">
            <SlidersHorizontal className="w-4 h-4 text-amber-400" /> {storeText.price}
          </div>
          <input 
            type="number"
            min="0"
            step="0.01"
            inputMode="decimal"
            placeholder={storeText.minPrice}
            aria-label={storeText.minPrice}
            aria-invalid={hasInvalidPriceRange}
            aria-describedby={hasInvalidPriceRange ? 'gs-price-range-error' : undefined}
            value={minPrice}
            onChange={e => setMinPrice(e.target.value === '' || Number(e.target.value) >= 0 ? e.target.value : '')}
            data-visual-editor-target="filters.input" style={videoElementStyle('filters.input')} className="gs-price-input w-20 sm:w-24 bg-[#060608] border border-amber-500/20 rounded-xl p-2.5 text-white outline-none focus:border-amber-400 shadow-inner"
          />
          <span className="text-slate-500" aria-hidden="true">–</span>
          <input 
            type="number"
            min="0"
            step="0.01"
            inputMode="decimal"
            placeholder={storeText.maxPrice}
            aria-label={storeText.maxPrice}
            aria-invalid={hasInvalidPriceRange}
            aria-describedby={hasInvalidPriceRange ? 'gs-price-range-error' : undefined}
            value={maxPrice}
            onChange={e => setMaxPrice(e.target.value === '' || Number(e.target.value) >= 0 ? e.target.value : '')}
            data-visual-editor-target="filters.input" style={videoElementStyle('filters.input')} className="gs-price-input w-20 sm:w-24 bg-[#060608] border border-amber-500/20 rounded-xl p-2.5 text-white outline-none focus:border-amber-400 shadow-inner"
          />
          {(minPrice !== '' || maxPrice !== '') && (
            <button data-visual-editor-target="filters.clearButton" style={videoElementStyle('filters.clearButton')} type="button" onClick={() => { setMinPrice(''); setMaxPrice(''); }} aria-label={currentLang === 'en' ? 'Clear price range' : currentLang === 'ru' ? 'Сбросить диапазон цен' : 'ფასის დიაპაზონის გასუფთავება'} className="gs-price-filter-clear text-amber-400 hover:text-amber-300 font-bold underline px-1 cursor-pointer">{storeText.clear}</button>
          )}
        </div>

        <div role="group" aria-label={storeText.sort} className="gs-sort-control flex items-center gap-2.5 w-full md:w-auto justify-end">
          <div data-visual-editor-target="filters.sortLabel" style={videoElementStyle('filters.sortLabel')} className="flex items-center gap-1.5 text-slate-400 font-bold shrink-0">
            <ArrowUpDown className="w-4 h-4 text-amber-400" /> {storeText.sort}
          </div>
          <select 
            aria-label={storeText.sort}
            value={sortBy} 
            onChange={e => setSortBy(e.target.value)}
            data-visual-editor-target="filters.sortSelect" style={videoElementStyle('filters.sortSelect')} className="gs-sort-select bg-[#060608] border border-amber-500/20 text-white rounded-xl p-2.5 outline-none focus:border-amber-400 shadow-inner cursor-pointer font-bold w-full sm:w-auto"
          >
            <option value="default">{storeText.defaultSort}</option>
            <option value="price-asc">{storeText.priceLow}</option>
            <option value="price-desc">{storeText.priceHigh}</option>
            <option value="name-asc">{storeText.nameSort}</option>
          </select>
          {hasActiveCatalogFilters && (
            <button type="button" className="gs-filter-reset-all rounded-xl px-3 py-2 font-bold"
              onClick={resetCatalogFilters}
              aria-label={currentLang === 'en' ? 'Clear all product filters' : currentLang === 'ru' ? 'Сбросить все фильтры товаров' : 'პროდუქტის ყველა ფილტრის გასუფთავება'}>
              {currentLang === 'en' ? 'Clear all filters' : currentLang === 'ru' ? 'Сбросить все фильтры' : 'ყველა ფილტრის გასუფთავება'}
            </button>
          )}
        </div>
        {mobileFilterSheet && filterSheetOpen && hasInvalidPriceRange && (
          <p id="gs-price-range-error" className="gs-price-range-error" role="alert">{currentLang==='en'?'Minimum price cannot be greater than maximum price.':currentLang==='ru'?'Минимальная цена не может быть выше максимальной.':'მინიმალური ფასი მაქსიმალურ ფასზე მეტი ვერ იქნება.'}</p>
        )}
        {stockFilterAvailable && !fastShopping && <label className="gs-luxury-stock-filter"><input type="checkbox" checked={stockFilterActive} disabled={!catalogueReady} onChange={event => setStockOnly(event.target.checked)} /><span>{fastLabels.stock}</span></label>}
        {mobileFilterSheet && <button type="button" className="gs-chroma-filter-done" onClick={()=>filterDialogRef.current?.close()}>{filterLabels[1]}</button>}
        </FilterContainer>
        {fastShopping && <label className="gs-fast-stock-filter"><input type="checkbox" checked={stockFilterActive} disabled={!catalogueReady} onChange={event => setStockOnly(event.target.checked)} /><span>{fastLabels.stock}</span></label>}
        <div className="gs-catalog-filter-summary">
          <p role="status" aria-live="polite" className="gs-catalog-result-count">{processedProducts.length} {storeText.productsOnDisplay}</p>
          {stockFilterActive && !fastShopping && <button type="button" className="gs-catalog-search-chip" onClick={()=>setStockOnly(false)} aria-label={currentLang==='en'?'Clear stock filter':currentLang==='ru'?'Сбросить фильтр наличия':'მარაგის ფილტრის გასუფთავება'}><span>{fastLabels.stock}</span><X size={14} aria-hidden="true"/></button>}
          {String(searchQuery || '').trim() && <button type="button" className="gs-catalog-search-chip" onClick={() => setSearchQuery?.('')} aria-label={currentLang === 'en' ? 'Clear search query' : currentLang === 'ru' ? 'Очистить запрос' : 'ძებნის ტექსტის გასუფთავება'}><span>{String(searchQuery).trim()}</span><X size={14} aria-hidden="true"/></button>}
        </div>
      </div>

      {hasInvalidPriceRange && !filterSheetOpen && (
        <p id="gs-price-range-error" {...sectionGeometryProps('filters',{},true)} className="gs-price-range-error" role="alert">
          {currentLang === 'en'
            ? 'Minimum price cannot be greater than maximum price.'
            : currentLang === 'ru'
              ? 'Минимальная цена не может быть выше максимальной.'
              : 'მინიმალური ფასი მაქსიმალურ ფასზე მეტი ვერ იქნება.'}
        </p>
      )}

      
      {renderCustomSections('after-filters')}
    </>,
    products: <>

      {/* Products Grid */}
      {processedProducts.length === 0 ? (
        <div id="gs-catalog-products" tabIndex={-1} data-ultra-empty={ultraHero?"true":undefined} data-chroma-empty={chromaHero ? "true" : undefined} data-gs-empty-kind={emptyCatalogKind} {...sectionGeometryProps('products')} className="gs-empty-products gs-catalog-recovery text-center bg-[#0e0e12] border border-amber-500/20 rounded-[2.5rem]">
          <div className="gs-catalog-recovery-content" role="status" aria-live="polite">
            <span className="gs-catalog-recovery-icon" aria-hidden="true">{emptyCatalogKind==='price'?<SlidersHorizontal size={22}/>:emptyCatalogKind==='unverified'?<Timer size={22}/>:<ShoppingBag size={22}/>}</span>
            <p className="gs-empty-products-title font-bold">{emptyCatalogTitle}</p>
            <p className="gs-empty-products-help">{emptyCatalogHelp}</p>
          </div>
          {hasActiveCatalogFilters && (
            <button type="button" className="gs-empty-products-reset rounded-xl font-bold" onClick={resetCatalogFilters}>
              {currentLang === 'en' ? 'Show all products' : currentLang === 'ru' ? 'Показать все товары' : 'ყველა პროდუქტის ნახვა'} <ArrowUpRight size={16} aria-hidden="true"/>
            </button>
          )}
          {searchEmptyCharacter&&<div className="gs-character-search-context"><React.Suspense fallback={null}><CharacterContextCard scenario={searchEmptyCharacter} lang={currentLang}/></React.Suspense></div>}
        </div>
      ) : (
        <ProductShowcaseLayout {...(luxuryShowcase?{...sectionGeometryProps('products'),className:'gs-luxury-products-layout'}:{})}>
        <div id="gs-catalog-products" tabIndex={-1} {...sectionGeometryProps('products')} data-ultra-products={ultraHero?"true":undefined} data-signature-products={editorialHero ? "true" : undefined} data-chroma-products={chromaHero ? "true" : undefined} className={`gs-catalog-product-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-7${paginatedProducts.length === 1 ? " gs-catalog-product-grid--single" : ""}`}>
          {editorialHero && <h2 className="gs-signature-products-heading">{currentLang === 'en' ? 'Products' : currentLang === 'ru' ? 'Товары' : 'პროდუქტები'} <span>{processedProducts.length}</span></h2>}
          {paginatedProducts.map(prod => {
            const isWish = wishlist.some(w => w.id === prod.id);
            const isCompared = comparisonList.some(c => c.id === prod.id);
            const catalogSoldOut = getProductAvailableStock(prod) <= 0;
            const fastAdd = fastShopping && catalogueNavigation && catalogueReady && !isClothingOrFootwear(prod) && canFastAddProduct(prod);
            const catalogAction = fastAdd ? fastLabels.add : visualCopy.productButtonText || (catalogSoldOut ? storeText.viewDetails : isClothingOrFootwear(prod) ? storeText.chooseSize : storeText.viewAdd);
            const prodReviews = allReviews[prod.id] || [];
            const avgRating = prodReviews.length > 0 
              ? (prodReviews.reduce((acc, r) => acc + r.rating, 0) / prodReviews.length).toFixed(1) 
              : '—';
            const tagsArray = Array.isArray(prod.tags) ? prod.tags : (prod.tags ? prod.tags.split(',').map(t => t.trim()) : []);

            return (
              <article
                data-visual-editor-target="product.card"
                style={videoElementStyle('product.card')}
                key={prod.id}
                draggable={typeof onProductOrderChange === 'function' && sortBy === 'default'}
                onDragStart={event => { event.dataTransfer.effectAllowed = 'move'; event.dataTransfer.setData('text/plain', String(prod.id)); }}
                onDragOver={event => { if (typeof onProductOrderChange === 'function' && sortBy === 'default') { event.preventDefault(); event.dataTransfer.dropEffect = 'move'; } }}
                onDrop={event => { event.preventDefault(); handleProductReorder(event.dataTransfer.getData('text/plain'), String(prod.id)); }}
                className="gs-catalog-product-card group flex flex-col" data-stock-state={catalogSoldOut ? "sold-out" : "available"}
              >
                
                <div 
                  onClick={(event) => handleOpenProduct(prod, event.currentTarget.closest('article')?.querySelector('.gs-catalog-product-title-action'))}
                  className="gs-catalog-product-media relative flex items-center justify-center overflow-hidden cursor-pointer group/img"
                >
                  {prod.image ? <img data-visual-editor-target="product.image" style={videoElementStyle('product.image')} src={prod.image} alt={prod.name} loading="lazy" decoding="async" draggable={false} className="gs-catalog-product-image w-full h-full object-contain group-hover/img:scale-110 transition-transform duration-700 drop-shadow-xl" /> : <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-amber-400/70"><ImageIcon className="w-10 h-10" /><span className="text-xs font-black tracking-[0.2em]">GEOSTORE</span></div>}
                  
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); toggleWishlist(prod); }}
                    className="gs-catalog-media-toggle gs-catalog-wishlist-toggle absolute top-3 right-3 sm:top-4 sm:right-4 p-2.5 sm:p-3 bg-[#121216]/90 backdrop-blur-md rounded-2xl text-rose-400 border border-amber-500/20 hover:scale-110 transition cursor-pointer z-10 shadow-lg"
                    title={storeText.wishlistTitle}
                    aria-label={`${storeText.wishlistTitle}: ${prod.name}`}
                    aria-pressed={isWish}
                  >
                    <Heart className={`w-4 h-4 ${isWish ? 'fill-rose-500 text-rose-500' : ''}`} />
                  </button>

                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); toggleComparison(prod); }}
                    className={`gs-catalog-media-toggle gs-catalog-comparison-toggle absolute top-14 right-3 sm:top-16 sm:right-4 p-2.5 sm:p-3 backdrop-blur-md rounded-2xl border transition cursor-pointer z-10 shadow-lg ${isCompared ? 'bg-amber-400 text-slate-950 border-amber-400' : 'bg-[#121216]/90 text-amber-400 border-amber-500/20 hover:scale-110'}`}
                    title={storeText.compareTitle}
                    aria-label={`${storeText.compareTitle}: ${prod.name}`}
                    aria-pressed={isCompared}
                  >
                    <Scale className="w-4 h-4" />
                  </button>

                  <div className="gs-catalog-product-badges absolute top-3 left-3 sm:top-4 sm:left-4 flex flex-col gap-1.5 z-10">
                    {!hasCustomProductVariants(prod) && Number(prod.oldPriceGEL) > Number(prod.priceGEL) && (
                      <span className="gs-catalog-sale-badge bg-amber-500/20 text-amber-300 border border-amber-500/40 px-2.5 sm:px-3 py-1 rounded-xl text-[9px] sm:text-[10px] font-black uppercase tracking-wider shadow">{ultraHero&&ultraDiscountPercent(prod.oldPriceGEL,prod.priceGEL)?`−${ultraDiscountPercent(prod.oldPriceGEL,prod.priceGEL)}%`:storeText.discount}</span>
                    )}
                    {tagsArray.slice(0, 2).map((tag, idx) => (
                      <span key={idx} className="gs-catalog-tag-badge bg-amber-500/10 text-amber-400 border border-amber-500/30 px-2.5 sm:px-3 py-1 rounded-xl text-[9px] sm:text-[10px] font-black uppercase tracking-wider shadow">{tag}</span>
                    ))}
                  </div>

                  <div aria-hidden="true" className="gs-catalog-image-overlay absolute inset-0 bg-[#060608]/80 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 text-xs font-black text-amber-300 backdrop-blur-sm">
                    <Eye className="w-4 h-4 text-amber-400" /> {storeText.viewDetails}
                  </div>
                </div>

                <div className="gs-catalog-product-info py-3 sm:py-4 space-y-2.5">
                  <div className="gs-catalog-product-meta flex items-center justify-between">
                    <span className="gs-catalog-vendor text-[10px] text-amber-400/90 font-bold uppercase tracking-wider bg-[#16161a] px-2.5 py-1 rounded-lg border border-amber-500/20">{prod.vendor || 'GEOSTORE'}</span>
                    {prodReviews.length > 0 && <div className="gs-catalog-rating flex items-center gap-1 bg-amber-500/10 px-2 py-1 rounded-lg border border-amber-500/20 text-[10px] font-bold text-amber-300">
                      <Star aria-hidden="true" className="w-3 h-3 fill-amber-400 text-amber-400" /> {avgRating} ({prodReviews.length})
                    </div>}
                  </div>
                  <h3 data-visual-editor-target="product.title" style={videoElementStyle('product.title')} className="gs-catalog-product-title font-black text-white text-xs sm:text-sm leading-snug group-hover:text-amber-300 transition-colors">
                    {catalogueNavigation&&productPath(prod.id)?<a href={productPath(prod.id)} className="gs-catalog-product-title-action" onClick={event=>{if(!shouldHandleCatalogueClick(event))return;event.preventDefault();handleOpenProduct(prod,event.currentTarget);}} aria-label={`${storeText.viewDetails}: ${prod.name}`}>{prod.name}</a>:<button type="button" className="gs-catalog-product-title-action" onClick={event => handleOpenProduct(prod, event.currentTarget)} aria-label={`${storeText.viewDetails}: ${prod.name}`}>{prod.name}</button>}
                  </h3>
                  <div className="gs-catalog-product-price flex items-baseline gap-2.5 pt-0.5">
                    <p className="gs-catalog-current-price text-amber-400 font-black text-base sm:text-lg">{formatPrice(getProductStartingPrice(prod))}</p>
                    {!hasCustomProductVariants(prod) && Number(prod.oldPriceGEL) > Number(prod.priceGEL) && <p className="gs-catalog-old-price text-slate-500 font-bold text-xs line-through">{formatPrice(prod.oldPriceGEL)}</p>}
                  </div>
                  {catalogSoldOut && <span className="gs-catalog-stock-status">{flashLabels.soldOut}</span>}
                </div>

                <button
                  type="button"
                  data-visual-editor-target="product.button"
                  style={videoElementStyle('product.button')}
                  onClick={(event) => fastAdd ? addToCart(prod) : handleOpenProduct(prod, event.currentTarget)}
                  aria-label={`${catalogAction}: ${prod.name}`}
                  className="gs-catalog-product-cta w-full font-black py-3.5 sm:py-4 text-xs transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer active:scale-95 group/btn"
                >
                  <ShoppingBag className="w-4 h-4 text-amber-400 group-hover/btn:text-slate-950 transition-colors" /> {catalogAction}
                </button>
              </article>
            );
          })}
        </div>
        {luxuryShowcase && <aside className="gs-luxury-collection-showcase" aria-label={storeText.fullCollection}>
          <img src={luxuryCollectionImage} alt="" loading="lazy" decoding="async"/>
          <div><h3>{currentLang==='en'?'Featured collection':currentLang==='ru'?'Избранная коллекция':'რჩეული კოლექცია'}</h3><p>{storeText.heroSubtitle}</p><button type="button" onClick={event=>{selectCatalogueCategory('ყველა');event.currentTarget.closest('.geostore-storefront')?.querySelector('#gs-video-collections')?.scrollIntoView({block:'start',behavior:'auto'});}}>{storeText.viewCollection} <span aria-hidden="true">↗</span></button></div>
        </aside>}
        </ProductShowcaseLayout>
      )}

      {processedProducts.length > 0 && totalProductPages > 1 && (
        <div data-ultra-pagination={ultraHero?"true":undefined} data-chroma-pagination={chromaHero ? "true" : undefined} {...sectionGeometryProps('products',{},true)} className="gs-storefront-pagination flex flex-col sm:flex-row items-center justify-between gap-3 mt-7 pt-5 border-t border-amber-500/20">
          <p className="text-[11px] text-slate-400 text-center sm:text-left">
            {paginationLabels.showing} {(safeProductPage - 1) * PRODUCTS_PER_PAGE + 1}–{Math.min(safeProductPage * PRODUCTS_PER_PAGE, processedProducts.length)} {paginationLabels.of} {processedProducts.length} {paginationLabels.products}
          </p>
          <nav aria-label={paginationLabels.aria} className="flex flex-wrap items-center justify-center gap-1.5">
            <button
              type="button"
              onClick={() => handleProductPageChange(safeProductPage - 1)}
              disabled={safeProductPage === 1}
              className="rounded-xl border border-amber-500/25 px-3 py-2.5 text-[11px] font-bold text-slate-200 transition hover:border-amber-400 disabled:opacity-35 disabled:cursor-not-allowed"
            >{paginationLabels.previous}</button>
            {productPaginationItems.map((page, index) => page === '…' ? (
              <span key={`page-gap-${index}`} className="px-1 text-slate-500" aria-hidden="true">…</span>
            ) : (
              <button
                key={page}
                type="button"
                onClick={() => handleProductPageChange(page)}
                aria-current={safeProductPage === page ? 'page' : undefined}
                className={`min-w-9 rounded-xl border px-3 py-2.5 text-[11px] font-black transition ${safeProductPage === page ? 'border-amber-400 bg-amber-400 text-slate-950' : 'border-amber-500/25 text-slate-200 hover:border-amber-400'}`}
              >{page}</button>
            ))}
            <button
              type="button"
              onClick={() => handleProductPageChange(safeProductPage + 1)}
              disabled={safeProductPage === totalProductPages}
              className="rounded-xl border border-amber-500/25 px-3 py-2.5 text-[11px] font-bold text-slate-200 transition hover:border-amber-400 disabled:opacity-35 disabled:cursor-not-allowed"
            >{paginationLabels.next}</button>
          </nav>
        </div>
      )}

      {renderCustomSections('after-products')}
    </>
  };

  return (
    <div data-gs-dom-order="true" data-editorial-fashion={editorialFashion?'true':undefined} data-gs-first-section={sectionOrder[0]} data-signature-commerce={editorialHero ? "true" : undefined} className="geostore-storefront space-y-6 sm:space-y-8 w-full pb-28 animate-in fade-in duration-500 overflow-x-hidden px-2 sm:px-0">
      {campaignPreviewOnly ? sectionGroups.flashSale : <>
        {(!editorialFashion||!sectionOrder.includes('products'))&&canShowNexus({settings:publishedNexusSettings,shoppingMode,route:catalogueRoute,search:searchQuery,selectedCategory,preview:!!visualEditorViewport||campaignPreviewOnly}) && <NexusErrorBoundary><React.Suspense fallback={null}><NexusExperience editorial={editorialFashion} settings={publishedNexusSettings} lang={currentLang} catalogueProducts={catalogueProducts} catalogueReady={catalogueReady} onOpenLinkedProduct={(demoKey,id)=>{const links=normalizeNexusSettings(publishedNexusSettings).links;const actual=resolveNexusProduct(indexNexusPublishedProducts(catalogueProducts,catalogueReady),links?.[demoKey]);if(actual&&actual.id===id&&catalogueNavigation)onCatalogueNavigate?.(actual.path);}}/></React.Suspense></NexusErrorBoundary>}
        {!sectionOrder.includes('hero')&&mobilePerformer}
        {sectionOrder.map(id=><React.Fragment key={id}>{id==='products'&&fashionFeatureAnchor==='products'&&arrivalStrip}{id==='filters'&&fashionFeatureAnchor==='filters'&&arrivalStrip}{editorialFashion&&id===fashionFeatureAnchor&&fashionNexusAvailable && <NexusErrorBoundary><React.Suspense fallback={null}><NexusExperience editorial={editorialFashion} settings={publishedNexusSettings} lang={currentLang} catalogueProducts={catalogueProducts} catalogueReady={catalogueReady} onOpenLinkedProduct={(demoKey,id)=>{const links=normalizeNexusSettings(publishedNexusSettings).links;const actual=resolveNexusProduct(indexNexusPublishedProducts(catalogueProducts,catalogueReady),links?.[demoKey]);if(actual&&actual.id===id&&catalogueNavigation)onCatalogueNavigate?.(actual.path);}}/></React.Suspense></NexusErrorBoundary>}{id===fashionFeatureAnchor&&fashionShopping&&<NexusErrorBoundary><React.Suspense fallback={null}><EditorialSmartShopping products={catalogueProducts} categories={categories} ready={catalogueReady} lang={currentLang} formatPrice={formatPrice} onOpenProduct={handleOpenProduct}/></React.Suspense></NexusErrorBoundary>}{sectionGroups[id]}{id==='hero'&&mobilePerformer}</React.Fragment>)}
      </>}

      {/* 🌟 100% SMOOTH & FIXED PRODUCT DETAIL MODAL */}
      {unavailableRoute&&<div role="alert" className="rounded-xl border border-amber-500/30 p-4 text-sm text-slate-200">
        {currentLang==='en'?'This product is not available.':currentLang==='ru'?'Товар недоступен.':'პროდუქტი ხელმისაწვდომი აღარ არის.'}
        <button type="button" className="ml-3 underline font-bold" onClick={()=>selectCatalogueCategory('ყველა')}>{storeText.fullCollection}</button>
      </div>}
      {selectedProduct && (
        <div data-ultra-detail={ultraHero?'true':undefined} data-chroma-detail={chromaHero ? "true" : undefined} className="gs-product-modal fixed inset-0 z-[9999] flex items-center justify-center p-2 sm:p-6 overflow-y-auto animate-in fade-in duration-300">
          
          <div ref={productDialogRef} role="dialog" aria-modal="true" aria-labelledby="gs-product-name" className={`gs-product-dialog relative w-full max-w-5xl shadow-2xl overflow-hidden flex flex-col my-auto max-h-[92dvh]${purchaseUnavailableReason ? ' gs-product-dialog--purchase-unavailable' : ''}`}>
            
            <div className="gs-product-modal-header flex justify-between items-center px-5 sm:px-6 py-3.5 sm:py-4 shrink-0 z-20">
              <span id="gs-product-dialog-title" className="text-xs font-black text-amber-400 uppercase tracking-widest flex items-center gap-2">
                <Sparkles className="w-4 h-4" /> {storeText.productDetails}
              </span>
              <button
                type="button"
                ref={productCloseButtonRef}
                onClick={closeProductDetails}
                aria-label={storeText.close}
                className="gs-product-modal-close p-2.5 bg-[#1e1e24] hover:bg-rose-500/20 text-slate-200 hover:text-rose-400 rounded-2xl border border-amber-500/30 transition cursor-pointer shadow"
                title={storeText.close}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="gs-product-modal-body p-4 sm:p-7 overflow-y-auto space-y-6 scrollbar-thin pb-28">
              {productCharacter&&<div className="gs-character-product-context"><React.Suspense fallback={null}><CharacterContextCard key={String(selectedProduct.id)} scenario={productCharacter} lang={currentLang}/></React.Suspense></div>}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-start">
                
                <div className="gs-product-gallery space-y-4" aria-label={selectedProduct.name || storeText.productDetails}>
                  <div data-visual-editor-target="product.detail.image" style={videoElementStyle('product.detail.image')} className="gs-product-detail-image gs-product-detail-image-stage flex items-center justify-center h-60 sm:h-80">
                    {detailImageUrl && detailImageUrl !== failedDetailImage ? <img data-visual-editor-target="product.detail.image" style={videoElementStyle('product.detail.image')} src={activeImage || selectedProduct.image} alt={selectedProduct.name || storeText.productDetails} loading="eager" fetchPriority={catalogueNavigation && !visualEditorViewport ? "high" : "auto"} decoding="async" draggable={false} className="gs-product-detail-image__media max-h-full max-w-full object-contain drop-shadow-2xl" onError={()=>setFailedDetailImage(detailImageUrl)} /> : <div role="img" aria-label={selectedProduct.name || storeText.productDetails} className="gs-product-detail-image-fallback flex flex-col items-center justify-center gap-3 text-amber-400/70"><ImageIcon className="w-14 h-14" /><span className="text-sm font-black tracking-[0.2em]">GEOSTORE</span></div>}
                  </div>
                  
                  {productGallery.length > 1 && (
                    <div className="gs-product-gallery-thumbnails flex gap-2.5 sm:gap-3 overflow-x-auto pb-2 scrollbar-none" role="group" aria-label={`${selectedProduct.name || storeText.productDetails} — ${galleryPhotosLabel}`}>
                      {productGallery.map((img, idx) => (
                        <button key={idx} type="button" onClick={() => setActiveImage(img)} aria-label={`${selectedProduct.name || storeText.productDetails} — ${galleryPhotoLabel} ${idx + 1}`} aria-pressed={activeImage === img} className={`gs-product-gallery-thumb w-16 h-16 sm:w-20 sm:h-20 bg-[#060608] rounded-2xl p-2 border-2 transition cursor-pointer shrink-0 shadow ${activeImage === img ? 'border-amber-400 scale-105' : 'border-amber-500/20 hover:border-amber-400/50'}`}>
                          <img src={img} alt={`${selectedProduct.name || storeText.productDetails} ${idx + 1}`} loading="lazy" decoding="async" draggable={false} className="w-full h-full object-contain rounded-xl" />
                        </button>
                      ))}
                    </div>
                  )}
                  {productGallery.length > 1 && (
                    <div className="gs-product-gallery-toolbar flex items-center justify-between gap-3" role="group"
                      aria-label={currentLang === 'en' ? 'Product gallery navigation' : currentLang === 'ru' ? 'Управление галереей товара' : 'პროდუქტის გალერეის მართვა'}>
                      <span className="gs-product-gallery-counter text-xs font-bold" role="status" aria-live="polite">
                        {Math.max(0, activeGalleryIndex) + 1} / {productGallery.length}
                      </span>
                      <div className="flex items-center gap-2">
                        <button type="button" className="gs-product-gallery-step rounded-xl border px-3" aria-label={currentLang === 'en' ? 'Previous product photo' : currentLang === 'ru' ? 'Предыдущее фото товара' : 'წინა ფოტო'}
                          onClick={() => setActiveImage(productGallery[(Math.max(0, activeGalleryIndex) - 1 + productGallery.length) % productGallery.length])}>
                          <span aria-hidden="true">‹</span>
                        </button>
                        <button type="button" className="gs-product-gallery-step rounded-xl border px-3" aria-label={currentLang === 'en' ? 'Next product photo' : currentLang === 'ru' ? 'Следующее фото товара' : 'შემდეგი ფოტო'}
                          onClick={() => setActiveImage(productGallery[(Math.max(0, activeGalleryIndex) + 1) % productGallery.length])}>
                          <span aria-hidden="true">›</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <div className="gs-product-detail-info min-w-0 text-xs w-full">
                  <div className="gs-product-detail-heading space-y-2">
                    <div className="gs-product-detail-meta flex items-center gap-2 flex-wrap">
                      <span className="text-[10px] sm:text-[11px] bg-amber-500/10 text-amber-400 border border-amber-500/30 font-black px-3 py-1.5 rounded-xl uppercase tracking-wider">{categoryLabelByStorageName(categories,selectedProduct.category)}</span>
                      {selectedProduct.sku && <span className="text-[10px] sm:text-[11px] text-slate-400 font-bold bg-[#141418] px-3 py-1.5 rounded-xl border border-amber-500/20">SKU: {selectedProduct.sku}</span>}
                    </div>
                    <h2 data-visual-editor-target="product.detail.title" style={videoElementStyle('product.detail.title')} id="gs-product-name" className="gs-product-detail-title text-lg sm:text-2xl font-black text-white leading-tight pt-1">{selectedProduct.name}</h2>
                    <p className="gs-product-detail-vendor text-slate-400 text-xs">{storeText.vendor} <b className="text-amber-300">{selectedProduct.vendor || 'GEOSTORE'}</b></p>
                  </div>

                  <div data-visual-editor-target="product.detail.price" style={videoElementStyle('product.detail.price')} className="gs-product-price-panel bg-[#141418] p-4 sm:p-5 rounded-3xl border border-amber-500/30 flex items-baseline gap-4 shadow-inner">
                    <span className="text-xl sm:text-3xl font-black text-amber-400">
                      {formatPrice(currentBasePrice + (isGiftWrapped ? 5 : 0) + (hasVipWarranty ? 15 : 0))}
                    </span>
                    {!hasCustomProductVariants(selectedProduct) && Number(selectedProduct.oldPriceGEL) > Number(selectedProduct.priceGEL) && <span className="text-slate-500 font-bold line-through text-sm sm:text-base">{formatPrice(selectedProduct.oldPriceGEL)}</span>}
                  </div>

                  <div data-stock-state={purchaseUnavailableReason ? 'unavailable' : 'available'} className="gs-product-detail-availability flex items-center gap-2.5 text-slate-200 text-xs bg-amber-500/5 p-3.5 rounded-2xl border border-amber-500/20">
                    {purchaseUnavailableReason ? <ShieldAlert aria-hidden="true" className="w-5 h-5 shrink-0"/> : <CheckCircle2 aria-hidden="true" className="w-5 h-5 shrink-0"/>}
                    <span role="status" aria-live="polite">{purchaseUnavailableReason || <>{storeText.inStock} <b>{currentAvailableStock}</b> {storeText.deliveryFit}</>}</span>
                  </div>

                  {(selectedProduct.material || selectedProduct.durability) && (
                    <div className="gs-product-detail-specs bg-[#121216] p-3.5 sm:p-4 rounded-3xl border border-amber-500/20 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs" aria-label={currentLang === 'en' ? 'Product specifications' : currentLang === 'ru' ? 'Характеристики товара' : 'პროდუქტის მახასიათებლები'}>
                      {selectedProduct.material && (
                        <div className="bg-[#08080a] p-3 rounded-2xl border border-amber-500/10">
                          <span className="text-slate-400 block text-[10px]">{storeText.material}</span>
                          <b className="text-white font-bold mt-0.5 block">{selectedProduct.material}</b>
                        </div>
                      )}
                      {selectedProduct.durability && (
                        <div className="bg-[#08080a] p-3 rounded-2xl border border-amber-500/10">
                          <span className="text-slate-400 block text-[10px]">{storeText.durability}</span>
                          <b className="text-amber-400 font-bold mt-0.5 block">{selectedProduct.durability}</b>
                        </div>
                      )}
                    </div>
                  )}

                  {getCustomProductVariants(selectedProduct).length > 0 && (
                    <div data-visual-editor-target="product.detail.variants" style={videoElementStyle('product.detail.variants')} className="gs-custom-variant-selector space-y-3 bg-[#121216] p-4 rounded-3xl border border-amber-500/20">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-slate-200 font-bold">{storeText.variant}</span>
                        <span className="text-amber-300 text-xs font-black">{selectedCustomVariant ? formatPrice(selectedCustomVariant.priceGEL) : ''}</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {getCustomProductVariants(selectedProduct).map(variant => (
                          <button key={variant.id} type="button" disabled={variant.stock <= 0}
                            onClick={() => setSelectedCustomVariantId(variant.id)}
                            aria-pressed={selectedCustomVariantId === variant.id}
                            className={`gs-custom-variant-option flex items-center justify-between gap-3 rounded-xl border px-3 py-3 text-left text-xs transition disabled:opacity-40 disabled:cursor-not-allowed ${selectedCustomVariantId === variant.id ? 'border-amber-400 bg-amber-500/10 text-amber-200' : 'border-amber-500/20 bg-[#08080a] text-slate-300'}`}>
                            <span className="gs-custom-variant-name font-bold">{variant.name}</span>
                            <span className="gs-custom-variant-meta shrink-0 text-right"><b>{formatPrice(variant.priceGEL)}</b><small className="block text-slate-500">{variant.stock > 0 ? `${variant.stock} ც.` : storeText.outOfStock}</small></span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {availableSizesForSelectedColor.length > 0 && (
                    <div data-visual-editor-target="product.detail.variants" style={videoElementStyle('product.detail.variants')} className="gs-size-selector space-y-3 bg-[#121216] p-4 rounded-3xl border border-amber-500/20">
                      <div className="gs-video-size-heading flex justify-between items-center flex-wrap gap-2">
                        <span className="text-slate-300 font-bold">{storeText.sizePrompt} <b className="text-amber-400">{selectedSize}</b></span>
                        <div className="gs-video-size-tools flex items-center gap-2">
                          {!ultraShoeDetail&&<button type="button" onClick={() => setIsSmartSizeModalOpen(true)} className="text-amber-300 bg-amber-500/10 border border-amber-500/30 px-3 py-1.5 rounded-xl font-bold flex items-center gap-1.5 text-[11px] cursor-pointer hover:bg-amber-500/20 transition shadow">
                            <Calculator className="w-3.5 h-3.5 text-amber-400" /> {storeText.smartSize}
                          </button>}
                          <button type="button" onClick={() => setIsSizeGuideOpen(true)} className="text-slate-400 hover:text-white font-bold flex items-center gap-1 text-[11px] underline cursor-pointer">
                            <Ruler className="w-3.5 h-3.5" /> {storeText.sizeGuide}
                          </button>
                        </div>
                      </div>

                      {ultraHero&&<p className="gs-ultra-fit-note">{fitNote||'ზომები ბრენდის მიხედვით განსხვავდება.'}</p>}
                      {smartRecommendedSize && !ultraShoeDetail && (
                        <div className="bg-amber-500/10 border border-amber-500/30 p-2.5 rounded-2xl text-amber-300 text-[11px] font-bold flex items-center gap-2 animate-in fade-in">
                          <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                          <span>{storeText.recommendedSize} <b className="text-white underline">{smartRecommendedSize}</b></span>
                        </div>
                      )}

                      <div className="gs-size-options-grid flex flex-wrap gap-2 w-full">
                        {availableSizesForSelectedColor.map(size => {
                        

  return (
                            <button
                              key={size}
                              type="button"
                              onClick={() => {
                                setSelectedSize(size);
                                if (hasSizeColorInventory(selectedProduct)) {
                                  const availableColors = getAvailableSizeColorColors(selectedProduct, size);
                                  if (!availableColors.includes(selectedColor)) setSelectedColor(availableColors[0] || '');
                                }
                              }}
                              aria-pressed={selectedSize === size}
                              disabled={!getAvailableSizeColorSizes(selectedProduct).includes(size) && hasSizeColorInventory(selectedProduct)}
                              className={`gs-size-option px-3.5 py-2.5 rounded-xl font-black text-xs transition cursor-pointer border disabled:opacity-30 disabled:cursor-not-allowed ${selectedSize === size ? 'bg-amber-400 text-slate-950 border-amber-400 shadow-md scale-105' : 'bg-[#08080a] text-slate-300 border-amber-500/20 hover:text-white'}`}
                            >
                              {size}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {getAvailableProductColors(selectedProduct).length > 0 && (
                    <div data-visual-editor-target="product.detail.variants" style={videoElementStyle('product.detail.variants')} className="gs-color-selector space-y-2.5 bg-[#121216] p-4 rounded-3xl border border-amber-500/20 w-full overflow-hidden">
                      <span className="text-slate-300 font-bold block">{storeText.color} <b className="text-amber-400">{selectedColor}</b></span>
                      <div className="flex flex-wrap gap-2.5 w-full">
                        {getAvailableProductColors(selectedProduct).map(colName => (
                          <button
                            key={colName}
                            type="button"
                            onClick={() => {
                              setSelectedColor(colName);
                              if (hasSizeColorInventory(selectedProduct)) {
                                const availableSizes = getAvailableSizeColorSizes(selectedProduct, colName);
                                if (!availableSizes.includes(selectedSize)) setSelectedSize(availableSizes[0] || '');
                              }
                            }}
                            aria-pressed={selectedColor === colName}
                            disabled={!getAvailableSizeColorColors(selectedProduct).includes(colName) && hasSizeColorInventory(selectedProduct)}
                            className={`gs-color-option flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border transition cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed ${selectedColor === colName ? 'border-amber-400 bg-amber-500/10 text-amber-300 shadow' : 'border-amber-500/20 bg-[#08080a] text-slate-400'}`}
                          >
                            <span
                              className="gs-color-swatch w-3.5 h-3.5 rounded-full border border-black/15"
                              style={{ backgroundColor: ({
                                black: '#171717', 'შავი': '#171717', 'черный': '#171717',
                                white: '#ffffff', 'თეთრი': '#ffffff', 'белый': '#ffffff',
                                red: '#dc2626', 'წითელი': '#dc2626', 'красный': '#dc2626',
                                blue: '#2563eb', 'ლურჯი': '#2563eb', 'синий': '#2563eb',
                                green: '#16a34a', 'მწვანე': '#16a34a', 'зеленый': '#16a34a',
                                gray: '#9ca3af', grey: '#9ca3af', 'ნაცრისფერი': '#9ca3af', 'серый': '#9ca3af',
                                beige: '#d6c2a1', 'ბეჟი': '#d6c2a1', 'бежевый': '#d6c2a1',
                                brown: '#854d0e', 'ყავისფერი': '#854d0e', 'коричневый': '#854d0e',
                                pink: '#ec4899', 'ვარდისფერი': '#ec4899', 'розовый': '#ec4899',
                                purple: '#9333ea', 'იისფერი': '#9333ea', 'фиолетовый': '#9333ea',
                                yellow: '#eab308', 'ყვითელი': '#eab308', 'желтый': '#eab308',
                                orange: '#f97316', 'ნარინჯისფერი': '#f97316', 'оранжевый': '#f97316',
                                navy: '#1e3a8a', 'მუქი ლურჯი': '#1e3a8a', 'темно-синий': '#1e3a8a'
                              })[String(colName).trim().toLowerCase()] || '#b8a58a' }}
                              aria-hidden="true"
                            />
                            {colName}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="gs-product-option-card gs-product-option-card--gift bg-gradient-to-r from-amber-950/20 via-[#121216] to-amber-950/20 p-4 rounded-3xl border border-amber-500/30 space-y-3">
                    <label className="flex items-center justify-between cursor-pointer">
                      <div className="flex items-center gap-3">
                        <div className={`p-2.5 rounded-2xl border ${isGiftWrapped ? 'bg-amber-400 text-slate-950 border-amber-400' : 'bg-[#08080a] text-amber-400 border-amber-500/30'}`}>
                          <Gift className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-bold text-white text-xs">{storeText.giftWrap}</h4>
                          <p className="text-[10px] text-slate-400">{storeText.giftWrapInfo}</p>
                        </div>
                      </div>
                      <input type="checkbox" checked={isGiftWrapped} onChange={() => setIsGiftWrapped(!isGiftWrapped)} aria-label={storeText.giftWrap} className="gs-product-option-checkbox w-4 h-4 accent-amber-400 cursor-pointer" />
                    </label>

                    {isGiftWrapped && (
                      <div className="pt-2 animate-in fade-in">
                        <div className="flex items-center gap-2 text-amber-400 font-bold mb-1.5 text-[11px]">
                          <FileText className="w-3.5 h-3.5" /> {storeText.giftMessage}
                        </div>
                        <textarea
                          rows="2"
                          maxLength={240}
                          placeholder={storeText.giftPlaceholder}
                          aria-label={storeText.giftMessage}
                          value={giftMessage}
                          onChange={(e) => setGiftMessage(e.target.value)}
                          className="w-full bg-[#060608] border border-amber-500/30 rounded-xl p-2.5 text-white outline-none focus:border-amber-400 text-xs resize-none shadow-inner"
                        />
                      </div>
                    )}
                  </div>

                  <label className="gs-product-option-card gs-product-option-card--warranty bg-gradient-to-r from-amber-950/20 via-[#121216] to-amber-950/20 p-4 rounded-3xl border border-amber-500/30 flex items-center justify-between cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className={`p-2.5 rounded-2xl border ${hasVipWarranty ? 'bg-amber-400 text-slate-950 border-amber-400' : 'bg-[#08080a] text-amber-400 border-amber-500/30'}`}>
                        <ShieldAlert className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-xs">{storeText.vipWarranty}</h4>
                        <p className="text-[10px] text-slate-400">{storeText.warrantyInfo}</p>
                      </div>
                    </div>
                    <input type="checkbox" checked={hasVipWarranty} onChange={() => setHasVipWarranty(!hasVipWarranty)} aria-label={storeText.vipWarranty} className="gs-product-option-checkbox w-4 h-4 accent-amber-400 cursor-pointer" />
                  </label>

                  <section aria-label={storeText.description} className="gs-product-description-panel space-y-2 bg-[#101014] p-4 sm:p-5 rounded-3xl border border-amber-500/20 shadow-inner">
                    <span className="gs-product-description-label text-amber-300 font-bold block text-sm">{storeText.description}</span>
                    <p data-visual-editor-target="product.detail.description" style={videoElementStyle('product.detail.description')} className="gs-product-description-copy text-slate-300 leading-relaxed text-xs whitespace-pre-line">{selectedProduct.description || storeText.defaultDescription}</p>
                  </section>



                  <section className="gs-product-reviews space-y-4 pt-4 border-t border-amber-500/20" aria-labelledby="gs-product-reviews-title">
                    <h3 id="gs-product-reviews-title" className="gs-product-reviews-heading text-sm font-black text-white flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-amber-400" /> {storeText.reviews} ({(allReviews[selectedProduct.id] || []).length})
                    </h3>

                    <details className="gs-product-review-entry">
                      <summary className="gs-product-review-entry-toggle cursor-pointer font-bold flex items-center justify-between gap-2 px-3 py-2">
                        <span>{storeText.leaveReview}</span>
                        <ChevronDown className="gs-product-review-entry-chevron w-4 h-4 shrink-0" aria-hidden="true" />
                      </summary>
                      <form onSubmit={(e) => handleAddReview(e, selectedProduct.id)} className="gs-product-review-form bg-[#121216] p-4 rounded-3xl border border-amber-500/20 space-y-3"
                        aria-label={storeText.leaveReview}>
                      <div className="gs-product-review-rating flex gap-2 items-center">
                        <label className="text-slate-400" htmlFor="gs-product-review-rating">{storeText.rating}</label>
                        <select
                          id="gs-product-review-rating"
                          value={newReviewRating} 
                          onChange={e => setNewReviewRating(Number(e.target.value))}
                          className="gs-product-review-rating-select bg-[#060608] text-amber-400 font-bold border border-amber-500/30 rounded-xl p-2 outline-none text-xs"
                        >
                          <option value="5">⭐⭐⭐⭐⭐ (5)</option>
                          <option value="4">⭐⭐⭐⭐ (4)</option>
                          <option value="3">⭐⭐⭐ (3)</option>
                          <option value="2">⭐⭐ (2)</option>
                          <option value="1">⭐ (1)</option>
                        </select>
                      </div>
                      <input 
                        type="text" 
                        placeholder={storeText.yourName}
                        aria-label={storeText.yourName}
                        maxLength={100}
                        value={newReviewAuthor} 
                        onChange={e => setNewReviewAuthor(e.target.value)}
                        required
                        className="gs-product-review-field w-full bg-[#060608] border border-amber-500/20 p-3 rounded-2xl text-white outline-none focus:border-amber-400"
                      />
                      <textarea 
                        placeholder={storeText.reviewPlaceholder}
                        aria-label={storeText.reviewPlaceholder}
                        maxLength={1500}
                        value={newReviewComment} 
                        onChange={e => setNewReviewComment(e.target.value)}
                        required
                        rows="2"
                        className="gs-product-review-field gs-product-review-comment w-full bg-[#060608] border border-amber-500/20 p-3 rounded-2xl text-white outline-none focus:border-amber-400 resize-none"
                      ></textarea>

                      <div className="gs-product-review-upload flex items-center gap-3 bg-[#060608] p-3 rounded-2xl border border-amber-500/20">
                        <label className="flex items-center gap-2 text-xs text-amber-400 font-bold cursor-pointer hover:underline">
                          <ImageIcon className="w-4 h-4" /> {storeText.uploadPhoto}
                          <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={handleReviewImageChange} aria-label={storeText.uploadPhoto} className="gs-product-review-file-input sr-only" />
                        </label>
                        {newReviewImage && <span className="text-emerald-400 text-[10px] font-bold">✅ {storeText.photoSelected}</span>}
                      </div>

                      <button type="submit" className="gs-product-review-submit w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-black py-2.5 rounded-xl text-xs transition cursor-pointer">
                        {storeText.publishReview}
                      </button>
                      </form>
                    </details>

                    <div className="gs-product-review-list space-y-3 pt-2">
                      {(!allReviews[selectedProduct.id] || allReviews[selectedProduct.id].length === 0) ? (
                        <p className="text-slate-500 text-xs text-center py-4">{storeText.noReviews}</p>
                      ) : (
                        allReviews[selectedProduct.id].map(rev => (
                          <div key={rev.id} className="gs-product-review-card bg-[#141418] p-4 rounded-2xl border border-amber-500/15 space-y-2.5 shadow-inner">
                            <div className="gs-product-review-card-header flex justify-between items-center">
                              <b className="gs-product-review-author text-white text-xs">{rev.author}</b>
                              <span className="text-[10px] text-slate-500">{rev.date}</span>
                            </div>
                            <div className="gs-product-review-stars flex items-center gap-1 text-amber-400 text-xs" aria-label={`${rev.rating} / 5`}>
                              {Array.from({ length: rev.rating }).map((_, i) => (
                                <Star key={i} className="w-3 h-3 fill-amber-400" />
                              ))}
                            </div>
                            <p className="gs-product-review-comment-text text-slate-300 text-xs leading-relaxed">{rev.comment}</p>
                            {rev.image && (
                              <div className="mt-2">
                                <img src={rev.image} alt={`${rev.author} — ${storeText.reviews}`} loading="lazy" decoding="async" className="gs-product-review-image w-24 h-24 object-cover rounded-xl border border-amber-500/30 shadow-md" />
                              </div>
                            )}
                          </div>
                        ))
                      )}
                    </div>
                  </section>

                </div>
              </div>
            </div>

            <div data-visual-editor-target="product.detail.purchase" style={videoElementStyle('product.detail.purchase')} className="gs-product-modal-cta gs-product-modal-purchase-bar absolute bottom-0 left-0 right-0 p-3 sm:p-4 z-30">
              {purchaseUnavailableReason && (
                <p id="gs-product-purchase-hint" role="status" className="gs-product-purchase-hint text-xs font-bold mb-2 px-1">
                  {purchaseUnavailableReason}
                </p>
              )}
              <button
                type="button"
                aria-describedby={purchaseUnavailableReason ? 'gs-product-purchase-hint' : undefined}
                disabled={currentAvailableStock <= 0 || (hasCustomProductVariants(selectedProduct) && !selectedCustomVariant) || (hasSizeColorInventory(selectedProduct) && !selectedSizeColorVariant)}
                onClick={() => { 
                  const isCf = isClothingOrFootwear(selectedProduct);

                  const added = addToCart({ 
                    ...selectedProduct, 
                    priceGEL: currentBasePrice + (isGiftWrapped ? 5 : 0) + (hasVipWarranty ? 15 : 0),
                    basePriceGEL: currentBasePrice,
                    name: selectedProduct.name,
                    giftWrap: isGiftWrapped === true,
                    vipWarranty: hasVipWarranty === true,
                    giftMessage: isGiftWrapped ? giftMessage.trim().slice(0, 240) : '',
                    selectedSize: availableSizesForSelectedColor.length > 0 && selectedSize ? selectedSize : null,
                    selectedColor: selectedColor,
                    customVariantId: selectedInventoryVariant?.id || null,
                    customVariantName: selectedInventoryVariant?.name || '',
                    stock: selectedInventoryVariant ? selectedInventoryVariant.stock : selectedProduct.stock
                  }); 
                  if (added !== false) closeProductDetails(); 
                }} 
                className="gs-modal-add-to-cart w-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-black py-4 rounded-2xl text-sm transition-all shadow-xl shadow-amber-500/30 flex items-center justify-center gap-2.5 cursor-pointer active:scale-95 disabled:cursor-not-allowed disabled:opacity-45 disabled:shadow-none"
              >
                <ShoppingBag className="w-4 h-4 shrink-0" />
                <span className="gs-modal-add-label">{storeText.addToCart}{selectedCustomVariant ? ` · ${selectedCustomVariant.name}` : selectedSizeColorVariant ? ` · ${[selectedSize, selectedColor].filter(Boolean).join(' / ')}` : availableSizesForSelectedColor.length > 0 ? ` · ${selectedSize}` : ''}</span>
                <span className="gs-modal-add-price">{formatPrice(currentBasePrice + (isGiftWrapped ? 5 : 0) + (hasVipWarranty ? 15 : 0))}</span>
              </button>
            </div>

          </div>
        </div>
      )}





      {/* 🌟 ჭკვიანი ზომის შერჩევის მოდალი */}
      {isSmartSizeModalOpen && (
        <div data-ultra-size={ultraHero?'true':undefined} data-chroma-size={chromaHero ? "true" : undefined} className="gs-size-modal fixed inset-0 z-[10000] flex items-center justify-center p-4 animate-in fade-in">
          <form onSubmit={handleCalculateSmartSize} className="gs-size-modal-panel p-6 sm:p-7 max-w-md w-full space-y-5 text-xs relative">
            <button type="button" aria-label={storeText.close} onClick={() => setIsSmartSizeModalOpen(false)} className="absolute top-5 right-5 text-slate-400 hover:text-white font-bold text-base cursor-pointer p-1">✕</button>
            
            <div className="flex items-center gap-3.5 border-b border-amber-500/20 pb-4">
              <div className="bg-amber-500/20 p-3 rounded-2xl border border-amber-500/30">
                <Calculator className="w-6 h-6 text-amber-400" />
              </div>
              <div>
                <h3 className="font-black text-sm text-white">{storeText.smartSize}</h3>
                <p className="text-[11px] text-slate-400">{storeText.enterMeasurements}</p>
                {ultraHero&&<p className="gs-ultra-fit-note">{fitNote}</p>}
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label htmlFor="gs-video-size-height" className="text-slate-300 font-bold block mb-1">{storeText.height}</label>
                <input 
                  type="number" id="gs-video-size-height" inputMode="decimal"
                  placeholder={storeText.heightExample} 
                  required
                  value={userHeight}
                  onChange={e => setUserHeight(e.target.value)}
                  className="w-full bg-[#060608] border border-amber-500/30 rounded-xl p-3 text-white outline-none focus:border-amber-400"
                />
              </div>
              <div>
                <label htmlFor="gs-video-size-weight" className="text-slate-300 font-bold block mb-1">{storeText.weight}</label>
                <input 
                  type="number" id="gs-video-size-weight" inputMode="decimal"
                  placeholder={storeText.weightExample} 
                  required
                  value={userWeight}
                  onChange={e => setUserWeight(e.target.value)}
                  className="w-full bg-[#060608] border border-amber-500/30 rounded-xl p-3 text-white outline-none focus:border-amber-400"
                />
              </div>
            </div>

            <button 
              type="submit"
              className="w-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-black py-3.5 rounded-2xl transition-all shadow-lg shadow-amber-500/20 cursor-pointer"
            >
              {storeText.calculateSize}
            </button>
          </form>
        </div>
      )}

      {/* 📏 ზომების გიდის მოდალი */}
      {isSizeGuideOpen && (
        <div data-ultra-size={ultraHero?'true':undefined} data-chroma-size={chromaHero ? "true" : undefined} className="gs-size-modal fixed inset-0 z-[10000] flex items-center justify-center p-4">
          <div className="gs-size-modal-panel p-6 sm:p-7 max-w-md w-full space-y-5 text-xs relative">
            <button type="button" aria-label={storeText.close} onClick={() => setIsSizeGuideOpen(false)} className="absolute top-5 right-5 text-slate-400 hover:text-white font-bold text-base cursor-pointer p-1">✕</button>
            
            <div className="flex items-center gap-3.5 border-b border-amber-500/20 pb-4">
              <div className="bg-amber-500/20 p-3 rounded-2xl border border-amber-500/30">
                <Ruler className="w-6 h-6 text-amber-400" />
              </div>
              <div>
                <h3 className="font-black text-sm text-white">{storeText.sizeChart}</h3>
                <p className="text-[11px] text-slate-400">{ultraShoeDetail?({ka:'ფეხსაცმლის ზომები',en:'Footwear sizes',ru:'Размеры обуви'}[currentLang]||'ფეხსაცმლის ზომები'):storeText.clothingSizes}</p>
              </div>
            </div>

            {ultraHero&&<p className="gs-ultra-fit-note">{fitNote}</p>}
            {ultraShoeDetail?<div className="gs-ultra-shoe-guide"><p>{storeText.sizePrompt}</p><div className="gs-ultra-size-list">{availableSizesForSelectedColor.map(size=><span key={size}>{size}</span>)}</div><p>{({ka:'შეადარე ფეხის სიგრძე მწარმოებლის ზომების ცხრილს. ამ პროდუქტის ზუსტი სანტიმეტრები მითითებული არ არის.',en:'Compare foot length with the manufacturer’s size chart. Exact measurements are not provided in this guide.',ru:'Сравните длину стопы с таблицей производителя. Точные мерки в этом справочнике не указаны.'})[currentLang]}</p></div>:<div className="space-y-4">
              <div>
                <span className="text-amber-400 font-bold block mb-2">👕 {storeText.clothingSizes}:</span>
                <table className="w-full text-center border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-amber-500/20 text-amber-400">
                      <th className="py-2">{storeText.chooseSize}</th>
                      <th className="py-2">{storeText.chest}</th>
                      <th className="py-2">{storeText.waist}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 text-slate-300">
                    <tr><td className="py-1.5 font-bold text-amber-300">S</td><td>88-92</td><td>70-74</td></tr>
                    <tr><td className="py-1.5 font-bold text-amber-300">M</td><td>93-96</td><td>75-79</td></tr>
                    <tr><td className="py-1.5 font-bold text-amber-300">L</td><td>97-102</td><td>80-85</td></tr>
                    <tr><td className="py-1.5 font-bold text-amber-300">XL</td><td>103-108</td><td>86-91</td></tr>
                    <tr><td className="py-1.5 font-bold text-amber-300">XXL</td><td>109-115</td><td>92-98</td></tr>
                  </tbody>
                </table>
              </div>
            </div>}

            <button 
              onClick={() => setIsSizeGuideOpen(false)}
              className="w-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-black py-3.5 rounded-2xl transition-all shadow-lg shadow-amber-500/20 cursor-pointer"
            >
              {storeText.understand}
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
