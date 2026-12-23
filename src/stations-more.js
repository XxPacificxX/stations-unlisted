// The other nine stations. Full version only.
// Every place, ship and person here is invented.

STATIONS.push({
  id: 'pellam', freq: 166.8, name: 'Nether Pellam', about: 'a village at the bottom of a lake, quite content',
  voice: { pitch: 0.95, rate: 0.85, hz: 128 }, echo: 0.55,
  ships: ['Dragonfly Two', 'The Vicar’s Mistake', 'Borrowed Oar', 'Heron’s Patience', 'Picnic', 'Slow Leak'],
  idents: ['Nether Pellam, forty feet down and perfectly dry in places.', 'You are tuned to Nether Pellam. Do mind the pike.', 'This is Nether Pellam, under the same water as ever.'],
  weather(r) {
    const [a, b] = some(r, ['Church Lane', 'the bandstand', 'Lower Weir', 'the post office', 'Eel Corner'], 2);
    return ['The weather above and below, for Nether Pellam.',
      `Perch over ${a}, ${one(r, ['clearing by noon', 'heavy at times', 'drifting east in good spirits', 'with a silver lining'])}.`,
      `Around ${b}, ${one(r, ['the light will arrive late and leave wet', 'expect a warm current with gossip in it', 'mud, promising to settle', 'some bubbles, thought to be from the bakery'])}.`,
      `The surface is ${one(r, ['calm', 'ruffled', 'frozen', 'being skimmed with stones'])} today. ${one(r, ['We are told there is a sky beyond it.', 'Swimmers may be seen, from the knees down.', 'Please do not knock on it.'])}`];
  },
  shipping: (r, [a, b, c]) => ['Shipping overhead. You may wish to look up.',
    `The hull of the ${a} passed over the school at ten, ${one(r, ['badly in need of paint', 'trailing a very good sandwich', 'to general applause', 'and stopped the children’s sums for an hour'])}.`,
    `The ${b} has dropped ${one(r, ['an anchor through the greengrocer’s', 'a wedding ring, now on display', 'her entire tea service, in order', 'a line, with a rather insulting worm'])}. ${one(r, ['It has been sent back up with a note.', 'Nobody was hurt, and one person was delighted.', 'We are keeping it.'])}`,
    `The ${c} is ${one(r, ['going round in circles, and singing', 'moored directly above the bandstand, spoiling the light', 'expected to join us shortly', 'being rowed by someone in love'])}.`],
  extra: { label: 'Parish news', lines: (r) => {
    const [a, b] = some(r, ['The bells will be rung slowly, as they always are', 'Mrs Tench has won the marrow prize, and is not a fish', 'The fire brigade has been thanked for its patience', 'Umbrellas have been withdrawn from the shop as pointless', 'The well has been found to contain air'], 2);
    return ['Parish news.', `${a}. ${b}.`, one(r, ['Evensong is at six, or when the light goes green.', 'Do close your doors. The carp have been getting in.', 'All welcome, gills or otherwise.'])];
  } },
  song: song({ step: 0.27, per: 12, chords: [0, 3, 1, 4], scale: [0, 2, 4, 7, 9], low: 5, high: 13, density: 0.3, level: 1.5 }, (a, out, at, { i, beat, chord, tune, note }) => {
    if (beat === 0) { a.pad(out, note(43, chord), at, 3.2, 0.09); a.pad(out, note(55, chord + 2), at, 3.2, 0.06); }
    if (beat % 2 === 0) a.mallet(out, note(55, chord + [0, 2, 3, 5, 3, 2][beat / 2]), at, 0.8, 0.09);
    if (tune !== null) a.mallet(out, note(67, tune - 5), at, 1.3, 0.13);
    if (mod(i * 7, 23) < 2) a.bubble(out, at + 0.1, 380 + mod(i * 131, 500), 0.05);
  }),
  view(g, t) {
    sky(g, '#8fd6cf', '#1f7f8c', '#0f4a63');
    g.globalAlpha = 0.16;
    for (let i = 0; i < 5; i++) { const x = 40 + i * 98 + 12 * Math.sin(t * 0.2 + i); shape(g, '#f4ffe9', [[x, 0], [x + 26, 0], [x - 20, 200], [x - 90, 200]]); }
    g.globalAlpha = 1;
    const bx = mod(t * 7 + 120, 640) - 80; // a rowing boat, seen from beneath
    oval(g, '#0c3a4d', bx, 5, 46, 11); oval(g, '#12546a', bx - 3, 3, 40, 7);
    line(g, '#0c3a4d', 3, [[bx - 6, 6], [bx - 34 + 14 * Math.sin(t), 24]]);
    hill(g, '#17657a', [[0, 150], [120, 128], [260, 158], [400, 126], [480, 142]]);
    hill(g, '#0b3a50', [[0, 172], [130, 160], [300, 176], [480, 158]]);
    const house = (x, y, w, h, c, roof) => { box(g, c, x, y - h, w, h + 14); shape(g, roof, [[x - 5, y - h], [x + w / 2, y - h - 18], [x + w + 5, y - h]]); box(g, '#ffd98a', x + w * 0.2, y - h + 8, 7, 8); box(g, '#ffd98a', x + w * 0.62, y - h + 8, 7, 8); };
    house(70, 168, 38, 28, '#d9826b', '#7a2f48'); house(116, 170, 30, 22, '#e7b98a', '#9c4152'); house(330, 172, 42, 26, '#d9826b', '#7a2f48'); house(380, 168, 32, 32, '#e7b98a', '#9c4152');
    box(g, '#cfd8c4', 214, 122, 22, 56); shape(g, '#7a2f48', [[210, 122], [225, 74], [240, 122]]); box(g, '#cfd8c4', 236, 146, 48, 32); shape(g, '#9c4152', [[232, 146], [244, 130], [278, 130], [289, 146]]); disc(g, '#ffd98a', 225, 136, 5); box(g, '#ffd98a', 254, 154, 8, 13);
    for (let i = 0; i < 9; i++) { // weed
      const x = [14, 28, 46, 170, 186, 300, 440, 456, 470][i], h = 26 + (i * 13) % 26; g.strokeStyle = '#2f8f6a'; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, 198); g.quadraticCurveTo(x + 8 * Math.sin(t * 0.8 + i), 198 - h / 2, x + 10 * Math.sin(t * 0.6 + i), 198 - h); g.stroke(); g.lineCap = 'butt';
    }
    for (let i = 0; i < 11; i++) { // perch
      const x = mod(t * (9 + (i % 3) * 2) + i * 47, 540) - 30, y = 62 + ((i * 29) % 52) + 3 * Math.sin(t + i); oval(g, i % 4 ? '#ffb35c' : '#ff7d5a', x, y, 8, 3.6); shape(g, i % 4 ? '#ffb35c' : '#ff7d5a', [[x - 6, y], [x - 14, y - 4], [x - 14, y + 4]]); disc(g, '#0b3a50', x + 4.5, y - 0.8, 0.9);
    }
    for (let i = 0; i < 14; i++) { const k = mod(t * 9 + i * 23, 150); g.strokeStyle = '#d9fff4aa'; g.lineWidth = 1; g.beginPath(); g.arc([88, 342, 398][i % 3] + 5 * Math.sin(k * 0.1 + i), 138 - k, 1.5 + k * 0.02, 0, 7); g.stroke(); }
  },
});

STATIONS.push({
  id: 'evenholt', freq: 176.9, name: 'Evenholt', about: 'a town where it has been Sunday evening for years',
  voice: { pitch: 1.05, rate: 0.82, hz: 170 },
  ships: ['Unposted Letter', 'Cold Tea', 'One More Chapter', 'The Long Goodbye Home', 'Gentle Reminder', 'Ought To'],
  idents: ['This is Evenholt. It is ten to seven, as usual.', 'Evenholt, where there is still time before Monday.', 'You are listening to Evenholt. There is no need to get up.'],
  weather(r) {
    const [a, b] = some(r, ['Lamp Row', 'the allotments', 'Pudding Street', 'the closed library', 'the bus shelter'], 2);
    return ['The weather this evening, which is every evening.',
      `Low sun along ${a}, ${one(r, ['the colour of marmalade', 'as it was, and as it will be', 'getting in everybody’s eyes, kindly', 'and long shadows, some of them borrowed'])}.`,
      `At ${b}, ${one(r, ['the smell of somebody else’s dinner', 'a breeze with nothing to do tomorrow', 'one swift, going round again', 'a warmth left over from the afternoon'])}.`,
      `Monday is ${one(r, ['still behind the hill', 'not expected', 'delayed by sheep', 'a rumour'])}. ${one(r, ['There is time for another cup.', 'You may leave your homework where it is.', 'The bath is running.'])}`];
  },
  shipping: (r, [a, b, c]) => ['Shipping on the canal, at walking pace.',
    `The ${a} is tied up by the lock with ${one(r, ['half a crossword', 'a load of good intentions', 'nine tons of library books, overdue', 'one lamp lit and the wireless on'])}.`,
    `The ${b} meant to leave ${one(r, ['this morning', 'in spring', 'before the children were born', 'when the kettle boiled'])}. ${one(r, ['She will go after this song.', 'Nobody has mentioned it.', 'It is nice to have her here.'])}`,
    `The ${c} ${one(r, ['has turned back for a cardigan', 'is letting the ducks go first', 'passed the mill, waving to everybody by name', 'is lost, but not worried'])}.`],
  extra: { label: 'Small reminders', lines: (r) => {
    const [a, b] = some(r, ['The library is closed, but you may look in', 'Ironing can wait, and has', 'Somebody has left a light on, and it looks lovely', 'If you were going to telephone your sister, she is in', 'The last bus has not gone, and does not intend to'], 2);
    return ['Some small reminders.', `${a}. ${b}.`, one(r, ['That is everything. It usually is.', 'More at ten to seven.', 'Put your feet up.'])];
  } },
  song: song({ step: 0.42, per: 8, chords: [0, 3, 4, 0], scale: [0, 2, 4, 5, 7, 9, 11], low: 6, high: 13, density: 0.22, level: 0.95 }, (a, out, at, { beat, chord, tune, note }) => {
    if (beat === 0) { a.organ(out, note(36, chord), at, 2.9, 0.09); for (const k of [2, 4]) a.organ(out, note(48, chord + k), at, 2.9, 0.045); }
    if (beat === 4) a.organ(out, note(48, chord), at, 1.4, 0.04);
    if (tune !== null) a.organ(out, note(60, tune - 5), at, beat % 4 ? 0.4 : 0.9, 0.085);
  }),
  view(g, t) {
    sky(g, '#7d4a86', '#e97e6f', '#ffc56b');
    disc(g, '#fff0b8', 262, 116, 26);
    hill(g, '#b9566c', [[0, 118], [90, 96], [200, 128], [330, 112], [480, 92]]);
    box(g, '#6f3558', 0, 140, VIEW_W, 60);
    shape(g, '#e8946a', [[236, 126], [288, 126], [410, 200], [96, 200]]); shape(g, '#ffd08a', [[254, 126], [270, 126], [312, 200], [214, 200]]);
    const row = (x, w, h, c, roof, side) => {
      box(g, c, x, 172 - h, w, h + 6); shape(g, roof, [[x - 3, 172 - h], [x + 8, 156 - h], [x + w - 8, 156 - h], [x + w + 3, 172 - h]]); box(g, roof, x + w - 20, 146 - h, 8, 16);
      box(g, side > 0 ? '#ffd58c' : '#4c2347', x + (side > 0 ? w - 3 : 0), 172 - h, 3, h + 6);
      for (let k = 0; k < 4; k++) { const wx = x + 9 + (k % 2) * (w - 32), wy = 182 - h + (k >> 1) * 26; box(g, (k + (x | 0)) % 3 ? '#ffe29a' : '#5a2b50', wx, wy, 13, 15); line(g, c, 1.5, [[wx + 6.5, wy], [wx + 6.5, wy + 15]]); }
    };
    row(-6, 62, 84, '#7b3a5e', '#43203f', 1); row(58, 54, 70, '#8f4864', '#4c2347', 1); row(114, 46, 56, '#7b3a5e', '#43203f', 1);
    row(424, 62, 86, '#5f2c52', '#35182f', -1); row(368, 54, 72, '#6f3558', '#3d1c37', -1); row(322, 44, 56, '#5f2c52', '#35182f', -1);
    line(g, '#35182f', 3, [[186, 178], [186, 98], [198, 94]]); disc(g, '#fff0b8', 201, 97, 5); g.globalAlpha = 0.18; disc(g, '#fff0b8', 201, 97, 20 + Math.sin(t * 0.7)); g.globalAlpha = 1;
    // a cat on the wall, in no hurry
    box(g, '#43203f', 0, 184, 96, 16); box(g, '#5a2b50', 0, 182, 98, 4);
    oval(g, '#2b1328', 62, 173, 14, 9); disc(g, '#2b1328', 76, 166, 6.5); shape(g, '#2b1328', [[71, 162], [71, 153], [76, 160]]); shape(g, '#2b1328', [[77, 160], [82, 153], [82, 163]]);
    g.strokeStyle = '#2b1328'; g.lineWidth = 4; g.beginPath(); g.moveTo(50, 177); g.quadraticCurveTo(38, 180, 36 + 5 * Math.sin(t * 0.9), 192); g.stroke();
    for (let i = 0; i < 3; i++) { const a = t * 0.25 + i * 2, x = 250 + 120 * Math.cos(a), y = 46 + i * 9 + 14 * Math.sin(a * 2); line(g, '#4c2347', 1.6, [[x - 7, y - 3], [x, y], [x + 7, y - 3]]); }
  },
});

STATIONS.push({
  id: 'tarrowby', freq: 186.5, name: 'Tarrowby Junction', about: 'where the trains arrive before they leave',
  voice: { pitch: 0.9, rate: 0.98, hz: 138 },
  ships: ['Early Bird', 'The 9:14 From Tomorrow', 'Stout Beatrice', 'Second Thoughts', 'Iron Pudding', 'Mind The Gap'],
  idents: ['Tarrowby Junction. Please stand clear of the doors, and the hours.', 'This is Tarrowby Junction, change here for anywhere twice.', 'You are listening to Tarrowby Junction. We will have been glad to have you.'],
  weather(r) {
    const [a, b] = some(r, ['platform one', 'the footbridge', 'the goods yard', 'the signal box', 'platform none'], 2);
    return ['Weather for passengers at Tarrowby Junction.',
      `Steam on ${a}, ${one(r, ['returning to the kettle', 'lifting, then thinking better of it', 'some of it from trains', 'thick enough to post a letter in'])}.`,
      `At ${b}, ${one(r, ['yesterday’s rain, held over by popular demand', 'a draught from the 4:40, which is not here yet', 'sun, calling at all windows', 'a brisk wind, first class only'])}.`,
      `Tomorrow was ${one(r, ['fine', 'mostly dry', 'better than expected', 'a little chilly by the ticket office'])}. ${one(r, ['We have the photographs.', 'Do bring the coat you brought.', 'Thank you for coming.'])}`];
  },
  shipping: (r, [a, b, c]) => ['Freight and shipping, in order of arrival, which is backwards.',
    `The ${a} is in, ${one(r, ['and will set off to get here shortly', 'an hour before herself', 'with passengers who have not yet decided to travel', 'and has asked not to be told how it goes'])}.`,
    `The ${b} is carrying ${one(r, ['clocks, all disagreeing', 'parcels for last Christmas', 'sixty hatstands and a judge', 'the ends of several stories'])}. ${one(r, ['Handle with care, and with gloves.', 'Porters have been very brave.', 'Sign here, and also last week.'])}`,
    `The ${c} is ${one(r, ['held at the signal by a cow of some importance', 'running on time, and time has complained', 'cancelled, and has arrived anyway', 'in the siding, having a think'])}.`],
  extra: { label: 'Platform alterations', lines: (r) => {
    const [a, b] = some(r, ['The train at platform two is a painting of a train', 'Lost umbrellas may be reclaimed by the rain', 'Platform three has gone to lunch', 'The waiting room is full of people who have finished', 'The clock is correct. Everything else is being adjusted'], 2);
    return ['Platform alterations.', `${a}. ${b}.`, one(r, ['We apologise for the convenience.', 'Tickets, please, and thank you for having shown them.', 'Mind the gap. It minds you.'])];
  } },
  song: song({ step: 60 / 126 / 2, per: 8, chords: [0, 0, 6, 3], scale: [0, 2, 4, 5, 7, 9, 10], low: 5, high: 13, density: 0.45, level: 1.05 }, (a, out, at, { beat, chord, tune, note }) => {
    a.brush(out, at + (beat % 2 ? 0.03 : 0), [0.11, 0.03, 0.06, 0.04][beat % 4]);
    if (beat % 4 === 0) a.bass(out, note(40, chord + (beat ? 4 : 0)), at, 0.3, 0.3);
    if (beat % 4 === 2) for (const k of [0, 2, 4]) a.pluck(out, note(52, chord + k), at + k * 0.008, 0.13);
    if (tune !== null) a.reed(out, note(64, tune - 5), at + (beat % 2 ? 0.03 : 0), 0.13, 0.075);
  }),
  view(g, t) {
    sky(g, '#f2a65e', '#ffe1a6');
    hill(g, '#e08a5a', [[0, 104], [110, 70], [240, 108], [370, 78], [480, 100]]); hill(g, '#b8584e', [[0, 126], [140, 104], [300, 130], [480, 112]]);
    box(g, '#5b2a3c', 0, 158, VIEW_W, 42); box(g, '#8a4650', 0, 156, VIEW_W, 4);
    for (let x = -20; x < 500; x += 22) box(g, '#3e1a2b', x, 162, 12, 4); box(g, '#e9c9a0', 0, 160, VIEW_W, 1.6);
    // the train runs backwards, and its smoke comes home
    const x = 560 - mod(t * 16, 760);
    for (let i = 0; i < 7; i++) { const k = 1 - mod(t * 0.35 + i / 7, 1); g.globalAlpha = 0.75 * (1 - k); disc(g, '#fff6e6', x + 57 + k * 70, 96 - k * 52, 6 + k * 15); } g.globalAlpha = 1;
    for (let c = 0; c < 3; c++) { const cx = x - 84 - c * 80; box(g, '#c2334a', cx, 118, 74, 34); box(g, '#7d1c36', cx, 143, 74, 9); box(g, '#ffe7b8', cx, 115, 74, 4); for (let w = 0; w < 4; w++) box(g, '#ffedb8', cx + 6 + w * 17, 124, 11, 12); disc(g, '#2a1020', cx + 15, 154, 7); disc(g, '#2a1020', cx + 59, 154, 7); box(g, '#2a1020', cx + 73, 146, 8, 3); }
    box(g, '#2f5d62', x + 10, 122, 64, 24); oval(g, '#2f5d62', x + 74, 134, 5, 12); box(g, '#234a50', x, 106, 24, 42); box(g, '#ffedb8', x + 5, 112, 13, 13); box(g, '#1b3338', x - 3, 102, 31, 5); box(g, '#1b3338', x + 52, 104, 10, 18); box(g, '#e2b04a', x + 49, 101, 16, 4); disc(g, '#e2b04a', x + 38, 121, 6);
    for (const wx of [12, 36, 60]) { disc(g, '#2a1020', x + wx, 151, 10); disc(g, '#c2334a', x + wx, 151, 6.5); const a = -t * 1.6; line(g, '#2a1020', 1.6, [[x + wx - 6 * Math.cos(a), 151 - 6 * Math.sin(a)], [x + wx + 6 * Math.cos(a), 151 + 6 * Math.sin(a)]]); }
    // platform, clock and lamp
    box(g, '#e9d3ae', 0, 176, VIEW_W, 24); box(g, '#fff4da', 0, 176, VIEW_W, 4);
    box(g, '#3e1a2b', 397, 72, 5, 106); disc(g, '#3e1a2b', 399.5, 66, 24); disc(g, '#fffaf0', 399.5, 66, 20);
    for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; disc(g, '#3e1a2b', 399.5 + 16 * Math.cos(a), 66 + 16 * Math.sin(a), 1.1); }
    const h = -t * 0.02, m = -t * 0.24; line(g, '#3e1a2b', 3, [[399.5, 66], [399.5 + 9 * Math.sin(h), 66 - 9 * Math.cos(h)]]); line(g, '#c2334a', 2, [[399.5, 66], [399.5 + 14 * Math.sin(m), 66 - 14 * Math.cos(m)]]);
    box(g, '#5b2a3c', 40, 172, 62, 5); box(g, '#5b2a3c', 46, 176, 4, 14); box(g, '#5b2a3c', 92, 176, 4, 14); box(g, '#a4563f', 58, 156, 22, 16); box(g, '#e2b04a', 58, 162, 22, 2.5); line(g, '#5b2a3c', 2, [[65, 156], [65, 152], [73, 152], [73, 156]]);
  },
});

STATIONS.push({
  id: 'morrel', freq: 207.1, name: 'Morrel Isle', about: 'an island that rows itself somewhere new each night',
  voice: { pitch: 1.1, rate: 0.95, hz: 160 },
  ships: ['Follow That Island', 'Coconut Judge', 'Third Time Lucky', 'Hasty Farewell', 'Barnacle Ted', 'Sunday Best'],
  idents: ['Good morning from Morrel Isle, wherever this turns out to be.', 'Morrel Isle, now with a different view.', 'This is Morrel Isle. All together, and pull.'],
  weather(r) {
    const [a, b] = some(r, ['the port side of the village', 'Rowlock Beach', 'the lookout palm', 'the goat field', 'the helm, outside the chapel'], 2);
    return ['Weather for Morrel Isle, and wherever we are.',
      `At ${a}, ${one(r, ['warm rain that belongs to another island', 'spray, and somebody’s hat', 'sunshine, which we are overtaking', 'a rainbow, being towed'])}.`,
      `By ${b}, ${one(r, ['the wind is behind us and pushing', 'swallows, asking directions', 'a smell of cinnamon, so we have gone too far', 'flying fish, landing well'])}.`,
      `Overnight we moved ${one(r, ['nine miles', 'a fair way', 'slightly to the left', 'further than we meant to'])}. ${one(r, ['Please adjust your windows.', 'The goats have been told.', 'The sea is a different blue. Do admire it.'])}`];
  },
  shipping: (r, [a, b, c]) => ['Shipping near the island, for as long as we stay near it.',
    `The ${a} arrived at our old address with ${one(r, ['the mangoes', 'the new schoolteacher', 'a birthday cake', 'two hundred postcards of us'])}. ${one(r, ['We have left a note on the water.', 'She is asked to keep going.', 'Our apologies, and our compliments.'])}`,
    `The ${b} is alongside, ${one(r, ['racing us, and pretending not to be', 'and has asked to be adopted', 'trading limes for gossip', 'and would like her harbour back'])}.`,
    `The ${c} ${one(r, ['has mistaken us for a whale, and been very polite about it', 'is using us as a landmark, which is brave', 'was tied to our jetty when we left, and is making the best of it', 'reports that we look well'])}.`],
  extra: { label: 'Rowing roster', lines: (r) => {
    const [a, b] = some(r, ['Tonight, the bakers have the left oars', 'The band will row and play, though not both well', 'Anyone facing forwards is facing backwards', 'Children may steer until something happens', 'Grandfather is excused, but will shout'], 2);
    return ['The rowing roster.', `${a}. ${b}.`, one(r, ['We are aiming for the pink bit.', 'Blisters may be shown at breakfast.', 'And, together.'])];
  } },
  song: song({ step: 60 / 100 / 2, per: 8, chords: [0, 3, 4, 0], scale: [0, 2, 4, 5, 7, 9, 11], low: 5, high: 13, density: 0.45, level: 1.1 }, (a, out, at, { beat, chord, tune, note }) => {
    const late = beat % 2 ? 0.05 : 0;
    if ([0, 3, 4, 6].includes(beat)) [0, 2, 4, 7].forEach((k, n) => a.pluck(out, note(60, chord + k), at + late + n * 0.012, beat ? 0.1 : 0.15));
    if (beat % 4 === 0) a.bass(out, note(36, chord + (beat ? 4 : 0)), at, 0.4, 0.32);
    if (beat % 2) a.brush(out, at + late, 0.05);
    if (tune !== null) a.mallet(out, note(72, tune - 7), at + late, 0.7, 0.13);
  }),
  view(g, t) {
    sky(g, '#38a3c7', '#bfeadb', '#fff3cf');
    disc(g, '#fff7d6', 92, 48, 20);
    for (const [cx, cy, k] of [[mod(t * 3 + 330, 560) - 40, 38, 1], [mod(t * 2 + 160, 560) - 40, 62, 0.7]]) at(g, cx, cy, k, () => { oval(g, '#fffdf3', 0, 0, 34, 9); disc(g, '#fffdf3', -8, -6, 11); disc(g, '#fffdf3', 9, -9, 14); });
    box(g, '#1c86a8', 0, 118, VIEW_W, 82);
    const bob = 2 * Math.sin(t * 0.8), pull = Math.sin(t * 0.8);
    g.save(); g.translate(0, bob);
    hill(g, '#7a4a3c', [[108, 152], [130, 136], [250, 122], [370, 136], [398, 152]], 158);
    hill(g, '#f0c987', [[104, 146], [126, 134], [250, 118], [378, 134], [402, 146]], 150);
    hill(g, '#4e9c53', [[138, 136], [170, 104], [240, 78], [300, 92], [340, 112], [366, 136]], 138); hill(g, '#3a7f49', [[250, 136], [280, 98], [330, 108], [366, 136]], 138);
    for (const [x, y, c] of [[166, 134, '#e4574c'], [196, 128, '#fff3cf'], [222, 134, '#f2a33a']]) { box(g, c, x, y - 17, 20, 18); shape(g, '#6b2d3c', [[x - 4, y - 17], [x + 10, y - 29], [x + 24, y - 17]]); box(g, '#3a2036', x + 7, y - 9, 6, 10); }
    for (const [x, y, k] of [[330, 126, 1], [352, 132, 0.75], [140, 134, 0.8]]) at(g, x, y, k, () => {
      g.strokeStyle = '#7a4a3c'; g.lineWidth = 5; g.beginPath(); g.moveTo(0, 2); g.quadraticCurveTo(-2, -26, 9, -48); g.stroke();
      for (let i = 0; i < 6; i++) { const a = -2.9 + i * 0.55 + 0.05 * Math.sin(t + i); g.strokeStyle = i % 2 ? '#2f7a45' : '#46a052'; g.lineWidth = 5; g.beginPath(); g.moveTo(9, -48); g.quadraticCurveTo(9 + 16 * Math.cos(a), -56 + 10 * Math.sin(a), 9 + 29 * Math.cos(a), -42 + 17 * Math.sin(a)); g.stroke(); }
    });
    g.restore();
    // its oars
    for (let i = 0; i < 6; i++) { const x = 146 + i * 42, ex = x - 18 * pull, ey = 176 + 5 * Math.cos(t * 0.8); line(g, '#ffe3ad', 3.5, [[x + 6, 142 + bob], [ex, ey]]); oval(g, '#e4574c', ex - 2 * pull, ey + 3, 4, 9, pull * 0.35); }
    g.globalAlpha = 0.6;
    for (let i = 0; i < 26; i++) line(g, i % 3 ? '#7fd0d8' : '#eafff5', 1.6, [[mod(i * 61 - t * 12, 520) - 20, 156 + ((i * 17) % 42)], [mod(i * 61 - t * 12, 520) + 2 + (i % 4) * 5, 156 + ((i * 17) % 42)]]);
    g.globalAlpha = 1; line(g, '#eafff5', 3, [[92, 156], [160, 159], [260, 160], [360, 159], [410, 155]]);
  },
});

STATIONS.push({
  id: 'stavelling', freq: 217.6, name: 'Stavelling Heights', about: 'a city so tall that nobody has met the ground',
  voice: { pitch: 1.0, rate: 1.0, hz: 145 },
  ships: ['Rooftop Rosie', 'Express Marmalade', 'The Ninth Floor', 'Going Up', 'Pigeon Post', 'Loose Change'],
  idents: ['Stavelling Heights, four hundred floors of easy listening.', 'You are with Stavelling Heights. Next lift, twenty minutes.', 'This is Stavelling Heights, late show, all storeys.'],
  weather(r) {
    const n = 40 + Math.floor(r() * 90), m = n + 60 + Math.floor(r() * 160);
    return ['City weather, by floor.',
      `Floor ${n}, ${one(r, ['light rain from the washing on the floor above', 'mist, and a saxophone', 'dark until Thursday', 'the smell of forty different suppers'])}.`,
      `Floor ${m}, ${one(r, ['bright, with aeroplanes', 'gusts, so do hold on to small relatives', 'cloud at the windows, asking to be let in', 'an early sunset, a floor at a time'])}.`,
      `Below floor ten, ${one(r, ['no reports', 'we have only ever heard humming', 'it is thought to be spring', 'the last man who went has sent up a potato'])}. ${one(r, ['We remain hopeful.', 'We do not lean over.', 'It was delicious.'])}`];
  },
  shipping: (r, [a, b, c]) => ['Shipping, by lift, rope and airship.',
    `The freight lift ${a} is stuck at ${one(r, ['two hundred and eleven', 'the floor with no number', 'somewhere quite comfortable', 'the ballroom'])}. ${one(r, ['Those inside have opened a café.', 'It has excellent reviews.', 'They have asked us not to hurry.'])}`,
    `The barge ${b} has docked at the ${one(r, ['ninetieth', 'hundred and fifth', 'three hundredth'])} floor with ${one(r, ['window boxes, already in flower', 'a grand piano and the people who wanted it', 'fresh gravel, for those who miss the idea of it', 'eleven thousand light bulbs'])}.`,
    `The ${c} went past the studio window ${one(r, ['at some speed, and waved', 'for the third time tonight', 'upside down, but cheerful', 'and dropped off our sandwiches'])}.`],
  extra: { label: 'Neighbours’ corner', lines: (r) => {
    const [a, b] = some(r, ['To the trumpet on eighty-two: a little louder, please', 'Found on a ledge: one tortoise, unhurried', 'The roof is closed while they build some more on top of it', 'Mr Ansel on sixty is ninety, and Mrs Orme on ninety is sixty', 'The stairs are open to anyone with a free week'], 2);
    return ['Neighbours’ corner.', `${a}. ${b}.`, one(r, ['Good night, floor by floor.', 'Doors closing.', 'Do look in, if you are passing the window.'])];
  } },
  song: song({ step: 60 / 108 / 2, per: 8, chords: [1, 4, 0, 5], scale: [0, 2, 4, 5, 7, 9, 11], low: 5, high: 14, density: 0.4, level: 1.05 }, (a, out, at, { beat, chord, tune, note }) => {
    const late = beat % 2 ? 0.09 : 0; // swing
    if (beat % 2 === 0) a.bass(out, note(36, chord + [0, 2, 4, 5][beat / 2]), at, 0.42, 0.28);
    if (beat % 2 === 0) a.brush(out, at, beat % 4 ? 0.09 : 0.045); else if (beat % 4 === 3) a.brush(out, at + late, 0.05);
    if (beat === 1 || beat === 4) for (const k of [2, 4, 6]) a.vibes(out, note(48, chord + k), at + late, 1, 0.04);
    if (tune !== null) a.vibes(out, note(60, tune - 1), at + late, 1.2, 0.12);
  }),
  view(g, t) {
    sky(g, '#27204f', '#7a3f7d', '#f08a72');
    for (let i = 0; i < 26; i++) disc(g, '#ffe9c4', (i * 83) % 480, (i * 37) % 70, i % 5 ? 0.7 : 1.2);
    const tower = (x, top, w, c, edge, lit, seed) => {
      box(g, c, x, top, w, 200 - top); box(g, edge, x, top, 4, 200 - top); box(g, edge, x - 2, top - 3, w + 4, 4);
      for (let y = top + 9, k = 0; y < 196; y += 12, k++) for (let q = 0; q < Math.floor((w - 8) / 10); q++) if ((k * 7 + q * 13 + seed) % 5 < 3) box(g, (k + q + seed) % 7 ? lit : '#fff6d8', x + 8 + q * 10, y, 5, 7);
    };
    tower(20, 58, 40, '#7d4580', '#9a5a92', '#c97f8d', 1); tower(150, 40, 46, '#7d4580', '#9a5a92', '#c97f8d', 2); tower(300, 64, 38, '#7d4580', '#9a5a92', '#c97f8d', 3); tower(420, 34, 44, '#7d4580', '#9a5a92', '#c97f8d', 4);
    g.globalAlpha = 0.5; for (let i = 0; i < 6; i++) oval(g, '#f6b59c', mod(i * 97 + t * 2, 600) - 60, 156 + (i % 3) * 8, 80, 11); g.globalAlpha = 1;
    tower(70, 74, 58, '#3b2a63', '#54407f', '#ffc968', 5); tower(214, 24, 64, '#33255a', '#4d3a78', '#ffc968', 6); tower(350, 84, 60, '#3b2a63', '#54407f', '#ffc968', 7);
    line(g, '#33255a', 3, [[246, 24], [246, 4]]); disc(g, '#ff6a5e', 246, 4, 2.4 + 0.5 * Math.sin(t));
    // washing between the towers
    g.strokeStyle = '#1d1540'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(128, 104); g.quadraticCurveTo(170, 120, 214, 98); g.stroke();
    [['#f7e3c5', 138, 109], ['#ff7a6b', 153, 112], ['#7fd0c8', 169, 113], ['#f7e3c5', 185, 109], ['#ffc968', 199, 104]].forEach(([c, x, y], i) => shape(g, c, [[x, y], [x + 9, y], [x + 9 + 1.5 * Math.sin(t + i), y + 13], [x + 1.5 * Math.sin(t + i), y + 13]]));
    const x = mod(t * 6 + 250, 640) - 80; // airship
    oval(g, '#ff7a6b', x, 60, 38, 13); oval(g, '#ffa08a', x - 3, 56, 31, 7); shape(g, '#c94a5c', [[x - 30, 60], [x - 46, 50], [x - 46, 70]]); box(g, '#1d1540', x - 12, 73, 24, 7); for (let i = 0; i < 3; i++) box(g, '#ffe9a8', x - 9 + i * 7, 75, 4, 3);
    for (let i = 0; i < 7; i++) oval(g, i % 2 ? '#e7b3b4' : '#f3c9bd', mod(i * 83 + t * 5, 640) - 80, 194 + (i % 2) * 6, 70, 14);
  },
});

STATIONS.push({
  id: 'ottermoss', freq: 228.3, name: 'Ottermoss', about: 'a forest whose trees go walking after dark',
  voice: { pitch: 0.8, rate: 0.84, hz: 104 }, echo: 0.4,
  ships: ['Acorn Major', 'Mossback', 'The Leaf Boat', 'Owl’s Errand', 'Damp Hero', 'Twig and Son'],
  idents: ['Ottermoss, from the hollow oak, while it is standing still.', 'This is Ottermoss. Walk softly, they are.', 'You are listening to Ottermoss. The woods are listening too, and say hello.'],
  weather(r) {
    const [a, b] = some(r, ['Badger Cross', 'the Mumbling Pines', 'Fern Hollow', 'the place where the clearing was', 'Old Knuckle'], 2);
    return ['The forecast for Ottermoss, under the leaves.',
      `At ${a}, ${one(r, ['drips, from rain that fell last week', 'moonlight in small change', 'a breeze, though none of the trees will own up to it', 'mushrooms, by the look of them on business'])}.`,
      `Near ${b}, ${one(r, ['mist up to the ankles, and trees have a lot of ankle', 'pollen, singing', 'the dark is soft and may be sat on', 'owls, scattered'])}.`,
      `The forest is moving ${one(r, ['north', 'towards the river, for a drink', 'in a circle, holding hands', 'house'])} tonight. ${one(r, ['Paths will be put back by morning.', 'If lost, stay put, and it will come round again.', 'Keep your garden gate open.'])}`];
  },
  shipping: (r, [a, b, c]) => ['River shipping, for the small and the very small.',
    `The ${a} is under way with ${one(r, ['eleven beetles and a lamp', 'hazelnuts, insured', 'a mouse of independent means', 'the winter blankets'])}.`,
    `The ${b} has run aground on ${one(r, ['a frog', 'a sleeping otter, who has not been told', 'the reflection of the moon', 'Tuesday’s leaves'])}. ${one(r, ['Both parties are being very decent.', 'She will float off when it breathes in.', 'Tea has been sent.'])}`,
    `The ${c} was last seen ${one(r, ['going over the small waterfall on purpose', 'under the bridge, waiting for the troll to finish his story', 'following a tree', 'asleep in the reeds, all hands'])}.`],
  extra: { label: 'Woodland etiquette', lines: (r) => {
    const [a, b] = some(r, ['When a birch bows, bow back', 'Do not carve your initials. They have started carving theirs', 'Give way to oaks, who have been going longer', 'If a stump offers you a seat, it is being polite, so accept', 'Leave one biscuit'], 2);
    return ['A word on woodland manners.', `${a}. ${b}.`, one(r, ['Good night, and mind the roots.', 'The owls will take questions.', 'Hush now. Here they come.'])];
  } },
  song: song({ step: 0.36, per: 6, chords: [0, 0, 5, 3], scale: [0, 2, 3, 5, 7, 9, 10], low: 5, high: 13, density: 0.3, level: 1.25 }, (a, out, at, { slot, beat, chord, tune, note }) => {
    if (slot === 0) { a.pad(out, 45, at, 8.4, 0.08); a.pad(out, 52, at, 8.4, 0.05); }
    if (beat === 0 || beat === 3) a.pluck(out, note(45, chord + (beat ? 4 : 0)), at, 0.32);
    if (beat === 4) a.pluck(out, note(57, chord + 2), at, 0.16);
    if (tune !== null) a.flute(out, note(69, tune - 7), at, beat === 0 ? 0.95 : 0.3, 0.14);
  }),
  view(g, t) {
    sky(g, '#1c2b4a', '#3c5a78', '#7f9f8e');
    disc(g, '#f7f3cf', 350, 48, 24); disc(g, '#e2dfb4', 343, 42, 5); disc(g, '#e2dfb4', 358, 56, 7);
    hill(g, '#4a6b76', [[0, 140], [120, 118], [260, 142], [400, 120], [480, 134]]);
    const tree = (x, y, k, leaf, dark, bark, step) => at(g, x, y, k, () => {
      const s = Math.sin(step), up = Math.max(0, Math.cos(step)) * 5, up2 = Math.max(0, -Math.cos(step)) * 5;
      g.lineCap = 'round'; line(g, bark, 7, [[-4, -34], [-12 + 9 * s, -16 - up], [-10 + 13 * s, -up]]); line(g, bark, 7, [[4, -34], [12 - 9 * s, -16 - up2], [10 - 13 * s, -up2]]); g.lineCap = 'butt';
      shape(g, bark, [[-10, -30], [-6, -84], [6, -84], [10, -30]]); line(g, bark, 5, [[4, -64], [24, -80 + 3 * s]]); line(g, bark, 5, [[-4, -58], [-24, -72 - 3 * s]]);
      disc(g, dark, 14, -98, 25); disc(g, dark, -18, -92, 22); disc(g, leaf, 0, -112, 27); disc(g, leaf, -20, -100, 18); disc(g, leaf, 22, -104, 17);
      disc(g, '#fdf6cf', -4, -56, 3.2); disc(g, '#fdf6cf', 5, -56, 3.2); disc(g, '#1a1420', -3.2, -55.6, 1.5); disc(g, '#1a1420', 5.8, -55.6, 1.5);
    });
    for (let i = 0; i < 5; i++) tree(mod(i * 118 + t * 3, 590) - 55, 146, 0.55, '#4f8a72', '#3f7566', '#3c4a58', t * 1.1 + i * 2);
    hill(g, '#2f4d4c', [[0, 160], [160, 144], [320, 164], [480, 148]]);
    for (let i = 0; i < 3; i++) tree(mod(i * 200 + 90 + t * 6, 620) - 70, 184, 1.12, ['#d98a3f', '#5f9a55', '#c4614a'][i], ['#a9622f', '#437a48', '#96433c'][i], '#3a2633', t * 1.4 + i * 2.2);
    hill(g, '#1a2c33', [[0, 188], [130, 178], [300, 190], [480, 180]]);
    for (const [x, c] of [[60, '#e4574c'], [76, '#f2c38a'], [410, '#e4574c'], [262, '#f2c38a']]) { box(g, '#f7ecd6', x - 2, 180, 4, 11); g.fillStyle = c; g.beginPath(); g.arc(x, 181, 8, Math.PI, 0); g.fill(); }
    for (let i = 0; i < 12; i++) { g.globalAlpha = 0.45 + 0.4 * Math.sin(t * 0.8 + i * 2); disc(g, '#f9f29a', (i * 71 + 10 * Math.sin(t * 0.3 + i)) % 480, 110 + ((i * 31) % 70) + 5 * Math.cos(t * 0.4 + i), 1.8); } g.globalAlpha = 1;
  },
});

STATIONS.push({
  id: 'umber', freq: 250.4, name: 'Port Umber', about: 'a harbour the mapmaker never finished',
  voice: { pitch: 1.15, rate: 0.9, hz: 180 },
  ships: ['Outline', 'Pencil Sharp', 'Faint Hope', 'Working Title', 'Burnt Sienna', 'To Be Decided'],
  idents: ['Port Umber. Please stay on the painted side.', 'This is Port Umber, a work in progress.', 'You are listening to Port Umber, at the edge of the paper.'],
  weather(r) {
    const [a, b] = some(r, ['Ink Quay', 'the unnamed street', 'Margin Road', 'the blank bit', 'Easel Hill'], 2);
    return ['The weather for Port Umber, in so far as it has been decided.',
      `Over ${a}, ${one(r, ['a sky in two colours, still wet', 'cloud, lightly sketched', 'rain in straight lines, very neat', 'sunshine, but only an arrow saying so'])}.`,
      `By ${b}, ${one(r, ['wind, drawn as a face with puffed cheeks', 'nothing yet', 'a smudge, which may become a storm or a horse', 'fog, where he leaned his elbow'])}.`,
      `The horizon is ${one(r, ['a pencil line', 'due on Wednesday', 'slightly crooked', 'being rubbed out and done again'])}. ${one(r, ['Do not touch it.', 'We think it is an improvement.', 'Ships are asked to wait.'])}`];
  },
  shipping: (r, [a, b, c]) => ['Shipping for Port Umber, finished and unfinished.',
    `The ${a} has sailed, ${one(r, ['though she has no back', 'as far as the fold', 'in a sea coloured only to the waterline', 'and was given a crew at the last moment'])}.`,
    `The ${b} is ${one(r, ['loading turpentine and hope', 'waiting for her masts', 'to be moved half an inch to the right', 'very good from this side'])}. ${one(r, ['Her captain has asked for hands.', 'It will all come together.', 'We try not to stare.'])}`,
    `The ${c} ${one(r, ['has reached the edge, and reports more table', 'is now a lighthouse, after a change of mind', 'was signed this morning, so that is her done', 'met something labelled Here Be, and nothing after it'])}.`],
  extra: { label: 'Corrections', lines: (r) => {
    const [a, b] = some(r, ['The town hall is not a ruin. It is not finished', 'Scale is one inch to the mile, except for the baker, who is actual size', 'North has been moved, and is happier', 'The river was a crack in the paper. It has fish now, so it stays', 'The mayor would like a nose'], 2);
    return ['Corrections and additions.', `${a}. ${b}.`, one(r, ['Please update your maps in soft pencil.', 'The mapmaker is having his lunch.', 'More when there is more.'])];
  } },
  song: song({ step: 0.34, per: 8, chords: [0, 2, 1, 4], scale: [0, 2, 4, 6, 8, 10], low: 5, high: 13, density: 0.3, level: 1.5 }, (a, out, at, { bar, block, beat, chord, tune, note }) => {
    if (bar === 3 && block % 2) { if (beat === 0) a.mallet(out, note(48, 0), at, 2.4, 0.12); return; } // he has not written this bit
    if (beat === 0) { a.mallet(out, note(36, chord), at, 2.4, 0.2); a.pad(out, note(48, chord + 2), at, 2.4, 0.045); }
    if (beat === 3 || beat === 6) a.mallet(out, note(48, chord + beat / 3 + 1), at, 1.6, 0.1);
    if (tune !== null) a.mallet(out, note(60, tune - 2), at, 1.9, 0.16);
  }),
  view(g, t) {
    box(g, '#fbf3df', 0, 0, VIEW_W, VIEW_H);
    const ink = '#8a7a72', pen = (pts) => line(g, ink, 1, pts);
    // the pencil half
    for (let i = 0; i < 8; i++) pen([[250 + i * 26, 134 + i * 7], [480, 134 + i * 7]]);
    pen([[230, 118], [480, 118]]); pen([[392, 118], [392, 70], [412, 52], [432, 70], [432, 118]]); pen([[392, 70], [432, 70]]); pen([[350, 118], [350, 84], [390, 84]]); pen([[358, 92], [368, 92], [368, 104], [358, 104], [358, 92]]); pen([[376, 92], [386, 92], [386, 104], [376, 104], [376, 92]]); pen([[438, 118], [438, 90], [470, 90], [470, 118]]);
    g.setLineDash([4, 4]); pen([[440, 40], [470, 22]]); pen([[300, 40], [340, 40], [340, 60]]); g.setLineDash([]);
    pen([[318, 160], [326, 176], [380, 176], [390, 160], [318, 160]]); pen([[352, 160], [352, 104]]); pen([[356, 110], [356, 152], [382, 152], [356, 110]]);
    // the painted half, ending in a brushy edge
    g.save(); g.beginPath(); g.moveTo(0, 0); g.lineTo(262, 0);
    for (let y = 0; y <= 200; y += 8) g.lineTo(262 + 16 * Math.sin(y * 0.9) + 11 * Math.sin(y * 0.23 + 1) + y * 0.12, y);
    g.lineTo(0, 200); g.clip();
    sky(g, '#e39a4c', '#f8d9a0'); disc(g, '#fff3cf', 206, 52, 17);
    hill(g, '#a65a3a', [[0, 92], [80, 70], [170, 98], [300, 86]]);
    box(g, '#2d7f86', 0, 118, 330, 82); for (let i = 0; i < 22; i++) line(g, i % 2 ? '#57a8a4' : '#f8d9a0', 1.6, [[(i * 53) % 310, 126 + ((i * 19) % 72)], [((i * 53) % 310) + 14 + 5 * Math.sin(t + i), 126 + ((i * 19) % 72)]]);
    [[4, 46, 30, '#c9573f'], [36, 60, 26, '#f0d6a4'], [64, 40, 32, '#7a3b52'], [98, 54, 28, '#d9893f'], [128, 48, 30, '#f0d6a4'], [160, 62, 26, '#c9573f']].forEach(([x, h, w, c]) => { box(g, c, x, 122 - h, w, h); shape(g, '#5a2c34', [[x - 2, 122 - h], [x + w / 2, 108 - h], [x + w + 2, 122 - h]]); for (let k = 0; k < 4; k++) box(g, '#3a2030', x + 5 + (k % 2) * (w - 16), 130 - h + (k >> 1) * 15, 6, 8); });
    box(g, '#6b4236', 0, 120, 196, 9); for (let x = 6; x < 196; x += 24) box(g, '#4d2d2a', x, 126, 5, 16);
    const by = 158 + 1.5 * Math.sin(t * 0.9); oval(g, '#1f646c', 128, by + 14, 52, 5); g.fillStyle = '#7a2436'; g.beginPath(); g.moveTo(80, by - 4); g.lineTo(178, by - 4); g.quadraticCurveTo(168, by + 14, 152, by + 14); g.lineTo(98, by + 14); g.quadraticCurveTo(84, by + 10, 80, by - 4); g.fill(); box(g, '#f8e8c8', 80, by - 5, 98, 3); box(g, '#4d2d2a', 126, by - 66, 3, 62); shape(g, '#fbf3df', [[132, by - 62], [132, by - 10], [168, by - 10]]); shape(g, '#e9c48a', [[123, by - 54], [123, by - 10], [96, by - 10]]);
    g.restore();
    // his brush
    at(g, 296 + 5 * Math.sin(t * 0.7), 84 + 24 * Math.sin(t * 0.35), 1, () => { g.rotate(0.75); box(g, '#5a2c34', -3.5, -108, 7, 78); box(g, '#c9b27a', -5, -32, 10, 15); shape(g, '#2d7f86', [[-5, -17], [5, -17], [4, -6], [0, 4], [-4, -6]]); });
  },
});

STATIONS.push({
  id: 'perrin', freq: 261.3, name: 'Little Perrin', about: 'the observatory on a very small moon',
  voice: { pitch: 1.25, rate: 0.94, hz: 205 }, echo: 0.6,
  ships: ['Comet’s Umbrella', 'Tin Lizard', 'Polite Rocket', 'Soup of the Day', 'Apogee Annie', 'Slightly Further'],
  idents: ['Little Perrin observatory, population three and a telescope.', 'This is Little Perrin, looking back at you.', 'You are receiving Little Perrin. Our regards to gravity.'],
  weather(r) {
    const [a, b] = some(r, ['the near side', 'the far side, which is not very far', 'Teacup Crater', 'the flagpole', 'the vegetable dome'], 2);
    return ['Weather for Little Perrin. There is none, but we like to be thorough.',
      `On ${a}, ${one(r, ['stars, in the usual places', 'a fine dust, from a passing thought', 'silence, with quiet spells later', 'shade, then the other sort of shade'])}.`,
      `At ${b}, ${one(r, ['a gentle shower of something sparkling', 'starlight, slightly out of date', 'sunrise, every forty minutes', 'the shadow of a planet, wiping its feet'])}.`,
      `The big planet is ${one(r, ['full', 'leaning in', 'wearing its good rings', 'pretending not to watch us'])} tonight. ${one(r, ['Do wave.', 'We have drawn the blinds halfway.', 'It hums, if you stand still.'])}`];
  },
  shipping: (r, [a, b, c]) => ['Shipping in the local sky.',
    `The ${a} passed at a distance of ${one(r, ['one hat', 'nine hundred miles, or perhaps inches', 'a decent throw', 'several birthdays'])}, ${one(r, ['with all her lights on', 'playing the accordion', 'towing a smaller moon', 'and asked if we needed milk'])}.`,
    `The ${b} has landed in Teacup Crater to deliver ${one(r, ['a letter from the future, and a bill', 'one lemon', 'the other sock', 'a chess move'])}. ${one(r, ['There was dancing.', 'We have been waiting since March.', 'It is our turn now.'])}`,
    `The ${c} will be visible ${one(r, ['at ten, above the kettle', 'for the rest of your life, if you are patient', 'to anyone lying on their back', 'as a small, confident dot'])}.`],
  extra: { label: 'Observations', lines: (r) => {
    const [a, b] = some(r, ['A new star has been named after the cook', 'We counted them all again, and there is one left over', 'The telescope was pointed at itself, and blushed', 'Somebody jumped on Monday, and is due down shortly', 'Your house was visible for a moment. You had left the light on'], 2);
    return ['Tonight’s observations.', `${a}. ${b}.`, one(r, ['Clear skies.', 'We will keep looking.', 'Written up in the good notebook.'])];
  } },
  song: song({ step: 0.19, per: 16, chords: [0, 5, 1, 4], scale: [0, 2, 4, 6, 7, 9, 11], low: 6, high: 14, density: 0.14, level: 1.1 }, (a, out, at, { slot, beat, chord, tune, note }) => {
    if (beat === 0) for (const k of [0, 2, 4]) a.pad(out, note(48, chord + k), at, 3, 0.05);
    a.spark(out, note(60, chord + [0, 2, 4, 7, 4, 2, 6, 4][beat % 8]), at, 0.24, beat % 4 ? 0.035 : 0.055);
    if (beat % 8 === 0) a.bass(out, note(36, chord), at, 1.2, 0.18);
    if (tune !== null) a.bell(out, note(72, tune - 7), at, 1.6, 0.055);
  }),
  view(g, t) {
    sky(g, '#17123a', '#3a2566');
    for (let i = 0; i < 90; i++) { g.globalAlpha = 0.5 + 0.4 * Math.sin(t * 0.5 + i); disc(g, i % 7 ? '#fff6e0' : '#ffb7a0', (i * 97.3) % 480, (i * 53.7) % 170, i % 9 ? 0.8 : 1.5); } g.globalAlpha = 1;
    // the big planet
    g.save(); g.translate(130, 78); g.rotate(-0.32);
    g.strokeStyle = '#d9a6c4'; g.lineWidth = 7; g.beginPath(); g.ellipse(0, 0, 104, 21, 0, Math.PI, 0); g.stroke();
    g.save(); g.beginPath(); g.arc(0, 0, 57, 0, 7); g.clip(); box(g, '#f0a06a', -60, -60, 120, 120); box(g, '#f7c38a', -60, -36, 120, 13); box(g, '#d9755c', -60, -12, 120, 15); box(g, '#f7c38a', -60, 16, 120, 7); box(g, '#c95f58', -60, 32, 120, 11); oval(g, '#ffe0ae', -56 + mod(t * 2 + 40, 130), 9, 13, 6); g.globalAlpha = 0.35; disc(g, '#2a174d', 34, 22, 62); g.globalAlpha = 1; g.restore();
    g.strokeStyle = '#f2c6d8'; g.lineWidth = 7; g.beginPath(); g.ellipse(0, 0, 104, 21, 0, 0, Math.PI); g.stroke(); g.strokeStyle = '#a878ae'; g.lineWidth = 2; g.beginPath(); g.ellipse(0, 0, 115, 25, 0, 0, Math.PI); g.stroke(); g.restore();
    // the moon and the observatory
    disc(g, '#cfc6df', 330, 372, 236); disc(g, '#b5a9cd', 356, 392, 236);
    for (const [x, y, w] of [[262, 172, 15], [420, 176, 20], [214, 190, 12], [330, 190, 17]]) { oval(g, '#9d90ba', x, y, w, w * 0.32); oval(g, '#85779f', x + 1, y - 1, w * 0.82, w * 0.2); }
    box(g, '#f2e9f4', 306, 116, 56, 27); g.fillStyle = '#e4574c'; g.beginPath(); g.arc(334, 117, 28, Math.PI, 0); g.fill(); g.fillStyle = '#b93f45'; g.beginPath(); g.arc(334, 117, 28, -0.9, 0); g.lineTo(334, 117); g.fill();
    g.save(); g.translate(330, 98); g.rotate(-0.75 + 0.12 * Math.sin(t * 0.15)); box(g, '#33285a', 0, -6, 46, 12); box(g, '#ffd98a', 44, -7.5, 5, 15); g.restore();
    box(g, '#ffd98a', 313, 124, 9, 9); box(g, '#ffd98a', 327, 124, 9, 9); box(g, '#33285a', 344, 124, 11, 19);
    line(g, '#f2e9f4', 2, [[392, 146], [392, 116]]); shape(g, '#ffd98a', [[392, 116], [411, 121], [392, 127]]);
    const k = mod(t * 0.05, 1), x = 500 - k * 560, y = 26 + 26 * Math.sin(k * 3); at(g, x, y, 0.8, () => { g.rotate(-1.5); shape(g, '#ffb34d', [[-4, 14], [4, 14], [0, 26 + 3 * Math.sin(t * 5)]]); oval(g, '#f2e9f4', 0, 0, 7, 17); shape(g, '#e4574c', [[-6, 6], [-13, 17], [-3, 14]]); shape(g, '#e4574c', [[6, 6], [13, 17], [3, 14]]); disc(g, '#4aa3b8', 0, -4, 3.4); });
  },
});

STATIONS.push({
  id: 'cindrel', freq: 274.7, name: 'Low Cindrel', about: 'a village in a sleeping volcano, trying not to wake it',
  voice: { pitch: 1.0, rate: 0.8, hz: 150, quiet: 0.7 },
  ships: ['Tiptoe', 'Felt Slippers', 'The Hush', 'Whispering Bob', 'Warm Regards', 'Sorry Again'],
  idents: ['This is Low Cindrel. Quietly, please.', 'Low Cindrel, broadcasting in socks.', 'You have found Low Cindrel. Come in, and mind the door.'],
  weather(r) {
    const [a, b] = some(r, ['the east rim', 'Pumice Row', 'the warm pond', 'Aunt Tilda’s terrace', 'the snoring place'], 2);
    return ['The weather in Low Cindrel, very softly.',
      `At ${a}, ${one(r, ['ash, falling like feathers', 'a warm updraught, good for bread', 'a glow, but a friendly one', 'steam, tucked in at the corners'])}.`,
      `Around ${b}, ${one(r, ['one rumble, and then an apology', 'the ground is the temperature of a cat', 'still air. Everyone is holding it', 'a small yawn, from below'])}.`,
      `The mountain slept ${one(r, ['well', 'on its side', 'until six, then turned over', 'better than we did'])}. ${one(r, ['Thank you, everybody.', 'It dreamed about the sea again.', 'Whoever dropped the pan has said sorry.'])}`];
  },
  shipping: (r, [a, b, c]) => ['Shipping, by balloon, over the rim.',
    `The ${a} came down without a sound, bringing ${one(r, ['wool, for the clapper of the bell', 'cushions', 'a cello with no strings, by request', 'soft cheese'])}.`,
    `The ${b} is waiting on the rim until ${one(r, ['the snoring evens out', 'her captain stops sneezing', 'somebody oils the gate', 'the baby is down'])}. ${one(r, ['She has been signalled with a candle.', 'We are all very proud of her.', 'Gently now.'])}`,
    `The ${c} has left with ${one(r, ['glass, wrapped in stories', 'hot bricks, for cold towns', 'our loudest rooster', 'the obsidian spoons'])}. ${one(r, ['She was waved off silently.', 'It is much better already.', 'He will be happier.'])}`],
  extra: { label: 'Household hints', lines: (r) => {
    const [a, b] = some(r, ['Dancing is on Thursday, lying down', 'Hiccups should be taken outside the crater', 'Soup may be sipped, never slurped', 'Quarrels are to be held in writing', 'The brass band has been asked to think their parts'], 2);
    return ['Hints for a quiet house.', `${a}. ${b}.`, one(r, ['That is all. Shh.', 'Sleep well, both of you.', 'Good night, mountain.'])];
  } },
  song: song({ step: 0.38, per: 8, chords: [0, 3, 2, 0], scale: [0, 3, 5, 7, 10], low: 5, high: 12, density: 0.3, level: 1.2 }, (a, out, at, { slot, beat, chord, tune, note }) => {
    if (slot % 16 === 0) a.pad(out, 45, at, 6, 0.09);
    if (beat === 0 || beat === 5) a.mallet(out, note(45, chord), at, 1.4, 0.15);
    if (beat === 2) a.mallet(out, note(57, chord + 2), at, 1, 0.07);
    if (tune !== null) a.mallet(out, note(69, tune - 5), at, 1.1, 0.12);
  }),
  view(g, t) {
    const breath = 0.5 + 0.5 * Math.sin(t * 0.55);
    sky(g, '#1f1638', '#4b2344', '#8f3440');
    for (let i = 0; i < 16; i++) disc(g, '#ffe6c4', 130 + ((i * 67) % 220), 6 + ((i * 23) % 44), 0.9);
    // crater walls
    hill(g, '#5a2a45', [[0, 0], [70, 26], [120, 82], [170, 128], [240, 146], [310, 128], [360, 82], [410, 26], [480, 0]]);
    hill(g, '#3a1a34', [[0, 40], [66, 70], [110, 118], [180, 156], [240, 166], [300, 156], [370, 118], [414, 70], [480, 40]]);
    g.globalAlpha = 0.22 + 0.22 * breath; oval(g, '#ff8a4a', 240, 178, 150, 44); g.globalAlpha = 1;
    oval(g, '#7a1f2c', 240, 184, 104, 17); oval(g, '#e8542f', 240, 184, 92 + 3 * breath, 13); oval(g, '#ffb14a', 240, 184, 66 + 6 * breath, 8); oval(g, '#ffe39a', 236, 183, 34 + 6 * breath, 4);
    // the village on its ledges
    [[60, 92, 1], [92, 122, 1], [128, 146, 1], [168, 164, 0.9], [410, 90, 1], [380, 122, 1], [344, 146, 1], [306, 164, 0.9]].forEach(([x, y, k], i) => at(g, x, y, k, () => {
      box(g, '#2a1228', -24, 0, 48, 5); box(g, ['#e7a27a', '#d97f6a', '#f0c394'][i % 3], -13, -21, 26, 21); g.fillStyle = '#4a2038'; g.beginPath(); g.arc(0, -20, 16, Math.PI, 0); g.fill(); box(g, (i + 1) % 4 ? '#ffe39a' : '#5a2a45', -8, -13, 6, 7); box(g, '#3a1a34', 3, -13, 6, 13);
      line(g, '#2a1228', 1.5, [[18, 0], [18, -15]]); disc(g, '#ffe39a', 18, -16, 2.2);
    }));
    // sleep, rising
    g.font = '700 16px "Atkinson Hyperlegible",sans-serif'; g.fillStyle = '#ffd7a8';
    for (let i = 0; i < 3; i++) { const k = mod(t * 0.11 + i / 3, 1); g.globalAlpha = Math.sin(k * Math.PI) * 0.9; g.save(); g.translate(250 + k * 34 + 5 * Math.sin(k * 9), 164 - k * 88); g.scale(0.7 + k, 0.7 + k); g.fillText('z', 0, 0); g.restore(); } g.globalAlpha = 1;
    const x = 238 + 60 * Math.sin(t * 0.07), y = 52 + 5 * Math.sin(t * 0.4); // a balloon, on tiptoe
    line(g, '#ffe6c4', 1, [[x - 13, y + 10], [x - 5, y + 36]]); line(g, '#ffe6c4', 1, [[x + 13, y + 10], [x + 5, y + 36]]); disc(g, '#6fb3b0', x, y, 21); oval(g, '#f0e2c0', x, y, 9, 21); oval(g, '#e4574c', x, y, 3, 21); box(g, '#a4643c', x - 6, y + 35, 12, 9);
    for (let i = 0; i < 24; i++) { g.globalAlpha = 0.6; disc(g, '#e9cfc4', mod(i * 71 + 12 * Math.sin(t * 0.3 + i), 480), mod(t * (3 + (i % 4)) + i * 37, 200), 1 + (i % 3) * 0.4); } g.globalAlpha = 1;
  },
});
