'use strict';
module.exports=function live({t,mark,button,link,icon}){
  const tabs=[t('Ma','Today'),t('Naptár','Calendar'),t('Üzenetek','Inbox'),t('Műveletek','Operations'),t('Előzmények','History')];
  const symbols=['today','calendar','inbox','tasks','history'];
  const tool=(name,title,attrs)=>button('heron',icon(name),`aria-label="${title}" title="${title}" ${attrs}`);
  return `<main id="main" class="live">
    <h1 class="visually-hidden">${t('Élő bemutató','Live demo')} – Delvane Business</h1>
    <div class="playground">
      <aside class="director">
        <div class="modes" role="group" aria-label="${t('Bemutató módja','Demo mode')}">
          ${button('heron',icon('play')+t('Vezetett','Guided'),'data-mode="guided" aria-pressed="true"')}
          ${button('heron',icon('layers')+t('Szabad','Explore'),'data-mode="free" aria-pressed="false"')}
        </div>
        <div id="prompt"></div>
        <div class="feedback visually-hidden" aria-live="polite" aria-atomic="true"></div>
        <div class="finish" hidden>${link('shift',t('Árazás','Pricing'),'pricing')}</div>
        ${tool('sync',t('Újrakezdés','Restart'),'id="reset"')}
      </aside>
      <section class="business" aria-label="Delvane Business">
        <div class="app-tools"><strong><i>${mark}</i>Delvane</strong>
          <div class="tools-group">
            <label class="site-pick">${icon('building')}<select id="property" aria-label="${t('Szálláshely','Property')}"></select></label>
            ${tool('bell',tabs[4],'data-open="4"')}
            ${tool('layers',tabs[3],'data-open="3"')}
            ${tool('calendar',tabs[1],'data-open="1"')}
          </div>
          <span class="user">${icon('people')}<span>${t('Tulajdonos','Owner')}</span></span>
        </div>
        <div class="desk">
          <nav aria-label="${t('Az alkalmazás nézetei','App views')}">${tabs.map((tab,i)=>tool(symbols[i],tab,`data-tab="${i}" aria-pressed="${!i}"`)).join('')}</nav>
          <div class="workspace">
            <div class="app-caption">${t('Bemutató · Fiktív adatok','Demo · Sample data')}<span class="property-name"></span></div>
            <div class="workspace-title"><div><h2>${tabs[0]}</h2><time></time></div>
              <div class="today-views" hidden>${button('heron','Autopilot','data-panel="core" aria-pressed="true"')}${button('heron',t('24 óra','24 hours'),'data-panel="forecast" aria-pressed="false"')}</div>
              <label class="find">${icon('search')}<input id="finder" type="search" maxlength="80" placeholder="${t('Keresés…','Search…')}" aria-label="${t('Keresés a szálláshelyen','Search property')}"></label></div>
            <div class="app-data">
              <article><h3>Delvane Autopilot</h3>
                <p>${t('A Delvane Business interaktív bemutatójában egy kitalált foglalást követhetsz végig. A vendég vonata késik. Nézd meg, hogyan változik az érkezési idő, milyen választ kap a vendég, és mikorra készül el a lakás.', 'Follow a fictional reservation in the Delvane Business demo. A train is delayed. See the revised arrival, the message the guest receives and the turnover schedule.')}</p>
              </article>
            </div>
          </div>
        </div>
        <div class="spot" hidden aria-hidden="true"></div>
      </section>
      <template id="symbols">${['door','exit','clean','id','arrow','time','settings','history','calendar','chat','bolt','tasks','check','back','key'].map(n=>`<span data-symbol="${n}">${icon(n)}</span>`).join('')}</template>
    </div>
    <noscript>${t('A bemutatóhoz engedélyezd a JavaScriptet.','Enable JavaScript to run the demo.')}</noscript>
  </main>`;
};
