(function startEdition(){
  const root=document.documentElement;root.classList.add('js');
  const path=location.pathname,file=path.split('/').pop()||'index.html';
  const requested=new URLSearchParams(location.search).get('lang');
  const current=file.match(/^(index|platform|approach|owners|demo)(-en)?(?:\.html)?$/);
  let preferred=requested;
  try{
    if(!preferred&&path.endsWith('/'))preferred=localStorage.getItem('delvane-edition-language');
    if(requested==='en'||requested==='hu')localStorage.setItem('delvane-edition-language',requested);
  }catch{}
  if(current&&(preferred==='en'||preferred==='hu')&&(preferred==='en')!==Boolean(current[2])){
    const dest=new URL(current[1]+(preferred==='en'?'-en':'')+'.html',location.href);
    dest.hash=location.hash;dest.search=location.search;location.replace(dest);return;
  }
  if(current?.[1]==='index'&&['#room-day','#field-guide'].includes(location.hash)){
    const target=new URL('platform'+(current[2]||'')+'.html',location.href);
    target.hash=location.hash;location.replace(target);return;
  }
  document.addEventListener('click',e=>{const link=e.target.closest('a[hreflang]');if(link)try{localStorage.setItem('delvane-edition-language',link.hreflang)}catch{}});
})();
