// القهوة: مشهد واحد طويل بتمشي فيه، كل زاوية لعبة
const Cafe=(()=>{
const W=8073,H=900,MX=W-660; // MX: باب قعدة السهرة، بين باب القهوة والتلفزيون
const ST=[ // عشر زوايا من اليمين لليسار
['trivia',['زاوية التلفزيون','ركن التلفاز'],['كل الأسئلة، ودقّ الجرس','كل الأسئلة، ولعبة الجرس'],'#ff4858'],
['stage',['كرسي الحكواتي','كرسي الحكواتي'],['تمثيل ورسم وحكايات','تمثيل ورسم وحكايات'],'#ffcc33'],
['tawla',['طاولة الزهر','طاولة الزهر'],['محبوسة، فرنجية، ولعبة أور','محبوسة وفرنجية ولعبة أور'],'#48e0c8'],
['cards',['طاولة الشدّة','طاولة الورق'],['طرنيب وتركس، وحاسبة نقاط','طرنيب وتركس وحاسبة نقاط'],'#ff70b0'],
['map',['حيط الخريطة','جدار الخريطة'],['ألغاز جغرافيا','ألغاز جغرافية'],'#70e050'],
['board',['لوح الحزازير','لوح الألغاز'],['حزازير وأمثال وكلمات','ألغاز وأمثال وكلمات'],'#ffcc33'],
['salfe',['قعدة البحرة','جلسة البحرة'],['ألعاب الشلّة: السالفة والسوق','ألعاب المجموعة'],'#58b8f8'],
['arcade',['زاوية الأتاري','ركن الأتاري'],['فيشة وخفّة وذاكرة','ألعاب أركيد وسرعة'],'#ff70b0'],
['wheel',['دولاب الأحكام','عجلة الأحكام'],['للخسران بس','للخاسرين فقط'],'#ff4858'],
['mandal',['خيمة المندل','خيمة المندل'],['فكّر بحدا، وبيعرفه','فكّر بشخص وسيعرفه'],'#48e0c8']];
// أماكن الأغراض: [يمين، يسار]. زاويتين فيهن غرضين جنب بعض، والبوفيه لأبو صطيف. نفس الأرقام بـtools/scene.js
const AX={},GX={},PAIR={trivia:'bell',salfe:'bench'};{let b=W-990;for(const k of ['trivia','bell','stage','kitchen','tawla','cards','map','board','bench','salfe','arcade','wheel','mandal']){const[r,l]={trivia:[280,200],bell:[200,280],bench:[280,210],salfe:[210,280]}[k]||[280,280];AX[k]=b-r;GX[k]=b=b-r-l}}
const at=k=>AX[k],gp=k=>GX[k],mid_=k=>PAIR[k]?Math.round((AX[k]+AX[PAIR[k]])/2):AX[k],X=i=>mid_(ST[i][0]);
// لوحة بزوايا مكسّرة
const box=(x,y,w,h,f,c,b=3)=>`<path d="M${x+b} ${y}h${w-2*b}v${b}h${b}v${h-2*b}h${-b}v${b}h${2*b-w}v${-b}h${-b}v${2*b-h}h${b}z" fill="${c}"/><path d="M${x+2*b} ${y+b}h${w-4*b}v${b}h${b}v${h-4*b}h${-b}v${b}h${4*b-w}v${-b}h${-b}v${4*b-h}h${b}z" fill="${f}"/>`;
// أماكن المخبّيات (gp: الفراغ اللي ع يسار الغرض)
// بسينات القهوة: صورة، مكان (نص القاعدة)، قياس، اسم
const cx_=id=>at(id),CATS=[['k0',cx_('bench')+6,800,84,93,'رمادة'],['k1',cx_('trivia')-78,391,105,66,'فحمة'],['k2',cx_('salfe')-122,692,84,93,'لولو'],['k3',cx_('stage')-116,788,105,66,'مشمش'],['k4',gp('tawla')-40,682,105,66,'بندق'],['k5',gp('board')+40,680,84,93,'زورو'],['k6',cx_('kitchen')+52,822,63,69,'فستق']];
const HOT=[...['stage','bell','kitchen','tawla','cards','map','board','salfe','arcade','wheel','mandal'].map(k=>['lamp',gp(k)-45,40,90,170,'فانوس']),['lamp',W-1035,40,90,170,'فانوس'],['lamp',MX+217,40,90,170,'فانوس'],['door',W-300,205,260,440,'باب القهوة'],...['bell','map','salfe','wheel'].map(k=>['win',gp(k)-70,232,140,298,'شبّاك']),['oud',gp('stage')-60,300,120,220,'عود'],['qanun',gp('arcade')-75,535,150,205,'قانون'],['tree',gp('kitchen')-80,385,160,350,'شجرة نارنج'],['clock',gp('tawla')-50,275,100,200,'ساعة حيط']];
let wx=W-330,moving=0,el;
const reduce=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const fit=()=>{const v=el?.firstChild;if(!v)return;const h=el.clientHeight,d=devicePixelRatio||1,k=Math.floor(h*d/300)*300/d;v.style.height=(k>h*.93?k:h)+'px'};
addEventListener('resize',fit);
function draw(){
  el=$('#cafe');const keep=el.scrollLeft,first=!el.firstChild;
  el.innerHTML=`<svg viewBox="0 0 ${W} ${H}" aria-label="${L('قهوة الشام من جوّا','مقهى الشام من الداخل')}"><image href="${Town.art()}" width="${W}" height="${H}" preserveAspectRatio="none"/><g id="wth" pointer-events="none"></g>${Ram.layer(W,at)}
<g fill="#b8ecf8" class="w" transform="translate(${at('salfe')} 0)"><path d="M-5 535h10v45h-10zM-30 550h10v10h-10zM-45 580h10v15h-10zM-50 625h10v15h-10zM20 550h10v10h-10zM35 580h10v15h-10zM40 625h10v15h-10z"/><path d="M-5 545h10v35h-10zM-40 560h10v10h-10zM-50 600h10v15h-10zM-55 650h10v15h-10zM30 560h10v10h-10zM40 600h10v15h-10zM45 650h10v15h-10z"/></g>
<g text-anchor="middle"><text class="d" x="${at('board')}" y="422" font-size="54" fill="#fff6dc">إله سنان</text><text class="d" x="${at('board')}" y="482" font-size="54" fill="#ffcc33">وما بيعض!</text></g>
${HOT.map(([k,x,y,w,h,n])=>`<rect data-a="egg" data-v="${k}" x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent" class="hot" aria-label="${n}"/>`).join('')}
<g transform="translate(${W-170} 142)" data-a="title" class="hot"><rect x="-160" y="-84" width="320" height="125" fill="transparent"/><text class="d" y="-4" text-anchor="middle" font-size="60" fill="#ffcc33">${L('قهوة الشام','مقهى الشام')}</text></g>
<rect data-a="buf" class="hot" x="${at('kitchen')-205}" y="245" width="410" height="500" fill="transparent" tabindex="0" role="button" aria-label="البوفيه"/>
${ST.map(([id,n,d,c],i)=>`<g class="st" data-a="walk" data-v="${id}" tabindex="0" role="button" aria-label="${L2(n)}: ${L2(d)}" transform="translate(${X(i)} 0)"><rect x="${PAIR[id]?-405:-205}" y="60" width="${PAIR[id]?810:410}" height="760" fill="transparent"/><g class="sign"><rect x="-203" y="98" width="406" height="152" fill="none"/><path d="M-165 187h140v4h-140zM25 187h140v4h-140zM-4 181h8v4h4v8h-4v4h-8v-4h-4v-8h4zM-20 186h8v6h-8zM12 186h8v6h-8z" fill="#c89838"/><text class="d" y="162" text-anchor="middle" font-size="54" fill="${c}">${L2(n)}</text><text class="b" y="221" text-anchor="middle" font-size="31" fill="#fff6dc">${L2(d)}</text></g></g>`).join('')}
<g id="maj"></g>
<rect data-a="egg" data-v="radio" class="hot" x="${at('bench')-185}" y="235" width="140" height="120" fill="transparent" aria-label="راديو"/><rect data-a="egg" data-v="coin" class="hot" x="${at('salfe')-130}" y="655" width="260" height="110" fill="transparent" aria-label="البحرة"/>
<g id="fun"></g>
<g id="cat" data-a="cat" tabindex="0" role="button" aria-label="بسينة القهوة" transform="translate(${at('kitchen')+90} 732)" shape-rendering="crispEdges"><g class="bn"><rect width="105" height="90" fill="transparent"/><image href="${IMG.cat}" width="105" height="90"/></g><g id="catfez" transform="translate(12 -22) scale(1.5)" ${fez?'':'visibility="hidden"'}>${px(up(SPR.fez[0]))}</g></g>
${CATS.map(([n,x,y,w,h,name],i)=>`<g class="kt" data-a="kit" data-v="${i}" tabindex="0" role="button" aria-label="${name}" transform="translate(${x-w/2} ${y-h})"><rect width="${w}" height="${h}" fill="transparent"/><g class="bn" style="animation-delay:-${i*.37}s"><image href="${IMG[n]}" width="${w}" height="${h}"/></g></g>`).join('')}
<g id="waiter" data-a="joke" tabindex="0" role="button" aria-label="أبو صطيف" style="transform:translate(${wx}px,840px)"><g class="bob" transform="translate(-68 -270) scale(7.5)"><image class="f1" href="${Town.waiter(1)}" width="28" height="35"/><image class="f2" href="${Town.waiter(2)}" width="28" height="35"/><image href="${Town.waiter(0)}" width="28" height="35"/></g><g id="say" visibility="hidden"><g class="bub">${box(-200,-380,400,84,'#fff6dc','#140c1c')}<text class="b" y="-327" text-anchor="middle" font-size="32" font-weight="700" fill="#140c1c"></text></g><path d="M-10-301h30v10h-10v10h-10z" fill="#fff6dc"/></g></g></svg>`;
  mjS='';maj();
  $('#places').innerHTML=`<button data-a="look" data-v="maj" style="--c:#d8283c">${L('قعدة السهرة','جلسة السهرة')}</button>`+ST.map(([id,n,,c])=>`<button data-a="look" data-v="${id}" style="--c:${c}">${L2(n)}</button>`).join('');
  fit();Fun.draw(el);
  if(first){el.scrollLeft=1e6;requestAnimationFrame(()=>el.scrollLeft=1e6);setTimeout(()=>document.body.classList.contains('in')||hi(),900)}else el.scrollLeft=keep;
}
const mx=x=>x*el.firstChild.getBoundingClientRect().width/W;
// ===== قعدة السهرة: من القهوة بيبيّن نصها من الباب، وبتكبس بتفوت لجوّا. بلا سهرة، إنت قاعد لحالك وناطر الشلّة =====
let mjS='',rmS='';
const mjD=()=>{const R=typeof Room=='undefined'?null:Room.party();return{R,t:R?R.town:Town.id(),ps:R?R.ps:[{i:-1,n:L('إنت','أنت'),lk:Look.me,st:Maj.ORD[0],me:1,c:'#d8283c'}],run:R&&R.ph!='lobby'}};
// الناس، والقدّام فوق اللي ورا. hot: بتنكبس
const folk=(ps,t,XY,hot,max=1e4)=>ps.slice().sort((a,b)=>Maj.SEAT[a.st][1]-Maj.SEAT[b.st][1]).map(p=>{const[x,y]=XY(p.st),ty=Math.min(y+4,max);return `<g class="${hot?'hot ':''}mjo ${p.on===false?'zz':''}" ${hot?`data-a="mjt" data-v="${p.i}" tabindex="0" role="button" aria-label="${esc(p.n)}"`:''} transform="translate(${x} 0)"><g class="bn" data-p="${p.i}" style="animation-delay:-${(p.i+2)*.43%2}s"><image href="${Maj.src(p,t)}" x="-60" y="${y-225}" width="120" height="225"/></g><g class="mjn"><rect x="-50" y="${ty}" width="100" height="38" fill="${p.c}" stroke="${p.me?'#ffcc33':'#140c1c'}" stroke-width="5"/><text class="b" y="${ty+28}" text-anchor="middle" font-size="27" font-weight="700" fill="#fff">${esc(p.n)}${p.s?` <tspan fill="#ffcc33">${p.s}</tspan>`:''}</text></g></g>`}).join('');
const tag=g=>$$('.mjn',g).forEach(n=>{const x=$('text',n),r=$('rect',n);let w=x.getComputedTextLength();if(w>112){x.setAttribute('font-size',Math.max(17,27*112/w|0));w=Math.min(116,x.getComputedTextLength())}r.setAttribute('x',-w/2-7);r.setAttribute('width',w+14)});
// فتحة الباب درج درج، متل قوس tools/scene.js (majTop)
const HOLE=(()=>{let d=`M${MX-198} 639`,q=0;for(let x=-66;x<66;x++){const y=3*Math.round(134-34*Math.sqrt(1-((x+.5)/66.5)**2));if(y!=q){d+=`V${y}`;q=y}d+='h3'}return d+'V639z'})();
function maj(){room();const g=el&&$('#maj',el);if(!g)return;const{R,t,ps,run}=mjD(),inn=R&&R.host?ps.filter(p=>!p.me):ps,n=inn.filter(p=>p.on!==false).length,XY=k=>{const[x,y]=Maj.SEAT[k];return[MX-600+x*3,138+y*3]},to=`data-a="go" data-v="${run?'room':'maj'}"`;
  const h=`<clipPath id="mjc"><path d="${HOLE}"/></clipPath><g clip-path="url(#mjc)"><image href="${Maj.img(t)}" x="${MX-960}" y="138" width="1920" height="975"/>${folk(inn.filter(p=>p.st<8),t,XY,0,597)}<path d="M${MX-198} 280h15v360h-15zM${MX+183} 280h15v360h-15z" fill="#140c1c" opacity=".35"/></g>
<g class="hot mjd" ${to} tabindex="0" role="button" aria-label="${L('قعدة السهرة: فوت لجوّا','جلسة السهرة: ادخل')}" transform="translate(${MX} 0)"><rect x="-315" y="98" width="630" height="650" fill="transparent"/><text class="d" y="162" text-anchor="middle" font-size="54" fill="#ffcc33">${L('قعدة السهرة','جلسة السهرة')}</text><text class="b" y="221" text-anchor="middle" font-size="31" fill="#fff6dc">${R?`${L('كود السهرة','رمز السهرة')}: ${esc(R.code)}`:L('اعزم رفقاتك والعبوا سوا','ادعُ أصدقاءك والعبوا معاً')}</text>
<g class="mjb">${box(-160,672,320,70,run?'#1c7c3c':'#d8283c','#140c1c')}<text class="d" y="720" text-anchor="middle" font-size="38" fill="#fff">${run?L('ارجع ع اللعبة','عد إلى اللعبة'):R&&n?`${L('ارجع لجوّا','عد إلى الداخل')} (${n})`:L('فوت لجوّا','ادخل')}</text></g></g>`;
  if(h==mjS)return;mjS=h;g.innerHTML=h;tag(g)}
// جوّا القاعة: الصورة مالية الشاشة، والكراسي الفاضية إلها +
function room(){const g=$('#mjv');if(!g)return;const{R,t,ps,run}=mjD(),XY=k=>Maj.SEAT[k].map(v=>v*3);
  const h=`<image href="${Maj.img(t)}" x="-360" width="1920" height="975"/>${Maj.ORD.filter(k=>!ps.some(p=>p.st==k)).map(k=>{const[x,y]=XY(k);return `<g class="hot mje" data-a="mjs" data-v="${k}" role="button" aria-label="${L('كرسي فاضي','مقعد فارغ')}" transform="translate(${x} ${y})"><rect x="-58" y="-120" width="116" height="125" fill="transparent"/>${box(-24,-72,48,48,'#fff6dc','#140c1c')}<path d="M-12-51h24v6h-24zM-3-60h6v24h-6z" fill="#d8283c"/></g>`}).join('')}${folk(ps,t,XY,1,633)}`;
  $('.mjq').hidden=!!R;$('.lvb').hidden=!R;$('.mjw_').textContent=R?'':Room.state();if(h==rmS&&g.firstChild)return;const first=!g.firstChild;rmS=h;g.innerHTML=h;tag(g);
  if(first)mid(ps)}
// إذا الكراسي كلها بتساع منوقف بالنص، وإلا منبلّش من عندك
const mid=ps=>{const w=$('.mjr');if(!w)return;const z=w.scrollWidth/640,me=ps?.find(p=>p.me);w.scrollLeft=(400*z<=w.clientWidth+2?320:Maj.SEAT[me?.st??3][0]+120)*z-w.clientWidth/2};addEventListener('resize',()=>mid(mjD().ps));
Views.maj=()=>{Room.enter();document.body.classList.add('mjin');Core.onLeave(()=>document.body.classList.remove('mjin'));
  Core.show(()=>L('قعدة السهرة','جلسة السهرة'),()=>{setTimeout(room);return `<button class="lvb" data-a="rbye" hidden><svg viewBox="0 0 12 12" shape-rendering="crispEdges" aria-hidden="true"><path fill="currentColor" d="M0 0h6v2H2v8h4v2H0zM4 5h4V3h1V2h1v2h1v1h1v2h-1v1h-1v2H9V9H8V7H4z"/></svg>${L('اطلع','خروج')}</button><div class="mjr" dir="ltr"><svg id="mjv" viewBox="-360 0 1920 975" ></svg></div><div class="mjq"><span class="mjw_" role="status"></span><button class="pri" data-a="inv">${L('اعزم رفقاتك','ادعُ أصدقاءك')}</button><button data-a="rlook">${L('شكلك','شكلك')}</button></div>`})};
function look(id,smooth=true){if(id=='maj')return el.scrollTo({left:mx(MX)-el.clientWidth/2,behavior:smooth&&!reduce()?'smooth':'auto'});if(!ST.some(s=>s[0]==id))return;el.scrollTo({left:mx(mid_(id))-el.clientWidth/2,behavior:smooth&&!reduce()?'smooth':'auto'})}
// وين هو هلق فعلاً، حتى لو بنص الطريق
const now_=()=>{const m=/matrix\(([^)]+)/.exec(getComputedStyle($('#waiter')).transform);return m?+m[1].split(',')[4]:wx};
// aim: وين رايحة الكاميرا. إذا أبو صطيف بعيد وما حدا شايفه، بيفوت من طرف الشاشة اللي هو صوبه بدل ما يمشي كل القهوة ع العمى
setInterval(()=>{if(!Core.open&&!document.hidden&&$('#waiter.go'))Core.snd('step')},310);
function walk(x,cb,aim){const w=$('#waiter');let from=now_();
  if(aim!=null&&!reduce()){const s=el.firstChild.getBoundingClientRect().width/W,vw=el.clientWidth/s,l=el.scrollLeft/s,t=Math.max(0,Math.min(W-vw,aim-vw/2)),lo=Math.min(l,t)-150,hi_=Math.max(l,t)+vw+90;
    if(from<lo&&x>lo)from=lo;else if(from>hi_&&x<hi_)from=hi_}
  const d=Math.abs(x-from),dur=reduce()?0:Math.min(1700,250+d*1.15);
  w.style.transitionDuration='0ms';w.style.transform=`translate(${from}px,840px)`;w.getBoundingClientRect();w.style.transitionTimingFunction=`steps(${Math.max(8,Math.round(dur/45))})`;w.style.transitionDuration=dur+'ms';w.classList.add('go');wx=x;w.style.transform=`translate(${x}px,840px)`;clearTimeout(moving);moving=setTimeout(()=>{w.classList.remove('go');cb&&cb()},dur)}
const OFF=()=>innerWidth>1000?280:innerWidth>600?205:130; // وين بيوقف أبو صطيف، بلا ما يغطّي الطاولة
const stand=id=>mid_(id)+(PAIR[id]?innerWidth>1000?480:0:OFF()); // بين الغرضين ع التلفون، وجنبهن ع الشاشة الكبيرة
const step=id=>{look(id);if(id=='maj')return walk(W-330,null,MX);walk(stand(id),null,mid_(id))};
A.buf=()=>{if(gone)return;const x=at('kitchen')+OFF();Math.abs(now_()-x)<30?A.joke():walk(x,()=>A.joke())};
A.look=step;
A.walk=id=>{look(id);walk(stand(id),()=>Core.go(id),mid_(id))};
// الفقاعة بتضل جوّا الشاشة حتى لو أبو صطيف ع الطرف
const keep=()=>{const g=$('#say .bub');if(!g)return;g.removeAttribute('transform');const b=g.getBoundingClientRect(),k=406/b.width,d=b.right>innerWidth-8?innerWidth-8-b.right:b.left<8?8-b.left:0;g.setAttribute('transform',`translate(${Math.max(-170,Math.min(170,d*k))} 0)`)};
// الحكي الطويل بينزل ع سطرين تلاتة والفقاعة بتكبر لفوق
let sayT;const say=(m,fact)=>{[0,300,700,1200,1800].forEach(t=>setTimeout(keep,t));const s=$('#say'),t=$('text',s);t.setAttribute('font-size',32);t.textContent=m;let ls=[m];
  if(t.getComputedTextLength()>360){t.setAttribute('font-size',29);ls=[''];for(const w of m.split(' ')){const n=ls.at(-1)?ls.at(-1)+' '+w:w;t.textContent=n;if(t.getComputedTextLength()>364&&ls.at(-1))ls.push(w);else ls[ls.length-1]=n}t.textContent='';
    for(let i=0;i<ls.length;i++){const e=document.createElementNS('http://www.w3.org/2000/svg','tspan');e.setAttribute('x',0);e.setAttribute('y',-327-(ls.length-1-i)*38);e.textContent=ls[i];t.append(e)}}
  const h=84+(ls.length-1)*38,b=$('.bub',s);b.querySelectorAll('path').forEach(e=>e.remove());b.insertAdjacentHTML('afterbegin',box(-200,-296-h,400,h,'#fff6dc',fact?'#0c5c68':'#140c1c'));s.setAttribute('visibility','visible');
  clearTimeout(sayT);sayT=setTimeout(()=>$('#say')?.setAttribute('visibility','hidden'),3200+(ls.length-1)*1500)};
const KIT=new Set(),CAT_SAY=['البرغل ما بحبه. في سمك؟','خخخخ… عم إحلم بالكبّة.','البحرة إلي، والسمك إلي.','الحكواتي عم يحكي، وأنا عم نام.','هالكرسي محجوز من سنة الـ75.','شفت الجواب ع اللوح وما بقول.','ماما! أبو صطيف عطاني جبنة!'];
A.kit=i=>{KIT.add(i);Core.tune([[880,1],[1175,1],[784,2]],.08);Core.toast(CATS[i][5]+': '+CAT_SAY[i]);if(KIT.size==CATS.length)setTimeout(()=>Core.egg('cats'),1500)};
let jk=0,pets=0,ttl=0,gone=false;var fez=store.get('eggs',[]).includes('cat');
A.joke=()=>{if(gone)return;if(++jk%9==0){gone=true;say('خلص! بدّي استقيل!');setTimeout(()=>walk(W+200,()=>setTimeout(()=>{walk(W-330,()=>{gone=false;say('رجعت… نسيت الطربوش.')});Core.egg('quit')},1500)),1300)}else{const f=!!((tk_++)%2);say(f?L2(Core.deal('fact',Ram.facts())):Core.deal('joke',JOKES),f)}};var tk_=Math.random()<.5?0:1;
A.cat=()=>{if(++pets>=5&&!fez){fez=true;$('#catfez').setAttribute('visibility','visible');Core.toast('البسينة صارت عكيدة!');Core.egg('cat')}else Core.toast(pick(fez?['عكيدة البسينات بأمرك.','مياو، ناولني السلحدار.','الطربوش ضيّق شوي.']:['مياو… جوعانة، في شاورما؟','البسينة نايمة ع الحساب.','اتركني، عم احضر باب الحارة.','خرخرخرخر…','كمان، ورا الأدن.']))};
// حجاز ع الري: من تأليف القهوة
const D=293.7,Eb=311.1,Fs=370,G=392,Aa=440,Bb=466.2,C=523.3,MU=[[D,1],[Fs,1],[G,1],[Aa,2],[G,1],[Fs,1],[Eb,1],[Fs,1],[G,1],[Fs,1],[Eb,1],[D,3],[0,1],[Aa,1],[Bb,1],[C,1],[Bb,1],[Aa,2],[G,1],[Fs,1],[G,1],[Aa,1],[G,1],[Fs,1],[Eb,1],[Fs,1],[D,3]];
const dabke=()=>{document.body.classList.add('dabke');Core.tune([...MU,...MU],.17);say('يلا ع الدبكة! دقّوا الأرض!');Core.egg('dabke');setTimeout(()=>document.body.classList.remove('dabke'),11000)};
A.title=()=>{if(++ttl%10==0)dabke()};
// نوطات بتطير من الآلة، وحدة مع كل نغمة
const NOTE=['M10 0h5v30h-5zM0 25h15v10h-15zM15 0h5v5h-5zM20 5h5v10h-5z','M10 0h30v5h-30zM10 5h5v25h-5zM35 5h5v20h-5zM0 25h15v10h-15zM25 20h15v10h-15z'],NCOL=['#ffcc33','#ff7888','#48e0c8','#fff6dc','#58b8f8'];
const notes=(k,n,ms)=>{if(reduce())return;const [,x,y,w]=HOT.find(h=>h[0]==k);for(let i=0;i<n;i++)setTimeout(()=>{const v=el.firstChild;if(!v||document.body.classList.contains('in'))return;
  const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('transform',`translate(${Math.round((x+w*(.15+Math.random()*.6))/5)*5} ${y+45})`);g.setAttribute('pointer-events','none');
  g.innerHTML=`<g class="nt" style="--dx:${(Math.random()*110-55)|0}px"><path d="${NOTE[i%2]}" fill="${NCOL[i%5]}" stroke="#140c1c" stroke-width="5" paint-order="stroke"/></g>`;v.append(g);setTimeout(()=>g.remove(),1700)},i*ms)};
const SEC={lamp(){if(el.classList.contains('dark'))return;el.classList.add('dark');Core.snd('no');say(pick(['انقطعت الكهربا! حدا معه شمعة؟','التقنين وصل ع القهوة!','يا أبو صطيف، المولّدة!']));setTimeout(()=>{el.classList.remove('dark');Core.snd('ok');say('إجت الكهربا! يا سلاااام!')},2600)},
door(){Core.snd('wood');setTimeout(()=>Core.snd('wood'),170);setTimeout(()=>Core.snd('wood'),340);say(pick(['مين؟ «أنا.» مين أنا؟ «أنا أنا.»','الجار بدّه بصلتين.','بيّاع اليانصيب… قولوله مسافرين.','المختار! خبّوا الدفاتر.','«مرحبا، هون عرس بيت أبو أحمد؟»','ساعي البريد، ومعه رسالة من سنة 1998.']))},
win(){Fun.sky()},
clock(){say(pick(['الساعة هلق: بعد شوي.','وقفت من يوم ما وقف الترام.','صار وقت الشاي. دايماً.','خمس دقايق وجايين. من ساعتين.']))},
oud(){const m=Maqam.play('oud');notes('oud',m.n,m.ms);say(`مقام ${m.name}. ${pick(['إيدك عن العود، هاد لجدّي!','جدّي كان يبكّي فيه الحارة.','آآآه يا ليل!'])}`)},
qanun(){const m=Maqam.play('qanun');notes('qanun',m.n,m.ms);say(`مقام ${m.name}. ${pick(['78 وتر، وبيضل واحد مو مدوزن.','القانون الوحيد الماشي بالقهوة.'])}`)},
tree(){say(pick(['ارجع النارنجة لمحلها!','نارنج مو برتقال يا فهيم. جرّبه وشوف.','وقعت وحدة… ع راس الزبون.']))},
radio(){Fun.radio()},
coin(){Fun.coin()}};
A.egg=k=>{if(gone)return;SEC[k]();Core.egg(k)};
const KON='ArrowUp,ArrowUp,ArrowDown,ArrowDown,ArrowLeft,ArrowRight,ArrowLeft,ArrowRight'.split(',');let ks=[];
addEventListener('keydown',e=>{ks=[...ks,e.key].slice(-8);if(!document.body.classList.contains('in')&&ks.join()==KON.join()){ks=[];dabke()}});
const hi=()=>{const d=new Date(),k=(d.getMonth()+1)+'-'+d.getDate();say({'4-17':'عيد الجلاء! الشاي اليوم ع حساب القهوة.','12-8':'8 كانون الأول… كاسة شاي ع روح الأبطال.','3-21':'عيد الأم! حدا يدقّ لأمه هلق.','12-31':'خليك لبعد نص الليل، في كنافة.','1-1':'سنة جديدة، ونفس الكرسي المكسور.','12-24':'كل عام وإنتو بخير! الكنافة ع النار.','12-25':'كل عام وإنتو بخير! الكنافة ع النار.'}[k]||(Math.random()<.6&&Town.hi())||pick(['يا أهلا وسهلا! نقّوا طاولة.','نوّرتوا القهوة!','تفضّلوا، الشاي ع الطريق.']))};
addEventListener('keydown',e=>{if(document.body.classList.contains('in')||!/^Arrow(Left|Right)$/.test(e.key)||e.target.closest?.('#hud'))return;e.preventDefault();
  let i=ST.reduce((b,_,k)=>Math.abs(stand(ST[k][0])-wx)<Math.abs(stand(ST[b][0])-wx)?k:b,0);if(e.key=='ArrowLeft'&&!(i==0&&wx>stand('trivia')+10))i++;if(e.key=='ArrowRight')i--;i=Math.max(0,Math.min(ST.length-1,i));step(ST[i][0]);$(`[data-a=walk][data-v=${ST[i][0]}]`).focus({preventScroll:true})});
// سحب بالفأرة
let drag=null;addEventListener('pointerdown',e=>{if(e.pointerType=='mouse'&&e.target.closest('#cafe'))drag={x:e.clientX,s:el.scrollLeft,m:0}});
addEventListener('pointermove',e=>{if(!drag)return;const d=e.clientX-drag.x;if(Math.abs(d)>6)drag.m=1;if(drag.m)el.scrollLeft=drag.s-d});
addEventListener('pointerup',()=>{if(drag?.m){const f=e=>e.stopPropagation();addEventListener('click',f,true);setTimeout(()=>removeEventListener('click',f,true),50)}drag=null});
addEventListener('wheel',e=>{if(e.target.closest?.('#cafe')&&Math.abs(e.deltaY)>Math.abs(e.deltaX))el.scrollLeft+=e.deltaY},{passive:true});
return {draw,fit(){const s=el&&el.scrollLeft/(el.scrollWidth||1);fit();if(el)el.scrollLeft=s*el.scrollWidth},say,gp,dabke:()=>MU,W,MX,ST,CATS,at,mid:mid_,maj,focus:id=>{maj();if(['room','shakl','sahra','maj'].includes(id)){look('maj',false);return walk(W-330)}look(id,false);walk(stand(ST.some(s=>s[0]==id)?id:'trivia'))}};
})();
