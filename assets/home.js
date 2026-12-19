(() => {
  const en=document.documentElement.lang==='en';
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const q=selector=>document.querySelector(selector);
  // Paint symbols on a separate layer. The real text keeps its kerning,
  // line breaks and accessible name, including during the reveal.
  function decodeTitles(){
    if(reduced.matches||!CSS.highlights||!window.Highlight)return;
    const mask=new Highlight();
    const active=new Set();
    CSS.highlights.set('coded',mask);
    const alphabet='<>/+=%*{}#?!01';
    function decode(title){
      const text=title.firstChild;
      if(reduced.matches||text.nodeType!==3||!text.length)return;
      const box=title.getBoundingClientRect();
      const sx=title.offsetWidth/box.width,sy=title.offsetHeight/box.height;
      const layer=document.createElement('span');
      layer.className='cipher';
      layer.setAttribute('aria-hidden','true');
      const chars=[];
      const remaining=document.createRange();
      remaining.selectNodeContents(text);
      // The headings use precomposed HU / EN characters.
      for(let i=0;i<text.length;i++){
        if(!/\p{L}|\d/u.test(text.data[i]))continue;
        const range=document.createRange();
        range.setStart(text,i);range.setEnd(text,i+1);
        const rect=range.getBoundingClientRect();
        const glyph=document.createElement('i');
        glyph.style.left=(rect.left+rect.width/2-box.left)*sx+'px';
        glyph.style.top=(rect.top+rect.height/2-box.top)*sy+'px';
        chars.push({glyph,i});
        layer.append(glyph);
      }
      if(!chars.length)return;
      mask.add(remaining);
      title.append(layer);
      const start=performance.now();
      let frame,shown=0,tick=-1;
      function finish(){
        cancelAnimationFrame(frame);
        mask.delete(remaining);layer.remove();active.delete(finish);
      }
      active.add(finish);
      function update(now){
        const t=now-start;
        if(t>=860||reduced.matches){finish();return}
        if(Math.floor(t/48)!==tick){
          tick=Math.floor(t/48);
          const resolved=Math.max(0,Math.floor((t-95)/765*chars.length));
          while(shown<resolved)chars[shown++].glyph.remove();
          remaining.setStart(text,chars[shown].i);
          for(let j=shown;j<chars.length;j++){
            const item=chars[j];
            item.glyph.textContent=alphabet[Math.floor(Math.random()*alphabet.length)];
            item.glyph.style.opacity=j<shown+4?'.94':'.5';
          }
        }
        frame=requestAnimationFrame(update);
      }
      update(start);
    }
    const root=document.documentElement;
    const headline=q('.opening [data-decode]');
    headline.addEventListener('animationstart',event=>{
      if(event.animationName==='set-title')decode(headline);
    });
    let observer;
    function observe(){
      observer?.disconnect();
      if(reduced.matches)return;
      observer=new IntersectionObserver(entries=>{
        for(const entry of entries){
          if(!entry.isIntersecting)continue;
          observer.unobserve(entry.target);
          entry.target.dataset.read='true';
          decode(entry.target);
        }
      },{rootMargin:'0px 0px -'+Math.round(innerHeight*.28)+'px 0px'});
      document.querySelectorAll('h2[data-decode]:not([data-read])').forEach(node=>observer.observe(node));
    }
    let width=innerWidth;
    function reset(){
      for(const finish of active)finish();
      observe();
    }
    window.addEventListener('resize',()=>{if(width!==innerWidth){width=innerWidth;reset()}});
    window.addEventListener('pagehide',()=>{for(const finish of active)finish()});
    reduced.addEventListener('change',reset);
    if(root.classList.contains('introduce'))new MutationObserver((_,watch)=>{
      if(!root.classList.contains('introduce')){
        if(headline.querySelector('.cipher'))for(const finish of active)finish();
        watch.disconnect();
      }
    }).observe(root,{attributes:true,attributeFilter:['class']});
    observe();
  }
  decodeTitles();
  function handleHash(){
    if(location.hash==='#privacy')q('#privacy').open=true;
    if(location.hash==='#contact')q('#pricing').scrollIntoView();
  }
  window.addEventListener('hashchange',handleHash);
  document.addEventListener('click',e=>{
    if(e.target.closest('a[href$="#privacy"]'))q('#privacy').open=true;
  });
  handleHash();
  // Adapt the sliding selection and swipe behaviour to the site's native buttons.
  const choices=[...document.querySelectorAll('[data-choice]')];
  const switcher=q('.switcher');
  // Only the comparison switch uses Anime.js on this page.
  if(!reduced.matches){
    const comparisonLoader=new IntersectionObserver(entries=>{
      if(!entries.some(entry=>entry.isIntersecting))return;
      comparisonLoader.disconnect();
      const script=document.createElement('script');
      script.src='assets/vendor/animejs/anime.umd.min.js';
      document.head.append(script);
    },{rootMargin:'900px'});
    comparisonLoader.observe(switcher);
  }
  let current=0,touch;
  function select(index,focus){
    current=(index+choices.length)%choices.length;
    switcher.style.setProperty('--selected',current);
    choices.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===current)));
    document.querySelectorAll('.paths article').forEach(row=>{
      row.querySelectorAll('p').forEach((p,i)=>p.hidden=i!==current);
    });
    if(focus)choices[current].focus();
    if(!reduced.matches){
      const paragraphs=document.querySelectorAll('.paths article p:not([hidden])');
      if(!window.anime){
        for(const item of paragraphs)item.animate([{translate:'0 18px',opacity:.45},{translate:'0 0',opacity:1}],{duration:265,easing:'ease-out'});
        return;
      }
      window.anime.animate(paragraphs,{translateY:[18,0],opacity:[.45,1],duration:265,ease:'outQuart'});
    }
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
  const fields=['properties','bookings','messages','admin','coord','rate','outside','share'].map(id=>q('#calc-'+id));
  const chartNode=q('.time-chart');
  const results=q('.results');
  let chart,used=false,reported=false;
  function calculate(){
    const invalid=fields.find(field=>!field.validity.valid);
    q('.calc-error').textContent=invalid?(en?'Check the highlighted value.':'Ellenőrizd a kiemelt értéket.'):'';
    for(const field of fields){
      const o=field.previousElementSibling.querySelector('output');
      o.textContent=formatter.format(field.valueAsNumber)+' '+o.dataset.unit;
      field.style.setProperty('--value',(field.valueAsNumber-field.min)/(field.max-field.min)*100+'%');
    }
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
    const values={month:year/12,year,saved,days:saved/8,worth:Math.round(saved*rate),
      external:outside*12*percent/100,total:year*rate+outside*12,
      part0:parts[0],part1:parts[1],part2:parts[2]};
    for(const b of results.querySelectorAll('[data-result]')){
      const value=formatter.format(Math.round(values[b.dataset.result]*10)/10);
      if(value===b.textContent)continue;
      b.textContent=value;
      if(b.dataset.result==='days')q('.gauge').classList.toggle('large',value.length>5);
      if(b.dataset.result==='worth')b.parentElement.classList.toggle('long',value.length>11);
      if(used&&!reduced.matches&&['days','worth'].includes(b.dataset.result)){
        b.getAnimations().forEach(a=>a.cancel());
        b.animate([{translate:'0 .2em',opacity:.62},{translate:'0 0',opacity:1}],{duration:210,easing:'ease-out'});
      }
    }
    if(!chart)return;
    chart.setOption({
      animation:!reduced.matches,animationDuration:420,animationDurationUpdate:200,
      series:[{type:'pie',center:['50%','97%'],radius:['157%','190%'],startAngle:180,endAngle:0,
        silent:true,stillShowZeroSum:false,label:{show:false},color:['#285841','#90be94','#d7ec69'],
        data:year?parts.map(value=>({value})):[{value:1,itemStyle:{color:'#dbe6dd'}}],itemStyle:{borderRadius:9,borderWidth:3,borderColor:'#fff'}}]
    });
  }
  const lazy=new IntersectionObserver(entries=>{
    if(!entries.some(item=>item.isIntersecting))return;
    lazy.disconnect();
    const script=document.createElement('script');
    script.src='assets/vendor/echarts/pie-6.1.0.min.js';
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
  const wizard=q('.quote'),steps=[...wizard.querySelectorAll('[data-step]')],back=q('[data-prev]');
  const unit=q('[data-step] input[name=units]'),team=q('[data-step] input[name=team]'),form=q('#demo-form');
  const milestones=wizard.querySelectorAll('.progress-track li');
  const contactFields=[form.elements.namedItem('name'),form.elements.namedItem('email')];
  let index=0;
  function answers(){
    const picked=i=>steps[i].querySelector('[aria-pressed=true]').textContent.trim();
    const count=f=>f.value+(f.value===f.max?'+':'');
    const propertyKind=picked(0);
    const kind=en?propertyKind:({'Apartmant':'Apartman','Vendégházat':'Vendégház','Panziót':'Panzió','Szállodát':'Szálloda'})[propertyKind];
    return [kind,count(unit)+(en?(unit.value==='1'?' unit':' units'):' egység'),picked(2),count(team)+(en?(team.value==='1'?' person':' people'):' fő')];
  }
  function show(indexWanted,focus=true){
    index=indexWanted;
    steps.forEach((s,i)=>s.hidden=i!==index);
    const step=steps[index],field=step.querySelector('input[type=number]');
    if(field)sync(field);
    back.disabled=index===0;
    q('[data-progress]').textContent=index===4?(en?'Done':'Kész'):(index+1)+' / 4';
    milestones.forEach((marker,i)=>{
      marker.classList.toggle('answered',i<index);
      if(i===index)marker.setAttribute('aria-current','step');
      else marker.removeAttribute('aria-current');
    });
    if(index===4){
      q('.summary-list').replaceChildren(...answers().map(text=>{const el=document.createElement('span');el.textContent=text;return el}));
    }
    if(!focus)return;
    const rect=wizard.getBoundingClientRect();
    if(rect.top<88||rect.bottom>innerHeight){
      wizard.scrollIntoView({block:rect.height+100>innerHeight?'start':'center',behavior:reduced.matches?'instant':'smooth'});
    }
    step.querySelector('h2').focus({preventScroll:true});
    if(!reduced.matches)step.animate([{opacity:.25,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:245,easing:'ease-out'});
  }
  function feedback(field,message){
    const error=document.getElementById(field.name+'-error');
    if(error.textContent!==message)error.textContent=message;
    if(message)field.setAttribute('aria-invalid','true');
    else field.removeAttribute('aria-invalid');
  }
  function sync(field){
    const step=steps[index],n=field.valueAsNumber;
    const limit=Number(field.max);
    const error=field.validity.valid?'':n>limit
      ?(en?'Choose '+limit+'+ for larger numbers.':'Nagyobb számhoz válaszd a '+limit+'+ gombot.')
      :(en?'Enter a whole number from 1 to '+limit+'.':'1 és '+limit+' közötti egész számot adj meg.');
    feedback(field,error);
    step.querySelector('[data-adjust="-1"]').disabled=n<=1;
    step.querySelector('[data-adjust="1"]').disabled=n>=Number(field.max);
    step.querySelectorAll('[data-set]').forEach(x=>x.setAttribute('aria-pressed',String(Number(x.dataset.set)===n)));
  }
  wizard.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b||b.type==='submit')return;
    if(b===back){show(index-1);return}
    if(b.hasAttribute('data-restart')){
      wizard.querySelectorAll('[data-answer]').forEach(x=>x.setAttribute('aria-pressed','false'));
      team.value=unit.value='1';form.reset();q('#form-status').textContent='';q('.contact-details').open=false;
      show(0);return;
    }
    if(b.hasAttribute('data-answer')){
      steps[index].querySelectorAll('[data-answer]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
      show(index+1);return;
    }
    const field=steps[index].querySelector('input[type=number]');
    if(!field)return;
    if(b.dataset.adjust)field.stepUp(Number(b.dataset.adjust));
    if(b.dataset.set)field.value=b.dataset.set;
    sync(field);
    if(b.hasAttribute('data-next'))advance(field);
  });
  function advance(field){
    if(field.validity.valid)show(index+1);
    else{sync(field);field.focus()}
  }
  for(const field of [unit,team]){
    field.addEventListener('input',()=>sync(field));
    field.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();advance(field)}});
  }
  // Wait until blur or a submit attempt, then clear errors during correction.
  function validateContact(field){
    const value=field.value.trim();
    field.setCustomValidity('');
    let message='';
    if(field.name==='name'){
      if(!/\p{L}/u.test(value)||/[<>]/.test(value))message=en?'Enter your name.':'Add meg a neved.';
    }else{
      const local=value.split('@')[0];
      if(!field.validity.valid||!value.split('@')[1]?.includes('.')||
         local.length>64||local.startsWith('.')||local.endsWith('.')||local.includes('..')){
        message=en?'Enter a full email address, such as name@example.com.':'Teljes e-mail-címet adj meg, például nev@example.com.';
      }
    }
    field.setCustomValidity(message);
    feedback(field,message);
  }
  for(const field of contactFields){
    field.addEventListener('blur',()=>validateContact(field));
    field.addEventListener('invalid',()=>validateContact(field));
    field.addEventListener('input',()=>{
      if(field.hasAttribute('aria-invalid'))validateContact(field);
    });
  }
  form.addEventListener('submit',()=>{
    for(const field of contactFields)validateContact(field);
  },true);
  form.addEventListener('reset',()=>{
    for(const field of contactFields){field.setCustomValidity('');feedback(field,'')}
  });
  form.addEventListener('formdata',e=>{
    e.formData.set('units',unit.value);e.formData.set('team',team.value);
    const selected=i=>steps[i].querySelector('[data-answer][aria-pressed=true]').dataset.answer;
    e.formData.set('property',selected(0));
    e.formData.set('channel',selected(2));
  });
  show(0,false);
  reduced.addEventListener('change',calculate);
  calculate();
})();

/* Sky hero */

;(() => {
  const opening=document.querySelector('.opening');
  if(!opening)return;
  const rail=document.querySelector('.rail'),sky=opening.querySelector('.summer');
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  const clamp=x=>Math.min(1,Math.max(0,x));
  const ease=x=>x*x*(3-2*x);
  let last=-1;
  let frame=0;
  function paint(){
    frame=0;
    const rect={top:opening.getBoundingClientRect().top,height:sky.offsetHeight};
    const p=clamp(-rect.top/rect.height);
    if(p===1 && last===1)return;
    last=p;
    sky.classList.toggle('still',p===1);
    sky.style.setProperty('--travel',reduced.matches?'0px':(p*rect.height).toFixed(2)+'px');
    const release=ease(clamp((p-.025)/.42));
    const clear=ease(clamp((p-.15)/.48));
    rail?.classList.toggle('in-sky',rect.top+rect.height>innerHeight*.55 && clear<.57);
    opening.style.setProperty('--release',reduced.matches?0:release);
    opening.style.setProperty('--grip',reduced.matches?1:1-ease(clamp((p-.08)/.19)));
    opening.style.setProperty('--sky',reduced.matches?1:1-clear);
  }
  function queue(){if(!frame)frame=requestAnimationFrame(paint)}
  for(const name of ['scroll','resize','pageshow'])addEventListener(name,queue,{passive:true});
  reduced.addEventListener('change',()=>{last=-1;queue()});
  opening.addEventListener('pointermove',event=>{
    if(event.pointerType==='mouse'&&!reduced.matches)opening.style.setProperty('--light',100*event.clientX/innerWidth+'%');
  });
  paint();
})();
