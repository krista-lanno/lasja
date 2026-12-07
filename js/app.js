(function () {
  'use strict';

  const STORE_KEY = 'fkt-progress-v1';
  const FILTER_KEY = 'fkt-filters-v2';
  const NOTE_KEY = 'fkt-exam-notes-v1';
  const $ = s => document.querySelector(s);

  /* ---------- Salvestus ---------- */
  function load(key, def) {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : def; } catch (e) { return def; }
  }
  function save(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* privaatne aken vms */ }
  }

  const notes = load(NOTE_KEY, {}); // eksamiküsimuste enda kirjutatud vastused
  let progress = load(STORE_KEY, {});
  // progress[id] = {done, steps: {i: {first: bool, tries: n, revealed: bool, done: bool}}, sol: bool, mistakes: n}
  function pr(id) {
    if (!progress[id]) progress[id] = { done: false, steps: {}, sol: false, mistakes: 0 };
    return progress[id];
  }
  function persist() { save(STORE_KEY, progress); renderStats(); renderList(); }

  const ALLBLOCKS = Object.keys(BLOCKS).map(Number);
  const filters = Object.assign({ kt: 2, blocks: ALLBLOCKS.slice(), kinds: ['T', 'K', 'S', 'V'], status: 'all', random: true }, load(FILTER_KEY, {}));
  if (!KTS[filters.kt]) filters.kt = 2;
  // uued teemad, mida salvestatud filtris veel polnud, lülitame sisse
  ALLBLOCKS.forEach(b => { if (!(filters.seen || []).includes(b) && !filters.blocks.includes(b)) filters.blocks.push(b); });
  filters.seen = ALLBLOCKS.slice();
  Object.keys(KINDS).forEach(k => { if (!(filters.seenKinds || ['T', 'K', 'S']).includes(k) && !filters.kinds.includes(k)) filters.kinds.push(k); });
  filters.seenKinds = Object.keys(KINDS);

  /* ---------- Andmed ---------- */
  const ALL = window.PROBLEMS;
  const byId = {};
  ALL.forEach(p => { byId[p.uid] = p; });
  const isExam = () => filters.kt === 3;
  const examRange = k => ((EXAM_LAST[k - 1] || 0) + 1) + '–' + EXAM_LAST[k];
  const blockName = k => +k < 16 ? k + '. ' + BLOCKS[k] : BLOCKS[k] + ' (' + examRange(k) + ')';
  const ktBlocks = () => KTS[filters.kt].blocks;
  const inKt = () => ALL.filter(p => p.kt === filters.kt);

  function numKey(p) { const m = /^(\d+)(?:\((\d)\))?([a-c])?/.exec(p.id); return m ? (+m[1]) * 10 + (+(m[2] || 0)) + (m[3] ? m[3].charCodeAt(0) - 96 : 0) : 0; }

  function filtered() {
    return ALL.filter(p => {
      if (p.kt !== filters.kt) return false;
      if (!filters.blocks.includes(p.b)) return false;
      if (p.kt !== 3 && !filters.kinds.includes(p.k)) return false;
      const s = progress[p.uid];
      if (filters.status === 'todo' && s && s.done) return false;
      if (filters.status === 'wrong' && !(s && s.mistakes > 0)) return false;
      return true;
    }).sort((a, b) => (a.b - b.b) || (numKey(a) - numKey(b)));
  }

  let queue = [];
  let currentId = null;

  function rebuildQueue() {
    const f = filtered().map(p => p.uid);
    queue = filters.random ? shuffle(f) : f;
  }

  function nextId() {
    if (!queue.length) rebuildQueue();
    if (!queue.length) return null;
    const i = queue.indexOf(currentId);
    // eelista lahendamata ülesandeid
    for (let k = 1; k <= queue.length; k++) {
      const id = queue[(i + k) % queue.length];
      if (id !== currentId && !(progress[id] && progress[id].done)) return id;
    }
    const id = queue[(i + 1) % queue.length];
    if (id === currentId && filters.random) { rebuildQueue(); return queue[0]; }
    return id;
  }

  /* ---------- Statistika ---------- */
  function computeStats(list) {
    let done = 0, first = 0, att = 0;
    list.forEach(p => {
      const s = progress[p.uid];
      if (!s) return;
      if (s.done) done++;
      Object.values(s.steps).forEach(st => { if (st.tries > 0 || st.revealed) { att++; if (st.first) first++; } });
    });
    return { done, total: list.length, first, att, pct: att ? Math.round(100 * first / att) : null };
  }

  function renderStats() {
    const s = computeStats(inKt());
    const rep = isExam() ? inKt().filter(p => progress[p.uid] && progress[p.uid].mistakes > 0).length : 0;
    document.querySelectorAll('[data-stats]').forEach(n => {
      n.innerHTML = isExam() ? `<span><b>${s.done}/${s.total}</b> vastatud</span><span><b>${rep}</b> vaja korrata</span>` : `<span><b>${s.done}/${s.total}</b> lahendatud</span>` +
        (s.pct === null ? '' : `<span><b>${s.pct}%</b> samme esimesel katsel õigesti</span>`);
    });
  }

  /* ---------- Külgriba ---------- */
  // Külgriba joonistatakse iga muudatuse järel uuesti; klaviatuuri fookus jääb samale nupule.
  function keepFocus(fn) {
    const a = document.activeElement, key = a && a.dataset ? a.dataset.fk : null;
    fn();
    if (key) { const n = document.querySelector(`[data-fk="${key}"]`); if (n) n.focus({ preventScroll: true }); }
  }
  function option(type, name, key, label, checked, onChange, title) {
    const l = document.createElement('label');
    l.className = 'fopt';
    if (title) l.title = title;
    l.innerHTML = `<input type="${type}" name="${name}" data-fk="${name}-${key}" ${checked ? 'checked' : ''}><span>${label}</span>`;
    l.firstChild.addEventListener('change', onChange);
    return l;
  }

  function renderFilters() {
    keepFocus(() => {
      renderKt();
      const fb = $('#fBlocks'); fb.innerHTML = '';
      ktBlocks().forEach(b => fb.appendChild(option('checkbox', 'block', b, blockName(b), filters.blocks.includes(b), () => { toggle(filters.blocks, b, ktBlocks()); onFilter(); })));
      const fk = $('#fKinds'); fk.innerHTML = '';
      $('#filterKinds').hidden = isExam();
      $('#btnFormulas').hidden = isExam();
      [['#keyOk', 'ok'], ['#keyPart', 'part'], ['#keyStarted', 'started']].forEach(([q, k]) => { $(q).textContent = (isExam() ? EXAM_STATE : KT_STATE)[k]; });
      ktKinds().forEach(k => {
        fk.appendChild(option('checkbox', 'kind', k, KINDS[k], filters.kinds.includes(k), () => { toggle(filters.kinds, k, ktKinds()); onFilter(); },
          k === 'S' ? 'Kogust leitud sarnased ülesanded (lisaharjutus)' : k === 'V' ? 'Kontrolltöö variantide ülesanded' : ''));
      });
      const fs = $('#fStatus'); fs.innerHTML = '';
      const states = isExam() ? [['all', 'Kõik'], ['todo', 'Vastamata'], ['wrong', 'Vaja korrata']] : [['all', 'Kõik'], ['todo', 'Lahendamata'], ['wrong', 'Kus eksisin']];
      states.forEach(([k, l]) => {
        fs.appendChild(option('radio', 'status', k, l, filters.status === k, () => { filters.status = k; onFilter(); }));
      });
      $('#fRandom').checked = filters.random;
      // praegune valik ühe lausena, et filtrid ei peaks kogu aeg lahti olema
      const nb = ktBlocks().filter(b => filters.blocks.includes(b)), nk = ktKinds().filter(k => filters.kinds.includes(k));
      $('#pickText').textContent = [
        nb.length === ktBlocks().length ? 'kõik teemad' : nb.length === 1 ? BLOCKS[nb[0]] : nb.length + ' teemat',
        isExam() || nk.length === ktKinds().length ? '' : nk.map(k => KINDS[k].toLowerCase()).join(', '),
        filters.status === 'all' ? '' : states.find(x => x[0] === filters.status)[1].toLowerCase(),
        filters.random ? 'juhuslik järjekord' : 'järjest'
      ].filter(Boolean).join(', ');
      $('#keyKinds').hidden = isExam();
      $('#keyKinds').textContent = ktKinds().map(k => KIND_MARK[k] + ' ' + KINDS[k].toLowerCase()).join(' · ');
    });
  }
  const KIND_MARK = { T: 't', K: 'k', S: 's', V: 'v' };
  const KT_STATE = { ok: 'vigadeta', part: 'oli vigu', started: 'pooleli' };
  const EXAM_STATE = { ok: 'teadsin', part: 'osaliselt', started: 'ei teadnud' };
  const ktKinds = () => Object.keys(KINDS).filter(k => inKt().some(p => p.k === k));
  // Vähemalt üks valik praeguse kontrolltöö omadest jääb alati sisse.
  function toggle(arr, v, group) {
    const i = arr.indexOf(v);
    if (i < 0) arr.push(v);
    else if (arr.filter(x => group.includes(x)).length > 1) arr.splice(i, 1);
  }
  function setBlocks(on) {
    filters.blocks = filters.blocks.filter(b => !ktBlocks().includes(b)).concat(on);
    onFilter();
  }
  function renderKt() {
    const box = $('#ktSwitch');
    if (!box) return;
    box.innerHTML = '';
    Object.keys(KTS).forEach(k => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ktbtn' + (+k === filters.kt ? ' on' : '');
      b.dataset.fk = 'kt-' + k;
      b.innerHTML = `<b>${KTS[k].short}</b> <span>${KTS[k].name}</span>`;
      b.setAttribute('aria-pressed', +k === filters.kt);
      b.addEventListener('click', () => {
        if (+k === filters.kt) return;
        filters.kt = +k; save(FILTER_KEY, filters);
        renderFilters(); rebuildQueue(); renderStats(); renderHome();
      });
      box.appendChild(b);
    });
  }
  function onFilter() {
    save(FILTER_KEY, filters);
    renderFilters(); rebuildQueue(); renderList();
    if (currentId === null) renderStart();
  }

  const STATE_TEXT = { ok: 'lahendatud vigadeta', part: 'lahendatud, oli vigu', started: 'pooleli', '': 'lahendamata' };
  function stateOf(p) {
    const s = progress[p.uid];
    return s && s.done ? (s.mistakes ? 'part' : 'ok') : (s && Object.keys(s.steps).length ? 'started' : '');
  }

  // Sisukord liigub avalehe ja külgriba vahel; enne #main sisu vahetamist peab ta olema külgribal.
  function placeContents(home) {
    (home ? $('#homeContents') : $('#sidebar')).appendChild($('#contents'));
    document.body.classList.toggle('at-home', home);
  }
  let opened = new Set(); // külgribal lahti olevad teemad

  function renderList() {
    keepFocus(() => {
      const home = currentId === null, lines = isExam() && !home;
      const box = $('#plist'); box.innerHTML = '';
      const list = filtered();
      $('#listLabel').textContent = `${isExam() ? 'Küsimused' : 'Ülesanded'} (${list.length})`;
      $('#btnAllBlocks').hidden = ktBlocks().every(b => filters.blocks.includes(b));
      if (!list.length) box.innerHTML = '<p class="empty">Selliste filtritega ülesandeid pole.</p>';
      ktBlocks().forEach(b => {
        const all = computeStats(ALL.filter(p => p.b === b));
        const open = home || opened.has(b);
        const sec = document.createElement('section');
        sec.className = 'topic' + (filters.blocks.includes(b) ? '' : ' off') + (open ? ' open' : '') + (isExam() ? ' range' : '');
        sec.innerHTML = `<h3><button type="button" class="tname" data-fk="t-${b}" ${home ? '' : `aria-expanded="${open}"`}><span class="tnum">${b < 16 ? b : examRange(b)}</span><span>${BLOCKS[b]}</span></button></h3><span class="count">${all.done}/${all.total}</span>`;
        // avalehel harjutab teema nimi ainult seda teemat, külgribal avab teema ülesanded
        sec.querySelector('.tname').addEventListener('click', () => {
          if (home) { setBlocks([b]); start(); return; }
          if (opened.has(b)) opened.delete(b); else opened.add(b);
          renderList();
        });
        const items = open ? list.filter(p => p.b === b) : [];
        if (items.length) {
          const ol = document.createElement('ol');
          ol.className = lines ? 'plines' : 'pnums';
          items.forEach(p => {
            const li = document.createElement('li');
            const st = stateOf(p), cur = p.uid === currentId;
            const state = isExam() ? EXAM_STATE[st] || 'vastamata' : STATE_TEXT[st];
            li.innerHTML = `<button type="button" class="pitem ${st}" data-fk="p-${p.uid}" title="${isExam() ? escHtml(p.text).replace(/"/g, '&quot;') : KINDS[p.k] + ', ' + state}" ${cur ? 'aria-current="true"' : ''}>` +
              `<b>${p.short || p.id}</b>${lines ? ` <span>${md(p.text)}</span>` : isExam() ? '' : `<small aria-hidden="true">${KIND_MARK[p.k]}</small>`}<span class="sr">${isExam() ? '' : ', ' + KINDS[p.k]}, ${state}</span></button>`;
            li.firstElementChild.addEventListener('click', () => { closeSidebar(); openProblem(p.uid); });
            ol.appendChild(li);
          });
          sec.appendChild(ol);
        } else if (open && !home) sec.insertAdjacentHTML('beforeend', '<p class="empty">Praeguse valikuga siin ülesandeid pole.</p>');
        box.appendChild(sec);
      });
    });
  }
  function showCurrentInList() {
    const side = $('#sidebar'), cur = side.querySelector('[aria-current]');
    if (!cur) return;
    const a = cur.getBoundingClientRect(), b = side.getBoundingClientRect();
    if (a.top < b.top + 40 || a.bottom > b.bottom - 40) side.scrollTop += a.top - b.top - b.height / 3;
  }

  /* ---------- Avaleht ---------- */
  function renderHome() {
    currentId = null;
    setHash('');
    document.title = SITE;
    const main = $('#main');
    const kt = filters.kt;
    const intro = kt === 3
      ? `<p>Kõik 225 eksami kordamisküsimust. Vasta enne ise (paberil või vastuse kastis) ja võrdle siis konspekti järgi kirjutatud vastusega. Iga vastuse all on kirjas, kust konspektist see pärit on.</p>`
      : kt === 1
      ? `<p>Siin on kõik tunnis ja kodus lahendatud ülesanded kogust „Füüs. ül. kogu I“ ning lisaks samast kogust leitud sarnased ülesanded.
      Iga ülesanne on jaotatud sammudeks: vali valem, avalda suurus, arvuta vahetulemus, joonesta jõud. Vihje saad igal sammul, terve lahendus avaneb alles siis, kui ise küsid.</p>`
      : `<p>Teine kontrolltöö: ideaalne gaas ja termodünaamika (kogu I, nädal 8), elektrostaatika ja alalisvool (kogu II). Kõik tunnis ja kodus lahendatud ülesanded ning kogust leitud sarnased ülesanded.
      Iga ülesanne on sammudeks jaotatud. Paljudes ülesannetes on visuaalne selgitus: liikuvad molekulid, väljajooned, voolav vool skeemis. Neid saab liigutada ja peatada.</p>`;
    placeContents(false);
    main.innerHTML = `<div class="wrap home">
      <header class="opening">
        <div>
          <p class="src">${KTS[kt].sub}</p>
          <h1>${kt === 3 ? 'Eksami kordamine' : KTS[kt].short + ' kordamine'}: ${KTS[kt].name.toLowerCase()}</h1>
          ${intro}
          <div class="actions"><button type="button" class="btn primary" id="btnStart"></button><span class="muted">Või vali teema, et harjutada ainult seda.</span></div>
        </div>
        <div class="homefig" aria-hidden="true">${heroFig(kt)}</div>
      </header>
      <div id="homeContents"></div>
      <section class="howto">
        ${kt === 3 ? `<h2>Kuidas harjutada</h2>
        <ul>
          <li><b>Vihje</b> näitab, mis osad peavad vastuses olema, ja avab edasi tuletuskäiku ühe sammu kaupa.</li>
          <li>Tuletustega küsimustes saad segamini sammud ise õigesse järjekorda panna.</li>
          <li>Lõpus hinda ennast. Küsimused, mida ei teadnud, tulevad ringiga tagasi, filtriga „Vaja korrata“ saad vaadata ainult neid ja osaliselt teatud küsimusi.</li>
          <li>Vastused ja sinu kirjutatud tekst jäävad selle brauseri mällu.</li>
        </ul>` : `<h2>Vastuse kirjutamine</h2>
        <ul>
          <li>Arvu võid kirjutada komaga või punktiga, astmega kujul <code>4,2e5</code> või <code>4,2*10^5</code>. Võid ka arvutuse sisse kirjutada, nt <code>2*9,8*3</code>.</li>
          <li>Vastust aktsepteeritakse umbes 3% täpsusega, seega ümardamine ja g = 9,8 või 9,81 ei lähe arvesse.</li>
          <li>Tulemused jäävad selle brauseri mällu.</li>
        </ul>`}
      </section>
      ${kt === 2 && window.HOMEVIZ ? `<section class="homeviz"><h2>Visuaalsed selgitused</h2><div class="homevizgrid">${window.HOMEVIZ}</div></section>` : ''}
    </div>`;
    placeContents(true);
    $('#btnStart').addEventListener('click', start);
    renderStart();
    renderStats();
    if (window.Viz) Viz.mount(main);
    renderList();
    window.scrollTo({ top: 0 });
  }
  function start() { rebuildQueue(); const id = nextId() || queue[0]; if (id) openProblem(id); else renderHome(); }
  function renderStart() {
    const n = filtered().length, b = $('#btnStart');
    b.textContent = `Alusta (${n} ${isExam() ? 'küsimust' : 'ülesannet'})`;
    b.disabled = !n;
  }

  /* Avalehe joonis: KT1 horisondi suhtes nurga all visatud keha kiirusvektoritega, KT2 dipooli väljajooned,
     eksam kumerlääts (paralleelsed kiired koonduvad fookuses). */
  function heroFig(kt) {
    if (kt === 3) {
      let r = '<path class="ground" d="M10 150H410"/><path class="lens" d="M170 30Q206 150 170 270Q134 150 170 30Z"/>';
      [-84, -56, -28, 0, 28, 56, 84].forEach(d => { r += `<path class="vec" d="M10 ${150 + d}H170L330 150L410 ${(150 - d / 2).toFixed(0)}"/>`; });
      return `<svg viewBox="0 0 420 300">${r}<circle cx="330" cy="150" r="5"/></svg>`;
    }
    if (kt === 2) {
      // arvutame suuremal väljal, et jooned sulguksid, ja näitame keskosa
      const ch = [{ x: 630, y: 500, q: 1 }, { x: 770, y: 500, q: -1 }];
      return Viz.fieldSvg(ch, 1400, 1000, '', 18).replace('0 0 1400 1000', '490 330 420 340').replace('max-width:1400px', '');
    }
    const X = t => 30 + 90 * t, Y = t => 270 - 250 * t + 62.5 * t * t;
    let s = `<path class="ground" d="M10 270H410"/><path class="path" d="M`;
    for (let t = 0; t <= 4.001; t += 0.1) s += (t ? 'L' : '') + X(t).toFixed(1) + ' ' + Y(t).toFixed(1);
    s += '"/>';
    for (let t = 0; t < 4; t += 0.8) {
      const x = X(t), y = Y(t), vx = 34, vy = (-250 + 125 * t) * 34 / 90, L = Math.hypot(vx, vy), ux = vx / L, uy = vy / L;
      const x2 = x + vx, y2 = y + vy;
      s += `<path class="vec" d="M${x} ${y}L${(x2 - 8 * ux).toFixed(1)} ${(y2 - 8 * uy).toFixed(1)}"/>` +
        `<path class="tip" d="M${x2.toFixed(1)} ${y2.toFixed(1)}l${(-12 * ux + 5 * uy).toFixed(1)} ${(-12 * uy - 5 * ux).toFixed(1)}l${(-10 * uy).toFixed(1)} ${(10 * ux).toFixed(1)}z"/>` +
        `<circle cx="${x}" cy="${y}" r="5"/>`;
    }
    return `<svg viewBox="0 0 420 300">${s}</svg>`;
  }

  /* ---------- Ülesanne ---------- */
  const SITE = document.title;
  let view = null; // {p, solArmed, anyTry}

  // Aadress näitab avatud ülesannet, nii töötavad tagasi-nupp ja lingid.
  function setHash(id) {
    if (decodeURIComponent(location.hash.slice(1)) === id) return;
    history.pushState(null, '', '#' + encodeURIComponent(id));
  }

  function openProblem(id) {
    const p = byId[id];
    if (!p) return;
    if (p.kt !== filters.kt) { filters.kt = p.kt; save(FILTER_KEY, filters); renderFilters(); renderStats(); }
    currentId = id;
    placeContents(false);
    $('#pick').open = false;
    if (!opened.has(p.b)) opened = new Set([p.b]);
    if (!queue.includes(id)) rebuildQueue();
    setHash(id);
    if (p.kt === 3) { openExam(p); return; }
    view = { p, solArmed: false, anyTry: false };
    const main = $('#main');
    const s = progress[id];
    const title = p.head || 'Ülesanne ' + p.id;
    document.title = title + ' · ' + SITE;
    const meta = [BLOCKS[p.b], KINDS[p.k], p.kt === 2 && p.src ? 'kogu ' + p.src : ''].filter(Boolean).join(' · ');
    const side = (p.fig ? `<div class="pfig">${p.fig}</div>` : '') +
      (p.viz ? `<details class="pviz" ${window.innerWidth > 640 ? 'open' : ''}><summary>Visuaalne selgitus</summary>${p.viz}</details>` : '') +
      (p.note ? `<div class="note">${md(p.note)}</div>` : '') +
      (p.formulas ? `<details class="given pform"><summary>Kasutatavad valemid</summary><div>${md(p.formulas)}</div></details>` : '') +
      (p.given ? `<details class="given"><summary>Andmed ja mida leida</summary><div>${md(p.given)}</div></details>` : '');
    main.innerHTML = `<article class="problem">
      <header class="wrap phead">
        <div>
          <p class="pmeta">${meta}${s && s.done ? `<span class="badge">${icon('check')}lahendatud${s.mistakes ? '' : ' vigadeta'}</span>` : ''}</p>
          <h1 class="pnum">${title}</h1>
          <div class="ptext">${md(p.text)}</div>
        </div>
      </header>
      <div class="stepbar"><div class="wrap">
        <ol class="segs${p.steps.length > 4 ? ' many' : ''}" id="segs" aria-label="Sammud">${p.steps.map((x, i) => `<li><span class="sr">Samm </span>${i + 1}</li>`).join('')}</ol>
        <span class="sbtitle" aria-hidden="true">${title}</span></div></div>
      <div class="wrap work${side ? '' : ' single'}">
        ${side ? `<aside class="pside" aria-label="Joonis ja andmed">${side}</aside>` : ''}
        <div class="pmain">
          <div class="steps" id="steps"></div>
          <div class="pactions">
            <button type="button" class="btn ghost" id="btnSol">Näita täielikku lahendust</button>
            <button type="button" class="btn ghost" id="btnRetry">Proovi uuesti</button>
            <button type="button" class="btn" id="btnNext">Järgmine ülesanne →</button>
          </div>
          <div class="solution" id="solution" hidden></div>
        </div>
      </div>
    </article>`;
    $('#btnNext').addEventListener('click', () => { const n = nextId(); if (n) openProblem(n); });
    $('#btnRetry').addEventListener('click', () => openProblem(id));
    $('#btnSol').addEventListener('click', onSolution);
    renderStep(0);
    if (window.Viz) Viz.mount(main);
    renderList();
    afterOpen();
    // kui pealkiri on ekraanilt välja keritud, näitab ülesande nime sammuriba
    const bar = main.querySelector('.stepbar');
    new IntersectionObserver(es => bar.classList.toggle('stuck', !es[0].isIntersecting), { rootMargin: '-60px 0px 0px' }).observe(main.querySelector('.pnum'));
  }
  function afterOpen() {
    showCurrentInList();
    window.scrollTo({ top: 0 });
    $('#main').focus({ preventScroll: true });
  }

  /* ---------- Eksamiküsimus ---------- */
  function partHtml([t, body]) {
    const inner = Array.isArray(body)
      ? '<ol class="exder">' + body.map(x => `<li><div>${md(x)}</div></li>`).join('') + '</ol>'
      : md(body);
    return `<section class="expart"><h3>${md(t)}</h3><div>${inner}</div></section>`;
  }

  function openExam(p) {
    const main = $('#main');
    const s = progress[p.uid];
    const ders = p.parts.filter(x => Array.isArray(x[1]) && x[1].length > 2);
    const badge = !s || !s.grade ? '' : `<span class="badge">${{ ok: 'viimati teadsid', part: 'viimati osaliselt', no: 'viimati ei teadnud' }[s.grade]}</span>`;
    view = { p };
    document.title = 'Küsimus ' + p.id + ' · ' + SITE;
    main.innerHTML = `<article class="problem exam">
      <header class="wrap phead">
        <div>
          <p class="pmeta">${BLOCKS[p.b]}${badge}</p>
          <h1 class="pnum">Küsimus ${p.id}</h1>
          <div class="ptext">${md(p.text)}</div>
        </div>
      </header>
      <div class="wrap work single"><div class="pmain">
        <label class="exlab" for="exNote">Sinu vastus (või kirjuta paberile)</label>
        <textarea class="exnote" id="exNote" rows="5" placeholder="Definitsioonid, valemid, mida joonisel näidata…"></textarea>
        <div class="shint" id="exHint" aria-live="polite" hidden></div>
        <div id="exOrder"></div>
        <div class="sbtns" id="exBtns">
          <button type="button" class="btn primary" id="exShow">Näita vastust</button>
          ${p.miss === 'full' ? '' : '<button type="button" class="btn ghost" id="exHintBtn">Vihje</button>'}
          ${ders.length ? '<button type="button" class="btn ghost" id="exOrdBtn">Järjesta tuletuskäik</button>' : ''}
          <button type="button" class="btn ghost" id="exSkip">Jäta vahele →</button>
        </div>
        <div class="solution" id="exAns" hidden></div>
      </div></div>
    </article>`;
    const note = $('#exNote');
    note.value = notes[p.id] || '';
    note.addEventListener('input', () => {
      if (note.value.trim()) notes[p.id] = note.value; else delete notes[p.id];
      save(NOTE_KEY, notes);
    });
    const go = () => { const n = nextId(); if (n) openProblem(n); };
    $('#exSkip').addEventListener('click', go);

    // Vihje: esmalt vastuse osad, siis tuletuskäik sammhaaval
    const hb = $('#exHintBtn');
    if (hb) {
      const queueH = [];
      ders.forEach(([t, st]) => st.slice(0, -1).forEach((x, i) => queueH.push(`<p><b>${md(t)}, ${i + 1}. samm.</b> ${md(x)}</p>`)));
      let opened = false;
      hb.addEventListener('click', () => {
        const box = $('#exHint');
        if (!opened) {
          opened = true;
          box.hidden = false;
          box.innerHTML = '<b>Vastuses peab olema:</b> <ul>' + p.parts.map(x => `<li>${md(x[0])}</li>`).join('') + (p.fig ? '<li>joonis</li>' : '') + '</ul>';
        } else box.insertAdjacentHTML('beforeend', queueH.shift());
        if (queueH.length) hb.textContent = 'Vihje: järgmine samm'; else hb.disabled = true;
      });
    }

    const ob = $('#exOrdBtn');
    if (ob) ob.addEventListener('click', () => {
      ob.disabled = true;
      ders.forEach(([t, st]) => {
        const card = document.createElement('section');
        card.className = 'step';
        card.innerHTML = `<h2 class="sq">${md(t)}: pane sammud õigesse järjekorda</h2><div class="sbody"></div>
          <div class="sbtns"><button type="button" class="btn">Kontrolli</button></div><div class="sfb" aria-live="polite"></div>`;
        $('#exOrder').appendChild(card);
        const ctl = STEP.order.render(card.querySelector('.sbody'), { items: st });
        const cb = card.querySelector('.sbtns button'), fb = card.querySelector('.sfb');
        cb.addEventListener('click', () => {
          const r = ctl.check();
          feedback(fb, r.ok ? 'good' : 'bad', r.ok ? '<b>Õige!</b>' : r.msg);
          if (r.ok) { ctl.lock(); cb.disabled = true; card.classList.add('done'); }
        });
      });
    });

    $('#exShow').addEventListener('click', () => {
      $('#exBtns').hidden = true;
      $('#exHint').hidden = true;
      const a = $('#exAns');
      a.hidden = false;
      const missTxt = {
        full: 'Kursuse konspektides seda teemat ei ole, seepärast näidisvastust siin pole. Kirjuta vastus loengu järgi ülal olevasse kasti, see jääb brauseri mällu alles.',
        part: 'Konspektis on selle küsimuse kohta ainult osa vastusest.'
      }[p.miss];
      a.innerHTML = `<h2>Vastus</h2>${missTxt ? `<div class="note miss">${missTxt}</div>` : ''}
        ${p.parts.map(partHtml).join('')}
        ${p.fig ? `<div class="exfig">${p.fig}</div>` : ''}
        ${p.note ? `<div class="note">${md(p.note)}</div>` : ''}
        ${p.src ? `<div class="exsrc">Allikas: ${p.src}</div>` : ''}
        <div class="exgrade" role="group" aria-labelledby="exGradeLab"><b id="exGradeLab">Kuidas läks?</b>
          <button type="button" class="btn" data-g="no">Ei teadnud</button>
          <button type="button" class="btn" data-g="part">Osaliselt</button>
          <button type="button" class="btn" data-g="ok">Teadsin</button></div>`;
      a.querySelectorAll('[data-g]').forEach(b => b.addEventListener('click', () => {
        const g = b.dataset.g, r = pr(p.uid);
        r.grade = g;
        r.done = g !== 'no';
        r.mistakes = g === 'ok' ? 0 : 1;
        r.steps = { 0: { tries: 1, first: g === 'ok', revealed: false, done: true } };
        r.when = Date.now();
        persist();
        go();
      }));
      a.querySelectorAll('.exfig figure').forEach(f => { const c = f.querySelector('figcaption'); if (c) f.querySelector('svg').setAttribute('aria-label', c.textContent); });
      if (window.Viz) Viz.mount(a);
      a.scrollIntoView({ behavior: smooth(), block: 'start' });
    });
    renderList();
    afterOpen();
  }

  function feedback(fb, kind, html) {
    fb.className = 'sfb ' + kind;
    fb.innerHTML = (kind === 'good' ? icon('check') : kind === 'bad' ? icon('cross') : '') + `<div>${html}</div>`;
    if (window.Viz) Viz.mount(fb);
  }


  // Sammuriba: mis on tehtud ja kus praegu ollakse
  function markStep(i, done) {
    const li = $('#segs').children[i];
    if (!li) return;
    li.className = done ? 'done' : 'now';
    if (done) li.removeAttribute('aria-current'); else li.setAttribute('aria-current', 'step');
  }

  function onSolution() {
    const btn = $('#btnSol');
    if (!view.anyTry && !view.solArmed) {
      view.solArmed = true;
      btn.textContent = 'Sa pole veel proovinud. Vajuta uuesti, kui tahad ikka näha.';
      btn.classList.add('warn');
      return;
    }
    const sol = $('#solution');
    sol.hidden = false;
    sol.innerHTML = `<h2>Lahenduskäik</h2>${md(view.p.sol)}${view.p.ans ? `<div class="answer"><b>Vastus.</b> ${md(view.p.ans)}</div>` : ''}${view.p.after ? `<div class="note">${md(view.p.after)}</div>` : ''}${view.p.solviz && !view.solvizShown ? view.p.solviz : ''}`;
    view.solvizShown = true;
    if (window.Viz) Viz.mount(sol);
    btn.hidden = true;
    const s = pr(view.p.uid); s.sol = true; persist();
    sol.scrollIntoView({ behavior: smooth(), block: 'start' });
  }

  const smooth = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  const TYPE_LABEL = { mc: 'Vali', num: 'Arvuta', order: 'Järjesta', match: 'Sobita', forces: 'Joonis' };

  function renderStep(i) {
    const p = view.p;
    const steps = p.steps;
    const box = $('#steps');
    if (i >= steps.length) { finish(); return; }
    const st = steps[i];
    const card = document.createElement('section');
    card.className = 'step';
    card.setAttribute('aria-label', `Samm ${i + 1}/${steps.length}`);
    markStep(i, false);
    card.innerHTML = `<h2 class="shead"><span class="snum"><span class="sr">Samm </span>${i + 1}</span> <span class="stype">${TYPE_LABEL[st.type] || ''}</span></h2>
      <div class="sq">${md(st.q)}</div>
      <div class="sbody"></div>
      <div class="sbtns">
        <button type="button" class="btn primary" data-a="check">Kontrolli</button>
        ${st.hint ? '<button type="button" class="btn ghost" data-a="hint">Vihje</button>' : ''}
        <button type="button" class="btn ghost" data-a="reveal">Näita vastust</button>
      </div>
      <div class="shint" aria-live="polite" hidden></div>
      <div class="sfb" aria-live="polite"></div>`;
    box.appendChild(card);
    const body = card.querySelector('.sbody');
    const fb = card.querySelector('.sfb');
    const ctl = STEP[st.type].render(body, st);
    const local = { tries: 0, done: false };

    const say = (kind, html) => feedback(fb, kind, html);

    function complete(okFirst, revealed) {
      local.done = true;
      const s = pr(p.uid);
      const r = s.steps[i] = s.steps[i] || {};
      r.tries = local.tries;
      r.first = okFirst;
      r.revealed = revealed;
      r.done = true;
      if (!okFirst) s.mistakes = (s.mistakes || 0) + 1;
      persist();
      card.classList.add('done');
      markStep(i, true);
      card.querySelectorAll('.sbtns button').forEach(b => b.disabled = true);
      const rbtn = card.querySelector('[data-a="reveal"]');
      rbtn.textContent = 'Näita vastust'; rbtn.classList.remove('warn');
      const nb = document.createElement('button');
      nb.type = 'button';
      nb.className = 'btn primary nextstep';
      nb.textContent = i + 1 < steps.length ? 'Edasi →' : 'Lõpeta ülesanne';
      nb.addEventListener('click', () => { nb.remove(); renderStep(i + 1); });
      card.appendChild(nb);
      nb.focus({ preventScroll: true });
    }

    card.querySelector('[data-a="check"]').addEventListener('click', () => {
      if (local.done) return;
      const res = ctl.check();
      if (res.empty) { say('info', res.msg); return; }
      local.tries++;
      view.anyTry = true;
      if (res.ok) {
        say('good', `<b>${res.msg || 'Õige!'}</b>${st.ex ? '<div class="ex">' + md(st.ex) + '</div>' : ''}`);
        ctl.lock && ctl.lock();
        complete(local.tries === 1, false);
      } else {
        say('bad', `<b>Pole veel õige.</b> ${res.msg || ''}<div class="small muted">Proovi uuesti${st.hint ? ', vaata vihjet' : ''} või ava vastus.</div>`);
        const s = pr(p.uid);
        s.steps[i] = Object.assign(s.steps[i] || {}, { tries: local.tries, first: false });
        persist();
      }
    });
    const hb = card.querySelector('[data-a="hint"]');
    if (hb) hb.addEventListener('click', () => {
      const h = card.querySelector('.shint');
      h.hidden = false; h.innerHTML = `<b>Vihje.</b> ${md(st.hint)}`;
      hb.disabled = true;
    });
    card.querySelector('[data-a="reveal"]').addEventListener('click', e => {
      if (local.done) return;
      const rb = e.currentTarget;
      if (local.tries === 0 && !rb.dataset.armed) {
        rb.dataset.armed = '1';
        rb.textContent = 'Proovi enne ise! Vajuta uuesti, kui tahad vastust näha.';
        rb.classList.add('warn');
        return;
      }
      view.anyTry = true;
      ctl.reveal();
      say('info', `<b>Õige vastus:</b> ${ctl.answerText ? md(ctl.answerText()) : ''}${st.ex ? '<div class="ex">' + md(st.ex) + '</div>' : ''}`);
      complete(false, true);
    });
    if (i > 0) card.scrollIntoView({ behavior: smooth(), block: 'nearest' });
  }

  function finish() {
    const p = view.p;
    const s = pr(p.uid);
    s.done = true;
    s.when = Date.now();
    persist();
    const steps = p.steps.length;
    const first = Object.values(s.steps).filter(x => x.first).length;
    const box = $('#steps');
    const d = document.createElement('div');
    d.className = 'finish';
    d.innerHTML = `<b>Ülesanne tehtud.</b> Esimesel katsel õigesti ${first}/${steps} sammu.
      ${p.ans ? `<div class="answer">${md(p.ans)}</div>` : ''}${p.after ? `<div class="note">${md(p.after)}</div>` : ''}${p.solviz && !view.solvizShown ? p.solviz : ''}`;
    view.solvizShown = true;
    box.appendChild(d);
    if (window.Viz) Viz.mount(d);
    d.scrollIntoView({ behavior: smooth(), block: 'nearest' });
    $('#btnNext').classList.add('primary');
    $('#btnNext').focus({ preventScroll: true });
  }

  /* ---------- Sammu tüübid ---------- */
  const STEP = {};

  STEP.mc = {
    render(body, st) {
      const multi = st.options.filter(o => o.correct).length > 1 || st.multi;
      const order = st.keep ? st.options.map((o, i) => i) : shuffle(st.options.map((o, i) => i));
      const wrap = document.createElement('div');
      wrap.className = 'opts';
      wrap.setAttribute('role', 'group');
      const chosen = new Set();
      const btns = [];
      if (multi) {
        const n = document.createElement('div');
        n.className = 'small muted';
        n.textContent = 'Õigeid vastuseid võib olla mitu.';
        body.appendChild(n);
      }
      order.forEach(oi => {
        const o = st.options[oi];
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'opt' + (multi ? ' multi' : '');
        b.dataset.oi = oi;
        b.setAttribute('aria-pressed', 'false');
        b.innerHTML = `<span class="mark" aria-hidden="true"></span><span class="otext">${md(o.t, true)}</span>`;
        if (o.t.includes('$')) b.setAttribute('aria-label', plain(o.t));
        b.addEventListener('click', () => {
          if (b.disabled) return;
          if (multi) { chosen.has(oi) ? chosen.delete(oi) : chosen.add(oi); }
          else { chosen.clear(); chosen.add(oi); }
          btns.forEach(([bb, ii]) => { bb.classList.toggle('sel', chosen.has(ii)); bb.classList.remove('good', 'bad'); bb.setAttribute('aria-pressed', chosen.has(ii)); });
        });
        btns.push([b, oi]);
        wrap.appendChild(b);
      });
      body.appendChild(wrap);
      return {
        check() {
          if (!chosen.size) return { empty: true, msg: 'Vali vastus.' };
          const correct = new Set(st.options.map((o, i) => o.correct ? i : -1).filter(i => i >= 0));
          let ok = chosen.size === correct.size && [...chosen].every(i => correct.has(i));
          const whys = [];
          btns.forEach(([b, i]) => {
            if (chosen.has(i)) {
              b.classList.add(st.options[i].correct ? 'good' : 'bad');
              if (!st.options[i].correct && st.options[i].why) whys.push(md(st.options[i].why));
            }
          });
          let msg = whys.join('<br>');
          if (!ok && multi && !whys.length) msg = 'Mõni õige variant on veel valimata.';
          return { ok, msg: ok ? '' : msg };
        },
        reveal() {
          btns.forEach(([b, i]) => { b.disabled = true; b.classList.remove('bad', 'sel'); if (st.options[i].correct) b.classList.add('good'); });
        },
        lock() { btns.forEach(([b]) => b.disabled = true); },
        answerText() { return st.options.filter(o => o.correct).map(o => o.t).join('; '); }
      };
    }
  };

  STEP.num = {
    render(body, st) {
      const row = document.createElement('div');
      row.className = 'numrow';
      const lab = st.label ? `<span class="nlabel">${renderTex(st.label, false)} =</span>` : '';
      row.innerHTML = `${lab}<input type="text" inputmode="decimal" autocomplete="off" spellcheck="false" placeholder="vastus" aria-label="Vastus" class="ninput">`;
      const input = row.querySelector('input');
      const units = st.units || unitOptions(st.u);
      let sel = null;
      if (units.length > 1) {
        sel = document.createElement('select');
        sel.className = 'nunit';
        sel.setAttribute('aria-label', 'Ühik');
        const must = st.final;
        sel.innerHTML = (must ? '<option value="">ühik…</option>' : '') +
          units.map(([n, f]) => `<option value="${f}" ${!must && n === st.u ? 'selected' : ''}>${n}</option>`).join('');
        row.appendChild(sel);
      } else if (units.length === 1) {
        const sp = document.createElement('span');
        sp.className = 'nunit-fixed';
        sp.textContent = units[0][0];
        row.appendChild(sp);
      }
      body.appendChild(row);
      input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); body.parentElement.querySelector('[data-a="check"]').click(); } });
      const tol = st.tol != null ? st.tol : 0.03;
      function close(x, y) {
        if (st.abs != null) return Math.abs(x - y) <= st.abs;
        if (y === 0) return Math.abs(x) < 1e-9;
        return Math.abs(x - y) / Math.abs(y) <= tol;
      }
      return {
        check() {
          const v = parseNumber(input.value);
          if (isNaN(v)) return { empty: true, msg: 'Ei saanud arvust aru. Kirjuta näiteks <code>4,2</code>, <code>4,2e5</code> või <code>4,2*10^5</code>.' };
          if (sel && sel.value === '') return { empty: true, msg: 'Vali ka ühik.' };
          const f = sel ? parseFloat(sel.value) : 1;
          const val = v * f;
          const a = st.a;
          if (close(val, a)) {
            input.classList.add('good');
            return { ok: true, msg: 'Õige!' };
          }
          input.classList.remove('good'); input.classList.add('bad');
          // levinud vead
          if (st.alts) {
            for (const alt of st.alts) if (close(val, alt.a)) return { ok: false, msg: md(alt.msg) };
          }
          if (a !== 0 && close(-val, a)) return { ok: false, msg: 'Arv on õige, aga märk on vale. Mõtle, mis suund on positiivne.' };
          if (sel) {
            for (const [n, ff] of units) {
              if (ff !== f && close(v * ff, a)) return { ok: false, msg: `Arv ise sobib, aga ühik on vale. Kontrolli ühikut (kas mitte ${n}?).` };
            }
          }
          if (a !== 0 && val !== 0) {
            const r = Math.log10(Math.abs(val / a));
            const k = Math.round(r);
            if (k !== 0 && Math.abs(r - k) < 0.02) return { ok: false, msg: `Suurusjärk on vale (${Math.pow(10, Math.abs(k))} korda ${k > 0 ? 'liiga suur' : 'liiga väike'}). Kontrolli ühikute teisendamist SI-süsteemi.` };
            const rel = Math.abs(val - a) / Math.abs(a);
            if (rel < 0.12) return { ok: false, msg: 'Päris lähedal. Kontrolli ümardamist või vahetulemusi (ära ümarda vahepeal liiga palju).' };
          }
          return { ok: false, msg: '' };
        },
        reveal() {
          input.value = fmt(st.a, 3);
          input.disabled = true;
          if (sel) { const opt = [...sel.options].find(o => o.textContent === st.u); if (opt) sel.value = opt.value; sel.disabled = true; }
        },
        lock() { input.disabled = true; if (sel) sel.disabled = true; },
        answerText() { return (st.label ? renderTex(st.label, false) + ' = ' : '') + fmt(st.a, 3) + (st.u ? ' ' + st.u : ''); }
      };
    }
  };

  STEP.order = {
    render(body, st) {
      let cur = shuffle(st.items.map((t, i) => i));
      if (cur.every((v, i) => v === i) && cur.length > 1) cur.reverse();
      const ul = document.createElement('ol');
      ul.className = 'olist';
      body.appendChild(ul);
      let locked = false;
      function draw(marks) {
        ul.innerHTML = '';
        cur.forEach((ii, pos) => {
          const li = document.createElement('li');
          li.className = 'oitem' + (marks ? (marks[pos] ? ' good' : ' bad') : '');
          li.dataset.ii = ii;
          li.innerHTML = `<span class="otext">${md(st.items[ii], true)}</span>
            <span class="obtns"><button type="button" class="iconbtn" ${pos === 0 || locked ? 'disabled' : ''} aria-label="Üles">${icon('up')}</button>
            <button type="button" class="iconbtn" ${pos === cur.length - 1 || locked ? 'disabled' : ''} aria-label="Alla">${icon('down')}</button></span>`;
          const [up, dn] = li.querySelectorAll('button');
          up.addEventListener('click', () => move(pos, pos - 1));
          dn.addEventListener('click', () => move(pos, pos + 1));
          ul.appendChild(li);
        });
      }
      function move(from, to) {
        [cur[from], cur[to]] = [cur[to], cur[from]];
        draw();
        // fookus liigub koos reaga
        const bs = ul.children[to].querySelectorAll('button');
        (bs[to < from ? 0 : 1].disabled ? bs[to < from ? 1 : 0] : bs[to < from ? 0 : 1]).focus();
      }
      draw();
      return {
        check() {
          const marks = cur.map((v, i) => v === i);
          draw(marks);
          const nOk = marks.filter(Boolean).length;
          const ok = nOk === cur.length;
          return { ok, msg: ok ? '' : `Õigel kohal on ${nOk}/${cur.length}. Rohelised on paigas.` };
        },
        reveal() { cur = st.items.map((t, i) => i); locked = true; draw(cur.map(() => true)); },
        lock() { locked = true; draw(cur.map(() => true)); },
        answerText() { return 'järjekord on näidatud ülal.'; }
      };
    }
  };

  STEP.match = {
    render(body, st) {
      const rights = shuffle(st.pairs.map((p, i) => i));
      const tbl = document.createElement('div');
      tbl.className = 'mtable';
      const sels = [];
      st.pairs.forEach((pair, i) => {
        const row = document.createElement('div');
        row.className = 'mrow';
        row.innerHTML = `<span class="mleft">${md(pair[0])}</span>`;
        const sel = document.createElement('div');
        sel.className = 'mchoices';
        let val = null;
        const bs = rights.map(ri => {
          const b = document.createElement('button');
          b.type = 'button'; b.className = 'opt small'; b.dataset.ri = ri; b.setAttribute('aria-pressed', 'false');
          b.innerHTML = `<span class="mark" aria-hidden="true"></span><span class="otext">${md(st.pairs[ri][1], true)}</span>`;
          if (st.pairs[ri][1].includes('$')) b.setAttribute('aria-label', plain(st.pairs[ri][1]));
          b.addEventListener('click', () => { if (b.disabled) return; val = ri; bs.forEach(x => { x.classList.remove('sel', 'good', 'bad'); x.setAttribute('aria-pressed', x === b); }); b.classList.add('sel'); });
          sel.appendChild(b);
          return b;
        });
        row.appendChild(sel);
        tbl.appendChild(row);
        sels.push({ get: () => val, bs, ri: rights, set: v => { val = v; } });
      });
      body.appendChild(tbl);
      return {
        check() {
          if (sels.some(s => s.get() === null)) return { empty: true, msg: 'Tee valik igas reas.' };
          let ok = true, n = 0;
          sels.forEach((s, i) => {
            const good = s.get() === i;
            if (good) n++; else ok = false;
            s.bs.forEach((b, k) => { if (s.ri[k] === s.get()) b.classList.add(good ? 'good' : 'bad'); });
          });
          return { ok, msg: ok ? '' : `Õigesti ${n}/${sels.length}.` };
        },
        reveal() { sels.forEach((s, i) => { s.set(i); s.bs.forEach((b, k) => { b.disabled = true; b.classList.remove('sel', 'bad'); if (s.ri[k] === i) b.classList.add('good'); }); }); },
        lock() { sels.forEach(s => s.bs.forEach(b => b.disabled = true)); },
        answerText() { return 'õiged paarid on näidatud.'; }
      };
    }
  };

  STEP.forces = {
    render(body, st) {
      const host = document.createElement('div');
      body.appendChild(host);
      const fc = Forces.create(host, st.scene);
      return {
        check() {
          if (!fc.count()) return { empty: true, msg: 'Lisa joonisele vähemalt üks jõud.' };
          const r = fc.check();
          return { ok: r.ok, msg: md(r.msgs.join('<br>')) };
        },
        reveal() { fc.showAnswer(); },
        lock() { fc.lock(); },
        answerText() { return 'õiged nooled on joonisel.'; }
      };
    }
  };

  /* ---------- Valemite sahtel ---------- */
  function openDrawer(b) {
    const d = $('#drawer');
    const kb = ktBlocks();
    let cur = b || (view && currentId ? view.p.b : kb[0]);
    if (!kb.includes(cur)) cur = kb[0];
    $('#drawerTopic').innerHTML = kb.map(k => `<option value="${k}" ${k === cur ? 'selected' : ''}>${k}. ${BLOCKS[k]}</option>`).join('');
    const two = filters.kt === 2;
    const body = $('#drawerBody');
    body.innerHTML = md((window.FORMULAS || {})[cur] || '') + md((two ? window.SYMBOLS2 : window.SYMBOLS) || '') + md((two ? window.CONSTANTS2 : window.CONSTANTS) || '') + (two ? md(window.MATH2 || '') : '');
    // sahtlil on h2, alapealkirjad on järgmine tase
    body.innerHTML = body.innerHTML.replace(/<(\/?)h4>/g, '<$1h3>');
    if (!d.open) d.showModal();
    body.scrollTop = 0;
    if (window.Viz) Viz.mount(body);
  }

  function setSidebar(open) {
    document.body.classList.toggle('side-open', open);
    $('#btnList').setAttribute('aria-expanded', open);
    (open ? $('#btnCloseList') : $('#btnList')).focus({ preventScroll: true });
    if (open) showCurrentInList();
  }
  function closeSidebar() { if (document.body.classList.contains('side-open')) setSidebar(false); }

  /* ---------- Käivitus ---------- */
  function init() {
    renderFilters();
    rebuildQueue();
    renderStats();
    $('#fRandom').addEventListener('change', e => { filters.random = e.target.checked; onFilter(); });
    $('#btnFormulas').addEventListener('click', () => openDrawer());
    $('#btnCloseDrawer').addEventListener('click', () => $('#drawer').close());
    $('#drawer').addEventListener('click', e => { if (e.target.id === 'drawer') $('#drawer').close(); });
    $('#drawerTopic').addEventListener('change', e => openDrawer(+e.target.value));
    $('#btnList').addEventListener('click', () => setSidebar(true));
    $('#btnCloseList').addEventListener('click', closeSidebar);
    $('#scrim').addEventListener('click', closeSidebar);
    $('#btnAllBlocks').addEventListener('click', () => setBlocks(ktBlocks()));
    $('.brand').addEventListener('click', e => { e.preventDefault(); renderHome(); });
    const rb = $('#btnReset');
    rb.addEventListener('click', () => {
      if (rb.dataset.armed) { progress = {}; persist(); delete rb.dataset.armed; rb.textContent = 'Kustuta kõik tulemused'; renderHome(); }
      else { rb.dataset.armed = '1'; rb.textContent = 'Kindel? Vajuta uuesti, et kustutada.'; }
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSidebar(); });
    route();
  }

  // '#id' avab ülesande, tühi aadress avalehe
  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    if (byId[h]) { if (h !== currentId) openProblem(h); } else renderHome();
  }
  window.addEventListener('popstate', route);

  init();
})();
