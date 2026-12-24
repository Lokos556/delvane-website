const {icon,capture}=require('./ui.cjs');
const fs = require('node:fs');
const path = require('node:path');
const readMark = name => fs.readFileSync(path.join(__dirname, 'brand', name + '.svg'), 'utf8').trim().replace(/ role="img" aria-label="[^"]*"/, ' aria-hidden="true"').replace(/<title>[^<]*<\/title>/, '');
const mark = readMark('doorleaf-symbol');
const lightLockup = readMark('doorleaf-horizontal');
const darkLockup = readMark('doorleaf-horizontal-reverse');
// Ship the link layout with the menu markup so a cached stylesheet cannot misalign the rows.
const drawerLayout = `
#navlinks{align-self:flex-end;width:min(100%,180px);text-align:left}
.drawer-group p{margin:0 0 8px;color:#c3cec9;font-size:16px;font-weight:500;letter-spacing:0}
.drawer-group ul{margin:0;padding:0;list-style:none}
.way-link{
  position:relative;display:flex;align-items:center;justify-content:flex-start;gap:var(--gutter);min-height:var(--row);
  padding:8px;
  margin-inline:-8px;border-radius:12px;font-size:clamp(18px,4.9vw,21px);line-height:1.3;
  font-weight:400;letter-spacing:0;transition:background .16s ease;
}
.way-link .line-icon{width:var(--icon);height:var(--icon);stroke-width:1.7}
.way-link[aria-current]::before{content:"";position:absolute;left:-12px;width:8px;height:8px;border-radius:50%;background:var(--acid)}
`;

module.exports = function renderPage(page,en,rev,localPhoto){
  const t=(hu,eng)=>en?eng:hu;
  const library=require('./reader.cjs')(t);
  library.privacy=require('./privacy.cjs')(t);
  const entry=library[page];
  const path=(id,lang=en)=>{
    const home=lang?'/index-en':'/';
    if(id==='index')return home;
    if(Object.hasOwn(library,id))return '/'+id+(lang?'-en':'');
    if(id==='live')return lang?'/live-en':'/live';
    return home+'#'+id;
  };
  const nav={
    index:t('Főoldal','Home'), features:t('Funkciók','Features'), roi:t('Időkalkulátor','Time calculator'),
    tour:t('Termékbemutató','Product tour'), live:t('Élő bemutató','Live demo'), pricing:t('Árazás','Pricing')
  };
  const origin='https://delvane.app';
  const url=origin+path(page);
  const title=entry?entry.title:page==='live'
    ?t('Delvane Business – Élő bemutató szállásadóknak','Delvane Business – Interactive demo for hosts')
    :t('Delvane – Automatizált szálláshely-üzemeltetés','Delvane – Autonomous property management for hosts');
  const desc=entry?entry.desc:page==='live'
    ?t('Próbáld ki a Delvane Business bemutatóját regisztráció nélkül. Kövess végig egy foglalást a vendég első üzenetétől a takarításig, mintaadatokkal.','Try Delvane Business without signing up. Follow a simulated booking, see how guest messages are handled and track the next turnover.')
    :t('A Delvane magyar szállásadóknak készülő szálláshelykezelő szoftver. Nézd meg, hogyan automatizálja a foglalások kezelését és a vendégekkel való egyeztetést.','Delvane is property management software in development for hosts in Hungary. Explore automated booking updates, guest messages and cleaning in the demo.');
  const card=origin+'/assets/brand/delvane-'+(en?'en':'hu')+'.jpg';
  const cardAlt=t('Delvane Business – napi áttekintés egy szálláshely mintafoglalásaival','Delvane Business showing a host’s daily overview with sample bookings');
  const org=origin+'/#organization',website=origin+'/#website';
  const schema={'@context':'https://schema.org','@graph':[
    {'@type':'Organization','@id':org,name:'Delvane',url:origin+'/',description:t('Magyarországon fejlesztett szálláshelykezelő és automatizálási platform.','An accommodation management and automation platform developed in Hungary.'),logo:origin+'/assets/brand/icon-512.png',email:'hello@delvane.app'},
    {'@type':'WebSite','@id':website,url:origin+'/',name:'Delvane',alternateName:'delvane.app',inLanguage:['hu','en'],publisher:{'@id':org}},
    {'@type':'SoftwareApplication','@id':origin+'/about#business',name:'Delvane Business',applicationCategory:'BusinessApplication',url:origin+path('about'),publisher:{'@id':org},
      description:t('Szállásadóknak készülő alkalmazás a foglalások, a vendégüzenetek és a napi feladatok kezelésére.','An app in development for hosts to track bookings, guest conversations and daily operations.'),
      featureList:t('Delvane Autopilot – a foglalásokhoz kapcsolódó feladatok összehangolására tervezett rendszer','Delvane Autopilot – designed to coordinate operational tasks as reservations change')},
    {'@type':'WebPage',about:{'@id':origin+'/about#business'},'@id':url+'#page',url,name:title,description:desc,inLanguage:en?'en':'hu',isPartOf:{'@id':website},publisher:{'@id':org}}
  ]};
  const chevron='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>';
  const ctl=(kind,label,attr,tag='a')=>`<${tag} class="action ${kind}" data-button="${kind}" ${attr}>${kind==='antimetal'?'<span class="anti-image" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>':''}<span class="fluid" aria-hidden="true"><i></i><i></i></span><span class="act-label">${label}</span><span class="act-glyph" aria-hidden="true">${kind==='heron'?'<i></i>':chevron+chevron}</span></${tag}>`;
  const link=(kind,label,p)=>ctl(kind,label,`href="${path(p)}"`);
  const button=(kind,label,attr)=>ctl(kind,label,`type="button" ${attr}`,'button');
  const brand = dark => `<a class="brand" href="${path('index')}" aria-label="Delvane">${dark ? darkLockup : lightLockup}</a>`;
  const language=(prefix='')=>ctl('heron',prefix+(en?'HU':'EN'),`href="${path(page,!en)}" hreflang="${en?'hu':'en'}" lang="${en?'hu':'en'}" aria-label="${en?'Magyar':'English'}"`);
  const lang=language();
  const destinations=['index','live','pricing'];
  const sections=[
    ['top',nav.index],['burden',t('Egy este','One evening')],['autopilot','Autopilot'],['features',nav.features],
    ['compare',t('Összehasonlítás','Compare')],['roi',nav.roi],['tour',nav.tour],
    ['connections',t('Kapcsolatok','Connections')],['experience',t('Próbáld ki','Try it')],['pricing',nav.pricing],['faq',t('Kérdések','FAQ')],['footer',t('Kapcsolat','Contact')]
  ];
  const menu=destinations.map(id=>`<a data-page-link="${id}" href="${path(id)}"${id===page?' aria-current="page"':''}>${nav[id]}</a>`).join('');
  const rail=page==='index'?`<nav class="rail" aria-label="${t('Ugrás egy szakaszhoz','Jump to section')}">
    ${sections.map(([key,title])=>`<a href="#${key}" data-section="${key}" aria-label="${title}"><i></i><span>${title}</span></a>`).join('')}
  </nav>`:'';
  function renderNavigation(){
  const navigationName=t('Főmenü','Main navigation');

  const symbols={index:'home',live:'screen',pricing:'price'};
  const group=(title,items)=>`<div class="drawer-group">
    <p>${title}</p>
    <ul>${items.map(([id,label])=>`<li><a class="way-link" data-page-link="${id}" href="${path(id)}"${id===page?' aria-current="page"':''}>${icon(symbols[id])}<span class="way-title">${label}</span></a></li>`).join('')}</ul>
  </div>`;
  const triggerIcon='<span class="menu-sign" aria-hidden="true"><i></i><i></i></span>';
  const toggle=(close=false)=>button('heron',close?triggerIcon:t('Menü','Menu')+triggerIcon,
    close?`id="menu-close" aria-label="${t('Bezárás','Close')}" autofocus`:'id="menu-toggle" aria-haspopup="dialog" aria-controls="site-menu" aria-expanded="false"');
  return `<header class="mast">${brand(false)}<nav class="mast-nav" aria-label="${navigationName}">${menu}</nav><div class="mast-end">${toggle()}</div></header>
  <dialog class="nav-drawer" id="site-menu" aria-label="${navigationName}">
    <div class="drawer-paper">
      <div class="drawer-head"><span class="drawer-wordmark" aria-hidden="true">${darkLockup}</span>${toggle(true)}</div>
      <nav id="navlinks" aria-label="${navigationName}">
        ${group(t('Főmenü','Main menu'),destinations.map(id=>[id,nav[id]]))}
      </nav>
      <div class="drawer-foot">${language(icon('globe'))}</div>
    </div>
  </dialog>
  <noscript><nav class="menu-fallback" aria-label="${navigationName}">${menu}${lang}</nav></noscript>`;
  }
  const header=renderNavigation()+rail;
  const defs=`<svg class="defs" aria-hidden="true" width="0" height="0"><defs><filter id="merge"><feGaussianBlur in="SourceGraphic" stdDeviation="3"/><feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"/></filter><filter id="glass-edge"><feTurbulence type="fractalNoise" baseFrequency=".045 .12" numOctaves="2" seed="5"/><feDisplacementMap in="SourceGraphic" scale="4"/></filter></defs></svg>`;
  const highlight=html=>html.split(/(<[^>]*>)/).map((token,i)=>i%2?token:token.replace(/\bDelvane\b/g,'<strong class="word">Delvane</strong>')).join('');
  const resourceLinks={about:t('A Delvane-ről','About Delvane'),booking:t('Booking.com-foglalások','Booking.com reservations'),'check-in':t('Online vendégbejelentkezés','Online guest check-in')};
  function renderEntry(){
    if(page==='privacy')return entry.render();
    const refs=entry.sources||[['delvane.app',origin+'/'],['hello@delvane.app','mailto:hello@delvane.app']];
    const directory=items=>items.map(([label,href])=>`<a data-resource href="${href}">${label}</a>`).join('');
    return `<main class="reader" id="main"><article>
      <div class="read-hero"><div><h1>${entry.heading}</h1><p>${entry.intro}</p>${link('shift',nav.live,'live')}</div>
        <figure>${mark.replace('role="img" aria-label="Delvane Doorleaf"', 'aria-hidden="true"')}<img src="${capture(entry.screen,en)}" width="390" height="844" alt="${entry.alt}"></figure>
      </div>
      <section class="read-section"><h2>${entry.scene}</h2><dl>${entry.beats.map(([title,text])=>'<dt>'+title+'</dt><dd>'+text+'</dd>').join('')}</dl></section>
      ${entry.blocks.map(([heading,p])=>'<section class="read-section"><h2>'+heading+'</h2><p>'+p+'</p></section>').join('')}
      <section class="read-section"><h2>${entry.sources?t('Források','Sources'):t('Kapcsolat','Contact')}</h2><div>${directory(refs)}</div></section>
    </article>
    <section class="read-section"><h2>${t('Kapcsolódó oldalak','Related reading')}</h2><div>${directory(Object.entries(resourceLinks).filter(([id])=>id!==page).map(([id,label])=>[label,path(id)]))}</div></section></main>`;
  }
  const content=entry?renderEntry():require(page==='live'?'./live.cjs':'./home.cjs')({t,en,mark,darkLockup,ctl,link,button,path,icon,capture});
  const screens=['today','calendar','inbox','forecast','maintenance','details','coverage','history'].map(name=>capture(name,en));
  // The repeated first capture keeps the loop seamless when the track resets.
  const phones = [...screens, screens[0]].map((screen, i) =>
    `<div class="estate-phone" style="--page:${i}"><div class="pocket-glass"><img class="pocket-capture" width="390" height="844" src="${screen}" loading="lazy" decoding="async" alt=""></div></div>`
  ).join('');
  const linkText=id=>`<a href="${path(id)}">${nav[id]}</a>`;
  const footer=`<footer id="footer" class="estate-footer"><div class="estate-view">
    <noscript><img class="estate-photo" style="object-fit:cover;object-position:top" loading="lazy" src="assets/fallingwater-landscape.webp" alt=""></noscript>
    <svg class="estate-photo" viewBox="0 0 1197 786" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <defs><clipPath id="roof-edge"><path d="M518 160L579 141 620 145 618 150 608 153 624 162 640 174 640 240H510Z"/></clipPath></defs>
      <image data-src="assets/fallingwater-landscape.webp" data-avif="assets/fallingwater-landscape-1440.avif 1440w, assets/fallingwater-landscape.avif 2048w" width="1197" height="786"/>
      <g class="estate-glow">${mark.replace('<svg ','<svg x="540" y="47" width="119" height="119" ')}</g>
      <image data-src="assets/fallingwater-landscape.webp" data-avif="assets/fallingwater-landscape-1440.avif 1440w, assets/fallingwater-landscape.avif 2048w" width="1197" height="786" clip-path="url(#roof-edge)"/>
    </svg>
    <div class="estate-invite"><h2>${t('Mi történik, ha ma este kikapcsolod a telefonod?','What happens when you switch off your phone tonight?')}</h2><a class="action reveal estate-cta" data-button="reveal" href="${page==='live'?path('pricing'):path('live')}"><span class="estate-arrow before" aria-hidden="true">${chevron}</span><span class="estate-label">${page==='live'?nav.pricing:t('Kipróbálom','Try it now')}</span><span class="estate-arrow after" aria-hidden="true">${chevron}</span></a></div>
    <div class="estate-devices">
      <div class="estate-window" aria-hidden="true"><div class="estate-track">${phones}</div></div>
      <button hidden type="button" class="action reveal estate-motion" data-button="reveal" aria-label="${t('A képernyőváltás szüneteltetése','Pause phone slideshow')}">
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" width="18" height="18"><path d="M5 4h3.5v12H5zm6.5 0H15v12h-3.5z"/><path d="M6 3.5 16 10 6 16.5Z"/></svg>
      </button>
    </div>
    <div class="estate-links"><div>${brand(true)}<nav aria-label="${t('Lábléc','Footer')}">${destinations.map(linkText).join('')}<a href="${path('about')}">${resourceLinks.about}</a></nav></div>
    <div><b>Delvane Business</b>${['features','roi','tour'].map(linkText).join('')}</div>
    <div><b>${t('Kapcsolat','Contact')}</b><a href="mailto:hello@delvane.app">hello@delvane.app</a><a href="${path('privacy')}">${t('Adatkezelés','Privacy')}</a><span>${t('A képernyőkön mintaadatok láthatók.','Screens show sample data.')}</span></div>
    <div><b>${t('A fénykép','Photograph')}</b><a class="credit" href="https://commons.wikimedia.org/wiki/File:Fallingwater3.jpg">Fallingwater<br>lachrimae72 / CC0</a></div></div></div></footer>`;
  return `<!doctype html><html lang="${en?'en':'hu'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#eff4ee"><title>${title}</title>
  <meta name="description" content="${desc}">
  <link rel="canonical" href="${url}">
  <link rel="alternate" hreflang="hu" href="${origin}${path(page,false)}">
  <link rel="alternate" hreflang="en" href="${origin}${path(page,true)}">
  <link rel="alternate" hreflang="x-default" href="${origin}${path(page,false)}">
  <meta name="robots" content="max-image-preview:large">
  <meta property="og:url" content="${url}"><meta property="og:type" content="website">
  <meta property="og:site_name" content="Delvane"><meta property="og:title" content="${title}">
  <meta property="og:locale" content="${en?'en_GB':'hu_HU'}"><meta property="og:locale:alternate" content="${en?'hu_HU':'en_GB'}">
  <meta property="og:description" content="${desc}"><meta property="og:image" content="${card}">
  <meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${cardAlt}">
  <meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${desc}"><meta name="twitter:image" content="${card}"><meta name="twitter:image:alt" content="${cardAlt}">
  <script type="application/ld+json">${JSON.stringify(schema)}</script>
  <link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48"><link rel="icon" type="image/png" sizes="192x192" href="/assets/brand/icon-192.png"><link rel="icon" type="image/svg+xml" href="/assets/brand/favicon.svg" sizes="any"><link rel="apple-touch-icon" href="/assets/brand/apple-touch-icon.png"><link rel="manifest" href="/site.webmanifest">
  <link rel="preload" href="/assets/vendor/inter/inter-latin-hu.woff2" as="font" type="font/woff2" crossorigin>
${page==='index'?'  <link rel="preload" href="/assets/vendor/barlow-condensed/latin.woff2" as="font" type="font/woff2" crossorigin>\n  <link rel="preload" href="/'+capture('today',en)+'" as="image" fetchpriority="high">':''}
  <link rel="stylesheet" href="assets/edition.css?v=${rev}"><link rel="stylesheet" href="assets/glass.css?v=${rev}">${page==='index'?'<link rel="stylesheet" href="assets/stay-tour.css?v='+rev+'">':''}
    <link rel="stylesheet" href="assets/${entry?'reader':page==='index'?'home':'live'}.css?v=${rev}">
    <script src="assets/edition-boot.js?v=${rev}"></script>
${page==='live'?'<script defer src="assets/vendor/animejs/anime.umd.min.js"></script>':''}
    <script defer src="assets/edition.js?v=${rev}"></script>
${page==='index'?'<script defer src="assets/stay-tour.js?v='+rev+'"></script>':''}
${entry?'':'<script defer src="assets/'+(page==='index'?'home':'live')+'.js?v='+rev+'"></script>'}
    <style>${drawerLayout}</style>
    </head><body data-page="${page}">${defs}<a href="#main" class="skiplink">${t('Ugrás a tartalomra','Skip to content')}</a>${header}${highlight(content.replace('<main ', '<main tabindex="-1" ')+footer)}</body></html>`;
}
