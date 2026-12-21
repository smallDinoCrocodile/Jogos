'use strict';
/* Vamos Brincar! — ilustrações: mais comida, transportes e natureza */

const face = (y, d = 9, r = 3.800, x = 50) => eye(x - d, y, r) + eye(x + d, y, r) + mouth(y + r + 3.500, r, x);
const dots = (list, c, r = 2.500) => list.map(([x, y, q]) => `<circle cx="${x}" cy="${y}" r="${q || r}" fill="${c}"/>`).join('');

/* ---------- comida ---------- */
A('ananas', 'o ananás', 'ananases', 'comida', `<path class="o" d="M50 34Q34 26 32 10Q44 14 50 24Q56 14 68 10Q66 26 50 34Z" fill="#40c057"/><path class="o" d="M50 30Q43 14 50 2Q57 14 50 30Z" fill="#69db7c"/><ellipse class="o" cx="50" cy="62" rx="26" ry="32" fill="#ffc53d"/><path d="M30 46 62 90M40 34 72 74M58 32 73 52M70 46 38 90M60 34 28 74M42 32 27 52" stroke="#e08e00" stroke-width="2"/>`);

A('kiwi', 'o kiwi', 'kiwis', 'comida', `<ellipse class="o" cx="50" cy="52" rx="42" ry="38" fill="#8a5a2b"/><ellipse cx="50" cy="52" rx="35" ry="31" fill="#94d82d"/><ellipse cx="50" cy="52" rx="12" ry="10" fill="#f4fce3"/>${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<ellipse cx="${f2(50 + 21 * Math.cos(a))}" cy="${f2(52 + 18 * Math.sin(a))}" rx="1.600" ry="3" fill="#2b2118" transform="rotate(${i * 30 + 90} ${f2(50 + 21 * Math.cos(a))} ${f2(52 + 18 * Math.sin(a))})"/>`; }).join('')}`);

A('pessego', 'o pêssego', 'pêssegos', 'comida', `<path class="o" d="M50 24C30 14 10 30 12 54C14 78 34 92 50 88C66 92 86 78 88 54C90 30 70 14 50 24Z" fill="#ffa94d"/><ellipse cx="68" cy="58" rx="13" ry="18" fill="#ff8787" opacity=".45"/>${LINE('M50 27Q42 52 50 86', 2.500, '#e8590c')}${STEM('M50 25q0-8 4-13')}${LEAF('M54 16q14-12 26-4q-12 10-26 4z')}`);

A('abacate', 'o abacate', 'abacates', 'comida', `<path class="o" d="M50 6C36 6 30 24 26 40C18 52 14 64 18 76C24 92 40 96 50 96C60 96 76 92 82 76C86 64 82 52 74 40C70 24 64 6 50 6Z" fill="#2f9e44"/><path d="M50 14C40 14 36 28 33 42C26 53 22 64 25 74C30 86 42 89 50 89C58 89 70 86 75 74C78 64 74 53 67 42C64 28 60 14 50 14Z" fill="#d8f5a2"/><circle class="o" cx="50" cy="66" r="15" fill="#a0683f"/>${face(36, 8, 3.200)}`);

A('tomate', 'o tomate', 'tomates', 'comida', `<ellipse class="o" cx="50" cy="56" rx="40" ry="36" fill="#f03e3e"/><path class="o" d="M50 26 38 16 42 28 26 26 40 34 32 44 46 36 50 46 54 36 68 44 60 34 74 26 58 28 62 16Z" fill="#2f9e44" style="stroke-width:2"/>`);

A('milho', 'o milho', 'milhos', 'comida', `<path class="o" d="M50 6C36 6 30 30 30 52C30 76 40 92 50 92C60 92 70 76 70 52C70 30 64 6 50 6Z" fill="#ffd43b"/><path d="M40 16v68M50 8v82M60 16v68M33 30h34M31 44h38M31 58h38M33 72h34" stroke="#e6a800" stroke-width="2"/>${mir(`<path class="o" d="M50 96Q20 92 14 46Q32 58 38 76Q44 88 50 96Z" fill="#51cf66"/>`)}`, { nc: 1 });

A('brocolos', 'os brócolos', 'brócolos', 'comida', `<path class="o" d="M40 56h20l4 38H36Z" fill="#8ce99a"/>${[[28, 46, 16], [72, 46, 16], [40, 28, 17], [60, 28, 17], [50, 46, 17]].map(([x, y, r], i) => `<circle class="o" cx="${x}" cy="${y}" r="${r}" fill="${i % 2 ? '#37b24d' : '#2f9e44'}"/>`).join('')}${face(72, 6, 3)}`, { nc: 1 });

A('ervilhas', 'as ervilhas', 'ervilhas', 'comida', `<path class="o" d="M4 40Q50 30 96 40Q84 84 50 84Q16 84 4 40Z" fill="#37b24d"/><circle class="o" cx="28" cy="52" r="13" fill="#8ce99a"/><circle class="o" cx="50" cy="56" r="13" fill="#8ce99a"/><circle class="o" cx="72" cy="52" r="13" fill="#8ce99a"/><path class="o" d="M4 40Q50 98 96 40Q88 86 50 88Q12 86 4 40Z" fill="#51cf66"/>`, { nc: 1 });

A('batata', 'a batata', 'batatas', 'comida', `<path class="o" d="M20 40Q30 16 56 22Q88 28 88 56Q86 84 56 84Q22 86 14 62Q12 50 20 40Z" fill="#d9a05b"/>${dots([[30, 44], [70, 36], [74, 70, 3], [34, 72]], '#b97f3d')}${face(50, 10, 4, 52)}`);

A('pimento', 'o pimento', 'pimentos', 'comida', `<path class="o" d="M50 26C36 18 14 24 14 48C14 70 24 90 38 90Q44 90 50 86Q56 90 62 90C76 90 86 70 86 48C86 24 64 18 50 26Z" fill="#f03e3e"/>${LINE('M38 30Q30 56 38 88M62 30Q70 56 62 88', 2.500, '#c92a2a')}<path class="o" d="M44 26Q46 10 58 8L62 14Q54 16 56 28Z" fill="#2f9e44"/>`);

A('beringela', 'a beringela', 'beringelas', 'comida', `<path class="o" d="M58 22C80 30 92 56 78 76C66 94 36 96 22 80C10 66 20 48 38 40C46 36 50 28 58 22Z" fill="#7048b6"/><path class="o" d="M46 32Q52 14 70 8L74 16Q66 20 70 30Q60 40 46 32Z" fill="#40c057"/>`);

A('abobora', 'a abóbora', 'abóboras', 'comida', `<path class="o" d="M44 30Q44 14 54 8L60 14Q54 18 56 30Z" fill="#5c940d"/><ellipse class="o" cx="50" cy="58" rx="42" ry="32" fill="#ff922b"/><ellipse class="o" cx="50" cy="58" rx="24" ry="32" fill="#ffa94d"/><ellipse cx="50" cy="58" rx="8" ry="31" fill="#ffc078"/>${eyes(56, 14, 4.500)}${mouth(65, 6)}${cheeks(66, 25)}`);

A('pao', 'o pão', 'pães', 'comida', `<path class="o" d="M10 52Q10 28 50 28Q90 28 90 52Q90 60 84 62V80Q84 86 78 86H22Q16 86 16 80V62Q10 60 10 52Z" fill="#e8a756"/><path d="M30 36l8 11M46 34l8 11M62 36l8 11" stroke="#b97f3d" stroke-width="3.500" stroke-linecap="round"/>${face(66, 11, 4)}${cheeks(74, 23)}`);

A('queijo', 'o queijo', 'queijos', 'comida', `<path class="o" d="M6 60 70 22Q94 30 94 52V82H6Z" fill="#ffc53d"/><path d="M8 59.500 70 23.500Q92.500 31 92.700 52V59.500Z" fill="#ffe066"/><path d="M6 60H94" stroke="#4a3b2a" stroke-width="2.600"/>${dots([[28, 72, 6], [54, 70, 4], [76, 73, 6.500], [62, 44, 5], [80, 47, 3.500]], '#f5a700')}`);

A('ovo', 'o ovo estrelado', 'ovos estrelados', 'comida', `<path class="o" d="M20 30Q36 8 58 18Q86 14 90 42Q98 66 76 80Q56 96 34 84Q6 80 10 54Q6 40 20 30Z" fill="#fff"/><circle class="o" cx="50" cy="50" r="20" fill="#ffc53d"/>${face(47, 7, 3.200)}`);

A('leite', 'o leite', 'pacotes de leite', 'comida', `<path class="o" d="M38 6H62V16H38Z" fill="#74c0fc"/><path class="o" d="M26 36 38 16H62L74 36V92H26Z" fill="#fff"/><path d="M26 36H74" stroke="#4a3b2a" stroke-width="2.600"/><path d="M27.300 52h45.400v24H27.300z" fill="#74c0fc"/><path d="M40 60q4-6 10-2q8-4 10 4q0 8-10 8q-12 0-10-10z" fill="#fff"/>`, { nc: 1 });

A('bolacha', 'a bolacha', 'bolachas', 'comida', `<circle class="o" cx="50" cy="50" r="41" fill="#e0a45e"/>${dots([[34, 32, 5.500], [60, 28, 4.500], [72, 50, 5.500], [46, 52, 5], [28, 60, 4.500], [58, 72, 5.500], [38, 76, 3.500]], '#6b3f1d')}`);

A('donut', 'o donut', 'donuts', 'comida', `<circle class="o" cx="50" cy="50" r="42" fill="#e8a756"/><path d="M50 14Q64 12 74 22Q86 30 86 46Q90 60 80 70Q72 84 56 84Q42 90 30 80Q16 74 14 58Q10 42 22 30Q32 14 50 14Z" fill="#ff8fc7"/><circle class="o" cx="50" cy="50" r="13" fill="#fff8ee"/><path d="M30 34l5 4M62 24l5-3M74 44l1 6M66 68l5 3M40 72l-4 4M24 56l5-2M46 26l2 5" stroke-width="3.500" stroke-linecap="round" stroke="#fff"/><path d="M36 26l4-3M76 58l4-2M52 76l5 1M26 44l-2 5" stroke-width="3.500" stroke-linecap="round" stroke="#339af0"/>`);

A('pizza', 'a pizza', 'fatias de pizza', 'comida', `<path class="o" d="M8 20Q50 2 92 20L50 96Z" fill="#ffd43b"/><path class="o" d="M8 20Q50 2 92 20L87 31Q50 15 13 31Z" fill="#e0a45e"/>${dots([[40, 40, 8], [62, 44, 7], [50, 66, 6.500]], '#e03131')}${dots([[52, 30, 2.500], [34, 54, 2.500], [58, 58, 2.500], [46, 80, 2.500]], '#2f9e44')}`);

A('hamburguer', 'o hambúrguer', 'hambúrgueres', 'comida', `<path class="o" d="M12 72H88V78Q88 90 76 90H24Q12 90 12 78Z" fill="#e8a756"/><rect class="o" x="9" y="60" width="82" height="15" rx="7.500" fill="#7a4a2a"/><path class="o" d="M10 54H90L80 62 70 70 60 62H10Z" fill="#ffd43b"/><path class="o" d="M8 54Q14 44 22 52Q30 44 38 52Q46 44 54 52Q62 44 70 52Q78 44 86 52Q94 46 92 58H8Z" fill="#69db7c"/><path class="o" d="M12 46Q12 14 50 14Q88 14 88 46Z" fill="#e8a756"/>${dots([[34, 28, 2], [50, 22, 2], [66, 28, 2], [42, 36, 2], [58, 36, 2]], '#fff3d6')}`);

A('chupachupa', 'o chupa-chupa', 'chupa-chupas', 'comida', `<rect class="o" x="47" y="56" width="6" height="42" rx="3" fill="#fff"/><circle class="o" cx="50" cy="36" r="32" fill="#ff8fc7"/>${LINE('M50 36q8-10 16 0q6 14-10 20q-22 4-26-16q0-24 24-26', 5, '#fff')}`);

A('rebucado', 'o rebuçado', 'rebuçados', 'comida', `${mir(`<path class="o" d="M28 50 6 30Q2 50 6 70Z" fill="#74c0fc"/>`)}<ellipse class="o" cx="50" cy="50" rx="26" ry="20" fill="#f0453f"/><path d="M40 33q-8 17 0 34M56 31q-8 19 0 38" stroke="#fff" stroke-width="5" fill="none"/>`);

A('chocolate', 'o chocolate', 'chocolates', 'comida', `<rect class="o" x="22" y="8" width="56" height="60" rx="5" fill="#7a4a2a"/><path d="M41 10v46M59 10v46M24 26h52M24 44h52" stroke="#5c3317" stroke-width="2.500"/><path class="o" d="M18 56 26 48 34 56 42 48 50 56 58 48 66 56 74 48 82 56V62H18Z" fill="#dee2e6" style="stroke-width:2"/><path class="o" d="M18 58H82V94H18Z" fill="#f0453f"/><rect x="30" y="68" width="40" height="16" rx="8" fill="#fff" opacity=".85"/>`);

A('picole', 'o gelado de pau', 'gelados de pau', 'comida', `<rect class="o" x="44" y="66" width="12" height="30" rx="5" fill="#e8c592"/><path class="o" d="M24 34Q24 6 50 6Q76 6 76 34V70Q76 76 70 76H30Q24 76 24 70Z" fill="#ff8fc7"/><path d="M25.300 40Q24 7.500 50 7.300Q76 7.500 74.700 40Q66 48 58 40Q50 50 42 40Q34 48 25.300 40Z" fill="#7a4a2a"/>${dots([[38, 22, 2], [54, 16, 2], [62, 30, 2], [44, 32, 2]], '#ffd43b')}`);

A('croissant', 'o croissant', 'croissants', 'comida', `<path class="o" d="M7 68Q7 32 50 24Q93 32 93 68Q86 80 75 70Q68 54 50 54Q32 54 25 70Q14 80 7 68Z" fill="#e8a04a"/><path d="M18 46Q30 30 50 30Q70 30 82 46" fill="none" stroke="#f8c988" stroke-width="6" stroke-linecap="round" opacity=".8"/><path d="M30 32Q36 46 28 62M70 32Q64 46 72 62M41 27Q44 40 42 54M59 27Q56 40 58 54" fill="none" stroke="#b8742a" stroke-width="2.600" stroke-linecap="round"/>${eyes(41, 6, 2.800)}${mouth(45, 2.500)}<ellipse cx="37" cy="46" rx="3.500" ry="2.400" fill="url(#blush)"/><ellipse cx="63" cy="46" rx="3.500" ry="2.400" fill="url(#blush)"/>`);

A('sumo', 'o sumo', 'sumos', 'comida', `<path d="M58 30 70 4" stroke="#f0453f" stroke-width="5" stroke-linecap="round"/><path class="o" d="M24 28H76L70 92H30Z" fill="#e7f5ff"/><path d="M27 44H73L68.700 90.500H31.300Z" fill="#ff922b"/><circle class="o" cx="78" cy="30" r="12" fill="#ffa94d" style="stroke-width:2"/><path d="M78 20v20M68 30h20" stroke="#fff" stroke-width="2" opacity=".8"/>`);

A('mel', 'o mel', 'frascos de mel', 'comida', `<rect class="o" x="30" y="10" width="40" height="14" rx="4" fill="#f0453f"/><path class="o" d="M24 34Q24 24 34 24H66Q76 24 76 34V82Q76 92 66 92H34Q24 92 24 82Z" fill="#ffc53d"/><rect class="o" x="32" y="44" width="36" height="28" rx="6" fill="#fff8e7" style="stroke-width:2"/><ellipse cx="50" cy="58" rx="9" ry="7" fill="#ffd43b"/><path d="M47 51.500v13M53 51.500v13" stroke="#3d3229" stroke-width="2.500"/>`, { nc: 1 });


/* ---------- transportes ---------- */
const CAR = (c, extra = '') => `<path class="o" d="M8 62Q8 50 22 48L30 32Q34 26 42 26H62Q70 26 74 32L82 48Q92 50 92 62V70Q92 74 88 74H12Q8 74 8 70Z" fill="${c}"/><path d="M34 46 39 34Q40 32 43 32H49V46ZM54 46V32H61Q64 32 65 34L71 46Z" fill="#d0ebff"/><circle cx="87" cy="58" r="3.500" fill="#ffd43b"/>${extra}${wheel(28, 74, 11)}${wheel(72, 74, 11)}`;

A('taxi', 'o táxi', 'táxis', 'veiculo', `<rect class="o" x="40" y="15" width="24" height="12" rx="3" fill="#fff" style="stroke-width:2"/>${CAR('#ffd43b', `<path d="M12 60h76" stroke="#3d3229" stroke-width="5" stroke-dasharray="5 5"/>`)}`);

A('policia', 'o carro da polícia', 'carros da polícia', 'veiculo', `<path class="o" d="M45 27V19Q45 14 52 14Q59 14 59 19V27Z" fill="#339af0"/>${CAR('#fff', `<path d="M10 55h81v9H9.300z" fill="#339af0"/>`)}`);

A('ambulancia', 'a ambulância', 'ambulâncias', 'veiculo', `<path class="o" d="M40 25V17Q40 13 46 13Q52 13 52 17V25Z" fill="#339af0" style="stroke-width:2"/><path class="o" d="M6 30Q6 24 12 24H62Q66 24 68 28L78 46 90 50Q94 52 94 58V72Q94 76 90 76H10Q6 76 6 72Z" fill="#fff"/><path d="M62 30h3l9 17H62Z" fill="#d0ebff"/><path d="M27 32h10v8h8v10h-8v8H27v-8h-8V40h8Z" fill="#f0453f"/><path d="M7.300 64h85.400v5H7.300z" fill="#f0453f"/>${wheel(26, 76, 11)}${wheel(74, 76, 11)}`);

A('bombeiros', 'o carro dos bombeiros', 'carros dos bombeiros', 'veiculo', `<path d="M8 22H68M8 30H68M16 22v8M28 22v8M40 22v8M52 22v8M64 22v8" stroke="#868e96" stroke-width="3.500" stroke-linecap="round"/><path class="o" d="M70 31V24Q70 20 75 20Q80 20 80 24V31Z" fill="#339af0" style="stroke-width:2"/><path class="o" d="M4 36H60V76H4Z" fill="#f0453f"/><path class="o" d="M60 30H80Q84 30 86 34L94 52Q96 54 96 58V72Q96 76 92 76H60Z" fill="#f0453f"/><path d="M66 36H79L86 52H66Z" fill="#d0ebff"/><path d="M5.300 56h53.400v7H5.300z" fill="#ffd43b"/>${wheel(22, 78, 11)}${wheel(76, 78, 11)}`);

A('camiao', 'o camião', 'camiões', 'veiculo', `<path class="o" d="M4 24H62V74H4Z" fill="#339af0"/><path class="o" d="M62 38H80Q84 38 86 42L94 56Q96 58 96 62V70Q96 74 92 74H62Z" fill="#ff922b"/><path d="M68 44H79L85 56H68Z" fill="#d0ebff"/><path d="M5.300 40h55.400v8H5.300z" fill="#74c0fc"/>${wheel(20, 76, 11)}${wheel(46, 76, 11)}${wheel(80, 76, 11)}`);

A('bicicleta', 'a bicicleta', 'bicicletas', 'veiculo', `${mir(`<circle cx="24" cy="66" r="19" fill="none" stroke="#3d3229" stroke-width="6"/><circle cx="24" cy="66" r="14" fill="none" stroke="#ced4da" stroke-width="2"/>`)}${LINE('M24 66 40 38H66L50 66H24M66 38 76 66M40 38 50 66', 5, '#f0453f')}${LINE('M34 30h14M62 26h12l-6 12', 5, '#3d3229')}<circle cx="24" cy="66" r="4" fill="#3d3229"/><circle cx="76" cy="66" r="4" fill="#3d3229"/><circle class="o" cx="50" cy="66" r="6" fill="#ffd43b" style="stroke-width:2"/>`);

A('trotinete', 'a trotinete', 'trotinetes', 'veiculo', `<path class="o" d="M70 78 75 16H82L78 80Z" fill="#74c0fc"/>${LINE('M66 15h24', 7, '#3d3229')}<rect class="o" x="20" y="72" width="54" height="9" rx="4.500" fill="#339af0"/>${wheel(18, 84, 10, '#ffd43b')}${wheel(80, 84, 10, '#ffd43b')}`);

A('helicoptero', 'o helicóptero', 'helicópteros', 'veiculo', `<path d="M44 26V14M8 14H80" stroke="#4a3b2a" stroke-width="4.500" stroke-linecap="round"/><path class="o" d="M60 44 94 38V50L62 58Z" fill="#ff922b"/><path class="o" d="M87 26h9v26h-9z" fill="#f0453f"/><ellipse class="o" cx="42" cy="52" rx="34" ry="28" fill="#f0453f"/><path d="M11 52Q12 30 40 27.500V52Z" fill="#d0ebff"/><path d="M24 90H66M34 80v10M54 80v10" stroke="#4a3b2a" stroke-width="4.500" stroke-linecap="round"/>`, { sc: 'ceu' });

A('submarino', 'o submarino', 'submarinos', 'veiculo', `${LINE('M50 16V5H62', 4, '#4a3b2a')}<rect class="o" x="40" y="14" width="20" height="24" rx="4" fill="#ffc53d"/><path class="o" d="M86 48 98 36V74L86 62Z" fill="#ff922b"/><rect class="o" x="6" y="34" width="84" height="44" rx="22" fill="#ffd43b"/>${[26, 48, 70].map(x => `<circle class="o" cx="${x}" cy="56" r="8.500" fill="#d0ebff" style="stroke-width:2"/>`).join('')}`, { sc: 'fundo' });

A('navio', 'o navio', 'navios', 'veiculo', `<circle cx="40" cy="14" r="5" fill="#dee2e6"/><circle cx="50" cy="8" r="3.500" fill="#dee2e6"/><path class="o" d="M30 24h13v22H30z" fill="#f0453f"/><path class="o" d="M20 44H74V62H20Z" fill="#fff"/>${dots([[32, 53, 4], [47, 53, 4], [62, 53, 4]], '#4dabf7')}<path class="o" d="M4 60H96L86 88H16Z" fill="#339af0"/><path d="M9 69h82" stroke="#fff" stroke-width="3" opacity=".6"/>`, { sc: 'mar' });

A('escavadora', 'a escavadora', 'escavadoras', 'veiculo', `${LINE('M46 46 68 16 88 40', 12, '#4a3b2a')}${LINE('M46 46 68 16 88 40', 7, '#ffc53d')}<path class="o" d="M78 38H97Q97 58 80 58Z" fill="#868e96"/><path class="o" d="M14 40H52V70H14Z" fill="#ffc53d"/><path d="M20 46h22v13H20z" fill="#d0ebff"/><rect class="o" x="6" y="70" width="72" height="20" rx="10" fill="#3d3229"/>${dots([[18, 80, 5], [34, 80, 5], [50, 80, 5], [66, 80, 5]], '#adb5bd')}`);

A('ovni', 'o disco voador', 'discos voadores', 'veiculo', `<path d="M34 66 20 98H80L66 66Z" fill="#ffe066" opacity=".55"/><circle class="o" cx="50" cy="40" r="24" fill="#a5d8ff"/><circle cx="50" cy="38" r="11" fill="#69db7c"/>${eye(45, 37, 2.800)}${eye(55, 37, 2.800)}<ellipse class="o" cx="50" cy="58" rx="46" ry="15" fill="#adb5bd"/>${dots([[18, 58, 3.500], [34, 63, 3.500], [50, 65, 3.500], [66, 63, 3.500], [82, 58, 3.500]], '#ffd43b')}`, { sc: 'noite' });

/* ---------- natureza ---------- */
A('tulipa', 'a tulipa', 'tulipas', 'natureza', `<path d="M50 54V96" stroke="#2f9e44" stroke-width="5" stroke-linecap="round"/><path class="o" d="M50 92Q28 88 24 62Q44 68 50 92Z" fill="#40c057"/><path class="o" d="M50 92Q72 88 76 62Q56 68 50 92Z" fill="#51cf66"/><path class="o" d="M26 14 38 26 50 8 62 26 74 14Q82 58 50 60Q18 58 26 14Z" fill="#f0453f"/>`);

A('girassol', 'o girassol', 'girassóis', 'natureza', `<path d="M50 50V98" stroke="#2f9e44" stroke-width="5" stroke-linecap="round"/><path class="o" d="M50 88Q30 86 24 68Q42 70 50 88Z" fill="#40c057"/><path class="o" d="M50 80Q70 78 76 60Q58 62 50 80Z" fill="#51cf66"/>${Array.from({ length: 12 }, (_, i) => `<ellipse class="o" cx="50" cy="12" rx="7.500" ry="13" fill="${i % 2 ? '#ffc53d' : '#ffd43b'}" transform="rotate(${i * 30} 50 38)"/>`).join('')}<circle class="o" cx="50" cy="38" r="17" fill="#7a4a2a"/>${face(35, 6, 3)}`);

A('cato', 'o cato', 'catos', 'natureza', `<path class="o" d="M38 66H26Q16 66 16 56V44Q16 38 22 38Q28 38 28 44V54H38Z" fill="#51cf66"/><path class="o" d="M62 56H74Q84 56 84 46V34Q84 28 78 28Q72 28 72 34V44H62Z" fill="#51cf66"/><path class="o" d="M38 84V28Q38 12 50 12Q62 12 62 28V84Z" fill="#40c057"/><circle class="o" cx="50" cy="12" r="6" fill="#ff8fc7" style="stroke-width:2"/>${face(38, 5.500, 3)}<path d="M42 58h4M54 62h4M44 72h4M54 26h3M42 26h3" stroke="#2b8a3e" stroke-width="2" stroke-linecap="round"/><path class="o" d="M26 80H74L68 98H32Z" fill="#e8590c"/>`);

A('pinheiro', 'o pinheiro', 'pinheiros', 'natureza', `<rect class="o" x="43" y="78" width="14" height="19" fill="#8a5a2b"/><path class="o" d="M50 40 88 84H12Z" fill="#2f9e44"/><path class="o" d="M50 22 80 60H20Z" fill="#37b24d"/><path class="o" d="M50 4 72 36H28Z" fill="#40c057"/>`);

A('palmeira', 'a palmeira', 'palmeiras', 'natureza', `<path class="o" d="M42 97Q40 62 49 36H60Q54 62 58 97Z" fill="#b97f3d"/><path d="M45 60h10M44 74h12M44 86h13M48 48h9" stroke="#8a5a2b" stroke-width="2"/><path class="o" d="M54 36Q30 28 12 56Q36 46 54 36Z" fill="#2f9e44"/><path class="o" d="M54 36Q78 28 94 56Q72 46 54 36Z" fill="#2f9e44"/><path class="o" d="M54 36Q30 6 4 28Q30 34 54 36Z" fill="#40c057"/><path class="o" d="M54 36Q76 6 99 26Q76 34 54 36Z" fill="#40c057"/><path class="o" d="M54 36Q42 14 56 2Q64 18 54 36Z" fill="#51cf66"/><circle class="o" cx="49" cy="41" r="5.500" fill="#7a4a2a" style="stroke-width:2"/><circle class="o" cx="60" cy="42" r="5.500" fill="#7a4a2a" style="stroke-width:2"/>`);

A('bolota', 'a bolota', 'bolotas', 'natureza', `${STEM('M50 24q0-8 5-14')}<path class="o" d="M26 44Q26 90 50 95Q74 90 74 44Z" fill="#d9a05b"/><path class="o" d="M18 46Q18 22 50 22Q82 22 82 46Q50 56 18 46Z" fill="#8a5a2b"/><path d="M30 30 40 46M44 25 54 48M58 26 68 46M70 30 60 46M56 25 46 48M42 26 32 46" stroke="#6b3f1d" stroke-width="1.800"/>${face(64, 8, 3.600)}`);

A('trevo', 'o trevo', 'trevos', 'natureza', `<path d="M50 52Q56 76 72 94" stroke="#2f9e44" stroke-width="5" stroke-linecap="round" fill="none"/>${[0, 90, 180, 270].map(a => `<g transform="translate(50 46) rotate(${a}) translate(-21 -39.800) scale(.42)"><path class="o" d="${HEART}" fill="${a % 180 ? '#51cf66' : '#40c057'}" style="stroke-width:6"/></g>`).join('')}`);

A('raio', 'o raio', 'raios', 'natureza', `<path class="o" d="M58 4 18 56H44L36 96 82 40H54Z" fill="#ffd43b"/>`, { sc: 'noite' });

A('gota', 'a gota', 'gotas', 'natureza', `<path class="o" d="M50 6Q18 46 18 64Q18 94 50 94Q82 94 82 64Q82 46 50 6Z" fill="#4dabf7"/>${eyes(62, 11, 4.500)}${mouth(70, 5)}${cheeks(72, 20)}`, { sc: 'ceu' });

A('floconeve', 'o floco de neve', 'flocos de neve', 'natureza', `${[['#4a3b2a', 10], ['#74c0fc', 5.500]].map(([c, w]) => [0, 60, 120].map(a => `<g transform="rotate(${a} 50 50)">${LINE('M50 6V94M50 22 40 12M50 22 60 12M50 78 40 88M50 78 60 88', w, c)}</g>`).join('')).join('')}<circle class="o" cx="50" cy="50" r="8" fill="#e7f5ff" style="stroke-width:2"/>`, { sc: 'ceu' });

A('montanha', 'a montanha', 'montanhas', 'natureza', `<path class="o" d="M4 90 40 20 62 62 72 46 96 90Z" fill="#868e96"/><path class="o" d="M40 20 27 45 35 40 41 49 47 40 53 45Z" fill="#fff" style="stroke-width:2"/><path d="M62 62 54 90" stroke="#6c757d" stroke-width="2.500" stroke-linecap="round"/>`);

A('vulcao', 'o vulcão', 'vulcões', 'natureza', `<path class="o" d="M38 38Q32 22 44 18Q42 4 54 8Q66 6 60 20Q70 24 62 38Z" fill="#ff922b"/><path d="M44 36Q42 26 50 22Q58 26 56 36Z" fill="#ffd43b"/><path class="o" d="M34 36H66L94 92H6Z" fill="#8a5a2b"/><path class="o" d="M34 36H66L71 47Q64 58 58 49Q52 62 46 51Q40 60 29 47Z" fill="#f0453f" style="stroke-width:2"/>`);

A('planeta', 'o planeta', 'planetas', 'natureza', `<ellipse cx="50" cy="52" rx="46" ry="13" fill="none" stroke="#4a3b2a" stroke-width="8.500" transform="rotate(-18 50 52)"/><ellipse cx="50" cy="52" rx="46" ry="13" fill="none" stroke="#ffe066" stroke-width="4.500" transform="rotate(-18 50 52)"/><circle class="o" cx="50" cy="52" r="28" fill="#ff922b"/><path d="M24 44Q50 36 76 42M23 58Q50 50 78 54" fill="none" stroke="#ffa94d" stroke-width="5" stroke-linecap="round"/>${LINE('M6.250 66.200A46 13 -18 0 0 93.750 37.800', 8.500, '#4a3b2a')}${LINE('M6.250 66.200A46 13 -18 0 0 93.750 37.800', 4.500, '#ffe066')}`, { sc: 'noite' });

A('terra', 'a Terra', 'planetas Terra', 'natureza', `<circle class="o" cx="50" cy="50" r="42" fill="#4dabf7"/><path d="M30 22Q44 16 52 26Q50 38 40 40Q36 52 26 48Q18 38 30 22Z" fill="#51cf66"/><path d="M58 50Q72 44 80 56Q78 72 66 78Q56 70 58 50Z" fill="#51cf66"/><path d="M34 66q8-4 12 4q-4 10-12 6z" fill="#51cf66"/><path d="M64 20q10 2 14 12q-8 2-14-12z" fill="#51cf66"/><ellipse cx="30" cy="72" rx="9" ry="3" fill="#fff" opacity=".7"/><ellipse cx="68" cy="34" rx="10" ry="3" fill="#fff" opacity=".7"/>`, { nc: 1, sc: 'noite' });

A('concha', 'a concha', 'conchas', 'natureza', `<path class="o" d="M36 78H64L60 95H40Z" fill="#ffa8cf"/><path class="o" d="M50 88 40 82Q8 66 8 42Q8 16 50 14Q92 16 92 42Q92 66 60 82Z" fill="#ffc9de"/>${LINE('M50 84 22 32M50 84 36 20M50 84V16M50 84 64 20M50 84 78 32', 2.500, '#f783ac')}`, { sc: 'fundo' });
