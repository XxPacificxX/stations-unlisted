// node build.js   ->  build/demo and build/full. The demo never contains the paid stations.
const fs = require('fs'), path = require('path'), here = (...p) => path.join(__dirname, ...p), read = (f) => fs.readFileSync(here('src', f), 'utf8');
const editions = {
  demo: { scripts: ['core', 'stations-first', 'sound', 'window', 'radio'], sections: 'sections-demo.html', title: 'Stations Unlisted free demo',
    intro: 'Turn the dial through the static. Three places that never existed are on the air.',
    search: 'Free demo of Stations Unlisted, a playable old-fashioned radio. Turn the dial through static to find three stations from places that never existed, each with its own generated music, weather report and shipping news, and a picture that clears as you tune in. A plum-coloured radio set on a pink wall. Ambient toy, interactive fiction, radio simulator.' },
  full: { scripts: ['core', 'stations-first', 'stations-more', 'hidden', 'sound', 'window', 'radio'], sections: 'sections-full.html', title: 'Stations Unlisted',
    intro: 'Turn the dial through the static. Twelve places that never existed are on the air.',
    search: 'Stations Unlisted, full version: a playable old-fashioned radio. Turn the dial through static to find twelve stations from places that never existed and four hidden signals, each with generated music, spoken bulletins and a moving picture. Has favourites, a ship’s log, a mixer, a sleep timer and a dim lamp. A plum-coloured radio set on a pink wall. Ambient toy, interactive fiction, radio simulator.' },
};
fs.rmSync(here('build'), { recursive: true, force: true });
for (const [name, e] of Object.entries(editions)) {
  const out = here('build', name); fs.mkdirSync(path.join(out, 'fonts'), { recursive: true });
  const fill = { TITLE: e.title, SEARCH: e.search, INTRO: e.intro, FONTS: '<link rel="stylesheet" href="fonts/fonts.css">', SECTIONS: read(e.sections).trim(),
    PRIVACY: 'What you find is remembered on this device only. Nothing about you is collected or sent anywhere.', SCRIPTS: e.scripts.map((s) => `<script src="${s}.js"></script>`).join('') };
  fs.writeFileSync(path.join(out, 'index.html'), read('index.html').replace(/\{\{(\w+)\}\}/g, (_, k) => fill[k]));
  for (const f of ['style.css', ...e.scripts.map((s) => s + '.js')]) fs.copyFileSync(here('src', f), path.join(out, f));
  for (const f of fs.readdirSync(here('fonts'))) fs.copyFileSync(here('fonts', f), path.join(out, 'fonts', f));
}
console.log('built', Object.keys(editions).join(', '));
