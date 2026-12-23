// Four hidden signals. Full version only. Much narrower than a station, and never marked
// on the dial until you have found them. Two of them only transmit under certain conditions.

const HIDDEN = [
  {
    id: 'clock', hidden: true, freq: 171.6, name: 'The long clock', about: 'counting something, though not hours',
    clue: 'Below Evenholt, something is being counted.', awake: () => true,
    voice: { pitch: 0.75, rate: 0.75, hz: 98 },
    talk(r) {
      const n = 2 + Math.floor(r() * 9), said = ['two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven'][n - 2];
      return [`At the third stroke, it will be ${said} apples past the harvest.`, `At the third stroke, it will be the moment after ${one(r, ['the door closed', 'the band stopped', 'you put your keys down', 'the first snow'])}.`, 'At the third stroke, it will be now. Thank you for waiting.'];
    },
    song: song({ step: 0.5, per: 8, chords: [0, 0], scale: [0, 2, 4, 5, 7, 9, 11], low: 5, high: 9, density: 0 }, (a, out, at, { i, slot }) => {
      a.mallet(out, i % 2 ? 84 : 91, at, 0.08, 0.16);
      if (slot === 0) a.bell(out, 57, at, 3.4, 0.12);
    }),
    view(g, t) {
      sky(g, '#54243f', '#a8545a');
      disc(g, '#2b1426', 240, 104, 92); disc(g, '#fff1d9', 240, 104, 84);
      for (let i = 0; i < 17; i++) { const a = (i / 17) * Math.PI * 2; line(g, '#2b1426', i % 3 ? 2 : 4, [[240 + 70 * Math.sin(a), 104 - 70 * Math.cos(a)], [240 + 78 * Math.sin(a), 104 - 78 * Math.cos(a)]]); }
      const s = Math.floor(t * 2) * 0.13, m = t * 0.03; g.lineCap = 'round';
      line(g, '#2b1426', 6, [[240, 104], [240 + 40 * Math.sin(m), 104 - 40 * Math.cos(m)]]); line(g, '#2b1426', 4, [[240, 104], [240 - 58 * Math.sin(m * 3), 104 - 58 * Math.cos(m * 3)]]); line(g, '#d3203f', 2, [[240, 104], [240 + 66 * Math.sin(s), 104 - 66 * Math.cos(s)]]); g.lineCap = 'butt'; disc(g, '#d3203f', 240, 104, 5);
    },
  },
  {
    id: 'other', hidden: true, freq: 222.9, name: 'Someone else’s wireless', about: 'another listener, turning another dial',
    clue: 'Between the city and the forest, someone is listening back.', awake: () => true,
    voice: { pitch: 1.15, rate: 0.9, hz: 185 },
    talk: (r) => ['Hello? Is that a person, or another weather report?',
      `I have been turning this dial since ${one(r, ['the clocks changed', 'supper', 'I was nine', 'the rain started'])}. I have found ${LISTENER.found > 11 ? 'twelve stations. Have you found them all as well?' : 'twelve stations so far. You will like the ones you have not met yet.'}`,
      one(r, ['There is one that only sings after dark. I leave the window open for it.', 'My favourite is the island. It said good night to me once, by accident.', 'If you hear a clock, do not count along.']),
      one(r, ['Anyway. It is nice to know you are there.', 'I will leave the light on. Good night.', 'Keep turning. I will wave when we pass.'])],
    song: song({ step: 0.4, per: 8, chords: [0, 3], scale: [0, 2, 4, 7, 9], low: 5, high: 10, density: 0.3, level: 1.3 }, (a, out, at, { beat, chord, tune, note }) => {
      if (beat === 0) a.mallet(out, note(45, chord), at, 2, 0.1);
      if (tune !== null) a.flute(out, note(60, tune - 2), at, 0.4, 0.08); // humming to themselves
    }),
    view(g, t) {
      sky(g, '#1d2a4d', '#31456b');
      for (let i = 0; i < 40; i++) line(g, '#6f86ad', 1, [[(i * 41 + t * 20) % 500, mod(i * 57 + t * 90, 220) - 10], [((i * 41 + t * 20) % 500) - 3, mod(i * 57 + t * 90, 220)]]);
      box(g, '#141c36', 150, 0, 180, 200); box(g, '#ffcf7d', 172, 36, 136, 118); box(g, '#f2a85c', 172, 120, 136, 34);
      box(g, '#7a3b52', 252, 96, 46, 30); box(g, '#fff1d9', 258, 101, 24, 9); disc(g, '#fff1d9', 290, 113, 5); box(g, '#5a2c34', 196, 126, 112, 6);
      disc(g, '#3a2036', 218, 86, 15); hill(g, '#3a2036', [[190, 126], [196, 106], [218, 100], [240, 106], [248, 126]], 127); line(g, '#3a2036', 7, [[236, 112], [262, 118 + Math.sin(t)]]);
      line(g, '#141c36', 6, [[240, 36], [240, 154]]); line(g, '#141c36', 5, [[172, 92], [308, 92]]); box(g, '#e9ddc6', 164, 154, 152, 8);
    },
  },
  {
    id: 'tone', hidden: true, freq: 245.2, name: 'The tone', about: 'a test signal that taught itself to sing',
    clue: 'Above Quorrel Flats, one of them only sings after dark.', awake: () => { const h = new Date().getHours(); return h >= 20 || h < 5; },
    voice: { pitch: 1.3, rate: 0.85, hz: 240 },
    talk: (r) => ['This is only a test.', one(r, ['This was only a test. It has been a lovely one.', 'If this had been a real song, you would have been asked to dance.', 'Do not adjust your set. It is happy.'])],
    song: song({ step: 0.45, per: 8, chords: [0, 4, 5, 3], scale: [0, 2, 4, 5, 7, 9, 11], low: 7, high: 14, density: 0.5, level: 1.2 }, (a, out, at, { beat, chord, tune, note }) => {
      if (tune !== null) a.osc('sine', hz(note(60, tune - 2)), at, at + 1.2, a.voice(out, at, 0.5, 0.12, 0.08, 0.5));
      if (beat === 0) a.osc('sine', hz(note(48, chord)), at, at + 4.4, a.voice(out, at, 2.4, 0.07, 0.5, 1.2));
    }),
    view(g, t) {
      box(g, '#2b1426', 0, 0, VIEW_W, VIEW_H);
      ['#e79a93', '#ffd23f', '#6fb3b0', '#d3203f'].forEach((c, k) => { g.strokeStyle = c; g.lineWidth = 5; g.beginPath(); for (let x = 0; x <= 480; x += 6) g.lineTo(x, 100 + (18 + k * 14) * Math.sin(x * (0.012 + k * 0.006) + t * (0.5 + k * 0.15)) * Math.sin((x / 480) * Math.PI)); g.stroke(); });
    },
  },
  {
    id: 'yours', hidden: true, freq: 267.9, name: 'The thirteenth station', about: 'a room with a radio in it',
    clue: 'One is waiting until you have found all twelve.', awake: () => LISTENER.found >= 12,
    voice: { pitch: 0.95, rate: 0.86, hz: 135 },
    talk(r) {
      const h = new Date().getHours(), when = h < 5 ? 'very late' : h < 12 ? 'morning' : h < 18 ? 'afternoon' : 'evening';
      return ['And now the weather where you are.', `It is ${when}. Indoors, ${one(r, ['warm by the radio, with one listener', 'calm, becoming calmer', 'light, from the picture window, on a hand'])}.`, `Shipping: ${STATIONS.length ? one(r, STATIONS.flatMap((s) => (s.hidden ? [] : s.ships))) : 'nobody'} sends regards, and asks if you got home.`, 'You found all of us. We did wonder if anyone would. Stay on as long as you like.'];
    },
    song: song({ step: 0.4, per: 8, chords: [0, 5, 3, 4], scale: [0, 2, 4, 5, 7, 9, 11], low: 5, high: 13, density: 0.35, level: 1.1 }, (a, out, at, { bar, beat, chord, tune, note }) => { // a little of everybody
      if (beat === 0) { a.pad(out, note(48, chord), at, 3, 0.06); a.bass(out, note(36, chord), at, 1.6, 0.2); }
      if (beat === 2 || beat === 6) a.pluck(out, note(55, chord + 2), at, 0.16);
      if (beat === 4) a.reed(out, note(55, chord + 4), at, 0.4, 0.03);
      if (tune !== null) [a.bell, a.mallet, a.vibes, a.flute][bar].call(a, out, note(67, tune - 6), at, bar === 3 ? 0.4 : 1.4, 0.09);
    }),
    view(g, t) {
      sky(g, '#e79a93', '#f3b9a4'); box(g, '#8e2f45', 0, 158, VIEW_W, 42); box(g, '#a63c52', 0, 156, VIEW_W, 4);
      box(g, '#fff1d9', 36, 26, 82, 88); box(g, '#5b7fa8', 43, 33, 68, 74); line(g, '#fff1d9', 4, [[77, 33], [77, 107]]); line(g, '#fff1d9', 4, [[43, 70], [111, 70]]); disc(g, '#fff6d8', 96, 50, 7);
      g.fillStyle = '#5e1c30'; g.beginPath(); g.roundRect(148, 152, 188, 12, 6); g.fill(); g.fillStyle = '#4a1a3c'; g.beginPath(); g.roundRect(150, 34, 184, 126, 14); g.fill(); g.fillStyle = '#2b1426'; g.beginPath(); g.roundRect(160, 43, 164, 58, 6); g.fill();
      const k = Math.floor(t / 6) % 3; box(g, ['#5b5aa6', '#e8657a', '#2c6f7c'][k], 163, 46, 158, 52); disc(g, '#ffe9c9', 285, 62, 9); shape(g, ['#f2e6fa', '#fbeee0', '#c98f6e'][k], [[163, 86], [321, 80], [321, 98], [163, 98]]);
      box(g, '#fff1d9', 160, 105, 164, 9); box(g, '#d3203f', 200 + 40 * Math.sin(t * 0.2), 104, 2.5, 11); disc(g, '#c9a878', 242, 136, 19); disc(g, '#f6dfb6', 242, 136, 15); const a = 1.1 * Math.sin(t * 0.2); disc(g, '#d3203f', 242 + 10 * Math.sin(a), 136 - 10 * Math.cos(a), 2.5);
      box(g, '#fff1d9', 376, 134, 26, 24); g.strokeStyle = '#fff1d9'; g.lineWidth = 4; g.beginPath(); g.arc(404, 146, 7, -1.5, 1.5); g.stroke();
      g.globalAlpha = 0.6; g.strokeStyle = '#fff6ea'; g.lineWidth = 2.5; for (let i = 0; i < 2; i++) { g.beginPath(); for (let y = 0; y < 26; y += 3) g.lineTo(384 + i * 9 + 3 * Math.sin(y * 0.25 + t * 1.2 + i), 130 - y); g.stroke(); } g.globalAlpha = 1;
    },
  },
];
