/* Mikro Studio — etapa de prueba de las demos (Pulso y Ritmo).
   Cada visitante dispone de 5 minutos de uso de las demos. Al agotarlos, las demos
   se bloquean durante 24 h y solo se puede volver a la página principal de Mikro Studio.
   El tiempo corre solo mientras la pestaña está visible y se guarda en localStorage. */
(function () {
  'use strict';

  var TRIAL_MS = 5 * 60 * 1000;
  var COOLDOWN_MS = 24 * 60 * 60 * 1000;
  var KEY = 'ac-demo-trial';
  var HOME = '../../index.html';

  var TXT = {
    es: {
      pill: 'Prueba',
      pillTip: 'Etapa de prueba: 5 minutos en total para las demos de Mikro Studio',
      kicker: 'Mikro Studio · Demos',
      title: 'Prueba finalizada',
      desc: 'Ya usaste tus 5 minutos de prueba de las demos de Mikro Studio. Para cuidar cada detalle, las demos descansan 24 horas antes de volver a abrirse.',
      next: 'Podrás volver a probarlas en',
      back: 'Volver a Mikro Studio',
      note: 'Durante este bloqueo solo puedes volver a la página principal de Mikro Studio.'
    },
    en: {
      pill: 'Trial',
      pillTip: 'Trial period: 5 minutes in total for the Mikro Studio demos',
      kicker: 'Mikro Studio · Demos',
      title: 'Trial ended',
      desc: 'You have used your 5-minute trial of the Mikro Studio demos. To keep every detail polished, the demos rest for 24 hours before opening again.',
      next: 'You can try them again in',
      back: 'Back to Mikro Studio',
      note: 'During this break you can only go back to the Mikro Studio home page.'
    }
  };

  var CSS = [
    '.act-pill{position:fixed;left:clamp(10px,2vw,22px);bottom:clamp(10px,2vw,22px);z-index:70;display:inline-flex;align-items:center;gap:.5rem;padding:.6rem .9rem .68rem;border-radius:999px;font:600 .74rem/1 Inter,system-ui,-apple-system,"Segoe UI",sans-serif;letter-spacing:.02em;color:#f4f2fb;background:linear-gradient(160deg,rgba(34,30,58,.82),rgba(13,12,24,.78));border:1px solid rgba(255,255,255,.16);box-shadow:0 12px 32px -12px rgba(0,0,0,.65),inset 0 1px 0 rgba(255,255,255,.16);-webkit-backdrop-filter:blur(14px) saturate(160%);backdrop-filter:blur(14px) saturate(160%);overflow:hidden;pointer-events:none;white-space:nowrap;animation:actIn .5s cubic-bezier(.22,1,.36,1) both}',
    '.act-pill-ic{width:15px;height:15px;flex:none;fill:none;stroke:#c4b5fd;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}',
    '.act-pill-time{font-family:"JetBrains Mono",ui-monospace,Consolas,monospace;font-weight:700;font-size:.82rem;color:#fff;font-variant-numeric:tabular-nums;letter-spacing:.03em}',
    '.act-pill-bar{position:absolute;left:0;right:0;bottom:0;height:2px;background:rgba(255,255,255,.08)}',
    '.act-pill-bar b{display:block;height:100%;width:0;background:linear-gradient(90deg,#a78bfa,#8b5cf6);transition:width .3s linear}',
    '.act-pill.is-mid .act-pill-bar b{background:linear-gradient(90deg,#fbbf24,#f59e0b)}',
    '.act-pill.is-low .act-pill-ic{stroke:#fca5a5}',
    '.act-pill.is-low .act-pill-time{color:#fca5a5}',
    '.act-pill.is-low .act-pill-bar b{background:linear-gradient(90deg,#f87171,#ef4444)}',
    '.act-pill.is-low{animation:actIn .5s cubic-bezier(.22,1,.36,1) both,actPulse 1.2s ease-in-out infinite}',
    'html.ac-demo-locked,html.ac-demo-locked body{overflow:hidden !important}',
    'html.ac-demo-locked body > *:not(.act-lock){pointer-events:none !important;filter:blur(10px) saturate(.55);opacity:.3;transition:filter .5s ease,opacity .5s ease}',
    '.act-lock{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;padding:1.25rem;overflow:auto;background:radial-gradient(60rem 40rem at 50% 10%,rgba(124,58,237,.28),transparent 65%),rgba(6,6,12,.62);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);animation:actFade .4s ease both}',
    '.act-card{position:relative;isolation:isolate;overflow:hidden;width:min(470px,100%);padding:clamp(1.6rem,4vw,2.4rem) clamp(1.3rem,4vw,2.2rem) clamp(1.3rem,3vw,1.8rem);border-radius:30px;text-align:center;color:#f4f2fb;font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif;background:linear-gradient(160deg,rgba(255,255,255,.13) 0%,rgba(255,255,255,.05) 20%,rgba(255,255,255,0) 46%),linear-gradient(165deg,rgba(32,28,54,.88),rgba(13,12,24,.92));border:1px solid rgba(255,255,255,.16);box-shadow:0 0 0 1px rgba(0,0,0,.3),0 40px 90px -30px rgba(0,0,0,.85),inset 0 1px 0 rgba(255,255,255,.18);-webkit-backdrop-filter:blur(24px) saturate(160%);backdrop-filter:blur(24px) saturate(160%);animation:actPop .6s cubic-bezier(.22,1,.36,1) both}',
    '.act-glow{position:absolute;z-index:-1;top:-35%;left:50%;width:72%;aspect-ratio:1;transform:translateX(-50%);background:radial-gradient(closest-side,rgba(139,92,246,.55),transparent 72%);filter:blur(10px);pointer-events:none}',
    '.act-ic{display:grid;place-items:center;width:64px;height:64px;margin:0 auto 1rem;border-radius:20px;color:#fff;background:linear-gradient(150deg,#a78bfa,#6d28d9);box-shadow:0 16px 34px -12px rgba(139,92,246,.7),inset 0 1px 0 rgba(255,255,255,.35)}',
    '.act-ic svg{width:30px;height:30px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}',
    '.act-kicker{margin:0;font:500 .68rem/1.4 "JetBrains Mono",ui-monospace,Consolas,monospace;letter-spacing:.18em;text-transform:uppercase;color:#c4b5fd}',
    '.act-title{margin:.5rem 0 0;font-family:"Space Grotesk",Inter,system-ui,sans-serif;font-weight:700;font-size:clamp(1.7rem,5vw,2.1rem);line-height:1.05;letter-spacing:-.035em}',
    '.act-desc{margin:.75rem auto 0;max-width:38ch;color:#b6b3ca;font-size:.94rem;line-height:1.6}',
    '.act-next{margin:1.25rem auto 0;display:inline-flex;align-items:center;justify-content:center;gap:.6rem .7rem;flex-wrap:wrap;padding:.6rem .95rem;border-radius:999px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.05);font-size:.8rem;color:#b6b3ca}',
    '.act-count{font-family:"JetBrains Mono",ui-monospace,Consolas,monospace;font-size:.95rem;font-weight:700;color:#fff;font-variant-numeric:tabular-nums;letter-spacing:.04em}',
    '.act-btn{margin-top:1.25rem;display:flex;align-items:center;justify-content:center;gap:.55rem;width:100%;padding:1rem 1.3rem;border-radius:999px;color:#fff;font-weight:600;font-size:.98rem;text-decoration:none;background:linear-gradient(135deg,#8b5cf6 0%,#6d28d9 100%);box-shadow:0 16px 36px -14px rgba(139,92,246,.75),inset 0 1px 0 rgba(255,255,255,.25);transition:transform .25s cubic-bezier(.22,1,.36,1),box-shadow .25s}',
    '.act-btn:hover{transform:translateY(-2px);box-shadow:0 22px 44px -14px rgba(139,92,246,.85),inset 0 1px 0 rgba(255,255,255,.3)}',
    '.act-btn:focus-visible{outline:2px solid #c4b5fd;outline-offset:3px}',
    '.act-btn svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.1;stroke-linecap:round;stroke-linejoin:round}',
    '.act-note{margin:.85rem 0 0;color:#8d89a6;font-size:.76rem;line-height:1.5}',
    '.act-brand{display:block;margin-top:1.1rem;padding-top:.9rem;border-top:1px solid rgba(255,255,255,.09);font-family:"Space Grotesk",system-ui,sans-serif;font-weight:700;letter-spacing:-.03em;font-size:.82rem;color:#8d89a6}',
    '.act-brand em{font-style:normal;font-weight:400}',
    '@keyframes actFade{from{opacity:0}}',
    '@keyframes actPop{from{opacity:0;transform:translateY(18px) scale(.96)}}',
    '@keyframes actIn{from{opacity:0;transform:translateY(10px)}}',
    '@keyframes actPulse{50%{box-shadow:0 0 0 4px rgba(248,113,113,.28),0 12px 32px -12px rgba(0,0,0,.65)}}',
    '@media (prefers-reduced-motion:reduce){.act-lock,.act-card,.act-pill,.act-pill.is-low{animation:none !important}}'
  ].join('\n');

  function now() { return Date.now(); }
  function getLang() {
    try { return localStorage.getItem('ac-lang') === 'en' ? 'en' : 'es'; } catch (e) { return 'es'; }
  }
  function tx(k) { return TXT[lang][k]; }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function clock(ms) {
    var s = Math.max(0, Math.ceil(ms / 1000));
    return pad(Math.floor(s / 3600)) + ':' + pad(Math.floor((s % 3600) / 60)) + ':' + pad(s % 60);
  }

  var lang = getLang();
  var state = { used: 0, last: 0, until: 0 };
  var locked = false;
  var cooldownEnd = 0;
  var timerId = null;
  var lockTimer = null;
  var pill = null, pillTime = null, pillBar = null;
  var lock = null, lockKicker = null, lockTitle = null, lockDesc = null, lockNext = null, lockCount = null, lockBack = null, lockBackT = null, lockNote = null;

  function load() {
    var raw = null;
    try { raw = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
    raw = raw && typeof raw === 'object' ? raw : {};
    var used = Math.max(0, Number(raw.used) || 0);
    if (used > TRIAL_MS) used = TRIAL_MS;
    return { used: used, last: Number(raw.last) || 0, until: Math.max(0, Number(raw.until) || 0) };
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }

  function injectCSS() {
    var st = document.createElement('style');
    st.id = 'ac-trial-css';
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }

  /* ---------- Aviso de tiempo restante ---------- */
  function buildPill() {
    pill = document.createElement('div');
    pill.className = 'act-pill';
    pill.setAttribute('role', 'status');
    pill.innerHTML =
      '<svg class="act-pill-ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.6 1.8"/><path d="M9.5 2.5h5"/></svg>' +
      '<span class="act-pill-t"></span>' +
      '<i class="act-pill-bar" aria-hidden="true"><b></b></i>';
    document.body.appendChild(pill);
    pillTime = document.createElement('b');
    pillTime.className = 'act-pill-time';
    var txt = pill.querySelector('.act-pill-t');
    txt.appendChild(document.createTextNode(tx('pill') + ' · '));
    txt.appendChild(pillTime);
    pillBar = pill.querySelector('.act-pill-bar b');
  }
  function removePill() {
    if (pill && pill.parentNode) pill.parentNode.removeChild(pill);
    pill = pillTime = pillBar = null;
  }
  function renderPill() {
    if (!pill) return;
    var rem = Math.max(0, TRIAL_MS - state.used);
    var s = Math.ceil(rem / 1000);
    pillTime.textContent = pad(Math.floor(s / 60)) + ':' + pad(s % 60);
    pillBar.style.width = Math.min(100, (state.used / TRIAL_MS) * 100).toFixed(2) + '%';
    pill.classList.toggle('is-mid', rem <= 120000 && rem > 60000);
    pill.classList.toggle('is-low', rem <= 60000);
    pill.title = tx('pillTip');
    pill.setAttribute('aria-label', tx('pillTip') + ' — ' + pillTime.textContent);
  }

  /* ---------- Pantalla de bloqueo ---------- */
  function buildLock() {
    lock = document.createElement('div');
    lock.className = 'act-lock';
    lock.setAttribute('role', 'dialog');
    lock.setAttribute('aria-modal', 'true');
    lock.setAttribute('aria-labelledby', 'actTitle');
    lock.setAttribute('aria-describedby', 'actDesc');
    lock.innerHTML =
      '<div class="act-card">' +
        '<span class="act-glow" aria-hidden="true"></span>' +
        '<span class="act-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="4.5" y="10.5" width="15" height="10" rx="3"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.5" r="1.3"/></svg></span>' +
        '<p class="act-kicker"></p>' +
        '<h2 class="act-title" id="actTitle"></h2>' +
        '<p class="act-desc" id="actDesc"></p>' +
        '<div class="act-next"><span class="act-next-l"></span><b class="act-count"></b></div>' +
        '<a class="act-btn" href="' + HOME + '"><span class="act-btn-t"></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg></a>' +
        '<p class="act-note"></p>' +
        '<span class="act-brand" aria-hidden="true">Mikro <em>Studio</em></span>' +
      '</div>';
    document.body.appendChild(lock);
    lockKicker = lock.querySelector('.act-kicker');
    lockTitle = lock.querySelector('.act-title');
    lockDesc = lock.querySelector('.act-desc');
    lockNext = lock.querySelector('.act-next-l');
    lockCount = lock.querySelector('.act-count');
    lockBack = lock.querySelector('.act-btn');
    lockBackT = lock.querySelector('.act-btn-t');
    lockNote = lock.querySelector('.act-note');
  }
  function applyLockLang() {
    if (!lock) return;
    lockKicker.textContent = tx('kicker');
    lockTitle.textContent = tx('title');
    lockDesc.textContent = tx('desc');
    lockNext.textContent = tx('next');
    lockBackT.textContent = tx('back');
    lockNote.textContent = tx('note');
    lock.setAttribute('aria-label', tx('title'));
  }
  function renderLock() {
    if (!locked) return;
    var rem = cooldownEnd - now();
    if (rem <= 0) { unlock(); return; }
    lockCount.textContent = clock(rem);
  }
  function lockNow(until) {
    stopTimer();
    locked = true;
    state.last = 0;
    cooldownEnd = until;
    removePill();
    document.documentElement.classList.add('ac-demo-locked');
    if (!lock) buildLock();
    applyLockLang();
    renderLock();
    if (!lockTimer) lockTimer = setInterval(renderLock, 500);
    try { lockBack.focus({ preventScroll: true }); } catch (e) {}
  }
  function unlock() {
    if (lockTimer) { clearInterval(lockTimer); lockTimer = null; }
    if (lock && lock.parentNode) lock.parentNode.removeChild(lock);
    lock = lockKicker = lockTitle = lockDesc = lockNext = lockCount = lockBack = lockBackT = lockNote = null;
    locked = false;
    document.documentElement.classList.remove('ac-demo-locked');
    state = { used: 0, last: now(), until: 0 };
    save();
    buildPill();
    timerId = setInterval(tick, 250);
    renderPill();
  }
  function startCooldown(t) {
    state.used = TRIAL_MS;
    state.until = t + COOLDOWN_MS;
    state.last = 0;
    save();
    lockNow(state.until);
  }

  /* ---------- Reloj de la etapa de prueba ---------- */
  function flush() {
    if (!state.last) return;
    var t = now();
    state.used = Math.min(TRIAL_MS, state.used + Math.max(0, t - state.last));
    state.last = t;
  }
  function tick() {
    if (locked) return;
    if (document.visibilityState === 'visible') {
      flush();
      if (state.used >= TRIAL_MS) { startCooldown(now()); return; }
      save();
      renderPill();
    }
  }
  function stopTimer() {
    if (timerId) { clearInterval(timerId); timerId = null; }
  }

  function boot() {
    stopTimer();
    var t = now();
    state = load();
    if (state.until && t < state.until) { lockNow(state.until); return; }
    if (state.until) state = { used: 0, last: 0, until: 0 };
    if (state.used >= TRIAL_MS) { startCooldown(t); return; }
    state.last = t;
    save();
    if (!pill) buildPill();
    renderPill();
    timerId = setInterval(tick, 250);
  }

  /* ---------- Eventos ---------- */
  document.addEventListener('visibilitychange', function () {
    if (locked) { renderLock(); return; }
    if (document.visibilityState === 'hidden') {
      flush();
      state.last = 0;
      save();
    } else if (!state.last) {
      state.last = now();
    }
  });
  window.addEventListener('pagehide', function () {
    if (locked) return;
    flush();
    state.last = 0;
    save();
  });
  window.addEventListener('pageshow', function (e) {
    if (e.persisted) boot();
  });

  /* Con el bloqueo activo solo responde la página principal: se cortan teclado y atajos */
  window.addEventListener('keydown', function (e) {
    if (!locked) return;
    e.stopImmediatePropagation();
    if (e.key === 'Enter' && document.activeElement === lockBack) return;
    if (e.key === 'Tab') { e.preventDefault(); try { lockBack.focus(); } catch (err) {} return; }
    e.preventDefault();
  }, true);

  /* Cambio de idioma (los botones ES/EN de las demos) */
  try {
    new MutationObserver(function () {
      var l = getLang();
      if (l === lang) return;
      lang = l;
      if (locked) applyLockLang();
      renderPill();
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  } catch (e) {}

  injectCSS();
  (function () {
    var s = load();
    if (s.until && now() < s.until) document.documentElement.classList.add('ac-demo-locked');
  })();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
