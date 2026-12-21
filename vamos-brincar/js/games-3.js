'use strict';
/* Vamos Brincar! — jogos (3): diferente, dar de comer, lanterna, arrumar, metades, jardim */

/* ---------- diferente: qual é a figura que não é igual às outras? ---------- */
function gameOdd(stage) {
  const NS = [3, 4, 4, 5];
  let last = null;
  function round() {
    const L = lv('diferente', 3), n = NS[L], base = last = pick(ITEMS.filter(i => i !== last));
    const odd = pick((L >= 2 ? byCat(base.cat) : ITEMS.filter(i => i.cat !== base.cat)).filter(i => i !== base));
    const pos = randi(0, n - 1), opts = Array.from({ length: n }, (_, i) => i === pos ? odd : base);
    stage.innerHTML = `<div class="choice"><div class="lbl on" id="lbl">Qual é diferente?</div>
      <div class="opts" style="--n:${n}">${opts.map((a, i) => `<button class="opt" data-i="${i}" aria-label="${a.n}">${art(a.id)}</button>`).join('')}</div></div>`;
    const btns = $$('.opt', stage), lbl = $('#lbl', stage); let done = false;
    Hint.arm(() => ({ at: btns[pos] }));
    btns.forEach(b => b.onclick = () => {
      if (done) return;
      if (+b.dataset.i !== pos) { b.classList.add('no'); return; }
      done = true; b.classList.add('yes'); label(lbl, cap(odd.n));
      lvUp('diferente'); later(() => win(b).then(round), 500);
    });
  }
  round();
}

/* ---------- dar de comer: cada animal com a sua comida ---------- */
const FEED = [['coelho', 'cenoura'], ['macaco', 'banana'], ['rato', 'queijo'], ['urso', 'mel'], ['gato', 'leite'], ['galinha', 'milho'], ['cavalo', 'maca'],
  ['pinguim', 'peixe'], ['foca', 'peixe'], ['girafa', 'folha'], ['coala', 'folha'], ['lagarta', 'folha'], ['esquilo', 'bolota'], ['abelha', 'flor'],
  ['borboleta', 'flor'], ['ursopolar', 'peixe'], ['hamster', 'bolacha'], ['porco', 'batata'], ['elefante', 'melancia'], ['passaro', 'minhoca']].filter(([a, f]) => ART[a] && ART[f]);
function gameFeed(stage) {
  const NEED = [1, 2, 2, 3], EXTRA = [1, 2, 2, 3];
  let last = null;
  function round() {
    const L = lv('comer', 3), need = NEED[L], pair = last = pick(FEED.filter(p => p !== last)), who = ITEMS.find(i => i.id === pair[0]);
    const pool = ITEMS.filter(i => i.id !== pair[1] && i.id !== pair[0] && (L >= 2 ? i.cat === 'comida' : ['coisa', 'roupa', 'veiculo', 'casa'].includes(i.cat)));
    const things = shuffle([...Array(need).fill(pair[1]), ...shuffle(pool).slice(0, EXTRA[L]).map(i => i.id)]), n = things.length;
    stage.innerHTML = `<div class="two"><div class="feeder" id="fd">${art(who.id)}</div><div class="lbl" id="lbl"></div>
      <div class="tray3" style="--n:${n};--rows:1">${things.map(id => `<div class="tp3" data-id="${id}">${art(id)}</div>`).join('')}</div></div>`;
    const fd = $('#fd', stage), lbl = $('#lbl', stage), ps = $$('.tp3', stage); let fed = 0;
    label(lbl, `${cap(who.n)} tem fome!`);
    Hint.arm(() => ({ at: ps.find(p => p.dataset.id === pair[1] && !p.classList.contains('gone') && !p.dataset.busy), to: fd }));
    ps.forEach(p => drag(p, (x, y) => {
      if (!near(x, y, fd, .75)) return null;
      if (p.dataset.id !== pair[1]) { restart(fd, 'wiggle'); label(lbl, `${cap(who.n)} não come isso.`); return null; }
      return fd;
    }, () => {
      fed++; restart(fd, 'bounce'); const [x, y] = centerOf(fd); confetti(x, y, 8, ['#ff8fc7', '#f0453f', '#ffd43b']); label(lbl, 'Nham, nham!');
      if (fed === need) { lvUp('comer'); later(() => { label(lbl, `${cap(who.n)} ficou feliz!`); win(fd).then(round); }, 500); }
    }));
  }
  round();
}

/* ---------- lanterna: procurar no escuro ---------- */
function gameTorch(stage) {
  const NS = [2, 3, 3, 4];
  function round() {
    const n = NS[lv('lanterna', 3)], wide = isWide(stage), cols = wide ? 4 : 2, rows = wide ? 2 : 4;
    const cells = shuffle(Array.from({ length: cols * rows }, (_, i) => i)).slice(0, n), who = shuffle(ITEMS.filter(i => i.cat === 'animal' || i.cat === 'bicho')).slice(0, n);
    stage.innerHTML = `<div class="torch" id="tc">${Array.from({ length: 14 }, () => `<i class="tst" style="left:${rand(3, 97).toFixed(1)}%;top:${rand(3, 97).toFixed(1)}%;--d:${rand(0, 3).toFixed(1)}s"></i>`).join('')}
      ${who.map((a, i) => { const c = cells[i], cx = (c % cols + .5) / cols * 100 + rand(-4, 4), cy = 16 + (Math.floor(c / cols) + .5) / rows * 80 + rand(-3, 3); return `<div class="hidea" data-i="${i}" style="left:${cx.toFixed(1)}%;top:${cy.toFixed(1)}%">${art(a.id)}</div>`; }).join('')}
      <div class="dark"></div><div class="found">${who.map((a, i) => `<span data-i="${i}">${art(a.id, 'sil')}</span>`).join('')}</div></div>`;
    const tc = $('#tc', stage), hs = $$('.hidea', stage); let got = 0, done = false;
    Hint.arm(() => ({ at: hs.find(h => !h.classList.contains('ok')) }));
    const move = e => {
      if (done) return;
      const r = tc.getBoundingClientRect(); tc.style.setProperty('--x', (e.clientX - r.left) + 'px'); tc.style.setProperty('--y', (e.clientY - r.top) + 'px');
      hs.forEach(h => {
        if (h.classList.contains('ok')) return;
        const [hx, hy] = centerOf(h); if (Math.hypot(hx - e.clientX, hy - e.clientY) > h.offsetWidth * .55) return;
        h.classList.add('ok'); got++; confetti(hx, hy, 8);
        const s = $(`.found span[data-i="${h.dataset.i}"]`, tc); $('svg', s).classList.remove('sil'); restart(s, 'bounce');
        if (got === n) { done = true; lvUp('lanterna'); tc.classList.add('lit'); later(() => win(tc).then(round), 700); }
      });
    };
    tc.addEventListener('pointerdown', move); tc.addEventListener('pointermove', move);
  }
  round();
}

/* ---------- arrumar: cada coisa na caixa da sua cor ---------- */
function gameSort(stage) {
  const LV = [[2, 2], [2, 3], [3, 2], [3, 3]], KINDS = Object.keys(TINT);
  function round() {
    const [k, per] = LV[lv('arrumar', 3)], cols = shuffle(COLORS.slice(0, 4)).slice(0, k), total = k * per, rows = total > 5 ? 2 : 1;
    const things = shuffle(cols.flatMap((c, ci) => Array.from({ length: per }, () => ({ ci, kind: pick(KINDS) }))));
    stage.innerHTML = `<div class="two"><div class="row">${cols.map((c, i) => `<div class="bin" data-i="${i}" style="--c:${c.hex};--k:${k}"></div>`).join('')}</div><div class="lbl" id="lbl"></div>
      <div class="tray3" style="--n:${Math.ceil(total / rows)};--rows:${rows}">${things.map(t => `<div class="tp3" data-c="${t.ci}" data-k="${t.kind}">${tint(t.kind, cols[t.ci].hex)}</div>`).join('')}</div></div>`;
    const bins = $$('.bin', stage), lbl = $('#lbl', stage), ps = $$('.tp3', stage); let put = 0;
    label(lbl, 'Arruma por cores.');
    Hint.arm(() => { const p = ps.find(x => !x.classList.contains('gone') && !x.dataset.busy); return p && { at: p, to: bins[+p.dataset.c] }; });
    ps.forEach(p => drag(p, (x, y) => {
      const b = bins.find(z => near(x, y, z, .8)); if (!b) return null;
      if (b.dataset.i !== p.dataset.c) { restart(b, 'wiggle'); return null; }
      return b;
    }, b => {
      b.insertAdjacentHTML('beforeend', tint(p.dataset.k, cols[+p.dataset.c].hex)); restart(b, 'bounce'); label(lbl, cap(cols[+p.dataset.c].m)); put++;
      if (put === total) { lvUp('arrumar'); later(() => { label(lbl, 'Tudo arrumado!'); win(stage).then(round); }, 500); }
    }));
  }
  round();
}

/* ---------- metades: juntar as duas partes da figura ---------- */
function gameHalves(stage) {
  const KS = [2, 2, 3, 3];
  let last = [];
  function round() {
    const L = lv('metades', 3), k = KS[L], first = pick(ITEMS.filter(i => !last.includes(i)));
    const its = last = [first, ...shuffle((L >= 2 ? byCat(first.cat) : ITEMS).filter(i => i !== first)).slice(0, k - 1)];
    stage.innerHTML = `<div class="two" style="--k:${k}"><div class="row">${its.map((a, i) => `<div class="hslot" data-i="${i}"><div class="hl">${art(a.id)}</div><div class="hr">${art(a.id, 'sil')}</div></div>`).join('')}</div>
      <div class="lbl" id="lbl"></div>
      <div class="row">${scramble(its.map((_, i) => i)).map(i => `<div class="hpiece" data-i="${i}">${art(its[i].id)}</div>`).join('')}</div></div>`;
    const lbl = $('#lbl', stage), slotOf = i => $(`.hslot[data-i="${i}"]`, stage); let placed = 0;
    Hint.arm(() => { const p = $('.hpiece:not(.gone)', stage); return p && { at: p, to: $('.hr', slotOf(p.dataset.i)) }; });
    $$('.hpiece', stage).forEach(p => {
      const slot = slotOf(p.dataset.i), target = $('.hr', slot);
      drag(p, (x, y) => near(x, y, target, .95) ? target : null, () => {
        slot.innerHTML = art(its[+p.dataset.i].id); slot.classList.add('done'); label(lbl, cap(its[+p.dataset.i].n)); placed++;
        if (placed === k) { lvUp('metades'); later(() => win(stage).then(round), 600); }
      });
    });
  }
  round();
}

/* ---------- jardim: tocar para regar e ver crescer ---------- */
function gameGarden(stage) {
  const NS = [3, 4, 4, 5], PLANTS = ['flor', 'tulipa', 'girassol', 'arvore', 'cato', 'pinheiro', 'palmeira', 'cogumelo', 'trevo'].filter(id => ART[id]), G = [0, .34, .66, 1];
  function round() {
    const n = NS[lv('jardim', 3)], pl = shuffle(PLANTS).slice(0, n);
    stage.innerHTML = `<div class="gard"><div class="lbl" id="lbl"></div><div class="garden" style="--n:${n}">${pl.map((id, i) => `<button class="pot" data-i="${i}" data-g="0" aria-label="Vaso"><span class="plant">${art(id)}</span><span class="soil"></span></button>`).join('')}</div></div>`;
    const pots = $$('.pot', stage), lbl = $('#lbl', stage); let grown = 0;
    label(lbl, 'Toca para regar as sementes.');
    Hint.arm(() => ({ at: pots.find(p => +p.dataset.g < 3) }));
    pots.forEach(p => p.addEventListener('pointerdown', () => {
      const g = +p.dataset.g; if (g >= 3) { restart($('.plant', p), 'bounce'); return; }
      p.dataset.g = g + 1; $('.plant', p).style.setProperty('--g', G[g + 1]);
      const d = document.createElement('span'); d.className = 'drop'; d.innerHTML = art('gota'); p.appendChild(d); setTimeout(() => d.remove(), 600);
      if (g + 1 < 3) return;
      const it = ITEMS.find(x => x.id === pl[+p.dataset.i]); label(lbl, cap(it.n)); const [x, y] = centerOf(p); confetti(x, y, 8); grown++;
      if (grown === n) {
        lvUp('jardim');
        later(() => { label(lbl, 'Que jardim tão bonito!'); $('.gard', stage).insertAdjacentHTML('beforeend', `<span class="fly1">${art('borboleta')}</span><span class="fly2">${art('abelha')}</span>`); win(stage).then(round); }, 600);
      }
    }));
  }
  round();
}
