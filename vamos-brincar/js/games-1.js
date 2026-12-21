'use strict';
/* Vamos Brincar! — jogos (1): memória, formas, tamanhos, puzzle, cores, contar */

const isWide = stage => stage.clientWidth >= stage.clientHeight;

/* ---------- memória ---------- */
function gameMemory(stage) {
  const PAIRS = [2, 3, 4, 6], BACKS = ['#ff922b', '#339af0', '#40c057', '#9b5de5', '#f0453f', '#22b8cf'];
  function round() {
    const pairs = PAIRS[lv('mem', 3)];
    /* umas vezes um tema (só animais, só comida…), outras tudo misturado */
    const chosen = shuffle(Math.random() < .65 ? byCat(pick(CATS)[0]) : ITEMS).slice(0, pairs);
    const deck = shuffle([...chosen, ...chosen]), n = deck.length, wide = isWide(stage);
    const cols = n <= 4 ? 2 : n === 6 ? (wide ? 3 : 2) : n === 8 ? (wide ? 4 : 2) : (wide ? 4 : 3);
    stage.innerHTML = `<div class="mem" style="--cols:${cols};--rows:${Math.ceil(n / cols)};--bk:${pick(BACKS)}">${deck.map((a, i) => `<button class="card" data-i="${i}" style="--i:${i}" aria-label="Carta"><span class="inner"><span class="face back">${STAR}</span><span class="face front">${art(a.id)}</span></span></button>`).join('')}</div>`;
    const cards = $$('.card', stage); let open = [], lock = false, found = 0;
    Hint.arm(() => ({ at: cards.find(c => !c.classList.contains('flip')) }));
    cards.forEach(c => c.onclick = () => {
      if (lock || c.classList.contains('flip')) return;
      c.classList.add('flip'); open.push(c);
      if (open.length < 2) return;
      lock = true; const [x, y] = open;
      if (deck[+x.dataset.i] === deck[+y.dataset.i]) {
        later(() => {
          x.classList.add('match'); y.classList.add('match'); confetti(...centerOf(y), 8);
          found++; open = []; lock = false;
          if (found === pairs) { lvUp('mem'); later(() => win(stage).then(round), 600); }
        }, 450);
      } else later(() => { x.classList.remove('flip'); y.classList.remove('flip'); open = []; lock = false; }, 1200);
    });
  }
  round();
}

/* ---------- formas: arrastar cada forma para a sua sombra ---------- */
function gameShapes(stage) {
  const KS = [2, 3, 3, 4, 5];
  const sv = s => `<svg class="shape" viewBox="0 0 100 100" aria-hidden="true">${s.d}${s.d.replace(/^<(\w+)/, '<$1 class="gl"')}</svg>`;
  function round() {
    const k = KS[lv('formas', 4)], cols = shuffle(COLORS).slice(0, k);
    const items = shuffle(SHAPES).slice(0, k).map((s, i) => ({ ...s, c: cols[i], id: i }));
    stage.innerHTML = `<div class="two" style="--k:${k}"><div class="row">${items.map(s => `<div class="slot" data-id="${s.id}" style="--c:${s.c.hex}">${sv(s)}</div>`).join('')}</div>
      <div class="lbl" id="lbl"></div>
      <div class="row">${scramble(items).map(s => `<div class="piece" data-id="${s.id}" style="--c:${s.c.hex}">${sv(s)}</div>`).join('')}</div></div>`;
    const lbl = $('#lbl', stage), slotOf = id => $(`.slot[data-id="${id}"]`, stage); let placed = 0;
    Hint.arm(() => { const p = $('.piece:not(.gone)', stage); return p && { at: p, to: slotOf(p.dataset.id) }; });
    $$('.piece', stage).forEach(p => {
      const it = items[+p.dataset.id], slot = slotOf(it.id);
      drag(p, (x, y) => near(x, y, slot, .75) ? slot : null, () => {
        slot.classList.add('done'); label(lbl, cap(it.n)); placed++;
        if (placed === k) { lvUp('formas'); later(() => win(stage).then(round), 500); }
      });
    });
  }
  round();
}

/* ---------- tamanhos: do mais pequeno ao maior ---------- */
function gameSizes(stage) {
  const SC = [[.55, 1], [.5, .75, 1], [.5, .75, 1], [.4, .6, .8, 1]];
  let last = null;
  function round() {
    const sc = SC[lv('tam', 3)], k = sc.length, it = last = pick(ITEMS.filter(i => i !== last)), ids = sc.map((_, i) => i);
    stage.innerHTML = `<div class="two" style="--k:${k}"><div class="row end">${ids.map(i => `<div class="zslot" data-id="${i}" style="--s:${sc[i]}">${art(it.id, 'sil')}</div>`).join('')}</div>
      <div class="lbl" id="lbl"></div>
      <div class="row end">${scramble(ids).map(i => `<div class="zpiece" data-id="${i}" style="--s:${sc[i]}">${art(it.id)}</div>`).join('')}</div></div>`;
    const lbl = $('#lbl', stage), slotOf = id => $(`.zslot[data-id="${id}"]`, stage); let placed = 0;
    Hint.arm(() => { const p = $('.zpiece:not(.gone)', stage); return p && { at: p, to: slotOf(p.dataset.id) }; });
    $$('.zpiece', stage).forEach(p => {
      const slot = slotOf(p.dataset.id);
      drag(p, (x, y) => near(x, y, slot, .8) ? slot : null, () => {
        $('svg', slot).classList.remove('sil'); slot.classList.add('done'); placed++;
        label(lbl, +p.dataset.id === 0 ? 'Pequeno' : +p.dataset.id === k - 1 ? 'Grande' : 'Médio');
        if (placed === k) { lvUp('tam'); later(() => { label(lbl, cap(it.n)); win(stage).then(round); }, 500); }
      });
    });
  }
  round();
}

/* ---------- puzzle ---------- */
/* cada figura aparece num pequeno cenário: [fundo, primeiro plano] */
function sceneSVG(it) {
  const sc = it.sc || (it.cat === 'veiculo' ? 'estrada' : 'prado');
  const cloud = (x, y) => `<g fill="#fff" opacity=".9"><ellipse cx="${x}" cy="${y}" rx="11" ry="5"/><ellipse cx="${x + 5}" cy="${y - 4}" rx="7" ry="5"/></g>`;
  const sky = pick(['#bde0fe', '#cdeffd', '#d8f3ff', '#ffe5c2', '#e3dcff']);
  const hill = pick(['#95d5b2', '#a8e0a0', '#b5e48c']);
  const wave = (y, c) => `<path d="M0 ${y}q8-5 16 0t16 0t16 0t16 0t16 0t16 0t16 0V100H0Z" fill="${c}"/>`;
  switch (sc) {
    case 'mar': return [`<rect width="100" height="100" fill="${sky}"/><circle cx="85" cy="13" r="8" fill="#ffd766"/>${cloud(18, 16)}${wave(70, '#74c0fc')}`, wave(84, '#4dabf7')];
    case 'fundo': return [`<rect width="100" height="100" fill="#9bdcff"/><rect y="60" width="100" height="40" fill="#7cc8f8"/><circle cx="14" cy="18" r="3" fill="#fff" opacity=".7"/><circle cx="20" cy="30" r="2" fill="#fff" opacity=".7"/><circle cx="86" cy="24" r="4" fill="#fff" opacity=".7"/><path d="M0 90Q26 82 52 90T100 88V100H0Z" fill="#f7e3b5"/>`, `<path d="M10 100Q6 88 11 80Q16 88 12 100ZM90 100Q86 90 91 82Q96 90 92 100Z" fill="#3fa34d"/>`];
    case 'noite': return [`<rect width="100" height="100" fill="#33427a"/>${[[12, 14], [30, 8], [84, 12], [92, 34], [8, 44], [70, 6]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.600" fill="#fff8c4"/>`).join('')}<ellipse cx="50" cy="106" rx="74" ry="22" fill="#4c7a5c"/>`, ''];
    case 'ceu': return [`<rect width="100" height="100" fill="${sky}"/>${cloud(16, 20)}${cloud(78, 14)}${cloud(84, 84)}${cloud(12, 78)}`, ''];
    case 'estrada': return [`<rect width="100" height="100" fill="${sky}"/><circle cx="86" cy="13" r="9" fill="#ffd766"/>${cloud(18, 16)}<ellipse cx="50" cy="96" rx="72" ry="22" fill="${hill}"/><rect y="84" width="100" height="16" fill="#8d99ae"/><path d="M4 92h14M30 92h14M56 92h14M82 92h14" stroke="#fff" stroke-width="2.200"/>`, ''];
    default: return [`<rect width="100" height="100" fill="${sky}"/><circle cx="86" cy="13" r="9" fill="#ffd766"/>${cloud(18, 16)}<ellipse cx="50" cy="104" rx="72" ry="24" fill="${hill}"/><ellipse cx="50" cy="91" rx="28" ry="4" fill="#4a3b2a" opacity=".15"/>`, ''];
  }
}
function gamePuzzle(stage) {
  const LV = [[2, 1], [1, 2], [3, 1], [2, 2], [3, 2]];
  let last = null;
  function round() {
    const it = last = pick(ITEMS.filter(i => i !== last)), [nx, ny] = LV[lv('puz', 4)], pw = 100 / nx, ph = 100 / ny;
    const [bg, fg] = sceneSVG(it), img = `${bg}<g transform="translate(12 10) scale(.76)">${ART[it.id]}</g>${fg}`;
    const parts = []; for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) parts.push({ id: parts.length, x: x * pw, y: y * ph });
    const view = p => `<svg class="art" viewBox="${p.x} ${p.y} ${pw} ${ph}" preserveAspectRatio="none" aria-hidden="true">${img}</svg>`;
    stage.innerHTML = `<div class="puz"><div class="board" id="board"><svg class="art ghost" viewBox="0 0 100 100" aria-hidden="true">${img}</svg>${parts.map(p => `<div class="pslot" data-id="${p.id}" style="left:${p.x}%;top:${p.y}%;width:${pw}%;height:${ph}%"></div>`).join('')}</div>
      <div class="tray">${scramble(parts).map(p => `<div class="pp" data-id="${p.id}" style="width:calc(var(--B)*${pw / 100});height:calc(var(--B)*${ph / 100})">${view(p)}</div>`).join('')}</div></div>`;
    const board = $('#board', stage), slotOf = id => $(`.pslot[data-id="${id}"]`, stage); let placed = 0;
    Hint.arm(() => { const p = $('.pp:not(.gone)', stage); return p && { at: p, to: slotOf(p.dataset.id) }; });
    $$('.pp', stage).forEach(el => {
      const p = parts[+el.dataset.id], slot = slotOf(p.id);
      drag(el, (x, y) => near(x, y, slot, .62) ? slot : null, () => {
        slot.innerHTML = view(p); slot.classList.add('done'); placed++;
        if (placed === parts.length) { lvUp('puz'); later(() => { board.classList.add('full'); win(board).then(round); }, 350); }
      });
    });
  }
  round();
}

/* ---------- cores: encontrar o objeto da mesma cor ---------- */
function gameColors(stage) {
  const NS = [2, 3, 3, 4], KINDS = Object.keys(TINT);
  let last = null;
  function round() {
    const n = NS[lv('cores', 3)], kind = pick(KINDS);
    let opts, target; do { opts = shuffle(COLORS).slice(0, n); target = pick(opts); } while (target === last); last = target;
    stage.innerHTML = `<div class="choice"><div class="ask" id="ask"><div class="askpic">${tint(kind, target.hex)}</div><span>${cap(target.m)}</span></div>
      <div class="opts" style="--n:${n}">${opts.map((c, i) => `<button class="opt float" data-i="${i}" style="--d:${-i * .7}s" aria-label="${c.m}">${tint(kind, c.hex)}</button>`).join('')}</div></div>`;
    const btns = $$('.opt', stage), ask = $('#ask', stage); let done = false;
    Hint.arm(() => ({ at: btns[opts.indexOf(target)] }));
    btns.forEach(b => b.onclick = () => {
      if (done) return;
      if (opts[+b.dataset.i] === target) { done = true; b.classList.add('yes'); lvUp('cores'); later(() => win(b).then(round), 300); }
      else { b.classList.add('no'); restart(ask, 'bounce'); }
    });
  }
  round();
}

/* ---------- contar ---------- */
function gameCount(stage) {
  const RANGE = [[1, 3], [1, 4], [2, 5], [3, 6]];
  let last = null, lastN = 0;
  function round() {
    const t = last = pick(ITEMS.filter(i => !i.nc && i !== last)), [a, b] = RANGE[lv('contar', 3)];
    let N; do { N = randi(a, b); } while (N === lastN && b > a); lastN = N;
    const rows = N <= 3 ? 1 : isWide(stage) ? (N <= 4 ? 1 : 2) : Math.ceil(N / 2), cols = Math.ceil(N / rows), nums = t.f ? NUM_F : NUM_M;
    stage.innerHTML = `<div class="count" style="--cols:${cols};--rows:${rows}"><div class="numrow"><div class="num" id="num"></div><div class="dots">${'<i></i>'.repeat(N)}</div></div>
      <div class="items">${Array.from({ length: N }, (_, i) => `<button class="item" style="--i:${i}" aria-label="${bare(t.n)}">${art(t.id)}</button>`).join('')}</div>
      <div class="lbl" id="lbl"></div></div>`;
    const num = $('#num', stage), lbl = $('#lbl', stage), dots = $$('.dots i', stage), items = $$('.item', stage); let c = 0;
    Hint.arm(() => ({ at: items.find(i => !i.classList.contains('on')) }));
    items.forEach(it => it.onclick = () => {
      if (it.classList.contains('on')) return;
      c++; it.style.animationDelay = '0s'; it.classList.add('on'); it.insertAdjacentHTML('beforeend', `<b>${c}</b>`);
      dots[c - 1].classList.add('on'); num.textContent = c; restart(num, 'bounce'); label(lbl, cap(nums[c - 1]));
      if (c === N) { lvUp('contar'); later(() => { label(lbl, `${cap(nums[N - 1])} ${N === 1 ? bare(t.n) : t.p}`); win(num).then(round); }, 700); }
    });
  }
  round();
}
