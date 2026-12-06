'use strict';
module.exports = function journalIllustration(id,t){
  // Every silhouette is on clear paper. Pen contours and offset paint are local to the object.
  const ink='#243930',milk='#fff8e2',blue='#497fc4',sky='#a3d4ef',red='#ef7254',ochre='#f2bf50',mint='#a3c997',dark='#536c60',wood='#c98b58';
  const shape=(d,fill='none',extra='')=>`<path d="${d}" fill="${fill}" ${extra}/>`;
  const pen=(d,color=ink,width=2)=>`<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}"/>`;
  const dot=(x,y,r,fill)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
  const text=(x,y,value,size=13,color=ink,rotate=0)=>`<text x="${x}" y="${y}" transform="rotate(${rotate} ${x} ${y})" fill="${color}" stroke="none" font-size="${size}">${value}</text>`;
  const pencil=`<g transform="rotate(23 192 109)">${shape('M185 48q5-4 10 0l1 84-5 14-6-14z',ochre)}${shape('M185 48q1-9 6-9t5 9l-1 10-10-1z',red)}${pen('m188 60 1 69m-3 2 9 1')}${shape('m189 140 2 6 2-6z',ink)}</g>`;
  const paperLines=pen('M1 3q12-3 27 0m4 0 15-1M2 12l33-1',dark,1.8);
  let art;
  switch(id){
    case 'booking':
      art=`<g transform="rotate(-7 120 103)">${shape('m37 45 139-3 29 112-149 10-26-13z',ochre)}${shape('m36 45 139-3-9 108-141 6z',milk)}${shape('m36 44 140-4-2 28-141 5z',red)}${pen('m32 152 131-6m5 8 8-65m4 16 13 44','#805d3b',1.8)}${[52,78,104,130,157].map(x=>pen(`M${x} 52q-7-18 1-21 9-4 8 11`,ink,3.4)).join('')}${pen('m42 89 119-3m-120 24 118-4m-119 22 116-4m-87-49-4 62m34-63-4 62m35-63-4 61','#90a294',1.5)}${shape('M67 94l62-1-3 14-62 2z','#efd26c','stroke="none"')}${text(72,105,'04',15)}${pen('M70 110q25 4 58-2','#c75a40',2.1)}${pen('m179 134 5 10m-4-18 7 17','#77573d',1.3)}</g>${dot(190,162,3,red)}${pen('m196 158 9-7m-9 14 13 1','#b86939',2)}`;break;
    case 'room':
      art=`<g transform="rotate(6 115 105)">${shape('m28 55 49-15 45 8 48-15 29 98-51 17-45-8-50 18z',milk)}${shape('m78 42 44 7 24 97-44-9z','#d0e4db','stroke="none"')}${pen('m78 44 24 91m21-83 23 90','#99a89b',1.4)}${pen('m49 69 29-10 7 30-29 9-7-29m39-12 24 4 6 28-24-3zm37 0 29-9 5 25-28 10zm-64 48 28-9 6 26-27 9z',dark,2)}${shape('m99 95 24 2 8 31-25-5z',ochre)}${text(102,115,'04',13,ink,8)}${pen('m139 91 27-11 10 37-25 8z',dark)}${shape('M168 37c0-15 25-19 28-1 1 9-8 21-12 28-6-7-16-19-16-27z',red)}${dot(182,36,4.5,milk)}</g>${pen('m31 158-10 7m19-4-4 10','#a26336',2)}`;break;
    case 'checkout':
      art=`<g transform="rotate(-8 112 101)">${shape('m83 55 1-21q0-9 9-9l37 1q7 0 7 9v20l-9 1-1-19-33-1-1 19z',ochre)}${shape('m60 56 85-2q13 0 15 13l3 71q0 13-13 14l-88 3q-12 0-13-12l-2-72q0-13 13-15z',blue)}${shape('m143 55 15 4q9 4 10 13l4 66q1 12-12 14l-16 0q12-3 11-15l-4-68q0-9-8-14z','#34688c')}${pen('m62 71 3 66m12-66 3 66m43-68 2 64m11-65 2 61','#a4d5e9',2.5)}${dot(66,157,6,ink)}${dot(151,153,6,ink)}${pen('M142 59q29-16 27 12m-20-12q28-10 21 16',ink,1.8)}${shape('m159 77 12-9 28 17-17 36-26-13z',red)}${dot(167,78,2.3,milk)}${text(161,98,'04',15,milk,22)}${shape('m66 96 43-6 4 24-42 7z',milk)}${pen('m75 108 24-4m-6-3 7 3-6 4',dark,2)}</g>`;break;
    case 'message':
      art=`<g transform="rotate(-8 110 102)">${shape('m40 55 115-5 13 95-119 9z','#91b6cc')}${shape('m34 45 122 1 7 79-21 20-102 3z','#f7cf5a')}${shape('m141 145 2-23 20 3z','#e89a52')}${shape('m72 38 51-6 3 16-52 7z','#a4cbbb','stroke="#647f6b" stroke-width="1.3"')}${text(50,80,t('érkezés','arrival'),15,dark,-2)}${text(48,116,'14:00?',27,ink,-3)}${pen('m52 124q36-8 78-5','#bd583b',2.3)}</g>${pencil}${pen('m178 32 8-8m0 16 13-3','#c06b40',2)}`;break;
    case 'assign':
    case 'ready':{
      const roster=id==='assign';
      art=`<g transform="rotate(${roster?-5:4} 111 100)">${shape('m27 47 158-2 4 101-158 5z','#818f85')}${shape('m32 51 149-1 4 92-149 6z','#fcfbeb')}${pen('m46 77 122-3m-121 27 120-5m-119 27 120-5','#a5b6a7',1.4)}${dot(43,58,4,red)}${dot(172,57,4,blue)}${text(58,70,roster?'13:45':t('Szobák','Rooms'),16,ink,-1)}${roster?`${shape('m43 83 55 1-2 40-51-3z','#f5cb56','stroke="#c8953e" stroke-width="1"')}${text(52,109,'04',20)}${text(106,99,'Anna K.',14,ink,-3)}${pen('m104 113 6 5 15-16','#388262',3)}`:`${text(48,96,'04',13)}${text(49,117,'05',13)}${text(51,138,'06',13)}${pen('m80 91 6 5 13-15m-17 50 5 5 13-14','#406e55',3)}${pen('m82 111 17-1','#cc7950',3)}`}${shape('m26 144 165-4 6 7-167 8z','#afbbb0')}${shape('m114 142 31-1 1 4-31 2z',blue)}${pen('m137 144 8-1',ink,3)}</g>`;break;}
    case 'fault':
      art=`<g transform="rotate(-14 92 96)">${shape('m50 37 55 1q9 1 10 9v97q-1 9-10 10l-54-1q-7-1-7-9V48q0-9 6-11z','#dc9851')}${shape('m54 42 45 2q6 0 6 7l-1 89q0 6-6 6l-44-2q-5-1-5-7l1-86q0-6 4-7z',ochre)}${dot(77,52,2.8,ink)}${dot(75,136,2.8,ink)}${dot(77,82,14,'#a97645')}${shape('M75 77q7-5 14-2l65 12q8 2 7 9-1 7-10 7L85 92q-12-1-13-9z',ochre)}${pen('m87 80 65 13','#fff0a0',2)}${shape('m72 113q-2-9 5-10 7 0 5 6l-3 5 2 9-10-1z',ink)}</g>${shape('m140 112 36-6 15 31-37 13z','#fee2bf')}${text(146,129,'!',20,red,2)}${pen('m163 126 11-3m-9 9 11-4',dark,1.3)}${pen('m146 65 5-12m5 17 12-7','#cb654b',3)}`;break;
    case 'repair':
      art=`<g transform="rotate(-12 104 98)">${shape('M55 133l47-52q-9-24 8-36 10-8 22-4l-16 15 3 12 12 3 18-17q5 14-4 26-11 15-30 11l-48 56q-8 7-15 1-7-6 3-15z',sky)}${pen('m62 135 46-50m-1-35q-8 9-4 19','#457ca2',2)}${dot(59,141,3.4,milk)}</g>${shape('m117 107 70 3-4 37-68-1z','#cbdcb8')}${text(125,129,'12:34',15,ink,2)}${pen('m128 137q16 3 35 0','#588260',1.8)}${pen('m166 104 6 6 14-18','#44795e',4)}${pen('m46 109-10-3m17-4-6-8','#9e7944',2)}`;break;
    case 'checklist':
      art=`<g transform="rotate(-8 115 99)">${shape('m55 38 96 2q6 0 6 7l-2 102q0 5-6 6l-99-2q-6 0-5-8l4-99q0-8 6-8z',wood)}${shape('m58 47 90 1-4 97-90-1z',milk)}${shape('m83 39 11-1q-1-12 9-12 10 0 10 12l12 1 1 14-45 0z',mint)}${dot(103,36,2.4,ink)}${[68,93,118].map((y,i)=>`${shape('M65 '+y+'l12 0 0 12-12-1z',i<2?'#b2d5b0':milk,'stroke-width="1.6"')}${i<2?pen('m66 '+(y+6)+' 4 4 9-13','#357058',2.7):''}<g transform="translate(84 ${y+2}) scale(.92 .8)">${paperLines}</g>`).join('')}</g>${pencil}`;break;
    case 'reply':
      art=`<g transform="rotate(-4 115 100)">
        ${shape('m107 96 17 0 2 73-15 2z',wood)}${pen('m115 118 2 41m4-33 0 16','#876140',1.5)}
        ${shape('M81 61q2-33 27-37l54 7q23 3 24 33l-2 48-94-8z',blue)}
        ${shape('M105 25q24-7 32 15 5 10 4 23l-1 43-60-4 1-40q0-30 24-37z',sky)}
        ${shape('M102 34q16-7 24 10 6 11 4 25l-1 29-43-4 1-32q1-22 15-28z','#304b5c')}
        ${shape('m138 101 46 5-1 10-48-7z','#346896')}${pen('m147 44 21 4m-24 4 24 4','#8db8e4',2)}
        ${shape('m163 71 3-45 25 2-1 16-18-1-3 30z',red)}${dot(165,72,4.2,ochre)}
        ${shape('M84 91l45 6q-4 20-20 33-7 5-17 4l-52-7q12-5 20-13z',blue)}
        ${shape('m87 93 38 5q-9 18-22 26-6 4-15 1l-39-4q20-8 38-28z',sky)}
        <g data-pen-origin><g class="mail-letter">${shape('m47 73 58-11 17 32-59 18z',milk)}${shape('m48 74 35 15 22-26z','#fbe1bd')}
        ${pen('m61 106 14-19m36 8-19-14','#957960',1.4)}${shape('m94 71 8-2 3 7-8 2z',red,'stroke-width="1"')}${pen('m65 94 11-3','#6481a0',1.6)}</g></g>
        ${pen('m144 88 5-3m-5 9 10-5m-7 11 13-6m-8 9 13-6','#2e6187',1.2)}${pen('m89 51q4-12 14-14m-16 23 1-4','#d5f0ee',2.2)}${pen('m48 123 15 2m-8 1 10 1','#527fa0',1.3)}${dot(83,100,2.8,ochre)}${pen('m47 165q37-3 64-1m18 3 32-1','#748d70',1.6)}${pen('m134 166q3-11 9-13m-5 14 11-7','#6f9467',2)}
        ${pen('m40 68-9-8m9 17-14-1m17 11-10 5','#ca7c44',2.4)}</g>`;break;
    case 'arrive':
      art=`${pen('M102 61q-42-32-18-44 17-10 35 19 15 25-4 39',red,6)}${pen('M110 56q-15-8-21 5-6 13 8 20 12 6 17-5',ink,3)}<g transform="rotate(19 145 108)">${shape('m123 61q11-11 24-3l12 11 2 62q0 9-8 12l-32 1q-8-1-9-10l1-63z',mint)}${dot(135,68,4,milk)}${text(116,120,'04',26,ink,0)}${pen('m118 129 33-1','#679076',1.8)}</g><g transform="rotate(29 80 114)">${shape('M64 77q0-17 17-19 17-2 20 13 3 14-9 20l-1 59-9 6-10-8 1-10 8-1v-9l-7-1v-9l8-1V94q-18-2-18-17z',ochre)}${dot(82,73,6,milk)}${pen('m85 100-1 43','#a47b42',2)}</g>${pen('m174 129 10 3m-12 4 8 7','#a9663f',2)}`;break;
    case 'handover':
      art=`<g transform="rotate(-7 108 106)">${shape('m30 55q42-15 78 3 39-15 72-5l5 91q-37-5-73 7-39-14-78-1z',blue)}${shape('m34 48q39-11 74 5l3 90q-38-15-73-1z',milk)}${shape('m108 53q35-16 69-6l5 88q-37-5-71 8z','#fff3ce')}${pen('m111 61 3 74','#c9b88c',2)}${text(47,76,'17:00',15,ink,-2)}${[82,98,113].map(y=>`<g transform="translate(46 ${y}) scale(.91 .72)">${paperLines}</g>`).join('')}${[65,82,99].map(y=>pen('m122 '+y+' 4 3 6-8m6 4 25-1','#779780',1.8)).join('')}${shape('m151 45 8 0 1 20-5-4-4 4z',red)}</g>${pencil}`;break;
    default: throw new Error(`Missing journal illustration for ${id}`);
  }
  return `<svg class="desk-illustration illustration-${id}" viewBox="10 12 198 166" fill="none" stroke="${ink}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${art}</svg>`;
};
