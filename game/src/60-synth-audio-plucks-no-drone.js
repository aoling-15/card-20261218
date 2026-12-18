// Synthesised audio: short plucks, chimes and thuds only. There is
// deliberately NO looping background drone — the eclipse is quiet
// between actions. M mutes. Audio starts on first user gesture.
'use strict';
U.audio = {
  ctx: null, muted: false,
  ensure() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
    return this.ctx;
  },
  tone(freq, dur = 0.14, type = 'triangle', gain = 0.08, slide = 0) {
    if (this.muted || !this.ensure()) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type; osc.frequency.setValueAtTime(freq, t);
    if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), t + dur);
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g).connect(this.ctx.destination);
    osc.start(t); osc.stop(t + dur + 0.02);
  },
  play(face) { face === 'sun' ? this.tone(660, 0.12, 'triangle', 0.07, 220) : this.tone(392, 0.16, 'sine', 0.08, -80); },
  hit() { this.tone(140, 0.12, 'square', 0.05, -60); },
  block() { this.tone(240, 0.1, 'sine', 0.07, 60); },
  flip() { this.tone(520, 0.2, 'sine', 0.07, 420); setTimeout(() => this.tone(780, 0.18, 'sine', 0.06, -300), 90); },
  eclipse() { [330, 440, 554, 659].forEach((f, i) => setTimeout(() => this.tone(f, 0.3, 'sine', 0.07), i * 110)); },
  hurt() { this.tone(110, 0.2, 'sawtooth', 0.06, -40); },
  win() { [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => this.tone(f, 0.32, 'triangle', 0.08), i * 140)); },
  lose() { [392, 330, 262, 196].forEach((f, i) => setTimeout(() => this.tone(f, 0.36, 'sine', 0.08), i * 170)); },
  coin() { this.tone(988, 0.08, 'square', 0.04); setTimeout(() => this.tone(1319, 0.14, 'square', 0.04), 70); },
};
