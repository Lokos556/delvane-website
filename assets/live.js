// All records exist only in this page. Property and guest examples follow the
// fictional fixtures in Delvane Business's demonstration_data.py.
(() => {
  const en=document.documentElement.lang==='en';
  const t=(hu,english)=>en?english:hu;
  const q=selector=>document.querySelector(selector);
  const tabs=[...document.querySelectorAll('[data-tab]')];
  const modes=[...document.querySelectorAll('[data-mode]')];
  const property=q('#property'),finder=q('#finder'),prompt=q('#prompt'),content=q('.app-data');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const properties=[
    ['Kavicsliget Apartments','Völgyi Mira','Fenyves Dénes','Tiszai Sára','Hárs Levente',t('Az udvari kapun gyertek be. A kulcsszéf a lépcső mellett van.','Use the courtyard gate. The key safe is beside the stairs.')],
    ['Szelídpart Guesthouse','Csermely Eliza','Lantos Lili','Nádas Áron','Marlow Lena',t('A tó felőli bejáratot keressétek. Ott találjátok a kulcsszéfet.','Use the lakeside entrance. The key safe is by that door.')],
    ['Csillagudvar Suites','Bellamy Rowan','Vale Jamie','Harbour Elise','Moor Ellis',t('A főbejárat jobbra nyílik az árkád alatt. A kulcsszéf a postaládák mellett van.','The entrance is on the right under the arcade. The key safe is next to the mailboxes.')]
  ];
  const roomNames=[t('Tetőtér','Loft'),t('Stúdió','Studio'),t('Lakosztály','Suite'),t('Erkélyes szoba','Balcony room')];
  const ready=t('Átadható','Ready'),occupied=t('Foglalt','Occupied'),clean=t('Takarítás','Cleaning'),repair=t('Karbantartás','Maintenance');
  const done=t('Elkészült','Complete'),open=t('Kiosztva','Assigned');
  const titles=[t('Foglalás','Booking'),t('Üzenet','Message'),t('Bejutás','Access'),t('Javítás','Repair'),t('Távozás','Checkout'),t('Takarítás','Cleaning'),t('Javítás kész','Repair complete')];
  const steps=[
    [t('Pénteken érkeznének','Two nights from Friday'),t('Mira két éjszakára a tetőtéri lakást választotta. Figyeld meg, mi változik a naptárban.','Mira picked the loft. See which two nights disappear from availability.'),t('Mira lefoglalja a lakást','Mira books the loft'),1],
    [t('Késik a vonat','A delayed train'),t('A vendégek csak este tízre érnek ide. Vajon bejutnak akkor is, ha már senki nincs a háznál?','The guests will only get here at ten. Will they be able to get in after hours?'),t('Mira üzenetet ír','Mira sends a message'),2],
    [t('Eljött a péntek','Friday arrives'),t('Mira a vonaton kitölti a bejelentkezési adatlapot. Honnan fogja tudni, hol veheti át a kulcsot?','Mira completes registration on the train. She needs entry instructions for the right building.'),t('Megérkeznek a vendégadatok','Guest details arrive'),2],
    [t('Szombat délelőtt','Saturday morning'),t('Mira jelez egy csöpögő csapot. Figyeld meg, ki kapja a feladatot és melyik lakáshoz.','Mira reports a leaking tap. See who gets the job and which unit it belongs to.'),t('Mira jelzi a hibát','Mira reports a leak'),3],
    [t('Vasárnap indulnak haza','Heading home on Sunday'),t('A vendégek a tervezettnél korábban indulnak. Mi történik a takarító beosztásával?','The guests leave ahead of schedule. What happens to the cleaning rota?'),t('A vendégek kijelentkeznek','Guests check out'),3],
    [t('Mikor jöhet a következő vendég?','When can the next guest arrive?'),t('A szerelő közben megjavította a csapot. Már csak a takarító visszajelzése hiányzik.','The tap has been repaired. All that remains is confirmation from the cleaner.'),t('A takarító végzett','Cleaner finishes'),0]
  ];
  const makeState=([name,guest,past,now,next,access],index)=>({
    name,guest,access,day:11,step:0,log:[],notice:'',selected:0,
    checkout:['10:00','11:00','10:30'][index],asked:false,cancelled:false,
    rooms:[ready,clean,occupied,index===1?ready:repair],
    stays:[
      {who:past,room:1,start:8,end:11,source:'Direct'},
      {who:now,room:2,start:10,end:15,source:'Booking.com'},
      {who:next,room:1,start:16,end:18,source:'Airbnb'}
    ],
    threads:[
      {who:now,lines:[t('Merre találjuk a bejáratot?','Where is the entrance?'),access]},
      {who:next,lines:[t('Van a közelben pékség?','Is there a bakery nearby?'),t('Igen, két utcával lejjebb, a sarkon.','Yes, two streets down on the corner.')]}
    ],
    tasks:[{type:clean,room:1,staff:'Anna',status:open,day:11},{type:repair,room:3,staff:'Ákos',status:index===1?done:open,day:11}],
    history:[t('11. 10:15   A stúdió takarítását Anna kapta.','11th 10:15   Studio clean assigned to Anna.'),t('10. 15:10   A lakosztály vendége megkapta a bejutási útmutatót.','10th 15:10   Suite entry guide delivered.')]
  });
  const initialise=()=>properties.map(makeState);
  const modesData={free:initialise(),guided:initialise()};
  let mode='guided',site=0,tab=0,freeSite=0;
  const state=()=>modesData[mode][site];
  const date=d=>t('jún. '+d+'.','Jun '+d);
  const range=stay=>date(stay.start)+' – '+date(stay.end);
  const status=(s,stay)=>stay.cancelled?t('Lemondva','Cancelled'):stay.end<=s.day?t('Távozott','Departed'):stay.start===s.day&&s.rooms[stay.room]!==occupied?t('Ma várható','Due today'):stay.start>s.day?t('Visszaigazolva','Confirmed'):t('Megérkezett','Arrived');
  const count=s=>s.log.reduce((n,event)=>n+event.actions.length,0);
  const ticket=(s,type)=>s.tasks.find(item=>item.room===0&&item.type===type);
  const promptButton=(text,id)=>`<button type="button" class="action shift" data-button="shift" data-event="${id}"><span class="act-label">${text}</span><span class="act-glyph" aria-hidden="true">${q('.drawer-foot .shift .act-glyph').innerHTML}</span></button>`;
  const record=(s,actions,time)=>{
    s.log.unshift({actions,time,owner:false});
    s.notice=actions.join(' ');
  };
  // These visitors are independent of the guided guest, so a change can
  // happen at any point in the weekend without advancing its timeline.
  const extras=[
    {label:t('A vendég a távozásról kérdez','Guest asks about checkout'),tab:2,
      available:s=>!s.asked,run(s){
        const thread=s.threads.find(item=>item.who===s.stays.find(row=>row.room===2).who);
        s.selected=s.threads.indexOf(thread);
        thread.lines.push(t('Meddig kell elhagynunk a lakosztályt?','When do we have to leave the suite?'),
          t(`Június 15-én ${s.checkout}-ig maradhattok. A kulcsot tegyétek vissza a kulcsszéfbe.`,
            `You can stay until ${s.checkout} on June 15. Please return the key to the safe.`));
        s.asked=true;
        return [t('A Delvane a házirend alapján válaszolt.','Delvane replied using the house rules.'),t('Kijelentkezés legkésőbb ','Check out by ')+s.checkout+'.'];
      }},
    {label:t('Lemondják a stúdiót','Studio booking cancelled'),tab:1,
      available:s=>!s.cancelled,run(s){
        const stay=s.stays.find(row=>row.start===16);
        stay.cancelled=s.cancelled=true;
        s.threads.find(item=>item.who===stay.who).lines.push(t('Lemondtuk az utat.','We cancelled our trip.'),t('A lemondást megkaptuk. Máskor is szívesen látunk benneteket!','Cancellation confirmed. We hope to see you another time!'));
        return [t('A Delvane rögzítette a lemondást.','Cancellation recorded.'),t('Június 16. és 17. újra foglalható.','June 16 and 17 are available again.')];
      }},
    {label:t('Elkészült az erkély javítása','Balcony repair completed'),tab:3,
      available:s=>s.rooms[3]===repair,run(s){
        s.tasks.find(job=>job.room===3).status=done;
        s.rooms[3]=ready;
        return [t('A Delvane lezárta a javítást.','Repair closed.'),t('Az erkélyes szoba újra átadható.','The balcony room is ready again.')];
      }}
  ];
  function simulateExtra(id){
    const s=state(),extra=extras[id];
    if(mode!=='free'||!extra?.available(s))return;
    record(s,extra.run(s),date(s.day));
    tab=extra.tab;
    finder.value='';
    render();
    showResult();
  }
  function showResult(){
    const next=q('[data-event]')||q('.finish a');
    next.focus({preventScroll:true});
    if(matchMedia('(max-width:760px)').matches)q('.director').scrollIntoView({block:'start'});
  }
  function simulate(index){
    const s=state();
    if(index!==s.step||index>=steps.length)return;
    const stay=s.stays.find(row=>row.who===s.guest);
    const conversation=s.threads.find(row=>row.who===s.guest);
    let actions;
    switch(index){
      case 0:
        s.stays.unshift({who:s.guest,room:0,start:12,end:14,source:'Booking.com'});
        actions=[t('A foglalás bekerült a naptárba.','Booking added to the calendar.'),t('Péntekre és szombatra már a többi oldalon sem foglalható a lakás.','Friday and Saturday nights are blocked on the other channels.')];
        break;
      case 1:
        stay.eta='22:00';
        s.threads.unshift({who:s.guest,lines:[t('Késik a vonatunk. Tíz után is be tudunk jutni?','Our train is late. Can we get in after ten?'),t('Persze, este is átvehetitek a kulcsot. Pénteken elküldjük a pontos útmutatót.','Yes, you can pick up the key late. We’ll send directions on Friday.')]});
        actions=[t('A Delvane válaszolt a vendégnek.','Delvane replied to the guest.'),t('A várható érkezés 22:00-ra módosult.','Expected arrival updated to 22:00.')];
        break;
      case 2:
        s.day=12;
        stay.registered=true;
        s.tasks.find(job=>job.room===1).status=done;
        s.rooms[1]=ready;
        conversation.lines.push(s.access);
        actions=[t('A regisztrációs adatok rendben vannak.','Registration details checked.'),t('A vendég megkapta a bejutáshoz szükséges útmutatót.','The unit is ready. Instructions for this property have been sent.')];
        break;
      case 3:
        s.day=13;
        s.rooms[0]=occupied;
        conversation.lines.push(t('Csöpög a csap a fürdőben.','The bathroom tap is dripping.'),t('Köszönjük, szóltunk a szerelőnek.','Thanks, we’ve notified maintenance.'));
        s.tasks.unshift({type:repair,room:0,staff:'Ákos',status:open,day:13});
        actions=[t('A Delvane szólt Ákosnak, hogy a tetőtérben csöpög a csap.','Ákos received the loft tap repair ticket.'),t('A vendég visszaigazolást kapott.','The guest received a confirmation.')];
        break;
      case 4:
        s.day=14;
        s.rooms[0]=clean;
        ticket(s,repair).status=done;
        s.tasks.unshift({type:clean,room:0,staff:'Anna',status:open,day:14});
        actions=[t('A Delvane lezárta a tartózkodást.','The stay is closed.'),t('Anna beosztásába bekerült a tetőtér takarítása.','The loft has been added to Anna’s cleaning rota.')];
        break;
      case 5:
        ticket(s,clean).status=done;
        s.rooms[0]=ready;
        actions=[t('A takarítás lezárult.','Cleaning task closed.'),t('A tetőtér újra fogadhat vendéget.','The loft is ready again.')];
        break;
    }
    const time=date(s.day)+' '+['12:15','19:08','21:00','09:12','09:20','11:45'][index];
    record(s,actions,time);
    s.step++;
    s.selected=0;
    finder.value='';
    tab=steps[index][3];
    render();
    if(mode==='guided'&&s.step===steps.length)window.delvaneEvent('live_complete');
    showResult();
  }
  function controls(s){
    const guided=mode==='guided',step=steps[s.step];
    const summary=`<h3>${t('Így telt a hétvége','Weekend recap')}</h3>
      <p>${count(s)} ${t('automatikus lépés','automated actions')}, ${s.log.filter(e=>e.owner).length} ${t('tulajdonosi beavatkozás','owner interventions')}.</p>
      <ol>${s.log.slice().reverse().map(e=>`<li>${e.actions[0]}</li>`).join('')}</ol>`;
    prompt.innerHTML=step?`<div class="progress"><i style="width:${s.step/steps.length*100}%"></i></div>
      <small>${guided?t('Vezetett bemutató','Guided tour'):s.name} / ${s.step+1} ${t('a 6-ból','of 6')}</small>
      <h3>${guided?step[0]:titles[s.step]}</h3>
      <p>${guided?step[1]:t('Válts szálláshelyet, böngéssz a nézetek között, vagy indítsd el a következő eseményt.','Switch properties, explore the views or trigger the next event.')}</p>
      ${promptButton(guided?step[2]:step[2].replace('Mira',s.guest),s.step)}`:summary;
    if(!guided){
      const options=extras.map((item,id)=>item.available(s)
        ?`<button type="button" class="action reveal" data-button="reveal" data-extra="${id}"><span class="act-label">${item.label}</span></button>`:'').join('');
      if(options)prompt.insertAdjacentHTML('beforeend',`<div class="extra-actions">${options}</div>`);
    }
    q('.finish').hidden=!!step;
    q('.feedback').textContent=s.notice;
    property.disabled=guided;
    property.value=String(site);
    modes.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));
  }
  function overview(s){
    const metrics=[
      [t('Érkezések','Arrivals'),s.stays.filter(r=>!r.cancelled&&r.start===s.day).length,1],
      [t('Távozások','Departures'),s.stays.filter(r=>!r.cancelled&&r.end===s.day).length,1],
      [t('Nyitott feladatok','Open tasks'),s.tasks.filter(x=>x.status!==done).length,3],
      [t('Beszélgetések','Conversations'),s.threads.length,2]
    ];
    const pillars=[
      [t('Foglalás','Booking'),1,false,'M4 20V18M8 20V15M12 20V11M16 20V8M20 20V4'],
      [t('Üzenet','Message'),2,false,'M5 5h14M5 10h10M5 15h13M5 20h8'],
      [t('Bejutás','Access'),2,s.step>0&&s.step<3,'M4 10v5M8 6v12M12 3v18M16 7v10M20 9v6'],
      [clean,3,s.rooms.includes(clean),'M5 4h14M5 10h14M5 16h14M5 21h14'],
      [titles[3],3,s.tasks.some(j=>j.type===repair&&j.status!==done),'M4 8h1M11 8h1M18 8h1M4 15h1M11 15h1M18 15h1']
    ];
    return `<div class="metrics">${metrics.map(([label,n,dest])=>`<button class="action heron" data-button="heron" data-open="${dest}"><b>${n}</b>${label}</button>`).join('')}</div>
      <div class="core"><strong>Autopilot Core</strong>
        <h3>${count(s)?count(s)+' '+t('automatikus lépés','automatic actions'):t('A nap eseményei',"Today's activity")}</h3>
        <div class="pillars">${pillars.map(([label,dest,waiting,path])=>`<button class="action heron" data-button="heron" data-open="${dest}" aria-label="${label} / ${waiting?t('Folyamatban','In progress'):t('Rendben','All clear')}">
          <i class="${waiting?'pending':''}" aria-hidden="true"><svg viewBox="0 0 24 24">${waiting?'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>':'<path d="m5 12 4 4L19 6"/>'}</svg>
          <svg viewBox="0 0 24 24"><path d="${path}"/></svg></i>${label}</button>`).join('')}</div>
      </div>
      <div class="rooms">${s.rooms.map((r,i)=>`<div>${roomNames[i]}<strong>${r}</strong></div>`).join('')}</div>`;
  }
  function calendar(s){
    const days=Array.from({length:11},(_,i)=>i+8);
    return `<div class="calendar"><div></div>${days.map(d=>`<span class="${s.day===d?'current-day':''}">${d}</span>`).join('')}
      ${roomNames.map((name,i)=>`<b>${name}</b>${days.map(d=>`<i class="${s.stays.some(r=>!r.cancelled&&r.room===i&&r.start<=d&&d<r.end)?'reserved':''}"></i>`).join('')}`).join('')}</div>
      <p class="legend">${t('Zölddel a lefoglalt éjszakák','Green marks booked nights')}</p>${s.stays.map(row=>`<details><summary>${row.who}<small>${row.cancelled?t('Lemondva','Cancelled'):range(row)}</small></summary><p>${roomNames[row.room]} / ${row.source} / ${status(s,row)} ${row.eta||''} ${row.registered?t(' / Regisztrálva',' / Registered'):''}</p></details>`).join('')}`;
  }
  function inbox(s){
    return s.threads.map((thread,i)=>`<details ${i===s.selected?'open':''}><summary>${thread.who}</summary>${thread.lines.map((line,j)=>`<p class="bubble ${thread.who===s.guest?j===0||j===3?'guest':'reply':j%2===0?'guest':'reply'}">${line}</p>`).join('')}</details>`).join('');
  }
  function tasks(s){
    return s.tasks.map(job=>`<div class="task"><small>${date(job.day)} / ${job.staff}</small><strong>${job.type} – ${roomNames[job.room]}</strong><span>${job.status}</span></div>`).join('');
  }
  function history(s){
    return s.log.map(e=>`<article><small>${e.time} / Autopilot</small>${e.actions.map(text=>`<p>${text}</p>`).join('')}</article>`).join('')+s.history.map(text=>`<article>${text}</article>`).join('');
  }
  const views=[overview,calendar,inbox,tasks,history];
  function renderView(){
    const s=state(),filter=finder.value.trim().toLocaleLowerCase();
    tabs.forEach((b,i)=>b.setAttribute('aria-pressed',String(!filter&&i===tab)));
    q('.workspace-title h2').textContent=filter?t('Találatok','Results'):tabs[tab].textContent+' / '+date(s.day);
    if(filter){
      const matches=[];
      views.slice(1).forEach((view,index)=>{
        const holder=document.createElement('div');
        holder.innerHTML=view(s);
        for(const row of holder.querySelectorAll('details,.task,article')){
          if(row.textContent.toLocaleLowerCase().includes(filter)){
            if(row.tagName==='DETAILS')row.open=true;
            matches.push(row);
          }
        }
      });
      content.replaceChildren(...matches);
      if(!matches.length)content.textContent=t('Nincs találat ezen a szálláshelyen.','No matches at this property.');
    }else content.innerHTML=views[tab](s);
    if(!reduced.matches&&!filter&&window.anime)window.anime.animate(content,{translateY:[7,0],opacity:[.65,1],duration:220,ease:'outQuad'});
  }
  function render(){controls(state());renderView()}
  function home(){tab=0;finder.value='';render()}
  properties.forEach(([name],i)=>property.add(new Option(name,String(i))));
  property.addEventListener('change',()=>{site=freeSite=Number(property.value);home()});
  finder.addEventListener('input',renderView);
  modes.forEach(b=>b.addEventListener('click',()=>{
    mode=b.dataset.mode;
    site=mode==='guided'?0:freeSite;
    home();
  }));
  q('#reset').addEventListener('click',()=>{
    modesData[mode]=initialise();
    if(mode==='free')freeSite=0;
    site=0;
    home();
    q('.feedback').textContent=t('A bemutató újraindult.','Demo reset.');
  });
  prompt.addEventListener('click',e=>{
    const extra=e.target.closest('[data-extra]');
    if(extra)return simulateExtra(Number(extra.dataset.extra));
    const button=e.target.closest('[data-event]');
    if(button&&e.detail<2)simulate(Number(button.dataset.event));
  });
  q('.business').addEventListener('click',e=>{
    const btn=e.target.closest('[data-tab],[data-open]');
    if(btn){
      tab=Number(btn.dataset.tab??btn.dataset.open);
      finder.value='';
      renderView();
      tabs[tab].focus({preventScroll:true});
    }
  });
  window.delvaneEvent('live_open');
  render();
})();
