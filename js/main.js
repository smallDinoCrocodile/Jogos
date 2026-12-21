'use strict';
/* Vamos Brincar! — lista de jogos e arranque */

const g = (id, x, y, s, cls = '') => `<g class="${cls}" transform="translate(${x} ${y}) scale(${s})">${RAW[id]}</g>`;
const TILES = {
  mem: `<g transform="rotate(-10 30 50)"><rect class="o" x="6" y="22" width="44" height="58" rx="10" fill="#ff922b"/><polygon points="${starPts(28, 52, 13, 5.5)}" fill="#fff" opacity=".9"/></g><g transform="rotate(8 70 50)"><rect class="o" x="46" y="20" width="46" height="60" rx="10" fill="#fff"/>${g('urso', 49, 30, .4)}</g>`,
  formas: `<circle class="o" cx="32" cy="36" r="20" fill="#f0453f"/><rect class="o" x="52" y="16" width="36" height="36" rx="5" fill="#339af0"/><polygon class="o" points="50,50 78,92 22,92" fill="#ffd43b"/>`,
  tam: `${g('estrela', 2, 58, .34)}${g('estrela', 26, 40, .48)}${g('estrela', 40, 0, .6)}`,
  puzzle: `<rect class="o" x="8" y="8" width="40" height="40" rx="6" fill="#f0453f"/><rect class="o" x="52" y="8" width="40" height="40" rx="6" fill="#ffd43b"/><rect class="o" x="8" y="52" width="40" height="40" rx="6" fill="#339af0"/><rect class="o" x="60" y="58" width="40" height="40" rx="6" fill="#40c057" transform="rotate(12 80 78)"/>`,
  cores: `<path d="M28 60Q40 80 50 96M50 52V96M72 62Q60 80 50 96" stroke="#8a7a66" stroke-width="2.500" fill="none"/><ellipse class="o" cx="26" cy="40" rx="17" ry="21" fill="#f0453f"/><ellipse class="o" cx="74" cy="42" rx="17" ry="21" fill="#40c057"/><ellipse class="o" cx="50" cy="30" rx="18" ry="22" fill="#339af0"/>`,
  contar: `${g('maca', 2, 46, .48)}${g('maca', 50, 46, .48)}${g('maca', 26, 2, .48)}`,
  sombras: `${g('coelho', -4, 6, .62, 'sil')}${g('coelho', 40, 34, .62)}`,
  iguais: `${g('gato', -2, 24, .52)}${g('gato', 50, 24, .52)}`,
  cucu: `${g('urso', 22, 0, .56)}<path class="o" d="M6 94Q-2 74 12 66Q10 48 28 50Q34 36 52 44Q68 36 76 52Q94 50 90 70Q102 80 94 94Z" fill="#40c057"/><circle cx="26" cy="80" r="3.500" fill="#f0453f"/><circle cx="74" cy="76" r="3.500" fill="#f0453f"/>`,
  bolhas: `<circle cx="36" cy="58" r="28" fill="#fff" fill-opacity=".55" stroke="#fff" stroke-width="4"/><circle cx="74" cy="30" r="16" fill="#fff" fill-opacity=".55" stroke="#fff" stroke-width="4"/><circle cx="78" cy="74" r="11" fill="#fff" fill-opacity=".55" stroke="#fff" stroke-width="4"/><circle cx="26" cy="46" r="6" fill="#fff"/><circle cx="69" cy="25" r="3.500" fill="#fff"/>${g('peixe', 18, 42, .36)}`,
  pintar: `<path d="M12 78Q30 60 44 76T78 70" fill="none" stroke="#339af0" stroke-width="9" stroke-linecap="round"/><g transform="rotate(35 56 40)"><rect class="o" x="44" y="0" width="24" height="56" rx="4" fill="#f0453f"/><rect x="46" y="12" width="20" height="8" fill="#fff" opacity=".6"/><path class="o" d="M44 56H68L56 80Z" fill="#f7d6b5"/><path d="M51.500 71 56 80 60.500 71Z" fill="#f0453f"/></g>`,
  desenhar: `<path class="o" d="M50 10C24 10 6 30 8 54c2 20 20 36 42 36c10 0 11-8 7-14c-4-6 2-12 10-10c14 4 25-4 25-18C92 28 76 10 50 10Z" fill="#f7d6b5"/><circle cx="30" cy="40" r="8" fill="#f0453f"/><circle cx="50" cy="28" r="8" fill="#ffd43b"/><circle cx="70" cy="38" r="8" fill="#40c057"/><circle cx="28" cy="62" r="8" fill="#339af0"/><circle class="o" cx="66" cy="62" r="6" fill="#fff"/>`
};
const half = (id, side, x) => `<svg x="${x}" y="12" width="38" height="76" viewBox="${side * 50} 0 50 100">${RAW[id]}</svg>`;
Object.assign(TILES, {
  diferente: `${g('maca', -6, 28, .43)}${g('maca', 28, 28, .43)}${g('banana', 62, 28, .43)}`,
  comer: `${g('coelho', -10, -8, .82)}${g('cenoura', 46, 44, .56)}`,
  lanterna: `<circle class="o" cx="50" cy="50" r="45" fill="#27305a"/><circle cx="24" cy="26" r="2.500" fill="#fff"/><circle cx="80" cy="34" r="2" fill="#fff"/><circle cx="30" cy="78" r="2" fill="#fff"/><circle cx="54" cy="56" r="29" fill="#ffe9a8"/>${g('coruja', 32, 34, .44)}`,
  arrumar: `<circle class="o" cx="26" cy="26" r="15" fill="#f0453f"/><circle class="o" cx="74" cy="26" r="15" fill="#339af0"/><path class="o" d="M6 52H46L42 92H10Z" fill="#f0453f"/><path class="o" d="M54 52H94L90 92H58Z" fill="#339af0"/><path d="M12 60H40M60 60H88" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/>`,
  metades: `${half('morango', 0, 4)}${half('morango', 1, 58)}`,
  jardim: `${g('girassol', 2, 4, .52)}${g('tulipa', 48, 14, .5)}<path class="o" d="M4 76Q50 62 96 76V90Q50 100 4 90Z" fill="#a0683f"/>`
});
const GAMES = [
  { t: 'mem', name: 'Memória', c: '#ff9e80', fn: gameMemory },
  { t: 'formas', name: 'Formas', c: '#74b9ff', fn: gameShapes },
  { t: 'puzzle', name: 'Puzzle', c: '#a5b4fc', fn: gamePuzzle },
  { t: 'cores', name: 'Cores', c: '#ffc46b', fn: gameColors },
  { t: 'contar', name: 'Contar', c: '#8fdc8a', fn: gameCount },
  { t: 'sombras', name: 'Sombras', c: '#c4a8ee', fn: gameShadows },
  { t: 'cucu', name: 'Cucu!', c: '#5fd3c4', fn: gamePeek },
  { t: 'iguais', name: 'Iguais', c: '#ff9fbe', fn: gameSame },
  { t: 'tam', name: 'Tamanhos', c: '#ffe066', fn: gameSizes },
  { t: 'bolhas', name: 'Bolhas', c: '#5cc8f5', fn: gameBubbles, scene: 'sea' },
  { t: 'pintar', name: 'Pintar', c: '#f6a6ff', fn: gamePaint, scene: 'studio' },
  { t: 'desenhar', name: 'Desenhar', c: '#ffb38a', fn: gameDraw, scene: 'studio' },
  { t: 'diferente', name: 'Diferente', c: '#ffa8a8', fn: gameOdd },
  { t: 'comer', name: 'Dar de comer', c: '#ffd98a', fn: gameFeed },
  { t: 'lanterna', name: 'Lanterna', c: '#8c9af5', fn: gameTorch },
  { t: 'arrumar', name: 'Arrumar', c: '#9ae0b0', fn: gameSort },
  { t: 'metades', name: 'Metades', c: '#f7b267', fn: gameHalves },
  { t: 'jardim', name: 'Jardim', c: '#a8e06c', fn: gameGarden }
];
GAMES.forEach(x => { x.tile = glossify(TILES[x.t]); });


/* galeria de verificação das ilustrações: abrir com #galeria no endereço */
function renderGallery() {
  const cell = (inner, w = 120) => `<div style="width:${w}px;height:${w}px;background:#fff;border-radius:18px;padding:10px">${inner}</div>`;
  app.innerHTML = `<div class="album" style="display:flex;flex-wrap:wrap;gap:8px;align-content:flex-start;padding:10px">
    ${ITEMS.map(i => cell(art(i.id))).join('')}
    ${Object.keys(TINT).map((k, i) => cell(tint(k, COLORS[i % 8].hex))).join('')}
    ${COVERS.slice(0, 2).map((_, i) => cell(coverSVG(i))).join('')}
    ${GAMES.map(x => cell(`<svg class="art" viewBox="0 0 100 100">${x.tile}</svg>`, 90)).join('')}
    ${Object.values(IC).map(x => cell(x, 70)).join('')}${cell(HAND, 70)}
    ${PAGES.map(p => `<div class="pic" style="width:190px;height:190px"><svg viewBox="0 0 400 400">${p.svg}</svg></div>`).join('')}
    ${ITEMS.slice(0, 12).map(i => { const [bg, fg] = sceneSVG(i); return cell(`<svg class="art" viewBox="0 0 100 100" style="overflow:hidden">${bg}<g transform="translate(12 10) scale(.76)">${ART[i.id]}</g>${fg}</svg>`, 130); }).join('')}
  </div>`;
}

/* ---------- arranque ---------- */
$('.scn').innerHTML = buildScenery();
S.stickers = S.stickers.filter(id => ART[id]); // autocolantes de figuras que já não existem
document.addEventListener('gesturestart', e => e.preventDefault());
document.addEventListener('dblclick', e => e.preventDefault());
/* Safari no iPad ignora user-scalable=no: um segundo toque rápido é tratado aqui, sem zoom, e o clique segue na mesma */
let lastTap = 0;
document.addEventListener('touchend', e => {
  const now = e.timeStamp, quick = now - lastTap < 450; lastTap = now;
  if (!quick || e.defaultPrevented || e.changedTouches.length !== 1) return;
  e.preventDefault();
  const t = e.changedTouches[0], el = document.elementFromPoint(t.clientX, t.clientY) || e.target;
  el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, clientX: t.clientX, clientY: t.clientY }));
}, { passive: false });
document.addEventListener('touchmove', e => { if (e.touches.length > 1 || !e.target.closest('.album,.sheet')) e.preventDefault(); }, { passive: false });
document.addEventListener('gesturechange', e => e.preventDefault());
document.addEventListener('gestureend', e => e.preventDefault());
document.addEventListener('contextmenu', e => e.preventDefault());
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(() => {});
if (location.hash === '#galeria') { document.body.dataset.scene = 'studio'; renderGallery(); } else showHome();
