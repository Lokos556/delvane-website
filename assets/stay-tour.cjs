'use strict';
module.exports = function stayTour({t,mark,ctl,link}){
  const room=t('Udvari szoba','Courtyard room'),desk=t('Recepció','Front desk'),floor=t('Emelet','Housekeeping'),owner=t('Tulajdonos','Owner');
  const chip=s=>`<strong class="readout" data-detail>${s}</strong>`;
  const line=(a,b)=>`<div class="log-row"><span>${a}</span><b>${b}</b></div>`;
  const check=s=>`<div class="check-row"><i>✓</i>${s}</div>`;
  const small=t('Mintaadatok','Sample data');
  const scenes=[
    {id:'booking',time:'09:10',role:desk,head:t('Kövesd a [04-es szobát].','Follow [room 04].'),body:t('Egy vendég két éjszakára foglal. Kövesd végig a napját a Delvane szálláshelykezelő appban, a naptártól az esti műszakváltásig.','A guest books two nights. Scroll through a day in Delvane, the property management app, from the first reservation to the evening handover.'),note:t('Két éjszaka','Two nights'),title:t('Foglalási naptár','Booking calendar'),art:'key',panel:'calendar',foot:t('Tartózkodás','Length of stay'),value:t('2 éjszaka','2 nights')},
    {id:'room',time:'09:12',role:desk,head:t('Az udvarra néző [szoba].','Give them the [courtyard].'),body:t('A foglalás egy szobatípusra szól. A recepciós a 04-est rendeli hozzá, így a helyszíni csapat már pontos ajtószámmal dolgozhat.','The booking specifies a room type. Reception assigns the courtyard room so the team has an actual door number to work with.'),note:t('Ez az ajtó','This door'),title:t('Szobakiosztás','Room assignment'),art:'plan',panel:'plan',foot:t('Kiosztva','Assigned'),value:room},
    {id:'checkout',time:'10:45',role:desk,head:t('Egy szoba két [vendég között].','Between [two guests].'),body:t('Az előző vendég leadja a kulcsot. A távozás már látszik a recepción, a szoba viszont még takarításra vár.','The departing guest hands back the key. Reception can record the checkout while the room still shows up on housekeeping’s list.'),note:t('Még takarítani kell','Still to clean'),title:t('Szobaállapot','Room status'),art:'turn',panel:'checkout',foot:t('Utolsó esemény','Last event'),value:'10:45'},
    {id:'message',time:'11:24',role:desk,head:t('„Odaérhetünk [kettőre]?”','“Could we arrive [at two]?”'),body:t('Az üzenet mellett ott a foglalás. A recepciós látja a kért időpontot és a szoba állapotát, mielőtt választ írna.','The message opens beside the reservation. Reception can see the requested time and room status before making a promise.'),note:t('A vendég kérése','Their request'),title:t('Vendégüzenet','Guest inbox'),art:'quote',panel:'chat',foot:t('Ígért időpont','Confirmed time'),value:t('Még nyitott','Pending')},
    {id:'assign',time:'11:26',role:floor,head:t('Anna tudja, [hol kezdjen].','Anna knows [where to start].'),body:t('A takarítás a 04-es szobához kerül, Anna nevével és a 13:45-ös határidővel. A kérésből követhető feladat lett.','The cleaning task now has a room, a person and a 13:45 deadline. Anna can open her list and see what comes first.'),note:t('Anna feladata','Assigned to Anna'),title:t('Munkabeosztás','Work assignment'),art:'roster',panel:'assign',foot:t('Határidő','Due by'),value:'13:45'},
    {id:'fault',time:'12:08',role:floor,head:t('Egy kilincs [közbeszól].','The latch [won’t catch].'),body:t('Az ellenőrzésnél kiderül, hogy akad az erkélyajtó. Anna hibajegyet nyit a szobához. A recepción látják, miért vár még az átadás.','During the room check, Anna finds a loose balcony latch. She opens a maintenance issue against room 04 so reception can see what is holding up the handover.'),note:t('Nyitott hiba','Still open'),title:t('Karbantartás','Maintenance'),art:'fault',panel:'fault',foot:t('Helyszín','Location'),value:t('Erkélyajtó','Balcony door')},
    {id:'repair',time:'12:34',role:t('Karbantartás','Maintenance'),head:t('Az ajtó [újra zár].','The door [locks again].'),body:t('A karbantartó meghúzza a kilincset, kipróbálja, és lezárja a hibajegyet. A következő műszak látja a javítás idejét is.','Maintenance tightens the latch, tests the door and closes the issue. The next shift can see when the repair was checked.'),note:t('Ellenőrizve','Tested here'),title:t('Javítási napló','Repair log'),art:'stamp',panel:'repair',foot:t('Lezárta','Closed by'),value:t('Karbantartás','Maintenance')},
    {id:'checklist',time:'13:10',role:floor,head:t('Már csak [egy tétel].','One last [room check].'),body:t('Friss az ágynemű, kész a fürdő. Anna listáján nyitva marad az utolsó szobaellenőrzés, így a recepció pontosan tudja, mire vár.','The bed is made and the bathroom is ready. Anna leaves the final inspection open, so reception can see exactly what is outstanding.'),note:t('Még egy','One to go'),title:t('Takarítási lista','Cleaning checklist'),art:'list',panel:'checklist',foot:t('Lezárt teendők','Completed tasks'),value:'2 / 3'},
    {id:'ready',time:'13:40',role:owner,head:t('A [04-es] átadható.','[04] is ready.'),body:t('Az utolsó ellenőrzés is elkészül. A tulajdonos egyszerre látja a három szobát. A 05-ösben még dolgoznak, a 04-es vendégét már fogadhatják.','The last check is in. The owner can see all three rooms together. Housekeeping is still in 05, but the team can welcome the guest in 04.'),note:t('Ez már átadható','Ready to hand over'),title:t('Szobák átadása','Room readiness'),art:'rooms',panel:'ready',foot:t('Átadható szobák','Ready rooms'),value:'2 / 3'},
    {id:'reply',time:'13:45',role:desk,head:t('Most már [ígérhetjük].','Now you can [promise].'),body:t('A recepciós visszatér ugyanahhoz a beszélgetéshez. A szoba állapota alapján végre konkrét választ adhat a korábbi kérdésre.','Reception returns to the same conversation. With the room ready, the answer to the guest’s earlier question can finally be specific.'),note:t('Válasz elküldve','Reply sent'),title:t('Válasz a vendégnek','Reply to guest'),art:'letter',panel:'reply',foot:t('Küldés ideje','Sent at'),value:'13:45'},
    {id:'arrive',time:'14:00',role:desk,head:t('A kulcs [gazdát cserél].','Hand over [the key].'),body:t('A vendég megérkezik. A recepciós megnyitja a foglalást, rögzíti az érkezést, és átadja a már előkészített szoba kulcsát.','The guest arrives. Reception opens the reservation, records the check-in and hands over the key to the room the team prepared.'),note:t('Megérkezett','Checked in'),title:t('Mai érkezések','Today’s arrivals'),art:'key',panel:'arrive',foot:t('Érkeztetés','Check-in'),value:'14:00'},
    {id:'handover',time:'17:00',role:owner,head:t('Az esti műszak [képben van].','Leave the next shift [a record].'),body:t('Az esti kolléga ugyanannál a szobánál látja az üzenetet, a javítást és az érkezést. A délután történetét a naplóból is össze tudja rakni.','The evening colleague can find the guest’s reply, the repair and the check-in against the same room. They can pick up the shift without reconstructing the afternoon.'),note:t('Egy helyen','All filed here'),title:t('Műszaknapló','Shift journal'),art:'journal',panel:'handover',foot:t('Szobaszám','Room'),value:'04'}
  ];
  const ready=t('Átadható','Ready'),open=t('Nyitva','Open');
  const panels={
    calendar:`<div class="calendar-days"><i></i>${['F','S','S','M','T'].map((v,i)=>`<b>${t(['P','Szo','V','H','K'][i],v)}</b>`).join('')}</div>${['02','03','04','05'].map((v,i)=>`<div class="calendar-row"><label>${v}</label><div><i style="--start:${[0,53,20,2][i]}%;--span:${[36,46,40,40][i]}%" ${i===2?'data-detail':''}>${i===2?t('2 éj','2 nights'):''}</i></div></div>`).join('')}`,
    plan:`<div class="rooms-plan"><span>02</span><span>03</span><span data-detail>04</span><span>05</span></div>`,
    checkout:line(t('Távozás','Checked out'),'10:45')+`<div class="status-block">${chip(t('Takarításra vár','Needs cleaning'))}</div>`,
    chat:`<div class="message-slip"><small>${t('Vendég','Guest')} / 11:24</small>${chip(t('Odaérhetünk kettőre?','Could we arrive at two?'))}</div>`,
    assign:`<div class="avatar-row"><i>AK</i><div><small>${t('Felelős','Assigned to')}</small>${chip('Anna K.')}</div></div>`+line(t('Szoba','Room'),'04'),
    fault:`<div class="status-block warn">${chip(open)}<b>${t('Laza kilincs','Loose latch')}</b><small>${t('04-es szoba / erkélyajtó','Room 04 / balcony door')}</small></div>`,
    repair:`<div class="repair-log">${line('12:08',t('Bejelentve','Reported'))}${line('12:21',t('Folyamatban','In progress'))}<div class="log-row"><span>12:34</span>${chip(t('Kipróbálva','Tested'))}</div></div>`,
    checklist:check(t('Ágyneműcsere','Fresh linen'))+check(t('Fürdőszoba','Bathroom'))+`<div class="check-row waiting"><i>○</i>${chip(t('Szoba ellenőrzése','Final room check'))}</div>`,
    ready:`<div class="ready-rows"><div><b>04</b>${chip(ready)}</div><div><b>05</b><span>${t('Takarítás','Cleaning')}</span></div><div><b>06</b><span>${ready}</span></div></div>`,
    reply:`<div class="message-slip sent"><small>${desk} / 13:45</small>${chip(t('A szoba készen áll. Várunk kettőre!','Your room is ready. See you at two!'))}</div>`,
    arrive:`<div class="status-block arrival"><span class="room-key">04</span>${chip(t('Megérkezett','Checked in'))}</div>`,
    handover:`<div class="repair-log">${line('12:34',t('Kilincs javítva','Latch repaired'))}${line('13:45',t('Válasz elküldve','Reply sent'))}<div class="log-row"><span>14:00</span>${chip(t('Vendég érkezett','Guest checked in'))}</div></div>`
  };
  const shapes={
    key:'M30 47c-12 4-23-11-15-22 9-13 30-6 29 8l38 16-4 10-8-3 2-5-8-3-3 5-22-10-5 3zm-10-16a4 4 0 1 0 8 1 4 4 0 1 0-8-1',
    plan:'M9 15h72v48H9zm30 0v22m0 8v18m21-48v48M9 40h17m7 0h16m15 0h17M38 44q8 0 8-8',
    turn:'M10 27h57m-9-9 10 9-10 9m19 12H21m9-9-10 9 10 9',
    quote:'M12 13h62q6 0 6 7v30q0 6-7 6H47L31 69V56H16q-5 0-5-6zm12 15h34m-34 9h42',
    roster:'M16 18h58v45H16zm8-6v14m40-14v14m-48 6h58M24 43h18m8 8 4 5 10-12',
    fault:'M12 20h42v41H12zm8 8h25v27H20zm26 16h29q6 0 6-5t-6-5H50m17-17 2-10m8 16 10-5',
    stamp:'M19 35q1-13 15-13h22q14 1 15 13l1 5H17zm11-13-2-11q1-6 8-6h15q7 0 7 6l-3 11M13 45h63v11H13zM19 64l48 1',
    list:'M12 17l4 4 9-10m7 7 46-1M12 35l4 4 9-10m7 7 42-1M12 52h11v11H12zm20 5 48-1',
    rooms:'M6 20h24v39H6zm28 0h24v39H34zm28 0h24v39H62zM10 40l5 5 11-15m40 11 5 5 11-15',
    letter:'M10 20h71v41H10zm2 2 34 23 33-23M12 59l22-22m45 22L57 37',
    journal:'M17 12h54v54H17zm10 0v54m8-39h25m-24 9h21m-21 10h17m-17 9h21'
  };
  const chapters=[t('Foglalás','Booking'),t('Csapat','On site'),t('Javítás','Repair'),t('Érkezés','Arrival')];
  const menuIndices=[0,3,6,9],txt=s=>s.replace(/\[([^\]]+)\]/g,'<mark>$1</mark>');
  function artifact(s){
    const icon='<svg viewBox="0 0 92 76" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path pathLength="1" d="'+shapes[s.art]+'"/></svg>';
    switch(s.id){
      case 'room': return '<div class="margin-plan"><i>02</i><i>03</i><i>04</i><i>05</i></div>';
      case 'message': return '<div class="note-fold"><small>'+t('Vendég','Guest')+' / 11:24</small><b>14:00?</b></div>';
      case 'fault': return '<div class="work-slip"><small>'+t('Hibajegy','Work order')+'</small><b>04</b><em>'+t('NYITVA','OPEN')+'</em></div>';
      case 'repair': return '<div class="press-stamp"><small>'+t('JAVÍTVA','REPAIRED')+'</small><b>12:34</b><i>✓</i></div>';
      case 'ready': return '<div class="room-register"><b>04 <i>✓</i></b><b>05 <i>…</i></b><b>06 <i>✓</i></b></div>';
      case 'arrive': return '<div class="key-fob"><small>'+t('Udvarház','Courtyard')+'</small><b>04</b></div>';
      case 'handover': return '<div class="closing-slip"><small>'+t('Műszaknapló','Shift log')+'</small><b>12:34 ✓</b><b>13:45 ✓</b><b>14:00 ✓</b></div>';
      default:return icon;
    }
  }
  const events=scenes.map((s,i)=>`<article class="passage layout-${['hero','right','left','wide','left','right','wide','left','right','wide','left','right'][i]} phase-${Math.floor(i/3)}" id="stay-${s.id}" data-stop="${i}">
    <div class="chapter-title"><div class="chapter-log"><time>${s.time}</time><span>${s.role}</span></div><${i?'h2':'h1'}>${txt(s.head)}</${i?'h2':'h1'}></div>
    <div class="chapter-copy"><p>${s.body}</p><span class="screen-reading">${small}. ${s.title}. ${s.foot}: ${s.value}.</span>${i===2?link('reveal',t('Az app működése','Explore the app'),'platform'):i===7?link('reveal',t('Napi működés','Explore operations'),'approach'):i===11?link('reveal',t('Tulajdonosoknak','For owners'),'owners'):''}</div>
    <div class="margin-note" aria-hidden="true">${artifact(s)}<span>${s.note}</span></div>${i===0?`<div class="reading-cue" aria-hidden="true"><i></i>${t('Görgess végig a napon','Scroll through the day')}</div>`:''}
  </article>`).join('');
  const screens=scenes.map(s=>`<div class="app-sheet"><div class="app-view-title"><small>${s.role} / 04</small><strong>${s.title}</strong></div><div class="app-view-content">${panels[s.panel]}</div><div class="app-receipt"><span>${s.foot}</span><b>${s.value}</b></div></div>`).join('');
  const shortcuts=menuIndices.map((n,g)=>ctl('heron',`<time>${scenes[n].time}</time> ${chapters[g]}`,`href="#stay-${scenes[n].id}" data-group="${g}"`)).join('');
  return `<main id="main"><section class="stay-tour" aria-label="${t('A 04-es szoba naplója','The room 04 field journal')}"><div class="tour-stage">
    <div class="tour-device" aria-hidden="true"><i class="side-keys"></i><i class="power-key"></i><div class="metal-lid"><div class="display-glass"><i class="camera-island"></i><div class="app-shell"><div class="app-bar"><span>${mark} Delvane</span><small>${small}</small></div><div class="app-workspace"><div class="app-sidebar"><b>${t('Udvarház','Courtyard House')}</b>${chapters.map((c,i)=>`<span data-nav="${i}">${c}</span>`).join('')}</div><div class="app-viewport"><div class="app-film">${screens}</div></div></div></div><i class="home-indicator"></i></div></div><div class="keyboard-deck"><i class="speaker left"></i><div class="keybed">${Array.from({length:4},()=>'<i></i>').join('')}</div><i class="speaker right"></i><i class="trackpad"></i></div><div class="front-lip"></div></div>
    <svg class="ink-leader" focusable="false" aria-hidden="true"><path class="ink-stroke" pathLength="1"/><path class="ink-head"/></svg>
    <nav class="tour-index" aria-label="${t('Ugrás a nap egy részéhez','Jump to a part of the day')}">${ctl('heron',t('Fejezetek','Chapters')+' <span class="index-caret" aria-hidden="true">⌃</span>','type="button" aria-expanded="false" aria-controls="journal-links" id="journal-toggle"','button')}<div id="journal-links" hidden>${shortcuts}</div></nav><div class="journal-meter" aria-hidden="true"><i></i></div></div><div class="tour-chapters">${events}</div></section>
    <section class="tour-end"><h2>${t('Hogyan telik egy nap a te szálláshelyeden?','What does a day at your property look like?')}</h2>${link('liquid',t('Bemutatót kérek','Request a demo'),'demo')}</section></main>`;
};
