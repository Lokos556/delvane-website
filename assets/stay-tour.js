(function runStayTour(){
  const tour=document.querySelector('.stay-tour');
  if(!tour)return;
  const stage=tour.querySelector('.tour-stage');
  const rail=tour.querySelector('.tour-rail');
  const buttons=Array.from(rail.querySelectorAll('[data-tour-go]'));
  const faces=Array.from(stage.querySelectorAll('[data-face]'));
  const captions=buttons.map((_,i)=>Array.from(stage.querySelectorAll(`[data-layer="${i}"]`)));
  const sideNav=Array.from(stage.querySelectorAll('[data-ui-nav]'));
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  let selected=-1,frame=0,start=0,distance=1,opening;
  const last=buttons.length-1;
  const clamp=(x,min,max)=>Math.max(min,Math.min(max,x));
  function stopOpening(){if(opening){opening.cancel();opening=null}stage.querySelector('.tour-aperture').style.removeProperty('clip-path')}
  function select(i){
    if(i===selected)return;
    const focused=selected>=0&&captions[selected].some(el=>el.contains(document.activeElement));
    selected=i;tour.dataset.scene=String(i);
    buttons.forEach((btn,k)=>{
      btn.setAttribute('aria-pressed',String(i===k));
      sideNav[k].classList.toggle('current',i===k);
      captions[k].forEach(el=>{el.inert=k!==i;el.setAttribute('aria-hidden',String(k!==i));el.classList.toggle('is-current',i===k)});
    });
    if(focused)buttons[i].focus({preventScroll:true});
  }
  function paint(el,opacity,dy){
    el.style.visibility=opacity>0?'visible':'hidden';
    el.style.opacity=String(opacity);
    el.style.transform=dy?`translate3d(0,${dy}px,0)`:'none';
  }
  function draw(){
    frame=0;
    const p=clamp((window.scrollY-start)/distance*last,0,last);
    const lower=Math.floor(p),upper=Math.min(lower+1,last);
    // Reading holds surround a reversible cut. Progress comes directly from native scroll.
    const unit=clamp((p-lower-.31)/.38,0,1);
    const eased=reduced.matches?Number(unit>=.5):unit*unit*(3-2*unit);
    const next=eased>=.5?upper:lower;
    select(next);
    for(let k=0;k<=last;k++){
      const visible=lower===upper&&k===lower?1:k===lower?1-eased:k===upper?eased:0;
      const direction=k===upper?1:-1;
      const offset=visible>0&&visible<1?(1-visible)*direction:0;
      paint(faces[k],visible,offset*24);
      // Fade the outgoing lettering ahead of the new line so two headlines never sit on top of each other.
      const ink=visible===0||visible===1?visible:clamp((visible-.45)/.55,0,1);
      captions[k].forEach((el,index)=>paint(el,ink,offset*[26,10,17][index]));
    }
    rail.style.setProperty('--fill',`${(reduced.matches?next:p)*100}%`);
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(draw)}
  function measure(){
    start=tour.getBoundingClientRect().top+scrollY;
    distance=Math.max(1,tour.offsetHeight-stage.offsetHeight);
    draw();
  }
  function go(i){stopOpening();window.scrollTo({top:start+distance*i/last,behavior:reduced.matches?'instant':'smooth'})}
  buttons.forEach((btn,i)=>{
    btn.addEventListener('click',()=>go(i));
    btn.addEventListener('keydown',event=>{
      const targets={Home:0,End:last,ArrowLeft:Math.max(0,i-1),ArrowRight:Math.min(last,i+1)};
      if(!Object.hasOwn(targets,event.key))return;
      event.preventDefault();const target=targets[event.key];buttons[target].focus({preventScroll:true});go(target);
    });
  });
  tour.classList.add('enhanced');measure();
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',measure);
  window.addEventListener('pageshow',measure);
  if(window.ResizeObserver)new ResizeObserver(measure).observe(stage);
  reduced.addEventListener('change',()=>{stopOpening();measure()});
  if(!reduced.matches&&window.anime?.animate&&scrollY<4&&!location.hash){
    opening=window.anime.animate(stage.querySelector('.tour-aperture'),{
      clipPath:['inset(44% 42% round 9px)','inset(0% 0% round 0px)'],duration:820,ease:'outQuart',
      onComplete:()=>{stage.querySelector('.tour-aperture').style.removeProperty('clip-path');opening=null}
    });
    window.addEventListener('scroll',stopOpening,{once:true,passive:true});
  }
})();
