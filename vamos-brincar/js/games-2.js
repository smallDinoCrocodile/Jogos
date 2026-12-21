'use strict';
/* Vamos Brincar! — jogos (2): sombras, iguais, cucu, bolhas, pintar, desenhar */

/* escolhe n figuras diferentes; nos níveis altos vêm todas da mesma família, o que é mais difícil */
function options(n, sameCat, last) {
  const target = pick(ITEMS.filter(i => i !== last));
  const pool = (sameCat ? byCat(target.cat) : ITEMS).filter(i => i !== target);
  return { target, opts: shuffle([target, ...shuffle(pool).slice(0, n - 1)]) };
}

/* ---------- sombras e iguais: o mesmo esqueleto, com perguntas diferentes ---------- */
function choiceGame(stage, key, shadow) {
  const NS = [2, 3, 3, 4];
  let last = null;
  function round() {
    const L = lv(key, 3), n = NS[L], { target, opts } = options(n, L >= 2, last); last = target;
    stage.innerHTML = `<div class="choice"><div class="ask ${shadow ? 'big' : 'card'}" id="ask">${art(target.id, shadow ? 'sil' : '')}</div><div class="lbl" id="lbl"></div>
      <div class="opts" style="--n:${n}">${opts.map((a, i) => `<button class="opt" data-i="${i}" aria-label="${a.n}">${art(a.id)}</button>`).join('')}</div></div>`;
    const btns = $$('.opt', stage), ask = $('#ask', stage), lbl = $('#lbl', stage); let done = false;
    Hint.arm(() => ({ at: btns[opts.indexOf(target)] }));
    btns.forEach(b => b.onclick = () => {
      if (done) return;
      if (opts[+b.dataset.i] !== target) { b.classList.add('no'); return; }
      done = true; b.classList.add('yes'); $('svg', ask).classList.remove('sil'); restart(ask, 'bounce'); label(lbl, cap(target.n));
      lvUp(key); later(() => win(ask).then(round), 500);
    });
  }
  round();
}
const gameShadows = stage => choiceGame(stage, 'sombras', true);
const gameSame = stage => choiceGame(stage, 'iguais', false);

/* ---------- cucu: quem está escondido? ---------- */
const COVERS = [
  glossify(`<path class="o" d="M6 92Q-2 72 12 64Q10 46 28 48Q34 32 52 42Q68 32 76 50Q94 48 90 68Q102 78 94 92Z" fill="#40c057"/><path d="M26 66q6-6 12 0M58 60q6-6 12 0M44 80q6-6 12 0" fill="none" stroke="#2c7a3a" stroke-width="3" stroke-linecap="round"/><circle cx="24" cy="80" r="3.500" fill="#f0453f"/><circle cx="76" cy="76" r="3.500" fill="#f0453f"/>`),
  glossify(`<path class="o" d="M50 5C28 5 13 40 13 60C13 83 30 95 50 95C70 95 87 83 87 60C87 40 72 5 50 5Z" fill="#fff8e7"/><path d="M15 52 26 44 38 54 50 44 62 54 74 44 85 52" fill="none" stroke="#ff922b" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="36" cy="74" r="5" fill="#339af0"/><circle cx="64" cy="74" r="5" fill="#ff8fc7"/><circle cx="50" cy="26" r="4.500" fill="#40c057"/>`),
  null, null /* cogumelo e nuvem vêm do catálogo */
];
const coverSVG = i => i < 2 ? `<svg class="art" viewBox="0 0 100 100" aria-hidden="true">${COVERS[i]}</svg>` : art(i === 2 ? 'cogumelo' : 'nuvem');
function gamePeek(stage) {
  const NS = [3, 4, 5, 6];
  function round() {
    const N = NS[lv('cucu', 3)], cover = randi(0, 3);
    const hidden = shuffle(ITEMS.filter(i => i.id !== 'cogumelo' && i.id !== 'nuvem')).slice(0, N);
    const rows = isWide(stage) ? (N <= 4 ? 1 : 2) : Math.ceil(N / 2), cols = Math.ceil(N / rows);
    stage.innerHTML = `<div class="peek" style="--cols:${cols};--rows:${rows}"><div class="spots">${hidden.map((h, i) => `<button class="spot" data-i="${i}" style="--d:${(i * .7 + rand(0, .5)).toFixed(1)}s" aria-label="Esconderijo"><span class="hid">${art(h.id)}</span><span class="cov">${coverSVG(cover)}</span></button>`).join('')}</div><div class="lbl" id="lbl"></div></div>`;
    const lbl = $('#lbl', stage), spots = $$('.spot', stage); let found = 0;
    Hint.arm(() => ({ at: spots.find(s => !s.classList.contains('open')) }));
    spots.forEach(s => s.onclick = () => {
      const h = hidden[+s.dataset.i]; label(lbl, cap(h.n));
      if (s.classList.contains('open')) { restart($('.hid', s), 'bounce'); return; }
      s.classList.add('open'); found++; later(() => confetti(...centerOf(s), 8), 250);
      if (found === N) { lvUp('cucu'); later(() => win(stage).then(round), 1400); }
    });
  }
  round();
}

/* ---------- bolhas: jogo livre e calmo ---------- */
function gameBubbles(stage) {
  let alive = true, pops = 0;
  onLeave(() => { alive = false; });
  stage.insertAdjacentHTML('beforeend', [6, 14, 80, 90].map((x, i) => `<i class="weed" style="left:${x}%;height:${14 + (i % 2) * 8}vh;animation-delay:${-i}s"></i>`).join(''));
  const sea = byCat('bicho').map(i => i.id);
  function spawn() {
    if (!alive) return;
    if ($$('.bubble:not(.popped)', stage).length < 9) {
      const b = document.createElement('button'), s = randi(104, 184), gold = Math.random() < .08;
      const inside = gold ? 'estrela' : Math.random() < .5 ? null : Math.random() < .5 ? pick(sea) : pick(ITEMS).id;
      b.className = 'bubble' + (gold ? ' gold' : ''); b.setAttribute('aria-label', 'Bolha');
      b.style.cssText = `--s:${s}px;left:${rand(2, 86)}%;--t:${rand(7, 12).toFixed(1)}s;--sway:${randi(-70, 70)}px`;
      b.innerHTML = `<span class="bb">${inside ? art(inside) : ''}</span>`;
      b.addEventListener('pointerdown', e => {
        e.preventDefault(); if (b.classList.contains('popped')) return;
        b.classList.add('popped'); pops++;
        confetti(...centerOf(b), gold ? 26 : 7, gold ? ['#ffd43b', '#ffe066', '#fff3bf'] : ['#fff', '#d0ebff', '#a5d8ff']);
        setTimeout(() => b.remove(), 260);
        if (gold || pops % 10 === 0) award();
      });
      b.addEventListener('animationend', e => { if (e.animationName === 'rise') b.remove(); });
      stage.appendChild(b);
    }
    later(spawn, randi(520, 950));
  }
  spawn();
}

/* ---------- paleta partilhada por pintar e desenhar ---------- */
function palette(sel, onPick, rainbow) {
  const list = rainbow ? [...PAINT_COLORS, { hex: '', m: 'arco-íris', rainbow: 1 }] : PAINT_COLORS;
  const el = document.createElement('div'); el.className = 'pal';
  el.innerHTML = list.map((c, i) => `<button class="sw${c.rainbow ? ' rainbow' : ''}${i === sel ? ' sel' : ''}" data-i="${i}" style="--c:${c.hex}" aria-label="${c.m}"></button>`).join('');
  $$('.sw', el).forEach(b => b.onclick = () => { $$('.sw', el).forEach(x => x.classList.remove('sel')); b.classList.add('sel'); onPick(list[+b.dataset.i]); });
  return el;
}

/* ---------- pintar: tocar numa zona para lhe dar cor ---------- */
function gamePaint(stage) {
  let idx = randi(0, PAGES.length - 1), color = PAINT_COLORS[0];
  stage.innerHTML = `<div class="paint"><div class="pic" id="pic"></div><div class="tools" id="tools"><div class="trow">
    <button class="rb sm" id="prv" aria-label="Desenho anterior">${IC.prev}</button><button class="rb sm" id="clr" aria-label="Limpar">${IC.sponge}</button><button class="rb sm" id="nxt" aria-label="Desenho seguinte">${IC.next}</button></div></div></div>`;
  const pic = $('#pic', stage), tools = $('#tools', stage), nxt = $('#nxt', stage);
  tools.prepend(palette(0, c => color = c));
  function load() {
    const P = PAGES[idx]; let done = false;
    pic.innerHTML = `<svg viewBox="0 0 400 400" role="img" aria-label="${P.n}">${P.svg}</svg>`; nxt.classList.remove('pulse');
    const parts = $$('.p', pic);
    Hint.arm(() => ({ at: parts.find(x => !x.dataset.f) }));
    pic.onpointerdown = e => {
      const t = e.target; if (!t.classList || !t.classList.contains('p')) return;
      t.style.fill = color.hex; t.dataset.f = 1; confetti(e.clientX, e.clientY, 5, [color.hex]);
      if (!done && parts.every(x => x.dataset.f)) { done = true; later(() => { win(pic); nxt.classList.add('pulse'); }, 400); }
    };
  }
  nxt.onclick = () => { idx = (idx + 1) % PAGES.length; load(); };
  $('#prv', stage).onclick = () => { idx = (idx + PAGES.length - 1) % PAGES.length; load(); };
  $('#clr', stage).onclick = load;
  load();
}

/* ---------- desenhar: pintar com o dedo e carimbar figuras ---------- */
function gameDraw(stage) {
  let color = PAINT_COLORS[1], stamp = null, hue = 0;
  stage.innerHTML = `<div class="draw"><div class="dmain"><div class="canvas-box" id="box"><canvas id="cv"></canvas></div><div class="stamps" id="stamps"></div></div><div class="side" id="side"></div></div>`;
  const box = $('#box', stage), cv = $('#cv', stage), ctx = cv.getContext('2d'), side = $('#side', stage), tray = $('#stamps', stage);
  const pal = palette(1, c => { color = c; stamp = null; $$('.stp', tray).forEach(x => x.classList.remove('sel')); }, true);
  side.appendChild(pal);
  side.insertAdjacentHTML('beforeend', `<button class="rb sm" id="clr" aria-label="Folha nova">${IC.sponge}</button>`);
  const imgs = {};
  const imgOf = id => imgs[id] || (imgs[id] = Object.assign(new Image(), { src: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(standalone(id)) }));
  function deal() {
    stamp = null;
    tray.innerHTML = shuffle(ITEMS).slice(0, 6).map(it => `<button class="stp" data-id="${it.id}" aria-label="${it.n}">${art(it.id)}</button>`).join('');
    $$('.stp', tray).forEach(b => {
      imgOf(b.dataset.id);
      b.onclick = () => { stamp = b.dataset.id; $$('.stp', tray).forEach(x => x.classList.toggle('sel', x === b)); $$('.sw', pal).forEach(x => x.classList.remove('sel')); };
    });
  }
  function size() {
    const dpr = Math.min(devicePixelRatio || 1, 2), w = box.clientWidth, h = box.clientHeight; if (!w || !h) return;
    const old = document.createElement('canvas'); old.width = cv.width; old.height = cv.height; old.getContext('2d').drawImage(cv, 0, 0);
    cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.lineCap = ctx.lineJoin = 'round';
    ctx.drawImage(old, 0, 0, old.width / dpr, old.height / dpr);
  }
  const ro = new ResizeObserver(size); ro.observe(box); onLeave(() => ro.disconnect());
  const pts = new Map();
  const pos = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const ink = () => { if (color.rainbow) { hue = (hue + 4) % 360; return `hsl(${hue} 85% 58%)`; } return color.hex; };
  function stampAt(x, y) {
    const im = imgOf(stamp), z = Math.min(box.clientWidth, box.clientHeight) * .24, a = rand(-.22, .22);
    const put = () => { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.drawImage(im, -z / 2, -z / 2, z, z); ctx.restore(); };
    if (im.complete && im.naturalWidth) put(); else im.addEventListener('load', put, { once: true });
  }
  cv.addEventListener('pointerdown', e => {
    e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (_) {}
    const p = pos(e);
    if (stamp) { stampAt(p[0], p[1]); return; }
    pts.set(e.pointerId, p); ctx.fillStyle = ink(); ctx.beginPath(); ctx.arc(p[0], p[1], 14, 0, Math.PI * 2); ctx.fill();
  });
  cv.addEventListener('pointermove', e => {
    const a = pts.get(e.pointerId); if (!a) return; const b = pos(e);
    ctx.strokeStyle = ink(); ctx.lineWidth = 28; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    pts.set(e.pointerId, b);
  });
  const end = e => pts.delete(e.pointerId);
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  $('#clr', stage).onclick = () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height); ctx.restore(); deal(); };
  deal();
}
