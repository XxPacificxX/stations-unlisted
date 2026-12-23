# Stations Unlisted

Turn a dial through static and find twelve radio stations from places that never existed. Each has its own generated music, weather reports, shipping news and moving picture.

![The cover: ships on wheels crossing a salt flat](store/images/cover.png)

There are two editions, built from the same code:

- **Demo:** three stations, free, runs in a browser.
- **Full:** twelve stations, four hidden signals, a ship's log, favourites, a mixer and a sleep timer. It runs as a Windows app.

## Build it

You need [Node.js](https://nodejs.org) 22 or newer.

```
npm install
npm run build      # build/demo and build/full: open index.html in either
npm run package    # dist/Stations Unlisted-win32-x64: the Windows app
```

The demo build never contains the paid stations. To put the demo online, zip the contents of `build/demo`. **Don't put `build/full` anywhere public.**

## Where things are

| Path | What it holds |
| --- | --- |
| `src/stations-first.js` | The three demo stations: words, music and pictures |
| `src/stations-more.js` | The other nine stations |
| `src/hidden.js` | The four hidden signals |
| `src/core.js` | The programme clock, music patterns and drawing helpers |
| `src/sound.js` | Instruments, static, announcers and the volume limiter |
| `src/window.js` | The picture window and its static |
| `src/radio.js` | The dial, captions, favourites, ship's log and sleep timer |
| `desktop/` | The Windows app's window and icon |
| `store/` | Cover, screenshots and the buyer's READ ME |
| `licences/` | Font licences |

## Rules for new stations

- Invent every place, ship and person.
- Keep forecasts plainly impossible, so nobody mistakes one for real advice.
- Never include emergency alert tones, distress calls or imitations of official warnings.
- Make music from the instruments in `src/sound.js`. Don't add samples or copy a named artist.
- Keep it suitable for children.

## Rights

This is a commercial product and is not open source. The typefaces, Federo and Atkinson Hyperlegible, are under the SIL Open Font License. The writing, pictures, music patterns and code were made with the help of AI (Claude).
