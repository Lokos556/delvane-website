(() => {
  const title=document.querySelector('h1');
  let en=/-en(?:\/|\.|$)/.test(location.pathname);
  try{en ||= localStorage.getItem('delvane-edition-language')==='en'}catch{}
  if(en){
    document.documentElement.lang='en';
    document.title='404 – Page not found | Delvane';
    document.querySelector('p').innerHTML='<span>We couldn’t find that page. </span><span>Return to the <a href="/index-en">homepage</a>.</span>';
    document.querySelector('nav > a').href='/index-en';
  }
  // Sample the outlines on concentric orbits. Each run of ink becomes
  // a rounded arc, so the “4”s and “0” can separate and lock back in place.
  const inside=(x,y)=>{
    const u=Math.abs(x);
    const zero=(u/154)**2+(y/223)**2<1 && (u/70)**2+(y/151)**2>1;
    const stem=u>=326&&u<=408&&y>=-212&&y<=212;
    const bar=u>=164&&u<472&&y>57&&y<126;
    const slope=y>=-212&&y<=58&&u+y*.64>=196&&u+y*.64<=273;
    return zero||stem||bar||slope;
  };
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','-617 -617 1234 1234');
  svg.setAttribute('fill','none');
  svg.setAttribute('stroke','currentColor');
  svg.setAttribute('aria-hidden','true');
  const rings=[];
  for(let i=1;i<=29;i++){
    const r=18.71*i-1;
    const guide=document.createElementNS(svg.namespaceURI,'circle');
    guide.setAttribute('r',r);
    guide.setAttribute('stroke-width','.93');
    guide.setAttribute('opacity','.17');
    svg.append(guide);
    if(i<4||i>25)continue;
    const orbit=document.createElementNS(svg.namespaceURI,'path');
    const point=a=>[r*Math.cos(a),r*Math.sin(a)];
    const coords=a=>point(a).map(v=>v.toFixed(2)).join(' ');
    const step=Math.PI/540;
    let path='',start=null;
    for(let k=0;k<=1080;k++){
      const angle=k*step;
      if(k<1080&&inside(...point(angle))){
        if(start===null)start=angle;
      }else if(start!==null){
        path+='M'+coords(start)+'A'+r+' '+r+' 0 0 1 '+coords(angle);
        start=null;
      }
    }
    orbit.setAttribute('stroke-linecap','round');
    orbit.setAttribute('stroke-width','6.25');
    orbit.setAttribute('d',path);
    svg.append(orbit);
    rings.push(orbit);
  }
  title.replaceChildren(svg);
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  if(!svg.animate)return;
  // Each turn ends at the original angle. On intent, take the shortest
  // route home from the current pose and let the number rest before moving.
  function align(initial=false){
    const poses=initial||reduce.matches?[]:rings.map(ring=>getComputedStyle(ring).transform);
    for(const [index,ring] of rings.entries()){
      const pose=poses[index]||'none';
      const matrix=pose==='none'?null:new DOMMatrixReadOnly(pose);
      const from=initial?80*(Math.random()-.5):matrix?Math.atan2(matrix.b,matrix.a)*180/Math.PI:0;
      ring.getAnimations().forEach(a=>a.cancel());
      if(reduce.matches)continue;
      const lock=initial?2500:1100;
      ring.animate([{transform:'rotate('+from+'deg)'},{transform:'rotate(0deg)'}],
        {duration:lock,easing:initial?'ease-in-out':'cubic-bezier(.22,.74,.24,1)'});
      const turn=Math.random()<.5?360:-360;
      ring.animate([{transform:'rotate(0deg)'},{transform:'rotate('+turn+'deg)'}],
        {delay:lock+2300,duration:Math.random()<.7?50000:75000,easing:'ease-in-out',iterations:Infinity});
    }
  }
  let last=-Infinity;
  function returnHome(){
    if(performance.now()-last<400)return;
    last=performance.now();
    align();
  }
  for(const link of document.links){
    for(const name of ['pointerenter','focus','pointerdown'])link.addEventListener(name,returnHome);
  }
  svg.addEventListener('pointerdown',returnHome);
  svg.style.pointerEvents='auto';
  reduce.addEventListener('change',()=>align());
  align(true);
})();
