'use strict';
const tour=require('./stay-tour.cjs');
module.exports=function home({t,en,mark,darkLockup,ctl,link,button,path,icon,capture}){
  // Frame the original localized capture around the demo toolbar. Only the
  // hero uses this crop, keeping the interactive demo and all other images intact.
  const screen=(name,alt)=>{
    const image=`<img src="${capture(name,en)}" width="390" height="844"`;
    if(!alt)return image+' loading="lazy" alt="">';
    return `<div class="day-toolbar">${image} alt="" aria-hidden="true"></div>
      <div class="app-day">${image} fetchpriority="high" alt="${alt}"></div>`;
  };
  const device=(name,alt='')=>`<div class="handset"><div class="handset-display"><div class="statusline" aria-hidden="true">9:41<svg viewBox="0 0 52 12"><path d="M1 10V8m3 2V6m3 4V4m3 6V2M15 4q6-5 12 0m-10 2q4-3 8 0m-6 2q2-2 4 0M21 10h.1M49 5v2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><rect x="31" y="2" width="16" height="8" rx="2" fill="currentColor"/></svg></div>${screen(name,alt)}</div></div>`;
  const journey=[
    ['calendar','19:09',t('Két éj a tetőtérben','Two nights in the loft'),t('A Delvane a többi foglalási oldalon is lezárja ezt a két éjszakát.','Delvane blocks both nights on your other booking sites.')],
    ['chat','21:48',t('„Este tízre érünk oda.”','“We’ll be there at ten.”'),t('A vendég ugyanott kapja meg a kapukódot és az útbaigazítást, ahol írt.','Your guest gets the door code and directions in the same conversation.')],
    ['key','22:03',t('Online vendégbejelentkezés','Your guest is in'),t('A vendég még érkezés előtt megadta az adatait. A bejelentkezést a naplóban is látod.','Delvane collected registration details in advance. Check-in appears in the activity log.')],
    ['clean','10:15',t('Vasárnapi vendégváltás','Sunday turnover'),t('A takarító már tudja, mikorra kell elkészülnie. A Delvane közben előkészíti a számlázást.','The cleaner has a deadline for the next arrival. Delvane prepares the invoice details.')]
  ];
  const comparison=[
    [t('Késik a vonat','Delayed train'),t('Megkeresed a foglalást, egyeztetsz a vendéggel, majd elküldöd a megfelelő bejárat leírását.','You look up the booking, agree on a new time and explain which entrance to use.'),t('Az Autopilot frissíti az érkezési időt, és elküldi az esti bejutáshoz szükséges útmutatót.','Autopilot updates the arrival time and sends the instructions for late entry.')],
    [t('Új foglalás','New booking'),t('A visszaigazolás után végignézed a naptárakat, és szólsz a takarítónak, hogy vasárnap vendégváltás lesz.','You check your calendars after confirmation and tell the cleaner about Sunday’s turnover.'),t('A foglalással együtt frissül a többi naptár is. A takarító a saját beosztásában látja az új időpontot.','The other calendars update when the booking arrives. The cleaner sees the new time on their schedule.')],
    [t('Elromlik a zár','Broken lock'),t('Továbbítod a hibát, felhívod a szerelőt, majd megkérdezed, mehetnek-e már a vendégek.','You relay the issue, call a locksmith and check when guests can enter.'),t('A hibajegy a karbantartóhoz kerül. Az Autopilot a javítás visszaigazolásáig nyitva tartja a feladatot.','Maintenance gets a ticket. Autopilot keeps the task open until the repair is confirmed.')]
  ];
  const fields=[
    ['bookings',t('Havi foglalások','Bookings per month'),18,0,200,''],
    ['messages',t('Üzenetváltás foglalásonként','Messages per booking'),15,0,120,t('perc','min')],
    ['admin',t('Adminisztráció foglalásonként','Admin per booking'),10,0,120,t('perc','min')],
    ['coord',t('Heti szervezés','Weekly coordination'),2,0,40,t('óra','h')],
    ['properties',t('Szálláshelyek','Properties'),1,1,100,''],
    ['share',t('Átadott munka aránya','Work handed over'),100,0,100,'%'],
    ['rate',t('Egy óra értéke','Hourly value'),5000,0,50000,'Ft'],
    ['outside',t('Havi ügyintézési díjak','Monthly admin fees'),0,0,200000,'Ft']
  ];
  const slide=([id,label,value,min,max,unit])=>`<label><span>${label}<output for="calc-${id}" data-unit="${unit}">${value} ${unit}</output></span><input id="calc-${id}" type="range" min="${min}" max="${max}" step="${id==='outside'?1000:id==='rate'?500:id==='share'?5:1}" value="${value}"></label>`;
  const trust=[
    ['sync',t('Foglalási oldalak','Booking channels'),t('A Channexen keresztül a foglalások, a szabad időpontok és az árak is szinkronban maradnak.','Channex keeps bookings, availability and rates in sync.')],
    ['home',t('Házirend','House rules'),t('A vendég mindig a lefoglalt szálláshoz kap útmutatót, a parkolástól a kulcsátvételig.','Parking instructions and key collection always match the property your guest booked.')],
    ['id',t('Adatszolgáltatás','Guest reporting'),t('Az NTAK és a VIZA felé történő adattovábbítást még teszteljük. A bemutató nem küld be vendégadatokat.','NTAK and VIZA reporting is still in testing. The demo sends no guest data to either system.')]
  ];
  const steps=[
    [t('Mit adsz ki?','What do you rent out?'),[['home',t('Apartmant','Apartment')],['key',t('Vendégházat','Guest house')],['bed',t('Panziót','B&B')],['building',t('Szállodát','Hotel')]]],
    [t('Hány szobát vagy apartmant foglalhatnak külön?','How many units can guests book separately?'),'units',50,t('szoba vagy apartman','units')],
    [t('Honnan érkezik a legtöbb foglalás?','Where do most bookings come from?'),[['calendar','Booking.com'],['home','Airbnb'],['bed','Szallas.hu'],['mail',t('Közvetlenül','Direct')],['layers',t('Több helyről','Several channels')]]],
    [t('Veled együtt hányan dolgoztok?','How many people are on your team, including you?'),'team',20,t('fő','people')]
  ];
  const question=([title,options,max,unit],i)=>`<div class="question" data-step="${i}" ${i?'hidden':''}>
    <h2 tabindex="-1">${title}</h2>${Array.isArray(options)?`<div class="answers">${options.map(([symbol,label],n)=>button('heron',icon(symbol)+label,`data-answer="${(i===0?['apartment','guesthouse','pension','hotel']:['booking','airbnb','szallas','direct','several'])[n]}" aria-pressed="false"`)).join('')}</div>`:
    `<div class="counter">${button('heron',icon('minus'),`data-adjust="-1" aria-label="${t('Kevesebb','Decrease')}"`)}<label><input type="number" inputmode="numeric" name="${options}" value="1" min="1" max="${max}" aria-label="${title}" aria-describedby="${options}-error" required><span>${unit}</span></label>${button('heron',icon('plus'),`data-adjust="1" aria-label="${t('Több','Increase')}"`)}</div>
    <span class="field-error" id="${options}-error" aria-live="polite"></span>
    <div class="presets">${[1,3,5,10,max].map(v=>button('heron',v===max?v+'+':v,`data-set="${v}"`)).join('')}</div>${button('shift',i===3?t('Mutasd az árat','See price'):t('Tovább','Next'),'data-next')}`}
  </div>`;
  const faq=[
    [t('Miben más a Delvane, mint egy hagyományos szálláshelykezelő szoftver?', 'How does Delvane differ from a traditional property management system?'),t('Egy naptárból látod, mikor jön a következő vendég. A Delvane Autopilotot arra fejlesztjük, hogy a teendőket is elvégezze. A bemutatóban például egyeztet a későn érkező vendéggel, elküldi a bejutási útmutatót, és a takarítást is a foglalásokhoz igazítja.', 'A calendar tells you when the next guest arrives. We are developing Delvane Autopilot to handle the work around each stay. In the demo it replies to a delayed guest, sends access instructions and schedules cleaning around bookings.')],
    [t('Mire van szükség az induláshoz?','What do I need to get started?'),t('Először átbeszéljük, melyik szobát hol hirdeted, hogyan jutnak be a vendégek, és ki végzi a takarítást. Ezek alapján állítjuk össze a ház útmutatóját és az önállóan elvégezhető feladatokat.','We map your listings, guest access and cleaning arrangements. Together we turn these into your property guide and the tasks Autopilot can run.')],
    [t('Milyen kérdésekre válaszol önállóan a Delvane?','Do I have to approve each reply?'),t('Ha a vendég például a parkolásról kérdez, a Delvane Autopilot a szálláshely útmutatója alapján válaszol. A bemutatóban megnézheted, mit ír, ha a vendég később érkezik.','For topics set to run autonomously, Autopilot answers directly using your property guide. You can read the thread afterwards.')],
    [t('Hogyan frissül a naptár egy Booking.com-foglalás után?','Can I keep my existing listings?'),t('A Channexen keresztül a többi csatlakoztatott foglalási oldalon is frissül a naptár. Az árak és az üzenetek kezelésének lehetőségei oldalanként eltérhetnek.','We check what each channel supports via Channex, including calendars, rates and messaging separately.')],
    [t('Honnan tudom, mit intézett el a Delvane?','How can I see what Delvane handled?'),t('A Delvane Business előzményeiben időrendben látod az eseményeket. Egy érkezésnél például megnézheted, mikor készült el a lakás, és mikor ment ki az útmutató.','Delvane Business shows events in order. For an arrival, check when the unit was ready and when directions went out.')],
    [t('Több apartmant is kezelhetek egy helyen?','What if I manage several addresses?'),t('Minden szálláshelyhez külön tudnivalók, naptárak és jogosultságok tartoznak. Az alkalmazásban szálláshelyet válthatsz, így egyetlen ház napját is áttekintheted.','Each property has its own instructions, calendars and permissions. Switch properties to review an individual day.')],
    [t('Ki férhet hozzá a vendégadatokhoz?','Who has access to guest data?'),t('A munkatársak hozzáférését szerepkör és szálláshely szerint lehet megadni. A nyilvános bemutató kizárólag kitalált vendégekkel dolgozik, a saját foglalásaidat nem tölti be.','Staff access is scoped by role and property. The public demo runs on fictional guests and never loads your bookings.')],
    [t('Ki takarít és ki végzi a javítást?','Who cleans and makes repairs?'),t('A munkát a takarító és a karbantartó végzi. A Delvane feladata az időzítés, a teendők továbbítása és annak nyomon követése, hogy elkészültek-e.','Your cleaner and maintenance staff do the physical work. Delvane schedules the tasks, routes them and tracks completion.')]
  ];
  // Unsplash License (https://unsplash.com/license), cropped in the browser.
  // Hand: personalgraphic.com https://unsplash.com/photos/u1b6E6IkSGQ
  // Three static WebP layers, alpha = clamp(2.6 * red - 1.24 * blue - .06), in sRGB.
  // Distant clouds: https://unsplash.com/photos/CazwetR-sBc
  // High clouds: https://unsplash.com/photos/ihLYFx1l0RI
  // Sky: Kumiko SHIMIZU https://unsplash.com/photos/lNxMcE8mvIM
  return `<div class="premiere" aria-hidden="true">
      <div class="iris"><div class="signature"><div>${mark}</div><div>${darkLockup}</div></div></div>
    </div>
    <main id="main">
    <section id="top" class="opening">
      <div class="summer" aria-hidden="true">
        <picture class="clouds horizon">
          <source type="image/avif" srcset="assets/sky-horizon-1080.avif 1080w, assets/sky-horizon.avif 1920w" sizes="(max-width:780px) max(116vw,88.5svh), max(93vw,124.5svh)">
          <img src="assets/sky-horizon.webp" width="1920" height="1280" alt="">
        </picture>
        <picture class="clouds wisps">
          <source type="image/avif" srcset="assets/sky-wisps-1080.avif 1080w, assets/sky-wisps.avif 1920w" sizes="(max-width:780px) max(97vw,58.5svh), max(63vw,79.5svh)">
          <img src="assets/sky-wisps.webp" width="1920" height="1280" alt="">
        </picture>
        <picture class="clouds billows">
          <source type="image/avif" srcset="assets/sky-billows-1080.avif 1080w, assets/sky-billows.avif 2100w" sizes="(max-width:780px) max(114vw,111svh), max(112vw,142.5svh)">
          <img src="assets/sky-billows.webp" width="2100" height="1400" fetchpriority="high" alt="">
        </picture>
      </div>
      <div class="opening-copy">
        <h1><span>${t('Legyen szállásod,','Own a property,')}</span> <span data-decode>${t('ne másodállásod.','not a second job.')}</span></h1>
        <p>${t('A foglalásoktól a számlázásig a Delvane önállóan intézi szálláshelyed napi ügyeit.','From bookings to invoicing, Delvane handles the daily work of hosting.')}</p>
        <div class="entry-actions">${link('shift',t('Élő bemutató','Live demo'),'live')}${link('heron',t('Árazás','Pricing'),'pricing')}</div>
      </div>
      <div class="in-hand"><div class="perspective">
        <svg class="grip palm" viewBox="196 45 259 520" preserveAspectRatio="none" aria-hidden="true">
          <defs><clipPath id="palm-edge"><path d="M56 640 Q86 601 124 544 Q133 534 131 492 Q130 473 119 438 Q117 427 124 404 L134 335 C136 320 147 312 157 291 L163 282 Q170 253 176 239 C186 239 193 244 197 251 C203 265 202 322 192 345 L189 391 L207 380 L267 480 L358 561 Q323 605 294 620 L264 640 Z M429 226 L452 234 Q471 241 463 257 Q462 262 448 271 L449 286 Q473 293 479 312 C488 345 480 350 452 348 L448 356 Q474 357 482 381 L474 414 Q472 426 456 423 Q481 439 479 455 L468 481 Q463 489 440 486 L420 479 Z"/></clipPath>
            <linearGradient id="wrist" x2="0" y2="1"><stop offset=".81" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></linearGradient>
            <mask id="wrist-fade" maskUnits="userSpaceOnUse" x="0" y="0" width="640" height="640"><rect width="640" height="640" fill="url(#wrist)"/></mask>
          </defs>
          <image href="assets/sky-hand.webp" width="640" height="640" mask="url(#wrist-fade)" clip-path="url(#palm-edge)"/>
        </svg>
        ${device('today',t('Delvane Business – a mai érkezések és az Autopilot állapota','Delvane Business – arrivals today and Autopilot status'))}
        <svg class="grip tips" viewBox="196 45 259 520" preserveAspectRatio="none" aria-hidden="true">
          <defs><clipPath id="tips-edge"><path d="M451 295 Q439 322 450 344 C455 350 477 353 480 344 Q487 327 477 312 L471 301 Z M451 366 Q432 399 449 418 Q463 427 471 421 L480 392 L470 376 Z M453 426 Q428 452 440 480 Q443 489 464 485 L476 456 Z"/></clipPath></defs>
          <image href="assets/sky-hand.webp" width="640" height="640" clip-path="url(#tips-edge)"/>
        </svg>
      </div></div>
    </section>
    <section id="burden" class="spread interruptions">
      <div><h2>${t('Péntek este.<br>Végre vacsoráznál.','Friday night.<br>Dinner’s ready.')}</h2></div>
      <div class="paperwork">${[['chat','19:04',t('„A templomnál állunk. Merre tovább?”','“We’re at the church. Which way now?”')],['key','19:06',t('„Jöhetnénk holnap délre?”','“Can we check in at noon tomorrow?”')],['calendar','19:09',t('Új foglalás hétvégére','New weekend booking')]].map(([symbol,time,msg])=>`<div>${icon(symbol)}<span>${msg}</span><time>${time}</time></div>`).join('')}</div>
    </section>
    <section class="policy" id="autopilot">
      <div class="emblem">${mark}</div><div><h2>${t('A Delvane már válaszolt.','Delvane already replied.')}</h2>
      <p>${t('A Delvane Autopilot elküldte az útvonalat, egyeztette a korábbi érkezést és frissítette a naptárakat. Mire leülsz, mindhárom ügyet elintézte.','Delvane Autopilot sent directions, checked the early arrival and updated the calendars. All three are taken care of before you sit down.')}</p></div>
    </section>
    <section id="features" class="spread journey">
      <figure><picture><source type="image/avif" srcset="assets/fallingwater.avif"><img src="assets/fallingwater.webp" width="738" height="1024" loading="lazy" decoding="async" fetchpriority="low" alt="${t('A Fallingwater ház teraszai a vízesés fölött','The terraces of Fallingwater above the waterfall')}"></picture><a class="credit" href="https://www.loc.gov/pictures/resource/hhh.pa1690.color.570317c/">Fallingwater / HABS, Library of Congress</a></figure>
      <div class="journey-rows"><h2 class="visually-hidden">${t('Így zajlik egy vendégváltás a Delvane bemutatójában','A sample stay in the Delvane demo')}</h2>${journey.map(([symbol,time,title,copy])=>`<article><figure>${icon(symbol)}<time>${time}</time></figure><div><h3>${title}</h3><p>${copy}</p></div></article>`).join('')}</div>
    </section>
    <section id="compare" class="spread compare"><h2 data-decode>${t('És ha közbejön valami?','And if plans change?')}</h2>
      <div class="switcher" role="group" aria-label="${t('Helyzet','Situation')}"><i></i>${comparison.map(([title],i)=>button('heron',icon(['time','calendar','lock'][i])+title,`data-choice="${i}" aria-pressed="${!i}"`)).join('')}</div>
      <div class="paths">${[t('Eddig','Before'),'Delvane'].map((title,i)=>`<article><h3>${i?mark:icon('people')}<span>${title}</span></h3>${comparison.map((row,j)=>`<p ${j?'hidden':''}>${row[i+1]}</p>`).join('')}</article>`).join('')}</div>
    </section>
    <section id="roi" class="spread calculator">
      <div class="inputs"><h2>${t('Mennyi időd szabadulhat fel?','How much time could you get back?')}</h2>
        ${[fields[0],fields[1],fields[6]].map(slide).join('')}
        <details><summary>${icon('settings')}${t('Finomhangolás','Fine-tune')}</summary>${fields.filter((_,i)=>i>=2&&i!==6).map(slide).join('')}
        <p>${t('A foglalásszámot és a heti szervezést szálláshelyenként add meg. A becslés a megadott arányban átadható munkát mutatja, napi nyolc órával. Az éves költség az összes saját munka és a külső ügyintézés értéke, a Delvane díja nélkül.','Enter bookings and weekly coordination per property. The estimate uses your selected share of work and eight-hour days. Annual cost includes your time and external admin, excluding Delvane fees.')}</p></details>
        <p class="calc-error" role="alert"></p>
      </div>
      <div class="results"><div class="gauge"><div class="time-chart" aria-hidden="true"></div>
        <div aria-live="polite"><b data-result="days"></b>${t('munkanap évente','workdays a year')}</div></div>
        <div class="total-line"><span>${icon('time')} <b data-result="saved"></b> ${t('óra évente','hours a year')}</span></div>
        <div class="money" aria-live="polite"><span>${t('A felszabaduló idő becsült értéke évente','Estimated annual value of your time back')}</span><strong><b data-result="worth"></b> Ft</strong></div>
        <details><summary>${t('Részletek','Breakdown')}</summary>
          ${[t('Üzenetek','Messages'),t('Adminisztráció','Admin'),t('Szervezés','Coordination')].map((v,i)=>`<p>${v} <span><b data-result="part${i}"></b> h</span></p>`).join('')}
          <p>${t('Jelenlegi éves költség','Current annual cost')}<span><b data-result="total"></b> Ft</span></p>
        </details>
      </div>
    </section>
    ${tour({t,mark,ctl})}
    <section id="connections" class="spread connections"><h2 data-decode>${t('A saját szabályaid szerint.','Run by your rules.')}</h2>
      <div>${trust.map(([symbol,title,copy])=>`<details><summary>${icon(symbol)}${title}</summary><p>${copy}</p></details>`).join('')}</div></section>
    <section id="experience" class="spread experience"><div><h2>${t('Késik a vonatod. Mit ír a Delvane?','Your train is late. What does Delvane say?')}</h2>
      ${link('antimetal',t('Kipróbálom','Try the demo'),'live')}</div>
      <div class="pair" aria-hidden="true">${device('inbox')}${device('history')}</div></section>
    <section id="pricing" class="spread pricing">
      <div class="quote" id="contact"><div class="quote-bar">${button('heron',icon('back'),`data-prev aria-label="${t('Vissza','Back')}"`)}<strong>${t('Árazás','Pricing')}</strong><span data-progress role="status" aria-atomic="true"></span></div>
        <ol class="progress-track" aria-label="${t('Az árazás lépései','Pricing steps')}">
          ${[t('Szállás','Property'),t('Egységek','Units'),t('Forrás','Channel'),t('Csapat','Team')].map(label=>'<li><span aria-hidden="true"></span>'+label+'</li>').join('')}
        </ol>
        ${steps.map(question).join('')}
        <div class="question" data-step="4" hidden><h2 tabindex="-1">${t('A te szálláshelyed','Your property')}</h2>
        <div class="summary-list"></div><div class="price-tag" data-nosnippet>XXX</div>
        <details class="contact-details"><summary>${icon('mail')}${t('Egyeztessünk e-mailben','Talk to us by email')}</summary>
        <form id="demo-form" aria-describedby="quote-notice" action="/api/demo-request" method="post">
          <input type="hidden" name="units"><input type="hidden" name="team">
          <label>${t('Neved','Name')}<input name="name" autocomplete="name" maxlength="100" required pattern=".*[^ ].*" aria-describedby="name-error"><span id="name-error" class="field-error" aria-live="polite"></span></label>
          <label>${t('E-mail-címed','Email')}<input type="email" name="email" autocomplete="email" maxlength="254" required aria-describedby="email-error"><span id="email-error" class="field-error" aria-live="polite"></span></label>
          <input class="trap" name="website" tabindex="-1" autocomplete="off" aria-hidden="true"><input type="hidden" name="language" value="${en?'en':'hu'}">
          <p class="form-privacy" id="quote-notice">${t('A nevedet, az e-mail-címedet és a válaszaidat az ajánlatadáshoz használjuk. Ha nem kötünk szerződést, a levelezést az utolsó üzenet után 90 nappal töröljük.','We use your name, email and answers to prepare your quote. If you don’t become a customer, we delete the correspondence 90 days after the last message.')}
          <a data-resource href="${path('privacy')}" target="_blank" rel="noopener">${t('Adatkezelési tájékoztató (új lapon)','Privacy notice (new tab)')}</a></p>
          ${ctl('liquid',t('Küldés','Send'),'type="submit"','button')}<p role="status" id="form-status"></p>
          </form></details>
          ${button('heron',icon('sync')+t('Újrakezdem','Start over'),'data-restart')}
        </div>
      </div>
    </section>
    <section id="faq" class="spread questions"><h2 data-decode>${t('Gyakori kérdések','Common questions')}</h2><div>
      ${faq.map(([title,copy])=>`<details><summary><span>${title}</span></summary><p>${copy}</p></details>`).join('')}
      <details id="privacy"><summary>${t('Hogyan használjuk az itt megadott adatokat?','How is information on this site used?')}</summary>
      <p>${t('Az időkalkulátor a böngésződben számol. Az ajánlatkérésedet e-mailben kapjuk meg a Resenden keresztül. Kérjük, ne adj meg vendégadatokat.','The time calculator runs in your browser. We receive quote requests by email through Resend. Please leave out guest data.')} <a data-resource href="${path('privacy')}">${t('Adatkezelési tájékoztató','Privacy notice')}</a></p></details>
    </div></section></main>`;
};
