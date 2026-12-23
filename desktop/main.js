// The desktop window for Stations Unlisted. It opens local files only and has no network access.
const { app, BrowserWindow, Menu, session } = require('electron');
const path = require('path');
if (!app.requestSingleInstanceLock()) app.quit();
// No background connections of Chromium's own, either.
for (const s of ['disable-background-networking', 'disable-component-update', 'disable-domain-reliability', 'no-pings']) app.commandLine.appendSwitch(s);
// And no way out: every host name fails to resolve, with or without a system proxy.
app.commandLine.appendSwitch('no-proxy-server');
app.commandLine.appendSwitch('host-resolver-rules', 'MAP * ~NOTFOUND');
let win;
app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  session.defaultSession.setSpellCheckerEnabled(false); // otherwise it tries to fetch a dictionary
  session.defaultSession.webRequest.onBeforeRequest((d, done) => done({ cancel: !/^(file|data|blob|devtools):/.test(d.url) }));
  session.defaultSession.setPermissionRequestHandler((_, what, done) => done(what === 'fullscreen'));
  win = new BrowserWindow({
    width: 960, height: 960, minWidth: 400, minHeight: 600, backgroundColor: '#2b1426', title: 'Stations Unlisted', icon: path.join(__dirname, 'icon.png'),
    webPreferences: { sandbox: true, contextIsolation: true, nodeIntegration: false, spellcheck: false, backgroundThrottling: false }, // keeps playing when minimised
  });
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  win.webContents.on('will-navigate', (e) => e.preventDefault());
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
});
app.on('window-all-closed', () => app.quit());
