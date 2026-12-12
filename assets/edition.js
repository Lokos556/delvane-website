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
  // The page links and the section rail measure the same point in the viewport.
  const mast=q('.mast'),rail=q('.rail'),menu=all('a[data-page-link]'),stops=all('[data-section]').map(link=>({link,target:document.getElementById(link.dataset.section)}));
  const touch=matchMedia('(hover:none), (pointer:coarse)');
  let last=0,frame=0,active,timeout,navigating;
  function showRail(show){
    clearTimeout(timeout);
    rail?.classList.toggle('expanded',show);
    if(show)timeout=setTimeout(()=>showRail(false),5400);
  }
  function locate(){
    frame=0;
    const y=Math.max(0,scrollY);
    mast.classList.toggle('compact',y>32);
    if(Math.abs(y-last)>5||y<30){
      mast.classList.toggle('away',y>last&&y>120&&!mast.matches(':focus-within')&&!(location.hash==='#pricing'&&q('#pricing')?.getBoundingClientRect().bottom>innerHeight*.38));
      last=y;
    }
    if(!rail)return;
    const bottom=y+innerHeight>=document.documentElement.scrollHeight-4;
    const current=bottom?stops.at(-1):stops.filter(s=>s.target.getBoundingClientRect().top<=innerHeight*.38).at(-1)||stops[0];
    if(navigating&&current!==navigating)return;
    navigating=null;
    selectLocation(current);
  }
  function selectLocation(current){
    if(current===active)return;
    active=current;
    const id=current.target.id;
    rail.classList.toggle('over-photo',id==='footer');
    for(const {link,target} of stops){
      if(target.id===id)link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    }
    for(const link of menu){
      const on=link.dataset.pageLink===(id==='top'?'index':id==='pricing'?'pricing':null);
      if(on)link.setAttribute('aria-current',id==='top'?'page':'location');
      else link.removeAttribute('aria-current');
    }
  }
  const queue=()=>{if(!frame)frame=requestAnimationFrame(locate)};
  addEventListener('scroll',queue,{passive:true});
  addEventListener('resize',queue);addEventListener('pageshow',queue);
  new ResizeObserver(queue).observe(document.body);
  mast.addEventListener('focusin',()=>mast.classList.remove('away'));
  document.addEventListener('pointermove',e=>{if(e.clientY<45)mast.classList.remove('away')},{passive:true});
  if(rail){
    document.addEventListener('pointerdown',e=>{if(!rail.contains(e.target))showRail(false)});
    document.addEventListener('keydown',e=>{if(e.key==='Escape')showRail(false)});
    rail.addEventListener('click',e=>{
      const a=e.target.closest('a');if(!a)return;
      if(e.detail&&touch.matches&&!rail.classList.contains('expanded')){
        e.preventDefault();showRail(true);return;
      }
      showRail(false);
      rail.classList.add('landed');
    });
    rail.addEventListener('pointermove',()=>rail.classList.remove('landed'));
    rail.addEventListener('pointerleave',()=>rail.classList.remove('landed'));
    const release=()=>{navigating=null;queue()};
    for(const name of ['wheel','touchstart','keydown','pointerdown','popstate','scrollend']){
      window.addEventListener(name,release,{passive:true});
    }
    rail.addEventListener('keydown',e=>{
      const i=stops.findIndex(s=>s.link===e.target);
      const n={ArrowUp:i-1,ArrowDown:i+1,Home:0,End:stops.length-1}[e.key];
      if(n!==undefined){e.preventDefault();stops[(n+stops.length)%stops.length].link.focus({preventScroll:true})}
    });
    document.addEventListener('click',e=>{
      const a=e.target.closest('a[data-page-link],a[data-section],a[href$="#pricing"],a[href$="#features"]');
      if(!a||e.defaultPrevented||e.metaKey||e.shiftKey||e.ctrlKey||e.altKey||a.pathname!==location.pathname)return;
      const section=document.getElementById(a.hash.slice(1)||'top');if(!section)return;
      e.preventDefault();
      if(location.hash!==a.hash)history.pushState(null,'',a.href);
      mast.classList.remove('away');
      section.setAttribute('tabindex','-1');section.focus({preventScroll:true});
      const stop=stops.find(s=>s.target===section);
      const instant=matchMedia('(prefers-reduced-motion:reduce)').matches;
      if(stop){
        selectLocation(stop);
        navigating=instant?null:stop;
        if(!instant)setTimeout(()=>{if(navigating===stop)release()},2200);
      }
      section.scrollIntoView({behavior:instant?'instant':'smooth'});
      if(instant)locate();
    });
  }
  locate();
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
