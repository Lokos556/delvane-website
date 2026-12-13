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
    [t('Mira lefoglalja a lakást','Mira books the loft'),1],
    [t('Késik a vonat','Train delayed'),2],
    [t('Mira bejelentkezik','Mira checks in'),2],
    [t('Csöpög a csap','The tap is dripping'),3],
    [t('Mira kijelentkezik','Mira checks out'),3],
    [t('Kész a takarítás','Cleaning finished'),0]
  ];
  const symbols=q('#symbols').content;
  const icon=id=>symbols.querySelector('[data-symbol="'+id+'"]').innerHTML;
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
  const promptButton=(text,id)=>`<button type="button" class="action shift" data-button="shift" data-event="${id}"><span class="act-label">${text}</span><span class="act-glyph" aria-hidden="true">${icon('arrow')+icon('arrow')}</span></button>`;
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
    showResult(['details[open] .reply:last-child','[data-cancelled] small','[data-job="3"] span'][id]);
  }
  const stage=q('.business'),spot=q('.spot');
  let spotlight,timer;
  function clearSpot(){
    clearTimeout(timer);
    spotlight=null;
    spot.hidden=true;
  }
  function positionSpot(){
    if(!spotlight)return;
    const rect=spotlight.getBoundingClientRect(),box=stage.getBoundingClientRect();
    if(spotlight.hasAttribute('data-night')){
      rect.width=spotlight.nextElementSibling.getBoundingClientRect().right-rect.left;
    }
    const radius=Math.min(box.width-14, Math.max(rect.width,rect.height)+32);
    const x=rect.left+rect.width/2-box.left-stage.clientLeft;
    const y=rect.top+rect.height/2-box.top-stage.clientTop;
    Object.assign(spot.style,{width:radius+'px',height:radius+'px',left:x+'px',top:y+'px'});
  }
  new ResizeObserver(positionSpot).observe(stage);
  const phone=matchMedia('(max-width:780px)');
  const panels=q('.today-views');
  function choosePanel(panel){
    stage.dataset.panel=panel;
    panels.querySelectorAll('button').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.panel===panel)));
    content.scrollTop=0;
  }
  panels.addEventListener('click',e=>{
    const button=e.target.closest('button');
    if(button)choosePanel(button.dataset.panel);
  });
  content.addEventListener('scroll',positionSpot,{passive:true});
  function showResult(selector){
    const target=content.querySelector(selector);
    const next=q('[data-event]')||q('.finish a');
    next.focus({preventScroll:true});
    if(!target)return;
    if(target.closest('.forecast'))choosePanel('forecast');
    spotlight=target;
    const box=target.getBoundingClientRect();
    const bar=q('.director').getBoundingClientRect();
    if(phone.matches){
      const pane=content.getBoundingClientRect();
      if(box.top<pane.top||box.bottom>pane.bottom)content.scrollTop+=box.top-pane.top-(pane.height-box.height)/2;
    }else if(box.top<bar.bottom+22||box.bottom>innerHeight-80){
      const offset=box.top+box.height/2-innerHeight*.56;
      window.scrollBy({top:offset,behavior:reduced.matches?'instant':'smooth'});
    }
    spot.hidden=false;
    positionSpot();
    if(!reduced.matches){
      spot.getAnimations().forEach(a=>a.cancel());
      spot.animate([{opacity:0,scale:1.28},{opacity:1,scale:1,offset:.12},{opacity:1,offset:.8},{opacity:0}],{duration:2450,easing:'ease-in-out'});
    }
    timer=setTimeout(clearSpot,2440);
  }
  stage.addEventListener('pointerdown',clearSpot);
  stage.addEventListener('focusin',clearSpot);
  document.addEventListener('keydown',e=>{
    if(e.key!=='Escape'||e.defaultPrevented||q('dialog[open]'))return;
    const extra=q('.extra-actions[open]');
    if(extra){
      extra.open=false;
      if(extra.contains(e.target))extra.querySelector('summary').focus();
    }
    clearSpot();
  });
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
    tab=steps[index][1];
    render();
    if(mode==='guided'&&s.step===steps.length)window.delvaneEvent('live_complete');
    showResult(['[data-night]','details[open] .reply:last-child','details[open] .reply:last-child','.task span','.task span','.rooms div:first-child strong'][index]);
  }
  function controls(s){
    const guided=mode==='guided',step=steps[s.step];
    const label=step?.[0].replace('Mira',guided?'Mira':s.guest);
    prompt.innerHTML=step?`<span class="step-number">${s.step+1} / ${steps.length}</span>${promptButton(label,s.step)}`:
      `<span class="complete">${icon('check')} ${count(s)} ${t('automatikus lépés','automated actions')}</span>`;
    if(!guided){
      const options=extras.map((item,id)=>item.available(s)
        ?`<button type="button" class="action reveal" data-button="reveal" data-extra="${id}"><span class="act-label">${item.label}</span></button>`:'').join('');
      if(options)prompt.insertAdjacentHTML('beforeend',`<details class="extra-actions"><summary>${t('Másik esemény','More events')}</summary><div>${options}</div></details>`);
    }
    q('.finish').hidden=!!step;
    q('.feedback').textContent=s.notice;
    property.disabled=guided;
    q('.director').classList.toggle('explore',!guided);
    q('.property-name').textContent=s.name;
    property.value=String(site);
    modes.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));
  }
  function overview(s){
    const metrics=[
      [t('Érkezések','Arrivals'),s.stays.filter(r=>!r.cancelled&&r.start===s.day).length,1],
      [t('Távozások','Departures'),s.stays.filter(r=>!r.cancelled&&r.end===s.day).length,1],
      [t('Vendégváltások','Turnovers'),s.tasks.filter(x=>x.type===clean&&x.day===s.day).length,3],
      [t('Hiányzó adatok','Missing details'),s.stays.filter(r=>r.room===0&&r.start<=s.day&&!r.registered).length,1]
    ];
    const pillars=[
      [t('Foglalás','Booking'),1,false,'M4 20V18M8 20V15M12 20V11M16 20V8M20 20V4'],
      [t('Üzenet','Message'),2,false,'M5 5h14M5 10h10M5 15h13M5 20h8'],
      [t('Bejutás','Access'),2,s.step>0&&s.step<3,'M4 10v5M8 6v12M12 3v18M16 7v10M20 9v6'],
      [clean,3,s.rooms.includes(clean),'M5 4h14M5 10h14M5 16h14M5 21h14'],
      [titles[3],3,s.tasks.some(j=>j.type===repair&&j.status!==done),'M4 8h1M11 8h1M18 8h1M4 15h1M11 15h1M18 15h1']
    ];
    const upcoming=s.stays.filter(stay=>!stay.cancelled&&stay.start>=s.day).sort((a,b)=>a.start-b.start);
    const now=[10,12,19,21,9,9,11][s.step];
    const starts=(stay,h)=>24*(stay.start-s.day)+h-now;
    const schedule=[
      upcoming.map(stay=>starts(stay,stay.eta?Number(stay.eta.slice(0,2)):15)),
      s.stays.filter(stay=>!stay.cancelled).map(stay=>24*(stay.end-s.day)+Number(s.checkout.slice(0,2))-now),
      s.tasks.filter(task=>task.status!==done).map(task=>24*(task.day-s.day)+Math.max(now,11)-now),
      s.tasks.filter(task=>task.status!==done&&task.type===clean).map(task=>24*(task.day-s.day)+Math.max(now,14)-now)
    ];
    const next=upcoming[0];
    const caption=s.step===steps.length?t('A lakás újra átadható.','The loft is ready again.'):t('A munka rendben halad.','Everything is on track.');
    return `<div class="metrics">${metrics.map(([label,n,dest],i)=>`<button class="action heron" data-button="heron" data-open="${dest}" ${i===3&&n>0?'data-alert':''}>${icon(['door','exit','clean','id'][i])}${icon('arrow')}<b>${n}</b>${label}</button>`).join('')}</div>
      <div class="dashboard">
      <div class="core deep"><strong>Autopilot Core</strong>
        <button type="button" class="action heron history-open" data-button="heron" data-open="4" aria-label="${t('Előzmények','History')}">${icon('history')}</button>
        <small>${t('Folyamatban','In progress')}</small><h3>${caption}</h3>
        <p>${count(s)?count(s)+' '+t('automatikus lépés','automated actions'):t('Az ütemezett feladatok folyamatban vannak.','Scheduled tasks in progress.')}</p>
        <div class="pillars">${pillars.map(([label,dest,waiting,path],i)=>`<button class="action heron" data-button="heron" data-open="${dest}" aria-label="${label} / ${waiting?t('Folyamatban','In progress'):t('Rendben','All clear')}">
          <i class="${waiting?'pending':''}" aria-hidden="true"><svg viewBox="0 0 24 24">${waiting?'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>':'<path d="m5 12 4 4L19 6"/>'}</svg>
          <svg viewBox="0 0 24 24"><path d="${path}"/></svg></i>${icon(['calendar','chat','bolt','tasks','check'][i])}${label}</button>`).join('')}</div>
      </div>
      <div class="forecast">
        <h3>${t('Következő 24 óra','Next 24 hours')}</h3>
        <p>${t('Várható érkezés','Next arrival')} <b>${next?date(next.start)+' '+(next.eta||'15:00'):'—'}</b></p>
        <div class="timeline">
          <div class="labels"><i></i><span>${t('Most','Now')}</span><span>+6 h</span><span>+12 h</span><span>+18 h</span></div>
          ${schedule.map((times,i)=>{
            const label=[t('Érkezések','Arrivals'),t('Távozások','Departures'),t('Feladatok','Tasks'),t('Takarítás','Cleaning')][i];
            return `<div title="${label}"><i>${icon(['door','exit','tasks','clean'][i])}<span class="visually-hidden">${label}</span></i>${[0,6,12,18].map(h=>`<span>${times.filter(v=>v>=h&&v<h+6).length||'–'}</span>`).join('')}</div>`;
          }).join('')}
        </div>
      <div class="rooms">${s.rooms.map((r,i)=>`<div>${roomNames[i]}<strong>${r}</strong></div>`).join('')}</div></div></div>`;
  }
  function calendar(s){
    const days=Array.from({length:11},(_,i)=>i+8);
    return `<div class="calendar"><div></div>${days.map(d=>`<span class="${s.day===d?'current-day':''}">${d}</span>`).join('')}
      ${roomNames.map((name,i)=>`<b>${name}</b>${days.map(d=>`<i ${i===0&&d===12?'data-night':''} class="${s.stays.some(r=>!r.cancelled&&r.room===i&&r.start<=d&&d<r.end)?'reserved':''}"></i>`).join('')}`).join('')}</div>
      <p class="legend">${t('Zölddel a lefoglalt éjszakák','Green marks booked nights')}</p>${s.stays.map(row=>`<details ${row.cancelled?'data-cancelled':''}><summary>${row.who}<small>${row.cancelled?t('Lemondva','Cancelled'):range(row)}</small></summary><p>${roomNames[row.room]} / ${row.source} / ${status(s,row)} ${row.eta||''} ${row.registered?t(' / Regisztrálva',' / Registered'):''}</p></details>`).join('')}`;
  }
  function inbox(s){
    return s.threads.map((thread,i)=>`<details ${i===s.selected?'open':''}><summary>${thread.who}</summary>${thread.lines.map((line,j)=>`<p class="bubble ${thread.who===s.guest?j===0||j===3?'guest':'reply':j%2===0?'guest':'reply'}">${line}</p>`).join('')}</details>`).join('');
  }
  function tasks(s){
    return s.tasks.map(job=>`<div class="task" data-job="${job.room}"><small>${date(job.day)} / ${job.staff}</small><strong>${job.type} – ${roomNames[job.room]}</strong><span>${job.status}</span></div>`).join('');
  }
  function history(s){
    return s.log.map(e=>`<article><small>${e.time} / Autopilot</small>${e.actions.map(text=>`<p>${text}</p>`).join('')}</article>`).join('')+s.history.map(text=>`<article>${text}</article>`).join('');
  }
  const views=[overview,calendar,inbox,tasks,history];
  function renderView(){
    const s=state(),filter=finder.value.trim().toLocaleLowerCase();
    tabs.forEach((b,i)=>b.setAttribute('aria-pressed',String(!filter&&i===tab)));
    clearSpot();
    q('.workspace-title h2').textContent=filter?t('Találatok','Results'):tabs[tab].getAttribute('aria-label');
    q('.workspace-title time').textContent=date(s.day);
    panels.hidden=!!filter||tab!==0;
    choosePanel('core');
    stage.dataset.view=filter?'search':String(tab);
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
    const walker=document.createTreeWalker(content,NodeFilter.SHOW_TEXT);
    const names=[];
    while(walker.nextNode())if(walker.currentNode.data.includes('Delvane'))names.push(walker.currentNode);
    for(const node of names){
      const b=document.createElement('strong');b.className='word';b.textContent='Delvane';
      const [a,c]=node.data.split('Delvane');node.replaceWith(a,b,c);
    }
    if(!reduced.matches&&!filter&&window.anime)window.anime.animate(content,{opacity:[.68,1],duration:190,ease:'outQuad'});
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
    if(button)simulate(Number(button.dataset.event));
  });
  document.addEventListener('pointerdown',e=>{
    const extra=q('.extra-actions[open]');
    if(extra&&!extra.contains(e.target))extra.open=false;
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
