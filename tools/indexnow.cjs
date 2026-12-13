'use strict';
// Post-deploy only: node tools/indexnow.cjs --send /about /about-en
// Only pass paths with material changes. Without --send this is a dry run.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.join(__dirname,'..'),origin='https://delvane.app';
const read=file=>fs.readFileSync(path.join(root,file),'utf8').replace(/\r/g,'').trim();
const publicKeys=fs.readdirSync(root).filter(name=>/^[a-f0-9]{32}\.txt$/.test(name));
assert.equal(publicKeys.length,1);
const key=read(publicKeys[0]);
assert.equal(key+'.txt',publicKeys[0]);
const routes=[...read('sitemap.xml').matchAll(/<loc>https:\/\/delvane\.app(\/[^<]*)<\/loc>/g)].map(m=>m[1]);
const args=process.argv.slice(2),send=args[0]==='--send';
const paths=[...new Set(send?args.slice(1):args)];
assert(paths.length,'Provide newly published or materially updated marketing paths');
for(const route of paths)assert(routes.includes(route)&&/^\/(?:(?:index|live|booking|check-in|about)(?:-en)?)?$/.test(route),'Invalid public path');
const urlList=paths.map(route=>origin+route);
async function get(url){
  const res=await fetch(url,{redirect:'error',signal:AbortSignal.timeout(20000)});
  assert.equal(res.status,200,url);
  return (await res.text()).replace(/\r/g,'').trim();
}
async function run(){
  console.log(send?'Checking deployment':'Preview only',urlList);
  if(!send)return;
  const keyLocation=origin+'/'+publicKeys[0];
  assert.equal(await get(keyLocation),key,'Verification file is not live');
  assert.equal(await get(origin+'/sitemap.xml'),read('sitemap.xml'),'Deploy sitemap first');
  await Promise.all(paths.map(async (route,i)=>{
    const html=await get(urlList[i]),file=(route==='/'?'index':route.slice(1))+'.html';
    assert(html.includes('rel="canonical" href="'+urlList[i]+'"')&&!/name="robots"[^>]+noindex/.test(html));
    const version=read(file).match(/edition.css\?v=\w+/)[0];
    assert(html.includes(version),'Wrong version for '+file);
  }));
  const r=await fetch('https://api.indexnow.org/indexnow',{method:'POST',redirect:'error',signal:AbortSignal.timeout(25000),headers:{'Content-Type':'application/json; charset=utf-8'},body:JSON.stringify({host:'delvane.app',key,keyLocation,urlList})});
  console.log('IndexNow HTTP',r.status,await r.text());
  assert([200,202].includes(r.status),'Check response before considering a retry');
}
run().catch(e=>{console.error(e.message,e.cause?.code||'');process.exitCode=1});
