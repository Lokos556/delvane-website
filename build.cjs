'use strict';
const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');
const render = require('./assets/edition.cjs');
const pages = ['index','platform','approach','owners','demo'];
const families = new Set(['liquid','shift','heron','reveal','antimetal']);
const revision = createHash('sha256');
for (const file of ['brand/doorleaf-symbol.svg','brand/doorleaf-horizontal.svg','brand/doorleaf-horizontal-reverse.svg','brand/favicon.svg','edition.cjs','stay-tour.cjs','journal-illustrations.cjs','stay-tour.css','stay-tour.js','field-guide.cjs','demo-visit.cjs','demo-visit.js','product.css','product.js','facade.js','edition.css','edition.js','edition-boot.js','fallingwater.jpg','fallingwater-landscape.jpg']) revision.update(fs.readFileSync(path.join(__dirname,'assets',file)));
const hash = revision.digest('hex').slice(0,12);
for (const en of [false,true]) {
  const seen = new Set();
  const titles = new Set();
  for (const page of pages) {
    const name = page + (en ? '-en' : '') + '.html';
    const html = render(page,en,hash,true);
    const mainHeading = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g);
    if (mainHeading?.length !== 1 || titles.has(mainHeading[0])) throw Error('Distinct main heading required in '+name);
    titles.add(mainHeading[0]);
    if (/http-equiv=["']refresh|assets\/redirect\.js/.test(html)) throw Error('Redirect found in '+name);
    const nav = html.match(/<nav\b[^>]*>[\s\S]*?<\/nav>/)?.[0] || '';
    for (const route of ['platform','approach','owners']) {
      if (!nav.includes('href="'+route+(en?'-en':'')+'.html"')) throw Error('Missing main navigation destination in '+name);
    }
    for (const tag of html.match(/<(?:button|a)\b[^>]*>/g) || []) {
      const classes = tag.match(/\bclass="([^"]*)"/)?.[1].split(/\s+/) || [];
      const href = tag.match(/\bhref="([^"]+)"/)?.[1];
      const kind = tag.match(/\bdata-button="([^"]+)"/)?.[1];
      const regularLink = tag.startsWith('<a ') && !kind && !classes.includes('action') &&
        !/role="button"/.test(tag) && (['brand','credit','skiplink'].some(c=>classes.includes(c)) ||
          nav.includes(tag) || html.slice(html.indexOf('<footer')).includes(tag) || href?.startsWith('mailto:'));
      if (regularLink) continue;
      if (!families.has(kind) || !classes.includes('action') || !classes.includes(kind)) throw Error('Unrecognized action in '+name+' '+tag);
      seen.add(kind);
    }
    if (!html.includes('href="demo'+(en?'-en':'')+'.html"')) throw Error('Missing demo destination in '+name);
    fs.writeFileSync(path.join(__dirname,name),html+'\n');
  }
  if(seen.size!==families.size) throw Error('All five button families must appear');
}
console.log('Built and checked 10 pages across Hungarian and English.');
