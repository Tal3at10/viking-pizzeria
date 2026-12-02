// Shared Multi-Restaurant State Store — Bridges Storefront, Tracker, Admin & KDS via localStorage
window.SiteStore = (function () {
  const cfg = window.SITE_CONFIG || {};
  const prefix = (cfg.slug || 'demo').replace(/[^a-z0-9_-]/gi, '_');

  const KEYS = {
    ORDERS: `${prefix}_store_orders_v1`,
    MENU: `${prefix}_store_menu_v1`,
    SETTINGS: `${prefix}_store_settings_v1`,
    HOURS: `${prefix}_store_hours_v1`,
    CATERING: `${prefix}_store_catering_v1`,
  };

  const DEFAULT_ORDERS = cfg.defaultOrders || [];
  const DEFAULT_SETTINGS = Object.assign({
    name: cfg.brandName || 'Restaurang',
    address: cfg.address || '',
    zipCity: cfg.zipCity || '',
    phone: cfg.phone || '',
    swish: cfg.swish || '123 456 78 90',
    instagram: cfg.instagram || '',
    waitTime: '15–20 min',
    orderType: 'Avhämtning (Hämta-själv)',
    acceptOrders: true,
    staffPin: '1234',
    introMsg: `Tack för din beställning hos ${cfg.brandName || 'oss'}! Vi bekräftar din beställning inom kort.`,
    outroMsg: `Välkommen till ${cfg.address || 'oss'}. Swish: ${cfg.swish || '123 456 78 90'}`,
  }, cfg.defaultSettings || {});

  const DEFAULT_HOURS = cfg.defaultHours || [];
  const DEFAULT_CATERING = cfg.defaultCatering || [];

  function read(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : JSON.parse(JSON.stringify(fallback));
    } catch (e) {
      return JSON.parse(JSON.stringify(fallback));
    }
  }

  function write(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {}
  }

  function cloneMenuFromDefault(baseMenu) {
    const src = baseMenu || (typeof MENU !== 'undefined' ? MENU : []);
    return src.map(cat => ({
      ...cat,
      items: (cat.items || []).map(it => ({
        active: true,
        ...it,
      })),
    }));
  }

  function getOrders() {
    if (!localStorage.getItem(KEYS.ORDERS)) {
      write(KEYS.ORDERS, DEFAULT_ORDERS);
    }
    return read(KEYS.ORDERS, DEFAULT_ORDERS);
  }

  function saveOrders(orders) { write(KEYS.ORDERS, orders); }

  function addOrder(order) {
    const orders = getOrders();
    orders.unshift(order);
    saveOrders(orders);
    return orders;
  }

  function normalizeOrderId(orderId) {
    const clean = String(orderId || '').trim().replace(/^#/, '');
    return clean ? '#' + clean : '';
  }

  function getOrderById(orderId) {
    const norm = normalizeOrderId(orderId);
    if (!norm) return null;
    return getOrders().find(o => normalizeOrderId(o.id) === norm) || null;
  }

  function updateOrderStatus(orderId, newStatus) {
    const orders = getOrders();
    const norm = normalizeOrderId(orderId);
    const target = orders.find(o => normalizeOrderId(o.id) === norm);
    if (target) {
      target.status = newStatus;
      if ((newStatus === 'cooking' || newStatus === 'ready' || newStatus === 'klar') && target.paymentStatus === 'unverified') {
        target.paymentStatus = 'verified';
      }
      if (newStatus === 'klar' && target.paymentStatus === 'at_pickup') {
        target.paymentStatus = 'verified';
      }
      saveOrders(orders);
    }
    return orders;
  }

  function getMenu(baseMenu) {
    const fallback = cloneMenuFromDefault(baseMenu);
    if (!localStorage.getItem(KEYS.MENU)) {
      if (fallback.length) write(KEYS.MENU, fallback);
      return fallback;
    }
    return read(KEYS.MENU, fallback);
  }

  function saveMenu(menu) { write(KEYS.MENU, menu); }

  function getSettings() {
    if (!localStorage.getItem(KEYS.SETTINGS)) {
      write(KEYS.SETTINGS, DEFAULT_SETTINGS);
    }
    return read(KEYS.SETTINGS, DEFAULT_SETTINGS);
  }

  function saveSettings(settings) { write(KEYS.SETTINGS, settings); }

  function getHours() {
    if (!localStorage.getItem(KEYS.HOURS)) {
      write(KEYS.HOURS, DEFAULT_HOURS);
    }
    return read(KEYS.HOURS, DEFAULT_HOURS);
  }

  function saveHours(hours) { write(KEYS.HOURS, hours); }

  function getCatering() {
    if (!localStorage.getItem(KEYS.CATERING)) {
      write(KEYS.CATERING, DEFAULT_CATERING);
    }
    return read(KEYS.CATERING, DEFAULT_CATERING);
  }

  function saveCatering(list) { write(KEYS.CATERING, list); }

  function addCatering(entry) {
    const list = getCatering();
    list.unshift({
      id: 'cat-' + Date.now(),
      status: 'new',
      ...entry,
    });
    saveCatering(list);
    return list;
  }

  function resetAll() {
    Object.values(KEYS).forEach(k => {
      try { localStorage.removeItem(k); } catch (e) {}
    });
  }

  function formatSwedishWhatsApp(phone) {
    const digits = (phone || '').replace(/\D/g, '');
    if (digits.startsWith('00')) return digits.slice(2);
    if (digits.startsWith('46')) return digits;
    if (digits.startsWith('0')) return '46' + digits.slice(1);
    return digits || '46700000000';
  }

  function formatSwedishSMS(phone, body) {
    const num = '+' + formatSwedishWhatsApp(phone);
    return `sms:${num}?body=${encodeURIComponent(body || '')}`;
  }

  function buildSwishQrPayload(swishNumber, amount, message, editableMask) {
    const cleanNum = String(swishNumber || '1234567890').replace(/\D/g, '') || '1234567890';
    const amtStr = amount != null && amount !== '' ? String(Math.round(Number(amount))) : '';
    const msgStr = message ? encodeURIComponent(String(message)) : '';
    const maskStr = editableMask != null ? String(editableMask) : '0';
    return `C${cleanNum};${amtStr};${msgStr};${maskStr}`;
  }

  return {
    KEYS,
    getOrders,
    getOrderById,
    saveOrders,
    addOrder,
    updateOrderStatus,
    getMenu,
    saveMenu,
    getSettings,
    saveSettings,
    getHours,
    saveHours,
    getCatering,
    saveCatering,
    addCatering,
    resetAll,
    formatSwedishWhatsApp,
    formatSwedishSMS,
    buildSwishQrPayload,
  };
})();
