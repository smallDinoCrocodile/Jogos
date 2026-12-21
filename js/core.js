'use strict';
/* Vamos Brincar! — utilitários, estado guardado e ajudas de desenho */

const $ = (s, e = document) => e.querySelector(s);
const $$ = (s, e = document) => [...e.querySelectorAll(s)];
const rand = (a, b) => a + Math.random() * (b - a);
const randi = (a, b) => Math.floor(rand(a, b + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const centerOf = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
const restart = (el, cls) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };

/* ---------- estado guardado no dispositivo ---------- */
const SAVE_KEY = 'vamos-brincar';
const S = { stickers: [], levels: {}, pips: 0, lockHome: false, easy: false };
try { Object.assign(S, JSON.parse(localStorage.getItem(SAVE_KEY) || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) {} };
/* nível de cada jogo: sobe meio ponto por vitória, para crescer devagar */
const lv = (k, max) => Math.min(S.easy ? Math.min(1, max) : max, Math.floor(S.levels[k] || 0));
const lvUp = k => { S.levels[k] = Math.min(12, (S.levels[k] || 0) + .5); save(); };

/* ---------- cores ---------- */
const COLORS = [
  { hex: '#f0453f', m: 'vermelho' }, { hex: '#339af0', m: 'azul' },
  { hex: '#ffd43b', m: 'amarelo' }, { hex: '#40c057', m: 'verde' },
  { hex: '#ff922b', m: 'laranja' }, { hex: '#9b5de5', m: 'roxo' },
  { hex: '#ff8fc7', m: 'cor-de-rosa' }, { hex: '#a0683f', m: 'castanho' }
];
const PAINT_COLORS = [...COLORS,
  { hex: '#66d9e8', m: 'azul-claro' }, { hex: '#adb5bd', m: 'cinzento' },
  { hex: '#3d3229', m: 'preto' }, { hex: '#ffffff', m: 'branco' }
];
const NUM_M = ['um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito'];
const NUM_F = ['uma', 'duas', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito'];

/* ---------- ajudas para desenhar em SVG (quadro 100×100) ---------- */
const K = '#2b2118';
const f2 = v => Math.round(v * 100) / 100;
const eye = (x, y, r = 5.5) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${f2(r * 1.12)}" fill="${K}"/><ellipse cx="${x}" cy="${f2(y + r * .5)}" rx="${f2(r * .62)}" ry="${f2(r * .46)}" fill="#8a5a3a" opacity=".6"/><circle cx="${f2(x + r * .33)}" cy="${f2(y - r * .4)}" r="${f2(r * .42)}" fill="#fff"/><circle cx="${f2(x - r * .38)}" cy="${f2(y + r * .4)}" r="${f2(r * .2)}" fill="#fff"/>`;
const eyes = (y, d = 13, r) => eye(50 - d, y, r) + eye(50 + d, y, r);
const cheeks = (y, d = 22) => `<ellipse cx="${50 - d}" cy="${y}" rx="7.5" ry="5.5" fill="url(#blush)"/><ellipse cx="${50 + d}" cy="${y}" rx="7.5" ry="5.5" fill="url(#blush)"/>`;
const mouth = (y, w = 6, x = 50) => `<path d="M${x - w} ${y}q${w} ${f2(w * .8)} ${w * 2} 0" fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round"/>`;
const mir = s => s + `<g transform="matrix(-1 0 0 1 100 0)">${s}</g>`;
const starPts = (cx = 50, cy = 53, R = 47, r = 20) => { const p = []; for (let i = 0; i < 10; i++) { const q = i % 2 ? r : R, a = -Math.PI / 2 + i * Math.PI / 5; p.push(f2(cx + q * Math.cos(a)) + ',' + f2(cy + q * Math.sin(a))); } return p.join(' '); };
const HEART = 'M50 90C20 68 4 50 4 31 4 15 16 5 30 5c10 0 17 6 20 14 3-8 10-14 20-14 14 0 26 10 26 26 0 19-16 37-46 59Z';
const wheel = (x, y, r, hub = '#dee2e6') => `<circle class="o" cx="${x}" cy="${y}" r="${r}" fill="#3d3229"/><circle cx="${x}" cy="${y}" r="${f2(r * .42)}" fill="${hub}"/>`;

/* brilho e sombra suaves: cada forma com contorno ganha uma cópia com o gradiente #gloss */
const glossify = s => s.replace(/<(circle|ellipse|path|rect|polygon)\b([^>]*?)class="o"([^>]*?)\/>/g, '$&<$1$2class="gl"$3/>');
const GLOSS_DEF = '<radialGradient id="gloss" cx=".33" cy=".24" r=".92"><stop offset="0" stop-color="#fff" stop-opacity=".72"/><stop offset=".16" stop-color="#fff" stop-opacity=".3"/><stop offset=".46" stop-color="#fff" stop-opacity="0"/><stop offset=".66" stop-color="#3a2410" stop-opacity="0"/><stop offset=".86" stop-color="#3a2410" stop-opacity=".13"/><stop offset="1" stop-color="#3a2410" stop-opacity=".27"/></radialGradient><radialGradient id="blush"><stop offset="0" stop-color="#ff5c8a" stop-opacity=".62"/><stop offset=".55" stop-color="#ff7a9a" stop-opacity=".34"/><stop offset="1" stop-color="#ff7a9a" stop-opacity="0"/></radialGradient>';

/* ---------- catálogo de ilustrações ---------- */
const RAW = {}, ART = {}, ITEMS = [];
const CATS = [['animal', 'Animais'], ['bicho', 'Bichinhos'], ['comida', 'Comida'], ['veiculo', 'Transportes'], ['natureza', 'Natureza'], ['coisa', 'Brinquedos e coisas'], ['casa', 'Em casa'], ['roupa', 'Roupa']];
/* A(id, nome com artigo, plural, categoria, svg, opções)  —  opções: nc = não usar no jogo de contar; sc = cenário do puzzle */
function A(id, n, p, cat, svg, o) {
  RAW[id] = svg; ART[id] = glossify(svg);
  ITEMS.push(Object.assign({ id, n, p, cat, f: /^as? /.test(n) }, o));
}
const byCat = c => ITEMS.filter(x => x.cat === c);
const bare = n => n.replace(/^(o|a|os|as) /, '');
const art = (id, cls = '') => `<svg class="art ${cls}" viewBox="0 0 100 100" aria-hidden="true">${ART[id]}</svg>`;
/* versão independente (com estilos dentro), para carimbar no desenho e para o ícone */
const standalone = (id, size = 240) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 108 108" width="${size}" height="${size}"><defs>${GLOSS_DEF}</defs><style>.o{stroke:#4a3b2a;stroke-width:2.6;stroke-linejoin:round;stroke-linecap:round}.gl{fill:url(#gloss);stroke:none}</style>${ART[id]}</svg>`;
