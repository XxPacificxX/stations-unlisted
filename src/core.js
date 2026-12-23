// Shared helpers: seeded random, the programme clock, music patterns and drawing.
// Everything a station broadcasts is a pure function of the clock, so stations
// carry on whether or not anyone is listening, and a given slot always sounds the same.

const STATIONS = [];           // filled by the stations-*.js files
const LISTENER = { found: 0 }; // what a very few signals know about you

function seeded(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const one = (r, list) => list[Math.floor(r() * list.length)];
function some(r, list, n) {
  const pool = [...list], out = [];
  while (out.length < n && pool.length) out.push(pool.splice(Math.floor(r() * pool.length), 1)[0]);
  return out;
}

// --- Programmes -----------------------------------------------------------
const CYCLE = 150;
const lineTime = (text) => 1.6 + text.length * 0.072;

function programme(station, cycle) {
  const r = seeded(cycle * 7919 + Math.round(station.freq * 10) * 104729);
  const parts = [], lines = [];
  const say = (kind, label, at, texts) => {
    const start = at;
    for (const text of texts) { lines.push({ kind, at, end: at + lineTime(text), text }); at += lineTime(text); }
    parts.push({ kind, label, start, end: at });
    return at;
  };
  if (station.hidden) say('hidden', '', 5, station.talk(r));
  else {
    say('ident', '', 3, [one(r, station.idents)]);
    let end = say('weather', 'Weather report', 20, station.weather(r));
    end = say('shipping', 'Shipping news', end + 14, station.shipping(r, some(r, station.ships, 3)));
    say('extra', station.extra.label, end + 14, station.extra.lines(r));
  }
  return { cycle, parts, lines };
}

const programmes = new Map();
function onAir(station, seconds) {
  const t = seconds + station.freq * 37, cycle = Math.floor(t / CYCLE), at = t - cycle * CYCLE;
  let p = programmes.get(station.id);
  if (!p || p.cycle !== cycle) programmes.set(station.id, (p = programme(station, cycle)));
  const line = p.lines.find((l) => at >= l.at && at < l.end) || null;
  const next = p.parts.find((x) => x.label && x.start > at);
  return {
    line, key: line && `${station.id}/${cycle}/${line.at}`, late: line ? at - line.at : 0,
    label: line ? p.parts.find((x) => at >= x.start && at < x.end).label : '',
    next: station.hidden ? null : next ? { label: next.label, wait: next.start - at } : { label: 'Weather report', wait: CYCLE - at + 20 },
  };
}

// --- Music patterns -------------------------------------------------------
const hz = (note) => 440 * 2 ** ((note - 69) / 12);
const mod = (a, n) => ((a % n) + n) % n;

// Two short phrases per tune, played A A B A, so it sounds written and not merely random.
const tunes = new Map();
function phrase(id, block, slots, c) {
  const letter = [0, 0, 1, 0][mod(block, 4)], tune = Math.floor(block / 4), key = `${id}/${tune}/${letter}`;
  if (tunes.has(key)) return tunes.get(key);
  if (tunes.size > 60) tunes.clear();
  const r = seeded(tune * 6151 + letter * 389 + [...id].reduce((s, ch) => s * 31 + ch.charCodeAt(0), 7)), notes = [];
  let d = Math.round((c.low + c.high) / 2);
  for (let i = 0; i < slots; i++) {
    const strong = i % c.per === 0;
    if (!strong && r() > c.density) { notes.push(null); continue; }
    d += Math.round((r() - 0.5) * 5);
    if (d < c.low) d = c.low + 1;
    if (d > c.high) d = c.high - 1;
    if (strong) while (![0, 2, 4].includes(mod(d - c.chords[Math.floor(i / c.per)], c.scale.length))) d--;
    notes.push(d);
  }
  tunes.set(key, notes);
  return notes;
}

// song({ step, per, chords, scale, low, high, density }, play)
// play gets: the sound engine, where to send notes, the time, and what is due on this step.
function song(c, play) {
  const slots = c.per * c.chords.length;
  return {
    step: c.step, level: c.level || 1,
    play(a, out, i, at, id) {
      const slot = mod(i, slots), bar = Math.floor(slot / c.per), block = Math.floor(i / slots);
      play(a, out, at, {
        i, slot, bar, block, beat: slot % c.per, chord: c.chords[bar],
        tune: phrase(id, block, slots, c)[slot],
        note: (root, d) => root + c.scale[mod(d, c.scale.length)] + 12 * Math.floor(d / c.scale.length),
      });
    },
  };
}

// --- Drawing --------------------------------------------------------------
const VIEW_W = 480, VIEW_H = 200;
function sky(g, ...colours) {
  const s = g.createLinearGradient(0, 0, 0, VIEW_H);
  colours.forEach((c, i) => s.addColorStop(i / (colours.length - 1), c));
  g.fillStyle = s; g.fillRect(0, 0, VIEW_W, VIEW_H);
}
function shape(g, colour, points) {
  g.fillStyle = colour; g.beginPath();
  points.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  g.closePath(); g.fill();
}
function hill(g, colour, points, floor = VIEW_H) { // a smooth line of ground, filled to the floor
  g.fillStyle = colour; g.beginPath(); g.moveTo(points[0][0], floor); g.lineTo(...points[0]);
  for (let i = 1; i < points.length - 1; i++) g.quadraticCurveTo(...points[i], (points[i][0] + points[i + 1][0]) / 2, (points[i][1] + points[i + 1][1]) / 2);
  g.lineTo(...points.at(-1)); g.lineTo(points.at(-1)[0], floor); g.fill();
}
function line(g, colour, width, points) {
  g.strokeStyle = colour; g.lineWidth = width; g.beginPath();
  points.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke();
}
function disc(g, colour, x, y, r) { g.fillStyle = colour; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
function oval(g, colour, x, y, rx, ry, turn = 0) { g.fillStyle = colour; g.beginPath(); g.ellipse(x, y, rx, ry, turn, 0, 7); g.fill(); }
function box(g, colour, x, y, w, h) { g.fillStyle = colour; g.fillRect(x, y, w, h); }
function at(g, x, y, k, draw) { g.save(); g.translate(x, y); g.scale(k, k); draw(); g.restore(); }
