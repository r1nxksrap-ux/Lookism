'use strict';
/* =====================================================================
   LOOKISM: Двойная жизнь — движок.
   Режимы: menu / cutscene / explore / dialogue / qte / choice.
   Локации закрытые (Telltale-стиль), навигация через двери-стрелки
   и хотспоты. QTE по минимуму. Вариативность = отношения, не сюжет.
   ===================================================================== */

const $ = s => document.querySelector(s);
const STORY = window.STORY || {};

const G = {
  mode: 'menu',
  ep: null, room: null,
  rel: {}, flags: {}, done: {},        // done: {epId:{hotKey:true}}
  unlocked: 1,
  speed: 24, grain: true,
  _tap: null, _skipType: null, _skipCut: false,
  lastNodes: 0
};

const EP_ORDER = ['ep1', 'ep2', 'ep3', 'ep4', 'ep5', 'ep6', 'ep7'];

/* ---------- сохранение ---------- */
function saveGame() {
  try {
    localStorage.setItem('lookism_save', JSON.stringify({
      ep: G.ep, rel: G.rel, flags: G.flags, done: G.done, unlocked: G.unlocked
    }));
  } catch (e) { /* приватный режим */ }
}
function loadGame() {
  try {
    const d = JSON.parse(localStorage.getItem('lookism_save') || 'null');
    if (!d) return null;
    G.rel = d.rel || {}; G.flags = d.flags || {}; G.done = d.done || {};
    G.unlocked = d.unlocked || 1;
    return d;
  } catch (e) { return null; }
}

/* ---------- утилиты ---------- */
const sleep = ms => new Promise(r => setTimeout(r, ms));
function setScreen(id) {
  ['menu', 'eps', 'chars', 'settings', 'play'].forEach(s => $('#' + s).classList.toggle('hidden', s !== id));
}
function setMode(m) { G.mode = m; }
function relOf(w) { return G.rel[w] || 0; }
function addRel(w, d) { G.rel[w] = Math.max(-3, Math.min(12, (G.rel[w] || 0) + d)); }

/* тап/клик: единая точка входа */
function waitTap() { return new Promise(res => { G._tap = res; }); }
document.addEventListener('pointerdown', e => {
  if (G._skipType) { const f = G._skipType; G._skipType = null; f(); return; }
  if (G._tap && (G.mode === 'dialogue' || G.mode === 'cutscene')) { const f = G._tap; G._tap = null; f(e); }
}, { passive: true });

function typeText(el, text, italic) {
  return new Promise(res => {
    el.textContent = '';
    if (italic) el.classList.add('narr-inner'); else el.classList.remove('narr-inner');
    let i = 0;
    const iv = setInterval(() => {
      i += 1; el.textContent = text.slice(0, i);
      if (i >= text.length) { clearInterval(iv); G._skipType = null; res(); }
    }, G.speed);
    G._skipType = () => { clearInterval(iv); el.textContent = text; G._skipType = null; res(); };
  });
}

/* ---------- портреты и сцены ---------- */
function face(id, mood) { return charSVG(id, mood); }
function showBG(sceneId, dim) {
  const bg = $('#bg');
  bg.innerHTML = SCENES[sceneId] ? SCENES[sceneId]() : SCENES.black();
  bg.classList.toggle('dim', !!dim);
}

/* ---------- главное меню ---------- */
function buildMenu() {
  const d = loadGame();
  $('#btn-continue').classList.toggle('hidden', !d || !d.ep);
  $('#grain').classList.toggle('off', !G.grain);
}
function showMenu() {
  setMode('menu'); setScreen('menu'); buildMenu();
  $('#play').classList.remove('grim');
}

function buildEps() {
  const list = $('#eps-list'); list.innerHTML = '';
  EP_ORDER.forEach((id, i) => {
    const ep = STORY[id]; if (!ep) return;
    const b = document.createElement('button');
    b.className = 'ep-item' + (i < G.unlocked ? '' : ' locked');
    b.innerHTML = `<b>${i + 1}.</b> ${ep.title}`;
    if (i < G.unlocked) b.onclick = () => startEpisode(id);
    list.appendChild(b);
  });
}
function buildChars() {
  const grid = $('#chars-list'); grid.innerHTML = '';
  Object.keys(CHARS).forEach(id => {
    const c = CHARS[id];
    const card = document.createElement('div');
    card.className = 'char-card';
    card.innerHTML = `${face(id, 'neutral')}<h3>${c.name}</h3><p>${c.bio}</p>`;
    grid.appendChild(card);
  });
}

/* ---------- панели отношений ---------- */
function tierOf(id) {
  const c = CHARS[id]; if (!c) return '';
  const v = relOf(id);
  if (v <= 0) return c.tiers[0];
  if (v <= 3) return c.tiers[1];
  if (v <= 7) return c.tiers[2];
  return c.tiers[3];
}
function relRowHTML(id) {
  const c = CHARS[id];
  const pct = Math.max(4, Math.min(100, ((relOf(id) + 3) / 15) * 100));
  return `<div class="rel-row"><div class="rel-face">${face(id, 'neutral')}</div>
    <div class="rel-info"><div class="rel-name">${c.name}</div><div class="rel-desc">${tierOf(id)}</div>
    <div class="rel-bar"><i style="width:${pct}%"></i></div></div></div>`;
}
function showRelPanel(backToPause) {
  const list = $('#rel-list'); list.innerHTML = '';
  Object.keys(G.rel).concat(Object.keys(CHARS).filter(k => !(k in G.rel)))
    .filter((v, i, a) => a.indexOf(v) === i)
    .sort((a, b) => (relOf(b) || 0) - (relOf(a) || 0))
    .forEach(id => { list.innerHTML += relRowHTML(id); });
  $('#relpanel').classList.remove('hidden');
  $('#relpanel').dataset.back = backToPause ? 'pause' : 'play';
}

/* ---------- эпизоды ---------- */
function epIndex(id) { return EP_ORDER.indexOf(id); }

async function startEpisode(id) {
  const ep = STORY[id]; if (!ep) return;
  G.ep = id; G.room = null;
  if (G.rel._epStart !== id) { /* отношения живут через всю историю */ }
  saveGame();
  setScreen('play');
  $('#play').classList.toggle('grim', !!ep.grim);
  $('#hud-title').textContent = `${ep.title}`;
  setObjective(ep.objective || '');
  await playCutscene(ep.open);
  enterRoom(ep.start);
}

function setObjective(t) { $('#hud-objective').textContent = t || ''; }

/* ---------- катсцены ---------- */
async function playCutscene(shots) {
  if (!shots || !shots.length) return;
  setMode('cutscene');
  const cs = $('#cutscene'); cs.classList.remove('hidden');
  $('#hud').classList.add('hidden'); $('#dlg').classList.add('hidden');
  $('#narr').classList.add('hidden'); $('#stage').innerHTML = '';
  $('#bg').classList.add('cut');
  G._skipCut = false;
  $('#letterbox-top').classList.add('on'); $('#letterbox-bottom').classList.add('on');

  for (const shot of shots) {
    if (G._skipCut) break;
    $('#cut-bg').innerHTML = SCENES[shot.bg] ? SCENES[shot.bg]() : SCENES.black();
    const art = $('#cut-art'); art.innerHTML = '';
    (shot.who || []).forEach(id => { art.innerHTML += face(id, shot.mood || 'neutral'); });
    $('#cut-sub').textContent = shot.sub || '';
    await typeText($('#cut-text'), shot.text || '');
    await Promise.race([sleep(shot.dur || 2600), waitTap()]);
  }
  cs.classList.add('hidden');
  $('#bg').classList.remove('cut');
  if (!G._skipCut) { $('#letterbox-top').classList.remove('on'); $('#letterbox-bottom').classList.remove('on'); }
  else { $('#letterbox-top').classList.remove('on'); $('#letterbox-bottom').classList.remove('on'); }
}

$('#cut-skip').onclick = () => { G._skipCut = true; if (G._skipType) { const f = G._skipType; G._skipType = null; f(); } if (G._tap) { const f = G._tap; G._tap = null; f(); } };

/* ---------- исследование комнат ---------- */
function enterRoom(roomId) {
  const ep = STORY[G.ep]; const room = ep.rooms[roomId];
  G.room = roomId; setMode('explore');
  showBG(room.bg);
  const st = $('#stage'); st.innerHTML = '';
  st.innerHTML += `<div class="room-name">${room.name}</div>`;
  (room.hotspots || []).forEach((h, i) => {
    const key = roomId + ':' + i;
    const isDone = G.done[G.ep] && G.done[G.ep][key];
    const el = document.createElement('button');
    el.className = 'hotspot' + (isDone && h.once ? ' done' : '');
    el.style.left = h.x + '%'; el.style.top = h.y + '%';
    el.innerHTML = (h.icon || '•') + `<span class="hl">${h.label}</span>`;
    if (!(isDone && h.once)) el.onclick = () => runChain(h.chain, { room: roomId, key });
    st.appendChild(el);
  });
  (room.exits || []).forEach(ex => {
    const el = document.createElement('button');
    el.className = 'exit-arrow ' + (ex.side || 'right');
    el.innerHTML = '➤' + `<span class="hl">${ex.label}</span>`;
    el.onclick = () => { fadeTo(() => enterRoom(ex.to)); };
    st.appendChild(el);
  });
  $('#hud').classList.remove('hidden');
}

function fadeTo(fn) {
  const bg = $('#bg'); bg.style.opacity = '0';
  setTimeout(() => { fn(); bg.style.opacity = '1'; }, 320);
}

function resumeExplore() {
  $('#dlg').classList.add('hidden'); $('#narr').classList.add('hidden');
  $('#choice').classList.add('hidden');
  if (G.room) enterRoom(G.room);
}

/* ---------- цепочки узлов ---------- */
async function runChain(chainId, from) {
  const ep = STORY[G.ep];
  const chain = ep.script[chainId];
  if (from && from.key) {
    G.done[G.ep] = G.done[G.ep] || {}; G.done[G.ep][from.key] = true;
  }
  if (!chain) { resumeExplore(); return 'done'; }
  setMode('dialogue');
  $('#stage').innerHTML = '';

  for (const n of chain) {
    if (n.if && !G.flags[n.if]) continue;
    if (n.noif && G.flags[n.noif]) continue;
    switch (n.t) {
      case 'say': await showSay(n); break;
      case 'narr': await showNarr(n); break;
      case 'rel': (Array.isArray(n.who) ? n.who : [n.who]).forEach(w => addRel(w, n.d || 0)); break;
      case 'flag': (n.set || []).forEach(f => { G.flags[f] = true; }); break;
      case 'objective': setObjective(n.text); break;
      case 'wait': await sleep(n.ms || 600); break;
      case 'flash': flash(); break;
      case 'choice': {
        const opt = await showChoice(n);
        if (opt.rel) Object.keys(opt.rel).forEach(w => addRel(w, opt.rel[w]));
        if (opt.flag) G.flags[opt.flag] = true;
        if (opt.goto) {
          const r = await runChain(opt.goto);
          if (r !== 'done') return r;
        }
        break;
      }
      case 'qte': {
        const ok = await runQTE(n);
        const r = await runChain(ok ? n.ok : (n.fail || n.ok));
        if (r !== 'done') return r;
        break;
      }
      case 'chain': {
        const r = await runChain(n.to);
        if (r !== 'done') return r;
        break;
      }
      case 'gotoRoom':
        await sleep(250);
        fadeTo(() => enterRoom(n.to));
        return 'transfer';
      case 'endEpisode':
        await endEpisode();
        return 'ended';
    }
  }
  resumeExplore();
  saveGame();
  return 'done';
}

async function showSay(n) {
  const dlg = $('#dlg'); dlg.classList.remove('hidden');
  $('#narr').classList.add('hidden');
  const c = CHARS[n.who] || { name: n.who };
  $('#dlg-portrait').innerHTML = face(n.who, n.mood || 'neutral');
  $('#dlg-name').textContent = c.name || n.who;
  await typeText($('#dlg-text'), n.text);
  await waitTap();
}

async function showNarr(n) {
  $('#dlg').classList.add('hidden');
  const narr = $('#narr'); narr.classList.remove('hidden');
  await typeText($('#narr-text'), n.text, true);
  await waitTap();
}

async function showChoice(n) {
  return new Promise(res => {
    const box = $('#choice'); box.classList.remove('hidden');
    $('#dlg').classList.add('hidden'); $('#narr').classList.add('hidden');
    $('#choice-prompt').textContent = n.prompt || '...';
    const opts = $('#choice-opts'); opts.innerHTML = '';
    n.options.forEach(o => {
      const b = document.createElement('button');
      b.className = 'copt';
      b.innerHTML = o.text + (o.rel ? `<span class="ctag">${relTag(o.rel)}</span>` : '');
      b.onclick = () => { box.classList.add('hidden'); res(o); };
      opts.appendChild(b);
    });
  });
}
function relTag(rel) {
  const parts = Object.keys(rel).map(w => `${(CHARS[w] || { name: w }).name} ${rel[w] > 0 ? '+' : ''}${rel[w]}`);
  return '· ' + parts.join(', ');
}

/* ---------- QTE ---------- */
function runQTE(n) {
  return new Promise(res => {
    const q = $('#qte'); q.classList.remove('hidden', 'win', 'lose');
    setMode('qte');
    $('#qte-label').textContent = n.label || 'Успей!';
    const core = $('#qte-core');
    core.style.transition = 'none';
    core.style.transform = 'scale(1)';
    requestAnimationFrame(() => {
      core.style.transition = `transform ${n.ms || 1600}ms linear`;
      core.style.transform = 'scale(0.05)';
    });
    let done = false;
    const finish = ok => {
      if (done) return; done = true;
      q.classList.add(ok ? 'win' : 'lose');
      flash(ok ? '#7ec8a9' : '#a05562');
      setTimeout(() => { q.classList.add('hidden'); setMode('dialogue'); res(ok); }, 380);
    };
    const onTap = () => {
      const t = core.getBoundingClientRect();
      const scale = t.width / q.getBoundingClientRect().width;
      finish(scale > 0.28);
    };
    q.onpointerdown = onTap;
    setTimeout(() => finish(false), (n.ms || 1600) + 60);
  });
}
function flash(color) {
  const f = $('#flash');
  if (color) f.style.background = color;
  f.classList.add('on');
  setTimeout(() => f.classList.remove('on'), 140);
}

/* ---------- конец эпизода ---------- */
async function endEpisode() {
  const ep = STORY[G.ep];
  setMode('cutscene');
  await playCutscene(ep.close);
  const idx = epIndex(G.ep);
  G.unlocked = Math.max(G.unlocked, idx + 2);
  G.flags['done_' + G.ep] = true;
  saveGame();

  setMode('recap');
  $('#play').classList.remove('grim');
  $('#bg').innerHTML = SCENES.black();
  $('#recap-title').textContent = `${ep.title} — что изменилось`;
  const list = $('#recap-list'); list.innerHTML = '';
  Object.keys(CHARS).forEach(id => { list.innerHTML += relRowHTML(id); });
  $('#recap').classList.remove('hidden');

  await new Promise(res => { $('#recap-next').onclick = () => { $('#recap').classList.add('hidden'); res(); }; });

  $('#epend').classList.remove('hidden');
  $('#epend-next').classList.toggle('hidden', idx + 1 >= EP_ORDER.length);
  $('#epend-next').onclick = () => { $('#epend').classList.add('hidden'); startEpisode(EP_ORDER[idx + 1]); };
  $('#epend-menu').onclick = () => { $('#epend').classList.add('hidden'); showMenu(); };
}

/* ---------- пауза ---------- */
function openPause() {
  setMode('pause');
  $('#pause').classList.remove('hidden');
}
$('#btn-menu').onclick = openPause;
$('#pause-resume').onclick = () => { $('#pause').classList.add('hidden'); setMode('explore'); };
$('#pause-rel').onclick = () => { showRelPanel(true); };
$('#pause-quit').onclick = () => { $('#pause').classList.add('hidden'); saveGame(); showMenu(); };
$('#btn-rel').onclick = () => showRelPanel(false);
$('#rel-close').onclick = () => {
  $('#relpanel').classList.add('hidden');
  if ($('#relpanel').dataset.back === 'pause') setMode('pause'); else setMode('explore');
};

/* ---------- меню: обработчики ---------- */
$('#btn-new').onclick = () => {
  G.rel = {}; G.flags = {}; G.done = {}; G.unlocked = 1;
  saveGame(); startEpisode('ep1');
};
$('#btn-continue').onclick = () => { const d = loadGame(); if (d && d.ep) startEpisode(d.ep); };
$('#btn-eps').onclick = () => { buildEps(); setScreen('eps'); };
$('#btn-chars').onclick = () => { buildChars(); setScreen('chars'); };
$('#btn-settings').onclick = () => setScreen('settings');
$('#btn-fs').onclick = () => {
  const el = document.documentElement;
  if (!document.fullscreenElement) { if (el.requestFullscreen) el.requestFullscreen(); }
  else document.exitFullscreen();
};
document.querySelectorAll('[data-back]').forEach(b => b.onclick = () => showMenu());
$('#set-speed').oninput = e => { G.speed = 64 - Number(e.target.value); };
$('#set-grain').onchange = e => { G.grain = e.target.checked; $('#grain').classList.toggle('off', !G.grain); };

/* старт */
buildMenu();
showMenu();
