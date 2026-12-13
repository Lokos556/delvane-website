'use strict';
module.exports = t => {
  const title=t('Adatkezelési tájékoztató','Privacy notice');
  const contact='<a data-resource href="mailto:hello@delvane.app">hello@delvane.app</a>';
  const items=[
    [t('Ki kezeli az adataidat?', 'Who controls your data?'),
      t('A delvane.app weboldal adatkezelője Dr Murányi István Norbert. Ha kérdésed vagy kérésed van az adataiddal kapcsolatban, ezen a címen érhetsz el minket.',
        'Dr Murányi István Norbert is the data controller for delvane.app. For privacy questions or requests, contact us by email.'),contact],
    [t('Amikor ajánlatot kérsz','When you request a quote'),
      t('Az űrlap elküldésekor megkapjuk a neved, az e-mail-címed, a választott nyelvet és a négy válaszodat. Ezekből tudjuk, milyen szálláshelyet üzemeltetsz, hány egységet adsz ki, honnan érkezik a legtöbb foglalásod és hányan dolgoztok együtt.',
        'Submitting the form sends us your name, email address, language and four answers. These describe your property type, number of rentable units, main booking channel and team size.'),
      t('Ezeket az adatokat a megkeresésed megválaszolására és az ajánlat összeállítására használjuk. Az űrlap kitöltése önkéntes. A küldéshez minden válaszra és az elérhetőségedre szükség van. Vendégadatot vagy okmányt ne küldj. Az ajánlatkéréssel nem iratkozol fel hírlevélre.',
        'We use this information to respond and prepare your quote. The form is optional. We need all four answers and your contact details to process it. Please leave out guest data and identity documents. Asking for a quote does not subscribe you to marketing.'),
      t('Ha a saját nevedben kérsz ajánlatot, a jogalap a szerződéskötést megelőző, kérésedre tett lépésekhez szükséges adatkezelés (GDPR 6. cikk (1) b)). Ha egy vállalkozás képviseletében írsz, a jogalap az üzleti megkeresések megválaszolásához fűződő jogos érdekünk (GDPR 6. cikk (1) f)).',
        'For a quote on your own behalf, we process the data needed to take steps at your request before a contract (GDPR Article 6(1)(b)). If you represent a business, we rely on our legitimate interest in responding to business enquiries (Article 6(1)(f)).')],
    [t('Meddig őrizzük meg a leveleket?', 'How long do we keep enquiries?'),
      t('Ha nem kötünk szerződést, az utolsó levélváltástól számított 90 nap után töröljük az érdeklődéshez tartozó levelezést. Ha nem érkezik válasz, a 90 napot az utolsó üzenet dátumától számítjuk.',
        'If you do not become a customer, our policy is to delete the enquiry correspondence 90 days after the last exchange. If no one replies, we count from the last message.'),
      t('Szerződéskötés esetén a teljesítéshez szükséges adatokat külön kezeljük. Ha jogszabály vagy konkrét jogi igény miatt tovább kell őriznünk egy iratot, csak az ehhez szükséges adatokat tartjuk meg a kötelezettség vagy az igény fennállásáig.',
        'If you become a customer, records needed to perform the contract are handled separately. Where a legal duty or a specific legal claim requires longer retention, we keep only the necessary records for as long as that duty or claim requires.')],
    [t('Mi marad a böngésződben?', 'What stays in your browser?'),
      t('Az időkalkulátor helyben számol. A bemutató mintaadatokkal működik, és újratöltéskor alaphelyzetbe áll. A nyelvválasztásodat a böngésző helyi tárhelyén mentjük, hogy visszatéréskor is a választott nyelven olvashasd az oldalt. Ezt bármikor felülírhatod a nyelvváltóval, vagy törölheted a webhelyadatok között.',
        'The time calculator runs in your browser. The demo uses sample records and resets on reload. Your language choice stays in local storage so the site can remember it on your next visit. Switch languages to replace it or clear site data to remove it.')],
    [t('Kik segítenek az oldal működtetésében?', 'Who provides the services?'),
      t('A Cloudflare szolgálja ki és védi a weboldalt. Ehhez kezeli az IP-címedet és a kérés technikai adatait, például az időpontot és a kért útvonalat. A forgalom korlátozása és a visszaélések megelőzése az oldal biztonságához fűződő jogos érdekünk (GDPR 6. cikk (1) f)). A biztonsági naplók megőrzését a szolgáltatás beállításai és az esetleges incidens kivizsgálásához szükséges idő határozzák meg.',
        'Cloudflare delivers and protects this website. It processes your IP address and technical request information such as the time and requested path. We limit traffic to prevent abuse based on our legitimate interest in site security (GDPR Article 6(1)(f)). Security log retention depends on service settings and the time needed to investigate any incident.'),
      t('A Resend e-mailben továbbítja nekünk az űrlap tartalmát. A weboldal nem tart fenn külön adatbázist az ajánlatkérésekről. A Resend az üzenetek tartalmát és a kézbesítési naplókat az Egyesült Államokban tárolja. A szolgáltatói naplókra a szolgáltatók saját megőrzési szabályai vonatkoznak.',
        'Resend delivers the form to us by email. The website keeps no separate enquiry database. Resend stores message content and delivery logs in the United States. Service providers apply their own retention schedules to their logs.'),
      t('Az Európai Gazdasági Térségen kívüli adattovábbításnál a szolgáltatók az alkalmazandó EU–USA adatvédelmi keretre vagy az Európai Bizottság által elfogadott általános szerződési feltételekre támaszkodnak. A garanciákról az alábbi oldalakon olvashatsz, másolatot e-mailben is kérhetsz tőlünk.',
        'For transfers outside the European Economic Area, the providers rely on the EU–US Data Privacy Framework where applicable or European Commission standard contractual clauses. Details are available below. You may also contact us for a copy of the safeguards.'),
      '<a data-resource href="https://www.cloudflare.com/trust-hub/gdpr/">Cloudflare</a><a data-resource href="https://resend.com/security/gdpr">Resend</a>'],
    [t('Milyen jogaid vannak?', 'Your rights'),
      t('Megkérdezheted, milyen adatokat kezelünk rólad, másolatot kérhetsz, és kérheted a pontatlan adatok javítását. A GDPR feltételei szerint kérheted az adatok törlését, kezelésük korlátozását vagy az adatok hordozható formátumú átadását is. Saját helyzetedre hivatkozva tiltakozhatsz a jogos érdeken alapuló adatkezelés ellen.',
        'You can ask what information we have about you, obtain a copy and correct inaccurate data. Where the GDPR conditions apply, you can ask for deletion, restriction or a portable copy of your data. You may object to processing based on legitimate interests for reasons relating to your situation.'),
      t('Írj nekünk az alábbi címre. Kérésedre főszabály szerint egy hónapon belül válaszolunk. Az ajánlatkérésről nem hozunk kizárólag automatizált, joghatással vagy hasonlóan jelentős hatással járó döntést.',
        'Email us below. We normally respond within one month. We do not make solely automated decisions about your enquiry that have legal or similarly significant effects.'),contact],
    [t('Hová fordulhatsz panasszal?', 'How to make a complaint'),
      t('Panaszt tehetsz a Nemzeti Adatvédelmi és Információszabadság Hatóságnál (NAIH), vagy a lakóhelyed, munkahelyed vagy a feltételezett jogsértés helye szerint illetékes adatvédelmi hatóságnál. Bírósághoz is fordulhatsz.',
        'You can complain to Hungary’s National Authority for Data Protection and Freedom of Information (NAIH) or the supervisory authority where you live, work or believe the infringement occurred. You may also seek a judicial remedy.'),
      '<a data-resource href="https://www.naih.hu/ugyfelszolgalat-kapcsolat">'+t('A NAIH elérhetőségei','Contact NAIH')+'</a>']
  ];
  const desc=t('Így kezeljük a delvane.app látogatásakor és az ajánlatkéréskor megadott adatokat. Itt találod az adatkezelő elérhetőségét és a törlés feltételeit.',
    'Learn what happens to your data on delvane.app, how long we keep quote enquiries and how to contact us to exercise your privacy rights.');
  return {title:title+' – Delvane',desc,render:()=>`<main class="reader privacy-page" id="main"><article>
    <div class="policy-intro"><h1>${title}</h1>
    <p>${t('Ez a tájékoztató a delvane.app weboldalra és az itt elküldött ajánlatkérésekre vonatkozik. A szálláshelyek vendégadatainak kezeléséről az adott szállásadó ad tájékoztatást.','This notice covers delvane.app and quote enquiries made here. For information about a particular stay and how guest data is handled, contact the accommodation provider.')}</p>
    <time datetime="2026-12-13">${t('Frissítve 2026. december 13-án','Updated 13 December 2026')}</time></div>
    ${items.map(([heading,...parts])=>'<section class="read-section"><h2>'+heading+'</h2><div>'+parts.map(p=>p.startsWith('<a ')?p:'<p>'+p+'</p>').join('')+'</div></section>').join('')}
  </article></main>`};
};
