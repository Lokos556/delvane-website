(() => {
  const en=document.documentElement.lang==='en';
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const q=selector=>document.querySelector(selector);
  const reveal=entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting)continue;
      observer.unobserve(entry.target);
      if(!reduced.matches && window.anime){
        window.anime.animate(entry.target.querySelectorAll('.paperwork div,.journey-rows figure'),{
          translateY:[30,0],rotate:[-4,0],duration:450,delay:window.anime.stagger(95),ease:'outQuart'
        });
      }
    }
  };
  const observer=new IntersectionObserver(reveal,{threshold:.1});
  observer.observe(q('.interruptions'));
  document.querySelectorAll('.journey-rows article').forEach(row=>observer.observe(row));
  function handleHash(){
    if(location.hash==='#privacy')q('#privacy').open=true;
    if(location.hash==='#contact')q('#demo-form').scrollIntoView({block:'center'});
  }
  window.addEventListener('hashchange',handleHash);
  document.addEventListener('click',e=>{
    if(e.target.closest('a[href$="#privacy"]'))q('#privacy').open=true;
  });
  handleHash();
  // Adapt the sliding selection and swipe behaviour to the site's native buttons.
  const choices=[...document.querySelectorAll('[data-choice]')];
  const switcher=q('.switcher');
  let current=0,touch;
  function select(index,focus){
    current=(index+choices.length)%choices.length;
    switcher.style.setProperty('--selected',current);
    choices.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===current)));
    document.querySelectorAll('.paths article').forEach(row=>{
      row.querySelectorAll('p').forEach((p,i)=>p.hidden=i!==current);
    });
    if(focus)choices[current].focus();
  }
  choices.forEach((item,i)=>item.addEventListener('click',()=>select(i)));
  switcher.addEventListener('keydown',e=>{
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault();
      select(current+(e.key==='ArrowRight'?1:-1),true);
    }
  });
  const compare=q('#compare');
  compare.addEventListener('touchstart',e=>touch=e.touches[0],{passive:true});
  compare.addEventListener('touchend',e=>{
    if(!touch)return;
    const dx=e.changedTouches[0].clientX-touch.clientX;
    const dy=e.changedTouches[0].clientY-touch.clientY;
    if(Math.abs(dx)>Math.max(50,Math.abs(dy)*1.5))select(current+(dx<0?1:-1));
    touch=null;
  });
  const formatter=new Intl.NumberFormat(en?'en-GB':'hu-HU',{maximumFractionDigits:2});
  const fields=[...document.querySelectorAll('.inputs input')];
  const chartNode=q('.time-chart');
  const results=q('.results');
  let chart,used=false,reported=false;
  function calculate(){
    const invalid=fields.find(field=>!field.validity.valid);
    q('.calc-error').textContent=invalid?(en?'Check the highlighted value.':'Ellenőrizd a kiemelt értéket.'):'';
    q('.share output').textContent=q('#share').value+'%';
    results.classList.toggle('is-invalid',Boolean(invalid));
    if(invalid){
      for(const b of results.querySelectorAll('b'))b.textContent='—';
      chart?.clear();
      return;
    }
    const [properties,bookings,messages,admin,coord,rate,outside,percent]=fields.map(field=>field.valueAsNumber);
    const annualBookings=properties*bookings*12;
    const parts=[annualBookings*messages/60,annualBookings*admin/60,properties*coord*52];
    const year=parts.reduce((sum,hours)=>sum+hours,0);
    const saved=year*percent/100;
    const values={month:year/12,year,saved,days:saved/8,time:year*rate,
      external:outside*12*percent/100,total:year*rate+outside*12,
      part0:parts[0],part1:parts[1],part2:parts[2]};
    for(const b of results.querySelectorAll('[data-result]')){
      const value=formatter.format(values[b.dataset.result]);
      if(value===b.textContent)continue;
      b.textContent=value;
      if(used&&!reduced.matches&&b.dataset.result==='saved'){
        b.getAnimations().forEach(a=>a.cancel());
        b.animate([{translate:'0 .14em',opacity:.65},{translate:'0 0',opacity:1}],{duration:200});
      }
    }
    if(!chart)return;
    chart.setOption({
      animation:!reduced.matches,animationDuration:420,animationDurationUpdate:200,
      series:[{type:'pie',center:['50%','95%'],radius:['119%','171%'],startAngle:180,endAngle:0,
        silent:true,stillShowZeroSum:false,label:{show:false},color:['#e5fa80','#86cbac','#93b3ed'],
        data:parts.map(value=>({value})),itemStyle:{borderWidth:3,borderColor:'#102820'}}]
    });
  }
  const lazy=new IntersectionObserver(entries=>{
    if(!entries.some(item=>item.isIntersecting))return;
    lazy.disconnect();
    const script=document.createElement('script');
    script.src='assets/vendor/echarts/echarts.min.js';
    script.onload=()=>{
      chart=window.echarts.init(chartNode,null,{renderer:'svg'});
      new ResizeObserver(()=>chart.resize()).observe(chartNode);
      calculate();
    };
    document.head.append(script);
  },{rootMargin:'750px'});
  lazy.observe(chartNode);
  for(const field of fields)field.addEventListener('input',()=>{
    if(!used||!reported){window.delvaneEvent('calculator_used');reported=window.delvaneAnalyticsConsent===true}
    used=true;
    calculate();
  });
  reduced.addEventListener('change',calculate);
  calculate();
})();
