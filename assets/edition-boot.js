(function startEdition(){
  const root=document.documentElement;root.classList.add('js');
  const path=location.pathname,file=path.split('/').pop()||'index.html';
  const requested=new URLSearchParams(location.search).get('lang');
  const current=file.match(/^(index|live|about|booking|check-in|privacy)(-en)?(?:\.html)?$/);
  let preferred=requested;
  try{
    if(!preferred&&path==='/'&&!location.hash)preferred=localStorage.getItem('delvane-edition-language');
    if(requested==='en'||requested==='hu')localStorage.setItem('delvane-edition-language',requested);
  }catch{}
  if(current&&(preferred==='en'||preferred==='hu')&&(preferred==='en')!==Boolean(current[2])){
    const dest=new URL(current[1]==='index'&&preferred==='hu'?'/':'/'+current[1]+(preferred==='en'?'-en':''),location.href);
    dest.hash=location.hash;dest.search=location.search;location.replace(dest);return;
  }
  // Only fresh home visits get a title sequence. Anchors and history restores
  // must be usable immediately. Any user intent dismisses it without scroll lock.
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  if(current?.[1]==='index'&&!location.hash&&!requested&&!motion.matches&&
      performance.getEntriesByType('navigation')[0]?.type!=='back_forward'){
    const controller=new AbortController();
    const skip=()=>{root.classList.remove('introduce');controller.abort()};
    root.classList.add('introduce');
    for(const event of ['scroll','wheel','pointerdown','keydown','hashchange','pagehide'])
      window.addEventListener(event,skip,{passive:true,signal:controller.signal});
    motion.addEventListener('change',skip,{signal:controller.signal});
    document.addEventListener('animationend',e=>{if(e.animationName==='set-phone')skip()},{signal:controller.signal});
    window.setTimeout(skip,5000);
  }
  const aliases={'#room-day':'tour','#field-guide':'features'};
  if(aliases[location.hash])location.replace('#'+aliases[location.hash]);
  document.addEventListener('click',e=>{const link=e.target.closest('a[hreflang]');if(link)try{localStorage.setItem('delvane-edition-language',link.hreflang)}catch{}});
})();
