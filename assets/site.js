/* Renders the static pages at build time and powers their interactive examples. */
(() => {
  const browser = typeof document !== 'undefined';
  const copy = browser ? content : require('./copy.js');
  const story = browser ? stories : require('./stories.js');
  const workspace = browser ? workspacePanel : require('./workspace.js');
  const routes = ['index.html', 'platform.html', 'approach.html', 'owners.html'];
  const pageNames = ['home', 'platform', 'journey', 'owners'];
  const viewNames = ['today', 'reservations', 'reception', 'operations', 'team', 'automation', 'reporting'];
  const mail = 'mailto:hello@delvane.app';
  const paths = {
    arrow: 'M4 12h15m-6-6 6 6-6 6', out: 'M6 18 18 6M7 6h11v11',
    today: 'M3 4h7v7H3z M14 4h7v4h-7z M3 15h7v5H3z M14 12h7v8h-7z',
    calendar: 'M4 6h16v15H4z M4 10h16 M8 3v6 M16 3v6',
    inbox: 'M3 5h18v14H3z M4 7l8 6 8-6',
    ops: 'M4 6h16M4 12h16M4 18h16 M8 3v6 M16 9v6 M10 15v6',
    team: 'M4 21v-2a5 5 0 0 1 10 0v2 M9 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M16 5a3 3 0 0 1 0 6 M17 15q4 0 4 5',
    auto: 'm13 2-9 12h7l-1 8 10-13h-8z', report: 'M5 3h10l4 4v14H5z M9 11h6 M9 15h6',
    layers: 'm3 8 9-5 9 5-9 5z M3 12l9 5 9-5 M3 16l9 5 9-5',
    check: 'm5 12 4 4 10-10', menu: 'M3 8h18 M3 16h18', close: 'm6 6 12 12M18 6 6 18',
    plus: 'M5 12h14M12 5v14', minus: 'M5 12h14',
  };
  const viewIcons = ['today', 'calendar', 'inbox', 'ops', 'team', 'auto', 'report'];
  const stageIcons = ['calendar', 'inbox', 'report', 'ops', 'check', 'auto', 'report'];
  const arrivalTimes = ['18:30', '15:12', '16:00'];
  function shiftPosition(time) {
    const [hour, minute] = time.split(':').map(Number);
    return ((hour - 12) * 60 + minute) / 420 * 100 + '%';
  }
  const apartmentCoords = [[65, 52], [47, 51], [31, 62], [74, 71]];
  const signalPaths = [
    'M65 52 64 58 79 69 60 83 6 55',
    'M47 51 53 58 62 53 68 57',
    'M31 62 41 68 49 60 35 51 23 59 31 62',
    'M74 71 66 64 72 57',
  ];
  const icon = key => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[key]}"/></svg>`;
  const link = (label, href, style = 'line') => `<a class="action ${style}" href="${href}"><span>${label}</span>${icon(style === 'primary' ? 'out' : 'arrow')}</a>`;
  const productLink = (view, record) => `platform.html?view=${viewNames[view]}&amp;record=${record}#product`;

  function brand() {
    return '<a class="brand" href="index.html" aria-label="Delvane AI"><img src="favicon.png" alt="" width="30" height="30"><span>Delvane</span></a>';
  }

  function header(d, t, current, lang) {
    const navigation = routes.map((route, i) =>
      `<a href="${route}" ${i === current ? 'aria-current="page"' : ''}>${t.nav[i]}</a>`).join('');
    return `<a class="skip" href="#main">${d.skip}</a>
      <header class="masthead"><div class="wrap headerInner">
        ${brand()}
        <nav id="navigation" aria-label="${d.menu}">${navigation}<a class="mobileDemo" href="${mail}">${t.demo}${icon('out')}</a></nav>
        <div class="headerTools"><div class="language">
          ${['hu','en'].map(l => `<button type="button" data-lang="${l}" aria-label="${l === 'hu' ? 'Magyar' : 'English'}" aria-pressed="${l === lang}">${l.toUpperCase()}</button>`).join('')}
        </div><a class="headerDemo" href="${mail}">${t.demo}${icon('out')}</a>
        <button type="button" class="menu" aria-controls="navigation" aria-expanded="false" aria-label="${d.menu}">${icon('menu')}${icon('close')}</button></div>
      </div></header>`;
  }

  function apartmentUpdate(t, active) {
    const [time, name, title, description, glyph] = t.steps[active];
    return `<div class="signalNote"><span class="signalGlyph">${icon(glyph)}</span><span><time>${time}</time> ${name}</span></div>
      <strong>${title}</strong><p>${description}</p>`;
  }

  function home(d, t, active) {
    return `<section class="hero wrap" id="apartment" data-apartment="${active}">
      <div class="heroCopy">
        <p class="heroCategory">${d.eyebrow}</p>
        <h1>${t.hero[0]}<br><em>${t.hero[1]}</em></h1>
        <p class="heroLead">${t.lead}</p>
        ${link(t.explore, routes[1], 'primary')}
      </div>
      <figure class="apartment" aria-label="${t.apartmentName}">
        <div class="drawingGrid"></div>
        <div class="drawingLabel"><span class="locator"></span>${t.apartmentName} <span>02</span></div>
        <div class="modelFrame"><img src="assets/apartment.svg" class="model" width="647" height="450" alt="${t.apartmentAlt}" fetchpriority="high">
          <svg class="signalPaths" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            ${signalPaths.map((path,i) => `<path data-signal="${i}" d="${path}" pathLength="1" vector-effect="non-scaling-stroke"/>`).join('')}
          </svg>
          ${t.steps.map(([,name,,,glyph], i) => `<button type="button" class="pin" style="--x:${apartmentCoords[i][0]}%;--y:${apartmentCoords[i][1]}%" data-step="${i}" aria-pressed="${i === active}" aria-label="${name}">${icon(glyph)}</button>`).join('')}
        </div>
        <figcaption id="apartment-update" aria-live="polite">${apartmentUpdate(t, active)}</figcaption>
      </figure>
      <div class="dispatch"><div class="dispatchTitle">${t.cycle}<small>${d.sample}</small></div>
        <div class="dispatchSteps" role="group" aria-label="${t.cycle}">
          ${t.steps.map(([time,name,,,glyph], i) => `<button type="button" data-step="${i}" aria-pressed="${i === active}" aria-controls="apartment-update">${icon(glyph)}<span><time>${time}</time><strong>${name}</strong></span></button>`).join('')}
        </div>
      </div>
    </section>
    <section class="handoff">
      <div class="wrap handoffInner"><div><h2>${t.revealTitle}</h2><p>${t.revealBody}</p>${link(t.follow, routes[2])}</div>
      <div class="handoffRecords"><div class="handoffTop"><img src="favicon.png" alt="" width="23" height="23"><strong>Delvane Business</strong><small>${d.sample}</small></div>
        ${[[1,0],[2,0],[3,2]].map(([v,row]) => {
          const [title, unit, status] = d.rows[v][row];
          return `<a href="${productLink(v,row)}"><span class="handoffIcon">${icon(viewIcons[v])}</span><span><small>${d.sections[v]} · ${unit}</small><strong>${title}</strong></span><span class="handoffStatus">${status}</span>${icon('out')}</a>`;
        }).join('')}
      </div></div>
    </section>
    <section class="homeOwner wrap"><blockquote>${t.ownerCases[0][2]}</blockquote><div><p>${t.handover}</p>${link(t.ownerLink, routes[3])}</div></section>`;
  }

  function metrics(d) {
    return `<div class="metrics">${d.stats.map((s,i) => `<div><strong>${[3,2,4][i]}</strong><small>${s}</small></div>`).join('')}</div>`;
  }

  function productScreen(d, t, view, selected) {
    return `<div class="screenIntro"><div><p>${d.date}</p><h2>${view === 0 ? d.today : d.sections[view]}</h2></div><span>${icon(viewIcons[view])}</span></div>
      <p class="screenSub">${d.sub[view]}</p>
      ${view === 0 ? metrics(d) : workspace(d,view,selected,icon)}
      <div class="records">
        <div class="recordHeading">${view === 0 ? t.activity : d.sections[view]}</div>
        ${d.rows[view].map(([title,unit,status,description],i) =>
          `<div class="recordItem"><button type="button" class="record" data-record="${i}" aria-expanded="${selected === i}" aria-controls="record-${i}">
            <span class="rowIcon">${icon(view === 0 ? ['check','ops','calendar'][i] : viewIcons[view])}</span><span><strong>${title}</strong><small>${unit}</small></span><span class="tag">${status}</span>${icon(selected === i ? 'minus' : 'plus')}
          </button><p class="recordDetail" id="record-${i}" ${selected === i ? '' : 'hidden'}>${description}</p></div>`).join('')}
      </div>`;
  }

  function product(d, t, view, selected) {
    return `<section class="product wrap" id="product">
      <div class="productIntro"><h1>${t.productTitle}</h1><p>${t.productLead}</p></div>
      <div class="console">
        <div class="consoleBar"><span><img src="favicon.png" width="22" height="22" alt="">${d.property}</span><small>${d.sample}</small></div>
        <div class="consoleBody">
          <aside class="consoleNav"><div class="views" role="group" aria-label="${d.workspace}">
            ${d.sections.map((name,i) => `<button type="button" data-view="${i}" aria-pressed="${view === i}" aria-controls="product-screen">${icon(viewIcons[i])}<span>${name}</span></button>`).join('')}
          </div><a href="${routes[2]}">${t.follow}${icon('out')}</a></aside>
          <div class="screen" id="product-screen">${productScreen(d,t,view,selected)}</div>
        </div>
      </div>
    </section>`;
  }

  function journeyDetail(t, stage) {
    const [,title,body,time,label,status,view,record] = t.stages[stage];
    const next = stage + 1;
    return `<div class="journeyReading"><time>${time}</time><h2>${title}</h2><p>${body}</p>
       <div class="journeyActions">${next < t.stages.length ? `<button class="action primary" type="button" data-next="${next}"><span>${t.next}</span>${icon('arrow')}</button>` : link(t.explore, routes[1], 'primary')}</div></div>
      <div class="journeyReceipt"><span class="receiptIcon">${icon(stageIcons[stage])}</span><div><strong>${label}</strong><small>${status}</small></div>
       <a href="${productLink(view,record)}" aria-label="${t.record} · ${label}">${icon('out')}</a></div>`;
  }

  function journey(d, t, stage) {
    return `<section class="journey wrap">
      <div class="journeyIntro"><div><h1>${t.journey}</h1><p>${t.journeyLead}</p></div>
        <div class="journeyGuest"><span class="guestMark">AK</span><div><strong>${d.guest}</strong><small>${d.apartment} · ${d.dates} · ${d.sample}</small></div></div></div>
      <div class="journeyViewer">
        <ol class="journeyStages" aria-label="${t.stageLabel}" style="--progress:${stage / (t.stages.length - 1) * 100}%">
          ${t.stages.map(([name],i) => `<li><button type="button" data-stage="${i}" aria-current="${stage === i ? 'step' : 'false'}" aria-controls="journey-detail"><span class="stageIcon">${icon(stageIcons[i])}</span><strong>${name}</strong></button></li>`).join('')}
        </ol>
        <div class="journeyDetail" id="journey-detail" aria-live="polite">${journeyDetail(t,stage)}</div>
      </div>
    </section>`;
  }

  function ownerDetail(t, current) {
    const [unit,state,title,body,cta,view,record] = t.ownerCases[current];
    return `<div class="ownerMeta"><span>${unit}</span><span><i></i>${state}</span></div>
      <h2>${title}</h2><p>${body}</p>${link(cta, productLink(view,record))}`;
  }

  function owners(d, t, current) {
    return `<section class="owners wrap"><div class="ownersIntro"><p>${d.date} · 14:00</p><h1>${t.ownerTitle}</h1><p>${t.ownerLead}</p></div>
      <div class="ownerBoard">
        <div class="shiftSchedule"><div class="shiftTitle"><h2>${t.boardTitle}</h2><small>${d.sample}</small></div>
          <div class="shiftScale" aria-hidden="true">${['12:00','14:00','16:00','18:00'].map(time => `<span style="--time:${shiftPosition(time)}">${time}</span>`).join('')}</div>
          <div class="shiftRows">${t.ownerCases.map(([name,state],i) =>
            `<button class="shiftRow" type="button" data-case="${i}" aria-pressed="${i === current}" aria-controls="owner-detail">
              <span class="shiftRowHead"><strong>${name}</strong><small>${state}</small></span>
              <span class="shiftTrack"><span class="arrival" style="--time:${shiftPosition(arrivalTimes[i])}"><i></i><time>${arrivalTimes[i]}</time></span></span>
            </button>`).join('')}</div>
        </div>
        <article class="ownerDetail" id="owner-detail" aria-live="polite">${ownerDetail(t,current)}</article>
      </div>
      <div class="handoverComparison">
        <div><h3>${t.manual}</h3><p>${t.manualBody}</p></div>
        <span aria-hidden="true">${icon('arrow')}</span>
        <div><h3>${t.managed}</h3><p>${t.managedBody}</p></div>
      </div>
      <div class="permissionSpread"><h2>${t.controlTitle}</h2><div>
        ${d.controls.map(([title,body],i) => `<article>${icon(['team','ops','report'][i])}<div><h3>${title}</h3><p>${body}</p></div></article>`).join('')}
      </div></div>
    </section>`;
  }

  const initial = { apartment: 2, stage: 0, owner: 0, view: 0, selected: -1 };
  function pageIndex(page) {
    return Math.max(0,routes.indexOf(page));
  }

  function meta(page, lang) {
    const i = pageIndex(page);
    const t = story[lang];
    return [t.nav[i], [t.lead,t.productLead,t.journeyLead,t.ownerLead][i]];
  }

  function render(page, lang, state = initial) {
    const d = copy[lang];
    const t = story[lang];
    const i = pageIndex(page);
    const bodies = [
      () => home(d,t,state.apartment), () => product(d,t,state.view,state.selected),
      () => journey(d,t,state.stage), () => owners(d,t,state.owner),
    ];
    return header(d,t,i,lang) + `<main id="main" class="${pageNames[i]}">${bodies[i]()}
      <section class="closing"><div class="wrap"><h2>${t.close}</h2>${link(t.demo,mail,'primary')}</div></section>
      </main><footer><div class="wrap">${brand()}<a href="${mail}">hello@delvane.app</a></div></footer>`;
  }

  if (!browser) {
    module.exports = { render, meta };
    return;
  }

  const segment = location.pathname.split('/').filter(Boolean).pop() || 'index.html';
  const page = segment.endsWith('.html') ? segment : segment + '.html';
  const state = { ...initial };
  let lang = 'hu';
  let inboxQuery = '';
  try {
    if (localStorage.getItem('delvane-ai-language') === 'en') lang = 'en';
  } catch {}

  const routeQuery = new URLSearchParams(location.search);
  const linkedView = viewNames.indexOf(routeQuery.get('view'));
  if (page === routes[1] && linkedView >= 0) {
    state.view = linkedView;
    const record = routeQuery.get('record');
    if (record !== null && /^\d$/.test(record) && copy.hu.rows[linkedView][Number(record)]) {
      state.selected = Number(record);
    }
  }

  function redraw() {
    document.documentElement.lang = lang;
    document.title = 'Delvane AI — ' + meta(page,lang)[0];
    document.querySelector('meta[name="description"]').content = meta(page,lang)[1];
    document.body.innerHTML = render(page,lang,state);
    filterInbox();
  }

  function filterInbox() {
    const search = document.querySelector('[data-search]');
    if (!search) return;
    search.value = inboxQuery;
    const query = inboxQuery.trim().toLocaleLowerCase(lang);
    const rows = document.querySelectorAll('.recordItem');
    for (const [i,row] of rows.entries()) {
      row.hidden = !copy[lang].rows[2][i].join(' ').toLocaleLowerCase(lang).includes(query);
    }
    document.querySelector('.empty').hidden = [...rows].some(row => !row.hidden);
  }

  function showStage(index) {
    state.stage = index;
    const stages = document.querySelector('.journeyStages');
    const buttons = [...stages.querySelectorAll('button')];
    for (const [i,button] of buttons.entries()) button.setAttribute('aria-current',i === index ? 'step' : 'false');
    stages.style.setProperty('--progress', index / (buttons.length - 1) * 100 + '%');
    document.querySelector('.journeyDetail').innerHTML = journeyDetail(story[lang],index);
    return buttons[index];
  }

  function updateProduct(button) {
    const {view, record, booking} = button.dataset;
    const screen = document.querySelector('.screen');
    if (view !== undefined) {
      state.view = Number(view);
      state.selected = -1;
      inboxQuery = '';
      for (const item of document.querySelectorAll('[data-view]')) item.setAttribute('aria-pressed',String(item === button));
    } else {
      const index = Number(record ?? booking);
      state.selected = state.selected === index ? -1 : index;
    }
    screen.classList.toggle('switching',view !== undefined);
    screen.innerHTML = productScreen(copy[lang],story[lang],state.view,state.selected);
    filterInbox();
    if (view === undefined) {
      const attribute = booking === undefined ? 'record' : 'booking';
      screen.querySelector(`[data-${attribute}="${record ?? booking}"]`).focus({preventScroll:true});
    }
  }

  if (lang === 'en' || linkedView >= 0) redraw();

  document.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const { lang: nextLang, step, stage, next, case: owner, view, record, booking } = button.dataset;
    if (nextLang && nextLang !== lang) {
      lang = nextLang;
      try { localStorage.setItem('delvane-ai-language',lang); } catch {}
      redraw();
      document.querySelector(`[data-lang="${lang}"]`).focus({preventScroll:true});
    } else if (button.classList.contains('menu')) {
      button.setAttribute('aria-expanded',String(button.getAttribute('aria-expanded') !== 'true'));
    } else if (step !== undefined && Number(step) !== state.apartment) {
      state.apartment = Number(step);
      document.querySelector('.hero').dataset.apartment = step;
      document.querySelector('figcaption').innerHTML = apartmentUpdate(story[lang],state.apartment);
      for (const control of document.querySelectorAll('[data-step]')) control.setAttribute('aria-pressed',String(control.dataset.step === step));
    } else if (stage !== undefined || next !== undefined) {
      const current = showStage(Number(stage ?? next));
      if (next !== undefined) current.focus();
    } else if (owner !== undefined && Number(owner) !== state.owner) {
      state.owner = Number(owner);
      for (const item of document.querySelectorAll('[data-case]')) item.setAttribute('aria-pressed',String(item === button));
      document.querySelector('.ownerDetail').innerHTML = ownerDetail(story[lang],state.owner);
    } else if (view !== undefined || record !== undefined || booking !== undefined) {
      updateProduct(button);
    }
  });

  document.addEventListener('input', event => {
    if (!event.target.matches('[data-search]')) return;
    inboxQuery = event.target.value;
    filterInbox();
  });

  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const menu = document.querySelector('.menu[aria-expanded="true"]');
    if (!menu) return;
    menu.setAttribute('aria-expanded','false');
    menu.focus();
  });
})();
