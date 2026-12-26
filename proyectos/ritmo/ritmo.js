/* Ritmo — temporizador de enfoque por bloques (localStorage + Web Audio, sin dependencias) */
(function () {
  'use strict';

  var STORE = 'ritmo.state.v1';
  var LANG_KEY = 'ac-lang';
  var DUR = { focus: 25 * 60, short: 5 * 60, long: 15 * 60 };
  var C = 2 * Math.PI * 146; // circunferencia del anillo (r = 146)
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var I18N = {
    es: {
      title: 'Ritmo — Tu enfoque, por bloques',
      desc: 'Ritmo: temporizador de enfoque con bloques de 25 minutos y pausas cortas. Sin cuentas, sin descargas.',
      tagline: 'Tu enfoque, por bloques.',
      sound: 'Aviso sonoro', back: 'Portafolio',
      stageLabel: 'Temporizador de enfoque', modeLabel: 'Modo',
      'mode.focus': 'Enfoque', 'mode.short': 'Pausa corta', 'mode.long': 'Pausa larga',
      resetLabel: 'Reiniciar bloque', skipLabel: 'Saltar al siguiente bloque',
      keySpace: 'Espacio', keyToggle: 'empezar / pausar', keyReset: 'reiniciar',
      intentLabel: '¿En qué te vas a enfocar?', intentPh: 'Ej. Repasar apuntes de Sistemas…',
      minLabel: 'min', minSub: 'de enfoque hoy',
      logTitle: 'Registro de hoy', clear: 'Borrar registro', clearConfirm: '¿Seguro? Toca otra vez',
      logEmpty: 'Aún no completas bloques hoy. El primero dura 25 minutos.',
      quote: 'Una cosa a la vez. El resto puede esperar 25 minutos.',
      footNote: 'Tu registro se guarda solo en este navegador. Sin cuentas, sin servidores.',
      cycle: 'Ciclo {n} de 4', breakWord: 'Descanso',
      start: 'Empezar', pause: 'Pausar', resume: 'Continuar',
      blocksOne: '1 bloque completado', blocksMany: '{n} bloques completados',
      noIntent: 'Sesión de enfoque', pausedTitle: '{t} en pausa — Ritmo',
      'day.today': 'Hoy',
      'toast.focusDone': '¡Bloque completado! Tómate una pausa.', 'toast.breakDone': 'Pausa terminada. ¿Otro bloque?',
      'toast.skipped': 'Bloque saltado.', 'toast.cleared': 'Registro de hoy borrado.',
      soundOn: 'Aviso sonoro activado', soundOff: 'Aviso sonoro desactivado',
      's.review': 'Repasar apuntes de Sistemas', 's.project': 'Avanzar el proyecto web'
    },
    en: {
      title: 'Ritmo — Your focus, in blocks',
      desc: 'Ritmo: focus timer with 25-minute blocks and short breaks. No accounts, no downloads.',
      tagline: 'Your focus, in blocks.',
      sound: 'Sound alert', back: 'Portfolio',
      stageLabel: 'Focus timer', modeLabel: 'Mode',
      'mode.focus': 'Focus', 'mode.short': 'Short break', 'mode.long': 'Long break',
      resetLabel: 'Reset block', skipLabel: 'Skip to next block',
      keySpace: 'Space', keyToggle: 'start / pause', keyReset: 'reset',
      intentLabel: 'What are you going to focus on?', intentPh: 'E.g. Review Systems notes…',
      minLabel: 'min', minSub: 'focused today',
      logTitle: "Today's log", clear: 'Clear log', clearConfirm: 'Sure? Tap again',
      logEmpty: "You haven't completed any blocks today. The first one takes 25 minutes.",
      quote: 'One thing at a time. Everything else can wait 25 minutes.',
      footNote: 'Your log is stored only in this browser. No accounts, no servers.',
      cycle: 'Round {n} of 4', breakWord: 'Break',
      start: 'Start', pause: 'Pause', resume: 'Resume',
      blocksOne: '1 block completed', blocksMany: '{n} blocks completed',
      noIntent: 'Focus session', pausedTitle: '{t} paused — Ritmo',
      'day.today': 'Today',
      'toast.focusDone': 'Block completed! Take a break.', 'toast.breakDone': 'Break over. Ready for another block?',
      'toast.skipped': 'Block skipped.', 'toast.cleared': "Today's log cleared.",
      soundOn: 'Sound alert on', soundOff: 'Sound alert off',
      's.review': 'Review Systems notes', 's.project': 'Make progress on the web project'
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

  /* ---------- Referencias ---------- */
  var $ = function (id) { return document.getElementById(id); };
  var stage = $('stage'), timeText = $('timeText'), dialMode = $('dialMode'), cycleTxt = $('cycleTxt'), dialFg = $('dialFg'), dialWrap = document.querySelector('.dial-wrap');
  var ticksEl = $('ticks'), startBtn = $('startBtn'), startLabel = $('startLabel'), resetBtn = $('resetBtn'), skipBtn = $('skipBtn');
  var intentInput = $('intent'), soundBtn = $('soundBtn'), toastEl = $('toast');
  var todayLabel = $('todayLabel'), dotsEl = $('dots'), minTotal = $('minTotal'), blocksLine = $('blocksLine');
  var logEl = $('log'), logEmpty = $('logEmpty'), clearBtn = $('clearBtn');
  var metaDesc = document.querySelector('meta[name="description"]');

  /* ---------- Estado ---------- */
  var state = { sessions: [], cycle: 0, sound: true, intent: '' };
  var mode = 'focus', remaining = DUR.focus * 1000, running = false, endsAt = 0, tickTimer = null, lastShownSec = -1;

  function seedState() {
    var now = Date.now();
    var sod = new Date(); sod.setHours(0, 0, 0, 0);
    var s = sod.getTime();
    if (now - s < 95 * 60000) return { sessions: [], cycle: 0, sound: true, intent: '' };
    var e2 = now - 10 * 60000;
    var e1 = e2 - 50 * 60000;
    return {
      sessions: [
        { ts: e1, mins: 25, intent: '', nk: 's.review' },
        { ts: e2, mins: 25, intent: '', nk: 's.project' }
      ],
      cycle: 2, sound: true, intent: ''
    };
  }

  function load() {
    try {
      var raw = localStorage.getItem(STORE);
      if (raw) {
        var s = JSON.parse(raw);
        if (s && Object.prototype.toString.call(s.sessions) === '[object Array]') {
          var list = [];
          s.sessions.forEach(function (it) {
            if (!it) return;
            var ts = +it.ts, mins = +it.mins;
            if (!isFinite(ts) || !isFinite(mins) || mins <= 0) return;
            list.push({ ts: ts, mins: mins, intent: String(it.intent || '').slice(0, 70), nk: String(it.nk || '') });
          });
          list.sort(function (a, b) { return a.ts - b.ts; });
          state.sessions = list.slice(-60);
          state.cycle = Math.max(0, Math.min(4, parseInt(s.cycle, 10) || 0));
          state.sound = s.sound !== false;
          state.intent = String(s.intent || '').slice(0, 70);
          return;
        }
      }
    } catch (e) {}
    state = seedState();
    save();
  }
  function save() {
    try {
      localStorage.setItem(STORE, JSON.stringify({ v: 1, sessions: state.sessions, cycle: state.cycle, sound: state.sound, intent: state.intent }));
    } catch (e) {}
  }

  /* ---------- Formato ---------- */
  function fmtTime(ts) {
    return new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'es-DO', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date(ts));
  }
  function todayDateStr() {
    var s = new Intl.DateTimeFormat(lang, { weekday: 'short', day: 'numeric', month: 'short' }).format(new Date()).replace(/\./g, '').replace(',', '');
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  /* ---------- Aviso y sonido ---------- */
  var toastTimer = null;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 3200);
  }

  var audioCtx = null;
  function primeAudio() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
    } catch (e) {}
  }
  function chime(up) {
    if (!state.sound) return;
    try {
      primeAudio();
      if (!audioCtx) return;
      var t0 = audioCtx.currentTime + 0.03;
      var notes = up ? [523.25, 659.25, 783.99] : [783.99, 659.25, 523.25];
      notes.forEach(function (f, i) {
        var o = audioCtx.createOscillator(), g = audioCtx.createGain();
        o.type = 'sine';
        o.frequency.value = f;
        var t = t0 + i * 0.17;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.15, t + 0.03);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.95);
        o.connect(g);
        g.connect(audioCtx.destination);
        o.start(t);
        o.stop(t + 1.05);
      });
    } catch (e) {}
  }

  /* ---------- Agujas del dial ---------- */
  (function buildTicks() {
    var s = '';
    for (var i = 0; i < 60; i++) {
      var a = (i * 6 - 90) * Math.PI / 180;
      var major = i % 5 === 0;
      var r1 = major ? 163 : 168, r2 = 175;
      s += '<line class="tick' + (major ? ' major' : '') + '" x1="' + (180 + Math.cos(a) * r1).toFixed(1) + '" y1="' + (180 + Math.sin(a) * r1).toFixed(1) + '" x2="' + (180 + Math.cos(a) * r2).toFixed(1) + '" y2="' + (180 + Math.sin(a) * r2).toFixed(1) + '"/>';
    }
    ticksEl.innerHTML = s;
    dialFg.style.strokeDasharray = C.toFixed(2);
    dialFg.style.strokeDashoffset = C.toFixed(2);
  })();

  /* ---------- Pintar ---------- */
  function renderTime() {
    var secs = Math.max(0, Math.ceil(remaining / 1000));
    if (secs !== lastShownSec) {
      lastShownSec = secs;
      timeText.textContent = pad(Math.floor(secs / 60)) + ':' + pad(secs % 60);
    }
    var t = timeText.textContent;
    if (running) document.title = t + ' · ' + T('mode.' + mode) + ' — Ritmo';
    else if (remaining > 0 && remaining < DUR[mode] * 1000) document.title = T('pausedTitle').replace('{t}', t);
    else document.title = T('title');
  }

  function updateDial() {
    var total = DUR[mode] * 1000;
    var progress = Math.max(0, Math.min(1, 1 - remaining / total));
    dialFg.style.strokeDashoffset = String(C * (1 - progress));
  }

  function updateStage() {
    stage.dataset.mode = mode;
    stage.classList.toggle('is-running', running);
    document.querySelectorAll('.modes button').forEach(function (b) {
      b.setAttribute('aria-selected', b.dataset.mode === mode ? 'true' : 'false');
    });
    dialMode.textContent = T('mode.' + mode);
    cycleTxt.textContent = mode === 'focus' ? T('cycle').replace('{n}', Math.min(state.cycle, 3) + 1) : T('breakWord');

    var dots = dotsEl.children;
    for (var i = 0; i < dots.length; i++) dots[i].classList.toggle('on', i < Math.min(state.cycle, 4));

    startBtn.classList.toggle('is-running', running);
    startLabel.textContent = running ? T('pause') : (remaining < DUR[mode] * 1000 ? T('resume') : T('start'));
    soundBtn.setAttribute('aria-pressed', state.sound ? 'true' : 'false');
  }

  function todaySessions() {
    var k = dayKey(Date.now());
    return state.sessions.filter(function (s) { return dayKey(s.ts) === k; }).sort(function (a, b) { return a.ts - b.ts; });
  }

  function renderSide() {
    var list = todaySessions();
    var mins = 0;
    list.forEach(function (s) { mins += s.mins; });

    todayLabel.textContent = T('day.today') + ' · ' + todayDateStr();
    minTotal.textContent = String(mins);
    blocksLine.textContent = list.length ? (list.length === 1 ? T('blocksOne') : T('blocksMany').replace('{n}', list.length)) : '';

    logEl.innerHTML = list.map(function (s) {
      var intent = s.nk ? T(s.nk) : (s.intent || T('noIntent'));
      return '<li><span class="log-time">' + esc(fmtTime(s.ts - s.mins * 60000)) + ' – ' + esc(fmtTime(s.ts)) + '</span>'
        + '<span class="log-intent" title="' + esc(intent) + '">' + esc(intent) + '</span>'
        + '<span class="log-min">' + esc(String(s.mins)) + '′</span></li>';
    }).join('');

    var has = list.length > 0;
    logEmpty.hidden = has;
    clearBtn.hidden = !has;
  }

  function addSession(s) {
    state.sessions.push(s);
    state.sessions.sort(function (a, b) { return a.ts - b.ts; });
    if (state.sessions.length > 60) state.sessions = state.sessions.slice(-60);
    save();
    renderSide();
  }

  /* ---------- Temporizador ---------- */
  function stopTick() {
    clearInterval(tickTimer);
    tickTimer = null;
  }

  function setMode(m, opts) {
    opts = opts || {};
    running = false;
    stopTick();
    if (m === 'focus' && state.cycle >= 4) state.cycle = 0;
    mode = m;
    remaining = DUR[mode] * 1000;
    endsAt = 0;
    lastShownSec = -1;
    save();
    updateStage();
    renderTime();
    updateDial();
    if (opts.attn) {
      startBtn.classList.remove('attn');
      void startBtn.offsetWidth;
      startBtn.classList.add('attn');
    }
  }

  function toggle() {
    if (running) pause(); else start();
  }

  function start() {
    primeAudio();
    if (remaining <= 0) remaining = DUR[mode] * 1000;
    endsAt = Date.now() + remaining;
    running = true;
    lastShownSec = -1;
    updateStage();
    renderTime();
    stopTick();
    tickTimer = setInterval(tick, 200);
  }

  function pause() {
    if (!running) return;
    remaining = Math.max(0, endsAt - Date.now());
    running = false;
    stopTick();
    updateStage();
    renderTime();
  }

  function tick() {
    var rem = endsAt - Date.now();
    if (rem <= 0) {
      remaining = 0;
      finish();
      return;
    }
    remaining = rem;
    renderTime();
    updateDial();
  }

  function finish() {
    var finished = mode;
    var endTs = endsAt || Date.now();
    running = false;
    stopTick();
    remaining = 0;
    if (finished === 'focus') {
      state.cycle = Math.min(4, state.cycle + 1);
      addSession({ ts: endTs, mins: Math.round(DUR.focus / 60), intent: String(intentInput.value || '').trim().slice(0, 70), nk: '' });
      chime(true);
      toast(T('toast.focusDone'));
      if (!reduce) {
        dialWrap.classList.remove('done');
        void dialWrap.offsetWidth;
        dialWrap.classList.add('done');
      }
      setMode(state.cycle >= 4 ? 'long' : 'short', { attn: true });
    } else {
      if (finished === 'long') state.cycle = 0;
      chime(false);
      toast(T('toast.breakDone'));
      setMode('focus', { attn: true });
    }
  }

  function doReset() {
    running = false;
    stopTick();
    remaining = DUR[mode] * 1000;
    endsAt = 0;
    lastShownSec = -1;
    updateStage();
    renderTime();
    updateDial();
  }

  function doSkip() {
    running = false;
    stopTick();
    var next = mode === 'focus' ? (state.cycle >= 4 ? 'long' : 'short') : 'focus';
    if (mode === 'long') state.cycle = 0;
    toast(T('toast.skipped'));
    setMode(next);
  }

  /* ---------- Eventos ---------- */
  startBtn.addEventListener('click', toggle);
  resetBtn.addEventListener('click', doReset);
  skipBtn.addEventListener('click', doSkip);

  document.querySelectorAll('.modes button').forEach(function (b) {
    b.addEventListener('click', function () {
      if (b.dataset.mode === mode) return;
      setMode(b.dataset.mode);
    });
  });

  soundBtn.addEventListener('click', function () {
    state.sound = !state.sound;
    save();
    updateStage();
    if (state.sound) { primeAudio(); chime(true); }
    toast(state.sound ? T('soundOn') : T('soundOff'));
  });

  intentInput.addEventListener('input', function () {
    state.intent = intentInput.value.slice(0, 70);
    save();
  });

  var armed = false, armTimer = null;
  function disarm() {
    armed = false;
    clearTimeout(armTimer);
    clearBtn.classList.remove('confirm');
    clearBtn.querySelector('span').textContent = T('clear');
  }
  clearBtn.addEventListener('click', function () {
    if (!armed) {
      armed = true;
      clearBtn.classList.add('confirm');
      clearBtn.querySelector('span').textContent = T('clearConfirm');
      armTimer = setTimeout(disarm, 3200);
      return;
    }
    disarm();
    var k = dayKey(Date.now());
    state.sessions = state.sessions.filter(function (s) { return dayKey(s.ts) !== k; });
    save();
    renderSide();
    toast(T('toast.cleared'));
  });

  document.addEventListener('keydown', function (e) {
    var el = e.target || {};
    var tag = (el.tagName || '').toUpperCase();
    if (tag === 'INPUT' || tag === 'TEXTAREA' || el.isContentEditable) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.code === 'Space' || e.key === ' ') { e.preventDefault(); toggle(); }
    else if (e.key === 'r' || e.key === 'R') { e.preventDefault(); doReset(); }
  });

  /* ---------- Idioma ---------- */
  function applyLang(l) {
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
    if (!armed) clearBtn.querySelector('span').textContent = T('clear');

    lastShownSec = -1;
    updateStage();
    renderTime();
    renderSide();
  }

  document.querySelectorAll('.lang button[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!b.dataset.lang || b.dataset.lang === lang) return;
      try { localStorage.setItem(LANG_KEY, b.dataset.lang); } catch (e) {}
      applyLang(b.dataset.lang);
    });
  });

  /* ---------- Arranque ---------- */
  load();
  intentInput.value = state.intent;
  applyLang(lang);
})();
