/* A small polyphonic piano-like synthesizer built on the Web Audio API.
   No samples, no network: additive partials + a brightness-decaying low-pass filter
   + a piano-style multi-stage envelope. Good enough to hear voice leading clearly. */
(function () {
  'use strict';

  function PianoSynth() {
    this.ctx = null;
    this.master = null;
    this.voices = new Set();
    this.volume = 0.9;
  }

  PianoSynth.prototype.ensure = function () {
    if (!this.ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.volume;
      var comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -16;
      comp.knee.value = 18;
      comp.ratio.value = 3.5;
      comp.attack.value = 0.004;
      comp.release.value = 0.25;
      this.master.connect(comp);
      comp.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') { try { this.ctx.resume(); } catch (e) { /* ignore */ } }
    return this.ctx;
  };

  PianoSynth.prototype.now = function () { return this.ensure().currentTime; };

  PianoSynth.prototype.setVolume = function (v) {
    this.volume = v;
    if (this.master) this.master.gain.setTargetAtTime(v, this.ctx.currentTime, 0.02);
  };

  /* Schedule one note.
     midi: MIDI note number, when: AudioContext time, dur: seconds (written length),
     vel: 0..1, release: seconds of tail after the written end (emulates pedal/legato). */
  PianoSynth.prototype.note = function (midi, when, dur, vel, release) {
    var ctx = this.ensure();
    vel = Math.max(0.05, Math.min(1, vel == null ? 0.8 : vel));
    release = release == null ? 0.3 : release;
    var f = 440 * Math.pow(2, (midi - 69) / 12);
    if (when < ctx.currentTime) when = ctx.currentTime + 0.001;

    var env = ctx.createGain();
    var filt = ctx.createBiquadFilter();
    filt.type = 'lowpass';
    filt.Q.value = 0.6;
    var bright = Math.min(14000, Math.max(1500, f * (5.5 + 2 * vel)));
    var dark = Math.min(8000, Math.max(500, f * 1.8));
    filt.frequency.setValueAtTime(bright, when);
    filt.frequency.exponentialRampToValueAtTime(dark, when + 0.9 + dur * 0.25);
    env.connect(filt);
    filt.connect(this.master);

    /* Partials: [ratio, level, type]. Higher notes get fewer/softer partials. */
    var partials = [[1, 1.0, 'triangle'], [2, 0.42, 'sine'], [3, 0.19, 'sine'], [4, 0.09, 'sine'], [5.01, 0.045, 'sine']];
    var oscs = [];
    var end = when + dur;
    var tailEnd = end + release + 0.9;
    for (var i = 0; i < partials.length; i++) {
      var p = partials[i];
      if (f * p[0] > 15000) continue;
      var o = ctx.createOscillator();
      o.type = p[2];
      o.frequency.value = f * p[0];
      if (i === 0) o.detune.value = (Math.random() - 0.5) * 3;
      var g = ctx.createGain();
      /* upper partials decay faster, like a struck string */
      var lvl = p[1] * (i === 0 ? 1 : Math.pow(0.85, Math.max(0, (midi - 48) / 12)));
      g.gain.setValueAtTime(lvl, when);
      if (i > 0) g.gain.setTargetAtTime(lvl * 0.25, when + 0.05, 0.35 + 0.2 / p[0]);
      o.connect(g);
      g.connect(env);
      o.start(when);
      o.stop(tailEnd);
      oscs.push(o);
    }

    /* Loudness: velocity, and a gentle roll-off for very high / very low notes. */
    var peak = 0.34 * vel * Math.pow(0.5, Math.max(0, midi - 74) / 20) * Math.pow(0.5, Math.max(0, 40 - midi) / 24);
    env.gain.setValueAtTime(0.0001, when);
    env.gain.linearRampToValueAtTime(peak, when + 0.006);
    env.gain.setTargetAtTime(peak * 0.55, when + 0.006, 0.09);      /* hammer transient decay */
    env.gain.setTargetAtTime(peak * 0.16, when + 0.25, 1.6);        /* long piano-like decay */
    env.gain.setTargetAtTime(0.0001, end, Math.max(0.03, release / 3.2)); /* release */

    var voice = { env: env, oscs: oscs, end: tailEnd };
    this.voices.add(voice);
    var self = this;
    oscs[0].onended = function () { self.voices.delete(voice); try { env.disconnect(); filt.disconnect(); } catch (e) { /* ignore */ } };
    return voice;
  };

  /* Quickly fade and kill everything that is sounding or scheduled. */
  PianoSynth.prototype.stopAll = function () {
    if (!this.ctx) return;
    var t = this.ctx.currentTime;
    this.voices.forEach(function (v) {
      try {
        v.env.gain.cancelScheduledValues(t);
        v.env.gain.setValueAtTime(v.env.gain.value, t);
        v.env.gain.setTargetAtTime(0.0001, t, 0.015);
        v.oscs.forEach(function (o) { try { o.stop(t + 0.12); } catch (e) { /* already stopped */ } });
      } catch (e) { /* ignore */ }
    });
    this.voices.clear();
  };

  /* Play a single note immediately (used by the interactive keyboard / chord lab). */
  PianoSynth.prototype.tap = function (midi, dur, vel) {
    var t = this.now() + 0.01;
    return this.note(midi, t, dur || 0.6, vel || 0.8, 0.4);
  };

  window.MT.synth = new PianoSynth();
})();
