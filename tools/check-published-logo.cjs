'use strict';
const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');
const root = path.join(__dirname, '..');
const approved = require('../.design/published-logo.json');
const fingerprint = bytes => createHash('sha256').update(bytes).digest('hex');
const canonical = text => text.replace(/\r\n/g, '\n');

function checkLockup(section, pattern, treatment, file) {
  const svg = section?.match(pattern)?.[1];
  if (!svg || fingerprint(canonical(svg)) !== approved.lockups[treatment]) {
    throw Error('Unexpected ' + treatment + ' lockup in ' + file);
  }
}

for (const route of ['index', 'live', 'about', 'booking', 'check-in', 'privacy']) {
  for (const lang of ['', '-en']) {
    const file = route + lang + '.html';
    const html = fs.readFileSync(path.join(root, file), 'utf8');
    const link = /<a class="brand"[^>]*>(<svg\b[\s\S]*?<\/svg>)<\/a>/;
    const mast = html.match(/<header\b[\s\S]*?<\/header>/)?.[0];
    checkLockup(mast, link, 'light', file);
    checkLockup(html.match(/<footer\b[\s\S]*?<\/footer>/)?.[0], link, 'dark', file);
    checkLockup(html.match(/<dialog\b[^>]*id="site-menu"[\s\S]*?<\/dialog>/)?.[0],
      /<span class="drawer-wordmark"[^>]*>(<svg\b[\s\S]*?<\/svg>)<\/span>/, 'light', file);
    for (const icon of ['favicon.ico', 'assets/brand/icon-192.png', 'assets/brand/favicon.svg', 'assets/brand/apple-touch-icon.png', 'site.webmanifest']) {
      if (!html.includes('href="/' + icon + '"')) throw Error(file + ' omits ' + icon);
    }
  }
}
for (const [file, digest] of Object.entries(approved.assets)) {
  const data = fs.readFileSync(path.join(root, file));
  const bytes = /\.(svg|webmanifest)$/.test(file) ? canonical(data.toString('utf8')) : data;
  if (fingerprint(bytes) !== digest) throw Error('Published identity differs at ' + file);
}
console.log('Approved Doorleaf logo verified in the header, menu and footer on all twelve published pages, with its web icons.');
