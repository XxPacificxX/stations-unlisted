// The set itself: dial, volume, captions, stations found, favourites, ship's log and sleep timer.
{
  const FULL = typeof HIDDEN !== 'undefined';
  document.body.classList.add(FULL ? 'fullv' : 'demo');
  const $ = (id) => document.getElementById(id);
  const LOW = 148, HIGH = 284, PER_TURN = 32, WIDTH = 1.7, NARROW = 0.55, KEY = 'stations-unlisted';
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const wide = STATIONS.slice().sort((a, b) => a.freq - b.freq), secret = FULL ? HIDDEN : [], all = [...wide, ...secret];
  const byId = (id) => all.find((s) => s.id === id);

  // --- What the radio remembers (in this browser or app only)
  let saved = {};
  try {
    saved = JSON.parse(localStorage.getItem(KEY) || localStorage.getItem('lost-longwave')) || {}; // the second key is an earlier name
    if (!saved.found) saved.found = (JSON.parse(localStorage.getItem('ghost-radio')) || {}).found; // from the first demo
  } catch {}
  const known = (list) => (Array.isArray(list) ? list : []).filter(byId);
  let freq = Number.isFinite(saved.freq) ? clamp(saved.freq, LOW, HIGH) : 181;
  const found = new Set(known(saved.found)), ships = new Set(Array.isArray(saved.ships) ? saved.ships : []);
  let favourites = known(saved.favourites).slice(0, 6);
  const sound = new RadioSound(all), view = new PictureWindow($('view'));
  for (const id of ['vol', 'music', 'voice', 'static']) if ($(id) && Number.isFinite(saved[id])) $(id).value = saved[id];
  const levels = () => { if (FULL) for (const id of ['music', 'voice', 'static']) sound.levels[id] = $(id).value / 100; };
  sound.volume = $('vol').value / 100; levels();
  if (saved.spoken === false) sound.spoken = false;
  let lamp = saved.lamp === 'down' ? 'down' : 'up';
  function save() {
    const s = { freq, found: [...found], ships: [...ships], favourites, spoken: sound.spoken, lamp };
    for (const id of ['vol', 'music', 'voice', 'static']) if ($(id)) s[id] = +$(id).value;
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {}
  }

  let on = false, dragging = false, sliding = false, touched = 0, glide = null, lostSince = 0, best = null, strength = 0, sleepAt = 0, heard = '', heardAt = 0;
  const signals = {};
  const stationsFound = () => wide.filter((s) => found.has(s.id)).length;

  // --- Drawing the lists. Every name here comes from the station files, never from the listener.
  const place = (f) => 3 + ((f - LOW) / (HIGH - LOW)) * 94;
  let marks = '';
  for (let f = 150; f <= 280; f += 5) marks += `<i class="${f % 10 ? '' : 'big'}" style="left:${place(f)}%"></i>` + (f % 10 ? '' : `<b style="left:${place(f)}%">${f}</b>`);
  const star = '<svg viewBox="0 0 24 24"><path d="M12 3l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.4l-5.7 3.1 1.2-6.4L2.8 9.7l6.4-.8z"/></svg>';
  function drawLists() {
    const n = stationsFound(), total = wide.length;
    LISTENER.found = n;
    $('marks').innerHTML = marks + all.filter((s) => found.has(s.id)).map((s) => `<u class="${s.hidden ? 'h' : ''}" style="left:${place(s.freq)}%"></u>`).join('');
    $('count').textContent = n === total ? `You found all ${total === 3 ? 'three' : 'twelve'} stations` : `Stations found: ${n} of ${total}`;
    $('list').innerHTML = wide.map((s) => found.has(s.id)
      ? `<li><button class="go" data-go="${s.id}"><span class="name">${s.name}</span>${s.about}</button>${FULL ? `<button class="star" data-star="${s.id}" aria-pressed="${favourites.includes(s.id)}" aria-label="Favourite: ${s.name}">${star}</button>` : ''}</li>`
      : '<li><div class="no">Still out there, somewhere in the static</div></li>').join('');
    if (!FULL) return;
    $('presets').innerHTML = Array.from({ length: 6 }, (_, i) => favourites[i]
      ? `<button data-go="${favourites[i]}" title="Press ${i + 1}">${byId(favourites[i]).name}</button>` : `<button disabled>${i ? '&nbsp;' : 'Star a station'}</button>`).join('');
    $('hcount').textContent = `Hidden signals: ${secret.filter((s) => found.has(s.id)).length} of ${secret.length}`;
    $('hidden').innerHTML = secret.map((s) => found.has(s.id)
      ? `<li><button class="go" data-go="${s.id}"><span class="name">${s.name}</span>${s.about}</button></li>` : `<li><div class="no">${s.clue}</div></li>`).join('');
    const every = wide.flatMap((s) => s.ships);
    $('scount').textContent = `Ship’s log: ${every.filter((x) => ships.has(x)).length} of ${every.length}`;
    $('ships').innerHTML = wide.map((s) => `<li><h3>${found.has(s.id) ? s.name : 'Not found yet'}</h3><ul>${s.ships.map((x) => (ships.has(x) ? `<li class="got">${x}</li>` : '<li>Not heard yet</li>')).join('')}</ul></li>`).join('');
  }

  // --- Tuning
  function tune(f) {
    freq = clamp(f, LOW, HIGH);
    const offsets = {};
    best = null; strength = 0;
    for (const s of all) {
      offsets[s.id] = freq - s.freq;
      signals[s.id] = s.hidden && !s.awake() ? 0 : Math.exp(-((offsets[s.id] / (s.hidden ? NARROW : WIDTH)) ** 2));
      if (signals[s.id] > strength) { strength = signals[s.id]; best = s; }
    }
    if (on && best && strength > 0.8 && !found.has(best.id)) { found.add(best.id); drawLists(); save(); }
    sound.tune(signals, offsets);
    $('needle').style.left = place(freq) + '%';
    $('dial').style.setProperty('--r', `${((freq - LOW) / PER_TURN) * 360}deg`); // the light stays put as the dial turns
    $('dial').setAttribute('aria-valuenow', freq.toFixed(1));
    $('dial').setAttribute('aria-valuetext', `${freq.toFixed(1)}, ${strength > 0.8 && on ? best.name : 'static'}`);
    $('eye').style.setProperty('--s', on ? strength.toFixed(3) : 0);
  }
  const turn = (by) => { glide = null; touched = performance.now(); tune(freq + by); };
  function go(id) { glide = byId(id).freq; if (!on) power(); }

  // --- Captions, the log and the sleep timer
  const put = (id, text) => { if ($(id).textContent !== text) $(id).textContent = text; };
  function caption(now) {
    if (!on) return;
    if (strength > 0.03) lostSince = now;
    if (strength > 0.45) {
      const air = onAir(best, Date.now() / 1000);
      put('name', best.name);
      put('line', air.line ? air.line.text : best.hidden ? '…' : 'Music');
      const wait = air.next ? Math.ceil(air.next.wait) : 0;
      put('next', air.label || (air.next ? `${air.next.label} in ${Math.floor(wait / 60)}:${String(wait % 60).padStart(2, '0')}` : ''));
      if (FULL) {
        put('over', air.line ? air.line.text : best.name);
        if (air.key !== heard) { heard = air.key; heardAt = now; }
        if (air.line && air.line.kind === 'shipping' && now - heardAt > 1500) {
          const ship = best.ships.find((x) => air.line.text.includes(x) && !ships.has(x));
          if (ship) { ships.add(ship); drawLists(); save(); }
        }
      }
    } else {
      const faint = strength > 0.03;
      put('name', faint ? 'Something is there' : 'Static');
      let text = faint ? (best.hidden ? 'Very faint, and very narrow. A hair at a time.' : 'A signal is coming through. Go slowly.') : 'Nothing here but weather. Keep turning.';
      if (!faint && now - lostSince > 14000) {
        const left = wide.filter((s) => !found.has(s.id));
        if (left.length) {
          const near = left.reduce((a, b) => (Math.abs(a.freq - freq) < Math.abs(b.freq - freq) ? a : b));
          text = `You think you hear music, a little ${near.freq > freq ? 'higher' : 'lower'} on the dial.`;
        }
      }
      put('line', text); put('next', ''); if (FULL) put('over', '');
    }
    if ($('over')) $('over').style.visibility = $('over').textContent ? 'visible' : 'hidden';
  }
  function minding() { // once a second
    if (!FULL || !sleepAt) return;
    const left = sleepAt - Date.now(), mins = Math.ceil(left / 60000);
    if (left <= 0) { cancelSleep(); if (on) power(); return; }
    sound.fade = Math.min(1, left / 45000); sound.setVolume(sound.volume);
    put('sleeping', mins > 1 ? `Switching off in ${mins} minutes.` : 'Switching off in less than a minute.');
  }
  function cancelSleep() { sleepAt = 0; $('sleep').value = '0'; sound.fade = 1; sound.setVolume(sound.volume); put('sleeping', ''); }

  async function power() {
    if (on) {
      on = false; sound.stop();
      put('name', 'The set is off'); put('line', 'The stations carry on without you.'); put('next', '');
      if (FULL && sleepAt) cancelSleep();
    } else {
      try { await sound.start(); } catch { put('line', 'The sound would not start. Try switching on again.'); return; }
      on = true; lostSince = performance.now();
    }
    document.body.classList.toggle('on', on);
    put('power', on ? 'Switch off' : 'Switch on');
    $('power').setAttribute('aria-pressed', on);
    tune(freq);
  }

  // --- Controls
  $('start').onclick = () => { power(); $('dial').focus({ preventScroll: true }); };
  $('power').onclick = power;
  $('vol').oninput = (e) => { sound.setVolume(e.target.value / 100); save(); };
  const talks = [$('talk'), $('talk2')].filter(Boolean);
  const showTalk = () => talks.forEach((b) => { b.textContent = `Spoken voice: ${sound.spoken ? 'on' : 'off'}`; b.setAttribute('aria-pressed', sound.spoken); });
  talks.forEach((b) => (b.onclick = () => { sound.spoken = !sound.spoken; sound.hush(); showTalk(); save(); }));
  $('down').onclick = () => { turn(-0.3); save(); };
  $('up').onclick = () => { turn(0.3); save(); };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-go]'), s = e.target.closest('[data-star]');
    if (b) { go(b.dataset.go); if (!b.closest('.set')) $('set').scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth', block: 'start' }); }
    if (s) {
      const id = s.dataset.star;
      if (favourites.includes(id)) favourites = favourites.filter((x) => x !== id);
      else favourites = [...favourites, id].slice(-6);
      drawLists(); save(); document.querySelector(`[data-star="${id}"]`).focus();
    }
  });
  if (FULL) {
    for (const id of ['music', 'voice', 'static']) $(id).oninput = () => { levels(); tune(freq); save(); };
    const showLamp = () => { document.documentElement.dataset.lamp = lamp; put('lamp', lamp === 'down' ? 'Turn the lamp up' : 'Turn the lamp down'); $('lamp').setAttribute('aria-pressed', lamp === 'down'); };
    $('lamp').onclick = () => { lamp = lamp === 'down' ? 'up' : 'down'; showLamp(); save(); };
    showLamp();
    $('sleep').onchange = (e) => { const m = +e.target.value; if (!m) return cancelSleep(); sleepAt = Date.now() + m * 60000; minding(); };
    if (!document.fullscreenEnabled) $('fill').style.display = 'none';
    $('fill').onclick = () => $('pane').requestFullscreen().catch(() => ($('fill').style.display = 'none'));
    let sure = 0;
    $('wipe').onclick = () => {
      if (Date.now() - sure > 5000) { sure = Date.now(); put('wipe', 'Press again to forget it all'); setTimeout(() => put('wipe', 'Forget everything I’ve found'), 5000); return; }
      sure = 0; found.clear(); ships.clear(); favourites = []; heard = ''; drawLists(); save(); tune(freq); put('wipe', 'Forget everything I’ve found');
    };
    addEventListener('keydown', (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|SELECT)$/.test(e.target.tagName)) return;
      const i = '123456'.indexOf(e.key); if (e.key.length === 1 && i >= 0 && favourites[i]) go(favourites[i]);
    });
  }

  // Turn the dial round its centre, as you would a real one.
  const angle = (e) => { const r = $('dial').getBoundingClientRect(); return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2); };
  let from = 0;
  $('dial').onpointerdown = (e) => { dragging = true; glide = null; from = angle(e); $('dial').setPointerCapture(e.pointerId); };
  $('dial').onpointermove = (e) => {
    if (!dragging) return;
    const a = angle(e); let d = a - from;
    if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI;
    from = a; turn((d / (2 * Math.PI)) * PER_TURN);
  };
  $('dial').onpointerup = $('dial').onpointercancel = () => { dragging = false; touched = performance.now(); save(); };
  $('dial').addEventListener('wheel', (e) => { e.preventDefault(); turn(clamp(e.deltaY || e.deltaX, -40, 40) * 0.01); save(); }, { passive: false });
  $('dial').onkeydown = (e) => {
    const by = { ArrowRight: 0.2, ArrowUp: 0.2, ArrowLeft: -0.2, ArrowDown: -0.2, PageUp: 4, PageDown: -4, Home: LOW - freq, End: HIGH - freq }[e.key];
    if (by === undefined) return;
    e.preventDefault(); turn(by); save();
  };
  const slide = (e) => { const r = $('scale').getBoundingClientRect(); turn(LOW + (((e.clientX - r.left) / r.width) * 100 - 3) / 94 * (HIGH - LOW) - freq); };
  $('scale').onpointerdown = (e) => { sliding = true; $('scale').setPointerCapture(e.pointerId); slide(e); };
  $('scale').onpointermove = (e) => { if (sliding) slide(e); };
  $('scale').onpointerup = $('scale').onpointercancel = () => { sliding = false; touched = performance.now(); save(); };

  let drawn = 0, before = performance.now();
  function frame(now) {
    const dt = Math.min(0.1, (now - before) / 1000); before = now;
    if (glide !== null) { // a known station was picked: sweep across to it
      const gap = glide - freq;
      tune(freq + Math.sign(gap) * Math.min(Math.abs(gap), 55 * dt));
      if (Math.abs(glide - freq) < 0.01) { glide = null; save(); }
    } else if (on && !dragging && !sliding && strength > 0.35 && strength < 0.9995 && now - touched > 350) {
      tune(freq + (best.freq - freq) * Math.min(1, dt * 3)); // let go nearby and the set settles on the station
    }
    if (now - drawn > 45) {
      drawn = now;
      view.draw(on, best, strength, now / 1000, calm.matches);
      caption(now);
      const label = !on ? 'The radio’s picture window, dark' : strength > 0.45 ? `A view of ${best.name}, ${best.about}` : 'Static in the radio’s picture window';
      if ($('view').getAttribute('aria-label') !== label) $('view').setAttribute('aria-label', label);
    }
    requestAnimationFrame(frame);
  }
  setInterval(() => sound.tick(signals), 90);
  setInterval(minding, 1000);
  if ('speechSynthesis' in window) speechSynthesis.getVoices();
  addEventListener('pagehide', () => { save(); sound.hush(); });
  drawLists(); showTalk(); tune(freq); requestAnimationFrame(frame);
}
