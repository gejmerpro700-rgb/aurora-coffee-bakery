/**
 * AURORA Coffee & Bakery — Main Application Logic
 * Pure Vanilla JavaScript (ES6+)
 */

document.addEventListener('DOMContentLoaded', () => {
  // =========================================================================
  // 1. Data Definitions (Catalog, Categories & Modifiers)
  // =========================================================================

  const CATEGORIES = [
    { id: 'all', name: 'Все меню', icon: '✨' },
    { id: 'coffee', name: 'Кофе', icon: '☕' },
    { id: 'signature', name: 'Авторские напитки', icon: '🍹' },
    { id: 'desserts', name: 'Десерты', icon: '🍰' },
    { id: 'bakery', name: 'Выпечка', icon: '🥐' },
    { id: 'breakfast', name: 'Завтраки', icon: '🥑' },
  ];

  const PRODUCTS = [
    {
      id: 'flat-white',
      name: 'Флэт Уайт Specialty',
      category: 'coffee',
      price: 290,
      portion: '200 мл',
      badge: 'hit',
      tag: 'hit',
      image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=800&q=80',
      description: 'Идеальный баланс двойного ристретто из спешелти-арабики (Колумбия Уила) и шелковистой микропены фермерского молока.',
      kbju: { cal: 130, prot: '6.0г', fat: '6.5г', carb: '9.0г' },
      isDrink: true,
    },
    {
      id: 'cappuccino-caramel',
      name: 'Капучино Salted Caramel',
      category: 'coffee',
      price: 340,
      portion: '300 мл',
      badge: 'hit',
      tag: 'hit',
      image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=80',
      description: 'Классический капучино с добавлением тягучей сливочной соленой карамели собственного приготовления и карамельной крошки.',
      kbju: { cal: 215, prot: '7.2г', fat: '8.5г', carb: '24.0г' },
      isDrink: true,
    },
    {
      id: 'filter-ethiopia',
      name: 'Фильтр-кофе Эфиопия Иргачеффе',
      category: 'coffee',
      price: 260,
      portion: '250 мл',
      badge: 'vegan',
      tag: 'vegan',
      image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
      description: 'Яркий моносорт светлой обжарки. В профиле чашки — ноты спелого абрикоса, жасмина, бергамота и чистая цитрусовая сладость.',
      kbju: { cal: 5, prot: '0.2г', fat: '0.0г', carb: '0.6г' },
      isDrink: true,
    },
    {
      id: 'citrus-raf',
      name: 'Цитрусовый Раф с Лавандой',
      category: 'coffee',
      price: 370,
      portion: '350 мл',
      badge: 'new',
      tag: 'new',
      image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80',
      description: 'Нежнейший кофейный десерт: взбитый со сливками 11% эспрессо, свежая цедра апельсина и натуральный экстракт горной лаванды.',
      kbju: { cal: 285, prot: '4.8г', fat: '14.0г', carb: '29.0г' },
      isDrink: true,
    },
    {
      id: 'matcha-latte',
      name: 'Церемониальная Матча Латте',
      category: 'signature',
      price: 380,
      portion: '300 мл',
      badge: 'vegan',
      tag: 'vegan',
      image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=800&q=80',
      description: 'Аутентичный японский зелёный чай высшего грейда из региона Удзи (Киото). Обладает глубоким сладковатым вкусом умами.',
      kbju: { cal: 145, prot: '3.5г', fat: '4.8г', carb: '15.2г' },
      isDrink: true,
    },
    {
      id: 'bumble-coffee',
      name: 'Бамбл Апельсин-Розмарин',
      category: 'signature',
      price: 390,
      portion: '350 мл',
      badge: 'hit',
      tag: 'hit',
      image: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=800&q=80',
      description: 'Слоистый освежающий напиток: свежевыжатый апельсиновый фреш, карамельный кордиал, веточка свежего розмарина и шот эспрессо.',
      kbju: { cal: 180, prot: '2.0г', fat: '0.4г', carb: '38.0г' },
      isDrink: true,
    },
    {
      id: 'blueberry-lavender',
      name: 'Черничный Латте с Сальвией',
      category: 'signature',
      price: 410,
      portion: '350 мл',
      badge: 'new',
      tag: 'new',
      image: 'https://images.unsplash.com/photo-1587080413959-06b859fb107d?auto=format&fit=crop&w=800&q=80',
      description: 'Авторский напиток на основе лесной черники, растительного молока, экстракта шалфея и деликатной ягодной пудры.',
      kbju: { cal: 220, prot: '4.2г', fat: '6.0г', carb: '31.0г' },
      isDrink: true,
    },
    {
      id: 'basque-cheesecake',
      name: 'Баскский чизкейк Сан-Себастьян',
      category: 'desserts',
      price: 420,
      portion: '165 г',
      badge: 'hit',
      tag: 'hit',
      image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80',
      description: 'Карамелизованная обожженная корочка и тающая сливочная текстура из премиального сыра с натуральной стручковой ванилью и кули из малины.',
      kbju: { cal: 475, prot: '8.4г', fat: '33.5г', carb: '35.0г' },
      isDrink: false,
    },
    {
      id: 'pistachio-tart',
      name: 'Фисташковый тарт со свежей малиной',
      category: 'desserts',
      price: 450,
      portion: '140 г',
      badge: 'new',
      tag: 'new',
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
      description: 'Хрустящее песочное сабле, запеченный фисташковый франжипан, шелковистый ганаш на белом бельгийском шоколаде и ягоды малины.',
      kbju: { cal: 410, prot: '7.1г', fat: '25.8г', carb: '37.5г' },
      isDrink: false,
    },
    {
      id: 'almond-croissant',
      name: 'Миндальный круассан Франжипан',
      category: 'bakery',
      price: 290,
      portion: '150 г',
      badge: 'hit',
      tag: 'hit',
      image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80',
      description: 'Классический французский двухдневный круассан на новозеландском сливочном масле 82.5%, щедрый миндальный крем и золотистые лепестки.',
      kbju: { cal: 460, prot: '9.2г', fat: '27.4г', carb: '43.8г' },
      isDrink: false,
    },
    {
      id: 'choc-cruffin',
      name: 'Краффин с шоколадным ганашем',
      category: 'bakery',
      price: 280,
      portion: '135 г',
      badge: 'sugar-free',
      tag: 'sugar-free',
      image: 'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?auto=format&fit=crop&w=800&q=80',
      description: 'Хрустящая слоеная выпечка формы маффина с насыщенным кремом из темного шоколада 70% без добавления рафинированного сахара.',
      kbju: { cal: 385, prot: '6.8г', fat: '20.5г', carb: '40.0г' },
      isDrink: false,
    },
    {
      id: 'avocado-toast',
      name: 'Авокадо-тост на тартинe с яйцом пашот',
      category: 'breakfast',
      price: 490,
      portion: '230 г',
      badge: 'vegan',
      tag: 'vegan',
      image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80',
      description: 'Хрустящий ремесленный хлеб на закваске, спелый авокадо Хасс, яйцо пашот свободного выгула, семена льна и чиа, вяленые томаты.',
      kbju: { cal: 370, prot: '14.2г', fat: '22.0г', carb: '27.5г' },
      isDrink: false,
    },
    {
      id: 'cottage-syrniki',
      name: 'Сырники из фермерского творога',
      category: 'breakfast',
      price: 430,
      portion: '210 г',
      badge: 'hit',
      tag: 'hit',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
      description: 'Нежные сырники из 9% творога без лишней муки с хрустящей золотистой корочкой, подаются с фермерской сметаной и ягодным конфи.',
      kbju: { cal: 395, prot: '24.0г', fat: '16.5г', carb: '28.0г' },
      isDrink: false,
    },
  ];

  const MODIFIERS = {
    milks: [
      { id: 'classic', name: 'Классическое 3.2%', price: 0 },
      { id: 'oat', name: 'Овсяное Nemoloko Barista', price: 60 },
      { id: 'coconut', name: 'Кокосовое Alpro', price: 70 },
      { id: 'almond', name: 'Миндальное Alpro', price: 70 },
      { id: 'lactose-free', name: 'Безлактозное 3.5%', price: 50 },
    ],
    syrups: [
      { id: 'none', name: 'Без сиропа', price: 0 },
      { id: 'salted-caramel', name: 'Солёная карамель', price: 45 },
      { id: 'lavender', name: 'Французская лаванда', price: 45 },
      { id: 'madagascar-vanilla', name: 'Ваниль Мадагаскар', price: 45 },
      { id: 'hazelnut', name: 'Лесной орех (Фундук)', price: 45 },
    ],
    extras: [
      { id: 'extra-shot', name: 'Доп. шот эспрессо', price: 60 },
      { id: 'cream-foam', name: 'Сливочная пенка', price: 50 },
      { id: 'marshmallow', name: 'Мини-маршмеллоу', price: 40 },
    ]
  };

  const PROMO_CODES = {
    'COFFEE10': { type: 'percent', value: 10, title: 'Скидка 10%' },
    'WELCOME': { type: 'percent', value: 15, title: 'Скидка 15%' },
    'AURORA': { type: 'percent', value: 20, title: 'Скидка 20%' },
    'SWEET': { type: 'fixed', value: 200, title: 'Скидка 200 ₽' },
  };

  const FALLBACK_SVG = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600' viewBox='0 0 800 600'%3E%3Crect width='800' height='600' fill='%232C1810'/%3E%3Ccircle cx='400' cy='300' r='120' fill='%23C2783F' fill-opacity='0.2'/%3E%3Ctext x='50%25' y='52%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='48' fill='%23FAF7F2'%3EAURORA CAFÉ%3C/text%3E%3C/svg%3E";

  // =========================================================================
  // 2. Application State & Storage Sanitization
  // =========================================================================

  let initialCart = [];
  try {
    const stored = JSON.parse(localStorage.getItem('aurora_cart') || '[]');
    if (Array.isArray(stored)) {
      initialCart = stored.map(item => {
        const prod = PRODUCTS.find(p => p.id === item.productId || p.id === item.id);
        const validPrice = Number(item.unitPrice || item.price || (prod ? prod.price : 0)) || 0;
        const validQty = Math.max(1, Number(item.quantity) || 1);
        const validName = item.name || (prod ? prod.name : 'Товар');
        const validImg = item.image || (prod ? prod.image : FALLBACK_SVG);
        const validPortion = item.portion || (prod ? prod.portion : '');
        const validMods = item.modifiersText || 'Классическая подача';

        return {
          id: item.id || (prod ? `${prod.id}_default` : String(Date.now())),
          productId: item.productId || (prod ? prod.id : item.id),
          name: validName,
          image: validImg,
          portion: validPortion,
          unitPrice: validPrice,
          price: validPrice,
          quantity: validQty,
          modifiersText: validMods,
        };
      }).filter(item => item.unitPrice > 0);
    }
  } catch (e) {
    initialCart = [];
  }

  let initialPromo = null;
  try {
    initialPromo = JSON.parse(localStorage.getItem('aurora_promo') || 'null');
  } catch (e) {
    initialPromo = null;
  }

  const State = {
    cart: initialCart,
    activeCategory: 'all',
    activeFilter: 'all',
    searchQuery: '',
    appliedPromo: initialPromo,
    orderType: 'dine-in',
    currentModalProduct: null,
    modalSelectedMilk: 'classic',
    modalSelectedSyrup: 'none',
    modalSelectedExtras: [],
    modalSelectedTemp: 'hot',
    modalQty: 1,
  };

  const saveCartToStorage = () => {
    localStorage.setItem('aurora_cart', JSON.stringify(State.cart));
  };

  // =========================================================================
  // 3. DOM Elements Cache
  // =========================================================================

  const DOM = {
    // Theme
    themeToggleBtn: document.getElementById('themeToggleBtn'),
    // Search
    searchInput: document.getElementById('searchInput'),
    searchClearBtn: document.getElementById('searchClearBtn'),
    // Categories & Filter chips
    categoryNav: document.getElementById('categoryNav'),
    filterChips: document.getElementById('filterChips'),
    activeCategoryTitle: document.getElementById('activeCategoryTitle'),
    catalogCount: document.getElementById('catalogCount'),
    // Catalog Grid
    productsGrid: document.getElementById('productsGrid'),
    emptyState: document.getElementById('emptyState'),
    resetFiltersBtn: document.getElementById('resetFiltersBtn'),
    promoCodeHint: document.getElementById('promoCodeHint'),
    // Product Modal
    productModalOverlay: document.getElementById('productModalOverlay'),
    productModal: document.getElementById('productModal'),
    modalCloseBtn: document.getElementById('modalCloseBtn'),
    modalProductImg: document.getElementById('modalProductImg'),
    modalBadges: document.getElementById('modalBadges'),
    modalProductTitle: document.getElementById('modalProductTitle'),
    modalProductPortion: document.getElementById('modalProductPortion'),
    modalProductDescription: document.getElementById('modalProductDescription'),
    kbjuCal: document.getElementById('kbjuCal'),
    kbjuProt: document.getElementById('kbjuProt'),
    kbjuFat: document.getElementById('kbjuFat'),
    kbjuCarb: document.getElementById('kbjuCarb'),
    milkGroup: document.getElementById('milkGroup'),
    milkOptionsGrid: document.getElementById('milkOptionsGrid'),
    syrupGroup: document.getElementById('syrupGroup'),
    syrupOptionsGrid: document.getElementById('syrupOptionsGrid'),
    extrasGroup: document.getElementById('extrasGroup'),
    extrasOptionsGrid: document.getElementById('extrasOptionsGrid'),
    tempGroup: document.getElementById('tempGroup'),
    tempOptionsGrid: document.getElementById('tempOptionsGrid'),
    modalQtyMinus: document.getElementById('modalQtyMinus'),
    modalQtyPlus: document.getElementById('modalQtyPlus'),
    modalQtyDisplay: document.getElementById('modalQtyDisplay'),
    modalCalculatedPrice: document.getElementById('modalCalculatedPrice'),
    modalAddToCartBtn: document.getElementById('modalAddToCartBtn'),
    // Cart Drawer
    cartOpenBtn: document.getElementById('cartOpenBtn'),
    cartBadgeCount: document.getElementById('cartBadgeCount'),
    cartHeaderTotal: document.getElementById('cartHeaderTotal'),
    cartBackdrop: document.getElementById('cartBackdrop'),
    cartDrawer: document.getElementById('cartDrawer'),
    cartCloseBtn: document.getElementById('cartCloseBtn'),
    clearCartBtn: document.getElementById('clearCartBtn'),
    drawerItemCount: document.getElementById('drawerItemCount'),
    cartItemsList: document.getElementById('cartItemsList'),
    cartEmptyState: document.getElementById('cartEmptyState'),
    cartCheckoutDetails: document.getElementById('cartCheckoutDetails'),
    cartStartShoppingBtn: document.getElementById('cartStartShoppingBtn'),
    // Promo
    promoInput: document.getElementById('promoInput'),
    applyPromoBtn: document.getElementById('applyPromoBtn'),
    promoAppliedBadge: document.getElementById('promoAppliedBadge'),
    promoBadgeName: document.getElementById('promoBadgeName'),
    promoBadgeDiscount: document.getElementById('promoBadgeDiscount'),
    removePromoBtn: document.getElementById('removePromoBtn'),
    // Totals
    subtotalPrice: document.getElementById('subtotalPrice'),
    discountSummaryLine: document.getElementById('discountSummaryLine'),
    discountPrice: document.getElementById('discountPrice'),
    finalTotalPrice: document.getElementById('finalTotalPrice'),
    // Checkout Form
    orderTypeTabs: document.querySelectorAll('.type-tab-btn'),
    tableGroup: document.getElementById('tableGroup'),
    addressGroup: document.getElementById('addressGroup'),
    tableNumberInput: document.getElementById('tableNumberInput'),
    addressInput: document.getElementById('addressInput'),
    customerNameInput: document.getElementById('customerNameInput'),
    customerPhoneInput: document.getElementById('customerPhoneInput'),
    orderCommentInput: document.getElementById('orderCommentInput'),
    // Order Channel Buttons
    orderWhatsAppBtn: document.getElementById('orderWhatsAppBtn'),
    orderTelegramBtn: document.getElementById('orderTelegramBtn'),
    copyReceiptBtn: document.getElementById('copyReceiptBtn'),
    // Floating Promo Banner
    floatingPromoBanner: document.getElementById('floatingPromoBanner'),
    bannerApplyCodeBtn: document.getElementById('bannerApplyCodeBtn'),
    bannerCloseBtn: document.getElementById('bannerCloseBtn'),
    bannerPromoCodeText: document.getElementById('bannerPromoCodeText'),
    // Toast
    toastContainer: document.getElementById('toastContainer'),
  };

  // =========================================================================
  // 4. Toast Notification Manager
  // =========================================================================

  const showToast = (message, icon = '✨', duration = 2800) => {
    if (!DOM.toastContainer) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <span class="toast-icon">${icon}</span>
      <span class="toast-msg">${message}</span>
    `;

    DOM.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('toast-out');
      toast.addEventListener('animationend', () => {
        toast.remove();
      });
    }, duration);
  };

  // =========================================================================
  // 5. Theme Manager (Dark / Light)
  // =========================================================================

  const initTheme = () => {
    const savedTheme = localStorage.getItem('aurora_theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');

    document.documentElement.setAttribute('data-theme', initialTheme);

    if (DOM.themeToggleBtn) {
      DOM.themeToggleBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('aurora_theme', newTheme);
        showToast(newTheme === 'dark' ? 'Включена тёмная тема' : 'Включена светлая тема', newTheme === 'dark' ? '🌙' : '☀️');
      });
    }
  };

  const getBadgeHtml = (badgeType) => {
    switch (badgeType) {
      case 'hit':
        return '<span class="badge badge-hit">🔥 Хит</span>';
      case 'new':
        return '<span class="badge badge-new">✨ New</span>';
      case 'vegan':
        return '<span class="badge badge-vegan">🌱 Vegan</span>';
      case 'sugar-free':
        return '<span class="badge badge-sugar-free">🍃 Без сахара</span>';
      default:
        return '';
    }
  };

  const getNounEnding = (number, one, two, five) => {
    let n = Math.abs(number);
    n %= 100;
    if (n >= 5 && n <= 20) return five;
    n %= 10;
    if (n === 1) return one;
    if (n >= 2 && n <= 4) return two;
    return five;
  };

  // =========================================================================
  // 6. Category Nav & Filter Tabs
  // =========================================================================

  const renderCategoryNav = () => {
    if (!DOM.categoryNav) return;
    DOM.categoryNav.innerHTML = CATEGORIES.map(cat => {
      const count = cat.id === 'all'
        ? PRODUCTS.length
        : PRODUCTS.filter(p => p.category === cat.id).length;

      const isActive = State.activeCategory === cat.id ? 'active' : '';

      return `
        <button type="button" class="category-tab ${isActive}" data-category="${cat.id}">
          <span class="tab-icon">${cat.icon}</span>
          <span class="tab-name">${cat.name}</span>
          <span class="tab-count">${count}</span>
        </button>
      `;
    }).join('');

    DOM.categoryNav.querySelectorAll('.category-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        const catId = tab.getAttribute('data-category');
        State.activeCategory = catId;
        renderCategoryNav();
        renderProducts();

        const currentCatObj = CATEGORIES.find(c => c.id === catId);
        if (DOM.activeCategoryTitle) {
          DOM.activeCategoryTitle.textContent = currentCatObj ? currentCatObj.name : 'Все меню';
        }
      });
    });
  };

  const setupFilterChips = () => {
    if (!DOM.filterChips) return;
    DOM.filterChips.querySelectorAll('.filter-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        DOM.filterChips.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        State.activeFilter = chip.getAttribute('data-filter');
        renderProducts();
      });
    });
  };

  // Quick Add Item Directly
  const quickAddToCart = (productId) => {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const unitPrice = Number(product.price) || 0;
    const defaultMods = product.isDrink ? 'Классическое молоко • 🔥 Горячий' : 'Классическая подача';
    const cartItemId = `${product.id}_default`;

    const existingIndex = State.cart.findIndex(i => i.id === cartItemId || (i.productId === product.id && i.modifiersText === defaultMods));

    if (existingIndex > -1) {
      State.cart[existingIndex].quantity += 1;
    } else {
      State.cart.push({
        id: cartItemId,
        productId: product.id,
        name: product.name,
        image: product.image,
        portion: product.portion,
        unitPrice: unitPrice,
        price: unitPrice,
        quantity: 1,
        modifiersText: defaultMods,
      });
    }

    saveCartToStorage();
    updateCartUI();
    renderProducts();

    showToast(`Добавлено в заказ: ${product.name}`, '🛍️');

    if (DOM.cartBadgeCount) {
      DOM.cartBadgeCount.classList.remove('bump');
      void DOM.cartBadgeCount.offsetWidth;
      DOM.cartBadgeCount.classList.add('bump');
    }
  };

  // =========================================================================
  // 7. Render Products Grid & Scroll Reveal Setup
  // =========================================================================

  let scrollObserver = null;

  const initScrollAnimations = () => {
    if ('IntersectionObserver' in window) {
      if (scrollObserver) {
        scrollObserver.disconnect();
      }

      scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            scrollObserver.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.08,
        rootMargin: '0px 0px -30px 0px'
      });

      document.querySelectorAll('.reveal-on-scroll:not(.is-revealed)').forEach(el => {
        scrollObserver.observe(el);
      });
    } else {
      // Fallback for older browsers
      document.querySelectorAll('.reveal-on-scroll').forEach(el => {
        el.classList.add('is-revealed');
      });
    }
  };

  const renderProducts = () => {
    if (!DOM.productsGrid) return;
    let filtered = PRODUCTS;

    if (State.activeCategory !== 'all') {
      filtered = filtered.filter(p => p.category === State.activeCategory);
    }

    if (State.activeFilter !== 'all') {
      filtered = filtered.filter(p => p.tag === State.activeFilter);
    }

    if (State.searchQuery.trim() !== '') {
      const query = State.searchQuery.toLowerCase().trim();
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query)
      );
    }

    if (DOM.catalogCount) {
      DOM.catalogCount.textContent = `${filtered.length} ${getNounEnding(filtered.length, 'позиция', 'позиции', 'позиций')}`;
    }

    if (filtered.length === 0) {
      DOM.productsGrid.innerHTML = '';
      if (DOM.emptyState) DOM.emptyState.classList.remove('hidden');
      return;
    }

    if (DOM.emptyState) DOM.emptyState.classList.add('hidden');

    DOM.productsGrid.innerHTML = filtered.map((product, index) => {
      const badgeHtml = getBadgeHtml(product.badge);

      const cartCount = State.cart
        .filter(item => item.productId === product.id)
        .reduce((sum, item) => sum + item.quantity, 0);

      const staggerDelay = ((index % 6) * 0.06).toFixed(2);

      return `
        <article class="product-card reveal-on-scroll" data-id="${product.id}" style="transition-delay: ${staggerDelay}s">
          <div class="product-image-container">
            <img src="${product.image}" alt="${product.name}" class="product-img" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_SVG}';">
            <div class="card-badges-wrap">${badgeHtml}</div>
            <span class="card-portion-tag">${product.portion}</span>
          </div>

          <div class="product-card-body">
            <h3 class="product-title">${product.name}</h3>
            <p class="product-snippet">${product.description}</p>
            
            <div class="product-card-footer">
              <div class="product-price-box">
                <span class="product-price">${product.price} ₽</span>
                <span class="product-price-unit">за порцию</span>
              </div>
              
              <div class="card-actions-group">
                <button type="button" class="btn-card-quick" data-id="${product.id}" title="Быстро добавить в корзину" aria-label="Быстро добавить ${product.name}">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="12" y1="5" x2="12" y2="19"></line>
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                  </svg>
                </button>
                <button type="button" class="btn-card-add btn-card-customize" data-id="${product.id}" aria-label="Настроить ${product.name}">
                  <span>${cartCount > 0 ? `В заказе (${cartCount})` : 'Выбрать'}</span>
                </button>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join('');

    // Attach click events on cards & quick buttons
    DOM.productsGrid.querySelectorAll('.product-card').forEach(card => {
      const prodId = card.getAttribute('data-id');

      // Quick add icon button
      const quickBtn = card.querySelector('.btn-card-quick');
      if (quickBtn) {
        quickBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          quickAddToCart(prodId);
        });
      }

      // Card body & customize button
      card.addEventListener('click', (e) => {
        openProductModal(prodId);
      });
    });

    // Observe newly rendered cards for scroll reveal
    initScrollAnimations();
  };

  // =========================================================================
  // 8. Product Details & Customization Modal
  // =========================================================================

  const openProductModal = (productId) => {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    State.currentModalProduct = product;
    State.modalSelectedMilk = 'classic';
    State.modalSelectedSyrup = 'none';
    State.modalSelectedExtras = [];
    State.modalSelectedTemp = 'hot';
    State.modalQty = 1;

    DOM.modalProductImg.onerror = () => {
      DOM.modalProductImg.src = FALLBACK_SVG;
    };
    DOM.modalProductImg.src = product.image;
    DOM.modalProductImg.alt = product.name;
    DOM.modalBadges.innerHTML = getBadgeHtml(product.badge);
    DOM.modalProductTitle.textContent = product.name;
    DOM.modalProductPortion.textContent = product.portion;
    DOM.modalProductDescription.textContent = product.description;

    DOM.kbjuCal.textContent = product.kbju.cal;
    DOM.kbjuProt.textContent = product.kbju.prot;
    DOM.kbjuFat.textContent = product.kbju.fat;
    DOM.kbjuCarb.textContent = product.kbju.carb;
    DOM.modalQtyDisplay.textContent = '1';

    if (product.isDrink) {
      DOM.milkGroup.classList.remove('hidden');
      DOM.syrupGroup.classList.remove('hidden');
      DOM.tempGroup.classList.remove('hidden');
      renderMilkOptions();
      renderSyrupOptions();
    } else {
      DOM.milkGroup.classList.add('hidden');
      DOM.syrupGroup.classList.add('hidden');
      DOM.tempGroup.classList.add('hidden');
    }

    renderExtrasOptions();
    updateModalPrice();

    DOM.productModalOverlay.classList.add('active');
    document.body.classList.add('modal-open');
  };

  const closeProductModal = () => {
    DOM.productModalOverlay.classList.remove('active');
    document.body.classList.remove('modal-open');
    State.currentModalProduct = null;
  };

  const renderMilkOptions = () => {
    DOM.milkOptionsGrid.innerHTML = MODIFIERS.milks.map(m => {
      const isSelected = State.modalSelectedMilk === m.id;
      const priceText = m.price > 0 ? `+${m.price} ₽` : 'Включено';
      return `
        <div class="option-card ${isSelected ? 'selected' : ''}" data-milk-id="${m.id}">
          <div class="option-info">
            <span class="option-name">${m.name}</span>
            <span class="option-diff">${priceText}</span>
          </div>
          <div class="option-check-icon">
            <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </div>
        </div>
      `;
    }).join('');

    DOM.milkOptionsGrid.querySelectorAll('.option-card').forEach(card => {
      card.addEventListener('click', () => {
        State.modalSelectedMilk = card.getAttribute('data-milk-id');
        renderMilkOptions();
        updateModalPrice();
      });
    });
  };

  const renderSyrupOptions = () => {
    DOM.syrupOptionsGrid.innerHTML = MODIFIERS.syrups.map(s => {
      const isSelected = State.modalSelectedSyrup === s.id;
      const priceText = s.price > 0 ? `+${s.price} ₽` : 'Без сиропа';
      return `
        <div class="option-card ${isSelected ? 'selected' : ''}" data-syrup-id="${s.id}">
          <div class="option-info">
            <span class="option-name">${s.name}</span>
            <span class="option-diff">${priceText}</span>
          </div>
          <div class="option-check-icon">
            <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </div>
        </div>
      `;
    }).join('');

    DOM.syrupOptionsGrid.querySelectorAll('.option-card').forEach(card => {
      card.addEventListener('click', () => {
        State.modalSelectedSyrup = card.getAttribute('data-syrup-id');
        renderSyrupOptions();
        updateModalPrice();
      });
    });
  };

  const renderExtrasOptions = () => {
    DOM.extrasOptionsGrid.innerHTML = MODIFIERS.extras.map(e => {
      const isSelected = State.modalSelectedExtras.includes(e.id);
      return `
        <div class="option-card ${isSelected ? 'selected' : ''}" data-extra-id="${e.id}">
          <div class="option-info">
            <span class="option-name">${e.name}</span>
            <span class="option-diff">+${e.price} ₽</span>
          </div>
          <div class="option-check-icon">
            <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </div>
        </div>
      `;
    }).join('');

    DOM.extrasOptionsGrid.querySelectorAll('.option-card').forEach(card => {
      card.addEventListener('click', () => {
        const extraId = card.getAttribute('data-extra-id');
        if (State.modalSelectedExtras.includes(extraId)) {
          State.modalSelectedExtras = State.modalSelectedExtras.filter(id => id !== extraId);
        } else {
          State.modalSelectedExtras.push(extraId);
        }
        renderExtrasOptions();
        updateModalPrice();
      });
    });
  };

  const calculateModalUnitPrice = () => {
    if (!State.currentModalProduct) return 0;
    let unitPrice = Number(State.currentModalProduct.price) || 0;

    if (State.currentModalProduct.isDrink) {
      const milk = MODIFIERS.milks.find(m => m.id === State.modalSelectedMilk);
      if (milk) unitPrice += Number(milk.price) || 0;

      const syrup = MODIFIERS.syrups.find(s => s.id === State.modalSelectedSyrup);
      if (syrup) unitPrice += Number(syrup.price) || 0;
    }

    State.modalSelectedExtras.forEach(extraId => {
      const extra = MODIFIERS.extras.find(e => e.id === extraId);
      if (extra) unitPrice += Number(extra.price) || 0;
    });

    return unitPrice;
  };

  const updateModalPrice = () => {
    const unitPrice = calculateModalUnitPrice();
    const totalPrice = unitPrice * State.modalQty;
    if (DOM.modalCalculatedPrice) {
      DOM.modalCalculatedPrice.textContent = `${totalPrice} ₽`;
    }
  };

  DOM.tempOptionsGrid.querySelectorAll('.chip-option').forEach(chip => {
    chip.addEventListener('click', () => {
      DOM.tempOptionsGrid.querySelectorAll('.chip-option').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      const radio = chip.querySelector('input');
      radio.checked = true;
      State.modalSelectedTemp = radio.value;
    });
  });

  DOM.modalQtyMinus.addEventListener('click', () => {
    if (State.modalQty > 1) {
      State.modalQty--;
      DOM.modalQtyDisplay.textContent = State.modalQty;
      updateModalPrice();
    }
  });

  DOM.modalQtyPlus.addEventListener('click', () => {
    State.modalQty++;
    DOM.modalQtyDisplay.textContent = State.modalQty;
    updateModalPrice();
  });

  // Add to Cart from Modal
  DOM.modalAddToCartBtn.addEventListener('click', () => {
    if (!State.currentModalProduct) return;

    const unitPrice = calculateModalUnitPrice();
    const product = State.currentModalProduct;

    const modsSummaryList = [];
    if (product.isDrink) {
      const milkObj = MODIFIERS.milks.find(m => m.id === State.modalSelectedMilk);
      if (milkObj && milkObj.id !== 'classic') modsSummaryList.push(milkObj.name);

      const syrupObj = MODIFIERS.syrups.find(s => s.id === State.modalSelectedSyrup);
      if (syrupObj && syrupObj.id !== 'none') modsSummaryList.push(`сироп ${syrupObj.name}`);

      modsSummaryList.push(State.modalSelectedTemp === 'iced' ? '🧊 Со льдом' : '🔥 Горячий');
    }

    State.modalSelectedExtras.forEach(eId => {
      const extraObj = MODIFIERS.extras.find(e => e.id === eId);
      if (extraObj) modsSummaryList.push(`+ ${extraObj.name}`);
    });

    const modsText = modsSummaryList.length > 0 ? modsSummaryList.join(' • ') : 'Классическая подача';
    const cartItemId = `${product.id}_${State.modalSelectedMilk}_${State.modalSelectedSyrup}_${State.modalSelectedExtras.sort().join('-')}_${State.modalSelectedTemp}`;

    const existingIndex = State.cart.findIndex(item => item.id === cartItemId);

    if (existingIndex > -1) {
      State.cart[existingIndex].quantity += State.modalQty;
      State.cart[existingIndex].unitPrice = unitPrice;
      State.cart[existingIndex].price = unitPrice;
    } else {
      State.cart.push({
        id: cartItemId,
        productId: product.id,
        name: product.name,
        image: product.image,
        portion: product.portion,
        unitPrice: unitPrice,
        price: unitPrice,
        quantity: State.modalQty,
        modifiersText: modsText,
      });
    }

    saveCartToStorage();
    updateCartUI();
    renderProducts();
    closeProductModal();

    showToast(`Добавлено в заказ: ${product.name} (${State.modalQty} шт.)`, '🛍️');

    if (DOM.cartBadgeCount) {
      DOM.cartBadgeCount.classList.remove('bump');
      void DOM.cartBadgeCount.offsetWidth;
      DOM.cartBadgeCount.classList.add('bump');
    }
  });

  DOM.modalCloseBtn.addEventListener('click', closeProductModal);
  DOM.productModalOverlay.addEventListener('click', (e) => {
    if (e.target === DOM.productModalOverlay) closeProductModal();
  });

  // =========================================================================
  // 9. Cart Drawer & Calculations
  // =========================================================================

  const openCart = () => {
    DOM.cartBackdrop.classList.add('active');
    DOM.cartDrawer.classList.add('active');
    document.body.classList.add('modal-open');
    updateCartUI();
  };

  const closeCart = () => {
    DOM.cartBackdrop.classList.remove('active');
    DOM.cartDrawer.classList.remove('active');
    document.body.classList.remove('modal-open');
  };

  const calculateCartTotals = () => {
    const subtotal = State.cart.reduce((sum, item) => {
      const itemPrice = Number(item.unitPrice || item.price || 0);
      const itemQty = Number(item.quantity || 1);
      return sum + (itemPrice * itemQty);
    }, 0);

    let discount = 0;

    if (State.appliedPromo && subtotal > 0) {
      if (State.appliedPromo.type === 'percent') {
        discount = Math.round((subtotal * Number(State.appliedPromo.value)) / 100);
      } else if (State.appliedPromo.type === 'fixed') {
        discount = Math.min(subtotal, Number(State.appliedPromo.value));
      }
    }

    const total = Math.max(0, subtotal - discount);

    return { subtotal, discount, total };
  };

  const updateCartUI = () => {
    const totalCount = State.cart.reduce((sum, item) => sum + Number(item.quantity || 1), 0);
    const { subtotal, discount, total } = calculateCartTotals();

    // Update Header Badge & Total
    if (DOM.cartBadgeCount) DOM.cartBadgeCount.textContent = totalCount;
    if (DOM.cartHeaderTotal) DOM.cartHeaderTotal.textContent = `${total} ₽`;
    if (DOM.drawerItemCount) DOM.drawerItemCount.textContent = `${totalCount} ${getNounEnding(totalCount, 'поз.', 'поз.', 'поз.')}`;

    if (State.cart.length === 0) {
      if (DOM.cartItemsList) DOM.cartItemsList.innerHTML = '';
      if (DOM.cartEmptyState) DOM.cartEmptyState.classList.remove('hidden');
      if (DOM.cartCheckoutDetails) DOM.cartCheckoutDetails.classList.add('hidden');
      if (DOM.drawerFooter) DOM.drawerFooter.classList.add('hidden');

      if (DOM.subtotalPrice) DOM.subtotalPrice.textContent = '0 ₽';
      if (DOM.discountSummaryLine) DOM.discountSummaryLine.classList.add('hidden');
      if (DOM.finalTotalPrice) DOM.finalTotalPrice.textContent = '0 ₽';
      return;
    }

    if (DOM.cartEmptyState) DOM.cartEmptyState.classList.add('hidden');
    if (DOM.cartCheckoutDetails) DOM.cartCheckoutDetails.classList.remove('hidden');
    if (DOM.drawerFooter) DOM.drawerFooter.classList.remove('hidden');

    // Render Cart Items List
    if (DOM.cartItemsList) {
      DOM.cartItemsList.innerHTML = State.cart.map(item => {
        const unitCost = Number(item.unitPrice || item.price || 0);
        const lineCost = unitCost * Number(item.quantity || 1);
        const itemImg = item.image || FALLBACK_SVG;

        return `
          <div class="cart-item-card" data-cart-id="${item.id}">
            <img src="${itemImg}" alt="${item.name}" class="cart-item-img" onerror="this.onerror=null;this.src='${FALLBACK_SVG}';">
            <div class="cart-item-content">
              <div class="cart-item-title-row">
                <h4 class="cart-item-title">${item.name}</h4>
                <span class="cart-item-portion">${item.portion || ''}</span>
              </div>
              <p class="cart-item-mods">${item.modifiersText || 'Классическая подача'}</p>
              
              <div class="cart-item-bottom">
                <div class="cart-item-price-wrap">
                  <span class="cart-item-price">${lineCost} ₽</span>
                  ${item.quantity > 1 ? `<span class="cart-item-unit-note">(${unitCost} ₽/шт)</span>` : ''}
                </div>
                
                <div class="cart-item-stepper">
                  <button type="button" class="stepper-btn stepper-minus" data-cart-id="${item.id}" aria-label="Уменьшить">−</button>
                  <span class="stepper-num">${item.quantity}</span>
                  <button type="button" class="stepper-btn stepper-plus" data-cart-id="${item.id}" aria-label="Увеличить">+</button>
                </div>

                <button type="button" class="cart-item-del-btn" data-cart-id="${item.id}" title="Удалить позицию" aria-label="Удалить">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }

    // Update Pricing Display in Drawer
    if (DOM.subtotalPrice) DOM.subtotalPrice.textContent = `${subtotal} ₽`;
    if (DOM.discountSummaryLine && DOM.discountPrice) {
      if (discount > 0) {
        DOM.discountSummaryLine.classList.remove('hidden');
        DOM.discountPrice.textContent = `-${discount} ₽`;
      } else {
        DOM.discountSummaryLine.classList.add('hidden');
      }
    }
    if (DOM.finalTotalPrice) DOM.finalTotalPrice.textContent = `${total} ₽`;

    // Promo Badge
    if (DOM.promoAppliedBadge && DOM.promoBadgeName && DOM.promoBadgeDiscount) {
      if (State.appliedPromo) {
        DOM.promoAppliedBadge.classList.remove('hidden');
        DOM.promoBadgeName.textContent = State.appliedPromo.code;
        DOM.promoBadgeDiscount.textContent = State.appliedPromo.title;
      } else {
        DOM.promoAppliedBadge.classList.add('hidden');
      }
    }
  };

  // Event Delegation for Cart Stepper and Delete
  if (DOM.cartItemsList) {
    DOM.cartItemsList.addEventListener('click', (e) => {
      const minusBtn = e.target.closest('.stepper-minus');
      const plusBtn = e.target.closest('.stepper-plus');
      const delBtn = e.target.closest('.cart-item-del-btn');

      if (minusBtn) {
        const id = minusBtn.getAttribute('data-cart-id');
        const item = State.cart.find(i => i.id === id);
        if (item) {
          if (item.quantity > 1) {
            item.quantity--;
          } else {
            State.cart = State.cart.filter(i => i.id !== id);
          }
          saveCartToStorage();
          updateCartUI();
          renderProducts();
        }
        return;
      }

      if (plusBtn) {
        const id = plusBtn.getAttribute('data-cart-id');
        const item = State.cart.find(i => i.id === id);
        if (item) {
          item.quantity++;
          saveCartToStorage();
          updateCartUI();
          renderProducts();
        }
        return;
      }

      if (delBtn) {
        const id = delBtn.getAttribute('data-cart-id');
        State.cart = State.cart.filter(i => i.id !== id);
        saveCartToStorage();
        updateCartUI();
        renderProducts();
        showToast('Позиция удалена из заказа', '🗑️');
        return;
      }
    });
  }

  DOM.cartOpenBtn.addEventListener('click', openCart);
  DOM.cartCloseBtn.addEventListener('click', closeCart);
  DOM.cartBackdrop.addEventListener('click', closeCart);
  DOM.cartStartShoppingBtn.addEventListener('click', closeCart);

  DOM.clearCartBtn.addEventListener('click', () => {
    if (State.cart.length === 0) return;
    if (confirm('Вы действительно хотите очистить всю корзину?')) {
      State.cart = [];
      saveCartToStorage();
      updateCartUI();
      renderProducts();
      showToast('Корзина полностью очищена', '🧹');
    }
  });

  // =========================================================================
  // 10. Promo Codes
  // =========================================================================

  const applyPromoCode = (codeStr) => {
    const code = (codeStr || '').trim().toUpperCase();
    if (!code) {
      showToast('Пожалуйста, введите промокод', '⚠️');
      return false;
    }

    if (PROMO_CODES[code]) {
      const promoInfo = PROMO_CODES[code];
      State.appliedPromo = {
        code: code,
        type: promoInfo.type,
        value: promoInfo.value,
        title: promoInfo.title
      };
      localStorage.setItem('aurora_promo', JSON.stringify(State.appliedPromo));
      if (DOM.promoInput) DOM.promoInput.value = '';
      updateCartUI();
      showToast(`Промокод ${code} (${promoInfo.title}) применён!`, '🎉');
      return true;
    } else {
      showToast('Неверный промокод или срок действия истёк', '❌');
      return false;
    }
  };

  DOM.applyPromoBtn.addEventListener('click', () => {
    applyPromoCode(DOM.promoInput.value);
  });

  DOM.removePromoBtn.addEventListener('click', () => {
    State.appliedPromo = null;
    localStorage.removeItem('aurora_promo');
    updateCartUI();
    showToast('Промокод удалён', 'ℹ️');
  });

  DOM.promoCodeHint.addEventListener('click', () => {
    navigator.clipboard.writeText('COFFEE10').then(() => {
      showToast('Промокод COFFEE10 скопирован!', '📋');
      applyPromoCode('COFFEE10');
    });
  });

  // =========================================================================
  // 11. Floating Promo Banner (Скидка дня)
  // =========================================================================

  const initFloatingPromoBanner = () => {
    if (!DOM.floatingPromoBanner) return;

    // Check if dismissed in this session
    const isDismissed = sessionStorage.getItem('aurora_banner_closed') === 'true';
    if (isDismissed) return;

    // Show after slight delay
    setTimeout(() => {
      DOM.floatingPromoBanner.classList.add('visible');
    }, 800);

    // Apply button click
    if (DOM.bannerApplyCodeBtn) {
      DOM.bannerApplyCodeBtn.addEventListener('click', () => {
        applyPromoCode('AURORA');
        DOM.floatingPromoBanner.classList.add('dismissed');
        sessionStorage.setItem('aurora_banner_closed', 'true');
      });
    }

    // Code badge click
    if (DOM.bannerPromoCodeText) {
      DOM.bannerPromoCodeText.addEventListener('click', () => {
        navigator.clipboard.writeText('AURORA').then(() => {
          applyPromoCode('AURORA');
        });
      });
    }

    // Close button
    if (DOM.bannerCloseBtn) {
      DOM.bannerCloseBtn.addEventListener('click', () => {
        DOM.floatingPromoBanner.classList.remove('visible');
        DOM.floatingPromoBanner.classList.add('dismissed');
        sessionStorage.setItem('aurora_banner_closed', 'true');
      });
    }
  };

  // =========================================================================
  // 12. Order Format Tabs
  // =========================================================================

  DOM.orderTypeTabs.forEach(btn => {
    btn.addEventListener('click', () => {
      DOM.orderTypeTabs.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const type = btn.getAttribute('data-type');
      State.orderType = type;

      if (type === 'dine-in') {
        DOM.tableGroup.classList.remove('hidden');
        DOM.addressGroup.classList.add('hidden');
      } else if (type === 'delivery') {
        DOM.tableGroup.classList.add('hidden');
        DOM.addressGroup.classList.remove('hidden');
      } else {
        DOM.tableGroup.classList.add('hidden');
        DOM.addressGroup.classList.add('hidden');
      }
    });
  });

  // =========================================================================
  // 13. Order Receipt & Channels
  // =========================================================================

  const buildOrderReceipt = () => {
    const name = DOM.customerNameInput.value.trim() || 'Гость';
    const phone = DOM.customerPhoneInput.value.trim() || 'Не указан';
    const table = DOM.tableNumberInput.value.trim();
    const address = DOM.addressInput.value.trim();
    const comment = DOM.orderCommentInput.value.trim();
    const { subtotal, discount, total } = calculateCartTotals();

    let formatLabel = '☕ В заведении';
    if (State.orderType === 'takeaway') formatLabel = '🛍️ С собой (На вынос)';
    if (State.orderType === 'delivery') formatLabel = '🚗 Доставка';

    let message = `✨ *НОВЫЙ ЗАКАЗ — AURORA Coffee & Bakery*\n`;
    message += `━━━━━━━━━━━━━━━━━━━━━\n`;
    message += `👤 *Клиент:* ${name}\n`;
    message += `📞 *Телефон:* ${phone}\n`;
    message += `📍 *Формат:* ${formatLabel}\n`;

    if (State.orderType === 'dine-in' && table) {
      message += `🪑 *Столик:* ${table}\n`;
    }
    if (State.orderType === 'delivery' && address) {
      message += `🏠 *Адрес доставки:* ${address}\n`;
    }
    if (comment) {
      message += `💬 *Пожелания:* ${comment}\n`;
    }

    message += `━━━━━━━━━━━━━━━━━━━━━\n`;
    message += `📋 *СОСТАВ ЗАКАЗА:*\n\n`;

    State.cart.forEach((item, index) => {
      const unitCost = Number(item.unitPrice || item.price || 0);
      const lineCost = unitCost * Number(item.quantity || 1);
      message += `${index + 1}. *${item.name}* — ${item.quantity} шт. × ${unitCost} ₽ = *${lineCost} ₽*\n`;
      if (item.modifiersText && item.modifiersText !== 'Классическая подача') {
        message += `   ↳ _${item.modifiersText}_\n`;
      }
    });

    message += `\n━━━━━━━━━━━━━━━━━━━━━\n`;
    message += `💰 *Подытог:* ${subtotal} ₽\n`;
    if (discount > 0 && State.appliedPromo) {
      message += `🎁 *Скидка (${State.appliedPromo.code}):* -${discount} ₽\n`;
    }
    message += `💳 *ИТОГО К ОПЛАТЕ:* *${total} ₽*\n`;
    message += `━━━━━━━━━━━━━━━━━━━━━\n`;
    message += `⏰ _Время отправки: ${new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}_`;

    return { message, total, name, phone };
  };

  const validateCheckoutFields = () => {
    if (State.cart.length === 0) {
      showToast('Корзина пуста. Добавьте блюда из меню', '⚠️');
      return false;
    }

    const name = DOM.customerNameInput.value.trim();
    const phone = DOM.customerPhoneInput.value.trim();

    if (!name) {
      showToast('Пожалуйста, укажите ваше имя', '✍️');
      DOM.customerNameInput.focus();
      return false;
    }

    if (!phone) {
      showToast('Пожалуйста, укажите ваш номер телефона', '📱');
      DOM.customerPhoneInput.focus();
      return false;
    }

    if (State.orderType === 'delivery' && !DOM.addressInput.value.trim()) {
      showToast('Пожалуйста, укажите адрес доставки', '🏠');
      DOM.addressInput.focus();
      return false;
    }

    return true;
  };

  DOM.orderWhatsAppBtn.addEventListener('click', () => {
    if (!validateCheckoutFields()) return;

    const { message } = buildOrderReceipt();
    const encodedMsg = encodeURIComponent(message);
    const whatsappUrl = `https://api.whatsapp.com/send?text=${encodedMsg}`;

    window.open(whatsappUrl, '_blank');
    showToast('Переходим в WhatsApp для подтверждения...', '💬');
  });

  DOM.orderTelegramBtn.addEventListener('click', () => {
    if (!validateCheckoutFields()) return;

    const { message } = buildOrderReceipt();
    const encodedMsg = encodeURIComponent(message);
    const telegramUrl = `https://t.me/share/url?url=${encodeURIComponent('https://aurora-coffee.ru')}&text=${encodedMsg}`;

    window.open(telegramUrl, '_blank');
    showToast('Переходим в Telegram для подтверждения...', '✈️');
  });

  DOM.copyReceiptBtn.addEventListener('click', () => {
    if (State.cart.length === 0) {
      showToast('Корзина пуста', '⚠️');
      return;
    }

    const { message } = buildOrderReceipt();
    navigator.clipboard.writeText(message).then(() => {
      showToast('Текст чека скопирован в буфер обмена!', '📋');
    }).catch(() => {
      showToast('Не удалось скопировать чек', '❌');
    });
  });

  // =========================================================================
  // 14. Search
  // =========================================================================

  DOM.searchInput.addEventListener('input', (e) => {
    State.searchQuery = e.target.value;
    if (State.searchQuery.trim().length > 0) {
      DOM.searchClearBtn.classList.add('active');
    } else {
      DOM.searchClearBtn.classList.remove('active');
    }
    renderProducts();
  });

  DOM.searchClearBtn.addEventListener('click', () => {
    DOM.searchInput.value = '';
    State.searchQuery = '';
    DOM.searchClearBtn.classList.remove('active');
    renderProducts();
    DOM.searchInput.focus();
  });

  DOM.resetFiltersBtn.addEventListener('click', () => {
    State.activeCategory = 'all';
    State.activeFilter = 'all';
    State.searchQuery = '';
    DOM.searchInput.value = '';
    DOM.searchClearBtn.classList.remove('active');

    renderCategoryNav();
    DOM.filterChips.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
    DOM.filterChips.querySelector('[data-filter="all"]').classList.add('active');
    DOM.activeCategoryTitle.textContent = 'Все меню';
    renderProducts();
    showToast('Фильтры сброшены', '🔄');
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (DOM.productModalOverlay.classList.contains('active')) {
        closeProductModal();
      } else if (DOM.cartDrawer.classList.contains('active')) {
        closeCart();
      }
    }
  });

  // =========================================================================
  // 15. Initial Bootstrapping
  // =========================================================================
  initTheme();
  renderCategoryNav();
  setupFilterChips();
  renderProducts();
  updateCartUI();
  initScrollAnimations();
  initFloatingPromoBanner();
});
