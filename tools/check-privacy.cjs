'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(path.resolve(__dirname,'..',f),'utf8');
for(const suffix of ['', '-en']){
  const url='/privacy'+suffix;
  for(const name of ['about','booking','check-in','live','index','privacy']){
    const html=read(name+suffix+'.html');
    assert(html.slice(html.indexOf('<footer')).includes('href="'+url+'"'), name+' footer privacy link');
    if(name==='index'){
      const form=html.match(/<form id="demo-form"[\s\S]*?<\/form>/)[0];
      assert(form.includes('href="'+url+'"') && form.includes('90 '));
      assert(form.indexOf('id="quote-notice"')<form.indexOf('type="submit"'));
      assert(!form.includes('name="notes"'));
      assert(html.includes('id="privacy"'), 'Existing FAQ anchor');
    }
    if(name==='privacy'){
      const main=html.match(/<main[\s\S]+?<\/main>/)[0];
      for(const token of ['Dr Murányi István Norbert','90 ','NAIH','GDPR','Resend','Cloudflare','mailto:','naih.hu'])assert(main.includes(token),token);
      assert(!main.includes('<form'));
      assert(html.includes('href="/privacy'+(suffix?'':'-en')+'" hreflang='));
    }
  }
}
console.log('Verified both privacy notices, twelve footer links and pre-submit disclosures.');
