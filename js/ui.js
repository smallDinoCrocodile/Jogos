'use strict';
/* Vamos Brincar! — navegação, prémios, álbum, área dos pais e ajudas dos jogos */

const app = $('#app'), fx = $('#fx');

/* ---------- ícones ---------- */
const svgIc = inner => `<svg viewBox="0 0 100 100" class="ic" aria-hidden="true">${glossify(inner)}</svg>`;
const STAR = svgIc(`<polygon class="o" points="${starPts()}" fill="#ffd43b"/>`);
const IC = {
  home: svgIc(`<path class="o" d="M22 48H78V88H22Z" fill="#ffe08a"/><path class="o" d="M10 52 50 14 90 52Z" fill="#f0453f"/><rect class="o" x="42" y="62" width="16" height="26" rx="3" fill="#a0683f"/>`),
  back: svgIc(`<path class="o" d="M86 40H50V20L12 50 50 80V60H86Z" fill="#339af0"/>`),
  next: svgIc(`<path class="o" d="M14 40H50V20L88 50 50 80V60H14Z" fill="#40c057"/>`),
  prev: svgIc(`<path class="o" d="M86 40H50V20L12 50 50 80V60H86Z" fill="#40c057"/>`),
  sponge: svgIc(`<rect class="o" x="12" y="28" width="76" height="46" rx="12" fill="#ffd43b"/><circle cx="32" cy="44" r="5" fill="#e0a800"/><circle cx="54" cy="58" r="6" fill="#e0a800"/><circle cx="70" cy="40" r="4" fill="#e0a800"/><circle cx="30" cy="62" r="3" fill="#e0a800"/>`),
  gear: svgIc(`${[0, 45, 90, 135].map(a => `<rect class="o" x="41" y="6" width="18" height="88" rx="5" fill="#adb5bd" transform="rotate(${a} 50 50)"/>`).join('')}<circle cx="50" cy="50" r="31" fill="#adb5bd"/><circle class="o" cx="50" cy="50" r="13" fill="#fff"/>`),
  album: svgIc(`<path class="o" d="M8 22Q30 12 50 24Q70 12 92 22V82Q70 72 50 84Q30 72 8 82Z" fill="#ffd43b"/><path d="M50 24V84" stroke="#4a3b2a" stroke-width="2.6"/><polygon class="o" points="${starPts(29, 50, 13, 5.5)}" fill="#f0453f" style="stroke-width:2"/><circle class="o" cx="71" cy="48" r="10" fill="#339af0" style="stroke-width:2"/>`),
  close: `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M18 18 82 82M82 18 18 82" stroke="#4a3b2a" stroke-width="16" stroke-linecap="round"/></svg>`
};
const RING = '<svg class="ring" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="16.5"/></svg>';
const HAND = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M38 94Q24 80 18 64Q14 55 20 53Q26 51 32 61L34 65V20Q34 12 41 12Q48 12 48 20V46Q50 40 56 41Q62 42 62 48Q64 43 70 44Q76 45 76 52Q78 48 83 50Q88 52 88 58V74Q88 86 80 94Z" fill="#fff" stroke="#4a3b2a" stroke-width="4" stroke-linejoin="round"/></svg>';

/* ---------- navegação ---------- */
let timers = [], cleanups = [], navBusy = false;
const later = (fn, ms) => { const id = setTimeout(fn, ms); timers.push(id); return id; };
const onLeave = fn => cleanups.push(fn);
function clearScreen() {
  timers.forEach(clearTimeout); timers = [];
  cleanups.forEach(f => { try { f(); } catch (e) {} }); cleanups = [];
  Hint.off(); fx.innerHTML = ''; app.innerHTML = '';
}
function go(render, scene = 'day') {
  if (navBusy) return; navBusy = true;
  app.classList.remove('in'); app.classList.add('out');
  setTimeout(() => {
    clearScreen(); document.body.dataset.scene = scene; render();
    app.classList.remove('out'); void app.offsetWidth; app.classList.add('in'); navBusy = false;
  }, 170);
}
/* botão que só funciona se ficar premido (à prova de dedos pequeninos) */
function hold(el, ms, fn) {
  let t = 0; el.style.setProperty('--hold', ms + 'ms');
  const stop = () => { clearTimeout(t); el.classList.remove('holding'); };
  el.addEventListener('pointerdown', e => { e.preventDefault(); el.classList.add('holding'); t = setTimeout(() => { stop(); fn(); }, ms); });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(x => el.addEventListener(x, stop));
}
const label = (el, text) => { el.textContent = text; el.classList.toggle('on', !!text); };

/* ---------- festa e prémios ---------- */
const CONF_COLORS = COLORS.slice(0, 7).map(c => c.hex);
function confetti(x = innerWidth / 2, y = innerHeight / 2, n = 28, colors = CONF_COLORS) {
  for (let i = 0; i < n; i++) {
    const d = document.createElement('div'); d.className = 'conf ' + pick(['r', 'q', 's', 's']);
    const a = rand(0, Math.PI * 2), r = rand(100, Math.min(innerWidth, innerHeight) * (n < 12 ? .22 : .55));
    d.style.cssText = `left:${x}px;top:${y}px;--c:${pick(colors)};--z:${randi(13, 23)}px;--dx:${Math.cos(a) * r}px;--dy:${Math.sin(a) * r + (n < 12 ? 20 : 80)}px;--r:${rand(-300, 300)}deg`;
    document.body.appendChild(d); setTimeout(() => d.remove(), 1500);
  }
}
const PRAISE = ['Muito bem!', 'Boa!', 'Fantástico!', 'Parabéns!', 'Isso mesmo!', 'Excelente!', 'Uau!', 'Boa escolha!'];
function praise() {
  const b = document.createElement('div'); b.className = 'praise';
  b.innerHTML = art('estrela') + `<b>${pick(PRAISE)}</b>`;
  fx.appendChild(b); setTimeout(() => b.remove(), 1750);
}
const pipsHTML = () => `<div class="pips" id="pips" aria-label="Estrelas">${[0, 1, 2].map(i => `<span class="${i < S.pips ? '' : 'off'}">${STAR}</span>`).join('')}</div>`;
function setPips(popIdx = -1) {
  const p = $('#pips'); if (!p) return;
  [...p.children].forEach((c, i) => { c.classList.toggle('off', i >= S.pips); if (i === popIdx) restart(c, 'pop'); });
}
/* soma uma estrela; à terceira oferece um autocolante novo */
function award() {
  S.pips = Math.min(3, S.pips + 1); save(); setPips(S.pips - 1);
  if (S.pips < 3) return Promise.resolve();
  return new Promise(res => later(() => { S.pips = 0; save(); unlockSticker().then(() => { setPips(); res(); }); }, 900));
}
/* fim de ronda: festa completa. Devolve uma promessa que termina quando se pode seguir */
function win(el) {
  Hint.off();
  const [x, y] = el ? centerOf(el) : [innerWidth / 2, innerHeight / 2];
  confetti(x, y, 30); praise();
  return new Promise(res => later(() => award().then(() => later(res, 450)), 1250));
}
function unlockSticker() {
  const left = ITEMS.filter(i => !S.stickers.includes(i.id));
  if (!left.length) { confetti(innerWidth / 2, innerHeight / 2, 60); return new Promise(r => later(r, 1200)); }
  const it = pick(left); S.stickers.push(it.id); save();
  return new Promise(res => {
    const ov = document.createElement('div'); ov.className = 'ov';
    ov.innerHTML = `<div class="rays"></div><div class="unlock"><h2>Novo autocolante!</h2><div class="stk">${art(it.id)}</div><p>${cap(it.n)}</p><small>${S.stickers.length} de ${ITEMS.length}</small></div>`;
    fx.appendChild(ov); later(() => confetti(innerWidth / 2, innerHeight / 2, 40), 350);
    let done = false;
    const close = () => { if (done) return; done = true; ov.classList.add('bye'); setTimeout(() => ov.remove(), 250); res(); };
    later(() => ov.addEventListener('pointerdown', close), 800); later(close, 4200);
  });
}

/* ---------- pista: uma mão mostra o que fazer quando a criança fica parada ---------- */
const Hint = {
  t: 0, el: null, fn: null,
  arm(fn) { this.fn = fn; this.reset(); },
  off() { this.fn = null; clearTimeout(this.t); this.hide(); },
  hide() { if (this.el) { this.el.remove(); this.el = null; } },
  reset() { clearTimeout(this.t); this.hide(); if (this.fn) this.t = setTimeout(() => this.show(), 7000); },
  show() {
    let h; try { h = this.fn && this.fn(); } catch (e) {}
    if (!h || !h.at || !h.at.isConnected) return this.reset();
    const el = this.el = document.createElement('div'); el.className = 'hand'; el.innerHTML = HAND; fx.appendChild(el);
    const [x, y] = centerOf(h.at); el.style.left = x + 'px'; el.style.top = y + 'px';
    if (h.to && h.to.isConnected) {
      const [x2, y2] = centerOf(h.to), end = `translate(${x2 - x}px,${y2 - y}px)`;
      el.animate([{ transform: 'translate(0,0)', opacity: 0 }, { transform: 'translate(0,0) scale(.92)', opacity: 1, offset: .15 }, { transform: end + ' scale(.92)', opacity: 1, offset: .8 }, { transform: end, opacity: 0 }], { duration: 1800, iterations: 2 });
    } else el.classList.add('tap');
    this.t = setTimeout(() => this.reset(), 3600);
  }
};
document.addEventListener('pointerdown', () => Hint.reset(), true);

/* ---------- arrastar peças ---------- */
/* test(cx,cy) devolve o destino certo (ou null); placed(destino) corre depois de a peça voar para o sítio */
function drag(el, test, placed) {
  let act = null;
  const begin = (x, y, id) => {
    if (act || el.classList.contains('gone') || el.dataset.busy) return false;
    act = { sx: x, sy: y, dx: 0, dy: 0, id }; el.classList.add('drag'); return true;
  };
  const move = (x, y) => { act.dx = x - act.sx; act.dy = y - act.sy; el.style.transform = `translate(${act.dx}px,${act.dy}px) scale(1.08)`; };
  const end = () => {
    const { dx, dy } = act; act = null; el.classList.remove('drag');
    const [cx, cy] = centerOf(el), target = test(cx, cy);
    if (!target) { el.style.transform = ''; return; }
    const [tx, ty] = centerOf(target); el.dataset.busy = 1; el.classList.add('fly');
    el.style.transform = `translate(${dx + tx - cx}px,${dy + ty - cy}px)`;
    later(() => { el.classList.add('gone'); el.classList.remove('fly'); el.style.transform = ''; placed(target); }, 190);
  };
  /* iPad e telemóveis: eventos de toque, que o Safari nunca interrompe para fazer scroll ou zoom */
  const find = e => act && [...e.changedTouches].find(t => t.identifier === act.id);
  el.addEventListener('touchstart', e => { const t = e.changedTouches[0]; if (begin(t.clientX, t.clientY, t.identifier)) e.preventDefault(); }, { passive: false });
  el.addEventListener('touchmove', e => { const t = find(e); if (!t) return; e.preventDefault(); move(t.clientX, t.clientY); }, { passive: false });
  el.addEventListener('touchend', e => { if (find(e)) { e.preventDefault(); end(); } }, { passive: false });
  el.addEventListener('touchcancel', e => { if (find(e)) end(); });
  /* rato e caneta */
  el.addEventListener('pointerdown', e => {
    if (e.pointerType === 'touch' || !begin(e.clientX, e.clientY, 'p')) return;
    e.preventDefault(); try { el.setPointerCapture(e.pointerId); } catch (_) {}
    const mv = ev => move(ev.clientX, ev.clientY);
    const up = () => { el.removeEventListener('pointermove', mv); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); end(); };
    el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  });
}
const near = (cx, cy, slot, k = .7) => { const r = slot.getBoundingClientRect(); return Math.hypot(cx - (r.left + r.width / 2), cy - (r.top + r.height / 2)) < Math.min(r.width, r.height) * k; };
/* baralhar sem deixar as peças já na ordem certa */
const scramble = a => { if (a.length < 2) return [...a]; let o; do { o = shuffle(a); } while (o.every((v, i) => v === a[i])); return o; };

/* ---------- ecrã inicial ---------- */
const LOGO_COLORS = ['#f0453f', '#ff922b', '#ffb703', '#40c057', '#339af0', '#9b5de5', '#ff6fb5'];
function logoHTML(text) {
  let i = 0;
  return [...text].map(ch => ch === ' ' ? '<span class="sp"></span>' : `<span style="--c:${LOGO_COLORS[i % 7]};--r:${i % 2 ? 4 : -4}deg;--i:${i++}">${ch}</span>`).join('');
}
function renderHome() {
  document.body.dataset.mode = 'home';
  app.innerHTML = `<div class="home">
    <div class="brand"><div class="mascot">${art('urso')}</div><h1 class="logo" aria-label="Vamos Brincar!">${logoHTML('Vamos Brincar!')}</h1></div>
    <div class="grid">${GAMES.map((g, i) => `<button class="tile" data-i="${i}" style="--c:${g.c};--i:${i}"><svg class="ti art" viewBox="0 0 100 100" aria-hidden="true">${g.tile}</svg><span class="tl">${g.name}</span></button>`).join('')}</div>
  </div>
  <div class="corner l"><button class="rb sm" id="gear" aria-label="Área dos pais">${IC.gear}${RING}</button><small>Pais: manter premido</small></div>
  <div class="corner r"><button class="rb" id="album" aria-label="Autocolantes">${IC.album}<span class="badge">${S.stickers.length}</span></button><small>Autocolantes</small></div>`;
  $$('.tile').forEach(t => t.onclick = () => showGame(GAMES[+t.dataset.i]));
  $('#album').onclick = showAlbum;
  hold($('#gear'), 1500, showParents);
}
const showHome = () => go(renderHome);

function showGame(g) {
  go(() => {
    document.body.dataset.mode = 'game';
    app.innerHTML = `<div class="bar"><button class="rb" id="home" aria-label="Início">${IC.home}${RING}</button>${pipsHTML()}</div><div class="stage" id="stage"></div>`;
    const home = $('#home'); if (S.lockHome) hold(home, 900, showHome); else home.onclick = showHome;
    const stage = $('#stage');
    const fit = () => { stage.style.setProperty('--W', stage.clientWidth + 'px'); stage.style.setProperty('--H', stage.clientHeight + 'px'); };
    fit(); const ro = new ResizeObserver(fit); ro.observe(stage); onLeave(() => ro.disconnect());
    g.fn(stage);
  }, g.scene || 'day');
}

/* ---------- álbum de autocolantes ---------- */
function showAlbum() {
  go(() => {
    const have = new Set(S.stickers);
    app.innerHTML = `<div class="bar"><button class="rb" id="home" aria-label="Início">${IC.home}</button><div class="atitle">Autocolantes · ${have.size} de ${ITEMS.length}</div></div>
    <div class="album">${CATS.map(([c, name]) => `<h3>${name} <small>${byCat(c).filter(i => have.has(i.id)).length}/${byCat(c).length}</small></h3><div class="agrid">${byCat(c).map(it => have.has(it.id) ? `<button class="acell" data-id="${it.id}" aria-label="${it.n}">${art(it.id)}</button>` : `<div class="acell locked">${art(it.id, 'sil')}</div>`).join('')}</div>`).join('')}</div>`;
    $('#home').onclick = showHome;
    $$('.acell[data-id]').forEach(c => c.onclick = () => {
      const it = ITEMS.find(x => x.id === c.dataset.id), ov = document.createElement('div'); ov.className = 'ov';
      ov.innerHTML = `<div class="rays"></div><div class="unlock"><div class="stk">${art(it.id)}</div><p>${cap(it.n)}</p></div>`;
      ov.onclick = () => ov.remove(); fx.appendChild(ov);
    });
  }, 'studio');
}

/* ---------- área dos pais ---------- */
function showParents() {
  const ov = document.createElement('div'); ov.className = 'ov';
  const draw = () => {
    ov.innerHTML = `<div class="sheet"><button class="x" id="px" aria-label="Fechar">${IC.close}</button><h2>Área dos pais</h2>
      <div class="srow"><div><b>Proteger o botão Início</b><span>É preciso manter o botão premido para sair de um jogo.</span></div><button class="switch ${S.lockHome ? 'on' : ''}" id="pLock" aria-label="Proteger o botão Início"></button></div>
      <div class="srow"><div><b>Modo pequeninos</b><span>Os jogos ficam sempre nos níveis mais fáceis.</span></div><button class="switch ${S.easy ? 'on' : ''}" id="pEasy" aria-label="Modo pequeninos"></button></div>
      <div class="srow"><div><b>Recomeçar do início</b><span>Apaga os ${S.stickers.length} autocolantes e os níveis guardados neste dispositivo.</span></div><button class="btn" id="pReset">Apagar</button></div>
      <p class="tip">Para a criança não sair do jogo no iPad, use o Acesso Guiado: Definições → Acessibilidade → Acesso Guiado. Depois, com o jogo aberto, prima três vezes o botão lateral.</p></div>`;
    $('#px', ov).onclick = () => { ov.remove(); renderHome(); };
    $('#pLock', ov).onclick = () => { S.lockHome = !S.lockHome; save(); draw(); };
    $('#pEasy', ov).onclick = () => { S.easy = !S.easy; save(); draw(); };
    const r = $('#pReset', ov);
    r.onclick = () => {
      if (r.dataset.sure) { S.stickers = []; S.levels = {}; S.pips = 0; save(); draw(); }
      else { r.dataset.sure = 1; r.textContent = 'Tem a certeza? Tocar outra vez'; }
    };
  };
  draw(); fx.appendChild(ov);
}
