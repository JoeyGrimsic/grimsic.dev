/* Chord symbols → pitches.
   Parses the chord symbols written in the lesson ABC ("C", "Am", "G7", "Dm7/C", "Cmaj7",
   "F♯m7♭5", "B°/D", "Csus4", "D (Neapolitan)") into pitch classes and a compact piano
   voicing, so the score player can light the current chord on the keyboard and name it. */
(function () {
  'use strict';

  var PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  var LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
  /* which scale degree (0 = root letter) an interval is spelled on, unless a token says otherwise */
  var DEGREE = { 0: 0, 1: 1, 2: 1, 3: 2, 4: 2, 5: 3, 6: 4, 7: 4, 8: 5, 9: 5, 10: 6, 11: 6, 13: 1, 14: 1, 15: 2, 17: 3, 18: 3, 20: 5, 21: 5 };
  var ACC = { '-2': '𝄫', '-1': '♭', '0': '', '1': '♯', '2': '𝄪' };

  function acc(s) {
    var n = 0;
    (s || '').split('').forEach(function (c) { if (c === '#') n++; else if (c === 'b') n--; });
    return n;
  }

  /* Quality suffix ("", "m", "7", "maj7", "m7b5", "dim7", "sus4", "add9", ...) → chord structure.
     Extensions are kept above the octave (14 = 9th) so the voicing stacks them on top. */
  var TOKENS = [
    [/^(mmaj7|mM7|m\(maj7\)|minmaj7|-M7|-Δ7)/, function (c) { c.third = 3; c.seventh = 11; }],
    [/^(maj13|M13|Δ13)/, function (c) { c.seventh = 11; c.ext(14); c.ext(21); }],
    [/^(maj9|M9|Δ9)/, function (c) { c.seventh = 11; c.ext(14); }],
    [/^(maj7|M7|Δ7|Δ|△)/, function (c) { c.seventh = 11; }],
    [/^(maj|M)(?![a-z])/, function () { /* plain major */ }],
    [/^(m7b5|min7b5|m7-5|ø7|ø)/, function (c) { c.third = 3; c.fifth = 6; c.seventh = 10; }],
    [/^(dim7|°7|o7)/, function (c) { c.third = 3; c.fifth = 6; c.seventh = 9; c.degree[9] = 6; }],
    [/^(dim|°|o)(?![a-z])/, function (c) { c.third = 3; c.fifth = 6; }],
    [/^(aug|\+)(?![0-9])/, function (c) { c.fifth = 8; c.degree[8] = 4; }],
    [/^sus2/, function (c) { c.third = 2; }],
    [/^(sus4|sus)/, function (c) { c.third = 5; }],
    [/^(min|m|-)(?!aj)/, function (c) { c.third = 3; }],
    [/^(add9|add2)/, function (c) { c.ext(14); }],
    [/^(add11|add4)/, function (c) { c.ext(17); }],
    [/^(add13|add6)/, function (c) { c.ext(21); }],
    [/^(6\/9|69)/, function (c) { c.ext(9); c.ext(14); }],
    [/^13/, function (c) { c.dom(); c.ext(14); c.ext(21); }],
    [/^11/, function (c) { c.dom(); c.ext(14); c.ext(17); }],
    [/^9/, function (c) { c.dom(); c.ext(14); }],
    [/^7/, function (c) { c.dom(); }],
    [/^6/, function (c) { c.ext(9); }],
    [/^5(?![0-9])/, function (c) { c.third = null; }],
    [/^4(?![0-9])/, function (c) { c.third = 5; }],
    [/^2(?![0-9])/, function (c) { c.ext(14); }],
    [/^(b5|-5)/, function (c) { c.fifth = 6; }],
    [/^(#5|\+5)/, function (c) { c.fifth = 8; c.degree[8] = 4; }],
    [/^(b9|-9)/, function (c) { c.ext(13); }],
    [/^(#9|\+9)/, function (c) { c.ext(15); }],
    [/^(#11|\+11)/, function (c) { c.ext(18); }],
    [/^(b13|-13)/, function (c) { c.ext(20); }],
    [/^[()\.]/, function () { /* stray punctuation */ }]
  ];

  function qualityIntervals(q) {
    var s = q.replace(/\s+/g, '');
    var c = {
      third: 4, fifth: 7, seventh: null, extras: [], degree: {},
      dom: function () { if (this.seventh == null) this.seventh = 10; },
      ext: function (i) { if (this.extras.indexOf(i) < 0) this.extras.push(i); }
    };
    var guard = 0;
    while (s.length && guard++ < 12) {
      var hit = null;
      for (var i = 0; i < TOKENS.length; i++) {
        var m = s.match(TOKENS[i][0]);
        if (m) { hit = TOKENS[i]; s = s.slice(m[0].length); break; }
      }
      if (!hit) break;            /* unknown tail (e.g. "alt"): keep what has been parsed */
      hit[1](c);
    }
    var out = [0];
    if (c.third != null) out.push(c.third);
    out.push(c.fifth);
    if (c.seventh != null) out.push(c.seventh);
    c.extras.forEach(function (e) { if (out.indexOf(e) < 0 && out.indexOf(e % 12) < 0) out.push(e); });
    return { intervals: out, degree: c.degree };
  }

  /* Spell the note `interval` semitones above the root letter, e.g. root E, 10 → "D", root C, 10 → "B♭". */
  function spell(rootLetter, rootPc, interval, degreeMap) {
    var d = degreeMap[interval] != null ? degreeMap[interval] : (DEGREE[interval] != null ? DEGREE[interval] : DEGREE[interval % 12]);
    var letter = (rootLetter + d) % 7;
    var natural = PC[LETTERS[letter]];
    var diff = ((rootPc + interval - natural) % 12 + 12) % 12;
    if (diff > 6) diff -= 12;
    if (diff < -2 || diff > 2) return LETTERS[letter];
    return LETTERS[letter] + ACC[String(diff)];
  }

  /* Close-position voicing with the bass note lowest, kept around middle C (G3–A5). */
  function voicing(root, bass, intervals) {
    var bassMidi = 60 + bass;
    if (bassMidi > 66) bassMidi -= 12;
    var out = [bassMidi];
    var tones = intervals.map(function (i) { return { pc: (root + i) % 12, ext: i >= 12 }; })
      .filter(function (t) { return t.pc !== bass; });
    tones.sort(function (a, b) {
      if (a.ext !== b.ext) return a.ext ? 1 : -1;
      return ((a.pc - bass + 12) % 12) - ((b.pc - bass + 12) % 12);
    });
    tones.forEach(function (t) {
      var m = bassMidi + ((t.pc - bass + 12) % 12) + (t.ext ? 12 : 0);
      if (out.indexOf(m) < 0) out.push(m);
    });
    return out;
  }

  /* parseChord("Dm7/C") → { label, comment, root, bass, intervals, voicing: [midi...], notes: ["C","D","F","A"] }
     Text that is not a chord (e.g. "(chromatic slide)") yields label "" and the text as `comment`. */
  function parseChord(raw) {
    var text = String(raw == null ? '' : raw).trim();
    var comment = '';
    text = text.replace(/\(([^)]*)\)/g, function (_, c) { comment = (comment ? comment + ' ' : '') + c.trim(); return ' '; }).trim();
    var res = { label: text, comment: comment, root: null, bass: null, intervals: null, voicing: null, notes: null };
    var norm = text.replace(/♯/g, '#').replace(/♭/g, 'b').replace(/𝄪/g, '##').replace(/𝄫/g, 'bb');
    var m = norm.match(/^([A-G])(#{1,2}|b{1,2})?([^\/]*)(?:\/([A-G])(#{1,2}|b{1,2})?)?$/);
    if (!m) return res;
    var root = ((PC[m[1]] + acc(m[2])) % 12 + 12) % 12;
    var bass = m[4] ? ((PC[m[4]] + acc(m[5])) % 12 + 12) % 12 : root;
    var q = qualityIntervals(m[3] || '');
    var intervals = q.intervals;
    var rootLetter = LETTERS.indexOf(m[1]);
    var names = {};                       /* pitch class → spelling, by chord degree */
    intervals.forEach(function (i) { var pc = (root + i) % 12; if (!names[pc]) names[pc] = spell(rootLetter, root, i, q.degree); });
    if (m[4]) names[bass] = m[4] + (m[5] || '').replace(/#/g, '♯').replace(/b/g, '♭');   /* written bass note wins */
    res.root = root;
    res.bass = bass;
    res.intervals = intervals;
    res.voicing = voicing(root, bass, intervals);
    res.notes = res.voicing.map(function (mid) { return names[mid % 12] || LETTERS[0]; });
    return res;
  }

  window.MT.parseChord = parseChord;
  window.MT.chordVoicing = voicing;
})();
