const fs = require('node:fs');
const path = require('node:path');
const readMark = name => fs.readFileSync(path.join(__dirname, 'brand', name + '.svg'), 'utf8').trim().replace(/ role="img" aria-label="[^"]*"/, ' aria-hidden="true"').replace(/<title>[^<]*<\/title>/, '');
const mark = readMark('doorleaf-symbol');
const lightLockup = readMark('doorleaf-horizontal');
const darkLockup = readMark('doorleaf-horizontal-reverse');

module.exports = function renderPage(page,en,rev,localPhoto){
  const t=(hu,eng)=>en?eng:hu;
  const path=(p,lang=en)=>p+(lang?'-en':'')+'.html';
  const nav={index:'Delvane',platform:t('Az app','The app'),approach:t('Napi működés','Operations'),owners:t('Tulajdonosoknak','For owners'),demo:t('Bemutató','Book a demo')};
  const titles={index:t('Szálláshelykezelés a foglalástól az érkezésig','Property management from booking to arrival'),platform:t('A foglalástól a távozásig.','One app for the whole stay.'),approach:t('Pénteki vendégváltás.','A day behind the scenes.'),owners:t('Mi történt a szállásodon, amíg vacsoráztál?','Your property. Your evening, too.'),demo:t('Most te vagy a vendég.','Try it with a booking.')};
  const desc=t('A Delvane összehangolja a foglalásokat és az árakat, megválaszolja a vendégek kérdéseit, és megszervezi az érkezést.','Delvane keeps bookings and rates in sync, answers guest messages and coordinates arrivals.');
  const chevron='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>';
  const ctl=(kind,label,attr,tag='a')=>`<${tag} class="action ${kind}" data-button="${kind}" ${attr}>${kind==='antimetal'?'<span class="anti-image" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>':''}<span class="fluid" aria-hidden="true"><i></i><i></i></span><span class="act-label">${label}</span><span class="act-glyph" aria-hidden="true">${kind==='heron'?'<i></i>':chevron+chevron}</span></${tag}>`;
  const link=(kind,label,p)=>ctl(kind,label,`href="${path(p)}"`);
  const button=(kind,label,attr)=>ctl(kind,label,`type="button" ${attr}`,'button');
  const brand = dark => `<a class="brand" href="${path('index')}" aria-label="Delvane">${dark ? darkLockup : lightLockup}</a>`;
  const lang=ctl('heron',en?'HU':'EN',`href="${path(page,!en)}" hreflang="${en?'hu':'en'}" lang="${en?'hu':'en'}" aria-label="${en?'Magyar':'English'}"`);
  const menu=Object.keys(nav).filter(p=>p!=='index'&&p!=='demo').map(p=>`<a ${page===p?'aria-current="page"':''} href="${path(p)}">${nav[p]}</a>`).join('');
  function renderNavigation(){
  const navigationName=t('Főmenü','Main navigation');
  const destinations=['index','platform','approach','owners'];
  const door='<svg class="way-door" viewBox="0 0 30 30" fill="none" aria-hidden="true"><path class="frame" d="M3 27h24V3"/><path class="swing" d="M3 27A24 24 0 0 1 27 3"/><path class="leaf" d="M27 27H3"/></svg>';
  const links=destinations.map(id=>{
    const label=id==='index'?t('Kezdőlap','Home'):nav[id];
    return `<li><a class="way-link" href="${path(id)}"${id===page?' aria-current="page"':''}>${door}<span class="way-mask"><span class="way-title">${label}</span></span></a></li>`;
  }).join('');
  const triggerIcon='<span class="menu-sign" aria-hidden="true"><i></i><i></i></span>';
  const toggle=(close=false)=>button('heron',`<span>${close?t('Bezárás','Close'):t('Menü','Menu')}</span>${triggerIcon}`,
    close?'id="menu-close" autofocus':'id="menu-toggle" aria-haspopup="dialog" aria-controls="site-menu" aria-expanded="false"');
  const demoLink=ctl('shift',nav.demo,`href="${path('demo')}"${page==='demo'?' aria-current="page"':''}`);
  return `<header class="mast">${page==='index'?brand(false).replace('</a>', '<span class="night-lockup">'+darkLockup+'</span></a>'):brand(true)}<div class="mast-end">${toggle()}</div></header>
  <dialog class="nav-drawer" id="site-menu" aria-label="${navigationName}">
    <div class="drawer-paper">
      <div class="drawer-head"><span class="drawer-wordmark" aria-hidden="true">${lightLockup}</span>${toggle(true)}</div>
      <nav id="navlinks" aria-label="${navigationName}"><ul>${links}</ul></nav>
      <div class="drawer-foot">${demoLink}${lang}</div>
    </div>
  </dialog>
  <noscript><nav class="menu-fallback" aria-label="${navigationName}">${menu}${demoLink}${lang}</nav></noscript>`;
  }
  const header=renderNavigation();
  const url='https://tile.loc.gov/storage-services/service/pnp/habshaer/pa/pa1600/pa1690/color/570317cv.jpg';
  const photo=localPhoto?'assets/fallingwater.jpg':url;
  const shot=`<img class="archive" src="${photo}" width="738" height="1024" fetchpriority="high" alt="${t('A Fallingwater egymás fölé nyúló teraszai az erdőben.','The cantilevered terraces of Fallingwater among trees.')}">`;
  const caption=`<a class="credit" href="https://www.loc.gov/pictures/resource/hhh.pa1690.color.570317c/" rel="external">Fallingwater <span>/</span> HABS, Library of Congress</a>`;
  const defs=`<svg class="defs" aria-hidden="true" width="0" height="0"><defs><filter id="merge"><feGaussianBlur in="SourceGraphic" stdDeviation="3"/><feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"/></filter><filter id="glass-edge"><feTurbulence type="fractalNoise" baseFrequency=".045 .12" numOctaves="2" seed="5"/><feDisplacementMap in="SourceGraphic" scale="4"/></filter></defs></svg>`;
  const moments=[
    {time:'10:40',short:t("Távozás","Departure"),title:t("Felszabadul a szoba.","A guest checks out."),body:t("Távozás után a Delvane felveszi a szobát Anna takarítási listájára. Anna azt is látja, mikorra kell elkészülnie.","After checkout, Delvane puts the room on Anna’s cleaning list with the next arrival time."),app:t("Takarítás","Housekeeping"),metric:'04',unit:t("Szobaszám","Room number"),status:t("Takarításra vár","Awaiting cleaning"),label:t("Következő feladat","Next task"),detail:t("Ágyneműcsere","Change the linen"),who:t("Takarító","Housekeeper"),owner:t("Anna","Anna"),room:0},
    {time:'13:15',short:t("Üzenet","Message"),title:t("„Letehetjük a csomagokat?”","“Can we leave our bags?”"),body:t("A Delvane megírja, hol hagyhatják a bőröndöket, amíg tart a takarítás. A választ a szállásod saját szabályaihoz igazítja.","Delvane explains where the bags can go during cleaning, using the property’s luggage policy."),app:t("Vendégüzenetek","Guest messages"),metric:'13:15',unit:t("Csomagmegőrzés","Luggage storage"),status:t("Elküldve","Sent"),label:t("Válasz","Reply"),detail:t("„Igen, a földszinti tárolóban.”","“Yes, in the downstairs luggage room.”"),who:t("Feladó","From"),owner:t("Delvane","Delvane"),room:1},
    {time:'14:05',short:t("Bejutás","Arrival"),title:t("A vendég már úton van.","The guest is on the way."),body:t("Anna készre jelöli a szobát. A vendég a telefonján megkapja, melyik bejáratot keresse, és hogyan veheti át a kulcsát.","Anna marks the room ready. The guest receives the entrance and key collection instructions on their phone."),app:t("Érkezés","Arrival"),metric:'04',unit:t("Lefoglalt szoba","Booked room"),status:t("Fogadhatjuk a vendéget","Ready for arrival"),label:t("Takarítás kész","Cleaning finished"),detail:t("14:02","14:02"),who:t("Bejutási útmutató","Arrival guide"),owner:t("Elküldve","Sent"),room:2}
  ];
  // Original, dimensionless sample floor plan. Each room has an entrance and openings onto the corridor.
  function plan(active, instance=active){
    return `<svg class="plan" viewBox="0 0 356 164" aria-hidden="true"><defs><pattern id="grid-${instance}" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M8 0H0V8" fill="none" stroke="currentColor" opacity=".13" stroke-width=".6"/></pattern></defs><rect width="356" height="164" fill="url(#grid-${instance})"/><g fill="none" stroke="currentColor" stroke-width="2"><path d="M14 18h328v130H14V18Zm0 91h58m23 0h118m24 0h105M118 18v91m115-91v91M51 109v39m83-39v39m116-39v39"/><g opacity=".5" stroke-width="1"><path d="M72 109V86a23 23 0 0 1 23 23m118 0V85a24 24 0 0 1 24 24"/><path d="M20 24h39v32H20zm0 8h39m65-8h43v34h-43zm0 8h43m75-8h40v32h-40zm0 8h40"/><path d="M0 7h356M6 3v8m344-8v8"/></g></g><rect x="${[18,122,237][active]}" y="62" width="98" height="40" fill="currentColor" opacity=".2"/><g fill="currentColor" font-family="monospace" font-size="12"><text x="56" y="88">04</text><text x="168" y="88">05</text><text x="270" y="88">06</text></g></svg>`;
  }
  function phoneCard(m,i){
    return `<article class="phone-view" data-view="${i}" ${i?'hidden':''}><div class="ph-top"><b>${m.time}</b><i aria-hidden="true"></i><span aria-hidden="true">▮▮ ▰</span></div><div class="ph-app">${mark}<span>Delvane Business</span></div><div class="ph-title">${m.app}</div><div class="ph-unit">${m.unit}</div><strong class="ph-metric">${m.metric}</strong><div class="ph-visual">${i===1?`<div class="chat"><b>Delvane</b><p>${m.detail}</p></div>`:plan(0,`phone-${i}`)}</div><div class="ph-status"><i></i>${m.status}</div><dl><div><dt>${m.label}</dt><dd>${m.detail}</dd></div><div><dt>${m.who}</dt><dd>${m.owner}</dd></div></dl><div class="homebar"></div></article>`;
  }
  const tabs=moments.map((m,i)=>button(i===0?'heron':i===1?'shift':'reveal',m.short,`data-step="${i}" aria-pressed="${!i}"`)).join('');
  const phoneSection=`<section class="story" id="room-day" aria-label="${t('Egy nap az appban','A day in the app')}"><div class="story-pin"><div class="story-copy"><div class="section-family">Delvane Business</div><h2>${t('Egy érkezés az appban.','One arrival in the app.')}</h2><div class="narratives">${moments.map((m,i)=>`<div data-narrative="${i}" ${i?'hidden':''}><time>${m.time}</time><h3>${m.title}</h3><p>${m.body}</p></div>`).join('')}</div><div class="stage-tabs" aria-label="${t('Napszakok','Moments of the day')}">${tabs}</div></div><div class="device-stage"><span class="orbital" aria-hidden="true"></span><div class="device">${moments.map(phoneCard).join('')}</div><p class="specimen">${t('Interaktív appnézet, mintaadatokkal','Interactive app concept with sample data')}</p></div></div></section>`;
  const guide=require('./field-guide.cjs')({t,button,link});
  const appEntryActions=`<div class="app-entry-actions">${link('liquid',t('Kipróbálom','Try a scenario'),'demo')}${ctl('reveal',t('Belenézek az appba','See inside the app'),'href="#room-day"')}</div>`;
  const archive=`<figure class="archive-portrait">${shot}<figcaption>${caption}</figcaption></figure>`;
  const routes=`<section class="routes"><h2>${t('Nézz körül a saját szállásoddal.','Explore it with your property in mind.')}</h2><div>${link('shift',nav.approach,'approach')}${link('reveal',nav.owners,'owners')}</div></section>`;
  const home=require('./stay-tour.cjs')({t,mark,ctl,link,photo,caption});
  const sectionHead=(title,copy)=>`<div class="page-intro"><h1>${title}</h1><p>${copy}</p></div>`;
  const indexRows=rows=>`<dl class="index-rows">${rows.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;
  const note=(heading,paragraph)=>`<section class="editor-note"><h2>${heading}</h2><p>${paragraph}</p></section>`;
  const appTopics=[
    [t('Foglalások és árak','Bookings and rates'),t('Ha egy apartman elkelt péntekre, a Delvane a többi csatlakoztatott naptárban is lezárja arra az éjszakára. A beállított árakat és a minimum tartózkodást ugyanígy továbbítja a foglalási oldalaknak.','When an apartment sells for Friday, Delvane closes that night on the other connected channels. Your rates and minimum stays travel with the availability updates.')],
    [t('Üzenetek és érkezés','Messages and arrivals'),t('A vendég ott kérdezhet, ahol foglalt. A Delvane a ház saját tudnivalói alapján válaszol, bekéri az érkezéshez szükséges adatokat, és elküldi a bejutás menetét.','Guests can ask on the channel they booked through. Delvane replies using your property information, collects check-in details and sends arrival instructions.')],
    [t('Számlázás és adatszolgáltatás','Billing and reporting'),t('A Delvane a foglalásból átveszi a számlázáshoz szükséges adatokat. Az érkezéskor bekért vendégadatokat is előkészíti az adatszolgáltatáshoz. A bemutatón megmutatjuk, hol kapcsolódik be a számlázó, az NTAK és a VIZA.','The guest record supplies the details for billing and statutory reporting. We’ll walk through how your invoicing provider, NTAK and VIZA fit into your setup.')]
  ];
  const day=[
    ['00:12',t('Befut egy foglalás.','An overnight booking.'),t('Két éjszaka, egy konkrét apartman. A Delvane rögzíti a foglalást, frissíti a szabad helyeket a többi oldalon, és visszaigazolja az érkezést.','Two nights in a specific apartment. Delvane records the stay, updates the other calendars and confirms the arrival.'),t('Foglalás','Booking')],
    ['08:30',t('„Hová állhatunk az autóval?”','“Where should we park?”'),t('A vendég üzenetére a Delvane a ház parkolási útmutatójával válaszol. A beszélgetés a foglalásnál marad, akkor is, ha a vendég később újra ír.','Delvane replies with the parking directions for this property. The conversation stays with the booking when the guest writes again.'),t('Vendégüzenet','Guest message')],
    ['10:40',t('Két érkezés között','Between stays'),t('A távozás után Anna telefonján megjelenik a takarítás. A szobaszám és az érkezés ideje alapján tudja, melyik ajtónál kezdje.','After checkout, the clean appears on Anna’s phone with the room and the next arrival time.'),t('Takarítás','Housekeeping')],
    ['14:05',t('A kulcs a helyén.','The key is ready.'),t('A vendég megkapta a bejutási útmutatót. Ha csak este ér oda, akkor is tudja, melyik kapun menjen be, és hol találja a kulcsot.','The guest has the entry instructions, including the correct gate and where to pick up the key, even for a late arrival.'),t('Érkezés','Arrival')],
    ['18:20',t('Péntekre már az új ár látszik.','Friday has its new rate.'),t('A hétvégi ár és a minimum két éjszaka minden csatlakoztatott oldalon ugyanahhoz az apartmanhoz tartozik. Egyik naptárat sem kell külön átírnod.','The weekend rate and two-night minimum reach the same apartment on each connected channel.'),t('Árazás','Rates')]
  ];
  const ownerNote=note(t('Két ház, kétféle érkezés.','Have more than one address?'),t('A belvárosi lakásnál más a kulcsszéf kódja, a vendégháznál máshol lehet parkolni. A Delvane mindig a lefoglalt szállás tudnivalóit küldi el. Te egy helyen nézheted meg, hol tartanak az érkezések.','The city apartment has its own key box. The guesthouse has different parking. Guests get directions for the property they booked, and you can see arrivals across both.'));
  const platform=`<main id="main" class="platform"><section class="property-opening"><div class="property-intro"><h1>${titles.platform}</h1><p>${t('A Delvane Business egy helyen kezeli a foglalásokat, az árakat és a vendégek üzeneteit. Ha valaki lefoglal egy apartmant, frissülnek a naptárak, a vendég pedig megkapja mindazt, amire az érkezéshez szüksége lesz.','Your guest books a room. Behind the scenes, Delvane keeps calendars, rates, messages and guest details together from reservation to checkout.')}</p>${appEntryActions}</div>${archive}</section><section class="app-contents interior"><h2>${t('Mi történik a háttérben?','What happens behind the scenes?')}</h2>${indexRows(appTopics)}</section>${phoneSection}${guide}${routes}</main>`;
  const ops=`<main id="main" class="interior operations">${sectionHead(titles.approach,t('Nézz bele egy apartmanház péntekjébe. Mire a vendég megérkezik, a naptár, a takarítás és a bejutás is a helyére kerül.','Follow a Friday at an apartment house, from the overnight booking to a guest finding their key.'))}<div class="log-heading"><span>${t('Péntek az apartmanházban','Friday at the property')}</span><span>${t('Példanap','Sample day')}</span></div><div class="journal">${day.map(([time,title,body,tag])=>`<article><time>${time}</time><div><h2>${title}</h2><p>${body}</p></div><span>${tag}</span></article>`).join('')}</div>${link('liquid',t('Kipróbálom egy foglalással','Try a booking'),'demo')}</main>`;
  const owners=`<main id="main" class="interior owners">${sectionHead(titles.owners,t('Egy pár korábban érkezett, a vendégházban elkészült az utolsó szoba, estére befutott egy új foglalás is. A Delvane mindegyikről tud. Akkor nézel rá, amikor neked jó.','A booking comes in during dinner. By the time you leave the table, the calendars are updated and the guest has a reply. Open the app whenever you want a look back.'))}<section class="report"><div class="report-top"><h2>${t('Melyik szoba készült el?','Which rooms are ready?')}</h2><span>${t('Udvarház / Mintaadatok','Courtyard House / Sample data')}</span></div><p class="report-hint">${t('Válassz időpontot, és nézd meg, hogyan készültek el a szobák.','Choose a time to see the rooms getting ready.')}</p><div class="chart" id="room-chart" aria-hidden="true"></div><div class="time-pick">${['10:40','13:15','14:05'].map((v,i)=>button('heron',v,`data-report="${i}" aria-pressed="${!i}"`)).join('')}</div><p id="owner-decision"></p><p id="room-reading" aria-live="polite"></p><noscript><p>${t('10:40-kor a 04 és 05 takarításra vár, a 06 kész. 14:05-kor a 04 és a 06 átadható.','At 10:40 rooms 04 and 05 await cleaning and 06 is ready. At 14:05 rooms 04 and 06 are ready.')}</p></noscript></section>${ownerNote}${link('antimetal',t('Megnézem a saját szállásommal','Explore it for my property'),'demo')}</main>`;

  const demo=require('./demo-visit.cjs')({t,en,ctl,button,sectionHead,title:titles.demo});
  const screenRows = rows => rows.map(([a,b])=>`<div class="pocket-row"><span>${a}</span><b>${b}</b></div>`).join('');
  const pocketScreens = [
    [t('Foglalások','Bookings'),'04',t('Kerti apartman','Garden apartment'),screenRows([[t('Érkezés','Arrival'),t('Péntek','Friday')],[t('Tartózkodás','Stay'),t('2 éj','2 nights')]])],
    [t('Üzenetek','Messages'),'14:05',t('Válasz elküldve','Reply sent'),`<p class="pocket-bubble">${t('„Jöhetünk kettőre?”','“Can we arrive at two?”')}</p><p class="pocket-bubble sent">${t('„Igen, kész a szobátok!”','“Yes, your room is ready!”')}</p>`],
    [t('Érkezések','Arrivals'),'02',t('Mai érkezések','Arrivals today'),screenRows([['04',t('Megérkezett','Checked in')],['06','16:30']])]
  ];
  // Repeat the first screen so the track can loop while the same phone is centered.
  const phones=[...pocketScreens,pocketScreens[0]].map(([name,metric,detail,body],i)=>`<div class="estate-phone" style="--page:${i}"><div class="pocket-glass"><div class="pocket-camera"></div><div class="pocket-app">Delvane Business</div><div class="pocket-screen"><strong>${name}</strong><em>${metric}</em><small>${detail}</small>${body}</div><div class="pocket-home"></div></div></div>`).join('');
  const footer=`<footer id="footer" class="estate-footer"><div class="estate-view">
    <svg class="estate-photo" viewBox="0 0 1197 786" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <defs><clipPath id="roof-edge"><path d="M518 160L579 141 620 145 618 150 608 153 624 162 640 174 640 240H510Z"/></clipPath></defs>
      <image href="assets/fallingwater-landscape.jpg" width="1197" height="786"/>
      <g class="estate-glow">${mark.replace('<svg ','<svg x="540" y="47" width="119" height="119" ')}</g>
      <image href="assets/fallingwater-landscape.jpg" width="1197" height="786" clip-path="url(#roof-edge)"/>
    </svg>
    <div class="estate-invite"><h2>${t('A szállásod akkor is működik, amikor te pihensz.','Your property keeps running while you rest.')}</h2><a class="action reveal estate-cta" data-button="reveal" href="${path('demo')}"><span class="estate-arrow before" aria-hidden="true">${chevron}</span><span class="estate-label">${t('Megnézem a Delvane-t','Explore Delvane')}</span><span class="estate-arrow after" aria-hidden="true">${chevron}</span></a></div>
    <div class="estate-devices" aria-hidden="true"><div class="estate-track">${phones}</div></div>
    <div class="estate-links"><div>${brand(true)}<nav aria-label="${t('Lábléc','Footer')}">${menu}</nav></div>
    <div><b>${t('Kapcsolat','Contact')}</b><a href="mailto:hello@delvane.app">hello@delvane.app</a><a href="${path('demo')}">${nav.demo}</a></div>
    <div><b>Delvane Business</b><span>${t('Appnézetek mintaadatokkal.','App previews with sample data.')}</span></div>
    <div><b>${t('A fénykép','Photograph')}</b><a class="credit" href="https://commons.wikimedia.org/wiki/File:Fallingwater3.jpg">Fallingwater<br>lachrimae72 / CC0</a></div></div></div></footer>`;
  return `<!doctype html><html lang="${en?'en':'hu'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#102820"><title>${titles[page]} | Delvane</title><meta name="description" content="${desc}"><link rel="alternate" hreflang="hu" href="${path(page,false)}"><link rel="alternate" hreflang="en" href="${path(page,true)}"><link rel="icon" href="favicon.ico?v=${rev}" sizes="16x16 32x32 48x48"><link rel="icon" type="image/svg+xml" href="assets/brand/favicon.svg?v=${rev}" sizes="any"><link rel="apple-touch-icon" href="assets/brand/apple-touch-icon.png?v=${rev}"><link rel="manifest" href="site.webmanifest?v=${rev}"><link rel="stylesheet" href="assets/edition.css?v=${rev}"><link rel="stylesheet" href="assets/product.css?v=${rev}">${page==='index'?'<link rel="stylesheet" href="assets/stay-tour.css?v='+rev+'">':''}<script src="assets/edition-boot.js?v=${rev}"></script><script defer src="assets/vendor/animejs/anime.umd.min.js"></script>${page==='owners'?'<script defer src="assets/vendor/echarts/echarts.min.js"></script>':''}<script defer src="assets/edition.js?v=${rev}"></script><script defer src="assets/product.js?v=${rev}"></script>${page==='index'?'<script defer src="assets/stay-tour.js?v='+rev+'"></script>':page==='demo'?'<script defer src="assets/demo-visit.js?v='+rev+'"></script>':''}</head><body data-page="${page}">${defs}<a href="#main" class="skiplink">${t('Ugrás a tartalomra','Skip to content')}</a>${header}${({index:home,platform,approach:ops,owners,demo})[page]}${footer}</body></html>`;
}
