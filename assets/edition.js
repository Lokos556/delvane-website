(function edition(){
  const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
  const en=document.documentElement.lang==='en';
  const tr=(hu,eng)=>en?eng:hu;
  // Don't animate a partially loaded strip. Near the footer only, ask
  // for every captured screen, including the duplicate at the loop seam.
  const strip=q('.estate-track');
  const still=matchMedia('(prefers-reduced-motion: reduce)');
  const motion=q('.estate-motion');
  let near=false,visible=false,loading=false,paused=false;
  motion.addEventListener('click',()=>{
    paused=!paused;
    motion.classList.toggle('paused',paused);
    motion.setAttribute('aria-label',paused
      ?tr('A képernyőváltás folytatása','Resume phone slideshow')
      :tr('A képernyőváltás szüneteltetése','Pause phone slideshow'));
    play();
    // Stop on a sharp, complete handset even in the middle of a transition.
    if(paused){
      const animations=strip.getAnimations();
      const rise=animations.find(a=>a.animationName==='estate-track-rise');
      if(!rise)return;
      const interval=rise.effect.getTiming().duration/8;
      const frame=Math.round(rise.currentTime/interval);
      for(const a of animations)a.currentTime=frame*interval;
    }
  });
  async function prepare(){
    if(!near||loading)return;
    loading=true;
    const landscape=all('.estate-photo image[data-src]');
    if(landscape.length){
      const cover=new Image();
      // The SVG uses "slice", so the source must also cover the portrait height.
      const box=landscape[0].ownerSVGElement;
      const slot=Math.ceil(Math.max(box.clientWidth,box.clientHeight*1197/786));
      cover.sizes=slot+'px';
      cover.srcset=landscape[0].dataset.avif;
      const install=()=>landscape.forEach(node=>{
        node.setAttribute('href',cover.currentSrc);
        node.removeAttribute('data-src');
      });
      cover.decode().then(install,()=>{
        cover.removeAttribute('srcset');
        cover.src=landscape[0].dataset.src;
        cover.decode().then(install).catch(()=>{});
      });
    }
    const images=all('.pocket-capture');
    if(still.matches){images[0].loading='eager';loading=false;return}
    try{
      await Promise.all(images.map(img=>{img.loading='eager';return img.decode()}));
      strip.classList.add('ready');
      play();
    }catch{
      // Keep a complete static device even if one of the screens failed.
      const first=images.find(img=>img.naturalWidth);
      if(first&&!images[0].naturalWidth)images[0].src=first.src;
      loading=false;
    }
  }
  function play(){
    motion.hidden=still.matches||!strip.classList.contains('ready');
    strip.classList.toggle('playing',visible&&!document.hidden&&!motion.hidden&&!paused);
  }
  if('IntersectionObserver' in window){
    new IntersectionObserver(([entry])=>{
      near=entry.isIntersecting;
      prepare();
    },{rootMargin:'1100px 0px'}).observe(q('#footer'));
    new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;play()}).observe(q('#footer'));
  }else{near=visible=true;prepare()}
  still.addEventListener('change',()=>{prepare();play()});
  document.addEventListener('visibilitychange',play);
  (function installNavigation(){
  const trigger=document.getElementById('menu-toggle');
  const dialog=document.getElementById('site-menu');
  const closeButton=document.getElementById('menu-close');
  const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
  const rows=[...dialog.querySelectorAll('.drawer-head,.drawer-group p,.drawer-group li,.drawer-foot')];
  let motion=[],destination;
  function resetMotion(){
    motion.forEach(animation=>animation.cancel());
    motion=[];
    dialog.style.removeProperty('--fade-delay');
  }
  function finish(){
    resetMotion();
    dialog.classList.remove('is-open');
    if(dialog.open)dialog.close();
    document.documentElement.classList.remove('drawer-open');
    trigger.setAttribute('aria-expanded','false');
    const link=destination;
    destination=null;
    if(link)link.click();
  }
  function open(){
    destination=null;
    if(!dialog.open){
      dialog.showModal();
      document.documentElement.classList.add('drawer-open');
      dialog.scrollTop=0;
      const distance=dialog.offsetWidth;
      if(!reducedMotion.matches&&dialog.animate){
        // Equal timelines let every row retrace its path even on an early reversal.
        const step=36;
        motion=rows.map((row,i)=>row.animate(
          [{transform:'translateX('+distance+'px)'},{transform:'none'}],
          {duration:360,delay:i*step,endDelay:(rows.length-1-i)*step,
           easing:'cubic-bezier(.4,0,.22,1)',fill:'both'}
        ));
      }
    }else if(!dialog.classList.contains('is-open')){
      motion.forEach(animation=>animation.reverse());
    }
    dialog.classList.add('is-open');
    trigger.setAttribute('aria-expanded','true');
    closeButton.focus({preventScroll:true});
  }
  function close(link){
    if(!dialog.open||!dialog.classList.contains('is-open'))return;
    destination=link;
    const elapsed=motion[0]?.currentTime;
    if(!elapsed||reducedMotion.matches){finish();return}
    dialog.style.setProperty('--fade-delay',Math.max(0,elapsed-260)+'ms');
    dialog.classList.remove('is-open');
    const closing=motion;
    closing.forEach(animation=>animation.reverse());
    Promise.all(closing.map(animation=>animation.finished)).then(()=>{
      if(motion===closing&&!dialog.classList.contains('is-open'))finish();
    },()=>{}); // Cancelling on a motion preference change rejects finished.
  }
  function toggle(){if(dialog.classList.contains('is-open'))close();else open()}
  trigger.addEventListener('click',open);
  closeButton.addEventListener('click',toggle);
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
  reducedMotion.addEventListener('change',()=>{
    if(!reducedMotion.matches||!dialog.open)return;
    if(dialog.classList.contains('is-open'))resetMotion();
    else finish();
  });
  window.addEventListener('pagehide',()=>{destination=null;finish()});
  dialog.addEventListener('click',event=>{
    const link=event.target.closest('a[href]');
    if(!dialog.open||!link||event.defaultPrevented||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    if(!motion.length){finish();return}
    event.preventDefault();
    close(link);
  });
  })();
  // The page links and the section rail measure the same point in the viewport.
  const mast=q('.mast'),rail=q('.rail'),menu=all('a[data-page-link]'),stops=all('[data-section]').map(link=>({link,target:document.getElementById(link.dataset.section)}));
  const drawerLinks=new Set(all('#navlinks [data-page-link]'));
  const drawerSections=new Set([...drawerLinks].map(link=>link.dataset.pageLink));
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
    const mainId=id==='pricing'?'pricing':'index';
    const drawerId=drawerSections.has(id)?id:'index';
    for(const link of menu){
      const on=link.dataset.pageLink===(drawerLinks.has(link)?drawerId:mainId);
      if(on)link.setAttribute('aria-current',link.dataset.pageLink==='index'?'page':'location');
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
    const status=q('#form-status'),send=form.querySelector('[type=submit]');let pending=false;
    form.addEventListener('submit',async e=>{
      e.preventDefault();if(pending||!form.reportValidity())return;
      const fields=Object.fromEntries(new FormData(form));
      window.delvaneEvent('contact_click');
      const payload=JSON.stringify(fields);
      pending=true;send.disabled=true;status.dataset.state='pending';status.textContent=tr('Küldés folyamatban…','Sending…');
      try{
        const response=await fetch(form.action,{method:'POST',headers:{'Content-Type':'application/json'},body:payload,signal:AbortSignal.timeout(15000)});
        if(response.status===400){
          status.dataset.state='failed';
          status.textContent=tr('Ellenőrizd a neved, az e-mail-címed és a válaszaidat.','Check your name, email address and answers.');
          return;
        }
        if(response.status===429||response.status===503){
          status.dataset.state='failed';
          status.textContent=response.status===429
            ?tr('Túl sok kérés érkezett. Próbáld újra 10 másodperc múlva.','Too many requests. Try again in 10 seconds.')
            :tr('Az űrlap most nem elérhető. Írj a hello@delvane.app címre.','The form is temporarily unavailable. Email hello@delvane.app.');
          return;
        }
        const result=await response.json();if(!response.ok||!result.ok)throw Error();
        status.dataset.state='sent';status.textContent=result.preview?tr('A kérés működik. A helyi előnézet nem küld e-mailt.','The request works. This local preview does not send email.'):tr('Megkaptuk a kérésed. E-mailben jelentkezünk.','Your request was received. We’ll follow up by email.');form.reset();
        if(!result.preview)window.delvaneEvent('contact_sent');
      }catch{status.dataset.state='failed';status.textContent=tr('A küldés nem sikerült. Próbáld újra, vagy írj a hello@delvane.app címre.','Couldn’t send your request. Try again or email hello@delvane.app.')}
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

// A reversible entrance for each scene. Geometry comes from static containers,
// never from a child being scaled or translated by the animation.
(function scrollScenes(){
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  if(!Element.prototype.animate)return;
  const scenes=[];
  const one=selector=>document.querySelector(selector);
  function scene(selector,build,mode='enter'){
    const anchor=one(selector);
    if(!anchor)return;
    const tracks=[];
    function track(node,frames,delay=0,end=1){
      if(!node)return;
      const effect=new KeyframeEffect(node,frames,{duration:1000,fill:'both',easing:mode==='scrub'?'cubic-bezier(.42,.04,.5,1)':'cubic-bezier(.38,.03,.28,1)'});
      tracks.push({node,delay,end,animation:new Animation(effect,document.timeline),last:-1,progress:0});
    }
    const each=(target,fn)=>anchor.querySelectorAll(target).forEach(fn);
    const add=(target,...args)=>track(anchor.querySelector(target),...args);
    build(add,each,track);
    scenes.push({anchor,tracks,mode});
  }
  const rise={translate:['0 100px','0 0'],opacity:[.12,1]};
  const fan=(angle,slide)=>({transform:['perspective(1100px) translateX('+slide+'%) rotateY('+angle+'deg) scale(.75)','perspective(1100px) translateX(0) rotateY(0deg) scale(1)']});
  scene('#top',add=>{
    add('.opening-copy',{translate:['0 0','0 -16svh'],scale:[1,.8],opacity:[1,0]});
  });
  scene('#burden',(add,each,track)=>{
    add('h2',{clipPath:['inset(0 100% 0 0)','inset(0 0% 0 0)'],translate:['-9% 0','0 0']},0,.76);
    add('.paperwork',{opacity:[.3,1]},0,.9);
    each('.paperwork div',(n,i)=>track(n,{
      transform:['translateY('+(156-98*i)+'%) rotate('+(i-1)*11+'deg) scale('+(1-i*.1)+')','translateY(0) rotate(0deg) scale(1)']},.065*i,.76+.12*i));
  });
  scene('#autopilot .emblem',add=>{
    add('svg',[
      {transform:'perspective(750px) rotateY(-78deg) scale(.42)'},
      {transform:'perspective(750px) rotateY(8deg) scale(1.09)',offset:.78},
      {transform:'perspective(750px) rotateY(0deg) scale(1)'}
    ]);
  },'scrub');
  scene('#autopilot',add=>{
    add('h2',{translate:['18% 0','0 0'],opacity:[.1,1]},.15,.85);
    add('p',rise,.3);
  });
  scene('#features',add=>{
    add(':scope > figure',{clipPath:['inset(24% 38% round 180px)','inset(0% 0% round 0px)']});
    add(':scope > figure img',{scale:[1.36,1]});
    add(':scope > figure .credit',{opacity:[0,1]},.8);
  },'scrub');
  scene('#features .journey-rows',(add,each,track)=>{
    each('article',(n,i)=>track(n,{translate:['28% 0','0 0'],opacity:[0,1]},i*.045,.82+i*.045));
  });
  scene('#compare',add=>{
    add('.switcher',{scale:[.6,1],translate:['0 -35px','0 0']},0,.72);
  });
  scene('#compare .paths',add=>{
    add('article:first-child',fan(48,38));
    add('article:last-child',fan(-48,-38),.09);
  });
  scene('#roi',(add,each,track)=>{
    each('.inputs > label',(n,i)=>track(n,{clipPath:['inset(-10px 100% -10px 0)','inset(-10px -8px -10px 0)']},i*.06,.82+i*.06));
  });
  scene('#roi .results',add=>{
    add('.gauge',{scale:[.72,1],rotate:['-7deg','0deg']});
    add('.time-chart',{clipPath:['inset(0 100% 0 0)','inset(0 0% 0 0)']},.1,.94);
    add('.money',{transform:['perspective(450px) rotateX(-86deg)','perspective(450px) rotateX(0deg)']},.34);
  });
  scene('#tour',add=>{
    add('.tour-device',{scale:[.52,1],rotate:['-9deg','0deg'],opacity:[.1,1]},0,.93);
  },'scrub');
  scene('#connections',(add,each,track)=>{
    add('h2',{translate:['0 65px','0 0']});
    each('details',(n,i)=>track(n,{transform:['perspective(750px) rotateX(-83deg) translateZ(-90px)','perspective(750px) rotateX(0deg) translateZ(0px)']},i*.14,.72+i*.14));
  });
  scene('#experience',add=>add('h2',rise,0,.78));
  scene('#experience .pair',add=>{
    add('.handset:first-child',{translate:['62% 44%','0 0'],rotate:['16deg','0deg']});
    add('.handset:last-child',{translate:['-60% 52%','0 0'],rotate:['-19deg','0deg']},.13);
  },'scrub');
  scene('#pricing',(add,each,track)=>{
    add('.quote',{clipPath:['inset(42% 34% round 140px)','inset(-10% -10% round 28px)']},0,.76);
    each('[data-step="0"] .answers button',(n,i)=>track(n,{translate:['0 88px','0 0'],rotate:[(i-1.5)*12+'deg','0deg']},.18+i*.06,.82+i*.06));
  });
  scene('#faq',(add,each,track)=>{
    add('h2',{scale:[1.26,1],translate:['14% 0','0 0']});
    each('details',(n,i)=>track(n,{translate:[(i%2?'-':'')+'16% 0','0 0'],opacity:[0,1]},i*.022,.8+i*.022));
  });
  scene('#footer',add=>{
    add('.estate-view',{clipPath:['inset(0 16% 0 16% round 120px)','inset(0 0% 0 0% round 0px)']});
    add('.estate-photo',{scale:[1.19,1]});
    add('.estate-invite',{translate:['0 85px','0 0'],opacity:[0,1]},.17);
    add('.estate-devices',{translate:['0 42%','0 0']});
    add('.estate-links',rise,.24);
  },'scrub');
  let frame=0;
  const clamp=x=>Math.min(1,Math.max(0,x));
  // Read layout positions before writing any animation frames. offsetTop
  // excludes our transforms, so moving a row cannot retrigger its entrance.
  function layoutTop(node){
    let top=0;
    for(let n=node;n;n=n.offsetParent)top+=n.offsetTop;
    return top;
  }
  let previous=0;
  function paint(now=performance.now()){
    frame=0;
    const height=innerHeight;
    const dt=Math.min(48,Math.max(0,now-previous));
    previous=now;
    const remaining=Math.max(0,document.documentElement.scrollHeight-height-scrollY);
    const positions=scenes.map(({anchor,tracks,mode})=>{
      const {top:y,bottom}=anchor.getBoundingClientRect();
      if(mode==='enter'&&anchor.id!=='top'&&y<height&&bottom>0){
        const origin=layoutTop(anchor);
        for(const track of tracks)track.top=y+layoutTop(track.node)-origin;
      }else for(const track of tracks)track.top=y;
      return {y,bottom};
    });
    let moving=false;
    scenes.forEach(({anchor,tracks,mode},i)=>{
      const {y,bottom}=positions[i];
      const hero=anchor.id==='top';
      const settled=reduced.matches||(anchor!==document.activeElement&&anchor.contains(document.activeElement));
      // Large scenes unfold through the middle of the viewport. A short
      // footer must still reach its final pose at the end of the document.
      const tour=anchor.id==='tour';
      const start=height*(tour ? .61 : .77);
      const finish=anchor.id==='footer'?Math.max(height*.23,y-remaining):height*(tour ? .04 : .26);
      const scrub=remaining<1?1:clamp((start-y)/Math.max(1,start-finish));
      for(const track of tracks){
        const {animation,delay,end}=track;
        let target;
        if(hero)target=clamp(-y/(height*.94));
        else if(mode==='scrub')target=scrub;
        else{
          // Text and controls finish opening even when the visitor stops.
          // Hysteresis keeps a small change of direction from flashing rows.
          const threshold=track.node.classList.contains('money') ? .91 : .8;
          if(track.top<height*threshold||remaining<1)track.open=true;
          else if(track.top>height*.92)track.open=false;
          target=track.open?1:0;
        }
        const snap=settled||hero||y>=height||bottom<=0;
        const step=dt/(mode==='scrub'?590:720);
        const delta=target-track.progress;
        if(snap||Math.abs(delta)<=step)track.progress=target;
        else{track.progress+=Math.sign(delta)*step;moving=true}
        // Keep offscreen copy in its normal rendered state until its entrance.
        const t=settled||y>=height||bottom<=0?-1:clamp((track.progress-delay)/(end-delay));
        if(t===track.last)continue;
        track.last=t;
        if(t<0||(hero?t===0:t===1))animation.cancel();
        else animation.currentTime=t*1000;
      }
    });
    if(moving)queue();
  }
  function queue(){if(!frame)frame=requestAnimationFrame(paint)}
  for(const name of ['scroll','resize','pageshow','focusin','focusout'])addEventListener(name,queue,{passive:true});
  reduced.addEventListener('change',queue);
  new ResizeObserver(queue).observe(document.body);
  paint();
})();
