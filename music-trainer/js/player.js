/* ScorePlayer
   Renders ABC notation with abcjs, plays it through the built-in synth, and keeps the
   sheet-music cursor, note highlighting, the piano keyboard and the chord display
   (chord rail, current-chord readout, chord tones on the keyboard) in sync with the
   AudioContext clock. One clock for sound and picture, so nothing drifts. */
(function () {
  'use strict';

  var registry = [];
  var LOOKAHEAD_MS = 360;   /* how far ahead notes are handed to the synth */
  var SCHED_INTERVAL = 90;  /* ms between scheduler passes */

  function fmtTime(ms) {
    var s = Math.max(0, Math.round(ms / 1000));
    return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2);
  }

  function lowerBound(arr, key, ms) {
    var lo = 0, hi = arr.length;
    while (lo < hi) { var mid = (lo + hi) >> 1; if (arr[mid][key] < ms) lo = mid + 1; else hi = mid; }
    return lo;
  }

  var ICON_PLAY = '<svg viewBox="0 0 24 24" class="ico ico-play" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>';
  var ICON_PAUSE = '<svg viewBox="0 0 24 24" class="ico ico-pause" aria-hidden="true"><path d="M6 4h4.5v16H6zM13.5 4H18v16h-4.5z"/></svg>';
  var ICON_STOP = '<svg viewBox="0 0 24 24" class="ico" aria-hidden="true"><path d="M6 6h12v12H6z"/></svg>';
  var ICON_LOOP = '<svg viewBox="0 0 24 24" class="ico" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 2l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>';

  function ScorePlayer(host, opts) {
    this.host = host;
    host.__player = this;
    this.opts = opts || {};
    this.abc = this.opts.abc || '';
    this.tempoScale = this.opts.tempoScale || 1;
    this.release = this.opts.pedal != null ? this.opts.pedal : 0.3;
    this.compact = !!this.opts.compact;
    this.showKeyboard = this.opts.keyboard !== false && !this.compact;
    this.loop = false;
    this.playing = false;
    this.positionMs = 0;
    this.evIdx = -1;
    this.lastHl = null;
    this.timer = null;
    this.raf = null;
    this.build();
    this.render();
    registry.push(this);
  }

  /* ---------- DOM ---------- */

  ScorePlayer.prototype.build = function () {
    var h = this.host;
    h.classList.add('sp');
    if (this.compact) h.classList.add('sp-compact');
    h.setAttribute('tabindex', '0');
    h.innerHTML =
      '<div class="sp-sheetwrap"><div class="sp-sheet"></div></div>' +
      (this.showKeyboard ?
        '<div class="sp-chords" hidden aria-label="Chord progression"><div class="sp-chords-scroll"></div></div>' +
        '<div class="sp-kbrow">' +
          '<div class="sp-chordbox" hidden><span class="sp-chordbox-lbl">Current chord</span><strong class="sp-chord-name">—</strong>' +
            '<span class="sp-chord-notes"></span><span class="sp-chord-comment"></span>' +
            '<span class="sp-legend"><i class="sw sw-on"></i>sounding<i class="sw sw-chord"></i>chord tones</span></div>' +
          '<div class="sp-kb"></div>' +
        '</div>' : '') +
      '<div class="sp-controls">' +
        '<button type="button" class="sp-btn sp-play" title="Play / pause (space)" aria-label="Play">' + ICON_PLAY + ICON_PAUSE + '</button>' +
        '<button type="button" class="sp-btn sp-stop" title="Stop and rewind" aria-label="Stop">' + ICON_STOP + '</button>' +
        '<div class="sp-progress"><input type="range" class="sp-range" min="0" max="1000" value="0" step="1" aria-label="Position"><div class="sp-ticks"></div></div>' +
        '<div class="sp-time"><span class="sp-bar">Bar 1</span><span class="sp-clock">0:00 / 0:00</span></div>' +
        '<button type="button" class="sp-btn sp-loop" title="Loop" aria-label="Loop" aria-pressed="false">' + ICON_LOOP + '</button>' +
        '<label class="sp-tempo" title="Playback tempo"><span class="sp-tempo-val">100%</span><input type="range" class="sp-tempo-range" min="50" max="150" step="5" value="' + Math.round(this.tempoScale * 100) + '" aria-label="Tempo"></label>' +
      '</div>';
    this.sheetWrap = h.querySelector('.sp-sheetwrap');
    this.sheet = h.querySelector('.sp-sheet');
    this.kbHost = h.querySelector('.sp-kb');
    this.playBtn = h.querySelector('.sp-play');
    this.stopBtn = h.querySelector('.sp-stop');
    this.loopBtn = h.querySelector('.sp-loop');
    this.range = h.querySelector('.sp-range');
    this.ticks = h.querySelector('.sp-ticks');
    this.barEl = h.querySelector('.sp-bar');
    this.clockEl = h.querySelector('.sp-clock');
    this.tempoRange = h.querySelector('.sp-tempo-range');
    this.tempoVal = h.querySelector('.sp-tempo-val');
    this.rail = h.querySelector('.sp-chords');
    this.railScroll = h.querySelector('.sp-chords-scroll');
    this.chordBox = h.querySelector('.sp-chordbox');
    this.chordNameEl = h.querySelector('.sp-chord-name');
    this.chordNotesEl = h.querySelector('.sp-chord-notes');
    this.chordCommentEl = h.querySelector('.sp-chord-comment');
    this.chips = [];
    this.chords = [];
    this.chordIdx = null;

    var self = this;
    this.playBtn.addEventListener('click', function () { self.toggle(); });
    this.stopBtn.addEventListener('click', function () { self.stop(); });
    this.loopBtn.addEventListener('click', function () {
      self.loop = !self.loop;
      self.loopBtn.setAttribute('aria-pressed', self.loop ? 'true' : 'false');
    });
    this.range.addEventListener('input', function () {
      self.scrubbing = true;
      self.seekMs(self.range.value / 1000 * self.totalMs);
    });
    var endScrub = function () { self.scrubbing = false; };
    this.range.addEventListener('change', endScrub);
    this.range.addEventListener('pointerup', endScrub);
    this.tempoRange.addEventListener('input', function () { self.tempoVal.textContent = self.tempoRange.value + '%'; });
    this.tempoRange.addEventListener('change', function () { self.setTempo(self.tempoRange.value / 100); });
    if (this.rail) {
      this.rail.addEventListener('click', function (e) {
        var chip = e.target.closest('.sp-chip');
        if (chip) self.seekChord(parseInt(chip.getAttribute('data-i'), 10));
      });
      /* leave the rail alone for a moment after the reader scrolls it by hand */
      var markRailScroll = function () { self.railUserScrollUntil = performance.now() + 2500; };
      this.rail.addEventListener('wheel', markRailScroll, { passive: true });
      this.rail.addEventListener('touchmove', markRailScroll, { passive: true });
    }
    h.addEventListener('keydown', function (e) {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.code === 'Space') { e.preventDefault(); self.toggle(); }
      if (e.key === 'Home') { e.preventDefault(); self.seekMs(0); }
    });
    /* If the reader scrolls the sheet by hand, pause the auto-follow for a moment. */
    var markUserScroll = function () { self.userScrollUntil = performance.now() + 2500; };
    this.sheetWrap.addEventListener('wheel', markUserScroll, { passive: true });
    this.sheetWrap.addEventListener('touchmove', markUserScroll, { passive: true });
    this.sheetWrap.addEventListener('scroll', function () {
      if (self.programmaticScroll) { self.programmaticScroll = false; return; }
      markUserScroll();
    }, { passive: true });
  };

  /* ---------- Rendering and timing ---------- */

  ScorePlayer.prototype.render = function () {
    var self = this;
    this.sheet.innerHTML = '';
    var res;
    try {
      res = window.ABCJS.renderAbc(this.sheet, this.abc, {
        responsive: 'resize',
        add_classes: true,
        staffwidth: this.opts.staffwidth || (this.compact ? 680 : 800),
        paddingtop: 4,
        paddingbottom: 8,
        paddingleft: 4,
        paddingright: 4,
        selectTypes: ['note'],
        clickListener: function (abcelem) { self.onClick(abcelem); }
      });
    } catch (e) {
      this.sheet.innerHTML = '<div class="sp-error">Could not render this notation: ' + window.MT.escapeHtml(e.message || e) + '</div>';
      this.visual = null;
      return;
    }
    this.visual = res && res[0];
    this.warnings = this.visual && this.visual.warnings;
    if (!this.visual) return;
    this.prepareTiming();
    this.drawTicks();
    this.drawChords();
    if (this.showKeyboard && !this.kb) {
      this.kb = new window.MT.PianoKeyboard(this.kbHost, { low: 48, high: 84 });
    }
    if (this.kb && this.notes.length) {
      var lo = Infinity, hi = -Infinity;
      this.notes.forEach(function (n) { if (n.midi < lo) lo = n.midi; if (n.midi > hi) hi = n.midi; });
      this.kb.fit(lo, hi);
    }
    this.updateUI(this.positionMs, true);
  };

  ScorePlayer.prototype.prepareTiming = function () {
    var v = this.visual;
    var tempo = v.metaText ? v.metaText.tempo : null;
    this.baseBpm = v.getBpm(tempo);
    this.bpm = this.baseBpm * this.tempoScale;
    /* chordsOff: play only the written notes — never an auto-generated accompaniment from chord symbols */
    var audio = v.setUpAudio({ chordsOff: true });
    var timings = v.setTiming(this.bpm, 0) || [];
    this.events = timings.filter(function (e) { return e.type === 'event'; });
    var endEv = timings.filter(function (e) { return e.type === 'end'; })[0];
    this.msPerMeasure = v.millisecondsPerMeasure(this.bpm);
    this.msPerWhole = this.msPerMeasure / v.getBarLength();
    this.hasPickup = v.getPickupLength() > 0;

    var notes = [];
    var mpw = this.msPerWhole;
    (audio.tracks || []).forEach(function (track) {
      track.forEach(function (e) {
        if (e.cmd !== 'note' || e.pitch == null) return;
        notes.push({
          midi: e.pitch,
          vel: (e.volume == null ? 90 : e.volume) / 127,
          startMs: e.start * mpw,
          durMs: Math.max(45, e.duration * mpw)
        });
      });
    });
    notes.sort(function (a, b) { return a.startMs - b.startMs; });
    this.notes = notes;
    var lastNoteEnd = 0;
    notes.forEach(function (n) { if (n.startMs + n.durMs > lastNoteEnd) lastNoteEnd = n.startMs + n.durMs; });
    this.totalMs = Math.max(endEv ? endEv.milliseconds : 0, lastNoteEnd);

    /* measure starts (first pass only, for the ticks and "jump to bar") */
    var starts = [];
    var seen = {};
    this.events.forEach(function (ev) {
      var m = ev.measureNumber;
      if (m == null || seen[m]) return;
      seen[m] = true;
      starts.push({ measure: m, ms: ev.milliseconds });
    });
    starts.sort(function (a, b) { return a.ms - b.ms; });
    this.measureStarts = starts;
    /* abcjs does not report a pickup that sits inside a repeat, so also measure the first bar directly */
    if (!this.hasPickup && starts.length > 1 && starts[1].ms - starts[0].ms < this.msPerMeasure - 1) this.hasPickup = true;
    this.collectChords();
  };

  /* ---------- Chords ---------- */

  /* Every chord symbol written in the ABC ("Am", "G7/B", "D (Neapolitan)"), with the time it starts.
     A symbol is mapped to the timing event that contains its source position, so it works on notes
     and rests, in any voice, and appears once per pass through a repeat. */
  ScorePlayer.prototype.collectChords = function () {
    var v = this.visual;
    var byChar = {};
    this.events.forEach(function (ev) {
      (ev.startCharArray || []).forEach(function (sc) { (byChar[sc] = byChar[sc] || []).push(ev); });
    });
    var known = Object.keys(byChar).map(Number).sort(function (a, b) { return a - b; });
    var parse = window.MT.parseChord || function (name) { return { label: name, comment: '' }; };
    var list = [];
    (v.lines || []).forEach(function (line) {
      (line.staff || []).forEach(function (staff) {
        (staff.voices || []).forEach(function (voice) {
          voice.forEach(function (el) {
            if (!el.chord || el.startChar == null) return;
            el.chord.forEach(function (c) {
              if (c.position !== 'default' || !c.name || !String(c.name).trim()) return;
              var evs = byChar[el.startChar];
              if (!evs) {   /* symbol on something without a timing event: use the next played thing */
                for (var i = 0; i < known.length; i++) if (known[i] > el.startChar) { evs = byChar[known[i]]; break; }
              }
              if (!evs) return;
              var parsed = parse(c.name);
              evs.forEach(function (ev) { list.push({ ms: ev.milliseconds, measure: ev.measureNumber, chord: parsed }); });
            });
          });
        });
      });
    });
    list.sort(function (a, b) { return a.ms - b.ms; });
    var out = [];
    list.forEach(function (c) { if (!out.length || c.ms - out[out.length - 1].ms > 1) out.push(c); });
    this.chords = out;
  };

  ScorePlayer.prototype.drawChords = function () {
    if (!this.rail) return;
    var chords = this.chords || [];
    var self = this;
    this.chordIdx = null;
    if (!chords.length) { this.rail.hidden = true; this.chordBox.hidden = true; this.chips = []; return; }
    this.rail.hidden = false;
    this.chordBox.hidden = false;
    var html = '', lastBar = null;
    chords.forEach(function (c, i) {
      var bar = self.barLabel(c.measure);
      var first = bar !== lastBar;
      lastBar = bar;
      html += '<button type="button" class="sp-chip' + (first ? ' bar-start' : '') + (c.chord.voicing ? '' : ' none') + '" data-i="' + i + '" title="Jump to bar ' + bar + '">' +
        (first ? '<span class="sp-chip-bar">' + bar + '</span>' : '') +
        window.MT.escapeHtml(c.chord.label || c.chord.comment || '—') + '</button>';
    });
    this.railScroll.innerHTML = html;
    this.chips = Array.prototype.slice.call(this.railScroll.children);
  };

  ScorePlayer.prototype.updateChord = function (ms, force) {
    var chords = this.chords;
    if (!this.chordBox || !chords || !chords.length) return;
    var idx = lowerBound(chords, 'ms', ms + 1) - 1;    /* last chord that has started */
    if (idx === this.chordIdx && !force) return;
    var prev = this.chordIdx;
    this.chordIdx = idx;
    if (prev != null && prev >= 0 && this.chips[prev]) this.chips[prev].classList.remove('cur');
    var c = idx >= 0 ? chords[idx].chord : null;
    if (idx >= 0 && this.chips[idx]) {
      this.chips[idx].classList.add('cur');
      this.scrollChipIntoView(this.chips[idx]);
    }
    this.chordNameEl.textContent = c && c.label ? c.label : '—';
    this.chordNotesEl.textContent = c && c.notes ? c.notes.join('  ') : '';
    this.chordCommentEl.textContent = c && c.comment ? c.comment : '';
    if (this.kb) this.kb.setChord(c && c.voicing ? c.voicing : []);
  };

  ScorePlayer.prototype.scrollChipIntoView = function (chip) {
    var rail = this.rail;
    if (this.railUserScrollUntil && performance.now() < this.railUserScrollUntil) return;
    var target = chip.offsetLeft + chip.offsetWidth / 2 - rail.clientWidth / 2;
    target = Math.max(0, Math.min(target, rail.scrollWidth - rail.clientWidth));
    if (Math.abs(rail.scrollLeft - target) < 4) return;
    rail.scrollTo({ left: target, behavior: this.playing ? 'smooth' : 'auto' });
  };

  ScorePlayer.prototype.seekChord = function (i) {
    var c = this.chords && this.chords[i];
    if (!c) return;
    this.seekMs(c.ms);
    this.host.focus({ preventScroll: true });
  };

  ScorePlayer.prototype.barLabel = function (measureNumber) {
    return this.hasPickup ? measureNumber : measureNumber + 1;
  };

  ScorePlayer.prototype.drawTicks = function () {
    this.ticks.innerHTML = '';
    if (!this.totalMs) return;
    var self = this;
    this.measureStarts.forEach(function (s) {
      if (s.ms <= 0) return;
      var t = document.createElement('i');
      t.className = 'sp-tick';
      t.style.left = (s.ms / self.totalMs * 100) + '%';
      self.ticks.appendChild(t);
    });
  };

  /* ---------- Transport ---------- */

  ScorePlayer.prototype.currentMs = function () {
    if (!this.playing) return this.positionMs;
    return (window.MT.synth.now() - this.ctxStart) * 1000 + this.posAtStart;
  };

  ScorePlayer.prototype.toggle = function () { if (this.playing) this.pause(); else this.play(); };

  ScorePlayer.prototype.play = function () {
    if (this.playing || !this.visual || !this.totalMs) return;
    var synth = window.MT.synth;
    synth.ensure();
    registry.forEach(function (p) { if (p !== this && p.playing) p.pause(); }, this);
    if (this.positionMs >= this.totalMs - 5) this.positionMs = 0;
    this.playing = true;
    this.host.classList.add('playing');
    this.playBtn.setAttribute('aria-label', 'Pause');
    this.ctxStart = synth.now() + 0.06;
    this.posAtStart = this.positionMs;
    this.nextNoteIdx = lowerBound(this.notes, 'startMs', this.positionMs - 1);
    this.kbIdx = 0;
    var self = this;
    this.schedule();
    this.timer = setInterval(function () { self.schedule(); }, SCHED_INTERVAL);
    var tick = function () {
      if (!self.playing) return;
      var ms = self.currentMs();
      if (ms >= self.totalMs) {
        if (self.loop) { self.restartAt(0); }
        else { self.finish(); return; }
      } else {
        self.updateUI(ms);
      }
      self.raf = requestAnimationFrame(tick);
    };
    this.raf = requestAnimationFrame(tick);
  };

  ScorePlayer.prototype.schedule = function () {
    var synth = window.MT.synth;
    var horizon = this.currentMs() + LOOKAHEAD_MS;
    while (this.nextNoteIdx < this.notes.length && this.notes[this.nextNoteIdx].startMs < horizon) {
      var n = this.notes[this.nextNoteIdx++];
      var when = this.ctxStart + (n.startMs - this.posAtStart) / 1000;
      synth.note(n.midi, when, n.durMs / 1000, n.vel, this.release);
    }
  };

  ScorePlayer.prototype.pause = function () {
    if (!this.playing) return;
    this.positionMs = Math.min(this.currentMs(), this.totalMs);
    this.stopEngine();
    this.updateUI(this.positionMs);
  };

  ScorePlayer.prototype.stop = function () {
    this.stopEngine();
    this.positionMs = 0;
    this.clearHighlight();
    if (this.kb) this.kb.clear();
    this.updateUI(0);
  };

  ScorePlayer.prototype.finish = function () {
    this.stopEngine();
    this.positionMs = 0;
    var self = this;
    setTimeout(function () { if (!self.playing) { self.clearHighlight(); if (self.kb) self.kb.clear(); self.updateUI(0); } }, 250);
  };

  ScorePlayer.prototype.stopEngine = function () {
    this.playing = false;
    this.host.classList.remove('playing');
    this.playBtn.setAttribute('aria-label', 'Play');
    if (this.timer) { clearInterval(this.timer); this.timer = null; }
    if (this.raf) { cancelAnimationFrame(this.raf); this.raf = null; }
    window.MT.synth.stopAll();
  };

  ScorePlayer.prototype.restartAt = function (ms) {
    window.MT.synth.stopAll();
    this.ctxStart = window.MT.synth.now() + 0.04;
    this.posAtStart = ms;
    this.nextNoteIdx = lowerBound(this.notes, 'startMs', ms - 1);
    this.evIdx = -1;
    this.clearHighlight();
    this.schedule();
  };

  ScorePlayer.prototype.seekMs = function (ms, andPlay) {
    if (!this.visual) return;
    ms = Math.max(0, Math.min(ms, this.totalMs));
    if (this.playing) {
      this.restartAt(ms);
    } else {
      this.positionMs = ms;
      this.evIdx = -1;
      if (andPlay) { this.play(); return; }
    }
    this.updateUI(ms, true);
  };

  /* Jump to a bar number as printed (pickup bar = 0). */
  ScorePlayer.prototype.seekBar = function (bar, andPlay) {
    var self = this;
    var hit = this.measureStarts.filter(function (s) { return self.barLabel(s.measure) === bar; })[0];
    if (!hit && bar <= 0) hit = { ms: 0 };
    if (!hit) return;
    this.seekMs(hit.ms, andPlay);
    if (andPlay) this.host.focus({ preventScroll: true });
  };

  ScorePlayer.prototype.setTempo = function (scale) {
    var frac = this.totalMs ? this.positionMs / this.totalMs : 0;
    var wasPlaying = this.playing;
    if (wasPlaying) { frac = this.currentMs() / this.totalMs; this.stopEngine(); }
    this.tempoScale = scale;
    this.prepareTiming();
    this.drawTicks();
    this.positionMs = frac * this.totalMs;
    this.evIdx = -1;
    this.updateUI(this.positionMs, true);
    if (wasPlaying) this.play();
  };

  ScorePlayer.prototype.onClick = function (abcelem) {
    if (!abcelem || abcelem.startChar == null) return;
    var sc = abcelem.startChar;
    var hit = null;
    for (var i = 0; i < this.events.length; i++) {
      var ev = this.events[i];
      if (ev.startCharArray && ev.startCharArray.indexOf(sc) >= 0) { hit = ev; break; }
    }
    if (!hit) return;
    this.seekMs(hit.milliseconds);
  };

  /* ---------- Visual sync ---------- */

  ScorePlayer.prototype.updateUI = function (ms, force) {
    /* progress + clock */
    if (!this.scrubbing) this.range.value = this.totalMs ? Math.round(ms / this.totalMs * 1000) : 0;
    this.clockEl.textContent = fmtTime(ms) + ' / ' + fmtTime(this.totalMs);
    var bar = 0;
    for (var i = 0; i < this.measureStarts.length; i++) {
      if (this.measureStarts[i].ms <= ms + 1) bar = this.barLabel(this.measureStarts[i].measure); else break;
    }
    this.barEl.textContent = 'Bar ' + bar;
    this.updateCursor(ms, force);
    this.updateKeyboard(ms);
    this.updateChord(ms, force);
  };

  ScorePlayer.prototype.updateCursor = function (ms, force) {
    var evs = this.events;
    if (!evs.length) return;
    var idx = this.evIdx;
    if (force || idx < 0 || (idx < evs.length && evs[idx].milliseconds > ms)) {
      idx = lowerBound(evs, 'milliseconds', ms + 1) - 1;
    } else {
      while (idx + 1 < evs.length && evs[idx + 1].milliseconds <= ms) idx++;
    }
    if (idx === this.evIdx && !force) return;
    this.evIdx = idx;
    this.clearHighlight();
    if (idx < 0) return;
    var ev = evs[idx];
    var svg = this.sheet.querySelector('svg');
    if (!svg) return;
    /* highlight */
    var hl = [];
    (ev.elements || []).forEach(function (group) {
      group.forEach(function (el) { if (el && el.classList) { el.classList.add('mt-hl'); hl.push(el); } });
    });
    this.lastHl = hl;
    /* cursor line */
    if (!this.cursor || this.cursor.ownerSVGElement !== svg) {
      this.cursor = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      this.cursor.setAttribute('class', 'mt-cursor');
      svg.appendChild(this.cursor);
    }
    if (ev.left != null) {
      this.cursor.setAttribute('x1', ev.left - 2);
      this.cursor.setAttribute('x2', ev.left - 2);
      this.cursor.setAttribute('y1', ev.top);
      this.cursor.setAttribute('y2', ev.top + ev.height);
      this.cursor.style.display = '';
    } else {
      this.cursor.style.display = 'none';
    }
    this.keepInView(ev, svg);
  };

  /* Scroll the sheet box so the system containing `ev` is visible ("page turn").
     Positions are measured inside the scroll box itself, and the box is left alone
     for a moment after the reader scrolls it by hand. */
  ScorePlayer.prototype.keepInView = function (ev, svg) {
    var wrap = this.sheetWrap;
    if (wrap.scrollHeight <= wrap.clientHeight + 4) return;
    if (this.userScrollUntil && performance.now() < this.userScrollUntil) return;
    var vb = svg.viewBox && svg.viewBox.baseVal;
    var svgRect = svg.getBoundingClientRect();
    var scale = vb && vb.width ? svgRect.width / vb.width : 1;
    var wrapRect = wrap.getBoundingClientRect();
    var svgTop = svgRect.top - wrapRect.top + wrap.scrollTop;       /* y of the SVG inside the scroll content */
    var y = svgTop + (ev.top || 0) * scale;                           /* top of the current system */
    var h = (ev.height || 40) * scale;
    var margin = 10;
    var visibleTop = wrap.scrollTop, visibleBottom = wrap.scrollTop + wrap.clientHeight;
    if (y - margin >= visibleTop && y + h + margin <= visibleBottom) return;   /* already fully visible */
    var target = Math.max(0, Math.round(y - 16));
    if (target < 80) target = 0;   /* first system: show the top of the sheet */
    if (this.lastScrollTarget === target && Math.abs(wrap.scrollTop - target) < 2) return;
    this.lastScrollTarget = target;
    this.programmaticScroll = true;
    wrap.scrollTo({ top: target, behavior: 'auto' });
  };

  ScorePlayer.prototype.clearHighlight = function () {
    if (this.lastHl) { this.lastHl.forEach(function (el) { el.classList.remove('mt-hl'); }); this.lastHl = null; }
    if (this.cursor) this.cursor.style.display = 'none';
  };

  ScorePlayer.prototype.updateKeyboard = function (ms) {
    if (!this.kb) return;
    var active = [];
    var notes = this.notes;
    /* notes are sorted by start; scan a window around the current time */
    var i = lowerBound(notes, 'startMs', ms - 8000);
    for (; i < notes.length && notes[i].startMs <= ms; i++) {
      var n = notes[i];
      if (ms < n.startMs + n.durMs) active.push(n.midi);
    }
    this.kb.setActive(active);
  };

  /* ---------- Lifecycle ---------- */

  ScorePlayer.prototype.destroy = function () {
    this.stopEngine();
    var i = registry.indexOf(this);
    if (i >= 0) registry.splice(i, 1);
    this.host.innerHTML = '';
  };

  ScorePlayer.destroyAll = function () {
    registry.slice().forEach(function (p) { p.destroy(); });
  };

  ScorePlayer.pauseAll = function () {
    registry.forEach(function (p) { if (p.playing) p.pause(); });
  };

  /* Build a standard MIDI file from ABC (works offline; abcjs does the conversion). */
  ScorePlayer.midiBlob = function (abc) {
    var out = window.ABCJS.synth.getMidiFile(abc, { midiOutputType: 'binary', chordsOff: true });
    var bytes = Array.isArray(out) && !(out instanceof Uint8Array) ? out[0] : out;
    return new Blob([new Uint8Array(bytes)], { type: 'audio/midi' });
  };

  window.MT.ScorePlayer = ScorePlayer;
})();
