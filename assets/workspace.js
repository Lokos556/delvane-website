/* Specialised product views share the same example stay records as the tour. */
function workspacePanel(d, view, selected, icon) {
  const hu = d === (typeof content === 'undefined' ? require('./copy.js') : content).hu;
  if (view === 1) {
    const days = hu ? ['P','Szo','V','H','K'] : ['Fri','Sat','Sun','Mon','Tue'];
    return `<div class="calendarStrip"><div class="calendarDays"><b>${hu?'Június':'June'}</b>${days.map((day,i)=>`<small>${day} ${12+i}</small>`).join('')}</div>${d.rows[1].map(([name,unit],i)=>`<div class="calendarLane"><small>${unit}</small><button data-booking="${i}" style="grid-column:2 / span ${[3,2,4][i]}" aria-expanded="${selected===i}">${name}</button></div>`).join('')}</div>`;
  }
  if (view === 2) {
    return `<label class="inboxSearch">${icon('inbox')}<input type="search" data-search placeholder="${hu?'Keresés az üzenetek között':'Search conversations'}" aria-label="${hu?'Keresés az üzenetek között':'Search conversations'}"></label><p class="empty" hidden>${hu?'Nincs találat.':'No matching conversations.'}</p>`;
  }
  if (view === 5) {
    const steps=hu?['Távozás rögzítve','Feladat létrehozva','Csapat értesítve']:['Checkout recorded','Task created','Team notified'];
    return `<div class="rulePath">${steps.map((s,i)=>`<span>${icon(['calendar','ops','team'][i])}${s}</span>`).join('<i aria-hidden="true">→</i>')}</div>`;
  }
  return '';
}
if (typeof module !== 'undefined') module.exports = workspacePanel;
