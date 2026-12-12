(function edition(){
  const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
  const en=document.documentElement.lang==='en';
  const tr=(hu,eng)=>en?eng:hu;
  const loadLandscape=()=>all('.estate-photo image[data-src]').forEach(image=>{
    image.setAttribute('href',image.dataset.src);
    image.removeAttribute('data-src');
  });
  if('IntersectionObserver' in window){
    const footerObserver=new IntersectionObserver(entries=>{
      if(entries.some(entry=>entry.isIntersecting)){
        loadLandscape();
        footerObserver.disconnect();
      }
    },{rootMargin:'1400px 0px'});
    footerObserver.observe(q('#footer'));
  }else loadLandscape();
  (function installNavigation(){
  const trigger=document.getElementById('menu-toggle');
  const dialog=document.getElementById('site-menu');
  const closeButton=document.getElementById('menu-close');
  const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
  let closingTimer;
  function finish(){
    clearTimeout(closingTimer);
    dialog.classList.remove('is-open');
    if(dialog.open)dialog.close();
    document.documentElement.classList.remove('drawer-open');
    trigger.setAttribute('aria-expanded','false');
  }
  function open(){
    clearTimeout(closingTimer);
    if(!dialog.open){
      dialog.showModal();
      document.documentElement.classList.add('drawer-open');
      // Establish the slide's starting position before changing the end position.
      dialog.getBoundingClientRect();
    }
    dialog.classList.add('is-open');
    trigger.setAttribute('aria-expanded','true');
    closeButton.focus({preventScroll:true});
  }
  function close(){
    if(!dialog.open||!dialog.classList.contains('is-open'))return;
    dialog.classList.remove('is-open');
    if(reducedMotion.matches)finish();
    else closingTimer=window.setTimeout(finish,parseFloat(getComputedStyle(dialog).transitionDuration)*1000+80);
  }
  function toggle(){if(dialog.classList.contains('is-open'))close();else open()}
  trigger.addEventListener('click',open);
  closeButton.addEventListener('click',toggle);
  dialog.addEventListener('transitionend',event=>{
    if(event.target===dialog&&!event.pseudoElement&&event.propertyName==='transform'&&!dialog.classList.contains('is-open'))finish();
  });
  dialog.addEventListener('cancel',event=>{event.preventDefault();close()});
  let startedOutside=false;
  function outside(event){
    if(event.target!==dialog)return false;
    const box=dialog.getBoundingClientRect();
    return event.clientX<box.left||event.clientX>=box.right||event.clientY<box.top||event.clientY>=box.bottom;
  }
  dialog.addEventListener('pointerdown',event=>{startedOutside=outside(event)});
  dialog.addEventListener('click',event=>{if(startedOutside&&outside(event))close();startedOutside=false});
  dialog.addEventListener('keydown',event=>{
    if(event.key!=='Tab')return;
    const targets=dialog.querySelectorAll('button:not([disabled]),a[href]');
    const first=targets[0],last=targets[targets.length-1];
    if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus()}
    else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus()}
  });
  reducedMotion.addEventListener('change',()=>{if(dialog.open&&!dialog.classList.contains('is-open'))finish()});
  window.addEventListener('pagehide',finish);
  dialog.addEventListener('click',event=>{
    if(event.target.closest('a[href]'))finish();
  });
  })();
  // Only consented, coarse events. No form values, guest names or external requests.
  window.delvaneEvent=name=>{
    if(window.delvaneAnalyticsConsent===true)
      window.dispatchEvent(new CustomEvent('delvane:conversion',{detail:{name}}));
  };
  document.addEventListener('click',event=>{
    const a=event.target.closest('a[href]');
    if(a?.matches('[href^="mailto:"],[href$="#contact"]'))window.delvaneEvent('contact_click');
  });
  const form=q('#demo-form');
  if(form){
    const status=q('#form-status'),send=form.querySelector('[type=submit]');let pending=false,previous='',requestId='';
    form.addEventListener('submit',async e=>{
      e.preventDefault();if(pending||!form.reportValidity())return;
      const fields=Object.fromEntries(new FormData(form));
      window.delvaneEvent('contact_click');
      const payload=JSON.stringify(fields);
      if(previous!==payload){previous=payload;requestId=crypto.randomUUID?.()||''}
      pending=true;send.disabled=true;status.textContent=tr('Küldés folyamatban…','Sending…');
      try{
        const response=await fetch(form.action,{method:'POST',headers:{'Content-Type':'application/json',...(requestId?{'Idempotency-Key':requestId}:{})},body:payload,signal:AbortSignal.timeout(15000)});
        const result=await response.json();if(!response.ok||!result.ok)throw Error();
        status.textContent=result.preview?tr('A kérés működik. A helyi előnézet nem küld e-mailt.','The request works. This local preview does not send email.'):tr('Megkaptuk a kérésed. E-mailben jelentkezünk.','Your request was received. We’ll follow up by email.');form.reset();previous='';
        if(!result.preview)window.delvaneEvent('contact_sent');
      }catch{status.textContent=tr('A küldés nem sikerült. Próbáld újra, vagy írj a hello@delvane.app címre.','Couldn’t send your request. Try again or email hello@delvane.app.')}
      finally{pending=false;send.disabled=false}
    });
  }
})();

(function footerTap(){
  const link=document.querySelector('.estate-cta');
  if(!link)return;
  let touch=false,timer;
  link.addEventListener('pointerdown',e=>{touch=e.pointerType==='touch'});
  link.addEventListener('pointercancel',()=>{touch=false});
  link.addEventListener('click',e=>{
    if(!touch||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||!e.detail||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
    e.preventDefault();
    if(timer)return;
    link.classList.add('moving');
    timer=setTimeout(()=>location.assign(link.href),230);
  });
  window.addEventListener('pageshow',()=>{clearTimeout(timer);timer=null;touch=false;link.classList.remove('moving')});
})();