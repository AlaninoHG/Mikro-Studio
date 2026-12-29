/* Vitrina — demo de tienda online (Mikro Studio).
   Catálogo con carrito, creación de pedidos y panel de ventas.
   Los datos se guardan solo en este navegador (localStorage: vitrina.state.v1). */
(function () {
  'use strict';

  var KEY = 'vitrina.state.v1';
  var SHIP_FEE = 150;
  var FREE_FROM = 2000;

  /* ---------- Datos del catálogo ---------- */
  var PRODUCTS = [
    { id: 'vela', cat: 'hogar', price: 450, icon: 'candle' },
    { id: 'taza', cat: 'hogar', price: 620, icon: 'mug' },
    { id: 'audifonos', cat: 'tec', price: 2850, icon: 'headphones' },
    { id: 'power', cat: 'tec', price: 1490, icon: 'battery' },
    { id: 'gorra', cat: 'moda', price: 790, icon: 'cap' },
    { id: 'mochila', cat: 'moda', price: 1950, icon: 'bag' },
    { id: 'cafe', cat: 'comida', price: 380, icon: 'coffee' },
    { id: 'te', cat: 'comida', price: 520, icon: 'tea' }
  ];
  var CATS = ['all', 'hogar', 'tec', 'moda', 'comida'];

  var ICONS = {
    candle: '<path d="M9 11h6v9H9z"/><path d="M12 11c1-1.3 1-2.5 0-3.8-1 1.3-1 2.5 0 3.8Z"/><path d="M6.5 20h11"/>',
    mug: '<path d="M5.5 8.5h11V15a4 4 0 0 1-4 4h-3a4 4 0 0 1-4-4V8.5Z"/><path d="M16.5 10h1.4a2.5 2.5 0 0 1 0 5h-1.4"/><path d="M8.5 5.5c0 .9.9.9.9 1.8M12 4.3c0 .9.9.9.9 1.8"/>',
    headphones: '<path d="M4.5 15v-3a7.5 7.5 0 0 1 15 0v3"/><rect x="3.5" y="13.5" width="4" height="6" rx="2"/><rect x="16.5" y="13.5" width="4" height="6" rx="2"/>',
    battery: '<rect x="7" y="5" width="10" height="15.5" rx="2.2"/><path d="M10.5 2.8h3"/><path d="m13 8.5-2.2 4.2h2.6L11 17"/>',
    cap: '<path d="M4 15a8 8 0 0 1 16 0"/><path d="M12 7v8"/><path d="M4 15c0 1.3 3.6 2.4 8 2.4s8-1.1 8-2.4"/>',
    bag: '<path d="M7 9.5A5 5 0 0 1 12 5a5 5 0 0 1 5 4.5V19H7V9.5Z"/><path d="M9.5 5.5v-1a2.5 2.5 0 0 1 5 0v1"/><path d="M7 13.2h10"/><path d="M10 16.2h4"/>',
    coffee: '<path d="M6 12c0-4.4 3-8 6.6-8 3.2 0 5.4 2.2 5.4 5.4C18 14 15 18 11.4 18 8.2 18 6 15.2 6 12Z"/><path d="M8.5 16c1.8-1.5 2.4-3.5 2-6.2-.3-2.2.3-4 1.8-5.6"/>',
    tea: '<path d="M5 10.5h14c0 3.8-2.6 6.5-7 6.5s-7-2.7-7-6.5Z"/><path d="M4 20h16"/><path d="M9 7.5c0-1 1-1 1-2M13.5 7.5c0-1 1-1 1-2"/>'
  };

  /* ---------- Textos ---------- */
  var I18N = {
    es: {
      title: 'Vitrina — Demo de tienda online',
      brandSub: 'Vitrina · Demo de tienda',
      reset: 'Reiniciar', resetSure: '¿Seguro?', resetDone: 'Demo reiniciada con los datos de ejemplo.',
      back: 'Portafolio',
      noteB: 'Demo personalizable.',
      noteT: '«Vitrina» es solo el nombre de esta demo: el nombre, el logotipo y el catálogo se adaptan a tu tienda.',
      storeLabel: 'Nombre de tu tienda', storeLive: 'La cabecera se actualiza al instante', storeDefault: 'Mi Tienda',
      tabsAria: 'Vistas de la demo', tabCatalog: 'Catálogo', tabOrders: 'Pedidos',
      catsAria: 'Categorías',
      'cat.all': 'Todos', 'cat.hogar': 'Hogar', 'cat.tec': 'Tecnología', 'cat.moda': 'Moda', 'cat.comida': 'Comida',
      add: 'Agregar', addAria: 'Agregar {name} al carrito', toastAdd: '{name} se agregó al carrito.',
      cartT: 'Tu carrito', cartCountAria: 'Productos en el carrito',
      cartEmptyT: 'Tu carrito está vacío.', cartEmptyS: 'Agrega productos del catálogo para armar tu pedido.',
      each: 'c/u', less: 'Quitar uno de {name}', more: 'Agregar uno de {name}', remove: 'Quitar {name} del carrito',
      subtotal: 'Subtotal', shipping: 'Envío', total: 'Total', free: 'Gratis',
      shipFree: '¡Tu pedido tiene envío gratis!', shipLeft: 'Te faltan {n} para envío gratis',
      custLabel: 'Tu nombre', custPh: 'Ej. Ana Pérez', noteLabel: 'Nota (opcional)', notePh: 'Ej. entregar por la tarde',
      placeOrder: 'Crear pedido', errName: 'Escribe el nombre de quien recibe el pedido.',
      orderOk: 'Pedido #{id} creado. Ya aparece en Pedidos.',
      ordersT: 'Pedidos', ordersSub: 'Pedidos de {store}',
      stToday: 'Pedidos de hoy', stRevenue: 'Ingresos de hoy', stAvg: 'Ticket promedio', stTop: 'Producto más vendido',
      statusAria: 'Estado del pedido', 'status.new': 'Nuevo', 'status.prep': 'En preparación', 'status.done': 'Entregado',
      notePrefix: 'Nota: ', todayAt: 'Hoy · {t}',
      ordersEmptyT: 'Todavía no hay pedidos.', ordersEmptyS: 'Crea uno desde el carrito o carga pedidos de ejemplo.',
      sampleBtn: 'Cargar pedidos de ejemplo',
      footNote: 'Demo de Mikro Studio: los pedidos y el carrito se guardan solo en este navegador.',
      'p.vela.n': 'Vela Aroma Bosque', 'p.vela.d': 'Cera de soya con notas de pino y cedro. 40 h de duración.',
      'p.taza.n': 'Taza Cerámica Arena', 'p.taza.d': 'Hecha a mano, 350 ml. Apta para microondas y lavavajillas.',
      'p.audifonos.n': 'Audífonos Pulse', 'p.audifonos.d': 'Inalámbricos, cancelación de ruido y 28 h de batería.',
      'p.power.n': 'Power Bank 10K', 'p.power.d': '10,000 mAh con carga rápida USB-C.',
      'p.gorra.n': 'Gorra Urbana', 'p.gorra.d': 'Algodón lavado, ajuste trasero. Talla única.',
      'p.mochila.n': 'Mochila Daily', 'p.mochila.d': 'Compartimento para portátil de 15" y bolsillo antirrobo.',
      'p.cafe.n': 'Café de Origen 250 g', 'p.cafe.d': 'Tueste medio, grano de altura dominicano. Molienda a elección.',
      'p.te.n': 'Caja de Té Artesanal', 'p.te.d': 'Seis mezclas de hierbas en sobres individuales.'
    },
    en: {
      title: 'Vitrina — Online store demo',
      brandSub: 'Vitrina · Store demo',
      reset: 'Reset', resetSure: 'Sure?', resetDone: 'Demo reset with the sample data.',
      back: 'Portfolio',
      noteB: 'Customizable demo.',
      noteT: '“Vitrina” is just the name of this demo: the name, logo and catalog are tailored to your store.',
      storeLabel: 'Your store name', storeLive: 'The header updates instantly', storeDefault: 'My Store',
      tabsAria: 'Demo views', tabCatalog: 'Catalog', tabOrders: 'Orders',
      catsAria: 'Categories',
      'cat.all': 'All', 'cat.hogar': 'Home', 'cat.tec': 'Tech', 'cat.moda': 'Fashion', 'cat.comida': 'Food',
      add: 'Add', addAria: 'Add {name} to cart', toastAdd: '{name} added to your cart.',
      cartT: 'Your cart', cartCountAria: 'Products in cart',
      cartEmptyT: 'Your cart is empty.', cartEmptyS: 'Add products from the catalog to build your order.',
      each: 'each', less: 'Remove one {name}', more: 'Add one {name}', remove: 'Remove {name} from cart',
      subtotal: 'Subtotal', shipping: 'Shipping', total: 'Total', free: 'Free',
      shipFree: 'Your order ships free!', shipLeft: '{n} away from free shipping',
      custLabel: 'Your name', custPh: 'e.g. Ana Pérez', noteLabel: 'Note (optional)', notePh: 'e.g. deliver in the afternoon',
      placeOrder: 'Place order', errName: 'Enter the name for this order.',
      orderOk: 'Order #{id} created. It is now in Orders.',
      ordersT: 'Orders', ordersSub: 'Orders for {store}',
      stToday: 'Orders today', stRevenue: 'Revenue today', stAvg: 'Average order', stTop: 'Best seller',
      statusAria: 'Order status', 'status.new': 'New', 'status.prep': 'Preparing', 'status.done': 'Delivered',
      notePrefix: 'Note: ', todayAt: 'Today · {t}',
      ordersEmptyT: 'No orders yet.', ordersEmptyS: 'Create one from the cart or load sample orders.',
      sampleBtn: 'Load sample orders',
      footNote: 'Mikro Studio demo: orders and cart are saved only in this browser.',
      'p.vela.n': 'Forest Aroma Candle', 'p.vela.d': 'Soy wax with pine and cedar notes. Burns for 40 h.',
      'p.taza.n': 'Arena Ceramic Mug', 'p.taza.d': 'Handmade, 350 ml. Microwave and dishwasher safe.',
      'p.audifonos.n': 'Pulse Headphones', 'p.audifonos.d': 'Wireless, noise cancelling and 28 h of battery life.',
      'p.power.n': 'Power Bank 10K', 'p.power.d': '10,000 mAh with USB-C fast charging.',
      'p.gorra.n': 'Urban Cap', 'p.gorra.d': 'Washed cotton, rear adjustment. One size fits all.',
      'p.mochila.n': 'Daily Backpack', 'p.mochila.d': '15" laptop sleeve and anti-theft pocket.',
      'p.cafe.n': 'Single-Origin Coffee 250 g', 'p.cafe.d': 'Medium roast, Dominican high-grown beans. Ground to order.',
      'p.te.n': 'Artisan Tea Box', 'p.te.d': 'Six herbal blends in individual sachets.'
    }
  };

  /* ---------- Utilidades ---------- */
  var lang = document.documentElement.lang === 'en' ? 'en' : 'es';
  function t(k) {
    var d = I18N[lang] || I18N.es;
    if (d[k] != null) return d[k];
    return I18N.es[k] != null ? I18N.es[k] : k;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function locale() { return lang === 'en' ? 'en-US' : 'es-DO'; }
  function money(n) { return 'RD$ ' + Math.round(n).toLocaleString(locale()); }
  function byId(id) {
    for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i];
    return null;
  }
  function pname(id) { return t('p.' + id + '.n'); }
  function icon(name) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[name] + '</svg>'; }

  /* ---------- Estado ---------- */
  function seedOrders() {
    var now = Date.now();
    var ds = new Date(now);
    ds.setHours(0, 0, 0, 0);
    var start = ds.getTime();
    var t1 = Math.max(start + 5000, now - 52 * 60000);
    var t2 = Math.max(t1 + 1000, now - 9 * 60000);
    return [
      { id: 1043, name: 'Carla Díaz', note: 'Entregar por la tarde', status: 'new', ts: t2,
        items: [{ id: 'vela', qty: 2, price: 450 }, { id: 'te', qty: 1, price: 520 }], total: 1570 },
      { id: 1042, name: 'Luis Gómez', note: '', status: 'prep', ts: t1,
        items: [{ id: 'mochila', qty: 1, price: 1950 }, { id: 'gorra', qty: 1, price: 790 }, { id: 'taza', qty: 1, price: 620 }], total: 3360 },
      { id: 1041, name: 'Ana Pérez', note: '', status: 'done', ts: start - 3 * 3600000,
        items: [{ id: 'audifonos', qty: 1, price: 2850 }, { id: 'cafe', qty: 2, price: 380 }], total: 3610 }
    ];
  }
  function freshState() {
    return { v: 1, store: '', custom: false, cart: [], orders: seedOrders(), nextId: 1044 };
  }
  function normalize(raw) {
    var s = { v: 1, store: typeof raw.store === 'string' ? raw.store.slice(0, 28) : '', custom: !!raw.custom, cart: [], orders: [], nextId: Math.max(1000, Math.round(Number(raw.nextId)) || 1000) };
    raw.cart.forEach(function (it) {
      var p = it && byId(it.id);
      var q = it ? Math.round(Number(it.qty)) : 0;
      if (p && q > 0) s.cart.push({ id: p.id, qty: Math.min(99, q) });
    });
    raw.orders.forEach(function (o) {
      if (!o || !Array.isArray(o.items)) return;
      var items = [];
      o.items.forEach(function (it) {
        var p = it && byId(it.id);
        var q = it ? Math.round(Number(it.qty)) : 0;
        if (p && q > 0) items.push({ id: p.id, qty: Math.min(99, q), price: Number(it.price) >= 0 ? Number(it.price) : p.price });
      });
      if (!items.length) return;
      s.orders.push({
        id: Math.round(Number(o.id)) || s.nextId++,
        name: String(o.name || '').slice(0, 48),
        note: String(o.note || '').slice(0, 90),
        items: items,
        total: Number(o.total) >= 0 ? Number(o.total) : 0,
        status: (o.status === 'prep' || o.status === 'done') ? o.status : 'new',
        ts: Number(o.ts) || Date.now()
      });
    });
    var maxId = s.nextId - 1;
    s.orders.forEach(function (o) { if (o.id > maxId) maxId = o.id; });
    s.nextId = maxId + 1;
    return s;
  }
  function load() {
    try {
      var raw = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (raw && raw.v === 1 && Array.isArray(raw.orders) && Array.isArray(raw.cart)) return normalize(raw);
    } catch (e) {}
    return freshState();
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify({ v: 1, store: state.store, custom: state.custom, cart: state.cart, orders: state.orders, nextId: state.nextId })); } catch (e) {}
  }

  var state = load();
  var cat = 'all';
  var view = 'catalog';
  var resetConfirm = false, resetTimer = null, toastTimer = null;

  /* ---------- Referencias del DOM ---------- */
  var $ = function (id) { return document.getElementById(id); };
  var storeName = $('storeName'), storeInput = $('storeInput');
  var resetBtn = $('resetBtn'), resetLabel = $('resetLabel');
  var tabsEl = document.querySelector('.tabs');
  var tabButtons = Array.prototype.slice.call(document.querySelectorAll('.tabs [role="tab"]'));
  var panelCatalog = $('panelCatalog'), panelOrders = $('panelOrders');
  var catFilters = $('catFilters'), prodGrid = $('prodGrid');
  var cartCount = $('cartCount'), cartEmpty = $('cartEmpty'), cartList = $('cartList');
  var cartTotals = $('cartTotals'), cartSub = $('cartSub'), cartShip = $('cartShip'), cartTotal = $('cartTotal'), shipHint = $('shipHint');
  var checkoutForm = $('checkoutForm'), fieldCustomer = $('fieldCustomer'), customerName = $('customerName'), orderNote = $('orderNote');
  var ordersBadge = $('ordersBadge'), ordersSub = $('ordersSub'), orderList = $('orderList'), ordersEmpty = $('ordersEmpty'), sampleBtn = $('sampleBtn');
  var stToday = $('stToday'), stRevenue = $('stRevenue'), stAvg = $('stAvg'), stTop = $('stTop');
  var toastEl = $('toast');
  var langBtns = Array.prototype.slice.call(document.querySelectorAll('.lang button[data-lang]'));

  /* ---------- Aviso flotante ---------- */
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2600);
  }

  /* ---------- Carrito: helpers ---------- */
  function findCart(id) {
    for (var i = 0; i < state.cart.length; i++) if (state.cart[i].id === id) return state.cart[i];
    return null;
  }
  function subtotal() {
    return state.cart.reduce(function (acc, it) { var p = byId(it.id); return acc + (p ? p.price * it.qty : 0); }, 0);
  }
  function storeDisplay() {
    return state.custom && state.store ? state.store : t('storeDefault');
  }

  /* ---------- Render ---------- */
  function renderHeader() {
    storeName.textContent = storeDisplay();
  }

  function renderFilters() {
    catFilters.innerHTML = CATS.map(function (c) {
      return '<button type="button" data-cat="' + c + '" aria-pressed="' + (cat === c ? 'true' : 'false') + '">' + esc(t('cat.' + c)) + '</button>';
    }).join('');
  }

  function renderCatalog() {
    var list = PRODUCTS.filter(function (p) { return cat === 'all' || p.cat === cat; });
    prodGrid.innerHTML = list.map(function (p, i) {
      var name = pname(p.id);
      return '<article class="prod' + (findCart(p.id) ? ' in-cart' : '') + '" data-cat="' + p.cat + '" style="animation-delay:' + (i * 35) + 'ms">' +
        '<div class="prod-art">' + icon(p.icon) + '</div>' +
        '<span class="prod-cat">' + esc(t('cat.' + p.cat)) + '</span>' +
        '<h3 class="prod-name">' + esc(name) + '</h3>' +
        '<p class="prod-desc">' + esc(t('p.' + p.id + '.d')) + '</p>' +
        '<div class="prod-foot">' +
          '<span class="prod-price">' + money(p.price) + '</span>' +
          '<button type="button" class="add" data-add="' + p.id + '" aria-label="' + esc(t('addAria').replace('{name}', name)) + '">' +
            '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>' + esc(t('add')) +
          '</button>' +
        '</div>' +
      '</article>';
    }).join('');
  }

  function updateCardStates() {
    var cards = prodGrid.querySelectorAll('.prod');
    for (var i = 0; i < cards.length; i++) {
      var b = cards[i].querySelector('[data-add]');
      if (b) cards[i].classList.toggle('in-cart', !!findCart(b.getAttribute('data-add')));
    }
  }

  function renderCart() {
    var count = state.cart.reduce(function (a, it) { return a + it.qty; }, 0);
    var has = state.cart.length > 0;
    cartCount.textContent = count;
    cartEmpty.hidden = has;
    cartTotals.hidden = !has;
    checkoutForm.hidden = !has;
    cartList.innerHTML = state.cart.map(function (it) {
      var p = byId(it.id), name = pname(p.id);
      return '<li class="ci" data-id="' + p.id + '">' +
        '<span class="ci-art" data-cat="' + p.cat + '">' + icon(p.icon) + '</span>' +
        '<div class="ci-mid"><b>' + esc(name) + '</b><small>' + money(p.price) + ' ' + esc(t('each')) + '</small></div>' +
        '<div class="ci-end">' +
          '<div class="qty-row">' +
            '<div class="qty">' +
              '<button type="button" class="q-btn" data-act="dec" data-id="' + p.id + '" aria-label="' + esc(t('less').replace('{name}', name)) + '">−</button>' +
              '<span class="q-n">' + it.qty + '</span>' +
              '<button type="button" class="q-btn" data-act="inc" data-id="' + p.id + '" aria-label="' + esc(t('more').replace('{name}', name)) + '">+</button>' +
            '</div>' +
            '<button type="button" class="ci-del" data-act="del" data-id="' + p.id + '" aria-label="' + esc(t('remove').replace('{name}', name)) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>' +
          '</div>' +
          '<b class="ci-total">' + money(p.price * it.qty) + '</b>' +
        '</div>' +
      '</li>';
    }).join('');
    if (has) {
      var sub = subtotal();
      var ship = sub >= FREE_FROM ? 0 : SHIP_FEE;
      cartSub.textContent = money(sub);
      cartShip.textContent = ship === 0 ? t('free') : money(ship);
      cartShip.classList.toggle('free', ship === 0);
      cartTotal.textContent = money(sub + ship);
      if (sub >= FREE_FROM) {
        shipHint.textContent = t('shipFree');
        shipHint.classList.add('is-free');
      } else {
        shipHint.textContent = t('shipLeft').replace('{n}', money(FREE_FROM - sub));
        shipHint.classList.remove('is-free');
      }
    }
  }

  function computeStats() {
    var now = new Date();
    var dayStart = new Date(now);
    dayStart.setHours(0, 0, 0, 0);
    var start = dayStart.getTime();
    var todayCount = 0, todayRev = 0, sum = 0, units = {}, topId = null, topQ = 0;
    state.orders.forEach(function (o) {
      sum += o.total;
      if (o.ts >= start && o.ts < start + 86400000) { todayCount++; todayRev += o.total; }
      o.items.forEach(function (it) { units[it.id] = (units[it.id] || 0) + it.qty; });
    });
    Object.keys(units).forEach(function (id) {
      if (units[id] > topQ) { topQ = units[id]; topId = id; }
    });
    return { todayCount: todayCount, todayRev: todayRev, avg: state.orders.length ? sum / state.orders.length : 0, top: topId };
  }

  function fmtWhen(ts) {
    var d = new Date(ts), n = new Date();
    var loc = locale();
    var hm = d.toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit' });
    if (d.toDateString() === n.toDateString()) return t('todayAt').replace('{t}', hm);
    return d.toLocaleDateString(loc, { day: 'numeric', month: 'short' }) + ' · ' + hm;
  }

  function orderHTML(o) {
    var items = o.items.map(function (it) { return it.qty + ' × ' + pname(it.id); }).join(', ');
    var segs = ['new', 'prep', 'done'].map(function (s) {
      return '<button type="button" data-status="' + s + '" aria-pressed="' + (o.status === s ? 'true' : 'false') + '">' + esc(t('status.' + s)) + '</button>';
    }).join('');
    return '<li class="order" data-id="' + o.id + '" data-status="' + o.status + '">' +
      '<div class="order-top">' +
        '<div class="order-id"><b>#' + o.id + '</b><span class="status-chip">' + esc(t('status.' + o.status)) + '</span></div>' +
        '<time datetime="' + new Date(o.ts).toISOString() + '">' + esc(fmtWhen(o.ts)) + '</time>' +
      '</div>' +
      '<p class="order-who"><b>' + esc(o.name || '—') + '</b> · ' + esc(items) + '</p>' +
      (o.note ? '<p class="order-note">' + esc(t('notePrefix')) + esc(o.note) + '</p>' : '') +
      '<div class="order-foot">' +
        '<div class="seg" role="group" aria-label="' + esc(t('statusAria')) + '">' + segs + '</div>' +
        '<b class="order-total">' + money(o.total) + '</b>' +
      '</div>' +
    '</li>';
  }

  function renderOrders() {
    var st = computeStats();
    stToday.textContent = st.todayCount;
    stRevenue.textContent = money(st.todayRev);
    stAvg.textContent = money(st.avg);
    stTop.textContent = st.top ? pname(st.top) : '—';
    ordersSub.textContent = t('ordersSub').replace('{store}', storeDisplay());
    ordersBadge.textContent = state.orders.length;
    ordersBadge.hidden = state.orders.length === 0;
    orderList.innerHTML = state.orders.map(orderHTML).join('');
    ordersEmpty.hidden = state.orders.length > 0;
  }

  function renderAll() {
    renderHeader();
    renderFilters();
    renderCatalog();
    renderCart();
    renderOrders();
  }

  /* ---------- Acciones ---------- */
  function addToCart(id) {
    var p = byId(id);
    if (!p) return;
    var it = findCart(id);
    if (it) it.qty = Math.min(99, it.qty + 1);
    else state.cart.push({ id: id, qty: 1 });
    save();
    renderCart();
    updateCardStates();
    toast(t('toastAdd').replace('{name}', pname(id)));
  }

  function changeQty(id, delta) {
    var it = findCart(id);
    if (!it) return;
    it.qty += delta;
    if (it.qty <= 0) state.cart = state.cart.filter(function (x) { return x.id !== id; });
    else if (it.qty > 99) it.qty = 99;
    save();
    renderCart();
    updateCardStates();
  }

  function removeFromCart(id) {
    state.cart = state.cart.filter(function (x) { return x.id !== id; });
    save();
    renderCart();
    updateCardStates();
  }

  function setStatus(orderId, status) {
    if (status !== 'new' && status !== 'prep' && status !== 'done') return;
    var o = null;
    state.orders.forEach(function (x) { if (x.id === orderId) o = x; });
    if (!o || o.status === status) return;
    o.status = status;
    save();
    renderOrders();
  }

  function setView(v) {
    view = v === 'orders' ? 'orders' : 'catalog';
    tabButtons.forEach(function (tab) {
      var on = tab.getAttribute('data-view') === view;
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
      tab.tabIndex = on ? 0 : -1;
    });
    panelCatalog.hidden = view !== 'catalog';
    panelOrders.hidden = view !== 'orders';
  }

  function cancelReset() {
    resetConfirm = false;
    resetBtn.classList.remove('is-confirm');
    resetLabel.textContent = t('reset');
  }

  /* ---------- Eventos ---------- */
  catFilters.addEventListener('click', function (e) {
    var b = e.target.closest('[data-cat]');
    if (!b) return;
    cat = b.getAttribute('data-cat');
    renderFilters();
    renderCatalog();
  });

  prodGrid.addEventListener('click', function (e) {
    var b = e.target.closest('[data-add]');
    if (b) addToCart(b.getAttribute('data-add'));
  });

  cartList.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]');
    if (!b) return;
    var id = b.getAttribute('data-id');
    var act = b.getAttribute('data-act');
    if (act === 'inc') changeQty(id, 1);
    else if (act === 'dec') changeQty(id, -1);
    else if (act === 'del') removeFromCart(id);
  });

  tabButtons.forEach(function (btn, idx) {
    btn.addEventListener('click', function () { setView(btn.getAttribute('data-view')); });
    btn.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      var next = tabButtons[(idx + (e.key === 'ArrowRight' ? 1 : -1) + tabButtons.length) % tabButtons.length];
      next.focus();
      setView(next.getAttribute('data-view'));
    });
  });

  orderList.addEventListener('click', function (e) {
    var b = e.target.closest('.seg button[data-status]');
    if (!b) return;
    var li = b.closest('.order');
    if (li) setStatus(Number(li.getAttribute('data-id')), b.getAttribute('data-status'));
  });

  sampleBtn.addEventListener('click', function () {
    var seeded = seedOrders();
    var maxId = 0;
    state.orders = state.orders.concat(seeded).sort(function (a, b) { return b.ts - a.ts; });
    state.orders.forEach(function (o) { if (o.id > maxId) maxId = o.id; });
    state.nextId = Math.max(state.nextId, maxId + 1);
    save();
    renderOrders();
  });

  checkoutForm.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!state.cart.length) return;
    var name = customerName.value.trim();
    if (!name) {
      fieldCustomer.classList.add('invalid');
      try { customerName.focus(); } catch (err) {}
      toast(t('errName'));
      return;
    }
    fieldCustomer.classList.remove('invalid');
    var items = state.cart.map(function (it) {
      var p = byId(it.id);
      return { id: p.id, qty: it.qty, price: p.price };
    });
    var sub = items.reduce(function (a, it) { return a + it.price * it.qty; }, 0);
    var ship = sub >= FREE_FROM ? 0 : SHIP_FEE;
    var order = {
      id: state.nextId++,
      name: name.slice(0, 48),
      note: orderNote.value.trim().slice(0, 90),
      items: items,
      total: sub + ship,
      status: 'new',
      ts: Date.now()
    };
    state.orders.unshift(order);
    state.cart = [];
    save();
    customerName.value = '';
    orderNote.value = '';
    renderCart();
    renderOrders();
    updateCardStates();
    setView('orders');
    toast(t('orderOk').replace('{id}', order.id));
    try { tabsEl.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (err) {}
  });

  customerName.addEventListener('input', function () {
    if (customerName.value.trim()) fieldCustomer.classList.remove('invalid');
  });

  storeInput.addEventListener('input', function () {
    var v = storeInput.value.trim().slice(0, 28);
    state.store = v;
    state.custom = v !== '' && v !== t('storeDefault');
    save();
    renderHeader();
    ordersSub.textContent = t('ordersSub').replace('{store}', storeDisplay());
  });
  storeInput.addEventListener('blur', function () {
    if (!storeInput.value.trim()) storeInput.value = storeDisplay();
  });

  resetBtn.addEventListener('click', function () {
    if (!resetConfirm) {
      resetConfirm = true;
      resetBtn.classList.add('is-confirm');
      resetLabel.textContent = t('resetSure');
      clearTimeout(resetTimer);
      resetTimer = setTimeout(cancelReset, 3200);
      return;
    }
    clearTimeout(resetTimer);
    cancelReset();
    state = freshState();
    cat = 'all';
    save();
    storeInput.value = storeDisplay();
    fieldCustomer.classList.remove('invalid');
    customerName.value = '';
    orderNote.value = '';
    renderAll();
    toast(t('resetDone'));
  });

  langBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      var l = b.getAttribute('data-lang') === 'en' ? 'en' : 'es';
      if (l === lang) return;
      try { localStorage.setItem('ac-lang', l); } catch (e) {}
      applyLang(l);
    });
  });

  /* ---------- Idioma ---------- */
  function applyLang(l) {
    lang = l === 'en' ? 'en' : 'es';
    document.documentElement.lang = lang;
    document.title = t('title');
    var nodes = document.querySelectorAll('[data-i]');
    for (var i = 0; i < nodes.length; i++) nodes[i].textContent = t(nodes[i].getAttribute('data-i'));
    var phs = document.querySelectorAll('[data-i-ph]');
    for (i = 0; i < phs.length; i++) phs[i].placeholder = t(phs[i].getAttribute('data-i-ph'));
    var arias = document.querySelectorAll('[data-i-aria]');
    for (i = 0; i < arias.length; i++) arias[i].setAttribute('aria-label', t(arias[i].getAttribute('data-i-aria')));
    langBtns.forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang ? 'true' : 'false');
    });
    if (resetConfirm) { clearTimeout(resetTimer); cancelReset(); }
    if (document.activeElement !== storeInput) storeInput.value = storeDisplay();
    renderAll();
  }

  applyLang(lang);
})();
