(function edition(){
  const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
  const reduced=matchMedia('(prefers-reduced-motion: reduce)'),en=document.documentElement.lang==='en',root=document.documentElement;
  const tr=(hu,eng)=>en?eng:hu;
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
})();
  const story=q('.story');
  if(story){
    const pin=q('.story-pin'),device=q('.device'),stage=q('.device-stage'),steps=all('[data-step]'),views=all('[data-view]'),texts=all('[data-narrative]');
    let current=0,busy=false,motion,lastY=window.scrollY;
    const pinned=()=>getComputedStyle(pin).position==='sticky';
    function select(n){
      if(n===current)return;
      const direction=Math.sign(n-current);current=n;
      steps.forEach((b,i)=>{b.setAttribute('aria-pressed',String(i===n));views[i].hidden=texts[i].hidden=i!==n});
      motion?.cancel();
      if(window.anime&&!reduced.matches)motion=window.anime.animate(device,{rotate:[direction*2-3,-3],translateY:[direction*8,0],duration:270,ease:'outCubic'});
      else device.removeAttribute('style');
    }
    function go(n){
      select(n);
      if(pinned()){
        const start=story.getBoundingClientRect().top+window.scrollY;
        window.scrollTo({top:start+(story.offsetHeight-pin.offsetHeight)*n/2,behavior:'instant'});
      }
    }
    steps.forEach((b,i)=>{b.addEventListener('click',()=>go(i));b.addEventListener('keydown',e=>{
      if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
      e.preventDefault();const next=e.key==='Home'?0:e.key==='End'?2:(i+(e.key==='ArrowRight'?1:2))%3;go(next);steps[next].focus({preventScroll:true});
    })});
    function sync(){
      busy=false;if(!pinned())return;
      const range=story.offsetHeight-pin.offsetHeight;
      if(range>0)select(Math.max(0,Math.min(2,Math.round(-story.getBoundingClientRect().top*2/range))));
    }
    function request(){if(!busy){busy=true;requestAnimationFrame(sync)}}
    window.addEventListener('scroll',()=>{if(window.scrollY!==lastY){lastY=window.scrollY;request()}},{passive:true});
    window.addEventListener('resize',request);reduced.addEventListener('change',()=>{motion?.cancel();device.removeAttribute('style');request()});sync();
    let touch;
    stage.addEventListener('touchstart',e=>{touch=[e.changedTouches[0].clientX,e.changedTouches[0].clientY]},{passive:true});
    stage.addEventListener('touchend',e=>{if(!touch)return;const dx=e.changedTouches[0].clientX-touch[0],dy=e.changedTouches[0].clientY-touch[1];if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.5)go(Math.min(2,Math.max(0,current+(dx<0?1:-1))));touch=null},{passive:true});
  }
  const canvas=q('#room-chart');
  if(canvas){
    const keys=all('[data-report]'),reading=q('#room-reading'),stateNames=[tr('takarításra vár','awaiting cleaning'),tr('takarítás alatt','being cleaned'),tr('átadható','ready for arrival')];
    const schedule=[[0,0,2],[1,0,2],[2,1,2]];
    let index=0,chart,frame,previousStates=null;
    let particles=new Set();
    if(window.echarts){
      const Door=echarts.graphic.extendShape({shape:{x:0,y:0,w:0,h:20},buildPath(ctx,s){
        const cap=Math.min(11,s.w*.22);ctx.moveTo(s.x,s.y);ctx.lineTo(s.x+s.w-cap,s.y);ctx.lineTo(s.x+s.w,s.y+s.h/2);ctx.lineTo(s.x+s.w-cap,s.y+s.h);ctx.lineTo(s.x,s.y+s.h);ctx.closePath();
      }});echarts.graphic.registerShape('roomTransfer',Door);chart=echarts.init(canvas,null,{renderer:'svg'});
    }
    function render(animate){
      const states=schedule[index],label=keys[index].textContent.trim();
      keys.forEach((b,i)=>b.setAttribute('aria-pressed',String(index===i)));
      const decisions=[tr('A vendégek kijelentkeztek. Két szoba takarításra vár, egy már kész.','After checkout two rooms await cleaning and one is ready.'),tr('Anna a 04-esben takarít. A Delvane már elküldte a vendégnek, hol hagyhatja a csomagjait.','Anna is cleaning room 04. Delvane has sent the luggage drop-off details.'),tr('A 04-es szoba elkészült, a vendég megkapta a bejutási útmutatót.','Room 04 is ready and the guest has received the entry instructions.')];
      q('#owner-decision').textContent=decisions[index];
      reading.textContent=label+' — '+states.map((v,i)=>'0'+(i+4)+' '+stateNames[v]).join(', ')+'.';
      if(!chart)return;
      chart.resize();
      const nextParticles=new Set();
      const width=canvas.clientWidth,height=canvas.clientHeight,origin=39,right=width>550?155:6,extent=Math.max(64,width-origin-right),gap=height/3,h=Math.min(27,gap*.45),nodes=[];
      states.forEach((v,i)=>{
        const y=gap*(i+.5)-h*.5,w=extent*[.16,.56,1][v],fill=['#99ad9d','#accd91','#e5fa80'][v];
        nodes.push({id:'label'+i,type:'text',x:0,y:y+6,style:{text:'0'+(4+i),fill:'#f3f7ee',font:'14px monospace'}},{id:'track'+i,type:'line',shape:{x1:origin,y1:y+h*.5,x2:origin+extent,y2:y+h*.5},style:{stroke:'#6b8272',lineDash:[2,4]}},{id:'room'+i,type:'roomTransfer',shape:{x:origin,y,w,h},transition:['shape'],style:{fill}});
        if(right>10)nodes.push({id:'value'+i,type:'text',x:origin+extent+12,y:y+6,style:{text:stateNames[v],fill:'#d9e8d9',font:'13px sans-serif'}});
        if(animate&&!reduced.matches&&previousStates?.[i]!==v)for(let j=0;j<4;j++){
          const id=`particle${i}-${j}`;nextParticles.add(id);
          nodes.push({id,type:'circle',silent:true,x:origin+w-5,y:y+h/2,shape:{r:2},style:{fill:'#ecffca',opacity:0},keyframeAnimation:{duration:360,delay:j*19,keyframes:[{percent:0,x:origin+w-7,y:y+h/2,style:{opacity:.85}},{percent:1,x:origin+w+8+j*3,y:y+h/2+(j-1.5)*10,style:{opacity:0}}]}});
        }
      });
      for(const id of particles)if(!nextParticles.has(id))nodes.push({id,$action:"remove"});
      particles=nextParticles;previousStates=states;
      chart.setOption({animation:!reduced.matches,animationDurationUpdate:260,graphic:{elements:nodes}});
    }
    keys.forEach((b,i)=>b.addEventListener('click',()=>{if(i!==index){index=i;render(true)}}));
    const resize=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>render(false))};
    window.addEventListener('resize',resize);reduced.addEventListener('change',resize);render(false);
  }
  const form=q('#demo-form');
  if(form){
    const status=q('#form-status'),send=form.querySelector('[type=submit]');let pending=false,previous='',requestId='';
    form.addEventListener('submit',async e=>{
      e.preventDefault();if(pending||!form.reportValidity())return;
      const fields=Object.fromEntries(new FormData(form));
      const topic=form.querySelector('[name=scenario]:checked');
      if(topic)fields.notes=[topic.dataset.topic,fields.notes].filter(Boolean).join('\n').slice(0,1500);
      delete fields.scenario;
      const payload=JSON.stringify(fields);
      if(previous!==payload){previous=payload;requestId=crypto.randomUUID?.()||''}
      pending=true;send.disabled=true;status.textContent=tr('Küldés folyamatban…','Sending…');
      try{
        const response=await fetch(form.action,{method:'POST',headers:{'Content-Type':'application/json',...(requestId?{'Idempotency-Key':requestId}:{})},body:payload,signal:AbortSignal.timeout(15000)});
        const result=await response.json();if(!response.ok||!result.ok)throw Error();
        status.textContent=result.preview?tr('A kérés működik. A helyi előnézet nem küld e-mailt.','The request works. This local preview does not send email.'):tr('Megkaptuk a kérésed. E-mailben jelentkezünk.','Your request was received. We’ll follow up by email.');form.reset();previous='';
        form.dispatchEvent(new Event('visit-complete'));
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