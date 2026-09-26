/* Music Trainer — application shell: router, sidebar, lesson renderer, workshop, reference, labs. */
(function () {
  'use strict';

  var MT = window.MT;
  var esc = MT.escapeHtml;
  var content, sidebar, crumbsEl, scrim;
  var pending = [];      /* players waiting to be mounted after HTML insertion */
  var mounted = {};      /* id -> ScorePlayer */
  var uid = 0;

  /* ---------------- progress (localStorage) ---------------- */
  function getDone() { try { return JSON.parse(localStorage.getItem('mt.done') || '[]'); } catch (e) { return []; } }
  function setDone(arr) { try { localStorage.setItem('mt.done', JSON.stringify(arr)); } catch (e) { /* private mode */ } }
  function isDone(id) { return getDone().indexOf(id) >= 0; }
  function toggleDone(id) { var d = getDone(); var i = d.indexOf(id); if (i >= 0) d.splice(i, 1); else d.push(id); setDone(d); }

  /* ---------------- theme ---------------- */
  function applyTheme() {
    var t = '';
    try { t = localStorage.getItem('mt.theme') || ''; } catch (e) { /* ignore */ }
    if (t) document.documentElement.setAttribute('data-theme', t);
    else document.documentElement.removeAttribute('data-theme');
  }
  function cycleTheme() {
    var t = '';
    try { t = localStorage.getItem('mt.theme') || ''; } catch (e) { /* ignore */ }
    var dark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    var current = t || (dark ? 'dark' : 'light');
    var next = current === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('mt.theme', next); } catch (e) { /* ignore */ }
    applyTheme();
  }

  /* ---------------- sidebar ---------------- */
  function buildSidebar() {
    var html = '<a class="brand" href="#/"><span class="logo">♪</span><span><span class="name">Music Trainer</span><br><span class="tag">Theory &amp; composition through the masters</span></span></a>';
    html += '<nav class="nav" aria-label="Lessons">';
    MT.modules.forEach(function (m, mi) {
      html += '<div class="nav-mod"><span class="eyebrow">' + esc(m.title) + '</span>';
      m.lessons.forEach(function (l, li) {
        html += '<a href="#/lesson/' + esc(l.id) + '" data-id="' + esc(l.id) + '" class="' + (isDone(l.id) ? 'done' : '') + '">' +
          '<span class="num">' + (mi + 1) + '.' + (li + 1) + '</span><span>' + esc(l.title) + '</span><span class="check" aria-label="completed">✓</span></a>';
      });
      html += '</div>';
    });
    html += '<div class="extra">' +
      '<a href="#/workshop" data-id="workshop"><span class="num">✎</span><span>Workshop — write your own</span><span></span></a>' +
      '<a href="#/reference" data-id="reference"><span class="num">☰</span><span>Quick reference</span><span></span></a>' +
      '</div></nav>';
    html += '<div class="progress-line"><span class="prog-text"></span><div class="bar"><i></i></div></div>';
    sidebar.innerHTML = html;
    updateProgress();
  }

  function updateProgress() {
    var all = MT.allLessons();
    var done = all.filter(function (l) { return isDone(l.id); }).length;
    var t = sidebar.querySelector('.prog-text');
    var bar = sidebar.querySelector('.progress-line .bar i');
    if (t) t.textContent = done + ' of ' + all.length + ' lessons completed';
    if (bar) bar.style.width = (all.length ? done / all.length * 100 : 0) + '%';
    sidebar.querySelectorAll('.nav a[data-id]').forEach(function (a) {
      a.classList.toggle('done', isDone(a.getAttribute('data-id')));
    });
  }

  function markActive(id) {
    sidebar.querySelectorAll('.nav a').forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('data-id') === id);
    });
    var active = sidebar.querySelector('.nav a.active');
    if (active && active.scrollIntoView) active.scrollIntoView({ block: 'nearest' });
  }

  function openNav(open) {
    sidebar.classList.toggle('open', open);
    scrim.classList.toggle('show', open);
  }

  /* ---------------- players ---------------- */
  function playerTag(opts, extraClass) {
    var id = 'player-' + (++uid);
    pending.push({ id: id, opts: opts });
    return '<div class="player ' + (extraClass || '') + '" id="' + id + '"></div>';
  }

  function mountPlayers() {
    pending.forEach(function (p) {
      var el = document.getElementById(p.id);
      if (el) mounted[p.id] = new MT.ScorePlayer(el, p.opts);
    });
    pending = [];
    MT.players = mounted; /* exposed for debugging in the console */
  }

  function teardown() {
    MT.ScorePlayer.destroyAll();
    mounted = {};
    pending = [];
  }

  function downloadMidi(abc, name) {
    try {
      var blob = MT.ScorePlayer.midiBlob(abc);
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = (name || 'excerpt').replace(/[^a-z0-9\-]+/gi, '-').toLowerCase() + '.mid';
      document.body.appendChild(a);
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
    } catch (e) {
      alert('Could not build the MIDI file: ' + (e.message || e));
    }
  }

  /* ---------------- lesson blocks ---------------- */
  function renderExcerpt(ex) {
    var pid = 'player-' + (uid + 1);
    var html = '<section class="excerpt" id="ex-' + esc(ex.id) + '">';
    html += '<header class="ex-head"><span class="eyebrow">Listening example</span><h3 class="ex-title">' + esc(ex.title) + '</h3>' +
      '<div class="ex-meta">' + esc(ex.composer) + '<span class="sep">·</span>' + ex.work + (ex.year ? '<span class="sep">·</span>' + esc(ex.year) : '') + '</div></header>';
    if (ex.why) html += '<div class="ex-why"><h4>Why this piece</h4>' + ex.why + '</div>';
    html += playerTag({ abc: ex.abc, pedal: ex.pedal, tempoScale: ex.tempoScale, staffwidth: ex.staffwidth });
    if (ex.note) html += '<p class="ex-note">' + ex.note + '</p>';
    if (ex.listen && ex.listen.length) {
      html += '<div class="listen"><h4>Listen for — click to jump there</h4><ol>';
      ex.listen.forEach(function (it) {
        html += '<li><button type="button" class="seek-btn" data-seek="' + it.bar + '" data-target="' + pid + '"><svg viewBox="0 0 24 24" class="ico"><path d="M7 4.5v15l13-7.5z"/></svg>Bar ' + it.bar + '</button><p><strong>' + esc(it.label) + '</strong>' + it.text + '</p></li>';
      });
      html += '</ol></div>';
    }
    if (ex.technique && ex.technique.length) {
      html += '<div class="technique"><h4>The technique on display</h4><ul>' + ex.technique.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul></div>';
    }
    html += '<div class="ex-actions">' +
      '<button type="button" class="btn small" data-midi="' + pid + '" data-name="' + esc(ex.id) + '"><svg viewBox="0 0 24 24" class="ico" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v3h16v-3"/></svg>Download MIDI</button>' +
      '<button type="button" class="btn small" data-workshop="' + pid + '">Open in workshop</button>' +
      '<details class="abc-src"><summary>Show ABC source</summary><pre>' + esc(ex.abc) + '</pre></details>' +
      '</div>';
    html += '</section>';
    return html;
  }

  function renderLab(b) {
    var id = 'lab-' + (++uid);
    pending.push({ id: id, lab: b });
    return '<div class="lab" id="' + id + '"><span class="eyebrow">' + esc(b.title || (b.kind === 'chord' ? 'Chord lab' : 'Interval lab')) + '</span>' +
      (b.html || '') + '<div class="lab-kb"></div><div class="lab-readout">' + (b.kind === 'chord' ? 'Click three or four keys to build a chord.' : 'Click two keys to hear and name the interval.') + '</div>' +
      '<div class="lab-actions"><button type="button" class="btn small" data-lab-play>Play together</button><button type="button" class="btn small" data-lab-clear>Clear</button></div></div>';
  }

  function renderBlock(b) {
    switch (b.type) {
      case 'text': return b.html;
      case 'figure':
        return '<figure class="fig">' + playerTag({ abc: b.abc, compact: true, pedal: b.pedal, staffwidth: b.staffwidth }) +
          (b.caption ? '<figcaption>' + b.caption + '</figcaption>' : '') + '</figure>';
      case 'excerpt': return renderExcerpt(b);
      case 'callout':
        return '<aside class="callout ' + esc(b.kind || 'tip') + '">' + (b.title ? '<h4>' + esc(b.title) + '</h4>' : '') + b.html + '</aside>';
      case 'toolkit':
        return '<div class="toolkit"><h3>Composer’s toolkit</h3><ol>' + b.items.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ol></div>';
      case 'exercise':
        return '<div class="exercise"><h3>✎ Try it yourself</h3>' + b.html + '</div>';
      case 'lab': return renderLab(b);
      default: return '';
    }
  }

  function renderLesson(lesson) {
    var all = MT.allLessons();
    var pos = all.indexOf(lesson);
    var prev = all[pos - 1], next = all[pos + 1];
    var pieces = lesson.blocks.filter(function (b) { return b.type === 'excerpt'; });
    var html = '<article class="lesson">';
    html += '<header class="lesson-head"><span class="eyebrow">' + esc(lesson.moduleTitle) + ' · Lesson ' + (lesson.moduleIndex + 1) + '.' + (lesson.index + 1) + '</span>';
    html += '<h1>' + esc(lesson.title) + '</h1>';
    if (lesson.subtitle) html += '<p class="lead">' + lesson.subtitle + '</p>';
    html += '<div class="meta">' + (lesson.minutes ? '<span class="pill">⏱ ' + lesson.minutes + ' min</span>' : '');
    pieces.forEach(function (p) { html += '<span class="pill gold">♪ ' + esc(p.composer.split(' ').pop()) + ' — ' + esc(p.title) + '</span>'; });
    html += '</div></header>';
    html += '<div class="lesson-body">' + lesson.blocks.map(renderBlock).join('\n') + '</div>';
    html += '<div class="complete-row"><button type="button" class="btn ' + (isDone(lesson.id) ? 'done' : '') + '" data-complete="' + esc(lesson.id) + '">' + (isDone(lesson.id) ? '✓ Completed — click to undo' : 'Mark lesson as complete') + '</button></div>';
    html += '<nav class="lesson-nav">' +
      (prev ? '<a class="btn" href="#/lesson/' + esc(prev.id) + '">← <span>' + esc(prev.title) + '</span></a>' : '<span></span>') +
      (next ? '<a class="btn primary" href="#/lesson/' + esc(next.id) + '"><span>Next: ' + esc(next.title) + '</span> →</a>' : '<a class="btn primary" href="#/workshop">Go to the workshop →</a>') +
      '</nav></article>';
    return html;
  }

  /* ---------------- home ---------------- */
  function renderHome() {
    var html = '<section class="hero"><span class="eyebrow">A listening course in music theory and composition</span>' +
      '<h1>Learn theory from the pieces that defined it.</h1>' +
      '<p class="lead">Every lesson pairs a concept with a short excerpt from a landmark work — Bach, Beethoven, Chopin, Satie, Joplin and more. Press play and watch the notation light up while the piano keyboard shows exactly which notes are sounding. Then use the same tools to write your own music.</p>' +
      '<div class="actions"><a class="btn primary" href="#/lesson/' + esc(MT.allLessons()[0].id) + '">Start with lesson 1</a><a class="btn" href="#/workshop">Open the workshop</a></div></section>';
    html += '<div class="feature-grid">' +
      '<div class="feature"><div class="glyph">𝄞</div><h3>Synchronized notation</h3><p>Engraved sheet music that follows the playback note by note, with a moving cursor.</p></div>' +
      '<div class="feature"><div class="glyph">♩</div><h3>Keyboard view</h3><p>A piano keyboard lights up the sounding pitches so harmony becomes visible.</p></div>' +
      '<div class="feature"><div class="glyph">◎</div><h3>Listen-for guides</h3><p>Every excerpt is annotated bar by bar: click a moment to jump straight to it.</p></div>' +
      '<div class="feature"><div class="glyph">✎</div><h3>Compose</h3><p>Write your own phrases in the workshop, hear them instantly, and export MIDI.</p></div>' +
      '</div>';
    MT.modules.forEach(function (m, mi) {
      html += '<h2 id="mod-' + mi + '">' + esc(m.title) + '</h2>';
      if (m.blurb) html += '<p class="muted" style="max-width:70ch">' + m.blurb + '</p>';
      html += '<div class="cards">';
      m.lessons.forEach(function (l, li) {
        var pieces = l.blocks.filter(function (b) { return b.type === 'excerpt'; }).map(function (b) { return esc(b.composer.split(' ').pop()) + ': ' + esc(b.title); }).join(' · ');
        html += '<a class="card" href="#/lesson/' + esc(l.id) + '">' + (isDone(l.id) ? '<span class="done-badge">✓ done</span>' : '') +
          '<span class="eyebrow">Lesson ' + (mi + 1) + '.' + (li + 1) + '</span><h3>' + esc(l.title) + '</h3><p>' + esc(l.summary || '') + '</p><span class="piece">' + pieces + '</span></a>';
      });
      html += '</div>';
    });
    html += '<h2>How to use this site</h2><ul style="max-width:70ch"><li>Work through the modules in order — each lesson builds on the last. Each takes 10–20 minutes with the listening.</li>' +
      '<li>Play every example more than once. Use the tempo slider to slow dense passages, and click any note in the score to jump to it.</li>' +
      '<li>Do the “Try it” exercise at the end of each lesson in the <a href="#/workshop">workshop</a>. Writing music is the only way theory sticks.</li>' +
      '<li>All excerpts are public-domain works, transcribed from published editions and playable offline. Each can be exported as a MIDI file.</li></ul>';
    return html;
  }

  /* ---------------- workshop ---------------- */
  var TEMPLATES = [
    { name: 'Eight bars in C major (melody + bass)', abc:
'X:1\nT:My first eight bars\nC:Your name\nM:4/4\nL:1/8\nQ:1/4=104\nK:C\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] "C"E2 G2 c2 G2 | "F"A2 F2 A2 c2 | "G"B2 G2 d2 B2 | "C"c4 z4 |\n[V:LH] C,4 G,,4 | F,,4 C,4 | G,,4 D,4 | C,8 |\n[V:RH] "C"e2 c2 G2 E2 | "Am"A2 c2 e2 c2 | "F"A2 F2 "G"G2 B2 | "C"c8 |]\n[V:LH] C,4 G,,4 | A,,4 E,4 | F,,4 G,,4 | C,8 |]\n' },
    { name: 'Pachelbel loop in D (write a melody over the ground bass)', abc:
'X:1\nT:Melody over a ground bass\nM:4/4\nL:1/4\nQ:1/4=60\nK:D\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] "D"z "A"z "Bm"z "F#m"z | "G"z "D"z "G"z "A"z |\n[V:LH] D, A,, B,, F,, | G,, D,, G,, A,, |\n[V:RH] "D"z "A"z "Bm"z "F#m"z | "G"z "D"z "G"z "A"z |]\n[V:LH] D, A,, B,, F,, | G,, D,, G,, A,, |]\n' },
    { name: 'Waltz in A minor (3/4)', abc:
'X:1\nT:Little waltz\nM:3/4\nL:1/4\nQ:1/4=140\nK:Am\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] "Am"E2 A | c2 B | "E7"^G2 B | e3 | "Am"c2 A | "Dm"F2 A | "E7"^G B d | "Am"A3 |]\n[V:LH] A,, [CE][CE] | A,, [CE][CE] | E,, [B,E][B,E] | E,, [^G,B,][^G,B,] | A,, [CE][CE] | D, [FA][FA] | E,, [^G,D][^G,D] | A,, [CE]2 |]\n' },
    { name: 'Four-chord loop (C – G – Am – F)', abc:
'X:1\nT:Four chords\nM:4/4\nL:1/8\nQ:1/4=96\nK:C\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] "C"z8 | "G"z8 | "Am"z8 | "F"z8 |\n[V:LH] C,2 [EG]2 C,2 [EG]2 | G,,2 [DG]2 G,,2 [DG]2 | A,,2 [CE]2 A,,2 [CE]2 | F,,2 [AC]2 F,,2 [AC]2 |\n[V:RH] "C"z8 | "G"z8 | "Am"z8 | "F"z8 |]\n[V:LH] C,2 [EG]2 C,2 [EG]2 | G,,2 [DG]2 G,,2 [DG]2 | A,,2 [CE]2 A,,2 [CE]2 | F,,2 [AC]2 F,,2 [AC]2 |]\n' },
    { name: 'Single melody line (blank)', abc: 'X:1\nT:Melody sketch\nM:4/4\nL:1/4\nQ:1/4=100\nK:G\nG A B c | d2 B2 | c B A G | A4 |]\n' }
  ];

  var wsPlayer = null;

  function renderWorkshop() {
    var html = '<header class="lesson-head"><span class="eyebrow">Workshop</span><h1>Write your own music</h1>' +
      '<p class="lead">Type music in ABC notation — a plain-text format for sheet music — and hear it engraved and played instantly. Start from a template, or open any lesson excerpt here and change it.</p></header>';
    html += '<div class="ws-grid">' +
      '<div class="ws-toolbar"><label>Template <select id="ws-template">' + TEMPLATES.map(function (t, i) { return '<option value="' + i + '">' + esc(t.name) + '</option>'; }).join('') + '</select></label>' +
      '<button type="button" class="btn primary" id="ws-render">Render &amp; play</button>' +
      '<button type="button" class="btn" id="ws-midi">Download MIDI</button>' +
      '<span class="muted" style="font-size:.85rem">Tip: <kbd>Ctrl</kbd>+<kbd>Enter</kbd> renders.</span></div>' +
      '<textarea class="ws-editor" id="ws-editor" spellcheck="false" aria-label="ABC notation editor"></textarea>' +
      '<div class="ws-msg" id="ws-msg"></div>' +
      '<div class="player" id="ws-player"></div></div>';
    html += '<h2>ABC in five minutes</h2><div class="cheat">' +
      '<div><strong>Notes and octaves</strong><code>C D E F G A B</code> is the octave starting at middle C. <code>c d e</code> is the octave above, <code>C, D,</code> the octave below, <code>c\' d\'</code> two above.</div>' +
      '<div><strong>Lengths</strong>Relative to <code>L:</code>. With <code>L:1/8</code>: <code>C</code> = eighth, <code>C2</code> = quarter, <code>C4</code> = half, <code>C/</code> = sixteenth, <code>C3</code> = dotted quarter. <code>z2</code> is a rest.</div>' +
      '<div><strong>Accidentals</strong><code>^F</code> = F♯, <code>_B</code> = B♭, <code>=B</code> = B♮. The key signature <code>K:D</code> supplies sharps and flats automatically. Minor keys: <code>K:Am</code>; modes: <code>K:Ddor</code>.</div>' +
      '<div><strong>Bars, ties, slurs</strong><code>|</code> bar line, <code>|]</code> final, <code>|:</code> <code>:|</code> repeats. <code>C-C</code> ties, <code>(C D E)</code> slurs, <code>[CEG]</code> is a chord played together.</div>' +
      '<div><strong>Header fields</strong><code>M:3/4</code> meter, <code>L:1/8</code> default note length, <code>Q:1/4=120</code> tempo, <code>K:G</code> key, <code>T:</code> title.</div>' +
      '<div><strong>Chords and voices</strong><code>"Am"</code> before a note prints a chord symbol. Two staves: <code>%%score {RH | LH}</code>, then <code>[V:RH]</code> and <code>[V:LH]</code> lines carry each hand. <code>(3ABC</code> is a triplet.</div>' +
      '</div>';
    return html;
  }

  function mountWorkshop() {
    var editor = document.getElementById('ws-editor');
    var sel = document.getElementById('ws-template');
    var msg = document.getElementById('ws-msg');
    var host = document.getElementById('ws-player');
    var initial = null;
    try { initial = sessionStorage.getItem('mt.workshop.abc'); sessionStorage.removeItem('mt.workshop.abc'); } catch (e) { /* ignore */ }
    if (!initial) { try { initial = localStorage.getItem('mt.workshop.draft'); } catch (e) { /* ignore */ } }
    editor.value = initial || TEMPLATES[0].abc;

    function render() {
      if (wsPlayer) { wsPlayer.destroy(); wsPlayer = null; }
      host.innerHTML = '';
      var wrap = document.createElement('div');
      wrap.className = 'player';
      host.appendChild(wrap);
      msg.className = 'ws-msg';
      msg.textContent = '';
      try {
        wsPlayer = new MT.ScorePlayer(wrap, { abc: editor.value, pedal: 0.35 });
        if (wsPlayer.warnings && wsPlayer.warnings.length) {
          msg.className = 'ws-msg err';
          msg.innerHTML = wsPlayer.warnings.map(function (w) { return String(w).replace(/<[^>]+>/g, ''); }).join('\n');
        } else {
          msg.textContent = 'Rendered ' + (wsPlayer.measureStarts ? wsPlayer.measureStarts.length : 0) + ' bars, ' + (wsPlayer.notes ? wsPlayer.notes.length : 0) + ' notes.';
        }
      } catch (e) {
        msg.className = 'ws-msg err';
        msg.textContent = 'Could not render: ' + (e.message || e);
      }
      try { localStorage.setItem('mt.workshop.draft', editor.value); } catch (e) { /* ignore */ }
    }
    document.getElementById('ws-render').addEventListener('click', render);
    document.getElementById('ws-midi').addEventListener('click', function () { downloadMidi(editor.value, 'workshop'); });
    sel.addEventListener('change', function () { editor.value = TEMPLATES[sel.value].abc; render(); });
    editor.addEventListener('keydown', function (e) { if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); render(); } });
    var t;
    editor.addEventListener('input', function () { clearTimeout(t); t = setTimeout(function () { try { localStorage.setItem('mt.workshop.draft', editor.value); } catch (e) { /* ignore */ } }, 400); });
    render();
  }

  /* ---------------- theory helpers for the labs ---------------- */
  var INTERVALS = ['Perfect unison', 'Minor 2nd', 'Major 2nd', 'Minor 3rd', 'Major 3rd', 'Perfect 4th', 'Tritone (augmented 4th / diminished 5th)', 'Perfect 5th', 'Minor 6th', 'Major 6th', 'Minor 7th', 'Major 7th', 'Perfect octave'];
  var INTERVAL_SHORT = ['P1', 'm2', 'M2', 'm3', 'M3', 'P4', 'TT', 'P5', 'm6', 'M6', 'm7', 'M7', 'P8'];
  var QUALITY = { 0: 'consonant', 1: 'sharply dissonant', 2: 'mildly dissonant', 3: 'consonant (imperfect)', 4: 'consonant (imperfect)', 5: 'consonant (perfect)', 6: 'dissonant — restless', 7: 'consonant (perfect)', 8: 'consonant (imperfect)', 9: 'consonant (imperfect)', 10: 'mildly dissonant', 11: 'sharply dissonant', 12: 'consonant (perfect)' };
  var CHORDS = [
    ['major triad', [0, 4, 7]], ['minor triad', [0, 3, 7]], ['diminished triad', [0, 3, 6]], ['augmented triad', [0, 4, 8]],
    ['suspended 2nd', [0, 2, 7]], ['suspended 4th', [0, 5, 7]],
    ['major 7th', [0, 4, 7, 11]], ['dominant 7th', [0, 4, 7, 10]], ['minor 7th', [0, 3, 7, 10]], ['half-diminished 7th (m7♭5)', [0, 3, 6, 10]], ['diminished 7th', [0, 3, 6, 9]], ['minor-major 7th', [0, 3, 7, 11]], ['augmented 7th', [0, 4, 8, 10]],
    ['major 6th', [0, 4, 7, 9]], ['minor 6th', [0, 3, 7, 9]], ['add 9 (no 7th)', [0, 2, 4, 7]], ['power chord (open 5th)', [0, 7]]
  ];
  var PC_NAMES = ['C', 'C♯/D♭', 'D', 'D♯/E♭', 'E', 'F', 'F♯/G♭', 'G', 'G♯/A♭', 'A', 'A♯/B♭', 'B'];

  function intervalName(a, b) {
    var s = Math.abs(a - b);
    var simple = s % 12;
    var octaves = Math.floor(s / 12);
    var name = s === 12 ? INTERVALS[12] : INTERVALS[simple];
    if (s > 12) name = (octaves === 1 && simple === 0) ? 'Two octaves' : 'Octave + ' + INTERVALS[simple].toLowerCase() + (simple ? ' (compound ' + ordinalCompound(simple) + ')' : '');
    return { semitones: s, name: name, short: s <= 12 ? INTERVAL_SHORT[s] : INTERVAL_SHORT[simple] + '+8ve', quality: QUALITY[s <= 12 ? s : simple] };
  }
  function ordinalCompound(simple) {
    var map = { 1: 'minor 9th', 2: 'major 9th', 3: 'minor 10th', 4: 'major 10th', 5: '11th', 6: 'augmented 11th', 7: '12th', 8: 'minor 13th', 9: 'major 13th', 10: 'minor 14th', 11: 'major 14th' };
    return map[simple] || '';
  }

  function chordName(midis) {
    if (midis.length < 2) return null;
    var pcs = []; midis.forEach(function (m) { if (pcs.indexOf(m % 12) < 0) pcs.push(m % 12); });
    var bass = Math.min.apply(null, midis) % 12;
    for (var r = 0; r < 12; r++) {
      var rel = pcs.map(function (p) { return (p - r + 12) % 12; }).sort(function (a, b) { return a - b; });
      for (var c = 0; c < CHORDS.length; c++) {
        var tpl = CHORDS[c][1];
        if (tpl.length !== rel.length) continue;
        var ok = true;
        for (var i = 0; i < tpl.length; i++) if (tpl[i] !== rel[i]) { ok = false; break; }
        if (ok) {
          var inv = tpl.indexOf((bass - r + 12) % 12);
          var invName = inv === 0 ? 'root position' : inv === 1 ? 'first inversion' : inv === 2 ? 'second inversion' : 'third inversion';
          return { root: PC_NAMES[r], type: CHORDS[c][0], inversion: invName, bass: PC_NAMES[bass] };
        }
      }
    }
    return { unknown: true, notes: pcs.map(function (p) { return PC_NAMES[p]; }) };
  }

  function mountLab(id, b) {
    var root = document.getElementById(id);
    if (!root) return;
    var readout = root.querySelector('.lab-readout');
    var selected = [];
    var kb = new MT.PianoKeyboard(root.querySelector('.lab-kb'), { low: 48, high: 84, interactive: true, onTap: function (m) {
      MT.synth.tap(m, 0.9, 0.85);
      if (b.kind === 'chord') {
        var i = selected.indexOf(m);
        if (i >= 0) selected.splice(i, 1); else selected.push(m);
        if (selected.length > 5) selected.shift();
      } else {
        selected.push(m);
        if (selected.length > 2) selected = selected.slice(-2);
      }
      kb.setActive(selected);
      show();
    } });
    function noteName(m) { return MT.PianoKeyboard.noteName(m).replace('#', '♯'); }
    function show() {
      if (b.kind === 'chord') {
        if (selected.length < 2) { readout.innerHTML = 'Click three or four keys to build a chord.'; return; }
        var sorted = selected.slice().sort(function (x, y) { return x - y; });
        var c = chordName(sorted);
        var names = sorted.map(noteName).join(' – ');
        if (c.unknown) readout.innerHTML = names + '<small>Not a standard chord — try moving one note.</small>';
        else readout.innerHTML = c.root + ' ' + c.type + '<small>' + names + ' · ' + c.inversion + (c.inversion !== 'root position' ? ' (' + c.bass + ' in the bass)' : '') + '</small>';
      } else {
        if (selected.length < 2) { readout.innerHTML = 'Now click a second key.<small>' + (selected.length ? noteName(selected[0]) : '') + '</small>'; return; }
        var iv = intervalName(selected[0], selected[1]);
        readout.innerHTML = iv.name + ' <span class="muted">(' + iv.short + ')</span><small>' + noteName(selected[0]) + ' → ' + noteName(selected[1]) + ' · ' + iv.semitones + ' semitones · ' + iv.quality + '</small>';
      }
    }
    root.querySelector('[data-lab-play]').addEventListener('click', function () {
      var t = MT.synth.now() + 0.02;
      selected.forEach(function (m) { MT.synth.note(m, t, 1.4, 0.85, 0.5); });
    });
    root.querySelector('[data-lab-clear]').addEventListener('click', function () { selected = []; kb.clear(); show(); });
  }

  /* ---------------- reference ---------------- */
  function renderReference() {
    var lessons = MT.allLessons();
    return '<header class="lesson-head"><span class="eyebrow">Quick reference</span><h1>Theory cheat sheet</h1><p class="lead">The tables you will keep coming back to. Each row points to the lesson where the idea is heard in real music.</p></header>' +
    '<div class="ref-grid">' +
    '<div class="ref-card"><h3>Intervals</h3><table><tr><th>Semitones</th><th>Name</th><th>Sounds like</th></tr>' +
    '<tr><td>1</td><td>minor 2nd</td><td>tense, leading-tone pull</td></tr><tr><td>2</td><td>major 2nd</td><td>a scale step</td></tr><tr><td>3</td><td>minor 3rd</td><td>dark, “minor”</td></tr><tr><td>4</td><td>major 3rd</td><td>bright, “major”</td></tr><tr><td>5</td><td>perfect 4th</td><td>open, fanfare-like</td></tr><tr><td>6</td><td>tritone</td><td>restless, wants to resolve</td></tr><tr><td>7</td><td>perfect 5th</td><td>hollow, stable</td></tr><tr><td>8</td><td>minor 6th</td><td>yearning</td></tr><tr><td>9</td><td>major 6th</td><td>warm, sweet</td></tr><tr><td>10</td><td>minor 7th</td><td>bluesy, dominant colour</td></tr><tr><td>11</td><td>major 7th</td><td>dreamy, jazzy</td></tr><tr><td>12</td><td>octave</td><td>the same note, higher</td></tr></table></div>' +
    '<div class="ref-card"><h3>Chords</h3><table><tr><th>Chord</th><th>Formula (semitones from root)</th><th>Example on C</th></tr>' +
    '<tr><td>Major triad</td><td>0 – 4 – 7</td><td>C E G</td></tr><tr><td>Minor triad</td><td>0 – 3 – 7</td><td>C E♭ G</td></tr><tr><td>Diminished</td><td>0 – 3 – 6</td><td>C E♭ G♭</td></tr><tr><td>Augmented</td><td>0 – 4 – 8</td><td>C E G♯</td></tr><tr><td>Dominant 7th</td><td>0 – 4 – 7 – 10</td><td>C E G B♭</td></tr><tr><td>Major 7th</td><td>0 – 4 – 7 – 11</td><td>C E G B</td></tr><tr><td>Minor 7th</td><td>0 – 3 – 7 – 10</td><td>C E♭ G B♭</td></tr><tr><td>Half-diminished</td><td>0 – 3 – 6 – 10</td><td>C E♭ G♭ B♭</td></tr><tr><td>Diminished 7th</td><td>0 – 3 – 6 – 9</td><td>C E♭ G♭ B𝄫</td></tr></table></div>' +
    '<div class="ref-card"><h3>Roman numerals</h3><table><tr><th>Degree</th><th>Major key</th><th>Minor key (harmonic)</th><th>Role</th></tr>' +
    '<tr><td>1</td><td>I</td><td>i</td><td>tonic — home</td></tr><tr><td>2</td><td>ii</td><td>ii°</td><td>pre-dominant</td></tr><tr><td>3</td><td>iii</td><td>III</td><td>mediant</td></tr><tr><td>4</td><td>IV</td><td>iv</td><td>subdominant — pre-dominant</td></tr><tr><td>5</td><td>V</td><td>V</td><td>dominant — tension</td></tr><tr><td>6</td><td>vi</td><td>VI</td><td>submediant — tonic substitute</td></tr><tr><td>7</td><td>vii°</td><td>vii°</td><td>leading tone — dominant function</td></tr></table></div>' +
    '<div class="ref-card"><h3>Cadences</h3><table><tr><th>Name</th><th>Chords</th><th>Effect</th></tr>' +
    '<tr><td>Perfect authentic (PAC)</td><td>V → I, tonic in the melody</td><td>full stop</td></tr><tr><td>Imperfect authentic (IAC)</td><td>V → I, 3rd or 5th on top</td><td>softer stop</td></tr><tr><td>Half cadence (HC)</td><td>… → V</td><td>comma, a question</td></tr><tr><td>Plagal</td><td>IV → I</td><td>“Amen”</td></tr><tr><td>Deceptive</td><td>V → vi</td><td>surprise, keeps going</td></tr></table></div>' +
    '<div class="ref-card"><h3>Key signatures</h3><table><tr><th>Sharps</th><th>Major</th><th>Minor</th><th>Flats</th><th>Major</th><th>Minor</th></tr>' +
    '<tr><td>0</td><td>C</td><td>A</td><td>0</td><td>C</td><td>A</td></tr><tr><td>1 (F♯)</td><td>G</td><td>E</td><td>1 (B♭)</td><td>F</td><td>D</td></tr><tr><td>2</td><td>D</td><td>B</td><td>2</td><td>B♭</td><td>G</td></tr><tr><td>3</td><td>A</td><td>F♯</td><td>3</td><td>E♭</td><td>C</td></tr><tr><td>4</td><td>E</td><td>C♯</td><td>4</td><td>A♭</td><td>F</td></tr><tr><td>5</td><td>B</td><td>G♯</td><td>5</td><td>D♭</td><td>B♭</td></tr><tr><td>6</td><td>F♯</td><td>D♯</td><td>6</td><td>G♭</td><td>E♭</td></tr></table><p class="muted" style="font-size:.85rem;margin:8px 0 0">Order of sharps: F C G D A E B. Order of flats: B E A D G C F.</p></div>' +
    '<div class="ref-card"><h3>Modes on the white keys</h3><table><tr><th>Mode</th><th>Start on</th><th>Colour</th><th>Signature note</th></tr>' +
    '<tr><td>Ionian (major)</td><td>C</td><td>bright</td><td>—</td></tr><tr><td>Dorian</td><td>D</td><td>minor, but hopeful</td><td>raised 6th</td></tr><tr><td>Phrygian</td><td>E</td><td>dark, Spanish</td><td>lowered 2nd</td></tr><tr><td>Lydian</td><td>F</td><td>floating, magical</td><td>raised 4th</td></tr><tr><td>Mixolydian</td><td>G</td><td>major, but relaxed</td><td>lowered 7th</td></tr><tr><td>Aeolian (natural minor)</td><td>A</td><td>sad</td><td>—</td></tr><tr><td>Locrian</td><td>B</td><td>unstable</td><td>lowered 5th</td></tr></table></div>' +
    '<div class="ref-card"><h3>Lessons</h3><ul class="toc">' + lessons.map(function (l) { return '<li><a href="#/lesson/' + esc(l.id) + '">' + (l.moduleIndex + 1) + '.' + (l.index + 1) + ' ' + esc(l.title) + '</a></li>'; }).join('') + '</ul></div>' +
    '</div>';
  }

  /* ---------------- router ---------------- */
  function setCrumbs(parts) {
    crumbsEl.innerHTML = parts.map(function (p, i) {
      return p.href && i < parts.length - 1 ? '<a href="' + p.href + '">' + esc(p.label) + '</a>' : '<span>' + esc(p.label) + '</span>';
    }).join(' <span class="muted">›</span> ');
  }

  function route() {
    var hash = location.hash || '#/';
    teardown();
    openNav(false);
    var m;
    if ((m = hash.match(/^#\/lesson\/([\w\-]+)/))) {
      var lesson = MT.findLesson(m[1]);
      if (!lesson) { content.innerHTML = '<h1>Lesson not found</h1><p><a href="#/">Back to the start</a></p>'; return; }
      document.title = lesson.title + ' — Music Trainer';
      content.innerHTML = renderLesson(lesson);
      setCrumbs([{ label: 'Home', href: '#/' }, { label: lesson.moduleTitle, href: '#/' }, { label: lesson.title }]);
      markActive(lesson.id);
    } else if (hash.indexOf('#/workshop') === 0) {
      document.title = 'Workshop — Music Trainer';
      content.innerHTML = renderWorkshop();
      setCrumbs([{ label: 'Home', href: '#/' }, { label: 'Workshop' }]);
      markActive('workshop');
      mountWorkshop();
    } else if (hash.indexOf('#/reference') === 0) {
      document.title = 'Reference — Music Trainer';
      content.innerHTML = renderReference();
      setCrumbs([{ label: 'Home', href: '#/' }, { label: 'Quick reference' }]);
      markActive('reference');
    } else {
      document.title = 'Music Trainer — Theory & Composition through the Masters';
      content.innerHTML = renderHome();
      setCrumbs([{ label: 'Home' }]);
      markActive(null);
    }
    /* mount players and labs */
    pending.filter(function (p) { return p.lab; }).forEach(function (p) { mountLab(p.id, p.lab); });
    pending = pending.filter(function (p) { return !p.lab; });
    mountPlayers();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  /* ---------------- delegated events ---------------- */
  function onContentClick(e) {
    var t = e.target.closest('[data-seek]');
    if (t) {
      var p = mounted[t.getAttribute('data-target')];
      if (p) {
        p.seekBar(parseInt(t.getAttribute('data-seek'), 10), true);
        var card = p.host;
        var r = card.getBoundingClientRect();
        if (r.top < 60 || r.bottom > window.innerHeight) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }
    t = e.target.closest('[data-midi]');
    if (t) { var pm = mounted[t.getAttribute('data-midi')]; if (pm) downloadMidi(pm.abc, t.getAttribute('data-name')); return; }
    t = e.target.closest('[data-workshop]');
    if (t) {
      var pw = mounted[t.getAttribute('data-workshop')];
      if (pw) { try { sessionStorage.setItem('mt.workshop.abc', pw.abc); } catch (err) { /* ignore */ } location.hash = '#/workshop'; }
      return;
    }
    t = e.target.closest('[data-complete]');
    if (t) {
      var id = t.getAttribute('data-complete');
      toggleDone(id);
      t.classList.toggle('done', isDone(id));
      t.textContent = isDone(id) ? '✓ Completed — click to undo' : 'Mark lesson as complete';
      updateProgress();
    }
  }

  function init() {
    content = document.getElementById('content');
    sidebar = document.getElementById('sidebar');
    crumbsEl = document.getElementById('crumbs');
    scrim = document.getElementById('scrim');
    applyTheme();
    buildSidebar();
    document.getElementById('themeBtn').addEventListener('click', cycleTheme);
    document.getElementById('navToggle').addEventListener('click', function () { openNav(!sidebar.classList.contains('open')); });
    scrim.addEventListener('click', function () { openNav(false); });
    sidebar.addEventListener('click', function (e) { if (e.target.closest('a')) openNav(false); });
    content.addEventListener('click', onContentClick);
    window.addEventListener('hashchange', route);
    route();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
