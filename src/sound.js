// All sound is made here, live, with the Web Audio API. There are no recordings or samples.

class RadioSound {
  constructor(stations) {
    this.stations = stations;
    this.volume = 0.45;
    this.levels = { music: 1, voice: 1, static: 1 };
    this.fade = 1; // brought down gently by the sleep timer
    this.spoken = true;
    this.on = false;
    this.lastKey = null;
    this.last = {};
  }

  async start() {
    if (!this.ctx) this.build();
    await this.ctx.resume();
    this.base = Date.now() / 1000 - this.ctx.currentTime;
    this.stations.forEach((s) => (this.last[s.id] = null));
    this.on = true;
    this.setVolume(this.volume);
  }

  stop() {
    this.on = false;
    this.hush();
    if (!this.ctx) return;
    this.master.gain.setTargetAtTime(0, this.ctx.currentTime, 0.04);
    setTimeout(() => { if (!this.on) this.ctx.suspend(); }, 250);
  }

  build() {
    const c = (this.ctx = new (window.AudioContext || window.webkitAudioContext)());
    this.master = c.createGain();
    this.master.gain.value = 0;
    // A limiter plus a fixed ceiling: nothing on the dial can jump out at the listener.
    const limit = c.createDynamicsCompressor();
    limit.threshold.value = -16; limit.ratio.value = 16; limit.attack.value = 0.003; limit.release.value = 0.2;
    const ceiling = c.createGain();
    ceiling.gain.value = 0.7;
    this.master.connect(limit).connect(ceiling).connect(c.destination);
    this.out = ceiling;

    this.noise = this.makeNoise();
    const hiss = c.createBufferSource();
    hiss.buffer = this.noise; hiss.loop = true;
    const tone = c.createBiquadFilter();
    tone.type = 'lowpass'; tone.frequency.value = 3400;
    this.hiss = c.createGain(); this.hiss.gain.value = 0.3;
    hiss.connect(tone).connect(this.hiss).connect(this.master);
    hiss.start();

    // The whistle an old set makes as you slide on to a station.
    this.whistle = c.createOscillator();
    this.whistleGain = c.createGain(); this.whistleGain.gain.value = 0;
    this.whistle.connect(this.whistleGain).connect(this.master);
    this.whistle.start();

    this.bus = {};
    for (const s of this.stations) {
      const input = c.createGain(), duck = c.createGain(), high = c.createBiquadFilter(),
        low = c.createBiquadFilter(), gain = c.createGain(), talk = c.createGain();
      high.type = 'highpass'; high.frequency.value = 130;
      low.type = 'lowpass'; low.frequency.value = 4200;
      gain.gain.value = 0;
      input.connect(duck).connect(high);
      talk.connect(high);
      high.connect(low).connect(gain).connect(this.master);
      const echo = c.createDelay(1), feed = c.createGain(), wet = c.createGain();
      echo.delayTime.value = 0.37; feed.gain.value = 0.42; wet.gain.value = s.echo ?? 0.22;
      input.connect(echo); echo.connect(feed).connect(echo); echo.connect(wet).connect(duck);
      this.bus[s.id] = { input, duck, low, gain, talk };
    }
    this.plucks = new Map();
  }

  makeNoise() {
    const c = this.ctx, n = c.sampleRate * 5, buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0);
    let brown = 0, crack = 0;
    for (let i = 0; i < n; i++) {
      const w = Math.random() * 2 - 1;
      brown = (brown + 0.03 * w) / 1.03;
      if (Math.random() < 0.00012) crack = 0.5 * (Math.random() < 0.5 ? -1 : 1);
      crack *= 0.985;
      const swell = 0.75 + 0.25 * Math.sin((i / n) * Math.PI * 6);
      d[i] = (w * 0.32 + brown * 2.2) * swell + crack * w;
    }
    return buf;
  }

  setVolume(v) {
    this.volume = v;
    if (this.on) this.master.gain.setTargetAtTime(v * v * 1.6 * this.fade, this.ctx.currentTime, 0.05);
  }

  // signals: { stationId: 0..1 }, offsets: { stationId: how far off tune, in kHz }
  tune(signals, offsets) {
    if (!this.on) return;
    const t = this.ctx.currentTime;
    let best = 0, near = null;
    for (const s of this.stations) {
      const v = signals[s.id], b = this.bus[s.id];
      b.gain.gain.setTargetAtTime(v ** 1.3, t, 0.06);
      b.low.frequency.setTargetAtTime(700 + 4300 * v * v, t, 0.06);
      if (v > best) { best = v; near = s; }
    }
    this.hiss.gain.setTargetAtTime((0.02 + 0.3 * (1 - best) ** 1.2) * this.levels.static, t, 0.06);
    const edge = best > 0.02 && best < 0.93 ? Math.sin(Math.PI * best) * 0.035 * this.levels.static : 0;
    this.whistleGain.gain.setTargetAtTime(edge, t, 0.05);
    if (near) this.whistle.frequency.setTargetAtTime(120 + Math.abs(offsets[near.id]) * 540, t, 0.04);
  }

  // Called often. Queues the notes and speech that fall due in the next moment.
  tick(signals) {
    if (!this.on) return;
    const now = this.ctx.currentTime, ahead = document.hidden ? 1.8 : 0.35;
    let speaking = false;
    for (const s of this.stations) {
      if (signals[s.id] < 0.02) { this.last[s.id] = null; continue; }
      const song = s.song, wall = this.base + now;
      let from = this.last[s.id] ?? Math.ceil(wall / song.step) - 1;
      const to = Math.floor((wall + ahead) / song.step);
      from = Math.max(from, Math.floor(wall / song.step));
      for (let i = from + 1; i <= to; i++) song.play(this, this.bus[s.id].input, i, i * song.step - this.base, s.id);
      this.last[s.id] = Math.max(from, to);

      const air = onAir(s, Date.now() / 1000);
      this.bus[s.id].duck.gain.setTargetAtTime((air.line ? 0.3 : 1) * song.level * this.levels.music, now, 0.5);
      if (air.line && signals[s.id] > 0.45) {
        speaking = true;
        if (air.key !== this.lastKey) {
          const fresh = air.late < 1.5;
          this.lastKey = air.key;
          if (fresh) this.say(s, air.line, signals[s.id]);
        }
      }
    }
    // Tuning away cuts the announcer off; a natural end lets the last word finish.
    if (!speaking && this.lastKey && Object.values(signals).every((v) => v <= 0.45)) this.hush();
  }

  localVoices() {
    // Only voices that live on the listener's device, so no text is sent anywhere.
    return 'speechSynthesis' in window
      ? speechSynthesis.getVoices().filter((v) => v.localService && /^en/i.test(v.lang)) : [];
  }

  say(station, line, signal) {
    const voices = this.localVoices();
    if (!this.spoken || !voices.length) return this.murmur(station, line);
    const u = new SpeechSynthesisUtterance(line.text);
    u.voice = voices[this.stations.indexOf(station) % voices.length];
    u.lang = u.voice.lang;
    u.pitch = station.voice.pitch; u.rate = station.voice.rate;
    u.volume = Math.min(1, this.volume * 1.3 * signal * this.fade * this.levels.voice);
    speechSynthesis.speak(u);
  }

  hush() {
    this.lastKey = null;
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    if (this.babble) { try { this.babble.stop(); } catch {} this.babble = null; }
  }

  // A wordless announcer: a buzz pushed through two moving vowel filters.
  murmur(station, line) {
    const c = this.ctx, r = seeded(line.text.length * 977 + station.freq);
    const osc = c.createOscillator(), env = c.createGain(), f1 = c.createBiquadFilter(), f2 = c.createBiquadFilter(), mix = c.createGain();
    osc.type = 'sawtooth'; f1.type = f2.type = 'bandpass'; f1.Q.value = 6; f2.Q.value = 9;
    env.gain.value = 0; mix.gain.value = 1.5 * this.levels.voice;
    osc.connect(env); env.connect(f1).connect(mix); env.connect(f2).connect(mix); mix.connect(this.bus[station.id].talk);
    let t = c.currentTime + 0.05;
    const stop = t + (line.end - line.at) - 1.1, vowels = [[700, 1200], [400, 2000], [300, 2300], [450, 900], [330, 800], [600, 1700]];
    for (const word of line.text.split(' ')) {
      for (let i = 0; i < Math.max(1, Math.round(word.length / 3)) && t < stop; i++) {
        const d = 0.13 + r() * 0.07, [a, b] = one(r, vowels);
        osc.frequency.setTargetAtTime(station.voice.hz * (0.92 + r() * 0.2), t, 0.03);
        f1.frequency.setTargetAtTime(a, t, 0.025); f2.frequency.setTargetAtTime(b, t, 0.025);
        env.gain.setTargetAtTime(0.5, t, 0.02); env.gain.setTargetAtTime(0.04, t + d * 0.65, 0.025);
        t += d;
      }
      const pause = /[.,:]$/.test(word) ? 0.3 : 0.03;
      env.gain.setTargetAtTime(0, t, 0.02); t += pause;
    }
    osc.start(); osc.stop(t + 0.2);
    this.babble = osc;
  }

  // Instruments
  voice(out, at, dur, gain, attack, release) {
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(gain, at + attack);
    g.gain.setValueAtTime(gain, Math.max(at + attack, at + dur));
    g.gain.exponentialRampToValueAtTime(0.0001, Math.max(at + attack, at + dur) + release);
    g.connect(out);
    return g;
  }
  osc(type, hz, at, end, to, detune = 0) {
    const o = this.ctx.createOscillator();
    o.type = type; o.frequency.value = hz; o.detune.value = detune;
    o.connect(to); o.start(at); o.stop(end);
    return o;
  }
  reed(out, note, at, dur, gain) {
    const g = this.voice(out, at, dur, gain, 0.05, 0.12), f = this.ctx.createBiquadFilter();
    f.type = 'lowpass'; f.frequency.value = 1900; f.connect(g);
    for (const d of [-9, 8]) this.osc('sawtooth', hz(note), at, at + dur + 0.2, f, d);
  }
  bell(out, note, at, dur, gain) {
    const g = this.voice(out, at, 0.01, gain, 0.004, dur), h = hz(note);
    const mod = this.ctx.createGain();
    mod.gain.setValueAtTime(h * 1.8, at); mod.gain.exponentialRampToValueAtTime(1, at + dur * 0.5);
    const o = this.osc('sine', h, at, at + dur + 0.1, g);
    this.osc('sine', h * 3.51, at, at + dur + 0.1, mod); mod.connect(o.frequency);
  }
  pad(out, note, at, dur, gain) {
    const g = this.voice(out, at, dur * 0.6, gain, dur * 0.4, dur * 0.6);
    for (const d of [-5, 6]) this.osc('triangle', hz(note), at, at + dur * 1.3, g, d);
  }
  bass(out, note, at, dur, gain) {
    this.osc('triangle', hz(note), at, at + dur + 0.3, this.voice(out, at, dur * 0.4, gain, 0.01, dur * 0.6));
  }
  pluck(out, note, at, gain) {
    // A plucked string: a burst of noise circling in a delay that slowly softens it.
    const c = this.ctx;
    if (!this.plucks.has(note)) {
      const rate = c.sampleRate, n = Math.round(rate * 2.2), buf = c.createBuffer(1, n, rate), d = buf.getChannelData(0),
        p = Math.round(rate / hz(note)), r = seeded(note);
      for (let i = 0; i < p; i++) d[i] = r() * 2 - 1;
      for (let i = p + 1; i < n; i++) d[i] = 0.497 * (d[i - p] + d[i - p - 1]);
      for (let i = 0; i < 2000; i++) d[n - 1 - i] *= i / 2000;
      this.plucks.set(note, buf);
    }
    const s = c.createBufferSource(), g = c.createGain();
    s.buffer = this.plucks.get(note); g.gain.value = gain;
    s.connect(g).connect(out); s.start(at);
  }
  brush(out, at, gain) {
    const s = this.ctx.createBufferSource(), f = this.ctx.createBiquadFilter();
    s.buffer = this.noise; f.type = 'highpass'; f.frequency.value = 3000;
    s.connect(f).connect(this.voice(out, at, 0.02, gain, 0.01, 0.12)); s.start(at, 1); s.stop(at + 0.3);
  }
  mallet(out, note, at, dur, gain) { // wood and tin: marimba, kalimba, soft keys
    const h = hz(note), end = at + dur + 0.1;
    this.osc('sine', h, at, end, this.voice(out, at, 0.01, gain, 0.004, dur));
    this.osc('sine', h * 3.98, at, end, this.voice(out, at, 0.005, gain * 0.28, 0.002, dur * 0.22));
  }
  vibes(out, note, at, dur, gain) {
    const g = this.voice(out, at, 0.05, gain, 0.006, dur), w = this.ctx.createGain(), depth = this.ctx.createGain(), end = at + dur + 0.2;
    w.gain.value = 0.75; depth.gain.value = 0.25; w.connect(g);
    this.osc('sine', 5.2, at, end, depth); depth.connect(w.gain);
    this.osc('sine', hz(note), at, end, w); this.osc('sine', hz(note) * 4, at, at + 0.4, this.voice(out, at, 0.01, gain * 0.15, 0.003, 0.3));
  }
  organ(out, note, at, dur, gain) {
    const g = this.voice(out, at, dur, gain, 0.06, 0.18);
    [[1, 1], [2, 0.5], [3, 0.25], [4, 0.18]].forEach(([k, v]) => {
      const p = this.ctx.createGain(); p.gain.value = v; p.connect(g); this.osc('sine', hz(note) * k, at, at + dur + 0.3, p, k * 2 - 4);
    });
  }
  flute(out, note, at, dur, gain) {
    const g = this.voice(out, at, dur, gain, 0.09, 0.18), end = at + dur + 0.3, wobble = this.ctx.createGain();
    wobble.gain.value = hz(note) * 0.007;
    const o = this.osc('triangle', hz(note), at, end, g); this.osc('sine', 5, at, end, wobble); wobble.connect(o.frequency);
    const s = this.ctx.createBufferSource(), f = this.ctx.createBiquadFilter();
    s.buffer = this.noise; f.type = 'bandpass'; f.frequency.value = hz(note) * 2; f.Q.value = 5;
    s.connect(f).connect(this.voice(out, at, dur * 0.4, gain * 0.7, 0.03, 0.15)); s.start(at, note % 4); s.stop(end);
  }
  spark(out, note, at, dur, gain) { // a small warm synthesiser
    const g = this.voice(out, at, 0.03, gain, 0.008, dur), f = this.ctx.createBiquadFilter();
    f.type = 'lowpass'; f.Q.value = 3; f.frequency.setValueAtTime(2600, at); f.frequency.exponentialRampToValueAtTime(350, at + dur); f.connect(g);
    this.osc('square', hz(note), at, at + dur + 0.1, f, 4);
  }
  bubble(out, at, h, gain) {
    const o = this.osc('sine', h, at, at + 0.2, this.voice(out, at, 0.04, gain, 0.01, 0.08));
    o.frequency.setValueAtTime(h, at); o.frequency.exponentialRampToValueAtTime(h * 2.2, at + 0.12);
  }
}
