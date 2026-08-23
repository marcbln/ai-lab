// Procedural audio engine (Web Audio API, no asset files required).
// Classic script: defines global `AudioManager`.
// Browsers block audio until a user gesture, so the context is created lazily
// on the first interaction; the mute toggle is honoured independently.
class AudioManager {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.muted = false;
    this.started = false;
    this.pad = null; // { gain, stop() }
    this.reverb = null;

    // One ambient pad per chapter (root frequencies in Hz, a soft chord).
    this.ambient = [
      { notes: [110.0, 130.81, 164.81], type: "sine", cutoff: 900 }, // Wald — A minor, dark
      { notes: [130.81, 164.81, 196.0], type: "triangle", cutoff: 1400 }, // Häuschen — C major, warm
      { notes: [146.83, 174.61, 220.0], type: "sawtooth", cutoff: 700 }, // Ofen — D minor, tense
      { notes: [174.61, 220.0, 261.63], type: "triangle", cutoff: 1800 }, // See — F major, bright
    ];
  }

  ensure() {
    if (this.ctx) return;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    this.ctx = new Ctx();
    this.master = this.ctx.createGain();
    this.master.gain.value = this.muted ? 0 : 0.45;
    this.master.connect(this.ctx.destination);
  }

  // Call from a user-gesture handler to satisfy autoplay policies.
  start() {
    this.ensure();
    if (!this.ctx) return;
    if (this.ctx.state === "suspended") this.ctx.resume();
    this.started = true;
  }

  setMuted(m) {
    this.muted = m;
    if (this.master) {
      const now = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.linearRampToValueAtTime(m ? 0 : 0.45, now + 0.25);
    }
  }

  toggleMute() {
    this.setMuted(!this.muted);
    return this.muted;
  }

  // ── Ambient pad that follows the current chapter ──
  setChapter(i) {
    this.ensure();
    if (!this.ctx) return;
    if (this.ctx.state === "suspended") this.ctx.resume();

    const cfg = this.ambient[i] || this.ambient[0];
    const now = this.ctx.currentTime;

    // Fade out and tear down the previous pad.
    if (this.pad) {
      const old = this.pad;
      old.gain.gain.cancelScheduledValues(now);
      old.gain.gain.setValueAtTime(old.gain.gain.value, now);
      old.gain.gain.linearRampToValueAtTime(0.0001, now + 1.4);
      old.stop(now + 1.5);
      this.pad = null;
    }

    const padGain = this.ctx.createGain();
    padGain.gain.value = 0.0001;
    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = cfg.cutoff;
    filter.Q.value = 0.6;
    padGain.connect(filter);
    filter.connect(this.master);

    // Slow filter sweep for gentle movement.
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.frequency.value = 0.06;
    lfoGain.gain.value = cfg.cutoff * 0.35;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();

    const oscs = [];
    cfg.notes.forEach((f, idx) => {
      const o1 = this.ctx.createOscillator();
      o1.type = cfg.type;
      o1.frequency.value = f;
      const o2 = this.ctx.createOscillator();
      o2.type = cfg.type;
      o2.frequency.value = f;
      o2.detune.value = 6; // slight chorus
      const g = this.ctx.createGain();
      g.gain.value = 1 / cfg.notes.length;
      o1.connect(g);
      o2.connect(g);
      g.connect(padGain);
      o1.start();
      o2.start();
      oscs.push(o1, o2);
    });

    padGain.gain.linearRampToValueAtTime(0.5, now + 2.0);

    this.pad = {
      gain: padGain,
      stop(t) {
        oscs.forEach((o) => {
          try {
            o.stop(t);
          } catch (e) {}
        });
        try {
          lfo.stop(t);
        } catch (e) {}
      },
    };
  }

  // ── Soft bell-like chime for scene interactions ──
  chime() {
    this.ensure();
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const freqs = [880, 1320, 1760];
    freqs.forEach((f, idx) => {
      const o = this.ctx.createOscillator();
      o.type = "sine";
      o.frequency.value = f;
      const g = this.ctx.createGain();
      const peak = 0.22 / (idx + 1);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(peak, now + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 1.1);
      o.connect(g);
      g.connect(this.master);
      o.start(now);
      o.stop(now + 1.2);
    });
  }

  // ── Soft tick for UI nav ──
  click() {
    this.ensure();
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const o = this.ctx.createOscillator();
    o.type = "triangle";
    o.frequency.value = 520;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.12, now + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
    o.connect(g);
    g.connect(this.master);
    o.start(now);
    o.stop(now + 0.14);
  }
}
