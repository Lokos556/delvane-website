(function facade(){
  const hero=document.querySelector('.archive-stage');
  if(!hero)return;
  const btn=hero.querySelector('#drawing'),controls=hero.querySelector('.brush-range'),range=controls.querySelector('input'),image=hero.querySelector('.hero-image');
  btn.addEventListener('click',()=>{
    const active=hero.classList.toggle('drafting');
    btn.setAttribute('aria-pressed',String(active));controls.hidden=!active;
    hero.classList.remove('brushing');range.value='68';image.style.setProperty('--split','68%');
  });
  range.addEventListener('input',()=>{hero.classList.remove('brushing');image.style.setProperty('--split',range.value+'%')});
  image.addEventListener('pointermove',e=>{
    if(!hero.classList.contains('drafting')||e.pointerType==='touch')return;
    const box=image.getBoundingClientRect();
    image.style.setProperty('--brush-x',((e.clientX-box.left)/box.width*100)+'%');
    image.style.setProperty('--brush-y',((e.clientY-box.top)/box.height*100)+'%');hero.classList.add('brushing');
  });image.addEventListener('pointerleave',()=>hero.classList.remove('brushing'));
})();
