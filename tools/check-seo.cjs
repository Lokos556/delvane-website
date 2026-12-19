'use strict';
// Run after node build.cjs. Validate the public marketing surface, without a network or account.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const site='https://delvane.app',routes=['/','/index-en','/live','/live-en','/about','/about-en','/booking','/booking-en','/check-in','/check-in-en','/privacy','/privacy-en'];
const sitemap=read('sitemap.xml');
assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]),routes.map(route=>site+route));
assert(read('robots.txt').includes('Sitemap: '+site+'/sitemap.xml'));
assert(!/^Disallow:\s*\/\s*$/m.test(read('robots.txt')));
assert(read('404.html').includes('content="noindex"'));
const titles=new Set(),descriptions=new Set();
for(const route of routes){
  const html=read((route==='/'?'index':route.slice(1))+'.html');
  const lang=route.endsWith('-en')?'en':'hu',primary=route.replace(/-en$/,'').replace(/^\/index$/,'/');
  assert(html.includes('<html lang="'+lang+'">'));
  assert.equal((html.match(/<h1\b/g)||[]).length,1);
  assert(!/<meta[^>]+(?:noindex|nofollow|http-equiv="refresh")/i.test(html));
  assert.equal((html.match(/rel="canonical"/g)||[]).length,1);
  assert(html.includes('rel="canonical" href="'+site+route+'"'));
  for(const [code,url] of Object.entries({hu:primary,en:primary==='/'?'/index-en':primary+'-en','x-default':primary})){
    assert(html.includes('rel="alternate" hreflang="'+code+'" href="'+site+url+'"'));
  }
  const graph=JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])['@graph'];
  assert.equal(graph.find(o=>o['@type']==='WebPage').url,site+route);
  for(const type of ['Organization','WebSite'])assert.equal(graph.find(o=>o['@type']===type).name,'Delvane');
  titles.add(html.match(/<title>(.+?)<\/title>/)[1]);
  descriptions.add(html.match(/name="description" content="(.+?)"/)[1]);
  const image='/assets/brand/delvane-'+lang+'.jpg';
  for(const token of ['property="og:url" content="'+site+route+'"','property="og:image" content="'+site+image+'"','name="twitter:image" content="'+site+image+'"','href="/assets/brand/favicon.svg"'])assert(html.includes(token),token);
  for(const asset of [image.slice(1),'assets/vendor/echarts/pie-6.1.0.min.js','assets/vendor/inter/Inter-Variable.woff2','assets/fallingwater.webp','assets/fallingwater-thumb.webp','assets/fallingwater-landscape.webp'])assert(fs.statSync(path.join(__dirname,'..',asset)).size>0);
  // Check localized hero preloads and every responsive source, including the SVG footer.
  const preloads=[...html.matchAll(/<link rel="preload" href="\/(assets\/[^"]+)"/g)].map(m=>m[1]);
  assert(preloads.includes('assets/vendor/inter/inter-latin-hu.woff2'));
  assert.deepEqual(preloads.filter(p=>p.endsWith('.webp')),primary==='/'?['assets/app-screens/light-today-'+lang+'.webp']:[]);
  const variants=new Set([...html.matchAll(/assets\/[a-z0-9-]+\.avif/g)].map(m=>m[0]));
  assert(variants.has('assets/fallingwater-landscape.avif'));
  if(primary==='/'){
    for(const layer of ['wisps','billows','horizon']){
      for(const size of ['','-1080'])assert(variants.has('assets/sky-'+layer+size+'.avif'));
    }
  }
  for(const asset of [...variants,...preloads])assert(fs.statSync(path.join(__dirname,'..',asset)).size>0);
  assert(html.includes('href="/about'+(lang==='en'?'-en':'')+'"'));
  assert.equal(graph.find(o=>o['@type']==='SoftwareApplication').name,'Delvane Business');
  if(!['/booking','/check-in','/privacy'].includes(primary))assert(html.replace(/<[^>]+>/g,'').includes('Delvane Autopilot'));
  if(primary==='/')assert(html.includes('Channex')&&html.includes('NTAK')&&html.includes('VIZA'));
}
assert.equal(titles.size,routes.length);assert.equal(descriptions.size,routes.length);
console.log('SEO checks passed for twelve static marketing pages, metadata, brand graph, sitemap and error page.');
