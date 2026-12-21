'use strict';
/* Vamos Brincar! — ilustrações: mais brinquedos, música, coisas de casa e roupa */

const OUT = (d, w, c) => LINE(d, w + 5, '#4a3b2a') + LINE(d, w, c); /* traço grosso com contorno */

/* ---------- brinquedos e música ---------- */
A('peluche', 'o peluche', 'peluches', 'coisa', `${mir(`<circle class="o" cx="31" cy="14" r="9" fill="#c98b52"/><ellipse class="o" cx="20" cy="58" rx="9" ry="13" transform="rotate(25 20 58)" fill="#c98b52"/><ellipse class="o" cx="34" cy="88" rx="12" ry="9" fill="#c98b52"/>`)}<ellipse class="o" cx="50" cy="68" rx="24" ry="24" fill="#c98b52"/><ellipse cx="50" cy="72" rx="14" ry="14" fill="#f3dcc0"/><circle class="o" cx="50" cy="30" r="23" fill="#c98b52"/><ellipse cx="50" cy="37" rx="9" ry="7" fill="#f3dcc0"/><ellipse cx="50" cy="34" rx="3.500" ry="2.600" fill="${K}"/>${eye(41, 27, 3.400)}${eye(59, 27, 3.400)}${mouth(38, 3)}<path class="o" d="M50 53 39 47V59ZM50 53 61 47V59Z" fill="#f0453f" style="stroke-width:1.800"/>`);

A('cubos', 'os cubos', 'cubos', 'coisa', `${[[8, 52, '#f0453f', 'A'], [52, 52, '#339af0', 'B'], [30, 10, '#ffd43b', 'C']].map(([x, y, c, t]) => `<rect class="o" x="${x}" y="${y}" width="40" height="40" rx="6" fill="${c}"/><text x="${x + 20}" y="${y + 30}" font-size="28" font-weight="700" text-anchor="middle" fill="#fff" font-family="Fredoka,Arial Rounded MT Bold,sans-serif">${t}</text>`).join('')}`, { nc: 1 });

A('piao', 'o pião', 'piões', 'coisa', `<rect class="o" x="46" y="4" width="8" height="20" rx="3" fill="#8a5a2b"/><path class="o" d="M14 38Q14 20 50 20Q86 20 86 38Q80 64 50 95Q20 64 14 38Z" fill="#f0453f"/><path d="M15.500 42Q50 54 84.500 42L80 53Q50 64 20 53Z" fill="#ffd43b"/><path d="M27 64Q50 72 73 64L65 74Q50 79 35 74Z" fill="#339af0"/>`);

A('ioio', 'o ioiô', 'ioiôs', 'coisa', `${LINE('M50 26V8', 3, '#4a3b2a')}<circle cx="50" cy="6" r="4" fill="none" stroke="#4a3b2a" stroke-width="3"/><circle class="o" cx="50" cy="60" r="34" fill="#9b5de5"/><circle class="o" cx="50" cy="60" r="17" fill="#ffd43b"/><polygon points="${starPts(50, 60, 10, 4.500)}" fill="#fff"/>`);

A('balde', 'o balde', 'baldes', 'coisa', `<path d="M24 38Q50 2 76 38" fill="none" stroke="#4a3b2a" stroke-width="3.500"/><path class="o" d="M16 38H84L74 93H26Z" fill="#f0453f"/><rect class="o" x="11" y="32" width="78" height="12" rx="6" fill="#ffd43b"/><polygon points="${starPts(50, 68, 13, 5.500)}" fill="#ffd43b"/>`);

A('futebol', 'a bola de futebol', 'bolas de futebol', 'coisa', `<circle class="o" cx="50" cy="50" r="42" fill="#fff"/><polygon points="50,34 65,45 59,63 41,63 35,45" fill="#3d3229"/>${LINE('M50 34V17M65 45 81 40M59 63 69 77M41 63 31 77M35 45 19 40', 2.500, '#3d3229')}${[0, 72, 144, 216, 288].map(a => `<path d="M40 10Q50 7.500 60 10L50 18Z" fill="#3d3229" transform="rotate(${a} 50 50)"/>`).join('')}`);

A('basquete', 'a bola de basquete', 'bolas de basquete', 'coisa', `<circle class="o" cx="50" cy="50" r="42" fill="#ff922b"/>${LINE('M8 50H92M50 8V92M20 21Q42 50 20 79M80 21Q58 50 80 79', 2.600, '#4a3b2a')}`);

A('dado', 'o dado', 'dados', 'coisa', `<rect class="o" x="12" y="12" width="76" height="76" rx="17" fill="#fff"/>${dots([[31, 31], [69, 31], [50, 50], [31, 69], [69, 69]], '#f0453f', 7.500)}`);

A('catavento', 'o cata-vento', 'cata-ventos', 'coisa', `<rect class="o" x="47" y="42" width="6" height="56" rx="3" fill="#b97f3d"/>${[['#f0453f', '#c92a2a'], ['#ffd43b', '#f5a700'], ['#339af0', '#1c7ed6'], ['#40c057', '#2f9e44']].map(([c, k], i) => `<g transform="rotate(${i * 90} 50 40)"><path class="o" d="M50 40 76 16V40Z" fill="${k}"/><path class="o" d="M50 40V4L76 16Z" fill="${c}"/></g>`).join('')}<circle class="o" cx="50" cy="40" r="6" fill="#fff" style="stroke-width:2"/>`);


A('castelo', 'o castelo', 'castelos', 'coisa', `${mir(`<path d="M16 26V6" stroke="#4a3b2a" stroke-width="2.500" stroke-linecap="round"/><path class="o" d="M16 6 29 11 16 16Z" fill="#f0453f" style="stroke-width:1.500"/><path class="o" d="M6 93V26h6v7h7v-7h7v67Z" fill="#ced4da"/><rect x="12" y="46" width="8" height="13" rx="4" fill="#4a3b2a"/>`)}<path class="o" d="M26 93V48h8v7h8v-7h16v7h8v-7h8V93Z" fill="#e9ecef"/><path class="o" d="M39 93V76Q39 63 50 63Q61 63 61 76V93Z" fill="#8a5a2b"/><path d="M50 64V93" stroke="#5c3a1c" stroke-width="2"/>`);

A('tenda', 'a tenda', 'tendas', 'coisa', `<path d="M50 14V3" stroke="#4a3b2a" stroke-width="2.500" stroke-linecap="round"/><path class="o" d="M50 3 63 8 50 13Z" fill="#339af0" style="stroke-width:1.500"/><path class="o" d="M50 12 95 90H5Z" fill="#ff922b"/><path d="M50 14 27 89H17Z" fill="#ffd43b" opacity=".7"/><path d="M50 14 73 89H83Z" fill="#ffd43b" opacity=".7"/><path class="o" d="M50 42 67 90H33Z" fill="#7a4a2a"/>`);

A('guitarra', 'a guitarra', 'guitarras', 'coisa', `<g transform="rotate(35 50 50)"><rect class="o" x="42" y="-6" width="16" height="13" rx="3" fill="#7a4a2a"/><rect class="o" x="46" y="4" width="8" height="46" fill="#b97f3d"/><circle class="o" cx="50" cy="56" r="16" fill="#e8a756"/><circle class="o" cx="50" cy="76" r="21" fill="#e8a756"/><circle cx="50" cy="57" r="14.500" fill="#e8a756"/><circle cx="50" cy="76" r="19.500" fill="#e8a756"/><circle cx="50" cy="64" r="6.500" fill="#4a3b2a"/><rect x="42" y="82" width="16" height="4" rx="2" fill="#4a3b2a"/><path d="M48 6V84M52 6V84" stroke="#fff8e7" stroke-width="1"/></g>`);

A('xilofone', 'o xilofone', 'xilofones', 'coisa', `<path d="M8 28 92 38M8 68 92 58" stroke="#8a5a2b" stroke-width="5" stroke-linecap="round"/>${[['#f0453f', 9, 70], ['#ff922b', 26, 62], ['#ffd43b', 43, 54], ['#40c057', 60, 46], ['#339af0', 77, 38]].map(([c, x, h]) => `<rect class="o" x="${x}" y="${48 - h / 2}" width="14" height="${h}" rx="4" fill="${c}"/>`).join('')}${OUT('M34 96 62 80', 3, '#e8c592')}<circle class="o" cx="65" cy="78" r="7" fill="#f0453f" style="stroke-width:2"/>`);

A('maracas', 'as maracas', 'maracas', 'coisa', `${[[30, -20, '#f0453f', '#ffd43b'], [70, 20, '#40c057', '#fff']].map(([x, a, c, s]) => `<g transform="rotate(${a} ${x} 50)"><rect class="o" x="${x - 4}" y="54" width="8" height="40" rx="4" fill="#b97f3d"/><ellipse class="o" cx="${x}" cy="34" rx="18" ry="22" fill="${c}"/><path d="M${x - 17} 30h34M${x - 17} 40h34" stroke="${s}" stroke-width="4"/></g>`).join('')}`, { nc: 1 });

A('trompete', 'a corneta', 'cornetas', 'coisa', `<rect class="o" x="2" y="44" width="10" height="12" rx="3" fill="#e6a800"/>${[26, 38, 50].map(x => `<rect class="o" x="${x}" y="28" width="8" height="18" rx="3" fill="#f0453f" style="stroke-width:2"/>`).join('')}<path class="o" d="M8 44H62L94 24V76L62 56H8Z" fill="#ffc53d"/><path d="M62 45v10" stroke="#e6a800" stroke-width="3"/>`);

/* ---------- em casa ---------- */
A('cadeira', 'a cadeira', 'cadeiras', 'casa', `${OUT('M28 62V95M72 62V95', 5, '#b97f3d')}<rect class="o" x="28" y="6" width="44" height="50" rx="7" fill="#e8a756"/><path d="M42 14v34M58 14v34" stroke="#b97f3d" stroke-width="4" stroke-linecap="round"/><rect class="o" x="20" y="52" width="60" height="13" rx="6" fill="#f0453f"/>`);

A('cama', 'a cama', 'camas', 'casa', `<rect class="o" x="6" y="22" width="14" height="66" rx="5" fill="#b97f3d"/><rect class="o" x="84" y="46" width="10" height="42" rx="4" fill="#b97f3d"/><rect class="o" x="14" y="52" width="74" height="26" rx="6" fill="#fff"/><rect class="o" x="21" y="40" width="26" height="17" rx="8" fill="#e7f5ff"/><path class="o" d="M44 52H88V78H44Z" fill="#339af0"/>${dots([[56, 62, 3], [70, 68, 3], [80, 60, 3]], '#ffd43b')}`);

A('candeeiro', 'o candeeiro', 'candeeiros', 'casa', `<rect class="o" x="46" y="46" width="8" height="40" fill="#b97f3d"/><ellipse class="o" cx="50" cy="89" rx="22" ry="7" fill="#8a5a2b"/><path class="o" d="M32 8H68L82 50H18Z" fill="#ffd43b"/><path d="M24 42h52" stroke="#ff922b" stroke-width="3"/>`);

A('relogio', 'o relógio', 'relógios', 'casa', `<circle class="o" cx="50" cy="50" r="43" fill="#339af0"/><circle class="o" cx="50" cy="50" r="33" fill="#fff"/>${dots([[50, 23], [77, 50], [50, 77], [23, 50]], '#adb5bd', 3)}${LINE('M50 50V30M50 50 64 58', 4.500)}<circle cx="50" cy="50" r="4" fill="#f0453f"/>`);

A('chave', 'a chave', 'chaves', 'casa', `<path class="o" d="M44 44H95V56H87V69H79V56H72V64H64V56H44Z" fill="#ffc53d"/><circle class="o" cx="28" cy="50" r="23" fill="#ffc53d"/><circle class="o" cx="24" cy="50" r="8" fill="#fff8e7"/>`);

A('lampada', 'a lâmpada', 'lâmpadas', 'casa', `<path class="o" d="M50 5Q20 5 20 36Q20 52 34 62V71H66V62Q80 52 80 36Q80 5 50 5Z" fill="#ffe066"/>${LINE('M42 64 40 42 50 50 60 42 58 64', 2.500, '#f08c00')}<rect class="o" x="36" y="70" width="28" height="18" rx="4" fill="#adb5bd"/><path d="M37 76h26M37 82h26" stroke="#868e96" stroke-width="2"/>${LINE('M43 94h14', 5, '#4a3b2a')}`);

A('vela', 'a vela', 'velas', 'casa', `<ellipse class="o" cx="50" cy="89" rx="32" ry="7" fill="#74c0fc"/><rect class="o" x="34" y="40" width="32" height="48" rx="5" fill="#fff8e7"/><path d="M35.300 46Q40 58 46 48Q50 44 56 48Q60 54 64.700 46V43H35.300Z" fill="#ffe8cc"/><path class="o" d="M50 37Q35 24 50 5Q65 24 50 37Z" fill="#ff922b"/><path d="M50 35Q43 27 50 16Q57 27 50 35Z" fill="#ffd43b"/>`);

A('telemovel', 'o telemóvel', 'telemóveis', 'casa', `<rect class="o" x="26" y="5" width="48" height="90" rx="10" fill="#343a40"/><rect x="31" y="14" width="38" height="64" rx="4" fill="#d0ebff"/>${[['#f0453f', 35, 19], ['#ffd43b', 52, 19], ['#40c057', 35, 36], ['#339af0', 52, 36], ['#9b5de5', 35, 53], ['#ff922b', 52, 53]].map(([c, x, y]) => `<rect x="${x}" y="${y}" width="13" height="13" rx="4" fill="${c}"/>`).join('')}<circle cx="50" cy="86.500" r="4" fill="#adb5bd"/>`);

A('livro', 'o livro', 'livros', 'casa', `<path class="o" d="M14 14H74Q84 14 84 24V86H24Q14 86 14 76Z" fill="#f0453f"/><path class="o" d="M22 74H84V91H24Q16 91 16 82.500Q16 74 22 74Z" fill="#fff"/><path d="M26 82.500h56" stroke="#ced4da" stroke-width="2"/><rect x="30" y="28" width="38" height="24" rx="5" fill="#ffd43b"/><polygon points="${starPts(49, 41, 9, 4)}" fill="#f0453f"/>`);

A('chavena', 'a chávena', 'chávenas', 'casa', `${LINE('M36 24q-6-8 0-16M52 24q-6-8 0-16', 3, '#adb5bd')}<ellipse class="o" cx="48" cy="90" rx="40" ry="6.500" fill="#dee2e6"/>${OUT('M74 44Q94 44 92 58Q90 70 72 68', 5, '#74c0fc')}<path class="o" d="M16 34H78V60Q78 86 47 86Q16 86 16 60Z" fill="#74c0fc"/>${dots([[32, 52, 4], [47, 66, 4], [62, 52, 4]], '#fff')}`);

A('escova', 'a escova de dentes', 'escovas de dentes', 'casa', `<g transform="rotate(-35 50 50)"><rect class="o" x="66" y="27" width="26" height="20" rx="4" fill="#fff"/><path d="M73 28v16M79 28v16M85 28v16" stroke="#ced4da" stroke-width="2"/><path class="o" d="M68 27Q72 16 80 20Q90 16 90 27Z" fill="#63e6be" style="stroke-width:2"/><rect class="o" x="2" y="43" width="92" height="13" rx="6.500" fill="#339af0"/><path d="M12 49.500h30" stroke="#74c0fc" stroke-width="4" stroke-linecap="round"/></g>`);

A('banheira', 'a banheira', 'banheiras', 'casa', `${[[28, 32, 10], [46, 26, 12], [64, 32, 10], [78, 37, 6.500]].map(([x, y, r]) => `<circle class="o" cx="${x}" cy="${y}" r="${r}" fill="#e7f5ff" style="stroke-width:2"/>`).join('')}${LINE('M24 80v12M76 80v12', 6, '#4a3b2a')}<path class="o" d="M6 44H94V56Q94 82 70 82H30Q6 82 6 56Z" fill="#fff"/><rect class="o" x="2" y="39" width="96" height="11" rx="5.500" fill="#74c0fc"/>`);

A('vaso', 'o vaso', 'vasos', 'casa', `<path class="o" d="M50 60Q28 50 28 22Q50 30 50 60Z" fill="#40c057"/><path class="o" d="M50 60Q72 50 74 18Q52 30 50 60Z" fill="#51cf66"/><path class="o" d="M50 62Q43 40 50 8Q58 40 50 62Z" fill="#2f9e44"/><path class="o" d="M24 58H76L70 95H30Z" fill="#e8590c"/><rect class="o" x="20" y="52" width="60" height="12" rx="4" fill="#f76707"/>`);

A('mochila', 'a mochila', 'mochilas', 'casa', `<path d="M34 22Q34 4 50 4Q66 4 66 22" fill="none" stroke="#4a3b2a" stroke-width="4.500"/><rect class="o" x="18" y="18" width="64" height="77" rx="18" fill="#9b5de5"/><path d="M19.500 42h61" stroke="#6f42c1" stroke-width="3"/><rect class="o" x="28" y="54" width="44" height="29" rx="8" fill="#c59cf0"/><rect class="o" x="44" y="37" width="12" height="10" rx="2" fill="#ffd43b" style="stroke-width:2"/>`);

A('sofa', 'o sofá', 'sofás', 'casa', `${LINE('M18 84v8M82 84v8', 5, '#4a3b2a')}<rect class="o" x="14" y="24" width="72" height="44" rx="12" fill="#ff922b"/><rect class="o" x="20" y="58" width="60" height="24" rx="6" fill="#ffc078"/><path d="M50 59.500v21" stroke="#e8590c" stroke-width="2"/><rect class="o" x="4" y="44" width="20" height="42" rx="9" fill="#ffa94d"/><rect class="o" x="76" y="44" width="20" height="42" rx="9" fill="#ffa94d"/>`);

A('televisao', 'a televisão', 'televisões', 'casa', `${LINE('M36 5 50 21 64 5', 3, '#4a3b2a')}${LINE('M26 82v11M74 82v11', 5, '#4a3b2a')}<rect class="o" x="6" y="20" width="88" height="63" rx="10" fill="#495057"/><rect x="14" y="28" width="60" height="47" rx="6" fill="#a5d8ff"/><circle cx="58" cy="42" r="7" fill="#ffd43b"/><path d="M14 68Q36 50 58 66Q66 60 74 64V69Q74 75 68 75H20Q14 75 14 69Z" fill="#69db7c"/>${dots([[84, 38, 4.500], [84, 54, 4.500]], '#ffd43b')}`);

/* ---------- roupa ---------- */
A('tshirt', 'a camisola', 'camisolas', 'roupa', `<path class="o" d="M34 10Q50 24 66 10L94 26 84 47 72 41V91H28V41L16 47 6 26Z" fill="#339af0"/>${LINE('M36 12Q50 26 64 12', 4, '#1c7ed6')}<polygon points="${starPts(50, 60, 13, 5.500)}" fill="#ffd43b"/>`);

A('calcas', 'as calças', 'calças', 'roupa', `<path class="o" d="M24 8H76L82 93H56L50 42 44 93H18Z" fill="#4c6ef5"/><path d="M24 19H76" stroke="#364fc7" stroke-width="3"/>${LINE('M30 24Q30 34 40 34M70 24Q70 34 60 34M50 19V40', 2, '#364fc7')}<circle cx="50" cy="13.500" r="2.500" fill="#ffd43b"/>`, { nc: 1 });

A('vestido', 'o vestido', 'vestidos', 'roupa', `<path class="o" d="M36 8 44 16Q50 20 56 16L64 8 70 30 62 40 90 91H10L38 40 30 30Z" fill="#ff8fc7"/><path d="M38.500 40H61.500" stroke="#e64980" stroke-width="4"/>${dots([[36, 62], [52, 56], [64, 66], [28, 80], [46, 76], [62, 82], [76, 78]], '#fff', 3)}`);

A('meia', 'a meia', 'meias', 'roupa', `<path class="o" d="M36 12H68V54Q68 62 62 68L44 88Q34 96 22 88Q12 78 22 68L36 54Z" fill="#40c057"/><path d="M37.300 30h29.400M37.300 42h29.400" stroke="#fff" stroke-width="4.500"/><path class="o" d="M33 5H71V20H33Z" fill="#fff"/><path d="M16 80Q20 92 34 92Q24 88 22 76Z" fill="#f0453f"/>`);

A('sapato', 'o sapato', 'sapatos', 'roupa', `<path class="o" d="M8 50Q8 38 16 40L34 46Q44 30 54 34L60 46Q80 50 90 60Q94 64 94 72H8Z" fill="#f0453f"/>${LINE('M38 46l9 7M45 39l9 8', 3.500, '#fff')}<path d="M72 51Q84 56 92 66V71H70Z" fill="#fff" opacity=".85"/><path class="o" d="M6 70H94V78Q94 85 88 85H12Q6 85 6 78Z" fill="#fff"/>`);

A('galocha', 'a galocha', 'galochas', 'roupa', `<path class="o" d="M34 8H66V58H80Q92 60 92 76V86H34Z" fill="#ffd43b"/><path class="o" d="M30 84H95V93H30Z" fill="#e6a800"/><path class="o" d="M31 6H69V19H31Z" fill="#ffe066"/>${dots([[50, 34, 4], [44, 50, 3], [56, 66, 4], [76, 74, 3]], '#ff922b')}`);

A('gorro', 'o gorro', 'gorros', 'roupa', `<circle class="o" cx="50" cy="15" r="12" fill="#fff"/><path class="o" d="M16 66Q16 24 50 24Q84 24 84 66Z" fill="#f0453f"/>${LINE('M26 52l8-8 8 8 8-8 8 8 8-8 8 8', 3.500, '#ffd43b')}<rect class="o" x="10" y="62" width="80" height="23" rx="11" fill="#fff"/><path d="M26 66v15M38 66v15M50 66v15M62 66v15M74 66v15" stroke="#dee2e6" stroke-width="2.500" stroke-linecap="round"/>`);

A('cachecol', 'o cachecol', 'cachecóis', 'roupa', `<path class="o" d="M54 40 78 46 74 90H52Z" fill="#37b24d"/><path d="M53.500 60h23M52.800 74h22.500" stroke="#ffd43b" stroke-width="5"/>${LINE('M56 90v7M63 90v7M70 90v7', 3, '#37b24d')}<path class="o" d="M14 30Q50 8 86 30L82 52Q50 34 18 52Z" fill="#40c057"/><path d="M32.500 25 35 42M50 21.500V40M67.500 25 65 42" stroke="#ffd43b" stroke-width="5"/>`);

A('luva', 'a luva', 'luvas', 'roupa', `<path class="o" d="M30 62V34Q30 10 50 10Q70 10 70 34V40Q74 30 82 32Q90 36 86 48L74 70V76H30Z" fill="#f0453f"/><g transform="translate(39 32) scale(.22)"><path d="${HEART}" fill="#fff"/></g><rect class="o" x="26" y="70" width="52" height="21" rx="9" fill="#fff"/><path d="M38 74v13M50 74v13M62 74v13" stroke="#dee2e6" stroke-width="2.500" stroke-linecap="round"/>`);

A('oculos', 'os óculos', 'óculos', 'roupa', `${mir(`${LINE('M10 44 3 34', 5, '#f0453f')}<circle cx="27" cy="54" r="19" fill="#a5d8ff" stroke="#4a3b2a" stroke-width="11"/><circle cx="27" cy="54" r="19" fill="#a5d8ff" stroke="#f0453f" stroke-width="6"/><path d="M17 50q4-8 12-8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>`)}${LINE('M44 50Q50 44 56 50', 5, '#f0453f')}`, { nc: 1 });

A('bone', 'o boné', 'bonés', 'roupa', `<path class="o" d="M40 60Q70 50 96 66Q99 76 90 75Q64 66 40 72Z" fill="#1c7ed6"/><path class="o" d="M14 64Q14 22 50 22Q80 22 82 64Z" fill="#339af0"/>${LINE('M48 25Q38 44 38 63', 2.500, '#1c7ed6')}<circle class="o" cx="48" cy="22" r="5" fill="#ffd43b" style="stroke-width:2"/>`);

A('casaco', 'o casaco', 'casacos', 'roupa', `<path class="o" d="M34 8H66L92 28 86 72 74 70V93H26V70L14 72 8 28Z" fill="#ff922b"/><path d="M50 22V93" stroke="#4a3b2a" stroke-width="2.600"/><path class="o" d="M34 8 50 26 66 8 58 5H42Z" fill="#ffc078" style="stroke-width:2"/>${dots([[57, 40], [57, 55], [57, 70]], '#fff3d6', 3)}<path d="M31 66h12M63 78h8" stroke="#e8590c" stroke-width="3" stroke-linecap="round"/>`);
