'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const root = path.join(__dirname, '..');
const approved = require('../.design/published-logo.json');
const fingerprint = value => createHash('sha256').update(value).digest('hex');

for (const route of ['index','platform','approach','owners','demo']) {
  for (const lang of ['', '-en']) {
    const file = route + lang + '.html';
    const html = fs.readFileSync(path.join(root, file), 'utf8');
    const links = Array.from(html.matchAll(/<a\b[^>]*\bclass="brand"[^>]*>([\s\S]*?)<\/a>/g), match => match[1]);
    if (!links.length) throw Error('Brand lockup missing from ' + file);
    for (const link of links) {
      const symbol = link.match(/<svg\b[\s\S]*?<\/svg>/)?.[0];
      if (!symbol || fingerprint(symbol.replace(/\r\n/g, '\n')) !== approved.inlineSvgSha256) {
        throw Error('Brand mark differs from the reviewed artwork in ' + file + '. Complete the logo-design checkpoint before updating the published record.');
      }
    }
  }
}
for (const file of ['favicon.png', 'favicon-light.png']) {
  if (fingerprint(fs.readFileSync(path.join(root, file))) !== approved.favicons[file]) {
    throw Error('Favicon differs from the reviewed artwork: ' + file);
  }
}
console.log('Public marks match the reviewed identity on all ten pages.');
