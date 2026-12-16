import { FLASH_CAMPAIGN_THEMES, normalizeFlashCampaignBanner, FLASH_TIMER_STYLES, FLASH_PRODUCT_APPEARANCE, FLASH_BANNER_MAX_BYTES, resolveFlashDiscountStyle } from '../utils/flashCampaignThemes.js';
import StorefrontSectionGeometry from './StorefrontSectionGeometry.jsx';
import { FLASH_CAMPAIGN_COPY_PRESETS, applyFlashCampaignCopyPreset } from '../utils/flashCampaignCopy.js';
import StorefrontDesignTemplates from './StorefrontDesignTemplates.jsx';
import Ultra3dStudioControls from './Ultra3dStudioControls.jsx';
import {resetUltraStudioDevice} from '../utils/ultra3dStudio.js';
import { chromaStorefrontScope } from '../utils/chromaDesign.js';
import { storefrontThemeScope } from '../utils/luxury3dDesign.js';
import { normalizeShoppingModeSettings } from '../utils/shoppingMode.js';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronDown, ChevronUp, Monitor, RotateCcw, RotateCw,
  Save, Smartphone, Upload, Palette, Type, Layout, Image as ImageIcon, MousePointer2, Plus, Trash2, Copy
} from 'lucide-react';
import StoreView from './StoreView';
import Header from './Header';
import { SignatureMobileNav } from './Header';
import StorefrontFooter from './StorefrontFooter';
import { supabase } from '../supabaseClient';
import {
  DEFAULT_STOREFRONT_VISUAL_DESIGN,
  normalizeStorefrontVisualDesign,
  getStorefrontSectionOrder, setStorefrontSectionOrder, inheritStorefrontSectionOrder, moveFlashSaleAfterHero,
  buildStorefrontVisualStyle
} from '../utils/storefrontVisualDesign.js';

const ELEMENT_STYLE_LABELS = {
  textColor: 'ტექსტის ფერი',
  backgroundColor: 'ფონის ფერი',
  borderColor: 'ჩარჩოს ფერი',
  borderWidth: 'ჩარჩოს სისქე',
  borderRadius: 'კუთხეების მომრგვალება',
  fontSize: 'ტექსტის ზომა',
  fontWeight: 'ტექსტის სისქე',
  fontFamily: 'შრიფტი',
  lineHeight: 'სტრიქონების დაშორება',
  letterSpacing: 'ასოების დაშორება',
  textTransform: 'ასოების ფორმატი',
  textAlign: 'ტექსტის განლაგება',
  padding: 'შიდა დაშორება',
  paddingX: 'ჰორიზონტალური შიდა დაშორება',
  paddingY: 'ვერტიკალური შიდა დაშორება',
  marginTop: 'ზედა გარე დაშორება',
  marginBottom: 'ქვედა გარე დაშორება',
  textDecoration: 'ტექსტის ხაზგასმა',
  fontStyle: 'შრიფტის დახრა',
  objectFit: 'სურათის ჩასმის რეჟიმი',
  objectPositionX: 'სურათის ჰორიზონტალური პოზიცია',
  objectPositionY: 'სურათის ვერტიკალური პოზიცია',
  maxWidth: 'მაქსიმალური სიგანე',
  minWidth: 'მინიმალური სიგანე',
  width: 'სიგანე',
  minHeight: 'მინიმალური სიმაღლე',
  opacity: 'გამჭვირვალობა',
  boxShadow: 'ჩრდილი'
};

const NOOP = () => {};
const VISUAL_EDITOR_TARGETS = {
  'hero': { label: 'მთავარი Hero ბლოკი', help: 'მთავარი ბლოკის ზომა, ფოტო და განლაგება მარცხენა პარამეტრებში შეცვალეთ.' },
  'hero.image': { label: 'Hero ფოტო', group: 'hero', key: 'imageUrl', help: 'შეცვალეთ ფოტოს URL ან ატვირთეთ ახალი ფოტო მარცხენა პანელში.' },
  'hero.title': { label: 'Hero სათაური', settingKey: 'heroTitle', help: 'სათაური პირდაპირ აქედან შეცვალეთ.' },
  'hero.description': { label: 'Hero აღწერა', settingKey: 'heroSubtitle', multiline: true, help: 'აღწერა პირდაპირ აქედან შეცვალეთ.' },
  'hero.button': { label: 'Hero ღილაკი', group: 'copy', key: 'heroButton', help: 'ღილაკის ტექსტი პირდაპირ აქედან შეცვალეთ.' },
  'banner': { label: 'სარეკლამო ბანერები', help: 'ბანერის ფოტო, სათაური და ბმული მართეთ ადმინისტრაციის „ბანერები“ განყოფილებაში.' },
  'banner.card': { label: 'ბანერის ბარათი', help: 'ბანერის შინაარსი და ბმული მართეთ „ბანერები“ განყოფილებაში.' },
  'banner.image': { label: 'ბანერის ფოტო', help: 'ფოტოს წყარო იცვლება ბანერების მართვაში; აქ შეცვალეთ მისი ჩასმა, ზომა და პოზიცია.' },
  'banner.title': { label: 'ბანერის სათაური', help: 'ბანერის ტექსტი მართეთ ადმინისტრაციის „ბანერები“ განყოფილებაში.' },
  'banner.description': { label: 'ბანერის აღწერა', help: 'ბანერის აღწერა მართეთ ბანერების განყოფილებაში; აქ შეცვალეთ ტექსტის სტილი.' },
  'banner.button': { label: 'ბანერის მოწოდების ტექსტი', help: 'ღილაკის ტექსტი საერთო ბანერის წარწერებში იცვლება; აქ შეცვალეთ მისი ვიზუალი.' },
  'flashSale': { label: 'Flash Sale ბლოკი', help: 'ბლოკის ფერები და განლაგება შეცვალეთ ფერებისა და ზომების პარამეტრებში.' },
  'flashSale.title': { label: 'Flash Sale სათაური', group: 'copy', key: 'flashSaleTitle', help: 'სათაური პირდაპირ აქედან შეცვალეთ.' },
  'flashSale.badge': { label: 'Flash Sale Badge', group: 'copy', key: 'flashSaleBadge', help: 'პატარა წარწერა პირდაპირ აქედან შეცვალეთ.' },
  'flashSale.description': { label: 'Flash Sale აღწერა', group: 'copy', key: 'flashSaleSubtitle', help: 'აღწერა პირდაპირ აქედან შეცვალეთ.' },
  'flashSale.card': { label: 'აქციის პროდუქტის ბარათი', help: 'ფონი, ჩარჩო, ზომა და დაშორება.' },
  'flashSale.image': { label: 'აქციის პროდუქტის ფოტო', help: 'ფოტოს ჩასმა, პოზიცია და ზომა. ფოტოს წყარო პროდუქტებში იმართება.' },
  'flashSale.timer': { label: 'უკუთვლის ბარათები', help: 'ტაიმერის ფონი, ციფრების ფერი, ჩარჩო და ზომა.' },
  'flashSale.discount': { label: 'ფასდაკლების ნიშანი', help: 'ფასდაკლების წარწერის ვიზუალი; პროცენტი ავტომატურად ითვლება.' },
  'flashSale.button': { label: 'აქციის კალათის ღილაკი', help: 'ღილაკის ფერები, ზომა, ჩარჩო და ფორმა. ყიდვის ფუნქცია უცვლელია.' },
  'categories': { label: 'კატეგორიების ბლოკი', help: 'კატეგორიების ფოტოები და დასახელებები მართეთ კატეგორიების განყოფილებაში.' },
  'categories.title': { label: 'კატეგორიების სათაური', group: 'copy', key: 'categoriesTitle', help: 'სათაური პირდაპირ აქედან შეცვალეთ.' },
  'categories.description': { label: 'კატეგორიების აღწერა', group: 'copy', key: 'categoriesSubtitle', help: 'აღწერა პირდაპირ აქედან შეცვალეთ.' },
  'category.card': { label: 'კატეგორიის ბარათი', help: 'შეცვალეთ კატეგორიის ბარათის ფონი, ჩარჩო, ზომა, მომრგვალება და ჩრდილი.' },
  'category.title': { label: 'კატეგორიის სათაური', help: 'შეცვალეთ კატეგორიის სახელის ფერი, ზომა, სისქე და განლაგება.' },
  'category.description': { label: 'კატეგორიის ქვეტექსტი', help: 'შეცვალეთ კატეგორიის დამხმარე ტექსტის სტილი.' },
  'filters': { label: 'ფილტრები და დალაგება', help: 'ფილტრების ფერები და განლაგება შეცვალეთ დიზაინის პარამეტრებში.' },
  'filters.priceLabel': { label: 'ფასის ფილტრის წარწერა', help: 'შეცვალეთ ფასის ფილტრის ტექსტის ფერი და ტიპოგრაფია.' },
  'filters.input': { label: 'ფასის ველები', help: 'შეცვალეთ ფასის ველების ფონი, ტექსტი, ჩარჩო და მომრგვალება.' },
  'filters.clearButton': { label: 'ფილტრის გასუფთავების ღილაკი', help: 'შეცვალეთ გასუფთავების ღილაკის ფერი და ფორმა.' },
  'filters.sortLabel': { label: 'დალაგების წარწერა', help: 'შეცვალეთ დალაგების წარწერის სტილი.' },
  'filters.sortSelect': { label: 'დალაგების ჩამონათვალი', help: 'შეცვალეთ ჩამოსაშლელი სიის ფონი, ტექსტი და ჩარჩო.' },
  'product.card': { label: 'პროდუქტის ბარათი', help: 'პროდუქტის მონაცემები მართეთ პროდუქტების განყოფილებაში; აქ ცვლით ბარათის ვიზუალს.' },
  'product.image': { label: 'კატალოგის პროდუქტის ფოტო', help: 'ფოტოს შეცვლა ხდება პროდუქტების მართვის განყოფილებაში; აქ ცვლით ფოტოს ზომას, ჩასმის რეჟიმსა და პოზიციას.' },
  'product.title': { label: 'პროდუქტის დასახელება', help: 'პროდუქტის დასახელება შეცვალეთ პროდუქტების მართვის განყოფილებაში.' },
  'product.button': { label: 'პროდუქტის ღილაკი', group: 'copy', key: 'productButtonText', help: 'ღილაკის ტექსტი პირდაპირ აქედან შეცვალეთ.' },
  'product.detail.image': { label: 'პროდუქტის დეტალური ფოტო', help: 'პროდუქტის ფოტო და გალერეა შეცვალეთ პროდუქტების მართვის განყოფილებაში; აქ ცვლით ვიზუალურ სტილს.' },
  'product.detail.title': { label: 'პროდუქტის დეტალური სათაური', help: 'პროდუქტის დასახელება შეცვალეთ პროდუქტების მართვის განყოფილებაში; აქ ცვლით სათაურის სტილს.' },
  'product.detail.price': { label: 'პროდუქტის დეტალური ფასი', help: 'ფასის მნიშვნელობა მოდის პროდუქტის მონაცემებიდან; აქ იცვლება ფასის ვიზუალური სტილი.' },
  'product.detail.description': { label: 'პროდუქტის დეტალური აღწერა', help: 'აღწერის ტექსტი შეცვალეთ პროდუქტების მართვის განყოფილებაში; აქ ცვლით მის ვიზუალურ სტილს.' },
  'product.detail.variants': { label: 'ზომები და ვარიანტები', help: 'ზომები, ფერები და მარაგი უცვლელად იმართება პროდუქტის პარამეტრებში; აქ იცვლება ბლოკის დიზაინი.' },
  'product.detail.purchase': { label: 'დეტალური კალათის ღილაკი', help: 'კალათაში დამატების ფუნქცია უცვლელია; აქ იცვლება მხოლოდ ღილაკის ვიზუალი.' },
  'header': { label: 'საიტის Header', help: 'შეცვალეთ ზედა ნაწილის საერთო ფონი, ფერები, ზომა და დაშორებები.' },
  'header.announcement': { label: 'ზედა საინფორმაციო ზოლი', help: 'შეცვალეთ ზედა ზოლის ფონი, ტექსტის ფერი, ზომა და დაშორებები.' },
  'header.announcement.text': { label: 'ზედა ზოლის ტექსტი', settingKey: 'topBarText', help: 'ტექსტი და მისი ვიზუალური სტილი აქედან შეცვალეთ.' },
  'header.brand': { label: 'ლოგოს ბლოკი', help: 'შეცვალეთ ლოგოს ბლოკის ზომა, ფონი, ჩარჩო და დაშორებები.' },
  'header.logo': { label: 'ლოგოს ნიშანი', help: 'შეცვალეთ ლოგოს ნიშნის ფერი, ზომა, ფონი და მომრგვალება.' },
  'header.storeName': { label: 'მაღაზიის სახელი', settingKey: 'storeName', help: 'მაღაზიის სახელი და მისი ტიპოგრაფია აქედან შეცვალეთ.' },
  'header.caption': { label: 'ლოგოს ქვედა წარწერა', settingKey: 'headerCaptionText', help: 'შეცვალეთ ლოგოს ქვედა ტექსტი. ცარიელი ველი აბრუნებს ნაგულისხმევ წარწერას.' },
  'header.menu.toggle': { label: 'მენიუს ღილაკი', help: 'შეცვალეთ მენიუს ღილაკის ფერი, ზომა და ფორმა.' },
  'header.search': { label: 'საძიებო ზოლი', help: 'შეცვალეთ საძიებო ზოლის ფონი, ზომა და განლაგება.' },
  'header.search.input': { label: 'ძიების ველი', settingKey: 'headerSearchPlaceholder', help: 'შეცვალეთ საძიებო ველის placeholder ყველა ენაზე; გასუფთავება აბრუნებს თარგმნილ ნაგულისხმევ ტექსტს.' },
  'header.search.button': { label: 'ფოტოთი ძიების ღილაკი', help: 'შეცვალეთ ფოტოთი ძიების ღილაკის ფერი და ფორმა.' },
  'header.menu': { label: 'სანავიგაციო მენიუ', help: 'შეცვალეთ მენიუს საერთო ფონი, ზომა, ჩარჩო და ჩრდილი.' },
  'header.menu.heading': { label: 'მენიუს ზედა ნაწილი', help: 'შეცვალეთ მენიუს ზედა ნაწილის ფერები და დაშორებები.' },
  'header.menu.section': { label: 'მენიუს სექცია', help: 'შეცვალეთ მენიუს სექციის საერთო სტილი.' },
  'header.menu.sectionTitle': { label: 'მენიუს სექციის სათაური', help: 'შეცვალეთ სექციის სათაურის ფერი და ტიპოგრაფია.' },
  'header.menu.link': { label: 'მენიუს ბმული და ღილაკი', help: 'შეცვალეთ მენიუს ბმულების ფერი, ფონი და ფორმა.' },
  'header.menu.footer': { label: 'მენიუს ქვედა ნაწილი', help: 'შეცვალეთ ენის არჩევის ბლოკის სტილი.' },
  'header.menu.languageButton': { label: 'ენის ღილაკი', help: 'შეცვალეთ ენის ღილაკის ფერი და ფორმა.' },
  'footer': { label: 'საიტის Footer', help: 'შეცვალეთ ქვედა ნაწილის ფონი, ზომა, ჩარჩო და დაშორებები.' },
  'footer.links': { label: 'Footer ბმულების ზოლი', help: 'შეცვალეთ ბმულების ზოლის განლაგება და საერთო ფერები.' },
  'footer.termsLink': { label: 'Footer — წესები და პირობები', settingKey: 'footerTermsText', help: 'შეცვალეთ ბმულის ტექსტი; ცარიელი ველი აბრუნებს ენის შესაბამის თარგმანს.' },
  'footer.privacyLink': { label: 'Footer — კონფიდენციალურობა', settingKey: 'footerPrivacyText', help: 'შეცვალეთ ბმულის ტექსტი; ცარიელი ველი აბრუნებს ენის შესაბამის თარგმანს.' },
  'footer.warrantyLink': { label: 'Footer — გარანტია', settingKey: 'footerWarrantyText', help: 'შეცვალეთ ბმულის ტექსტი; ცარიელი ველი აბრუნებს ენის შესაბამის თარგმანს.' },
  'footer.copyright': { label: 'საავტორო წარწერა', settingKey: 'footerCopyrightText', help: 'შეცვალეთ Footer-ის საავტორო ტექსტი. ცარიელი ველი აბრუნებს ნაგულისხმევ ტექსტს.' }
};
const VISUAL_EDITOR_TREE = [
  {
    id: 'header',
    label: 'Header — ზედა ნაწილი',
    targets: Object.entries(VISUAL_EDITOR_TARGETS).filter(([id]) => id === 'header' || id.startsWith('header.'))
  },
  {
    id: 'store',
    label: 'მთავარი გვერდი და კატალოგი',
    targets: Object.entries(VISUAL_EDITOR_TARGETS).filter(([id]) => !id.startsWith('header.') && id !== 'header' && !id.startsWith('footer.') && id !== 'footer')
  },
  {
    id: 'footer',
    label: 'Footer — ქვედა ნაწილი',
    targets: Object.entries(VISUAL_EDITOR_TARGETS).filter(([id]) => id === 'footer' || id.startsWith('footer.'))
  }
];

const SECTION_LABELS = {
  hero: 'მთავარი ბლოკი (Hero)',
  banners: 'სარეკლამო ბანერები',
  flashSale: 'Flash Sale',
  categories: 'კატეგორიები',
  filters: 'ფილტრები და დალაგება',
  products: 'პროდუქტების კატალოგი'
};
const THEME_PRESETS = {
  luxury: {
    canvas: '#f7f4ef', surface: '#fffdfa', surfaceSoft: '#f0ebe4',
    ink: '#29241f', muted: '#776b60', line: '#e6ddd3',
    accent: '#92785f', accentDark: '#302a24',
    buttonBackground: '#29241f', buttonText: '#ffffff', heroText: '#25201c'
  },
  dark: {
    canvas: '#171411', surface: '#24201c', surfaceSoft: '#302a24',
    ink: '#f7f1e9', muted: '#c2b5a7', line: '#4a4037',
    accent: '#d4a373', accentDark: '#241d17',
    buttonBackground: '#d4a373', buttonText: '#1d1712', heroText: '#ffffff'
  },
  clean: {
    canvas: '#ffffff', surface: '#f7f7f7', surfaceSoft: '#eeeeee',
    ink: '#171717', muted: '#666666', line: '#dddddd',
    accent: '#2563eb', accentDark: '#1d4ed8',
    buttonBackground: '#171717', buttonText: '#ffffff', heroText: '#171717'
  }
};

// Advisory WCAG contrast for solid color pairs only; never alters draft values.
function studioContrastRatio(foreground, background) {
  const luminance = hex => {
    if (typeof hex !== 'string' || !/^#[0-9a-f]{6}$/i.test(hex)) return null;
    const channels = [1, 3, 5].map(index => {
      const channel = parseInt(hex.slice(index,index+2),16)/255;
      return channel <= 0.04045 ? channel/12.92 : ((channel+0.055)/1.055)**2.4;
    });
    return 0.2126*channels[0]+0.7152*channels[1]+0.0722*channels[2];
  };
  const first=luminance(foreground), second=luminance(background);
  if(first===null || second===null) return null;
  return (Math.max(first,second)+0.05)/(Math.min(first,second)+0.05);
}

function StudioTextCount({value,limit}) {
  return <span aria-hidden="true" className="gs-studio-text-count">{String(value ?? '').length} / {limit}</span>;
}

// Image preview is read-only and never commits or uploads a file.
function StudioImagePreview({source,label,positionX=50,positionY=50,fit='cover',overlay=null}) {
  const [result,setResult]=useState(null);
  const current=result?.source===source?result:null;
  return <div className="gs-studio-photo-card space-y-2" aria-label={label}>
    <div className="gs-studio-photo-frame" style={{position:'relative',aspectRatio:'16 / 9',borderRadius:10,background:'#e4ebee',overflow:'hidden'}}>
      {source && <img src={source} alt={label} referrerPolicy="no-referrer" loading="lazy"
        style={{display:current?.failed?'none':'block',width:'100%',height:'100%',objectFit:fit,objectPosition:positionX+'% '+positionY+'%'}}
        onLoad={event=>setResult({source,width:event.currentTarget.naturalWidth,height:event.currentTarget.naturalHeight})}
        onError={()=>setResult({source,failed:true})}/>}
      {source && !current?.failed && overlay!==null && <div aria-hidden="true" style={{position:'absolute',inset:0,background:'white',opacity:overlay/100,pointerEvents:'none'}}/>}
      {(!source||current?.failed) && <div style={{position:'absolute',inset:0,display:'grid',placeContent:'center',justifyItems:'center',padding:12,color:'#394e5e',textAlign:'center'}}><ImageIcon aria-hidden="true" className="h-7 w-7"/><span className="text-xs">{source?'ფოტო ვერ ჩაიტვირთა':'საკუთარი ფოტო არ არის არჩეული'}</span></div>}
    </div>
    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
      <span>{source?(source.startsWith('data:')?'მოწყობილობიდან არჩეული ფოტო':'ფოტოს ბმული'):'ნაგულისხმევი დიზაინი'}</span>
      {current?.width>0 && <span className="tabular-nums">{current.width} × {current.height} px</span>}
      {current?.failed && <span role="status">შეამოწმეთ ფოტო ან ბმული.</span>}
    </div>
  </div>;
}

function StudioHeroUrlField({source,disabled,onApply}) {
  const external=source.startsWith('data:')?'':source;
  const [entry,setEntry]=useState(external);
  const [error,setError]=useState('');
  useEffect(()=>{setEntry(external);setError('');},[source,external]);
  const apply=()=>{
    if(disabled)return;
    const raw=entry.trim();
    try{
      const url=new URL(raw);
      if(!['http:','https:'].includes(url.protocol)||raw.length>2048)throw new Error('invalid');
      onApply(url.href);setError('');
    }catch{setError('შეიყვანეთ სრული HTTP ან HTTPS ბმული. არსებული ფოტო უცვლელია.');}
  };
  return <div className="gs-studio-photo-url space-y-2">
    <label className="block text-xs font-semibold text-slate-300">Hero ფოტოს HTTP/HTTPS ბმული
      <input type="text" inputMode="url" maxLength={2048} value={entry} disabled={disabled}
        onChange={event=>{setEntry(event.target.value);setError('');}}
        onKeyDown={event=>{if(event.key==='Enter'){event.preventDefault();apply();}}}
        placeholder="https://…" className="w-full min-w-0 rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-white"/>
    </label>
    <button type="button" disabled={disabled||!entry.trim()||entry.trim()===external} onClick={apply} className="min-h-11 w-full rounded-lg border border-slate-600 px-3 py-2 text-xs font-bold text-slate-200 disabled:opacity-40">ბმულის გამოყენება</button>
    {error&&<p role="alert" className="text-xs text-rose-300">{error}</p>}
    {entry.trim()!==external&&!error&&<p className="text-xs text-slate-400">ბმულის შესაცვლელად დააჭირეთ გამოყენებას.</p>}
  </div>;
}

// Pure illustrations: no product, discount, timer or inventory data.
function StudioFlashSample({kind,variant}) {
  return <span aria-hidden="true" className="gs-flash-style-sample" data-sample-kind={kind} data-sample-variant={variant}>
    {kind==='flashCardStyle' ? <span className="gs-flash-sample-product"><i/><b/><i/></span>
      : kind==='flashDiscountStyle' ? <span className="gs-flash-sample-sticker">%</span>
      : kind==='flashButtonStyle' ? <span className="gs-flash-sample-button">ღილაკი</span>
      : <span className="gs-flash-sample-timer">08 : 42 : 19</span>}
  </span>;
}
function StudioFlashOverview({design,viewport,onJump}) {
  const selectedTheme=FLASH_CAMPAIGN_THEMES.find(theme=>theme.id===(design.flashCampaignTheme||'inherit'))||FLASH_CAMPAIGN_THEMES[0];
  const theme=selectedTheme.id==='inherit'?{background:design.theme.surface,ink:design.theme.ink,accent:design.theme.accent}:selectedTheme;
  const sticker=resolveFlashDiscountStyle(design,viewport);
  const timer=FLASH_TIMER_STYLES.find(item=>item.id===(design.flashTimerStyle||'inherit'))||FLASH_TIMER_STYLES[0];
  return <div className="gs-flash-overview space-y-2">
    <div className="gs-flash-overview-art" style={{backgroundColor:theme.background,color:theme.ink,borderColor:theme.accent,'--gs-flash-sample-accent':theme.accent}}>
      <div className="gs-flash-overview-copy">
        <small>FLASH SALE · დიზაინის ნიმუში</small>
        <strong>{design.copy.flashSaleTitle||'Flash Sale'}</strong>
        <span>{design.copy.flashSaleBadge||'აქცია'}</span>
        <StudioFlashSample kind="timer" variant={timer.id}/>
      </div>
      <div className="gs-flash-overview-product">
        <StudioFlashSample kind="flashCardStyle" variant={design.flashCardStyle||'inherit'}/>
        <StudioFlashSample kind="flashDiscountStyle" variant={sticker}/>
        <StudioFlashSample kind="flashButtonStyle" variant={design.flashButtonStyle||'inherit'}/>
      </div>
    </div>
    <p className="text-xs text-slate-400">{selectedTheme.label} · {timer.label} · {STUDIO_DEVICE_NAMES[viewport]}. სქემატური ნიმუშია; არ შეიცავს რეალურ ფასს, ვადას ან მარაგს.</p>
    <nav className="gs-flash-jumps" aria-label="აქციის დიზაინის სწრაფი გადასვლები">
      {[['copy','ტექსტები'],['theme','თემები'],['banner','ბანერი'],['timer','ტაიმერი'],['product','ბარათები'],['elements','ელემენტები']].map(([id,label])=><button key={id} type="button" onClick={event=>onJump(event,id)}>{label}</button>)}
    </nav>
  </div>;
}
function ColorControl({ label, value, onChange }) {
  return (
    <label className="gs-visual-color-control flex items-center justify-between gap-3 rounded-xl border border-slate-700 bg-slate-950/70 px-3 py-2.5">
      <span className="min-w-0 text-xs font-semibold text-slate-200">{label}</span>
      <span className="flex shrink-0 items-center gap-2">
        <code className="text-[10px] text-slate-500">{value}</code>
        <input type="color" value={value} onChange={event => onChange(event.target.value)} aria-label={label} className="h-9 w-11 cursor-pointer rounded-lg border border-slate-600 bg-transparent p-1" />
      </span>
    </label>
  );
}

function RangeControl({ label, value, min, max, step = 1, unit = '', onChange }) {
  return (
    <label className="gs-studio-range-control block space-y-2 rounded-xl border border-slate-700 bg-slate-950/60 p-3">
      <span className="flex items-center justify-between gap-3 text-xs font-semibold text-slate-200">
        <span>{label}</span>
        <strong className="text-emerald-300 tabular-nums">{value}{unit}</strong>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} aria-label={label} aria-valuetext={String(value)+unit} onChange={event => onChange(Number(event.target.value))} className="w-full accent-emerald-400" />
      <span className="gs-studio-range-bounds" aria-hidden="true"><span>{min}{unit}</span><span>{max}{unit}</span></span>
    </label>
  );
}

const flattenStorefrontSnapshot = (value, prefix = '', output = {}) => {
  if (Array.isArray(value)) {
    if (!value.length) output[prefix || 'root'] = '[]';
    value.forEach((item, index) => flattenStorefrontSnapshot(item, prefix ? prefix + '[' + index + ']' : '[' + index + ']', output));
    return output;
  }
  if (value && typeof value === 'object') {
    const entries = Object.entries(value).sort(([left], [right]) => left.localeCompare(right));
    if (!entries.length) output[prefix || 'root'] = '{}';
    entries.forEach(([key, item]) => flattenStorefrontSnapshot(item, prefix ? prefix + '.' + key : key, output));
    return output;
  }
  output[prefix || 'root'] = value === undefined ? '(არ არის)' : value === null ? 'null' : String(value);
  return output;
};

const compareStorefrontSnapshots = (publishedSnapshot, currentDraftSnapshot) => {
  const published = flattenStorefrontSnapshot(publishedSnapshot);
  const current = flattenStorefrontSnapshot(currentDraftSnapshot);
  const paths = [...new Set([...Object.keys(published), ...Object.keys(current)])].sort();
  const differences = paths.filter(path => published[path] !== current[path]).map(path => ({
    path,
    published: Object.prototype.hasOwnProperty.call(published, path) ? published[path] : '(არ არის)',
    draft: Object.prototype.hasOwnProperty.call(current, path) ? current[path] : '(არ არის)'
  }));
  return { changedCount: differences.length, unchanged: differences.length === 0, differences: differences.slice(0, 60), truncated: differences.length > 60 };
};

const formatSnapshotDiffValue = value => {
  const text = String(value);
  return text.length > 180 ? text.slice(0, 177) + '…' : text;
};
// Stage 34: compact, searchable native editor groups; stored design data is untouched.
const STOREFRONT_EDITOR_GROUP_SEARCH = Object.freeze({
  headings: 'ტექსტები სათაურები მაღაზიის სახელი მთავარი ზედა hero content text',
  labels: 'სექციების წარწერები ღილაკები flash sale კატეგორიები labels buttons',
  campaigns: 'აქციები აქციის სახელი შავი პარასკევი საახალწლო სეზონური ფასდაკლება flash sale campaign black friday',
  theme: 'ფერები თემები დიზაინი ფონი აქცენტი color palette theme',
  layout: 'განლაგება ზომები დაშორება შრიფტი typography layout spacing',
  image: 'მთავარი ფოტო სურათი ატვირთვა image hero upload',
  sections: 'სექციების ჩართვა თანმიმდევრობა გადალაგება reorder sections',
  custom: 'საკუთარი სექციების კონსტრუქტორი ელემენტები დამატება custom builder'
});

// Presentation-only filter: never changes the design, history or publication state.
const QUICK_STUDIO_GROUPS = Object.freeze(['headings', 'campaigns', 'theme', 'image', 'sections']);
// Preview width is a local canvas cap, not a persisted responsive setting.
const STUDIO_PREVIEW_WIDTHS = Object.freeze({
  desktop: ['auto', '960', '1280', '1440'],
  tablet: ['600', '768', '820'],
  mobile: ['320', '375', '390', '420']
});
const STUDIO_DEFAULT_WIDTHS = Object.freeze({ desktop: 'auto', tablet: '820', mobile: '420' });
const STUDIO_DEVICE_NAMES = Object.freeze({ desktop: 'კომპიუტერი', tablet: 'ტაბლეტი', mobile: 'მობილური' });

export default function StorefrontVisualEditor({
  siteSettings = {},
  setSiteSettings,
  categoriesList = [],
  bannersList = [],
  products = [],
  formatPrice,
  isOwner = false,
  onSaveStorefrontDraft,
  onRestoreStorefrontVersion,
  storefrontDraftBusy = false,
  onPublishStorefront,
  storefrontPublishBusy = false,
  publishedShoppingModeSettings = null,
  campaignOnly = false
}) {
  const initialDesign = normalizeStorefrontVisualDesign(siteSettings?.visualDesign);
  const [design, setDesign] = useState(initialDesign);
  const designRef = useRef(initialDesign);
  const localDesignDirtyRef = useRef(false);
  const [localDraftDirty,setLocalDraftDirty]=useState(false);
  const [localDraftOperation,setLocalDraftOperation]=useState('');
  const [lastLocalDraftSave,setLastLocalDraftSave]=useState(null);
  const versionRestoreInFlightRef=useRef(false);
  const localEditRevisionRef = useRef(0);
  const pendingTextEditsRef = useRef({});
  const draftSaveInFlightRef = useRef(false);
  const publishInFlightRef = useRef(false);
  const heroImageReadRequestRef = useRef(0);
  const heroImagePendingRef = useRef(false);
  const [heroImagePending, setHeroImagePending] = useState(false);
  useEffect(() => () => { heroImageReadRequestRef.current += 1; heroImagePendingRef.current = false; }, []);
  const [history, setHistory] = useState([initialDesign]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const historyRef = useRef([initialDesign]);
  const historyIndexRef = useRef(0);
  const customIdCounter = useRef(0);
  const [previewMode, setPreviewMode] = useState('desktop');
  const [previewWidths, setPreviewWidths] = useState(() => ({ ...STUDIO_DEFAULT_WIDTHS }));
  const previewFrameRef = useRef(null);
  const [renderedPreviewWidth, setRenderedPreviewWidth] = useState(null);
  const chosenPreviewWidth = previewWidths[previewMode];
  const previewWidthCap = chosenPreviewWidth === 'auto' ? '100%' : chosenPreviewWidth + 'px';
  const changePreviewWidth = value => {
    if (!STUDIO_PREVIEW_WIDTHS[previewMode].includes(value)) return;
    setPreviewWidths(current => ({ ...current, [previewMode]: value }));
  };
  useEffect(() => {
    if (!previewFrameRef.current) return;
    const frame = previewFrameRef.current;
    const measure = () => {
      const width = Math.round(frame.getBoundingClientRect().width);
      setRenderedPreviewWidth(previous => previous === width ? previous : width);
    };
    measure();
    if (typeof ResizeObserver === 'function') {
      const observer = new ResizeObserver(measure);
      observer.observe(frame);
      return () => observer.disconnect();
    }
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [campaignOnly, previewMode, chosenPreviewWidth]);
  const [studioMode, setStudioMode] = useState('pro');
  const [controlSearch, setControlSearch] = useState('');
  const controlSearchQuery = controlSearch.trim().toLocaleLowerCase('ka-GE');
  // Searching intentionally includes advanced groups in either mode.
  const isControlGroupVisible = key => campaignOnly ? key==='campaigns'
    : design.ultra3d2026===true&&['theme','layout','image','headings','labels'].includes(key)?false
    : controlSearchQuery ? STOREFRONT_EDITOR_GROUP_SEARCH[key].includes(controlSearchQuery)
    : studioMode === 'pro' || QUICK_STUDIO_GROUPS.includes(key);
  const controlGroupCount = Object.keys(STOREFRONT_EDITOR_GROUP_SEARCH).length;
  const visibleControlGroupCount = Object.keys(STOREFRONT_EDITOR_GROUP_SEARCH).filter(isControlGroupVisible).length;
  const jumpToWorkspace = (event, key) => {
    const target = event.currentTarget.closest('.gs-storefront-visual-editor')?.querySelector('[data-admin-unified-editor-target="'+key+'"]');
    target?.scrollIntoView({block:'start',behavior:'auto'});
    target?.focus({preventScroll:true});
  };
  const [previewCategory, setPreviewCategory] = useState('ყველა');
  const [previewDealsAvailable,setPreviewDealsAvailable]=useState(false);
  const [selectionMode, setSelectionMode] = useState(false);
  const [selectedElement, setSelectedElement] = useState(null);
  const [elementQuery, setElementQuery] = useState('');
  const elementQueryKey = elementQuery.trim().toLocaleLowerCase('ka-GE');
  const matchingElementTargets = elementQueryKey ? Object.entries(VISUAL_EDITOR_TARGETS).filter(([id,metadata])=>(id+' '+metadata.label).toLocaleLowerCase('ka-GE').includes(elementQueryKey)) : [];
  const [draggedSection, setDraggedSection] = useState('');
  const [quickSectionId, setQuickSectionId] = useState('hero');
  const [saveMessage, setSaveMessage] = useState('');
  const [versionHistory, setVersionHistory] = useState([]);
  const [versionHistoryLoading, setVersionHistoryLoading] = useState(false);
  const [versionHistoryError, setVersionHistoryError] = useState('');
  const [versionSearch,setVersionSearch]=useState('');
  const versionSearchKey=versionSearch.trim().toLocaleLowerCase('ka-GE');
  const filteredVersionHistory=versionHistory.filter(version=>!versionSearchKey||String(version.version_label||'').toLocaleLowerCase('ka-GE').includes(versionSearchKey));
  const [selectedVersionId, setSelectedVersionId] = useState('');
  const [selectedVersionSnapshot, setSelectedVersionSnapshot] = useState(null);
  const [versionRestoreBusy, setVersionRestoreBusy] = useState(false);
  const versionInspectRequestRef = useRef(0);

  useEffect(() => {
    let active = true;
    const loadVersionHistory = async () => {
      setVersionHistoryLoading(true);
      setVersionHistoryError('');
      try {
        const { data, error } = await supabase.from('storefront_versions').select('id,version_label,created_at').eq('config_key', 'storefront').order('created_at', { ascending: false }).limit(20);
        if (error) throw error;
        if (active) setVersionHistory(Array.isArray(data) ? data : []);
      } catch (error) {
        if (active) setVersionHistoryError(error?.message || 'ვერსიების ისტორიის ჩატვირთვა ვერ მოხერხდა.');
      } finally {
        if (active) setVersionHistoryLoading(false);
      }
    };
    loadVersionHistory();
    return () => {
      active = false;
      versionInspectRequestRef.current += 1;
    };
  }, []);

  const inspectStorefrontVersion = async (versionId) => {
    const requestId = versionInspectRequestRef.current + 1;
    versionInspectRequestRef.current = requestId;
    setSelectedVersionId(versionId);
    setSelectedVersionSnapshot(null);
    setVersionHistoryError('');
    try {
      const { data, error } = await supabase.from('storefront_versions').select('id,version_label,created_at,snapshot').eq('config_key', 'storefront').eq('id', versionId).single();
      if (error) throw error;
      if (versionInspectRequestRef.current === requestId && String(data?.id || '') === String(versionId)) {
        setSelectedVersionSnapshot(data);
      }
    } catch (error) {
      if (versionInspectRequestRef.current === requestId) {
        setVersionHistoryError(error?.message || 'არჩეული ვერსიის დეტალები ვერ ჩაიტვირთა.');
      }
    }
  };

  const restoreSelectedStorefrontVersion = async () => {
    if (heroImagePendingRef.current) return setSaveMessage('ფოტო ჯერ იტვირთება. დაელოდეთ ჩატვირთვის დასრულებას.');
    if (!selectedVersionId || !selectedVersionSnapshot?.snapshot || typeof onRestoreStorefrontVersion !== 'function' || versionRestoreBusy || versionRestoreInFlightRef.current || storefrontDraftBusy || storefrontPublishBusy || draftSaveInFlightRef.current || publishInFlightRef.current) return;
    if (localDesignDirtyRef.current) {
      setSaveMessage('შეუნახავი ცვლილებებია. ჯერ შეინახეთ მონახაზი და შემდეგ აღადგინეთ ვერსია.');
      return;
    }
    const label = selectedVersionSnapshot.version_label || 'არჩეული ვერსია';
    if (!window.confirm('გსურთ „' + label + '“-ის მონახაზში აღდგენა? გამოქვეყნებული საიტი უცვლელი დარჩება.')) return;
    versionRestoreInFlightRef.current=true;
    setVersionRestoreBusy(true);
    setLocalDraftOperation('restore');
    try {
      const restored = await onRestoreStorefrontVersion(selectedVersionId, selectedVersionSnapshot.snapshot);
      if (restored === true) {
        const restoredDesign = normalizeStorefrontVisualDesign(selectedVersionSnapshot.snapshot?.siteSettings?.visualDesign);
        designRef.current = restoredDesign;
        localDesignDirtyRef.current = false;
        setLocalDraftDirty(false);
        pendingTextEditsRef.current = {};
        localEditRevisionRef.current += 1;
        historyRef.current = [restoredDesign];
        historyIndexRef.current = 0;
        setHistory([restoredDesign]);
        setHistoryIndex(0);
        setDesign(restoredDesign);
        setSelectedElement(null);
        setLastLocalDraftSave(Date.now());
        setSaveMessage('ძველი ვერსია მონახაზში აღდგა. გამოსაჩენად ცალკე გამოაქვეყნეთ.');
      } else {
        setSaveMessage('ვერსიის აღდგენა არ დადასტურდა. გადაამოწმეთ მონახაზის მდგომარეობა და სცადეთ ხელახლა.');
      }
    } catch {
      setSaveMessage('ვერსიის აღდგენა ვერ მოხერხდა. გადაამოწმეთ მონახაზის მდგომარეობა და სცადეთ ხელახლა.');
    } finally {
      versionRestoreInFlightRef.current=false;
      setVersionRestoreBusy(false);
      setLocalDraftOperation('');
    }
  };

  const activeResponsive = previewMode === 'desktop' ? {} : (design.responsive?.[previewMode] || {});
  const activeLayout = { ...design.layout, ...(activeResponsive.layout || {}) };
  const activeTheme = { ...design.theme, ...(activeResponsive.theme || {}) };
  const activeTypography = { ...design.typography, ...(activeResponsive.typography || {}) };
  const previewDesign = useMemo(() => ({
    ...design,
    layout: { ...design.layout, ...(activeResponsive.layout || {}) },
    theme: { ...design.theme, ...(activeResponsive.theme || {}) },
    typography: { ...design.typography, ...(activeResponsive.typography || {}) },
    elementStyles: Object.fromEntries(Object.keys({ ...(design.elementStyles || {}), ...(activeResponsive.elementStyles || {}) }).map(id => [
      id, { ...(design.elementStyles?.[id] || {}), ...(activeResponsive.elementStyles?.[id] || {}) }
    ]))
  }), [design, previewMode]);
  const hasViewportOverrides = previewMode !== 'desktop' && Boolean(
    Object.keys(activeResponsive.layout || {}).length ||
    Object.keys(activeResponsive.theme || {}).length ||
    Object.keys(activeResponsive.typography || {}).length ||
    Object.values(activeResponsive.elementStyles || {}).some(style => Object.keys(style || {}).length > 0)
  );
  const previewStyle = useMemo(() => buildStorefrontVisualStyle(design, previewMode), [design, previewMode]);
  const safeProducts = Array.isArray(products) ? products : [];
  const safeCategories = Array.isArray(categoriesList) ? categoriesList : [];
  const safeBanners = Array.isArray(bannersList) ? bannersList : [];
  const selectedVersionDiff = useMemo(() => {
    if (!selectedVersionSnapshot?.snapshot) return null;
    return compareStorefrontSnapshots(selectedVersionSnapshot.snapshot, {
      categories: safeCategories,
      banners: safeBanners,
      siteSettings: siteSettings || {}
    });
  }, [selectedVersionSnapshot, safeCategories, safeBanners, siteSettings]);

  const commitDesign = nextValue => {
    if (versionRestoreInFlightRef.current) return;
    const previous=designRef.current;
    // Keep legacy styling intact while editing ULTRA; shared catalogue/visibility controls remain shared.
    const isolated=previous.ultra3d2026===true&&nextValue?.ultra3d2026===true?{...nextValue,theme:previous.theme,typography:previous.typography,layout:previous.layout,hero:previous.hero,elementStyles:previous.elementStyles,copy:previous.copy,stylePresets:previous.stylePresets,responsive:Object.fromEntries(['tablet','mobile'].map(v=>[v,{...nextValue.responsive?.[v],theme:previous.responsive[v].theme,typography:previous.responsive[v].typography,layout:previous.responsive[v].layout,elementStyles:previous.responsive[v].elementStyles}]))}:nextValue;
    const next = normalizeStorefrontVisualDesign(isolated);
    designRef.current = next;
    localDesignDirtyRef.current = true;
    setLocalDraftDirty(true);
    localEditRevisionRef.current += 1;
    const nextHistory = [...historyRef.current.slice(0, historyIndexRef.current + 1), next].slice(-40);
    historyRef.current = nextHistory;
    historyIndexRef.current = nextHistory.length - 1;
    setHistory(nextHistory);
    setHistoryIndex(nextHistory.length - 1);
    setDesign(next);
    if (typeof setSiteSettings === 'function') {
      setSiteSettings(current => ({ ...(current || {}), visualDesign: next }));
    }
    setSaveMessage('ცვლილებები მონახაზში ჯერ არ შენახულა.');
  };

  // The shared draft may arrive after this editor mounts. Hydrate only while
  // there are no local edits, so a late network response cannot erase work.
  useEffect(() => {
    const incoming = normalizeStorefrontVisualDesign(siteSettings?.visualDesign);
    if (JSON.stringify(incoming) === JSON.stringify(designRef.current)) return;
    if (localDesignDirtyRef.current) return;
    designRef.current = incoming;
    historyRef.current = [incoming];
    historyIndexRef.current = 0;
    setHistory([incoming]);
    setHistoryIndex(0);
    setDesign(incoming);
    setSelectedElement(null);
  }, [siteSettings?.visualDesign]);

  // Warn on browser navigation only when the local draft has unsaved edits.
  useEffect(() => {
    const warnBeforeUnload = event => {
      if (!localDesignDirtyRef.current) return;
      event.preventDefault();
      event.returnValue = '';
    };
    window.addEventListener('beforeunload', warnBeforeUnload);
    return () => window.removeEventListener('beforeunload', warnBeforeUnload);
  }, []);

  const updateGroup = (group, key, value) => {
    const currentDesign = designRef.current;
    if (group === 'hero' && key === 'imageUrl') {
      heroImageReadRequestRef.current += 1;
      heroImagePendingRef.current = false;
      setHeroImagePending(false);
    }
    if (previewMode !== 'desktop' && ['layout', 'theme', 'typography'].includes(group)) {
      commitDesign({
        ...currentDesign,
        responsive: {
          ...(currentDesign.responsive || {}),
          [previewMode]: {
            ...(currentDesign.responsive?.[previewMode] || {}),
            [group]: { ...(currentDesign.responsive?.[previewMode]?.[group] || {}), [key]: value }
          }
        }
      });
      return;
    }
    commitDesign({ ...currentDesign, [group]: { ...currentDesign[group], [key]: value } });
  };

  const updateSiteText = (key, value) => {
    if (versionRestoreInFlightRef.current) return;
    // Text changes must obey the same save-before-publish guard as visual styles.
    // Otherwise a text-only edit could be published without saving the draft.
    localDesignDirtyRef.current = true;
    setLocalDraftDirty(true);
    localEditRevisionRef.current += 1;
    pendingTextEditsRef.current = { ...pendingTextEditsRef.current, [key]: value };
    if (typeof setSiteSettings === 'function') setSiteSettings(current => ({ ...(current || {}), [key]: value }));
    setSaveMessage('ტექსტის ცვლილებები მონახაზში ჯერ არ შენახულა.');
  };

  const draftShoppingEnabled = normalizeShoppingModeSettings(siteSettings?.shoppingMode).enabled;
  const publishedShoppingEnabled = normalizeShoppingModeSettings(publishedShoppingModeSettings).enabled;
  const shoppingModeBusy = heroImagePending || storefrontDraftBusy || storefrontPublishBusy || versionRestoreBusy;
  const changeDraftShoppingMode = enabled => {
    if (!isOwner || campaignOnly || typeof setSiteSettings !== 'function' || shoppingModeBusy || heroImagePendingRef.current || draftSaveInFlightRef.current || publishInFlightRef.current) return;
    if (typeof enabled !== 'boolean' || enabled === draftShoppingEnabled) return;
    updateSiteText('shoppingMode', {enabled});
    setSaveMessage('შოპინგის რეჟიმების ცვლილება ჯერ შეუნახავია. შეინახეთ მონახაზი და ცალკე გამოაქვეყნეთ.');
  };

  const handlePreviewSelect = event => {
    if (!selectionMode) return;
    // In selection mode, preview links and controls must not navigate or mutate storefront state.
    event.preventDefault();
    event.stopPropagation();
    const target = event.target?.closest?.('[data-visual-editor-target]');
    if (!target) return;
    const targetId = target.getAttribute('data-visual-editor-target');
    const metadata = VISUAL_EDITOR_TARGETS[targetId];
    if (!metadata) return;
    setSelectedElement({ id: targetId, ...metadata });
  };

  const handlePreviewKeyDown = event => {
    if (!selectionMode) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      setSelectionMode(false);
      return;
    }
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const target = event.target?.closest?.('[data-visual-editor-target]');
    const targetId = target?.getAttribute('data-visual-editor-target');
    const metadata = VISUAL_EDITOR_TARGETS[targetId];
    // Suppress native Enter/Space activation even on controls without an editor target.
    event.preventDefault();
    event.stopPropagation();
    if (!metadata) return;
    setSelectedElement({ id: targetId, ...metadata });
  };

  const selectElementFromTree = targetId => {
    const metadata = VISUAL_EDITOR_TARGETS[targetId];
    if (!metadata) return;
    setSelectionMode(false);
    setSelectedElement({ id: targetId, ...metadata });
  };

  const selectedElementValue = selectedElement
    ? selectedElement.settingKey
      ? (siteSettings?.[selectedElement.settingKey] || '')
      : selectedElement.group
        ? (design[selectedElement.group]?.[selectedElement.key] ?? '')
        : ''
    : '';

  const updateSelectedElement = value => {
    if (!selectedElement) return;
    if (selectedElement.settingKey) updateSiteText(selectedElement.settingKey, value);
    else if (selectedElement.group) updateGroup(selectedElement.group, selectedElement.key, value);
  };

  const selectedElementStyle = selectedElement
    ? {
        ...(design.elementStyles?.[selectedElement.id] || {}),
        ...(activeResponsive.elementStyles?.[selectedElement.id] || {})
      }
    : {};

  const selectedOwnStyle = selectedElement ? (previewMode==='desktop' ? design.elementStyles : activeResponsive.elementStyles)?.[selectedElement.id] || {} : {};
  const selectedOwnStyleCount = Object.keys(selectedOwnStyle).length;
  const selectedInheritedStyleCount = previewMode==='desktop' ? 0 : Object.keys(selectedElementStyle).filter(key=>!Object.hasOwn(selectedOwnStyle,key)).length;
  const jumpToElementStyle = (event,id) => {
    const target=event.currentTarget.closest('[data-gs-element-inspector]')?.querySelector('[data-gs-element-style-group="'+id+'"]');
    target?.scrollIntoView({block:'start',behavior:'auto'});
    target?.focus({preventScroll:true});
  };

  const updateSelectedElementStyle = (key, value) => {
    if (!selectedElement) return;
    if (previewMode !== 'desktop') {
      commitDesign({
        ...design,
        responsive: {
          ...(design.responsive || {}),
          [previewMode]: {
            ...(design.responsive?.[previewMode] || {}),
            elementStyles: {
              ...(design.responsive?.[previewMode]?.elementStyles || {}),
              [selectedElement.id]: {
                ...(design.responsive?.[previewMode]?.elementStyles?.[selectedElement.id] || {}),
                [key]: value
              }
            }
          }
        }
      });
      return;
    }
    commitDesign({
      ...design,
      elementStyles: {
        ...(design.elementStyles || {}),
        [selectedElement.id]: {
          ...(design.elementStyles?.[selectedElement.id] || {}),
          [key]: value
        }
      }
    });
  };

  const resetSelectedElementStyleProperty = key => {
    if (!selectedElement || !key) return;
    if (previewMode !== 'desktop') {
      const responsive = { ...(design.responsive || {}) };
      const viewport = { ...(responsive[previewMode] || {}) };
      const elementStyles = { ...(viewport.elementStyles || {}) };
      const style = { ...(elementStyles[selectedElement.id] || {}) };
      if (!Object.prototype.hasOwnProperty.call(style, key)) return;
      delete style[key];
      if (Object.keys(style).length) elementStyles[selectedElement.id] = style;
      else delete elementStyles[selectedElement.id];
      if (Object.keys(elementStyles).length) viewport.elementStyles = elementStyles;
      else delete viewport.elementStyles;
      if (Object.keys(viewport).length) responsive[previewMode] = viewport;
      else delete responsive[previewMode];
      commitDesign({ ...design, responsive });
      return;
    }
    const elementStyles = { ...(design.elementStyles || {}) };
    const style = { ...(elementStyles[selectedElement.id] || {}) };
    if (!Object.prototype.hasOwnProperty.call(style, key)) return;
    delete style[key];
    if (Object.keys(style).length) elementStyles[selectedElement.id] = style;
    else delete elementStyles[selectedElement.id];
    commitDesign({ ...design, elementStyles });
  };

  const clearSelectedElementColors = () => {
    if (!selectedElement) return;
    const keys = ['textColor', 'backgroundColor', 'borderColor'];
    if (previewMode !== 'desktop') {
      const responsive = { ...(design.responsive || {}) };
      const viewport = { ...(responsive[previewMode] || {}) };
      const elementStyles = { ...(viewport.elementStyles || {}) };
      const style = { ...(elementStyles[selectedElement.id] || {}) };
      keys.forEach(key => { delete style[key]; });
      if (Object.keys(style).length) elementStyles[selectedElement.id] = style;
      else delete elementStyles[selectedElement.id];
      if (Object.keys(elementStyles).length) viewport.elementStyles = elementStyles;
      else delete viewport.elementStyles;
      if (Object.keys(viewport).length) responsive[previewMode] = viewport;
      else delete responsive[previewMode];
      commitDesign({ ...design, responsive });
      return;
    }
    const elementStyles = { ...(design.elementStyles || {}) };
    const style = { ...(elementStyles[selectedElement.id] || {}) };
    keys.forEach(key => { delete style[key]; });
    if (Object.keys(style).length) elementStyles[selectedElement.id] = style;
    else delete elementStyles[selectedElement.id];
    commitDesign({ ...design, elementStyles });
  };

  const resetSelectedElementStyle = () => {
    if (!selectedElement) return;
    if (!window.confirm(`გსურთ „${selectedElement.label}“ ელემენტის ${previewMode === 'desktop' ? 'ძირითადი' : previewMode === 'mobile' ? 'მობილურის' : 'ტაბლეტის'} სტილის განულება? სხვა ელემენტების სტილები შენარჩუნდება. დაბრუნება შესაძლებელია Undo-თი.`)) return;
    if (previewMode !== 'desktop') {
      const responsive = { ...(design.responsive || {}) };
      const viewport = { ...(responsive[previewMode] || {}) };
      const elementStyles = { ...(viewport.elementStyles || {}) };
      delete elementStyles[selectedElement.id];
      if (Object.keys(elementStyles).length) viewport.elementStyles = elementStyles;
      else delete viewport.elementStyles;
      if (Object.keys(viewport).length) responsive[previewMode] = viewport;
      else delete responsive[previewMode];
      commitDesign({ ...design, responsive });
      return;
    }
    const elementStyles = { ...(design.elementStyles || {}) };
    delete elementStyles[selectedElement.id];
    commitDesign({ ...design, elementStyles });
  };

  const clearViewportOverrides = () => {
    if (previewMode === 'desktop' || !design.responsive?.[previewMode]) return;
    if (!window.confirm(`გსურთ ${previewMode === 'mobile' ? 'მობილურის' : 'ტაბლეტის'} ყველა ინდივიდუალური პარამეტრის გასუფთავება? ძირითადი დიზაინი შენარჩუნდება. ცვლილების დაბრუნება შესაძლებელია Undo ღილაკით.`)) return;
    const responsive = { ...(design.responsive || {}) };
    delete responsive[previewMode];
    commitDesign({ ...design, responsive });
    setSelectedElement(null);
  };

  const handleFlashBannerFileChange = event => {
    const file=event.target.files?.[0];
    event.target.value='';
    if(!file||heroImagePendingRef.current||draftSaveInFlightRef.current||publishInFlightRef.current||storefrontDraftBusy||storefrontPublishBusy||versionRestoreBusy||versionRestoreInFlightRef.current)return;
    if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size<=0||file.size>FLASH_BANNER_MAX_BYTES){
      setSaveMessage('ბანერისთვის აირჩიეთ JPG, PNG ან WEBP, მაქსიმუმ 1 MB.');return;
    }
    const requestId=++heroImageReadRequestRef.current;
    const revision=localEditRevisionRef.current;
    const initialDesign=designRef.current;
    heroImagePendingRef.current=true;setHeroImagePending(true);
    const finish=(value)=>{
      if(requestId!==heroImageReadRequestRef.current)return;
      heroImagePendingRef.current=false;setHeroImagePending(false);
      if(localEditRevisionRef.current!==revision||designRef.current!==initialDesign){setSaveMessage('დიზაინი შეიცვალა ფოტოს წაკითხვისას. აირჩიეთ ფოტო ხელახლა.');return;}
      const image=normalizeFlashCampaignBanner(value);
      if(!image||!image.startsWith('data:'+file.type+';base64,')){setSaveMessage('ბანერის ფოტო ვერ წაიკითხა.');return;}
      commitDesign({...designRef.current,flashCampaignBanner:image});
    };
    const reader=new FileReader();
    reader.onload=()=>finish(reader.result);
    reader.onerror=reader.onabort=()=>finish('');
    try{reader.readAsDataURL(file);}catch{finish('');}
  };

  const handleHeroFileChange = event => {
    if (heroImagePendingRef.current || draftSaveInFlightRef.current || publishInFlightRef.current || storefrontDraftBusy || storefrontPublishBusy || versionRestoreBusy || versionRestoreInFlightRef.current) {
      event.target.value = '';
      return;
    }
    const requestId = ++heroImageReadRequestRef.current;
    const file = event.target.files?.[0];
    heroImagePendingRef.current = false;
    setHeroImagePending(false);
    if (!file) return;
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
    if (!allowedTypes.includes(file.type) || file.size <= 0 || file.size > 5 * 1024 * 1024) {
      setSaveMessage('აირჩიეთ JPG, PNG, WEBP ან GIF ფოტო, მაქსიმუმ 5 MB.');
      event.target.value = '';
      return;
    }
    const finishRead = () => {
      if (requestId !== heroImageReadRequestRef.current) return;
      heroImagePendingRef.current = false;
      setHeroImagePending(false);
    };
    heroImagePendingRef.current = true;
    setHeroImagePending(true);
    const reader = new FileReader();
    reader.onload = () => {
      if (requestId !== heroImageReadRequestRef.current) return;
      finishRead();
      if (typeof reader.result === 'string' && reader.result.startsWith(`data:${file.type};base64,`)) {
        updateGroup('hero', 'imageUrl', reader.result);
      } else {
        setSaveMessage('ფოტოს წაკითხვა ვერ მოხერხდა. სცადეთ სხვა ფაილი.');
      }
    };
    reader.onerror = () => {
      finishRead();
      if (requestId === heroImageReadRequestRef.current) setSaveMessage('ფოტოს წაკითხვა ვერ მოხერხდა. სცადეთ სხვა ფაილი.');
    };
    reader.onabort = () => {
      finishRead();
      if (requestId === heroImageReadRequestRef.current) setSaveMessage('ფოტოს წაკითხვა შეწყდა. სცადეთ ხელახლა.');
    };
    try {
      reader.readAsDataURL(file);
    } catch (error) {
      finishRead();
      if (requestId === heroImageReadRequestRef.current) setSaveMessage('ფოტოს წაკითხვა ვერ მოხერხდა. სცადეთ სხვა ფაილი.');
    } finally {
      event.target.value = '';
    }
  };

  const undo = () => {
    if (versionRestoreInFlightRef.current) return;
    if (historyIndexRef.current <= 0) return;
    const nextIndex = historyIndexRef.current - 1;
    const next = historyRef.current[nextIndex];
    historyIndexRef.current = nextIndex;
    designRef.current = next;
    localDesignDirtyRef.current = true;
    setLocalDraftDirty(true);
    localEditRevisionRef.current += 1;
    setHistoryIndex(nextIndex);
    setDesign(next);
    setSiteSettings?.(current => ({ ...(current || {}), visualDesign: next }));
    setSaveMessage('ბოლო ვიზუალური ცვლილება გაუქმდა.');
  };

  const redo = () => {
    if (versionRestoreInFlightRef.current) return;
    if (historyIndexRef.current >= historyRef.current.length - 1) return;
    const nextIndex = historyIndexRef.current + 1;
    const next = historyRef.current[nextIndex];
    historyIndexRef.current = nextIndex;
    designRef.current = next;
    localDesignDirtyRef.current = true;
    setLocalDraftDirty(true);
    localEditRevisionRef.current += 1;
    setHistoryIndex(nextIndex);
    setDesign(next);
    setSiteSettings?.(current => ({ ...(current || {}), visualDesign: next }));
    setSaveMessage('ვიზუალური ცვლილება აღდგა.');
  };

  const currentSectionOrder = getStorefrontSectionOrder(design,previewMode);
  const visibleSectionCount = currentSectionOrder.filter(id=>design.sections[id]).length;
  const moveSectionToPosition = (id,position) => {
    const current = getStorefrontSectionOrder(designRef.current,previewMode);
    if (!current.includes(id) || !Number.isInteger(position) || position<0 || position>=current.length || current[position]===id) return;
    const next=current.filter(key=>key!==id);
    next.splice(position,0,id);
    commitSectionOrder(next);
  };
  const commitSectionOrder = order => {
    const next=setStorefrontSectionOrder(designRef.current,previewMode,order);
    if(next)commitDesign(next);
  };
  const moveSection = (id, direction) => {
    const current = [...currentSectionOrder];
    const index = current.indexOf(id);
    const target = index + direction;
    if (index < 0 || target < 0 || target >= current.length) return;
    [current[index], current[target]] = [current[target], current[index]];
    commitSectionOrder(current);
  };

  const reorderSection = (sourceId, targetId) => {
    if (!sourceId || !targetId || sourceId === targetId) return;
    const current = [...currentSectionOrder];
    const from = current.indexOf(sourceId);
    const to = current.indexOf(targetId);
    if (from < 0 || to < 0) return;
    current.splice(from, 1);
    current.splice(to, 0, sourceId);
    commitSectionOrder(current);
  };


  const nextCustomId = prefix => {
    customIdCounter.current += 1;
    return prefix + '-' + Date.now().toString(36) + '-' + customIdCounter.current.toString(36);
  };

  const saveSelectedStylePreset = () => {
    if (!selectedElement) return;
    const name = window.prompt('დაარქვით სახელი ამ სტილს (მაგ.: მთავარი ღილაკი, სათაური, ბარათი):', selectedElement.label);
    if (!name || !name.trim()) return;
    if ((design.stylePresets || []).length >= 20) {
      setSaveMessage('სტილების ბიბლიოთეკა სავსეა (მაქსიმუმ 20). წაშალეთ ძველი სტილი ახალი ჩანაწერის შესაქმნელად.');
      return;
    }
    const style = Object.fromEntries(Object.entries(selectedElementStyle).filter(([, value]) => value !== '' && value !== null && value !== undefined));
    if (!Object.keys(style).length) {
      setSaveMessage('ჯერ შეცვალეთ ამ ელემენტის ვიზუალური პარამეტრები და შემდეგ შეინახეთ სტილი.');
      return;
    }
    commitDesign({ ...design, stylePresets: [...(design.stylePresets || []), {
      id: nextCustomId('style-preset'), name: name.trim().slice(0, 40), style
    }] });
    setSaveMessage('სტილი შენახულია ბიბლიოთეკაში და ხელახლა გამოყენება შეგიძლიათ.');
  };
  const applyStylePreset = preset => {
    if (!selectedElement || !preset?.style) return;
    if (previewMode !== 'desktop') {
      commitDesign({
        ...design,
        responsive: {
          ...(design.responsive || {}),
          [previewMode]: {
            ...(design.responsive?.[previewMode] || {}),
            elementStyles: {
              ...(design.responsive?.[previewMode]?.elementStyles || {}),
              [selectedElement.id]: { ...(design.responsive?.[previewMode]?.elementStyles?.[selectedElement.id] || {}), ...preset.style }
            }
          }
        }
      });
    } else {
      commitDesign({
        ...design,
        elementStyles: {
          ...(design.elementStyles || {}),
          [selectedElement.id]: { ...(design.elementStyles?.[selectedElement.id] || {}), ...preset.style }
        }
      });
    }
    setSaveMessage('„' + preset.name + '“ სტილი გამოყენებულია მონიშნულ ელემენტზე.');
  };
  const removeStylePreset = presetId => commitDesign({
    ...design, stylePresets: (design.stylePresets || []).filter(preset => preset.id !== presetId)
  });

  const addCustomSection = () => {
    if ((design.customSections || []).length >= 12) { setSaveMessage('შეგიძლიათ მაქსიმუმ 12 საკუთარი სექციის შექმნა.'); return; }
    const id = nextCustomId('custom-section');
    commitDesign({ ...design, customSections: [...(design.customSections || []), {
      id, title: 'ახალი სექცია', visible: true, placement: 'after-products', backgroundColor: '#ffffff', textColor: '#29241f', padding: 24, align: 'left', maxWidth: 1440, marginTop: 0, marginBottom: 0, borderRadius: 16, minHeight: 0, responsive: {},
      blocks: [{ id: nextCustomId('block'), type: 'heading', text: 'ახალი სათაური', imageUrl: '', videoUrl: '', alt: '', label: '', url: '' }]
    }] });
  };
  const updateCustomSection = (sectionId, key, value) => commitDesign({ ...design, customSections: (design.customSections || []).map(section => section.id === sectionId ? { ...section, [key]: value } : section) });
  const updateCustomSectionStyle = (sectionId, key, value) => commitDesign({
    ...design,
    customSections: (design.customSections || []).map(section => {
      if (section.id !== sectionId) return section;
      if (previewMode === 'desktop') return { ...section, [key]: value };
      return {
        ...section,
        responsive: {
          ...(section.responsive || {}),
          [previewMode]: { ...(section.responsive?.[previewMode] || {}), [key]: value }
        }
      };
    })
  });
  const getCustomSectionStyleValue = (section, key) => previewMode === 'desktop'
    ? section[key]
    : section.responsive?.[previewMode]?.[key] ?? section[key];
  const addCustomBlock = (sectionId, type) => commitDesign({
    ...design, customSections: (design.customSections || []).map(section => {
      if (section.id !== sectionId || section.blocks.length >= 10) return section;
      return { ...section, blocks: [...section.blocks, { id: nextCustomId('block'), type, text: type === 'heading' ? 'ახალი სათაური' : 'ახალი ტექსტი', imageUrl: '', videoUrl: '', alt: '', label: 'ღილაკი', url: '' }] };
    })
  });
  const updateCustomBlock = (sectionId, blockId, key, value) => commitDesign({
    ...design, customSections: (design.customSections || []).map(section => section.id !== sectionId ? section : ({ ...section, blocks: section.blocks.map(block => block.id === blockId ? { ...block, [key]: value } : block) }))
  });
  const removeCustomBlock = (sectionId, blockId) => commitDesign({
    ...design, customSections: (design.customSections || []).map(section => section.id !== sectionId ? section : ({ ...section, blocks: section.blocks.filter(block => block.id !== blockId) }))
  });
  const removeCustomSection = sectionId => commitDesign({ ...design, customSections: (design.customSections || []).filter(section => section.id !== sectionId) });
  const duplicateCustomSection = sectionId => {
    if ((design.customSections || []).length >= 12) { setSaveMessage('შეგიძლიათ მაქსიმუმ 12 საკუთარი სექციის შექმნა.'); return; }
    const source = (design.customSections || []).find(section => section.id === sectionId);
    if (!source) return;
    const duplicate = { ...source, id: nextCustomId('custom-section'), title: (source.title || 'სექცია').slice(0, 90) + ' — ასლი', blocks: source.blocks.map(block => ({ ...block, id: nextCustomId('block') })) };
    const customSections = [...design.customSections];
    customSections.splice(customSections.findIndex(section => section.id === sectionId) + 1, 0, duplicate);
    commitDesign({ ...design, customSections });
  };
  const moveCustomSection = (sectionId, direction) => {
    const customSections = [...(design.customSections || [])];
    const index = customSections.findIndex(section => section.id === sectionId), target = index + direction;
    if (index < 0 || target < 0 || target >= customSections.length) return;
    [customSections[index], customSections[target]] = [customSections[target], customSections[index]];
    commitDesign({ ...design, customSections });
  };

  const applyPreset = preset => {
    const nextTheme = THEME_PRESETS[preset];
    if (!nextTheme) return;
    if (previewMode !== 'desktop') {
      commitDesign({
        ...design,
        responsive: {
          ...(design.responsive || {}),
          [previewMode]: { ...(design.responsive?.[previewMode] || {}), theme: { ...nextTheme } }
        }
      });
      return;
    }
    commitDesign({ ...design, theme: { ...nextTheme } });
  };

  const saveDraft = async () => {
    if (heroImagePendingRef.current) return setSaveMessage('ფოტო ჯერ იტვირთება. დაელოდეთ ჩატვირთვის დასრულებას.');
    if (typeof onSaveStorefrontDraft !== 'function' || storefrontDraftBusy || storefrontPublishBusy || draftSaveInFlightRef.current || publishInFlightRef.current) return;
    if (versionRestoreInFlightRef.current) return;
    draftSaveInFlightRef.current = true;
    setLocalDraftOperation('save');
    const snapshotDesign = designRef.current;
    const snapshotRevision = localEditRevisionRef.current;
    const snapshot = { ...(siteSettings || {}), ...pendingTextEditsRef.current, visualDesign: snapshotDesign };
    setSiteSettings?.(current => ({ ...(current || {}), visualDesign: snapshotDesign }));
    setSaveMessage('მონახაზის შენახვა მიმდინარეობს…');
    let saved = false;
    try {
      saved = await onSaveStorefrontDraft(snapshot);
    } catch (error) {
      setSaveMessage('მონახაზის შენახვა ვერ მოხერხდა. ცვლილებები შეუნახავია; სცადეთ ხელახლა.');
      return;
    } finally {
      draftSaveInFlightRef.current = false;
      setLocalDraftOperation('');
    }
    const hasNewerLocalChanges = localEditRevisionRef.current !== snapshotRevision;
    if (saved === true && !hasNewerLocalChanges) {
      localDesignDirtyRef.current = false;
      setLocalDraftDirty(false);
      pendingTextEditsRef.current = {};
      setLastLocalDraftSave(Date.now());
    }
    setSaveMessage(saved === true
      ? (hasNewerLocalChanges
        ? 'წინა მონახაზი შეინახა, მაგრამ შენახვისას ახალი ცვლილებებიც გაკეთდა. ხელახლა შეინახეთ ბოლო ცვლილებები.'
        : 'მონახაზი წარმატებით შეინახა. მომხმარებლებისთვის გამოსაჩენად ცალკე გამოაქვეყნეთ.')
      : 'მონახაზი ვერ შეინახა. ცვლილებები შეუნახავია; გადაამოწმეთ შეცდომა და სცადეთ ხელახლა.');
  };

  const publish = async () => {
    if (heroImagePendingRef.current) return setSaveMessage('ფოტო ჯერ იტვირთება. დაელოდეთ ჩატვირთვის დასრულებას.');
    if (!isOwner || typeof onPublishStorefront !== 'function' || storefrontDraftBusy || storefrontPublishBusy || draftSaveInFlightRef.current || publishInFlightRef.current) return;
    if (versionRestoreInFlightRef.current) return;
    if (localDesignDirtyRef.current) {
      setSaveMessage('დიზაინში შეუნახავი ცვლილებებია. ჯერ შეინახეთ მონახაზი და შემდეგ გამოაქვეყნეთ.');
      return;
    }
    if (!window.confirm('გსურთ მიმდინარე მთავარი გვერდის ცვლილებების გამოქვეყნება მომხმარებლებისთვის?')) return;
    publishInFlightRef.current = true;
    setLocalDraftOperation('publish');
    setSaveMessage('გამოქვეყნება მიმდინარეობს…');
    let published = false;
    try {
      published = await onPublishStorefront();
    } catch (error) {
      setSaveMessage('გამოქვეყნება ვერ მოხერხდა. გადაამოწმეთ სერვერის მდგომარეობა და სცადეთ ხელახლა.');
      return;
    } finally {
      publishInFlightRef.current = false;
      setLocalDraftOperation('');
    }
    setSaveMessage(published === true ? 'ცვლილებები გამოქვეყნებულია.' : 'გამოქვეყნება არ დადასტურდა. მომხმარებლებისთვის ცვლილებები არ ჩაითვალოს გამოქვეყნებულად; სცადეთ ხელახლა.');
    if (published === true) {
      versionInspectRequestRef.current += 1;
      setSelectedVersionId('');
      setSelectedVersionSnapshot(null);
      try {
        const { data, error } = await supabase.from('storefront_versions').select('id,version_label,created_at').eq('config_key', 'storefront').order('created_at', { ascending: false }).limit(20);
        if (error) throw error;
        setVersionHistory(Array.isArray(data) ? data : []);
        setSelectedVersionId('');
        setSelectedVersionSnapshot(null);
        setVersionHistoryError('');
      } catch (error) {
        setVersionHistoryError(error?.message || 'ახალი ვერსიის ისტორიაში განახლება ვერ მოხერხდა.');
        setSaveMessage('ცვლილებები გამოქვეყნებულია, თუმცა ვერსიების ისტორიის განახლება ვერ მოხერხდა.');
      }
    }
  };

  const resetDesign = () => {
    if (versionRestoreInFlightRef.current) return;
    if(designRef.current.ultra3d2026===true){if(window.confirm('მხოლოდ მიმდინარე მოწყობილობის ULTRA პარამეტრები დაბრუნდეს საწყისზე?'))commitDesign(resetUltraStudioDevice(designRef.current,previewMode));return;}
    if (!window.confirm('გსურთ მხოლოდ ვიზუალური პარამეტრების საწყის მნიშვნელობებზე დაბრუნება? ტექსტები, კატეგორიები და პროდუქტები არ შეიცვლება.')) return;
    heroImageReadRequestRef.current += 1;
    heroImagePendingRef.current = false;
    setHeroImagePending(false);
    commitDesign({ ...DEFAULT_STOREFRONT_VISUAL_DESIGN, designTemplates: designRef.current.designTemplates });
  };

  const jumpToFlashGroup=(event,id)=>{
    const target=event.currentTarget.closest('[data-gs-campaign-controls]')?.querySelector('[data-gs-flash-group="'+id+'"]');
    target?.scrollIntoView({block:'start',behavior:'auto'});
    target?.focus({preventScroll:true});
  };
  const campaignControls=(<details data-gs-campaign-controls="true" open={campaignOnly?true:undefined} hidden={!isControlGroupVisible('campaigns')} className="rounded-2xl border border-amber-400/30 bg-slate-900/90 p-3 sm:p-4">
            <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-black text-white"><span aria-hidden="true">⚡</span> აქციის სახელი, ბანერი და დიზაინი</summary>
            <div className="mt-3 space-y-3 gs-flash-pro-groups">
              <style>{`
                [data-gs-campaign-controls] .gs-flash-overview {
                  padding:9px; min-inline-size:0; border:1px solid var(--av-border,#cbd5e1);
                  border-radius:12px; background:var(--av-surface,#fff);
                  box-shadow:0 2px 0 rgba(15,23,42,.09),0 6px 14px rgba(15,23,42,.10);
                }
                [data-gs-campaign-controls] .gs-flash-overview-art {
                  display:grid; grid-template-columns: minmax(0,1fr); gap:10px;
                  padding:10px; border:1px solid; border-radius:9px; overflow-wrap:anywhere;
                }
                [data-gs-campaign-controls] .gs-flash-overview-copy {
                  min-inline-size:0; display:grid; gap:5px;
                }
                [data-gs-campaign-controls] .gs-flash-overview-copy > :is(small,strong,span) {
                  color:inherit !important; -webkit-text-fill-color:currentColor !important;
                }
                [data-gs-campaign-controls] .gs-flash-overview-copy > strong {font-size:17px; line-height:1.4;}
                [data-gs-campaign-controls] .gs-flash-overview-copy > small {font-size:10px;}
                [data-gs-campaign-controls] .gs-flash-overview-product {
                  display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:4px; align-items:center;
                }
                [data-gs-campaign-controls] .gs-flash-jumps,
                [data-gs-campaign-controls] .gs-flash-option-grid {
                  display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,106px),1fr)); gap:6px;
                }
                [data-gs-campaign-controls] .gs-flash-jumps > button,
                [data-gs-campaign-controls] .gs-flash-option-grid > button {
                  min-width:0; min-height:44px; white-space:normal; overflow-wrap:anywhere;
                  border:1px solid var(--av-border,#cbd5e1); border-radius:9px; padding:7px;
                  background:var(--av-inset,#edf3f6); color:var(--av-text,#172b38);
                  font-size:12px; font-weight:700; box-shadow:0 2px 0 rgba(15,23,42,.10);
                }
                [data-gs-campaign-controls] .gs-flash-option-grid > button[aria-pressed="true"] {
                  outline:2px solid var(--av-focus,#126b59); outline-offset:-2px;
                }
                [data-gs-campaign-controls] .gs-flash-jumps > button:focus-visible,
                [data-gs-campaign-controls] .gs-flash-option-grid > button:focus-visible,
                [data-gs-campaign-controls] [data-gs-flash-group]:focus-visible {
                  outline:2px solid var(--av-focus,#126b59); outline-offset:2px;
                }
                [data-gs-campaign-controls] [data-gs-flash-group] {scroll-margin-top:100px; min-inline-size:0;}
                [data-gs-campaign-controls] .gs-flash-style-sample {
                  display:flex; align-items:center; justify-content:center; min-inline-size:0; min-height:32px;
                  margin-block:3px; padding:4px; border-radius:7px;
                  background:#e7ecef; color:#243a49 !important; -webkit-text-fill-color:currentColor !important;
                  box-shadow:inset 0 1px 3px rgba(15,23,42,.12);
                }
                [data-gs-campaign-controls] .gs-flash-style-sample :is(span,i,b) {
                  color:inherit !important; -webkit-text-fill-color:currentColor !important;
                }
                [data-gs-campaign-controls] .gs-flash-sample-product {
                  display:grid; gap:2px; width:36px; padding:3px; border:1px solid #a4b5c0; background:#fff; border-radius:4px;
                }
                [data-gs-campaign-controls] .gs-flash-sample-product > i {display:block; height:3px; background:#879eac;}
                [data-gs-campaign-controls] .gs-flash-sample-product > b {height:13px; background:var(--gs-flash-sample-accent,#9eb9ad); border-radius:2px;}
                [data-gs-campaign-controls] [data-sample-variant="editorial"] .gs-flash-sample-product {border-color:#96764f; box-shadow:2px 2px 0 #cab69a;}
                [data-gs-campaign-controls] [data-sample-variant="soft"] .gs-flash-sample-product {border-radius:9px; box-shadow:0 3px 6px #9cabb4;}
                [data-gs-campaign-controls] [data-sample-variant="minimal"] .gs-flash-sample-product {border-color:transparent; border-radius:0;}
                [data-gs-campaign-controls] :is(.gs-flash-sample-sticker,.gs-flash-sample-button,.gs-flash-sample-timer) {
                  display:block; padding:4px 7px; border-radius:4px; background:#c6d8d4; font-size:11px; font-weight:700;
                }
                [data-gs-campaign-controls] :is([data-sample-variant="pill"],[data-sample-variant="pills"],[data-sample-variant="rounded"]) > span {border-radius:999px;}
                [data-gs-campaign-controls] [data-sample-variant="ticket"] > span {border-inline:2px dashed #506b64; border-radius:0;}
                [data-gs-campaign-controls] [data-sample-variant="gold"] > span {background:linear-gradient(135deg,#f5e6bd,#bc9551); color:#382a16 !important;}
                [data-gs-campaign-controls] [data-sample-variant="outline"] > span {border:1px solid #506b64; background:transparent;}
                [data-gs-campaign-controls] [data-sample-variant="digital"] > span {font-family:monospace; background:#243a49; color:#fff !important; letter-spacing:.07em;}
                [data-gs-campaign-controls] [data-sample-variant="depth"] > span {border:1px solid #78958c; border-radius:8px; background:#c6d8d4; color:#243a49 !important; box-shadow:inset 0 1px 0 #fff,0 2px 0 #78958c,0 4px 6px rgba(15,23,42,.16);}
                [data-gs-campaign-controls] [data-sample-variant="depth"] .gs-flash-sample-product {background:#fff;}
              `}</style>
              <StudioFlashOverview design={design} viewport={previewMode} onJump={jumpToFlashGroup}/>
              {campaignOnly&&<button type="button" className="gs-flash-pro-preview-jump min-h-11 w-full rounded-lg border px-3 text-xs font-bold" onClick={event=>{
                const target=event.currentTarget.closest('[data-gs-flash-editor]')?.querySelector('[data-admin-unified-editor-target="preview"]');
                target?.scrollIntoView({block:'start',behavior:'auto'});
                target?.focus({preventScroll:true});
              }}>ცოცხალ Preview-ზე გადასვლა</button>}
              <section className="gs-flash-pro-group" aria-label="აქციის ტექსტები">
              <h4 data-gs-flash-group="copy" tabIndex={-1} className="text-xs font-bold text-white">აქციის ტექსტები</h4>
              {campaignOnly&&<button type="button" onClick={()=>commitDesign(moveFlashSaleAfterHero(designRef.current))} className="min-h-11 w-full rounded-xl border border-amber-400/40 bg-amber-400/10 px-3 py-2 text-xs font-bold text-amber-100">აქცია მთავარი ბანერის შემდეგ — ყველა მოწყობილობაზე</button>}
              <p className="text-xs leading-5 text-slate-400">აირჩიეთ მზა სახელწოდება ან შექმენით საკუთარი. აქ იცვლება მხოლოდ სარეკლამო ტექსტი, არა პროდუქტის ფასი, ფასდაკლება ან ვადა.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {FLASH_CAMPAIGN_COPY_PRESETS.map(preset => (
                  <button key={preset.id} type="button" onClick={()=>commitDesign(applyFlashCampaignCopyPreset(designRef.current,preset.id))} className="min-h-11 rounded-xl border border-amber-400/30 bg-amber-400/5 px-3 py-2 text-left text-xs font-semibold text-amber-100 hover:bg-amber-400/15">{preset.label}</button>
                ))}
              </div>
              {[
                ['flashSaleTitle','აქციის სახელი',60,'მაგ. შავი პარასკევი'],
                ['flashSaleBadge','მცირე წარწერა',60,'მაგ. BLACK FRIDAY'],
                ['flashSaleSubtitle','აქციის აღწერა',120,'მოკლე აღწერა']
              ].map(([key,label,maxLength,placeholder])=>(
                <label key={key} className="block space-y-1 text-xs font-semibold text-slate-300">{label}
                  <input value={design.copy[key]} maxLength={maxLength} placeholder={placeholder} onChange={event=>updateGroup('copy',key,event.target.value)} className="min-h-11 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-white" />
                  <span className="block text-right text-[10px] font-normal text-slate-400">{design.copy[key].length}/{maxLength}</span>
                </label>
              ))}
              </section>
              <div className="border-t border-slate-700 pt-3 gs-flash-pro-group">
                <h4 data-gs-flash-group="theme" tabIndex={-1} className="mb-2 text-xs font-bold text-white">აქციის ვიზუალური თემა</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {FLASH_CAMPAIGN_THEMES.map(theme=>(
                    <button key={theme.id} data-flash-pro-theme={theme.id} type="button" aria-pressed={(design.flashCampaignTheme || 'inherit')===theme.id} onClick={()=>commitDesign({...designRef.current,flashCampaignTheme:theme.id})}
                      className="flex min-h-12 min-w-0 items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-300 aria-pressed:ring-2 aria-pressed:ring-amber-300"
                      style={{backgroundColor:theme.background,color:theme.ink,borderColor:theme.accent,'--flash-theme-bg':theme.background,'--flash-theme-ink':theme.ink,'--flash-theme-accent':theme.accent}}>
                      <span aria-hidden="true" className="h-4 w-4 shrink-0 rounded-full" style={{backgroundColor:theme.accent}}/>{theme.label}
                      {(design.flashCampaignTheme || 'inherit')===theme.id && <span className="ml-auto" aria-hidden="true">✓</span>}
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-[11px] leading-5 text-slate-400">თემა არ ცვლის ფასებს, ვადებს, სათაურსა და ინდივიდუალურად დაყენებულ ფერებს. მოქმედებს ყველა მოწყობილობაზე გამოქვეყნების შემდეგ.</p>
              </div>
              <div className="border-t border-slate-700 pt-3 gs-flash-pro-group">
                <h4 data-gs-flash-group="banner" tabIndex={-1} className="mb-2 text-xs font-bold text-white">სარეკლამო ბანერი და განლაგება</h4>
                <label className="block space-y-1 text-xs font-semibold text-slate-300">აქციის ფოტოს HTTPS ბმული
                  <input key={design.flashCampaignBanner || 'empty-banner'} disabled={heroImagePending} type="url" maxLength={2048} defaultValue={design.flashCampaignBanner?.startsWith('https:')?design.flashCampaignBanner:''} placeholder="https://…" onKeyDown={event=>{if(event.key==='Enter'){event.preventDefault();event.currentTarget.blur();}}} onBlur={event=>{
                    const raw=event.currentTarget.value.trim();
                    const value=normalizeFlashCampaignBanner(raw);
                    if(raw && (!value||!value.startsWith('https:'))){setSaveMessage('ფოტოს ბმული ვერ დადასტურდა — გამოიყენეთ უსაფრთხო HTTPS ბმული.');const previous=designRef.current.flashCampaignBanner||'';event.currentTarget.value=previous.startsWith('https:')?previous:'';return;}
                    if(value&&value!==(designRef.current.flashCampaignBanner || ''))commitDesign({...designRef.current,flashCampaignBanner:value});
                  }} className="min-h-11 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-white" />
                </label>
                <p className="text-xs text-slate-400">ბმულის მისაღებად დააჭირეთ Enter-ს ან გადადით სხვა ველზე. ფოტოს მოსაცილებლად გამოიყენეთ ცალკე ღილაკი.</p>
                <button type="button" disabled={heroImagePending||!design.flashCampaignBanner} onClick={()=>commitDesign({...designRef.current,flashCampaignBanner:''})} className="mt-2 min-h-11 rounded-lg border border-slate-600 px-3 text-xs text-slate-200 disabled:opacity-40">ბანერის მოცილება</button>
                <label className="mt-2 block text-xs font-semibold text-slate-300">ფოტოს ატვირთვა (JPG, PNG, WEBP · მაქს. 1 MB)
                  <input type="file" accept="image/jpeg,image/png,image/webp" disabled={heroImagePending||storefrontDraftBusy||storefrontPublishBusy||versionRestoreBusy} onChange={handleFlashBannerFileChange} className="mt-1 w-full min-w-0 rounded-lg border border-slate-700 bg-slate-950 p-2 text-xs text-slate-300"/>
                </label>
                <StudioImagePreview source={design.flashCampaignBanner||''} label="აქციის ბანერის მინიატურა" positionX={design.flashBannerAppearance?.positionX??50} positionY={design.flashBannerAppearance?.positionY??50} fit={design.flashBannerAppearance?.fit||'contain'}/>
                <p className="text-xs text-slate-400">მინიატურა ფოტოს პოზიციას აჩვენებს; მოწყობილობის სიმაღლე Live Preview-ში შეამოწმეთ.</p>
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {[['desktopHeight','კომპიუტერის სიმაღლე',80,360],['tabletHeight','ტაბლეტის სიმაღლე',80,360],['mobileHeight','მობილურის სიმაღლე',80,360],['positionX','ჰორიზონტალური პოზიცია (%)',0,100],['positionY','ვერტიკალური პოზიცია (%)',0,100],['radius','კუთხეების მომრგვალება',0,32]].map(([key,label,min,max])=><label key={key} className="min-w-0 text-xs text-slate-300">{label}
                    <input type="number" min={min} max={max} step="1" value={design.flashBannerAppearance?.[key]??''} placeholder="ავტომატური" onChange={event=>{const next={...designRef.current.flashBannerAppearance};if(event.target.value==='')delete next[key];else next[key]=Number(event.target.value);commitDesign({...designRef.current,flashBannerAppearance:next});}} className="mt-1 min-h-11 w-full rounded-lg border border-slate-700 bg-slate-950 px-2 text-white"/>
                  </label>)}
                  {[['fit','ფოტოს მორგება',[['cover','შევსება'],['contain','სრულად ჩვენება']]],['placement','ბანერის ადგილი',[['above','სათაურის ზემოთ'],['below','სათაურის ქვემოთ']]]].map(([key,label,options])=><label key={key} className="text-xs text-slate-300">{label}<select value={design.flashBannerAppearance?.[key]??''} onChange={event=>commitDesign({...designRef.current,flashBannerAppearance:{...designRef.current.flashBannerAppearance,[key]:event.target.value}})} className="mt-1 min-h-11 w-full rounded-lg border border-slate-700 bg-slate-950 px-2 text-white"><option value="">ნაგულისხმევი</option>{options.map(([id,name])=><option key={id} value={id}>{name}</option>)}</select></label>)}
                </div>
                <button type="button" onClick={()=>commitDesign({...designRef.current,flashBannerAppearance:{}})} className="mt-2 min-h-11 rounded-lg border border-slate-600 px-3 text-xs text-slate-300">ბანერის ზომების აღდგენა</button>
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {[['inherit','არსებული'],['grid','ბარათები'],['compact','კომპაქტური']].map(([id,label])=><button key={id} type="button" aria-pressed={(design.flashCampaignLayout || 'inherit')===id} onClick={()=>commitDesign({...designRef.current,flashCampaignLayout:id})} className="min-h-11 rounded-lg border border-slate-600 px-2 text-xs text-slate-200 aria-pressed:border-amber-300 aria-pressed:text-amber-200">{label}</button>)}
                </div>
                <p className="mt-2 text-[11px] text-slate-400">ბანერი მხოლოდ აქტიური აქციის დროს გამოჩნდება. განლაგება პროდუქტებს არ ცვლის.</p>
              </div>
              <div className="border-t border-slate-700 pt-3 gs-flash-pro-group">
                <h4 data-gs-flash-group="timer" tabIndex={-1} className="mb-2 text-xs font-bold text-white">უკუთვლის დიზაინი</h4>
                <div className="gs-flash-option-grid grid grid-cols-2 gap-2">
                  {FLASH_TIMER_STYLES.map(option=><button key={option.id} type="button" aria-pressed={(design.flashTimerStyle||'inherit')===option.id} onClick={()=>commitDesign({...designRef.current,flashTimerStyle:option.id})} className="min-w-0 min-h-16 rounded-xl border border-slate-600 px-2 py-2 text-xs text-slate-200 aria-pressed:border-amber-300 aria-pressed:text-amber-200">
                    <StudioFlashSample kind="timer" variant={option.id}/>
                    <span>{option.label}</span>
                  </button>)}
                </div>
                <label className="mt-2 flex min-h-11 items-center gap-2 text-xs font-semibold text-slate-300"><input type="checkbox" checked={design.flashTimerMotion==='reveal'} onChange={event=>commitDesign({...designRef.current,flashTimerMotion:event.target.checked?'reveal':'none'})}/> მსუბუქი გამოჩენის ანიმაცია</label>
                <p className="text-[11px] leading-5 text-slate-400">ანიმაცია მხოლოდ გამოჩენისას სრულდება; მოძრაობის შემცირების სისტემურ პარამეტრს პატივს სცემს. ვადა და უკუთვლის გამოთვლა უცვლელია.</p>
              </div>
              <div className="border-t border-slate-700 pt-3 gs-flash-pro-group">
                <h4 data-gs-flash-group="product" tabIndex={-1} className="mb-2 text-xs font-bold text-white">პროდუქტის პრემიუმ დიზაინი</h4>
                {FLASH_PRODUCT_APPEARANCE.map(group=><fieldset key={group.key} className="mb-3 min-w-0 space-y-2">
                  <legend className="mb-1 text-xs font-semibold text-slate-300">{group.label}</legend>
                  <div className="gs-flash-option-grid grid grid-cols-2 gap-2">
                    {group.options.map(([id,label])=><button key={id} type="button" aria-pressed={(design[group.key]||'inherit')===id} onClick={()=>commitDesign({...designRef.current,[group.key]:id})} className="min-h-11 min-w-0 rounded-lg border border-slate-600 px-2 py-2 text-xs text-slate-200 break-words aria-pressed:border-amber-300 aria-pressed:text-amber-200"><StudioFlashSample kind={group.key} variant={id}/><span>{label}</span></button>)}
                  </div>
                </fieldset>)}
                <fieldset className="mt-3 min-w-0 space-y-2 border-t border-slate-700 pt-3">
                  <legend className="text-xs font-semibold text-slate-300">ფასდაკლების სტიკერი მოწყობილობის მიხედვით</legend>
                  {['mobile','tablet'].map(viewport=><label key={viewport} className="block min-w-0 text-xs text-slate-300">
                    {viewport==='mobile'?'მობილურის სტიკერი':'ტაბლეტის სტიკერი'}
                    <select value={design.responsive?.[viewport]?.flashDiscountStyle||'inherit'} onChange={event=>{
                      const current=designRef.current;
                      commitDesign({...current,responsive:{...current.responsive,[viewport]:{...current.responsive?.[viewport],flashDiscountStyle:event.target.value}}});
                    }} className="mt-1 min-h-11 w-full rounded-lg border border-slate-600 bg-slate-950 px-2 text-slate-100">
                      {FLASH_PRODUCT_APPEARANCE.find(group=>group.key==='flashDiscountStyle').options.map(([id,label])=><option key={id} value={id}>{id==='inherit'?'კომპიუტერის სტილის გამოყენება':label}</option>)}
                    </select>
                  </label>)}
                  <p className="text-[11px] leading-5 text-slate-400">აირჩიეთ შესაბამისი Preview რეჟიმი შედეგის სანახავად. კომპიუტერის არჩევანი უცვლელი რჩება.</p>
                </fieldset>
                <p className="text-[11px] leading-5 text-slate-400">სამივე ელემენტის სტილი დამოუკიდებელია. ინდივიდუალურად დაყენებული ფერები და ზომები უპირატესია. ფასები, მარაგი და კალათის მოქმედებები უცვლელია.</p>
              </div>
              <div className="border-t border-slate-700 pt-3 gs-flash-pro-group">
                <h4 data-gs-flash-group="elements" tabIndex={-1} className="mb-2 text-xs font-bold text-white">აქციის ელემენტების დეტალური გაფორმება</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {['flashSale','flashSale.title','flashSale.badge','flashSale.description','flashSale.card','flashSale.image','flashSale.timer','flashSale.discount','flashSale.button'].map(id=>(
                    <button key={id} type="button" aria-pressed={selectedElement?.id===id} onClick={()=>selectElementFromTree(id)} className="min-h-11 rounded-lg border border-slate-600 px-3 py-2 text-left text-xs font-semibold text-slate-200 aria-pressed:border-emerald-300 aria-pressed:text-emerald-200">{VISUAL_EDITOR_TARGETS[id].label}</button>
                  ))}
                </div>
                <p className="mt-2 text-[11px] leading-5 text-slate-400">აირჩიეთ ელემენტი და გამოიყენეთ პირდაპირი რედაქტორის ფერები, ზომები და მოწყობილობის რეჟიმები. პროდუქტის მონაცემები და ფასდაკლების გამოთვლა უცვლელია.</p>
              </div>
              <button type="button" onClick={()=>commitDesign(applyFlashCampaignCopyPreset(designRef.current,'reset'))} className="min-h-11 rounded-xl border border-slate-700 px-3 py-2 text-xs font-semibold text-slate-300">ნაგულისხმევი ტექსტების აღდგენა</button>
              <p className="text-[11px] leading-5 text-slate-400">ტექსტები საერთო ვიზუალურ მონახაზში ინახება. გამოქვეყნების შემდეგ ყველა მოწყობილობაზე გამოჩნდება, როცა აქტიური აქცია არსებობს.</p>
            </div>
          </details>);
  return (
    <section data-gs-flash-editor={campaignOnly?'true':undefined} className="gs-storefront-visual-editor space-y-5" aria-labelledby="gs-visual-editor-title">
      <style>{`
        .gs-storefront-visual-editor .gs-draft-status-panel {
          min-inline-size:0; padding:10px; border:1px solid var(--av-border,#cbd5e1); border-radius:12px;
          background:var(--av-surface,#fff); color:var(--av-text,#172b38);
          box-shadow:0 2px 0 rgba(15,23,42,.09),0 5px 12px rgba(15,23,42,.08); overflow-wrap:anywhere;
        }
        .gs-storefront-visual-editor .gs-draft-status-panel[data-draft-state="dirty"] {border-inline-start:4px solid #b77924;}
        .gs-storefront-visual-editor .gs-draft-status-panel[data-draft-state="clean"] {border-inline-start:4px solid #126b59;}
        .gs-storefront-visual-editor .gs-draft-status-panel[data-draft-state="busy"] {border-inline-start:4px solid #52749a;}
        .gs-storefront-visual-editor .gs-draft-status-metrics {
          display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,110px),1fr)); gap:6px;
        }
        .gs-storefront-visual-editor .gs-draft-status-metrics > div {
          min-width:0; padding:7px; border-radius:8px; background:var(--av-inset,#edf3f6);
          box-shadow:inset 0 1px 3px rgba(15,23,42,.08); overflow-wrap:anywhere;
        }
        .gs-storefront-visual-editor .gs-draft-status-metrics b {display:block; font-size:16px; font-variant-numeric:tabular-nums;}
        .gs-storefront-visual-editor .gs-version-search input {display:block;width:100%;max-width:100%;min-width:0;box-sizing:border-box;min-height:44px;}
      `}</style>
      <header className="admin-unified-editor-header min-w-0 border">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
          <div className="min-w-0">
            <p className="text-[10px] font-black uppercase tracking-[.2em] text-emerald-300">GEOSTORE / VISUAL STUDIO</p>
            <h2 id="gs-visual-editor-title" className="mt-1 text-xl font-black text-white">{campaignOnly?'აქციის ვიზუალური რედაქტორი':'მთავარი გვერდის ვიზუალური რედაქტორი'}</h2>
            <p className="mt-1 text-xs leading-5 text-slate-400">ცვლილებები ჯერ მხოლოდ მონახაზში ინახება. გამოქვეყნება ცალკე მოქმედებაა.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={undo} disabled={historyIndex <= 0} className="rounded-xl border border-slate-600 px-3 py-2 text-xs font-bold text-slate-200 disabled:opacity-35"><RotateCcw className="mr-1 inline h-3.5 w-3.5" /> გაუქმება</button>
            <button type="button" onClick={redo} disabled={historyIndex >= history.length - 1} className="rounded-xl border border-slate-600 px-3 py-2 text-xs font-bold text-slate-200 disabled:opacity-35"><RotateCw className="mr-1 inline h-3.5 w-3.5" /> გამეორება</button>
            {!campaignOnly&&<button type="button" onClick={resetDesign} className="admin-storefront-reset rounded-xl border px-3 py-2 text-xs font-bold">ვიზუალური Reset</button>}
          </div>
        </div>
        {heroImagePending && <p role="status" className="mt-2 text-xs text-amber-200">ფოტო იტვირთება — შენახვა დროებით შეჩერებულია.</p>}
        {saveMessage && <p data-admin-pro-editor-save role={/ვერ |შეუნახავი|არ დადასტურდა|ხელახლა შეინახეთ|ჯერ შეინახეთ|აირჩიეთ JPG|ფოტოს წაკითხვა შეწყდა/.test(saveMessage) ? 'alert' : 'status'} aria-live={/ვერ |შეუნახავი|არ დადასტურდა|ხელახლა შეინახეთ|ჯერ შეინახეთ|აირჩიეთ JPG|ფოტოს წაკითხვა შეწყდა/.test(saveMessage) ? 'assertive' : 'polite'} className={`mt-3 rounded-xl border px-3 py-2 text-xs ${/ვერ |შეუნახავი|არ დადასტურდა|ხელახლა შეინახეთ|ჯერ შეინახეთ|აირჩიეთ JPG|ფოტოს წაკითხვა შეწყდა/.test(saveMessage) ? 'border-rose-400/40 bg-rose-950/40 text-rose-200' : 'border-emerald-400/20 bg-slate-950/70 text-emerald-200'}`}>{saveMessage}</p>}
      </header>

      <div className="gs-draft-status-panel space-y-2" data-draft-state={localDraftOperation||heroImagePending||storefrontDraftBusy||storefrontPublishBusy?'busy':localDraftDirty?'dirty':'clean'}>
        <h3 className="text-xs font-bold">მონახაზის მდგომარეობა</h3>
        <p role="status" className="text-sm font-bold">{localDraftOperation==='restore'?'ვერსია აღდგება…':localDraftOperation==='publish'||storefrontPublishBusy?'გამოქვეყნება მიმდინარეობს…':localDraftOperation==='save'||storefrontDraftBusy?'მონახაზი ინახება…':heroImagePending?'ფოტო იტვირთება…':localDraftDirty?'შეუნახავი ადგილობრივი ცვლილებებია':'ამ რედაქტორში შეუნახავი ცვლილება არ არის'}</p>
        {!campaignOnly&&<div className="gs-draft-status-metrics text-xs">
          <div><b>{historyIndex}</b>გასაუქმებელი ნაბიჯი</div>
          <div><b>{Math.max(0,history.length-1-historyIndex)}</b>გასამეორებელი ნაბიჯი</div>
          <div><b>{Object.keys(pendingTextEditsRef.current).length}</b>შეცვლილი ტექსტი / პარამეტრი</div>
        </div>}
        {lastLocalDraftSave!==null&&<p className="text-xs text-slate-400">ბოლო დადასტურებული შენახვა ამ სესიაში: {new Date(lastLocalDraftSave).toLocaleString('ka-GE')}</p>}
        <p className="text-xs text-slate-400">Undo/Redo მხოლოდ ვიზუალურ ცვლილებებს მოიცავს. მონახაზის შენახვა საიტზე გამოქვეყნებას არ ნიშნავს.</p>
      </div>

      {/* Keep save/publish reachable above the long phone preview. Real handlers and server guards are shared. */}
      <div className="gs-visual-editor-mobile-actions sticky top-2 z-30 grid grid-cols-2 gap-2 border p-2 md:hidden" data-admin-unified-editor-actions="mobile" role="group" aria-label="მობილური მონახაზის მოქმედებები">
        <button type="button" onClick={saveDraft} disabled={heroImagePending || storefrontDraftBusy || storefrontPublishBusy || versionRestoreBusy} className="flex min-h-11 items-center justify-center gap-1.5 rounded-lg bg-emerald-400 px-2 py-2.5 text-xs font-black text-slate-950 disabled:opacity-50"><Save className="h-4 w-4" />{storefrontDraftBusy ? 'ინახება…' : 'მონახაზის შენახვა'}</button>
        <button type="button" onClick={publish} disabled={heroImagePending || !isOwner || storefrontDraftBusy || storefrontPublishBusy || versionRestoreBusy} title={!isOwner ? 'გამოქვეყნება მხოლოდ მთავარ ადმინისტრატორს შეუძლია' : ''} className="flex min-h-11 items-center justify-center gap-1.5 rounded-lg border border-amber-300/50 bg-amber-300 px-2 py-2.5 text-xs font-black text-slate-950 disabled:opacity-40"><Upload className="h-4 w-4" />{storefrontPublishBusy ? 'ქვეყნდება…' : 'გამოქვეყნება'}</button>
      </div>

      <div data-admin-unified-editor-actions="desktop" role="group" aria-label="მონახაზის მოქმედებები" className="hidden md:sticky md:top-2 md:z-20 md:grid grid-cols-1 sm:grid-cols-2 gap-2 border p-3">
            <button type="button" onClick={saveDraft} disabled={heroImagePending || storefrontDraftBusy || storefrontPublishBusy || versionRestoreBusy} className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-emerald-400 px-4 py-3 text-xs font-black text-slate-950 disabled:opacity-50"><Save className="h-4 w-4" /> {storefrontDraftBusy ? 'ინახება…' : 'მონახაზის შენახვა'}</button>
            <button type="button" onClick={publish} disabled={heroImagePending || !isOwner || storefrontDraftBusy || storefrontPublishBusy || versionRestoreBusy} title={!isOwner ? 'გამოქვეყნება მხოლოდ მთავარ ადმინისტრატორს შეუძლია' : ''} className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-amber-300/50 bg-amber-300 px-4 py-3 text-xs font-black text-slate-950 disabled:opacity-40"><Upload className="h-4 w-4" /> {storefrontPublishBusy ? 'ქვეყნდება…' : 'გამოქვეყნება'}</button>
          </div>
      {!campaignOnly && <section data-admin-shopping-modes className="min-w-0 rounded-xl border border-slate-700 bg-slate-900/80 p-4 space-y-3" aria-labelledby="gs-shopping-mode-admin-title">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 id="gs-shopping-mode-admin-title" className="text-sm font-bold text-white">შოპინგის რეჟიმები და ძველი დიზაინი</h3>
            <p className="mt-1 text-xs leading-5 text-slate-400">აირჩიეთ მომხმარებლებისთვის ორი რეჟიმი ან არსებული დიზაინი. პროდუქტები, ფასები და შეკვეთები უცვლელია.</p>
          </div>
          <span data-admin-shopping-published className="rounded-lg border border-slate-600 px-2.5 py-1.5 text-xs text-slate-200">{publishedShoppingModeSettings == null ? 'გამოქვეყნებული სტატუსი უცნობია' : publishedShoppingEnabled ? 'გამოქვეყნებულია: ორი რეჟიმი' : 'გამოქვეყნებულია: ძველი დიზაინი'}</span>
        </div>
        <div role="group" aria-label="შოპინგის რეჟიმების მონახაზი" className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {[{enabled:true,label:'ორი რეჟიმის ჩართვა',hint:'აღმოჩენა და სწრაფი შოპინგი'},{enabled:false,label:'ძველი დიზაინის დაბრუნება',hint:'არსებული გამოქვეყნებული დიზაინის სტილები'}].map(option=><button key={String(option.enabled)} type="button" data-admin-shopping-choice={String(option.enabled)} aria-pressed={draftShoppingEnabled===option.enabled} disabled={!isOwner||shoppingModeBusy||typeof setSiteSettings!=='function'} onClick={()=>changeDraftShoppingMode(option.enabled)} className="min-h-11 min-w-0 rounded-lg border border-slate-600 px-3 py-2 text-left text-xs text-slate-200 aria-pressed:border-emerald-400 aria-pressed:bg-emerald-400/10 disabled:opacity-50"><strong className="block break-words">{option.label}</strong><span className="mt-1 block break-words text-[11px] text-slate-400">{option.hint}</span></button>)}
        </div>
        <p data-admin-shopping-draft role="status" className="text-xs leading-5 text-slate-300">მონახაზი: {draftShoppingEnabled?'ორი რეჟიმი':'ძველი დიზაინი'}. {draftShoppingEnabled!==publishedShoppingEnabled?'გამოქვეყნებული დიზაინი ჯერ არ შეცვლილა. ':''}{isOwner?'შეინახეთ მონახაზი და დააჭირეთ გამოქვეყნებას. ამ მოქმედებას ახალი Deployment არ სჭირდება; ღია გვერდებზე განახლება შეიძლება დაყოვნდეს.':'რეჟიმების შეცვლა და გამოქვეყნება მხოლოდ მთავარ ადმინისტრატორს შეუძლია.'}</p>
        <p className="text-[11px] leading-5 text-slate-400">ეს არჩევანი თიშავს მხოლოდ ახალ შოპინგის რეჟიმებს. სხვა დიზაინის ისტორიული ვერსიის აღსადგენად გამოიყენეთ ქვემოთ არსებული ვერსიების ისტორია. გამოქვეყნება მოიცავს მთელ მიმდინარე მონახაზს.</p>
      </section>}
      {!campaignOnly && <div className="gs-studio-local-toolbar gs-studio-mode-picker" role="group" aria-label="რედაქტირების რეჟიმი">
        <div className="gs-studio-mode-heading">
          <h3 className="text-sm font-bold">რედაქტირების რეჟიმი</h3>
          <p className="text-xs">აირჩიეთ თქვენთვის მოსახერხებელი სამუშაო სივრცე.</p>
        </div>
        <button type="button" data-gs-studio-mode="quick" aria-pressed={studioMode === 'quick'} onClick={() => setStudioMode('quick')}>
          <Layout aria-hidden="true" className="h-4 w-4 shrink-0"/>
          <span><strong>მარტივი</strong><small>{QUICK_STUDIO_GROUPS.length} ძირითადი ჯგუფი</small></span>
        </button>
        <button type="button" data-gs-studio-mode="pro" aria-pressed={studioMode === 'pro'} onClick={() => setStudioMode('pro')}>
          <Palette aria-hidden="true" className="h-4 w-4 shrink-0"/>
          <span><strong>PRO</strong><small>{controlGroupCount} სრული ჯგუფი</small></span>
        </button>
        <p className="gs-studio-selection-note" role="status">{studioMode === 'quick' ? 'მარტივი რეჟიმი: ტექსტები, აქციები, ფერები, ფოტო და სექციები. ძებნა ყველა ჯგუფში მუშაობს.' : 'PRO რეჟიმი: ყველა ჯგუფი, დეტალური ზომები და საკუთარი სექციების კონსტრუქტორი.'} რეჟიმის შეცვლა მონახაზს არ ცვლის.</p>
      </div>}
      <nav className="admin-unified-editor-jumps" aria-label="ვიზუალური რედაქტორის სწრაფი გადასვლები">
        {[[ 'controls','პარამეტრები' ],['preview','წინასწარი ნახვა']].map(([key,label]) => (
          <button key={key} type="button" onClick={event => jumpToWorkspace(event,key)}>{label}</button>
        ))}
      </nav>

      <details className="rounded-2xl border border-sky-400/25 bg-slate-900/80 p-4" hidden={campaignOnly} aria-label="გამოქვეყნებული ვერსიების ისტორია" data-admin-pro-editor-history>
        <summary className="flex min-h-11 cursor-pointer list-none flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-black text-white">გამოქვეყნებული ვერსიების ისტორია</h3>
            <p className="mt-1 text-[10px] leading-4 text-slate-400">შეამოწმეთ წინა გამოქვეყნებები და საჭიროებისას აღადგინეთ მონახაზში. აღდგენა საიტს არ აქვეყნებს.</p>
          </div>
          <span className="rounded-full border border-slate-700 px-2.5 py-1 text-[10px] font-bold text-slate-300">{versionHistory.length} / 20</span>
        </summary>
        <div className="mt-3 space-y-3">
        {versionHistory.length>0&&<div className="gs-version-search space-y-1">
          <label className="block text-xs font-semibold">ვერსიის ძებნა
            <input type="search" value={versionSearch} onChange={event=>setVersionSearch(event.target.value)} className="mt-1 rounded-lg border border-slate-600 bg-slate-950 px-3 py-2 text-base text-white" placeholder="ვერსიის სახელი"/>
          </label>
          <p className="text-xs text-slate-400" role="status">{filteredVersionHistory.length} / {versionHistory.length} ვერსია</p>
          {filteredVersionHistory.length===0&&<p className="text-xs text-slate-400">ვერსია ვერ მოიძებნა.</p>}
          {versionSearch&&<button type="button" onClick={()=>setVersionSearch('')} className="min-h-11 rounded-lg border border-slate-600 px-3 text-xs text-slate-200">ძებნის გასუფთავება</button>}
        </div>}
        {versionHistoryLoading && <p role="status" className="text-xs text-slate-400">ისტორია იტვირთება…</p>}
        {versionHistoryError && <p role="alert" className="rounded-lg border border-rose-500/30 bg-rose-950/30 p-2 text-xs text-rose-200">{versionHistoryError}</p>}
        {!versionHistoryLoading && !versionHistory.length && !versionHistoryError && <p className="rounded-xl border border-dashed border-slate-700 p-3 text-xs text-slate-400">გამოქვეყნებული ვერსიები ჯერ არ არის.</p>}
        {versionHistory.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
            {filteredVersionHistory.map(version => (
              <div key={version.id} className={selectedVersionId === version.id ? 'rounded-xl border border-sky-300/60 bg-sky-950/30 p-3 space-y-2' : 'rounded-xl border border-slate-700 bg-slate-950/50 p-3 space-y-2'}>
                <div className="min-w-0">
                  <p className="break-words text-xs font-bold text-slate-100">{version.version_label || 'გამოქვეყნებული ვერსია'}</p>
                  <p className="mt-1 text-[10px] text-slate-400">{version.created_at ? new Date(version.created_at).toLocaleString('ka-GE') : 'თარიღი უცნობია'}</p>
                </div>
                <button type="button" onClick={() => inspectStorefrontVersion(version.id)} className="w-full rounded-lg border border-slate-600 px-3 py-2 text-[10px] font-bold text-slate-200 hover:border-sky-300/60">დეტალების ნახვა</button>
                {selectedVersionId === version.id && selectedVersionSnapshot?.snapshot && (
                  <div className="space-y-2 border-t border-slate-700 pt-2">
                    <p className="text-[10px] text-slate-300">კატეგორიები: {Array.isArray(selectedVersionSnapshot.snapshot.categories) ? selectedVersionSnapshot.snapshot.categories.length : 0} · ბანერები: {Array.isArray(selectedVersionSnapshot.snapshot.banners) ? selectedVersionSnapshot.snapshot.banners.length : 0}</p>
                    <p className="break-words text-[10px] text-slate-400">მაღაზია: {selectedVersionSnapshot.snapshot.siteSettings?.storeName || '—'} · მთავარი სათაური: {selectedVersionSnapshot.snapshot.siteSettings?.heroTitle || '—'}</p>
                    {selectedVersionDiff && (
                      <div className="rounded-lg border border-slate-700 bg-slate-950/70 p-3 space-y-2" aria-live="polite">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="text-[11px] font-black text-white">მიმდინარე მონახაზთან შედარება</p>
                          <span className={selectedVersionDiff.unchanged ? 'rounded-full bg-emerald-400/15 px-2 py-1 text-[10px] font-bold text-emerald-200' : 'rounded-full bg-amber-400/15 px-2 py-1 text-[10px] font-bold text-amber-200'}>{selectedVersionDiff.unchanged ? 'განსხვავება არ არის' : selectedVersionDiff.changedCount + ' ცვლილება'}</span>
                        </div>
                        {selectedVersionDiff.unchanged ? (
                          <p className="text-[10px] leading-4 text-emerald-200">არჩეული გამოქვეყნებული ვერსია და მიმდინარე მონახაზი იდენტურია.</p>
                        ) : (
                          <div className="max-h-72 space-y-2 overflow-y-auto pr-1">
                            {selectedVersionDiff.differences.map(change => (
                              <div key={change.path} className="rounded-lg border border-slate-800 bg-slate-900/80 p-2">
                                <p className="break-all text-[10px] font-bold text-sky-200">{change.path}</p>
                                <p className="mt-1 break-words text-[10px] text-slate-400"><span className="text-slate-500">გამოქვეყნებული:</span> {formatSnapshotDiffValue(change.published)}</p>
                                <p className="mt-1 break-words text-[10px] text-amber-100"><span className="text-slate-500">მონახაზი:</span> {formatSnapshotDiffValue(change.draft)}</p>
                              </div>
                            ))}
                            {selectedVersionDiff.truncated && <p className="text-[10px] text-slate-400">ნაჩვენებია პირველი 60 განსხვავება, სულ: {selectedVersionDiff.changedCount}.</p>}
                          </div>
                        )}
                      </div>
                    )}
                    {localDraftDirty&&<p className="text-xs text-amber-200">აღდგენამდე შეინახეთ მიმდინარე მონახაზი.</p>}
                    <button type="button" onClick={restoreSelectedStorefrontVersion} disabled={localDraftDirty || heroImagePending || versionRestoreBusy || storefrontDraftBusy || storefrontPublishBusy || typeof onRestoreStorefrontVersion !== 'function'} className="w-full rounded-lg bg-sky-300 px-3 py-2.5 text-[10px] font-black text-slate-950 disabled:opacity-50">{versionRestoreBusy ? 'მონახაზში აღდგენა…' : 'ამ ვერსიის მონახაზში აღდგენა'}</button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
        </div>
      </details>

      {!campaignOnly && <style>{`
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) [data-gs-studio-workspace] {
          gap: 12px; grid-template-columns: minmax(0,1fr);
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-local-toolbar {
          display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
          gap: 8px; padding: 8px; margin-block-end: 10px; min-inline-size: 0;
          color: var(--av-text,#172b38); background: var(--av-surface,#fff);
          border: 1px solid var(--av-border,#d1dce4); border-radius: 12px;
          box-shadow: 0 2px 0 rgba(15,23,42,.08),0 5px 12px rgba(15,23,42,.08);
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-local-toolbar > button {
          display: flex; justify-content: center; align-items: center; gap: 6px; flex: 1 1 132px;
          min-inline-size: 0; max-inline-size: 100%; min-height: 44px; padding: 7px 10px;
          border-radius: 9px; border: 1px solid var(--av-border,#c5d2dc);
          background: var(--av-inset,#edf3f6); color: var(--av-text,#172b38);
          font-size: 12px; font-weight: 700; line-height: 1.4; white-space: normal;
          overflow-wrap: break-word; box-shadow: 0 2px 0 rgba(15,23,42,.10);
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-local-toolbar > button[aria-pressed="true"] {
          color: #fff !important; -webkit-text-fill-color: currentColor !important;
          background: #126b59 !important; border-color: #126b59 !important;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-local-toolbar > button:focus-visible {
          outline: 2px solid var(--av-focus,#126b59); outline-offset: 2px;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-selection-note {
          flex: 1 1 100%; font-size: 12px; line-height: 1.5; overflow-wrap: anywhere;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-mode-picker {
          display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 8px;
          padding: 10px; margin-block-end: 0;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-mode-heading,
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-mode-picker > .gs-studio-selection-note {
          grid-column: 1 / -1; min-inline-size: 0; margin: 0;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-mode-heading p {
          color: var(--av-muted,#526574); line-height: 1.5;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-mode-picker > button {
          justify-content: flex-start; text-align: start; min-height: 56px;
          padding: 8px 10px; gap: 8px;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-mode-picker > button > span {
          min-inline-size: 0;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-mode-picker > button :is(strong,small) {
          display: block; color: inherit !important; -webkit-text-fill-color: currentColor !important;
          overflow-wrap: break-word;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-mode-picker > button small {
          font-size: 11px; font-weight: 500; line-height: 1.4;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-viewport-panel {
          display: grid; grid-template-columns: repeat(auto-fit,minmax(min(100%,200px),1fr));
          gap: 8px; align-items: center; padding: 10px; margin-block-end: 10px;
          border: 1px solid var(--av-border,#d1dce4); border-radius: 12px;
          color: var(--av-text,#172b38); background: var(--av-surface,#fff);
          box-shadow: 0 2px 0 rgba(15,23,42,.08), 0 6px 14px rgba(15,23,42,.08);
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-viewport-panel > label {
          min-inline-size: 0; max-inline-size: 100%; font-size: 12px; font-weight: 700; line-height: 1.5;
          overflow-wrap: anywhere;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-viewport-panel select {
          display: block; width: 100%; min-inline-size: 0; max-inline-size: 100%; min-height: 44px;
          box-sizing: border-box; margin-block-start: 4px; padding: 6px 8px; border-radius: 8px;
          border: 1px solid var(--av-border,#d1dce4);
          background: var(--av-inset,#edf3f6); color: var(--av-text,#172b38);
          font-size: 16px;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-viewport-panel select:focus-visible {
          outline: 2px solid var(--av-focus,#126b59); outline-offset: 2px;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-viewport-reading {
          min-inline-size: 0; padding: 8px; border-radius: 8px; line-height: 1.5;
          background: var(--av-inset,#edf3f6); box-shadow: inset 0 1px 3px rgba(15,23,42,.08);
          overflow-wrap: break-word;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-viewport-reading strong {
          display: block; font-size: 17px; font-variant-numeric: tabular-nums;
          color: var(--av-text,#172b38) !important; -webkit-text-fill-color: currentColor !important;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-viewport-panel > p {
          grid-column: 1 / -1; margin: 0; font-size: 12px; line-height: 1.5;
          color: var(--av-muted,#526574);
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-text-count {
          display:block; text-align:end; font-size:11px; line-height:1.3; font-variant-numeric:tabular-nums;
          color:var(--av-muted,#526574) !important; -webkit-text-fill-color:currentColor !important;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-edit-grid {
          display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr)); gap:8px;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-edit-grid > label {
          min-inline-size:0; max-inline-size:100%; overflow-wrap:anywhere;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-edit-grid > label > :is(input,textarea,select) {
          box-sizing:border-box; max-inline-size:100%; min-inline-size:0;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-range-control > span:first-child {
          flex-wrap:wrap; gap:4px; overflow-wrap:anywhere;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-range-bounds {
          display:flex; justify-content:space-between; gap:4px; font-size:10px; font-variant-numeric:tabular-nums;
          color:var(--av-muted,#526574) !important; -webkit-text-fill-color:currentColor !important;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-color-analysis,
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-font-specimen {
          min-inline-size:0; padding:10px; border:1px solid var(--av-border,#cbd5e1); border-radius:12px;
          background:var(--av-surface,#fff); box-shadow:0 2px 0 rgba(15,23,42,.08),0 5px 12px rgba(15,23,42,.08);
          overflow-wrap:anywhere;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-color-row {
          display:grid; grid-template-columns:minmax(0,1fr) auto; align-items:center; gap:8px;
          padding:7px 0; border-block-end:1px solid var(--av-border,#cbd5e1);
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-color-row > span:last-child {
          font-size:11px; font-weight:700; padding:4px 6px; border-radius:6px;
          color:#14594a !important; background:#dff3eb !important; -webkit-text-fill-color:currentColor !important;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-color-row[data-contrast="low"] > span:last-child {
          color:#754300 !important; background:#fff0cc !important;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-color-row[data-contrast="unknown"] > span:last-child {
          color:var(--av-text,#172b38) !important; background:var(--av-inset,#edf3f6) !important;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-font-sample {
          padding:10px; border-radius:8px; border:1px solid var(--av-border,#cbd5e1); background:var(--av-inset,#edf3f6);
          color:var(--av-text,#172b38); line-height:1.5; overflow-wrap:anywhere;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-photo-card,
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-photo-url {
          min-inline-size:0; padding:10px; border:1px solid var(--av-border,#cbd5e1);
          border-radius:12px; background:var(--av-surface,#fff); color:var(--av-text,#172b38);
          box-shadow:0 2px 0 rgba(15,23,42,.08),0 6px 14px rgba(15,23,42,.08); overflow-wrap:anywhere;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-photo-url label,
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-photo-url input {
          min-inline-size:0; max-inline-size:100%; box-sizing:border-box;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-photo-positions {
          display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,80px),1fr)); gap:6px;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-photo-positions button {
          min-inline-size:0; min-height:44px; padding:6px; border-radius:8px; border:1px solid var(--av-border,#cbd5e1);
          background:var(--av-inset,#edf3f6); color:var(--av-text,#172b38); font-size:12px; font-weight:700;
          box-shadow:0 2px 0 rgba(15,23,42,.08); overflow-wrap:anywhere;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-photo-positions button[aria-pressed="true"] {
          background:#126b59 !important; color:#fff !important; -webkit-text-fill-color:currentColor !important;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-section-map,
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-section-move {
          padding:10px; border:1px solid var(--av-border,#cbd5e1); border-radius:12px;
          background:var(--av-surface,#fff); color:var(--av-text,#172b38);
          box-shadow:0 2px 0 rgba(15,23,42,.08),0 5px 12px rgba(15,23,42,.08); min-inline-size:0;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-section-map-list {
          display:grid; gap:5px; margin:0; padding:0; list-style:none;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-section-map-list > li {
          display:grid; grid-template-columns:22px minmax(0,1fr) auto; align-items:center;
          gap:6px; padding:6px; border:1px solid var(--av-border,#cbd5e1); border-radius:7px;
          background:var(--av-inset,#edf3f6); box-shadow:0 2px 0 rgba(15,23,42,.08);
          font-size:11px; line-height:1.5; overflow-wrap:anywhere;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-section-map-list > li[data-section-visible="false"] {
          border-style:dashed;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-section-number {
          display:grid; place-items:center; width:22px; height:22px; border-radius:5px;
          background:#126b59; color:#fff !important; -webkit-text-fill-color:currentColor !important;
          font-weight:800; font-variant-numeric:tabular-nums;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-section-move label {
          display:block; min-inline-size:0; overflow-wrap:anywhere;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-section-move select {
          display:block; width:100%; min-inline-size:0; max-inline-size:100%; box-sizing:border-box;
          min-height:44px; margin-top:4px; padding:6px; border:1px solid var(--av-border,#cbd5e1); border-radius:8px;
          background:var(--av-inset,#edf3f6); color:var(--av-text,#172b38); font-size:16px;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-section-row {
          display:grid; grid-template-columns:auto minmax(0,1fr) auto auto;
          gap:6px; align-items:center; min-inline-size:0;
          box-shadow:0 2px 0 rgba(15,23,42,.08);
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-section-row > span {
          overflow-wrap:anywhere; line-height:1.5;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-section-row > button {
          min-width:44px; min-height:44px; display:grid; place-items:center;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-element-search,
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-element-style-overview {
          min-inline-size:0; padding:10px; border:1px solid var(--av-border,#cbd5e1);
          border-radius:12px; background:var(--av-surface,#fff); color:var(--av-text,#172b38);
          box-shadow:0 2px 0 rgba(15,23,42,.09),0 5px 12px rgba(15,23,42,.08);
          overflow-wrap:anywhere;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-element-search input {
          display:block; width:100%; min-width:0; max-width:100%; box-sizing:border-box; min-height:44px;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-element-results {
          display:grid; grid-template-columns:minmax(0,1fr); gap:5px; max-height:260px; overflow-y:auto;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-element-style-jumps {
          display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,104px),1fr)); gap:6px;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) :is(.gs-element-results,.gs-element-style-jumps) > button {
          min-inline-size:0; min-height:44px; padding:6px; border-radius:8px; white-space:normal; overflow-wrap:anywhere;
          background:var(--av-inset,#edf3f6); color:var(--av-text,#172b38); border:1px solid var(--av-border,#cbd5e1);
          font-size:12px; font-weight:700; box-shadow:0 2px 0 rgba(15,23,42,.09);
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-element-results > button[aria-pressed="true"] {
          background:#126b59 !important; color:#fff !important; -webkit-text-fill-color:currentColor !important;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) [data-gs-element-style-group] {
          scroll-margin-top:100px; padding-block-start:6px; border-block-start:1px solid var(--av-border,#cbd5e1);
          font-size:12px; line-height:1.5; overflow-wrap:anywhere;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) [data-gs-element-style-group]:focus-visible,
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) :is(.gs-element-results,.gs-element-style-jumps) > button:focus-visible {
          outline:2px solid var(--av-focus,#126b59); outline-offset:2px;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-element-style-counts {
          display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,110px),1fr)); gap:6px;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-element-style-counts > span {
          display:block; padding:7px; border-radius:8px; background:var(--av-inset,#edf3f6); font-size:11px; line-height:1.4;
          box-shadow:inset 0 1px 3px rgba(15,23,42,.08);
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-element-style-counts b {
          display:block; font-size:18px; font-variant-numeric:tabular-nums;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) [data-gs-element-inspector] > .grid {
          grid-template-columns:repeat(auto-fit,minmax(min(100%,140px),1fr));
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) [data-gs-element-inspector] label {
          min-width:0; max-width:100%; overflow-wrap:anywhere;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) [data-gs-element-inspector] label > span.flex {
          flex-wrap:wrap; gap:4px;
        }
        /* Measure the editor workspace, not the full browser window. */
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) {
          container-name: gs-studio;
          container-type: inline-size;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) [data-gs-studio-workspace] > aside {
          container-name: gs-studio-controls;
          container-type: inline-size;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-visual-editor-controls :is(input:not([type="checkbox"]):not([type="radio"]):not([type="color"]),select,textarea),
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) [data-admin-pro-editor-history] input {
          min-inline-size:0; max-inline-size:100%; box-sizing:border-box;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-visual-editor-controls :is(input:not([type="checkbox"]):not([type="radio"]):not([type="color"]):not([type="range"]):not([type="file"]),select,textarea) {
          font-size:16px; min-block-size:44px;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-visual-editor-controls :is(label,summary) {
          overflow-wrap:anywhere;
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-section-map-list > li {
          grid-template-columns:22px minmax(0,1fr) minmax(0,max-content);
        }
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-local-toolbar > button,
        .gs-storefront-visual-editor:not([data-gs-flash-editor]) [data-admin-pro-editor-history] button {
          max-inline-size:100%; min-inline-size:0; min-height:44px; white-space:normal; overflow-wrap:anywhere;
        }
        @container gs-studio-controls (max-width: 300px) {
          .gs-storefront-visual-editor:not([data-gs-flash-editor]) [data-gs-element-inspector] > .grid {
            grid-template-columns:minmax(0,1fr);
          }
          .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-section-row {
            grid-template-columns: auto minmax(0,1fr) auto auto; gap:4px; padding:6px;
          }
          .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-section-map-list > li {
            grid-template-columns:22px minmax(0,1fr);
          }
          .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-section-map-list > li > span:last-child {
            grid-column:2;
          }
          .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-visual-editor-controls .gs-visual-color-control {
            gap:4px !important;
          }
        }
        @container gs-studio (max-width: 360px) {
          .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-viewport-panel,
          .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-mode-picker {
            grid-template-columns: minmax(0,1fr);
          }
          .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-preview-tools > button {
            flex:1 1 100%;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-local-toolbar > button,
          .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-studio-section-row,
          .gs-storefront-visual-editor:not([data-gs-flash-editor]) .gs-element-style-jumps > button {
            transition:none !important; animation:none !important;
          }
        }
        @container gs-studio (min-width: 960px) {
          .gs-storefront-visual-editor:not([data-gs-flash-editor]) [data-gs-studio-workspace] {
            grid-template-columns: minmax(280px,340px) minmax(0,1fr);
          }
          .gs-storefront-visual-editor:not([data-gs-flash-editor]) [data-gs-studio-workspace] > aside { order: 1; }
          .gs-storefront-visual-editor:not([data-gs-flash-editor]) [data-gs-studio-workspace] > .gs-visual-editor-preview-column { order: 2; }
        }
        @container gs-studio (max-width: 959px) {
          .gs-storefront-visual-editor:not([data-gs-flash-editor]) [data-gs-studio-workspace] > aside { order: 2; }
          .gs-storefront-visual-editor:not([data-gs-flash-editor]) [data-gs-studio-workspace] > .gs-visual-editor-preview-column { order: 1; }
        }
      `}</style>}
      <div className="grid grid-cols-1 2xl:grid-cols-[minmax(300px,390px)_minmax(0,1fr)] gap-5 items-start" data-gs-studio-workspace={campaignOnly ? undefined : 'true'} data-gs-flash-studio-workspace={campaignOnly?'true':undefined}>
        <aside data-admin-unified-editor-target="controls" tabIndex={-1} className={`gs-visual-editor-controls min-w-0 space-y-4 2xl:order-1 ${campaignOnly?"order-1":"order-2"}`}>
          {campaignOnly&&campaignControls}
          {!campaignOnly && <div className="gs-studio-local-toolbar" role="group" aria-label="პარამეტრების სამუშაო ხელსაწყოები">
            <span className="min-w-0 text-xs font-bold">დიზაინის პარამეტრები</span>
            <button type="button" onClick={event => jumpToWorkspace(event,'preview')}><Monitor aria-hidden="true" className="h-4 w-4 shrink-0"/> საიტის ნახვა</button>
          </div>}
          {!campaignOnly&&isOwner && <StorefrontDesignTemplates design={design} disabled={heroImagePending || storefrontDraftBusy || storefrontPublishBusy || versionRestoreBusy} onChange={commitDesign}/>}
          {!campaignOnly&&design.ultra3d2026===true&&<Ultra3dStudioControls design={design} viewport={previewMode} disabled={heroImagePending||storefrontDraftBusy||storefrontPublishBusy||versionRestoreBusy} onChange={commitDesign}/>}
          <div hidden={campaignOnly} className="rounded-2xl border border-slate-700 bg-slate-900/90 p-3">
            <label htmlFor="gs-visual-editor-control-search" className="block text-xs font-bold text-slate-200">პარამეტრების ჯგუფების ძებნა</label>
            <input id="gs-visual-editor-control-search" type="search" value={controlSearch} onChange={event => setControlSearch(event.target.value)} placeholder="მაგალითად: ფერები, ტექსტი, ფოტო…" className="mt-2 min-h-11 w-full min-w-0 rounded-xl border border-slate-600 bg-slate-950 px-3 py-2 text-base text-white placeholder:text-slate-500" />
            <div className="mt-2 flex flex-wrap justify-between items-center gap-2"><p role="status" aria-live="polite" className="text-[11px] text-slate-400">{visibleControlGroupCount} / {controlGroupCount} ჯგუფი · {controlSearchQuery ? 'ძებნა ყველა ჯგუფში' : studioMode === 'quick' ? 'მარტივი რეჟიმი' : 'PRO რეჟიმი'} · გასაშლელად შეეხეთ სათაურს</p>{controlSearch && <button type="button" onClick={() => setControlSearch('')} className="rounded-lg border border-slate-600 px-3 py-2 text-xs text-slate-200">გასუფთავება</button>}</div>
            {visibleControlGroupCount === 0 && <p role="status" className="mt-2 text-xs text-amber-200">ჯგუფი ვერ მოიძებნა.</p>}
          </div>
          <section hidden={design.ultra3d2026===true} className="rounded-2xl border border-emerald-400/25 bg-slate-900/90 p-4 space-y-3" aria-label="Preview ელემენტის არჩევა">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <h3 className="flex items-center gap-2 text-sm font-black text-white"><MousePointer2 className="h-4 w-4 text-emerald-300" /> პირდაპირი არჩევა</h3>
                <p className="mt-1 text-[10px] leading-4 text-slate-400">ჩართეთ რეჟიმი და Preview-ში დააჭირეთ იმ ელემენტს, რომლის შეცვლაც გსურთ.</p>
              </div>
              <button type="button" onClick={() => { setSelectionMode(value => !value); setSelectedElement(null); }} aria-pressed={selectionMode} className={selectionMode ? 'shrink-0 rounded-xl bg-emerald-400 px-3 py-2 text-[11px] font-black text-slate-950' : 'shrink-0 rounded-xl border border-slate-600 px-3 py-2 text-[11px] font-bold text-slate-200'}>
                {selectionMode ? 'არჩევა ჩართულია' : 'არჩევის ჩართვა'}
              </button>
            </div>
            {!campaignOnly && <div className="gs-element-search space-y-2">
              <label className="block text-xs font-bold">ელემენტის მოძებნა
                <input type="search" value={elementQuery} onChange={event=>setElementQuery(event.target.value)} placeholder="მაგ. ღილაკი, ფოტო, Hero…" className="mt-1 rounded-lg border border-slate-600 bg-slate-950 px-2 py-2 text-base text-white"/>
              </label>
              {elementQueryKey && <><p className="text-xs text-slate-400" role="status">{matchingElementTargets.length} შედეგი</p>
                <div className="gs-element-results">
                  {matchingElementTargets.map(([id,metadata])=><button key={id} type="button" aria-pressed={selectedElement?.id===id} onClick={()=>selectElementFromTree(id)}>{metadata.label}</button>)}
                </div>
                {matchingElementTargets.length===0&&<p className="text-xs text-slate-400">ელემენტი ვერ მოიძებნა.</p>}
                <button type="button" className="min-h-11 rounded-lg border border-slate-600 px-3 text-xs text-slate-200" onClick={()=>setElementQuery('')}>ძებნის გასუფთავება</button>
              </>}
            </div>}
            <details hidden={campaignOnly} className="rounded-xl border border-slate-700 bg-slate-950/60 p-3">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-xs font-bold text-slate-200">
                <span>კომპონენტების იერარქია</span>
                <span className="text-[10px] font-semibold text-slate-500">{Object.keys(VISUAL_EDITOR_TARGETS).length} ელემენტი</span>
              </summary>
              <div className="mt-3 space-y-2">
                {VISUAL_EDITOR_TREE.map(group => (
                  <details key={group.id} className="rounded-lg border border-slate-800 bg-slate-900/70">
                    <summary className="cursor-pointer px-3 py-2.5 text-[11px] font-black text-emerald-200">{group.label} ({group.targets.length})</summary>
                    <div className="grid grid-cols-1 gap-1 border-t border-slate-800 p-2 sm:grid-cols-2">
                      {group.targets.map(([targetId, metadata]) => (
                        <button
                          key={targetId}
                          type="button"
                          aria-pressed={selectedElement?.id === targetId}
                          onClick={() => selectElementFromTree(targetId)}
                          className={selectedElement?.id === targetId
                            ? 'rounded-lg bg-emerald-400 px-2.5 py-2 text-left text-[10px] font-black text-slate-950'
                            : 'rounded-lg border border-slate-800 px-2.5 py-2 text-left text-[10px] font-semibold text-slate-300 hover:border-emerald-400/50 hover:text-white'}
                        >
                          {metadata.label}
                        </button>
                      ))}
                    </div>
                  </details>
                ))}
              </div>
              <p className="mt-2 text-[10px] leading-4 text-slate-500">აქედან შეგიძლიათ მონიშნოთ მენიუსა და სხვა ისეთი ელემენტებიც, რომლებიც Preview-ში ამ მომენტში დამალულია.</p>
            </details>
            {selectedElement && (
              <div data-gs-element-inspector="true" className="rounded-xl border border-emerald-400/30 bg-slate-950/80 p-3 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-black text-emerald-200">{selectedElement.label}</p>
                  <button type="button" onClick={() => setSelectedElement(null)} className="text-[10px] font-bold text-slate-400 hover:text-white">გასუფთავება</button>
                </div>
                {!campaignOnly && <div className="gs-element-style-overview space-y-2">
                  <h4 className="text-xs font-bold">{STUDIO_DEVICE_NAMES[previewMode]} — ელემენტის სტილი</h4>
                  <div className="gs-element-style-counts">
                    <span><b>{selectedOwnStyleCount}</b>{previewMode==='desktop'?'საერთო ცვლილება':'ამ მოწყობილობაზე'}</span>
                    {previewMode!=='desktop'&&<span><b>{selectedInheritedStyleCount}</b>საერთო სტილიდან</span>}
                  </div>
                  <p className="text-xs text-slate-400">შეიცვლება მხოლოდ მონიშნული ელემენტი. ინდივიდუალური სტილები Live Preview-ში შეამოწმეთ.</p>
                  <nav className="gs-element-style-jumps" aria-label="ელემენტის სტილის სწრაფი გადასვლები">
                    {[['colors','ფერები'],['size','ზომები'],['effects','ეფექტები'],['text','ტექსტის სტილი'],['library','ბიბლიოთეკა'],['reset','აღდგენა']].map(([id,label])=><button type="button" key={id} onClick={event=>jumpToElementStyle(event,id)}>{label}</button>)}
                  </nav>
                </div>}
                {(selectedElement.settingKey || selectedElement.group) ? (
                  selectedElement.multiline ? (
                    <textarea value={selectedElementValue} maxLength={240} rows={3} onChange={event => updateSelectedElement(event.target.value)} aria-label={selectedElement.label} className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2.5 text-xs text-white" />
                  ) : (
                    <input value={selectedElementValue} maxLength={selectedElement.settingKey === 'heroTitle' ? 120 : selectedElement.group === 'hero' ? 2048 : 180} onChange={event => updateSelectedElement(event.target.value)} aria-label={selectedElement.label} className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2.5 text-xs text-white" />
                  )
                ) : null}
                {!campaignOnly&&<h4 data-gs-element-style-group="colors" tabIndex={-1} className="font-bold">ფერები და ჩარჩო</h4>}
                <div className="grid grid-cols-2 gap-2">
                  <label className="space-y-1 text-[10px] text-slate-300">
                    <span>ტექსტის ფერი</span>
                    <input type="color" value={selectedElementStyle.textColor || '#29241f'} onChange={event => updateSelectedElementStyle('textColor', event.target.value)} className="gs-visual-color-control h-9 w-full rounded-lg border border-slate-700 bg-slate-900 p-1" />
                  </label>
                  <label className="space-y-1 text-[10px] text-slate-300">
                    <span>ფონის ფერი</span>
                    <input type="color" value={selectedElementStyle.backgroundColor || '#ffffff'} onChange={event => updateSelectedElementStyle('backgroundColor', event.target.value)} className="gs-visual-color-control h-9 w-full rounded-lg border border-slate-700 bg-slate-900 p-1" />
                  </label>
                  <label className="space-y-1 text-[10px] text-slate-300"><span>ჩარჩოს ფერი</span><input type="color" value={selectedElementStyle.borderColor || '#92785f'} onChange={event => updateSelectedElementStyle('borderColor', event.target.value)} className="gs-visual-color-control h-9 w-full rounded-lg border border-slate-700 bg-slate-900 p-1" /></label>
                </div>
                {!campaignOnly&&<h4 data-gs-element-style-group="size" tabIndex={-1} className="font-bold">ზომები და დაშორებები</h4>}
                <label className="block space-y-1 text-[10px] text-slate-300">
                  <span className="flex justify-between"><span>ტექსტის ზომა</span><b>{selectedElementStyle.fontSize ?? 'ავტო'} px</b></span>
                  <input type="range" min="10" max="64" step="1" value={selectedElementStyle.fontSize ?? 18} onChange={event => updateSelectedElementStyle('fontSize', Number(event.target.value))} className="w-full accent-emerald-400" />
                </label>
                <label className="block space-y-1 text-[10px] text-slate-300">
                  <span className="flex justify-between"><span>შიდა დაშორება</span><b>{selectedElementStyle.padding ?? 0} px</b></span>
                  <input type="range" min="0" max="48" step="1" value={selectedElementStyle.padding ?? 0} onChange={event => updateSelectedElementStyle('padding', Number(event.target.value))} className="w-full accent-emerald-400" />
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <label className="space-y-1 text-[10px] text-slate-300"><span className="flex justify-between"><span>ჰორიზონტალური შიდა დაშორება</span><b>{selectedElementStyle.paddingX ?? 'ავტო'} px</b></span><input type="range" min="0" max="64" value={selectedElementStyle.paddingX ?? 0} onChange={event => updateSelectedElementStyle('paddingX', Number(event.target.value))} className="w-full accent-emerald-400" /></label>
                  <label className="space-y-1 text-[10px] text-slate-300"><span className="flex justify-between"><span>ვერტიკალური შიდა დაშორება</span><b>{selectedElementStyle.paddingY ?? 'ავტო'} px</b></span><input type="range" min="0" max="64" value={selectedElementStyle.paddingY ?? 0} onChange={event => updateSelectedElementStyle('paddingY', Number(event.target.value))} className="w-full accent-emerald-400" /></label>
                </div>
                <label className="block space-y-1 text-[10px] text-slate-300">
                  <span className="flex justify-between"><span>კუთხეების მომრგვალება</span><b>{selectedElementStyle.borderRadius ?? 0} px</b></span>
                  <input type="range" min="0" max="32" step="1" value={selectedElementStyle.borderRadius ?? 0} onChange={event => updateSelectedElementStyle('borderRadius', Number(event.target.value))} className="w-full accent-emerald-400" />
                </label>
                <label className="block space-y-1 text-[10px] text-slate-300">
                  <span className="flex justify-between"><span>სიგანე</span><b>{selectedElementStyle.width ?? 100}%</b></span>
                  <input type="range" min="10" max="100" step="1" value={selectedElementStyle.width ?? 100} onChange={event => updateSelectedElementStyle('width', Number(event.target.value))} className="w-full accent-emerald-400" />
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <label className="space-y-1 text-[10px] text-slate-300"><span className="flex justify-between"><span>მაქსიმალური სიგანე</span><b>{selectedElementStyle.maxWidth ?? 'ავტო'} px</b></span><input type="range" min="0" max="1200" step="10" value={selectedElementStyle.maxWidth ?? 0} onChange={event => updateSelectedElementStyle('maxWidth', Number(event.target.value))} className="w-full accent-emerald-400" /></label>
                  <label className="space-y-1 text-[10px] text-slate-300"><span className="flex justify-between"><span>მინიმალური სიგანე</span><b>{selectedElementStyle.minWidth ?? 0} px</b></span><input type="range" min="0" max="800" step="10" value={selectedElementStyle.minWidth ?? 0} onChange={event => updateSelectedElementStyle('minWidth', Number(event.target.value))} className="w-full accent-emerald-400" /></label>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <label className="space-y-1 text-[10px] text-slate-300"><span className="flex justify-between"><span>ზედა გარე დაშორება</span><b>{selectedElementStyle.marginTop ?? 0} px</b></span><input type="range" min="0" max="120" step="2" value={selectedElementStyle.marginTop ?? 0} onChange={event => updateSelectedElementStyle('marginTop', Number(event.target.value))} className="w-full accent-emerald-400" /></label>
                  <label className="space-y-1 text-[10px] text-slate-300"><span className="flex justify-between"><span>ქვედა გარე დაშორება</span><b>{selectedElementStyle.marginBottom ?? 0} px</b></span><input type="range" min="0" max="120" step="2" value={selectedElementStyle.marginBottom ?? 0} onChange={event => updateSelectedElementStyle('marginBottom', Number(event.target.value))} className="w-full accent-emerald-400" /></label>
                </div>
                <label className="block space-y-1 text-[10px] text-slate-300">
                  <span className="flex justify-between"><span>მინიმალური სიმაღლე</span><b>{selectedElementStyle.minHeight ?? 0} px</b></span>
                  <input type="range" min="0" max="600" step="10" value={selectedElementStyle.minHeight ?? 0} onChange={event => updateSelectedElementStyle('minHeight', Number(event.target.value))} className="w-full accent-emerald-400" />
                </label>
                {!campaignOnly&&<h4 data-gs-element-style-group="effects" tabIndex={-1} className="font-bold">გამჭვირვალობა და გამოსახულება</h4>}
                <label className="block space-y-1 text-[10px] text-slate-300">
                  <span className="flex justify-between"><span>გამჭვირვალობა</span><b>{selectedElementStyle.opacity ?? 100}%</b></span>
                  <input type="range" min="0" max="100" step="5" value={selectedElementStyle.opacity ?? 100} onChange={event => updateSelectedElementStyle('opacity', Number(event.target.value))} className="w-full accent-emerald-400" />
                </label>
                {selectedElement.id.includes('image') && (
                  <>
                    <label className="block space-y-1 text-[10px] text-slate-300">
                      <span>ფოტოს ჩასმის რეჟიმი</span>
                      <select value={selectedElementStyle.objectFit || 'cover'} onChange={event => updateSelectedElementStyle('objectFit', event.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2 py-2 text-xs text-white">
                        <option value="cover">შევსება (Cover)</option><option value="contain">მთლიანად გამოჩენა (Contain)</option><option value="fill">გაწელვა (Fill)</option>
                      </select>
                    </label>
                    <label className="block space-y-1 text-[10px] text-slate-300">
                      <span className="flex justify-between"><span>ფოტოს ჰორიზონტალური პოზიცია</span><b>{selectedElementStyle.objectPositionX ?? 50}%</b></span>
                      <input type="range" min="0" max="100" step="1" value={selectedElementStyle.objectPositionX ?? 50} onChange={event => updateSelectedElementStyle('objectPositionX', Number(event.target.value))} className="w-full accent-emerald-400" />
                    </label>
                    <label className="block space-y-1 text-[10px] text-slate-300">
                      <span className="flex justify-between"><span>ფოტოს ვერტიკალური პოზიცია</span><b>{selectedElementStyle.objectPositionY ?? 50}%</b></span>
                      <input type="range" min="0" max="100" step="1" value={selectedElementStyle.objectPositionY ?? 50} onChange={event => updateSelectedElementStyle('objectPositionY', Number(event.target.value))} className="w-full accent-emerald-400" />
                    </label>
                  </>
                )}
                {!campaignOnly&&<h4 data-gs-element-style-group="text" tabIndex={-1} className="font-bold">ტექსტი, ჩარჩო და ჩრდილი</h4>}
                <div className="grid grid-cols-2 gap-2">
                  <label className="space-y-1 text-[10px] text-slate-300">
                    <span>ტექსტის გასწორება</span>
                    <select value={selectedElementStyle.textAlign || 'left'} onChange={event => updateSelectedElementStyle('textAlign', event.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2 py-2 text-xs text-white">
                      <option value="left">მარცხნივ</option><option value="center">ცენტრში</option><option value="right">მარჯვნივ</option>
                    </select>
                  </label>
                  <label className="space-y-1 text-[10px] text-slate-300">
                    <span>სისქე</span>
                    <select value={selectedElementStyle.fontWeight ?? 600} onChange={event => updateSelectedElementStyle('fontWeight', Number(event.target.value))} className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2 py-2 text-xs text-white">
                      <option value="400">ჩვეულებრივი</option><option value="500">საშუალო</option><option value="600">ნახევრად სქელი</option><option value="700">სქელი</option><option value="800">ძალიან სქელი</option><option value="900">მაქსიმალური</option>
                    </select>
                  </label>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <label className="space-y-1 text-[10px] text-slate-300"><span>ჩარჩოს სისქე</span><input type="range" min="0" max="12" value={selectedElementStyle.borderWidth ?? 0} onChange={event => updateSelectedElementStyle('borderWidth', Number(event.target.value))} className="w-full accent-emerald-400" /></label>
                  <label className="space-y-1 text-[10px] text-slate-300"><span>ხაზებს შორის დაშორება</span><input type="range" min="0.8" max="2.5" step="0.1" value={selectedElementStyle.lineHeight ?? 1.4} onChange={event => updateSelectedElementStyle('lineHeight', Number(event.target.value))} className="w-full accent-emerald-400" /></label>
                  <label className="space-y-1 text-[10px] text-slate-300"><span>ასოების დაშორება</span><input type="range" min="-2" max="12" step="0.5" value={selectedElementStyle.letterSpacing ?? 0} onChange={event => updateSelectedElementStyle('letterSpacing', Number(event.target.value))} className="w-full accent-emerald-400" /></label>
                  <label className="space-y-1 text-[10px] text-slate-300"><span>ჩრდილი</span><select value={selectedElementStyle.boxShadow || 'none'} onChange={event => updateSelectedElementStyle('boxShadow', event.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2 py-2 text-xs text-white"><option value="none">გარეშე</option><option value="soft">მსუბუქი</option><option value="medium">საშუალო</option><option value="strong">ძლიერი</option></select></label>
                  <label className="space-y-1 text-[10px] text-slate-300"><span>ტექსტის რეგისტრი</span><select value={selectedElementStyle.textTransform || 'none'} onChange={event => updateSelectedElementStyle('textTransform', event.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2 py-2 text-xs text-white"><option value="none">უცვლელი</option><option value="uppercase">დიდი ასოები</option><option value="lowercase">პატარა ასოები</option><option value="capitalize">სიტყვების პირველი ასო</option></select></label>
                  <label className="space-y-1 text-[10px] text-slate-300"><span>ტექსტის სტილი</span><select value={selectedElementStyle.fontStyle || 'normal'} onChange={event => updateSelectedElementStyle('fontStyle', event.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2 py-2 text-xs text-white"><option value="normal">ჩვეულებრივი</option><option value="italic">დახრილი</option></select></label>
                  <label className="space-y-1 text-[10px] text-slate-300"><span>ხაზგასმა</span><select value={selectedElementStyle.textDecoration || 'none'} onChange={event => updateSelectedElementStyle('textDecoration', event.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2 py-2 text-xs text-white"><option value="none">გარეშე</option><option value="underline">ქვედა ხაზი</option><option value="line-through">გადახაზვა</option></select></label>
                  <label className="space-y-1 text-[10px] text-slate-300"><span>შრიფტი</span><select value={selectedElementStyle.fontFamily || 'inherit'} onChange={event => updateSelectedElementStyle('fontFamily', event.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2 py-2 text-xs text-white"><option value="inherit">მემკვიდრეობით</option><option value="manrope">Manrope</option><option value="georgia">Georgia</option><option value="arial">Arial</option></select></label>
                </div>

                {!campaignOnly&&<h4 data-gs-element-style-group="library" tabIndex={-1} className="font-bold">შენახული სტილები</h4>}
                <div className="space-y-2 rounded-xl border border-emerald-400/25 bg-emerald-400/5 p-3">
                  <div className="flex items-center justify-between gap-2"><span className="text-[11px] font-black text-emerald-200">სტილების ბიბლიოთეკა</span><span className="text-[10px] text-slate-400">{(design.stylePresets || []).length}/20</span></div>
                  <button type="button" onClick={saveSelectedStylePreset} disabled={(design.stylePresets || []).length >= 20} className="w-full rounded-lg bg-emerald-400 px-3 py-2 text-[10px] font-black text-slate-950 disabled:opacity-40">მონიშნული ელემენტის სტილის შენახვა</button>
                  {(design.stylePresets || []).length > 0 ? (
                    <div className="space-y-1.5">
                      {(design.stylePresets || []).map(preset => (
                        <div key={preset.id} className="flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-950/70 px-2.5 py-2">
                          <span className="min-w-0 flex-1 truncate text-[10px] font-semibold text-slate-200">{preset.name}</span>
                          <button type="button" onClick={() => applyStylePreset(preset)} className="rounded-md bg-slate-700 px-2 py-1.5 text-[10px] font-bold text-white">გამოყენება</button>
                          <button type="button" onClick={() => removeStylePreset(preset.id)} aria-label={preset.name + ' სტილის წაშლა'} className="rounded-md border border-rose-500/30 px-2 py-1.5 text-[10px] text-rose-200">წაშლა</button>
                        </div>
                      ))}
                    </div>
                  ) : <p className="text-[10px] leading-4 text-slate-400">შეინახეთ ღილაკის, სათაურის, ბარათის ან სხვა ელემენტის სტილი და გამოიყენეთ სხვა მონიშნულ კომპონენტზეც.</p>}
                  <p className="text-[9px] leading-4 text-slate-500">სტილები ინახება საერთო ვიზუალურ მონახაზში და ხელმისაწვდომია ყველა მოწყობილობაზე. მაქსიმუმ 20 ჩანაწერი.</p>
                </div>
                {!campaignOnly&&<h4 data-gs-element-style-group="reset" tabIndex={-1} className="font-bold">სტილის აღდგენა</h4>}
                <label className="block text-[10px] font-bold text-slate-300">
                  ერთი პარამეტრის დაბრუნება {previewMode === 'desktop' ? 'საწყის მნიშვნელობაზე' : 'ძირითადი დიზაინიდან'}
                  <select aria-label="ელემენტის ცალკეული პარამეტრის განულება" defaultValue="" key={`${selectedElement.id}-${previewMode}`} onChange={event => { resetSelectedElementStyleProperty(event.target.value); event.target.value = ''; }} className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-950 px-2 py-2 text-[11px] text-white">
                    <option value="">აირჩიეთ პარამეტრი…</option>
                    {Object.keys((previewMode === 'desktop' ? design.elementStyles : activeResponsive.elementStyles)?.[selectedElement.id] || {}).map(key => <option key={key} value={key}>{ELEMENT_STYLE_LABELS[key] || key}</option>)}
                  </select>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button type="button" onClick={clearSelectedElementColors} className="w-full rounded-lg border border-slate-700 px-3 py-2 text-[10px] font-bold text-slate-300">ფერების გასუფთავება</button>
                  <button type="button" onClick={resetSelectedElementStyle} className="w-full rounded-lg border border-rose-500/40 px-3 py-2 text-[10px] font-bold text-rose-200">ამ ელემენტის სტილის სრულად განულება</button>
                </div>
                <p className="text-[10px] leading-4 text-slate-400">{selectedElement.help} სტილები ცალკე ინახება თითოეული ელემენტისთვის.</p>
              </div>
            )}
          </section>
          <details hidden={!isControlGroupVisible('headings')} className="rounded-2xl border border-slate-700 bg-slate-900/90 p-3 sm:p-4">
            <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-black text-white"><Type className="h-4 w-4 text-emerald-300" /> ტექსტები და სათაურები</summary>
            <div className="mt-4 space-y-3">
              <label className="block space-y-1.5 text-xs font-semibold text-slate-300">მაღაზიის სახელი<input value={siteSettings?.storeName || 'GEOSTORE'} maxLength={60} onChange={event => updateSiteText('storeName', event.target.value)} className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-white" /><StudioTextCount value={siteSettings?.storeName || 'GEOSTORE'} limit={60}/></label>
              <label className="block space-y-1.5 text-xs font-semibold text-slate-300">ზედა ზოლის ტექსტი<input value={siteSettings?.topBarText || ''} maxLength={160} onChange={event => updateSiteText('topBarText', event.target.value)} className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-white" /><StudioTextCount value={siteSettings?.topBarText || ''} limit={160}/></label>
              <label className="block space-y-1.5 text-xs font-semibold text-slate-300">მთავარი სათაური<input value={siteSettings?.heroTitle || ''} maxLength={120} onChange={event => updateSiteText('heroTitle', event.target.value)} className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-white" /><StudioTextCount value={siteSettings?.heroTitle || ''} limit={120}/></label>
              <label className="block space-y-1.5 text-xs font-semibold text-slate-300">მთავარი აღწერა<textarea value={siteSettings?.heroSubtitle || ''} maxLength={240} rows={3} onChange={event => updateSiteText('heroSubtitle', event.target.value)} className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-white" /><StudioTextCount value={siteSettings?.heroSubtitle || ''} limit={240}/></label>
            </div>
          </details>

          <details hidden={!isControlGroupVisible('labels')} className="rounded-2xl border border-slate-700 bg-slate-900/90 p-3 sm:p-4">
            <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-black text-white"><Type className="h-4 w-4 text-emerald-300" /> სექციების წარწერები და ღილაკები</summary>
            <div className="gs-studio-edit-grid mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                ['heroEyebrow', 'Hero ზედა წარწერა', 60], ['heroKicker', 'Hero მცირე სათაური', 80],
                ['heroButton', 'Hero ღილაკი', 50], ['heroNote', 'Hero ქვედა წარწერა', 80],
                ['heroStampTop', 'Hero დეკორატიული ზედა ტექსტი', 30], ['heroStampTitle', 'Hero დეკორატიული სათაური', 40],
                ['heroStampBottom', 'Hero დეკორატიული ქვედა ტექსტი', 40], ['categoriesTitle', 'კატეგორიების სათაური', 100],
                ['categoriesSubtitle', 'კატეგორიების აღწერა', 160], ['flashSaleTitle', 'Flash Sale სათაური', 60],
                ['flashSaleSubtitle', 'Flash Sale აღწერა', 120], ['flashSaleBadge', 'Flash Sale პატარა წარწერა', 60],
                ['productButtonText', 'პროდუქტის ღილაკის ტექსტი', 40], ['bannerButtonText', 'ბანერის ღილაკის ტექსტი', 50]
              ].map(([key, label, maxLength]) => (
                <label key={key} className="block space-y-1.5 text-xs font-semibold text-slate-300">{label}
                  <input value={design.copy[key]} maxLength={maxLength} onChange={event => updateGroup('copy', key, event.target.value)} className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-white" />
                  <StudioTextCount value={design.copy[key]} limit={maxLength}/>
                </label>
              ))}
            </div>
          </details>

          {!campaignOnly&&campaignControls}

          <details hidden={!isControlGroupVisible('theme')} className="rounded-2xl border border-slate-700 bg-slate-900/90 p-3 sm:p-4">
            <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-black text-white"><Palette className="h-4 w-4 text-emerald-300" /> ფერები და თემები</summary>
            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" onClick={() => applyPreset('luxury')} className="rounded-full border border-amber-300/40 px-3 py-2 text-[11px] font-bold text-amber-100">Luxury</button>
              <button type="button" onClick={() => applyPreset('dark')} className="rounded-full border border-slate-500 px-3 py-2 text-[11px] font-bold text-slate-100">Dark</button>
              <button type="button" onClick={() => applyPreset('clean')} className="rounded-full border border-blue-300/40 px-3 py-2 text-[11px] font-bold text-blue-100">Clean</button>
            </div>
            {previewMode !== 'desktop' && <p className="mt-3 rounded-lg border border-emerald-400/20 bg-emerald-400/5 px-3 py-2 text-[10px] leading-4 text-emerald-100">მიმდინარე რეჟიმი: {previewMode === 'tablet' ? 'Tablet' : 'Mobile'}. აქ შეცვლილი ფერები და შრიფტები მხოლოდ ამ მოწყობილობაზე იმოქმედებს; ცარიელი პარამეტრები Desktop-ის საერთო დიზაინს მემკვიდრეობით იღებს.</p>}
            {!campaignOnly && <div className="gs-studio-color-analysis mt-3 space-y-2" aria-label="ფერების კონტრასტის შეფასება">
              <h4 className="text-xs font-bold">ფერების კონტრასტის შეფასება</h4>
              {[
                ['ძირითადი ტექსტი / ფონი',activeTheme.ink,activeTheme.canvas],
                ['მეორეული ტექსტი / ფონი',activeTheme.muted,activeTheme.canvas],
                ['ღილაკის ტექსტი / ფონი',activeTheme.buttonText,activeTheme.buttonBackground]
              ].map(([label,foreground,background])=>{
                const ratio=studioContrastRatio(foreground,background);
                return <div key={label} className="gs-studio-color-row text-xs" data-contrast={ratio===null?'unknown':ratio>=4.5?'pass':'low'}>
                  <span>{label}</span><span>{ratio===null?'უცნობია':ratio.toFixed(2)+':1 · '+(ratio>=4.5?'კარგი':'დაბალი')}</span>
                </div>;
              })}
              <p className="text-[11px] leading-5 text-slate-400">ჩვეულებრივი ტექსტისთვის სასურველი მინიმუმია 4.5:1. შეფასება მხოლოდ ამ მყარი ფერების წყვილებს ეხება; ფოტოები და ინდივიდუალური სტილები ცალკე შეამოწმეთ. ფერები ავტომატურად არ იცვლება.</p>
            </div>}
            <div className="gs-studio-edit-grid mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
              <ColorControl label="გვერდის ფონი" value={activeTheme.canvas} onChange={value => updateGroup('theme', 'canvas', value)} />
              <ColorControl label="ბლოკების ფონი" value={activeTheme.surface} onChange={value => updateGroup('theme', 'surface', value)} />
              <ColorControl label="ბარათების ფონი" value={activeTheme.surfaceSoft} onChange={value => updateGroup('theme', 'surfaceSoft', value)} />
              <ColorControl label="ძირითადი ტექსტი" value={activeTheme.ink} onChange={value => updateGroup('theme', 'ink', value)} />
              <ColorControl label="მეორეული ტექსტი" value={activeTheme.muted} onChange={value => updateGroup('theme', 'muted', value)} />
              <ColorControl label="ხაზები / საზღვრები" value={activeTheme.line} onChange={value => updateGroup('theme', 'line', value)} />
              <ColorControl label="აქცენტის ფერი" value={activeTheme.accent} onChange={value => updateGroup('theme', 'accent', value)} />
              <ColorControl label="ზედა ზოლის ფონი" value={activeTheme.accentDark} onChange={value => updateGroup('theme', 'accentDark', value)} />
              <ColorControl label="ღილაკის ფონი" value={activeTheme.buttonBackground} onChange={value => updateGroup('theme', 'buttonBackground', value)} />
              <ColorControl label="ღილაკის ტექსტი" value={activeTheme.buttonText} onChange={value => updateGroup('theme', 'buttonText', value)} />
              <ColorControl label="მთავარი სათაურის ფერი" value={activeTheme.heroText} onChange={value => updateGroup('theme', 'heroText', value)} />
            </div>
          </details>

          <details hidden={!isControlGroupVisible('layout')} className="rounded-2xl border border-slate-700 bg-slate-900/90 p-3 sm:p-4">
            <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-black text-white"><Layout className="h-4 w-4 text-emerald-300" /> შრიფტი და ზომები</summary>
            <div className="mt-4 space-y-3">
              <label className="block space-y-1.5 text-xs font-semibold text-slate-300">შრიფტის სტილი
                <select value={activeTypography.fontFamily} onChange={event => updateGroup('typography', 'fontFamily', event.target.value)} className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-white">
                  <option value="manrope">Manrope / ქართული</option>
                  <option value="georgia">Georgia — კლასიკური</option>
                  <option value="arial">Arial — მინიმალისტური</option>
                </select>
              </label>
              <label className="block space-y-1.5 text-xs font-semibold text-slate-300">სათაურების შრიფტი
                <select value={activeTypography.headingFontFamily} onChange={event => updateGroup('typography', 'headingFontFamily', event.target.value)} className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-white">
                  <option value="georgia">Georgia — კლასიკური</option><option value="manrope">Manrope / ქართული</option><option value="arial">Arial — მარტივი</option>
                </select>
              </label>
              {!campaignOnly && <div className="gs-studio-font-specimen space-y-2" aria-label="შრიფტის ნიმუში">
                <h4 className="text-xs font-bold">შრიფტის ცოცხალი ნიმუში</h4>
                <div className="gs-studio-font-sample" style={{fontFamily:previewStyle['--gs-font-family'],fontSize:activeTypography.baseFontSize}}>
                  <div style={{fontFamily:previewStyle['--gs-heading-font-family'],fontSize:Math.round(24*activeTypography.headingScale),fontWeight:700}}>GEOSTORE · ახალი კოლექცია</div>
                  <div>ქართული ტექსტი · Aa 0123456789</div>
                </div>
                <p className="text-xs text-slate-400">{activeTypography.fontFamily} / {activeTypography.headingFontFamily} · {activeTypography.baseFontSize} px</p>
              </div>}
              <RangeControl label="ძირითადი ტექსტის ზომა" value={activeTypography.baseFontSize} min={12} max={18} unit=" px" onChange={value => updateGroup('typography', 'baseFontSize', value)} />
              <RangeControl label="სათაურების მასშტაბი" value={activeTypography.headingScale} min={0.8} max={1.25} step={0.05} unit="×" onChange={value => updateGroup('typography', 'headingScale', value)} />
              <RangeControl label="გვერდის სიგანე" value={activeLayout.contentWidth} min={960} max={1600} step={20} unit=" px" onChange={value => updateGroup('layout', 'contentWidth', value)} />
              <RangeControl label="სექციებს შორის დაშორება" value={activeLayout.sectionGap} min={16} max={72} unit=" px" onChange={value => updateGroup('layout', 'sectionGap', value)} />
              <RangeControl label="მთავარი ბლოკის სიმაღლე" value={activeLayout.heroHeight} min={320} max={680} step={10} unit=" px" onChange={value => updateGroup('layout', 'heroHeight', value)} />
              <RangeControl label="Hero ტექსტის ბლოკის სიგანე" value={activeLayout.heroContentWidth} min={40} max={90} unit="%" onChange={value => updateGroup('layout', 'heroContentWidth', value)} />
              <RangeControl label="ბანერის სიმაღლე" value={activeLayout.bannerHeight} min={150} max={340} step={10} unit=" px" onChange={value => updateGroup('layout', 'bannerHeight', value)} />
              <RangeControl label="პროდუქტის ფოტოს პროპორცია" value={activeLayout.productImageRatio} min={0.7} max={1.2} step={0.05} onChange={value => updateGroup('layout', 'productImageRatio', value)} />
              <RangeControl label="კატეგორიის ბარათის სიმაღლე" value={activeLayout.categoryCardHeight} min={110} max={260} step={5} unit=" px" onChange={value => updateGroup('layout', 'categoryCardHeight', value)} />
              <RangeControl label="კატეგორიები ერთ რიგში (Desktop)" value={activeLayout.categoryColumns} min={2} max={6} onChange={value => updateGroup('layout', 'categoryColumns', value)} />
              <RangeControl label="პროდუქტები ერთ რიგში (Desktop)" value={activeLayout.productColumns} min={2} max={6} onChange={value => updateGroup('layout', 'productColumns', value)} />
              <RangeControl label="ბარათების კუთხეები" value={activeLayout.cardRadius} min={0} max={28} unit=" px" onChange={value => updateGroup('layout', 'cardRadius', value)} />
              <RangeControl label="ღილაკების კუთხეები" value={activeLayout.buttonRadius} min={0} max={28} unit=" px" onChange={value => updateGroup('layout', 'buttonRadius', value)} />
            </div>
          </details>

          <details hidden={!isControlGroupVisible('image')} className="rounded-2xl border border-slate-700 bg-slate-900/90 p-3 sm:p-4">
            <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-black text-white"><ImageIcon className="h-4 w-4 text-emerald-300" /> მთავარი ფოტოს მართვა</summary>
            <div className="mt-4 space-y-3">
              <StudioImagePreview source={design.hero.imageUrl} label="მთავარი ფოტოს მინიატურა" positionX={design.hero.imagePositionX} overlay={design.hero.overlayOpacity}/>
              <p className="text-xs text-slate-400">მინიატურა ფოტოს პოზიციისა და ღია ფენის ნიმუშია. საბოლოო განლაგება Live Preview-ში შეამოწმეთ.</p>
              <StudioHeroUrlField source={design.hero.imageUrl} disabled={heroImagePending||storefrontDraftBusy||storefrontPublishBusy||versionRestoreBusy} onApply={value=>updateGroup('hero','imageUrl',value)}/>
              <button type="button" disabled={!design.hero.imageUrl||heroImagePending||storefrontDraftBusy||storefrontPublishBusy||versionRestoreBusy} onClick={()=>{if(window.confirm('მოვაშოროთ მხოლოდ მთავარი ფოტო მონახაზიდან? დაბრუნება შესაძლებელია Undo-თი.'))updateGroup('hero','imageUrl','');}} className="min-h-11 w-full rounded-lg border border-slate-600 px-3 py-2 text-xs text-slate-200 disabled:opacity-40">მთავარი ფოტოს მოცილება</button>
              <label className="block space-y-1.5 text-xs font-semibold text-slate-300">ან ატვირთეთ ფოტო მოწყობილობიდან (მაქს. 5 MB)
                <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" disabled={heroImagePending||storefrontDraftBusy||storefrontPublishBusy||versionRestoreBusy} onChange={handleHeroFileChange} className="w-full rounded-xl border border-slate-700 bg-slate-950 p-2 text-xs text-slate-300 file:mr-3 file:rounded-lg file:border-0 file:bg-emerald-400 file:px-3 file:py-2 file:text-xs file:font-black file:text-slate-950" />
              </label>
              <p className="text-[10px] leading-5 text-slate-500">ფაილი ჯერ მხოლოდ მონახაზში აირჩევა; Supabase Storage-ში უსაფრთხოდ აიტვირთება მონახაზის შენახვისას. კატეგორიებისა და ბანერების ატვირთვა კვლავ შესაბამის არსებულ განყოფილებებში ხდება.</p>
              <div className="gs-studio-photo-positions" role="group" aria-label="ფოტოს სწრაფი პოზიცია">
                {[[0,'მარცხნივ'],[50,'ცენტრში'],[100,'მარჯვნივ']].map(([value,label])=><button key={value} type="button" aria-pressed={design.hero.imagePositionX===value} onClick={()=>updateGroup('hero','imagePositionX',value)}>{label}</button>)}
              </div>
              <RangeControl label="ფოტოს მარცხნივ / მარჯვნივ პოზიცია" value={design.hero.imagePositionX} min={0} max={100} unit="%" onChange={value => updateGroup('hero', 'imagePositionX', value)} />
              <RangeControl label="ფოტოზე ღია ფენის ინტენსივობა" value={design.hero.overlayOpacity} min={0} max={100} unit="%" onChange={value => updateGroup('hero', 'overlayOpacity', value)} />
            </div>
          </details>

          <details data-gs-section-controls="true" hidden={!isControlGroupVisible('sections')} className="rounded-2xl border border-slate-700 bg-slate-900/90 p-3 sm:p-4">
            <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-black text-white"><Layout className="h-4 w-4 text-emerald-300" /> სექციების ჩართვა და თანმიმდევრობა</summary>
            <div className="mt-4 space-y-2">
              <p className="text-xs text-slate-400">თანმიმდევრობა: {previewMode==='desktop'?'კომპიუტერი / საერთო':previewMode==='tablet'?'ტაბლეტი':'მობილური'} · სექციების ჩართვა/გამორთვა საერთო რჩება.</p>
              {previewMode!=='desktop'&&<div className="flex flex-wrap gap-2 items-center"><span className="text-xs text-slate-300">{design.responsive?.[previewMode]?.sectionOrder?'ინდივიდუალური რიგი':'საერთო რიგის მემკვიდრეობა'}</span><button type="button" disabled={!design.responsive?.[previewMode]?.sectionOrder} onClick={()=>{const next=inheritStorefrontSectionOrder(designRef.current,previewMode);if(next)commitDesign(next);}} className="min-h-11 rounded-lg border border-slate-700 px-3 py-2 text-xs text-white disabled:opacity-40">საერთო რიგის აღდგენა</button></div>}
              <button type="button" onClick={()=>commitDesign(moveFlashSaleAfterHero(designRef.current))} className="min-h-11 w-full rounded-xl border border-amber-400/40 bg-amber-400/10 px-3 py-2 text-xs font-bold text-amber-100">⚡ აქცია მთავარი ბანერის შემდეგ — ყველა მოწყობილობაზე</button>
              <p className="text-[11px] text-slate-400">მხოლოდ აქციის მდებარეობა იცვლება მონახაზში. საიტზე გამოსაჩენად შეინახეთ და გამოაქვეყნეთ დიზაინი.</p>
              <div className="gs-studio-section-map space-y-2" aria-label="გვერდის სექციების რუკა">
                <h4 className="text-xs font-bold">გვერდის განლაგების რუკა</h4>
                <p className="text-xs text-slate-400">{STUDIO_DEVICE_NAMES[previewMode]} · {visibleSectionCount} / {currentSectionOrder.length} ჩართული</p>
                <ol className="gs-studio-section-map-list">
                  {currentSectionOrder.map((id,index)=><li key={id} data-section-visible={Boolean(design.sections[id])}>
                    <span className="gs-studio-section-number">{index+1}</span>
                    <span>{SECTION_LABELS[id]}</span>
                    <span className="text-[10px]">{design.sections[id]?'ჩართული':'გამორთული'}</span>
                  </li>)}
                </ol>
                <p className="text-[11px] text-slate-400">მონახაზში შენახული რიგი. თემამ, შოპინგის რეჟიმმა ან ცარიელმა კონტენტმა შეიძლება ფაქტობრივი ჩვენება შეცვალოს; გადაამოწმეთ Live Preview.</p>
              </div>
              <div className="gs-studio-section-move space-y-2">
                <h4 className="text-xs font-bold">სწრაფი გადაადგილება</h4>
                <label className="text-xs">სექცია<select aria-label="გადასაადგილებელი სექცია" value={quickSectionId} onChange={event=>setQuickSectionId(event.target.value)}>
                  {currentSectionOrder.map(id=><option key={id} value={id}>{SECTION_LABELS[id]}</option>)}
                </select></label>
                <label className="text-xs">პოზიცია<select aria-label="სექციის ახალი პოზიცია" value={currentSectionOrder.indexOf(quickSectionId)} onChange={event=>moveSectionToPosition(quickSectionId,Number(event.target.value))}>
                  {currentSectionOrder.map((id,index)=><option key={id} value={index}>{index+1} — {SECTION_LABELS[id]}</option>)}
                </select></label>
                <p className="text-[11px] text-slate-400">პოზიციის არჩევა მხოლოდ მიმდინარე მოწყობილობის რიგს ცვლის. საერთო რიგის ცვლილება მემკვიდრეობით გადაეცემა მოწყობილობებს, რომლებსაც საკუთარი რიგი არ აქვთ.</p>
              </div>
              <StorefrontSectionGeometry design={design} viewport={previewMode} labels={SECTION_LABELS} onChange={commitDesign}/>
              {currentSectionOrder.map((id, index) => (
                <div
                  key={id}
                  draggable
                  onDragStart={event => { setDraggedSection(id); event.dataTransfer.effectAllowed = 'move'; event.dataTransfer.setData('text/plain', id); }}
                  onDragOver={event => { event.preventDefault(); event.dataTransfer.dropEffect = 'move'; }}
                  onDrop={event => { event.preventDefault(); const sourceId = event.dataTransfer.getData('text/plain') || draggedSection; reorderSection(sourceId, id); setDraggedSection(''); }}
                  onDragEnd={() => setDraggedSection('')}
                  className={`gs-studio-section-row flex items-center gap-2 rounded-xl border bg-slate-950/60 p-2.5 transition ${draggedSection === id ? 'border-emerald-400 opacity-50' : 'border-slate-700'}`}
                >
                  <input type="checkbox" checked={design.sections[id]} onChange={event => updateGroup('sections', id, event.target.checked)} aria-label={SECTION_LABELS[id] + ' — ჩვენება'} className="h-4 w-4 accent-emerald-400" />
                  <span className="min-w-0 flex-1 text-xs font-semibold text-slate-200"><span aria-hidden="true" className="mr-2 text-slate-500">⠿</span>{SECTION_LABELS[id]}</span>
                  <button type="button" onClick={() => moveSection(id, -1)} disabled={index === 0} aria-label={SECTION_LABELS[id] + ' ზემოთ'} className="rounded-lg border border-slate-700 p-2 text-slate-300 disabled:opacity-30"><ChevronUp className="h-3.5 w-3.5" /></button>
                  <button type="button" onClick={() => moveSection(id, 1)} disabled={index === currentSectionOrder.length - 1} aria-label={SECTION_LABELS[id] + ' ქვემოთ'} className="rounded-lg border border-slate-700 p-2 text-slate-300 disabled:opacity-30"><ChevronDown className="h-3.5 w-3.5" /></button>
                </div>
              ))}
            </div>
          </details>


          <details hidden={!isControlGroupVisible('custom')} className="rounded-2xl border border-emerald-400/30 bg-slate-900/90 p-3 sm:p-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-black text-white"><span className="flex items-center gap-2"><Layout className="h-4 w-4 text-emerald-300" /> საკუთარი სექციების კონსტრუქტორი</span><span className="text-[10px] font-semibold text-emerald-200">{(design.customSections || []).length}/12</span></summary>
            <p className="mt-2 text-[10px] leading-4 text-slate-400">შექმენით დამატებითი კონტენტბლოკები ისე, რომ არსებული მაღაზიის სექციები და ფუნქციები უცვლელი დარჩეს. ცვლილებები საერთო ვიზუალურ მონახაზში ინახება.</p>
            <button type="button" onClick={addCustomSection} disabled={(design.customSections || []).length >= 12} className="mt-3 flex min-h-10 w-full items-center justify-center gap-2 rounded-xl bg-emerald-400 px-3 py-2.5 text-xs font-black text-slate-950 disabled:opacity-40"><Plus className="h-4 w-4" /> ახალი სექციის დამატება</button>
            <div className="mt-3 space-y-3">
              {(design.customSections || []).map((section, sectionIndex) => (
                <div key={section.id} className="rounded-xl border border-slate-700 bg-slate-950/70 p-3 space-y-3">
                  <div className="flex items-center gap-2">
                    <input type="checkbox" checked={section.visible} onChange={event => updateCustomSection(section.id, 'visible', event.target.checked)} aria-label="სექციის ჩვენება" className="h-4 w-4 accent-emerald-400" />
                    <input value={section.title} maxLength={100} onChange={event => updateCustomSection(section.id, 'title', event.target.value)} aria-label="სექციის სახელი" className="min-w-0 flex-1 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-2 text-xs font-bold text-white" />
                    <button type="button" onClick={() => moveCustomSection(section.id, -1)} disabled={sectionIndex === 0} aria-label="სექციის ზემოთ გადატანა" className="rounded-lg border border-slate-700 px-2 py-2 text-slate-300 disabled:opacity-30">↑</button>
                    <button type="button" onClick={() => moveCustomSection(section.id, 1)} disabled={sectionIndex === design.customSections.length - 1} aria-label="სექციის ქვემოთ გადატანა" className="rounded-lg border border-slate-700 px-2 py-2 text-slate-300 disabled:opacity-30">↓</button>
                  </div>
                  <label className="block space-y-1 text-[10px] text-slate-300">სექციის განთავსება<select value={section.placement || 'after-products'} onChange={event => updateCustomSection(section.id, 'placement', event.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-2 text-xs text-white"><option value="after-hero">მთავარი Hero ბლოკის შემდეგ</option><option value="after-banners">ბანერების შემდეგ</option><option value="after-flash-sale">Flash Sale-ის შემდეგ</option><option value="after-categories">კატეგორიების შემდეგ</option><option value="after-filters">ფილტრების შემდეგ</option><option value="after-products">პროდუქტების შემდეგ</option></select></label>
                  <div className="rounded-lg border border-emerald-400/20 bg-emerald-400/5 px-2.5 py-2 text-[10px] font-bold text-emerald-200">
                    {previewMode === 'desktop' ? 'Desktop — ძირითადი სტილი' : previewMode === 'tablet' ? 'Tablet — დამოუკიდებელი სტილი' : 'Mobile — დამოუკიდებელი სტილი'}
                    {previewMode !== 'desktop' && <span className="ml-1 font-normal text-slate-400">ცარიელი პარამეტრი Desktop-ის მნიშვნელობას იყენებს</span>}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <label className="space-y-1 text-[10px] text-slate-300">ფონის ფერი<input type="color" value={getCustomSectionStyleValue(section, 'backgroundColor')} onChange={event => updateCustomSectionStyle(section.id, 'backgroundColor', event.target.value)} className="h-9 w-full rounded-lg border border-slate-700 bg-slate-900 p-1" /></label>
                    <label className="space-y-1 text-[10px] text-slate-300">ტექსტის ფერი<input type="color" value={getCustomSectionStyleValue(section, 'textColor')} onChange={event => updateCustomSectionStyle(section.id, 'textColor', event.target.value)} className="h-9 w-full rounded-lg border border-slate-700 bg-slate-900 p-1" /></label>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <label className="space-y-1 text-[10px] text-slate-300">შიდა დაშორება: {getCustomSectionStyleValue(section, 'padding')}px<input type="range" min="0" max="80" value={getCustomSectionStyleValue(section, 'padding')} onChange={event => updateCustomSectionStyle(section.id, 'padding', Number(event.target.value))} className="w-full accent-emerald-400" /></label>
                    <label className="space-y-1 text-[10px] text-slate-300">სიგანე: {getCustomSectionStyleValue(section, 'maxWidth')}px<input type="range" min="280" max="1600" step="10" value={getCustomSectionStyleValue(section, 'maxWidth')} onChange={event => updateCustomSectionStyle(section.id, 'maxWidth', Number(event.target.value))} className="w-full accent-emerald-400" /></label>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <label className="space-y-1 text-[10px] text-slate-300">ზედა დაშორება: {getCustomSectionStyleValue(section, 'marginTop')}px<input type="range" min="0" max="160" value={getCustomSectionStyleValue(section, 'marginTop')} onChange={event => updateCustomSectionStyle(section.id, 'marginTop', Number(event.target.value))} className="w-full accent-emerald-400" /></label>
                    <label className="space-y-1 text-[10px] text-slate-300">ქვედა დაშორება: {getCustomSectionStyleValue(section, 'marginBottom')}px<input type="range" min="0" max="160" value={getCustomSectionStyleValue(section, 'marginBottom')} onChange={event => updateCustomSectionStyle(section.id, 'marginBottom', Number(event.target.value))} className="w-full accent-emerald-400" /></label>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <label className="space-y-1 text-[10px] text-slate-300">მომრგვალება: {getCustomSectionStyleValue(section, 'borderRadius')}px<input type="range" min="0" max="48" value={getCustomSectionStyleValue(section, 'borderRadius')} onChange={event => updateCustomSectionStyle(section.id, 'borderRadius', Number(event.target.value))} className="w-full accent-emerald-400" /></label>
                    <label className="space-y-1 text-[10px] text-slate-300">მინ. სიმაღლე: {getCustomSectionStyleValue(section, 'minHeight')}px<input type="range" min="0" max="800" step="10" value={getCustomSectionStyleValue(section, 'minHeight')} onChange={event => updateCustomSectionStyle(section.id, 'minHeight', Number(event.target.value))} className="w-full accent-emerald-400" /></label>
                  </div>
                  <label className="block space-y-1 text-[10px] text-slate-300">ტექსტის განლაგება<select value={getCustomSectionStyleValue(section, 'align')} onChange={event => updateCustomSectionStyle(section.id, 'align', event.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2 py-2 text-xs text-white"><option value="left">მარცხნივ</option><option value="center">ცენტრში</option><option value="right">მარჯვნივ</option></select></label>
                  <div className="space-y-2">
                    {section.blocks.map((block, blockIndex) => (
                      <div key={block.id} className="rounded-lg border border-slate-800 bg-slate-900/80 p-2.5 space-y-2">
                        <div className="flex items-center gap-2"><span className="flex-1 text-[10px] font-bold text-emerald-200">ელემენტი {blockIndex + 1}</span>
                          <select value={block.type} onChange={event => updateCustomBlock(section.id, block.id, 'type', event.target.value)} aria-label="ელემენტის ტიპი" className="rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5 text-[10px] text-white"><option value="heading">სათაური</option><option value="text">ტექსტი</option><option value="image">სურათი</option><option value="button">ღილაკი</option><option value="video">ვიდეო</option><option value="spacer">ცარიელი სივრცე</option></select>
                          <button type="button" onClick={() => removeCustomBlock(section.id, block.id)} aria-label="ელემენტის წაშლა" className="rounded-lg border border-rose-500/30 p-1.5 text-rose-300"><Trash2 className="h-3.5 w-3.5" /></button>
                        </div>
                        {(block.type === 'heading' || block.type === 'text') && <textarea value={block.text} maxLength={block.type === 'heading' ? 120 : 600} rows={block.type === 'heading' ? 2 : 3} onChange={event => updateCustomBlock(section.id, block.id, 'text', event.target.value)} aria-label="ელემენტის ტექსტი" className="w-full rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-2 text-xs text-white" />}
                        {block.type === 'image' && <><input value={block.imageUrl} maxLength={2048} onChange={event => updateCustomBlock(section.id, block.id, 'imageUrl', event.target.value)} placeholder="სურათის HTTPS ბმული" aria-label="სურათის ბმული" className="w-full rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-2 text-xs text-white" /><input value={block.alt} maxLength={160} onChange={event => updateCustomBlock(section.id, block.id, 'alt', event.target.value)} placeholder="სურათის აღწერა (alt)" aria-label="სურათის აღწერა" className="w-full rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-2 text-xs text-white" /></>}
                        {block.type === 'video' && <input value={block.videoUrl} maxLength={2048} onChange={event => updateCustomBlock(section.id, block.id, 'videoUrl', event.target.value)} placeholder="YouTube ან Vimeo ბმული" aria-label="ვიდეოს ბმული" className="w-full rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-2 text-xs text-white" />}
                        {block.type === 'button' && <><input value={block.label} maxLength={60} onChange={event => updateCustomBlock(section.id, block.id, 'label', event.target.value)} placeholder="ღილაკის ტექსტი" aria-label="ღილაკის ტექსტი" className="w-full rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-2 text-xs text-white" /><input value={block.url} maxLength={2048} onChange={event => updateCustomBlock(section.id, block.id, 'url', event.target.value)} placeholder="HTTPS ან შიდა ბმული /..." aria-label="ღილაკის ბმული" className="w-full rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-2 text-xs text-white" /></>}
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <select defaultValue="text" aria-label="ახალი ელემენტის ტიპი" className="min-w-0 flex-1 rounded-lg border border-slate-700 bg-slate-900 px-2 py-2 text-[10px] text-white"><option value="heading">სათაური</option><option value="text">ტექსტი</option><option value="image">სურათი</option><option value="button">ღილაკი</option><option value="video">ვიდეო</option><option value="spacer">ცარიელი სივრცე</option></select>
                    <button type="button" disabled={section.blocks.length >= 10} onClick={event => { const select = event.currentTarget.parentElement.querySelector('select'); addCustomBlock(section.id, select?.value || 'text'); }} className="rounded-lg border border-emerald-400/40 px-3 py-2 text-[10px] font-bold text-emerald-200 disabled:opacity-40"><Plus className="mr-1 inline h-3 w-3" /> ელემენტი</button>
                    <button type="button" onClick={() => duplicateCustomSection(section.id)} disabled={design.customSections.length >= 12} className="rounded-lg border border-slate-700 px-3 py-2 text-[10px] font-bold text-slate-300 disabled:opacity-40"><Copy className="mr-1 inline h-3 w-3" /> ასლი</button>
                    <button type="button" onClick={() => removeCustomSection(section.id)} className="rounded-lg border border-rose-500/30 px-3 py-2 text-[10px] font-bold text-rose-200"><Trash2 className="mr-1 inline h-3 w-3" /> წაშლა</button>
                  </div>
                </div>
              ))}
              {(design.customSections || []).length === 0 && <p className="rounded-xl border border-dashed border-slate-700 p-3 text-center text-[10px] text-slate-500">ჯერ საკუთარი სექცია არ შეგიქმნიათ.</p>}
            </div>
          </details>


        </aside>

        <div data-admin-unified-editor-target="preview" tabIndex={-1} className={`gs-visual-editor-preview-column min-w-0 2xl:order-2 ${campaignOnly?"order-2":"order-1"}`}>
          <div className="admin-unified-preview-toolbar mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-black text-white">ცოცხალი Preview</h3>
              <p className="text-[10px] text-slate-400">{selectionMode ? 'დააჭირეთ ელემენტს სტილის შესაცვლელად. პროდუქტის დეტალები გახსენით არჩევის რეჟიმის გამორთვით, შემდეგ ჩართეთ რეჟიმი და მონიშნეთ დეტალური ფანჯრის ელემენტები.' : 'სექციები და პროდუქტები შეგიძლიათ გადაადგილოთ გადათრევით. პროდუქტის დეტალების გასახსნელად დააჭირეთ პროდუქტს; კალათა და შეკვეთა Preview-ში გამორთულია.'}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {!campaignOnly&&previewMode !== 'desktop' && <button type="button" onClick={clearViewportOverrides} disabled={!hasViewportOverrides} className="rounded-lg border border-amber-300/40 px-2.5 py-2 text-[10px] font-bold text-amber-100 disabled:opacity-40">ამ მოწყობილობის პარამეტრების გასუფთავება</button>}
              <div data-admin-pro-editor-devices role="group" aria-label="წინასწარი ჩვენების მოწყობილობა" className="flex items-center gap-1 rounded-xl border border-slate-700 bg-slate-900 p-1">
              <button type="button" onClick={() => setPreviewMode('desktop')} aria-pressed={previewMode === 'desktop'} className={previewMode === 'desktop' ? 'rounded-lg bg-emerald-400 px-3 py-2 text-[11px] font-bold text-slate-950' : 'rounded-lg px-3 py-2 text-[11px] font-bold text-slate-300'}><Monitor className="mr-1 inline h-3.5 w-3.5" /> Desktop</button>
              <button type="button" onClick={() => setPreviewMode('tablet')} aria-pressed={previewMode === 'tablet'} className={previewMode === 'tablet' ? 'rounded-lg bg-emerald-400 px-3 py-2 text-[11px] font-bold text-slate-950' : 'rounded-lg px-3 py-2 text-[11px] font-bold text-slate-300'}><Monitor className="mr-1 inline h-3.5 w-3.5" /> Tablet</button>
              <button type="button" onClick={() => setPreviewMode('mobile')} aria-pressed={previewMode === 'mobile'} className={previewMode === 'mobile' ? 'rounded-lg bg-emerald-400 px-3 py-2 text-[11px] font-bold text-slate-950' : 'rounded-lg px-3 py-2 text-[11px] font-bold text-slate-300'}><Smartphone className="mr-1 inline h-3.5 w-3.5" /> Mobile</button>
              </div>
            </div>
          </div>
          <div className="gs-studio-viewport-panel" aria-label="Preview-ის ეკრანის ზომა">
            <label>მაქს. სიგანე
              <select data-gs-preview-width value={chosenPreviewWidth} onChange={event => changePreviewWidth(event.target.value)}>
                {STUDIO_PREVIEW_WIDTHS[previewMode].map(width => <option key={width} value={width}>{width === 'auto' ? 'ავტომატური' : width+' px'}</option>)}
              </select>
            </label>
            <div className="gs-studio-viewport-reading">
              <span className="text-xs">რეალური სიგანე</span>
              <strong data-gs-preview-measured-width>{renderedPreviewWidth === null ? '—' : renderedPreviewWidth+' px'}</strong>
              <span className="text-xs">{STUDIO_DEVICE_NAMES[previewMode]}</span>
            </div>
            <p>{campaignOnly?'საერთო თემები ყველა მოწყობილობაზე მოქმედებს; ინდივიდუალური სტიკერისა და ელემენტის პარამეტრები მოწყობილობის მიხედვით იცვლება.':previewMode === 'desktop' ? 'სტილის ცვლილებები საერთო დიზაინზე აისახება.' : 'ფერების, ზომებისა და ელემენტების ინდივიდუალური სტილი ამ მოწყობილობის რეჟიმში იცვლება.'} Preview-ის სიგანის არჩევა მონახაზს არ ცვლის. ვიწრო ეკრანზე ჩვენება ხელმისაწვდომ სივრცეს ერგება.</p>
          </div>
          {campaignOnly&&<div className="gs-flash-pro-preview-tools" role="group" aria-label="აქციის Preview-ის სწრაფი მართვა">
            <button type="button" className="min-h-11 rounded-lg border px-3 text-xs font-bold" onClick={event=>jumpToWorkspace(event,'controls')}>პარამეტრებზე გადასვლა</button>
          </div>}
          {!campaignOnly && <div className="gs-studio-local-toolbar gs-studio-preview-tools" role="group" aria-label="Preview-ის სწრაფი მართვა">
            <button type="button" aria-pressed={selectionMode} onClick={() => { setSelectionMode(value => !value); setSelectedElement(null); }}><MousePointer2 aria-hidden="true" className="h-4 w-4 shrink-0"/>{selectionMode ? 'არჩევის დასრულება' : 'ელემენტის არჩევა'}</button>
            <button type="button" onClick={event => jumpToWorkspace(event,'controls')}><Layout aria-hidden="true" className="h-4 w-4 shrink-0"/> პარამეტრებზე გადასვლა</button>
            {selectionMode && <span className="gs-studio-selection-note" role="status">{selectedElement ? 'არჩეულია: '+selectedElement.label : 'მონიშნეთ ელემენტი საიტზე'}</span>}
          </div>}
          <style>{`
            .gs-visual-preview-frame.gs-visual-select-mode { cursor: crosshair; }
            .gs-visual-preview-frame.gs-visual-select-mode [data-visual-editor-target] { cursor: crosshair !important; }
            .gs-visual-preview-frame.gs-visual-select-mode [data-visual-editor-target]:hover {
              outline: 2px dashed #10b981 !important;
              outline-offset: 2px;
            }
            .gs-visual-preview-frame.gs-visual-select-mode [data-visual-editor-target]:focus-visible {
              outline: 3px solid #10b981 !important;
              outline-offset: 3px;
            }
            .gs-visual-preview-frame[data-visual-editor-selected="hero"] [data-visual-editor-target="hero"],
            .gs-visual-preview-frame[data-visual-editor-selected="hero.image"] [data-visual-editor-target="hero.image"],
            .gs-visual-preview-frame[data-visual-editor-selected="hero.title"] [data-visual-editor-target="hero.title"],
            .gs-visual-preview-frame[data-visual-editor-selected="hero.description"] [data-visual-editor-target="hero.description"],
            .gs-visual-preview-frame[data-visual-editor-selected="hero.button"] [data-visual-editor-target="hero.button"],
            .gs-visual-preview-frame[data-visual-editor-selected="banner"] [data-visual-editor-target="banner"],
            .gs-visual-preview-frame[data-visual-editor-selected="banner.card"] [data-visual-editor-target="banner.card"],
            .gs-visual-preview-frame[data-visual-editor-selected="banner.title"] [data-visual-editor-target="banner.title"],
            .gs-visual-preview-frame[data-visual-editor-selected="banner.image"] [data-visual-editor-target="banner.image"],
            .gs-visual-preview-frame[data-visual-editor-selected="banner.description"] [data-visual-editor-target="banner.description"],
            .gs-visual-preview-frame[data-visual-editor-selected="banner.button"] [data-visual-editor-target="banner.button"],
            .gs-visual-preview-frame[data-visual-editor-selected="flashSale"] [data-visual-editor-target="flashSale"],
            .gs-visual-preview-frame[data-visual-editor-selected="flashSale.title"] [data-visual-editor-target="flashSale.title"],
            .gs-visual-preview-frame[data-visual-editor-selected="flashSale.badge"] [data-visual-editor-target="flashSale.badge"],
            .gs-visual-preview-frame[data-visual-editor-selected="flashSale.description"] [data-visual-editor-target="flashSale.description"],
            .gs-visual-preview-frame[data-visual-editor-selected="flashSale.card"] [data-visual-editor-target="flashSale.card"],
            .gs-visual-preview-frame[data-visual-editor-selected="flashSale.image"] [data-visual-editor-target="flashSale.image"],
            .gs-visual-preview-frame[data-visual-editor-selected="flashSale.timer"] [data-visual-editor-target="flashSale.timer"],
            .gs-visual-preview-frame[data-visual-editor-selected="flashSale.discount"] [data-visual-editor-target="flashSale.discount"],
            .gs-visual-preview-frame[data-visual-editor-selected="flashSale.button"] [data-visual-editor-target="flashSale.button"],
            .gs-visual-preview-frame[data-visual-editor-selected="categories"] [data-visual-editor-target="categories"],
            .gs-visual-preview-frame[data-visual-editor-selected="categories.title"] [data-visual-editor-target="categories.title"],
            .gs-visual-preview-frame[data-visual-editor-selected="categories.description"] [data-visual-editor-target="categories.description"],
            .gs-visual-preview-frame[data-visual-editor-selected="category.card"] [data-visual-editor-target="category.card"],
            .gs-visual-preview-frame[data-visual-editor-selected="category.title"] [data-visual-editor-target="category.title"],
            .gs-visual-preview-frame[data-visual-editor-selected="category.description"] [data-visual-editor-target="category.description"],
            .gs-visual-preview-frame[data-visual-editor-selected="filters"] [data-visual-editor-target="filters"],
            .gs-visual-preview-frame[data-visual-editor-selected="filters.priceLabel"] [data-visual-editor-target="filters.priceLabel"],
            .gs-visual-preview-frame[data-visual-editor-selected="filters.input"] [data-visual-editor-target="filters.input"],
            .gs-visual-preview-frame[data-visual-editor-selected="filters.clearButton"] [data-visual-editor-target="filters.clearButton"],
            .gs-visual-preview-frame[data-visual-editor-selected="filters.sortLabel"] [data-visual-editor-target="filters.sortLabel"],
            .gs-visual-preview-frame[data-visual-editor-selected="filters.sortSelect"] [data-visual-editor-target="filters.sortSelect"],
            .gs-visual-preview-frame[data-visual-editor-selected="product.card"] [data-visual-editor-target="product.card"],
            .gs-visual-preview-frame[data-visual-editor-selected="product.image"] [data-visual-editor-target="product.image"],
            .gs-visual-preview-frame[data-visual-editor-selected="product.title"] [data-visual-editor-target="product.title"],
            .gs-visual-preview-frame[data-visual-editor-selected="product.detail.image"] [data-visual-editor-target="product.detail.image"],
            .gs-visual-preview-frame[data-visual-editor-selected="product.detail.title"] [data-visual-editor-target="product.detail.title"],
            .gs-visual-preview-frame[data-visual-editor-selected="product.detail.price"] [data-visual-editor-target="product.detail.price"],
            .gs-visual-preview-frame[data-visual-editor-selected="product.detail.description"] [data-visual-editor-target="product.detail.description"],
            .gs-visual-preview-frame[data-visual-editor-selected="product.detail.variants"] [data-visual-editor-target="product.detail.variants"],
            .gs-visual-preview-frame[data-visual-editor-selected="product.detail.purchase"] [data-visual-editor-target="product.detail.purchase"],
            .gs-visual-preview-frame[data-visual-editor-selected="product.button"] [data-visual-editor-target="product.button"],
            .gs-visual-preview-frame[data-visual-editor-selected="header"] [data-visual-editor-target="header"],
            .gs-visual-preview-frame[data-visual-editor-selected="header.announcement"] [data-visual-editor-target="header.announcement"],
            .gs-visual-preview-frame[data-visual-editor-selected="header.announcement.text"] [data-visual-editor-target="header.announcement.text"],
            .gs-visual-preview-frame[data-visual-editor-selected="header.brand"] [data-visual-editor-target="header.brand"],
            .gs-visual-preview-frame[data-visual-editor-selected="header.logo"] [data-visual-editor-target="header.logo"],
            .gs-visual-preview-frame[data-visual-editor-selected="header.storeName"] [data-visual-editor-target="header.storeName"],
            .gs-visual-preview-frame[data-visual-editor-selected="header.caption"] [data-visual-editor-target="header.caption"],
            .gs-visual-preview-frame[data-visual-editor-selected="header.menu.toggle"] [data-visual-editor-target="header.menu.toggle"],
            .gs-visual-preview-frame[data-visual-editor-selected="header.search"] [data-visual-editor-target="header.search"],
            .gs-visual-preview-frame[data-visual-editor-selected="header.search.input"] [data-visual-editor-target="header.search.input"],
            .gs-visual-preview-frame[data-visual-editor-selected="header.search.button"] [data-visual-editor-target="header.search.button"],
            .gs-visual-preview-frame[data-visual-editor-selected="header.menu"] [data-visual-editor-target="header.menu"],
            .gs-visual-preview-frame[data-visual-editor-selected="header.menu.heading"] [data-visual-editor-target="header.menu.heading"],
            .gs-visual-preview-frame[data-visual-editor-selected="header.menu.section"] [data-visual-editor-target="header.menu.section"],
            .gs-visual-preview-frame[data-visual-editor-selected="header.menu.sectionTitle"] [data-visual-editor-target="header.menu.sectionTitle"],
            .gs-visual-preview-frame[data-visual-editor-selected="header.menu.link"] [data-visual-editor-target="header.menu.link"],
            .gs-visual-preview-frame[data-visual-editor-selected="header.menu.footer"] [data-visual-editor-target="header.menu.footer"],
            .gs-visual-preview-frame[data-visual-editor-selected="header.menu.languageButton"] [data-visual-editor-target="header.menu.languageButton"],
            .gs-visual-preview-frame[data-visual-editor-selected="footer"] [data-visual-editor-target="footer"],
            .gs-visual-preview-frame[data-visual-editor-selected="footer.links"] [data-visual-editor-target="footer.links"],
            .gs-visual-preview-frame[data-visual-editor-selected="footer.termsLink"] [data-visual-editor-target="footer.termsLink"],
            .gs-visual-preview-frame[data-visual-editor-selected="footer.privacyLink"] [data-visual-editor-target="footer.privacyLink"],
            .gs-visual-preview-frame[data-visual-editor-selected="footer.warrantyLink"] [data-visual-editor-target="footer.warrantyLink"],
            .gs-visual-preview-frame[data-visual-editor-selected="footer.copyright"] [data-visual-editor-target="footer.copyright"] {
              outline: 2px solid #34d399 !important; outline-offset: 3px; position: relative; z-index: 3;
            }
          `}</style>
          <div ref={previewFrameRef} data-editorial-fashion-shell={previewDesign.editorialFashion2026===true?'true':undefined} data-gs-storefront-theme={storefrontThemeScope(previewDesign)} data-gs-storefront-viewport={storefrontThemeScope(previewDesign) ? previewMode : undefined} onClickCapture={handlePreviewSelect} onKeyDownCapture={handlePreviewKeyDown} tabIndex={selectionMode ? 0 : undefined} aria-label={selectionMode ? 'საიტის Preview — ელემენტის არჩევა; გამოსასვლელად Escape' : undefined} data-visual-editor-selected={selectedElement?.id || ''} className={`${previewMode === 'mobile' ? 'geostore-fashion-store gs-visual-preview-frame gs-visual-preview-frame--mobile mx-auto overflow-hidden rounded-2xl border border-slate-600 bg-stone-100 shadow-2xl' : 'geostore-fashion-store gs-visual-preview-frame mx-auto overflow-hidden rounded-2xl border border-slate-600 bg-stone-100 shadow-2xl'}${storefrontThemeScope(previewDesign) && previewMode === 'tablet' ? ' gs-visual-preview-frame--tablet' : ''}${selectionMode ? ' gs-visual-select-mode' : ''}`} style={{ ...previewStyle, maxWidth: previewWidthCap }}>
            {!campaignOnly&&<Header
              visualEditorViewport={previewMode}
              siteSettings={{ ...(siteSettings || {}), visualDesign: previewDesign }}
              visualDesign={previewDesign}
              setActiveTab={NOOP}
              activeTab="store"
              wishlistCount={0}
              cartCount={0}
              comparisonCount={0}
              adminLoggedIn={false}
              setIsAuthOpen={NOOP}
              setAuthMode={NOOP}
              setIsAiAssistantOpen={NOOP}
              setIsImageSearchOpen={NOOP}
              setIsComparisonOpen={NOOP}
              setIsTrackerOpen={NOOP}
              setIsNotificationsOpen={NOOP}
              setSupportOpen={NOOP}
              setIsTermsOpen={NOOP}
              setIsWarrantyOpen={NOOP}
              searchQuery=""
              setSearchQuery={NOOP}
              categories={safeCategories}
              selectedCategory={previewCategory}
              setSelectedCategory={setPreviewCategory}
              handleInstallClick={NOOP}
              currentLang="ka"
              setCurrLang={NOOP}
            />}
            <div className="gs-visual-preview-content">
              {campaignOnly&&<p className="bg-slate-100 p-3 text-xs text-slate-700">წინასწარი ნახვა აჩვენებს რეალურ აქტიურ აქციას. თუ აქცია არ არის აქტიური, პროდუქტის ბარათები არ გამოჩნდება.</p>}
              <StoreView
                campaignPreviewOnly={campaignOnly}
                onChromaDealsAvailability={setPreviewDealsAvailable}
                onOpenTracker={NOOP}
                onOpenTerms={NOOP}
                onOpenPrivacy={NOOP}
                onOpenSupport={NOOP}
                onProductOrderChange={campaignOnly?undefined:productOrder => commitDesign({ ...design, productOrder })}
                currentLang="ka"
                siteSettings={{ ...(siteSettings || {}), visualDesign: previewDesign }}
                visualEditorViewport={previewMode}
                banners={safeBanners}
                categories={safeCategories}
                selectedCategory={previewCategory}
                setSelectedCategory={setPreviewCategory}
                filteredProducts={safeProducts}
                wishlist={[]}
                toggleWishlist={NOOP}
                comparisonList={[]}
                toggleComparison={NOOP}
                addToCart={NOOP}
                formatPrice={formatPrice || (value => String(Number(value || 0).toLocaleString('ka-GE')) + ' ₾')}
              />
            </div>
            {!campaignOnly&&<StorefrontFooter
              visualEditorViewport={previewMode}
              onOpenSupport={NOOP}
              siteSettings={{ ...(siteSettings || {}), visualDesign: previewDesign }}
              visualDesign={previewDesign}
              activeTab="store"
              setActiveTab={NOOP}
              setIsTermsOpen={NOOP}
              setIsWarrantyOpen={NOOP}
              currentLang="ka"
            />}
            {!campaignOnly&&(previewDesign.editorialFashion2026===true || previewDesign.signature2026 === true || Boolean(storefrontThemeScope(previewDesign))) && previewMode === "mobile" && <SignatureMobileNav currentLang="ka" ultraNav={previewDesign.ultra3d2026===true&&previewDesign.editorialFashion2026!==true} compactLabels={previewDesign.editorialFashion2026===true||Boolean(storefrontThemeScope(previewDesign))} onHome={() => setPreviewCategory("ყველა")} onCategories={NOOP} onDeals={previewDealsAvailable?()=>{const target=previewFrameRef.current?.querySelector('.gs-flash-sale-section:is([data-chroma-flash="true"],[data-luxury-flash="true"],[data-ultra-flash="true"])');target?.scrollIntoView({block:'nearest',behavior:'auto'});}:undefined} onWishlist={NOOP} onProfile={NOOP}/>}
          </div>
        </div>
      </div>
    </section>
  );
}
