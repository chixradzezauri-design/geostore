// src/components/Header.jsx - Unified, compact and responsive GEOSTORE navigation
import React, { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import {
  ShoppingBag, Heart, Search, Store, Bot, Menu, X, User, Camera,
  Sparkles, Scale, PackageCheck, Bell, Shirt, Globe, MessageCircle,
  FileText, ShieldCheck, Download, Home, LayoutGrid, Zap, ShoppingCart, Crown, Percent, Headphones
} from 'lucide-react';
import { translations } from '../utils/translations';
import ShoppingModeSwitch from './ShoppingModeSwitch.jsx';
import { chromaStorefrontScope } from '../utils/chromaDesign.js';
import {editorialFashionEnabled} from '../utils/editorialFashion.js';
import { buildStorefrontElementStyle, withStorefrontVideoTokens } from '../utils/storefrontVisualDesign.js';

export function SignatureMobileNav({currentLang='ka',activeTab='store',menuOpen=false,wishlistCount=0,onHome,onCategories,onWishlist,onProfile,onDeals,compactLabels=false,ultraNav=false}) {
  const labels = ({
    ka: ['მთავარი','კატეგორიები','ფავორიტები','პროფილი','მობილური ნავიგაცია'],
    en: ['Home','Categories','Wishlist','Profile','Mobile navigation'],
    ru: ['Главная','Категории','Избранное','Профиль','Мобильная навигация']
  })[currentLang] || ['მთავარი','კატეგორიები','ფავორიტები','პროფილი','მობილური ნავიგაცია'];
  const shortLabels=compactLabels?({
    ka:['მთავარი','კატალოგი','რჩეული','პროფილი'],
    en:['Home','Catalog','Wishlist','Profile'],
    ru:['Главная','Каталог','Избранное','Профиль']
  })[currentLang]||labels:labels;
  const ultraDealsSlot=ultraNav&&typeof onDeals==='function'&&activeTab!=='wishlist';
  return <nav className="gs-signature-mobile-nav" data-ultra-nav={ultraNav?'true':undefined} data-ultra-deals-slot={ultraDealsSlot?'true':undefined} data-chroma-deals={typeof onDeals==='function'?'true':undefined} aria-label={labels[4]}>
    <button type="button" onClick={onHome} aria-current={activeTab==='store'&&!menuOpen?'page':undefined}><Home aria-hidden="true"/><span>{labels[0]}</span></button>
    <button type="button" onClick={onCategories} aria-label={labels[1]} aria-expanded={menuOpen} aria-controls={menuOpen ? "geostore-main-menu" : undefined}><LayoutGrid aria-hidden="true"/><span>{shortLabels[1]}</span></button>
    {typeof onDeals==='function'&&<button type="button" onClick={onDeals}><Zap aria-hidden="true"/><span>{currentLang==='en'?'Deals':currentLang==='ru'?'Акции':'აქციები'}</span></button>}
    {!ultraDealsSlot&&<button type="button" onClick={onWishlist} aria-current={activeTab==='wishlist'?'page':undefined} aria-label={wishlistCount>0?labels[2]+' ('+wishlistCount+')':labels[2]}><Heart aria-hidden="true"/><span>{shortLabels[2]}</span>{wishlistCount>0&&<small aria-hidden="true">{wishlistCount}</small>}</button>}
    <button type="button" onClick={onProfile} aria-current={activeTab==='profile'?'page':undefined}><User aria-hidden="true"/><span>{labels[3]}</span></button>
  </nav>;
}

export default function Header({
  siteSettings,
  visualDesign = siteSettings?.visualDesign,
  visualEditorViewport = null,
  mobileNavBlocked = false,
  chromaDealsAvailable = false,
  shoppingMode = 'legacy',
  onShoppingModeChange,
  setActiveTab,
  activeTab,
  wishlistCount = 0,
  cartCount = 0,
  comparisonCount = 0,
  currentUser,
  adminLoggedIn = false,
  setIsAuthOpen,
  setAuthMode,
  setIsAiAssistantOpen,
  setIsImageSearchOpen,
  setIsComparisonOpen,
  setIsTrackerOpen,
  setIsNotificationsOpen,
  setSupportOpen,
  setIsTermsOpen,
  setIsWarrantyOpen,
  unreadNotificationsCount = 0,
  searchQuery = '',
  setSearchQuery,
  categories = [],
  selectedCategory = 'ყველა',
  setSelectedCategory,
  handleInstallClick,
  currentLang = 'ka',
  setCurrLang
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const editorial = editorialFashionEnabled(visualDesign) && activeTab !== 'admin' && shoppingMode !== 'fast';
  const ultra = visualDesign?.ultra3d2026 === true && activeTab !== 'admin' && !editorial;
  const luxury = !ultra && visualDesign?.luxury3d2026 === true && activeTab !== 'admin' && !editorial;
  const chroma = !luxury && chromaStorefrontScope(visualDesign, activeTab) === 'chroma' && !editorial;
  const signature = (visualDesign?.signature2026 === true || chroma || luxury || ultra || editorial) && activeTab !== 'admin';
  const [searchOpen, setSearchOpen] = useState(false);
  const searchId = useId();
  const headerRef = useRef(null);
  const menuToggleRef = useRef(null);
  const menuOpenerRef = useRef(null);
  const searchInputRef = useRef(null);
  const restoreSearchFocus = useRef(false);
  const t = translations[currentLang] || translations.ka;

  const closeMenu = () => setMenuOpen(false);
  const goTo = (tab) => {
    if (typeof setActiveTab === 'function') setActiveTab(tab);
    closeMenu();
  };
  const openAuth = (mode) => {
    if (typeof setAuthMode === 'function') setAuthMode(mode);
    if (typeof setIsAuthOpen === 'function') setIsAuthOpen(true);
    closeMenu();
  };
  const openProfile = () => currentUser ? goTo('profile') : openAuth('login');
  const runAction = (action) => {
    if (typeof action === 'function') action(true);
    closeMenu();
  };
  const handleLangChange = (lang) => {
    if (typeof setCurrLang === 'function') {
      setCurrLang(lang);
      try { localStorage.setItem('geostore_lang', lang); } catch {}
    }
  };

  useEffect(() => {
    if (!menuOpen) return undefined;
    const handlePointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) closeMenu();
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeMenu();
        // Return keyboard users to the control that opened the navigation.
        const opener=menuOpenerRef.current;
        if(opener?.isConnected && opener.getClientRects().length) opener.focus({preventScroll:true});
        else menuToggleRef.current?.focus({preventScroll:true});
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (signature && searchOpen && activeTab === 'store') searchInputRef.current?.focus();
  }, [signature, searchOpen, activeTab]);

  // Restore after React removes the clear button and commits the empty query.
  useLayoutEffect(() => {
    if (!restoreSearchFocus.current || searchQuery || activeTab !== 'store') return;
    restoreSearchFocus.current = false;
    searchInputRef.current?.focus();
  }, [searchQuery, activeTab, signature, searchOpen]);

  const linkClass = (tab) =>
    `gs-menu-link${activeTab === tab ? ' is-active' : ''}`;
  const mainCategories = (categories || []).filter((category) => !category?.parentId);
  const categoryLabel = currentLang === 'en' ? 'Categories' : currentLang === 'ru' ? 'Категории' : 'კატეგორიები';
  const allCategoriesLabel = currentLang === 'en' ? 'All products' : currentLang === 'ru' ? 'Все товары' : 'ყველა პროდუქტი';
  const mainMenuLabel = currentLang === 'en' ? 'Main menu' : currentLang === 'ru' ? 'Главное меню' : 'მთავარი მენიუ';
  const storeAccountLabel = currentLang === 'en' ? 'Store & account' : currentLang === 'ru' ? 'Магазин и аккаунт' : 'მაღაზია და ანგარიში';
  const storeLabel = currentLang === 'en' ? 'Store' : currentLang === 'ru' ? 'Магазин' : 'მაღაზია';
  const servicesLabel = currentLang === 'en' ? 'Services' : currentLang === 'ru' ? 'Сервисы' : 'სერვისები';
  const adminLabel = currentLang === 'en' ? 'Admin panel' : currentLang === 'ru' ? 'Панель администратора' : 'ადმინისტრირება';
  const installLabel = currentLang === 'en' ? 'Install app' : currentLang === 'ru' ? 'Установить приложение' : 'აპის დაყენება';
  const languageLabel = currentLang === 'en' ? 'Language' : currentLang === 'ru' ? 'Язык' : 'ენა';
  const menuToggleLabel = currentLang === 'en'
    ? (menuOpen ? 'Close main menu' : 'Open main menu')
    : currentLang === 'ru'
      ? (menuOpen ? 'Закрыть главное меню' : 'Открыть главное меню')
      : (menuOpen ? 'მენიუს დახურვა' : 'მთავარი მენიუს გახსნა');
  const mainNavigationLabel = currentLang === 'en'
    ? 'Main navigation'
    : currentLang === 'ru' ? 'Главная навигация' : 'მთავარი ნავიგაცია';
  const categoryName = (category) => typeof category === 'string' ? category : (category?.name || '');
  const visualStyle = targetId => withStorefrontVideoTokens(buildStorefrontElementStyle(visualDesign, targetId, visualEditorViewport), targetId);

  const fastShopping = shoppingMode === 'fast' && activeTab === 'store' && !visualEditorViewport;
  const searchVisible = editorial || chroma || !signature || ultra || searchOpen || Boolean(searchQuery) || fastShopping || Boolean(luxury && visualEditorViewport);
  const searchLabel = currentLang === 'en' ? 'Search products' : currentLang === 'ru' ? 'Поиск товаров' : 'პროდუქტის ძებნა';
  const openSearch = () => {
    closeMenu();
    if (activeTab !== 'store') goTo('store');
    if (searchOpen && activeTab === 'store') { searchInputRef.current?.focus(); return; }
    setSearchOpen(true);
  };

  const ultraLabels = ({ka:['შესვლა','რეგისტრაცია','აქციები','განყოფილებები','შეკვეთის სტატუსი','კონტაქტი','ფოტოთი ძიება'],en:['Sign in','Register','Deals','Departments','Track order','Contact','Photo search'],ru:['Войти','Регистрация','Акции','Разделы','Статус заказа','Контакты','Поиск по фото']})[currentLang] || ['შესვლა','რეგისტრაცია','აქციები','განყოფილებები','შეკვეთის სტატუსი','კონტაქტი','ფოტოთი ძიება'];
  const scrollUltraTarget = selector => {
    const root = headerRef.current?.closest('.gs-visual-preview-frame, .geostore-shell');
    const target = root?.querySelector(selector);
    if (!target?.getClientRects().length) return;
    closeMenu();
    target.scrollIntoView({block:'start',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  };
  const searchRow = (activeTab === 'store' && (
        <div data-visual-editor-target="header.search" style={visualStyle('header.search')} className="gs-header-search-row" data-signature-search-closed={signature && !searchVisible ? 'true' : undefined} id={searchId} role="search">
          <label className="gs-header-search">
            <Search aria-hidden="true" />
            <input
              type="search"
              ref={searchInputRef}
              data-visual-editor-target="header.search.input"
              style={visualStyle('header.search.input')}
              value={searchQuery || ''}
              onChange={(event) => setSearchQuery?.(event.target.value)}
              onKeyDown={(event) => {
                if (event.key !== 'Enter' || event.nativeEvent.isComposing) return;
                const root = headerRef.current?.closest('.gs-visual-preview-frame, .geostore-shell');
                const target = root?.querySelector('#gs-catalog-products');
                if (!target?.getClientRects().length) return;
                event.preventDefault();
                event.currentTarget.blur();
                target.scrollIntoView({block:'start',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
              }}
              onFocus={() => setSearchOpen(true)}
              placeholder={siteSettings?.headerSearchPlaceholder || t.searchPlaceholder || 'მოძებნე პროდუქტი'}
              aria-label={siteSettings?.headerSearchPlaceholder || t.searchPlaceholder || 'მოძებნე პროდუქტი'}
            />
          </label>
          {ultra && <button type="button" className="gs-ultra-search-submit" aria-label={searchLabel} onClick={()=>{if(String(searchQuery||'').trim())scrollUltraTarget('#gs-catalog-products');else searchInputRef.current?.focus();}}><Search aria-hidden="true"/></button>}
          {String(searchQuery || '').length > 0 && (
            <button
              type="button"
              className="gs-header-search-clear"
              onClick={() => { restoreSearchFocus.current = true; setSearchOpen(true); setSearchQuery?.(''); searchInputRef.current?.focus(); }}
              aria-label={currentLang === 'en' ? 'Clear product search' : currentLang === 'ru' ? 'Очистить поиск товаров' : 'პროდუქტის ძებნის გასუფთავება'}
              title={currentLang === 'en' ? 'Clear search' : currentLang === 'ru' ? 'Очистить поиск' : 'ძებნის გასუფთავება'}
            ><X aria-hidden="true" /></button>
          )}
          {signature && !editorial && !chroma && !ultra && !fastShopping && !String(searchQuery || '').length && <button type="button" className="gs-signature-search-dismiss" aria-label={currentLang === 'en' ? 'Close search' : currentLang === 'ru' ? 'Закрыть поиск' : 'ძებნის დახურვა'} onClick={() => { setSearchOpen(false); headerRef.current?.querySelector('.gs-signature-actions button')?.focus(); }} disabled={Boolean(searchQuery)}><X aria-hidden="true" /></button>}
          <button
            type="button"
            data-visual-editor-target="header.search.button" style={visualStyle('header.search.button')} className="gs-header-image-search"
            onClick={() => runAction(setIsImageSearchOpen)}
            aria-label={currentLang === 'en' ? 'Search by photo' : currentLang === 'ru' ? 'Поиск по фото' : 'პროდუქტის ფოტოთი ძიება'}
            title={currentLang === 'en' ? 'Search by photo' : currentLang === 'ru' ? 'Поиск по фото' : 'პროდუქტის ფოტოთი ძიება'}
          >
            <Camera aria-hidden="true" />
          </button>
        </div>
      ));

  return (
    <header ref={headerRef} data-editorial-header={editorial?'true':undefined} data-ultra-header={ultra ? 'true' : undefined} data-luxury-header={luxury ? 'true' : undefined} data-chroma-header={chroma ? 'true' : undefined} data-visual-editor-target="header" style={visualStyle('header')} className={`gs-site-header${signature ? ' gs-signature-header' : ''}${menuOpen ? ' is-menu-open' : ''}`}>
      <div data-visual-editor-target="header.announcement" style={visualStyle('header.announcement')} className="gs-site-announcement">
        <Sparkles aria-hidden="true" />
        <span data-visual-editor-target="header.announcement.text" style={visualStyle('header.announcement.text')}>{siteSettings?.topBarText || t.topBarText}</span>
      </div>

      <div className="gs-site-header-inner">
        <button
          type="button"
          data-visual-editor-target="header.brand" style={visualStyle('header.brand')} className="gs-brand-button"
          onClick={() => goTo('store')}
          aria-label={siteSettings?.storeName || t.storeName}
        >
          <span className="gs-brand-lockup">
            <span data-visual-editor-target="header.logo" style={visualStyle('header.logo')} className="gs-brand-monogram" aria-hidden="true">G</span>
            <span className="gs-brand-wordmark">
              <span data-visual-editor-target="header.storeName" style={visualStyle('header.storeName')} className="gs-brand-name">{siteSettings?.storeName || t.storeName}{chroma && <span className="gs-chroma-brand-mark" aria-hidden="true"/>}</span>
              <span data-visual-editor-target="header.caption" style={visualStyle('header.caption')} className="gs-brand-caption">{ultra?'ONLINE SHOPPING':(siteSettings?.headerCaptionText || 'CURATED FOR YOU')}</span>
            </span>
          </span>
        </button>

        {signature && !ultra && (
          <nav className="gs-signature-category-nav" aria-label={categoryLabel}>
            {(luxury||editorial) && <button type="button" className="gs-luxury-home" aria-pressed={activeTab === 'store' && selectedCategory === 'ყველა'} onClick={() => { setSelectedCategory?.('ყველა'); goTo('store'); }}>{currentLang === 'en' ? 'Home' : currentLang === 'ru' ? 'Главная' : 'მთავარი'}</button>}
            {mainCategories.filter(category => categoryName(category)).slice(0, luxury ? 6 : editorial ? 3 : 4).map((category, index) => {
              const name = categoryName(category);
              return <button key={category?.id || name || index} type="button" aria-pressed={activeTab === 'store' && selectedCategory === name} onClick={() => { setSelectedCategory?.(name); goTo('store'); }}>{name}</button>;
            })}
            {!luxury && !editorial && <button type="button" className="gs-signature-all" aria-pressed={activeTab === 'store' && selectedCategory === 'ყველა'} onClick={() => { setSelectedCategory?.('ყველა'); goTo('store'); }}>{allCategoriesLabel}</button>}
          </nav>
        )}

        {(chroma || ultra) && searchRow}
        <button
          type="button"
          ref={menuToggleRef}
          data-visual-editor-target="header.menu.toggle" style={visualStyle('header.menu.toggle')} className="gs-menu-toggle"
          onClick={event => { menuOpenerRef.current=event.currentTarget; setMenuOpen(open => !open); }}
          aria-label={menuToggleLabel}
          aria-expanded={menuOpen}
          aria-controls="geostore-main-menu"
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        {signature && <div className="gs-signature-actions">
          <button type="button" className={(chroma || ultra) && activeTab === 'store' ? 'gs-chroma-redundant-search' : undefined} aria-label={searchLabel} aria-expanded={activeTab === 'store' && searchVisible} aria-controls={activeTab === 'store' ? searchId : undefined} onClick={openSearch}><Search aria-hidden="true" /></button>
          <button type="button" className="gs-signature-wishlist-action" aria-label={`${t.wishlist || 'ფავორიტები'} (${wishlistCount})`} onClick={() => goTo('wishlist')}><Heart aria-hidden="true" />{(wishlistCount > 0||ultra) && <span aria-hidden="true">{wishlistCount}</span>}</button>
          <button type="button" className={ultra?'gs-ultra-profile-action':undefined} aria-label={t.profile || 'პროფილი'} onClick={openProfile}><User aria-hidden="true" />{ultra&&!currentUser&&<b>{ultraLabels[0]}</b>}</button>
          <button type="button" aria-label={`${t.cart || 'კალათა'} (${cartCount})`} onClick={() => goTo('cart')}>{ultra?<ShoppingCart aria-hidden="true"/>:<ShoppingBag aria-hidden="true" />}{(cartCount > 0||ultra) && <span aria-hidden="true">{cartCount}</span>}</button>
          {ultra&&!currentUser&&<button type="button" className="gs-ultra-register" onClick={()=>openAuth('register')}><Crown aria-hidden="true"/><b>{ultraLabels[1]}</b></button>}
        </div>}
      </div>

      {!chroma && !ultra && searchRow}
      {ultra&&<nav className="gs-ultra-desktop-nav" aria-label={mainNavigationLabel}>
        <button type="button" className="gs-ultra-categories" aria-expanded={menuOpen} aria-controls={menuOpen?'geostore-main-menu':undefined} onClick={event=>{menuOpenerRef.current=event.currentTarget;setMenuOpen(open=>!open);}}><Menu aria-hidden="true"/>{categoryLabel}</button>
        {activeTab==='store'&&chromaDealsAvailable&&<button type="button" onClick={()=>scrollUltraTarget('.gs-flash-sale-section[data-ultra-flash="true"]')}><Percent aria-hidden="true"/>{ultraLabels[2]}</button>}
        {mainCategories.filter(category=>categoryName(category)).slice(0,3).map((category,index)=>{const name=categoryName(category);return <button key={category?.id||name||index} type="button" aria-pressed={activeTab==='store'&&selectedCategory===name} onClick={()=>{setSelectedCategory?.(name);goTo('store');}}><LayoutGrid aria-hidden="true"/>{name}</button>;})}
        {typeof setIsTrackerOpen==='function'&&<button type="button" onClick={()=>runAction(setIsTrackerOpen)}><PackageCheck aria-hidden="true"/>{ultraLabels[4]}</button>}
        {typeof setSupportOpen==='function'&&<button type="button" onClick={()=>runAction(setSupportOpen)}><Headphones aria-hidden="true"/>{ultraLabels[5]}</button>}
      </nav>}

      {activeTab === 'store' && !mobileNavBlocked && !menuOpen && (
        <ShoppingModeSwitch mode={shoppingMode} onChange={onShoppingModeChange} lang={currentLang} />
      )}

      {menuOpen && (
        <nav id="geostore-main-menu" data-visual-editor-target="header.menu" style={visualStyle('header.menu')} className="gs-main-menu" aria-label={mainNavigationLabel}>
          <div data-visual-editor-target="header.menu.heading" style={visualStyle('header.menu.heading')} className="gs-menu-heading">
            <div className="gs-menu-brand">
              <strong>{siteSettings?.storeName || t.storeName || 'GEOSTORE'}</strong>
              <span>{currentUser ? (currentUser.name || currentUser.email || t.profile) : mainMenuLabel}</span>
            </div>
            {currentUser ? (
              <button type="button" data-visual-editor-target="header.menu.link" style={visualStyle('header.menu.link')} className="gs-menu-account" aria-current={activeTab === 'profile' ? 'page' : undefined} onClick={openProfile}>
                <User aria-hidden="true" />
                <span>{t.profile || 'პროფილი'}</span>
              </button>
            ) : (
              <div className="gs-menu-auth">
                <button type="button" data-visual-editor-target="header.menu.link" style={visualStyle('header.menu.link')} className="gs-menu-login" onClick={() => openAuth('login')}>
                  {t.login || 'შესვლა'}
                </button>
                <button type="button" data-visual-editor-target="header.menu.link" style={visualStyle('header.menu.link')} className="gs-menu-register" onClick={() => openAuth('register')}>
                  {t.register || 'რეგისტრაცია'}
                </button>
              </div>
            )}
          </div>


          <section data-visual-editor-target="header.menu.section" style={visualStyle('header.menu.section')} className="gs-menu-section gs-video-menu-primary" aria-label={storeAccountLabel}>
            <p data-visual-editor-target="header.menu.sectionTitle" style={visualStyle('header.menu.sectionTitle')} className="gs-menu-section-title">{storeAccountLabel}</p>
            <button type="button" data-visual-editor-target="header.menu.link" style={visualStyle('header.menu.link')} className={linkClass('store')} aria-current={activeTab === 'store' ? 'page' : undefined} onClick={() => goTo('store')}>
              <Store aria-hidden="true" /><span>{storeLabel}</span>
            </button>
            <button type="button" data-visual-editor-target="header.menu.link" style={visualStyle('header.menu.link')} className={linkClass('cart')} aria-current={activeTab === 'cart' ? 'page' : undefined} onClick={() => goTo('cart')}>
              <ShoppingBag aria-hidden="true" /><span>{t.cart || 'კალათა'}</span>
              <span className="gs-menu-count">{cartCount}</span>
            </button>
            <button type="button" data-visual-editor-target="header.menu.link" style={visualStyle('header.menu.link')} className={linkClass('wishlist')} aria-current={activeTab === 'wishlist' ? 'page' : undefined} onClick={() => goTo('wishlist')}>
              <Heart aria-hidden="true" /><span>{t.wishlist || 'ფავორიტები'}</span>
              <span className="gs-menu-count">{wishlistCount}</span>
            </button>
            {adminLoggedIn && (
              <button type="button" data-visual-editor-target="header.menu.link" style={visualStyle('header.menu.link')} className={linkClass('admin')} aria-current={activeTab === 'admin' ? 'page' : undefined} onClick={() => goTo('admin')}>
                <ShieldCheck aria-hidden="true" /><span>{adminLabel}</span>
              </button>
            )}
          </section>

          <section data-visual-editor-target="header.menu.section" style={visualStyle('header.menu.section')} className="gs-menu-section gs-menu-categories" aria-label={categoryLabel}>
            <p data-visual-editor-target="header.menu.sectionTitle" style={visualStyle('header.menu.sectionTitle')} className="gs-menu-section-title">{categoryLabel}</p>
            <button
              type="button"
              data-visual-editor-target="header.menu.link" style={visualStyle('header.menu.link')} className={'gs-menu-link gs-menu-category-link' + (selectedCategory === 'ყველა' ? ' is-active' : '')}
              aria-pressed={selectedCategory === 'ყველა'}
              onClick={() => {
                if (typeof setSelectedCategory === 'function') setSelectedCategory('ყველა');
                goTo('store');
              }}
            >
              <Store aria-hidden="true" /><span>{allCategoriesLabel}</span>
            </button>
            {mainCategories.map((category, index) => {
              const name = categoryName(category);
              if (!name) return null;
              return (
                <button
                  key={category?.id || name || index}
                  type="button"
                  data-visual-editor-target="header.menu.link" style={visualStyle('header.menu.link')} className={'gs-menu-link gs-menu-category-link' + (selectedCategory === name ? ' is-active' : '')}
                  aria-pressed={selectedCategory === name}
                  onClick={() => {
                    if (typeof setSelectedCategory === 'function') setSelectedCategory(name);
                    goTo('store');
                  }}
                >
                  <span className="gs-menu-category-dot" aria-hidden="true" />
                  <span>{name}</span>
                </button>
              );
            })}
          </section>

          <section data-visual-editor-target="header.menu.section" style={visualStyle('header.menu.section')} className="gs-menu-section gs-video-menu-services" aria-label={servicesLabel}>
            <p data-visual-editor-target="header.menu.sectionTitle" style={visualStyle('header.menu.sectionTitle')} className="gs-menu-section-title">{servicesLabel}</p>
            <button type="button" data-visual-editor-target="header.menu.link" style={visualStyle('header.menu.link')} className="gs-menu-link" onClick={() => runAction(setIsTrackerOpen)}>
              <PackageCheck aria-hidden="true" /><span>{t.orderTracker || 'შეკვეთის მოძებნა'}</span>
            </button>
            <button type="button" data-visual-editor-target="header.menu.link" style={visualStyle('header.menu.link')} className="gs-menu-link" onClick={() => runAction(setIsNotificationsOpen)}>
              <Bell aria-hidden="true" /><span>{t.notifications || 'შეტყობინებები'}</span>
              {unreadNotificationsCount > 0 && <span className="gs-menu-count is-highlight">{unreadNotificationsCount}</span>}
            </button>
            <button type="button" data-visual-editor-target="header.menu.link" style={visualStyle('header.menu.link')} className="gs-menu-link" onClick={() => runAction(setIsComparisonOpen)}>
              <Scale aria-hidden="true" /><span>{t.comparison || 'შედარება'}</span>
              <span className="gs-menu-count">{comparisonCount}</span>
            </button>
            <button type="button" data-visual-editor-target="header.menu.link" style={visualStyle('header.menu.link')} className="gs-menu-link" onClick={() => runAction(setIsAiAssistantOpen)}>
              <Bot aria-hidden="true" /><span>{t.aiAssistant || 'AI ასისტენტი'}</span>
            </button>
            <button type="button" data-visual-editor-target="header.menu.link" style={visualStyle('header.menu.link')} className="gs-menu-link" onClick={() => goTo('wardrobe')}>
              <Shirt aria-hidden="true" /><span>{t.wardrobe || 'ჩემი გარდერობი'}</span>
            </button>
            {typeof setSupportOpen === 'function' && (
              <button type="button" data-visual-editor-target="header.menu.link" style={visualStyle('header.menu.link')} className="gs-menu-link" onClick={() => runAction(setSupportOpen)}>
                <MessageCircle aria-hidden="true" /><span>{t.supportChat || 'კონსულტაცია / ჩათი'}</span>
              </button>
            )}
            {typeof setIsTermsOpen === 'function' && (
              <button type="button" data-visual-editor-target="header.menu.link" style={visualStyle('header.menu.link')} className="gs-menu-link" onClick={() => runAction(setIsTermsOpen)}>
                <FileText aria-hidden="true" /><span>{t.terms || 'წესები და პირობები'}</span>
              </button>
            )}
            {typeof setIsWarrantyOpen === 'function' && (
              <button type="button" data-visual-editor-target="header.menu.link" style={visualStyle('header.menu.link')} className="gs-menu-link" onClick={() => runAction(setIsWarrantyOpen)}>
                <ShieldCheck aria-hidden="true" /><span>{t.warranty || 'საგარანტიო წესები'}</span>
              </button>
            )}
            {typeof handleInstallClick === 'function' && (
              <button type="button" data-visual-editor-target="header.menu.link" style={visualStyle('header.menu.link')} className="gs-menu-link" onClick={() => { handleInstallClick(); closeMenu(); }}>
                <Download aria-hidden="true" /><span>{installLabel}</span>
              </button>
            )}
          </section>

          <div data-visual-editor-target="header.menu.footer" style={visualStyle('header.menu.footer')} className="gs-menu-footer">
            <span><Globe aria-hidden="true" /> {languageLabel}</span>
            <div className="gs-menu-languages">
              {['ka', 'en', 'ru'].map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => handleLangChange(lang)}
                  data-visual-editor-target="header.menu.languageButton" style={visualStyle('header.menu.languageButton')} className={currentLang === lang ? 'is-selected' : ''}
                  aria-pressed={currentLang === lang}
                >
                  {lang === 'ka' ? 'GEO' : lang.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </nav>
      )}
      {signature && !visualEditorViewport && !mobileNavBlocked && <SignatureMobileNav currentLang={currentLang} ultraNav={ultra} compactLabels={chroma || luxury || ultra || editorial} activeTab={activeTab} menuOpen={menuOpen} wishlistCount={wishlistCount}
        onHome={() => { setSelectedCategory?.('ყველა'); goTo('store'); headerRef.current?.scrollIntoView({block:'start',behavior:'instant'}); }}
        onCategories={event => { if(activeTab !== 'store') goTo('store'); menuOpenerRef.current=event.currentTarget; setMenuOpen(open => activeTab !== 'store' || !open); headerRef.current?.scrollIntoView({block:'start',behavior:'instant'}); menuToggleRef.current?.focus({preventScroll:true}); }}
        onDeals={ultra && activeTab==='store' && chromaDealsAvailable ? ()=>scrollUltraTarget('.gs-flash-sale-section[data-ultra-flash="true"]') : (chroma || luxury) && activeTab==='store' && chromaDealsAvailable ? ()=>{const target=document.querySelector(luxury?'.geostore-shell[data-gs-storefront-theme="luxury-3d"] .gs-flash-sale-section[data-luxury-flash="true"]':'.geostore-shell[data-gs-storefront-theme="chroma"] .gs-flash-sale-section[data-chroma-flash="true"]');if(target?.getClientRects().length){closeMenu();target.scrollIntoView({block:'start',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}} : undefined}
        onWishlist={() => goTo('wishlist')} onProfile={openProfile}/>} 
    </header>
  );
}
