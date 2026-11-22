/* Localized, two-stage demo request. Draft contact details stay in memory. */
const demoExperience = (() => {
  const text = {
    hu: {
      title: 'Így működne nálad a Delvane.',
      lead: 'Mondd el, mekkora a szálláshelyed és kik dolgoznak veled. Ezek alapján készülünk a bemutatóra.',
      steps: ['Szálláshely', 'Kapcsolat'],
      counters: ['Kiadott egységek', 'A csapat létszáma, veled együtt'],
      units: 'egység', people: 'fő', next: 'Tovább a kapcsolathoz', back: 'Vissza',
      name: 'Név', email: 'E-mail-cím', notes: 'Mit néznél meg a bemutatón?', optional: '(nem kötelező)',
      purpose: 'Az adataidat a bemutató egyeztetéséhez használjuk.',
      send: 'Bemutató kérése', sending: 'Küldés…',
      success: 'Megkaptuk a kérésedet.', reply: 'A megadott e-mail-címen keressük meg az időpont egyeztetéséhez.',
      failure: 'A kérést most nem sikerült elküldeni. Próbáld újra, vagy írj a hello@delvane.app címre.',
      invalid: 'Ellenőrizd a megadott adatokat, majd próbáld újra.',
    },
    en: {
      title: 'See Delvane with your own setup.',
      lead: 'Tell us how many rentals you run and who works with you. We’ll use that to tailor the demo.',
      steps: ['Your rentals', 'Contact'],
      counters: ['Rental units', 'People on your team, including you'],
      units: 'units', people: 'people', next: 'Continue to contact details', back: 'Back',
      name: 'Name', email: 'Email address', notes: 'What would you like to see?', optional: '(optional)',
      purpose: 'We use these details to arrange your demo.',
      send: 'Request a demo', sending: 'Sending…',
      success: 'We received your request.', reply: 'We’ll email you to arrange a time.',
      failure: 'Your request could not be sent. Try again or write to hello@delvane.app.',
      invalid: 'Check your details and try again.',
    },
  };
  const ranges = [
    { name: 'units', max: 50 },
    { name: 'team', max: 20 },
  ];
  const draft = { units: '3', team: '2', name: '', email: '', notes: '', website: '' };
  let step = 0;
  let pending = false;
  let feedback = '';
  let lastRequest;
  const escape = value => value.replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[c]);

  function slider({name,max}, i, d) {
    const value = Number(draft[name]);
    const display = value === max ? value + '+' : value;
    return `<div class="demoSlider">
      <div><label for="demo-${name}">${d.counters[i]}</label><output for="demo-${name}" data-range-value="${name}">${display}</output></div>
      <input type="range" id="demo-${name}" name="${name}" min="1" max="${max}" value="${value}" style="--fill:${(value-1)/(max-1)*100}%">
      <div class="sliderBounds" aria-hidden="true"><span>1</span><span>${max}+</span></div>
    </div>`;
  }

  function panel(lang, icon) {
    const d = text[lang];
    if (step === 2) {
      return `<div class="demoSuccess" tabindex="-1">${icon('check')}<h3>${d.success}</h3><p>${d.reply}</p></div>`;
    }
    return `<ol class="demoSteps">${d.steps.map((label,i) => `<li ${step === i ? 'aria-current="step"' : ''}><span>0${i+1}</span>${label}</li>`).join('')}</ol>
      ${step === 0 ? ranges.map((range,i) => slider(range,i,d)).join('') : `
        <div class="contactFields">
          <label class="contactField">${d.name}<input name="name" required autocomplete="name" maxlength="100" value="${escape(draft.name)}"></label>
          <label class="contactField">${d.email}<input name="email" type="email" required autocomplete="email" maxlength="254" value="${escape(draft.email)}"></label>
          <label class="contactField">${d.notes} <small>${d.optional}</small><textarea name="notes" rows="3" maxlength="1500">${escape(draft.notes)}</textarea></label>
        </div>`}
      <div class="demoTrap" hidden><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></div>
      ${step === 1 ? `<p class="demoPurpose">${d.purpose}</p>` : ''}
      <div class="demoActions">
        ${step === 1 ? `<button type="button" data-demo-step="0" class="action back" ${pending ? 'disabled' : ''}>${d.back}</button>` : ''}
        <button type="${step === 0 ? 'button' : 'submit'}" ${step === 0 ? 'data-demo-step="1"' : ''} class="action primary" ${pending ? 'disabled' : ''}>${step === 0 ? d.next : pending ? d.sending : d.send}${icon('arrow')}</button>
      </div>
      <p class="demoFeedback" role="status">${feedback ? d[feedback] : ''}</p>`;
  }

  function render(lang, icon) {
    const d = text[lang];
    return `<section class="demoChapter" id="demo" aria-labelledby="demo-title">
      <div class="wrap demoLayout"><div class="demoIntro">
        <h2 id="demo-title">${d.title}</h2><p>${d.lead}</p>
        <div class="portfolio" aria-hidden="true">${Array.from({length:50}, (_,i) => `<i ${i < Number(draft.units) ? 'class="occupied"' : ''}></i>`).join('')}</div>
        <div class="demoReadout" aria-hidden="true">
          <span data-demo-summary="units">${draft.units}${draft.units === '50' ? '+' : ''}</span> ${d.units} <span class="readoutSeparator">/</span>
          <span data-demo-summary="team">${draft.team}${draft.team === '20' ? '+' : ''}</span> ${d.people}
        </div>
      </div><form class="demoForm" id="demo-form" method="post" action="/api/demo-request" aria-label="${d.send}">${panel(lang,icon)}</form></div>
    </section>`;
  }

  function connect(language, icon) {
    function refresh(focusSelector) {
      const form = document.querySelector('.demoForm');
      form.innerHTML = panel(language(),icon);
      if (focusSelector && form.getBoundingClientRect().bottom > 0) form.querySelector(focusSelector)?.focus();
    }

    document.addEventListener('click', event => {
      const button = event.target.closest('[data-demo-step]');
      if (!button || pending) return;
      step = Number(button.dataset.demoStep);
      feedback = '';
      refresh(step === 1 ? '[name="name"]' : '[name="units"]');
    });

    document.addEventListener('input', event => {
      const field = event.target;
      if (!field.closest('.demoForm') || !Object.hasOwn(draft,field.name)) return;
      draft[field.name] = field.value;
      if (field.type !== 'range') return;
      const atMax = field.value === field.max;
      const display = field.value + (atMax ? '+' : '');
      field.style.setProperty('--fill',(Number(field.value)-1)/(Number(field.max)-1)*100 + '%');
      field.closest('.demoSlider').querySelector('output').value = display;
      document.querySelector(`[data-demo-summary="${field.name}"]`).textContent = display;
      if (field.name === 'units') {
        document.querySelectorAll('.portfolio i').forEach((tile,i) => tile.classList.toggle('occupied',i < Number(field.value)));
      }
    });

    document.addEventListener('submit', async event => {
      const form = event.target;
      if (form.id !== 'demo-form') return;
      event.preventDefault();
      if (step !== 1 || pending) return;
      const fields = new FormData(form);
      for (const name of ['name', 'email', 'notes', 'website']) draft[name] = String(fields.get(name) ?? '');
      const payload = { ...draft, language: language() };
      const json = JSON.stringify(payload);
      if (lastRequest?.json !== json) lastRequest = { json, id: globalThis.crypto?.randomUUID?.() };
      pending = true;
      feedback = '';
      refresh();
      try {
        const response = await fetch(form.action, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', ...(lastRequest.id && { 'Idempotency-Key': lastRequest.id }) },
          body: json,
        });
        const result = await response.json();
        if (response.ok && result.ok === true) {
          step = 2;
          for (const key of ['name', 'email', 'notes', 'website']) draft[key] = '';
          lastRequest = undefined;
        } else {
          feedback = response.status === 400 ? 'invalid' : 'failure';
        }
      } catch {
        feedback = 'failure';
      } finally {
        pending = false;
        refresh(step === 2 ? '.demoSuccess' : '[type="submit"]');
      }
    });
  }

  return { render, connect };
})();
if (typeof module !== 'undefined') module.exports = demoExperience;
