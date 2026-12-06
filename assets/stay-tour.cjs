module.exports = function stayTour({t,mark,button,link}){
  const scenes=[
    {time:'09:10',tab:t('Foglalás','Booking'),team:t('Recepció','Reception'),head:t('Megérkezik a foglalás.','A reservation comes in.'),copy:t('A Delvane szálláshelykezelő app naptárában a recepciós látja, melyik szobába érkezik a vendég, és hány éjszakára marad.','In Delvane’s property management app, reception can see which room the guest will take and how many nights they’ll stay.'),destination:'platform',action:t('Az app működése','Explore the app')},
    {time:'11:25',tab:t('Üzenet','Message'),team:t('Vendégkapcsolat','Guest reception'),head:t('A vendég korábban érkezne.','The guest asks to arrive early.'),copy:t('A kérdés mellett ott a foglalás is. A recepciós látja a szobaszámot, mielőtt időpontot ígér.','The reservation sits beside the conversation. Reception can check the room before promising a time.'),destination:'platform',action:t('A recepció nézete','Explore reception')},
    {time:'13:40',tab:t('Takarítás','Cleaning'),team:t('Helyszíni csapat','Housekeeping'),head:t('Elkészül a szoba.','Housekeeping finishes the room.'),copy:t('A takarító a saját listáján zárja le az utolsó teendőt. A recepció is látja, hogy a szoba átadható.','The housekeeper finishes the last item on the checklist. Reception can see that the room is ready.'),destination:'approach',action:t('Napi működés','Explore operations')},
    {time:'14:00',tab:t('Átadás','Handover'),team:t('Tulajdonosi nézet','Owner view'),head:t('Kezdődhet a bejelentkezés.','The room is ready for check-in.'),copy:t('A tulajdonos egy nézetben látja a kész szobát és a következő érkezést. A vendéget már fogadhatja a csapat.','The owner sees the ready room and the next arrival together. The team can welcome the guest.'),destination:'owners',action:t('Tulajdonosoknak','Explore the owner view')}
  ];
  const room=t('Udvari szoba','Courtyard room'),unit=t('04-es szoba','Room 04');
  const bars=['bar-a','bar-b','bar-c','bar-d'];
  const calendar=`<div class="ui-calendar"><div class="ui-days"><span></span>${[t('P','F'),t('Szo','Sa'),t('V','Su'),t('H','M'),t('K','Tu')].map(day=>`<span>${day}</span>`).join('')}</div>${['02','03','04','05'].map((n,i)=>`<div class="ui-room ${i===2?'chosen':''}"><b>${n}</b><span class="ui-track"><i class="${bars[i]}">${i===2?t('2 éj','2 nights'):''}</i></span></div>`).join('')}</div>`;
  const chat=`<div class="ui-chat"><div><small>${t('Vendég','Guest')} <time>11:24</time></small><p>${t('Megérkezhetünk kettőre?','Could we arrive at two?')}</p></div><div><small>${t('Recepció','Reception')} <time>11:25</time></small><p>${t('Megnézem, mikorra készül el a szoba.','Let me check when your room will be ready.')}</p></div></div>`;
  const tasks=`<ul class="ui-tasks">${[t('Ágyneműcsere','Change bed linen'),t('Fürdőszoba','Prepare bathroom'),t('Szoba ellenőrzése','Inspect the room')].map(s=>`<li><span aria-hidden="true">✓</span>${s}</li>`).join('')}</ul>`;
  const handover=`<div class="ui-handover"><span class="keyplate"><b>04</b></span><div><small>${unit}</small><strong>${t('Átadható','Ready')}</strong><span>${room}</span></div></div>`;
  const specs=[
    [t('Foglalási naptár','Booking calendar'),t('Érkezés szombaton','Arriving Saturday'),calendar,t('Tartózkodás','Stay'),t('2 éjszaka','2 nights')],
    [t('Vendégüzenetek','Guest inbox'),room,chat,t('Kért érkezés','Requested arrival'),'14:00'],
    [t('Szoba előkészítése','Room preparation'),room,tasks,t('Lezárt teendő','Tasks complete'),'3 / 3'],
    [t('Mai érkezések','Today’s arrivals'),t('Délutáni átadás','Afternoon handover'),handover,t('Érkezés','Arrival'),'14:00']
  ];
  const screens=specs.map(([title,sub,body,label,value],i)=>`<div class="tour-face" data-face="${i}"><div class="ui-banner"><small>${sub}</small><strong>${title}</strong></div>${body}<div class="ui-receipt"><span>${label}</span><b>${value}</b></div></div>`).join('');
  const brand=`<span class="ui-brand">${mark}<b>Delvane</b></span>`;
  const renderLayers=(kind,render)=>`<div class="tour-${kind}">${scenes.map((s,i)=>`<div class="tour-layer" data-layer="${i}"${i?' aria-hidden="true" inert':''}>${render(s,i)}</div>`).join('')}</div>`;
  const headings=renderLayers('headings',(s,i)=>i===0?`<h1>${s.head}</h1>`:`<h2>${s.head}</h2>`);
  const stamps=renderLayers('stamps',s=>`<span class="tour-clock">${s.time}</span><span class="tour-team">${s.team}</span>`);
  const stories=renderLayers('stories',s=>`<p>${s.copy}</p>${link('reveal',s.action,s.destination)}`);
  const nav=scenes.map((s,i)=>button('heron',s.tab,`data-tour-go="${i}" aria-pressed="${i===0}"`)).join('');
  const readable=scenes.map(s=>`<article><time>${s.time}</time><h2>${s.head}</h2><p>${s.copy}</p>${link('reveal',s.action,s.destination)}</article>`).join('');
  return `<main id="main"><section class="stay-tour" aria-label="${t('A 04-es szoba napja a Delvane szálláshelykezelő appban','Room 04’s day in the Delvane property management app')}"><div class="tour-stage">
    ${headings}${stamps}
    <div class="tour-device" aria-hidden="true"><div class="tour-lid"><div class="tour-aperture"><div class="tour-display">
      <div class="ui-top">${brand}<span>${t('Bemutatóadatok','Sample workspace')}</span></div>
      <div class="ui-body"><div class="ui-sidebar">${[t('Szobák','Rooms'),t('Üzenetek','Inbox'),t('Feladatok','Tasks'),t('Áttekintés','Overview')].map((v,i)=>`<span data-ui-nav="${i}"><i></i>${v}</span>`).join('')}<div class="ui-property">Udvarház</div></div><div class="ui-pane">${screens}</div></div>
    </div></div></div><div class="tour-base"></div></div>
    ${stories}
    <div class="tour-controls"><div class="tour-rail" role="group" aria-label="${t('Jelenet kiválasztása','Choose a scene')}">${nav}<span class="tour-progress" aria-hidden="true"></span></div><div class="tour-hint">${t('Görgess vagy válassz jelenetet','Scroll or choose a scene')}</div></div>
    </div></section><noscript><section class="tour-transcript">${readable}</section></noscript>
    <section class="tour-end"><h2>${t('Hogyan telik egy nap a te szálláshelyeden?','What does a day at your property look like?')}</h2>${link('liquid',t('Bemutatót kérek','Request a demo'),'demo')}</section></main>`;
};
