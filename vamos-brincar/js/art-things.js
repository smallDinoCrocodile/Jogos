'use strict';
/* Vamos Brincar! — ilustrações: comida, transportes, natureza, brinquedos e coisas */

const STEM = (d = 'M50 30q0-12 6-18') => `<path d="${d}" stroke="#7a4a2a" stroke-width="4" fill="none" stroke-linecap="round"/>`;
const LEAF = (d = 'M54 20q14-12 24-4q-12 10-24 4z') => `<path class="o" d="${d}" fill="#40c057"/>`;

/* ---------- comida ---------- */
A('maca', 'a maçã', 'maçãs', 'comida', `<path class="o" d="M50 30C38 20 14 24 16 52c2 26 20 40 34 34c14 6 32-8 34-34C86 24 62 20 50 30Z" fill="#f0453f"/>${STEM()}${LEAF()}`);

A('pera', 'a pera', 'peras', 'comida', `<path class="o" d="M50 22C40 22 38 34 36 42C30 50 20 58 20 70C20 85 36 93 50 93C64 93 80 85 80 70C80 58 70 50 64 42C62 34 60 22 50 22Z" fill="#b5d94c"/>${STEM('M50 22q0-9 5-14')}${LEAF('M53 14q13-10 23-2q-11 9-23 2z')}`);

A('laranja', 'a laranja', 'laranjas', 'comida', `<circle class="o" cx="50" cy="56" r="36" fill="#ff922b"/><circle cx="40" cy="48" r="1.500" fill="#d9701a"/><circle cx="58" cy="44" r="1.500" fill="#d9701a"/><circle cx="64" cy="64" r="1.500" fill="#d9701a"/><circle cx="44" cy="70" r="1.500" fill="#d9701a"/><circle cx="52" cy="58" r="1.500" fill="#d9701a"/><circle cx="50" cy="22" r="3" fill="#3fa34d"/>${LEAF('M52 21q14-13 26-4q-12 11-26 4z')}`);

A('morango', 'o morango', 'morangos', 'comida', `<path class="o" d="M50 93C30 85 15 62 17 44C19 30 34 26 50 30C66 26 81 30 83 44C85 62 70 85 50 93Z" fill="#f0453f"/>${[[36, 46], [50, 44], [64, 46], [30, 60], [43, 58], [57, 58], [70, 60], [38, 72], [50, 70], [62, 72], [50, 82]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1.800" ry="2.600" fill="#ffe066"/>`).join('')}<path class="o" d="M50 34 34 22 40 33 24 34 38 42 50 37 62 42 76 34 60 33 66 22Z" fill="#40c057"/>${STEM('M50 32V20')}`);

A('banana', 'a banana', 'bananas', 'comida', `<path class="o" d="M14 30Q18 76 62 84Q84 86 92 72Q60 70 44 50Q34 38 30 22Q18 18 14 30Z" fill="#ffd43b"/><path d="M26 36Q34 62 72 77" stroke="#e6b400" stroke-width="2.500" fill="none" stroke-linecap="round"/><path d="M15 29 30 22" stroke="#7a4a2a" stroke-width="5" stroke-linecap="round"/><circle cx="90" cy="73" r="2.500" fill="#7a4a2a"/>`);

A('cereja', 'as cerejas', 'cerejas', 'comida', `<path d="M34 60Q38 30 62 14M66 62Q68 34 62 14" fill="none" stroke="#3fa34d" stroke-width="3.500" stroke-linecap="round"/>${LEAF('M62 14q14-9 25 1q-12 11-25-1z')}<circle class="o" cx="32" cy="70" r="20" fill="#e03131"/><circle class="o" cx="68" cy="72" r="20" fill="#e03131"/>`, { nc: 1 });

A('melancia', 'a melancia', 'melancias', 'comida', `<path class="o" d="M6 38Q50 116 94 38Z" fill="#40c057"/><path d="M14 40Q50 102 86 40Z" fill="#f4fce3"/><path d="M19 41Q50 94 81 41Z" fill="#ff5c70"/>${[[36, 50], [50, 48], [64, 50], [43, 60], [57, 60], [50, 70]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2" ry="3" fill="${K}"/>`).join('')}`);

A('uvas', 'as uvas', 'uvas', 'comida', `${STEM('M50 26V10')}${LEAF('M52 20q14-13 26-3q-12 12-26 3z')}${[[30, 38], [50, 36], [70, 38], [40, 54], [60, 54], [50, 71]].map(([x, y]) => `<circle class="o" cx="${x}" cy="${y}" r="12.500" fill="#9b5de5"/>`).join('')}`, { nc: 1 });

A('limao', 'o limão', 'limões', 'comida', `<path class="o" d="M10 54Q14 28 46 24Q76 20 88 40Q96 44 92 52Q88 78 56 82Q26 86 14 66Q6 62 10 54Z" fill="#ffe03b"/><circle cx="40" cy="46" r="1.500" fill="#e0b800"/><circle cx="58" cy="42" r="1.500" fill="#e0b800"/><circle cx="62" cy="62" r="1.500" fill="#e0b800"/><circle cx="42" cy="66" r="1.500" fill="#e0b800"/>${LEAF('M70 26q8-16 22-12q-6 14-22 12z')}`);

A('cenoura', 'a cenoura', 'cenouras', 'comida', `<path class="o" d="M62 30q-2-16 6-22q4 8 2 18q8-10 18-8q-2 10-14 16q10-2 16 4q-10 6-22 2z" fill="#40c057"/><path class="o" d="M70 34Q78 44 66 56L18 92Q8 94 10 84L44 34Q56 22 70 34Z" fill="#ff922b"/><path d="M48 44l8 6M38 58l8 6M28 72l7 5" stroke="#d9701a" stroke-width="3" stroke-linecap="round"/>`);

A('gelado', 'o gelado', 'gelados', 'comida', `<path class="o" d="M30 50H70L50 96Z" fill="#e8a95b"/><path d="M40 56 55 78M60 56 45 78M34 54h32" stroke="#c98a3c" stroke-width="2" stroke-linecap="round"/><circle class="o" cx="38" cy="42" r="17" fill="#ff8fc7"/><circle class="o" cx="62" cy="42" r="17" fill="#fff3c4"/><circle class="o" cx="50" cy="26" r="17" fill="#9be3c0"/><circle class="o" cx="50" cy="8" r="6" fill="#e03131" style="stroke-width:2"/>`);

A('bolo', 'o bolo', 'bolos', 'comida', `<path class="o" d="M24 56H76L70 93H30Z" fill="#74c0fc"/><path d="M37 58l3 33M50 58v33M63 58l-3 33" stroke="#4c8fe0" stroke-width="3"/><path class="o" d="M18 57Q12 45 26 42Q24 30 38 30Q40 18 54 20Q68 18 68 32Q82 32 76 44Q88 49 82 57Z" fill="#ffc2dd"/><circle class="o" cx="52" cy="14" r="7" fill="#e03131" style="stroke-width:2"/><path d="M34 42l4 2M48 34l4-2M62 44l4-2M54 49l2 3M28 50l3-2" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`);

/* ---------- transportes ---------- */
A('carro', 'o carro', 'carros', 'veiculo', `<path class="o" d="M8 62Q8 50 22 48L30 32Q34 26 42 26H62Q70 26 74 32L82 48Q92 50 92 62V70Q92 74 88 74H12Q8 74 8 70Z" fill="#f0453f"/><path d="M34 46 39 34Q40 32 43 32H49V46ZM54 46V32H61Q64 32 65 34L71 46Z" fill="#d0ebff"/><circle cx="87" cy="58" r="3.500" fill="#ffd43b"/><path d="M50 54h6" stroke="#b8322d" stroke-width="2.500" stroke-linecap="round"/>${wheel(28, 74, 11)}${wheel(72, 74, 11)}`);

A('autocarro', 'o autocarro', 'autocarros', 'veiculo', `<rect class="o" x="5" y="22" width="90" height="54" rx="10" fill="#ffd43b"/><rect x="6" y="56" width="88" height="6" fill="#ff922b"/>${[13, 32, 51].map(x => `<rect x="${x}" y="30" width="15" height="17" rx="3" fill="#d0ebff"/>`).join('')}<rect x="72" y="30" width="15" height="34" rx="3" fill="#d0ebff"/><circle cx="91" cy="66" r="2.500" fill="#f0453f"/>${wheel(27, 76, 10)}${wheel(66, 76, 10)}`);

A('comboio', 'o comboio', 'comboios', 'veiculo', `<circle cx="22" cy="13" r="6" fill="#dee2e6"/><circle cx="33" cy="7" r="4" fill="#dee2e6"/><rect class="o" x="18" y="22" width="12" height="20" rx="2" fill="#3d3229"/><rect class="o" x="54" y="20" width="36" height="52" rx="5" fill="#f0453f"/><rect x="62" y="28" width="20" height="17" rx="3" fill="#d0ebff"/><rect class="o" x="8" y="40" width="52" height="32" rx="10" fill="#339af0"/><rect class="o" x="49" y="13" width="46" height="9" rx="4" fill="#ffd43b"/><path class="o" d="M9 66 1 79H16Z" fill="#ffd43b" style="stroke-width:2"/>${wheel(25, 77, 10, '#ffd43b')}${wheel(48, 77, 10, '#ffd43b')}${wheel(76, 74, 13, '#ffd43b')}`);

A('barco', 'o barco', 'barcos', 'veiculo', `<path d="M50 10V64" stroke="#7a4a2a" stroke-width="4" stroke-linecap="round"/><path class="o" d="M54 14 88 58H54Z" fill="#fff"/><path class="o" d="M46 22 18 58H46Z" fill="#ff922b"/><path class="o" d="M50 9 66 13 50 18Z" fill="#ffd43b" style="stroke-width:2"/><path class="o" d="M8 64H92L78 88H22Z" fill="#f0453f"/><path d="M14 71H86" stroke="#fff" stroke-width="3" opacity=".7"/>`, { sc: 'mar' });

A('aviao', 'o avião', 'aviões', 'veiculo', `<path class="o" d="M72 40 88 18H97L92 46Z" fill="#f0453f"/><path class="o" d="M46 44 60 22H70L62 44Z" fill="#f0453f"/><path class="o" d="M6 54Q6 40 28 38H80Q96 40 94 52Q92 64 76 66H28Q6 66 6 54Z" fill="#fff"/><path d="M8 50Q12 41 27 40L29 50Z" fill="#74c0fc"/><path class="o" d="M40 56H64L46 86H34Z" fill="#f0453f"/>${[42, 54, 66, 78].map(x => `<circle cx="${x}" cy="48" r="3.500" fill="#74c0fc"/>`).join('')}`, { sc: 'ceu' });

A('foguetao', 'o foguetão', 'foguetões', 'veiculo', `<path class="o" d="M39 78Q50 102 61 78Z" fill="#ff922b"/><path d="M45 78Q50 92 55 78Z" fill="#ffd43b"/><path class="o" d="M32 54 15 77 35 74Z" fill="#f0453f"/><path class="o" d="M68 54 85 77 65 74Z" fill="#f0453f"/><path class="o" d="M50 4Q72 24 68 62L64 78H36L32 62Q28 24 50 4Z" fill="#f1f3f5"/><path d="M50 5.500Q62 14 66.500 30H33.500Q38 14 50 5.500Z" fill="#f0453f"/><circle class="o" cx="50" cy="46" r="10" fill="#74c0fc"/><rect x="35" y="67" width="30" height="5" fill="#339af0"/>`, { sc: 'noite' });

A('trator', 'o trator', 'tratores', 'veiculo', `<rect class="o" x="22" y="18" width="6" height="26" rx="2" fill="#3d3229"/><path class="o" d="M46 16H84Q88 16 88 20V54H46Z" fill="#40c057"/><rect x="54" y="23" width="26" height="21" rx="3" fill="#d0ebff"/><path class="o" d="M10 42H54V70H10Q6 70 6 66V46Q6 42 10 42Z" fill="#40c057"/><circle cx="12" cy="52" r="3" fill="#ffd43b"/><circle class="o" cx="70" cy="68" r="23" fill="#3d3229"/><circle class="o" cx="70" cy="68" r="10" fill="#ffd43b"/><circle class="o" cx="22" cy="77" r="13" fill="#3d3229"/><circle class="o" cx="22" cy="77" r="5.500" fill="#ffd43b" style="stroke-width:2"/>`);

A('balaoar', 'o balão de ar quente', 'balões de ar quente', 'veiculo', `<path d="M34 62 42 78M66 62 58 78" stroke="#7a4a2a" stroke-width="2.500"/><path d="M50 6C26 6 14 24 14 40C14 56 30 64 36 66H64C70 64 86 56 86 40C86 24 74 6 50 6Z" fill="#f0453f"/><path d="M50 6C40 12 34 26 34 40C34 54 40 62 42 66H58C60 62 66 54 66 40C66 26 60 12 50 6Z" fill="#ffd43b"/><path d="M50 6C46 16 45 28 45 40C45 54 47 62 48 66H52C53 62 55 54 55 40C55 28 54 16 50 6Z" fill="#339af0"/><path class="o" d="M50 6C26 6 14 24 14 40C14 56 30 64 36 66H64C70 64 86 56 86 40C86 24 74 6 50 6Z" fill="none"/><rect class="o" x="40" y="78" width="20" height="15" rx="3" fill="#c98a4b"/><path d="M40 85h20" stroke="#9a6b46" stroke-width="2"/>`, { sc: 'ceu' });

/* ---------- natureza ---------- */
A('sol', 'o sol', 'sóis', 'natureza', `${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path class="o" d="M43 19 50 2 57 19Z" fill="#ffb703" transform="rotate(${a} 50 50)"/>`).join('')}<circle class="o" cx="50" cy="50" r="30" fill="#ffd43b"/>${eyes(46, 11, 4.500)}${mouth(56, 6)}${cheeks(56, 20)}`, { sc: 'ceu' });

A('lua', 'a lua', 'luas', 'natureza', `<path class="o" d="M62 8C36 10 18 30 18 54C18 78 38 94 60 92C74 90 84 82 88 72C70 78 50 66 48 46C46 28 54 14 62 8Z" fill="#ffe066"/><path d="M30 50q4 4 9 0" fill="none" stroke="${K}" stroke-width="2.500" stroke-linecap="round"/><path d="M34 66q5 4 10 0" fill="none" stroke="${K}" stroke-width="2.500" stroke-linecap="round"/><ellipse cx="28" cy="60" rx="4.500" ry="3" fill="#ff7a9a" opacity=".5"/><polygon class="o" points="${starPts(78, 26, 11, 4.500)}" fill="#fff3bf" style="stroke-width:2"/>`, { sc: 'noite' });

A('nuvem', 'a nuvem', 'nuvens', 'natureza', `<path class="o" d="M24 78Q6 78 8 62Q10 48 26 50Q28 28 48 28Q66 28 70 44Q92 42 92 60Q92 78 76 78Z" fill="#fff"/>${eyes(57, 10, 4)}${mouth(65, 5)}${cheeks(65, 19)}`, { sc: 'ceu' });

A('flor', 'a flor', 'flores', 'natureza', `<path d="M50 60V94" stroke="#2c7a3a" stroke-width="5" stroke-linecap="round"/><path class="o" d="M50 78q-20-4-28 12q18 6 28-12z" fill="#40c057"/><path class="o" d="M50 78q20-4 28 12q-18 6-28-12z" fill="#40c057"/>${[0, 72, 144, 216, 288].map(a => `<ellipse class="o" cx="50" cy="18" rx="13" ry="17" fill="#ff8fc7" transform="rotate(${a} 50 40)"/>`).join('')}<circle class="o" cx="50" cy="40" r="15" fill="#ffd43b"/>${eyes(37, 6, 2.600)}${mouth(44, 3)}`);

A('arvore', 'a árvore', 'árvores', 'natureza', `<path class="o" d="M42 95Q46 72 44 56H56Q54 72 58 95Z" fill="#9a6b46"/>${[[28, 46, 20], [72, 46, 20], [50, 28, 24], [38, 60, 16], [62, 60, 16]].map(([x, y, r]) => `<circle class="o" cx="${x}" cy="${y}" r="${r}" fill="#40c057"/>`).join('')}<circle cx="50" cy="46" r="24" fill="#40c057"/>${[[34, 40], [62, 30], [64, 56], [44, 58]].map(([x, y]) => `<circle class="o" cx="${x}" cy="${y}" r="5.500" fill="#f0453f" style="stroke-width:2"/>`).join('')}`);

A('cogumelo', 'o cogumelo', 'cogumelos', 'natureza', `<path class="o" d="M34 54H66Q73 91 62 93H38Q27 91 34 54Z" fill="#fff3e0"/><path class="o" d="M8 56C8 28 28 10 50 10C72 10 92 28 92 56Q50 67 8 56Z" fill="#f0453f"/><circle cx="30" cy="34" r="8" fill="#fff"/><circle cx="58" cy="24" r="6" fill="#fff"/><circle cx="74" cy="42" r="7" fill="#fff"/><circle cx="48" cy="46" r="5" fill="#fff"/>${eyes(74, 8, 3.600)}${mouth(81, 4)}`);

A('arcoiris', 'o arco-íris', 'arco-íris', 'natureza', `${[['#f0453f', 40], ['#ff922b', 33], ['#ffd43b', 26], ['#40c057', 19], ['#339af0', 12]].map(([c, r]) => `<path d="M${50 - r} 72A${r} ${r} 0 0 1 ${50 + r} 72" fill="none" stroke="${c}" stroke-width="7.500"/>`).join('')}<path d="M6.500 72A43.500 43.500 0 0 1 93.500 72" fill="none" stroke="#4a3b2a" stroke-width="2.600"/><path d="M41.500 72A8.500 8.500 0 0 1 58.500 72" fill="none" stroke="#4a3b2a" stroke-width="2.600"/>${mir(`<path class="o" d="M3 88Q-3 76 9 74Q11 62 23 67Q35 64 33 78Q38 88 28 88Z" fill="#fff"/>`)}`, { nc: 1, sc: 'ceu' });

A('estrela', 'a estrela', 'estrelas', 'natureza', `<polygon class="o" points="${starPts()}" fill="#ffd43b"/>${eyes(52, 9, 4)}${mouth(62, 4)}${cheeks(60, 15)}`, { sc: 'noite' });

A('folha', 'a folha', 'folhas', 'natureza', `<path class="o" d="M14 86C10 50 30 16 84 12C90 60 62 88 14 86Z" fill="#40c057"/><path d="M14 86Q40 56 78 20M34 66l-4-16M34 66l18 2M52 48l-3-16M52 48l18 1" fill="none" stroke="#2c7a3a" stroke-width="3" stroke-linecap="round"/>`);

/* ---------- brinquedos e coisas ---------- */
A('bola', 'a bola', 'bolas', 'coisa', `<circle class="o" cx="50" cy="50" r="40" fill="#339af0"/><path d="M12 42Q50 30 88 42L88 58Q50 46 12 58Z" fill="#fff"/><path d="M45 11Q32 50 45 89" stroke="#f0453f" stroke-width="7" fill="none"/><path d="M60 12Q72 50 60 88" stroke="#ffd43b" stroke-width="7" fill="none"/><circle cx="50" cy="50" r="40" fill="none" class="o"/>`);

A('papagaio', 'o papagaio de papel', 'papagaios de papel', 'coisa', `<path d="M50 72Q40 80 52 88Q62 94 54 100" fill="none" stroke="#7a4a2a" stroke-width="2.500"/><path d="M50 4 82 36H50Z" fill="#f0453f"/><path d="M50 4 18 36H50Z" fill="#339af0"/><path d="M18 36H50V72Z" fill="#ffd43b"/><path d="M50 36H82L50 72Z" fill="#40c057"/><path d="M50 4V72M18 36H82" stroke="#4a3b2a" stroke-width="2"/><path class="o" d="M50 4 82 36 50 72 18 36Z" fill="none"/><path class="o" d="M43 80l9 3-8 6z" fill="#ff8fc7" style="stroke-width:1.500"/><path class="o" d="M59 91l-9 1 6 7z" fill="#ffd43b" style="stroke-width:1.500"/>`, { sc: 'ceu' });

A('tambor', 'o tambor', 'tambores', 'coisa', `<path d="M14 10 40 36M86 10 60 36" stroke="#c98a4b" stroke-width="5" stroke-linecap="round"/><circle class="o" cx="14" cy="10" r="5.500" fill="#e8a95b" style="stroke-width:2"/><circle class="o" cx="86" cy="10" r="5.500" fill="#e8a95b" style="stroke-width:2"/><path class="o" d="M14 44V78Q14 91 50 91Q86 91 86 78V44Z" fill="#f0453f"/><path d="M16 52 28 83 40 55 50 88 60 55 72 83 84 52" fill="none" stroke="#ffd43b" stroke-width="3" stroke-linejoin="round"/><ellipse class="o" cx="50" cy="44" rx="36" ry="12" fill="#fff3e0"/>`);


A('guardachuva', 'o guarda-chuva', 'guarda-chuvas', 'coisa', `<path d="M50 44V80Q50 92 40 92Q31 92 31 83" fill="none" stroke="#7a4a2a" stroke-width="5" stroke-linecap="round"/><path d="M50 12V5" stroke="#4a3b2a" stroke-width="3.500" stroke-linecap="round"/><path class="o" d="M6 50C8 24 28 10 50 10C72 10 92 24 94 50Q84 42 72 50Q62 42 50 50Q38 42 28 50Q16 42 6 50Z" fill="#9b5de5"/><path d="M50 11.500Q34 24 28 48.500Q38 42 50 48.500Q62 42 72 48.500Q66 24 50 11.500Z" fill="#c77dff"/>`);

A('casa', 'a casa', 'casas', 'coisa', `<rect class="o" x="63" y="14" width="11" height="22" fill="#c9601a"/><rect class="o" x="18" y="46" width="64" height="47" fill="#fff3c4"/><path class="o" d="M7 50 50 11 93 50Z" fill="#f0453f"/><rect class="o" x="42" y="64" width="16" height="29" rx="3" fill="#9a6b46"/><circle cx="54" cy="80" r="1.800" fill="#ffd43b"/><rect class="o" x="24" y="56" width="13" height="13" rx="2" fill="#d0ebff" style="stroke-width:2"/><rect class="o" x="63" y="56" width="13" height="13" rx="2" fill="#d0ebff" style="stroke-width:2"/>`);

A('coracao', 'o coração', 'corações', 'coisa', `<path class="o" d="${HEART}" fill="#ff8fc7"/>${eyes(40, 12, 4.500)}${mouth(52, 5)}${cheeks(50, 20)}`);

A('balao', 'o balão', 'balões', 'coisa', `<path d="M50 80Q44 87 52 92T48 100" fill="none" stroke="#8a7a66" stroke-width="2.500"/><path class="o" d="M44 81h12l-6-8z" fill="#f0453f" style="stroke-width:2"/><ellipse class="o" cx="50" cy="42" rx="30" ry="36" fill="#f0453f"/>`, { sc: 'ceu' });

A('coroa', 'a coroa', 'coroas', 'coisa', `<path class="o" d="M13 78 8 30 30 52 50 20 70 52 92 30 87 78Z" fill="#ffd43b"/><rect class="o" x="12" y="72" width="76" height="15" rx="4" fill="#ffb703"/><circle class="o" cx="50" cy="19" r="5.500" fill="#f0453f" style="stroke-width:2"/><circle class="o" cx="8" cy="29" r="4.500" fill="#339af0" style="stroke-width:2"/><circle class="o" cx="92" cy="29" r="4.500" fill="#40c057" style="stroke-width:2"/><circle cx="50" cy="79.500" r="4" fill="#f0453f"/><circle cx="30" cy="79.500" r="3" fill="#339af0"/><circle cx="70" cy="79.500" r="3" fill="#40c057"/>`);

A('robo', 'o robô', 'robôs', 'coisa', `<path d="M50 20V9" stroke="#4a3b2a" stroke-width="3"/><circle class="o" cx="50" cy="8" r="5.500" fill="#f0453f" style="stroke-width:2"/><rect class="o" x="5" y="44" width="11" height="20" rx="4" fill="#868e96"/><rect class="o" x="84" y="44" width="11" height="20" rx="4" fill="#868e96"/><rect class="o" x="14" y="20" width="72" height="70" rx="14" fill="#adb5bd"/><rect x="24" y="32" width="52" height="26" rx="10" fill="#343a40"/><circle cx="38" cy="45" r="7" fill="#63e6be"/><circle cx="62" cy="45" r="7" fill="#63e6be"/><circle cx="40" cy="43" r="2.200" fill="#fff"/><circle cx="64" cy="43" r="2.200" fill="#fff"/><rect class="o" x="34" y="67" width="32" height="12" rx="4" fill="#fff" style="stroke-width:2"/><path d="M42 67v12M50 67v12M58 67v12" stroke="#4a3b2a" stroke-width="2"/>`);



A('patinho', 'o patinho de borracha', 'patinhos de borracha', 'coisa', `<path class="o" d="M30 52Q10 52 8 66Q10 91 48 91Q84 91 92 66Q94 54 86 50Q80 62 62 60Q60 52 58 48Z" fill="#ffd43b"/><circle class="o" cx="40" cy="36" r="24" fill="#ffd43b"/><path class="o" d="M20 37Q5 35 5 44Q12 51 23 46Z" fill="#ff922b" style="stroke-width:2"/>${eye(34, 30, 4.500)}<ellipse cx="43" cy="41" rx="4.500" ry="3" fill="#ff7a9a" opacity=".5"/><path d="M52 70Q62 79 77 68" fill="none" stroke="#e6b400" stroke-width="3" stroke-linecap="round"/>`, { sc: 'mar' });

A('lapis', 'o lápis', 'lápis', 'coisa', `<g transform="rotate(35 50 50)"><rect class="o" x="38" y="4" width="24" height="14" rx="5" fill="#ff8fc7"/><rect class="o" x="38" y="16" width="24" height="8" fill="#ced4da"/><rect class="o" x="38" y="24" width="24" height="48" fill="#ffd43b"/><path d="M46 24v48M54 24v48" stroke="#e6b400" stroke-width="2"/><path class="o" d="M38 72H62L50 97Z" fill="#f7d6b5"/><path d="M45.500 88 50 97 54.500 88Z" fill="${K}"/></g>`);

/* ---------- objetos que mudam de cor (jogo das cores): usam currentColor ---------- */
const TINT_RAW = {
  balao: `<path d="M50 80Q44 87 52 92T48 100" fill="none" stroke="#8a7a66" stroke-width="2.500"/><path class="o" d="M44 81h12l-6-8z" fill="currentColor" style="stroke-width:2"/><ellipse class="o" cx="50" cy="42" rx="30" ry="36" fill="currentColor"/>`,
  flor: `<path d="M50 60V94" stroke="#2c7a3a" stroke-width="5" stroke-linecap="round"/><path class="o" d="M50 78q-20-4-28 12q18 6 28-12z" fill="#8fd16a"/><path class="o" d="M50 78q20-4 28 12q-18 6-28-12z" fill="#8fd16a"/>${[0, 72, 144, 216, 288].map(a => `<ellipse class="o" cx="50" cy="18" rx="13" ry="17" fill="currentColor" transform="rotate(${a} 50 40)"/>`).join('')}<circle class="o" cx="50" cy="40" r="15" fill="#fff8e1"/>${eyes(37, 6, 2.600)}${mouth(44, 3)}`,
  peixe: `<path class="o" d="M70 50 94 28 90 50 94 72Z" fill="currentColor"/><path class="o" d="M36 28q10-14 24-2z" fill="currentColor"/><ellipse class="o" cx="44" cy="50" rx="34" ry="24" fill="currentColor"/><path d="M50 29q8 21 0 42M62 32q6 18 0 36" stroke="#000" stroke-opacity=".18" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="26" cy="45" r="8" fill="#fff"/>${eye(26, 45, 5)}`,
  carro: `<path class="o" d="M8 62Q8 50 22 48L30 32Q34 26 42 26H62Q70 26 74 32L82 48Q92 50 92 62V70Q92 74 88 74H12Q8 74 8 70Z" fill="currentColor"/><path d="M34 46 39 34Q40 32 43 32H49V46ZM54 46V32H61Q64 32 65 34L71 46Z" fill="#eaf6ff"/><circle cx="87" cy="58" r="3.500" fill="#fff"/>${wheel(28, 74, 11)}${wheel(72, 74, 11)}`,
  borboleta: `<path d="M48 26q-6-12-14-12M52 26q6-12 14-12" fill="none" stroke="${K}" stroke-width="2.500" stroke-linecap="round"/>${mir(`<path class="o" d="M48 48Q30 10 12 22Q0 34 14 50Q30 58 48 52Z" fill="currentColor"/><path class="o" d="M48 54Q24 56 16 70Q14 88 30 88Q44 84 48 62Z" fill="currentColor"/><circle cx="24" cy="36" r="6" fill="#fff" opacity=".7"/><circle cx="29" cy="74" r="4.500" fill="#fff" opacity=".7"/>`)}<ellipse class="o" cx="50" cy="54" rx="6.500" ry="26" fill="#55463c"/>`,
  camisola: `<path class="o" d="M32 14Q50 28 68 14L95 32 83 50 72 43V90H28V43L17 50 5 32Z" fill="currentColor"/><path d="M32 14Q50 28 68 14" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="4"/>`,
  guardachuva: `<path d="M50 44V80Q50 92 40 92Q31 92 31 83" fill="none" stroke="#7a4a2a" stroke-width="5" stroke-linecap="round"/><path d="M50 12V5" stroke="#4a3b2a" stroke-width="3.500" stroke-linecap="round"/><path class="o" d="M6 50C8 24 28 10 50 10C72 10 92 24 94 50Q84 42 72 50Q62 42 50 50Q38 42 28 50Q16 42 6 50Z" fill="currentColor"/>`,
  estrela: `<polygon class="o" points="${starPts()}" fill="currentColor"/><circle cx="41" cy="52" r="6.500" fill="#fff"/><circle cx="59" cy="52" r="6.500" fill="#fff"/>${eyes(52, 9, 4)}${mouth(63, 4)}`
};
const TINT = Object.fromEntries(Object.entries(TINT_RAW).map(([k, v]) => [k, glossify(v)]));
const tint = (id, hex) => `<svg class="art" viewBox="0 0 100 100" style="color:${hex}" aria-hidden="true">${TINT[id]}</svg>`;

/* ---------- formas geométricas ---------- */
const SHAPES = [
  { n: 'o círculo', d: '<circle cx="50" cy="50" r="44"/>' },
  { n: 'o quadrado', d: '<rect x="8" y="8" width="84" height="84" rx="8"/>' },
  { n: 'o triângulo', d: '<polygon points="50,7 96,92 4,92"/>' },
  { n: 'a estrela', d: `<polygon points="${starPts()}"/>` },
  { n: 'o coração', d: `<path d="${HEART}"/>` },
  { n: 'o retângulo', d: '<rect x="4" y="24" width="92" height="52" rx="8"/>' },
  { n: 'a oval', d: '<ellipse cx="50" cy="50" rx="46" ry="30"/>' },
  { n: 'o losango', d: '<polygon points="50,4 90,50 50,96 10,50"/>' },
  { n: 'o hexágono', d: '<polygon points="27,9 73,9 96,50 73,91 27,91 4,50"/>' },
  { n: 'a lua', d: '<path d="M66 6C40 8 20 28 20 52C20 78 42 96 66 94C80 92 90 84 94 74C74 80 54 68 52 48C50 30 58 14 66 6Z"/>' }
];
