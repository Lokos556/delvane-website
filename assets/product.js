(function productInteractions(){
  const reduce=matchMedia('(prefers-reduced-motion:reduce)');
  const select=s=>document.querySelector(s);
  const selectAll=s=>Array.from(document.querySelectorAll(s));
  const en=document.documentElement.lang==='en';
  const tr=(hu,eng)=>en?eng:hu;
  const animate=(element,frames,options)=>!reduce.matches&&element?.animate(frames,options);
  function storage(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
  function store(key,value){try{localStorage.setItem(key,JSON.stringify(value))}catch{}}
  const hero=select('.product-hero');
  if(hero){
    const stage=select('.product-stage'),intro=select('.product-intro'),replay=select('#replay'),skip=select('#skip-opening');
    let running=[];
    function settle(){
      const skipped=document.activeElement===skip;
      document.documentElement.classList.remove('opening');intro.inert=false;
      running.forEach(a=>a.cancel());running=[];skip.hidden=true;replay.hidden=reduce.matches;
      if(skipped&&!replay.hidden)replay.focus({preventScroll:true});
    }
    function play(){
      settle();if(reduce.matches)return;
      intro.inert=true;replay.hidden=true;skip.hidden=false;
      running=[stage.animate([{clipPath:'inset(39% 39% 39% 39% round 12px)'},{clipPath:'inset(37% 37% 37% 37% round 12px)',offset:.16},{clipPath:'inset(0% 0% 0% 0% round 0px)'}],{duration:1220,easing:'cubic-bezier(.36,.02,.18,1)',fill:'both'}),intro.animate([{opacity:0,transform:'translateY(22px)'},{opacity:1,transform:'translateY(0)'}],{delay:380,duration:680,easing:'cubic-bezier(.17,.7,.2,1)',fill:'both'})];
      running[0].onfinish=settle;
    }
    if(document.documentElement.classList.contains('opening'))play();else settle();
    skip.addEventListener('click',settle);replay.addEventListener('click',()=>{play();if(!skip.hidden)skip.focus({preventScroll:true})});
    window.addEventListener('pagehide',settle);reduce.addEventListener('change',settle);
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&running.length)settle()});
  }
  document.addEventListener('pointerdown',e=>{const b=e.target.closest('.action');if(!b||e.pointerType==='mouse')return;b.classList.add('engaged');setTimeout(()=>b.classList.remove('engaged'),500)},{passive:true});
  const key='delvane-demo-topics-v1',namesKey='delvane-demo-questions-v1';
  const field=select('textarea[name=notes]');
  if(field&&!field.value){
    const ids=storage(key,[]),questions=storage(namesKey,{});
    if(Array.isArray(ids)&&questions){field.value=ids.map(id=>questions[id]?.[en?'en':'hu']).filter(Boolean).join('\n').slice(0,1500)}
  }
  const guide=select('.field-guide');if(!guide)return;
  const cards=new Map(selectAll('[data-case]').map(card=>[card.dataset.case,card]));
  const dialog=select('.guide-dialog'),target=select('#saved-topics'),digit=target.querySelector('.digit'),status=select('#guide-status');
  const initial=storage(key,[]),saved=new Set(Array.isArray(initial)?initial.filter(x=>cards.has(x)):[]);
  let current=null,lastFocus=null,transition=null,browserClose=false;
  const title=id=>cards.get(id).querySelector('h3 .act-label').textContent;
  const question=id=>cards.get(id).querySelector('template').content.querySelector('blockquote').textContent;
  function updateCount(previous){
    const count=saved.size;target.setAttribute('aria-label',tr('Mentett témák','Saved topics')+' ('+count+')');
    const next=document.createElement('b');next.textContent=count;digit.replaceChildren(next);
    if(reduce.matches||count===previous)return;
    const dir=count>previous?1:-1,old=document.createElement('b');old.className='old';old.textContent=previous;digit.append(old);
    animate(next,[{transform:`translateY(${dir*100}%)`},{transform:'none'}],{duration:320,easing:'cubic-bezier(.2,.75,.25,1)'});
    const gone=animate(old,[{transform:'none'},{transform:`translateY(${-dir*100}%)`}],{duration:320,fill:'forwards'});if(gone)gone.onfinish=()=>old.remove();
  }
  function syncButtons(){
    selectAll('[data-save]').forEach(b=>{const id=b.dataset.save;if(!cards.has(id))return;
      b.setAttribute('aria-pressed',String(saved.has(id)));b.querySelector('.save-label').textContent=saved.has(id)?tr('Mentve','Saved'):tr('Mentés','Save');
      b.setAttribute('aria-label',(saved.has(id)?tr('Eltávolítás','Remove'):tr('Mentés','Save'))+' — '+title(id))});
  }
  function bump(el){animate(el,[{scale:'1'},{scale:'1.09',offset:.45},{scale:'1'}],{duration:180})}
  function burst(el){
    if(reduce.matches)return;
    const r=el.getBoundingClientRect();
    for(let i=0;i<16;i++){const bit=document.createElement('i');bit.className='paper-bit';bit.setAttribute('aria-hidden','true');bit.style.cssText=`left:${r.left+r.width*.5}px;top:${r.top+r.height*.5}px;--bit:${['#dcec6d','#1f6445','#b8c9ac'][i%3]}`;(dialog.open?dialog:document.body).append(bit);const angle=i*Math.PI*2/16,x=Math.cos(angle)*(40+i%4*8),y=Math.sin(angle)*42;const a=bit.animate([{transform:'translate(0,0)',opacity:1},{transform:`translate(${x}px,${y-30}px) rotate(${i*29}deg)`,offset:.66,opacity:1},{transform:`translate(${x*1.1}px,${y+12}px) rotate(${i*32}deg)`,opacity:0}],{duration:520+i%3*35,easing:'ease-out'});a.onfinish=()=>bit.remove()}
  }
  function flight(source,destination,id,onLand){
    if(reduce.matches){onLand();return}
    const a=source.getBoundingClientRect(),b=destination.getBoundingClientRect();
    const token=document.createElement('span');token.className='flight-token';token.setAttribute('aria-hidden','true');token.textContent=title(id);
    const x=a.left,y=a.top,dx=b.left+b.width*.5-x,dy=b.top+b.height*.5-y;token.style.left=x+'px';token.style.top=y+'px';(dialog.open?dialog:document.body).append(token);
    const anim=token.animate([{transform:'translate(0,0) scale(.86)',opacity:.96},{transform:`translate(${dx*.53}px,${dy*.53-36}px) scale(.66)`,offset:.5,opacity:1},{transform:`translate(${dx}px,${dy}px) scale(.12)`,opacity:0}],{duration:460,easing:'cubic-bezier(.34,.02,.35,1)'});anim.onfinish=()=>{token.remove();onLand()};
  }
  function toggle(id,source){
    const prev=saved.size,added=!saved.has(id);if(added)saved.add(id);else saved.delete(id);
    store(key,[...saved]);syncButtons();updateCount(prev);
    const icon=source.querySelector('.save-icon');if(icon)bump(icon);
    status.textContent=(added?tr('Elmentve','Added to your topics'):tr('Eltávolítva','Removed'))+' — '+title(id);
    const milestone=added&&saved.size===cards.size&&!storage('delvane-agenda-complete-v1',false);
    if(milestone)store('delvane-agenda-complete-v1',true);
    if(!reduce.matches)navigator.vibrate?.(milestone?[10,40,16]:8);
    const dest=dialog.open?dialog.querySelector('.sheet-count'):target;
    if(dialog.open)dialog.querySelector('.sheet-count').textContent=tr('Mentett témák','Saved topics')+' ('+saved.size+')';
    if(added)flight(source,dest,id,()=>{bump(dest);if(milestone)burst(dest)});
    if(current?.mode==='saved')render(current);
  }
  const names=storage(namesKey,{})||{};
  cards.forEach((card,id)=>{names[id]={hu:card.dataset.questionHu,en:card.dataset.questionEn};});
  store(namesKey,names);
  const sheetCounter=document.createElement('span');sheetCounter.className='sheet-count';select('.guide-bar>span').replaceWith(sheetCounter);
  const sheet=select('.guide-sheet'),heading=select('#guide-title'),text=select('.guide-text'),dept=select('.guide-content small');
  const saveButton=dialog.querySelector('[data-save]'),readButton=dialog.querySelector('[data-read]'),demoButton=dialog.querySelector('.guide-actions a');
  function render(state){
    const {mode,id}=state;dialog.dataset.mode=mode;sheetCounter.textContent=tr('Mentett témák','Saved topics')+' ('+saved.size+')';
    text.replaceChildren();saveButton.hidden=mode==='saved';readButton.hidden=mode!=='peek';demoButton.hidden=mode!=='saved';
    if(mode==='saved'){
      dept.textContent=tr('A bemutatód','Your walkthrough');heading.textContent=tr('Mentett témák','Saved topics');
      if(!saved.size){const p=document.createElement('p');p.textContent=tr('Még nincs mentett témád. Válassz egy kérdést, amit a bemutatón feltennél.','Your list is empty. Save a question you want to ask at the walkthrough.');text.append(p)}
      saved.forEach(id=>{const row=document.createElement('div');row.className='saved-row';const label=document.createElement('span');label.textContent=question(id);row.append(label,cards.get(id).querySelector('[data-save]').cloneNode(true));text.append(row)});
    }else{
      const card=cards.get(id);dept.textContent=card.querySelector('.case-dept').textContent;heading.textContent=title(id);
      text.append(mode==='read'?card.querySelector('template').content.cloneNode(true):card.querySelector('.case-body>p').cloneNode(true));
      saveButton.dataset.save=id;readButton.dataset.read=id;
    }
    syncButtons();
  }
  function show(next,zoom){
    transition?.skipTransition();const previous=current;current=next;
    const id=next?.id||previous?.id,card=cards.get(id);
    function change(){
      if(!next){if(dialog.open)dialog.close();lastFocus?.focus({preventScroll:true});return}
      if(!dialog.open)dialog.showModal();render(next);dialog.scrollTop=0;
      dialog.querySelector('[data-guide-close]').focus({preventScroll:true});
    }
    if(!zoom||reduce.matches||!document.startViewTransition||!card){change();return}
    const from=dialog.open?sheet:card,to=next?sheet:card;
    from.style.viewTransitionName='guide-surface';
    const tx=document.startViewTransition(()=>{from.style.viewTransitionName='';change();to.style.viewTransitionName='guide-surface'});transition=tx;
    tx.finished.finally(()=>{if(transition===tx){to.style.viewTransitionName='';transition=null}});
  }
  function open(mode,id,source){if(!dialog.open)lastFocus=source;const next={mode,id};history.pushState({...history.state,delvaneGuide:next},'');show(next,mode==='read')}
  function close(){if(browserClose)return;if(history.state?.delvaneGuide){browserClose=true;history.back()}else show(null,current?.mode==='read')}
  window.addEventListener('popstate',e=>{browserClose=false;const next=e.state?.delvaneGuide||null;show(next,current?.mode==='read'||next?.mode==='read')});
  dialog.addEventListener('cancel',e=>{e.preventDefault();close()});dialog.addEventListener('click',e=>{if(e.target===dialog&&dialog.dataset.mode!=='read')close()});
  let hold=null,suppressUntil=0;
  function stopHold(){if(hold)clearTimeout(hold.clock);hold=null}
  guide.addEventListener('pointerdown',e=>{const btn=e.target.closest('.case [data-read]');if(!btn||e.button!==0)return;stopHold();hold={x:e.clientX,y:e.clientY,clock:setTimeout(()=>{suppressUntil=performance.now()+1000;open('peek',btn.dataset.read,btn);stopHold()},470)}});
  guide.addEventListener('pointermove',e=>{if(hold&&Math.hypot(e.clientX-hold.x,e.clientY-hold.y)>9)stopHold()},{passive:true});
  for(const event of ['pointerup','pointercancel','scroll'])window.addEventListener(event,stopHold,{capture:true,passive:true});
  guide.addEventListener('contextmenu',e=>{const btn=e.target.closest('.case [data-read]');if(!btn)return;e.preventDefault();stopHold();if(!dialog.open){suppressUntil=performance.now()+600;open('peek',btn.dataset.read,btn)}});
  guide.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    if(b.closest('.case')&&performance.now()<suppressUntil&&b.hasAttribute('data-read')){e.preventDefault();return}
    if(b.hasAttribute('data-save'))toggle(b.dataset.save,b);
    else if(b.hasAttribute('data-guide-close'))close();
    else if(b===target)open('saved',null,b);
    else if(b.hasAttribute('data-peek'))open('peek',b.dataset.peek,b);
    else if(b.hasAttribute('data-read'))open('read',b.dataset.read,b);
  });
  updateCount(saved.size);syncButtons();
  if(history.state?.delvaneGuide)show(history.state.delvaneGuide,false);
})();
