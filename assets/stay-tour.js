(function roomJournal(){
 const tour=document.querySelector('.stay-tour');if(!tour)return;
 const stage=tour.querySelector('.tour-stage');
 const device=tour.querySelector('.tour-device');
 const glass=tour.querySelector('.display-glass');
 const film=tour.querySelector('.app-film');
 const viewport=tour.querySelector('.app-viewport');
 const leader=tour.querySelector('.ink-leader');
 const stroke=leader.querySelector('.ink-stroke'),tip=leader.querySelector('.ink-head');
 const stops=[...tour.querySelectorAll('.passage')];
 const sheets=[...film.children];
 const shortcuts=[...tour.querySelectorAll('[data-group]')],nav=[...tour.querySelectorAll('[data-nav]')];
 const indexToggle=tour.querySelector('#journal-toggle'),indexLinks=tour.querySelector('#journal-links');
 const meter=tour.querySelector('.journal-meter i');
 function setIndex(open){indexLinks.hidden=!open;indexToggle.setAttribute('aria-expanded',String(open))}
 indexToggle.addEventListener('click',()=>setIndex(indexLinks.hidden));
 shortcuts.forEach(a=>a.addEventListener('click',()=>{setIndex(false);indexToggle.focus({preventScroll:true})}));
 document.addEventListener('pointerdown',e=>{if(!indexLinks.hidden&&!e.target.closest('.tour-index'))setIndex(false)});
 indexToggle.closest('nav').addEventListener('focusout',e=>{if(!e.currentTarget.contains(e.relatedTarget))setIndex(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!indexLinks.hidden){setIndex(false);indexToggle.focus({preventScroll:true})}});
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const portrait=matchMedia('(max-width:780px) and (orientation:portrait)');
 const clamp=(n,min=0,max=1)=>Math.min(max,Math.max(min,n));
 const ease=x=>x*x*(3-2*x);
 let entries=[],frame=0,active=-1,height=0,stageStart=0,stageEnd=0,deviceTop=0,deviceBottom=0,viewTop=0,viewBottom=0,sheetH=0,intro;
 function measure(){
   const sy=scrollY,sbox=stage.getBoundingClientRect(),hardware=device.getBoundingClientRect(),pane=viewport.getBoundingClientRect();
   height=sbox.height;
   stageStart=tour.getBoundingClientRect().top+sy;stageEnd=stageStart+tour.offsetHeight-height;
   deviceTop=hardware.top-sbox.top;deviceBottom=hardware.bottom-sbox.top;
   viewTop=pane.top-sbox.top;viewBottom=pane.bottom-sbox.top;sheetH=pane.height;
   entries=stops.map((article,i)=>{
     const rect=article.getBoundingClientRect(),tag=article.querySelector('.margin-note span').getBoundingClientRect();
     const face=sheets[i].getBoundingClientRect(),target=sheets[i].querySelector('[data-detail]').getBoundingClientRect();
     const blocks=['.chapter-title','.chapter-copy'].map(sel=>{const el=article.querySelector(sel),r=el.getBoundingClientRect();return {el,y:r.top+sy,h:r.height}});
     return {center:rect.top+sy+rect.height/2,tagX:tag.left+tag.width/2,tagY:tag.bottom+sy+4,targetX:target.left+target.width/2,targetY:target.top-face.top+target.height/2,targetW:target.width,blocks};
   });
   draw();
 }
 function select(i){
   if(active===i)return;
   if(active>=0){stops[active].classList.remove('under-glass');sheets[active].classList.remove('focused-detail')}
   active=i;stops[i].classList.add('under-glass');sheets[i].classList.add('focused-detail');tour.dataset.scene=String(i);
   const group=Math.floor(i/3);
   shortcuts.forEach((a,k)=>{if(k===group)a.setAttribute('aria-current','step');else a.removeAttribute('aria-current');nav[k].classList.toggle('active',k===group)});
 }
 function drawArrow(e,progress,stageY,opacity){
   const sx=e.tagX,sy=e.tagY-stageY;
   const ty=viewTop+(active-progress)*sheetH+e.targetY;
   if(opacity<.015||ty<viewTop+2||ty>viewBottom-2||sy<35||sy>height-25){leader.style.opacity='0';return}
   const sign=sx>e.targetX?1:-1;
   const tx=e.targetX+sign*(e.targetW/2-1),dy=ty-sy,span=Math.abs(sx-tx);
   const bow=clamp(span*.19,7,54)*(active%3===1?-1:1);
   const c1x=sx-sign*span*.12,c1y=sy+dy*.42+bow;
   const c2x=tx+sign*span*.36,c2y=ty-bow;
   stroke.setAttribute('d',`M${sx} ${sy} C${c1x} ${c1y} ${c2x} ${c2y} ${tx} ${ty}`);
   const angle=Math.atan2(ty-c2y,tx-c2x),len=portrait.matches?6:9;
   const wing=off=>`${tx-len*Math.cos(angle+off)} ${ty-len*Math.sin(angle+off)}`;
   tip.setAttribute('d',`M${wing(-.55)} L${tx} ${ty} L${wing(.55)}`);
   stroke.style.setProperty('--undrawn',String(reduced.matches?0:1-opacity));
   tip.style.opacity=String(reduced.matches?1:clamp((opacity-.78)/.22));
   leader.style.opacity=String(reduced.matches?1:clamp(opacity*2));
 }
 function draw(){
   frame=0;if(!entries.length)return;
   const y=scrollY,stageY=clamp(y,stageStart,Math.max(stageStart,stageEnd)),eye=y+height/2;
   let lo=0;while(lo<entries.length-1&&eye>=entries[lo+1].center)lo++;
   const hi=Math.min(entries.length-1,lo+1);
   const ratio=hi===lo?0:clamp((eye-entries[lo].center)/(entries[hi].center-entries[lo].center));
   select(ratio>.5?hi:lo);
   const progress=reduced.matches?active:lo+ease(clamp((ratio-.32)/.36));
   film.style.transform=`translate3d(0,${-100*progress}%,0)`;
   meter.style.transform=`scaleY(${(lo+ratio)/(entries.length-1)})`;
   const selected=entries[active],near=clamp((.49-Math.abs(eye-selected.center)/height)/.22);
   drawArrow(selected,progress,stageY,near);
   for(let i=0;i<entries.length;i++){
     const e=entries[i],delta=(eye-e.center)/height;
     if(Math.abs(delta)>1.8)continue;
     const ink=reduced.matches?1:ease(clamp((delta+.55)/.46));
     stops[i].style.setProperty('--ink-reveal',`${ink*100}%`);
     stops[i].style.setProperty('--trace-left',String(1-ink));
     stops[i].style.setProperty('--press',String(reduced.matches?1:ink));
     for(const block of e.blocks){
       if(!portrait.matches){block.el.style.removeProperty('clip-path');continue}
       // Let the scrolling lines disappear behind the phone without stray letters beside its bezel.
       const top=block.y-stageY,bottom=top+block.h;
       const inset=top+block.h/2<(deviceTop+deviceBottom)/2
         ?`inset(0 0 ${clamp(bottom-deviceTop+5,0,block.h)}px)`
         :`inset(${clamp(deviceBottom-top+5,0,block.h)}px 0 0)`;
       block.el.style.clipPath=inset;
     }
   }
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(draw)}
 shortcuts.forEach((a,i)=>a.addEventListener('keydown',e=>{
   const dest={ArrowDown:Math.min(i+1,3),ArrowUp:Math.max(i-1,0),ArrowRight:Math.min(i+1,3),ArrowLeft:Math.max(i-1,0),Home:0,End:3}[e.key];
   if(dest===undefined)return;e.preventDefault();shortcuts[dest].focus({preventScroll:true});
 }));
 function cancelIntro(){if(intro){intro.cancel();intro=null}glass.style.removeProperty('clip-path')}
 window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',measure);
 window.addEventListener('pageshow',measure);reduced.addEventListener('change',()=>{cancelIntro();measure()});
 if(window.ResizeObserver){const observer=new ResizeObserver(measure);observer.observe(stage);observer.observe(tour)}
 document.fonts?.ready.then(measure);measure();
 if(!location.hash&&scrollY<4&&!reduced.matches&&window.anime?.animate){
   intro=window.anime.animate(glass,{clipPath:['inset(43% 34% round 8px)','inset(0% round 0px)'],duration:730,ease:'outQuart',onComplete:()=>{glass.style.removeProperty('clip-path');intro=null}});
   window.addEventListener('scroll',cancelIntro,{once:true,passive:true});
 }
})();
