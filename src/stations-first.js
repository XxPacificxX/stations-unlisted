// The first three stations. These are also the free demo.
// Every place, ship and person here is invented.

STATIONS.push({
  id: 'osmerrow', freq: 156.4, name: 'Osmerrow Harbour', about: 'where the tide goes out for days at a time',
  voice: { pitch: 0.85, rate: 0.88, hz: 112 },
  ships: ['Patient Margaret', 'Second Helping', 'Lantern Bride', 'Uncle Fathom', 'Mild Surprise', 'Nearly Home'],
  idents: [
    'This is Osmerrow Harbour. The lamp is lit and the kettle is on.',
    'You are listening to Osmerrow Harbour, from the room above the net loft.',
    'Osmerrow Harbour, broadcasting for as long as the tide stays out.',
  ],
  weather(r) {
    const [a, b] = some(r, ['the Long Mole', 'Widow Steps', 'the Lower Sands', 'Candle Point', 'the Drowned Orchard'], 2);
    return [
      'Here is the weather for Osmerrow and the sands.',
      `Fog at ${a}, ${one(r, ['thick enough to lean on', 'arriving in single file', 'smelling faintly of oranges', 'the same fog as Tuesday'])}.`,
      `At ${b}, ${one(r, ['a light wind that has forgotten which way it was going', 'rain, but only on the way home', 'sunshine until somebody mentions it', 'drizzle, with a tune in it'])}.`,
      `The tide has been out for ${one(r, ['six', 'nine', 'eleven', 'fourteen'])} days. ${one(r, ['It is expected back by supper.', 'It has sent a postcard.', 'Please stop looking for it.', 'The crabs have formed a committee.'])}`,
    ];
  },
  shipping: (r, [a, b, c]) => [
    'And now the shipping news.',
    `The ${a} is resting on the sand with ${one(r, ['forty crates of bells', 'a cargo of left boots', 'nine hundred umbrellas', 'one very large cheese'])}. ${one(r, ['The crew are playing cards.', 'The captain has started a garden.', 'All aboard are well, and bored.'])}`,
    `The ${b} came in on foot, ${one(r, ['carried by her crew', 'two days early and very pleased about it', 'with a different name than she left with'])}.`,
    `No word from the ${c}, though ${one(r, ['her bell was heard at breakfast', 'someone has been paying her harbour fees', 'the gulls seem to know something', 'her lights were seen in the orchard'])}.`,
  ],
  extra: { label: 'Found on the sands', lines: (r) => {
    const [a, b] = some(r, ['one oar, engraved with apologies', 'a church door, locked', 'eleven matching teacups and the handle of a twelfth', 'a piano with the tide still in it', 'somebody’s reading glasses, focused on the horizon'], 2);
    return ['Found on the sands this morning.', `${a[0].toUpperCase() + a.slice(1)}. Also ${b}.`, one(r, ['Owners may collect them before the sea does.', 'They are drying by the stove.', 'If they are yours, you will know.'])];
  } },
  song: song({ step: 60 / 96 / 2, per: 6, chords: [0, 3, 6, 0], scale: [0, 2, 3, 5, 7, 9, 10], low: 5, high: 13, density: 0.42 }, (a, out, at, { beat, chord, tune, note }) => {
    if (beat === 0) a.bass(out, note(38, chord), at, 0.6, 0.34);
    if (beat === 2 || beat === 4) for (const k of [0, 2, 4]) a.reed(out, note(50, chord + k), at, 0.14, 0.035);
    if (tune !== null) a.reed(out, note(62, tune - 3), at, beat === 0 ? 0.5 : 0.26, 0.085);
  }),
  view(g, t) {
    sky(g, '#2c6f7c', '#f3b48c');
    disc(g, '#ffe9c9', 118, 88, 21);
    box(g, '#4b8c93', 0, 104, VIEW_W, 10);
    for (let i = 0; i < 16; i++) box(g, '#ffdcb4', 92 + ((i * 37) % 56), 105 + (i % 4) * 2, 8 + 5 * Math.sin(t + i), 1);
    g.fillStyle = '#c98f6e'; g.beginPath(); g.moveTo(0, 116); g.quadraticCurveTo(200, 106, VIEW_W, 120); g.lineTo(VIEW_W, VIEW_H); g.lineTo(0, VIEW_H); g.fill();
    g.fillStyle = '#a96f5b'; g.beginPath(); g.moveTo(0, 158); g.quadraticCurveTo(180, 132, VIEW_W, 170); g.lineTo(VIEW_W, VIEW_H); g.lineTo(0, VIEW_H); g.fill();
    // headland and lighthouse, with a slow beam
    const swing = Math.sin(t * 0.35);
    const beam = g.createLinearGradient(388, 0, 388 - 300 * swing, 0);
    beam.addColorStop(0, '#fff2c4aa'); beam.addColorStop(1, '#fff2c400');
    shape(g, beam, [[388, 45], [388 - 300 * swing, 14], [388 - 300 * swing, 66]]);
    g.fillStyle = '#3a3a55'; g.beginPath(); g.moveTo(300, 122); g.quadraticCurveTo(350, 84, 400, 88); g.quadraticCurveTo(450, 84, 480, 74); g.lineTo(480, 132); g.fill();
    shape(g, '#f6e3d2', [[379, 90], [382, 52], [394, 52], [397, 90]]);
    shape(g, '#c9a7a0', [[390, 90], [390, 52], [394, 52], [397, 90]]);
    box(g, '#b8323a', 380.5, 66, 15, 9);
    box(g, '#fff2c4', 383, 41, 10, 9); shape(g, '#2a2440', [[380, 41], [388, 33], [396, 41]]); box(g, '#2a2440', 379, 50, 18, 2);
    // boats left leaning on the sand
    for (const [x, y, k, hull] of [[210, 146, 1.25, '#7e2436'], [292, 134, 0.75, '#24505c'], [66, 150, 0.95, '#e9d9b8']]) {
      g.fillStyle = '#7d4d4a'; g.beginPath(); g.ellipse(x + 8 * k, y + 8 * k, 44 * k, 5 * k, 0, 0, 7); g.fill();
      g.save(); g.translate(x, y); g.rotate(-0.13); g.scale(k, k);
      box(g, '#2a2440', -1, -52, 2.5, 52); shape(g, '#f6d8b8', [[4, -48], [4, -10], [30, -10]]); shape(g, '#d9ab90', [[-4, -40], [-4, -10], [-22, -10]]);
      g.fillStyle = hull; g.beginPath(); g.moveTo(-38, -6); g.lineTo(40, -6); g.quadraticCurveTo(30, 12, 12, 12); g.lineTo(-20, 12); g.quadraticCurveTo(-34, 8, -38, -6); g.fill();
      box(g, '#f6e3d2', -37, -6, 76, 2.5); g.restore();
    }
  },
});

STATIONS.push({
  id: 'vantleby', freq: 196.2, name: 'Upper Vantleby', about: 'a mountain town where the snow falls upwards',
  voice: { pitch: 1.2, rate: 0.92, hz: 196 }, echo: 0.5,
  ships: ['Alder Finch', 'Quiet Ascent', 'Madame Thimble', 'Good Rope', 'Winter Aunt', 'Small Hours'],
  idents: [
    'Good evening from Upper Vantleby, the last stop on the cable car.',
    'This is Upper Vantleby. Please keep hold of your hats.',
    'Upper Vantleby calling. If you can hear this, you are above the clouds.',
  ],
  weather(r) {
    const [a, b] = some(r, ['Bell Street', 'the Glasshouse', 'Tinker’s Ledge', 'the upper platform', 'the school roof'], 2);
    return [
      'The weather in Upper Vantleby, read from the balcony.',
      `Snow rising from ${a}, ${one(r, ['slowly at first, then all at once', 'in good order', 'and taking the washing with it', 'one flake at a time'])}.`,
      `Around ${b}, ${one(r, ['the cold has been polished and put away until morning', 'expect icicles, some of them in tune', 'the clouds are below us and behaving well', 'it will be yesterday’s weather again, by request'])}.`,
      `Tonight, ${one(r, ['three', 'four', 'seven'])} moons are possible. ${one(r, ['Only one of them is ours.', 'Do not wave at the small one.', 'Curtains are advised.', 'The bakery will stay open for all of them.'])}`,
    ];
  },
  shipping: (r, [a, b, c]) => [
    'Shipping, for those cars and airships now above the snow line.',
    `The airship ${a} is moored at the clock tower, unloading ${one(r, ['piano wire and plums', 'a second clock tower', 'letters addressed to nobody', 'forty yards of blue ribbon'])}.`,
    `Cable car ${b} is between stations. ${one(r, ['Passengers have elected a mayor.', 'The driver asks for more biscuits.', 'It is in no hurry, and neither are they.', 'Somebody aboard is teaching everyone to whistle.'])}`,
    `The ${c} is delayed by ${one(r, ['an owl', 'a disagreement about north', 'low stars', 'an unusually comfortable cloud'])}. ${one(r, ['We will leave a light on.', 'Refreshments are on the platform.', 'Families have been told to start without them.'])}`,
  ],
  extra: { label: 'School notices', lines: (r) => {
    const [a, b] = some(r, ['Geography is cancelled, as the view has moved', 'Children who have floated off should wait on the nearest roof', 'The echo has been marked and will be returned on Friday', 'Mittens are no longer to be used as currency', 'The choir will practise downwards today'], 2);
    return ['Notices from the school.', `${a}. ${b}.`, one(r, ['Tomorrow is a half day, and possibly a half night.', 'Bring string.', 'The bell will be rung by whoever is tallest.'])];
  } },
  song: song({ step: 0.3, per: 10, chords: [0, 1, 4, 5], scale: [0, 2, 4, 6, 7, 9, 11], low: 4, high: 14, density: 0.34 }, (a, out, at, { beat, chord, tune, note }) => {
    if (beat === 0) for (const k of [0, 2, 4]) a.pad(out, note(53, chord + k), at, 3, 0.05);
    if (beat === 0) a.bass(out, note(41, chord), at, 2.4, 0.16);
    if (tune !== null) a.bell(out, note(65, tune - 2), at, 1.9, beat === 0 ? 0.13 : 0.09);
  }),
  view(g, t) {
    sky(g, '#3f4f9c', '#e7b9d6');
    disc(g, '#fdf3ff', 372, 42, 17); disc(g, '#d9cdf0', 420, 74, 6);
    shape(g, '#8f8fcf', [[0, 130], [70, 58], [120, 100], [190, 34], [268, 112], [330, 66], [410, 118], [480, 72], [480, 200], [0, 200]]);
    shape(g, '#f7ecfb', [[190, 34], [166, 57], [180, 62], [190, 54], [202, 64], [214, 58]]);
    shape(g, '#f7ecfb', [[70, 58], [52, 76], [66, 78], [74, 72], [84, 80], [90, 75]]);
    shape(g, '#5c5aa6', [[0, 168], [90, 112], [170, 152], [260, 96], [360, 150], [480, 108], [480, 200], [0, 200]]);
    g.fillStyle = '#f2e6fa'; g.beginPath(); g.moveTo(0, 176); g.quadraticCurveTo(130, 138, 260, 166); g.quadraticCurveTo(380, 186, 480, 150); g.lineTo(480, 200); g.lineTo(0, 200); g.fill();
    // the town
    [[88, 158, 22, 26], [112, 154, 18, 36], [133, 156, 24, 24], [160, 158, 17, 30], [180, 161, 24, 22], [207, 163, 18, 30]].forEach(([x, y, w, h], i) => {
      box(g, ['#37306b', '#4a3b80'][i % 2], x, y - h, w, h + 6); shape(g, '#fdf6ff', [[x - 3, y - h], [x + w / 2, y - h - 14], [x + w + 3, y - h]]);
      for (let k = 0; k < 4; k++) box(g, (i + k) % 3 ? '#ffd76a' : '#6d5ca3', x + 4 + (k % 2) * (w - 13), y - h + 5 + (k >> 1) * 9, 5, 5);
    });
    // cable car
    g.strokeStyle = '#2a2458'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(120, 108); g.quadraticCurveTo(300, 116, 480, 34); g.stroke();
    const k = 0.5 + 0.42 * Math.sin(t * 0.09), u = 1 - k;
    const x = u * u * 120 + 2 * u * k * 300 + k * k * 480, y = u * u * 108 + 2 * u * k * 116 + k * k * 34;
    box(g, '#2a2458', x - 0.7, y, 1.5, 12); box(g, '#d8344f', x - 15, y + 12, 30, 19); box(g, '#ffe9a8', x - 12, y + 15, 10, 8); box(g, '#ffe9a8', x + 2, y + 15, 10, 8); box(g, '#a32040', x - 15, y + 28, 30, 3);
    // snow, going up
    for (let i = 0; i < 70; i++) {
      const sx = (i * 73 + 10 * Math.sin(t * 0.6 + i)) % VIEW_W, sy = VIEW_H - ((t * (7 + (i % 5) * 3) + i * 41) % (VIEW_H + 8));
      disc(g, '#ffffff', sx, sy, 0.9 + (i % 3) * 0.6);
    }
  },
});

STATIONS.push({
  id: 'quorrel', freq: 239.8, name: 'Quorrel Flats', about: 'a dry sea where the ships run on wheels',
  voice: { pitch: 0.7, rate: 0.84, hz: 92 },
  ships: ['Dry Martha', 'Seventh Wheel', 'Horizon’s Cousin', 'Tall Order', 'Salt Prophet', 'Slow Applause'],
  idents: [
    'Quorrel Flats. Nothing between you and the horizon but us.',
    'You have found Quorrel Flats. Wipe your feet, there is salt on everything.',
    'This is Quorrel Flats, coming to you from under the only tree.',
  ],
  weather(r) {
    const [a, b] = some(r, ['Mirror Bay', 'the Old Shoreline', 'Pelican Crossing Nought', 'the Hundred Mile Bench', 'Saltmother'], 2);
    return [
      'Weather for the Flats, and it will not take long.',
      `Heat at ${a}, ${one(r, ['standing in the road and refusing to move', 'with a chance of more heat', 'turning blue towards evening', 'folded twice at the edges'])}.`,
      `Over ${b}, ${one(r, ['a mirage of a town, with better shops than ours', 'one cloud, which has been given a name', 'dry lightning, writing something', 'a wind from the sea that used to be here'])}.`,
      `Rain is forecast for ${one(r, ['the year after next', 'a Thursday', 'somebody else', 'nine minutes past four'])}. ${one(r, ['Bring a cup.', 'We have heard that before.', 'The band has been told.', 'The children have asked what it is.'])}`,
    ];
  },
  shipping: (r, [a, b, c]) => [
    'Shipping on the Flats, wheels and sails.',
    `The ${a} is rolling west with ${one(r, ['a hold full of mirrors', 'ice, or what was ice', 'eleven grandfather clocks', 'the post, and an apology for the post'])}.`,
    `The ${b} has a flat tyre at the Hundred Mile Bench. ${one(r, ['She is accepting visitors.', 'The spare is also a table, and is in use.', 'Her captain says this is home now.'])}`,
    `To the ${c}: ${one(r, ['you left your anchor here, and we have grown fond of it', 'the lighthouse you are steering for is a man with a lamp', 'your shadow arrived an hour ago', 'turn left at the sea bed, you cannot miss it'])}.`,
  ],
  extra: { label: 'Messages for travellers', lines: (r) => {
    const [a, b] = some(r, ['To Orrin, at the second well: she said yes', 'To whoever borrowed the horizon: we need it back by evening', 'To the family in the blue wagon: your dog is driving ours', 'To Aunt Sil: the bread has risen, and is asking for you', 'To the surveyors: it is that way, the other way'], 2);
    return ['Messages for travellers.', `${a}. ${b}.`, one(r, ['No reply is needed.', 'We will read these again tomorrow, louder.', 'That is all the messages, and most of the travellers.'])];
  } },
  song: song({ step: 60 / 88 / 2, per: 8, chords: [0, 0, 3, 0], scale: [0, 3, 5, 7, 10], low: 3, high: 11, density: 0.38, level: 0.85 }, (a, out, at, { slot, beat, chord, tune, note }) => {
    const late = beat % 2 ? 0.07 : 0;
    if (slot % 16 === 0) { a.pad(out, 40, at, 6, 0.09); a.pad(out, 47, at, 6, 0.05); }
    if (beat === 0 || beat === 5) a.pluck(out, note(40, chord), at + late, 0.5);
    if (beat === 2 || beat === 6) a.brush(out, at, 0.09);
    if (tune !== null) a.pluck(out, note(52, tune), at + late, 0.42);
  }),
  view(g, t) {
    sky(g, '#e8657a', '#ffd48a');
    disc(g, '#fff3c2', 300, 92, 44);
    shape(g, '#cf6a78', [[0, 112], [50, 98], [110, 100], [150, 112]]); shape(g, '#cf6a78', [[380, 112], [420, 102], [480, 96], [480, 112]]);
    box(g, '#fbeee0', 0, 111, VIEW_W, 90);
    g.globalAlpha = 0.6; g.fillStyle = '#fff3c2'; g.beginPath(); g.moveTo(262, 111); g.lineTo(338, 111); g.lineTo(372, 200); g.lineTo(228, 200); g.fill(); g.globalAlpha = 1;
    g.strokeStyle = '#e8c9bd'; g.lineWidth = 1.2;
    for (let i = 0; i < 6; i++) { const y = 118 + i * i * 3; g.beginPath(); for (let x = -20; x < 500; x += 30) g.lineTo(x + (i % 2) * 12, y + ((x / 30) % 2 ? 3 + i : 0)); g.stroke(); }
    const ship = (x, y, k, sail, shade, hull) => {
      g.save(); g.translate(x, y); g.scale(k, k);
      g.fillStyle = '#d9b3ae'; g.beginPath(); g.ellipse(-30, 13, 92, 5, 0, 0, 7); g.fill();
      for (const [mx, h] of [[-30, 78], [4, 96], [34, 70]]) {
        box(g, '#54203a', mx - 1, -h, 2.4, h);
        for (let s = 0; s < 3; s++) {
          const top = -h + 5 + (s * (h - 22)) / 3, hgt = (h - 28) / 3, w = 10 + s * 3;
          g.fillStyle = sail; g.beginPath(); g.moveTo(mx - w, top); g.lineTo(mx + w, top); g.quadraticCurveTo(mx + w + 8, top + hgt / 2, mx + w + 1, top + hgt); g.lineTo(mx - w - 1, top + hgt); g.quadraticCurveTo(mx - w + 6, top + hgt / 2, mx - w, top); g.fill();
          box(g, shade, mx - w, top + hgt - 2, w * 2, 2);
        }
      }
      shape(g, '#ffe6a6', [[40, -14], [66, -24], [42, -50]]);
      g.fillStyle = hull; g.beginPath(); g.moveTo(-56, -20); g.lineTo(-40, -14); g.lineTo(46, -14); g.lineTo(68, -22); g.quadraticCurveTo(56, 6, 38, 6); g.lineTo(-42, 6); g.quadraticCurveTo(-54, 0, -56, -20); g.fill();
      for (const wx of [-34, -8, 18, 40]) {
        disc(g, '#3a1428', wx, 7, 8); disc(g, '#e8b44a', wx, 7, 5.4); g.strokeStyle = '#3a1428'; g.lineWidth = 1.3;
        for (let q = 0; q < 3; q++) { const an = t * 1.1 + (q * Math.PI) / 3; g.beginPath(); g.moveTo(wx - 5 * Math.cos(an), 7 - 5 * Math.sin(an)); g.lineTo(wx + 5 * Math.cos(an), 7 + 5 * Math.sin(an)); g.stroke(); }
      }
      g.restore();
    };
    const lap = (speed, start, room) => ((t * speed + start) % (VIEW_W + room * 2)) - room;
    ship(lap(4, 250, 60), 118, 0.36, '#fff8ea', '#e9b9a6', '#8c3a52');
    ship(lap(9, 230, 110), 162, 1, '#fffaf0', '#f0c3ae', '#7a1f45');
  },
});
