/* Arena — demo de panel gaming (Mikro Studio).
   Estadísticas de partidas, grupos de jugadores y llamada de voz en grupo simulada.
   Los datos se guardan solo en este navegador (localStorage: arena.state.v1). */
(function () {
  'use strict';

  var KEY = 'arena.state.v1';
  var DEFAULT_TAG = 'Nova';

  var GAMES = [
    { id: 'shooter', icon: 'shooter' },
    { id: 'br', icon: 'br' },
    { id: 'moba', icon: 'moba' },
    { id: 'dm', icon: 'dm' }
  ];
  var AV_COLORS = ['#a78bfa', '#67e8f9', '#f0abfc', '#93c5fd', '#5eead4', '#fda4af', '#c4b5fd', '#7dd3fc'];

  var GROUPS = [
    { id: 'noche', game: 'shooter', members: [['Alex', true], ['Mara', true], ['Kevin', true], ['Sofía', false]] },
    { id: 'nova', game: 'moba', members: [['Mika', true], ['Dany', true], ['Leo', true], ['Tania', true], ['Rulo', false]] },
    { id: 'tactico', game: 'dm', members: [['Cris', true], ['Joaco', false], ['Val', true]] }
  ];

  var ICONS = {
    shooter: '<circle cx="12" cy="12" r="6.5"/><path d="M12 2.5v4M12 17.5v4M2.5 12h4M17.5 12h4"/><circle cx="12" cy="12" r="1.4"/>',
    br: '<path d="M4 11a8 8 0 0 1 16 0c-2.6-1-5.4-1.5-8-1.5S6.6 10 4 11Z"/><path d="M12 11v8M9 19h6"/><path d="M4 11c0 .8 3.6 1.4 8 1.4s8-.6 8-1.4"/>',
    moba: '<path d="M6 21V4"/><path d="M6 5h11l-2.2 3.5L17 12H6"/>',
    dm: '<path d="M12 3 5 6v5.5c0 4.2 2.9 7.6 7 9.5 4.1-1.9 7-5.3 7-9.5V6l-7-3Z"/><path d="m9 12 2.2 2.2L15.5 9.5"/>'
  };

  /* ---------- Textos ---------- */
  var I18N = {
    es: {
      title: 'Arena — Demo de panel gaming',
      brandSub: 'Arena · Demo gaming',
      reset: 'Reiniciar', resetSure: '¿Seguro?', resetDone: 'Demo reiniciada con los datos de ejemplo.',
      back: 'Portafolio',
      noteB: 'Demo para comunidades gaming.',
      noteT: '«Arena» es solo el nombre de esta demo: el panel, los grupos y la llamada se adaptan a tu comunidad.',
      tabsAria: 'Vistas de la demo', tabPanel: 'Panel', tabGroups: 'Grupos', tabCall: 'Llamada',
      profileLabel: 'Tu nombre de jugador', profileHint: 'Se guarda en este navegador',
      lvl: 'Nivel',
      'rank.rookie': 'Recluta', 'rank.bronze': 'Bronce', 'rank.silver': 'Plata', 'rank.gold': 'Oro', 'rank.diamond': 'Diamante',
      stMatches: 'Partidas', stWins: 'Victorias', stRate: '% de victorias', stKd: 'K/D',
      regT: 'Registrar partida', gameLabel: 'Juego',
      'game.shooter': 'Shooter 5v5', 'game.br': 'Battle Royale', 'game.moba': 'MOBA', 'game.dm': 'Duelo por equipos',
      resultLabel: 'Resultado', 'res.win': 'Victoria', 'res.loss': 'Derrota',
      killsLabel: 'Bajas', deathsLabel: 'Muertes', saveMatch: 'Guardar partida',
      savedMatch: 'Partida guardada: {res} en {game}.',
      recentT: 'Últimas partidas',
      noMatchesT: 'No hay partidas registradas.', noMatchesS: 'Registra tu primera partida para ver tus estadísticas.',
      delMatch: 'Eliminar partida', todayAt: 'Hoy · {t}',
      groupsLead: 'Elige un grupo para unirte. Solo puedes estar en uno a la vez.',
      'groupName.noche': 'Escuadrón Nocturno', 'groupName.nova': 'Liga Nova', 'groupName.tactico': 'Círculo Táctico',
      'groupDesc.noche': 'Rankeds nocturnas y torneos internos.',
      'groupDesc.nova': 'Reclutamiento abierto para jugar en equipo.',
      'groupDesc.tactico': 'Estrategia, comunicación y partidas cerradas.',
      membersN: '{n} miembros', onlineN: '{n} en línea',
      join: 'Unirme', leaveGroup: 'Salir', yours: 'Tu grupo', goCall: 'Entrar a la llamada', groupAria: 'Grupo {group}',
      joinOk: 'Te uniste a {group}.', leftOk: 'Saliste de {group}.',
      callKicker: 'Llamada de voz de grupo', callIdle: 'Sin llamada', callLive: 'En llamada',
      micLabel: 'Silenciar micrófono', micOn: 'Activar micrófono', deafLabel: 'Silenciar audio',
      callJoin: 'Unirse a la llamada', callLeave: 'Salir de la llamada',
      callJoinedOk: 'Te uniste a la llamada de {group}.', callLeftOk: 'Saliste de la llamada.',
      speaking: 'Hablando', mutedTag: 'Silenciado', you: 'Tú',
      callNote: 'Simulación: la demo reproduce la experiencia de una llamada de grupo, pero no transmite audio real.',
      callEmptyT: 'Aún no estás en ningún grupo.', callEmptyS: 'Únete a un grupo para probar la llamada de voz en grupo.', callEmptyBtn: 'Ver grupos',
      footNote: 'Demo de Mikro Studio: tus estadísticas y grupos se guardan solo en este navegador.'
    },
    en: {
      title: 'Arena — Gaming dashboard demo',
      brandSub: 'Arena · Gaming demo',
      reset: 'Reset', resetSure: 'Sure?', resetDone: 'Demo reset with the sample data.',
      back: 'Portfolio',
      noteB: 'Demo for gaming communities.',
      noteT: '“Arena” is just the name of this demo: the dashboard, groups and call are tailored to your community.',
      tabsAria: 'Demo views', tabPanel: 'Dashboard', tabGroups: 'Groups', tabCall: 'Call',
      profileLabel: 'Your gamer tag', profileHint: 'Saved in this browser',
      lvl: 'Level',
      'rank.rookie': 'Rookie', 'rank.bronze': 'Bronze', 'rank.silver': 'Silver', 'rank.gold': 'Gold', 'rank.diamond': 'Diamond',
      stMatches: 'Matches', stWins: 'Wins', stRate: 'Win rate', stKd: 'K/D',
      regT: 'Log a match', gameLabel: 'Game',
      'game.shooter': '5v5 Shooter', 'game.br': 'Battle Royale', 'game.moba': 'MOBA', 'game.dm': 'Team Deathmatch',
      resultLabel: 'Result', 'res.win': 'Win', 'res.loss': 'Loss',
      killsLabel: 'Kills', deathsLabel: 'Deaths', saveMatch: 'Save match',
      savedMatch: 'Match saved: {res} in {game}.',
      recentT: 'Recent matches',
      noMatchesT: 'No matches logged yet.', noMatchesS: 'Log your first match to see your stats.',
      delMatch: 'Delete match', todayAt: 'Today · {t}',
      groupsLead: 'Pick a group to join. You can be in one at a time.',
      'groupName.noche': 'Night Squadron', 'groupName.nova': 'Nova League', 'groupName.tactico': 'Tactical Circle',
      'groupDesc.noche': 'Late-night ranked games and in-house tournaments.',
      'groupDesc.nova': 'Open recruitment to play as a team.',
      'groupDesc.tactico': 'Strategy, communication and private matches.',
      membersN: '{n} members', onlineN: '{n} online',
      join: 'Join', leaveGroup: 'Leave', yours: 'Your group', goCall: 'Join the call', groupAria: 'Group {group}',
      joinOk: 'You joined {group}.', leftOk: 'You left {group}.',
      callKicker: 'Group voice call', callIdle: 'Not in a call', callLive: 'In call',
      micLabel: 'Mute microphone', micOn: 'Unmute microphone', deafLabel: 'Deafen',
      callJoin: 'Join call', callLeave: 'Leave call',
      callJoinedOk: 'You joined the {group} call.', callLeftOk: 'You left the call.',
      speaking: 'Speaking', mutedTag: 'Muted', you: 'You',
      callNote: 'Simulation: this demo recreates the group call experience, but no real audio is transmitted.',
      callEmptyT: 'You are not in a group yet.', callEmptyS: 'Join a group to try the group voice call.', callEmptyBtn: 'View groups',
      footNote: 'Mikro Studio demo: your stats and groups are saved only in this browser.'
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
  function icon(name) { return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">' + ICONS[name] + '</svg>'; }
  function gameById(id) {
    for (var i = 0; i < GAMES.length; i++) if (GAMES[i].id === id) return GAMES[i];
    return null;
  }
  function groupById(id) {
    for (var i = 0; i < GROUPS.length; i++) if (GROUPS[i].id === id) return GROUPS[i];
    return null;
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function clampInt(v) {
    var n = Math.round(Number(v));
    if (!isFinite(n) || n < 0) n = 0;
    if (n > 99) n = 99;
    return n;
  }

  /* ---------- Estado ---------- */
  function freshState() {
    var now = Date.now();
    return {
      v: 1, tag: DEFAULT_TAG, joined: null, inCall: false, callStart: 0, muted: false, deaf: false, nextId: 6,
      matches: [
        { id: 5, game: 'shooter', win: true, kills: 21, deaths: 12, ts: now - 2 * 3600000 },
        { id: 4, game: 'moba', win: true, kills: 8, deaths: 4, ts: now - 26 * 3600000 },
        { id: 3, game: 'br', win: false, kills: 5, deaths: 9, ts: now - 50 * 3600000 },
        { id: 2, game: 'shooter', win: true, kills: 17, deaths: 10, ts: now - 74 * 3600000 },
        { id: 1, game: 'dm', win: false, kills: 9, deaths: 11, ts: now - 98 * 3600000 }
      ]
    };
  }
  function normalize(raw) {
    var joined = groupById(raw.joined) ? raw.joined : null;
    var inCall = !!raw.inCall && joined !== null;
    var s = {
      v: 1,
      tag: String(raw.tag == null ? DEFAULT_TAG : raw.tag).slice(0, 16),
      joined: joined,
      inCall: inCall,
      callStart: inCall ? (Number(raw.callStart) > 0 ? Number(raw.callStart) : Date.now()) : 0,
      muted: inCall ? !!raw.muted : false,
      deaf: inCall ? !!raw.deaf : false,
      matches: [],
      nextId: Math.max(1, Math.round(Number(raw.nextId)) || 1)
    };
    if (Array.isArray(raw.matches)) {
      raw.matches.forEach(function (m) {
        if (!m || !gameById(m.game)) return;
        s.matches.push({
          id: Math.round(Number(m.id)) || 0,
          game: m.game,
          win: !!m.win,
          kills: clampInt(m.kills),
          deaths: clampInt(m.deaths),
          ts: Number(m.ts) || Date.now()
        });
      });
    }
    s.matches.sort(function (a, b) { return b.ts - a.ts; });
    var maxId = s.nextId - 1;
    s.matches.forEach(function (m) { if (m.id > maxId) maxId = m.id; });
    s.nextId = maxId + 1;
    return s;
  }
  function load() {
    try {
      var raw = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (raw && raw.v === 1 && Array.isArray(raw.matches)) return normalize(raw);
    } catch (e) {}
    return freshState();
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }

  var state = load();
  var newResult = 'win';
  var resetConfirm = false, resetTimer = null, toastTimer = null;
  var simTimer = null, callTick = null;

  /* ---------- Referencias del DOM ---------- */
  var $ = function (id) { return document.getElementById(id); };
  var resetBtn = $('resetBtn'), resetLabel = $('resetLabel');
  var tabsEl = document.querySelector('.tabs');
  var tabButtons = Array.prototype.slice.call(document.querySelectorAll('.tabs [role="tab"]'));
  var panels = { panel: $('panelPanel'), groups: $('panelGroups'), call: $('panelCall') };
  var groupsBadge = $('groupsBadge'), callDot = $('callDot');
  var pfAvatar = $('pfAvatar'), tagInput = $('tagInput');
  var rankChip = $('rankChip'), lvlNum = $('lvlNum'), xpBar = $('xpBar'), xpWrap = $('xpWrap'), xpTxt = $('xpTxt');
  var stMatches = $('stMatches'), stWins = $('stWins'), stRate = $('stRate'), stKd = $('stKd');
  var matchForm = $('matchForm'), gameSel = $('gameSel'), resultSeg = $('resultSeg'), killsIn = $('killsIn'), deathsIn = $('deathsIn');
  var matchList = $('matchList'), matchesEmpty = $('matchesEmpty');
  var groupGrid = $('groupGrid');
  var callEmpty = $('callEmpty'), callRoom = $('callRoom'), callGoGroups = $('callGoGroups');
  var callGroupName = $('callGroupName'), callChip = $('callChip'), callTime = $('callTime'), callStage = $('callStage');
  var micBtn = $('micBtn'), deafBtn = $('deafBtn'), callToggle = $('callToggle');
  var micLabelEl = micBtn.querySelector('span');
  var toastEl = $('toast');
  var langBtns = Array.prototype.slice.call(document.querySelectorAll('.lang button[data-lang]'));

  function tagName() {
    var v = String(state.tag == null ? '' : state.tag).trim();
    return v || DEFAULT_TAG;
  }
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2600);
  }

  /* ---------- Panel ---------- */
  function computeStats() {
    var wins = 0, kills = 0, deaths = 0;
    state.matches.forEach(function (m) {
      if (m.win) wins++;
      kills += m.kills;
      deaths += m.deaths;
    });
    var total = state.matches.length;
    var xp = wins * 30 + (total - wins) * 12;
    return {
      total: total,
      wins: wins,
      rate: total ? Math.round(wins / total * 100) : 0,
      kd: deaths ? kills / deaths : kills,
      level: Math.floor(xp / 100) + 1,
      prog: xp % 100
    };
  }
  function rankKey(level) {
    if (level >= 12) return 'diamond';
    if (level >= 8) return 'gold';
    if (level >= 5) return 'silver';
    if (level >= 3) return 'bronze';
    return 'rookie';
  }
  function fmtWhen(ts) {
    var d = new Date(ts), n = new Date();
    var loc = locale();
    var hm = d.toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit' });
    if (d.toDateString() === n.toDateString()) return t('todayAt').replace('{t}', hm);
    return d.toLocaleDateString(loc, { day: 'numeric', month: 'short' }) + ' · ' + hm;
  }
  function matchHTML(m) {
    return '<li class="match" data-id="' + m.id + '" data-win="' + (m.win ? 'true' : 'false') + '" data-game="' + m.game + '">' +
      '<span class="m-ic" aria-hidden="true">' + icon(m.game) + '</span>' +
      '<div class="m-main"><b>' + esc(t('game.' + m.game)) + '</b><small>' + esc(fmtWhen(m.ts)) + '</small></div>' +
      '<span class="m-kd" title="' + esc(t('stKd')) + '">' + m.kills + ' / ' + m.deaths + '</span>' +
      '<span class="res-chip">' + esc(t(m.win ? 'res.win' : 'res.loss')) + '</span>' +
      '<button type="button" class="m-del" data-del="' + m.id + '" aria-label="' + esc(t('delMatch')) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>' +
    '</li>';
  }
  function renderForm() {
    var cur = gameSel.value || 'shooter';
    gameSel.innerHTML = GAMES.map(function (g) {
      return '<option value="' + g.id + '">' + esc(t('game.' + g.id)) + '</option>';
    }).join('');
    gameSel.value = gameById(cur) ? cur : 'shooter';
    var btns = resultSeg.querySelectorAll('button[data-res]');
    for (var i = 0; i < btns.length; i++) {
      var r = btns[i].getAttribute('data-res');
      btns[i].textContent = t(r === 'win' ? 'res.win' : 'res.loss');
      btns[i].setAttribute('aria-pressed', r === newResult ? 'true' : 'false');
    }
  }
  function renderPanel() {
    var st = computeStats();
    stMatches.textContent = st.total;
    stWins.textContent = st.wins;
    stRate.textContent = st.rate + '%';
    stKd.textContent = (st.total ? st.kd : 0).toFixed(2);
    lvlNum.textContent = st.level;
    rankChip.textContent = t('rank.' + rankKey(st.level));
    xpBar.style.transform = 'scaleX(' + (st.prog / 100).toFixed(3) + ')';
    xpTxt.textContent = st.prog + ' / 100 XP';
    xpWrap.setAttribute('aria-valuenow', st.prog);
    pfAvatar.textContent = tagName().charAt(0) || 'N';
    matchList.innerHTML = state.matches.map(matchHTML).join('');
    matchesEmpty.hidden = state.matches.length > 0;
    renderForm();
  }

  /* ---------- Grupos ---------- */
  function renderGroups() {
    groupGrid.innerHTML = GROUPS.map(function (g) {
      var joined = state.joined === g.id;
      var online = g.members.filter(function (m) { return m[1]; }).length;
      var avs = g.members.map(function (m, i) {
        return '<span style="--av:' + AV_COLORS[i % AV_COLORS.length] + '"' + (m[1] ? '' : ' class="is-off"') + '>' + esc(m[0].charAt(0)) + '</span>';
      }).join('');
      if (joined) avs += '<span class="av-you" style="--av:#c4b5fd">' + esc(tagName().charAt(0)) + '</span>';
      var name = t('groupName.' + g.id);
      var foot = joined
        ? '<span class="g-chip"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="m4.5 12.5 5 5 10-11"/></svg>' + esc(t('yours')) + '</span>' +
          '<button type="button" class="primary sm" data-gcall="' + g.id + '">' + esc(t('goCall')) + '</button>' +
          '<button type="button" class="ghost" data-gleave="' + g.id + '">' + esc(t('leaveGroup')) + '</button>'
        : '<button type="button" class="primary sm" data-gjoin="' + g.id + '">' + esc(t('join')) + '</button>';
      return '<article class="group' + (joined ? ' is-joined' : '') + '" data-id="' + g.id + '" aria-label="' + esc(t('groupAria').replace('{group}', name)) + '">' +
        '<header class="g-head">' +
          '<span class="g-ic" data-game="' + g.game + '" aria-hidden="true">' + icon(g.game) + '</span>' +
          '<div><span class="g-game">' + esc(t('game.' + g.game)) + '</span><h3>' + esc(name) + '</h3></div>' +
          '<span class="g-on">' + esc(t('onlineN').replace('{n}', online)) + '</span>' +
        '</header>' +
        '<p class="g-desc">' + esc(t('groupDesc.' + g.id)) + '</p>' +
        '<div class="members"><div class="avatars" aria-hidden="true">' + avs + '</div><small>' + esc(t('membersN').replace('{n}', g.members.length)) + '</small></div>' +
        '<div class="g-foot">' + foot + '</div>' +
      '</article>';
    }).join('');
    groupsBadge.hidden = !state.joined;
    groupsBadge.textContent = state.joined ? '1' : '';
  }
  function joinGroup(id) {
    if (!groupById(id) || state.joined === id) return;
    if (state.inCall) {
      state.inCall = false; state.callStart = 0; state.muted = false; state.deaf = false;
      stopSim();
    }
    state.joined = id;
    save();
    renderGroups();
    renderCall();
    toast(t('joinOk').replace('{group}', t('groupName.' + id)));
  }
  function leaveGroup(id) {
    if (state.joined !== id) return;
    if (state.inCall) {
      state.inCall = false; state.callStart = 0; state.muted = false; state.deaf = false;
      stopSim();
    }
    state.joined = null;
    save();
    renderGroups();
    renderCall();
    toast(t('leftOk').replace('{group}', t('groupName.' + id)));
  }

  /* ---------- Llamada de grupo (simulada) ---------- */
  function participants() {
    var g = groupById(state.joined);
    if (!g) return [];
    var list = [{ name: tagName(), self: true }];
    g.members.forEach(function (m) { if (m[1]) list.push({ name: m[0], self: false }); });
    return list;
  }
  function updateTimerText() {
    var s = state.inCall ? Math.max(0, Math.floor((Date.now() - state.callStart) / 1000)) : 0;
    var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
    callTime.textContent = (h ? h + ':' : '') + pad(m) + ':' + pad(sec);
  }
  function updateSpeakLabels() {
    var tiles = callStage.querySelectorAll('.p-tile');
    for (var i = 0; i < tiles.length; i++) {
      var st = tiles[i].querySelector('.p-state');
      if (!st) continue;
      var speaking = tiles[i].classList.contains('is-speaking');
      var selfMuted = tiles[i].getAttribute('data-self') === '1' && state.muted;
      st.textContent = speaking ? t('speaking') : (selfMuted ? t('mutedTag') : '');
    }
  }
  function pickSpeaker() {
    if (!state.inCall) return;
    var tiles = callStage.querySelectorAll('.p-tile');
    if (!tiles.length) return;
    var cur = -1, i;
    for (i = 0; i < tiles.length; i++) {
      if (tiles[i].classList.contains('is-speaking')) cur = i;
      tiles[i].classList.remove('is-speaking');
    }
    if (!state.deaf) {
      var cand = [];
      for (i = 0; i < tiles.length; i++) {
        if (tiles[i].getAttribute('data-self') === '1' && state.muted) continue;
        cand.push(i);
      }
      if (cand.length) {
        var n = cand[Math.floor(Math.random() * cand.length)];
        if (cand.length > 1 && n === cur) n = cand[(cand.indexOf(cur) + 1) % cand.length];
        tiles[n].classList.add('is-speaking');
      }
    }
    updateSpeakLabels();
  }
  function ensureSim() {
    if (!simTimer) simTimer = setInterval(function () { if (!document.hidden) pickSpeaker(); }, 1800);
    if (!callTick) callTick = setInterval(updateTimerText, 500);
  }
  function stopSim() {
    if (simTimer) { clearInterval(simTimer); simTimer = null; }
    if (callTick) { clearInterval(callTick); callTick = null; }
  }
  function renderCall() {
    var g = groupById(state.joined);
    callEmpty.hidden = !!g;
    callRoom.hidden = !g;
    if (!g) { stopSim(); callDot.hidden = true; return; }
    callGroupName.textContent = t('groupName.' + g.id);
    callRoom.classList.toggle('is-live', state.inCall);
    callRoom.classList.toggle('is-deaf', state.inCall && state.deaf);
    callChip.textContent = t(state.inCall ? 'callLive' : 'callIdle');
    var list = participants();
    callStage.innerHTML = list.map(function (p, i) {
      var self = p.self;
      var avStyle = self
        ? ' style="--av:#c4b5fd"'
        : ' style="--av:' + AV_COLORS[i % AV_COLORS.length] + '"';
      var mutedNow = state.inCall && self && state.muted;
      return '<div class="p-tile' + (mutedNow ? ' is-muted' : '') + '" data-self="' + (self ? '1' : '0') + '">' +
        '<span class="p-av"' + avStyle + '><span>' + esc((p.name || '?').charAt(0)) + '</span><i class="p-ring" aria-hidden="true"></i></span>' +
        '<b class="p-name">' + esc(p.name) + (self ? ' <em>(' + esc(t('you')) + ')</em>' : '') + '</b>' +
        '<span class="p-state"></span>' +
      '</div>';
    }).join('');
    micBtn.disabled = !state.inCall;
    deafBtn.disabled = !state.inCall;
    micBtn.setAttribute('aria-pressed', state.muted ? 'true' : 'false');
    deafBtn.setAttribute('aria-pressed', state.deaf ? 'true' : 'false');
    micLabelEl.textContent = t(state.muted ? 'micOn' : 'micLabel');
    callToggle.textContent = t(state.inCall ? 'callLeave' : 'callJoin');
    callToggle.classList.toggle('is-leave', state.inCall);
    callDot.hidden = !state.inCall;
    updateTimerText();
    if (state.inCall) { ensureSim(); pickSpeaker(); } else { stopSim(); }
  }
  function joinCall() {
    if (!state.joined) { setView('groups'); return; }
    state.inCall = true;
    state.callStart = Date.now();
    state.muted = false;
    state.deaf = false;
    save();
    renderCall();
    toast(t('callJoinedOk').replace('{group}', t('groupName.' + state.joined)));
  }
  function leaveCall() {
    if (!state.inCall) return;
    state.inCall = false;
    state.callStart = 0;
    state.muted = false;
    state.deaf = false;
    save();
    renderCall();
    toast(t('callLeftOk'));
  }

  /* ---------- Vistas ---------- */
  function setView(v) {
    if (!panels[v]) v = 'panel';
    tabButtons.forEach(function (tab) {
      var on = tab.getAttribute('data-view') === v;
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
      tab.tabIndex = on ? 0 : -1;
    });
    Object.keys(panels).forEach(function (k) { panels[k].hidden = k !== v; });
    if (v === 'call') renderCall();
  }
  function cancelReset() {
    resetConfirm = false;
    resetBtn.classList.remove('is-confirm');
    resetLabel.textContent = t('reset');
  }
  function renderAll() {
    renderPanel();
    renderGroups();
    renderCall();
  }

  /* ---------- Eventos ---------- */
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

  matchForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var game = gameById(gameSel.value) ? gameSel.value : 'shooter';
    var m = {
      id: state.nextId++,
      game: game,
      win: newResult === 'win',
      kills: clampInt(killsIn.value),
      deaths: clampInt(deathsIn.value),
      ts: Date.now()
    };
    state.matches.unshift(m);
    save();
    killsIn.value = '0';
    deathsIn.value = '0';
    renderPanel();
    toast(t('savedMatch').replace('{res}', t(m.win ? 'res.win' : 'res.loss')).replace('{game}', t('game.' + game)));
  });

  resultSeg.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-res]');
    if (!b) return;
    newResult = b.getAttribute('data-res') === 'loss' ? 'loss' : 'win';
    var btns = resultSeg.querySelectorAll('button[data-res]');
    for (var i = 0; i < btns.length; i++) btns[i].setAttribute('aria-pressed', btns[i].getAttribute('data-res') === newResult ? 'true' : 'false');
  });

  matchList.addEventListener('click', function (e) {
    var b = e.target.closest('[data-del]');
    if (!b) return;
    var id = Number(b.getAttribute('data-del'));
    state.matches = state.matches.filter(function (m) { return m.id !== id; });
    save();
    renderPanel();
  });

  tagInput.addEventListener('input', function () {
    state.tag = tagInput.value.slice(0, 16);
    save();
    pfAvatar.textContent = tagName().charAt(0);
  });
  tagInput.addEventListener('change', function () {
    tagInput.value = tagName();
    state.tag = tagInput.value;
    save();
    renderGroups();
    if (state.joined) renderCall();
  });

  groupGrid.addEventListener('click', function (e) {
    var j = e.target.closest('[data-gjoin]');
    if (j) { joinGroup(j.getAttribute('data-gjoin')); return; }
    var l = e.target.closest('[data-gleave]');
    if (l) { leaveGroup(l.getAttribute('data-gleave')); return; }
    var c = e.target.closest('[data-gcall]');
    if (c) {
      setView('call');
      if (!state.inCall) joinCall();
    }
  });

  callGoGroups.addEventListener('click', function () { setView('groups'); });

  micBtn.addEventListener('click', function () {
    if (!state.inCall) return;
    state.muted = !state.muted;
    save();
    var self = callStage.querySelector('.p-tile[data-self="1"]');
    if (self) self.classList.toggle('is-muted', state.muted);
    micBtn.setAttribute('aria-pressed', state.muted ? 'true' : 'false');
    micLabelEl.textContent = t(state.muted ? 'micOn' : 'micLabel');
    pickSpeaker();
  });

  deafBtn.addEventListener('click', function () {
    if (!state.inCall) return;
    state.deaf = !state.deaf;
    save();
    callRoom.classList.toggle('is-deaf', state.deaf);
    deafBtn.setAttribute('aria-pressed', state.deaf ? 'true' : 'false');
    pickSpeaker();
  });

  callToggle.addEventListener('click', function () {
    if (state.inCall) leaveCall();
    else joinCall();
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
    stopSim();
    state = freshState();
    newResult = 'win';
    save();
    tagInput.value = state.tag;
    killsIn.value = '0';
    deathsIn.value = '0';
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
    var arias = document.querySelectorAll('[data-i-aria]');
    for (i = 0; i < arias.length; i++) arias[i].setAttribute('aria-label', t(arias[i].getAttribute('data-i-aria')));
    langBtns.forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang ? 'true' : 'false');
    });
    if (resetConfirm) { clearTimeout(resetTimer); cancelReset(); }
    if (document.activeElement !== tagInput) tagInput.value = tagName();
    renderAll();
  }

  applyLang(lang);
})();
