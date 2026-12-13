'use strict';
const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');
const render = require('./assets/edition.cjs');
const pages = ['index','live','about','booking','check-in','privacy'];
const families = new Set(['liquid','shift','heron','reveal','antimetal']);
const revision = createHash('sha256');
for (const file of ['reader.cjs','privacy.cjs','reader.css','brand/doorleaf-symbol.svg','brand/doorleaf-horizontal.svg','brand/doorleaf-horizontal-reverse.svg','brand/favicon.svg','edition.cjs','stay-tour.cjs','journal-illustrations.cjs','stay-tour.css','stay-tour.js','home.cjs','home.js','home.css','live.cjs','live.js','live.css','glass.css','ui.cjs','edition.css','edition.js','edition-boot.js','fallingwater.webp','fallingwater-thumb.webp','fallingwater-landscape.webp','vendor/inter/Inter-Variable.woff2']) revision.update(fs.readFileSync(path.join(__dirname,'assets',file)));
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
    if((nav.match(/<a /g)||[]).length!==3)throw Error('Three primary destinations required');
    for(const route of ['#pricing',en?'/live-en':'/live']){
      if(!nav.includes(route+'"'))throw Error('Missing destination '+route+' in '+name);
    }
    const captures=[...html.matchAll(/src="(assets\/app-screens\/[^"]+)"/g)];
    for(const [,file] of captures)fs.accessSync(path.join(__dirname,file));
    if(captures.some(m=>!m[1].includes('/light-')))throw Error('Expected light mode captures');
    if(new Set(captures.slice(-9).map(match=>match[1])).size!==8)throw Error('Footer needs eight captures');
    for (const tag of html.match(/<(?:button|a)\b[^>]*>/g) || []) {
      const classes = tag.match(/\bclass="([^"]*)"/)?.[1].split(/\s+/) || [];
      const href = tag.match(/\bhref="([^"]+)"/)?.[1];
      const kind = tag.match(/\bdata-button="([^"]+)"/)?.[1];
      const regularLink = tag.startsWith('<a ') && !kind && !classes.includes('action') &&
        !/role="button"/.test(tag) && (['brand','credit','skiplink'].some(c=>classes.includes(c)) ||
          nav.includes(tag) || tag.includes('data-page-link=') || tag.includes('data-section=') || html.slice(html.indexOf('<footer')).includes(tag) || tag.includes(' data-resource ') || href?.startsWith('mailto:') || href==='#privacy');
      if (regularLink) continue;
      if (!families.has(kind) || !classes.includes('action') || !classes.includes(kind)) throw Error('Unrecognized action in '+name+' '+tag);
      seen.add(kind);
    }
    fs.writeFileSync(path.join(__dirname,name),html+'\n');
  }
  if(seen.size!==families.size) throw Error('All five button families must appear');
}

const legacy={platform:'tour',approach:'features',owners:'roi',demo:'live'};
// The host-specific rule applies when www is routed to this Pages project.
const redirects=['https://www.delvane.app/* https://delvane.app/:splat 301'];
for(const [route,target] of Object.entries(legacy)){
  for(const suffix of ['','-en']){
    const from=route+suffix;
    const dest=target==='live'?'/live'+suffix:(suffix?'/index-en':'/')+'#'+target;
    redirects.push(`/${from} ${dest} 301`);
    // Fallback for static hosts which ignore _redirects.
    fs.writeFileSync(path.join(__dirname,from+'.html'),`<!doctype html><html lang="${suffix?'en':'hu'}"><head><meta charset="utf-8"><title>Delvane</title><link rel="canonical" href="https://delvane.app${dest}"><meta http-equiv="refresh" content="0;url=${dest}"></head><body><a href="${dest}">Delvane</a></body></html>`);
  }
}
fs.writeFileSync(path.join(__dirname,'_redirects'),redirects.join('\n')+'\n');
console.log('Built bilingual home, guides, live experience and eight legacy redirects.');

// Use the canonical URLs emitted by the renderer. Legacy redirects, the error
// page, dynamic endpoints and any future private routes are excluded by default.
const routes=pages.flatMap(page=>[page,page+'-en']).map(file=>{
  const html=fs.readFileSync(path.join(__dirname,file+'.html'),'utf8');
  const url=html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if(url!=='https://delvane.app/'+(file==='index'?'':file)||/name="robots"[^>]+noindex/i.test(html))throw Error('Non-canonical marketing page '+file);
  return url;
});
const sitemap=['<?xml version="1.0" encoding="UTF-8"?>','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',...routes.map(url=>'  <url><loc>'+url+'</loc></url>'),'</urlset>',''].join('\n');
fs.writeFileSync(path.join(__dirname,'sitemap.xml'),sitemap);
fs.writeFileSync(path.join(__dirname,'robots.txt'),'User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: https://delvane.app/sitemap.xml\n');
