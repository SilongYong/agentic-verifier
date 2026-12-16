// Interactive widgets for the project page. Data: static/js/cases.js (window.CASES), static/js/examples.js (window.EX).
(function () {
  const $ = (h) => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstChild; };
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const fig = (name, i) => 'static/img/' + name + '_' + String(i).padStart(2, '0') + '.jpg';
  const mark = (ok) => ok ? '<span class="ok">&#10003;</span>' : '<span class="bad">&#10007;</span>';
  // color each "✓ …" / "✗ …" segment of a note
  const note = (s) => esc(s).replace(/(\u2713[^\u2713\u2717]*)/g, '<span class="ok">$1</span>').replace(/(\u2717[^\u2713\u2717]*)/g, '<span class="bad">$1</span>');

  function checksTable(rows) {
    return '<table class="checks"><tr><th></th><th>Check</th><th>Tool</th><th>Value</th><th></th></tr>' + rows.map(([kind, desc, tool, val, st], i) =>
      `<tr class="${st === 'fail' ? 'failrow' : ''}" style="animation-delay:${i * 70}ms"><td><span class="tag ${kind === 'GATE' ? 'gate' : 'soft'}">${kind}</span></td>` +
      `<td>${esc(desc)}</td><td class="tool">${esc(tool)}</td><td class="num">${val == null ? '&ndash;' : Number(val).toFixed(2)}</td>` +
      `<td>${st === 'val' ? '' : mark(st === 'pass')}</td></tr>`).join('') + '</table>';
  }
  const verdict = (keep, txt) => `<span class="verdict ${keep ? 'keep' : 'discard'}">${txt}</span>`;

  // Verification widget: source/edited pair, then reveal VLM judge / ours / human on click.
  function verifier(root, cases, opts = {}) {
    let cur = 0;
    const tabs = cases.length > 1 ? `<div class="case-tabs">${cases.map((c, i) => `<button data-i="${i}">${i + 1}</button>`).join('')}
      <span class="case-nav"><button data-d="-1">&larr; prev</button><button data-d="1">next &rarr;</button></span></div>` : '';
    root.innerHTML = tabs + `<div class="vbody">
      <div class="instr"></div>
      <div class="viewmode"><button class="vm on" data-v="side">Side by side</button><button class="vm" data-v="blink">Blink</button>
        <span class="vm-hint">Blink flips source and edited in place, so small pixel shifts become visible.</span></div>
      <div class="pair"><figure><img class="isrc"><figcaption>Source</figcaption></figure><figure><img class="iedit"><figcaption>Edited</figcaption></figure></div>
      <div class="blink" hidden><div class="bstack" title="Click to pause"><img class="bsrc"><img class="bedit"></div>
        <div class="bctl"><span class="blabel">Source</span>
          <button class="bspd" data-ms="1000">slow</button><button class="bspd on" data-ms="500">fast</button><button class="bpause">pause</button></div></div>
      <div class="actions"><button class="act a-vlm">Ask the VLM judge</button><button class="act a-ours primary">Run our verifier</button>
        ${opts.human ? '<button class="act a-hum">Show human label</button>' : ''}</div>
      <div class="panels"><div class="panel p-vlm"></div><div class="panel p-ours"></div></div>
      <div class="p-hum"></div></div>`;
    const q = (s) => root.querySelector(s);
    const ph = (label) => `<div class="placeholder">${label}</div>`;
    let mode = 'side', ms = 500, timer = null, onEdit = false, paused = false;
    function flip(v) {
      onEdit = v === undefined ? !onEdit : v;
      q('.bstack').classList.toggle('showedit', onEdit); q('.blabel').textContent = onEdit ? 'Edited' : 'Source';
    }
    function run() {
      clearInterval(timer); timer = null;
      q('.bpause').textContent = paused ? 'play' : 'pause';
      if (mode === 'blink' && !paused) timer = setInterval(() => flip(), ms);
    }
    function setMode(m) {
      mode = m; root.querySelectorAll('.vm').forEach((b) => b.classList.toggle('on', b.dataset.v === m));
      q('.pair').hidden = m !== 'side'; q('.blink').hidden = m !== 'blink'; flip(false); run();
    }
    function show(i) {
      cur = (i + cases.length) % cases.length; const c = cases[cur];
      q('.bsrc').src = c.src; q('.bedit').src = c.edit; flip(false);
      root.querySelectorAll('.case-tabs [data-i]').forEach((b) => b.classList.toggle('on', +b.dataset.i === cur));
      q('.instr').innerHTML = `&ldquo;${esc(c.instr)}&rdquo;` + (c.dataset ? ` <span class="ds">${esc(c.dataset)}</span>` : '');
      q('.isrc').src = c.src; q('.iedit').src = c.edit;
      q('.p-vlm').innerHTML = ph('Click <b>Ask the VLM judge</b> to see a single score from the VLM.');
      q('.p-ours').innerHTML = ph('Click <b>Run our verifier</b> to see the task-specific checks.');
      q('.p-hum').innerHTML = '';
    }
    function vlm() {
      const c = cases[cur], v = c.vlm;
      q('.p-vlm').innerHTML = `<div class="ph-title">Direct VLM judge</div>
        <div class="score">${v.text || v.score + '<small>/10</small>'} ${verdict(v.keep, v.keep ? 'KEEP' : 'DISCARD')}</div>
        <blockquote>${esc(v.why)}</blockquote>`;
    }
    function ours() {
      const c = cases[cur], o = c.ours;
      q('.p-ours').innerHTML = `<div class="ph-title">Our agentic verifier</div>${checksTable(o.checks)}
        <div class="score">${Number(o.score).toFixed(2)} <small>gated score</small> ${verdict(o.keep, o.keep ? 'KEEP' : 'DISCARD')}</div>
        <div class="summary">${esc(o.summary)}</div>`;
    }
    function hum() {
      const c = cases[cur], h = c.human;
      q('.p-hum').innerHTML = `<b>Human annotator:</b> ${verdict(h.good, h.good ? 'acceptable' : 'unacceptable')}${h.why ? ' &middot; ' + esc(h.why) : ''}
        &nbsp;&nbsp; VLM judge ${mark(c.vlm.keep === h.good)} &nbsp; Ours ${mark(c.ours.keep === h.good)}`;
    }
    root.addEventListener('click', (e) => {
      if (e.target.closest('.bstack')) { paused = !paused; run(); return; }
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.v) setMode(b.dataset.v);
      else if (b.dataset.ms) { ms = +b.dataset.ms; root.querySelectorAll('.bspd').forEach((x) => x.classList.toggle('on', x === b)); paused = false; run(); }
      else if (b.classList.contains('bpause')) { paused = !paused; run(); }
      else if (b.dataset.i) show(+b.dataset.i); else if (b.dataset.d) show(cur + +b.dataset.d);
      else if (b.classList.contains('a-vlm')) vlm(); else if (b.classList.contains('a-ours')) ours(); else if (b.classList.contains('a-hum')) hum();
    });
    show(0);
  }


  // Side-by-side / Blink switch for static galleries: in blink mode every .bw flips between its edited image and the source overlay.
  function blinkBar(root) {
    const bar = $(`<div class="viewmode"><button class="vm on" data-v="side">Side by side</button><button class="vm" data-v="blink">Blink</button>
      <button class="vm bspd" data-ms="1000">slow</button><button class="vm bspd on" data-ms="500">fast</button><span class="gblabel"></span>
      <span class="vm-hint">Blink flips each edited image with its source in place, so small pixel shifts become visible.</span></div>`);
    root.prepend(bar);
    let timer = null, ms = 500, onSrc = false;
    const lab = bar.querySelector('.gblabel');
    const set = (v) => { onSrc = v; root.classList.toggle('showsrc', v); lab.textContent = root.classList.contains('blinkon') ? (v ? 'Source' : 'Edited') : ''; };
    const run = () => { clearInterval(timer); timer = null; if (root.classList.contains('blinkon')) timer = setInterval(() => set(!onSrc), ms); };
    bar.querySelectorAll('.bspd').forEach((b) => b.hidden = true);
    bar.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return; e.stopPropagation();
      if (b.dataset.v) {
        bar.querySelectorAll('[data-v]').forEach((x) => x.classList.toggle('on', x === b));
        root.classList.toggle('blinkon', b.dataset.v === 'blink'); bar.querySelectorAll('.bspd').forEach((x) => x.hidden = b.dataset.v !== 'blink');
      } else if (b.dataset.ms) { ms = +b.dataset.ms; bar.querySelectorAll('.bspd').forEach((x) => x.classList.toggle('on', x === b)); }
      set(false); run();
    });
  }
  const bw = (edit, src) => `<div class="bw"><img src="${edit}" loading="lazy"><img class="bov" src="${src}" loading="lazy"></div>`;

  // Static image rows with tabs to switch examples (no animation).
  function rowGallery(root, cols, rows, render) {
    let cur = 0;
    root.innerHTML = `<div class="case-tabs">${rows.map((r, i) => `<button data-i="${i}">${i + 1}</button>`).join('')}
      <span class="case-nav"><button data-d="-1">&larr; prev</button><button data-d="1">next &rarr;</button></span></div><div class="grow"></div>`;
    function show(i) {
      cur = (i + rows.length) % rows.length;
      root.querySelectorAll('[data-i]').forEach((b) => b.classList.toggle('on', +b.dataset.i === cur));
      root.querySelector('.grow').innerHTML = render(rows[cur], cur);
    }
    root.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.i) show(+b.dataset.i); else if (b.dataset.d) show(cur + +b.dataset.d); });
    show(0);
  }
  const cell = (src, head, badge, ok, txt, sel, orig) => `<div class="gcell${sel ? ' sel' : ''}${orig ? '' : ' gsrc'}"><div class="ghead">${head}</div>${orig ? bw(src, orig) : `<img src="${src}" loading="lazy">`}` +
    (badge ? `<div><span class="badge ${ok ? 'pass' : 'fail'}">${esc(badge)}</span></div><div class="gnote ${ok ? 'ok' : 'bad'}">${note(txt)}</div>` : '') + '</div>';

  document.addEventListener('DOMContentLoaded', () => {
    const EX = window.EX, T = EX.TEASER;
    const tv = document.getElementById('teaser-demo');
    if (tv) verifier(tv, [{
      src: T.src, edit: T.edit, instr: T.instr,
      vlm: { text: '0.82', keep: true, why: 'One overall score with no explicit checks: the edit passes.' },
      ours: { score: 0.21, keep: false, summary: 'Failed checks: vase still visible in the mirror (GATE), and the change is not local.',
        checks: T.checks.map(([k, d, tool, v, bad]) => [k, d, tool, v, bad ? 'fail' : 'pass']) },
    }]);
    const rd = document.getElementById('results-demo');
    if (rd) verifier(rd, window.CASES, { human: true });

    const fd = document.getElementById('filter-grid');
    if (fd) {
      const pair = (kind, [i, v, n, instr]) => `<div class="fpair"><div class="finstr">&ldquo;${esc(instr)}&rdquo;</div><div class="fimgs">` +
        `<img src="${fig(kind, 2 * i)}" loading="lazy">${bw(fig(kind, 2 * i + 1), fig(kind, 2 * i))}</div>` +
        `<div><span class="badge ${kind.endsWith('keep') ? 'pass' : 'fail'}">${esc(v)}</span> <span class="gnote ${kind.endsWith('keep') ? 'ok' : 'bad'}">${esc(n)}</span></div></div>`;
      fd.innerHTML = '<div class="fhead bad">Discarded</div><div class="fgrid">' + [0, 3, 4, 11].map((i) => pair('figS_filter_discard', EX.DISCARD[i])).join('') + '</div>' +
        '<div class="fhead ok">Kept</div><div class="fgrid">' + [0, 4, 7, 11].map((i) => pair('figS_filter_keep', EX.KEEP[i])).join('') + '</div>';
      blinkBar(fd);
    }
    const bk = document.getElementById('bok-gallery');
    if (bk) rowGallery(bk, EX.BOK_COLS, EX.BOK, (r, ri) => `<div class="instr">&ldquo;${esc(r.instr)}&rdquo; <span class="ds">${esc(r.model)}</span></div><div class="grid" style="--n:6">` +
      EX.BOK_COLS.map(([h], c) => c === 0 ? cell(fig('figS_bok_examples', 6 * r.k), h) :
        cell(fig('figS_bok_examples', 6 * r.k + c), h, r.cells[c - 1][0], r.cells[c - 1][1], r.cells[c - 1][2], c === 1, fig('figS_bok_examples', 6 * r.k))).join('') + '</div>');
    if (bk) blinkBar(bk);
    const rl = document.getElementById('rl-gallery');
    if (rl) rowGallery(rl, EX.RL_COLS, EX.RL, (r, ri) => `<div class="instr">&ldquo;${esc(r.instr)}&rdquo;</div><div class="grid" style="--n:4">` +
      EX.RL_COLS.map(([h], c) => c === 0 ? cell(fig('figS_rl_examples', 4 * r.k), h) :
        cell(fig('figS_rl_examples', 4 * r.k + c), h, r.cells[c - 1][0], r.cells[c - 1][1], r.cells[c - 1][2], c === 3, fig('figS_rl_examples', 4 * r.k))).join('') + '</div>');
    if (rl) blinkBar(rl);
    const rs = document.getElementById('rsi-grid');
    if (rs) rs.innerHTML = `<div class="rsi"><div class="rsi-src"><img src="${fig('fig05_rsi', 0)}"><div class="instr">&ldquo;Remove the rabbit who is eating carrot.&rdquo;</div></div>
      <table class="rsitab"><tr><th>Feedback</th><th>Round 0</th><th>Intermediate</th><th>Round 15</th></tr>` +
      EX.RSI_METHODS.map(([m, cs], i) => `<tr class="${m === 'Ours' ? 'ours' : ''}"><td class="m">${esc(m)}</td>` + cs.map(([s, ok, n], j) =>
        `<td><img src="${fig('fig05_rsi', 1 + 3 * i + j)}" loading="lazy"><div><span class="badge ${ok ? 'pass' : (/borderline/.test(s) ? 'neu' : 'fail')}">${esc(s)}</span></div><div class="gnote">${note(n)}</div></td>`).join('') + '</tr>').join('') +
      '</table></div>';
  });
})();
