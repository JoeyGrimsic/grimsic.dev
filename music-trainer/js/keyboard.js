/* SVG piano keyboard that lights up the notes currently sounding (orange) and, underneath,
   the tones of the current chord (blue). Also usable as an interactive input (click keys)
   for the theory labs. */
(function () {
  'use strict';

  var BLACK = { 1: true, 3: true, 6: true, 8: true, 10: true };
  var NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

  function PianoKeyboard(host, opts) {
    opts = opts || {};
    this.host = host;
    this.low = opts.low != null ? opts.low : 48;
    this.high = opts.high != null ? opts.high : 84;
    this.interactive = !!opts.interactive;
    this.onTap = opts.onTap || null;
    this.keys = {};
    this.active = new Set();
    this.chordSet = new Set();
    this.build();
  }

  /* Snap the visible range to C..C boundaries around the notes of a piece (at least 3 octaves). */
  PianoKeyboard.prototype.fit = function (minMidi, maxMidi) {
    var lo = Math.floor(Math.min(minMidi, 60) / 12) * 12;
    var hi = Math.ceil((Math.max(maxMidi, 72) + 1) / 12) * 12;
    if (hi - lo < 36) hi = lo + 36;
    if (lo === this.low && hi === this.high) return;
    this.low = lo;
    this.high = hi;
    this.build();
  };

  PianoKeyboard.prototype.build = function () {
    var svgNS = 'http://www.w3.org/2000/svg';
    this.host.innerHTML = '';
    this.keys = {};
    this.active = new Set();
    this.chordSet = new Set();
    var whites = [];
    for (var m = this.low; m <= this.high; m++) if (!BLACK[m % 12]) whites.push(m);
    var W = 14, H = 62, BW = 8.4, BH = 38;
    var width = whites.length * W;
    var svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + width + ' ' + H);
    svg.setAttribute('class', 'kb');
    svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    var self = this;
    var whiteX = {};
    whites.forEach(function (m, i) {
      whiteX[m] = i * W;
      var r = document.createElementNS(svgNS, 'rect');
      r.setAttribute('x', i * W + 0.3);
      r.setAttribute('y', 0.5);
      r.setAttribute('width', W - 0.6);
      r.setAttribute('height', H - 1);
      r.setAttribute('rx', 1.6);
      r.setAttribute('class', 'kb-white');
      r.dataset.midi = m;
      svg.appendChild(r);
      self.keys[m] = r;
      if (m % 12 === 0) {
        var t = document.createElementNS(svgNS, 'text');
        t.setAttribute('x', i * W + W / 2);
        t.setAttribute('y', H - 5);
        t.setAttribute('class', 'kb-label');
        t.textContent = 'C' + (m / 12 - 1);
        svg.appendChild(t);
      }
    });
    for (var b = this.low; b <= this.high; b++) {
      if (!BLACK[b % 12]) continue;
      var leftWhite = b - 1;
      if (whiteX[leftWhite] == null) continue;
      var x = whiteX[leftWhite] + W - BW / 2;
      var rb = document.createElementNS(svgNS, 'rect');
      rb.setAttribute('x', x);
      rb.setAttribute('y', 0.5);
      rb.setAttribute('width', BW);
      rb.setAttribute('height', BH);
      rb.setAttribute('rx', 1.2);
      rb.setAttribute('class', 'kb-black');
      rb.dataset.midi = b;
      svg.appendChild(rb);
      this.keys[b] = rb;
    }
    if (this.interactive) {
      svg.classList.add('kb-interactive');
      svg.addEventListener('pointerdown', function (e) {
        var k = e.target.closest('rect');
        if (!k || k.dataset.midi == null) return;
        e.preventDefault();
        if (self.onTap) self.onTap(parseInt(k.dataset.midi, 10), e);
      });
    }
    this.host.appendChild(svg);
    this.svg = svg;
  };

  PianoKeyboard.prototype.setActive = function (midis) {
    var next = new Set(midis);
    var self = this;
    this.active.forEach(function (m) {
      if (!next.has(m)) { var k = self.keys[m]; if (k) k.classList.remove('on'); }
    });
    next.forEach(function (m) {
      if (!self.active.has(m)) { var k = self.keys[m]; if (k) k.classList.add('on'); }
    });
    this.active = next;
  };

  /* Mark the tones of the current chord (kept while the sounding notes change on top of them). */
  PianoKeyboard.prototype.setChord = function (midis) {
    var next = new Set(midis);
    var self = this;
    this.chordSet.forEach(function (m) {
      if (!next.has(m)) { var k = self.keys[m]; if (k) k.classList.remove('chord'); }
    });
    next.forEach(function (m) {
      if (!self.chordSet.has(m)) { var k = self.keys[m]; if (k) k.classList.add('chord'); }
    });
    this.chordSet = next;
  };

  PianoKeyboard.prototype.clear = function () { this.setActive([]); };
  PianoKeyboard.prototype.clearChord = function () { this.setChord([]); };

  PianoKeyboard.noteName = function (midi) {
    return NAMES[midi % 12] + (Math.floor(midi / 12) - 1);
  };
  PianoKeyboard.NAMES = NAMES;

  window.MT.PianoKeyboard = PianoKeyboard;
})();
