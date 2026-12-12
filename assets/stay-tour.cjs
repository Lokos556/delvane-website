'use strict';
const journalIllustration=require('./journal-illustrations.cjs');
module.exports = function stayTour({t,mark,ctl}){
  const chip=s=>`<strong class="readout" data-detail>${s}</strong>`;
  const line=(a,b)=>`<div class="log-row"><span>${a}</span><b>${b}</b></div>`;
  const small=t('Mintaadatok','Sample data');
  const scenes=[
    {id:'checklist',time:'08:00',role:'Autopilot',head:t('Mi várható [ma?]','What’s [on today?]'),
      body:t('Két érkezés, egy távozás. Az Autopilot már időzítette a takarítást.','Two arrivals, one departure. Autopilot has already scheduled the clean.'),
      note:t('Mai terv','Today'),title:t('Mai áttekintés','Today'),panel:'today',foot:t('Takarítás','Cleaning'),value:'11:00'},
    {id:'booking',time:'09:16',role:'Delvane',head:t('Péntektől [két éj]','[Two nights] from Friday'),
      body:t('A vendég két éjszakát foglalt. A többi oldalon már csak vasárnaptól szabad a szoba.','The guest booked two nights. Other channels now show the room as available from Sunday.'),
      note:t('Péntek','Friday'),title:t('Foglalási naptár','Calendar'),panel:'calendar',foot:t('Naptárak','Calendars'),value:t('Frissítve','Updated')},
    {id:'reply',time:'11:24',role:'Delvane',head:t('„Jöhetünk [kettőre?]”','“Can we come [at two?]”'),
      body:t('A Delvane látja, hogy még takarítanak. A vendégnek is szól, amint elkészültek.','Delvane sees the clean in progress and will let the guest know when it’s done.'),
      note:t('Elküldve','Sent'),title:t('Üzenetek','Inbox'),panel:'reply',foot:t('Válasz','Reply'),value:'11:24'},
    {id:'ready',time:'13:40',role:t('Érkezés','Arrival'),head:t('Már [jöhetnek.]','[Ready] for guests'),
      body:t('Anna végzett a takarítással. A vendégek megkapták a bejutási útmutatót.','Anna has finished cleaning. The guests have their entry instructions.'),
      note:t('Elkészült','Ready'),title:t('Szobák állapota','Room status'),panel:'ready',foot:t('Korai érkezés','Early arrival'),value:'14:00'},
    {id:'handover',time:'17:00',role:'Autopilot',head:t('Mi történt [azóta?]','What happened [next?]'),
      body:t('Ha kíváncsi vagy a részletekre, az előzményekben percre pontosan visszanézheted őket.','Open the history whenever you want a minute-by-minute account.'),
      note:t('Lezárva','Complete'),title:t('Előzmények','History'),panel:'history',foot:t('Jóváhagyásra vár','Awaiting approval'),value:'0'}
  ];
  const ready=t('Átadható','Ready');
  const panels={
    today:line(t('Érkezések','Arrivals'),'2')+line(t('Távozások','Departures'),'1')+chip(t('Takarítás ütemezve','Cleaning scheduled')),
    calendar:`<div class="calendar-days"><i></i>${['F','S','S','M','T'].map((v,i)=>`<b>${t(['P','Szo','V','H','K'][i],v)}</b>`).join('')}</div>${['02','03','04','05'].map((v,i)=>`<div class="calendar-row"><label>${v}</label><div><i style="--start:${[0,53,0,2][i]}%;--span:${[36,46,40,40][i]}%" ${i===2?'data-detail':''}>${i===2?t('2 éj','2 nights'):''}</i></div></div>`).join('')}`,
    reply:`<div class="message-slip sent"><small>Delvane / 11:24</small>${chip(t('Még takarítunk. Szólunk, amint jöhettek!','We’re still cleaning. We’ll let you know when it’s ready!'))}</div>`,
    ready:`<div class="ready-rows"><div><b>04</b>${chip(ready)}</div><div><b>05</b><span>${t('Takarítás','Cleaning')}</span></div><div><b>06</b><span>${ready}</span></div></div>`,
    history:line('13:40',t('Takarítás kész','Cleaned'))+line('13:41',t('Útmutató elküldve','Directions sent'))+chip(t('14:02  Vendégek megérkeztek','14:02  Guests arrived'))
  };
  const chapters=[t('Ma','Today'),t('Naptár','Calendar'),t('Üzenetek','Inbox'),t('Érkezés','Arrival'),t('Előzmények','History')];
  const menuIndices=scenes.map((_,i)=>i),txt=s=>s.replace(/\[([^\]]+)\]/g,'<mark>$1</mark>');
  const jottings=[t('2 érkezés','2 arrivals'),t('P + Szo','Fri + Sat'),'14:00?',t('Kulcs a helyén','Key ready'),'17:00'];

  const events=scenes.map((s,i)=>`<article class="passage layout-${['hero','right','left','right','wide'][i]} phase-${i}" id="stay-${s.id}" data-stop="${i}">
    <div class="chapter-title"><div class="chapter-log"><time>${s.time}</time><span>${s.role}</span></div><h2>${txt(s.head)}</h2></div>
    <div class="chapter-copy"><p>${s.body}</p><span class="screen-reading">${small}. ${s.title}. ${s.foot}: ${s.value}.</span></div>
    <div class="margin-note" aria-hidden="true">${journalIllustration(s.id,t)}<span class="ink-caption">${s.note}</span></div><div class="desk-jot" aria-hidden="true">${jottings[i]}</div>${i===0?`<div class="reading-cue" aria-hidden="true"><i></i>${t('Így telik a nap','Scroll through the day')}</div>`:''}
  </article>`).join('');
  const screens=scenes.map(s=>`<div class="app-sheet"><div class="app-view-title"><small>${s.role}</small><strong>${s.title}</strong></div><div class="app-view-content">${panels[s.panel]}</div><div class="app-receipt"><span>${s.foot}</span><b>${s.value}</b></div></div>`).join('');
  const shortcuts=menuIndices.map((n,g)=>ctl('heron',`<time>${scenes[n].time}</time> ${chapters[g]}`,`href="#stay-${scenes[n].id}" data-group="${g}"`)).join('');
  return `<section id="tour" class="stay-tour" aria-label="${t('Így dolgozik a Delvane','A day with Delvane')}"><div class="tour-stage">
    <div class="tour-device" aria-hidden="true"><i class="side-keys"></i><i class="power-key"></i><div class="metal-lid"><div class="display-glass"><i class="camera-island"></i><div class="app-shell"><div class="app-bar"><span>${mark} Delvane</span><small>${small}</small></div><div class="app-workspace"><div class="app-sidebar"><b>${t('Udvarház','Courtyard House')}</b>${chapters.map((c,i)=>`<span data-nav="${i}">${c}</span>`).join('')}</div><div class="app-viewport"><div class="app-film">${screens}</div></div></div></div><i class="home-indicator"></i></div></div><div class="keyboard-deck"><i class="speaker left"></i><div class="keybed">${Array.from({length:4},()=>'<i></i>').join('')}</div><i class="speaker right"></i><i class="trackpad"></i></div><div class="front-lip"></div></div>
    <svg class="ink-leader" focusable="false" aria-hidden="true"><path class="ink-stroke" pathLength="1"/><path class="ink-head"/></svg>
    <nav class="tour-index" aria-label="${t('Ugrás a nap egy részéhez','Jump to a part of the day')}">${ctl('heron',`<span class="chapter-sign" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><span class="chapter-label">${chapters[0]}</span>`,'type="button" aria-expanded="false" aria-label="'+t('Ugrás a nap eseményeihez','Jump to a chapter')+'" aria-controls="journal-links" id="journal-toggle"','button')}<div id="journal-links" hidden>${shortcuts}</div></nav><div class="journal-meter" aria-hidden="true"><i></i></div></div><div class="tour-chapters">${events}</div></section>`;
};
