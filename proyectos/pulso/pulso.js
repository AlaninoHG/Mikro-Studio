/* Pulso — registro de gastos del día (localStorage, sin dependencias) */
(function () {
  'use strict';

  var STORE = 'pulso.state.v1';
  var LANG_KEY = 'ac-lang';
  var BUDGET = 1500;
  var C = 2 * Math.PI * 58; // circunferencia del anillo (r = 58)
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var CATS = {
    food: { color: '#c8f560', icon: '<path d="M4 11h16a8 8 0 0 1-16 0Z"/><path d="M9 4v3.5M12 3v4.5M15 4v3.5"/>' },
    transport: { color: '#5ad1ff', icon: '<rect x="4" y="4.5" width="16" height="12.5" rx="3"/><path d="M4 11h16M8 20v-3M16 20v-3"/><circle cx="8.5" cy="14" r=".6"/><circle cx="15.5" cy="14" r=".6"/>' },
    leisure: { color: '#ff8fb1', icon: '<rect x="3" y="7" width="18" height="11" rx="4"/><path d="M8 10.5v4M6 12.5h4M15.5 11.6h.01M17.6 13.6h.01"/>' },
    shopping: { color: '#ffb454', icon: '<path d="M5.5 8h13l1 12h-15l1-12Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>' },
    health: { color: '#7cf0c4', icon: '<path d="M12 20s-7-4.3-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.7-7 10-7 10Z"/><path d="M12 9v4M10 11h4"/>' },
    other: { color: '#c9b8ff', icon: '<circle cx="6" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="18" cy="12" r="1.3" fill="currentColor" stroke="none"/>' }
  };
  var CAT_KEYS = Object.keys(CATS);

  var I18N = {
    es: {
      title: 'Pulso — Tus gastos del día',
      desc: 'Pulso: anota tus gastos del día en dos toques y mira cuánto llevas frente a tu presupuesto diario. Sin cuentas, sin servidores.',
      tagline: 'Tus gastos del día, de un vistazo.',
      reset: 'Reiniciar', resetConfirm: '¿Seguro? Toca otra vez', back: 'Portafolio',
      today: 'Hoy', used: 'usado',
      amountLabel: 'Monto del gasto', catLabel: 'Categoría', noteLabel: 'Nota',
      notePh: 'Nota (opcional): ej. colmado, metro…', add: 'Anotar gasto',
      'cat.food': 'Comida', 'cat.transport': 'Transporte', 'cat.leisure': 'Ocio', 'cat.shopping': 'Compras', 'cat.health': 'Salud', 'cat.other': 'Otros',
      'status.ok': 'Vas bien', 'status.warn': 'Cuidado', 'status.over': 'Te pasaste',
      'rem.ok': 'Te quedan {amt} hoy', 'rem.over': 'Te pasaste por {amt}',
      chartTitle: 'Últimos 7 días', legendBudget: 'Presupuesto',
      statAvg: 'Media diaria', statTop: 'Día más caro', statCount: 'Gastos hoy',
      listTitle: 'Movimientos de hoy',
      emptyT: 'Sin gastos hoy.', emptyS: 'Anota el primero arriba o carga unos datos de ejemplo para ver cómo funciona.', sample: 'Cargar datos de ejemplo',
      catsTitle: 'Por categoría · 7 días', breakEmpty: 'Aún no hay gastos esta semana.',
      footNote: 'Tus datos se guardan solo en este navegador. Sin cuentas, sin servidores.',
      'toast.added': 'Gasto anotado', 'toast.deleted': 'Gasto eliminado', 'toast.reset': 'Listo, empezaste de cero', 'toast.sample': 'Datos de ejemplo cargados', 'toast.invalid': 'Escribe un monto mayor que 0',
      del: 'Eliminar gasto',
      'day.today': 'Hoy', 'day.yesterday': 'Ayer', 'day.ago': 'Hace {n} días',
      'n.breakfast': 'Desayuno', 'n.lunch': 'Almuerzo', 'n.dinner': 'Cena', 'n.coffee': 'Café y charla', 'n.metro': 'Metro', 'n.taxi': 'Taxi', 'n.groceries': 'Supermercado', 'n.shoes': 'Zapatos', 'n.pharmacy': 'Farmacia', 'n.gift': 'Regalo', 'n.market': 'Mercado', 'n.cinema': 'Cine', 'n.snack': 'Colmado', 'n.game': 'Videojuego', 'n.hardware': 'Ferretería'
    },
    en: {
      title: 'Pulso — Your daily spending',
      desc: 'Pulso: log your daily expenses in two taps and see how you are doing against your daily budget. No accounts, no servers.',
      tagline: 'Your daily spending at a glance.',
      reset: 'Reset', resetConfirm: 'Sure? Tap again', back: 'Portfolio',
      today: 'Today', used: 'used',
      amountLabel: 'Expense amount', catLabel: 'Category', noteLabel: 'Note',
      notePh: 'Note (optional): e.g. groceries, metro…', add: 'Add expense',
      'cat.food': 'Food', 'cat.transport': 'Transport', 'cat.leisure': 'Leisure', 'cat.shopping': 'Shopping', 'cat.health': 'Health', 'cat.other': 'Other',
      'status.ok': 'On track', 'status.warn': 'Careful', 'status.over': 'Over budget',
      'rem.ok': '{amt} left today', 'rem.over': 'Over budget by {amt}',
      chartTitle: 'Last 7 days', legendBudget: 'Budget',
      statAvg: 'Daily average', statTop: 'Priciest day', statCount: 'Expenses today',
      listTitle: "Today's expenses",
      emptyT: 'No expenses today.', emptyS: 'Add your first one above or load some sample data to see how it works.', sample: 'Load sample data',
      catsTitle: 'By category · 7 days', breakEmpty: 'No expenses yet this week.',
      footNote: 'Your data is stored only in this browser. No accounts, no servers.',
      'toast.added': 'Expense added', 'toast.deleted': 'Expense removed', 'toast.reset': 'Done, starting fresh', 'toast.sample': 'Sample data loaded', 'toast.invalid': 'Enter an amount greater than 0',
      del: 'Delete expense',
      'day.today': 'Today', 'day.yesterday': 'Yesterday', 'day.ago': '{n} days ago',
      'n.breakfast': 'Breakfast', 'n.lunch': 'Lunch', 'n.dinner': 'Dinner', 'n.coffee': 'Coffee & chat', 'n.metro': 'Metro', 'n.taxi': 'Taxi', 'n.groceries': 'Groceries', 'n.shoes': 'Shoes', 'n.pharmacy': 'Pharmacy', 'n.gift': 'Gift', 'n.market': 'Market', 'n.cinema': 'Cinema', 'n.snack': 'Corner store', 'n.game': 'Video game', 'n.hardware': 'Hardware store'
    }
  };

  var lang = 'es';
  try { lang = localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'es'; } catch (e) {}

  function T(key) {
    var d = I18N[lang] || I18N.es;
    return Object.prototype.hasOwnProperty.call(d, key) ? d[key] : key;
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function dayKey(ts) { var d = new Date(ts); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function startOfDay(ts) { var d = new Date(ts); d.setHours(0, 0, 0, 0); return d.getTime(); }

  /* ---------- Datos ---------- */
  var state = { tx: [] };
  var selectedCat = 'food';
  var shown = 0;

  function sampleTx() {
    var out = [];
    var base = new Date(); base.setSeconds(0, 0);
    function mk(daysAgo, h, m, cat, amount, nk) {
      var d = new Date(base); d.setDate(base.getDate() - daysAgo); d.setHours(h, m, 0, 0);
      out.push({ id: 's' + daysAgo + h + m, cat: cat, amount: amount, note: '', nk: nk, ts: d.getTime() });
    }
    mk(0, 7, 40, 'transport', 60, 'n.metro');
    mk(0, 8, 15, 'food', 250, 'n.breakfast');
    mk(0, 13, 25, 'food', 420, 'n.lunch');
    mk(0, 16, 40, 'leisure', 180, 'n.coffee');
    mk(1, 9, 10, 'food', 300, 'n.snack');
    mk(1, 12, 30, 'shopping', 620, 'n.groceries');
    mk(1, 19, 5, 'leisure', 400, 'n.cinema');
    mk(2, 8, 0, 'transport', 120, 'n.taxi');
    mk(2, 13, 0, 'food', 380, 'n.lunch');
    mk(2, 18, 0, 'health', 280, 'n.pharmacy');
    mk(3, 8, 0, 'food', 220, 'n.breakfast');
    mk(3, 12, 45, 'shopping', 980, 'n.shoes');
    mk(3, 17, 0, 'food', 450, 'n.dinner');
    mk(4, 13, 0, 'food', 340, 'n.lunch');
    mk(4, 15, 0, 'leisure', 200, 'n.game');
    mk(5, 8, 30, 'transport', 60, 'n.metro');
    mk(5, 13, 30, 'food', 520, 'n.lunch');
    mk(5, 20, 0, 'other', 600, 'n.gift');
    mk(6, 10, 0, 'food', 290, 'n.market');
    mk(6, 12, 0, 'shopping', 350, 'n.hardware');
    mk(6, 18, 30, 'food', 350, 'n.dinner');
    return out;
  }

  function load() {
    try {
      var raw = localStorage.getItem(STORE);
      if (raw) {
        var s = JSON.parse(raw);
        if (s && Object.prototype.toString.call(s.tx) === '[object Array]') {
          s.tx.forEach(function (t) {
            t.amount = +t.amount;
            t.ts = +t.ts;
          });
          s.tx = s.tx.filter(function (t) { return t && t.id && isFinite(t.amount) && t.amount > 0 && isFinite(t.ts) && CATS[t.cat]; });
          state.tx = s.tx;
          return;
        }
      }
    } catch (e) {}
    state.tx = sampleTx();
    save();
  }
  function save() {
    try { localStorage.setItem(STORE, JSON.stringify({ v: 1, tx: state.tx })); } catch (e) {}
  }

  /* ---------- Formato ---------- */
  function fmt(n, noCur) {
    var hasDec = Math.abs(n % 1) > 0.004;
    var s = Number(n).toLocaleString('en-US', { minimumFractionDigits: hasDec ? 2 : 0, maximumFractionDigits: hasDec ? 2 : 0 });
    return (noCur ? '' : 'RD$ ') + s;
  }
  function timeStr(ts) {
    return new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'es-DO', { hour: '2-digit', minute: '2-digit', hour12: lang === 'en' }).format(new Date(ts));
  }
  function weekdayShort(ts) {
    var s = new Intl.DateTimeFormat(lang, { weekday: 'short' }).format(new Date(ts)).replace(/[.,\s]/g, '');
    return s.charAt(0).toUpperCase() + s.slice(1, 3).toLowerCase();
  }
  function todayDateStr() {
    var s = new Intl.DateTimeFormat(lang, { weekday: 'short', day: 'numeric', month: 'short' }).format(new Date()).replace(/\./g, '').replace(',', '');
    return s.charAt(0).toUpperCase() + s.slice(1);
  }
  function icon(cat) {
    var c = CATS[cat] || CATS.other;
    return '<svg viewBox="0 0 24 24" aria-hidden="true">' + c.icon + '</svg>';
  }

  /* ---------- Agregados ---------- */
  function compute() {
    var now = new Date();
    var todayStart = startOfDay(now.getTime());
    var todayEnd = todayStart + 86400000;
    var days = [];
    var byDay = {};
    for (var i = 6; i >= 0; i--) {
      var d = new Date(todayStart);
      d.setDate(d.getDate() - i);
      var item = { ts: d.getTime(), total: 0 };
      days.push(item);
      byDay[dayKey(d.getTime())] = item;
    }
    var todayTx = [], weekTotal = 0, weekMax = 0, catTotals = {};
    state.tx.forEach(function (tx) {
      var day = byDay[dayKey(tx.ts)];
      if (day) {
        day.total += tx.amount;
        weekTotal += tx.amount;
        catTotals[tx.cat] = (catTotals[tx.cat] || 0) + tx.amount;
      }
      if (tx.ts >= todayStart && tx.ts < todayEnd) todayTx.push(tx);
    });
    days.forEach(function (d) { if (d.total > weekMax) weekMax = d.total; });
    todayTx.sort(function (a, b) { return b.ts - a.ts; });
    var todayTotal = 0;
    todayTx.forEach(function (t) { todayTotal += t.amount; });
    return { days: days, todayTx: todayTx, todayTotal: todayTotal, weekTotal: weekTotal, weekMax: weekMax, catTotals: catTotals };
  }

  /* ---------- Referencias ---------- */
  var $ = function (id) { return document.getElementById(id); };
  var totalEl = $('todayTotal'), ringEl = $('ring'), ringFg = $('ringFg'), ringPct = $('ringPct');
  var statusEl = $('budgetStatus'), statusTxt = $('budgetStatusTxt'), remainingEl = $('remaining');
  var budgetAmtEl = $('budgetAmt'), legendBudgetAmt = $('legendBudgetAmt');
  var barsEl = $('bars'), budgetLine = $('budgetLine');
  var statAvg = $('statAvg'), statTop = $('statTop'), statCount = $('statCount');
  var txList = $('txList'), emptyState = $('emptyState'), todayCount = $('todayCount');
  var catBreak = $('catBreak'), weekTotalEl = $('weekTotal'), todayDate = $('todayDate');
  var amountInput = $('amount'), noteInput = $('note'), amountRow = $('amountRow'), addForm = $('addForm'), catsEl = $('cats');
  var toastEl = $('toast'), resetBtn = $('resetBtn'), resetLabel = $('resetLabel'), sampleBtn = $('sampleBtn');

  ringFg.style.strokeDasharray = C.toFixed(2);

  /* ---------- Toast ---------- */
  var toastTimer = null;
  function toast(msg, kind) {
    toastEl.textContent = msg;
    toastEl.dataset.kind = kind || 'ok';
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2300);
  }

  /* ---------- Total animado ---------- */
  function tweenTotal(to, animate) {
    var from = shown;
    shown = to;
    totalEl.textContent = fmt(to, true);
    if (!animate || reduce || from === to) return;
    var t0 = performance.now(), dur = 650;
    requestAnimationFrame(function step(now) {
      var p = Math.min(1, (now - t0) / dur);
      var e = 1 - Math.pow(1 - p, 3);
      totalEl.textContent = fmt(Math.round(from + (to - from) * e), true);
      if (p < 1) requestAnimationFrame(step); else totalEl.textContent = fmt(to, true);
    });
  }

  /* ---------- Pintar ---------- */
  function refresh(animate) {
    var agg = compute();

    todayDate.textContent = todayDateStr();
    tweenTotal(agg.todayTotal, animate);

    var ratio = agg.todayTotal / BUDGET;
    var st = ratio >= 1 ? 'over' : ratio >= 0.75 ? 'warn' : 'ok';
    ringEl.dataset.state = st;
    statusEl.dataset.state = st;
    ringFg.style.strokeDashoffset = String(C * (1 - Math.min(ratio, 1)));
    ringPct.textContent = Math.round(ratio * 100) + '%';
    statusTxt.textContent = T('status.' + st);
    var diff = Math.abs(BUDGET - agg.todayTotal);
    remainingEl.innerHTML = (ratio > 1 ? T('rem.over') : T('rem.ok')).replace('{amt}', '<b>' + esc(fmt(diff)) + '</b>');

    // Barras de 7 días (alto de pista = 178 - 6 - 18 = 154px)
    var max = Math.max(agg.weekMax, BUDGET, 1);
    var html = '';
    agg.days.forEach(function (d, i) {
      var isToday = i === 6;
      var h = d.total > 0 ? Math.max(4, (d.total / max) * 100) : 0;
      var cls = 'bar' + (isToday ? ' is-today' : '') + (d.total > BUDGET ? ' is-over' : '');
      html += '<div class="' + cls + '" style="--h:' + h.toFixed(1) + '%">'
        + '<div class="bar-track"><span class="bar-val">' + esc(fmt(d.total)) + '</span>'
        + '<div class="bar-fill" style="animation-delay:' + (i * 40) + 'ms"></div></div>'
        + '<span class="bar-lab">' + esc(isToday ? T('day.today') : weekdayShort(d.ts)) + '</span></div>';
    });
    barsEl.innerHTML = html;
    budgetLine.style.bottom = (24 + (BUDGET / max) * 154).toFixed(1) + 'px';

    // Mini estadísticas
    statAvg.textContent = fmt(Math.round(agg.weekTotal / 7));
    var topIdx = -1, topVal = 0;
    agg.days.forEach(function (d, i) { if (d.total > topVal) { topVal = d.total; topIdx = i; } });
    statTop.textContent = topVal > 0 ? fmt(topVal) : '—';
    statCount.textContent = String(agg.todayTx.length);
    todayCount.textContent = String(agg.todayTx.length);

    // Por categoría
    var keys = CAT_KEYS.filter(function (k) { return agg.catTotals[k] > 0; }).sort(function (a, b) { return agg.catTotals[b] - agg.catTotals[a]; });
    if (!keys.length) {
      catBreak.innerHTML = '<li class="brk-empty">' + esc(T('breakEmpty')) + '</li>';
    } else {
      var maxCat = agg.catTotals[keys[0]] || 1;
      catBreak.innerHTML = keys.map(function (k) {
        var w = (agg.catTotals[k] / maxCat) * 100;
        return '<li class="brk" style="--c:' + CATS[k].color + '">'
          + '<span class="brk-ic">' + icon(k) + '</span>'
          + '<span class="brk-name">' + esc(T('cat.' + k)) + '</span>'
          + '<span class="brk-amt">' + esc(fmt(agg.catTotals[k])) + '</span>'
          + '<span class="brk-bar"><i style="--w:' + w.toFixed(1) + '%"></i></span></li>';
      }).join('');
    }
    weekTotalEl.textContent = fmt(agg.weekTotal);
  }

  function txLi(tx, animate) {
    var cat = CATS[tx.cat] ? tx.cat : 'other';
    var catName = T('cat.' + cat);
    var title = tx.nk ? T(tx.nk) : (tx.note ? tx.note : catName);
    var sub = title !== catName ? catName + ' · ' + timeStr(tx.ts) : timeStr(tx.ts);
    var li = document.createElement('li');
    li.className = 'tx' + (animate ? ' enter' : '');
    li.dataset.id = tx.id;
    li.style.setProperty('--c', CATS[cat].color);
    li.innerHTML = '<span class="tx-ic">' + icon(cat) + '</span>'
      + '<span class="tx-body"><b></b><small></small></span>'
      + '<span class="tx-amt">− ' + esc(fmt(tx.amount)) + '</span>'
      + '<button type="button" class="tx-del" aria-label="' + esc(T('del')) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>';
    li.querySelector('b').textContent = title;
    li.querySelector('small').textContent = sub;
    return li;
  }

  function renderList() {
    var agg = compute();
    txList.innerHTML = '';
    agg.todayTx.forEach(function (tx) { txList.appendChild(txLi(tx, false)); });
    var has = agg.todayTx.length > 0;
    txList.hidden = !has;
    emptyState.hidden = has;
  }

  function renderAll(animate) {
    refresh(animate);
    renderList();
  }

  /* ---------- Categorías ---------- */
  function buildCats() {
    catsEl.innerHTML = CAT_KEYS.map(function (k) {
      return '<button type="button" class="cat" data-cat="' + k + '" aria-pressed="' + (k === selectedCat ? 'true' : 'false') + '" style="--c:' + CATS[k].color + '">'
        + icon(k) + '<span>' + esc(T('cat.' + k)) + '</span></button>';
    }).join('');
  }

  catsEl.addEventListener('click', function (e) {
    var btn = e.target.closest('.cat');
    if (!btn) return;
    selectedCat = btn.dataset.cat;
    catsEl.querySelectorAll('.cat').forEach(function (b) {
      b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
    });
  });

  /* ---------- Anotar gasto ---------- */
  var invalidTimer = null;
  function markInvalid() {
    amountRow.classList.remove('invalid');
    void amountRow.offsetWidth;
    amountRow.classList.add('invalid');
    clearTimeout(invalidTimer);
    invalidTimer = setTimeout(function () { amountRow.classList.remove('invalid'); }, 900);
    toast(T('toast.invalid'), 'err');
    amountInput.focus();
  }

  addForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var raw = String(amountInput.value || '').replace(',', '.').replace(/[^0-9.]/g, '');
    var amount = parseFloat(raw);
    if (!isFinite(amount) || amount <= 0) { markInvalid(); return; }
    amount = Math.min(999999, Math.round(amount * 100) / 100);

    var tx = {
      id: 't' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      cat: selectedCat,
      amount: amount,
      note: String(noteInput.value || '').trim().slice(0, 60),
      nk: '',
      ts: Date.now()
    };
    var wasEmpty = txList.hidden || !txList.children.length;
    state.tx.push(tx);
    save();
    amountInput.value = '';
    noteInput.value = '';
    amountRow.classList.remove('invalid');

    if (wasEmpty) {
      renderList();
      var only = txList.firstChild;
      if (only) only.classList.remove('enter');
      refresh(true);
    } else {
      var li = txLi(tx, true);
      txList.insertBefore(li, txList.firstChild);
      setTimeout(function () { li.classList.remove('enter'); }, 40);
      refresh(true);
    }
    toast(T('toast.added'));
  });

  amountInput.addEventListener('input', function () { amountRow.classList.remove('invalid'); });

  /* ---------- Eliminar ---------- */
  txList.addEventListener('click', function (e) {
    var btn = e.target.closest('.tx-del');
    if (!btn) return;
    var li = btn.closest('.tx');
    if (!li || li.classList.contains('leaving')) return;
    var id = li.dataset.id;
    li.classList.add('leaving');
    li.style.pointerEvents = 'none';
    setTimeout(function () {
      state.tx = state.tx.filter(function (t) { return t.id !== id; });
      save();
      li.remove();
      if (!txList.children.length) { txList.hidden = true; emptyState.hidden = false; }
      refresh(true);
      toast(T('toast.deleted'));
    }, 290);
  });

  /* ---------- Reiniciar (dos pasos) ---------- */
  var armed = false, armTimer = null;
  function disarm() {
    armed = false;
    clearTimeout(armTimer);
    resetBtn.classList.remove('confirm');
    resetLabel.textContent = T('reset');
  }
  resetBtn.addEventListener('click', function () {
    if (!armed) {
      armed = true;
      resetLabel.textContent = T('resetConfirm');
      resetBtn.classList.add('confirm');
      armTimer = setTimeout(disarm, 3200);
      return;
    }
    disarm();
    state.tx = [];
    save();
    renderAll(true);
    toast(T('toast.reset'));
  });

  sampleBtn.addEventListener('click', function () {
    state.tx = sampleTx();
    save();
    renderAll(true);
    toast(T('toast.sample'));
  });

  /* ---------- Idioma ---------- */
  var metaDesc = document.querySelector('meta[name="description"]');

  function applyLang(l, animate) {
    lang = l === 'en' ? 'en' : 'es';
    document.documentElement.lang = lang;
    document.title = T('title');
    if (metaDesc) metaDesc.setAttribute('content', T('desc'));

    document.querySelectorAll('[data-i]').forEach(function (el) {
      var k = el.dataset.i;
      if (Object.prototype.hasOwnProperty.call(I18N[lang], k)) el.textContent = T(k);
    });
    document.querySelectorAll('[data-i-aria]').forEach(function (el) { el.setAttribute('aria-label', T(el.dataset.iAria)); });
    document.querySelectorAll('[data-i-ph]').forEach(function (el) { el.setAttribute('placeholder', T(el.dataset.iPh)); });
    document.querySelectorAll('.lang button[data-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.lang === lang ? 'true' : 'false');
    });

    amountInput.setAttribute('aria-label', T('amountLabel'));
    noteInput.setAttribute('aria-label', T('noteLabel'));
    budgetAmtEl.textContent = fmt(BUDGET, true);
    legendBudgetAmt.textContent = fmt(BUDGET);
    if (!armed) resetLabel.textContent = T('reset');

    buildCats();
    renderAll(!!animate);
    if (!toastEl.classList.contains('show')) toastEl.textContent = '';
  }

  document.querySelectorAll('.lang button[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!b.dataset.lang || b.dataset.lang === lang) return;
      try { localStorage.setItem(LANG_KEY, b.dataset.lang); } catch (e) {}
      applyLang(b.dataset.lang, false);
    });
  });

  /* ---------- Arranque ---------- */
  load();
  applyLang(lang, true);
})();
