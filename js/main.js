/* Mikro Studio — interacciones, tema e idioma (sin dependencias) */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var DICT = window.AC_I18N || { es: {}, en: {} };
  var currentLang = root.lang === 'en' ? 'en' : 'es';

  function t(key) {
    var d = DICT[currentLang] || {};
    return Object.prototype.hasOwnProperty.call(d, key) ? d[key] : (DICT.es && DICT.es[key]) || key;
  }

  /* ------------------------------------------------------------------
     Tema (oscuro por defecto, recuerda la elección)
     ------------------------------------------------------------------ */
  var THEME_COLORS = { dark: '#08080d', light: '#f5f3fb' };
  var themeBtn = document.getElementById('themeToggle');
  var themeTimer = null;

  function applyTheme(theme, animate) {
    if (animate) {
      root.classList.add('theme-anim');
      clearTimeout(themeTimer);
      themeTimer = setTimeout(function () { root.classList.remove('theme-anim'); }, 450);
    }
    root.dataset.theme = theme;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', THEME_COLORS[theme] || THEME_COLORS.dark);
    if (themeBtn) themeBtn.setAttribute('aria-pressed', theme === 'light' ? 'true' : 'false');
    try { localStorage.setItem('ac-theme', theme); } catch (e) {}
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      applyTheme(root.dataset.theme === 'light' ? 'dark' : 'light', true);
    });
  }

  /* ------------------------------------------------------------------
     Idioma (ES / EN) — comparte la clave 'ac-lang' con las demos
     ------------------------------------------------------------------ */
  var meta = document.querySelector('meta[name="description"]');
  var ogTitle = document.querySelector('meta[property="og:title"]');
  var ogDesc = document.querySelector('meta[property="og:description"]');
  var page = (document.body && document.body.dataset.page) || 'home';

  function applyLang(lang, silent) {
    currentLang = lang === 'en' ? 'en' : 'es';
    var dict = DICT[currentLang] || {};
    root.lang = currentLang;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.dataset.i18n;
      if (Object.prototype.hasOwnProperty.call(dict, k)) el.textContent = dict[k];
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var k = el.dataset.i18nHtml;
      if (Object.prototype.hasOwnProperty.call(dict, k)) el.innerHTML = dict[k];
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var k = el.dataset.i18nAlt;
      if (Object.prototype.hasOwnProperty.call(dict, k)) el.setAttribute('alt', dict[k]);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var k = el.dataset.i18nAria;
      if (Object.prototype.hasOwnProperty.call(dict, k)) el.setAttribute('aria-label', dict[k]);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var k = el.dataset.i18nPlaceholder;
      if (Object.prototype.hasOwnProperty.call(dict, k)) el.setAttribute('placeholder', dict[k]);
    });

    document.querySelectorAll('.lang-switch button[data-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.lang === currentLang ? 'true' : 'false');
    });

    var titleKey = 'meta.' + page + '.title';
    var descKey = 'meta.' + page + '.desc';
    if (dict[titleKey]) {
      document.title = dict[titleKey];
      if (ogTitle) ogTitle.setAttribute('content', dict[titleKey]);
    }
    if (dict[descKey]) {
      if (meta) meta.setAttribute('content', dict[descKey]);
      if (ogDesc) ogDesc.setAttribute('content', dict[descKey]);
    }

    document.querySelectorAll('.field-err:not([data-i18n])').forEach(function (el) { el.textContent = t('contact.form.err'); });
    if (opDone) opDone.hidden = true;
    renderOpinions();
    if (menuOpen) setMenuLabel(true);
    if (!copyTimers.length) {
      document.querySelectorAll('[data-copy] [data-i18n]').forEach(function (sp) { sp.textContent = t('contact.email.copy'); });
    }

    startTypewriter();
    renderHeroPanel();

    if (!silent) {
      try { localStorage.setItem('ac-lang', currentLang); } catch (e) {}
      document.dispatchEvent(new CustomEvent('ac:lang', { detail: { lang: currentLang } }));
    }
  }

  document.querySelectorAll('.lang-switch button[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (b.dataset.lang && b.dataset.lang !== currentLang) applyLang(b.dataset.lang);
    });
  });

  window.addEventListener('storage', function (e) {
    if (e.key === 'ac-theme' && (e.newValue === 'light' || e.newValue === 'dark') && e.newValue !== root.dataset.theme) {
      applyTheme(e.newValue, true);
    }
    if (e.key === 'ac-lang' && (e.newValue === 'es' || e.newValue === 'en') && e.newValue !== currentLang) {
      applyLang(e.newValue);
    }
  });

  /* ------------------------------------------------------------------
     Máquina de escribir en el hero
     ------------------------------------------------------------------ */
  var roleEl = document.getElementById('roleText');
  var typeTimer = null;
  var typeToken = 0;

  function startTypewriter() {
    if (!roleEl) return;
    clearTimeout(typeTimer);
    var token = ++typeToken;
    var list = [];
    for (var i = 0; i < 4; i++) {
      var r = t('hero.role.' + i);
      if (r && r !== 'hero.role.' + i) list.push(r);
    }
    if (!list.length) return;
    if (reduceMotion) { roleEl.textContent = list[0]; return; }

    var idx = 0, chars = 0, deleting = false;
    roleEl.textContent = '';
    var tick = function () {
      if (token !== typeToken) return;
      var word = list[idx % list.length];
      if (!deleting) {
        chars++;
        roleEl.textContent = word.slice(0, chars);
        if (chars >= word.length) { deleting = true; typeTimer = setTimeout(tick, 1700); return; }
        typeTimer = setTimeout(tick, 58 + Math.random() * 46);
      } else {
        chars--;
        roleEl.textContent = word.slice(0, chars);
        if (chars <= 0) { deleting = false; idx++; typeTimer = setTimeout(tick, 280); return; }
        typeTimer = setTimeout(tick, 26);
      }
    };
    typeTimer = setTimeout(tick, 650);
  }

  /* ------------------------------------------------------------------
     Menú móvil
     ------------------------------------------------------------------ */
  var menuBtn = document.getElementById('menuBtn');
  var mobileMenu = document.getElementById('mobileMenu');
  var menuOpen = false;

  function setMenuLabel(open) {
    if (menuBtn) menuBtn.setAttribute('aria-label', open ? t('menu.close') : t('menu.label'));
  }
  function setMenu(open) {
    menuOpen = open;
    if (menuBtn) menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (mobileMenu) mobileMenu.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (mobileMenu) mobileMenu.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    setMenuLabel(open);
  }
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', function () { setMenu(!menuOpen); });
    mobileMenu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menuOpen) { setMenu(false); menuBtn.focus(); }
    });
    window.addEventListener('resize', function () {
      if (menuOpen && window.innerWidth > 920) setMenu(false);
    });
  }

  /* ------------------------------------------------------------------
     Header con fondo al hacer scroll + barra de progreso
     ------------------------------------------------------------------ */
  var header = document.getElementById('siteHeader');
  var progress = document.getElementById('scrollProgress');
  var scrollTicking = false;

  function onScroll() {
    scrollTicking = false;
    var y = window.scrollY || window.pageYOffset || 0;
    if (header) header.classList.toggle('is-scrolled', y > 12);
    if (progress) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      progress.style.transform = 'scaleX(' + p.toFixed(4) + ')';
    }
  }
  window.addEventListener('scroll', function () {
    if (!scrollTicking) { scrollTicking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------
     Revelado al hacer scroll + contadores
     ------------------------------------------------------------------ */
  function animateCount(el) {
    if (el.dataset.counted === '1') return;
    el.dataset.counted = '1';
    var target = parseFloat(el.dataset.count);
    if (isNaN(target)) return;
    if (reduceMotion) { el.textContent = String(Math.round(target)); return; }
    var dur = 1250;
    var t0 = performance.now();
    var step = function (now) {
      var p = Math.min(1, (now - t0) / dur);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(target * e));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  var revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        el.classList.add('in');
        el.querySelectorAll('[data-count]').forEach(animateCount);
        revealIO.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach(function (el) { revealIO.observe(el); });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add('in');
      el.querySelectorAll('[data-count]').forEach(animateCount);
    });
  }

  /* ------------------------------------------------------------------
     Scrollspy: enlace activo en la navegación
     ------------------------------------------------------------------ */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-links a[href^="#"]'));
  var spySections = navLinks.map(function (a) { return document.querySelector(a.getAttribute('href')); }).filter(Boolean);
  if (spySections.length && 'IntersectionObserver' in window) {
    var spyIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = '#' + entry.target.id;
        navLinks.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === id); });
      });
    }, { rootMargin: '-42% 0px -52% 0px', threshold: 0 });
    spySections.forEach(function (s) { spyIO.observe(s); });
  }

  /* ------------------------------------------------------------------
     Hero: inclinación 3D del icono (suave, una escritura por frame)
     ------------------------------------------------------------------ */
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var tiltEls = document.querySelectorAll('[data-tilt]');
  if (!reduceMotion && finePointer) {
    tiltEls.forEach(function (zone) {
      var inner = zone.querySelector('.art-tilt') || zone;
      var rect = null, nx = 0, ny = 0, raf = 0;
      function applyTilt() {
        raf = 0;
        inner.style.transform = 'perspective(900px) rotateX(' + (-ny * 10).toFixed(2) + 'deg) rotateY(' + (nx * 12).toFixed(2) + 'deg)';
      }
      zone.addEventListener('pointerenter', function () {
        rect = zone.getBoundingClientRect();
        inner.style.transition = 'transform .18s linear';
      });
      zone.addEventListener('pointermove', function (e) {
        if (!rect) rect = zone.getBoundingClientRect();
        nx = (e.clientX - rect.left) / rect.width - 0.5;
        ny = (e.clientY - rect.top) / rect.height - 0.5;
        if (!raf) raf = requestAnimationFrame(applyTilt);
      }, { passive: true });
      zone.addEventListener('pointerleave', function () {
        if (raf) { cancelAnimationFrame(raf); raf = 0; }
        rect = null;
        inner.style.transition = 'transform .6s cubic-bezier(.22,1,.36,1)';
        inner.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------------------
     Brillo que sigue al cursor en las tarjetas (solo transform)
     ------------------------------------------------------------------ */
  var glowCards = document.querySelectorAll('.project, .skill, .contact-card, .composer, .wall, .decision');
  if (!reduceMotion && finePointer) {
    glowCards.forEach(function (card) {
      var rect = null, gx = 0, gy = 0, raf = 0;
      function applyGlow() {
        raf = 0;
        card.style.setProperty('--gx', gx.toFixed(0) + 'px');
        card.style.setProperty('--gy', gy.toFixed(0) + 'px');
      }
      card.addEventListener('pointerenter', function () { rect = card.getBoundingClientRect(); });
      card.addEventListener('pointermove', function (e) {
        if (!rect) rect = card.getBoundingClientRect();
        gx = e.clientX - rect.left;
        gy = e.clientY - rect.top;
        if (!raf) raf = requestAnimationFrame(applyGlow);
      }, { passive: true });
      card.addEventListener('pointerleave', function () { rect = null; });
    });
  }

  /* ------------------------------------------------------------------
     Pestañas en órbita del hero: panel con datos y enlace directo
     ------------------------------------------------------------------ */
  var heroArt = document.querySelector('.hero-art');
  var heroPanel = document.getElementById('heroPanel');
  var heroChips = Array.prototype.slice.call(document.querySelectorAll('.orbit .chip[data-tab]'));
  var heroPanelClose = document.getElementById('heroPanelClose');
  var heroPanelCta = document.getElementById('heroPanelCta');
  var heroTabs = {
    vanni: { key: 'hero.tab.vanni', href: 'proyectos/vanni-check.html' },
    proj: { key: 'hero.tab.proj', href: '#proyectos' },
    world: { key: 'hero.tab.world', href: '#contacto' }
  };
  var heroTabOpen = null;

  function activeHeroChip() {
    return heroChips.filter(function (c) { return c.getAttribute('aria-expanded') === 'true'; })[0] || null;
  }

  function renderHeroPanel() {
    if (!heroPanel || !heroTabOpen || !heroTabs[heroTabOpen]) return;
    var tab = heroTabs[heroTabOpen];
    var k = document.getElementById('heroPanelKicker');
    var ti = document.getElementById('heroPanelTitle');
    var de = document.getElementById('heroPanelDesc');
    var ct = document.getElementById('heroPanelCtaT');
    if (k) k.textContent = t(tab.key + '.k');
    if (ti) ti.textContent = t(tab.key + '.t');
    if (de) de.textContent = t(tab.key + '.d');
    if (ct) ct.textContent = t(tab.key + '.c');
    if (heroPanelCta) heroPanelCta.setAttribute('href', tab.href);
  }

  function closeHeroTab(refocus) {
    var active = refocus ? activeHeroChip() : null;
    heroTabOpen = null;
    heroChips.forEach(function (c) {
      c.setAttribute('aria-expanded', 'false');
      c.classList.remove('is-active');
    });
    if (heroPanel) {
      heroPanel.classList.remove('is-open');
      heroPanel.setAttribute('aria-hidden', 'true');
    }
    if (heroArt) heroArt.classList.remove('is-open');
    if (active) active.focus();
  }

  function setHeroTab(id) {
    if (!heroPanel || !heroArt) return;
    if (heroTabOpen === id) { closeHeroTab(true); return; }
    heroTabOpen = id;
    heroChips.forEach(function (c) {
      var on = c.dataset.tab === id;
      c.setAttribute('aria-expanded', on ? 'true' : 'false');
      c.classList.toggle('is-active', on);
    });
    heroArt.classList.add('is-open');
    renderHeroPanel();
    heroPanel.classList.add('is-open');
    heroPanel.setAttribute('aria-hidden', 'false');
  }

  if (heroArt && heroPanel) {
    heroChips.forEach(function (btn) {
      btn.addEventListener('click', function () { setHeroTab(btn.dataset.tab); });
    });
    if (heroPanelClose) {
      heroPanelClose.addEventListener('click', function () { closeHeroTab(true); });
    }
    if (heroPanelCta) {
      heroPanelCta.addEventListener('click', function () { closeHeroTab(false); });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && heroTabOpen) closeHeroTab(true);
    });
    document.addEventListener('pointerdown', function (e) {
      if (heroTabOpen && !heroArt.contains(e.target)) closeHeroTab(false);
    });
  }

  /* ------------------------------------------------------------------
     Fondo dinámico: columnas de código que bajan despacio
     ------------------------------------------------------------------ */
  (function initCodeRain() {
    var canvas = document.getElementById('bgCanvas');
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext('2d');
    var LINES = [
      'const idea = "pequeña";',
      'function build() { return ship(); }',
      'if (ready) { go(); }',
      'npm run dev',
      'git commit -m "ui"',
      'export default App;',
      'let focus = true;',
      'await solve(problem);',
      '// small things, done right',
      'display: grid;',
      'try { again(); } catch (e) {}',
      'while (alive) { learn(); }',
      '<section class="hero">',
      'querySelector(".card")',
      'return <View />;',
      'padding: 1rem 1.25rem;',
      '0x4D696B726F',
      'for (let i = 0; i < n; i++)',
      'async function main() {',
      'console.log("ok");',
      'addEventListener("click", fn);',
      'border-radius: 999px;'
    ];
    var PALETTE_DARK = ['167,139,250', '125,211,252', '110,231,183'];
    var PALETTE_LIGHT = ['109,40,217', '2,132,199', '5,150,105'];
    var FONT = '500 12px "JetBrains Mono", ui-monospace, Consolas, monospace';
    var LINE_H = 24;
    var w = 0, h = 0, cols = [], raf = 0, last = 0;

    function makeCol(mobile) {
      var n = 1 + Math.floor(Math.random() * 3);
      var lines = [];
      for (var k = 0; k < n; k++) lines.push(LINES[Math.floor(Math.random() * LINES.length)]);
      var gap = (mobile ? 170 : 130) + Math.random() * 140;
      return {
        x: 0,
        blockH: n * LINE_H + gap,
        offset: Math.random() * (n * LINE_H + gap),
        speed: (mobile ? 7 : 11) + Math.random() * 14,
        alpha: 0.07 + Math.random() * 0.08,
        color: Math.floor(Math.random() * 3),
        lines: lines
      };
    }

    function buildColumns() {
      var mobile = w < 700;
      var step = mobile ? 200 : 152;
      var n = Math.max(2, Math.floor(w / step));
      var pad = w / (n + 1);
      cols = [];
      for (var i = 0; i < n; i++) {
        var c = makeCol(mobile);
        c.x = Math.round(pad * (i + 1) + (Math.random() - 0.5) * pad * 0.55);
        cols.push(c);
      }
    }

    function paint() {
      var palette = root.dataset.theme === 'light' ? PALETTE_LIGHT : PALETTE_DARK;
      ctx.clearRect(0, 0, w, h);
      ctx.font = FONT;
      ctx.textBaseline = 'top';
      for (var i = 0; i < cols.length; i++) {
        var c = cols[i];
        var edge = Math.min(1, (Math.min(c.x, w - c.x) + 60) / 240);
        var a = (c.alpha * (0.5 + 0.5 * edge)).toFixed(3);
        ctx.fillStyle = 'rgba(' + palette[c.color] + ',' + a + ')';
        for (var by = (c.offset % c.blockH) - c.blockH; by < h + LINE_H; by += c.blockH) {
          for (var k = 0; k < c.lines.length; k++) {
            ctx.fillText(c.lines[k], c.x, by + k * LINE_H);
          }
        }
      }
    }

    function frame(now) {
      if (raf === 0) return;
      var dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      for (var i = 0; i < cols.length; i++) {
        cols[i].offset = (cols[i].offset + cols[i].speed * dt) % cols[i].blockH;
      }
      paint();
      raf = requestAnimationFrame(frame);
    }

    function start() {
      if (raf || reduceMotion || document.hidden || !cols.length) return;
      last = 0;
      raf = requestAnimationFrame(frame);
    }

    function stop() {
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
    }

    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildColumns();
      paint();
    }

    var resizeRaf = 0;
    window.addEventListener('resize', function () {
      if (resizeRaf) return;
      resizeRaf = requestAnimationFrame(function () { resizeRaf = 0; resize(); });
    }, { passive: true });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop(); else start();
    });

    resize();
    if (reduceMotion) stop(); else start();
  })();

  /* ------------------------------------------------------------------
     Copiar correo
     ------------------------------------------------------------------ */
  var copyTimers = [];

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () { return fallbackCopy(text); });
    }
    return Promise.resolve(fallbackCopy(text));
  }
  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    ta.remove();
    return ok;
  }

  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    var label = btn.querySelector('[data-i18n]');
    btn.addEventListener('click', function () {
      copyText(btn.dataset.copy || '').then(function (ok) {
        if (!ok || !label) return;
        label.textContent = t('contact.email.copied');
        btn.classList.add('is-copied');
        var timer = setTimeout(function () {
          btn.classList.remove('is-copied');
          copyTimers = copyTimers.filter(function (x) { return x !== timer; });
          if (!copyTimers.length) label.textContent = t('contact.email.copy');
        }, 1800);
        copyTimers.push(timer);
      });
    });
  });

  /* ------------------------------------------------------------------
     Composer: arma el mensaje y abre WhatsApp o el correo
     ------------------------------------------------------------------ */
  var form = document.getElementById('composerForm');
  if (form) {
    var nameInput = document.getElementById('cName');
    var msgInput = document.getElementById('cMsg');
    var fieldMsg = document.getElementById('fieldMsg');

    var clearError = function () {
      if (fieldMsg) fieldMsg.classList.remove('invalid');
      var err = fieldMsg && fieldMsg.querySelector('.field-err');
      if (err) err.remove();
    };
    if (msgInput) msgInput.addEventListener('input', clearError);

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var channel = 'wa';
      if (e.submitter && e.submitter.dataset && e.submitter.dataset.channel) channel = e.submitter.dataset.channel;
      var name = (nameInput && nameInput.value || '').trim();
      var msg = (msgInput && msgInput.value || '').trim();

      if (!msg) {
        if (fieldMsg) {
          fieldMsg.classList.add('invalid');
          var err = fieldMsg.querySelector('.field-err');
          if (!err) {
            err = document.createElement('small');
            err.className = 'field-err';
            fieldMsg.appendChild(err);
          }
          err.textContent = t('contact.form.err');
          // reinicia la animación de sacudida
          var field = fieldMsg;
          field.style.animation = 'none';
          void field.offsetWidth;
          field.style.animation = '';
        }
        if (msgInput) msgInput.focus();
        return;
      }

      var greeting = t('contact.form.greeting');
      var body = msg + (name ? '\n\n— ' + name : '');
      if (channel === 'mail') {
        var subject = (t('contact.form.subject') + (name ? ' — ' + name : '')).slice(0, 120);
        window.location.href = 'mailto:astronom.ycasd@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      } else {
        var text = greeting + '\n' + body;
        window.open('https://wa.me/18498768714?text=' + encodeURIComponent(text), '_blank', 'noopener');
      }
    });
  }

  /* ------------------------------------------------------------------
     Opiniones: muro (publicadas + pendientes locales) y formulario
     ------------------------------------------------------------------ */
  var OP_KEY = 'ac-opinions';
  var OP_PUBLISHED = (window.AC_OPINIONS && Array.isArray(window.AC_OPINIONS.published)) ? window.AC_OPINIONS.published : [];
  var opList = document.getElementById('opList');
  var opEmpty = document.getElementById('opEmpty');
  var opCount = document.getElementById('opCount');
  var opDone = document.getElementById('opDone');
  var opDoneText = document.getElementById('opDoneText');
  var opLocal = loadLocalOpinions();

  function loadLocalOpinions() {
    try {
      var raw = JSON.parse(localStorage.getItem(OP_KEY) || '[]');
      return Array.isArray(raw) ? raw : [];
    } catch (e) { return []; }
  }
  function saveLocalOpinions() {
    try { localStorage.setItem(OP_KEY, JSON.stringify(opLocal.slice(0, 30))); } catch (e) {}
  }
  function opKey(o) {
    return String(o.name || '').trim().toLowerCase() + '|' + String(o.text || '').trim().toLowerCase();
  }
  function normOp(o, local) {
    var rating = Math.round(Number(o.rating));
    if (!(rating >= 1 && rating <= 5)) rating = 5;
    var ts = Number(o.ts);
    if (!ts) ts = Date.parse(String(o.date || '') + 'T12:00:00') || 0;
    return {
      id: String(o.id || ''),
      name: String(o.name || '').trim().slice(0, 60),
      role: String(o.role || '').trim().slice(0, 60),
      rating: rating,
      text: String(o.text || '').trim().slice(0, 480),
      ts: ts,
      local: !!local
    };
  }

  function opCard(o) {
    var li = document.createElement('li');
    li.className = 'op-card' + (o.local ? ' is-pending' : '');

    var av = document.createElement('span');
    av.className = 'op-av';
    av.setAttribute('aria-hidden', 'true');
    av.textContent = o.name.split(/\s+/).slice(0, 2).map(function (w) { return w.charAt(0); }).join('').toUpperCase() || '?';
    var hue = 0;
    for (var i = 0; i < o.name.length; i++) hue = (hue * 31 + o.name.charCodeAt(i)) % 360;
    av.style.setProperty('--h', String(hue));

    var body = document.createElement('div');
    body.className = 'op-body';

    var head = document.createElement('div');
    head.className = 'op-head';
    var who = document.createElement('div');
    who.className = 'op-who';
    var nm = document.createElement('b');
    nm.textContent = o.name;
    who.appendChild(nm);
    if (o.role) {
      var rl = document.createElement('small');
      rl.textContent = o.role;
      who.appendChild(rl);
    }
    head.appendChild(who);
    if (o.local) {
      var badge = document.createElement('span');
      badge.className = 'op-badge';
      badge.textContent = t('op.pending');
      badge.title = t('op.pending.tip');
      head.appendChild(badge);
    }
    body.appendChild(head);

    var metaRow = document.createElement('div');
    metaRow.className = 'op-meta';
    var stars = document.createElement('span');
    stars.className = 'op-stars';
    stars.setAttribute('aria-hidden', 'true');
    stars.textContent = '★★★★★'.slice(0, o.rating) + '☆☆☆☆☆'.slice(0, 5 - o.rating);
    metaRow.appendChild(stars);
    var sr = document.createElement('span');
    sr.className = 'sr-only';
    sr.textContent = t('op.ratingValue').replace('{r}', o.rating);
    metaRow.appendChild(sr);
    var date = document.createElement('time');
    date.className = 'op-date';
    if (o.ts) {
      var d = new Date(o.ts);
      date.dateTime = d.toISOString().slice(0, 10);
      date.textContent = d.toLocaleDateString(currentLang === 'en' ? 'en-US' : 'es-DO', { month: 'short', year: 'numeric' });
    }
    metaRow.appendChild(date);
    body.appendChild(metaRow);

    var txt = document.createElement('p');
    txt.className = 'op-text';
    txt.textContent = o.text;
    body.appendChild(txt);

    li.appendChild(av);
    li.appendChild(body);

    if (o.local) {
      var del = document.createElement('button');
      del.type = 'button';
      del.className = 'op-del';
      del.setAttribute('aria-label', t('op.remove'));
      del.title = t('op.remove');
      del.innerHTML = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
      del.addEventListener('click', function () {
        opLocal = opLocal.filter(function (x) { return String(x.id) !== o.id; });
        saveLocalOpinions();
        renderOpinions();
      });
      li.appendChild(del);
    }
    return li;
  }

  function renderOpinions() {
    if (!opList) return;
    var items = [];
    var seen = {};
    OP_PUBLISHED.forEach(function (o) {
      var n = normOp(o, false);
      if (!n.name || !n.text || seen[opKey(n)]) return;
      seen[opKey(n)] = true;
      items.push(n);
    });
    opLocal.forEach(function (o) {
      var n = normOp(o, true);
      if (!n.name || !n.text || seen[opKey(n)]) return;
      seen[opKey(n)] = true;
      items.push(n);
    });
    items.sort(function (a, b) { return b.ts - a.ts; });

    opList.textContent = '';
    items.forEach(function (o) { opList.appendChild(opCard(o)); });

    if (opEmpty) opEmpty.hidden = items.length > 0;
    if (opCount) {
      var key = items.length === 0 ? 'op.count.zero' : (items.length === 1 ? 'op.count.one' : 'op.count.many');
      opCount.textContent = t(key).replace('{n}', items.length);
    }
  }

  var opForm = document.getElementById('opForm');
  if (opForm) {
    var opName = document.getElementById('opName');
    var opRole = document.getElementById('opRole');
    var opText = document.getElementById('opText');
    var opFieldName = document.getElementById('opFieldName');
    var opFieldText = document.getElementById('opFieldText');

    var clearOpErr = function (field) {
      if (!field) return;
      field.classList.remove('invalid');
      var err = field.querySelector('.field-err');
      if (err) err.remove();
    };
    var setOpErr = function (field, key) {
      if (!field) return;
      field.classList.add('invalid');
      var err = field.querySelector('.field-err');
      if (!err) {
        err = document.createElement('small');
        err.className = 'field-err';
        field.appendChild(err);
      }
      err.dataset.i18n = key;
      err.textContent = t(key);
      field.style.animation = 'none';
      void field.offsetWidth;
      field.style.animation = '';
    };
    if (opName) opName.addEventListener('input', function () { clearOpErr(opFieldName); });
    if (opText) opText.addEventListener('input', function () { clearOpErr(opFieldText); });

    opForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var channel = 'wa';
      if (e.submitter && e.submitter.dataset && e.submitter.dataset.channel) channel = e.submitter.dataset.channel;
      var name = (opName && opName.value || '').trim().slice(0, 60);
      var role = (opRole && opRole.value || '').trim().slice(0, 60);
      var text = (opText && opText.value || '').trim().slice(0, 480);
      var checked = opForm.querySelector('input[name="rating"]:checked');
      var rating = checked ? parseInt(checked.value, 10) : 5;
      if (!(rating >= 1 && rating <= 5)) rating = 5;

      var bad = false;
      if (!name) { setOpErr(opFieldName, 'op.err.name'); bad = true; }
      if (text.length < 10) { setOpErr(opFieldText, 'op.err.text'); bad = true; }
      if (bad) {
        var firstBad = opForm.querySelector('.field.invalid input, .field.invalid textarea');
        if (firstBad) firstBad.focus();
        return;
      }

      var entry = {
        id: 'o' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
        name: name, role: role, rating: rating, text: text,
        ts: Date.now(), lang: currentLang
      };
      opLocal.unshift(entry);
      opLocal = opLocal.slice(0, 30);
      saveLocalOpinions();
      renderOpinions();

      var starsLine = '★'.repeat(rating) + '☆'.repeat(5 - rating) + ' (' + t('op.ratingValue').replace('{r}', rating) + ')';
      var lines = [t('op.wa.greeting'), '', starsLine, t('op.msg.name') + ': ' + name];
      if (role) lines.push(t('op.msg.role') + ': ' + role);
      lines.push(t('op.msg.text') + ': ' + text);
      var body = lines.join('\n');

      if (channel === 'mail') {
        var subject = (t('op.mail.subject') + ' — ' + name).slice(0, 120);
        window.location.href = 'mailto:astronom.ycasd@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      } else {
        window.open('https://wa.me/18498768714?text=' + encodeURIComponent(body), '_blank', 'noopener');
      }

      opForm.reset();
      if (opDoneText) opDoneText.textContent = t(channel === 'mail' ? 'op.ok.mail' : 'op.ok.wa').replace('{name}', entry.name);
      if (opDone) opDone.hidden = false;
    });
  }

  /* ------------------------------------------------------------------
     Arranque
     ------------------------------------------------------------------ */
  applyTheme(root.dataset.theme === 'light' ? 'light' : 'dark', false);
  applyLang(currentLang, true);
})();
