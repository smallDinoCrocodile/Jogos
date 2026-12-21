'use strict';
/* Vamos Brincar! — cenário de fundo (campo, fundo do mar) desenhado em camadas */

function buildScenery() {
  const tree = (x, y, s = 1, c = ['#62bb7d', '#6cc487', '#7bcf94']) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-5" y="-6" width="10" height="40" rx="4" fill="#b98a5c"/><circle cx="-18" cy="-8" r="19" fill="${c[0]}"/><circle cx="19" cy="-10" r="19" fill="${c[2]}"/><circle cx="0" cy="-26" r="27" fill="${c[1]}"/><circle cx="-8" cy="-34" r="9" fill="#fff" opacity=".16"/></g>`;
  const pine = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-5" y="0" width="10" height="20" rx="3" fill="#a87c52"/><path d="M0-52 34 6H-34Z" fill="#55b072"/><path d="M0-82 27-30H-27Z" fill="#62bb7d"/><path d="M0-104 19-66H-19Z" fill="#74c98d"/></g>`;
  const flower = ([x, y, c]) => `<g transform="translate(${x} ${y})"><path d="M0 4v12" stroke="#5aa86c" stroke-width="2.500" stroke-linecap="round"/>${[0, 72, 144, 216, 288].map(a => `<circle cx="0" cy="-5" r="4.200" fill="${c}" transform="rotate(${a})"/>`).join('')}<circle r="3" fill="#ffc53d"/></g>`;
  const tuft = ([x, y]) => `<path d="M${x - 7} ${y}q2-10 4-12q0 8 3 12q1-12 4-15q0 9 3 15q2-8 5-10q-1 6-1 10z" fill="#5fb878"/>`;
  const FLOWERS = [[70, 366, '#fff'], [150, 346, '#ffd1e3'], [250, 330, '#fff'], [360, 326, '#ffe58a'], [440, 346, '#fff'], [300, 374, '#ffd1e3'], [500, 372, '#ffe58a'], [860, 380, '#fff'], [960, 372, '#ffe58a'], [1080, 356, '#ffd1e3'], [1150, 372, '#fff'], [1020, 390, '#fff'], [200, 384, '#ffe58a']];
  const TUFTS = [[110, 352], [210, 322], [400, 350], [470, 384], [900, 390], [1000, 366], [1120, 346], [1180, 392], [30, 392], [330, 392]];

  const land = `<svg class="land" viewBox="0 0 1200 400" preserveAspectRatio="xMidYMax slice"><defs>
    <linearGradient id="lf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cdeeda"/><stop offset="1" stop-color="#b5e3c6"/></linearGradient>
    <linearGradient id="lm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9dfb6"/><stop offset="1" stop-color="#8fd1a0"/></linearGradient>
    <linearGradient id="lr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd69c"/><stop offset="1" stop-color="#6fc284"/></linearGradient></defs>
    <path d="M0 235Q140 165 300 215T600 195T900 220T1200 185V400H0Z" fill="url(#lf)"/>
    <g opacity=".7">${tree(226, 196, .55, ['#a3d9b3', '#a9deb9', '#b4e4c2'])}${tree(706, 190, .5, ['#a3d9b3', '#a9deb9', '#b4e4c2'])}${pine(1016, 196, .45)}${pine(452, 212, .4)}</g>
    <g transform="translate(868 196)"><rect width="32" height="24" rx="2" fill="#fff4dc"/><path d="M-6 3 16-16 38 3Z" fill="#f2857c"/><rect x="12" y="10" width="8" height="14" rx="2" fill="#c98b52"/><rect x="23" y="-16" width="6" height="12" fill="#e06d64"/></g>
    <path d="M0 300Q180 215 420 275T860 262T1200 285V400H0Z" fill="url(#lm)"/>
    ${tree(132, 262, 1)}${tree(1062, 270, .8)}${pine(960, 262, .8)}${pine(60, 280, .6)}${tree(590, 270, .6)}
    <path d="M0 345Q280 270 600 332T1200 318V400H0Z" fill="url(#lr)"/>
    <path d="M560 404Q600 370 690 362Q780 354 770 344" fill="none" stroke="#f6e6c0" stroke-width="24" stroke-linecap="round" opacity=".85"/>
    <ellipse cx="36" cy="350" rx="46" ry="22" fill="#62b877"/><ellipse cx="1170" cy="332" rx="50" ry="22" fill="#62b877"/><ellipse cx="640" cy="342" rx="30" ry="13" fill="#66bb7b"/>
    ${TUFTS.map(tuft).join('')}${FLOWERS.map(flower).join('')}</svg>`;

  const coral = (x, y, c, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${c}" stroke-width="13" stroke-linecap="round"><path d="M0 0V-58M0-22Q-22-30-24-54M0-34Q24-42 26-66M0-6Q18-10 22-26"/></g>`;
  const weed = (x, y, h, c, d) => `<path class="sweed" style="animation-delay:${d}s" d="M${x} ${y}q-16-${h * .25} 0-${h * .5}t0-${h * .5}" fill="none" stroke="${c}" stroke-width="12" stroke-linecap="round"/>`;
  const sea = `<svg class="seabed" viewBox="0 0 1200 400" preserveAspectRatio="xMidYMax slice">
    ${weed(240, 320, 150, '#3fa364', -1)}${weed(268, 320, 110, '#57b877', -3)}${weed(930, 310, 170, '#3fa364', -2)}${weed(960, 310, 120, '#57b877', -.5)}${weed(600, 320, 90, '#57b877', -4)}
    <path d="M0 300Q200 250 480 290T900 270T1200 290V400H0Z" fill="#e7cb89"/>
    ${coral(140, 300, '#ff9bb3')}${coral(1070, 292, '#ffa94d', 1.1)}${coral(430, 300, '#c59cf0', .7)}${coral(790, 290, '#ff9bb3', .6)}
    <ellipse cx="720" cy="300" rx="46" ry="26" fill="#8fa3b8"/><ellipse cx="760" cy="308" rx="30" ry="18" fill="#a3b5c8"/><ellipse cx="330" cy="318" rx="34" ry="18" fill="#8fa3b8"/>
    <path d="M0 345Q300 300 620 340T1200 325V400H0Z" fill="#f6e4b4"/>
    <polygon points="${starPts(200, 368, 20, 9)}" fill="#ff922b"/><polygon points="${starPts(1010, 372, 15, 7)}" fill="#f783ac"/>
    <path d="M520 380q0-18 18-18q18 0 18 18z" fill="#ffc9de"/><path d="M527 380 538 364M538 380V362M549 380 538 364" stroke="#f783ac" stroke-width="2"/>
    ${[[90, 384, 6], [380, 362, 5], [700, 376, 7], [860, 356, 5], [1120, 364, 6], [640, 392, 4], [300, 390, 4]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r * 1.4}" ry="${r}" fill="#e3c98a"/>`).join('')}</svg>`;

  const clouds = [[7, 100, 1, -20], [21, 140, .68, -85], [37, 120, .5, -50], [13, 170, .4, -130]].map(([y, d, s, dl]) => `<div class="cloud" style="--y:${y}vh;--d:${d}s;--dl:${dl}s;--s:${s}"></div>`).join('');
  const bubbles = [[8, 16, 13, 0], [22, 10, 17, -6], [37, 20, 15, -11], [55, 12, 19, -3], [68, 18, 14, -8], [81, 9, 16, -13], [93, 14, 18, -5]].map(([x, z, t, dl]) => `<i style="left:${x}%;--z:${z}px;--t:${t}s;animation-delay:${dl}s"></i>`).join('');

  return `<div class="sun"></div>${clouds}<div class="floaty">${art('balaoar')}</div><div class="rays-sea"></div><div class="bgb">${bubbles}</div>${land}${sea}`;
}
