(function demoVisit(){
  const form=document.querySelector('#demo-form');
  if(!form)return;
  const sections=[...form.querySelectorAll('[data-visit]')];
  const summary=form.querySelector('#visit-summary');
  const choose=form.querySelector('[data-next="1"]');
  const english=document.documentElement.lang==='en';
  const say=(hu,en)=>english?en:hu;
  let current=0;
  let played=null;
  const responses={
    calendar:[say('A péntek és a szombat a másik naptárban is elkelt. Vasárnapra már újra foglalható az apartman.','Friday and Saturday are now booked on the other calendar. Sunday is still open.'),say('A szombat és a vasárnap a másik naptárban is elkelt. Hétfőtől újra foglalható az apartman.','Saturday and Sunday are now booked on the other calendar. Monday is still open.')],
    letter:[say('„Igen! A kaputól balra van a vendégparkoló, ott megállhattok.”','“Yes! The guest parking is on the left of the gate.”'),say('„A hálózat neve Vendégház. A jelszót a nappaliban, a router melletti kártyán találod.”','“Look for the Guesthouse network. The password is on the card next to the router in the living room.”')],
    key:[say('„Fél tízkor is be tudsz jutni. A kulcsszéf a kiskapu mellett van. A kódot az érkezési útmutatódban találod.”','“You can get in at 9:30. The key box is beside the gate. Your arrival guide has the code.”'),say('„Éjfél után is be tudsz jutni. A kiskapu melletti széfben találsz kulcsot. A kód ott van az érkezési útmutatódban.”','“You can get in after midnight. Your key is in the box beside the gate. Your arrival guide has the code.”')]
  };
  function selectExample(){
    const choice=form.querySelector('[name=scenario]:checked');
    form.querySelectorAll('[data-round]').forEach(el=>{el.hidden=el.dataset.round!==choice?.value});
    form.querySelectorAll('[data-reply]').forEach(el=>{el.hidden=el.dataset.reply!==choice?.value||played===null});
    choose.hidden=played===null;
    return choice;
  }
  function show(step){
    current=step;
    sections.forEach((section,i)=>{section.hidden=i!==step});
    const choice=selectExample();
    if(step===2){
      const count=name=>form.elements[name].selectedOptions[0].textContent;
      const facts=say(count('units')+' kiadható szállásegység, '+count('team')+' fő.',count('units')+' bookable units, '+count('team')+' staff.');
      summary.textContent=choice?facts+' '+say('Ezzel kezdjük: ','We’ll start with: ')+choice.dataset.topic+'.':facts;
    }
    sections[step].querySelector('h2').focus();
  }
  form.addEventListener('change',e=>{if(e.target.name==='scenario'){
    played=null;form.querySelectorAll('[data-play]').forEach(b=>b.setAttribute('aria-pressed','false'));selectExample();
  }});
  form.addEventListener('click',e=>{
    const play=e.target.closest('[data-play]');
    if(play){
      const id=play.closest('[data-round]').dataset.round;
      played=Number(play.dataset.play);
      const reply=form.querySelector('[data-reply="'+id+'"]');
      for(const option of play.parentElement.children)option.setAttribute('aria-pressed',String(option===play));
      reply.querySelector('p').textContent=responses[id][played];
      if(id==='letter')reply.querySelector('strong').textContent=played?say('„Mi a Wi-Fi-jelszó?”','“What’s the Wi-Fi password?”'):say('„A kapu előtt parkolhatunk?”','“Can we park by the gate?”');
      if(id==='key')reply.querySelector('strong').textContent=say('Várható érkezés: ','Arrival time: ')+play.textContent.trim();
      if(id==='calendar')reply.querySelectorAll('.night-ledger i').forEach((day,k)=>day.classList.toggle('booked',k===played||k===played+1));
      selectExample();return;
    }
    const button=e.target.closest('[data-next],[data-skip],[data-back]');
    if(!button)return;
    if(button.hasAttribute('data-skip')){
      form.querySelectorAll('[name=scenario]').forEach(input=>{input.checked=false});
      played=null;show(1);return;
    }
    if(button.hasAttribute('data-back')){show(Number(button.dataset.back));return}
    for(const field of sections[current].querySelectorAll('select,input'))if(!field.reportValidity())return;
    show(Number(button.dataset.next));
  });
  form.addEventListener('submit',e=>{if(current!==2){e.preventDefault();e.stopImmediatePropagation()}},true);
  form.addEventListener('visit-complete',()=>{
    sections.forEach(el=>{el.hidden=true});
    form.classList.add('complete');form.querySelector('#form-status').focus();
  });
  selectExample();
})();
