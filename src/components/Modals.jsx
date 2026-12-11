// src/components/Modals.jsx - GEOSTORE checkout, account and customer dialogs
import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { 
  X, ShieldCheck, FileText, ShoppingBag, Lock, User, Phone, MapPin, Truck, 
  Search, PackageCheck, Clock, Navigation, Map, Bell, Sparkles, Tag 
} from 'lucide-react';
import { normalizeTrackingLookup } from '../utils/orderSafety';
import CustomerOrderProgress from './CustomerOrderProgress.jsx';
import { filterCustomerNotifications, summarizeSupportReplies } from '../utils/customerNotificationCenter.js';
import './customerNotificationCenter.css';
import {supportsBrowserPasswordSave} from '../utils/customerPasswordManager.js';
import './customerPasswordManager.css';

export default function Modals({
  isCheckoutOpen,
  setIsCheckoutOpen,
  checkoutForm,
  checkoutDisplayTotal = '',
  setCheckoutForm,
  handlePlaceOrder,
  isSubmittingOrder = false,
  checkoutError = '',
  checkoutErrorField = null,
  onCheckoutValidationEdit,
  orderConfirmation = null,
  setOrderConfirmation,
  isAuthOpen,
  setIsAuthOpen,
  authMode,
  setAuthMode,
  authForm,
  setAuthForm,
  handleAuthSubmit,
  passkeyAvailable=false,
  passkeyBusy=false,
  passkeyFeedback='',
  onPasskeySignIn,
  isTermsOpen,
  setIsTermsOpen,
  isWarrantyOpen,
  setIsWarrantyOpen,
  isTrackerOpen,
  setIsTrackerOpen,
  isNotificationsOpen,
  setIsNotificationsOpen,
  notifications = [],
  notificationsLoading = false,
  notificationsError = '',
  markAllNotificationsAsRead,
  supportNotificationTickets = [],
  supportNotificationsLoading = false,
  supportNotificationsError = '',
  supportNotificationsHasMore = false,
  onOpenSupportNotifications,
  onOpenOrderHistory,
  lookupOrderForTracking,
  selectedRegion,
  setSelectedRegion,
  deliveryFees = { tbilisi: 0, bigCities: 10, other: 15 },
  currentUser,
  storefrontThemeStyle = {},
  storefrontThemeScope,
  currentLang = 'ka'
}) {
  const [offerPasswordSave,setOfferPasswordSave]=useState(false);
  const [passwordHelpOpen,setPasswordHelpOpen]=useState(false);
  useEffect(()=>{setOfferPasswordSave(false);setPasswordHelpOpen(false);},[isAuthOpen,authMode,currentUser?.id]);
  const passwordWords=({
    ka:{save:'პაროლის დამახსოვრება',offer:'შენახვის შეთავაზება ბრაუზერის პაროლების მენეჯერში',hint:'შესვლის შემდეგ, თუ მოწყობილობა შემოგთავაზებს, აირჩიე პაროლის შენახვა. შემდეგ ჯერზე გამოიყენე შენახული პაროლი. iPhone-ზე ეს იმართება Passwords / AutoFill პარამეტრებით. GEOSTORE პაროლს თავად არ ინახავს.'},
    en:{save:'Remember password',offer:'Offer to save in the browser password manager',hint:'After signing in, accept the browser’s save-password prompt if offered. Next time, use autofill. On iPhone, manage this in Passwords / AutoFill settings. GEOSTORE does not store your password itself.'},
    ru:{save:'Запомнить пароль',offer:'Предложить сохранение в менеджере паролей браузера',hint:'После входа подтвердите сохранение пароля, если браузер предложит. В следующий раз используйте автозаполнение. На iPhone настройте Passwords / AutoFill. GEOSTORE сам не хранит ваш пароль.'}
  })[currentLang] || {save:'პაროლის დამახსოვრება',offer:'შენახვის შეთავაზება ბრაუზერში',hint:'პაროლის შენახვას და ავტომატურ შევსებას მართავს ბრაუზერი.'};
  const [notificationFilter,setNotificationFilter]=useState('all');
  const [notificationSearch,setNotificationSearch]=useState('');
  useEffect(()=>{setNotificationFilter('all');setNotificationSearch('');},[currentUser?.id,isNotificationsOpen]);
  const notificationWords=({
    ka:{all:'ყველა',unread:'წაუკითხავი',read:'წაკითხული',search:'შეკვეთის ნომრით ძიება',empty:'შესაბამისი შეტყობინება არ მოიძებნა.',orders:'შეკვეთების ისტორია',support:'მხარდაჭერის პასუხები',open:'მიმართვების ნახვა',unknown:'მონაცემები დროებით მიუწვდომელია',partial:'ნაჩვენებია ჩატვირთული მიმართვების მონაცემები.',loading:'იტვირთება…',replies:'მიმართვა ახალი პასუხით'},
    en:{all:'All',unread:'Unread',read:'Read',search:'Search order number',empty:'No matching notifications.',orders:'Order history',support:'Support replies',open:'View requests',unknown:'Data temporarily unavailable',partial:'Counts cover loaded requests only.',loading:'Loading…',replies:'requests with new replies'},
    ru:{all:'Все',unread:'Непрочитанные',read:'Прочитанные',search:'Поиск номера заказа',empty:'Подходящих уведомлений нет.',orders:'История заказов',support:'Ответы поддержки',open:'Смотреть обращения',unknown:'Данные временно недоступны',partial:'Учитываются загруженные обращения.',loading:'Загрузка…',replies:'обращений с новыми ответами'}
  })[currentLang] || {all:'ყველა',unread:'წაუკითხავი',read:'წაკითხული',search:'შეკვეთის ნომრით ძიება',empty:'შესაბამისი შეტყობინება არ მოიძებნა.',orders:'შეკვეთების ისტორია',support:'მხარდაჭერის პასუხები',open:'მიმართვების ნახვა',unknown:'მონაცემები დროებით მიუწვდომელია',partial:'ნაჩვენებია ჩატვირთული მიმართვების მონაცემები.',loading:'იტვირთება…',replies:'მიმართვა ახალი პასუხით'};
  const visibleNotifications=filterCustomerNotifications(notifications,notificationFilter,notificationSearch);
  const unreadCount=filterCustomerNotifications(notifications,'unread').length;
  const supportReplyCount=summarizeSupportReplies(supportNotificationTickets);
  const termsCopy = ({
    ka: {
      title: 'წესები და პირობები',
      subtitle: 'მნიშვნელოვანი ინფორმაცია შეკვეთის განთავსებამდე',
      label: 'TERMS & CONDITIONS',
      heading: 'ზოგადი დებულებები',
      body: 'GEOSTORE მარკეტფლეისზე შეკვეთის გაფორმებით მომხმარებელი ეთანხმება წინამდებარე წესებსა და პირობებს.',
      close: 'გასაგებია'
    },
    en: {
      title: 'Terms & Conditions',
      subtitle: 'Important information before placing an order',
      label: 'TERMS & CONDITIONS',
      heading: 'General provisions',
      body: 'By placing an order on the GEOSTORE marketplace, the customer agrees to these terms and conditions.',
      close: 'Understood'
    },
    ru: {
      title: 'Условия и положения',
      subtitle: 'Важная информация перед оформлением заказа',
      label: 'УСЛОВИЯ И ПОЛОЖЕНИЯ',
      heading: 'Общие положения',
      body: 'Оформляя заказ на площадке GEOSTORE, покупатель принимает настоящие условия и положения.',
      close: 'Понятно'
    }
  })[currentLang] || {
    title: 'წესები და პირობები',
    subtitle: 'მნიშვნელოვანი ინფორმაცია შეკვეთის განთავსებამდე',
    label: 'TERMS & CONDITIONS',
    heading: 'ზოგადი დებულებები',
    body: 'GEOSTORE მარკეტფლეისზე შეკვეთის გაფორმებით მომხმარებელი ეთანხმება წინამდებარე წესებსა და პირობებს.',
    close: 'გასაგებია'
  };


  const uiText = ({
    ka: {
      checkoutTitle: 'შეკვეთის გაფორმება', checkoutIntro: 'შეავსეთ მიწოდებისთვის საჭირო ინფორმაცია',
      fullName: 'სრული სახელი', phone: 'ტელეფონის ნომერი', email: 'ელ-ფოსტა', emailInfo: 'შეკვეთის დეტალები ამ ელ-ფოსტასთან იქნება დაკავშირებული.',
      region: 'მიწოდების რეგიონი', tbilisi: 'თბილისი / რუსთავი', bigCities: 'დიდი ქალაქები - ქუთაისი, ბათუმი', otherRegions: 'სხვა რეგიონები / მთიანი ზონა',
      address: 'მიწოდების მისამართი', addressPlaceholder: 'ქუჩა, კორპუსი, ბინა...', sending: 'იგზავნება...', confirmOrder: 'შეკვეთის დადასტურება',
      secureOrder: 'თქვენი შეკვეთა უსაფრთხოდ ინახება GEOSTORE-ში', close: 'დახურვა', orderAccepted: 'შეკვეთა მიღებულია',
      thankYou: 'მადლობა შეძენისთვის. შეინახეთ შეკვეთის კოდი, რომ მოგვიანებით სტატუსი შეამოწმოთ.',
      orderCode: 'შეკვეთის კოდი', copyCode: 'კოდის კოპირება', codeCopied: 'შეკვეთის კოდი დაკოპირდა.',
      emailLabel: 'ელ-ფოსტა:', understood: 'გასაგებია', trackerTitle: 'შეკვეთის სტატუსის შემოწმება', trackerInvalidCode: 'შეკვეთის კოდი არასწორია. გამოიყენეთ სრული ORD კოდი.', trackerInvalidPhone: 'ტელეფონის ნომერი უნდა შეიცავდეს 9–15 ციფრს.',
      orderPhone: 'შეკვეთაზე მითითებული ტელეფონი', checking: 'მოწმდება...', search: 'ძებნა',
      orderDate: 'შეკვეთის თარიღი:', total: 'ჯამური თანხა:', items: 'შეკვეთის შემადგენლობა:',
      products: 'პროდუქტები', deliveryProgress: 'მიწოდების სტატუსის პროგრესი', accepted: 'მიღებულია',
      preparing: 'მზადდება', onTheWay: 'გზაშია 🚚', delivered: 'ჩაბარებულია ✅',
      deliveryInfo: 'ინფორმაცია მიწოდებაზე',
      deliveryNote: 'შეკვეთის სტატუსი ახლდება ადმინპანელიდან. კურიერის GPS მდებარეობა ამჟამად საიტთან დაკავშირებული არ არის, ამიტომ რუკაზე ცოცხალი მდებარეობა არ აისახება.',
      trackerPrompt: 'შეიყვანეთ შეკვეთის კოდი ზედა ველში სტატუსის სანახავად.',
      trackerEmpty: 'შეიყვანეთ შეკვეთის კოდი და შეკვეთისას მითითებული ტელეფონი.',
      trackerNotFound: 'შეკვეთა ვერ მოიძებნა. გადაამოწმეთ კოდი და ტელეფონის ნომერი.',
      trackerFailed: 'შეკვეთის მოძებნა დროებით ვერ ხერხდება. სცადეთ მოგვიანებით.', trackerRateLimited: 'ძალიან ბევრი მცდელობა. უსაფრთხოებისთვის სცადეთ ხელახლა 15 წუთში.',
      notifications: 'შეტყობინებების ცენტრი', totalNotifications: 'სულ შეტყობინება:',
      markRead: 'ყველას წაკითხულად მონიშვნა', noNotifications: 'ახალი შეტყობინებები არ არის.',
      auth: 'ავტორიზაცია', register: 'რეგისტრაცია',
      name: 'სახელი', yourName: 'თქვენი სახელი', password: 'პაროლი',
      login: 'შესვლა სისტემაში', finishRegister: 'რეგისტრაციის დასრულება',
      forgotPassword: 'დაგავიწყდათ პაროლი?', sendReset: 'აღდგენის ბმულის გაგზავნა',
      resetPassword: 'ახალი პაროლის დაყენება', resetEmailHint: 'თუ ანგარიში არსებობს, მიიღებთ აღდგენის წერილს.',
      faceId: 'Face ID-ით / Passkey-ით შესვლა',
      noAccount: 'არ გაქვთ ანგარიში? დარეგისტრირდით', hasAccount: 'უკვე გაქვთ ანგარიში? ავტორიზაცია',
      readOrder: 'შეკვეთის კოდი დაკოპირდა.'
    },
    en: {
      checkoutTitle: 'Checkout', checkoutIntro: 'Enter the information needed for delivery',
      fullName: 'Full name', phone: 'Phone number', email: 'Email', emailInfo: 'Order details will be associated with this email address.',
      region: 'Delivery region', tbilisi: 'Tbilisi / Rustavi', bigCities: 'Major cities – Kutaisi, Batumi', otherRegions: 'Other regions / Mountain areas',
      address: 'Delivery address', addressPlaceholder: 'Street, building, apartment...', sending: 'Submitting...', confirmOrder: 'Confirm order',
      secureOrder: 'Your order is securely stored with GEOSTORE', close: 'Close', orderAccepted: 'Order received',
      thankYou: 'Thank you for your purchase. Keep your order code to check its status later.',
      orderCode: 'Order code', copyCode: 'Copy code', codeCopied: 'Order code copied.',
      emailLabel: 'Email:', understood: 'Got it', trackerTitle: 'Track your order', trackerInvalidCode: 'The order code is invalid. Enter the complete ORD code.', trackerInvalidPhone: 'The phone number must contain 9–15 digits.',
      orderPhone: 'Phone number used for the order', checking: 'Checking...', search: 'Search',
      orderDate: 'Order date:', total: 'Total amount:', items: 'Order items:',
      products: 'Products', deliveryProgress: 'Delivery progress', accepted: 'Accepted',
      preparing: 'Preparing', onTheWay: 'On the way 🚚', delivered: 'Delivered ✅',
      deliveryInfo: 'Delivery information',
      deliveryNote: 'Order status is updated by the admin panel. Courier GPS tracking is not currently connected to the site, so a live location is not shown on the map.',
      trackerPrompt: 'Enter your order code above to view its status.',
      trackerEmpty: 'Enter the order code and the phone number used when placing the order.',
      trackerNotFound: 'Order not found. Check the code and phone number.',
      trackerFailed: 'Order tracking is temporarily unavailable. Please try again later.', trackerRateLimited: 'Too many attempts. For security, please try again in 15 minutes.',
      notifications: 'Notifications', totalNotifications: 'Total notifications:',
      markRead: 'Mark all as read', noNotifications: 'There are no new notifications.',
      auth: 'Sign in', register: 'Create account',
      name: 'Name', yourName: 'Your name', password: 'Password',
      login: 'Sign in', finishRegister: 'Complete registration',
      forgotPassword: 'Forgot password?', sendReset: 'Send reset link',
      resetPassword: 'Set a new password', resetEmailHint: 'If an account exists, a reset email will be sent.',
      faceId: 'Continue with Face ID / Passkey',
      noAccount: 'Don’t have an account? Register', hasAccount: 'Already have an account? Sign in',
      readOrder: 'Order code copied.'
    },
    ru: {
      checkoutTitle: 'Оформление заказа', checkoutIntro: 'Заполните данные, необходимые для доставки',
      fullName: 'Полное имя', phone: 'Номер телефона', email: 'Электронная почта', emailInfo: 'Данные заказа будут связаны с этим адресом электронной почты.',
      region: 'Регион доставки', tbilisi: 'Тбилиси / Рустави', bigCities: 'Крупные города — Кутаиси, Батуми', otherRegions: 'Другие регионы / Горные районы',
      address: 'Адрес доставки', addressPlaceholder: 'Улица, здание, квартира...', sending: 'Отправка...', confirmOrder: 'Подтвердить заказ',
      secureOrder: 'Ваш заказ надежно сохраняется в GEOSTORE', close: 'Закрыть', orderAccepted: 'Заказ принят',
      thankYou: 'Спасибо за покупку. Сохраните код заказа, чтобы позже проверить его статус.',
      orderCode: 'Код заказа', copyCode: 'Скопировать код', codeCopied: 'Код заказа скопирован.',
      emailLabel: 'Эл. почта:', understood: 'Понятно', trackerTitle: 'Статус заказа', trackerInvalidCode: 'Неверный код заказа. Введите полный код ORD.', trackerInvalidPhone: 'Номер телефона должен содержать 9–15 цифр.',
      orderPhone: 'Телефон, указанный при заказе', checking: 'Проверка...', search: 'Поиск',
      orderDate: 'Дата заказа:', total: 'Итого:', items: 'Состав заказа:',
      products: 'Товары', deliveryProgress: 'Статус доставки', accepted: 'Принят',
      preparing: 'Готовится', onTheWay: 'В пути 🚚', delivered: 'Доставлен ✅',
      deliveryInfo: 'Информация о доставке',
      deliveryNote: 'Статус заказа обновляется через панель администратора. GPS-отслеживание курьера пока не подключено к сайту, поэтому текущее местоположение на карте не отображается.',
      trackerPrompt: 'Введите код заказа выше, чтобы посмотреть его статус.',
      trackerEmpty: 'Введите код заказа и номер телефона, указанный при оформлении.',
      trackerNotFound: 'Заказ не найден. Проверьте код и номер телефона.',
      trackerFailed: 'Отслеживание заказа временно недоступно. Попробуйте позже.', trackerRateLimited: 'Слишком много попыток. В целях безопасности попробуйте снова через 15 минут.',
      notifications: 'Уведомления', totalNotifications: 'Всего уведомлений:',
      markRead: 'Отметить все как прочитанные', noNotifications: 'Новых уведомлений нет.',
      auth: 'Вход', register: 'Регистрация',
      name: 'Имя', yourName: 'Ваше имя', password: 'Пароль',
      login: 'Войти', finishRegister: 'Завершить регистрацию',
      forgotPassword: 'Забыли пароль?', sendReset: 'Отправить ссылку',
      resetPassword: 'Установить новый пароль', resetEmailHint: 'Если аккаунт существует, письмо будет отправлено.',
      faceId: 'Войти с Face ID / Passkey',
      noAccount: 'Нет аккаунта? Зарегистрируйтесь', hasAccount: 'Уже есть аккаунт? Войти',
      readOrder: 'Код заказа скопирован.'
    }
  })[currentLang] || null;
  const copy = uiText || {
    checkoutTitle: 'შეკვეთის გაფორმება', checkoutIntro: 'შეავსეთ მიწოდებისთვის საჭირო ინფორმაცია',
    fullName: 'სრული სახელი', phone: 'ტელეფონის ნომერი', email: 'ელ-ფოსტა', emailInfo: 'შეკვეთის დეტალები ამ ელ-ფოსტასთან იქნება დაკავშირებული.',
    region: 'მიწოდების რეგიონი', tbilisi: 'თბილისი / რუსთავი', bigCities: 'დიდი ქალაქები - ქუთაისი, ბათუმი', otherRegions: 'სხვა რეგიონები / მთიანი ზონა',
    address: 'მიწოდების მისამართი', addressPlaceholder: 'ქუჩა, კორპუსი, ბინა...', sending: 'იგზავნება...', confirmOrder: 'შეკვეთის დადასტურება',
    secureOrder: 'თქვენი შეკვეთა უსაფრთხოდ ინახება GEOSTORE-ში', close: 'დახურვა', orderAccepted: 'შეკვეთა მიღებულია',
    thankYou: 'მადლობა შეძენისთვის. შეინახეთ შეკვეთის კოდი, რომ მოგვიანებით სტატუსი შეამოწმოთ.',
    orderCode: 'შეკვეთის კოდი', copyCode: 'კოდის კოპირება', codeCopied: 'შეკვეთის კოდი დაკოპირდა.',
    emailLabel: 'ელ-ფოსტა:', understood: 'გასაგებია', trackerTitle: 'შეკვეთის სტატუსის შემოწმება', trackerInvalidCode: 'შეკვეთის კოდი არასწორია. გამოიყენეთ სრული ORD კოდი.', trackerInvalidPhone: 'ტელეფონის ნომერი უნდა შეიცავდეს 9–15 ციფრს.',
    orderPhone: 'შეკვეთაზე მითითებული ტელეფონი', checking: 'მოწმდება...', search: 'ძებნა',
    orderDate: 'შეკვეთის თარიღი:', total: 'ჯამური თანხა:', items: 'შეკვეთის შემადგენლობა:',
    products: 'პროდუქტები', deliveryProgress: 'მიწოდების სტატუსის პროგრესი', accepted: 'მიღებულია',
    preparing: 'მზადდება', onTheWay: 'გზაშია 🚚', delivered: 'ჩაბარებულია ✅',
    deliveryInfo: 'ინფორმაცია მიწოდებაზე', deliveryNote: 'შეკვეთის სტატუსი ახლდება ადმინპანელიდან. კურიერის GPS მდებარეობა ამჟამად საიტთან დაკავშირებული არ არის, ამიტომ რუკაზე ცოცხალი მდებარეობა არ აისახება.',
    trackerPrompt: 'შეიყვანეთ შეკვეთის კოდი ზედა ველში სტატუსის სანახავად.',
    trackerEmpty: 'შეიყვანეთ შეკვეთის კოდი და შეკვეთისას მითითებული ტელეფონი.',
    trackerNotFound: 'შეკვეთა ვერ მოიძებნა. გადაამოწმეთ კოდი და ტელეფონის ნომერი.',
    trackerFailed: 'შეკვეთის მოძებნა დროებით ვერ ხერხდება. სცადეთ მოგვიანებით.',
    notifications: 'შეტყობინებების ცენტრი', totalNotifications: 'სულ შეტყობინება:',
    markRead: 'ყველას წაკითხულად მონიშვნა', noNotifications: 'ახალი შეტყობინებები არ არის.',
    auth: 'ავტორიზაცია', register: 'რეგისტრაცია', pinLogin: 'PIN-კოდით შესვლა',
    name: 'სახელი', yourName: 'თქვენი სახელი', password: 'პაროლი',
    login: 'შესვლა სისტემაში', finishRegister: 'რეგისტრაციის დასრულება',
    faceId: 'Face ID-ით / Passkey-ით შესვლა',
    noAccount: 'არ გაქვთ ანგარიში? დარეგისტრირდით', hasAccount: 'უკვე გაქვთ ანგარიში? ავტორიზაცია',
    readOrder: 'შეკვეთის კოდი დაკოპირდა.'
  };
  const localizeMessage = (message) => {
    const messages = {
      'შეიყვანეთ შეკვეთის კოდი და შეკვეთისას მითითებული ტელეფონი.': copy.trackerEmpty,
      'შეავსეთ სახელი, ტელეფონი და მისამართი.': currentLang === 'en' ? 'Enter your name, phone number and address.' : currentLang === 'ru' ? 'Укажите имя, номер телефона и адрес.' : 'შეავსეთ სახელი, ტელეფონი და მისამართი.',
      'სტუმრის შეკვეთისთვის მიუთითეთ სწორი ელ-ფოსტა.': currentLang === 'en' ? 'Enter a valid email address for guest checkout.' : currentLang === 'ru' ? 'Укажите корректный адрес электронной почты для заказа без входа.' : 'სტუმრის შეკვეთისთვის მიუთითეთ სწორი ელ-ფოსტა.',
      'კალათა ცარიელია. დაამატეთ პროდუქტი შეკვეთამდე.': currentLang === 'en' ? 'Your cart is empty. Add a product before checkout.' : currentLang === 'ru' ? 'Корзина пуста. Добавьте товар перед оформлением заказа.' : 'კალათა ცარიელია. დაამატეთ პროდუქტი შეკვეთამდე.',
      'შეკვეთა ვერ მოიძებნა. გადაამოწმეთ კოდი და ტელეფონის ნომერი.': copy.trackerNotFound,
      'შეკვეთის მოძებნა დროებით ვერ ხერხდება. სცადეთ მოგვიანებით.': copy.trackerFailed,
      'შეკვეთის კოდი დაკოპირდა.': copy.codeCopied
    };
    return messages[message] || message;
  };
  const getNotificationCopy = (notification) => {
    const raw = String(notification?.status || '').trim().toLowerCase();
    const groups = {
      received: ['ახალი', 'new', 'новый'],
      processing: ['მუშავდება', 'processing', 'в обработке'],
      shipped: ['გაგზავნილი', 'shipped', 'отправлен', 'გზაშია', 'on the way', 'в пути'],
      completed: [],
      delivered: ['დასრულებული', 'completed', 'завершён', 'ჩაბარებულია', 'delivered', 'доставлен'],
      cancelled: ['გაუქმებული', 'cancelled', 'canceled', 'отменён']
    };
    const key = Object.keys(groups).find((name) => groups[name].includes(raw)) || 'updated';
    const copy = {
      received: {
        ka: ['შეკვეთა მიღებულია', 'თქვენი შეკვეთა მიღებულია და მალე დაიწყება დამუშავება.'],
        en: ['Order received', 'Your order has been received and will be processed soon.'],
        ru: ['Заказ принят', 'Ваш заказ принят и скоро будет обработан.']
      },
      processing: {
        ka: ['შეკვეთა მუშავდება', 'თქვენი შეკვეთა მუშავდება. გაცნობებთ სტატუსის შემდეგ ცვლილებას.'],
        en: ['Order processing', 'Your order is being processed. We will notify you when it changes.'],
        ru: ['Заказ обрабатывается', 'Ваш заказ обрабатывается. Мы сообщим об изменении статуса.']
      },
      shipped: {
        ka: ['შეკვეთა გამოგზავნილია', 'თქვენი შეკვეთა გადაეცა მიწოდების პროცესს.'],
        en: ['Order shipped', 'Your order has entered the delivery process.'],
        ru: ['Заказ отправлен', 'Ваш заказ передан в доставку.']
      },
      completed: {
        ka: ['შეკვეთა დასრულებულია', 'თქვენი შეკვეთა დასრულებულად აღირიცხა.'],
        en: ['Order completed', 'Your order has been marked as completed.'],
        ru: ['Заказ завершён', 'Ваш заказ отмечен как завершённый.']
      },
      delivered: {
        ka: ['შეკვეთა ჩაბარებულია', 'თქვენი შეკვეთა წარმატებით ჩაბარდა.'],
        en: ['Order delivered', 'Your order has been successfully delivered.'],
        ru: ['Заказ доставлен', 'Ваш заказ успешно доставлен.']
      },
      cancelled: {
        ka: ['შეკვეთა გაუქმებულია', 'თქვენი შეკვეთა გაუქმდა. საჭიროების შემთხვევაში დაუკავშირდით მხარდაჭერას.'],
        en: ['Order cancelled', 'Your order was cancelled. Contact support if you need help.'],
        ru: ['Заказ отменён', 'Ваш заказ отменён. Если нужна помощь, свяжитесь с поддержкой.']
      },
      updated: {
        ka: ['შეკვეთის სტატუსი განახლდა', 'თქვენი შეკვეთის სტატუსი შეიცვალა. დეტალები იხილეთ შეკვეთების ისტორიაში.'],
        en: ['Order status updated', 'Your order status has changed. See your order history for details.'],
        ru: ['Статус заказа обновлён', 'Статус вашего заказа изменился. Подробности доступны в истории заказов.']
      }
    };
    const language = currentLang === 'en' ? 'en' : currentLang === 'ru' ? 'ru' : 'ka';
    const orderCode = notification?.orderId ? ` · #${notification.orderId}` : '';
    return {
      title: copy[key][language][0] + orderCode,
      message: copy[key][language][1]
    };
  };
  const localizedNotificationDate = (date) => {
    if (date === 'დღეს') return currentLang === 'en' ? 'Today' : currentLang === 'ru' ? 'Сегодня' : date;
    if (date === 'გუშინ') return currentLang === 'en' ? 'Yesterday' : currentLang === 'ru' ? 'Вчера' : date;
    return date;
  };
  const localizedStatus = (status) => {
    const key = String(status || '').trim().toLowerCase();
    const labels = {
      'ახალი': ['ახალი', 'New', 'Новый'], new: ['ახალი', 'New', 'Новый'], 'новый': ['ახალი', 'New', 'Новый'],
      'მზადდება': ['მზადდება', 'Preparing', 'Готовится'],
      'მუშავდება': ['მუშავდება', 'Processing', 'В обработке'], processing: ['მუშავდება', 'Processing', 'В обработке'], 'в обработке': ['მუშავდება', 'Processing', 'В обработке'],
      'კურიერთან': ['კურიერთან', 'With courier', 'У курьера'],
      'გაგზავნილი': ['გაგზავნილი', 'Shipped', 'Отправлен'], shipped: ['გაგზავნილი', 'Shipped', 'Отправлен'], 'გზაშია': ['გზაშია', 'On the way', 'В пути'], 'on the way': ['გზაშია', 'On the way', 'В пути'], 'в пути': ['გზაშია', 'On the way', 'В пути'], 'отправлен': ['გაგზავნილი', 'Shipped', 'Отправлен'],
      'დასრულებული': ['ჩაბარებულია', 'Delivered', 'Доставлен'], completed: ['ჩაბარებულია', 'Delivered', 'Доставлен'], 'ჩაბარებულია': ['ჩაბარებულია', 'Delivered', 'Доставлен'], delivered: ['ჩაბარებულია', 'Delivered', 'Доставлен'], 'доставлен': ['ჩაბარებულია', 'Delivered', 'Доставлен'], 'завершён': ['ჩაბარებულია', 'Delivered', 'Доставлен'],
      'გაუქმებული': ['გაუქმებული', 'Cancelled', 'Отменён'], cancelled: ['გაუქმებული', 'Cancelled', 'Отменён'], canceled: ['გაუქმებული', 'Cancelled', 'Отменён'], 'отменён': ['გაუქმებული', 'Cancelled', 'Отменён']
    };
    const languageIndex = currentLang === 'en' ? 1 : currentLang === 'ru' ? 2 : 0;
    return labels[key]?.[languageIndex] || status || labels.new[languageIndex];
  };

  const [searchOrderId, setSearchOrderId] = useState('');
  const [searchOrderPhone, setSearchOrderPhone] = useState('');
  const [isSearchingOrder, setIsSearchingOrder] = useState(false);
  const [trackedOrder, setTrackedOrder] = useState(null);
  const [trackerError, setTrackerError] = useState('');
  const trackerFeedbackRef = useRef(null);
  const trackerDialogRef = useRef(null);
  const notificationsDialogRef = useRef(null);
  useEffect(() => {
    if (!isNotificationsOpen && !isTrackerOpen) return undefined;
    const dialog = isNotificationsOpen ? notificationsDialogRef.current : trackerDialogRef.current;
    const previous = document.activeElement;
    dialog?.querySelector('button')?.focus();
    const onKey = event => {
      if (event.key === 'Escape') {
        event.preventDefault();
        if (isNotificationsOpen) setIsNotificationsOpen(false);
        else { setIsTrackerOpen(false); setTrackedOrder(null); setTrackerError(''); }
        return;
      }
      if (event.key !== 'Tab') return;
      const nodes = [...(dialog?.querySelectorAll('button:not([disabled]), input:not([disabled]), [tabindex="0"]') || [])].filter(node => node.getClientRects().length);
      if (!nodes.length) return;
      if (!dialog.contains(document.activeElement) || (event.shiftKey && document.activeElement === nodes[0])) { event.preventDefault(); (event.shiftKey ? nodes[nodes.length-1] : nodes[0]).focus(); }
      else if (!event.shiftKey && document.activeElement === nodes[nodes.length-1]) { event.preventDefault(); nodes[0].focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); if (previous?.isConnected) previous.focus?.(); };
  }, [isNotificationsOpen, isTrackerOpen, setIsNotificationsOpen, setIsTrackerOpen]);
  // Checkout errors are below long phone forms; keep feedback keyboard-readable.
  const checkoutErrorRef = useRef(null);
  const checkoutFormRef = useRef(null);
  const checkoutDialogRef = useRef(null);

  // Stage 47 — keyboard-contained checkout. The opening cart button is the
  // return target, unless it is removed after a successful order.
  useEffect(() => {
    if (!isCheckoutOpen) return undefined;
    const previousFocus = document.activeElement;
    const frame = window.requestAnimationFrame(() => {
      checkoutFormRef.current?.querySelector('input[name="name"]')?.focus({ preventScroll: true });
    });
    return () => {
      window.cancelAnimationFrame(frame);
      if (previousFocus?.isConnected && typeof previousFocus.focus === 'function') {
        previousFocus.focus({ preventScroll: true });
      }
    };
  }, [isCheckoutOpen]);

  useEffect(() => {
    if (!isCheckoutOpen) return undefined;
    const handleCheckoutKeys = (event) => {
      if (event.key === 'Escape') {
        if (isSubmittingOrder) return;
        event.preventDefault();
        setIsCheckoutOpen(false);
        return;
      }
      if (event.key !== 'Tab') return;
      const dialog = checkoutDialogRef.current;
      if (!dialog) return;
      const focusable = [...dialog.querySelectorAll('button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')]
        .filter(node => node.getClientRects().length > 0 && getComputedStyle(node).visibility !== 'hidden');
      if (!focusable.length) {
        event.preventDefault();
        return;
      }
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (!dialog.contains(document.activeElement) || (event.shiftKey && document.activeElement === first)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', handleCheckoutKeys);
    return () => document.removeEventListener('keydown', handleCheckoutKeys);
  }, [isCheckoutOpen, isSubmittingOrder, setIsCheckoutOpen]);

  const updateCheckoutField = (field, value) => {
    setCheckoutForm(current => ({ ...current, [field]: value }));
    if (checkoutErrorField === field) onCheckoutValidationEdit?.();
  };

  useEffect(() => {
    if (!isCheckoutOpen || !checkoutError) return undefined;
    const frame = window.requestAnimationFrame(() => {
      const target = checkoutErrorRef.current;
      const form = checkoutFormRef.current;
      if (!target || !form) return;
      const field = checkoutErrorField ? form.querySelector(`[name="${checkoutErrorField}"]`) : null;
      // Field validation errors return to the editable control; service/stock
      // errors retain the existing accessible alert below the form.
      const focusTarget = field && !field.readOnly ? field : target;
      if (focusTarget === target) target.focus({ preventScroll: true });
      else focusTarget.focus({ preventScroll: true });
      const formRect = form.getBoundingClientRect();
      const feedbackRect = focusTarget.getBoundingClientRect();
      if (feedbackRect.bottom > formRect.bottom || feedbackRect.top < formRect.top) {
        form.scrollTo({
          top: Math.max(0, form.scrollTop + feedbackRect.top - formRect.top - 14),
          behavior: 'smooth'
        });
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [isCheckoutOpen, checkoutError, checkoutErrorField]);

  useEffect(() => {
    if (!isTrackerOpen || (!trackerError && !trackedOrder)) return undefined;
    const frame = window.requestAnimationFrame(() => {
      const dialog = trackerDialogRef.current;
      const target = trackerFeedbackRef.current;
      if (!dialog || !target) return;
      const dialogRect = dialog.getBoundingClientRect();
      const targetRect = target.getBoundingClientRect();
      const targetTop = dialog.scrollTop + targetRect.top - dialogRect.top;
      dialog.scrollTo({
        top: Math.max(0, targetTop - 18),
        behavior: 'smooth'
      });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [isTrackerOpen, trackerError, trackedOrder]);

  const handleSearchOrder = async (e) => {
    e.preventDefault();
    const normalizedLookup = normalizeTrackingLookup(searchOrderId, searchOrderPhone);

    if (!normalizedLookup.valid) {
      setTrackedOrder(null);
      setTrackerError(normalizedLookup.reason === 'order_id'
        ? copy.trackerInvalidCode
        : copy.trackerInvalidPhone);
      return;
    }
    if (isSearchingOrder) return;
    if (typeof lookupOrderForTracking !== 'function') {
      setTrackerError(copy.trackerFailed);
      return;
    }
    const { orderId: cleanId, phone: cleanPhone } = normalizedLookup;

    setIsSearchingOrder(true);
    setTrackedOrder(null);
    setTrackerError('');
    try {
      const found = await lookupOrderForTracking(cleanId, cleanPhone);
      if (found?.rateLimited === true) {
        setTrackerError(copy.trackerRateLimited);
        return;
      }
      if (!found || typeof found !== 'object' || !found.id) {
        setTrackerError('შეკვეთა ვერ მოიძებნა. გადაამოწმეთ კოდი და ტელეფონის ნომერი.');
        return;
      }
      setTrackedOrder(found);
    } catch (error) {
      if (error?.message === 'ORDER_TRACKING_RATE_LIMITED') {
        setTrackerError(copy.trackerRateLimited);
      } else {
        console.error('Secure order tracking failed:', error);
        setTrackerError(copy.trackerFailed);
      }
    } finally {
      setIsSearchingOrder(false);
    }
  };


  const getTrackerStatusClasses = (status) => {
    const s = String(status || '').trim().toLowerCase();
    if (['გაუქმებული', 'cancelled', 'canceled', 'отменён'].includes(s)) {
      return 'bg-rose-500/10 text-rose-300 border border-rose-500/30';
    }
    if (['ჩაბარებულია', 'დასრულებული', 'delivered', 'completed', 'доставлен', 'завершён'].includes(s)) {
      return 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30';
    }
    if (['გზაშია', 'გაგზავნილი', 'კურიერთან', 'shipped', 'on the way', 'в пути', 'отправлен'].includes(s)) {
      return 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/30';
    }
    if (['მზადდება', 'მუშავდება', 'processing', 'в обработке'].includes(s)) {
      return 'bg-amber-500/10 text-amber-300 border border-amber-500/30';
    }
    return 'bg-blue-500/10 text-blue-300 border border-blue-500/30';
  };

  return (
    <>
      {/* 1. შეკვეთის გაფორმების მოდალი */}
      {isCheckoutOpen && createPortal(
        <div data-gs-storefront-theme={['chroma','luxury-3d','ultra-3d'].includes(storefrontThemeScope) ? storefrontThemeScope : undefined} style={storefrontThemeStyle} className="gs-commerce-overlay gs-commerce-overlay--checkout fixed inset-0 z-[10000] flex items-center justify-center bg-black/65 p-3 backdrop-blur-sm sm:p-6">
          <section
            ref={checkoutDialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="geostore-checkout-title"
            aria-describedby="geostore-checkout-intro"
            className="gs-commerce-dialog gs-commerce-dialog--checkout gs-checkout-dialog relative flex max-h-[min(92dvh,860px)] w-full max-w-xl flex-col overflow-hidden rounded-[26px] border border-black/10 bg-white text-neutral-950 shadow-[0_30px_100px_rgba(0,0,0,0.35)]"
          >
            <header className="gs-checkout-header flex shrink-0 items-center justify-between border-b border-neutral-200 px-5 py-4 sm:px-7 sm:py-5">
              <div className="gs-checkout-heading min-w-0">
                <p className="gs-checkout-brand mb-1 text-[9px] font-semibold text-neutral-500">GEOSTORE</p>
                <h3 id="geostore-checkout-title" className="text-lg font-semibold tracking-tight sm:text-xl">{copy.checkoutTitle}</h3>
                <p id="geostore-checkout-intro" className="mt-1 text-[11px] text-neutral-500">{copy.checkoutIntro}</p>
              </div>
              <button
                type="button"
                aria-label={copy.close}
                onClick={() => setIsCheckoutOpen(false)}
                disabled={isSubmittingOrder}
                className="gs-checkout-close grid h-11 w-11 shrink-0 place-items-center rounded-full border border-neutral-200 text-neutral-600 transition hover:bg-neutral-100 hover:text-black"
              >
                <X className="h-4 w-4" />
              </button>
            </header>

            <form ref={checkoutFormRef} onSubmit={handlePlaceOrder} aria-busy={isSubmittingOrder} aria-describedby={checkoutError ? 'geostore-checkout-error' : undefined} className="gs-checkout-form min-h-0 space-y-4 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
              <div className="gs-checkout-contact-grid grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block space-y-1.5">
                  <span className="text-[11px] font-semibold text-neutral-700">{copy.fullName} <span className="text-neutral-400">*</span></span>
                  <span className="relative block">
                    <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                    <input type="text" name="name" aria-invalid={checkoutErrorField === 'name' && Boolean(checkoutError)} aria-describedby={checkoutErrorField === 'name' && checkoutError ? 'geostore-checkout-error' : undefined} required minLength={2} maxLength={100} autoComplete="name" placeholder={copy.fullName} value={checkoutForm.name}
                      onChange={e => updateCheckoutField('name', e.target.value)}
                      className="w-full rounded-xl border border-neutral-200 bg-neutral-50 py-3 pl-10 pr-3 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-neutral-900 focus:bg-white" />
                  </span>
                </label>

                <label className="block space-y-1.5">
                  <span className="text-[11px] font-semibold text-neutral-700">{copy.phone} <span className="text-neutral-400">*</span></span>
                  <span className="relative block">
                    <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                    <input type="tel" name="phone" aria-invalid={checkoutErrorField === 'phone' && Boolean(checkoutError)} aria-describedby={checkoutErrorField === 'phone' && checkoutError ? 'geostore-checkout-error' : undefined} required minLength={9} maxLength={24} autoComplete="tel" inputMode="tel" placeholder="599 00 00 00" value={checkoutForm.phone}
                      onChange={e => updateCheckoutField('phone', e.target.value)}
                      className="w-full rounded-xl border border-neutral-200 bg-neutral-50 py-3 pl-10 pr-3 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-neutral-900 focus:bg-white" />
                  </span>
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="text-[11px] font-semibold text-neutral-700" >{copy.email} {!currentUser?.email && <span className="text-neutral-400">*</span>}</span>
                <input type="email" name="email" aria-invalid={checkoutErrorField === 'email' && Boolean(checkoutError)} aria-describedby={checkoutErrorField === 'email' && checkoutError ? 'geostore-checkout-error' : undefined} maxLength={254} required={!currentUser?.email} readOnly={Boolean(currentUser?.email)} autoComplete="email"
                  placeholder="name@example.com" value={currentUser?.email || checkoutForm.email || ''}
                  onChange={e => updateCheckoutField('email', e.target.value)}
                  className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-3 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-neutral-900 focus:bg-white read-only:cursor-not-allowed read-only:opacity-65" />
                <span className="block text-[10px] text-neutral-500">{copy.emailInfo}</span>
              </label>

              <label className="block space-y-1.5">
                <span className="text-[11px] font-semibold text-neutral-700" >{copy.region} <span className="text-neutral-400">*</span></span>
                <span className="relative block">
                  <Truck className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                  <select name="region" value={selectedRegion || 'tbilisi'} onChange={e => setSelectedRegion && setSelectedRegion(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-neutral-200 bg-neutral-50 py-3 pl-10 pr-4 text-sm text-neutral-900 outline-none transition focus:border-neutral-900 focus:bg-white">
                    <option value="tbilisi">{copy.tbilisi} ({deliveryFees.tbilisi} ₾)</option>
                    <option value="bigCities">{copy.bigCities} ({deliveryFees.bigCities} ₾)</option>
                    <option value="other">{copy.otherRegions} ({deliveryFees.other} ₾)</option>
                  </select>
                </span>
              </label>

              <label className="block space-y-1.5">
                <span className="text-[11px] font-semibold text-neutral-700" >{copy.address} <span className="text-neutral-400">*</span></span>
                <span className="relative block">
                  <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                  <input type="text" name="address" aria-invalid={checkoutErrorField === 'address' && Boolean(checkoutError)} aria-describedby={checkoutErrorField === 'address' && checkoutError ? 'geostore-checkout-error' : undefined} required minLength={3} maxLength={300} autoComplete="street-address" placeholder={copy.addressPlaceholder} value={checkoutForm.address}
                    onChange={e => updateCheckoutField('address', e.target.value)}
                    className="w-full rounded-xl border border-neutral-200 bg-neutral-50 py-3 pl-10 pr-3 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-neutral-900 focus:bg-white" />
                </span>
              </label>

              {checkoutError && (
                <p ref={checkoutErrorRef} tabIndex={-1} id="geostore-checkout-error" role="alert" aria-atomic="true" className="gs-checkout-error rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-xs font-medium leading-relaxed text-red-700">
                  {localizeMessage(checkoutError)}
                </p>
              )}

              <div className="gs-checkout-submit-area border-t border-neutral-200 pt-4">
                {checkoutDisplayTotal && <div className="gs-checkout-total-preview"><span>{currentLang === 'en' ? 'Order total' : currentLang === 'ru' ? 'Итого заказа' : 'შეკვეთის ჯამი'}</span><strong>{checkoutDisplayTotal}</strong></div>}
                <button type="submit" disabled={isSubmittingOrder}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-neutral-950 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-55">
                  {isSubmittingOrder ? copy.sending : copy.confirmOrder}
                </button>
                <p className="mt-3 text-center text-[10px] text-neutral-500">{copy.secureOrder}</p>
              </div>
            </form>
          </section>
        </div>,
        document.body
      )}

      {orderConfirmation && createPortal(
        <div data-gs-storefront-theme={['chroma','luxury-3d','ultra-3d'].includes(storefrontThemeScope) ? storefrontThemeScope : undefined} style={storefrontThemeStyle} className="gs-commerce-overlay gs-commerce-overlay--success fixed inset-0 z-[10001] flex items-center justify-center overflow-y-auto bg-black/70 p-4 py-8 backdrop-blur-sm">
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="geostore-order-success-title"
            className="gs-commerce-dialog gs-commerce-dialog--success gs-order-success-dialog my-auto w-full max-w-md overflow-hidden rounded-[28px] border border-white/15 bg-white text-center text-neutral-950 shadow-[0_30px_100px_rgba(0,0,0,0.4)]"
          >
            <div className="px-6 pb-6 pt-8 sm:px-8 sm:pt-9">
              <div className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-full bg-neutral-950 text-white">
                <PackageCheck className="h-7 w-7" />
              </div>
              <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.3em] text-neutral-500">GEOSTORE · ORDER CONFIRMED</p>
              <h3 id="geostore-order-success-title" className="text-xl font-semibold tracking-tight sm:text-2xl">{copy.orderAccepted}</h3>
              <p className="mx-auto mt-2 max-w-xs text-xs leading-relaxed text-neutral-500">{copy.thankYou}</p>
              <div className="gs-order-code-panel mt-6 min-w-0 max-w-full overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-50 p-3 sm:p-5">
                <span className="block text-[10px] font-medium uppercase tracking-[0.18em] text-neutral-500" >{copy.orderCode}</span>
                <code
                  dir="ltr"
                  aria-label={`${copy.orderCode}: ${orderConfirmation.id}`}
                  className="gs-order-code-value mt-2 block min-w-0 w-full max-w-full break-all rounded-lg px-1 py-2 text-center text-base font-bold leading-relaxed text-neutral-950 [overflow-wrap:anywhere] sm:text-lg"
                >{String(orderConfirmation.id || '').trim() ? `#${String(orderConfirmation.id).trim()}` : '—'}</code>
                <button type="button"
                  disabled={!String(orderConfirmation.id || '').trim()}
                  onClick={() => {
                    const code = String(orderConfirmation.id || '').trim();
                    if (!code) return;
                    if (navigator.clipboard?.writeText) {
                      navigator.clipboard.writeText(code)
                        .then(() => alert(copy.codeCopied))
                        .catch(() => alert(copy.orderCode + ': ' + code));
                    } else {
                      alert(copy.orderCode + ': ' + code);
                    }
                  }}
                  className="mt-3 inline-flex min-h-10 items-center justify-center rounded-full border border-neutral-300 bg-white px-4 py-2 text-[11px] font-semibold text-neutral-800 transition hover:border-neutral-950 hover:bg-neutral-950 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                >{copy.copyCode}</button>
              </div>
              {Number.isFinite(orderConfirmation.totalGEL) && orderConfirmation.totalGEL >= 0 && (
                <div className="gs-confirmed-order-total mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-3 text-sm text-neutral-900">
                  <span>{currentLang === 'en' ? 'Confirmed order total' : currentLang === 'ru' ? 'Подтверждённая сумма заказа' : 'შეკვეთის დადასტურებული თანხა'}</span>
                  <strong className="tabular-nums">{orderConfirmation.totalGEL.toFixed(2)} ₾</strong>
                </div>
              )}
              {orderConfirmation.cartReviewRequired === true && (
                <p role="status" className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs leading-relaxed text-amber-950">
                  {currentLang === 'en' ? 'Your order is confirmed. Your cart was preserved because its contents could not be safely cleared. Review the cart before placing another order.'
                    : currentLang === 'ru' ? 'Заказ подтверждён. Корзина сохранена, так как её нельзя было безопасно очистить. Проверьте корзину перед новым заказом.'
                    : 'შეკვეთა დადასტურებულია. კალათა შენარჩუნებულია, რადგან მისი უსაფრთხოდ გასუფთავება ვერ დადასტურდა. ახალი შეკვეთის გაფორმებამდე გადაამოწმეთ კალათა.'}
                </p>
              )}
              {orderConfirmation.email && (
                <p className="mt-4 break-all text-[10px] text-neutral-500">{copy.emailLabel} {orderConfirmation.email}</p>
              )}
              <button type="button" onClick={() => setOrderConfirmation && setOrderConfirmation(null)}
                className="mt-6 w-full rounded-xl bg-neutral-950 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-neutral-800">
                {copy.understood}
              </button>
            </div>
          </section>
        </div>,
        document.body
      )}

      {/* 📍 2. LIVE ORDER TRACKER MAP MODAL */}
      {isTrackerOpen && (
        <div className="gs-commerce-overlay gs-commerce-overlay--tracker fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-300">
          <div ref={trackerDialogRef} role="dialog" aria-modal="true" aria-labelledby="gs-video-tracker-title" className="gs-commerce-dialog gs-commerce-dialog--tracker gs-order-tracker-dialog bg-[#0d0d10] border border-amber-500/30 rounded-[2rem] sm:rounded-[2.5rem] max-w-xl w-full p-5 sm:p-8 space-y-5 sm:space-y-6 shadow-2xl relative max-h-[90vh] flex flex-col overflow-y-auto scrollbar-none">
            <div className="flex justify-between items-center border-b border-amber-500/20 pb-4">
              <h3 id="gs-video-tracker-title" className="font-black text-white text-base flex items-center gap-2.5">
                <PackageCheck className="w-5 h-5 text-amber-400" /> {copy.trackerTitle}
              </h3>
              <button type="button" aria-label={copy.close} onClick={() => { setIsTrackerOpen(false); setTrackedOrder(null); setTrackerError(''); }} className="text-slate-400 hover:text-white p-2.5 bg-[#141418] rounded-2xl transition cursor-pointer border border-amber-500/20">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSearchOrder} className="gs-order-tracker-form grid grid-cols-1 sm:grid-cols-[1fr_1fr_auto] gap-2" aria-busy={isSearchingOrder}>
              <div className="relative">
                <input type="text" aria-label={copy.orderCode} placeholder={`${copy.orderCode} (ORD-...)`} value={searchOrderId}
                  onChange={e => setSearchOrderId(e.target.value)} autoComplete="off" autoCapitalize="characters" spellCheck={false} maxLength={64} required
                  className="w-full bg-[#08080a] border border-amber-500/20 pl-10 pr-4 py-3 rounded-2xl text-xs text-white outline-none focus:border-amber-400 shadow-inner" />
                <Search className="w-4 h-4 text-amber-400 absolute left-3.5 top-3.5" />
              </div>
              <input type="tel" aria-label={copy.orderPhone} inputMode="tel" autoComplete="tel" maxLength={24}
                placeholder={copy.orderPhone} value={searchOrderPhone}
                onChange={e => setSearchOrderPhone(e.target.value)} required
                className="w-full bg-[#08080a] border border-amber-500/20 px-4 py-3 rounded-2xl text-xs text-white outline-none focus:border-amber-400 shadow-inner" />
              <button type="submit" disabled={isSearchingOrder}
                className="bg-amber-400 hover:bg-amber-300 disabled:opacity-60 text-slate-950 font-black px-5 py-3 rounded-2xl text-xs transition cursor-pointer shadow-lg shadow-amber-500/20">
                {isSearchingOrder ? copy.checking : copy.search}
              </button>
            </form>

            {trackerError && (
              <p ref={trackerFeedbackRef} role="alert" aria-live="polite" className="text-rose-400 text-xs text-center py-2 bg-rose-500/10 rounded-xl border border-rose-500/20">{localizeMessage(trackerError)}</p>
            )}

            {trackedOrder ? (
              <div ref={trackerFeedbackRef} className="space-y-5 sm:space-y-6 animate-in fade-in duration-300">
                <div className="gs-order-tracker-summary bg-[#121216] p-4 sm:p-5 rounded-3xl border border-amber-500/20 space-y-3">
                  <div className="flex justify-between items-center border-b border-amber-500/10 pb-3">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-bold block" >{copy.orderCode}</span>
                      <b className="text-amber-400 text-sm font-black break-all">#{trackedOrder.id}</b>
                    </div>
                    <span className={`px-3.5 py-1.5 rounded-xl text-xs font-bold ${getTrackerStatusClasses(trackedOrder.status)}`}>
                      {localizedStatus(trackedOrder.status)}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs text-slate-300 pt-1">
                    <div>
                      <span className="text-slate-500 text-[10px] block" >{copy.orderDate}</span>
                      <b>{trackedOrder.date || '—'}</b>
                    </div>
                    <div>
                      <span className="text-slate-500 text-[10px] block" >{copy.total}</span>
                      <b className="text-amber-300">{Number(trackedOrder.totalGEL || 0).toFixed(2)} ₾</b>
                    </div>
                    <div className="col-span-2">
                      <span className="text-slate-500 text-[10px] block" >{copy.items}</span>
                      <b className="text-slate-200 break-words [overflow-wrap:anywhere]">{trackedOrder.itemSummary || copy.products}</b>
                    </div>
                  </div>
                </div>

                <CustomerOrderProgress order={trackedOrder} lang={currentLang}/>

                <div className="bg-[#121216] border border-amber-500/20 rounded-3xl p-4 sm:p-5 space-y-2">
                  <h4 className="text-xs font-bold text-amber-400 flex items-center gap-2">
                    <Truck className="w-4 h-4" /> {copy.deliveryInfo}
                  </h4>
                  <p className="text-xs leading-6 text-slate-300">
{currentLang === 'en' ? 'Order status is updated by the admin team. Live courier GPS is not connected to the store yet, so a real-time map location is not available.' : currentLang === 'ru' ? 'Статус заказа обновляется администраторами. GPS-отслеживание курьера пока не подключено, поэтому его местоположение в реальном времени на карте недоступно.' : 'შეკვეთის სტატუსი ახლდება ადმინპანელიდან. კურიერის GPS მდებარეობა ამჟამად საიტთან დაკავშირებული არ არის, ამიტომ რუკაზე ცოცხალი მდებარეობა არ აისახება.'}
                  </p>
                </div>
              </div>
            ) : (
              <div className="text-center py-8 bg-[#121216] rounded-3xl border border-amber-500/15 space-y-2">
                <PackageCheck className="w-10 h-10 text-amber-400/60 mx-auto" />
                <p className="text-slate-400 text-xs font-bold">{copy.trackerPrompt}</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 🔔 3. ADVANCED NOTIFICATIONS CENTER MODAL */}
      {isNotificationsOpen && (
        <div className="gs-commerce-overlay gs-commerce-overlay--notifications fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-300">
          <div ref={notificationsDialogRef} role="dialog" aria-modal="true" aria-labelledby="gs-video-notifications-title" className="gs-commerce-dialog gs-commerce-dialog--notifications bg-[#0d0d10] border border-amber-500/30 rounded-[2rem] sm:rounded-[2.5rem] max-w-md w-full p-6 sm:p-8 space-y-5 shadow-2xl relative max-h-[85vh] flex flex-col">
            <div className="flex justify-between items-center border-b border-amber-500/20 pb-4">
              <h3 id="gs-video-notifications-title" className="font-black text-white text-base flex items-center gap-2.5">
                <Bell className="w-5 h-5 text-amber-400" aria-hidden="true" /> {copy.notifications}
              </h3>
              <button type="button" aria-label={copy.close} onClick={() => setIsNotificationsOpen(false)} className="text-slate-400 hover:text-white p-2.5 bg-[#141418] rounded-2xl transition cursor-pointer border border-amber-500/20">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400 font-bold">{copy.totalNotifications} <b className="text-amber-400">{notifications.length}</b></span>
              {unreadCount > 0 && (
                <button type="button" disabled={notificationsLoading || !!notificationsError} onClick={markAllNotificationsAsRead} className="text-amber-400 hover:text-amber-300 font-bold underline cursor-pointer disabled:opacity-50">
                  {copy.markRead}
                </button>
              )}
            </div>

            <div className="gs-notification-center-controls">
              <div className="gs-notification-center-filters" role="group" aria-label={copy.notifications}>
                {['all','unread','read'].map(filter=><button key={filter} type="button" aria-pressed={notificationFilter===filter} onClick={()=>setNotificationFilter(filter)}>{notificationWords[filter]} ({filter==='all'?notifications.length:filter==='unread'?unreadCount:notifications.length-unreadCount})</button>)}
              </div>
              <input type="search" aria-label={notificationWords.search} placeholder={notificationWords.search} maxLength={100} value={notificationSearch} onChange={e=>setNotificationSearch(e.target.value)}/>
              {notificationSearch && <button type="button" className="gs-notification-clear-search" onClick={()=>setNotificationSearch("")}>{currentLang==="en"?"Clear search":currentLang==="ru"?"Очистить поиск":"ძებნის გასუფთავება"}</button>}
            </div>
            <div className="gs-notification-results flex-1 overflow-y-auto space-y-3 pr-1 scrollbar-thin" aria-busy={notificationsLoading}>
              {currentUser?.id && <section className="gs-notification-support-summary" aria-label={notificationWords.support}>
                <strong>{notificationWords.support}</strong>
                <p role="status">{supportNotificationsError?notificationWords.unknown:supportNotificationsLoading?notificationWords.loading:supportReplyCount+' · '+notificationWords.replies}</p>
                {supportNotificationsHasMore&&!supportNotificationsError&&<small>{notificationWords.partial}</small>}
                <button type="button" onClick={onOpenSupportNotifications}>{notificationWords.open}</button>
              </section>}
              {notificationsError && notifications.length>0 && <p role="alert" className="text-xs text-amber-200">{notificationsError}</p>}
              {notificationsLoading && notifications.length===0 ? (
                <div className="text-center py-12 bg-[#121216] rounded-3xl border border-amber-500/15 space-y-2">
                  <Bell className="w-8 h-8 text-amber-400/50 mx-auto animate-pulse" />
                  <p className="text-slate-400 text-xs font-bold">{currentLang === 'en' ? 'Loading notifications…' : currentLang === 'ru' ? 'Загрузка уведомлений…' : 'შეტყობინებები იტვირთება…'}</p>
                </div>
              ) : notificationsError && notifications.length===0 ? (
                <div role="alert" className="text-center py-8 px-4 bg-[#121216] rounded-3xl border border-amber-500/25 space-y-2">
                  <Bell className="w-8 h-8 text-amber-400/50 mx-auto" />
                  <p className="text-amber-200 text-xs font-bold leading-relaxed">{notificationsError}</p>
                </div>
              ) : visibleNotifications.length === 0 ? (
                <div className="text-center py-12 bg-[#121216] rounded-3xl border border-amber-500/15 space-y-2">
                  <Bell className="w-8 h-8 text-amber-400/50 mx-auto" />
                  <p className="text-slate-400 text-xs font-bold">{notifications.length===0?copy.noNotifications:notificationWords.empty}</p>
                </div>
              ) : (
                visibleNotifications.map(n => (
                  <div key={n.id} data-notification-unread={!n.read ? "true" : undefined} className="gs-video-notification-card bg-[#121216] border border-amber-500/20 p-4 rounded-2xl space-y-1.5 shadow-inner hover:border-amber-400/50 transition">
                    <div className="flex justify-between items-center">
                      <span className="text-[11px] font-black text-amber-300 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-amber-400" /> {getNotificationCopy(n).title}
                      </span>
                      <span className="text-[10px] text-slate-500">{localizedNotificationDate(n.date) || (currentLang === 'en' ? 'New' : currentLang === 'ru' ? 'Новое' : 'ახალი')}</span>
                    </div>
                    <p className="text-slate-300 text-xs leading-relaxed">{getNotificationCopy(n).message}</p>
                    <span className="gs-notification-read-label">{n.read?notificationWords.read:notificationWords.unread}</span>
                    {currentUser?.id && <button type="button" className="gs-notification-order-link" onClick={onOpenOrderHistory}>{notificationWords.orders}</button>}
                  </div>
                ))
              )}
            </div>

            <button type="button" onClick={() => setIsNotificationsOpen(false)} className="w-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-black py-3.5 rounded-2xl transition shadow-lg shadow-amber-500/20 cursor-pointer text-xs">
              {copy.close}
            </button>
          </div>
        </div>
      )}

      {/* 4. Supabase email/password sign-in and registration */}
      {isAuthOpen && (
        <div className="gs-commerce-overlay gs-commerce-overlay--auth fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-start sm:items-center justify-center overflow-y-auto p-3 py-4 sm:p-4 animate-in fade-in duration-300">
          <div role="dialog" aria-modal="true" aria-labelledby="geostore-auth-dialog-title" className="gs-commerce-dialog gs-commerce-dialog--account bg-[#0d0d10] border border-amber-500/30 rounded-[2rem] sm:rounded-[2.5rem] max-w-sm w-full p-6 sm:p-8 space-y-5 sm:space-y-6 shadow-2xl relative max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain">
            <div className="flex justify-between items-center border-b border-amber-500/20 pb-4">
              <h3 id="geostore-auth-dialog-title" className="font-black text-white text-base flex items-center gap-2.5">
                <Lock className="w-5 h-5 text-amber-400" />
                {authMode === 'login' ? copy.auth : authMode === 'register' ? copy.register : authMode === 'reset-request' ? copy.forgotPassword : copy.resetPassword}
              </h3>
              <button type="button" disabled={passkeyBusy} onClick={() => setIsAuthOpen(false)} aria-label={copy.close} className="text-slate-400 hover:text-white p-2.5 bg-[#141418] rounded-2xl transition cursor-pointer border border-amber-500/20">
                <X className="w-4 h-4" />
              </button>
            </div>

            {authMode==='login'&&passkeyAvailable&&<div className="gs-passkey-login">
              <button type="button" className="gs-passkey-action" disabled={passkeyBusy} onClick={onPasskeySignIn}>{currentLang==='en'?'Sign in with Face ID / device PIN':currentLang==='ru'?'Войти с Face ID / PIN устройства':'Face ID / მოწყობილობის PIN-ით შესვლა'}</button>
              <p className="gs-passkey-description">{currentLang==='en'?'Your device chooses biometrics, device PIN or a security key. If unavailable, use your password or email recovery.':currentLang==='ru'?'Устройство выбирает биометрию, PIN или ключ безопасности. Если они недоступны, используйте пароль или восстановление по почте.':'მოწყობილობა თავად გთავაზობს ბიომეტრიას, PIN-ს ან უსაფრთხოების გასაღებს. საჭიროებისას გამოიყენე პაროლი ან ელ-ფოსტით აღდგენა.'}</p>
              {passkeyFeedback&&<p role="status" className="gs-passkey-description">{passkeyFeedback}</p>}
            </div>}
            <form onSubmit={handleAuthSubmit} autoComplete="on" className="gs-auth-form space-y-4 text-xs animate-in fade-in">
              {authMode === 'register' && (
                <>
                  <div className="space-y-1">
                    <label htmlFor="geostore-auth-name" className="text-slate-300 font-bold">{copy.name}</label>
                    <input id="geostore-auth-name" type="text" required minLength={2} maxLength={100} autoComplete="name" placeholder={copy.yourName} value={authForm.name}
                      onChange={e => setAuthForm({ ...authForm, name: e.target.value })}
                      className="w-full bg-[#08080a] border border-amber-500/20 p-3.5 rounded-2xl text-white outline-none focus:border-amber-400 shadow-inner transition-all" />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="geostore-auth-phone" className="text-slate-300 font-bold">{copy.phone}</label>
                    <input id="geostore-auth-phone" type="tel" inputMode="tel" required minLength={9} maxLength={24} autoComplete="tel" placeholder="599 00 00 00" value={authForm.phone}
                      onChange={e => setAuthForm({ ...authForm, phone: e.target.value })}
                      className="w-full bg-[#08080a] border border-amber-500/20 p-3.5 rounded-2xl text-white outline-none focus:border-amber-400 shadow-inner transition-all" />
                  </div>
                </>
              )}

              {authMode !== 'reset-password' && <div className="space-y-1">
                <label htmlFor="geostore-auth-email" className="text-slate-300 font-bold">{copy.email}</label>
                <input id="geostore-auth-email" name="username" type="email" maxLength={254} required autoComplete={authMode === 'login' ? 'username' : 'email'} autoCapitalize="none" spellCheck={false} placeholder="name@example.com" value={authForm.email}
                  onChange={e => setAuthForm({ ...authForm, email: e.target.value })}
                  className="w-full bg-[#08080a] border border-amber-500/20 p-3.5 rounded-2xl text-white outline-none focus:border-amber-400 shadow-inner transition-all" />
              </div>}

              {authMode !== 'reset-request' && <div className="space-y-1">
                <label htmlFor="geostore-auth-password" className="text-slate-300 font-bold">{copy.password}</label>
                <input id="geostore-auth-password" name="password" type="password" required minLength={authMode === 'register' || authMode === 'reset-password' ? 10 : 6} autoComplete={authMode === 'login' ? 'current-password' : 'new-password'} placeholder="••••••••" value={authForm.password}
                  onChange={e => setAuthForm({ ...authForm, password: e.target.value })}
                  className="w-full bg-[#08080a] border border-amber-500/20 p-3.5 rounded-2xl text-white outline-none focus:border-amber-400 shadow-inner transition-all" />
                {authMode === 'register' && (
                  <p className="text-[11px] leading-relaxed text-slate-400">
                    {currentLang === 'en'
                      ? 'Use 10+ mixed characters. GEOSTORE also checks known breached passwords without sending the password itself.'
                      : currentLang === 'ru'
                        ? 'Используйте не менее 10 символов разных типов. GEOSTORE также проверяет известные утечки, не отправляя сам пароль.'
                        : 'გამოიყენეთ მინიმუმ 10 სიმბოლო: დიდი და პატარა ლათინური ასოები, ციფრი და სპეციალური სიმბოლო. GEOSTORE ასევე ამოწმებს ცნობილ გაჟონვებში მოხვედრას ისე, რომ პაროლი არ იგზავნება.'}
                  </p>
                )}
              </div>}

              {authMode === 'login' && <div className="gs-password-manager">
                <button type="button" aria-expanded={passwordHelpOpen} aria-controls="gs-password-manager-help" onClick={()=>setPasswordHelpOpen(v=>!v)}>{passwordWords.save}</button>
                {supportsBrowserPasswordSave(typeof window==='undefined'?null:window) && <label><input type="checkbox" name="offerPasswordSave" checked={offerPasswordSave} onChange={e=>setOfferPasswordSave(e.target.checked)}/><span>{passwordWords.offer}</span></label>}
                {passwordHelpOpen&&<p id="gs-password-manager-help">{passwordWords.hint}</p>}
              </div>}
              {authMode === 'reset-request' && <p className="text-[11px] text-slate-400">{copy.resetEmailHint}</p>}
              <button type="submit" disabled={passkeyBusy} className="w-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-black py-4 rounded-2xl shadow-xl shadow-amber-500/20 transition-all cursor-pointer text-xs mt-2 disabled:opacity-50">
                {authMode === 'login' ? copy.login : authMode === 'reset-request' ? copy.sendReset : authMode === 'reset-password' ? copy.resetPassword : copy.finishRegister}
              </button>
            </form>

            <div className="gs-auth-secondary-actions text-center pt-2 border-t border-amber-500/20 space-y-3">
              {authMode === 'login' && (
                <button type="button" disabled={passkeyBusy} onClick={() => setAuthMode('reset-request')} className="block w-full text-amber-400 hover:text-amber-300 text-xs font-bold">
                  {copy.forgotPassword}
                </button>
              )}
              {authMode !== 'login' && authMode !== 'reset-password' && (
                <button type="button" disabled={passkeyBusy} onClick={() => setAuthMode('login')} className="block w-full text-slate-400 hover:text-amber-400 text-xs font-bold">
                  {copy.auth}
                </button>
              )}
              {authMode === 'reset-password' && (
                <p className="text-[11px] text-slate-400">{currentLang === 'en' ? 'Choose a new, unique password for your account.' : currentLang === 'ru' ? 'Выберите новый уникальный пароль для аккаунта.' : 'აირჩიეთ ახალი, უნიკალური პაროლი თქვენი ანგარიშისთვის.'}</p>
              )}
              {authMode !== 'reset-password' && <button type="button" disabled={passkeyBusy} onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
                className="text-slate-400 hover:text-amber-400 text-xs font-bold transition-all cursor-pointer">
                {authMode === 'login' ? copy.noAccount : copy.hasAccount}
              </button>}
            </div>
          </div>
        </div>
      )}

      {/* 5. წესები და პირობები */}
      {isTermsOpen && (
        <div className="gs-terms-overlay">
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="gs-terms-title"
            className="gs-terms-dialog"
          >
            <header className="gs-terms-header">
              <span className="gs-terms-header-icon"><FileText aria-hidden="true" /></span>
              <div className="gs-terms-heading-copy">
                <span className="gs-terms-eyebrow">GEOSTORE · CUSTOMER INFORMATION</span>
                <h3 id="gs-terms-title">{termsCopy.title}</h3>
                <p>{termsCopy.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setIsTermsOpen(false)}
                className="gs-terms-close"
                aria-label={uiText.close}
              >
                <X aria-hidden="true" />
              </button>
            </header>
            <div className="gs-terms-content">
              <article className="gs-terms-section">
                <div className="gs-terms-section-number">01</div>
                <div className="gs-terms-section-copy">
                  <span className="gs-terms-section-label">{termsCopy.label}</span>
                  <h4>{termsCopy.heading}</h4>
                  <p>{termsCopy.body}</p>
                </div>
              </article>
            </div>
            <footer className="gs-terms-footer">
              <span>GEOSTORE</span>
              <button type="button" onClick={() => setIsTermsOpen(false)}>{termsCopy.close}</button>
            </footer>
          </section>
        </div>
      )}

      {/* 6. საგარანტიო წესები */}
      {isWarrantyOpen && (
        <div className="gs-warranty-overlay fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-300">
          <div className="gs-warranty-dialog bg-[#0d0d10] border border-amber-500/30 rounded-[2rem] sm:rounded-[2.5rem] max-w-xl w-full p-6 sm:p-8 space-y-5 shadow-2xl relative max-h-[85vh] flex flex-col">
            <div className="flex justify-between items-center border-b border-amber-500/20 pb-4">
              <h3 className="font-black text-white text-base flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-amber-400" /> {currentLang === 'en' ? 'Warranty policy' : currentLang === 'ru' ? 'Гарантийные условия' : 'საგარანტიო წესები'}
              </h3>
              <button type="button" aria-label={copy.close} onClick={() => setIsWarrantyOpen(false)} className="text-slate-400 hover:text-white p-2.5 bg-[#141418] rounded-2xl transition cursor-pointer border border-amber-500/20">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto space-y-4 text-xs text-slate-300 leading-relaxed pr-2 scrollbar-thin">
              <div className="space-y-2 bg-[#121216] p-4 rounded-2xl border border-amber-500/20">
                <h4 className="font-black text-amber-300 text-sm">{currentLang === 'en' ? '1. Product-specific warranty' : currentLang === 'ru' ? '1. Гарантия конкретного товара' : '1. პროდუქტის ინდივიდუალური გარანტია'}</h4>
                <p>{currentLang === 'en' ? 'Warranty availability, duration and service conditions depend on the individual product and are stated on its product page or confirmed by the seller before purchase. Do not assume that every item includes a manufacturer warranty.' : currentLang === 'ru' ? 'Наличие, срок и условия гарантии зависят от конкретного товара и указываются на его странице или подтверждаются продавцом до покупки. Не следует считать, что на каждый товар распространяется гарантия производителя.' : 'გარანტიის არსებობა, ვადა და მომსახურების პირობები დამოკიდებულია კონკრეტულ პროდუქტზე და მითითებულია მის გვერდზე ან შეძენამდე ზუსტდება გამყიდველთან. არ უნდა ვივარაუდოთ, რომ ყველა ნივთზე ქარხნული გარანტია მოქმედებს.'}</p>
              </div>
            </div>
            <button type="button" onClick={() => setIsWarrantyOpen(false)} className="w-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-black py-4 rounded-2xl shadow-xl shadow-amber-500/20 transition-all cursor-pointer text-xs">
              {currentLang === 'en' ? 'Understood' : currentLang === 'ru' ? 'Понятно' : 'გაგებულია'}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
