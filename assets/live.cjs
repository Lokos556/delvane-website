'use strict';
module.exports=function live({t,mark,button,link}){
  const tabs=[t('Ma','Today'),t('Naptár','Calendar'),t('Üzenetek','Inbox'),t('Feladatok','Tasks'),t('Előzmények','History')];
  return `<main id="main" class="live">
    <section class="live-intro">
      <div><h1>${t('Egy hétvége a Delvane-nel','A weekend with Delvane')}</h1>
      <p>${t('Te döntöd el, mi történjen a szálláson. Figyeld meg, mit intéz el közben az Autopilot.','Choose what happens at the property. Watch Autopilot take care of the details.')}</p></div>
      <div class="modes" role="group" aria-label="${t('Kipróbálás módja','Demo mode')}">
        ${button('heron',t('Vezetett bemutató','Guided tour'),'data-mode="guided" aria-pressed="true"')}
        ${button('heron',t('Szabad kipróbálás','Explore freely'),'data-mode="free" aria-pressed="false"')}
      </div>
    </section>
    <div class="playground">
      <aside class="director">
        <small>${t('Szimuláció fiktív adatokkal','Simulation with fictional data')}</small>
        <div id="prompt"></div>
        <div class="feedback" aria-live="polite" aria-atomic="true"></div>
        <div class="finish" hidden>${link('liquid',t('Ajánlatot kérek','Request a quote'),'contact')}</div>
        ${button('reveal',t('Újrakezdés','Reset demo'),'id="reset"')}
      </aside>
      <section class="business" aria-label="Delvane Business">
        <div class="app-tools"><strong>${mark} Delvane</strong>
          <select id="property" aria-label="${t('Szálláshely','Property')}"></select>
        </div>
        <div class="desk">
          <nav aria-label="${t('Az alkalmazás nézetei','App views')}">${tabs.map((tab,i)=>button('heron',tab,`data-tab="${i}" aria-pressed="${!i}"`)).join('')}</nav>
          <div class="workspace">
            <div class="workspace-title"><h2></h2><input id="finder" type="search" maxlength="80" placeholder="${t('Keresés…','Search…')}" aria-label="${t('Keresés a szálláshelyen','Search property')}"></div>
            <div class="app-data"></div>
          </div>
        </div>
      </section>
    </div>
    <noscript>${t('A szimulációhoz engedélyezd a JavaScriptet.','Enable JavaScript to run the simulation.')}</noscript>
    <div class="live-end">${link('shift',t('Érdekel az árazás','See pricing'),'pricing')}${link('reveal',t('Megtérülési kalkulátor','Estimate your time'),'roi')}</div>
  </main>`;
};
