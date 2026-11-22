/* Shared renderer for the static Hungarian pages and the English edition. */
(() => {
const browser = typeof document !== 'undefined';
const words = browser ? content : require('./copy.js');
const panel = browser ? workspacePanel : require('./workspace.js');
const routes = ['platform.html','approach.html','owners.html'];
const mail = 'mailto:hello@delvane.app';
const paths = {
 arrow:'M4 12h15m-6-6 6 6-6 6', out:'M6 18 18 6M7 6h11v11',
 today:'M3 4h7v7H3z M14 4h7v4h-7z M3 15h7v5H3z M14 12h7v8h-7z',
 calendar:'M4 6h16v15H4z M4 10h16 M8 3v6 M16 3v6',
 inbox:'M3 5h18v14H3z M4 7l8 6 8-6', ops:'M4 6h16M4 12h16M4 18h16 M8 3v6 M16 9v6 M10 15v6',
 team:'M4 21v-2a5 5 0 0 1 10 0v2 M9 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M16 5a3 3 0 0 1 0 6 M17 15q4 0 4 5',
 auto:'m13 2-9 12h7l-1 8 10-13h-8z', report:'M5 3h10l4 4v14H5z M9 11h6 M9 15h6',
 layers:'m3 8 9-5 9 5-9 5z M3 12l9 5 9-5 M3 16l9 5 9-5',
 check:'m5 12 4 4 10-10', menu:'M3 7h18 M3 16h18'
};
const icons=['today','calendar','inbox','ops','team','auto','report'];
const icon=(key)=>`<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[key]}"/></svg>`;
const brand=()=>'<a class="brand" href="index.html" aria-label="Delvane AI"><img src="favicon.png" alt="">Delvane<span>AI</span></a>';
const btn=(label,href,secondary=false)=>`<a class="btn ${secondary?'secondary':''}" href="${href}">${label}${icon(secondary?'arrow':'out')}</a>`;
const label=(a)=>`<p class="label"><i></i>${a}</p>`;
function header(d,page,lang){return `<a class="skip" href="#main">${d.skip}</a><header><div class="wrap head">${brand()}<nav id="navigation">${routes.map((r,i)=>`<a href="${r}" ${page===r?'aria-current="page"':''}>${d.nav[i]}</a>`).join('')}</nav><div class="actions"><div class="langs">${['hu','en'].map(l=>`<button data-lang="${l}" aria-label="${l==='hu'?'Magyar':'English'}" aria-pressed="${lang===l}">${l.toUpperCase()}</button>`).join('')}</div><a class="contact" href="${mail}">${d.contact} ${icon('out')}</a><button class="menu" aria-controls="navigation" aria-expanded="false" aria-label="${d.menu}">${icon('menu')}</button></div></div></header>`;}
function model(d){return `<figure class="plate"><div class="grid"></div><div class="plateTop"><span class="cross">+</span> D / 02 <span>·</span> ${d.plate}</div><img class="model" src="assets/apartment.svg" alt="${d.plan}" fetchpriority="high"><figcaption><span class="node"></span><div><small>${d.unit} 02</small><strong>${d.ready}</strong></div>${icon('check')}</figcaption><span class="register">+</span></figure>`;}
function home(d){return `<section class="hero"><div class="wrap heroGrid"><div class="heroCopy">${label(d.eyebrow)}<h1>${d.hero[0]}<br><em>${d.hero[1]}</em></h1><p class="lead">${d.lead}</p><div class="buttons">${btn(d.explore,'#product')}${btn(d.contact,mail,true)}</div></div>${model(d)}</div><div class="wrap telemetry"><b><i></i>${d.status}</b>${d.signal.map((s,i)=>`<a class="eventLink" href="#product" data-event="${i}"><time>${['09:42','10:08','11:36'][i]}</time>${s}</a>`).join('')}</div></section><section class="intro wrap">${label('Delvane AI')}<div><h2>${d.intro}</h2><p>${d.introBody}</p></div></section>`;}
const metrics=(d)=>`<div class="metrics">${d.stats.map((s,i)=>`<div><small>${s}</small><strong>${[3,2,4][i]}</strong><span class="miniBars" aria-hidden="true">${[5,9,7,13,10,17,14,19].map((h,j)=>`<i style="height:${5+(h+i*j)%17}px"></i>`).join('')}</span></div>`).join('')}</div>`;
function records(d,v,selected){return `<div class="screenHead"><div><small>${d.date}</small><h3>${v===0?d.today:d.sections[v]}</h3></div>${icon(icons[v])}</div><p class="screenSub">${d.sub[v]}</p>${v===0?metrics(d):panel(d,v,selected,icon)}<div class="records"><div class="recordHead">${v===0?d.activity:d.sections[v]}</div>${d.rows[v].map(([title,unit,status,description],i)=>`<button class="record" data-record="${i}" aria-expanded="${selected===i}"><span class="rowIcon">${icon(v===0?['check','ops','calendar'][i]:icons[v])}</span><span><b>${title}</b><small>${unit}</small></span><span class="tag">${status}</span><span aria-hidden="true">${selected===i?'−':'+'}</span></button>${selected===i?`<p class="recordDetail">${description}</p>`:''}`).join('')}</div>`;}
function product(d,v,selected,full){return `<section id="product" class="product ${full?'standalone':''}"><div class="wrap">${label(d.productLabel)}<div class="sectionHead"><${full?'h1':'h2'}>${d.productTitle}</${full?'h1':'h2'}><p>${d.productLead}</p></div><div class="machine"><div class="machinebar"><span class="lamp"></span> Delvane Business <small>${d.sample}</small></div><div class="work"><aside><b>${icon('layers')}${d.property}</b><small>${d.workspace}</small><div class="views">${d.sections.map((s,i)=>`<button data-view="${i}" aria-pressed="${v===i}">${icon(icons[i])}${s}</button>`).join('')}</div></aside><div class="screen">${records(d,v,selected)}</div></div></div></div></section>`;}
function flow(d,full){return `<section id="approach" class="flow ${full?'standalone':''}"><div class="wrap flowGrid"><div>${label(d.flowLabel)}<${full?'h1':'h2'}>${d.flowTitle}</${full?'h1':'h2'}><p>${d.flowLead}</p>${full?'':btn(d.more,routes[1],true)}</div><ol>${d.flow.map(([a,b],i)=>`<li><span>0${i+1}</span><div><h3>${a}</h3><p>${b}</p></div></li>`).join('')}</ol></div></section>`;}
function owners(d,full){return `<section id="owners" class="owners ${full?'standalone':''}"><div class="wrap">${label(d.ownerLabel)}<div class="sectionHead"><${full?'h1':'h2'}>${d.ownerTitle}</${full?'h1':'h2'}><p>${d.ownerLead}</p></div><div class="controls">${d.controls.map(([a,b],i)=>`<article>${icon(['team','ops','report'][i])}<h3>${a}</h3><p>${b}</p></article>`).join('')}</div>${full?'':btn(d.ownerLink,routes[2],true)}</div></section>`;}
function closePage(d){return `<section class="closing"><div class="wrap">${label('Delvane AI')}<h2>${d.final}</h2><p>${d.finalBody}</p>${btn(d.contact,mail)}</div></section><footer class="wrap">${brand()}<div>${routes.map((r,i)=>`<a href="${r}">${d.nav[i]}</a>`).join('')}<a href="${mail}">${d.contactLabel}</a></div></footer>`;}
function render(page, lang, v=0, selected=-1){const d=words[lang];let body;
switch(page){
 case routes[0]: body=product(d,v,selected,true)+flow(d,false);break;
 case routes[1]: body=flow(d,true)+product(d,v,selected,false);break;
 case routes[2]: body=owners(d,true)+product(d,v,selected,false);break;
 default: body=home(d)+product(d,v,selected,false)+flow(d,false)+owners(d,false);
}
return header(d,page,lang)+'<main id="main">'+body+'</main>'+closePage(d);}
function meta(page,lang){const d=words[lang],i=routes.indexOf(page);return [i<0?d.eyebrow:d.nav[i],i<0?d.lead:[d.productLead,d.flowLead,d.ownerLead][i]];}
if(!browser){module.exports={render,meta};return;}
const page=location.pathname.split('/').pop()||'index.html';
let lang='hu',view=0,selected=-1;
try {if(localStorage.getItem('delvane-ai-language')==='en') lang='en';}catch{}
function update(){document.documentElement.lang=lang;document.title='Delvane AI — '+meta(page,lang)[0];document.querySelector('meta[name="description"]').content=meta(page,lang)[1];document.body.innerHTML=render(page,lang,view,selected);}
if(lang==='en')update();
document.addEventListener('click',e=>{
const eventLink=e.target.closest('[data-event]');
if(eventLink){
 const i=Number(eventLink.dataset.event);
 document.querySelector('[data-view="'+[1,0,3][i]+'"]').click();
 document.querySelector('[data-record="'+[0,0,2][i]+'"]').click();
 return;
}
const b=e.target.closest('button');if(!b)return;
if(b.dataset.lang){lang=b.dataset.lang;try{localStorage.setItem('delvane-ai-language',lang);}catch{}update();document.querySelector('[data-lang="'+lang+'"]').focus({preventScroll:true});}
if(b.classList.contains('menu')){const open=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',open);document.querySelector('header').classList.toggle('open',open);}
if(b.dataset.view!==undefined||b.dataset.record!==undefined||b.dataset.booking!==undefined){
 if(b.dataset.view!==undefined){view=Number(b.dataset.view);selected=-1;document.querySelectorAll('[data-view]').forEach(t=>t.setAttribute('aria-pressed',String(Number(t.dataset.view)===view)));}
 else{const index=Number(b.dataset.record??b.dataset.booking);selected=selected===index?-1:index;}
 const query=b.dataset.record!==undefined ? document.querySelector('[data-search]')?.value : '';
 document.querySelector('.screen').innerHTML=records(words[lang],view,selected);
 if(query){const input=document.querySelector('[data-search]');input.value=query;input.dispatchEvent(new Event('input',{bubbles:true}));}
 if(b.dataset.booking!==undefined)document.querySelector('[data-booking="'+b.dataset.booking+'"]').focus({preventScroll:true});
 if(b.dataset.record!==undefined)document.querySelector('[data-record="'+b.dataset.record+'"]').focus({preventScroll:true});
}
});
document.addEventListener('input',e=>{
 if(!e.target.matches('[data-search]'))return;
 const q=e.target.value.trim().toLocaleLowerCase(lang);
 let count=0;
 for(const row of document.querySelectorAll('.record')){
   row.hidden=!row.innerText.toLocaleLowerCase(lang).includes(q) && !words[lang].rows[2][Number(row.dataset.record)].join(' ').toLocaleLowerCase(lang).includes(q);
   if(!row.hidden)count++;
   if(row.nextElementSibling?.matches('.recordDetail'))row.nextElementSibling.hidden=row.hidden;
 }
 document.querySelector('.empty').hidden=count!==0;
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.querySelector('header.open')){const b=document.querySelector('.menu');b.click();b.focus();}});
})();
