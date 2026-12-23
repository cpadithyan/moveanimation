/* The ten avatars in three styles. Only shapes, strokes and gradients: all of it can be drawn in the app. */
const SKIN = {
  asha: ['#EDC2A2', '#D49A77', '#B4583F'], bina: ['#CF9670', '#AD7350', '#93402F'],
  chitra: ['#8F5C3E', '#6E432B', '#6A2A24'], diya: ['#DFAE89', '#C08860', '#A94A3E'],
  esha: ['#F4D6BE', '#DDAE8F', '#C4626B'], farah: ['#BD8560', '#9A6443', '#8A3A36'],
  gauri: ['#E6B894', '#C9906A', '#B4534A'], hema: ['#7C4C33', '#5D3522', '#7A2F33'],
  isha: ['#F5DBC8', '#DFB59B', '#C2606A'], jaya: ['#AE7852', '#8B5938', '#84352F'],
};
const G = '#D9A441';
const P = {
  asha:   { hair: ['#3A231B', '#1E110D', '#7A4B38'], top: ['#A3245A', '#7E1A45'], bg: ['#FBE3EA', '#F0B9CB'], b: '#E58CA8', c: '#5A1231' },
  bina:   { hair: ['#2A1A15', '#140B09', '#5E4033'], top: ['#1F7A66', '#125546'], bg: ['#DDF0E8', '#A9D6C5'], b: '#6DB8A2', c: '#0F4A40' },
  chitra: { hair: ['#2B1B15', '#150C09', '#644334'], top: ['#D98A1F', '#A96410'], bg: ['#FBEBCD', '#F0CB8B'], b: '#EDB658', c: '#6A3A0C' },
  diya:   { hair: ['#2E1C17', '#170D0A', '#6A4636'], top: ['#6A56B8', '#4A3A8C'], bg: ['#E9E5FA', '#C3B9EC'], b: '#A597DF', c: '#33266B' },
  esha:   { hair: ['#5A3423', '#3A1F14', '#A06A49'], top: ['#2F74B8', '#1F5488'], bg: ['#E0EDF9', '#AFCFEC'], b: '#7FB0DD', c: '#173F68' },
  farah:  { hair: ['#2C3A57', '#1C273E', '#566A92'], top: ['#3D4E73', '#26334F'], bg: ['#F9E6DD', '#EBBFA9'], b: '#E9A68A', c: '#7A3420' },
  gauri:  { hair: ['#54301F', '#331B11', '#965F40'], top: ['#6E8F2C', '#4C661B'], bg: ['#EDF3DA', '#CBDB9C'], b: '#AEC671', c: '#33470F' },
  hema:   { hair: ['#201512', '#0E0807', '#54392F'], top: ['#D2552C', '#A03A18'], bg: ['#FBE4D8', '#F2B798'], b: '#EE9A73', c: '#6E2410' },
  isha:   { hair: ['#7B4A29', '#553018', '#BF8655'], top: ['#544AB0', '#393182'], bg: ['#F0E4F8', '#D3B5E8'], b: '#BE97DB', c: '#47206A' },
  jaya:   { hair: ['#2F1B14', '#180D09', '#6E4533'], top: ['#8E2F55', '#641D3A'], bg: ['#FCE2DE', '#F0B0A8'], b: '#E98E86', c: '#641D2C' },
};
const NAMES = Object.keys(P);
const cap = 'M100 37C72 37 60 58 63 90C65 97 68 97 69 92C70 74 80 60 100 54C120 60 130 74 131 92C132 97 135 97 137 90C140 58 128 37 100 37Z';
const curls = (pts, r) => pts.map(([x, y, k = 1]) => `M${x - r * k} ${y}a${r * k} ${r * k} 0 1 0 ${2 * r * k} 0a${r * k} ${r * k} 0 1 0 ${-2 * r * k} 0`).join('');
const ring = (n, rx, ry, cx, cy, a0, a1) => Array.from({ length: n }, (_, i) => { const a = (a0 + (a1 - a0) * i / (n - 1)) * Math.PI / 180; return [+(cx + rx * Math.cos(a)).toFixed(1), +(cy + ry * Math.sin(a)).toFixed(1), i % 2 ? 1 : 1.14]; });
const swirl = (pts, r) => pts.map(([x, y]) => `M${x - r} ${y + 2}c0 ${-r * 1.5} ${r * 1.7} ${-r * 1.5} ${r * 1.7} ${-r * .1}c0 ${r * .9} ${-r} ${r * .8} ${-r} 0`).join('');
const cBack = ring(15, 45, 43, 100, 84, 150, 390), cFront = ring(8, 29, 27, 100, 78, 196, 344);
const jBack = [...ring(11, 39, 40, 100, 82, 180, 360), [59, 98], [55, 114, 1.1], [57, 131], [66, 143, .9], [141, 98], [145, 114, 1.1], [143, 131], [134, 143, .9]];
const jFront = [[69, 86, .9], [73, 74], [81, 65, .9], [131, 86, .9], [127, 74], [119, 65, .9]];
/* back: behind the face. front: over it. lines: strands. */
const HAIR = {
  asha: { back: 'M104 35C64 32 53 62 54 94C55 120 39 134 44 162C48 184 74 184 82 168L120 168C130 184 153 180 156 160C160 136 145 122 146 94C147 62 140 37 104 35Z',
    front: 'M113 45C92 46 74 60 70 88C69 104 72 118 62 136C50 118 52 66 74 47C90 34 109 36 113 45ZM113 45C126 50 131 66 131 88C132 104 130 118 139 136C151 116 149 66 130 48C124 42 116 40 113 45Z',
    lines: 'M108 43C86 44 66 62 64 92C64 106 64 116 60 126M100 40C78 42 62 60 60 88M118 45C134 54 138 72 137 94C137 108 138 116 141 126' },
  bina: { back: 'M126 116a17 18 0 1 0 34 0a17 18 0 1 0 -34 0', front: cap, flowers: ring(9, 17, 18, 143, 116, -120, 150),
    lines: 'M100 43C82 46 68 62 66 86M97 40C78 42 65 56 63 78M100 43C118 46 132 62 134 86M103 40C122 42 135 56 137 78M100 38L100 48M133 112C138 104 150 106 152 114M134 120C140 128 150 126 153 119' },
  chitra: { back: [curls(cBack, 14), 'M58 60H142V112H58Z'], front: ['M64 92C62 58 80 46 100 46C120 46 138 58 136 92C131 74 118 66 100 66C82 66 69 74 64 92Z', curls(cFront, 8.5)], lines: swirl(cBack.filter((_, i) => i % 2 === 0), 6) + swirl(cFront.filter((_, i) => i % 2), 4) },
  diya: { back: 'M58 60H142V160H58Z', front: cap, lines: 'M100 43C84 47 72 60 69 80M100 43C116 47 128 60 131 80M100 38V48',
    veil: 'M100 27C56 27 47 66 50 104C52 142 38 164 32 204H168C162 164 148 142 150 104C153 66 144 27 100 27ZM100 42C126 42 137 62 136 94C136 124 128 144 118 164L100 178L82 164C72 144 64 124 64 94C63 62 74 42 100 42Z',
    edge: 'M82 164C72 144 64 124 64 94C63 62 74 42 100 42C126 42 137 62 136 94C136 124 128 144 118 164', folds: 'M56 84C54 122 50 152 42 190M60 116C60 146 56 166 52 194M144 84C146 122 150 152 158 190M140 116C140 146 144 166 148 194M72 40C60 50 56 64 55 78M128 40C140 50 144 64 145 78' },
  esha: { back: 'M100 35C62 35 55 64 56 94C56 112 54 124 57 135C66 141 78 139 82 130H118C122 139 134 141 143 135C146 124 144 112 144 94C145 64 138 35 100 35Z',
    front: 'M100 38C72 38 62 58 62 84C62 104 60 120 60 134C70 136 75 122 73 82C82 77 92 76 100 76C108 76 118 77 127 82C125 122 130 136 140 134C140 120 138 104 138 84C138 58 128 38 100 38Z',
    lines: 'M100 41C96 52 95 64 95 74M92 42C85 52 83 64 82 76M108 42C115 52 117 64 118 76M82 45C71 56 67 72 67 94C67 108 66 118 65 128M118 45C129 56 133 72 133 94C133 108 134 118 135 128' },
  farah: { back: 'M100 32C62 32 53 64 55 98C56 124 50 142 40 160L100 186L160 160C150 142 144 124 145 98C147 64 138 32 100 32Z', noNeck: 1,
    veil: 'M100 32C62 32 53 64 55 98C56 126 46 150 26 172C22 184 22 196 22 204H178C178 196 178 184 174 172C154 150 144 126 145 98C147 64 138 32 100 32ZM100 55C120 55 130 70 130 91C130 112 118 126 100 130C82 126 70 112 70 91C70 70 80 55 100 55Z',
    under: 'M100 49C78 49 67 68 67 90C68 74 80 60 100 60C120 60 132 74 133 90C133 68 122 49 100 49Z', folds: 'M66 112C74 134 104 144 140 128M60 126C76 152 116 156 150 140M52 146C76 172 126 172 162 156M120 38C136 50 140 74 138 98M82 38C68 48 62 64 61 84M44 168C64 186 110 190 140 182' },
  gauri: { back: 'M110 70H130C135 90 137 112 130 124C126 130 121 126 119 118Z', front: cap, braid: 1, lines: 'M100 43C82 46 68 62 66 86M97 40C78 42 65 56 63 78M100 43C118 46 132 62 134 86M103 40C122 42 135 56 137 78' },
  hema: { back: 'M80 27a20 18 0 1 0 40 0a20 18 0 1 0 -40 0', front: 'M100 37C72 37 60 58 63 90C65 97 68 97 69 92C70 68 82 54 100 52C118 54 130 68 131 92C132 97 135 97 137 90C140 58 128 37 100 37Z', dy: 9,
    lines: 'M84 32C88 18 106 14 116 24M88 38C94 26 108 24 114 34M100 40C96 44 92 48 90 52M84 42C74 50 68 64 66 82M116 42C126 50 132 64 134 82M92 40C82 46 76 54 73 62M108 40C118 46 124 54 127 62' },
  isha: { back: 'M100 35C62 34 54 64 56 90C50 104 52 120 60 131C70 137 80 131 82 122H118C120 131 130 137 140 131C148 120 150 104 144 90C146 64 138 35 100 35Z',
    front: 'M86 45C108 45 127 60 130 88C131 101 129 112 136 126C150 110 147 64 127 47C112 34 90 35 86 45ZM86 45C75 50 70 66 69 88C69 101 71 112 64 126C50 110 53 64 72 48C78 42 85 40 86 45Z',
    lines: 'M92 42C114 44 134 62 136 90C137 104 134 112 138 122M100 39C122 42 139 60 141 88M82 45C66 54 62 72 63 92C64 106 62 114 62 122M57 96C54 108 56 118 61 126M143 96C146 108 144 118 139 126' },
  jaya: { back: [curls(jBack, 14), 'M58 60H142V158H58Z'], front: ['M64 92C62 58 80 46 100 46C120 46 138 58 136 92C131 74 118 66 100 66C82 66 69 74 64 92Z', curls(jFront, 8)], band: 'M67 72C72 48 86 40 100 40C114 40 128 48 133 72', lines: swirl(jBack.filter((_, i) => i % 2 === 0), 6) },
};
const JAW = { asha: 0, bina: 1, chitra: 2, diya: 0, esha: 2, farah: 0, gauri: 1, hema: 3, isha: 1, jaya: 2 };
const FACE = [
  'M100 50C121 50 131 65 131 86C131 106 117 124 100 129C83 124 69 106 69 86C69 65 79 50 100 50Z',
  'M100 50C122 50 132 65 131 87C130 104 113 125 100 130C87 125 70 104 69 87C68 65 78 50 100 50Z',
  'M100 50C121 50 132 66 132 88C132 110 118 126 100 128C82 126 68 110 68 88C68 66 79 50 100 50Z',
  'M100 50C121 50 131 65 131 87C131 107 122 120 109 128C104 130 96 130 91 128C78 120 69 107 69 87C69 65 79 50 100 50Z',
];
const TILT = { asha: -4, bina: 3, chitra: 0, diya: -3, esha: 3, farah: 2, gauri: 5, hema: -2, isha: -4, jaya: 3 };
const NECK = { asha: 'v', bina: 'saree', chitra: 'boat', diya: 'round', esha: 'collar', gauri: 'saree', hema: 'v', isha: 'collar', jaya: 'round' };
let uid = 0;
const p = (d, fill, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
const s = (d, c, w, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const lg = (id, a, b, v = 'x1="0" y1="0" x2="1" y2="1"') => `<linearGradient id="${id}" ${v}><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;

function clothes(n, top, skin, shade, flat) {
  const kind = NECK[n]; let o = '';
  if (HAIR[n].noNeck) return '';
  o += p('M85 108V146C76 150 66 152 60 156L62 192H140L143 158C136 153 124 150 115 146V108Z', skin);
  o += p('M85 122C92 134 108 134 115 124V130C108 146 92 144 85 134Z', shade, `opacity="${flat ? .75 : .55}"`);
  const body = { v: 'M77 149C52 155 34 164 28 204H172C166 164 148 155 123 149L101 184Z', round: 'M76 149C52 155 34 164 28 204H172C166 164 148 155 124 149C120 170 80 170 76 149Z', boat: 'M60 153C44 159 33 172 28 204H172C167 172 156 159 140 153C126 166 74 166 60 153Z', collar: 'M80 147C52 155 34 164 28 204H172C166 164 148 155 120 147L100 172Z', saree: 'M74 150C52 156 34 166 28 204H172C168 178 160 164 146 157C128 168 88 172 74 150Z' }[kind];
  o += p(body, top[0]);
  if (kind === 'saree') o += p('M66 152C50 157 34 168 28 204H150C120 200 84 182 74 150Z', top[1]) + s('M74 150C84 182 120 200 150 204', G, 2.6);
  if (kind === 'collar') o += p('M80 146L72 158L90 180L100 171Z', '#FFF8F3') + p('M120 146L128 158L110 180L100 171Z', '#FFF8F3');
  if (kind === 'v') o += s('M77 149L101 184L123 149', top[1], 2.2);
  if (kind === 'round') o += s('M76 149C80 170 120 170 124 149', G, 2.2);
  if (kind === 'boat') o += s('M60 153C74 166 126 166 140 153', top[1], 2.2);
  return o;
}
function braid(h) {
  let o = ''; const pts = [[128, 122, 13], [133, 136, 13], [136, 150, 12], [137, 164, 11], [136, 177, 10]];
  for (const [x, y, r] of pts) o += p(`M${x} ${y - r * .75}C${x - r * 1.1} ${y - r * .7} ${x - r * 1.05} ${y + r * .5} ${x} ${y + r * .85}C${x - r * .1} ${y + r * .2} ${x} ${y - r * .3} ${x} ${y - r * .75}Z`, h[0]) + p(`M${x} ${y - r * .75}C${x + r * 1.1} ${y - r * .7} ${x + r * 1.05} ${y + r * .5} ${x} ${y + r * .85}C${x + r * .1} ${y + r * .2} ${x} ${y - r * .3} ${x} ${y - r * .75}Z`, h[1]) + s(`M${x - r * .6} ${y - r * .3}Q${x - r * .5} ${y + r * .2} ${x - r * .1} ${y + r * .5}`, h[2], 1, 'opacity=".7"');
  return o + `<rect x="130" y="183" width="12" height="5" rx="2.5" fill="${G}"/>` + p('M131 188C128 198 132 204 136 206C140 204 144 198 141 188Z', h[0]);
}
const ears = (skin, shade) => `<ellipse cx="68" cy="93" rx="5" ry="8" fill="${skin}"/><ellipse cx="132" cy="93" rx="5" ry="8" fill="${shade}"/>`;
function jewels(n) {
  const e = { bina: 'jhumka', gauri: 'jhumka', hema: 'hoop', esha: '', isha: '', diya: '', chitra: 'hoop', jaya: 'hoop' }[n]; let o = '';
  for (const x of n === 'bina' ? [66.5] : [66.5, 133.5]) {
    if (e === 'jhumka') o += `<circle cx="${x}" cy="102" r="2.4" fill="${G}"/>` + p(`M${x - 5} 112C${x - 5} 104 ${x + 5} 104 ${x + 5} 112Z`, G) + `<circle cx="${x}" cy="114.5" r="1.6" fill="#F3D48E"/>`;
    if (e === 'hoop') o += `<circle cx="${x}" cy="110" r="7.5" fill="none" stroke="${G}" stroke-width="2.2"/>`;
    if (e === 'stud') o += `<circle cx="${x}" cy="101" r="2.4" fill="#FFF4E0"/>`;
  }
  return o;
}
const necklace = n => ({ asha: s('M86 150Q100 170 114 150', G, 1.3) + `<circle cx="100" cy="161.5" r="2.4" fill="${G}"/>`, bina: s('M80 150Q100 172 121 151', G, 2.4), hema: s('M85 149Q100 166 115 149', G, 1.6) }[n] || '');
const bindi = n => ['bina', 'gauri', 'diya'].includes(n) ? `<circle cx="100" cy="75" r="${n === 'bina' ? 2.4 : 1.7}" fill="#B3123F"/>` : '';

/* Style A: soft portrait */
function features(n, sk, lip, id) {
  const dark = '#2A1712', brow = { esha: '#4A2A1B', isha: '#5E3820', gauri: '#3F2417' }[n] || '#22130E'; let o = '';
  for (const m of [1, -1]) {
    const t = m === 1 ? '' : 'transform="translate(200 0) scale(-1 1)"';
    o += `<g ${t}>` + p('M77 81C81 76.6 87 76 92.4 78.6C87 78 82 78.8 77 81Z', brow, `stroke="${brow}" stroke-width="1.1" stroke-linejoin="round"`)
      + p('M79 91C82 86.4 89.5 86 93 91.6C89 94.8 83 94.6 79 91Z', '#FFF9F4') + `<circle cx="86.4" cy="90.4" r="3.7" fill="${n === 'esha' || n === 'isha' ? '#5B3A22' : '#2F1A12'}"/><circle cx="87.6" cy="89" r="1.1" fill="#fff"/>`
      + s('M76.6 90.6C81 85.4 89.6 85 93.4 91.4', dark, 1.9) + s('M80.4 84.4C84 82.4 88.6 82.4 91.6 84.6', sk[1], 1, 'opacity=".9"') + '</g>';
  }
  o += s('M104 88C103 96 105 101 105.4 104.6', sk[1], 1.3, 'opacity=".75"') + s('M95.4 106.2C97.4 108.4 102.6 108.4 104.6 106.2', sk[1], 1.6);
  o += p('M87.4 112.8C92 113.4 97 111.8 100 113.2C103 111.8 108 113.4 112.6 112.8C108 116.8 92 116.8 87.4 112.8Z', lip) + p('M87.4 112.8C92 116.8 108 116.8 112.6 112.8C109.6 122.4 90.4 122.4 87.4 112.8Z', lip, 'opacity=".78"') + s('M95.6 118.8Q100 120 104.4 118.8', '#fff', 1, 'opacity=".4"') + s('M85.6 111.2Q86.4 112.6 87.6 113M114.4 111.2Q113.6 112.6 112.4 113', sk[1], 1.3);
  o += `<ellipse cx="80" cy="104" rx="9" ry="6.5" fill="url(#${id}k)"/><ellipse cx="120" cy="104" rx="9" ry="6.5" fill="url(#${id}k)"/>`;
  if (n === 'gauri' || n === 'bina') o += `<circle cx="106" cy="104.4" r="1.3" fill="${G}"/>`;
  return o;
}
const glasses = c => `<g fill="rgba(255,255,255,.14)" stroke="${c}" stroke-width="1.9"><circle cx="85.6" cy="91" r="10.6"/><circle cx="114.4" cy="91" r="10.6"/></g>` + s('M96.2 89.6Q100 87.6 103.8 89.6M75 89L68 87M125 89L132 87', c, 1.9);
const flower = pts => pts.map(([x, y]) => [0, 72, 144, 216, 288].map(a => `<ellipse cx="${x}" cy="${y - 2.6}" rx="1.9" ry="2.8" fill="#FFFDF6" transform="rotate(${a} ${x} ${y})"/>`).join('') + `<circle cx="${x}" cy="${y}" r="1.2" fill="#F2CF6B"/>`).join('');

function front(n, style) {
  const id = 'g' + (++uid), c = P[n], H = HAIR[n], sk = SKIN[n], A = style === 'A';
  const hf = A ? `url(#${id}h)` : c.hair[0], sf = A ? `url(#${id}s)` : sk[0], cloth = A ? [`url(#${id}t)`, c.top[1]] : c.top;
  const defs = `<defs><clipPath id="${id}c"><circle cx="100" cy="100" r="100"/></clipPath><clipPath id="${id}f"><path d="${FACE[JAW[n]]}"/></clipPath>` + lg(id + 'b', ...c.bg, 'x1="0" y1="0" x2="0" y2="1"') + lg(id + 'h', c.hair[0], c.hair[1], 'x1="0" y1="0" x2=".4" y2="1"') + lg(id + 's', sk[0], sk[1], 'x1=".25" y1=".1" x2="1.15" y2="1"') + lg(id + 't', ...c.top, 'x1="0" y1="0" x2=".6" y2="1"') + `<radialGradient id="${id}k"><stop offset="0" stop-color="${sk[2]}" stop-opacity=".42"/><stop offset="1" stop-color="${sk[2]}" stop-opacity="0"/></radialGradient></defs>`;
  let o = A ? `<circle cx="100" cy="100" r="100" fill="url(#${id}b)"/>` : `<circle cx="100" cy="100" r="100" fill="${c.b}"/>` + p('M34 204V92C34 66 60 52 78 38C88 30 96 20 100 8C104 20 112 30 122 38C140 52 166 66 166 92V204Z', c.bg[0], 'opacity=".55"');
  const strands = H.lines ? s(H.lines, c.hair[2], A ? 1.3 : 1.5, `opacity="${A ? .55 : .9}"`) : '';
  o += `<g transform="translate(-10 ${(H.dy || 4) - 10}) scale(1.1)">`;
  const head = `rotate(${TILT[n]} 100 130)`;
  o += `<g transform="${head}">` + [H.back].flat().map(d => p(d, n === 'farah' ? cloth[0] : n === 'diya' ? c.top[1] : c.hair[1])).join('') + '</g>' + clothes(n, cloth, sk[0], sk[1], !A) + necklace(n);
  o += `<g transform="${head}">`;
  if (!H.veil && !['asha', 'esha', 'isha'].includes(n)) o += ears(sk[0], sk[1]);
  o += p(FACE[JAW[n]], sf);
  if (A) o += features(n, sk, sk[2], id); else o += `<g clip-path="url(#${id}f)">` + p('M108 44C122 66 112 88 118 104C120 114 112 124 104 134H140V44Z', sk[1], 'opacity=".62"') + '</g>';
  o += bindi(n);
  if (!A && n === 'isha') o += ''; 
  if (n !== 'farah') o += (A ? '' : '') + [H.front].flat().map(d => p(d, hf)).join('') + strands;
  if (H.band) o += s(H.band, c.top[0], 6.5) + s(H.band, G, 1.2, 'transform="translate(0 -1.5)"');
  if (n === 'isha') o += glasses(A ? '#6B2A46' : '#4A2036');
  if (H.under) o += p(H.under, '#1C273E');
  if (n === 'diya') o += p('M64 90C64 104 66 116 70 126C74 122 70 104 69 90ZM136 90C136 104 134 116 130 126C126 122 130 104 131 90Z', c.hair[1]);
  if (H.veil) { const v = n === 'farah' ? cloth : (A ? cloth : c.top); o += p(H.veil, v[0], 'fill-rule="evenodd"') + s(H.folds, n === 'farah' ? c.hair[2] : (A ? '#8F7FD6' : '#9486D8'), A ? 1.5 : 1.7, 'opacity=".7"'); if (H.edge) o += s(H.edge, G, 2.8); }
  o += jewels(n);
  if (H.flowers) o += flower(H.flowers);
  if (H.braid) o += `</g>${braid(c.hair)}<g>`;
  return `<svg viewBox="0 0 200 200" role="img" aria-label="${n}">${defs}<g clip-path="url(#${id}c)">${o}</g></g></g></svg>`;
}

/* Style C: side profile, like a cameo */
const PROF = 'M96 46C116 46 127 54 129 66C130 72 129 76 130 80C131 86 141 96 142 100C143 103 137 104 135 105C135 107 138 109 137.6 111C137.4 112.6 134 113 134 113.6C134 114.4 137 115.4 136.6 117.4C136 120 132.6 120.6 132.6 122.6C132.8 125 135 127 133.4 131C131 136.4 121 137 113 137.6C109 140 109 150 112 160L74 164C80 146 78 132 74 120C62 106 60 46 96 46Z';
const SKULL = 'M124 58C118 64 116 70 114 78C112 84 106 86 102 92C98 104 90 116 78 126C58 112 50 86 58 64C66 42 104 32 124 48C127 51 127 55 124 58Z';
const CH = {
  asha: { d: [SKULL, 'M84 40C48 62 58 108 44 130C32 148 44 176 66 184C82 186 92 168 90 148C88 128 94 112 100 90Z'], l: 'M118 52C92 52 74 70 70 98C66 124 52 136 52 158M110 62C92 68 82 84 80 106C78 130 66 142 66 172M100 46C76 50 62 68 60 96' },
  bina: { d: [SKULL, curls([[56, 118, 1]], 19)], l: 'M118 54C92 56 74 74 66 104M112 66C96 72 84 88 74 112M104 46C80 48 64 66 60 92M46 112C50 104 64 104 68 114M46 124C54 132 64 130 70 122', f: ring(8, 19, 19, 56, 118, 100, 330) },
  chitra: { d: [SKULL, curls([[118, 50], [104, 40, 1.1], [86, 38, 1.2], [68, 46, 1.2], [54, 60, 1.2], [47, 78, 1.2], [47, 98, 1.2], [56, 116, 1.1], [72, 126, 1], [90, 60, 1.6], [72, 82, 1.6], [84, 104, 1]], 14), 'M58 56H100L96 92L84 118H58Z'], l: swirl([[112, 52], [92, 44], [72, 50], [56, 68], [52, 90], [62, 110], [90, 66], [74, 86], [82, 106]], 7) },
  diya: { d: SKULL, l: 'M118 54C104 56 96 60 90 66M112 66C104 68 98 74 94 82', v: 'M112 36C70 24 44 52 46 92C48 130 34 160 24 204H150C124 190 100 170 98 140C96 112 92 92 98 70C102 56 110 50 118 47C120 42 118 38 112 36Z', e: 'M118 47C110 50 102 56 98 70C92 92 96 112 98 140C100 170 124 190 150 204', w: 'M90 44C64 54 58 84 62 118C64 150 54 176 46 200M82 74C76 104 82 140 74 196M88 130C88 160 98 184 116 200' },
  esha: { d: [SKULL, 'M124 50C130 58 128 70 126 78C120 76 116 76 113 80C110 96 108 116 104 132C88 140 66 138 58 130C48 104 46 76 62 54C80 34 112 34 124 50Z'], l: 'M118 48C92 50 78 70 78 132M108 42C78 46 64 72 66 130M122 54C104 60 94 84 92 134M121 62C112 72 104 100 102 128' },
  farah: { d: '', v: 'M114 36C72 24 46 50 48 90C50 126 42 146 26 168L18 204H166C160 178 140 166 124 158C116 152 112 146 114 138C104 134 100 122 104 104C106 88 114 72 126 58C126 48 122 40 114 36Z', w: 'M104 42C76 54 66 86 74 116C80 136 98 144 114 142M92 44C64 60 56 90 62 120C70 148 100 156 124 158M54 130C62 160 108 174 146 176M40 156C60 184 110 194 156 192', u: 'M126 58C114 72 106 88 104 104C101 90 104 62 121 50Z' },
  gauri: { d: SKULL, l: 'M118 54C92 56 74 74 66 104M112 66C96 72 84 88 74 112M104 46C80 48 64 66 60 92', br: [[70, 126], [64, 140], [60, 154], [57, 168], [55, 182]] },
  hema: { d: [SKULL, curls([[66, 34, 1]], 19)], l: 'M118 54C98 48 82 44 74 46M112 66C92 58 76 54 68 54M102 84C84 74 68 66 60 66M82 118C72 102 60 84 57 74M54 28C60 18 76 20 80 32M56 40C64 48 76 46 82 38', dy: 6 },
  isha: { d: [SKULL, 'M86 38C52 50 48 82 48 102C42 116 48 130 58 136C74 142 92 134 96 122C92 112 98 100 104 90Z'], l: 'M118 52C92 54 76 72 74 98C74 112 68 122 70 134M108 44C82 48 64 68 62 96C62 112 56 120 60 132M112 66C98 72 88 84 86 102C86 114 82 122 84 132', gl: 1 },
  jaya: { d: [SKULL, curls([[60, 66, 1.1], [52, 84, 1.2], [48, 104, 1.2], [47, 124, 1.2], [54, 142, 1.1], [70, 148, 1], [82, 134, 1], [84, 114, 1.1], [70, 100, 1.4], [66, 124, 1.4], [80, 86, 1.2]], 14), 'M56 60H96L92 100L84 140H56Z'], l: swirl([[56, 76], [52, 98], [52, 122], [62, 142], [78, 126], [74, 104], [80, 88]], 7), bd: 'M112 45C94 56 84 72 80 94' },
};
function cameo(n) {
  const id = 'g' + (++uid), c = P[n], k = CH[n], sk = SKIN[n], isF = n === 'farah';
  let o = `<circle cx="100" cy="100" r="100" fill="${c.c}"/>` + `<circle cx="104" cy="98" r="74" fill="${c.b}" opacity=".9"/>`;
  o += `<g transform="translate(4 ${(k.dy || 2)})">`;
  o += p(PROF, sk[0]) + p('M113 137.6C109 140 109 150 112 160L96 162C94 150 100 140 113 137.6Z', sk[1], 'opacity=".7"');
  o += p('M22 206C28 176 50 162 76 154C84 164 100 168 113 156C136 162 154 180 158 206Z', c.top[0]) + s('M76 154C84 164 100 168 113 156', n === 'bina' || n === 'gauri' ? G : c.top[1], 2.6);
  o += s('M113 87C117 90.4 122 90.6 126 88', '#2A1712', 1.8) + s('M114.6 88.6L112 91.4M118 90.2L116.6 93.6M122 90.4L122 93.8', '#2A1712', 1.2) + p('M112 78C117 74 122 74 127 77C122 76 117 77 112 78Z', '#2A1712', 'stroke="#2A1712" stroke-width=".9"');
  o += p('M137.6 111C135 110 131 111.4 128 113.4C131 114 134 113.8 134 113.6C134 113 137.4 112.6 137.6 111Z', sk[2]) + p('M128 113.4C131 114.2 134 113.8 134 113.8C134 114.6 137 115.4 136.6 117.4C133 119 129.6 117 128 113.4Z', sk[2], 'opacity=".8"');
  if (k.d) o += [k.d].flat().map(d => p(d, c.hair[0])).join('') + (k.l ? s(k.l, c.hair[2], 1.5, 'opacity=".95"') : '');
  if (!k.v && !['esha', 'isha'].includes(n)) o += `<ellipse cx="97" cy="95" rx="5.6" ry="8.4" fill="${sk[0]}" transform="rotate(12 97 95)"/>` + s('M99 90C95 89 93 94 96 98', sk[1], 1.3);
  if (['bina', 'gauri'].includes(n)) o += `<circle cx="95" cy="104" r="2.2" fill="${G}"/>` + p('M89.6 114C89.6 106 100.4 106 100.4 114Z', G) + `<circle cx="95" cy="116.6" r="1.6" fill="#F3D48E"/>`;
  if (['asha', 'chitra', 'hema', 'jaya'].includes(n)) o += `<circle cx="95" cy="111" r="7.6" fill="none" stroke="${G}" stroke-width="2.1"/>`;
  if (k.br) k.br.forEach(([x, y]) => { o += p(`M${x + 3} ${y - 9}C${x - 14} ${y - 8} ${x - 12} ${y + 5} ${x} ${y + 10}Z`, c.hair[0]) + p(`M${x + 3} ${y - 9}C${x + 16} ${y - 5} ${x + 11} ${y + 7} ${x} ${y + 10}Z`, c.hair[1]) + s(`M${x - 6} ${y - 3}Q${x - 6} ${y + 3} ${x - 2} ${y + 6}`, c.hair[2], 1.1); });
  if (k.bd) o += s(k.bd, c.top[0], 6.5) + s(k.bd, G, 1.2);
  if (k.u) o += p(k.u, '#1C273E');
  if (k.v) { o += p(k.v, isF ? c.top[0] : c.top[0]) + s(k.w, isF ? '#6E82AC' : '#9486D8', 1.6, 'opacity=".85"'); if (k.e) o += s(k.e, G, 2.8); }
  if (k.f) o += flower(k.f);
  if (['bina', 'gauri', 'diya'].includes(n)) o += `<circle cx="127.4" cy="69" r="1.8" fill="#B3123F"/>`;
  if (k.gl) o += `<ellipse cx="121" cy="90" rx="8.4" ry="9.6" fill="rgba(255,255,255,.16)" stroke="#4A2036" stroke-width="1.9"/>` + s('M112.6 88L99 87', '#4A2036', 1.9);
  if (['asha', 'hema', 'bina'].includes(n)) o += s('M80 152Q98 166 111 151', G, 1.8);
  o += '</g>';
  return `<svg viewBox="0 0 200 200" role="img" aria-label="${n}"><defs><clipPath id="${id}c"><circle cx="100" cy="100" r="100"/></clipPath></defs><g clip-path="url(#${id}c)">${o}</g></svg>`;
}
/* Today's avatars, copied from the app, for comparison */
const NOW = { asha: ['#fbe3ea', '#e9b998', '#2b1b14', 'long', '#d4537e'], bina: ['#e1f5ee', '#c68863', '#1c1410', 'bun', '#1d9e75'], chitra: ['#faeeda', '#8d5a3b', '#150f0c', 'curly', '#ba7517'], diya: ['#eeedfe', '#d9a37c', '#7a3b5e', 'scarf', '#7f77dd'], esha: ['#e6f1fb', '#f1cfb3', '#4a2c1a', 'short', '#378add'], farah: ['#fbeaf0', '#b57a54', '#2f3a52', 'scarf', '#993556'], gauri: ['#eaf3de', '#e2b08a', '#6b3a1e', 'braid', '#639922'], hema: ['#faece7', '#7a4a30', '#0d0a08', 'bun', '#d85a30'], isha: ['#f1e6fa', '#f3d6c0', '#8a5a2b', 'short', '#534ab7'], jaya: ['#fbe3ea', '#a8714b', '#1a120d', 'curly', '#993556'] };
function now(n) {
  const [bg, sk, h, k, t] = NOW[n], E = '#3a2a20';
  const back = { long: p('M26 52C24 24 76 24 74 52L76 92L24 92Z', h), braid: p('M26 52C24 24 76 24 74 52L76 92L24 92Z', h), bun: `<circle cx="50" cy="20" r="10" fill="${h}"/>` + p('M28 48C26 24 74 24 72 48Z', h), curly: p(curls([[30, 34], [40, 26], [50, 23], [60, 26], [70, 34], [27, 46], [73, 46]], 10), h), short: p('M27 62C23 24 77 24 73 62Z', h), scarf: p('M24 56C22 22 78 22 76 56L78 96L22 96Z', h) }[k];
  const fr = k === 'curly' ? '' : k === 'scarf' ? p('M30 46C30 28 70 28 70 46C70 36 30 36 30 46Z', h) : p('M30 44C34 30 66 30 70 44C60 38 40 38 30 44Z', h);
  return `<svg viewBox="0 0 100 100" role="img" aria-label="${n}" style="background:${bg};border-radius:50%">${back}${p('M16 104C16 82 34 76 50 76C66 76 84 82 84 104Z', t)}${k === 'braid' ? [76, 86, 96].map((y, i) => `<ellipse cx="${68 - i}" cy="${y}" rx="5" ry="7" fill="${h}"/>`).join('') : ''}<rect x="43" y="62" width="14" height="16" rx="5" fill="${sk}"/><ellipse cx="50" cy="50" rx="19" ry="21" fill="${sk}"/>${fr}<circle cx="43" cy="52" r="2" fill="${E}"/><circle cx="57" cy="52" r="2" fill="${E}"/>${s('M44 59Q50 64 56 59', E, 2)}</svg>`;
}
const DRAW = { A: n => front(n, 'A'), B: n => front(n, 'B'), C: cameo, now };
