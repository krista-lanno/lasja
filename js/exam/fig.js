/* Eksamiküsimuste joonised (SVG), joonistatud konspekti jooniste järgi.
   FIG.nimi on valmis <figure>. Värvid tulevad klassidest: ac (sinine), rd (punane), gr (roheline), dash, thin. */
window.FIG = (function () {
  'use strict';
  const r1 = x => Math.round(x * 10) / 10;
  const L = (x1, y1, x2, y2, c) => `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" class="${c || 'ol'}"/>`;
  const PH = (d, c) => `<path d="${d}" class="${c || 'ol'}"/>`;
  const C = (x, y, r, c) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" class="${c || 'ol'}"/>`;
  const RC = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" class="${c || 'ol'}"/>`;
  const EL = (x, y, rx, ry, c) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" class="${c || 'ol'}"/>`;
  const D = (x, y, c) => C(x, y, 3.2, c || 'inf');
  // nooleots punktis (x,y) suunas a (radiaanides, y alla)
  const HD = (x, y, a, c, s) => {
    s = s || 9;
    const p = [[0, 0], [-s, s * 0.42], [-s, -s * 0.42]].map(([u, v]) => r1(x + u * Math.cos(a) - v * Math.sin(a)) + ',' + r1(y + u * Math.sin(a) + v * Math.cos(a)));
    return `<path d="M${p.join('L')}Z" class="${(c || 'in').split(' ')[0]}f"/>`;
  };
  // nool; c: ac, rd, gr või tühi (must)
  const AR = (x1, y1, x2, y2, c) => {
    const a = Math.atan2(y2 - y1, x2 - x1);
    return L(x1, y1, x2 - 6 * Math.cos(a), y2 - 6 * Math.sin(a), c || 'ol') + HD(x2, y2, a, c);
  };
  // kiir noolega keskel
  const RAY = (x1, y1, x2, y2, c, f) => { f = f || 0.55; return L(x1, y1, x2, y2, c || 'rd') + HD(x1 + (x2 - x1) * f, y1 + (y2 - y1) * f, Math.atan2(y2 - y1, x2 - x1), c || 'rd'); };
  // tekst, alaindeks kujul F_g või v_{01}
  const T = (x, y, s, c, an) => {
    const t = s.replace(/_\{([^}]+)\}|_(\S)/g, (m, a, b) => `<tspan dy="4" font-size="70%">${a || b}</tspan><tspan dy="-4">​</tspan>`);
    return `<text x="${r1(x)}" y="${r1(y)}" class="${c || ''}" text-anchor="${an || 'middle'}">${t}</text>`;
  };
  // vektori tähis: tekst ja väike nool peal
  const V = (x, y, s, c) => {
    const neg = /^[−-]/.test(s) ? 9 : 0, main = s.replace(/^[−-]/, '').split('_')[0].length;
    const sub = /_/.test(s) ? s.split('_')[1].replace(/[{}]/g, '').length * 6 : 0;
    const w = neg + main * 9 + sub, x0 = x - w / 2 + neg;
    const k = (c || 'in').split(' ')[0];
    return T(x, y, s, c) + `<path d="M${r1(x0)},${y - 14}h11" class="ol${c ? ' ' + c : ''}" style="stroke-width:1.2"/>` + HD(x0 + 14, y - 14, 0, k, 5);
  };
  // nurga kaar keskpunktiga (x,y), nurgad kraadides (0 = paremale, 90 = üles)
  const ARC = (x, y, r, a1, a2, c) => {
    const q = a => r1(x + r * Math.cos(a * Math.PI / 180)) + ',' + r1(y - r * Math.sin(a * Math.PI / 180));
    return PH(`M${q(a1)}A${r},${r} 0 ${Math.abs(a2 - a1) > 180 ? 1 : 0} ${a2 > a1 ? 0 : 1} ${q(a2)}`, c || 'thin');
  };
  const GND = (x1, x2, y) => { let s = L(x1, y, x2, y); for (let x = x1 + 8; x < x2; x += 12) s += L(x, y, x - 7, y + 7, 'thin'); return s; };
  // mõõtjoon otstega
  const DIM = (x1, y1, x2, y2, s, dx, dy) => {
    const v = Math.abs(x2 - x1) < 1, e = 4;
    return L(x1, y1, x2, y2, 'thin') + (v ? L(x1 - e, y1, x1 + e, y1, 'thin') + L(x2 - e, y2, x2 + e, y2, 'thin') : L(x1, y1 - e, x1, y1 + e, 'thin') + L(x2, y2 - e, x2, y2 + e, 'thin')) +
      T((x1 + x2) / 2 + (dx || 0), (y1 + y2) / 2 + (dy || 0), s);
  };
  const CV = (f, x1, x2, n, c) => { let d = ''; for (let i = 0; i <= n; i++) { const x = x1 + (x2 - x1) * i / n; d += (i ? 'L' : 'M') + r1(x) + ',' + r1(f(x)); } return PH(d, c); };
  const Q = (x, y, s, c) => C(x, y, 11, c) + T(x, y + 5, s, 'q');
  const AX = (x0, y0, w, h, lx, ly) => AR(x0, y0, x0 + w, y0) + AR(x0, y0, x0, y0 - h) + T(x0 + w - 4, y0 + 18, lx) + T(x0 - 13, y0 - h + 10, ly);
  const fig = (w, h, body, cap) => `<figure><svg class="gsvg" viewBox="0 0 ${w} ${h}" style="max-width:${Math.round(w * 1.2)}px;margin:0 auto" role="img">${body}</svg>${cap ? `<figcaption>${cap}</figcaption>` : ''}</figure>`;
  // vooluringi elemendid
  const RES = (x, y, v) => v ? RC(x - 8, y - 20, 16, 40, 'body') : RC(x - 20, y - 8, 40, 16, 'body');
  const BAT = (x, y, f) => `<rect x="${x - 4}" y="${y - 4}" width="8" height="8" style="fill:var(--bg);stroke:none"/>` + (f ? L(x + 4, y - 15, x + 4, y + 15) + L(x - 4, y - 8, x - 4, y + 8, 'ol thick') : L(x - 4, y - 15, x - 4, y + 15) + L(x + 4, y - 8, x + 4, y + 8, 'ol thick'));
  const MET = (x, y, s) => C(x, y, 13, 'body') + T(x, y + 5, s, 'up');
  const COIL = (x, y, n, w, c) => { let d = `M${x},${y}`; for (let i = 0; i < n; i++) d += `q${w / 2},-20 ${w},0`; return PH(d, c || 'ol'); };
  const F = {};

  /* ---------- Mehaanika ---------- */
  F.koha = fig(340, 230,
    AX(50, 195, 270, 180, 'x', 'y') + PH('M90,185C120,110 160,70 290,55', 'dash') + T(300, 46, 'trajektoor', 'sm mu') +
    AR(50, 195, 112, 139, 'ac') + AR(50, 195, 214, 67, 'ac') + D(112, 139) + D(214, 67) + AR(112, 139, 212, 69, 'rd') +
    V(66, 158, 'r_0', 'ac') + V(150, 146, 'r', 'ac') + V(150, 98, 'Δr', 'rd') + L(214, 67, 214, 195, 'dash') + L(214, 67, 50, 67, 'dash') + T(214, 212, 'x(t)') + T(27, 72, 'y(t)'),
    'Kohavektor ühendab koordinaatide alguspunkti kehaga. Tema projektsioonid on keha koordinaadid (kolmas, z, on joonise tasandiga risti). Nihkevektor läheb trajektoori algusest lõppu.');
  F.vise = fig(380, 240,
    AX(40, 205, 325, 185, 'x', 'z') + PH('M40,110C110,10 190,10 320,205', 'dash') + AR(40, 110, 92, 45, 'rd') + V(80, 36, 'v_0', 'rd') + L(40, 110, 110, 110, 'thin') + ARC(40, 110, 26, 0, 51) + T(76, 101, 'α') +
    AR(40, 110, 92, 110, 'ac') + AR(40, 110, 40, 45, 'ac') + T(98, 126, 'v_{0x}', 'ac') + T(22, 62, 'v_{0z}', 'ac') + T(24, 165, 'z_0') +
    D(245, 89) + AR(245, 89, 277, 137, 'rd') + V(292, 122, 'v', 'rd') + L(245, 89, 245, 205, 'dash') + T(255, 160, 'z', '', 'start') + T(245, 221, 'x') + AR(190, 60, 190, 95) + V(204, 88, 'g'),
    'Keha visatakse kõrguselt z₀ algkiirusega v₀ nurga α all. x-telg on rõhtne, z-telg püstine, kiirendus g on suunatud alla. Algkiirus jaguneb rõhtsaks osaks v₀cos α ja püstiseks osaks v₀sin α.');
  F.viseMax = fig(380, 180,
    AR(25, 150, 370, 150) + PH('M40,150Q185,-60 330,150', 'dash') + AR(40, 150, 80, 92, 'rd') + V(64, 88, 'v_0', 'rd') + ARC(40, 150, 24, 0, 55) + T(72, 143, 'α') +
    L(185, 45, 185, 150, 'dash') + T(199, 105, 'z_{max}', '', 'start') + AR(185, 45, 225, 45, 'rd') + T(246, 38, 'v_z = 0', 'rd') + DIM(40, 165, 330, 165, 'x', 0, 14),
    'Maapinnalt visatud keha (z₀ = 0). Kõrgeimas punktis on kiiruse z-projektsioon null.');
  F.kiirused = fig(340, 180,
    L(20, 25, 320, 25) + L(20, 155, 320, 155) + PH('M110,116l30,-12l12,0l-6,11l-30,12z', 'body') + AR(140, 110, 220, 70, 'ac') + V(238, 78, 'v_1', 'ac') + AR(220, 70, 180, 70, 'gr') + V(204, 60, 'v_{12}', 'gr') + AR(140, 110, 180, 70, 'rd') + V(148, 78, 'v_2', 'rd') + ARC(140, 110, 40, 0, 26) + L(140, 110, 220, 110, 'dash') + T(194, 106, 'α') + AR(300, 100, 250, 100, 'gr') + T(275, 120, 'vool', 'sm mu'),
    'Paat jõel: v₁ on paadi kiirus vee suhtes, v₁₂ vee kiirus kalda suhtes ja v₂ paadi kiirus kalda suhtes.');
  F.hoore = fig(320, 170, GND(20, 300, 110) + RC(110, 66, 90, 44, 'body') + AR(155, 88, 155, 22, 'ac') + V(170, 28, 'N', 'ac') + AR(155, 88, 155, 158, 'ac') + V(178, 158, 'mg', 'ac') + AR(110, 98, 45, 98, 'rd') + V(60, 88, 'F_h', 'rd') + AR(200, 80, 262, 80, 'gr') + V(250, 70, 'v', 'gr'),
    'Hõõrdejõud on suunatud liikumisele vastu.');
  (function () {
    const a = 25 * Math.PI / 180, cx = 190, cy = 112, g = 100, s = Math.sin(a), c = Math.cos(a);
    const px = g * s * c, py = g * s * s, nx = -g * c * s, ny = g * c * c; // paralleel alla paremale
    F.kald = fig(360, 250,
      PH('M40,58L340,198L40,198Z') + `<g transform="translate(${cx},${cy}) rotate(25)"><rect x="-30" y="-19" width="60" height="32" class="body"/></g>` +
      AR(cx, cy, cx, cy + g, 'ac') + V(cx + 20, cy + g + 6, 'mg', 'ac') + AR(cx, cy, cx + px, cy + py, 'rd') + V(cx + px + 24, cy + py - 6, 'F_∥', 'rd') + AR(cx, cy, cx + nx, cy + ny, 'gr') + V(cx + nx - 18, cy + ny + 12, 'F_⊥', 'gr') +
      L(cx + px, cy + py, cx, cy + g, 'dash') + L(cx + nx, cy + ny, cx, cy + g, 'dash') +
      AR(cx - 28, cy - 2, cx - 28 - 46 * c, cy - 2 - 46 * s, 'rd') + V(cx - 60, cy - 34, 'F_h', 'rd') + AR(cx, cy, cx + 58 * s, cy - 58 * c, 'gr') + V(cx + 40, cy - 48, 'N', 'gr') +
      ARC(340, 198, 45, 155, 180) + T(283, 192, 'α') + ARC(cx, cy, 36, 245, 270) + T(cx - 10, cy + 52, 'α'),
      'Raskusjõud jaguneb kaldpinnaga paralleelseks osaks F∥ = mg sin α (tõmbab alla) ja ristuvaks osaks F⊥ = mg cos α (surub vastu pinda).');
  })();
  F.laminaar = fig(360, 210,
    [30, 22, 14].map((g, i) => { const t = 105 - 52 - 4 - i * 9, b = 105 + 52 + 4 + i * 9, k = 78 - i * 14, m = 132 + i * 14; return PH(`M10,${k}C90,${k} 110,${t} 180,${t}S270,${k} 350,${k}`, 'thin') + PH(`M10,${m}C90,${m} 110,${b} 180,${b}S270,${m} 350,${m}`, 'thin') + AR(180, t, 180 + 30 + g * 2.2, t, 'ac') + AR(180, b, 180 + 30 + g * 2.2, b, 'ac'); }).join('') +
    C(180, 105, 46, 'body') + AR(180, 105, 290, 105, 'gr') + V(278, 96, 'v', 'gr') + AR(180, 105, 92, 105, 'rd') + V(104, 96, 'F_t', 'rd'),
    'Keskkonna kihid libisevad üksteise peal. Mida kaugemal kehast kiht on, seda aeglasemalt ta kehaga kaasa liigub (lühem nool).');
  F.too = fig(350, 140, GND(15, 335, 110) + RC(40, 60, 80, 50, 'body') + RC(230, 60, 80, 50, 'body') + AR(80, 85, 270, 85, 'ac') + V(180, 78, 's', 'ac') + AR(80, 85, 122, 26, 'rd') + V(110, 24, 'F', 'rd') + ARC(80, 85, 28, 0, 54) + T(116, 76, 'α'),
    'Jõud F mõjub liikumissuuna suhtes nurga α all, keha läbib teepikkuse s.');
  F.tooUld = fig(350, 160, PH('M30,110C80,40 130,40 170,85S270,160 320,90', 'dash') + D(30, 110) + D(320, 90) + T(22, 130, 'P') + T(330, 82, 'Q') + D(104, 58) + AR(104, 58, 146, 70, 'ac') + V(146, 92, 'ds', 'ac') + AR(104, 58, 170, 14, 'rd') + V(186, 20, 'F', 'rd') + T(212, 20, '(x,y,z)', 'rd') + T(72, 48, '(x,y,z)', 'sm'),
    'Kõver trajektoor jagatakse väikesteks nihketeks ds, igaühel tehakse töö F·ds ja need liidetakse integraaliga punktist P punkti Q.');
  F.toste = fig(200, 190, GND(20, 180, 170) + RC(80, 134, 30, 36, 'body') + RC(80, 24, 30, 36, 'dash') + AR(95, 152, 95, 92, 'rd') + V(78, 106, 'F', 'rd') + T(68, 158, 'm') + DIM(130, 170, 130, 60, 'h', 14, 5), 'Keha tõstetakse jõuga F = mg kõrgusele h.');
  F.vedru = (function () {
    const sp = (x1, x2, y) => { let d = `M${x1},${y}`; const n = 10, w = (x2 - x1) / n; for (let i = 0; i < n; i++) d += `L${r1(x1 + w * (i + 0.5))},${y + (i % 2 ? 13 : -13)}`; return PH(d + `L${x2},${y}`); };
    return fig(330, 170, RC(15, 15, 14, 130, 'solid') + sp(29, 180, 45) + sp(29, 270, 115) + L(180, 25, 180, 150, 'dash') + L(270, 25, 270, 150, 'dash') + AR(180, 45, 270, 45, 'ac') + T(225, 38, 'x', 'ac') + AR(270, 115, 205, 115, 'rd') + V(300, 112, 'F_{el}', 'rd'), 'Ülal venitamata, all venitatud vedru. Elastsusjõud F = kx on suunatud deformatsioonile vastu.');
  })();
  F.grav = fig(350, 140, C(75, 80, 44, 'body') + C(290, 80, 28, 'body') + L(75, 80, 290, 80, 'dash') + AR(75, 80, 150, 80, 'rd') + AR(290, 80, 215, 80, 'rd') + D(75, 80) + D(290, 80) + V(140, 66, 'F_g', 'rd') + V(228, 66, '−F_g', 'rd') + T(183, 100, 'r') + T(75, 26, 'm_1') + T(290, 42, 'm_2'),
    'Kerad tõmbavad teineteist võrdsete vastassuunaliste jõududega. Kaugus r mõõdetakse masskeskmete vahel.');
  F.vabaLang = fig(300, 190, C(95, 120, 58, 'body') + D(95, 120) + L(95, 120, 230, 33, 'dash') + D(230, 33) + T(242, 28, 'm') + AR(230, 33, 180, 65, 'rd') + V(193, 42, 'F_g', 'rd') + T(124, 92, 'R') + T(170, 92, 'h') + T(70, 100, 'M'),
    'Proovikeha m on taevakeha (mass M, raadius R) pinnast kõrgusel h, seega keskpunktist kaugusel R + h.');
  F.kosm1 = fig(300, 230, C(140, 115, 98, 'dash') + C(140, 115, 36, 'body') + D(140, 115) + T(140, 70, 'M') + L(140, 115, 238, 115, 'dash') + T(190, 108, 'r') + AR(238, 115, 196, 115, 'rd') + AR(238, 115, 284, 115, 'ac') + V(208, 138, 'F_g', 'rd') + V(276, 104, 'F_{kt}', 'ac') + AR(238, 115, 238, 178, 'gr') + V(252, 172, 'v', 'gr') + C(238, 115, 7, 'body') + T(252, 134, 'm'),
    'Ringorbiidil tasakaalustab kesktõukejõud gravitatsioonijõu.');
  F.maaR = (function () {
    const cx = 100, cy = 110, R = 80, a = 20 * Math.PI / 180, sx = cx + R * Math.cos(a), sy = cy + R * Math.sin(a);
    return fig(350, 220, C(cx, cy, R, 'body') + L(cx, cy, 270, cy, 'dash') + L(cx, cy, cx + 175 * Math.cos(a), cy + 175 * Math.sin(a), 'dash') + RAY(335, cy, cx + R, cy, 'rd') + RAY(335, sy, sx, sy, 'rd') + D(cx + R, cy) + D(sx, sy) + T(cx + R - 12, cy - 6, 'A') + T(sx - 12, sy + 12, 'S') + ARC(cx, cy, 34, -20, 0) + T(cx + 4, cy + 34, '7,2°', 'sm', 'start') + ARC(sx, sy, 46, -20, 0) + T(sx + 72, sy + 16, '7,2°', 'sm') + T(290, cy - 10, 'päikesekiired', 'sm mu'),
      'Paralleelsed päikesekiired. Punktis A langeb kiir piki pinnanormaali, punktis S 7,2° nurga all. Sama suur on ka nurk Maa keskpunktis.');
  })();
  F.kuuKaugus = fig(350, 160, C(55, 110, 42, 'body') + T(55, 115, 'Maa', 'up sm') + D(55, 66) + T(44, 60, 'O') + L(55, 66, 290, 66) + C(290, 66, 34, 'body') + L(290, 66, 290, 32, 'ac') + L(55, 66, 290, 32, 'dash') + D(290, 66) + D(290, 32) + T(304, 78, 'P') + T(290, 24, 'Q') + T(170, 62, '0,25°', 'sm') + T(185, 84, 'kaugus OP', 'sm mu'),
    'Maa ja Kuu: kolmnurgas OPQ on QP Kuu raadius, OP = QP / tan 0,25°.');
  F.paikeKaugus = fig(350, 190, C(60, 160, 24, 'body') + D(60, 136) + T(46, 138, 'O') + C(60, 50, 15, 'body') + PH('M60,35A15,15 0 0 0 60,65Z', 'solid') + D(60, 50) + T(60, 28, 'P (Kuu)', 'up sm') + C(280, 50, 42, 'warm') + C(280, 50, 42) + D(280, 50) + T(294, 46, 'Q') + T(280, 112, 'Päike', 'up sm') + L(60, 136, 60, 50, 'ac') + L(60, 50, 280, 50, 'dash') + L(60, 136, 280, 50) + PH('M60,64h14v-14', 'thin') + ARC(60, 136, 26, 21, 90) + T(88, 116, 'α'),
    'Maa ja Päike: kui Kuu on täpselt pooleldi valgustatud, on nurk OPQ täisnurk ja OQ = OP / cos α.');
  F.gravToo = fig(350, 130, C(60, 60, 42, 'body') + D(60, 60) + T(48, 46, 'M') + L(60, 60, 335, 60, 'dash') + D(165, 60) + D(325, 60) + T(165, 82, 'r_0') + T(325, 82, 'r_1') + C(250, 60, 8, 'body') + T(250, 44, 'm') + T(250, 88, 'r') + AR(242, 60, 196, 60, 'rd') + V(208, 48, 'F_g', 'rd'),
    'Proovikeha m viiakse kauguselt r₀ kaugusele r₁. Vahepealsel kaugusel r tõmbab teda tagasi jõud GMm/r².');
  F.kosm2 = fig(350, 130, C(70, 60, 44, 'body') + D(70, 60) + T(60, 40, 'M') + L(70, 60, 114, 60) + T(92, 54, 'R') + L(114, 60, 310, 60, 'dash') + C(114, 60, 7, 'body') + AR(114, 60, 186, 60, 'gr') + V(172, 48, 'v_0', 'gr') + C(310, 60, 7, 'body') + T(310, 44, 'v = 0', 'sm') + DIM(114, 88, 310, 88, 'h', 0, 16),
    'Pinnalt algkiirusega v₀ visatud keha peatub kõrgusel h. Teise kosmilise kiiruse korral h → ∞.');
  F.porge1 = fig(330, 150, C(65, 60, 32, 'body') + AR(65, 60, 130, 92, 'rd') + T(65, 22, 'm_1') + V(124, 74, 'v_{01}', 'rd') + C(255, 50, 22, 'body') + AR(255, 50, 195, 118, 'rd') + T(255, 22, 'm_2') + V(202, 86, 'v_{02}', 'rd'), 'Enne põrget.') +
    fig(330, 150, C(140, 70, 32, 'body') + C(168, 48, 22, 'body') + AR(148, 62, 172, 132, 'rd') + V(188, 126, 'v', 'rd') + T(102, 34, 'm_1 + m_2'), 'Pärast põrget liigub põrkeprodukt massiga m₁ + m₂ kiirusega v.');
  F.porge2 = fig(330, 110, C(70, 60, 34, 'body') + C(270, 60, 22, 'body') + L(104, 60, 248, 60, 'dash') + AR(70, 60, 148, 60, 'rd') + AR(270, 60, 198, 60, 'rd') + V(136, 46, 'v_{01}', 'rd') + V(212, 46, 'v_{02}', 'rd') + T(70, 18, 'm_1') + T(270, 30, 'm_2'), 'Kehad enne elastset põrget, kiirused on samal sirgel.');
  F.kolmnurk = fig(320, 160, PH('M40,130L250,130L250,30Z') + PH('M238,130v-12h12', 'thin') + T(138, 70, 'E', 'ac') + T(145, 148, 'pc') + T(278, 84, 'm_0c²') + ARC(250, 30, 30, 205, 270) + T(232, 74, 'φ'), 'Kaatetid on seisuenergia m₀c² ja pc, hüpotenuus koguenergia E. Kehtib sin φ = pc/E = v/c.');

  /* ---------- Aine ehitus ja termodünaamika ---------- */
  F.sulamine = fig(360, 220, AX(50, 190, 295, 175, 'aeg', 't') + PH('M60,175L105,130L165,130L230,70L295,70L325,38', 'ac') + L(50, 130, 105, 130, 'dash') + L(50, 70, 230, 70, 'dash') + T(26, 134, 't_{sul}') + T(26, 74, 't_{keem}') + T(94, 172, 'tahke', 'sm', 'start') + T(135, 122, 'sulamine', 'sm') + T(214, 116, 'vedelik', 'sm', 'start') + T(262, 62, 'keemine', 'sm') + T(324, 30, 'gaas', 'sm'),
    'Kaldlõikudel läheb soojus temperatuuri tõstmiseks, rõhtsatel lõikudel molekulide lahtirebimiseks ja temperatuur ei muutu.');
  F.kristall = (function () {
    let a = '', b = ''; const off = [[3, -6], [-7, 4], [6, 7], [-4, -8], [8, 2], [-6, 6], [2, 9], [-8, -3], [5, -7], [-3, 8], [7, -5], [-9, 1], [4, 6], [-5, -6], [9, 4], [1, -9]];
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const x = 30 + i * 32, y = 25 + j * 32; if (i < 3) a += L(x, y, x + 32, y, 'thin'); if (j < 3) a += L(x, y, x, y + 32, 'thin'); a += C(x, y, 7, 'body'); const o = off[i * 4 + j]; b += C(x + 170 + o[0] * 1.3, y + o[1] * 1.3, 7, 'body'); }
    return fig(330, 165, a + b + T(78, 152, 'kristall', 'up sm') + T(248, 152, 'amorfne aine', 'up sm'), 'Kristallis paiknevad molekulid korrapäraselt, amorfses aines korrapäratult.');
  })();
  F.fourier = fig(300, 190, RC(60, 20, 60, 130, 'warm') + RC(180, 20, 60, 130, 'med') + RC(120, 20, 60, 130) + AR(124, 85, 178, 85, 'rd') + T(150, 76, 'Q', 'rd') + T(38, 90, 'T_1') + T(262, 90, 'T_2') + T(150, 138, 'S, λ') + DIM(120, 162, 180, 162, 'Δx', 0, 17), 'Plaat paksusega Δx ja pindalaga S kahe seina vahel, T₁ > T₂. Soojus Q liigub soojemalt külmemale.');
  F.briis = (function () {
    const one = (dx, day) => { const A1 = day ? 'rd' : 'ac';
      return `<g transform="translate(${dx},0)">` + RC(5, 110, 75, 25, 'solid') + RC(80, 114, 80, 21, 'med') + T(42, 127, 'maa', 'up sm') + T(120, 129, 'meri', 'up sm') +
      (day ? AR(42, 102, 42, 40, 'rd') + AR(120, 40, 120, 102, 'ac') + AR(112, 96, 52, 96, 'ac') + AR(50, 38, 112, 38, 'rd') : AR(120, 102, 120, 40, 'rd') + AR(42, 40, 42, 102, 'ac') + AR(50, 96, 112, 96, 'ac') + AR(112, 38, 50, 38, 'rd')) + T(80, 20, day ? 'päev' : 'öö', 'up') + '</g>'; };
    return fig(350, 145, one(0, true) + one(180, false), 'Punane: soe õhk, sinine: külmem õhk. Päeval puhub briis merelt maale, öösel maalt merele.');
  })();
  F.pind = fig(330, 190, RC(15, 45, 300, 130, 'med') + L(15, 45, 315, 45) +
    [0, 45, 90, 135, 180, 225, 270, 315].map(a => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return AR(95 + 9 * c, 115 + 9 * s, 95 + 34 * c, 115 + 34 * s); }).join('') + C(95, 115, 9, 'body') +
    [0, 45, 90, 135, 180].map(a => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return AR(235 + 9 * c, 54 + 9 * s, 235 + 34 * c, 54 + 34 * s); }).join('') + AR(235, 63, 235, 128, 'rd') + C(235, 54, 9, 'body') + V(256, 128, 'F', 'rd') + T(95, 168, 'resultant 0', 'up sm') + T(235, 168, 'resultant sissepoole', 'up sm') + T(50, 36, 'pind', 'up sm'),
    'Sisemisel molekulil on naabrid igal pool. Pinnamolekulil on naabrid ainult kõrval ja all, seega tõmmatakse teda vedeliku sisse.');
  F.kapill = (function () {
    const tube = (x, w, top, up) => `<rect x="${x}" y="${top}" width="${w}" height="${165 - top}" style="fill:var(--bg);stroke:none"/>` + PH(`M${x},${top}q${w / 2},${up ? w * 0.7 : -w * 0.7} ${w},0V160H${x}Z`, 'med') + L(x, 25, x, 160) + L(x + w, 25, x + w, 160);
    return fig(340, 190, RC(15, 90, 140, 85, 'med') + L(15, 90, 155, 90) + tube(45, 12, 45, true) + tube(95, 26, 68, true) + T(85, 187, 'märgav (vesi)', 'up sm') + RC(185, 90, 140, 85, 'med') + L(185, 90, 325, 90) + tube(215, 12, 132, false) + tube(265, 26, 112, false) + T(255, 187, 'mittemärgav (Hg)', 'up sm'),
      'Märgav vedelik tõuseb torus, seda kõrgemale, mida peenem on toru. Mittemärgav vedelik jääb välispinnast madalamale.');
  })();
  F.tous = fig(260, 220, RC(80, 70, 80, 120, 'med') + EL(120, 190, 40, 11) + EL(120, 70, 40, 11) + EL(120, 25, 40, 11) + L(80, 25, 80, 190) + L(160, 25, 160, 190) + L(120, 25, 160, 25, 'ac') + T(140, 20, 'r', 'ac') + AR(80, 70, 80, 36, 'rd') + AR(160, 70, 160, 36, 'rd') + T(52, 54, 'F_{pp}', 'rd') + AR(120, 125, 120, 172, 'gr') + V(142, 166, 'mg', 'gr') + T(104, 120, 'ρ') + DIM(185, 190, 185, 70, 'h', 14, 5),
    'Üles tõmbab pindpinevusjõud mööda toru ümbermõõtu 2πr, alla raskusjõud mg = ρπr²hg.');
  F.seinaporge = fig(320, 220, L(280, 10, 280, 210, 'ol thick') + L(90, 35, 280, 110, 'thin') + L(280, 110, 90, 185, 'thin') + AR(90, 35, 176, 69, 'rd') + V(120, 70, 'v', 'rd') + AR(90, 35, 176, 35, 'ac') + T(135, 28, 'v_x', 'ac') + AR(90, 35, 90, 69, 'gr') + T(74, 58, 'v_y', 'gr') + AR(176, 151, 90, 185, 'rd') + V(122, 196, "v'", 'rd') + AR(176, 151, 90, 151, 'ac') + T(150, 144, "v'_x = −v_x", 'ac') + AR(176, 151, 176, 185, 'gr') + T(206, 176, "v'_y = v_y", 'gr') + AR(20, 110, 70, 110) + T(64, 126, 'x') + AR(20, 110, 20, 60) + T(10, 72, 'y'),
    'Põrkel muutub ainult seinaga ristuv kiiruse projektsioon.');
  F.vesi = (function () {
    const h2 = (x, y) => C(x - 4, y, 4, 'body') + C(x + 4, y, 4, 'body'), o2 = (x, y) => C(x - 6, y, 7, 'rdf') + C(x + 6, y, 7, 'rdf'), h2o = (x, y) => C(x, y, 7, 'rdf') + C(x - 8, y + 6, 4, 'body') + C(x + 8, y + 6, 4, 'body');
    const bx = (x, y, f) => RC(x, y, 70, 56) + [[20, 16], [50, 18], [18, 40], [50, 42]].map(([a, b]) => f(x + a, y + b)).join('');
    return fig(350, 165, bx(10, 15, h2) + bx(10, 75, h2) + T(98, 78, '+', 'up') + bx(115, 45, o2) + AR(200, 73, 240, 73) + bx(260, 15, h2o) + bx(260, 75, h2o) + T(45, 152, '2 ruumala H₂', 'up sm') + T(150, 120, '1 ruumala O₂', 'up sm') + T(295, 152, '2 ruumala H₂O', 'up sm'), 'Võrdsel rõhul ja temperatuuril on võrdsetes ruumalades ühepalju molekule.');
  })();
  F.isoterm = fig(300, 210, AX(45, 180, 240, 165, 'V', 'p') + CV(x => 180 - 3200 / (x - 45), 68, 275, 50, 'ac') + CV(x => 180 - 6600 / (x - 45), 90, 275, 50, 'rd') + T(288, 171, 'T_1', 'ac') + T(288, 151, 'T_2', 'rd'), 'Isotermid, T₂ > T₁. Rõhk on ruumalaga pöördvõrdeline.');
  const lines = (ly, a, b, cap) => fig(300, 210, AX(45, 180, 240, 165, 'T', ly) + L(45, 180, 105, 132, 'dash rd') + L(105, 132, 235, 28, 'rd') + L(45, 180, 115, 153, 'dash ac') + L(115, 153, 265, 95, 'ac') + T(246, 30, a, 'rd', 'start') + T(268, 88, b, 'ac') + T(34, 190, '0', 'up sm'), cap);
  F.isobaar = lines('V', 'p_1', 'p_2', 'Isobaarid, p₂ > p₁. Suurem rõhk annab väiksema tõusu. Madalal temperatuuril (katkendjoon) reaalne gaas veeldub, aga pikendused lõikuvad nullpunktis.');
  F.isohoor = lines('p', 'V_1', 'V_2', 'Isohoorid, V₂ > V₁. Suurem ruumala annab väiksema tõusu. Katkendjoon: reaalne gaas on veeldunud, pikendused lõikuvad absoluutse nulli juures.');
  F.paisumine = fig(340, 150, PH('M25,35H310M25,115H310M25,35V115') + RC(26, 36, 119, 78, 'warm') + RC(145, 36, 14, 78, 'solid') + RC(210, 36, 14, 78, 'dash') + AR(159, 75, 205, 75, 'rd') + T(182, 66, 'F = pS', 'rd sm') + T(85, 80, 'gaas, p') + T(152, 28, 'S') + DIM(159, 130, 224, 130, 'ds', 0, 16), 'Gaas lükkab kolbi (pindala S) jõuga F = pS teepikkuse ds võrra. Ruumala kasvab dV = S ds.');
  F.entroopia = (function () {
    const p1 = [[30, 30], [60, 70], [100, 25], [130, 80], [80, 100], [150, 40], [40, 110], [120, 115]], p2 = [[22, 28], [60, 24], [30, 60], [70, 52], [24, 92], [62, 84], [44, 114], [74, 112]];
    return fig(350, 160, RC(5, 10, 160, 120) + p1.map(p => C(p[0], p[1], 5, 'acf')).join('') + RC(185, 10, 160, 120) + L(265, 10, 265, 130, 'dash') + p2.map(p => C(p[0] + 182, p[1], 5, 'acf')).join('') + T(85, 150, 'olek 1: suur entroopia', 'up sm') + T(265, 150, 'olek 2: väike entroopia', 'up sm'), 'Olek 1 (molekulid ühtlaselt jaotunud) on palju tõenäolisem kui olek 2 (kõik ühes pooles).');
  })();

  /* ---------- Elektrostaatika ---------- */
  F.coulomb = fig(350, 150, L(110, 45, 240, 45, 'dash') + AR(110, 45, 40, 45, 'rd') + AR(240, 45, 310, 45, 'rd') + Q(110, 45, '+', 'pos') + Q(240, 45, '+', 'pos') + T(110, 24, 'q_1') + T(240, 24, 'q_2') + V(50, 34, '−F', 'rd') + V(300, 34, 'F', 'rd') + T(175, 38, 'r') + L(80, 115, 270, 115, 'dash') + AR(80, 115, 145, 115, 'rd') + AR(270, 115, 205, 115, 'rd') + Q(80, 115, '+', 'pos') + Q(270, 115, '−', 'neg') + T(175, 108, 'r') + T(80, 94, 'q_1') + T(270, 94, 'q_2'),
    'Samamärgilised laengud tõukuvad, erimärgilised tõmbuvad. Jõud mõjuvad piki laenguid ühendavat sirget.');
  F.superpos = fig(330, 190, L(110, 25, 220, 110, 'dash') + L(55, 110, 220, 110, 'dash') + Q(110, 25, '+', 'pos') + Q(45, 110, '−', 'neg') + T(148, 22, 'q_1 > 0') + T(46, 90, 'q_2 < 0') + D(220, 110) + T(234, 104, 'P') + AR(220, 110, 275, 152, 'ac') + V(290, 148, 'E_1', 'ac') + AR(220, 110, 150, 110, 'gr') + V(168, 100, 'E_2', 'gr') + AR(220, 110, 205, 152, 'rd') + L(275, 152, 205, 152, 'dash') + L(150, 110, 205, 152, 'dash') + V(196, 178, 'E_Σ', 'rd'),
    'Positiivse laengu väli on suunatud temast eemale, negatiivse väli tema poole. Koguväli on vektorsumma.');
  F.laenguToo = fig(350, 120, L(40, 40, 320, 40, 'dash') + Q(40, 40, '+', 'pos') + Q(210, 40, '−', 'neg') + C(320, 40, 11, 'dash') + T(40, 22, 'Q') + T(210, 22, 'q_0') + T(320, 22, 'q_0') + AR(199, 40, 135, 40, 'rd') + V(150, 28, 'F_e', 'rd') + DIM(40, 66, 210, 66, 'r_0', 0, 15) + DIM(40, 92, 320, 92, 'r_1', 0, 16), 'Proovilaengut q₀ viiakse laengust Q eemale kauguselt r₀ kaugusele r₁.');
  F.joujooned = (function () {
    const star = (x, s) => { let o = ''; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + 0.001, c = Math.cos(a), n = Math.sin(a); o += s > 0 ? AR(x + 12 * c, 65 + 12 * n, x + 52 * c, 65 + 52 * n, 'ac') : AR(x + 52 * c, 65 + 52 * n, x + 13 * c, 65 + 13 * n, 'ac'); } return o + Q(x, 65, s > 0 ? '+' : '−', s > 0 ? 'pos' : 'neg'); };
    const curve = k => PH(`M110,90C140,${90 - k} 210,${90 - k} 240,90`, 'ac') + HD(180, 90 - k * 0.75, 0, 'ac');
    return fig(340, 130, star(80, 1) + star(250, -1), 'Üksiku positiivse laengu jõujooned lähevad temast eemale, negatiivse laengu jõujooned tulevad tema poole.') +
      fig(350, 180, [30, 62, 100, -30, -62, -100].map(curve).join('') + RAY(110, 90, 240, 90, 'ac', 0.56) + RAY(98, 90, 25, 90, 'ac') + RAY(325, 90, 252, 90, 'ac') + PH('M102,80C85,50 60,30 30,22', 'ac') + HD(58, 35, Math.PI + 0.55, 'ac') + PH('M102,100C85,130 60,150 30,158', 'ac') + HD(58, 145, Math.PI - 0.55, 'ac') + PH('M248,80C265,50 290,30 320,22', 'ac') + HD(284, 40, Math.PI - 0.75, 'ac') + PH('M248,100C265,130 290,150 320,158', 'ac') + HD(284, 140, -Math.PI + 0.75, 'ac') + Q(110, 90, '+', 'pos') + Q(240, 90, '−', 'neg'), 'Kahe võrdvastandmärgilise laengu jõujooned: algavad positiivselt ja lõpevad negatiivsel laengul.');
  })();
  const flux = (s, ff) => fig(320, 150, (ff ? [35, 75, 115].map(y => PH(`M10,${y - 8}C80,${y + 10} 180,${y} 310,${y - 12}`, 'dash')).join('') : '') + `<g transform="rotate(-20 90 78)"><ellipse cx="90" cy="78" rx="20" ry="52" class="body"/></g>` + D(90, 78) + T(78, 108, 'dS', 'sm') + AR(90, 78, 172, 48, 'ac') + V(178, 40, 'n', 'ac') + AR(90, 78, 250, 82, 'rd') + V(262, 84, s, 'rd') + ARC(90, 78, 56, -1, 20) + T(158, 73, 'α'),
    `Pinnaelement dS, tema normaal-ühikvektor n ja väli ${s}. α on nurk n ja ${s} vahel.`);
  F.vooE = flux('E');
  F.vooB = flux('B', true);
  F.vooLop = fig(320, 190, PH('M40,40L190,15Q280,70 285,165L80,180Q80,110 40,40Z', 'med') + PH('M40,40L190,15Q280,70 285,165L80,180Q80,110 40,40Z') + [[90, 70, '1'], [160, 85, '2'], [150, 145, 'i']].map(([x, y, i]) => RC(x - 9, y - 7, 18, 14, 'body') + AR(x, y, x + 34, y - 14, 'ac') + AR(x, y, x + 14, y - 44, 'rd') + T(x - 22, y + 12, 'dS_' + i, 'sm') + T(x + 44, y - 12, 'n_' + i, 'sm ac') + T(x + 2, y - 42, 'E_' + i, 'sm rd')).join('') + T(262, 158, 'S'), 'Pind jagatakse väikesteks elementideks dS, igaühe jaoks arvutatakse voog ja need liidetakse.');
  F.gauss = fig(280, 220, C(150, 115, 82) + Q(150, 115, '+', 'pos') + T(172, 120, 'q') + L(142, 107, 92, 57, 'dash') + T(126, 80, 'r', '', 'end') + PH('M84,67Q88,58 99,52', 'ac') + D(92, 57) + AR(92, 57, 44, 9, 'rd') + V(34, 30, 'E_i', 'rd') + AR(92, 57, 68, 33, 'ac') + V(92, 28, 'n_i', 'ac') + T(68, 82, 'dS_i'), 'Sfäär raadiusega r ümber laengu q. Igas punktis on E ja n samasuunalised, α = 0.');
  F.tasand = fig(300, 170, L(20, 90, 280, 90, 'ac thick') + [60, 110, 190, 240].map(x => AR(x, 90, x, 18) + AR(x, 90, x, 162)).join('') + D(150, 50) + T(138, 54, 'P') + AR(150, 50, 150, 14, 'rd') + V(164, 22, 'E', 'rd') + L(150, 50, 150, 90, 'dash') + T(158, 76, 'r', '', 'start') + T(22, 80, 'σ'), 'Ühtlaselt laetud tasand külgvaates. Jõujooned on tasandiga risti.') +
    fig(300, 170, L(20, 90, 280, 90, 'ac thick') + RC(75, 50, 150, 80) + [100, 200].map(x => AR(x, 90, x, 18) + AR(x, 90, x, 162)).join('') + AR(150, 50, 150, 14, 'rd') + V(164, 22, 'E', 'rd') + D(150, 50) + T(138, 64, 'P') + L(150, 50, 150, 90, 'dash') + T(158, 76, 'r', '', 'start') + T(22, 80, 'σ') + T(254, 54, 'S_{põhi}') + T(254, 134, 'S_{põhi}'), 'Risttahukas, mille põhjad on tasandiga paralleelsed. Jõujooned läbivad ainult põhju.');
  F.dielektrik = (function () {
    let s = RC(110, 15, 120, 150, 'med') + RC(110, 15, 120, 150);
    [40, 80, 120].forEach(y => { [140, 200].forEach(x => { s += EL(x, y, 23, 13, 'dash') + C(x + 11, y, 5, 'pos') + C(x - 21, y + 4, 3.5, 'neg'); }); s += T(98, y + 5, '−', 'up') + T(244, y + 5, '+', 'up'); });
    return fig(340, 215, s + AR(225, 150, 118, 150, 'gr') + T(170, 145, 'E_p', 'gr') + AR(80, 190, 260, 190, 'rd') + V(280, 194, 'E_0', 'rd') + T(80, 30, '−σ_p') + T(264, 30, '+σ_p'), 'Väli E₀ nihutab tuumad paremale ja elektronid vasakule. Pinnalaengute väli Eₚ on suunatud väljale E₀ vastu, seega E = E₀ − Eₚ.');
  })();
  F.kondensaator = fig(340, 200, RC(40, 62, 220, 6, 'rdf') + RC(40, 132, 220, 6, 'acf') + T(278, 70, '+q') + T(278, 140, '−q') + T(26, 70, 'S') + T(26, 140, 'S') + AR(110, 54, 110, 18, 'rd') + AR(150, 18, 150, 54, 'ac') + AR(110, 78, 110, 122, 'rd') + AR(150, 78, 150, 122, 'ac') + AR(110, 146, 110, 182, 'rd') + AR(150, 182, 150, 146, 'ac') + V(90, 42, 'E_+', 'rd') + V(170, 42, 'E_−', 'ac') + V(90, 106, 'E_+', 'rd') + V(170, 106, 'E_−', 'ac') + V(90, 172, 'E_+', 'rd') + V(170, 172, 'E_−', 'ac') + T(56, 106, 'ε') + DIM(230, 68, 230, 132, 'd', 12, 5), 'Plaatide vahel on väljad E₊ ja E₋ samasuunalised ja liituvad, väljaspool on nad vastassuunalised ja annavad kokku nulli.');

  /* ---------- Alalisvool ---------- */
  F.galvaani = fig(320, 210, PH('M60,50V190H260V50') + RC(61, 80, 198, 109, 'med') + RC(95, 40, 18, 120, 'solid') + RC(205, 40, 18, 120, 'warm') + RC(205, 40, 18, 120) + T(104, 30, 'Zn (−)', 'up') + T(214, 30, 'Cu (+)', 'up') + T(160, 105, 'H⁺', 'up') + T(140, 140, 'Cl⁻', 'up') + T(182, 140, 'Cl⁻', 'up') + T(160, 172, 'H⁺', 'up') + T(160, 206, 'happe vesilahus', 'up sm'), 'Kaks eri metallist elektroodi happe vesilahuses.');
  F.ohm = fig(310, 210, PH('M120,30H60V120H250V30H180') + D(120, 30) + D(180, 30) + T(120, 20, '+', 'up') + T(180, 20, '−', 'up') + T(150, 36, 'U') + RES(155, 120) + T(155, 106, 'R') + MET(250, 75, 'A') + PH('M105,120V170H205V120') + MET(155, 170, 'V') + D(105, 120) + D(205, 120) + HD(60, 85, Math.PI / 2, '') + T(46, 82, 'I'), 'Ampermeeter on tarbijaga jadamisi, voltmeeter rööbiti.');
  F.avatud = fig(340, 110, L(30, 60, 310, 60) + D(30, 60) + D(310, 60) + T(30, 46, 'φ_1') + T(310, 46, 'φ_2') + RES(120, 60) + T(120, 42, 'R') + BAT(205, 60, 1) + T(193, 36, 'ε') + T(220, 36, 'r') + HD(268, 60, 0, '') + T(262, 48, 'I'), 'Avatud vooluahel: tarbija R ja elektromotoorjõu allikas (ε, sisetakistus r), otspunktide potentsiaalid φ₁ ja φ₂.');
  F.suletud = fig(300, 170, RC(50, 40, 200, 100) + RES(105, 40) + T(105, 24, 'R') + BAT(195, 40, 1) + T(183, 18, 'ε') + T(210, 18, 'r') + HD(145, 140, Math.PI, '') + T(150, 128, 'I'), 'Suletud vooluring: algus- ja lõpp-punkt langevad kokku, seega φ₁ = φ₂.');
  F.solm = fig(300, 190, [[20, 85, 1, '1', 70, 76], [45, 165, 1, '2', 80, 115], [280, 110, 1, '4', 232, 122], [200, 180, 0, '3', 160, 150], [265, 25, 0, '5', 228, 60]].map(([x, y, inn, l, tx, ty]) => (inn ? RAY(x, y, 150, 85, 'ac', 0.5) : RAY(150, 85, x, y, 'rd', 0.6)) + T(tx, ty, 'I_' + l)).join('') + D(150, 85), 'Viie haruga sõlm: I₁, I₂ ja I₄ sisenevad, I₃ ja I₅ väljuvad. I₁ + I₂ + I₄ = I₃ + I₅.');
  F.jada = fig(340, 130, PH('M60,105V40H280V105') + D(60, 105) + D(280, 105) + T(46, 110, '+', 'up') + T(294, 110, '−', 'up') + T(170, 110, 'U') + RES(110, 40) + RES(170, 40) + RES(230, 40) + T(110, 24, 'R_1') + T(170, 24, 'R_2') + T(230, 24, 'R_3') + HD(60, 70, -Math.PI / 2, '') + T(46, 74, 'I'), 'Jadaühendus: sama vool läbib järjest kõiki tarbijaid.');
  F.roop = fig(340, 190, PH('M60,170V80H280V170M100,80V30H240V80M100,80V130H240V80') + D(60, 170) + D(280, 170) + T(46, 175, '+', 'up') + T(294, 175, '−', 'up') + T(170, 175, 'U') + RES(170, 30) + RES(170, 80) + RES(170, 130) + T(170, 16, 'R_1') + T(170, 66, 'R_2') + T(170, 116, 'R_3') + D(100, 80) + D(240, 80) + T(90, 72, 'A') + T(250, 72, 'B') + HD(130, 30, 0, '') + HD(130, 80, 0, '') + HD(130, 130, 0, '') + T(124, 22, 'I_1') + T(124, 72, 'I_2') + T(124, 122, 'I_3') + HD(60, 120, -Math.PI / 2, '') + T(46, 124, 'I'), 'Rööpühendus: kõik tarbijad on sõlmede A ja B vahel, seega sama pinge all.');
  F.kasvoimsus = fig(330, 200, AX(60, 170, 250, 150, 'R', '') + T(30, 28, 'N_{kas}') + CV(x => { const R = (x - 60) / 50; return 170 - 480 * R / Math.pow(1 + R, 2); }, 60, 300, 60, 'ac') + L(110, 50, 110, 170, 'dash') + L(60, 50, 110, 50, 'dash') + T(110, 188, 'R = r') + T(34, 56, 'ε²/4r', 'sm'), 'Kasulik võimsus on suurim, kui R = r.');
  F.metall = (function () {
    const one = (dx, a) => { let s = ''; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const x = dx + 22 + i * 36, y = 28 + j * 36; s += C(x, y, 9 + a, 'dash') + C(x, y, 8, 'body') + T(x, y + 4, '+', 'up sm'); } return s; };
    return fig(350, 150, one(5, 1.5) + one(185, 7) + T(80, 142, 'madal temperatuur', 'up sm') + T(260, 142, 'kõrge temperatuur', 'up sm') + PH('M2,46H165', 'rd') + PH('M182,46L206,46L222,64L240,64', 'rd'), 'Punane joon on vaba elektroni teekond, katkendring näitab iooni võnkumise ulatust. Kõrgemal temperatuuril on põrge tõenäolisem.');
  })();

  /* ---------- Magnetism ja induktsioon ---------- */
  F.sirgjuhe = (function () {
    const one = (x, up) => EL(x, 100, 68, 22, 'ac') + EL(x, 100, 45, 14, 'ac') + EL(x, 100, 24, 7, 'ac') + [68, 45, 24].map((r, i) => HD(x + (up ? 4 : -4), 100 + [22, 14, 7][i], up ? 0 : Math.PI, 'ac', 8)).join('') + L(x, 15, x, 185, 'ol thick') + AR(x - 14, up ? 60 : 22, x - 14, up ? 22 : 60, 'rd') + T(x - 26, 44, 'I', 'rd');
    return fig(350, 200, one(88, true) + one(262, false) + T(150, 136, 'B', 'ac') + T(322, 136, 'B', 'ac'), 'Jõujooned on ringid juhtmega ristuval tasandil. Vool üles: ülalt vaadates vastupäeva. Vool alla: päripäeva. Noolega ringi osa on vaataja poolne.');
  })();
  F.solenoid = (function () {
    let s = '';
    for (let i = 0; i < 8; i++) { const x = 110 + i * 18; s += PH(`M${x},70q14,30 0,60`, 'ol') + PH(`M${x},130q-8,-30 18,-60`, 'thin') + HD(x + 7, 103, Math.PI / 2, 'rd', 7); }
    const out = (h, w) => PH(`M${250 + w * 0.2},${100 - 6}C${300 + w},${100 - h} ${60 - w},${100 - h} ${105 - w * 0.2},${100 - 6}`, 'ac') + HD(180, 100 - 6 - (h - 6) * 0.75, Math.PI, 'ac') + PH(`M${250 + w * 0.2},${106}C${300 + w},${100 + h} ${60 - w},${100 + h} ${105 - w * 0.2},${106}`, 'ac') + HD(180, 106 + (h - 6) * 0.75, Math.PI, 'ac');
    return (cap) => fig(350, 200, out(75, 10) + out(112, 40) + RAY(60, 100, 305, 100, 'ac', 0.97) + RAY(100, 88, 262, 88, 'ac', 0.6) + RAY(100, 112, 262, 112, 'ac', 0.6) + s + T(322, 104, 'N', 'up') + T(40, 104, 'S', 'up') + T(185, 176, 'I (punane)', 'sm rd'), cap);
  })();
  F.mahis = F.solenoid('Mähise sees on jõujooned tihedad ja ühesuunalised, väljas sulguvad nad tagasi. Vool keerdudes läheb vaataja poolel alla, siis on väli mähise sees suunatud paremale ja parem ots on põhjapoolus.');
  F.omaväli = F.solenoid('Mähise omamagnetväli: voolu tekitatud jõujooned läbivad mähise enda keerde. Ühe keeru voog on BS, kõigi N keeru voog kokku BSN.');
  F.elektromagnet = fig(320, 190, RC(150, 30, 70, 130, 'med') + RC(170, 18, 30, 154, 'solid') + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => PH(`M150,${40 + i * 13}q35,12 70,6`, 'rd')).join('') + PH('M150,40H70V85M70,105V155H150') + L(55, 85, 85, 85) + L(62, 105, 78, 105, 'ol thick') + T(44, 100, 'ε') + T(255, 60, 'mähis', 'up sm') + L(236, 58, 222, 62, 'thin') + T(262, 178, 'raudsüdamik', 'up sm') + L(224, 172, 200, 166, 'thin'), 'Suure keerdude arvuga mähis, mille sees on ferromagneetiline südamik.');
  F.pysimagnet = (function () {
    const out = (h, w) => PH(`M240,${100 - 8}C${270 + w},${100 - h} ${80 - w},${100 - h} 110,${100 - 8}`, 'ac') + HD(172, 100 - 8 - (h - 8) * 0.75, Math.PI, 'ac') + PH(`M240,108C${270 + w},${100 + h} ${80 - w},${100 + h} 110,108`, 'ac') + HD(172, 108 + (h - 8) * 0.75, Math.PI, 'ac');
    return fig(350, 200, out(60, 25) + out(100, 60) + AR(240, 100, 310, 100, 'ac') + AR(40, 100, 108, 100, 'ac') + RC(110, 82, 65, 36, 'acf') + RC(175, 82, 65, 36, 'rdf') + T(126, 106, 'S', 'q') + T(224, 106, 'N', 'q'), 'Väljaspool magnetit lähevad jõujooned põhjapooluselt (N) lõunapoolusele (S).');
  })();
  F.vasakkasi = fig(330, 200, RC(110, 10, 120, 26, 'acf') + T(170, 29, 'N', 'q') + RC(110, 164, 120, 26, 'rdf') + T(170, 183, 'S', 'q') + [125, 148, 192, 215].map(x => AR(x, 40, x, 160, 'ac')).join('') + V(102, 66, 'B', 'ac') + `<g transform="rotate(-22 170 100)">` + RC(60, 95, 220, 9, 'body') + '</g>' + AR(80, 124, 46, 138, 'gr') + T(42, 126, 'I', 'gr') + AR(170, 100, 268, 100, 'rd') + V(284, 104, 'F_m', 'rd'), 'B läheb peopessa (siin ülevalt alla), sõrmed näitavad voolu suunda (siin vaataja poole), väljasirutatud pöial näitab jõu suunda. Jõud on risti nii juhtme kui jõujoontega.');
  F.lorentz = fig(330, 200, RC(110, 15, 200, 170, 'med') + [140, 220, 290].map(x => [40, 160].map(y => C(x, y, 5) + C(x, y, 1.5, 'inf')).join('')).join('') + V(264, 46, 'B') + AR(30, 100, 110, 100, 'gr') + V(66, 90, 'v', 'gr') + D(30, 100) + AR(110, 100, 300, 100) + T(272, 92, 'q = 0') + PH('M110,100Q196,100 200,30', 'ac') + HD(200, 26, -Math.PI / 2, 'ac') + T(234, 66, 'q < 0', 'ac') + PH('M110,100Q196,100 200,170', 'rd') + HD(200, 174, Math.PI / 2, 'rd') + T(234, 144, 'q > 0', 'rd'), 'Väli B on suunatud vaataja poole. Positiivne osake kaldub alla, negatiivne üles, laenguta osake liigub otse.');
  F.ringliikumine = fig(280, 220, C(120, 115, 88, 'dash') + D(120, 115) + L(120, 115, 208, 115, 'dash') + T(140, 108, 'r') + AR(208, 115, 152, 115, 'rd') + V(172, 138, 'F_L', 'rd') + AR(208, 115, 262, 115, 'ac') + V(256, 138, 'F_{kt}', 'ac') + AR(208, 115, 208, 50, 'gr') + V(222, 60, 'v', 'gr') + Q(208, 115, '+', 'pos') + C(80, 160, 8) + PH('M74.5,154.5l11,11M85.5,154.5l-11,11') + V(100, 168, 'B'), 'Positiivne osake väljas, mis on suunatud vaatajast eemale. Lorentzi jõud tõmbab ringi keskpunkti poole ja tasakaalustab kesktõukejõu.');
  F.faraday1 = fig(350, 190, RC(20, 62, 45, 30, 'acf') + RC(65, 62, 45, 30, 'rdf') + T(36, 83, 'S', 'q') + T(96, 83, 'N', 'q') + AR(30, 46, 100, 46, 'gr') + AR(100, 110, 30, 110, 'gr') + V(64, 38, 'v', 'gr') + RC(160, 50, 130, 54, 'med') + [0, 1, 2, 3, 4, 5, 6].map(i => PH(`M${172 + i * 17},50q12,27 0,54`)).join('') + PH('M172,104V160H208M274,104V160H242') + C(225, 160, 17, 'body') + T(225, 165, 'G', 'up') + T(225, 38, 'mähis', 'up sm'), 'Magnetit liigutatakse mähise suhtes, galvanomeeter G näitab voolu.');
  F.faraday2 = fig(350, 190, RC(90, 50, 190, 16, 'solid') + [0, 1, 2, 3, 4].map(i => PH(`M${105 + i * 12},46q9,12 0,24`, 'rd')).join('') + [0, 1, 2, 3, 4].map(i => PH(`M${210 + i * 12},46q9,12 0,24`, 'ac')).join('') + PH('M105,70V150H62M62,120V150M62,110V70', 'ol') + L(50, 120, 74, 120) + L(55, 110, 69, 110, 'ol thick') + PH('M62,70V28H88M110,28H153V46') + L(88, 28, 108, 16) + D(88, 28) + D(110, 28) + T(98, 10, 'lüliti', 'up sm') + PH('M210,70V140H223M258,70V140H257') + C(240, 140, 17, 'body') + T(240, 145, 'G', 'up') + T(300, 38, 'raudsüdamik', 'up sm') + T(38, 120, 'ε'), 'Esimene mähis on alalispinge allikaga, teine galvanomeetriga. Vool tekib teises mähises ainult siis, kui esimeses vool muutub.');
  F.generaator = fig(330, 190, RC(20, 55, 60, 80, 'rdf') + T(50, 101, 'N', 'q') + RC(250, 55, 60, 80, 'acf') + T(280, 101, 'S', 'q') + [70, 95, 120].map(y => AR(82, y, 248, y, 'ac')).join('') + V(100, 62, 'B', 'ac') + L(135, 135, 195, 55, 'ol thick') + D(165, 95) + AR(165, 95, 209, 128, 'gr') + V(222, 142, 'n', 'gr') + ARC(165, 95, 32, -37, 0) + T(208, 112, 'α') + PH('M128,160A62,62 0 0 0 205,162') + HD(208, 160, -0.5, '') + T(166, 186, 'pöörlemine', 'up sm') + T(206, 46, 'raam (otsast vaadates)', 'up sm'), 'Raami pöörlemisel muutub nurk α ja koos sellega magnetvoog BS cos α.');
  F.trafo = fig(350, 200, RC(90, 25, 170, 150, 'solid') + `<rect x="125" y="58" width="100" height="84" style="fill:var(--bg);stroke:none"/>` + [0, 1, 2, 3, 4, 5, 6].map(i => PH(`M84,${64 + i * 11}q24,7 47,0`, 'rd')).join('') + [0, 1, 2, 3].map(i => PH(`M219,${72 + i * 16}q24,8 47,0`, 'ac')).join('') + L(84, 64, 30, 64) + L(84, 130, 30, 130) + L(266, 72, 320, 72) + L(266, 120, 320, 120) + T(34, 101, 'U_1') + T(318, 101, 'U_2') + T(56, 56, 'I_1') + T(296, 64, 'I_2') + T(150, 101, 'N_1', 'rd') + T(200, 101, 'N_2', 'ac') + PH('M108,50V42H242V158H108V150', 'dash gr') + HD(180, 42, 0, 'gr') + T(175, 192, 'ferromagneetiline südamik', 'up sm') + T(175, 18, 'magnetvoog Φ', 'sm gr'), 'Primaarmähis (N₁ keerdu) ja sekundaarmähis (N₂ keerdu) ühisel südamikul.');
  F.raam = fig(320, 160, PH('M290,30H40V130H290') + L(190, 14, 190, 146, 'ol thick') + AR(190, 80, 256, 80, 'gr') + V(246, 70, 'v', 'gr') + T(178, 62, 'l') + T(120, 70, 'S') + C(66, 70, 7) + C(66, 70, 2, 'inf') + V(84, 76, 'B') + DIM(40, 148, 190, 148, 's', 0, -5) + AR(190, 108, 190, 42, 'rd') + V(164, 112, 'F_L', 'rd'), 'Juhe pikkusega l libiseb mööda raami kiirusega v, väli B on suunatud vaataja poole. Lorentzi jõud lükkab vabu elektrone juhtmes üles.');
  F.skeemL = fig(280, 220, PH('M50,95V35H100M190,35H230V190H50V130M72,100H230') + COIL(100, 35, 5, 18) + T(145, 14, 'R, L') + L(50, 95, 70, 112) + D(50, 95) + D(72, 100) + D(50, 130) + T(84, 92, '2', 'up') + T(36, 136, '1', 'up') + BAT(140, 190) + T(120, 180, 'ε') + T(162, 180, 'r'), 'Lüliti asendis 1 on mähis ühendatud allikaga, asendis 2 on mähise klemmid lühistatud.');
  F.skeemC = fig(280, 220, PH('M50,95V35H142M152,35H230V190H50V130M72,100H230') + RES(95, 35) + T(95, 18, 'R') + L(142, 20, 142, 50) + L(152, 20, 152, 50) + T(168, 20, 'C') + L(50, 95, 70, 112) + D(50, 95) + D(72, 100) + D(50, 130) + T(84, 92, '2', 'up') + T(36, 136, '1', 'up') + BAT(140, 190) + T(120, 180, 'ε') + T(162, 180, 'r'), 'Asend 1: kondensaator laadub. Asend 2: kondensaator tühjeneb läbi takisti.');
  const rise = (ly, lim, cap) => fig(310, 190, AX(60, 160, 230, 145, 't', ly) + CV(x => 160 - 110 * (1 - Math.exp(-(x - 60) / 45)), 60, 280, 50, 'ac') + L(60, 50, 280, 50, 'dash') + T(54, 54, lim, '', 'end'), cap);
  const fall = (ly, lim, cap, l2) => fig(310, 190, AX(60, 160, 230, 145, 't', ly) + CV(x => 160 - 110 * Math.exp(-(x - 60) / 50), 60, 280, 50, 'ac') + T(54, 54, lim, '', 'end') + L(60, 119.5, 110, 119.5, 'dash') + L(110, 119.5, 110, 160, 'dash') + T(54, 124, l2 || lim + '/e', 'sm', 'end') + T(110, 177, 'τ'), cap);
  F.Ikasv = rise('I', 'ε/(R+r)', 'Vool kasvab nullist ja läheneb eksponentsiaalselt väärtusele ε/(R + r).');
  F.Ikahan = fall('I', 'I_0', 'Vool läheneb eksponentsiaalselt nullile. Ajaga τ = L/R väheneb ta e korda.');
  F.Ulaad = fall('I', 'I_0', 'Laadimisvool: alghetkel I₀ = ε/(R + r), siis läheneb nullile. Siin τ = C(R + r).') + rise('U', 'ε', 'Samal ajal kasvab pinge kondensaatoril ja läheneb väärtusele ε (konspekti joonis 13.13).');
  F.Utyhj = fall('|I|', 'U_0/R', 'Tühjenemisvool (moodul) väheneb eksponentsiaalselt nullini. Siin τ = RC.', 'U_0/(Re)') + fall('U', 'U_0', 'Pinge kondensaatoril väheneb sama seaduse järgi (konspekti joonis 13.14).');

  /* ---------- Optika ---------- */
  F.gravKiir = fig(350, 150, C(40, 108, 18, 'med') + C(40, 108, 18) + T(40, 144, 'Maa', 'up sm') + C(170, 92, 34, 'warm') + C(170, 92, 34) + T(170, 97, 'Päike', 'up sm') + PH('M320,72Q190,48 150,60L58,102', 'rd') + HD(100, 83, 2.7, 'rd') + L(150, 60, 310, -13 + 26, 'dash') + T(328, 78, '★', 'up') + T(306, 96, 'tegelik asukoht', 'up sm') + T(318, 14, '☆', 'up') + T(276, 32, 'näiv asukoht', 'up sm', 'start'), 'Tähe valgus paindub Päikese gravitatsiooniväljas. Vaatleja näeb tähte silma jõudnud kiire pikendusel.');
  F.peegeldus = fig(310, 170, GND(30, 280, 130) + L(155, 130, 155, 15, 'dash') + RAY(60, 35, 155, 130, 'rd') + RAY(155, 130, 250, 35, 'rd') + ARC(155, 130, 40, 90, 135) + ARC(155, 130, 46, 45, 90) + T(138, 82, 'α') + T(174, 78, 'β') + T(62, 88, 'langev kiir', 'up sm') + T(250, 88, 'peegeldunud', 'up sm') + T(155, 12, 'pinnanormaal', 'up sm'), 'α on langemisnurk, β peegeldumisnurk. Mõlemad mõõdetakse pinnanormaalist.');
  const refr = (a, g, dense) => fig(260, 190, RC(10, dense ? 95 : 10, 240, 85, 'med') + L(10, 95, 250, 95) + L(130, 15, 130, 175, 'dash') + RAY(130 - 80 * Math.tan(a * Math.PI / 180), 15, 130, 95, 'rd') + RAY(130, 95, 130 + 78 * Math.tan(g * Math.PI / 180), 173, 'rd') + ARC(130, 95, 36, 90, 90 + a) + ARC(130, 95, 40, 270, 270 + g) + T(130 - 11 - a / 6, 50, 'α') + T(130 + 9 + g / 5, 150, 'γ') + T(30, 34, 'n_1') + T(30, 166, 'n_2') + T(212, 34, dense ? 'hõredam' : 'tihedam', 'up sm') + T(212, 112, dense ? 'tihedam' : 'hõredam', 'up sm'), dense ? 'Hõredamast tihedamasse: kiir murdub normaali poole, α > γ.' : 'Tihedamast hõredamasse: kiir murdub normaalist eemale, α < γ.');
  F.murdumine = refr(45, 28, true) + refr(28, 45, false);
  F.taielik = fig(360, 190, RC(5, 90, 350, 95, 'med') + L(5, 90, 355, 90) + [60, 180, 300].map(x => L(x, 15, x, 180, 'dash')).join('') + RAY(22, 170, 60, 90, 'rd') + RAY(60, 90, 112, 30, 'rd') + RAY(113, 165, 180, 90, 'rd') + RAY(180, 90, 258, 90, 'rd', 0.7) + RAY(212, 152, 300, 90, 'rd') + RAY(300, 90, 350, 125, 'rd') + T(88, 130, 'α < α_{kr}', 'sm') + T(212, 112, 'α = α_{kr}', 'sm') + T(264, 172, 'α > α_{kr}', 'sm') + T(330, 30, 'õhk', 'up sm') + T(330, 178, 'klaas', 'up sm'), 'Tihedamast keskkonnast hõredamasse. Keskmisel pildil on murdumisnurk 90°, parempoolsel peegeldub kogu valgus tagasi.');
  F.fermatPeeg = fig(330, 170, GND(20, 310, 130) + D(50, 40) + D(280, 60) + T(40, 34, 'A') + T(292, 54, 'B') + RAY(50, 40, 170, 130, 'rd') + RAY(170, 130, 280, 60, 'rd') + L(170, 130, 170, 25, 'dash') + L(50, 40, 50, 130, 'dash') + L(280, 60, 280, 130, 'dash') + T(38, 90, 'y_1') + T(294, 100, 'y_2') + T(110, 124, 'x_1') + T(226, 124, 'x − x_1') + T(170, 152, 'O') + T(160, 88, 'α') + T(186, 92, 'β') + ARC(170, 130, 36, 90, 143) + ARC(170, 130, 32, 32, 90), 'Valgus läheb punktist A peegli punkti O kaudu punkti B, mõlemad on samas keskkonnas.');
  F.fermatMurd = fig(320, 230, RC(10, 115, 300, 105, 'med') + L(10, 115, 310, 115) + D(250, 25) + D(60, 195) + T(264, 24, 'A') + T(46, 200, 'B') + RAY(250, 25, 170, 115, 'rd') + RAY(170, 115, 60, 195, 'rd') + L(170, 20, 170, 210, 'dash') + L(250, 25, 250, 115, 'dash') + L(60, 115, 60, 195, 'dash') + T(266, 76, 'y_1') + T(46, 158, 'y_2') + T(212, 130, 'x_1') + T(112, 108, 'x − x_1') + T(158, 108, 'O') + ARC(170, 115, 40, 48, 90) + ARC(170, 115, 40, 216, 270) + T(188, 70, 'α') + T(150, 166, 'γ') + T(30, 40, 'n_1') + T(292, 206, 'n_2'), 'Valgus läheb keskkonnast n₁ (punkt A) keskkonda n₂ (punkt B). Punkti O asukohta määrab x₁.');
  const lensP = (x, y, h, w) => PH(`M${x},${y - h}Q${x + w},${y} ${x},${y + h}Q${x - w},${y} ${x},${y - h}Z`, 'body');
  const lensN = (x, y, h) => PH(`M${x - 12},${y - h}H${x + 12}Q${x - 2},${y} ${x + 12},${y + h}H${x - 12}Q${x + 2},${y} ${x - 12},${y - h}Z`, 'body');
  F.kumer = fig(350, 190, L(10, 90, 340, 90, 'dash') + lensP(130, 90, 70, 26) + [40, 65, 115, 140].map(y => RAY(15, y, 130, y, 'rd') + L(130, y, 130 + 190, y + (90 - y) * 190 / 110, 'rd')).join('') + D(240, 90) + D(20 + 0, 90) + D(130, 90) + T(240, 80, 'F') + T(20, 82, 'F') + T(142, 84, 'O') + DIM(130, 172, 240, 172, 'f', 0, -5) + T(300, 182, 'optiline peatelg', 'up sm') + L(310, 170, 322, 94, 'thin'), 'Kumerlääts koondab peateljega paralleelsed kiired fookusesse F.');
  F.nogus = fig(350, 190, L(10, 90, 340, 90, 'dash') + lensN(190, 90, 70) + [45, 68, 112, 135].map(y => RAY(15, y, 190, y, 'rd') + L(190, y, 270, y - (90 - y) * 80 / 90, 'rd') + L(190, y, 100, 90, 'dash rd')).join('') + D(100, 90) + D(190, 90) + T(96, 108, 'F') + T(206, 86, 'O') + DIM(100, 174, 190, 174, 'f', 0, -5), 'Nõguslääts hajutab paralleelsed kiired. Nende pikendused lõikuvad ebafookuses F läätse ees.');
  const thin = (x, y1, y2, conv) => conv ? AR(x, (y1 + y2) / 2, x, y1) + AR(x, (y1 + y2) / 2, x, y2) : L(x, y1, x, y2) + HD(x, y1 + 8, Math.PI / 2, '') + HD(x, y2 - 8, -Math.PI / 2, '');
  // koondav: O=150, f=55, a=88 => k = 146.7, S = 1.667
  F.laats = fig(370, 220, L(10, 90, 360, 90, 'dash') + thin(150, 20, 200, true) + AR(62, 90, 62, 50, 'ac') + D(95, 90) + D(205, 90) + T(95, 106, 'F') + T(210, 82, 'F') + T(140, 106, 'O') + T(62, 108, 'A') + T(54, 44, 'B') + T(160, 44, 'C') + RAY(62, 50, 150, 50, 'rd') + RAY(150, 50, 296.7, 156.7, 'rd', 0.75) + RAY(62, 50, 296.7, 156.7, 'rd', 0.3) + L(296.7, 156.7, 330, 180.9, 'rd') + AR(296.7, 90, 296.7, 156.7, 'ac') + T(300, 82, "A'") + T(290, 176, "B'") + T(48, 74, 'h') + T(312, 126, "h'") + DIM(62, 126, 150, 126, 'a', 0, 15) + DIM(150, 210, 296.7, 210, 'k', 0, -5) + DIM(150, 66, 205, 66, 'f', 2, -5), 'Kiir BO läbib keskpunkti otse, kiir BC läheb pärast läätse läbi fookuse. Lõikepunktis B′ tekib tõeline, ümberpööratud ja suurendatud kujutis.');
  // hajutav: O=230, F ees 90, a=150 => k = -56.25, S=0.375
  F.hajutav = fig(370, 190, L(10, 110, 360, 110, 'dash') + thin(230, 20, 180, false) + AR(80, 110, 80, 40, 'ac') + D(140, 110) + T(140, 127, 'F') + T(216, 127, 'O') + T(80, 127, 'A') + T(70, 38, 'B') + T(218, 34, 'C') + RAY(80, 40, 230, 40, 'rd') + L(230, 40, 250, 24.4, 'rd') + L(140, 110, 230, 40, 'dash rd') + RAY(80, 40, 230, 110, 'rd', 0.35) + L(230, 110, 345, 163.7, 'rd') + L(250, 24.4, 262, 15, 'rd') + AR(173.8, 110, 173.8, 83.8, 'gr') + T(174, 127, "A'") + T(170, 70, "B'"), 'Keskpunkti läbiv kiir läheb otse, paralleelne kiir hajub nii, et tema pikendus läbib fookuse F. Kujutis on näiv, päripidine ja vähendatud.');
  // luup: O=250, f=90, a=45 => k=-90, S=2
  F.luup = fig(370, 210, L(10, 130, 360, 130, 'dash') + thin(250, 40, 195, true) + AR(205, 130, 205, 95, 'ac') + D(160, 130) + D(340, 130) + T(152, 147, 'F') + T(340, 147, 'F') + T(240, 147, 'O') + T(205, 147, 'ese', 'up sm') + RAY(205, 95, 250, 95, 'rd', 0.8) + RAY(250, 95, 355, 135.8, 'rd', 0.6) + RAY(205, 95, 330, 192.2, 'rd', 0.7) + L(250, 95, 160, 60, 'dash rd') + L(205, 95, 160, 60, 'dash rd') + AR(160, 130, 160, 60, 'gr') + T(120, 56, 'kujutis', 'up sm'), 'Ese on lähemal kui fookuskaugus. Kiired hajuvad, lõikuvad nende pikendused (katkendjooned). Kujutis on näiv, suurendatud ja päripidine.');
  F.optTugevus = fig(350, 190, [[50, 290], [140, 210]].map(([y, f]) => lensP(90, y, 38, 18) + [-28, 0, 28].map(d => L(10, y + d, 90, y + d, 'rd') + L(90, y + d, f + 35, y - d * 35 / (f - 90), 'rd')).join('') + D(f, y) + T(f, y - 10, 'F')).join(''), 'Alumine lääts on tugevam: tema fookuskaugus on väiksem.');
  F.nogusPeegel = fig(330, 190, L(15, 95, 290, 95, 'dash') + PH('M243,20Q297,95 243,170', 'ol thick') + [[45, 257], [70, 267], [120, 267], [145, 257]].map(([y, x]) => RAY(20, y, x, y, 'rd', 0.4) + RAY(x, y, 170, 95, 'rd', 0.6)).join('') + D(170, 95) + D(70, 95) + D(270, 95) + T(168, 116, 'F') + T(70, 114, 'C') + T(284, 92, 'P') + DIM(170, 168, 270, 168, 'f', 0, -5) + DIM(70, 184, 270, 184, 'R = 2f', -40, -5), 'Nõguspeegel koondab peateljega paralleelsed kiired fookusesse F. C on kõveruskeskpunkt, P lagipunkt.');
  F.kumerPeegel = fig(330, 190, L(15, 95, 320, 95, 'dash') + PH('M147,20Q93,95 147,170', 'ol thick') + [[45, 133], [70, 123], [120, 123], [145, 133]].map(([y, x]) => { const dx = x - 215, dy = y - 95, k = 62 / Math.hypot(dx, dy); return RAY(15, y, x, y, 'rd', 0.35) + AR(x, y, x + dx * k, y + dy * k, 'rd') + L(x, y, 215, 95, 'dash rd'); }).join('') + D(215, 95) + D(310, 95) + D(120, 95) + T(217, 114, 'F') + T(308, 114, 'C') + T(108, 90, 'P') + DIM(120, 168, 215, 168, 'f', 0, -5) + DIM(120, 184, 310, 184, 'R = 2f', 50, -5), 'Kumerpeegel hajutab paralleelsed kiired. Peegeldunud kiirte pikendused lõikuvad fookuses F peegli taga.');
  F.emlaine = fig(370, 205, AR(15, 100, 360, 100) + CV(x => 100 - 62 * Math.sin((x - 25) / 24), 25, 327, 90, 'rd') + (function () { let s = ''; for (let x = 30; x < 327; x += 9) s += L(x, 100, x, 100 - 62 * Math.sin((x - 25) / 24), 'thin'); return s; })() + PH((function () { let d = ''; for (let i = 0; i <= 90; i++) { const x = 25 + i * 302 / 90, s = Math.sin((x - 25) / 24); d += (i ? 'L' : 'M') + r1(x - 15 * s) + ',' + r1(100 + 24 * s); } return d; })(), 'ac') + V(62, 28, 'E', 'rd') + V(30, 140, 'B', 'ac') + V(350, 90, 'v') + DIM(62.7, 180, 213.5, 180, 'λ', 0, 17), 'Elektriväli E ja magnetväli B võnguvad risti levimissuunaga ja risti teineteisega.');
  const pol = (a, cap, out) => { const c = Math.cos(a), s = Math.sin(a); return fig(330, 170, RC(120, 20, 100, 125, 'med') + RC(120, 20, 100, 125) + [0, 1, 2, 3, 4, 5, 6].map(i => L(132 + i * 12.7, 20, 132 + i * 12.7, 145, 'thin')).join('') + L(15, 150, 170, 82, 'dash') + L(170, 82, 315, 18, 'dash') + AR(170, 82, 170 + 44 * s, 82 - 44 * c, 'rd') + AR(170, 82, 170 - 44 * s, 82 + 44 * c, 'rd') + V(170 + 44 * s + 16, 82 - 44 * c + 6, 'E', 'rd') + T(170, 162, 'ahelmolekulid püstsihis', 'up sm') + (out || ''), cap); };
  F.polA = pol(0, 'E võngub piki ahelmolekule: valgus neeldub.', T(290, 60, 'ei läbi', 'up sm'));
  F.polB = pol(Math.PI / 2, 'E võngub ahelmolekulidega risti: valgus läbib polarisaatori.', AR(280, 34, 308, 34, 'rd') + AR(280, 34, 252, 34, 'rd'));
  F.polC = pol(0.6, 'E lahutatakse kaheks: E∥ = E cos α neeldub, E⊥ = E sin α läheb läbi.', AR(170, 82, 170, 45.7, 'ac') + AR(170, 82, 194.8, 82, 'gr') + T(154, 50, 'E_∥', 'ac') + T(208, 96, 'E_⊥', 'gr') + L(170, 45.7, 194.8, 45.7, 'dash') + L(194.8, 82, 194.8, 45.7, 'dash') + AR(280, 34, 305, 34, 'gr') + AR(280, 34, 255, 34, 'gr') + T(288, 56, 'E_⊥', 'gr'));
  F.huygens = fig(350, 190, (function () { const f = x => 85 + 0.0022 * -Math.pow(x - 175, 2) + 10; let s = CV(f, 30, 320, 40, 'ac'); [50, 112, 175, 238, 300].forEach(x => { s += C(x, f(x), 30, 'dash') + D(x, f(x)); }); const g = x => f(x) + 30 * Math.sqrt(1 + Math.pow(0.0044 * (x - 175), 2)); return s + CV(g, 22, 328, 40, 'rd'); })() + AR(175, 135, 175, 172) + T(70, 20, 'lainefront hetkel t', 'up sm') + T(262, 172, 'uus front hetkel t + Δt', 'up sm') + T(250, 28, 'elementaarlained', 'up sm'), 'Sinise frondi iga punkt kiirgab keralaine (katkendringid). Nende mähispind (punane) on uus lainefront.');
  F.interf = (function () {
    const w = (y, A, ph, c) => CV(x => y - A * Math.sin((x) / 13 + ph), 5, 160, 60, c);
    return fig(350, 190, w(30, 14, 0, 'ac') + w(75, 14, 0, 'ac') + w(140, 28, 0, 'rd') + `<g transform="translate(180,0)">` + w(30, 14, 0, 'ac') + w(75, 14, Math.PI, 'ac') + L(5, 140, 160, 140, 'rd') + '</g>' + T(82, 186, 'samas faasis: maksimum', 'up sm') + T(262, 186, 'vastandfaasis: miinimum', 'up sm') + T(172, 56, '+', 'up') + T(172, 110, '=', 'up'), 'Sinised lained liituvad punaseks liitlaineks.');
  })();
  F.kile = fig(340, 180, RC(10, 90, 320, 50, 'med') + L(10, 90, 330, 90) + L(10, 140, 330, 140) + RAY(40, 20, 110, 90, 'rd') + RAY(110, 90, 180, 20, 'rd') + RAY(110, 90, 135, 140, 'rd') + RAY(135, 140, 160, 90, 'rd') + RAY(160, 90, 230, 20, 'rd') + T(34, 16, 'k') + T(186, 16, "k'") + T(238, 16, "k''") + T(100, 106, 'O') + T(135, 158, 'P') + T(172, 106, 'Q') + T(290, 120, 'kile', 'up'), 'Osa valgusest peegeldub kile ülemiselt pinnalt (k′), osa alumiselt pinnalt (k″). Need kaks kiirt interfereeruvad.');
  F.difr = fig(340, 270, RC(120, 5, 20, 70, 'solid') + RC(120, 195, 20, 70, 'solid') + T(152, 22, 'P') + T(152, 258, 'Q') + L(130, 75, 130, 195, 'dash') + [55, 95, 135, 175, 215].map(y => AR(15, y, 70, y)).join('') + [[105, 'A'], [165, 'B']].map(([y, n]) => C(130, y, 28, 'dash') + C(130, y, 56, 'dash') + D(130, y) + T(118, y + 5, n)).join('') + L(186, 80, 186, 190, 'rd') + T(186, 74, 'C') + T(186, 205, 'D') + AR(186, 135, 240, 135, 'rd') + T(250, 139, 'G') +
    (function () { const u = Math.asin(28 / 60), nx = Math.cos(u), ny = Math.sin(u); const ax = 130 + 56 * nx, ay = 105 + 56 * ny, bx = 130 + 28 * nx, by = 165 + 28 * ny, ux = (ax - bx) / Math.hypot(ax - bx, ay - by), uy = (ay - by) / Math.hypot(ax - bx, ay - by), mx = (ax + bx) / 2, my = (ay + by) / 2; return L(ax + 45 * ux, ay + 45 * uy, bx - 15 * ux, by - 15 * uy, 'ac') + T(ax + 56 * ux, ay + 50 * uy, 'E') + T(bx - 24 * ux, by - 26 * uy, 'F') + AR(ax + 15 * ux, ay + 15 * uy, ax + 15 * ux + 62 * nx, ay + 15 * uy + 62 * ny, 'ac') + T(ax + 15 * ux + 72 * nx, ay + 15 * uy + 72 * ny + 4, 'H'); })() +
    T(95, 88, '1', 'up sm') + T(80, 64, '2', 'up sm') + T(95, 196, '3', 'up sm') + T(80, 216, '4', 'up sm'),
    'Lainefront on jõudnud avani PQ. Elementaarlained 2 ja 4 annavad frondi CD (levib otse, G), lained 2 ja 3 frondi EF (kaldub kõrvale, H).');
  F.aatom = fig(300, 190, EL(150, 95, 120, 34, 'dash') + `<g transform="rotate(60 150 95)"><ellipse cx="150" cy="95" rx="85" ry="26" class="dash"/></g><g transform="rotate(120 150 95)"><ellipse cx="150" cy="95" rx="85" ry="26" class="dash"/></g>` + Q(150, 95, '+', 'pos') + C(270, 95, 6, 'neg') + C(108, 21, 6, 'neg') + C(108, 169, 6, 'neg') + T(150, 186, 'tuum ja elektronid', 'up sm'), 'Positiivne tuum keskel, negatiivsed elektronid tiirlevad tema ümber.');
  return F;
})();
