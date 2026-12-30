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
     Tema (claro por defecto, recuerda la elección)
     ------------------------------------------------------------------ */
  var THEME_COLORS = { dark: '#0a0a0b', light: '#f4f4f2' };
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
    if (meta) meta.setAttribute('content', THEME_COLORS[theme] || THEME_COLORS.light);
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
    renderCerts();
    if (certCurrent) fillCertModal();
    if (smCurrent) fillSmModal();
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
      if (menuOpen && window.innerWidth > 1040) setMenu(false);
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
     Puntero fino para los efectos de tarjetas
     ------------------------------------------------------------------ */
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ------------------------------------------------------------------
     Brillo que sigue al cursor en las tarjetas (solo transform)
     ------------------------------------------------------------------ */
  var glowCards = document.querySelectorAll('.project, .skill, .contact-card, .composer, .wall, .decision, .cert-card');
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
     Fondo dinámico: lluvia de código iluminada (sin aurora)
     Las columnas bajan despacio con sintaxis coloreada y cada token
     brilla con el color de su rol; cada columna proyecta un halo de luz
     sobre el fondo para dar vida a la página.
     ------------------------------------------------------------------ */
  (function initCodeRain() {
    var canvas = document.getElementById('bgCanvas');
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext('2d');
    var LINES = [
      'const idea = "clara";',
      'function build() { return ship(); }',
      'if (ready) { go(); }',
      'npm run dev',
      'git commit -m "ui"',
      'export default App;',
      'let focus = true;',
      'await solve(problem);',
      '// details, done right',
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

    /* Paletas de sintaxis por tema: rol -> 'r,g,b' */
    var CODE = {
      dark: {
        keyword: '196,181,253',
        fn: '125,211,252',
        string: '134,239,172',
        number: '252,211,77',
        tag: '249,168,212',
        attr: '103,232,249',
        type: '94,234,212',
        comment: '139,147,160',
        plain: '232,232,238',
        punct: '168,168,178'
      },
      light: {
        keyword: '109,40,217',
        fn: '3,105,161',
        string: '21,128,61',
        number: '180,83,9',
        tag: '190,24,93',
        attr: '14,116,144',
        type: '15,118,110',
        comment: '139,152,168',
        plain: '52,52,60',
        punct: '113,113,122'
      }
    };
    /* Halos de luz por columna (mismos tonos de código en ambos temas) */
    var HUES = [
      { dark: '167,139,250', light: '124,58,237' },
      { dark: '56,189,248', light: '2,132,199' },
      { dark: '52,211,153', light: '5,150,105' },
      { dark: '251,191,36', light: '217,119,6' },
      { dark: '244,114,182', light: '219,39,119' },
      { dark: '94,234,212', light: '13,148,136' }
    ];
    var KEYWORDS = {
      const: 1, let: 1, var: 1, function: 1, return: 1, if: 1, else: 1, for: 1, while: 1,
      try: 1, catch: 1, await: 1, async: 1, export: 1, default: 1, new: 1, true: 1, false: 1, class: 1
    };
    var SHELL = { npm: 1, git: 1 };
    var FONT = '500 12px "JetBrains Mono", ui-monospace, Consolas, monospace';
    var LINE_H = 24;
    var PAD = 26; /* margen del sprite para que quepa el brillo */

    var w = 0, h = 0, dpr = 1, cols = [], raf = 0, last = 0, clock = 0;
    var sprites = { dark: null, light: null };
    var blobs = {};
    var meas = document.createElement('canvas').getContext('2d');

    function tokenize(line) {
      var out = [];
      var i = 0, n = line.length, first = true, afterColon = false;
      while (i < n) {
        var rest = line.slice(i);
        var m;
        if ((m = /^\s+/.exec(rest))) { out.push({ text: m[0], role: 'punct' }); i += m[0].length; continue; }
        if ((m = /^\/\/.*/.exec(rest))) { out.push({ text: m[0], role: 'comment' }); i += m[0].length; continue; }
        if ((m = /^"(?:[^"\\]|\\.)*"|^'(?:[^'\\]|\\.)*'/.exec(rest))) { out.push({ text: m[0], role: 'string' }); i += m[0].length; continue; }
        if ((m = /^<\/?[A-Za-z][\w-]*/.exec(rest))) { out.push({ text: m[0], role: 'tag' }); i += m[0].length; first = false; continue; }
        if ((m = /^\/?>/.exec(rest))) { out.push({ text: m[0], role: 'tag' }); i += m[0].length; first = false; continue; }
        if ((m = /^[a-z]+(?:-[a-z]+)+(?=\s*:)/.exec(rest))) { out.push({ text: m[0], role: 'attr' }); i += m[0].length; first = false; continue; }
        if ((m = /^(?:0x[0-9A-Fa-f]+|\d+(?:\.\d+)?(?:px|rem|em|s|%)?)/.exec(rest))) { out.push({ text: m[0], role: 'number' }); i += m[0].length; first = false; continue; }
        if ((m = /^[A-Za-z_$][\w$]*/.exec(rest))) {
          var word = m[0];
          var next = rest.charAt(word.length);
          var role;
          if (first && SHELL[word]) role = 'fn';
          else if (KEYWORDS[word]) role = 'keyword';
          else if (afterColon) role = 'number';
          else if (next === '(') role = 'fn';
          else if (next === ':' || next === '=') role = 'attr';
          else if (/^[A-Z]/.test(word)) role = 'type';
          else role = 'plain';
          out.push({ text: word, role: role });
          i += word.length;
          first = false;
          continue;
        }
        var ch = rest.charAt(0);
        if (ch === ':') afterColon = true;
        else if (ch === ';' || ch === '{' || ch === '}') afterColon = false;
        out.push({ text: ch, role: 'punct' });
        i += 1;
        first = false;
      }
      return out;
    }

    var tokenLines = LINES.map(tokenize);

    function buildSprites(theme) {
      var pal = CODE[theme];
      var glow = theme === 'light' ? 6 : 10;
      meas.font = FONT;
      return tokenLines.map(function (tks) {
        var tw = 0;
        tks.forEach(function (tk) { tw += meas.measureText(tk.text).width; });
        var sw = Math.ceil(tw + PAD * 2), sh = LINE_H + PAD * 2;
        var c = document.createElement('canvas');
        c.width = Math.round(sw * dpr);
        c.height = Math.round(sh * dpr);
        var g = c.getContext('2d');
        g.setTransform(dpr, 0, 0, dpr, 0, 0);
        g.font = FONT;
        g.textBaseline = 'top';
        var x = PAD;
        tks.forEach(function (tk) {
          var rgb = pal[tk.role] || pal.plain;
          var tw2 = meas.measureText(tk.text).width;
          if (/\S/.test(tk.text)) {
            g.shadowColor = 'rgba(' + rgb + ',' + (tk.role === 'comment' ? 0.35 : 0.9) + ')';
            g.shadowBlur = tk.role === 'comment' ? glow * 0.5 : glow;
            g.fillStyle = 'rgb(' + rgb + ')';
            g.fillText(tk.text, x, PAD);
          }
          x += tw2;
        });
        return { c: c, w: sw, h: sh };
      });
    }

    function blobSprite(theme, hueIdx) {
      var key = theme + hueIdx;
      if (blobs[key]) return blobs[key];
      var size = 128;
      var c = document.createElement('canvas');
      c.width = size; c.height = size;
      var g = c.getContext('2d');
      var rgb = HUES[hueIdx][theme];
      var grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
      grad.addColorStop(0, 'rgba(' + rgb + ',0.6)');
      grad.addColorStop(0.45, 'rgba(' + rgb + ',0.24)');
      grad.addColorStop(1, 'rgba(' + rgb + ',0)');
      g.fillStyle = grad;
      g.fillRect(0, 0, size, size);
      blobs[key] = c;
      return c;
    }

    var LINE_W = null, bag = [];
    function lineWidths() {
      if (LINE_W) return LINE_W;
      meas.font = FONT;
      LINE_W = LINES.map(function (l) { return meas.measureText(l).width; });
      return LINE_W;
    }
    /* Bolsa barajada: cada línea sale una vez antes de repetirse */
    function nextLine(maxW) {
      if (!bag.length) {
        bag = LINES.map(function (_, i) { return i; });
        for (var i = bag.length - 1; i > 0; i--) {
          var j = Math.floor(Math.random() * (i + 1));
          var tmp = bag[i]; bag[i] = bag[j]; bag[j] = tmp;
        }
      }
      var wds = lineWidths();
      for (var k = bag.length - 1; k >= 0; k--) {
        if (wds[bag[k]] <= maxW) return bag.splice(k, 1)[0];
      }
      return bag.pop();
    }

    function makeCol(mobile, maxW) {
      var n = 1 + Math.floor(Math.random() * 3);
      var lines = [];
      for (var k = 0; k < n; k++) lines.push(nextLine(maxW));
      var gap = (mobile ? 170 : 130) + Math.random() * 140;
      return {
        x: 0,
        blockH: n * LINE_H + gap,
        offset: Math.random() * (n * LINE_H + gap),
        speed: (mobile ? 7 : 11) + Math.random() * 14,
        alpha: 0.36 + Math.random() * 0.16,
        light: 0.55 + Math.random() * 0.45,
        hue: Math.floor(Math.random() * HUES.length),
        phase: Math.random() * Math.PI * 2,
        lines: lines
      };
    }

    function buildColumns() {
      var mobile = w < 700;
      var step = mobile ? 200 : 186;
      var n = Math.max(2, Math.floor(w / step));
      var pad = w / (n + 1);
      var xs = [];
      var i;
      for (i = 0; i < n; i++) xs.push(Math.round(pad * (i + 1) + (Math.random() - 0.5) * pad * 0.36));
      bag = [];
      cols = [];
      for (i = 0; i < n; i++) {
        /* cada columna elige líneas que quepan antes de la siguiente columna */
        var nextX = i < n - 1 ? xs[i + 1] : w;
        var c = makeCol(mobile, nextX - xs[i] - 8);
        c.x = xs[i];
        cols.push(c);
      }
    }

    function paint() {
      var theme = root.dataset.theme === 'light' ? 'light' : 'dark';
      if (!w || !h) return;
      var sp = sprites[theme] || (sprites[theme] = buildSprites(theme));
      var mobile = w < 700;
      var bw = mobile ? 270 : Math.min(420, Math.max(300, w * 0.26));
      ctx.clearRect(0, 0, w, h);
      var i, k, c, by, edge, pulse, blob;
      /* 1) halos de luz por columna */
      ctx.globalCompositeOperation = theme === 'dark' ? 'lighter' : 'source-over';
      for (i = 0; i < cols.length; i++) {
        c = cols[i];
        edge = Math.min(1, (Math.min(c.x, w - c.x) + 60) / 240);
        pulse = 0.8 + 0.2 * Math.sin(clock * 0.7 + c.phase);
        blob = blobSprite(theme, c.hue);
        var bh = c.lines.length * LINE_H + 180;
        ctx.globalAlpha = (theme === 'dark' ? 0.2 : 0.24) * edge * c.light * pulse;
        for (by = (c.offset % c.blockH) - c.blockH; by < h + LINE_H; by += c.blockH) {
          ctx.drawImage(blob, c.x - bw / 2, by - 40, bw, bh);
        }
      }
      /* 2) código con brillo */
      ctx.globalCompositeOperation = 'source-over';
      for (i = 0; i < cols.length; i++) {
        c = cols[i];
        edge = Math.min(1, (Math.min(c.x, w - c.x) + 60) / 240);
        pulse = 0.88 + 0.12 * Math.sin(clock * 0.9 + c.phase);
        var base = c.alpha * (0.55 + 0.45 * edge) * pulse;
        for (by = (c.offset % c.blockH) - c.blockH; by < h + LINE_H; by += c.blockH) {
          for (k = 0; k < c.lines.length; k++) {
            var s = sp[c.lines[k]];
            ctx.globalAlpha = Math.min(1, base * (k === 0 ? 1.12 : 0.92));
            ctx.drawImage(s.c, c.x - PAD, by + k * LINE_H - PAD, s.w, s.h);
          }
        }
      }
      ctx.globalAlpha = 1;
    }

    function frame(now) {
      if (raf === 0) return;
      var dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      clock = now / 1000;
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
      var nd = Math.min(window.devicePixelRatio || 1, 1.5);
      if (nd !== dpr) { dpr = nd; sprites = { dark: null, light: null }; }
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
    /* Al cambiar de tema (o al cargar la fuente real) se repinta con su paleta */
    if (window.MutationObserver) {
      new MutationObserver(function () { paint(); }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    }
    if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
      document.fonts.ready.then(function () {
        sprites = { dark: null, light: null };
        LINE_W = null;
        paint();
      });
    }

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
     Composer: arma el mensaje y abre el correo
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
      var name = (nameInput && nameInput.value || '').trim().slice(0, 60);
      var msg = (msgInput && msgInput.value || '').trim().slice(0, 1200);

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

      var channel = (e.submitter && e.submitter.dataset && e.submitter.dataset.channel) || 'mail';
      var greeting = name
        ? t('contact.form.greeting').replace('{name}', name)
        : t('contact.form.greetingAnon');
      var body = greeting + '\n\n' + msg;
      if (channel === 'wa') {
        window.open('https://wa.me/18094576247?text=' + encodeURIComponent(body), '_blank', 'noopener,noreferrer');
        return;
      }
      var subject = (t('contact.form.subject') + (name ? ' — ' + name : '')).slice(0, 120);
      window.location.href = 'mailto:mikrostudio.dev@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
  }

  /* ------------------------------------------------------------------
     Opiniones: tablón público (Supabase, solo fetch) + panel del dueño
     ------------------------------------------------------------------ */
  var SB_CFG = window.AC_SUPABASE || {};
  var SB_URL_RAW = String(SB_CFG.url || '').trim().replace(/\/+$/, '');
  var SB_URL = /^https:\/\/[a-z0-9.-]+\.supabase\.co$/i.test(SB_URL_RAW) ? SB_URL_RAW : '';
  var SB_KEY = typeof SB_CFG.anonKey === 'string' && SB_CFG.anonKey.length > 20 && SB_CFG.anonKey.indexOf('TU-') !== 0 ? SB_CFG.anonKey : '';
  var SB_OK = !!(SB_URL && SB_KEY);
  var OP_SESSION_KEY = 'ac-op-admin';
  var OP_LIMIT = 60;
  var OP_NOTE_TIMEOUT = 5000;

  var opList = document.getElementById('opList');
  var opWall = opList ? opList.closest('.wall') : null;
  var opGrid = opList ? opList.closest('.opinions-grid') : null;
  var opCount = document.getElementById('opCount');
  var opDone = document.getElementById('opDone');
  var opDoneText = document.getElementById('opDoneText');
  var opEmpty = document.getElementById('opEmpty');
  var opNote = document.getElementById('opNote');
  var opAdminForm = document.getElementById('opAdminForm');
  var opAdminErr = document.getElementById('opAdminErr');
  var opAdminEmail = document.getElementById('opAdminEmail');
  var opAdminPass = document.getElementById('opAdminPass');
  var opAdminSubmit = document.getElementById('opAdminSubmit');
  var opAdminBar = document.getElementById('opAdminBar');
  var opAdminWho = document.getElementById('opAdminWho');
  var opLogout = document.getElementById('opLogoutBtn');
  var opOwnerOpen = document.getElementById('opOwnerOpen');
  var opAdminClose = document.getElementById('opAdminClose');

  var opItems = [];
  var opLoaded = false;
  var opLoading = null;
  var opRefreshing = null;
  var opNoteKind = '';
  var opNoteTimer = null;
  var opSession = loadOpSession();

  function loadOpSession() {
    try {
      var s = JSON.parse(sessionStorage.getItem(OP_SESSION_KEY) || 'null');
      if (s && s.token && (s.refresh || s.exp > Date.now() + 30000)) return s;
    } catch (e) {}
    return null;
  }
  function saveOpSession(s) {
    try {
      if (s) sessionStorage.setItem(OP_SESSION_KEY, JSON.stringify(s));
      else sessionStorage.removeItem(OP_SESSION_KEY);
    } catch (e) {}
  }
  function opIsAdmin() {
    return !!(opSession && opSession.token && opSession.exp > Date.now() + 30000);
  }
  function storeOpToken(j, email) {
    opSession = {
      token: String(j.access_token || ''),
      refresh: String(j.refresh_token || ''),
      exp: Date.now() + (Number(j.expires_in) || 3600) * 1000,
      email: String(email || (j.user && j.user.email) || '')
    };
    saveOpSession(opSession);
  }
  function endOpSession() {
    opSession = null;
    saveOpSession(null);
  }

  function sbRequest(path, opts) {
    opts = opts || {};
    var headers = { apikey: SB_KEY, Accept: 'application/json' };
    if (opts.body !== undefined) headers['Content-Type'] = 'application/json';
    if (opts.prefer) headers.Prefer = opts.prefer;
    headers.Authorization = 'Bearer ' + ((opts.auth && opSession && opSession.token) ? opSession.token : SB_KEY);
    return fetch(SB_URL + path, {
      method: opts.method || 'GET',
      headers: headers,
      body: opts.body !== undefined ? JSON.stringify(opts.body) : undefined,
      cache: 'no-store'
    }).then(function (res) {
      return res.text().then(function (txt) {
        var data = null;
        if (txt) {
          try { data = JSON.parse(txt); } catch (e) { data = txt; }
        }
        return { ok: res.ok, status: res.status, data: data };
      });
    });
  }

  function refreshOpSession() {
    if (!opSession || !opSession.refresh || !SB_OK) return Promise.resolve(false);
    if (opRefreshing) return opRefreshing;
    var email = opSession.email;
    opRefreshing = sbRequest('/auth/v1/token?grant_type=refresh_token', {
      method: 'POST',
      body: { refresh_token: opSession.refresh }
    }).then(function (r) {
      opRefreshing = null;
      if (r.ok && r.data && r.data.access_token) {
        storeOpToken(r.data, email);
        return true;
      }
      return false;
    }, function () {
      opRefreshing = null;
      return false;
    });
    return opRefreshing;
  }
  function ensureOpToken() {
    if (!opSession || !opSession.token || !SB_OK) return Promise.resolve(false);
    if (opSession.exp > Date.now() + 60000) return Promise.resolve(true);
    return refreshOpSession();
  }

  var OP_NOTE_KEYS = { load: 'op.load.err', expired: 'op.admin.expired', action: 'op.admin.err' };
  function applyOpNote() {
    if (!opNote) return;
    opNote.hidden = !opNoteKind;
    opNote.textContent = opNoteKind ? t(OP_NOTE_KEYS[opNoteKind] || opNoteKind) : '';
  }
  function setOpNote(kind) {
    opNoteKind = kind || '';
    clearTimeout(opNoteTimer);
    applyOpNote();
    if (opNoteKind) {
      opNoteTimer = setTimeout(function () {
        opNoteKind = '';
        applyOpNote();
        renderOpinions();
      }, OP_NOTE_TIMEOUT);
    }
  }

  function normOp(row) {
    var rating = Math.round(Number(row.rating));
    if (!(rating >= 1 && rating <= 5)) rating = 5;
    return {
      id: String(row.id || ''),
      name: String(row.name || '').trim().slice(0, 60),
      role: String(row.role || '').trim().slice(0, 60),
      rating: rating,
      text: String(row.text || '').trim().slice(0, 480),
      ts: Date.parse(row.created_at || '') || 0,
      hidden: !!row.hidden
    };
  }
  function sortOpItems() {
    opItems.sort(function (a, b) {
      return ((a.hidden ? 1 : 0) - (b.hidden ? 1 : 0)) || (b.ts - a.ts);
    });
  }

  var OP_ICO_EYE = '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>';
  var OP_ICO_EYE_OFF = '<path d="M4 4l16 16"/><path d="M10.6 6.1A9.6 9.6 0 0 1 12 6c6 0 9.5 6 9.5 6a16 16 0 0 1-2.7 3.4"/><path d="M6.4 7.6C4 9.3 2.5 12 2.5 12S6 18 12 18c1.2 0 2.3-.2 3.3-.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>';
  var OP_ICO_TRASH = '<path d="M4 7h16"/><path d="M9.5 7V4.5h5V7"/><path d="M6.5 7l.9 12.5h9.2L17.5 7"/><path d="M10 11v5M14 11v5"/>';

  function opCard(o) {
    var li = document.createElement('li');
    li.className = 'op-card' + (o.hidden ? ' is-hidden' : '');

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
    if (o.hidden) {
      var badge = document.createElement('span');
      badge.className = 'op-badge';
      badge.textContent = t('op.admin.hiddenBadge');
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

    if (opIsAdmin()) {
      var acts = document.createElement('div');
      acts.className = 'op-actions';

      var toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = 'op-pill';
      toggle.innerHTML = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">' + (o.hidden ? OP_ICO_EYE : OP_ICO_EYE_OFF) + '</svg><span></span>';
      toggle.querySelector('span').textContent = t(o.hidden ? 'op.admin.show' : 'op.admin.hide');
      toggle.addEventListener('click', function () {
        if (li.classList.contains('is-busy')) return;
        li.classList.add('is-busy');
        setOpinionHidden(o, !o.hidden).then(function (done) {
          if (!done) li.classList.remove('is-busy');
        });
      });
      acts.appendChild(toggle);

      var del = document.createElement('button');
      del.type = 'button';
      del.className = 'op-pill is-danger';
      del.innerHTML = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">' + OP_ICO_TRASH + '</svg><span></span>';
      del.querySelector('span').textContent = t('op.admin.del');
      del.addEventListener('click', function () {
        if (li.classList.contains('is-busy')) return;
        if (!window.confirm(t('op.admin.delConfirm'))) return;
        li.classList.add('is-busy');
        deleteOpinion(o).then(function (done) {
          if (!done) li.classList.remove('is-busy');
        });
      });
      acts.appendChild(del);

      body.appendChild(acts);
    }

    li.appendChild(av);
    li.appendChild(body);
    return li;
  }

  function renderOpinions() {
    if (!opList) return;
    var admin = opIsAdmin();
    var items = [];
    var pubItems = [];
    opItems.forEach(function (o) {
      if (!admin && o.hidden) return;
      items.push(o);
      if (!o.hidden) pubItems.push(o);
    });

    if (admin && opAdminForm) opAdminForm.hidden = true;
    if (opAdminBar) opAdminBar.hidden = !admin;
    if (opAdminWho) opAdminWho.textContent = admin ? (opSession.email || '') : '';
    if (opOwnerOpen) {
      opOwnerOpen.hidden = admin;
      if (admin) opOwnerOpen.setAttribute('aria-expanded', 'false');
    }

    var showWall = admin || pubItems.length > 0 || !!opNoteKind;
    if (opWall) opWall.hidden = !showWall;
    if (opGrid) opGrid.classList.toggle('is-solo', !showWall);

    opList.textContent = '';
    if (showWall) items.forEach(function (o) { opList.appendChild(opCard(o)); });
    if (opEmpty) opEmpty.hidden = !(admin && opLoaded && opItems.length === 0);

    if (opCount) {
      opCount.hidden = pubItems.length === 0;
      opCount.textContent = pubItems.length
        ? t(pubItems.length === 1 ? 'op.count.one' : 'op.count.many').replace('{n}', pubItems.length)
        : '';
    }
    applyOpNote();
  }

  function loadOpinions() {
    if (!opList) return Promise.resolve();
    if (opLoading) return opLoading;
    if (!SB_OK) {
      opLoaded = true;
      renderOpinions();
      return Promise.resolve();
    }
    opLoading = ensureOpToken().then(function (valid) {
      if (opSession && !valid) {
        endOpSession();
        setOpNote('expired');
      }
      return sbRequest('/rest/v1/opinions?select=id,name,role,rating,text,hidden,created_at&order=created_at.desc&limit=' + OP_LIMIT, { auth: true });
    }).then(function (r) {
      if (r.ok && Array.isArray(r.data)) {
        opItems = r.data.map(normOp).filter(function (o) { return o.id && o.name && o.text; });
        sortOpItems();
        opLoaded = true;
        if (opNoteKind === 'load') setOpNote('');
        renderOpinions();
      } else {
        setOpNote('load');
        renderOpinions();
      }
    }, function () {
      setOpNote('load');
      renderOpinions();
    }).then(function () {
      opLoading = null;
    });
    return opLoading;
  }

  function opAdminRequest(method, path, body) {
    if (!SB_OK) {
      setOpNote('action');
      renderOpinions();
      return Promise.resolve(false);
    }
    return ensureOpToken().then(function (valid) {
      if (!valid) {
        endOpSession();
        setOpNote('expired');
        renderOpinions();
        return false;
      }
      return sbRequest(path, { method: method, body: body, auth: true, prefer: 'return=minimal' }).then(function (r) {
        if (r.status === 401 || r.status === 403) {
          endOpSession();
          setOpNote('expired');
          renderOpinions();
          return false;
        }
        if (!r.ok) {
          setOpNote('action');
          renderOpinions();
          return false;
        }
        setOpNote('');
        return true;
      });
    }, function () {
      setOpNote('action');
      renderOpinions();
      return false;
    });
  }

  function setOpinionHidden(o, hidden) {
    return opAdminRequest('PATCH', '/rest/v1/opinions?id=eq.' + encodeURIComponent(o.id), { hidden: hidden }).then(function (ok) {
      if (!ok) return false;
      o.hidden = hidden;
      sortOpItems();
      renderOpinions();
      return true;
    });
  }
  function deleteOpinion(o) {
    return opAdminRequest('DELETE', '/rest/v1/opinions?id=eq.' + encodeURIComponent(o.id)).then(function (ok) {
      if (!ok) return false;
      opItems = opItems.filter(function (x) { return x.id !== o.id; });
      renderOpinions();
      return true;
    });
  }

  function setOpAdminErr(msg) {
    if (!opAdminErr) return;
    opAdminErr.hidden = !msg;
    opAdminErr.textContent = msg || '';
  }

  if (opAdminForm) {
    if (opAdminEmail) opAdminEmail.addEventListener('input', function () { setOpAdminErr(''); });
    if (opAdminPass) opAdminPass.addEventListener('input', function () { setOpAdminErr(''); });

    opAdminForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = (opAdminEmail && opAdminEmail.value || '').trim();
      var pass = (opAdminPass && opAdminPass.value) || '';
      if (!email || !pass) {
        setOpAdminErr(t('op.admin.empty'));
        (email ? opAdminPass : opAdminEmail).focus();
        return;
      }
      if (!SB_OK) {
        setOpAdminErr(t('op.admin.net'));
        return;
      }
      setOpAdminErr('');
      if (opAdminSubmit) opAdminSubmit.disabled = true;
      sbRequest('/auth/v1/token?grant_type=password', {
        method: 'POST',
        body: { email: email, password: pass }
      }).then(function (r) {
        if (opAdminSubmit) opAdminSubmit.disabled = false;
        if (r.ok && r.data && r.data.access_token) {
          storeOpToken(r.data, email);
          if (opAdminPass) opAdminPass.value = '';
          opAdminForm.hidden = true;
          opLoaded = false;
          loadOpinions();
          return;
        }
        var code = String((r.data && (r.data.error_code || r.data.error)) || '');
        var badCreds = r.status === 400 || r.status === 401 || /invalid|grant|credential|email_not_confirmed/i.test(code);
        setOpAdminErr(t(badCreds ? 'op.admin.bad' : 'op.admin.net'));
      }, function () {
        if (opAdminSubmit) opAdminSubmit.disabled = false;
        setOpAdminErr(t('op.admin.net'));
      });
    });
  }

  if (opLogout) {
    opLogout.addEventListener('click', function () {
      if (SB_OK && opSession && opSession.token) {
        sbRequest('/auth/v1/logout', { method: 'POST', auth: true }).then(function () {}, function () {});
      }
      endOpSession();
      setOpNote('');
      if (opOwnerOpen) opOwnerOpen.setAttribute('aria-expanded', 'false');
      renderOpinions();
      loadOpinions();
    });
  }

  if (opOwnerOpen && opAdminForm) {
    opOwnerOpen.addEventListener('click', function () {
      var willOpen = opAdminForm.hidden;
      opAdminForm.hidden = !willOpen;
      opOwnerOpen.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      setOpAdminErr('');
      renderOpinions();
      if (willOpen && opAdminEmail) {
        try { opAdminEmail.focus({ preventScroll: true }); } catch (e) { try { opAdminEmail.focus(); } catch (e2) {} }
        if (opAdminForm.scrollIntoView) {
          try { opAdminForm.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' }); } catch (e3) {}
        }
      }
    });
  }
  if (opAdminClose && opAdminForm) {
    opAdminClose.addEventListener('click', function () {
      opAdminForm.hidden = true;
      if (opOwnerOpen) {
        opOwnerOpen.setAttribute('aria-expanded', 'false');
        try { opOwnerOpen.focus({ preventScroll: true }); } catch (e) {}
      }
      setOpAdminErr('');
      renderOpinions();
    });
  }

  var opForm = document.getElementById('opForm');
  if (opForm) {
    var opName = document.getElementById('opName');
    var opRole = document.getElementById('opRole');
    var opText = document.getElementById('opText');
    var opSite = document.getElementById('opSite');
    var opSubmit = document.getElementById('opSubmit');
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
      if (opSite && opSite.value) return;
      var name = (opName && opName.value || '').trim().slice(0, 60);
      var role = (opRole && opRole.value || '').trim().slice(0, 60);
      var text = (opText && opText.value || '').trim().slice(0, 480);
      var checked = opForm.querySelector('input[name="rating"]:checked');
      var rating = checked ? parseInt(checked.value, 10) : 5;
      if (!(rating >= 1 && rating <= 5)) rating = 5;

      var bad = false;
      if (name.length < 2) { setOpErr(opFieldName, 'op.err.name'); bad = true; }
      if (text.length < 10) { setOpErr(opFieldText, 'op.err.text'); bad = true; }
      if (!bad && /(https?:\/\/|www\.)/i.test(name + ' ' + role + ' ' + text)) {
        setOpErr(opFieldText, 'op.err.link');
        bad = true;
      }
      if (bad) {
        var firstBad = opForm.querySelector('.field.invalid input, .field.invalid textarea');
        if (firstBad) firstBad.focus();
        return;
      }
      if (!SB_OK) {
        setOpErr(opFieldText, 'op.err.send');
        return;
      }

      if (opDone) opDone.hidden = true;
      if (opSubmit) opSubmit.disabled = true;
      sbRequest('/rest/v1/opinions', {
        method: 'POST',
        body: { name: name, role: role, rating: rating, text: text, lang: currentLang },
        prefer: 'return=minimal'
      }).then(function (r) {
        if (opSubmit) opSubmit.disabled = false;
        if (!r.ok) {
          setOpErr(opFieldText, (r.status === 400 || r.status === 403) ? 'op.err.link' : 'op.err.send');
          return;
        }
        opForm.reset();
        if (opDoneText) opDoneText.textContent = t('op.ok.pub').replace('{name}', name);
        if (opDone) opDone.hidden = false;
        loadOpinions();
      }, function () {
        if (opSubmit) opSubmit.disabled = false;
        setOpErr(opFieldText, 'op.err.send');
      });
    });
  }

  if (opList) loadOpinions();

  /* ------------------------------------------------------------------
     Certificados (datos en js/certificates.js)
     ------------------------------------------------------------------ */
  var CERT_RAW = (window.AC_CERTIFICATES && Array.isArray(window.AC_CERTIFICATES.items)) ? window.AC_CERTIFICATES.items : [];
  var certGrid = document.getElementById('certGrid');
  var certEmpty = document.getElementById('certEmpty');

  function safeUrl(u) {
    u = String(u || '').trim();
    if (!u) return '';
    if (/^https?:\/\//i.test(u)) return u;
    if (/^[a-z][a-z0-9+.-]*:/i.test(u) || u.indexOf('//') === 0) return '';
    return u;
  }

  function formatCertDate(ym) {
    var m = /^(\d{4})-(\d{1,2})$/.exec(String(ym || '').trim());
    if (!m) return String(ym || '');
    var d = new Date(Number(m[1]), Number(m[2]) - 1, 1);
    return d.toLocaleDateString(currentLang === 'en' ? 'en-US' : 'es-DO', { month: 'long', year: 'numeric' });
  }

  function certIcon() {
    var ic = document.createElement('span');
    ic.className = 'cert-ic';
    ic.setAttribute('aria-hidden', 'true');
    ic.innerHTML = '<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="9" r="5.5"/><path d="m8.5 13.5-1.5 7 5-2.8 5 2.8-1.5-7"/><path d="m10 9 1.4 1.4L14 7.8"/></svg>';
    return ic;
  }

  function certCard(c, idx) {
    var card = document.createElement('article');
    card.className = 'cert-card';

    var thumb = document.createElement('div');
    thumb.className = 'cert-thumb';
    var imgUrl = safeUrl(c.image);
    if (imgUrl) {
      var img = document.createElement('img');
      img.src = imgUrl;
      img.alt = c.title;
      img.loading = 'lazy';
      thumb.appendChild(img);
    } else {
      thumb.appendChild(certIcon());
    }
    card.appendChild(thumb);

    var body = document.createElement('div');
    body.className = 'cert-body';

    var issuer = document.createElement('span');
    issuer.className = 'cert-issuer';
    issuer.textContent = c.issuer;
    body.appendChild(issuer);

    var title = document.createElement('h3');
    title.className = 'cert-title';
    var openBtn = document.createElement('button');
    openBtn.type = 'button';
    openBtn.className = 'cert-open';
    openBtn.setAttribute('aria-haspopup', 'dialog');
    openBtn.setAttribute('aria-label', t('cert.openAria').replace('{t}', c.title));
    openBtn.textContent = c.title;
    openBtn.addEventListener('click', function () { openCert(c, idx, openBtn); });
    title.appendChild(openBtn);
    body.appendChild(title);

    var metaRow = document.createElement('div');
    metaRow.className = 'cert-meta';
    var date = document.createElement('span');
    date.textContent = formatCertDate(c.date);
    metaRow.appendChild(date);
    if (c.credentialId) {
      var cid = document.createElement('span');
      cid.className = 'cert-id';
      cid.textContent = t('cert.cred') + ': ' + c.credentialId;
      metaRow.appendChild(cid);
    }
    body.appendChild(metaRow);

    if (c.note || c.noteEn) {
      var note = document.createElement('p');
      note.className = 'cert-note';
      note.textContent = (currentLang === 'en' && c.noteEn) ? c.noteEn : (c.note || c.noteEn);
      body.appendChild(note);
    }

    var hint = document.createElement('span');
    hint.className = 'cert-link';
    hint.setAttribute('aria-hidden', 'true');
    hint.innerHTML = '<span></span><svg class="ico arrow-up" viewBox="0 0 24 24"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>';
    hint.querySelector('span').textContent = t('cert.view');
    body.appendChild(hint);

    card.appendChild(body);
    return card;
  }

  function renderCerts() {
    if (!certGrid) return;
    var items = CERT_RAW.filter(function (c) {
      return c && String(c.title || '').trim() && String(c.issuer || '').trim() && String(c.date || '').trim();
    });
    certGrid.textContent = '';
    var has = items.length > 0;
    certGrid.hidden = !has;
    if (certEmpty) certEmpty.hidden = has;
    if (!has) return;
    items.forEach(function (c, i) { certGrid.appendChild(certCard(c, i)); });
  }

  /* Visor de certificado: vista previa ampliada + descripción breve */
  var certModal = document.getElementById('certModal');
  var certModalClose = document.getElementById('certModalClose');
  var certModalPreview = document.getElementById('certModalPreview');
  var certModalIssuer = document.getElementById('certModalIssuer');
  var certModalTitle = document.getElementById('certModalTitle');
  var certModalDesc = document.getElementById('certModalDesc');
  var certModalDate = document.getElementById('certModalDate');
  var certModalCredRow = document.getElementById('certModalCredRow');
  var certModalCred = document.getElementById('certModalCred');
  var certModalNote = document.getElementById('certModalNote');
  var certModalLink = document.getElementById('certModalLink');
  var certCurrent = null;
  var certCurrentIdx = 0;
  var certTrigger = null;

  function certLang(c, es, en) {
    return (currentLang === 'en' && c[en]) ? c[en] : (c[es] || c[en] || '');
  }

  function fillCertModal() {
    if (!certCurrent || !certModal) return;
    var c = certCurrent;
    certModalIssuer.textContent = c.issuer;
    certModalTitle.textContent = c.title;
    certModalDesc.textContent = certLang(c, 'desc', 'descEn') || t('cert.descFallback').replace('{issuer}', c.issuer);
    certModalDate.textContent = formatCertDate(c.date);
    certModalCredRow.hidden = !c.credentialId;
    certModalCred.textContent = c.credentialId || '';
    var note = certLang(c, 'note', 'noteEn');
    certModalNote.hidden = !note;
    certModalNote.textContent = note;
    var url = safeUrl(c.url);
    certModalLink.hidden = !url;
    if (url) certModalLink.href = url; else certModalLink.removeAttribute('href');

    certModalPreview.textContent = '';
    var imgUrl = safeUrl(c.image);
    if (imgUrl) {
      var img = document.createElement('img');
      img.src = imgUrl;
      img.alt = c.title;
      certModalPreview.appendChild(img);
    } else {
      certModalPreview.appendChild(certIcon());
    }
  }

  function openCert(c, idx, trigger) {
    if (!certModal || !certModalPreview) return;
    certCurrent = c;
    certCurrentIdx = idx;
    certTrigger = trigger || null;
    fillCertModal();
    certModal.hidden = false;
    document.body.classList.add('cert-open');
    if (certModalClose) certModalClose.focus();
  }

  function closeCert(returnFocus) {
    if (!certModal || certModal.hidden) return;
    certModal.hidden = true;
    document.body.classList.remove('cert-open');
    certCurrent = null;
    var back = (certTrigger && certTrigger.isConnected) ? certTrigger : (certGrid ? certGrid.querySelectorAll('.cert-open')[certCurrentIdx] : null);
    if (returnFocus && back && typeof back.focus === 'function') back.focus();
    certTrigger = null;
  }

  if (certModal) {
    if (certModalClose) certModalClose.addEventListener('click', function () { closeCert(true); });
    certModal.querySelectorAll('[data-cert-close]').forEach(function (el) {
      el.addEventListener('click', function () { closeCert(true); });
    });
    document.addEventListener('keydown', function (e) {
      if (certModal.hidden) return;
      if (e.key === 'Escape') { e.preventDefault(); closeCert(true); return; }
      if (e.key === 'Tab') {
        var focusables = Array.prototype.filter.call(
          certModal.querySelectorAll('button, [href], [tabindex]:not([tabindex="-1"])'),
          function (el) { return !el.hidden && !el.closest('[hidden]'); }
        );
        if (!focusables.length) return;
        var first = focusables[0], last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  /* ------------------------------------------------------------------
     Social Media: visor ampliado de las piezas
     ------------------------------------------------------------------ */
  var smModal = document.getElementById('smModal');
  var smModalClose = document.getElementById('smModalClose');
  var smModalArt = document.getElementById('smModalArt');
  var smModalKick = document.getElementById('smModalKick');
  var smModalTitle = document.getElementById('smModalTitle');
  var smModalDesc = document.getElementById('smModalDesc');
  var smCurrent = null;
  var smTrigger = null;

  function fillSmModal() {
    if (!smCurrent) return;
    smModalKick.textContent = t(smCurrent.dataset.smKick || '');
    smModalTitle.textContent = t(smCurrent.dataset.smTitle || '');
    smModalDesc.textContent = t(smCurrent.dataset.smDesc || '');
  }

  function openSm(btn) {
    if (!smModal || !smModalArt) return;
    var art = btn.querySelector('.sm-art');
    if (!art) return;
    smCurrent = btn;
    smTrigger = btn;
    smModalArt.textContent = '';
    var clone = art.cloneNode(true);
    var zoom = clone.querySelector('.sm-zoom');
    if (zoom) zoom.remove();
    smModalArt.appendChild(clone);
    fillSmModal();
    smModal.hidden = false;
    document.body.classList.add('sm-open');
    if (smModalClose) smModalClose.focus();
  }

  function closeSm(returnFocus) {
    if (!smModal || smModal.hidden) return;
    smModal.hidden = true;
    document.body.classList.remove('sm-open');
    if (smModalArt) smModalArt.textContent = '';
    smCurrent = null;
    if (returnFocus && smTrigger && typeof smTrigger.focus === 'function') smTrigger.focus();
    smTrigger = null;
  }

  if (smModal) {
    document.querySelectorAll('.sm-piece[data-sm]').forEach(function (btn) {
      btn.setAttribute('aria-haspopup', 'dialog');
      btn.addEventListener('click', function () { openSm(btn); });
    });
    if (smModalClose) smModalClose.addEventListener('click', function () { closeSm(true); });
    smModal.querySelectorAll('[data-sm-close]').forEach(function (el) {
      el.addEventListener('click', function () { closeSm(true); });
    });
    document.addEventListener('keydown', function (e) {
      if (smModal.hidden) return;
      if (e.key === 'Escape') { e.preventDefault(); closeSm(true); return; }
      if (e.key === 'Tab') {
        var focusables = smModal.querySelectorAll('button, [href], [tabindex]:not([tabindex="-1"])');
        if (!focusables.length) return;
        var first = focusables[0], last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  /* ------------------------------------------------------------------
     Pantalla de carga: barra en marcha, espera a la carga real y se desvanece
     ------------------------------------------------------------------ */
  (function initPreloader() {
    var pre = document.getElementById('preloader');
    if (!pre) { root.classList.remove('is-loading'); return; }
    var num = document.getElementById('plNum');
    var bar = document.getElementById('plBar');
    var MIN = 480, MAX = 2600;
    /* La portada se toma su tiempo: la cortina dura ~3,5 s aunque el sitio ya esté listo */
    var TOTAL = document.body.dataset.page === 'home' ? 3500 : 0;
    var MIN_TIME = TOTAL || MIN;
    var t0 = performance.now();
    var done = false, raf = 0, value = 0;
    var loaded = document.readyState === 'complete';

    function paint(v) {
      value = v;
      if (bar) bar.style.transform = 'scaleX(' + (v / 100).toFixed(3) + ')';
      if (num) num.textContent = Math.round(v) + '%';
    }
    function reveal() {
      paint(100);
      pre.classList.add('is-done');
      root.classList.remove('is-loading');
      var removed = false;
      function end() {
        if (removed) return;
        removed = true;
        if (pre.parentNode) pre.parentNode.removeChild(pre);
      }
      pre.addEventListener('transitionend', end, { once: true });
      setTimeout(end, 800);
    }
    function finish() {
      if (done) return;
      done = true;
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      var wait = reduceMotion ? 0 : Math.max(0, MIN_TIME - (performance.now() - t0));
      if (reduceMotion || (!wait && value >= 99.5)) { reveal(); return; }
      if (!wait) wait = 320;
      var from = value, t1 = performance.now();
      (function climb() {
        var p = Math.min(1, (performance.now() - t1) / wait);
        paint(from + (100 - from) * (1 - Math.pow(1 - p, TOTAL ? 2.4 : 3)));
        if (p < 1) requestAnimationFrame(climb); else reveal();
      })();
    }
    function tick(now) {
      var el = now - t0;
      var cap = loaded ? 100 : Math.min(90, 90 * (1 - Math.pow(0.5, el / 800)));
      if (TOTAL) {
        var timed = 100 * (1 - Math.pow(1 - Math.min(1, el / TOTAL), 2.4));
        if (timed < cap) cap = timed;
        paint(Math.min(cap, value + (cap - value) * 0.16 + 0.35));
        if (loaded && el >= TOTAL && value >= 99.5) { finish(); return; }
        if (el >= TOTAL + 900) { loaded = true; finish(); return; }
      } else {
        paint(Math.min(cap, value + (cap - value) * 0.16 + 0.35));
        if (loaded && value >= 99.5) { finish(); return; }
        if (el >= MAX) { finish(); return; }
      }
      raf = requestAnimationFrame(tick);
    }
    function onLoad() {
      loaded = true;
      if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
        var fired = false;
        function go() { if (fired) return; fired = true; finish(); }
        document.fonts.ready.then(go);
        setTimeout(go, 600);
      } else {
        finish();
      }
    }
    if (loaded) onLoad(); else window.addEventListener('load', onLoad, { once: true });
    window.addEventListener('pageshow', function (e) { if (e.persisted) { loaded = true; finish(); } });
    raf = requestAnimationFrame(tick);
  })();

  /* ------------------------------------------------------------------
     Arranque
     ------------------------------------------------------------------ */
  applyTheme(root.dataset.theme === 'dark' ? 'dark' : 'light', false);
  applyLang(currentLang, true);
})();
