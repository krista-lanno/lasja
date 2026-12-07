/* Ühised andmestruktuurid ja abifunktsioonid.
   Ülesannete failid (js/data/b*.js) kasutavad funktsioone P, mc, num, ord, match, frc. */

window.PROBLEMS = [];

window.BLOCKS = {
  1: 'Sirgjooneline liikumine',
  2: 'Kõverjooneline liikumine',
  3: 'Pöörlemine ja ringliikumine',
  4: 'Jõud ja hõõrdejõud',
  5: 'Kaal, kesktõmme, gravitatsioon',
  6: 'Töö, võimsus, energia',
  7: 'Impulss, jäävusseadused, põrge',
  8: 'Ideaalse gaasi olekuvõrrand',
  9: 'Siseenergia, töö, I seadus',
  10: 'Coulombi seadus',
  11: 'Elektrivälja tugevus ja potentsiaal',
  12: 'Laengu liikumine, mahtuvus',
  13: 'Tarbijate ühendusviisid',
  14: 'Suletud vooluahelad',
  15: 'KT2 variandid',
  16: 'Kinemaatika',
  17: 'Relatiivsusteooria alused',
  18: 'Newtoni seadused, inertsijõud, mass',
  19: 'Hõõrde- ja takistusjõud',
  20: 'Töö, võimsus, energia',
  21: 'Gravitatsioon',
  22: 'Impulss ja põrked',
  23: 'Aine ehitus, soojus, vedelikud',
  24: 'Ideaalne gaas, termodünaamika',
  25: 'Elektrostaatika',
  26: 'Alalisvool',
  27: 'Magnetism',
  28: 'Elektromagnetiline induktsioon',
  29: 'Geomeetriline optika',
  30: 'Laineoptika',
  31: 'Aatom ja kiirgus'
};

/* Kontrolltööd. Iga KT-l on oma teemad. */
window.KTS = {
  1: { short: 'KT1', name: 'Mehaanika', sub: 'Füüs. ül. kogu I · mehaanika', blocks: [1, 2, 3, 4, 5, 6, 7] },
  2: { short: 'KT2', name: 'Gaasid ja elekter', sub: 'Kogu I ja II · termodünaamika, elektrostaatika, alalisvool', blocks: [8, 9, 10, 11, 12, 13, 14, 15] },
  3: { short: 'Eksam', name: 'Teooriaküsimused', sub: 'LAJSA eksami 225 kordamisküsimust', blocks: [16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31] }
};
function ktOf(b) { return b >= 16 ? 3 : b >= 8 ? 2 : 1; }

/* Eksami teemade viimased küsimuse numbrid (teema 16 = küsimused 1...7 jne). */
const EXAM_LAST = { 16: 7, 17: 12, 18: 20, 19: 28, 20: 44, 21: 55, 22: 63, 23: 91, 24: 116, 25: 141, 26: 163, 27: 172, 28: 185, 29: 201, 30: 215, 31: 225 };

window.KINDS = { T: 'Tunnis', K: 'Kodus', S: 'Sarnane', V: 'Variant' };

/* Ülesanne. o = {id, b, k, text, fig, viz, given, find, steps, sol, ans, note, src}
   uid on salvestuse ja lingi võti: KT1 ülesannetel sama mis id (vanad tulemused jäävad alles),
   KT2 ülesannetel 'kt2-' + id, sest kogu II numbrid kattuvad kogu I numbritega. */
function P(o) {
  if (!o.id) o.id = String(o.n);
  if (!o.n) o.n = o.id;
  o.kt = ktOf(o.b);
  o.uid = o.kt === 1 ? o.id : (o.kt === 2 ? 'kt2-' : 'eksam-') + o.id;
  if (o.src === undefined && o.kt < 3) o.src = o.kt === 1 ? 'I' : (parseInt(o.id, 10) >= 400 ? 'I' : 'II');
  window.PROBLEMS.push(o);
}

/* Eksamiküsimuse vastus (js/exam/a*.js). n = küsimuse number, küsimuse tekst tuleb failist js/exam/questions.js.
   parts = [[pealkiri, sisu], ...]. Kui sisu on massiiv, on see tuletuskäik: sammud õiges järjekorras.
   o = {src: konspekti koht, fig: SVG, note: märkus, miss: 'part' | 'full' kui konspektis vastus osaliselt või täiesti puudub} */
function A(n, parts, o) {
  const b = +Object.keys(EXAM_LAST).find(k => n <= EXAM_LAST[k]);
  P(Object.assign({ id: String(n), b, k: 'E', text: window.EXAMQ[n - 1], parts }, o || {}));
}

/* Valikvastus. Õige variant algab tärniga '*'. Variandi järel '||' tuleb selgitus,
   miks see variant vale (või õige) on. */
function mc(q, opts, ex, hint, extra) {
  const options = opts.map(s => {
    let correct = false;
    if (s.startsWith('*')) { correct = true; s = s.slice(1); }
    const [t, why] = s.split('||');
    return { t: t.trim(), correct, why: why ? why.trim() : '' };
  });
  return Object.assign({ type: 'mc', q, options, ex: ex || '', hint: hint || '' }, extra || {});
}

/* Arvvastus. a = õige väärtus põhiühikus u. opt: {tol, hint, ex, final, alts:[{a, msg}], abs, units:[...]} */
function num(q, a, u, opt) {
  return Object.assign({ type: 'num', q, a, u: u || '', tol: 0.03 }, opt || {});
}

/* Järjestamine. items antakse õiges järjekorras, kuvatakse segatult. */
function ord(q, items, ex, hint) {
  return { type: 'order', q, items, ex: ex || '', hint: hint || '' };
}

/* Sobitamine. pairs = [[vasak, parem], ...] */
function match(q, pairs, ex, hint) {
  return { type: 'match', q, pairs, ex: ex || '', hint: hint || '' };
}

/* Jõudude joonis. scene vt js/forces.js */
function frc(q, scene, ex, hint) {
  return { type: 'forces', q, scene, ex: ex || '', hint: hint || '' };
}

/* ---------- Matemaatika kuvamine ----------
   Kõik valemid käivad läbi ühe tee: md() leiab tekstist $...$ ja $$...$$, texFix() ühtlustab
   kirjapildi ja renderTex() teeb KaTeX-iga HTML-i. Andmefailides olevat TeX-i ei muudeta. */

const texCache = new Map();

function texFix(t) {
  return t
    // TeX-is kirjutame kümnendmurrud punktiga, kuvamisel tehakse neist komad
    .replace(/(\d)\.(\d)/g, '$1{,}$2')
    // arv kujul 9·10^9 ei jagune kahele reale
    .replace(/(\d)\s*\\cdot\s*(?=10\^)/g, '$1\\cdot\\nobreak ')
    // KaTeX ei tunne märki · käsu \text sees (\text{N·m} annaks punase veateate)
    .replace(/\\text\{[^{}]*\}/g, m => m.replace(/·/g, '}{\\cdot}\\text{'))
    // astendaja kõrgus käib viimase ühiku, mitte terve kaldkriipsuga murru järgi: \text{m/s}^2
    .replace(/\\text\{([^{}]*\/)([^{}/]+)\}\^/g, '\\text{$1}\\text{$2}^')
    // sõnalised indeksid (kogu, min, pöörd) püstkirjas, muidu loetakse neid tähtede korrutisena
    .replace(/_\{(el|[a-zõäöüšž]{3,}(?:,[a-zõäöüšž]{3,})*)\}/g, '_{\\text{$1}}');
}

function escHtml(t) { return t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

function renderTex(t, display) {
  const key = (display ? 'D' : 'I') + t;
  if (texCache.has(key)) return texCache.get(key);
  let html;
  try {
    // murd teksti sees on täissuuruses, muidu on lugeja ja nimetaja loetamatult väikesed
    const big = !display && /\\frac(?![a-z])/.test(t) ? '\\displaystyle ' : '';
    html = window.katex.renderToString(big + texFix(t), { displayMode: display, throwOnError: true, strict: false });
    if (display) html = splitAtRelations(html);
    else if (t.length <= 32) html = html.replace('class="katex"', 'class="katex keep"'); // lühike valem jääb ühele reale
  } catch (e) {
    console.error('Valemit ei saanud kuvada:', t, e);
    html = display ? '<span class="tex-fallback">' + escHtml(t) + '</span>' : '<code>' + escHtml(t) + '</code>';
  }
  texCache.set(key, html);
  return html;
}

/* Eraldi real seisev valem jagatakse rühmadeks (koma ja \quad järel või ⇒ ees algab uus valem) ja
   rühma sees osadeks seosemärkide (=, ≈) ees. Kui kõik mahub reale, ei muutu midagi; kitsal ekraanil
   algab uus rida uue valemi või seosemärgiga, mitte suvalisest kohast. */
function splitAtRelations(html) {
  const tpl = document.createElement('template');
  tpl.innerHTML = html;
  const root = tpl.content.querySelector('.katex-html');
  if (!root) return html;
  const is = (n, cls) => n.classList.contains(cls);
  const groups = [];
  let group, part;
  const open = (cls, parent) => { const e = document.createElement('span'); e.className = cls; if (parent) parent.appendChild(e); return e; };
  const newGroup = () => { groups.push(group = open('eqgroup')); part = open('eqpart', group); };
  // tõstab sõlmed alates kohast k uude osasse
  const moveTail = (base, k) => {
    const tail = Array.from(base.children).slice(k), b = open('base', part);
    tail.forEach(n => b.appendChild(n));
    return b;
  };
  newGroup();
  Array.from(root.children).forEach(base => {
    part.appendChild(base);
    const kids = Array.from(base.children);
    const punct = kids.findIndex(n => is(n, 'mpunct'));
    let gap = punct < 0 ? -1 : kids.findIndex((n, i) => i > punct && is(n, 'mspace') && parseFloat(n.style.marginRight) >= 1);
    while (gap > 0 && kids[gap + 1] && is(kids[gap + 1], 'mspace')) gap++;
    if (gap > 0 && kids[gap + 1]) { newGroup(); base = moveTail(base, gap + 1); }
    // KaTeX jätab seosemärgi eelmise osa lõppu: tõstame selle järgmise osa algusesse
    let k = base.children.length - 1;
    while (k >= 0 && is(base.children[k], 'mspace')) k--;
    if (k < 1 || !is(base.children[k], 'mrel') || is(base.children[k - 1], 'strut')) return;
    if (base.children[k].textContent.includes('⇒')) newGroup(); else part = open('eqpart', group);
    moveTail(base, k);
  });
  groups.forEach(g => root.appendChild(g));
  return tpl.innerHTML;
}

/* Teksti sisse kirjutatud $...$ ja $$...$$ muudetakse valemiteks. Ülejäänud on HTML.
   Tühi rida tähendab uut lõiku. Piktogramme (emoji) liideses ei kuvata.
   big = true: murrud täissuuruses (vastusevariandid, kus valem on omaette real). */
function md(s, big) {
  if (s == null) return '';
  return String(s)
    .replace(/[\u{1F300}-\u{1FAFF}]\uFE0F?\s*/gu, '')
    .replace(/\n[ \t]*\n/g, '<span class="pgap"></span>')
    .replace(MD, (m, block, inline, punct, space, digit) => {
      if (block != null) return renderTex(block, true);
      if (inline != null) return glue(renderTex((big ? '\\displaystyle ' : '') + inline, false), punct) + (space ? '&nbsp;' : '');
      return digit ? digit + '&nbsp;' : m;
    });
}
/* Üks läbikäik: $$valem$$ | $valem$ koos kirjavahemärgiga | HTML-silt (jääb puutumata) | arv ja ühik.
   Arvu ja ühiku vahele tuleb sidumistühik, et „13 m/s²“ ei jaguneks kahele reale. */
const UNIT = String.raw`(?=(?:°C|[pnµmkMG]?(?:m|s|g|N|J|W|V|A|C|F|Pa|Hz|Ω|L)|K|t|h|min|atm|mol|rad|%)(?![\p{L}]))`;
const MD = new RegExp(String.raw`\$\$([\s\S]+?)\$\$|\$([^$]+?)\$(?:([.,;:!?)]+)|( )` + UNIT + String.raw`)?|<[^>]*>|(\d) ` + UNIT, 'gu');

/* Valemi järel olev kirjavahemärk ei tohi üksi järgmisele reale sattuda. */
function glue(html, punct) {
  if (!punct) return html;
  const i = html.lastIndexOf('<span class="base">');
  const tail = '</span></span>'; // .katex-html ja .katex lõpp
  if (i < 0 || !html.endsWith(tail)) return html + punct;
  return html.slice(0, i) + '<span class="nobr">' + html.slice(i, -tail.length) + '<span class="punct">' + punct + '</span></span>' + tail;
}

/* Valemiga nupu nimi ekraanilugejale: brauser ei anna ainult valemist koosnevale nupule nime. */
const TEX_WORDS = { cdot: '·', approx: '≈', neq: '≠', le: '≤', ge: '≥', leq: '≤', geq: '≥', gg: '≫', sim: '~', pm: '±', to: '→', Rightarrow: '⇒', infty: '∞', int: '∫', sum: '∑', circ: '°', ldots: '…', dots: '…',
  alpha: 'α', beta: 'β', gamma: 'γ', varepsilon: 'ε', eta: 'η', mu: 'µ', nu: 'ν', pi: 'π', rho: 'ρ', sigma: 'σ', tau: 'τ', upsilon: 'υ', varphi: 'φ', omega: 'ω', Delta: 'Δ', Omega: 'Ω' };
function plain(s) {
  return String(s).replace(/<[^>]*>/g, ' ').replace(/\$+([^$]+)\$+/g, (m, t) => {
    t = t.replace(/(\d)\.(\d)/g, '$1,$2').replace(/\\(?:text|vec|dot|ddot|mathrm)\s*\{([^{}]*)\}/g, '$1').replace(/\\(?:left|right|vec|dot|ddot|displaystyle)(?![a-z])/g, '');
    for (let i = 0, prev; i < 6 && prev !== t; i++) {
      prev = t;
      t = t.replace(/([_^])\{([^{}]*)\}/g, '$1($2)').replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, '($1)/($2)').replace(/\\sqrt\s*(?:\{([^{}]*)\}|(\w))/g, (x, a, b) => '√(' + (a || b) + ')');
    }
    return t.replace(/\\([a-zA-Z]+)/g, (x, w) => TEX_WORDS[w] || (' ' + w + ' ')).replace(/\\[ ,;!]/g, ' ').replace(/[\\{}]/g, '');
  }).replace(/\s+/g, ' ').trim();
}

/* Vektorid ja tähised väljaspool TeX-i: 'v_z' ja 'F_Q' kuvatakse alaindeksiga. */
const SUB = /_([A-Za-zõäöüšž0-9]+)/g;
function subHtml(t) { return String(t).replace(SUB, '<sub>$1</sub>'); }
function subSvg(t) {
  // dy töötab igas brauseris, baseline-shift mitte
  return String(t).replace(/_(?:\{([^}]+)\}|([A-Za-zõäöüšž0-9]+))/g, (m, a, b) =>
    `<tspan dy=".3em" font-size="75%">${a || b}</tspan><tspan dy="-.225em">\u200b</tspan>`);
}
function fixSvgSubs(root) {
  root.querySelectorAll('svg text').forEach(t => {
    if (!t.children.length && t.textContent.includes('_')) t.innerHTML = subSvg(escHtml(t.textContent));
  });
}

/* Väikesed joonikoonid nuppude jaoks */
function icon(name) {
  const d = {
    menu: 'M3 5h14M3 10h14M3 15h14', close: 'M5 5l10 10M15 5L5 15', check: 'M4 10.5l4 4 8-9', cross: 'M5.5 5.5l9 9M14.5 5.5l-9 9',
    up: 'M5 12l5-5 5 5', down: 'M5 8l5 5 5-5', play: 'M6 4l10 6-10 6z', pause: 'M7 4v12M13 4v12'
  }[name];
  return `<svg class="icon" viewBox="0 0 20 20" aria-hidden="true"><path d="${d}"/></svg>`;
}

/* ---------- Arvude lugemine ---------- */

// Lubab: 4,2  4.2e5  4,2*10^5  4,2·10^5  2*9,8*3  sqrt(2)  pi  −1,5
function parseNumber(str) {
  if (str == null) return NaN;
  let s = String(str).trim();
  if (!s) return NaN;
  s = s.replace(/\s+/g, '')
       .replace(/[−–]/g, '-')
       .replace(/[·×⋅]/g, '*')
       .replace(/,/g, '.')
       .replace(/\*\*/g, '^')
       .replace(/π/g, 'pi')
       .replace(/√/g, 'sqrt');
  let i = 0;
  function peek() { return s[i]; }
  function eat(c) { if (s[i] === c) { i++; return true; } return false; }
  function expr() {
    let v = term();
    for (;;) {
      if (eat('+')) v += term();
      else if (eat('-')) v -= term();
      else return v;
    }
  }
  function term() {
    let v = power();
    for (;;) {
      if (eat('*')) v *= power();
      else if (eat('/')) v /= power();
      else return v;
    }
  }
  function power() {
    let v = unary();
    if (eat('^')) v = Math.pow(v, power());
    return v;
  }
  function unary() {
    if (eat('-')) return -unary();
    if (eat('+')) return unary();
    return atom();
  }
  function atom() {
    if (eat('(')) { const v = expr(); if (!eat(')')) throw 0; return v; }
    if (s.startsWith('sqrt', i)) { i += 4; if (!eat('(')) throw 0; const v = expr(); if (!eat(')')) throw 0; return Math.sqrt(v); }
    if (s.startsWith('pi', i)) { i += 2; return Math.PI; }
    const m = /^(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/i.exec(s.slice(i));
    if (!m) throw 0;
    i += m[0].length;
    return parseFloat(m[0]);
  }
  try {
    const v = expr();
    if (i !== s.length) return NaN;
    return v;
  } catch (e) { return NaN; }
}

/* ---------- Ühikud ---------- */
// Iga põhiühiku jaoks valikud [nimi, tegur põhiühikusse].
const UNIT_SETS = {
  'm': [['mm', 1e-3], ['cm', 1e-2], ['m', 1], ['km', 1e3], ['Mm', 1e6], ['Gm', 1e9]],
  's': [['ms', 1e-3], ['s', 1], ['min', 60], ['h', 3600]],
  'm/s': [['cm/s', 1e-2], ['m/s', 1], ['km/h', 1 / 3.6], ['km/s', 1e3]],
  'm/s²': [['cm/s²', 1e-2], ['m/s²', 1]],
  'N': [['mN', 1e-3], ['N', 1], ['kN', 1e3], ['MN', 1e6]],
  'J': [['mJ', 1e-3], ['J', 1], ['kJ', 1e3], ['MJ', 1e6], ['GJ', 1e9]],
  'W': [['W', 1], ['kW', 1e3], ['MW', 1e6]],
  'kg': [['g', 1e-3], ['kg', 1], ['t', 1e3]],
  'Pa': [['Pa', 1], ['kPa', 1e3], ['MPa', 1e6], ['GPa', 1e9]],
  'rad': [['rad', 1]],
  'rad/s': [['rad/s', 1]],
  'rad/s²': [['rad/s²', 1]],
  '°': [['°', 1]],
  'Hz': [['Hz', 1]],
  'p': [['p', 1]],
  'p/s': [['p/s', 1]],
  'kg·m/s': [['kg·m/s', 1]],
  'm²': [['mm²', 1e-6], ['cm²', 1e-4], ['m²', 1]],
  'N·s': [['N·s', 1]],
  'm³': [['cm³', 1e-6], ['L', 1e-3], ['m³', 1]],
  '1/m³': [['1/cm³', 1e6], ['1/m³', 1]],
  'K': [['K', 1]],
  'mol': [['mol', 1], ['kmol', 1e3]],
  'kg/m³': [['g/cm³', 1e3], ['kg/m³', 1]],
  'V': [['µV', 1e-6], ['mV', 1e-3], ['V', 1], ['kV', 1e3], ['MV', 1e6]],
  'V/m': [['V/m', 1], ['kV/m', 1e3], ['MV/m', 1e6]],
  'C': [['pC', 1e-12], ['nC', 1e-9], ['µC', 1e-6], ['mC', 1e-3], ['C', 1]],
  'C/m²': [['nC/m²', 1e-9], ['µC/m²', 1e-6], ['C/m²', 1]],
  'F': [['pF', 1e-12], ['nF', 1e-9], ['µF', 1e-6], ['mF', 1e-3], ['F', 1]],
  'Ω': [['mΩ', 1e-3], ['Ω', 1], ['kΩ', 1e3], ['MΩ', 1e6]],
  'A': [['µA', 1e-6], ['mA', 1e-3], ['A', 1], ['kA', 1e3]],
  '%': [['%', 1]]
};
UNIT_SETS['m/s'].push(['Mm/s', 1e6]);
UNIT_SETS['J'].unshift(['µJ', 1e-6]);

function unitOptions(u) {
  return UNIT_SETS[u] || (u ? [[u, 1]] : []);
}

/* Arvu ilus kuju eesti moodi: 4,2·10⁵ */
function fmt(x, sig) {
  if (!isFinite(x)) return String(x);
  sig = sig || 3;
  if (x === 0) return '0';
  const ax = Math.abs(x);
  if (ax >= 1e5 || ax < 1e-3) {
    const e = Math.floor(Math.log10(ax));
    let m = x / Math.pow(10, e);
    m = parseFloat(m.toPrecision(sig));
    if (Math.abs(m) >= 10) { m /= 10; }
    return String(m).replace('.', ',') + '·10' + supNum(e);
  }
  let v = parseFloat(x.toPrecision(sig));
  return String(v).replace('.', ',');
}
function supNum(e) {
  const map = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
  return String(e).split('').map(c => map[c] || c).join('');
}

function shuffle(a) {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ---------- Joonise abifunktsioonid ---------- */
const SC = {
  ground(x1, x2, y) {
    let s = `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}"/>`;
    for (let x = x1 + 6; x < x2; x += 14) s += `<line class="hatch" x1="${x}" y1="${y}" x2="${x - 9}" y2="${y + 9}"/>`;
    return s;
  },
  ceiling(x1, x2, y) {
    let s = `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}"/>`;
    for (let x = x1 + 6; x < x2; x += 14) s += `<line class="hatch" x1="${x}" y1="${y}" x2="${x - 9}" y2="${y - 9}"/>`;
    return s;
  },
  // kaldpind tõuseb paremale; nurk alpha vasakul all
  incline(x0, y0, base, alpha) {
    const h = base * Math.tan(alpha * Math.PI / 180);
    const r = 34;
    const ax = x0 + r * Math.cos(alpha * Math.PI / 180), ay = y0 - r * Math.sin(alpha * Math.PI / 180);
    return `<polyline points="${x0},${y0} ${x0 + base},${y0} ${x0 + base},${y0 - h} ${x0},${y0}"/>` +
      `<path d="M${x0 + r},${y0} A${r},${r} 0 0 0 ${ax.toFixed(1)},${ay.toFixed(1)}" stroke-width="1.4"/>` +
      `<text x="${x0 + r + 8}" y="${y0 - 7}">α</text>`;
  },
  // keha keskpunkt kaldpinnal (osa f aluse pikkusest), keha kõrgus bh
  onIncline(x0, y0, base, alpha, f, bh) {
    const a = alpha * Math.PI / 180;
    const px = x0 + f * base, py = y0 - f * base * Math.tan(a);
    return { x: px - Math.sin(a) * bh / 2, y: py - Math.cos(a) * bh / 2 };
  },
  inclineDirs(alpha) {
    return [
      { k: 'upslope', a: alpha, l: '↗ piki kaldpinda üles' },
      { k: 'downslope', a: 180 + alpha, l: '↙ piki kaldpinda alla' },
      { k: 'normal', a: 90 + alpha, l: '⊥ risti kaldpinnaga, pinnast eemale' },
      { k: 'into', a: 270 + alpha, l: '⊥ risti kaldpinnaga, pinna sisse' },
      { k: 'up', a: 90, l: '↑ vertikaalselt üles' },
      { k: 'down', a: 270, l: '↓ vertikaalselt alla' }
    ];
  },
  pulley(cx, cy, r) {
    return `<circle cx="${cx}" cy="${cy}" r="${r}"/><circle cx="${cx}" cy="${cy}" r="2.5" class="fill"/>`;
  },
  rope(pts) {
    return `<polyline points="${pts.map(p => p.join(',')).join(' ')}" stroke-width="1.6"/>`;
  },
  circleDirs() {
    return [
      { k: 'up', a: 90, l: '↑ üles' },
      { k: 'down', a: 270, l: '↓ alla' },
      { k: 'right', a: 0, l: '→ paremale' },
      { k: 'left', a: 180, l: '← vasakule' }
    ];
  },
  DIR4: [
    { k: 'up', a: 90, l: '↑ üles' },
    { k: 'down', a: 270, l: '↓ alla' },
    { k: 'right', a: 0, l: '→ paremale' },
    { k: 'left', a: 180, l: '← vasakule' }
  ],
  DIR8: [
    { k: 'up', a: 90, l: '↑ üles' },
    { k: 'down', a: 270, l: '↓ alla' },
    { k: 'right', a: 0, l: '→ paremale' },
    { k: 'left', a: 180, l: '← vasakule' },
    { k: 'ur', a: 45, l: '↗ üles paremale' },
    { k: 'ul', a: 135, l: '↖ üles vasakule' },
    { k: 'dr', a: 315, l: '↘ alla paremale' },
    { k: 'dl', a: 225, l: '↙ alla vasakule' }
  ]
};
