const {icon,capture}=require('./ui.cjs');
const fs = require('node:fs');
const path = require('node:path');
const readMark = name => fs.readFileSync(path.join(__dirname, 'brand', name + '.svg'), 'utf8').trim().replace(/ role="img" aria-label="[^"]*"/, ' aria-hidden="true"').replace(/<title>[^<]*<\/title>/, '');
const mark = readMark('doorleaf-symbol');
const lightLockup = readMark('doorleaf-horizontal');
const darkLockup = readMark('doorleaf-horizontal-reverse');

module.exports = function renderPage(page,en,rev,localPhoto){
  const t=(hu,eng)=>en?eng:hu;
  const path=(id,lang=en)=>{
    const home=lang?'/index-en':'/';
    if(id==='index')return home;
    if(id==='live')return lang?'/live-en':'/live';
    return home+'#'+id;
  };
  const nav={
    index:t('Főoldal','Home'), features:t('Funkciók','Features'), roi:t('Időkalkulátor','Time calculator'),
    tour:t('Termékbemutató','Product tour'), live:t('Élő bemutató','Live demo'), pricing:t('Árazás','Pricing')
  };
  const titles={
    index:t('Önálló szálláshely-üzemeltetés','Autonomous property operations'),
    live:t('Élő bemutató – Delvane Business','Live experience – Delvane Business')
  };
  const desc=page==='live'
    ?t('Próbáld ki a Delvane Business alkalmazást fiktív foglalásokkal. Nézd meg, hogyan válaszol a vendégnek és szervezi meg a vendégváltást.','Explore Delvane Business with simulated bookings, guest conversations and turnovers.')
    :t('A Delvane átveszi a szálláshelyed napi üzemeltetését. Számold ki, mennyi időt nyerhetsz vissza, és próbáld ki az Autopilotot regisztráció nélkül.','Delvane takes over day-to-day property operations. Estimate the time you could reclaim and try Autopilot without signing up.');
  const chevron='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>';
  const ctl=(kind,label,attr,tag='a')=>`<${tag} class="action ${kind}" data-button="${kind}" ${attr}>${kind==='antimetal'?'<span class="anti-image" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>':''}<span class="fluid" aria-hidden="true"><i></i><i></i></span><span class="act-label">${label}</span><span class="act-glyph" aria-hidden="true">${kind==='heron'?'<i></i>':chevron+chevron}</span></${tag}>`;
  const link=(kind,label,p)=>ctl(kind,label,`href="${path(p)}"`);
  const button=(kind,label,attr)=>ctl(kind,label,`type="button" ${attr}`,'button');
  const brand = dark => `<a class="brand" href="${path('index')}" aria-label="Delvane">${dark ? darkLockup : lightLockup}</a>`;
  const lang=ctl('heron',en?'HU':'EN',`href="${path(page,!en)}" hreflang="${en?'hu':'en'}" lang="${en?'hu':'en'}" aria-label="${en?'Magyar':'English'}"`);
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

  const door='<svg class="way-door" viewBox="0 0 30 30" fill="none" aria-hidden="true"><path class="frame" d="M3 27h24V3"/><path class="swing" d="M3 27A24 24 0 0 1 27 3"/><path class="leaf" d="M27 27H3"/></svg>';
  const links=destinations.map(id=>{
    const label=nav[id];
    return `<li><a class="way-link" data-page-link="${id}" href="${path(id)}"${id===page?' aria-current="page"':''}>${door}<span class="way-mask"><span class="way-title">${label}</span></span></a></li>`;
  }).join('');
  const triggerIcon='<span class="menu-sign" aria-hidden="true"><i></i><i></i></span>';
  const toggle=(close=false)=>button('heron',`<span>${close?t('Bezárás','Close'):t('Menü','Menu')}</span>${triggerIcon}`,
    close?'id="menu-close" autofocus':'id="menu-toggle" aria-haspopup="dialog" aria-controls="site-menu" aria-expanded="false"');
  return `<header class="mast">${brand(false)}<nav class="mast-nav" aria-label="${navigationName}">${menu}</nav><div class="mast-end">${lang}${toggle()}</div></header>
  <dialog class="nav-drawer" id="site-menu" aria-label="${navigationName}">
    <div class="drawer-paper">
      <div class="drawer-head"><span class="drawer-wordmark" aria-hidden="true">${lightLockup}</span>${toggle(true)}</div>
      <nav id="navlinks" aria-label="${navigationName}"><ul>${links}</ul></nav>
      <div class="drawer-foot">${lang}</div>
    </div>
  </dialog>
  <noscript><nav class="menu-fallback" aria-label="${navigationName}">${menu}${lang}</nav></noscript>`;
  }
  const header=renderNavigation()+rail;
  const defs=`<svg class="defs" aria-hidden="true" width="0" height="0"><defs><filter id="merge"><feGaussianBlur in="SourceGraphic" stdDeviation="3"/><feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"/></filter><filter id="glass-edge"><feTurbulence type="fractalNoise" baseFrequency=".045 .12" numOctaves="2" seed="5"/><feDisplacementMap in="SourceGraphic" scale="4"/></filter></defs></svg>`;
  const highlight=html=>html.split(/(<[^>]*>)/).map((token,i)=>i%2?token:token.replace(/\bDelvane\b/g,'<strong class="word">Delvane</strong>')).join('');
  const content=require(page==='live'?'./live.cjs':'./home.cjs')({t,en,mark,ctl,link,button,path,icon,capture});
  const screens=['today','calendar','inbox','forecast','maintenance','details','coverage','history'].map(name=>capture(name,en));
  // The repeated first capture keeps the loop seamless when the track resets.
  const phones = [...screens, screens[0]].map((screen, i) =>
    `<div class="estate-phone" style="--page:${i}"><div class="pocket-glass"><img class="pocket-capture" src="${screen}" loading="lazy" decoding="async" alt=""></div></div>`
  ).join('');
  const linkText=id=>`<a href="${path(id)}">${nav[id]}</a>`;
  const footer=`<footer id="footer" class="estate-footer"><div class="estate-view">
    <noscript><img class="estate-photo" style="object-fit:cover;object-position:top" loading="lazy" src="assets/fallingwater-landscape.jpg" alt=""></noscript>
    <svg class="estate-photo" viewBox="0 0 1197 786" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <defs><clipPath id="roof-edge"><path d="M518 160L579 141 620 145 618 150 608 153 624 162 640 174 640 240H510Z"/></clipPath></defs>
      <image data-src="assets/fallingwater-landscape.jpg" width="1197" height="786"/>
      <g class="estate-glow">${mark.replace('<svg ','<svg x="540" y="47" width="119" height="119" ')}</g>
      <image data-src="assets/fallingwater-landscape.jpg" width="1197" height="786" clip-path="url(#roof-edge)"/>
    </svg>
    <div class="estate-invite"><h2>${t('Mi történik, ha ma este kikapcsolod a telefonod?','What happens when you switch off your phone tonight?')}</h2><a class="action reveal estate-cta" data-button="reveal" href="${page==='live'?path('pricing'):path('live')}"><span class="estate-arrow before" aria-hidden="true">${chevron}</span><span class="estate-label">${page==='live'?nav.pricing:t('Kipróbálom','Try it now')}</span><span class="estate-arrow after" aria-hidden="true">${chevron}</span></a></div>
    <div class="estate-devices" aria-hidden="true"><div class="estate-track">${phones}</div></div>
    <div class="estate-links"><div>${brand(true)}<nav aria-label="${t('Lábléc','Footer')}">${destinations.map(linkText).join('')}</nav></div>
    <div><b>Delvane Business</b>${['features','roi','tour'].map(linkText).join('')}</div>
    <div><b>${t('Kapcsolat','Contact')}</b><a href="mailto:hello@delvane.app">hello@delvane.app</a><a href="${path('privacy')}">${t('Adatkezelés','Privacy')}</a><span>${t('A képernyőkön mintaadatok láthatók.','Screens show sample data.')}</span></div>
    <div><b>${t('A fénykép','Photograph')}</b><a class="credit" href="https://commons.wikimedia.org/wiki/File:Fallingwater3.jpg">Fallingwater<br>lachrimae72 / CC0</a></div></div></div></footer>`;
  return `<!doctype html><html lang="${en?'en':'hu'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#eff4ee"><title>${titles[page]} | Delvane</title><meta name="description" content="${desc}"><link rel="canonical" href="https://delvane.app${path(page)}">
  <meta property="og:url" content="https://delvane.app${path(page)}">
  <meta property="og:type" content="website"><meta property="og:title" content="${titles[page]} | Delvane">
  <meta property="og:description" content="${desc}"><meta property="og:image" content="https://delvane.app/assets/fallingwater-landscape.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="alternate" hreflang="hu" href="${path(page,false)}"><link rel="alternate" hreflang="en" href="${path(page,true)}"><link rel="icon" href="favicon.ico?v=${rev}" sizes="16x16 32x32 48x48"><link rel="icon" type="image/svg+xml" href="assets/brand/favicon.svg?v=${rev}" sizes="any"><link rel="apple-touch-icon" href="assets/brand/apple-touch-icon.png?v=${rev}"><link rel="manifest" href="site.webmanifest?v=${rev}"><link rel="stylesheet" href="assets/edition.css?v=${rev}"><link rel="stylesheet" href="assets/glass.css?v=${rev}">${page==='index'?'<link rel="stylesheet" href="assets/stay-tour.css?v='+rev+'">':''}
    <link rel="stylesheet" href="assets/${page==='index'?'home':'live'}.css?v=${rev}">
    <script src="assets/edition-boot.js?v=${rev}"></script>
    <script defer src="assets/vendor/animejs/anime.umd.min.js"></script>
    <script defer src="assets/edition.js?v=${rev}"></script>
${page==='index'?'<script defer src="assets/stay-tour.js?v='+rev+'"></script>':''}
    <script defer src="assets/${page==='index'?'home':'live'}.js?v=${rev}"></script>
    </head><body data-page="${page}">${defs}<a href="#main" class="skiplink">${t('Ugrás a tartalomra','Skip to content')}</a>${header}${highlight(content+footer)}</body></html>`;
}
