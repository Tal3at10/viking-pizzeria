// Generalized Restaurant Ordering & Cart Engine
(function () {
  const cfg = window.SITE_CONFIG || {};
  const CART_KEY = `${(cfg.slug || 'demo').replace(/[^a-z0-9_-]/gi, '_')}_cart_v1`;
  let cart = loadCart();
  let activeModalItem = null;
  let modalQuantity = 1;

  function loadCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (e) {}
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  document.addEventListener('DOMContentLoaded', () => {
    initNav();
    syncStoreSettingsToPage();
    if (document.getElementById('menuMain')) {
      initMenuPage();
    }
    updateCartUI();

    window.addEventListener('storage', (e) => {
      if (typeof SiteStore !== 'undefined' && e.key === SiteStore.KEYS.SETTINGS) {
        syncStoreSettingsToPage();
      }
    });
  });

  function initNav() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    if (hamburger && navLinks) {
      hamburger.addEventListener('click', () => {
        const open = navLinks.classList.toggle('open');
        hamburger.setAttribute('aria-expanded', open);
      });
    }
  }

  let isManualScroll = false;
  let manualScrollTimer = null;

  function getActiveMenu() {
    if (typeof SiteStore !== 'undefined') {
      return SiteStore.getMenu(typeof MENU !== 'undefined' ? MENU : []);
    }
    return typeof MENU !== 'undefined' ? MENU : [];
  }

  function getNextOrderId() {
    if (typeof SiteStore === 'undefined') {
      return '#' + Math.floor(1000 + Math.random() * 9000);
    }
    const orders = SiteStore.getOrders();
    let maxNum = 1020;
    orders.forEach(o => {
      const n = parseInt((o.id || '').replace(/\D/g, ''), 10);
      if (!isNaN(n) && n >= maxNum) maxNum = n;
    });
    return `#${maxNum + 1}`;
  }

  function syncStoreSettingsToPage() {
    if (typeof SiteStore === 'undefined') return;
    const s = SiteStore.getSettings();
    const timeNote = document.querySelector('.cart-time-note');
    if (timeNote) timeNote.textContent = `Klar inom ca ${s.waitTime || '15–20 min'}`;
    const swishEl = document.getElementById('swishNumberDisplay');
    if (swishEl && s.swish) swishEl.textContent = s.swish;
    const recEl = document.getElementById('swishRecipientDisplay');
    if (recEl && s.name) recEl.textContent = s.name;
    const copyLbl = document.getElementById('btnCopySwishLabel');
    if (copyLbl && s.swish) copyLbl.textContent = `Kopiera Swish-nummer (${s.swish})`;

    document.querySelectorAll('[data-store-swish]').forEach(el => {
      if (s.swish) el.textContent = s.swish;
    });
    document.querySelectorAll('[data-store-phone]').forEach(el => {
      if (s.phone) {
        el.textContent = s.phone;
        if (el.tagName === 'A') el.href = 'tel:' + s.phone.replace(/\s+/g, '');
      }
    });
    document.querySelectorAll('[data-store-address]').forEach(el => {
      if (s.address) el.textContent = s.address;
    });
  }

  function initMenuPage() {
    renderCategoryTabs();
    renderMenuSections();
    syncStoreSettingsToPage();
    setupMenuScrollSpy();
    initModals();
    initMobileDrawer();
    initCheckout();

    window.addEventListener('storage', (e) => {
      if (typeof SiteStore === 'undefined') return;
      if (e.key === SiteStore.KEYS.MENU || e.key === SiteStore.KEYS.SETTINGS) {
        renderMenuSections();
        syncStoreSettingsToPage();
      }
    });

    window.addEventListener('focus', () => {
      renderMenuSections();
      syncStoreSettingsToPage();
    });
  }

  function updateActiveCategoryTab(catId) {
    const tabs = document.querySelectorAll('.cat-tab');
    let activeBtn = null;
    tabs.forEach(btn => {
      const isMatch = btn.dataset.cat === catId;
      btn.classList.toggle('active', isMatch);
      if (isMatch) activeBtn = btn;
    });
    if (activeBtn) {
      activeBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }

  function renderCategoryTabs() {
    const tabsContainer = document.getElementById('categoryTabs');
    const catalog = getActiveMenu();
    if (!tabsContainer || !catalog.length) return;

    tabsContainer.innerHTML = catalog.map((cat, idx) => `
      <button type="button" class="cat-tab ${idx === 0 ? 'active' : ''}" data-cat="${escapeHtml(cat.id)}">
        ${escapeHtml(cat.label)}
      </button>
    `).join('');

    tabsContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('.cat-tab');
      if (!btn) return;
      const catId = btn.dataset.cat;
      updateActiveCategoryTab(catId);

      const target = document.getElementById(`cat-sec-${catId}`);
      if (target) {
        isManualScroll = true;
        clearTimeout(manualScrollTimer);
        const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 58;
        const tabsH = tabsContainer.offsetHeight || 50;
        const topOffset = target.getBoundingClientRect().top + window.pageYOffset - (navH + tabsH + 8);
        window.scrollTo({ top: Math.max(0, topOffset), behavior: 'smooth' });
        manualScrollTimer = setTimeout(() => { isManualScroll = false; }, 700);
      }
    });
  }

  function setupMenuScrollSpy() {
    const sections = Array.from(document.querySelectorAll('.menu-section'));
    if (!sections.length) return;

    function onScroll() {
      if (isManualScroll) return;
      const scrollPos = window.innerHeight + window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - 60;
      if (scrollPos >= maxScroll) {
        const last = sections[sections.length - 1];
        if (last) updateActiveCategoryTab(last.id.replace('cat-sec-', ''));
        return;
      }

      const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 58;
      const tabsEl = document.getElementById('categoryTabs');
      const tabsH = tabsEl ? tabsEl.offsetHeight : 50;
      const threshold = navH + tabsH + 20;

      let currentCat = null;
      for (let i = 0; i < sections.length; i++) {
        const rect = sections[i].getBoundingClientRect();
        if (rect.top <= threshold) {
          currentCat = sections[i].id.replace('cat-sec-', '');
        } else {
          break;
        }
      }
      if (currentCat) updateActiveCategoryTab(currentCat);
      else if (sections[0]) updateActiveCategoryTab(sections[0].id.replace('cat-sec-', ''));
    }

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(() => { onScroll(); ticking = false; });
        ticking = true;
      }
    }, { passive: true });
  }

  function renderMenuSections() {
    const menuMain = document.getElementById('menuMain');
    const catalog = getActiveMenu();
    if (!menuMain || !catalog.length) return;

    const settings = typeof SiteStore !== 'undefined' ? SiteStore.getSettings() : { acceptOrders: true };
    const pausedBanner = settings.acceptOrders === false
      ? `<div class="orders-paused-banner"><strong>Onlinebeställning är tillfälligt pausad.</strong> Kontakta oss på ${escapeHtml(settings.phone || '')} eller besök restaurangen.</div>`
      : '';

    let cardOrderIdx = 0;
    menuMain.innerHTML = pausedBanner + catalog.map(cat => `
      <section class="menu-section" id="cat-sec-${escapeHtml(cat.id)}">
        <h2 class="menu-section-title">${escapeHtml(cat.label)}</h2>
        ${cat.desc ? `<p class="menu-section-desc">${escapeHtml(cat.desc)}</p>` : ''}
        <div class="dish-grid">
          ${cat.items.map(dish => {
            const isPaused = dish.active === false;
            const loadMode = (cardOrderIdx++) < 12 ? 'eager' : 'lazy';
            return `
            <div class="dish-card ${isPaused ? 'paused' : ''}" data-dish-id="${escapeHtml(dish.id)}">
              <img src="${escapeHtml(dish.img)}" alt="${escapeHtml(dish.name)}" class="dish-card-img" loading="${loadMode}" decoding="async" />
              <div class="dish-card-body">
                ${isPaused ? '<span class="dish-paused-badge">Tillfälligt slut</span>' : ''}
                <h3 class="dish-card-name">${escapeHtml(dish.name)}</h3>
                <p class="dish-card-desc">${escapeHtml(dish.desc || '')}</p>
                <div class="dish-card-footer">
                  <span class="dish-price">${dish.price} kr</span>
                  <button type="button" class="dish-add-btn" data-dish-id="${escapeHtml(dish.id)}" ${isPaused ? 'disabled' : ''}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                    <span>${isPaused ? 'Slut' : 'Lägg till'}</span>
                  </button>
                </div>
              </div>
            </div>`;
          }).join('')}
        </div>
      </section>
    `).join('');

    if (!menuMain.dataset.bound) {
      menuMain.dataset.bound = '1';
      menuMain.addEventListener('click', (e) => {
        const card = e.target.closest('.dish-card');
        if (!card || card.classList.contains('paused')) return;
        const s = typeof SiteStore !== 'undefined' ? SiteStore.getSettings() : { acceptOrders: true };
        if (s.acceptOrders === false) {
          showToast('Onlinebeställning är tillfälligt pausad');
          return;
        }
        const dish = findDish(card.dataset.dishId);
        if (dish) openProductModal(dish);
      });
    }
  }

  function findDish(id) {
    const catalog = getActiveMenu();
    for (const cat of catalog) {
      const found = cat.items.find(i => i.id === id);
      if (found) return { ...found, categoryId: cat.id, categoryOptGroup: cat.optGroup };
    }
    return null;
  }

  function getModifierGroupsForDish(dish) {
    if (typeof MODIFIER_GROUPS === 'undefined') return [];
    const key = dish.optGroup || dish.categoryOptGroup || '';
    return MODIFIER_GROUPS[key] || [];
  }

  function openProductModal(dish) {
    activeModalItem = dish;
    modalQuantity = 1;

    const modal = document.getElementById('productModal');
    document.getElementById('modalImg').src = dish.img;
    document.getElementById('modalImg').alt = dish.name;
    document.getElementById('modalName').textContent = dish.name;
    document.getElementById('modalDesc').textContent = dish.desc || '';
    document.getElementById('modalPrice').textContent = `${dish.price} kr`;
    document.getElementById('modalQty').textContent = '1';

    const optionsContainer = document.getElementById('modalOptions');
    const groups = getModifierGroupsForDish(dish);

    optionsContainer.innerHTML = groups.map((grp, gIdx) => {
      const isRadio = grp.type === 'radio';
      return `
        <div class="modal-opt-group">
          <div class="modal-opt-label">${escapeHtml(grp.label)}</div>
          <div class="modal-opts">
            ${(grp.choices || []).map((ch, cIdx) => {
              const price = Number(ch.price || 0);
              const checked = isRadio && cIdx === 0;
              return `
                <label class="modal-opt ${checked ? 'selected' : ''}">
                  <input
                    type="${isRadio ? 'radio' : 'checkbox'}"
                    class="opt-mod-input"
                    name="modGrp_${gIdx}"
                    value="${escapeHtml(ch.label)}"
                    data-price="${price}"
                    ${checked ? 'checked' : ''}
                  />
                  <span class="modal-opt-name">${escapeHtml(ch.label)}</span>
                  ${price > 0 ? `<span class="modal-opt-price">+${price} kr</span>` : (isRadio && price === 0 && ch.includedLabel ? `<span class="modal-opt-price">${escapeHtml(ch.includedLabel)}</span>` : '')}
                </label>`;
            }).join('')}
          </div>
        </div>`;
    }).join('');

    optionsContainer.querySelectorAll('input').forEach(input => {
      input.addEventListener('change', () => {
        if (input.type === 'radio') {
          const group = optionsContainer.querySelectorAll(`input[name="${input.name}"]`);
          group.forEach(r => r.closest('.modal-opt').classList.remove('selected'));
          input.closest('.modal-opt').classList.add('selected');
        } else {
          input.closest('.modal-opt').classList.toggle('selected', input.checked);
        }
        updateModalAddPrice();
      });
    });

    updateModalAddPrice();
    modal.classList.add('open');
  }

  function updateModalAddPrice() {
    if (!activeModalItem) return;
    let unitPrice = activeModalItem.price;
    document.querySelectorAll('#modalOptions .opt-mod-input:checked').forEach(inp => {
      unitPrice += parseInt(inp.dataset.price || '0', 10);
    });
    const total = unitPrice * modalQuantity;
    const priceEl = document.getElementById('modalAddPrice');
    if (priceEl) priceEl.textContent = `${total} kr`;
  }

  function initModals() {
    const modal = document.getElementById('productModal');
    const closeBtn = document.getElementById('modalClose');
    const minusBtn = document.getElementById('modalMinus');
    const plusBtn = document.getElementById('modalPlus');
    const addBtn = document.getElementById('modalAddBtn');
    if (!modal) return;

    closeBtn.addEventListener('click', () => modal.classList.remove('open'));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('open');
    });
    minusBtn.addEventListener('click', () => {
      if (modalQuantity > 1) {
        modalQuantity--;
        document.getElementById('modalQty').textContent = modalQuantity;
        updateModalAddPrice();
      }
    });
    plusBtn.addEventListener('click', () => {
      modalQuantity++;
      document.getElementById('modalQty').textContent = modalQuantity;
      updateModalAddPrice();
    });

    addBtn.addEventListener('click', () => {
      if (!activeModalItem) return;
      const mods = [];
      let extraCost = 0;

      document.querySelectorAll('#modalOptions .opt-mod-input:checked').forEach(inp => {
        const p = parseInt(inp.dataset.price || '0', 10);
        const val = inp.value;
        mods.push(p > 0 ? `${val} (+${p} kr)` : val);
        extraCost += p;
      });

      const itemKey = `${activeModalItem.id}-${mods.join('|')}`;
      const unitPrice = activeModalItem.price + extraCost;
      const existing = cart.find(ci => ci.key === itemKey);
      if (existing) existing.qty += modalQuantity;
      else {
        cart.push({
          key: itemKey,
          id: activeModalItem.id,
          name: activeModalItem.name,
          price: unitPrice,
          qty: modalQuantity,
          mods,
        });
      }

      saveCart();
      updateCartUI();
      modal.classList.remove('open');
      showToast(`Tillagd: ${activeModalItem.name}`);
    });
  }

  function updateCartUI() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    const badge = document.getElementById('cartBadge');
    if (badge) {
      badge.textContent = totalCount;
      badge.classList.toggle('visible', totalCount > 0);
    }

    const cartEmpty = document.getElementById('cartEmpty');
    const cartList = document.getElementById('cartList');
    const cartTotal = document.getElementById('cartTotal');
    const btnKassa = document.getElementById('btnKassa');

    if (cartList) {
      if (cart.length === 0) {
        if (cartEmpty) cartEmpty.style.display = 'flex';
        cartList.innerHTML = '';
        if (btnKassa) btnKassa.disabled = true;
      } else {
        if (cartEmpty) cartEmpty.style.display = 'none';
        if (btnKassa) btnKassa.disabled = false;
        cartList.innerHTML = renderCartLines(cart);
      }
      if (cartTotal) cartTotal.textContent = `${totalPrice} kr`;
    }

    const mobileTrigger = document.getElementById('mobileCartTrigger');
    const mobileCount = document.getElementById('mobileCartCount');
    const mobileTotal = document.getElementById('mobileCartTotal');
    if (mobileTrigger) {
      mobileTrigger.classList.toggle('has-items', totalCount > 0);
      if (mobileCount) mobileCount.textContent = `${totalCount} st`;
      if (mobileTotal) mobileTotal.textContent = `${totalPrice} kr`;
    }
  }

  function renderCartLines(items) {
    return items.map((item, idx) => `
      <div class="cart-line">
        <div class="cart-line-qty">
          <button type="button" class="qty-btn" onclick="changeQtyIdx(${idx}, -1)" aria-label="Minska">&minus;</button>
          <span class="qty-num">${item.qty}</span>
          <button type="button" class="qty-btn" onclick="changeQtyIdx(${idx}, 1)" aria-label="Öka">+</button>
        </div>
        <div class="cart-line-info">
          <div class="cart-line-name">${escapeHtml(item.name)}</div>
          ${item.mods.length > 0 ? `<div class="cart-line-mods">${escapeHtml(item.mods.join(' · '))}</div>` : ''}
        </div>
        <div class="cart-line-price">${item.price * item.qty} kr</div>
      </div>
    `).join('');
  }

  window.changeQtyIdx = function (idx, delta) {
    if (!cart[idx]) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) cart.splice(idx, 1);
    saveCart();
    updateCartUI();

    const checkoutModal = document.getElementById('checkoutModal');
    if (checkoutModal && checkoutModal.classList.contains('open')) {
      if (cart.length === 0) {
        checkoutModal.classList.remove('open');
        showToast('Varukorgen är tom');
      } else if (typeof window.refreshCheckoutSummary === 'function') {
        window.refreshCheckoutSummary();
      }
    }
  };

  function initMobileDrawer() {
    const trigger = document.getElementById('mobileCartTrigger');
    if (trigger) trigger.addEventListener('click', () => window.openCheckoutModal());
  }

  window.setPayMethod = function (method) {
    const tabSwish = document.getElementById('tabSwish');
    const tabPickup = document.getElementById('tabWhatsApp');
    const swishBox = document.getElementById('swishContainer');
    const pickupBox = document.getElementById('whatsappContainer');

    if (method === 'swish') {
      if (tabSwish) tabSwish.classList.add('active');
      if (tabPickup) tabPickup.classList.remove('active');
      if (swishBox) swishBox.style.display = 'flex';
      if (pickupBox) pickupBox.style.display = 'none';
    } else {
      if (tabSwish) tabSwish.classList.remove('active');
      if (tabPickup) tabPickup.classList.add('active');
      if (swishBox) swishBox.style.display = 'none';
      if (pickupBox) pickupBox.style.display = 'block';
    }
  };

  function initCheckout() {
    const btnKassa = document.getElementById('btnKassa');
    const checkoutModal = document.getElementById('checkoutModal');
    const btnCancel = document.getElementById('btnCancelCheckout');
    const btnSend = document.getElementById('btnSendOrder');
    const btnPayAtPickup = document.getElementById('btnPayAtPickup');
    const btnSwish = document.getElementById('btnSimulateSwish');
    const btnCopySwish = document.getElementById('btnCopySwish');
    if (!checkoutModal) return;

    let activeCheckoutRef = '#1021';

    window.refreshCheckoutSummary = function () {
      const s = typeof SiteStore !== 'undefined'
        ? SiteStore.getSettings()
        : { name: cfg.brandName || 'Restaurang', swish: cfg.swish || '123 456 78 90' };

      const listEl = document.getElementById('checkoutItemsList');
      const totalEl = document.getElementById('checkoutTotalAmount');
      const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

      const cleanNumRef = activeCheckoutRef.replace(/^#/, '');
      const swishMsg = `Order ${cleanNumRef}`;

      const refEl = document.getElementById('swishOrderRef');
      if (refEl) refEl.textContent = swishMsg;

      const swishDisplay = document.getElementById('swishNumberDisplay');
      if (swishDisplay && s.swish) swishDisplay.textContent = s.swish;
      const recDisplay = document.getElementById('swishRecipientDisplay');
      if (recDisplay && s.name) recDisplay.textContent = s.name;
      const copyLbl = document.getElementById('btnCopySwishLabel');
      if (copyLbl && s.swish) copyLbl.textContent = `Kopiera Swish-nummer (${s.swish})`;

      const qrWrap = document.getElementById('swishQrWrap');
      if (qrWrap && typeof qrcode === 'function') {
        const payload = typeof SiteStore !== 'undefined'
          ? SiteStore.buildSwishQrPayload(s.swish, totalPrice, swishMsg, 0)
          : `C1234567890;${totalPrice};${encodeURIComponent(swishMsg)};0`;
        const q = qrcode(0, 'M');
        q.addData(payload);
        q.make();
        qrWrap.innerHTML = q.createSvgTag(4, 0);
      }

      listEl.innerHTML = cart.map((item, idx) => `
        <div class="checkout-item">
          <div class="checkout-item-left">
            <div class="cart-line-qty">
              <button type="button" class="qty-btn" onclick="changeQtyIdx(${idx}, -1)" aria-label="Minska">&minus;</button>
              <span class="qty-num">${item.qty}</span>
              <button type="button" class="qty-btn" onclick="changeQtyIdx(${idx}, 1)" aria-label="Öka">+</button>
            </div>
            <div>
              <div class="checkout-item-name">${escapeHtml(item.name)}</div>
              ${item.mods.length > 0 ? `<div class="checkout-item-mods">${escapeHtml(item.mods.join(' · '))}</div>` : ''}
            </div>
          </div>
          <span class="checkout-item-price">${item.price * item.qty} kr</span>
        </div>
      `).join('');

      totalEl.textContent = `${totalPrice} kr`;
    };

    window.openCheckoutModal = function () {
      if (cart.length === 0) {
        showToast('Din varukorg är tom');
        return;
      }
      const s = typeof SiteStore !== 'undefined' ? SiteStore.getSettings() : { acceptOrders: true };
      if (s.acceptOrders === false) {
        showToast('Onlinebeställning är tillfälligt pausad');
        return;
      }
      if (btnSwish) {
        btnSwish.classList.remove('processing', 'success');
        btnSwish.innerHTML = '<span>Skicka beställning</span>';
      }
      activeCheckoutRef = getNextOrderId();
      window.refreshCheckoutSummary();
      window.setPayMethod('swish');
      checkoutModal.classList.add('open');
    };

    if (btnCopySwish) {
      btnCopySwish.addEventListener('click', () => {
        const s = typeof SiteStore !== 'undefined' ? SiteStore.getSettings() : { swish: '123 456 78 90' };
        const rawNum = (s.swish || '123 456 78 90').replace(/\s+/g, '');
        const lbl = document.getElementById('btnCopySwishLabel');
        const done = () => {
          if (lbl) lbl.textContent = `Kopierat: ${s.swish}`;
          showToast('Swish-nummer kopierat');
          setTimeout(() => {
            if (lbl) lbl.textContent = `Kopiera Swish-nummer (${s.swish})`;
          }, 2200);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(rawNum).then(done).catch(done);
        } else done();
      });
    }

    function getValidatedCheckoutDetails() {
      const nameInput = document.getElementById('orderName');
      const phoneInput = document.getElementById('orderPhone');
      const timeSelect = document.getElementById('orderTime');
      const notesInput = document.getElementById('orderNotes');

      const name = nameInput.value.trim();
      if (!name) {
        nameInput.focus();
        showToast('Vänligen ange ditt namn för avhämtning');
        return null;
      }
      const phone = phoneInput ? phoneInput.value.trim() : '';
      if (phoneInput && phone.length < 7) {
        phoneInput.focus();
        showToast('Vänligen ange ditt mobilnummer');
        return null;
      }
      return {
        name,
        phone,
        time: timeSelect.value,
        notes: notesInput ? notesInput.value.trim() : '',
        totalPrice: cart.reduce((sum, item) => sum + (item.price * item.qty), 0),
        ref: activeCheckoutRef || getNextOrderId(),
      };
    }

    function commitPlacedOrder(details, paymentMethod, paymentStatus) {
      const timeStr = new Date().toLocaleTimeString('sv-SE', { hour: '2-digit', minute: '2-digit' });
      const itemsCopy = cart.map(i => ({ name: i.name, qty: i.qty, price: i.price, mods: i.mods }));
      const orderData = {
        id: details.ref,
        name: details.name,
        phone: details.phone,
        time: details.time,
        notes: details.notes,
        items: itemsCopy,
        total: details.totalPrice,
        payment: paymentMethod,
        paymentStatus: paymentStatus || 'unverified',
        date: timeStr,
      };
      try {
        sessionStorage.setItem(`${(cfg.slug || 'demo').replace(/[^a-z0-9_-]/gi, '_')}_last_order`, JSON.stringify(orderData));
      } catch (e) {}

      if (typeof SiteStore !== 'undefined') {
        SiteStore.addOrder({
          id: details.ref,
          customer: details.name,
          phone: details.phone,
          tid: timeStr,
          pickupTime: details.time,
          kanal: paymentMethod,
          paymentStatus: paymentStatus || 'unverified',
          total: details.totalPrice,
          status: 'new',
          elapsedSec: 0,
          note: details.notes,
          items: itemsCopy,
        });
      }
      cart = [];
      saveCart();
      updateCartUI();
    }

    function navigateToOrderTracker(ref) {
      const num = String(ref || '').replace(/^#/, '');
      window.location.href = `tack.html?order=${encodeURIComponent(num)}`;
    }

    if (btnKassa) btnKassa.addEventListener('click', window.openCheckoutModal);
    if (btnCancel) btnCancel.addEventListener('click', () => checkoutModal.classList.remove('open'));
    checkoutModal.addEventListener('click', (e) => {
      if (e.target === checkoutModal) checkoutModal.classList.remove('open');
    });

    if (btnSwish) {
      btnSwish.addEventListener('click', () => {
        const details = getValidatedCheckoutDetails();
        if (!details) return;
        btnSwish.classList.add('processing');
        btnSwish.innerHTML = '<span>Skickar till köket...</span>';
        setTimeout(() => {
          commitPlacedOrder(details, 'Swish', 'unverified');
          checkoutModal.classList.remove('open');
          navigateToOrderTracker(details.ref);
        }, 350);
      });
    }

    if (btnPayAtPickup) {
      btnPayAtPickup.addEventListener('click', () => {
        const details = getValidatedCheckoutDetails();
        if (!details) return;
        commitPlacedOrder(details, 'Vid kassan', 'at_pickup');
        checkoutModal.classList.remove('open');
        navigateToOrderTracker(details.ref);
      });
    }

    if (btnSend) {
      btnSend.addEventListener('click', () => {
        const details = getValidatedCheckoutDetails();
        if (!details) return;
        const s = typeof SiteStore !== 'undefined' ? SiteStore.getSettings() : { name: cfg.brandName, swish: cfg.swish, phone: cfg.phone };
        const waTarget = typeof SiteStore !== 'undefined' ? SiteStore.formatSwedishWhatsApp(s.phone) : '46700000000';
        const brandUpper = (s.name || cfg.brandName || 'RESTAURANG').toUpperCase();

        let text = `*NY BESTÄLLNING [${details.ref}] — ${brandUpper}*\n`;
        text += `━━━━━━━━━━━━━━━━━━━━━\n`;
        text += `*Kund:* ${details.name}\n`;
        text += `*Mobil:* ${details.phone}\n`;
        text += `*Upphämtning:* ${details.time}\n`;
        text += `━━━━━━━━━━━━━━━━━━━━━\n\n`;
        text += `*BESTÄLLNING:*\n`;
        cart.forEach((item, idx) => {
          text += `${idx + 1}. *${item.qty}× ${item.name}* (${item.price * item.qty} kr)\n`;
          if (item.mods.length > 0) text += `   ↳ _${item.mods.join(', ')}_\n`;
        });
        text += `\n━━━━━━━━━━━━━━━━━━━━━\n`;
        text += `*TOTALT:* ${details.totalPrice} kr\n`;
        text += `*Betalsätt:* Vid hämtning (Kort / Swish ${s.swish || ''})\n`;
        if (details.notes) text += `\n*Önskemål:* ${details.notes}\n`;

        commitPlacedOrder(details, 'WhatsApp', 'at_pickup');
        checkoutModal.classList.remove('open');
        window.open(`https://wa.me/${waTarget}?text=${encodeURIComponent(text)}`, '_blank');
        navigateToOrderTracker(details.ref);
      });
    }
  }

  document.addEventListener('click', (e) => {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    if (navLinks && navLinks.classList.contains('open')) {
      if (!navLinks.contains(e.target) && !hamburger?.contains(e.target)) {
        navLinks.classList.remove('open');
        hamburger?.setAttribute('aria-expanded', 'false');
      }
    }
  });

  window.showToast = function (msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2600);
  };
})();
