'use strict';
module.exports=function demoVisit({t,en,ctl,button,sectionHead,title}){
  const scenarios=[
    ['calendar',t('Szobát foglalok','Book a room'),t('Két éj a kerti apartmanban','Two nights in the garden apartment'),t('Péntek és szombat már foglalt ezen az oldalon is. A vasárnap továbbra is kiadó.','Friday and Saturday are closed on the other calendar too. Sunday stays available.'),t('A naptárak összehangolása','Calendar sync')],
    ['letter',t('Üzenetet írok','Send a message'),t('„A kapu előtt parkolhatunk?”','“Can we park by the gate?”'),t('„Igen! A kaputól balra van a vendégparkoló, ott megállhattok.” A Delvane a ház útmutatója alapján válaszolt.','“Yes! The guest spaces are on the left of the gate.” Delvane used the property’s parking guide.'),t('Automatikus vendégüzenetek','Automatic guest replies')],
    ['key',t('Később érkezem','Arrive late'),t('Megváltozott az érkezés ideje','Arrival time changed'),t('A vendég a telefonján megkapta a címet és a kulcsszéfhez vezető útmutatót. Éjfélkor is be tud jutni.','The guest has the address and key-box instructions on their phone. They can get in at midnight.'),t('Önálló bejelentkezés','Self check-in')]
  ];
  const symbol={
    calendar:'<rect x="5" y="7" width="32" height="28" rx="3"/><path d="M5 16h32M13 4v7m15-7v7m-16 12h5m5 0h5m-15 6h5"/>',
    letter:'<rect x="4" y="9" width="34" height="25" rx="3"/><path d="m6 12 15 11 15-11"/>',
    key:'<circle cx="13" cy="16" r="8"/><path d="m19 22 13 13 5-5-4-4-3 2-3-3 2-3-4-4"/>'
  };
  const icon=id=>`<svg aria-hidden="true" viewBox="0 0 42 42" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">${symbol[id]}</svg>`;
  const choices=scenarios.map(([id,label,, ,topic])=>`<label class="dispatch-choice"><input type="radio" name="scenario" value="${id}" data-topic="${topic}"><span>${icon(id)}<b>${label}</b></span></label>`).join('');
  const games=[
    ['calendar',t('Melyik estétől foglalnál két éjszakára?','Which evening starts your two-night stay?'),[t('Péntektől','From Friday'),t('Szombattól','From Saturday')]],
    ['letter',t('Mire kérdeznél rá üzenetben?','What would you like to ask?'),[t('Parkolás','Parking'),t('Wi-Fi-jelszó','Wi-Fi password')]],
    ['key',t('Mikor fut be a vonatod?','When does your train arrive?'),['21:30','00:10']]
  ];
  const rounds=games.map(([id,question,options])=>`<div class="visit-round" data-round="${id}" hidden><p>${question}</p><div class="round-options">${options.map((name,i)=>button('heron',name,`data-play="${i}" aria-pressed="false"`)).join('')}</div></div>`).join('');
  const nights=`<div class="night-ledger" aria-hidden="true"><span>${t('Másik naptár','Other calendar')}</span>${[t('P','F'),t('Szo','S'),t('V','S'),t('H','M')].map(v=>`<i>${v}</i>`).join('')}</div>`;
  const replies=scenarios.map(([id,,title,reply])=>`<div class="dispatch-reply" data-reply="${id}" hidden><div class="dispatch-stamp" aria-hidden="true">${icon(id)}</div><div><strong>${title}</strong><p>${reply}</p>${id==='calendar'?nights:''}</div></div>`).join('');
  const count=(name,text,max)=>`<label>${text}<select required name="${name}"><option value="">${t('Válassz','Choose')}</option>${Array.from({length:max},(_,i)=>`<option value="${i+1}">${i+1}${i+1===max?'+':''}</option>`).join('')}</select></label>`;
  const step=(n,label)=>`<p class="visit-step"><span>0${n} / 03</span>${label}</p>`;
  return `<main id="main" class="interior demo-layout">${sectionHead(title,t('Foglalj két éjszakát, kérdezz rá a parkolásra, vagy jelezd, hogy késik a vonatod. Nézd meg, mi történik a másik oldalon. A végén a saját szállásodra is kérhetsz bemutatót.','Book two nights, ask about parking or tell the property your train is late. See what happens on the other side, then request a walkthrough for your own property.'))}
  <form id="demo-form" action="/api/demo-request" method="post">
    <section data-visit="0">${step(1,t('Próbakör','Practice round'))}<h2 tabindex="-1">${t('Mit próbálnál ki?','What would you like to try?')}</h2>
      <fieldset class="dispatch-choices"><legend class="visually-hidden">${t('Válassz egy eseményt','Choose an event')}</legend>${choices}</fieldset>${rounds}<div class="dispatch-result" role="status">${replies}</div>
      <div class="visit-actions">${button('liquid',t('Jöhet a saját szállásom','Use my property'),'data-next="1" hidden')}${button('reveal',t('Kihagyom a próbát','Skip the example'),'data-skip')}</div></section>
    <section data-visit="1" hidden>${step(2,t('A szállásod','Your property'))}<h2 tabindex="-1">${t('Hány szobával számoljunk?','How many rooms should we use?')}</h2><p>${t('Ha teljes apartmanokat adsz ki, azokat számold. Így a te méretedhez illő példákkal készülhetünk.','Count whole apartments if you rent them as units. We’ll use examples that match your business.')}</p>
      <div class="two-fields">${count('units',t('Külön foglalható szoba vagy apartman','Bookable rooms or apartments'),50)}${count('team',t('Hányan dolgoztok a szálláson?','How many people work there?'),20)}</div>
      <div class="visit-actions">${button('liquid',t('Tovább','Continue'),'data-next="2"')}${button('reveal',t('Vissza','Back'),'data-back="0"')}</div></section>
    <section data-visit="2" hidden>${step(3,t('Meghívó','Invitation'))}<h2 tabindex="-1">${t('Hová küldjük a meghívót?','Where can we reach you?')}</h2>
      <p id="visit-summary"></p><label>${t('Neved','Your name')}<input name="name" autocomplete="name" maxlength="100" required></label><label>${t('E-mail-címed','Email address')}<input name="email" type="email" autocomplete="email" maxlength="254" required></label>
      <label>${t('Van még kérdésed? (Nem kötelező.)','Anything else to cover? (Optional)')}<textarea name="notes" maxlength="1350" rows="2"></textarea></label>
      <div class="visit-actions">${ctl('liquid',t('Kérem a bemutatót','Request my demo'),'type="submit"','button')}${button('reveal',t('Vissza','Back'),'data-back="1"')}</div></section>
    <input class="trap" name="website" tabindex="-1" autocomplete="off" aria-hidden="true"><input type="hidden" name="language" value="${en?'en':'hu'}"><p role="status" tabindex="-1" id="form-status"></p><noscript><p>${t('Bemutatót e-mailben is kérhetsz.','Request your walkthrough by email.')} <a href="mailto:hello@delvane.app">hello@delvane.app</a></p></noscript></form></main>`;
};
