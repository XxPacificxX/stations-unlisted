// npm run package  ->  dist/Stations Unlisted-win32-x64, the folder buyers get. Zip it to sell it.
// Add another platform to try it there: npm run package -- linux
// Set ELECTRON_ZIPS to a folder of Electron downloads to work offline.
import { packager } from '@electron/packager';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const root = import.meta.dirname, { version } = JSON.parse(fs.readFileSync(path.join(root, 'package.json')));
execFileSync(process.execPath, [path.join(root, 'build.js')], { stdio: 'inherit' });

const app = fs.mkdtempSync(path.join(os.tmpdir(), 'stations-unlisted-'));
for (const f of ['main.js', 'icon.png']) fs.copyFileSync(path.join(root, 'desktop', f), path.join(app, f));
fs.cpSync(path.join(root, 'build', 'full'), path.join(app, 'app'), { recursive: true });
fs.writeFileSync(path.join(app, 'package.json'), JSON.stringify({ name: 'stations-unlisted', productName: 'Stations Unlisted', version, main: 'main.js' }));

const made = [];
for (const platform of process.argv.length > 2 ? process.argv.slice(2) : ['win32']) made.push(...await packager({
  dir: app, out: path.join(root, 'dist'), overwrite: true, asar: true, quiet: true, platform, arch: 'x64',
  electronVersion: '45.8.2', electronZipDir: process.env.ELECTRON_ZIPS, icon: path.join(root, 'desktop', 'icon.ico'),
  appVersion: version, appCopyright: 'Stations Unlisted',
  win32metadata: { CompanyName: 'Stations Unlisted', ProductName: 'Stations Unlisted', FileDescription: 'Stations Unlisted' },
}));
for (const folder of made) {
  fs.cpSync(path.join(root, 'licences'), path.join(folder, 'licences'), { recursive: true });
  fs.copyFileSync(path.join(root, 'store', 'READ ME.txt'), path.join(folder, 'READ ME.txt'));
  console.log(folder);
}
fs.rmSync(app, { recursive: true });
