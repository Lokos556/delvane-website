'use strict';
const tour=require('./stay-tour.cjs');
const illustration=require('./journal-illustrations.cjs');
// Publish approved terms here when available. Until then the only offer is a quote.
const pricing={hu:null,en:null};

module.exports=function home({t,en,mark,ctl,link,button}){
  const offer=pricing[en?'en':'hu'];
  const journey=[
    [t('Foglalás','Reservation'),t('Két éjszaka, péntektől','Two nights from Friday'),
      t('A vendég a tetőtéri lakást választja. A Delvane erre a lakásra rögzíti a foglalást, és a többi csatlakoztatott oldalon is lezárja a két éjszakát. Az árakat és a foglalási feltételeket a megadott szabályok szerint frissíti.','Your guest picks the loft. Delvane records the booking for that exact unit, blocks both nights across connected calendars and distributes rates and stay restrictions according to your rules.'),
      t('Tetőtér','Loft'),['Cs','P','Szo','V','H'].map((day,i)=>`<span class="${i===1||i===2?'taken':''}">${t(day,['Thu','Fri','Sat','Sun','Mon'][i])}</span>`).join('')],
    [t('Érkezés előtt','Before arrival'),t('„Este tízre érünk oda.”','“We’ll be there at ten tonight.”'),
      t('A Delvane bekéri a vendégregisztrációhoz szükséges adatokat. Ellenőrzi, hogy elkészült-e a lakás, és a ház szabályai szerint elküldi az útvonalat és a kulcsátvétel menetét.','Delvane requests registration details, checks that the loft is ready and sends directions and key collection instructions according to the house rules.'),
      t('Érkezés','Arrival'),t('Adatok beérkeztek|Takarítás kész|Útmutató elküldve','Details received|Cleaning complete|Directions sent')],
    [t('Ott-tartózkodás','During the stay'),t('„Hol találjuk a babaágyat?”','“Where is the cot?”'),
      t('A Delvane a szálláshelyről megadott tudnivalók alapján válaszol, ott, ahol a vendég kérdezett. Ha közben kiderül, hogy csöpög a csap, a Delvane a hibát a lakáshoz rögzíti, és értesíti a karbantartót.','The answer comes from your house guide and reaches the guest in the same conversation. If a tap starts dripping, Delvane logs the issue against the loft and alerts maintenance.'),
      t('Vendégüzenet','Guest message'),t('A hálóban, a nagy szekrény bal felében. Az ágyneműt fölötte találjátok.','In the bedroom, on the left side of the wardrobe. The bedding is on the shelf above.')],
    [t('Távozás','Departure'),t('Vasárnap már a következő vendég érkezik','The loft is vacant again'),
      t('Kijelentkezéskor a Delvane a következő érkezéshez igazítja a takarítás határidejét. A foglalásból előkészíti a számlázáshoz és az adatszolgáltatáshoz szükséges adatokat. A takarítás végeztével frissül a lakás állapota.','At checkout, Delvane schedules cleaning around the next arrival and prepares the booking data for invoicing and reporting. Once cleaning is complete, the loft’s status updates.'),
      t('Vendégváltás','Turnover'),t('10:15  Kijelentkezés|13:40  Takarítás kész|15:00  Következő érkezés','10:15  Checkout|13:40  Cleaning complete|15:00  Next arrival')]
  ];
  const comparison=[
    [t('Késik a vonat','Delayed train'),t('Megkeresed a foglalást, egyeztetsz a vendéggel, majd elküldöd a megfelelő bejárat leírását.','You look up the booking, agree on a new time and explain which entrance to use.'),t('Az Autopilot frissíti az érkezési időt, és elküldi az esti bejutáshoz szükséges útmutatót.','Autopilot updates the arrival time and sends the instructions for late entry.')],
    [t('Új foglalás','New booking'),t('A visszaigazolás után végignézed a naptárakat, és szólsz a takarítónak, hogy vasárnap vendégváltás lesz.','You check your calendars after confirmation and tell the cleaner about Sunday’s turnover.'),t('A foglalással együtt frissül a többi naptár is. A takarító a saját beosztásában látja az új időpontot.','The other calendars update when the booking arrives. The cleaner sees the new time on their schedule.')],
    [t('Elromlik a zár','Broken lock'),t('Továbbítod a hibát, felhívod a szerelőt, majd megkérdezed, mehetnek-e már a vendégek.','You relay the issue, call a locksmith and check when guests can enter.'),t('A hibajegy a karbantartóhoz kerül. Az Autopilot a javítás visszaigazolásáig nyitva tartja a feladatot.','Maintenance gets a ticket. Autopilot keeps the task open until the repair is confirmed.')]
  ];
  const fields=[
    ['properties',t('Szálláshelyek','Properties'),1,1,1000,t('db','sites')],
    ['bookings',t('Havi foglalás szálláshelyenként','Bookings per property per month'),18,0,10000,t('db','stays')],
    ['messages',t('Levelezés foglalásonként','Messages per booking'),15,0,1440,t('perc','min')],
    ['admin',t('Adminisztráció foglalásonként','Admin per booking'),10,0,1440,t('perc','min')],
    ['coord',t('Heti szervezés szálláshelyenként','Weekly coordination per property'),2,0,168,t('óra','h')],
    ['rate',t('Ennyit ér egy órám','My hourly value'),5000,0,10000000,'Ft'],
    ['outside',t('Havi külső ügyintézés összesen','Outsourced admin per month in total'),0,0,100000000,'Ft']
  ];
  const trust=[
    [t('Foglalási csatornák','Booking channels'),t('A Channex-kapcsolaton keresztül érkeznek a foglalások. Ugyanezen a kapcsolaton jutnak vissza a szabad időpontok, az árak és a tartózkodási feltételek a bekötött csatornákra.','Reservations arrive through the Channex connection. Availability, rates and stay restrictions travel back to the channels you connect.')],
    [t('Házanként külön szabályok','Rules for each property'),t('A parkolás, a bejutás és a házirend a lefoglalt szálláshoz tartozik. A munkatársak a jogosultságuk szerinti feladatokat látják, az Autopilot lépései pedig visszakereshetők az előzményekben.','Parking, access and house rules follow the booked property. Staff see work according to their permissions. Autopilot actions appear in the activity history.')],
    [t('Bevezetés és tesztelés','Rollout and testing'),t('Az önálló üzemeltetés az Autopilot célja. A bekapcsolható üzenetküldési és számlázási kapcsolatokat szálláshelyenként egyeztetjük. Az NTAK- és VIZA-adattovábbítás tesztelés alatt áll.','Autonomous operations are the goal of Autopilot. We confirm messaging and invoicing availability for each property. NTAK and VIZA submissions are in testing.')]
  ];
  const faq=[
    [t('Mire van szükség az induláshoz?','What do I need to get started?'),t('Először átbeszéljük, melyik szobát hol hirdeted, hogyan jutnak be a vendégek, és ki végzi a takarítást. Ezek alapján állítjuk össze a ház útmutatóját és az önállóan elvégezhető feladatokat.','We map your listings, guest access and cleaning arrangements. Together we turn these into your property guide and the tasks Autopilot can run.')],
    [t('Minden üzenetet jóvá kell hagynom?','Do I have to approve each reply?'),t('Az önálló módra beállított ügyekben az Autopilot a ház útmutatója alapján közvetlenül válaszol a vendégnek. A beszélgetést utólag is elolvashatod.','For topics set to run autonomously, Autopilot answers directly using your property guide. You can read the thread afterwards.')],
    [t('Megtarthatom a mostani foglalási oldalaimat?','Can I keep my existing listings?'),t('Az egyeztetésen csatornánként ellenőrizzük a Channexen keresztül elérhető funkciókat. Külön megnézzük a naptárat, az árakat és az üzenetküldést.','We check what each channel supports via Channex, including calendars, rates and messaging separately.')],
    [t('Honnan tudom, mit intézett el a Delvane?','How can I see what Delvane handled?'),t('A Delvane Business előzményeiben időrendben látod az eseményeket. Egy érkezésnél például megnézheted, mikor készült el a lakás, és mikor ment ki az útmutató.','Delvane Business shows events in order. For an arrival, check when the unit was ready and when directions went out.')],
    [t('Több címen is fogadok vendégeket. Mi változik?','What if I manage several addresses?'),t('Minden szálláshelyhez külön tudnivalók, naptárak és jogosultságok tartoznak. Az alkalmazásban szálláshelyet válthatsz, így egyetlen ház napját is áttekintheted.','Each property has its own instructions, calendars and permissions. Switch properties to review an individual day.')],
    [t('Ki férhet hozzá a vendégadatokhoz?','Who has access to guest data?'),t('A munkatársak hozzáférését szerepkör és szálláshely szerint lehet megadni. A nyilvános bemutató kizárólag kitalált vendégekkel dolgozik, a saját foglalásaidat nem tölti be.','Staff access is scoped by role and property. The public demo runs on fictional guests and never loads your bookings.')],
    [t('Ki takarít és ki végzi a javítást?','Who cleans and makes repairs?'),t('A munkát a takarító és a karbantartó végzi. A Delvane feladata az időzítés, a teendők továbbítása és annak nyomon követése, hogy elkészültek-e.','Your cleaner and maintenance staff do the physical work. Delvane schedules the tasks, routes them and tracks completion.')]
  ];
  return `<main id="main">
    <section id="top" class="opening">
      <div class="opening-copy">
        <h1>${t('A szállás a tiéd.<br>A többit <br>intézzük.','Your property.<br>Our day-to-day <br>responsibility.')}</h1>
        <p>${t('A Delvane átveszi a szálláshelyed napi üzemeltetését. A foglalástól a vendégváltásig önállóan intézi a teendőket, akkor is, ha egész nap rá sem nézel a telefonodra.','Delvane runs your property day to day, from the first booking to the next turnover. Put your phone away for the day and let Autopilot handle the routine.')}</p>
        <div class="entry-actions">${link('liquid',t('Kipróbálom élőben','Try the live demo'),'live')}${link('reveal',t('Hogyan működik?','How it works'),'features')}</div>
      </div>
      <figure class="portal">
        <div class="aperture"><img src="assets/fallingwater.jpg" width="738" height="1024" fetchpriority="high" alt="${t('A Fallingwater teraszai a vízesés fölött','Fallingwater terraces above the waterfall')}"></div>
        <figcaption class="glass-log">${mark}<div><b>${t('A vendég megkapta a bejutási útmutatót.','Entry instructions sent to the guest.')}</b><small>Autopilot  /  21:48</small></div></figcaption>
        <a class="credit" href="https://www.loc.gov/pictures/resource/hhh.pa1690.color.570317c/">Fallingwater / HABS, Library of Congress</a>
      </figure>
    </section>
    <section id="burden" class="spread interruptions">
      <div><h2>${t('Mikor volt utoljára szabad a péntek estéd?','When did you last have Friday night off?')}</h2>
      <p>${t('Épp leülnél vacsorázni. Az egyik vendég nem találja a kaput, a másik már a holnapi érkezésről kérdez. Közben befut egy foglalás arra a hétvégére, amikor a takarítód szabadságon lesz.','Dinner’s ready. One guest can’t find the gate. Another wants an early check-in tomorrow. Then a booking lands for the weekend your cleaner is away.')}</p></div>
      <div class="paperwork">${illustration('booking',t)}
      ${[['19:04',t('„A templomnál állunk. Merre tovább?”','“We’re at the church. Which way now?”')],['19:06',t('„Lehetne holnap déltől jönni?”','“Could we come at noon tomorrow?”')],['19:09',t('Új foglalás, két éjszaka','New booking for two nights')]].map(([time,msg])=>`<div><time>${time}</time>${msg}</div>`).join('')}</div>
    </section>
    <section class="policy" id="autopilot">
      ${mark}<h2>${t('Eddig minden szál nálad futott össze. Mostantól a Delvane-nél.','You used to connect all the dots. Now Delvane does.')}</h2>
      <p>${t('Te határozod meg a ház szabályait. Az Autopilot ezek alapján dönt a napi ügyekben. Korábbi érkezést például csak akkor igazol vissza, ha a lakást addigra kitakarították, és a vendég be is tud jutni.','You set the house rules. Autopilot uses them to make daily decisions. It confirms an early arrival only once the unit is clean and the guest can get in.')}</p>
    </section>
    <section id="features" class="spread journey">
      <h2>${t('Egy foglalásból egy egész hétvége.','One booking sets a weekend in motion.')}</h2>
      <div class="journey-rows">${journey.map(([phase,title,body,label,example],i)=>`<article>
        <div><small>${phase}</small><h3>${title}</h3><p>${body}</p></div>
        <figure><figcaption>${label}</figcaption><div class="sample sample-${i}">${i===0?example:example.split('|').map(v=>`<span>${v}</span>`).join('')}</div></figure>
      </article>`).join('')}</div>
    </section>
    <section id="compare" class="spread compare"><h2>${t('Ki intézi, ha változik a terv?','Who handles a change of plans?')}</h2>
      <div class="switcher" role="group" aria-label="${t('Helyzet','Situation')}"><i></i>${comparison.map(([title],i)=>button('heron',title,`data-choice="${i}" aria-pressed="${!i}"`)).join('')}</div>
      <div class="paths">${[t('Ha te intézed','Managing it yourself'),t('Ha a Delvane-re bízod','With Delvane')].map((title,i)=>`<article><h3>${title}</h3>${comparison.map((row,j)=>`<p ${j?'hidden':''}>${row[i+1]}</p>`).join('')}</article>`).join('')}</div>
    </section>
    <section id="roi" class="spread calculator"><h2>${t('Mennyit érne, ha ezt az időt visszakapnád?','What would your time back be worth?')}</h2>
      <p>${t('Indulj a példaértékekből, vagy írd be a saját számaidat. Csak a saját munkáddal és a másnak kifizetett ügyintézéssel számolj. A takarítás és a javítás díját hagyd ki.','Adjust these example figures to match your business. Include your own time and separate admin fees only. Exclude cleaning and repair bills.')}</p>
      <div class="roi-grid"><div class="inputs">${fields.map(([id,label,value,min,max,unit])=>`<label>${label}<span><input id="calc-${id}" type="number" inputmode="${id==='coord'?'decimal':'numeric'}" step="${id==='coord'?'any':'1'}" min="${min}" max="${max}" value="${value}" required>${unit}</span></label>`).join('')}
      <label class="share"><span>${t('A munka mekkora részét adnád át?','Share of work you could hand over')} <output for="share">100%</output></span><input id="share" type="range" min="0" max="100" step="5" value="100"></label>
      <p class="calc-error" role="alert"></p></div>
      <div class="results" aria-live="polite">
        <span>${t('Visszanyerhető idő évente','Potential hours back per year')}</span>
        <div class="year-total"><b data-result="saved"></b> ${t('óra','h')}</div>
        <p class="chart-label">${t('Éves munkaidő feladatonként','Annual hours by task')}</p><div class="time-chart" aria-hidden="true"></div>
        <div class="time-key">${[t('Üzenetek','Messages'),t('Adminisztráció','Admin'),t('Szervezés','Coordination')].map((v,i)=>`<span>${v} <b data-result="part${i}"></b> h</span>`).join('')}</div>
        <dl>${[['month',t('Munka havonta','Work per month'),'h'],['year',t('Munka évente','Work per year'),'h'],['days',t('Évente visszanyerhető munkanap','Workdays back per year'),''],['time',t('Saját munka éves értéke','Value of your time per year'),'Ft'],['external',t('Kiváltható külső díj évente','Potential external fees avoided per year'),'Ft'],['total',t('Jelenlegi teljes éves költség','Current total annual cost'),'Ft']].map(([key,title,unit])=>`<div><dt>${title}</dt><dd><b data-result="${key}"></b> ${unit}</dd></div>`).join('')}</dl>
      </div></div>
      <details><summary>${t('Hogyan számolunk?','Show the calculation')}</summary><p>${t('Éves óraszám = szálláshelyek száma × (12 × havi foglalások × foglalásonkénti összes perc / 60 + 52 × heti szervezési órák). A havi átlag ennek a tizenketted része. Az éves költséghez a saját óráid értékét és a külső ügyintézés 12 havi díját adjuk össze. A megadott átadási arányt az időre és a külső díjra külön alkalmazzuk. Egy munkanap 8 óra. A becslés a Delvane díját nem tartalmazza, a ténylegesen átadható feladatok körét egyeztetjük.','Annual hours = properties × (12 × monthly bookings × total minutes per booking / 60 + 52 × weekly coordination hours). Divide by 12 for the monthly average. Annual cost is your hours times your rate plus 12 monthly external fees. We apply your chosen share separately to hours and external fees. One workday is 8 hours. Estimates exclude Delvane fees. We confirm which tasks can be handed over with you.')}</p></details>
    </section>
    ${tour({t,mark,ctl})}
    <section id="connections" class="spread connections"><h2>${t('Honnan tudja a Delvane, mi a következő lépés?','How does Delvane know what comes next?')}</h2>
      <dl>${trust.map(([title,copy])=>`<div><dt>${title}</dt><dd>${copy}</dd></div>`).join('')}</dl></section>
    <section id="experience" class="spread experience"><div><h2>${t('Most te vagy a vendég.','Take the guest’s side.')}</h2>
      <p>${t('Foglald le a tetőtéri lakást, majd jelezd, hogy késik a vonatod. Nézd meg, mit válaszol a Delvane, és mi változik közben a szálláshelyen. A bemutatóhoz nem kell regisztrálnod.','Tell the host your train is late. See Delvane’s response and watch the property prepare. No account needed.')}</p>${link('antimetal',t('Kipróbálom élőben','Try the live demo'),'live')}</div>
      <div class="pair" aria-hidden="true">${['inbox','history'].map(name=>`<img loading="lazy" width="390" height="844" alt="" src="assets/app-screens/${name}-${en?'en':'hu'}.webp">`).join('')}</div></section>
    <section id="pricing" class="spread pricing"><div><h2>${offer?.title||t('Mennyibe kerülne a te szálláshelyeden?','What would it cost at your property?')}</h2>
      <p>${offer?.body||t('Írd meg, hány szobát vagy apartmant adsz ki, és hol fogadod a foglalásokat. Egyeztetjük, mit vehet át a Delvane, milyen kapcsolatokra lesz szükség, és mennyibe kerül a szolgáltatás.','Tell us how many rooms or apartments you rent and where you list them. We’ll confirm what Delvane can take on, the connections needed and the price.')}</p>
      <a href="mailto:hello@delvane.app">hello@delvane.app</a></div>
      <form id="demo-form" action="/api/demo-request" method="post"><h3 id="contact">${t('Személyre szabott ajánlat','Request a quote')}</h3>
      <div class="counts">${[['units',t('Szobák vagy apartmanok','Rooms or units'),50],['team',t('Hányan dolgoztok?','People on your team'),20]].map(([id,title,max])=>`<label>${title}<select name="${id}">${Array.from({length:max},(_,i)=>`<option value="${i+1}">${i+1}${i===max-1?'+':''}</option>`).join('')}</select></label>`).join('')}</div>
      <label>${t('Neved','Name')}<input name="name" autocomplete="name" maxlength="100" required pattern=".*[^ ].*"></label>
      <label>${t('E-mail-címed','Email')}<input type="email" name="email" autocomplete="email" maxlength="254" required></label>
      <label>${t('Hol hirdetsz? (Nem kötelező)','Where do you list? (Optional)')}<textarea name="notes" rows="2" maxlength="1350"></textarea></label>
      <input class="trap" name="website" tabindex="-1" autocomplete="off" aria-hidden="true"><input type="hidden" name="language" value="${en?'en':'hu'}">
      ${ctl('liquid',t('Ajánlatot kérek','Request a quote'),'type="submit"','button')}<p role="status" id="form-status"></p>
      <a href="#privacy">${t('Adatkezelés','Privacy')}</a></form></section>
    <section id="faq" class="spread questions"><h2>${t('Gyakori kérdések','Common questions')}</h2><div>
      ${faq.map(([title,copy])=>`<details><summary>${title}</summary><p>${copy}</p></details>`).join('')}
      <details id="privacy"><summary>${t('Hogyan használjuk az itt megadott adatokat?','How is information on this site used?')}</summary>
      <p>${t('A kalkulátor a böngésződben számol. A bemutató a lap újratöltésekor alaphelyzetbe áll. A nyelvválasztást a böngésződ megjegyzi. Az ajánlatkéréskor megadott adatokat a Resend levelezőszolgáltatáson keresztül kapjuk meg, hogy válaszolhassunk. Vendégadatot ne adj meg. Ha kérdésed van, vagy az adataid törlését kéred, írj a hello@delvane.app címre.','The calculator runs in your browser. Reloading resets the demo. Your browser remembers your language choice. Quote requests reach us via Resend so we can respond. Please omit guest information. For questions or deletion requests, email hello@delvane.app.')}</p></details>
    </div></section></main>`;
};
