// ---------- لعب القهوة: راديو، أركيلة، فنجان أم زكي، طقس الشبابيك، أمنيات البحرة، وتلفون الحيط ----------
// الحكي هون سوري دايماً
const Fun=(()=>{
let el,sky=null,skyN=0;const W=Cafe.W,NS='http://www.w3.org/2000/svg',inn=()=>document.body.classList.contains('in'),slow=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const U=()=>el.firstChild.getBoundingClientRect().width/W,view=()=>{const s=U();return{l:el.scrollLeft/s,w:el.clientWidth/s}};
const G=(html,at='#fun',tr='')=>{const g=document.createElementNS(NS,'g');g.innerHTML=html;if(tr)g.setAttribute('transform',tr);$(at,el)?.append(g);return g};
const hiss=(d,f,v,type='lowpass',t0=0)=>{const ac=Core.audio();if(!ac)return null;const n=Ear.noise(ac),b=ac.createBiquadFilter(),g=ac.createGain(),t=ac.currentTime+t0;b.type=type;b.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+Math.min(.3,d*.15));g.gain.linearRampToValueAtTime(.0001,t+d);n.connect(b).connect(g).connect(ac.destination);n.start(t);n.stop(t+d+.05);return n};

// ===== لوح زغير فوق شريط الزوايا =====
let popOff=null,popK='';
const pop=(k,title,body,btns=[],off)=>{if(popK!=k)close();popK=k;popOff=off||null;let p=$('#pop');if(!p){p=document.createElement('div');p.id='pop';p.setAttribute('role','dialog');document.body.append(p)}
  p.className='on p_'+k;p.setAttribute('aria-label',title);p.innerHTML=`<div class="ph_"><b>${title}</b><button data-a="popx" aria-label="سكّر">×</button></div><div class="pb_">${body}</div>${btns.length?`<div class="row">${btns.map(([t,a,v='',c=''])=>`<button class="${c}" data-a="${a}" data-v="${v}">${t}</button>`).join('')}</div>`:''}`};
const hide=()=>{const p=$('#pop');if(p){p.className='';p.innerHTML=''}popK='';popOff=null};
const close=()=>{const f=popOff;hide();f&&f()};
A.popx=close;addEventListener('keydown',e=>{if(e.key=='Escape'&&popK&&!inn())close()});
addEventListener('hashchange',()=>{if(location.hash.length>1){close();radioOff()}});

// ===== ١. الراديو =====
// إذا أبو صطيف برّا الشاشة، الحكي بيطلع فوق
let tT;const tell=t=>{const r=$('#waiter')?.getBoundingClientRect();if(r&&r.left>-40&&r.right<innerWidth+90)return Cafe.say(t);clearTimeout(tT);tT=setTimeout(()=>inn()||Core.toast(t),$('#toast').className=='on'?1700:150)};
const NEWS=['عاجل: اختفاء آخر قطعة كبّة من البرّاد، والتحقيق جاري مع الكل.','مصدر مطّلع: الشاي رح يجهز «بعد دقيقتين»، للمرة السابعة اليوم.','اكتشاف كرسي بالقهوة ما بيهزّ. العلما محتارين.','خمس شباب اتفقوا وين يسهروا من أول مرة، والأهالي مو مصدّقين.','أبو صطيف بينفي نفياً قاطعاً إنه زاد الماي ع الشاي.','ميكروباص وقف ع الموقف تماماً، والركاب صفّقوا.','ارتفاع حاد بسعر كلمة «تكرم»، ومخاوف من انقطاعها بالسوق.','بسينة القهوة بتستلم إدارة البوفيه، وأول قرار: سمك للكل.','ضبط شخص عم يحط بصل بالفتّوش وهو عم يقول «هيك أطيب».','دراسة جديدة: 9 من 10 قالوا «شوي وجاي» كانوا لسا بالتياب الجوّانية.','عريس قال «العرس الساعة 8»، والمعازيم وصلوا 8. ما في حدا بالصالة.','العثور ع ريموت التلفزيون. كان بالبرّاد. التفاصيل بعد شوي.'];
const WTH=['الطقس اليوم: شوب، وبكرا شوب، والمكيّف معه إجازة.','غيوم من الشرق، وأقارب من حمص، خلّوا الغدا جاهز.','رياح خفيفة، وانشروا الغسيل ع مسؤوليتكن.','مطر متوقّع، يعني الشوارع بحيرات والميكرو بيصير مركب.','ضباب كثيف بالقهوة، سببه أركيلة أبو عبدو.','التقنين: الكهربا بتجي ساعة ما بتكون بالبيت.'];
const REQ=['من سميرة لخطيبها: «اشتقتلك، وجيب معك خبز». منهديها هالمعزوفة.','من شلّة الشدّة لأبو عمر: «لسا إلنا معك دين طرنيب».','من مجهول لجاره: «وطّي الراديو، عم إسمعه من عندك».','من أم وليد لوليد: «البس كنزة». معزوفة دافية.','من فستق البسينة لكل السمك بالبحرة: «قريباً».'];
const GOS=['ما بحب إحكي ع حدا، بس قرّبوا لقلّكن…','بنت أبو نبيل انخطبت، وما قلتلكن أنا.','شفت أبو صطيف عم ياكل كنافة ع الواقف. لحاله!','جارتنا غيّرت البرادي، ونحنا ساكتين عم نستنى التفسير.','سمعت إنه الحكواتي ناسي نهاية القصة من سنة الـ92.','وهلق فاصل، بدّي إطفي ع الطبخة.'];
const ST=[[90.2,'إذاعة القهوة','عود وبس',()=>mus('oud')],[93,'الأخبار العاجلة جداً','',()=>talk(NEWS)],[95.8,'دبكة إف إم','دقّوا الأرض!',()=>mus('kaman',pick(['mal','sai']))],[98.6,'الطقس والتقنين','',()=>talk(WTH)],[101.4,'ما يطلبه المستمعون','',()=>{line(Core.deal('req',REQ));mus('qanun')}],[104.2,'راديو أم زكي','',()=>talk(GOS)],[106.8,'سهرة ناي','وطّوا الضو',()=>mus('nay')]];
let fr=store.get('radio',93),on=false,rt,cur=-2,stat=null;
const line=t=>{const e=$('#rdl');if(e)e.textContent=t;else if(!inn())tell(t)};
const mus=(k,w)=>{const p={k,w,m:w?pick([1,2,4]):pick([0,1,2,3,4]),s:Ear.phrase()};Ear.play(p);rt=setTimeout(()=>mus(k,w),Ear.len(p)*1000+150)};
const bla=n=>Core.tune([...Array(n)].map(()=>[Math.random()<.18?0:150+Math.random()*110,.5+Math.random()*.6]),.12);
const talk=(L_,first=1)=>{const t=Core.deal('rad'+L_.length+L_[0].length,L_);if(first)Core.tune([[784,1],[988,1],[1175,1],[988,2]],.12);rt=setTimeout(()=>{line(t);bla(Math.min(26,8+t.length/3|0));rt=setTimeout(()=>talk(L_,0),3200+t.length*55)},first?750:0)};
const hush=()=>{clearTimeout(rt);Ear.stop();try{stat?.stop()}catch{}stat=null};
const radioOff=()=>{if(!on)return;on=false;cur=-2;hush();$('#fun .rdn')?.remove()};
const tuneTo=f=>{fr=Math.round(f*10)/10;store.set('radio',fr);const i=ST.findIndex(s=>Math.abs(s[0]-fr)<.5),n=$('#rdn'),q=$('#rdf');if(q)q.textContent=fr.toFixed(1);if(n)n.textContent=i<0?'خشششش…':ST[i][1];if(i==cur&&on)return;cur=i;on=true;hush();
  if(i<0){line('ما في محطة هون، حرّك شوي.');stat=hiss(4,2600,.05,'bandpass')}else{line(ST[i][2]||'…');ST[i][3]()}};
const radio=()=>{const R=()=>{pop('radio','الراديو',`<div class="rdd"><b id="rdf" dir="ltr"></b><span id="rdn"></span></div><div class="rdx" dir="ltr"><div class="tks">${[...Array(21)].map((_,i)=>`<i class="${i%4==2?'b':''}"></i>`).join('')}${ST.map(s=>`<u style="left:${(s[0]-88)/20*100}%"></u>`).join('')}</div><input id="rdr" type="range" min="88" max="108" step="0.2" value="${fr}" aria-label="موجة الراديو"></div><p id="rdl" role="status"></p>`,[['المحطة اللي قبل','rds','-1'],['اللي بعدها','rds','1'],['خلّيه شغّال','rdk','','pri']],radioOff);cur=-2;tuneTo(fr)};R();if(!$('#fun .rdn'))G('<g class="bn"><path d="M10 0h5v30h-5zM0 25h15v10h-15zM15 0h5v5h-5zM20 5h5v10h-5z" fill="#ffcc33" stroke="#140c1c" stroke-width="4" paint-order="stroke"/></g>','#fun',`translate(${Cafe.at('bench')-52} 292)`).classList.add('rdn')};
document.addEventListener('input',e=>{if(e.target.id=='rdr')tuneTo(+e.target.value)});
A.rds=v=>{const l=ST.map(s=>s[0]),n=v>0?l.find(x=>x>fr+.5)??l[0]:l.findLast(x=>x<fr-.5)??l.at(-1);$('#rdr').value=n;tuneTo(n)};
A.rdk=()=>{hide();Core.toast('الراديو شغّال. اكبس عليه لتطفّيه')};

// ===== ٢. الأركيلة =====
const HX=4801,HY=652,RING='M10 0h30v5h-30zM5 5h5v5h-5zM40 5h5v5h-5zM0 10h5v10H0zM45 10h5v10h-5zM5 20h5v5H5zM40 20h5v5h-5zM10 25h30v5H10z';let puf=0;
const smoke=()=>{Core.egg('smoke');const ac=Core.audio();if(ac)for(let i=0;i<14;i++){const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.085+Math.random()*.03,f=110+Math.random()*120;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*2.1,t+.06);g.gain.setValueAtTime(.13,t);g.gain.exponentialRampToValueAtTime(.0001,t+.075);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.09)}
  for(let i=0;i<12;i++)setTimeout(()=>{const g=G('<path class="bbl" d="M0 0h6v6H0z" fill="#b8ecf8"/>','#fun',`translate(${4775+Math.random()*32|0} ${786+Math.random()*12|0})`);setTimeout(()=>g.remove(),700)},i*95);
  if(!slow())for(let i=0;i<5;i++)setTimeout(()=>{const g=G(`<g class="rng" style="--dx:${(i-2)*26}px"><path d="${RING}" fill="#fff6dc"/><path d="${RING}" transform="translate(0 5)" fill="#c0c8d8" opacity=".6"/></g>`,'#fun',`translate(${HX-25} ${HY-40})`);setTimeout(()=>g.remove(),3300)},1100+i*420);
  tell(['تفاحتين ولا نعنع؟','حلقة جوّا حلقة! هاد فنّ مو دخان.','أبو عبدو محجوز ع هالنبريش من العصر.','الجمرة بدّها تغيير… بعد هالنفس.','ديروا بالكن ع صدركن، هي للفرجة بس.'][puf++%5])};

// ===== ٣. فنجان أم زكي =====
const SG=[['سمكة','..####.#|.#######|#.######|.#######|..####.#','رزقة جاية ع الطريق، بس عالقة ع حاجز.','في مصاري رح تدخل جيبتك… وتطلع من التانية.'],['مفتاح','.###....|#...####|#...#.#.|.###....','باب مسكّر رح ينفتح. جرّب «اسحب» بدل «ادفع».','رح تلاقي المفتاح اللي عم تدوّر عليه، بعد ما تغيّر القفل.'],['عصفور','...##...|#.####..|######.#|.#####..|...#....','خبر حلو جاي طاير. لا تسكّر الشبّاك.','حدا بعيد عم يحكي عليك هلق. منيح، منيح، لا تخاف.'],['طريق','#......#|.#....#.|..#..#..|...##...|...##...|..#..#..','سفرة قريبة. يمكن ع باريس، يمكن ع باب سريجة.','قدّامك طريقين، والتنين زحمة.'],['قلب','.##.##..|#######.|#######.|.#####..|..###...|...#....','في حدا بيحبك بالسر. حتى هو ما بيعرف.','قلبك أبيض متل اللبنة، بس لا تتركه برّا البرّاد.'],['عين','..####..|.#....#.|#..##..#|.#....#.|..####..','عين عليك يا ابني! بخّر البيت، وخبّي الكنافة.','العين صابت الغسّالة عنك. احمد ربك.'],['خاتم','..##....|.####...|..##....|.#..#...|#....#..|.#..#...|..##....','خطبة قريبة! يمكن مو إلك، بس رح تاكل كنافة.','خاتم… أو كعكة. الفنجان مو واضح.'],['جمل','..#..#..|.######.|#######.|#.#..#..|..#..#..','صبرك صبر جمال، والجمل كمان عم يسأل لأيمت.','رح تشيل حمل تقيل: غراض السوق كلها بنقلة وحدة.']];
const TIP=['الرقم اللي بيجيب الحظ: 7. واللي بيجيب الهمّ: رقم المختار.','نصيحة: لا تلعب طرنيب مع حدا اسمه أبو عمر هالأسبوع.','بعد تلات إشارات… يا أيام، يا سنين، يا إشارات مرور.','واشرب ماي، مو كلّه قهوة.','وفي حدا عم ياكل من صحنك. اتطلّع يمينك.','وسلّم ع إمّك، من زمان ما حكيتها.','وهي عليّي، المرة الجاي بليرة.'];
const face=(k,sg)=>{const N=44,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d'),m=N/2-.5;for(let j=0;j<N;j++)for(let i=0;i<N;i++){const r=Math.hypot(i-m,j-m);let q=null;if(r<21.6)q=r>20.6?'#140c1c':r>18?(((Math.atan2(j-m,i-m)*8/Math.PI+16)|0)%2?'#fff6dc':'#18a0a0'):r>16.6?'#c0c8d8':k=='full'?(r>15?'#502810':(i+j*2)%9<1&&r<12?'#88481c':'#301408'):'#fff6dc';if(q){x.fillStyle=q;x.fillRect(i,j,1,1)}}
  if(k!='full'){const a=[...Array(7)].map(()=>[Math.random()*6.28,11+Math.random()*4,2+Math.random()*3]);for(let j=0;j<N;j++)for(let i=0;i<N;i++){const X=i-m,Y=j-m,r=Math.hypot(X,Y);if(r>16.5)continue;const d=a.some(([t,l,s])=>Math.hypot(X-Math.cos(t)*l,Y-Math.sin(t)*l)<s);if(d||r>15.2){x.fillStyle=(i*3+j*5)%7?'#502810':'#88481c';x.fillRect(i,j,1,1)}}
    const b=sg[1].split('|');x.fillStyle='#fff6dc';x.fillRect(12,14,20,17);b.forEach((r,j)=>[...r].forEach((h,i)=>{if(h=='#'){x.fillStyle='#301408';x.fillRect(14+i*2,(15+(7-b.length)|0)+j*2,2,2)}}))}
  return `<img class="fnj" src="${c.toDataURL()}" alt="">`};
let cupT;
const cup=st=>{clearTimeout(cupT);const off=()=>clearTimeout(cupT);
  if(!st)return pop('cup','فنجان أم زكي',face('full')+'<p>«اشرب قهوتك ع مهلك، وانوي نيّة، وبعدين اقلب الفنجان.»</p>',[['شربت، اقلبه!','fnj','1','pri']],off);
  if(st==1){Core.snd('tap');pop('cup','فنجان أم زكي',`<img class="fnj dn" src="${PROPS.cupd}" alt=""><p>${pick(['«لحظة… خلّي التفل ينزل.»','«لا تتطلّع! بيستحي.»','«نظّارتي وين؟ آه، ع راسي.»'])}</p>`,[],off);cupT=setTimeout(()=>popK=='cup'&&cup(2),2300);return}
  const g=Core.deal('fal',SG);Core.egg('fal');Core.tune([[523,1],[659,1],[784,1],[1047,3]],.12);pop('cup','فنجان أم زكي',face('sg',g)+`<p>«شايفتلك <b>${g[0]}</b>. ${pick(g.slice(2))}</p><p>${Core.deal('tip',TIP)}»</p>`,[['فنجان تاني','fnj','','pri']],off)};
A.fnj=v=>cup(+v||0);

// ===== ٤. طقس الشبابيك =====
const SKY=['day','night','rain','snow'],SAY={day:['طلعت الشمس! افتحوا الشبابيك.','صباح الخير! الشاي التقيل للصبح.'],night:['ليل وسهر! هلق بتبلّش القهوة.','نزّل الليل… مين معه حكاية؟'],rain:['شتّي يا دنيا، تزيد بيوتنا حمرا!','مطر! مين نشر الغسيل؟'],snow:['تلج! أبو صطيف، ولّع الصوبيا!','تلّجت! بكرا ما في مدرسة!']};
const base=()=>Town.id()=='sham'?'night':'day',wins=['bell','map','salfe','wheel'],hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),B4=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]],dz=(x,y)=>B4[y&3][x&3]/16,rn=(x,y)=>{const v=Math.sin(x*127.1+y*311.7)*43758.5;return v-Math.floor(v)};
const sg36=s=>{let n=0n;for(const c of s)n=n*36n+BigInt(parseInt(c,36));return n.toString(2).padStart(100,'0')};
const paint=()=>{const L_=$('#wth',el);if(!L_)return;L_.innerHTML='';const md=sky;if(!md||md==base())return;const me=++skyN,im=new Image();im.onload=()=>{if(me!=skyN||!L_.isConnected)return;try{
  const mk=PROPS.open.split(' ').map(sg36),R=[{x:Math.round(Cafe.at('salfe')/3)-50,y:85,w:100,h:134,m:(x,y)=>mk[y][x]=='1'},...wins.map(i=>({x:Math.round(Cafe.gp(i)/3)-12,y:85,w:25,h:42,pn:1,m:(x,y)=>y>=12||Math.hypot(x-12,y-12)<=12.4}))];let h=md=='night'?`<rect width="${W}" height="900" fill="#102450" opacity=".26"/>`:md=='rain'?`<rect width="${W}" height="900" fill="#3c4c6c" opacity=".14"/>`:'';
  for(const r of R){const c=document.createElement('canvas');c.width=r.w;c.height=r.h;const o=c.getContext('2d',{willReadFrequently:true});o.drawImage(im,r.x,r.y,r.w,r.h,0,0,r.w,r.h);const I=o.getImageData(0,0,r.w,r.h),d=I.data,at=(x,y)=>(y*r.w+x)*4,key=i=>d[i]<<16|d[i+1]<<8|d[i+2],glass=r.pn&&Town.id()=='sham';
    // السما: منعبّي من فوق بنفس ألوانها
    const S=new Uint8Array(r.w*r.h);if(!glass){const cl=new Set([0xb8ecf8]);for(let y=0;y<(r.pn?8:16);y++)for(let x=0;x<r.w;x++)if(r.m(x,y)){const k=key(at(x,y));if(k!=0xfff6dc)cl.add(k)}
      const q=[];for(let x=0;x<r.w;x++)for(let y=0;y<14;y++)if(r.m(x,y))q.push([x,y]);while(q.length){const [x,y]=q.pop();if(x<0||y<0||x>=r.w||y>=r.h||S[y*r.w+x]||!r.m(x,y))continue;const k=key(at(x,y));if(!cl.has(k)&&!(y<(r.pn?14:52)&&(k==0xfff6dc||k==0xf0d890||k==0xffcc33||k==0xe8d8a8)&&base()=='night')&&!(y<56&&base()=='day'&&(k==0xffcc33||k==0xffe88c||k==0xf4b0a0||k==0x7c5c98)))continue;S[y*r.w+x]=1;q.push([x+1,y],[x-1,y],[x,y+1],[x,y-1])}}
    const out=o.createImageData(r.w,r.h),e=out.data;for(let y=0;y<r.h;y++)for(let x=0;x<r.w;x++){if(!r.m(x,y))continue;const i=at(x,y);let p=[d[i],d[i+1],d[i+2]];const t=y/r.h+dz(x,y)*.28;
      if(S[y*r.w+x]){p=hx(md=='night'?(rn(x,y)>.985?'#fff6dc':t>.62?'#2858a8':'#102450'):md=='day'?(t>.42?'#b8ecf8':'#58b8f8'):md=='rain'?(t>.4?'#a8b0b8':'#7884a0'):(t>.34?'#f4f0e8':'#c0c8d8'));
        if(!r.pn){const X=x-68,Y=y-24;if(md=='night'&&X*X+Y*Y<=36&&(X-3)**2+(Y+1)**2>22)p=hx('#ffe88c');if(md=='day'&&X*X+Y*Y<=40)p=hx(X*X+Y*Y<=24?'#ffcc33':'#ffe88c')}}
      else if(md=='night')p=[p[0]*.36,p[1]*.42,p[2]*.68];else if(md=='day')p=p.map(v=>Math.min(255,v*1.16+12));else if(md=='rain'){const g=(p[0]+p[1]+p[2])/3;p=[p[0]*.42+g*.3,p[1]*.45+g*.32,p[2]*.5+g*.36]}
      else{const up=k=>y>=k&&(S[(y-k)*r.w+x]);if(up(1)||up(2)&&rn(x,y)>.2||up(3)&&rn(x,y)>.6||rn(x,y)>.9&&y>r.h*.5&&!glass)p=hx('#fff6dc');else p=p.map((v,j)=>v*.78+[44,48,56][j])}
      e[i]=p[0];e[i+1]=p[1];e[i+2]=p[2];e[i+3]=255}
    o.putImageData(out,0,0);const im_=(u,c='')=>`<image class="${c}" href="${u}" x="${r.x*3}" y="${r.y*3}" width="${r.w*3}" height="${r.h*3}"/>`;h+=im_(c.toDataURL());
    // شتي وتلج: أربع صور ورا بعض
    if(md=='rain'||md=='snow'){const n=r.w*r.h/(md=='rain'?95:70)|0;for(let f=0;f<4;f++){o.clearRect(0,0,r.w,r.h);for(let j=0;j<n;j++){const sp=md=='rain'?r.h:r.h,y0=(rn(j,7)*r.h+f*r.h/4*(md=='rain'?3:1))%sp|0,x0=(rn(j,3)*r.w+(md=='snow'?Math.round(Math.sin(f*1.57+j)*1.4):-f*2)+r.w)%r.w|0;for(let k=0;k<(md=='rain'?4:j%4?1:2);k++){const X=x0-(md=='rain'&&k>1?1:0),Y=y0+k;if(X>=0&&Y<r.h&&r.m(X,Y)){o.fillStyle=md=='rain'?(k?'#b8ecf8':'#fff6dc'):'#ffffff';o.fillRect(X,Y,1,1)}}}h+=im_(c.toDataURL(),`wf w${f} ${md}`)}}}
  L_.innerHTML=h}catch(e){console.warn('sky',e.message)}};im.src=Town.art()};
const nextSky=()=>{sky=SKY[(SKY.indexOf(sky||base())+1)%4];paint();Core.egg('sky');if(sky=='rain'){hiss(5,1500,.09);if(Math.random()<.5)hiss(2.2,130,.5,'lowpass',.6)}else Core.tune(sky=='day'?[[784,1],[988,1],[1175,2]]:sky=='night'?[[392,2],[330,2],[262,3]]:[[1568,1],[1319,1],[1568,1],[2093,2]],.1);tell(pick(SAY[sky]))};

// ===== ٥. البحرة =====
let toss=0;const coinsN=()=>store.get('coins',0);
const drawCoins=()=>{const g=$('#coins',el);if(g){const x=Cafe.at('salfe');g.innerHTML=[...Array(Math.min(16,coinsN()))].map((_,i)=>`<path d="M${Math.round(x-84+rn(i,1)*58+(i%2)*106)} ${676+Math.round(rn(i,2)*4)*3}h9v3h-9z" fill="${i%3?'#ffcc33':'#c89838'}"/>`).join('')}};
const WISH=[['الكهربا تضل شغّالة',['البحرة عم تضحك. بس سجّلناها.','مقبولة! من 3 لـ3 وخمس دقايق.']],['إربح بالطرنيب الليلة',['الأمنية وصلت، بس شريكك لازم يتمنّى كمان.','البحرة بتقول: احفظ الورق اللي نزل، أضمن.']],['الكل يرجع يلتمّ ع نفس الطاولة',['آمين. هي أحلى أمنية نزلت بهالبحرة.','آمين يا رب، والشاي علينا.']],['ما بقول، سرّ',['سرّك ببير… يعني ببحرة.','ولا يهمك، بس السمكة سمعت.']]];
const coin=()=>{if(toss)return;toss=1;const x=Cafe.at('salfe'),l=pick([-46,46]);close();Core.tune([[1319,.6],[1760,1.4]],.08);const g=G('<g class="cn_"><path d="M0 0h18v18H0z" fill="#ffcc33" stroke="#140c1c" stroke-width="5" paint-order="stroke"/><path d="M6 3h6v12H6z" fill="#c89838"/></g>','#fun',`translate(${x+l} 676)`);
  setTimeout(()=>{g.remove();hiss(.45,1100,.35);store.set('coins',coinsN()+1);drawCoins();const s=G([0,1,2].map(i=>`<path class="rpl" style="animation-delay:${i*.16}s" d="M-15 0h30v3h-30z" fill="#fff6dc"/>`).join('')+[-24,-9,9,24].map(d=>`<path class="spl" style="--dx:${d*1.6}px" d="M-3 0h6v6h-6z" fill="#b8ecf8"/>`).join(''),'#fun',`translate(${x+l+9} 684)`);setTimeout(()=>s.remove(),1300);
    setTimeout(()=>{toss=0;if(!inn())pop('wish','تمنّى أمنية!',`<p>${(n=>n==1?'هي أول ليرة إلك بالبحرة.':n==2?'صار إلك ليرتين بالبحرة.':`صار إلك بالبحرة <b>${n}</b> ${n>10?'ليرة':'ليرات'}.`)(coinsN())}</p>`,WISH.map((w,i)=>[w[0],'wsh',i]))},500)},slow()?50:750)};
A.wsh=i=>{Core.snd('ok');pop('wish','البحرة ردّت',`<p>${pick(WISH[i][1])}</p>`,[['إرمي كمان وحدة','egg','coin','pri']])};

// ===== ٦. تلفون الحيط =====
// كل مكالمة شجرة: [حكي المتصل، [جوابك، التكملة]، [جوابك، التكملة]]
const CALL=[
['ألو، أبو عبدو عندكن؟ معك مرته.',['لا والله، مو هون',['آه، مو هون. طيب قول للّي مو هون يجيب معه بندورة وهو جاي.']],['إي، قاعد قدّامي',['(صوت كرسي وقع) …سمعته عم يهرب. من أي باب طلع؟',['من باب المطبخ',['منيح. أنا واقفة عند باب المطبخ.']],['ما بخون رفيقي',['بيّن معدنك. حسابه صار عليك.']]]]],
['مرحبا، معك شركة الكهربا، عم نعمل استبيان. من واحد لعشرة، قديش راضي؟',['صفر',['ممتاز! هي أعلى علامة أخدناها هالسنة.']],['عشرة!',['…عشرة؟ لحظة. يا شباب! لقينا اللي عنده كهربا! شو العنوان لو سمحت؟',['ليش بدك العنوان؟',['في خطأ عنّا، ولازم نصلّحه.']],['كنت عم إمزح',['خوّفتنا يا زلمة. كنا رح نفتح تحقيق.']]]]],
['أخي أنا واقف قدّام القهوة ومو شايفها!',['شو في حواليك؟',['في واحد حامل سمّاعة وعم يسألني شو في حواليي.']],['نحنا جنب الفرن',['أي فرن؟ اللي سكّر، ولا اللي كان بدّه يفتح؟',['اللي سكّر',['آه عرفته! خلص، يعني أنا بحلب.']],['اللي كان بدّه يفتح',['هاد إلي! قلّهن بكرا منفتح. من سنة الـ94 بكرا.']]]]],
['ألو حبيبي، أكلت؟',['إي، أكلت',['شو أكلت؟',['سندويشة',['هاد مو أكل، هاد تسلاية. بعتلك طنجرة محشي مع السرفيس، انطرها ع الموقف.']],['محشي',['محشي مين؟! …مين عم يطبخلك غيري؟']]]],['مين معي؟',['معك إم سامر. شكلي غلطت بالرقم. …طيب وإنت أكلت؟',['لا والله، لسا',['يا عيني عليه! عطيني العنوان، سامر بيستنى.']],['أنا بخير خالتي',['صوتك مو صوت واحد أكل.']]]]],
['مرحبا، بدّي احجز القهوة لعرس ابني.',['كم معزوم؟',['عيلة زغيرة، يعني شي أربعمية.',['القهوة بتساع تلاتين!',['بسيطة، بيقعدوا فوق بعض. نحنا عيلة مترابطة.']],['وكم صحن بدكن؟',['ولا صحن. قلنالهن العزيمة ع حسابكن.']]]],['مبروك! أيمت العرس؟',['هلق. نحنا ع الباب، والطبل معنا.',['ما في محل!',['ولا يهمك، العريس بيوقف.']],['ومين العروس؟',['هون المشكلة. في عندكن حدا؟']]]]],
['ألف مبروك! رقمك ربح مليون ليرة!',['شو المطلوب مني؟',['بس تبعتلنا مليون ونص رسوم.',['اخصمهن من المليون',['…لحظة. (بعيد عن السمّاعة) معلّم! قال اخصمهن من المليون! …معلّم؟ …قال ما فكّرنا فيها.']],['ما معي هالمبلغ',['طيب قديش معك؟ …لا، عنجد، قديش؟ بدنا نتغدّى.']]]],['أنا كمان عم ربّح ناس اليوم',['عنجد؟! من أي مكتب؟ نحنا المعلّم ما بيعطينا فرصة غدا.']]],
['ألو سنترال؟ عطيني لو سمحت رقم 14.',['هون قهوة يا عمّي',['إي إي، بعرف هالحركات. ناطر ع الخط من سنة الـ76. صار دوري؟',['قدّامك تلاتة',['الحمد لله! كانوا أربعة.']],['صار دورك، تفضّل',['…والله نسيت شو كان بدّي قول. حطّني بالآخر.']]]],['الرقم مشغول',['معليش، بستنى. أنا أصلاً ع التقاعد.']]],
['شو هالصوت؟! وطّوا، بدنا ننام!',['بس نحنا ساكتين',['بعرف، وهاد اللي قلقني. صار معكن شي؟']],['حاضر، منوطّي',['لا لا، ع مهلك. كنت عم إسمع الحكواتي من الشبّاك. شو صار بعنترة؟',['وقع بالأسر',['وقّفتوا هون؟! وأنا كيف بدّي نام؟ طالعلكن بالبيجاما.']],['ما بعرف، نمت',['خمسة وعشرين سنة بسمع، وكل ليلة حدا بينام قبل الآخر!']]]]],
['أستاذ، أنا مريض اليوم كتير، ما فيني داوم.',['غلطان، هون قهوة',['(بصوت واطي) بعرف. مرتي جنبي، قول «سلامتك» وخلّصني.',['سلامتك!',['سمعتي؟ قال سلامتي! …إي أستاذ، والطاولة الساعة تمانة، وأربع كراسي.']],['شو، ما في دوام؟!',['…مين علّمك هالصوت؟ والله وقف قلبي.']]]],['سلامتك، ارتاح اليوم',['بهالسهولة؟! تلات سنين عم إكذب ع الرقم الغلط!']]],
['عمّو، بابا قلّي قلّك إنه مو بالبيت.',['ومين بابا؟',['لحظة بسأله. …بابا، شو اسمك؟ …قال كمان اسمه مو بالبيت.']],['بس أنا ما سألت عنه!',['بعرف، قال احتياط. إلك معه مصاري؟',['لا',['بابا! طلاع من الخزانة، هاد ما إله!']],['إي، خمسين ألف',['بابا! هاد التالت اليوم، ضلّك بالخزانة!']]]]],
['اسمعني منيح: إذا مرتي دقّت، قلّها أنا عندكن من الصبح.',['تكرم، اعتبره صار',['يسلمو. طيب هلق معك مرته، وكنت عم قلّد صوته. وينه؟']],['وإنت وين عنجد؟',['بالبيت، عم إجلي. إذا عرفوا الشباب بروح فيها.']]],
['ألو، بدّي قدّم شكوى ع القهوة. الشاي عندكن بارد!',['أيمت شربته؟',['لسا ما شربته. طلبته مبارح، وناطر ع طاولة سبعة.']],['منعتذر، منبعتلك غيره',['لا، خلّوا الشاي. ابعتوا أبو صطيف، اشتقنا له.',['أبو صطيف بإجازة',['بإجازة؟ هاد واقف قدّامي وعم يعملّي إيده لأ.']],['ليش ما بتناديه؟',['ناديته. قال «شوي وجاي». هالحكي بالعيد.']]]]]];
let ringT,ringing=0,callN=[];
// بيرنّ نادراً: مرتين بالزيارة بالكتير، وبين الرنّة والتانية ربع ساعة ع القليلة
let rings=0;const ring=()=>{if(rings>1)return;if(inn()||document.hidden||popK||on||sessionStorage.getItem('sham.room')||Date.now()-store.get('ring',0)<9e5)return plan(180);rings++;store.set('ring',Date.now());ringing=1;const p=$('#phone',el);p?.classList.add('rng_');let n=0;const r=()=>{if(!ringing||inn())return stopRing();if(n++>2){stopRing();return plan()}Core.tune([...Array(12)].map((_,i)=>[i%2?1245:988,.35]),.1);ringT=setTimeout(r,2000)};r()};
const stopRing=()=>{ringing=0;clearTimeout(ringT);$('#phone',el)?.classList.remove('rng_');plan()};
const plan=s=>{clearTimeout(ringT);ringT=setTimeout(ring,(s||1200+Math.random()*900)*1000)};
const callShow=(n,me)=>{callN=n;bla(Math.min(22,6+n[0].length/5|0));const end=n.length<2;pop('call','ألو؟',`${me?`<p class="cl_ me_">${me}</p>`:''}<p class="cl_">${n[0]}</p>${end?'<p class="tut">طوط… طوط… طوط…</p>':''}`,end?[['مكالمة تانية','cal','new'],['سكّر الخط','popx','','pri']]:n.slice(1).map((c,i)=>[c[0],'cal',i+1]),()=>Core.snd('tap'))};
const phone=()=>{stopRing();Core.egg('call');callShow(Core.deal('call2',CALL))};
A.cal=i=>{if(i=='new')return phone();const c=callN[+i];if(c)callShow(c[1],c[0])};

{const g=store.get('eggs',[]);if(g.includes('feed'))store.set('eggs',g.filter(k=>k!='feed'))} // مخبّاية انشالت
Object.assign(Core.EGGS,{smoke:['معلّم الحلقات','شي بيبقبق جنب طاولة الزهر'],fal:['بصّارة الحارة','في فنجان ناطر ع البوفيه'],sky:['وزير الطقس','الشبّاك بيعمل اللي ما بتعمله النشرة'],call:['ألو؟ غلطان','إذا دقّ شي ع الحيط، ردّ']});
A.fun=k=>({smoke,cup:()=>cup(0),phone})[k]();
plan(420+Math.random()*240);
return{pop,sky:nextSky,radio:()=>on&&!popK?(radioOff(),Core.toast('انطفى الراديو')):radio(),coin,ring,get mode(){return sky||base()},draw(e){el=e;const T=(k,n,x,y,w,h,b='')=>`<g ${k=='phone'?'id="phone"':''} data-a="fun" data-v="${k}" class="hot" tabindex="0" role="button" aria-label="${n}" transform="translate(${x} ${y})"><rect width="${w}" height="${h}" fill="transparent"/>${b}</g>`;
  $('#fun',el).innerHTML=T('phone','تلفون الحيط',Cafe.at('tawla')-36,292,110,160,`<g class="shk"><image href="${PROPS.phone}" x="9" y="6" width="90" height="144"/></g>`)+T('cup','فنجان أم زكي',Cafe.at('kitchen')-28,470,78,74,`<image href="${PROPS.cup}" x="12" y="30" width="54" height="42"/><path class="stm" d="M30 12h4v8h-4zM42 6h4v8h-4z" fill="#fff6dc"/>`)+T('smoke','أركيلة',Cafe.at('tawla')-102,646,146,172)+'<g id="coins" pointer-events="none"></g>';
  drawCoins();paint();if(on)radioOff()}}})();
