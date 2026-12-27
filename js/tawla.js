// ---------- طاولة الزهر: ع جهاز واحد، ضد أبو صطيف، أو أونلاين ----------
const Tw=(()=>{
const PRE='sham-tawla-';
let mode=store.get('tmode','mahbusa'),how='',me=0,names=[],G=null,sel=null,peer=null,conn=null,code='',net='',aiT=0,seats=null;
const T=Tawla,inArtifact=/claude/.test(location.hostname)||!!window.claude?.use;
const die=()=>{const a=new Uint32Array(1);do crypto.getRandomValues(a);while(a[0]>4294967291);return a[0]%6+1};
const fresh=(turn)=>({s:T.start(mode),mode,turn,dice:[],rolled:null,hist:[],over:null,wins:G?.wins||[0,0],msg:''});
// كل الأفعال بتمرق من هون، والمضيف هو الحكم
function act(p,a){
  if(!G||(G.over&&a.t!='again'))return;
  if(a.t=='again'){if(G.over){const w=G.over.w;G=fresh(w<0?0:w);push()}return}
  if(p!=G.turn)return;
  if(a.t=='roll'&&!G.rolled){const x=die(),y=die();G.rolled=[x,y];G.dice=x==y?[x,x,x,x]:[x,y];G.hist=[];Core.snd('dice');G.msg=T.diceName(x,y);if(x==6&&y==6&&(how=='local'||p==me))Core.egg('six');
    if(!T.legal(G.s,p,G.dice,mode).length){G.none=true}else G.none=false}
  else if(a.t=='move'&&G.rolled){const m=T.legal(G.s,p,G.dice,mode).find(m=>m.from===a.from&&m.to===a.to&&(a.d===undefined||m.d===a.d));if(!m)return;
    G.hist.push({s:G.s,dice:G.dice});G.s=T.apply(G.s,p,m.from,m.to,mode);G.dice=T.drop(G.dice,m.d);Core.snd('wood');
    if(G.s.off[p]==15){const mars=!G.s.off[1-p];G.wins[p]+=mars?2:1;G.over={w:p,mars};Core.snd('win');}}
  else if(a.t=='undo'&&G.hist.length){const h=G.hist.pop();G.s=h.s;G.dice=h.dice}
  else if(a.t=='done'&&G.rolled&&!T.legal(G.s,p,G.dice,mode).length){G.turn=1-p;G.rolled=null;G.dice=[];G.hist=[];G.none=false;if(T.stuck(G.s,mode))G.over={w:-1}}
  else return;
  push();
}
function push(){sel=null;if(how=='host'&&conn?.open)conn.send({t:'state',G:{...G,hist:G.hist.length},mode,names});if(Core.open=='tawla')Core.again();bot()}
const send=a=>how=='join'?conn?.open&&conn.send(a):act(how=='local'?G.turn:me,a);
function bot(){clearTimeout(aiT);if(how!='ai'||!G||G.over||G.turn!=1)return;
  if(!G.rolled)aiT=setTimeout(()=>act(1,{t:'roll'}),700);
  else{const seq=T.ai(G.s,1,G.dice,mode);aiT=setTimeout(()=>seq.length?act(1,{t:'move',...seq[0]}):act(1,{t:'done'}),seq.length?650:1000)}}
function quit(){clearTimeout(aiT);try{peer?.destroy()}catch{}peer=conn=null;G=null;how='';sel=null}
const home=()=>{Core.show(()=>L('طاولة الزهر','طاولة الزهر'),()=>`${hero('tawla',L('يك، دو، سه… اللي بيعدّ ع أصابيعه ما بيلعب معنا.','اختر النوع وطريقة اللعب.'))}
<h2>${L('شو منلعب؟','النوع')}</h2><div class="menu">${[['mahbusa','محبوسة',L('ما في أكل. بتحبس حجر خصمك تحت حجرك.','لا أكل فيها، بل تحبس حجر الخصم تحت حجرك.')],['fr','فرنجية',L('الكلاسيكية: بتاكل الحجر وبيرجع من الأول.','الكلاسيكية: الحجر المأكول يعود من البداية.')]].map(([k,n,d])=>`<button data-a="tm" data-v="${k}" aria-pressed="${mode==k}"><b>${n}</b><span>${d}</span></button>`).join('')}<button data-a="ur">${ico8('ur')}<b>${L('لعبة أور','لعبة أور')}</b><span>${L('أقدم من الطاولة: لعبة ملوك عمرها 4500 سنة','لعبة ملكية من بلاد الرافدين عمرها 4500 سنة')}</span></button><button data-a="dama">${ico8('dama')}<b>${L('ضامة','ضامة')}</b><span>${L('ستة عشر حجر، والأكل إجباري','16 حجراً، والأكل إلزامي')}</span></button><button data-a="brj">${ico8('brj')}<b>${L('برجيس','برجيس')}</b><span>${L('لعبة ستّي ع القماش: ودع وشيرة ومطبخ','لعبة شامية قديمة بالودع على القماش')}</span></button></div>
<h2>${L('مع مين؟','مع من؟')}</h2>`+menu([['tl','local',L('تنين ع نفس الجهاز','لاعبان على جهاز واحد'),L('التلفون بيناتكن ع الطاولة','الجهاز بينكما')],['tl','ai',L('ضد أبو صطيف','ضد أبو صطيف (الحاسوب)'),L('بيقول ما بيغشّ','خصم آلي')]]))};
A.tm=v=>{mode=v;store.set('tmode',v);Core.again()};
let pair=[0,1];
A.tl=v=>{if(v=='local'&&Core.on&&Core.night.teams.length>2){pair=pair.filter(i=>i<Core.night.teams.length);return pairUp()}pair=[0,1];deal2(v)};
const pairUp=()=>Core.show(()=>L('مين ضد مين؟','من ضد من؟'),()=>`<div class="play"><p class="worth">${L('نقّوا فريقين','اختر فريقين')}</p><div class="buzz">${Core.night.teams.map((t,i)=>`<button style="--c:${tc(i)}" data-a="tpair" data-v="${i}" aria-pressed="${pair.includes(i)}"><b>${esc(t.n)}</b></button>`).join('')}</div><button class="pri xl" data-a="tgo2" ${pair.length==2?'':'disabled'}>${L('يلا ع الطاولة','ابدأ')}</button></div>`,home);
A.tpair=v=>{v=+v;pair=pair.includes(v)?pair.filter(x=>x!=v):[...pair,v].slice(-2);Core.again()};A.tgo2=()=>deal2('local');
const deal2=v=>{quit();how=v;me=0;names=v=='ai'?[L('إنت','أنت'),'أبو صطيف']:Core.on?pair.map(i=>Core.night.teams[i].n):[L('الأبيض','الأبيض'),L('البني','البني')];G=fresh(Math.random()<.5?0:1);table()};
let myName=store.get('tname','');
// الأونلاين صار بالسهرة، وهي بس لروابط الطاولة القديمة
A.ton=()=>{quit();net='';Core.show(()=>L('طاولة أونلاين','طاولة عبر الإنترنت'),()=>inArtifact?`<div class="play"><div class="card"><div class="big">${L('هالصفحة ما بتسمح بالأونلاين','اللعب عبر الإنترنت غير متاح هنا')}</div><p>${L('معاينة claude.ai بتمنع الاتصال المباشر بين الأجهزة. الأونلاين بيشتغل لما تفتح الموقع من ملفاته أو من استضافته.','تمنع معاينة claude.ai الاتصال المباشر بين الأجهزة. يعمل اللعب عبر الإنترنت عند فتح الموقع من ملفاته أو استضافته.')}</p></div></div>`:`<div class="setup"><label>${L('شو اسمك؟','اسمك')}<input id="tname" value="${esc(myName)}" maxlength="14"></label><div class="duo"><div class="card"><h2>${L('افتح طاولة','أنشئ طاولة')}</h2><p>${mode=='fr'?'فرنجية':'محبوسة'}</p><button class="pri xl" data-a="thost">${L('عطيني كود','أنشئ رمزاً')}</button></div><form class="card" id="tj"><h2>${L('معك كود؟','لديك رمز؟')}</h2><input id="tcode" inputmode="numeric" maxlength="5" autocomplete="off" placeholder="12345" dir="ltr" aria-label="${L('الكود','الرمز')}"><button class="xl">${L('فوت','انضم')}</button></form></div><p class="err" role="status">${net}</p></div>`,home)};
document.addEventListener('input',e=>{if(e.target.id=='tname'){myName=e.target.value;store.set('tname',myName)}});
document.addEventListener('submit',e=>{if(e.target.id=='tj'){const c=$('#tcode').value.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\D/g,'');if(c.length==5)join(c)}});
const fail=m=>{net=m;if(Core.open=='tawla')Core.again()};
const E={away:['رفيقك طالع من الصفحة. خليه يفتحها وجرّب كمان مرة.','خصمك خارج الصفحة، حاول بعد عودته.'],full:['الطاولة مليانة','الطاولة ممتلئة'],'peer-unavailable':['ما لقينا طاولة بهالكود','لا توجد طاولة بهذا الرمز'],network:['النت مقطوع أو السيرفر ما عم يرد','تعذّر الاتصال بالخادم']};
const perr=e=>{const m=E[e.type]||['ما زبط الاتصال، جرّب كمان مرة','فشل الاتصال، حاول مجدداً'];fail(L2(m))};
A.thost=()=>{quitNet();how='host';me=0;code=String(10000+Math.floor(Math.random()*90000));net=L('عم نفتح الطاولة…','جارٍ الإنشاء…');Core.again();
  peer=Net.host(PRE+code);const mine=peer;
  peer.on('open',()=>{net='';wait()});
  peer.on('error',e=>{if(peer!=mine)return;if(e.type=='unavailable-id')A.thost();else if(!conn)perr(e)});
  peer.on('connection',c=>{if(conn?.open){c.on('open',()=>{c.send({t:'full'});setTimeout(()=>c.close(),500)});return}
    conn=c;c.on('data',d=>{if(conn!=c||!d||typeof d!='object')return;
      if(d.t=='hi'){names=[myName||L('صاحب الطاولة','المضيف'),String(d.name||'').slice(0,14)||L('الضيف','الضيف')];net='';if(!G)G=fresh(die()>3?1:0);table();
        // التحية ممكن توصل قبل ما تفتح القناة من جهتنا
        c.open?push():c.once('open',push)}
      else if(d.t=='say')bubble(1,d.m);
      else if(['roll','move','undo','done','again'].includes(d.t))act(1,{t:d.t,from:d.from,to:d.to,d:d.d})});
    c.on('close',()=>{if(conn==c){conn=null;fail(L('رفيقك طلع. ناطرينو يرجع بنفس الكود','خرج خصمك، بانتظار عودته بالرمز نفسه')+' '+code)}})})};
const wait=()=>Core.show(()=>L('ناطرين رفيقك','بانتظار خصمك'),()=>`<div class="play"><div class="card"><small>${L('ابعت هالكود لرفيقك','أرسل هذا الرمز لصديقك')}</small><div class="big code" dir="ltr">${code}</div><p>${net||L('بيفوت ع طاولة الزهر، أونلاين، وبيكتب الكود.','يفتح طاولة الزهر ثم عبر الإنترنت ويكتب الرمز.')}</p></div><button class="xl" data-a="tcopy">${L('انسخ الكود','نسخ الرمز')}</button></div>`,()=>{quit();home()});
A.tcopy=()=>navigator.clipboard?.writeText(code).then(()=>Core.toast(L('انتسخ','تم النسخ')),()=>Core.toast(code));
const quitNet=()=>{try{peer?.destroy()}catch{}peer=conn=null;G=null};
function join(c){quitNet();how='join';me=1;code=c;fail(L('عم ندوّر ع الطاولة…','جارٍ البحث…'));
  const k=peer=conn=Net.join(PRE+c);k.on('error',e=>{if(conn==k)perr(e)});
    k.on('open',()=>{k.send({t:'hi',name:myName})});
    k.on('data',d=>{if(!d||typeof d!='object')return;if(d.t=='full')return fail(L('الطاولة مليانة','الطاولة ممتلئة'));if(d.t=='say')return bubble(0,d.m);
      if(d.t=='state'&&d.G?.s?.p?.length==24){const f=!G,rolled=!G?.rolled&&d.G.rolled;G=d.G;mode=d.mode=='fr'?'fr':'mahbusa';names=[0,1].map(i=>String(d.names?.[i]).slice(0,14));net='';sel=null;if(rolled)Core.snd('dice');if(Core.open=='tawla')f?table():Core.again()}});
    k.on('close',()=>{if(conn==k){conn=null;fail(L('انقطع الاتصال. ارجع فوت بنفس الكود','انقطع الاتصال، انضم بالرمز نفسه')+' '+code)}})}
// حكي ع الطاولة
const SAY=['شيش بيش!','العب يا زلمة!','محظوظ!','يا سلام ع هالزهر','بدك مارس اليوم','صبّولي شاي'];
let bb=[null,null],bt;const bubble=(p,m)=>{const t=SAY[m];if(!t)return;bb[p]=t;Core.again();clearTimeout(bt);bt=setTimeout(()=>{bb=[null,null];if(Core.open=='tawla'&&G)Core.again()},3000)};
A.tsay=m=>{bubble(me,+m);conn?.open&&conn.send({t:'say',m:+m})};
// ---- رسم الطاولة ----
const BW=1000,BH=760,PW=67.5,LX=45,BARW=55,R=30;
function pos(i,view){const v=view?23-i:i;const topRow=v>11,c=topRow?v-12:11-v;return{x:LX+c*PW+(c>5?BARW:0)+PW/2,top:topRow}}
function svg(){
  const s=G.s,view=how=='join'||how=='room'&&me==1?1:0,mine=how=='local'||G.turn==me,L_=mine&&G.rolled&&!G.over?T.legal(s,G.turn,G.dice,mode):[];
  const froms=new Set(L_.map(m=>m.from)),tos=new Map(L_.filter(m=>m.from===sel).map(m=>[m.to,m]));
  const chk=(x,y,o,r=R,x2='')=>`<image href="${IMG['ck'+(o?1:0)]}" x="${x-r}" y="${y-r}" width="${2*r}" height="${2*r}" ${x2}/>`;
  const ring=(x,y,r,c)=>{const u=r/6;return `<path transform="translate(${x-r} ${y-r}) scale(${u})" d="M3-.5h6v1h2v2h1v6h-1v2h-2v1H3v-1H1v-2H0v-6h1v-2h2zM3 1v1H2v1H1v6h1v1h1v1h6v-1h1V9h1V3h-1V2H9V1z" fill="${c}" fill-rule="evenodd" pointer-events="none"/>`};
  let o=`<image href="art/tawla.png" width="${BW}" height="${BH}"/>`;
  for(let i=0;i<24;i++){const {x,top}=pos(i,view),y0=top?37.5:BH-37.5,d=top?1:-1,a=s.p[i],n=a.length,gap=Math.min(R*2-2,(BH/2-70)/Math.max(1,n));
    const can=froms.has(i),to=tos.has(i);
    if(to)o+=`<path d="M${x-32} ${y0}H${x+32}L${x} ${y0+d*275}z" fill="#38d048" opacity=".75"/>`;
    a.forEach((c,k)=>o+=chk(x,y0+d*(R+4+k*gap),c));
    if(n>5)o+=`<text x="${x}" y="${y0+d*(R+4+(n-1)*gap)+9}" text-anchor="middle" font-size="36" font-weight="800" fill="${a[n-1]?'#fff6dc':'#140c1c'}">${n}</text>`;
    if(can||sel===i)o+=`${ring(x,y0+d*(R+4+(n-1)*gap),R+5,sel===i?'#38d048':'#ffcc33')}`;
    if(to)o+=`<rect x="${x-12}" y="${y0+d*(R+4+Math.min(n,8)*gap)-12}" width="24" height="24" fill="#38d048" stroke="#140c1c" stroke-width="6"/>`;
    o+=`<rect x="${x-PW/2}" y="${top?20:BH/2+30}" width="${PW}" height="${BH/2-50}" fill="transparent" ${can||to||sel!==null?`data-a="tp" data-v="${i}" style="cursor:pointer"`:''}/>`}
  const bx=LX+PW*6+BARW/2;
  [0,1].forEach(p=>{const up=p!=view;for(let k=0;k<s.bar[p];k++)o+=chk(bx,BH/2+(up?-1:1)*(60+k*46),p,24,froms.has(T.BAR)&&G.turn==p?`data-a="tp" data-v="-1" style="cursor:pointer"`:'');
    if(s.bar[p]&&froms.has(T.BAR)&&G.turn==p)o+=`${ring(bx,BH/2+(up?-1:1)*(60+(s.bar[p]-1)*46),29,'#ffcc33')}`;
    const y=up?36:BH-36-15*20,ox=LX+PW*12+BARW+10;o+=`<rect x="${ox}" y="${y}" width="${BW-ox-14}" height="300" fill="transparent" ${tos.has(T.OFF)&&G.turn==p?'stroke="#38d048" stroke-width="8" data-a="tp" data-v="99" style="cursor:pointer"':''}/>`;
    for(let k=0;k<s.off[p];k++)o+=`<rect x="${ox+5}" y="${up?y+3+k*19.6:y+280-k*19.6}" width="${BW-ox-24}" height="16" fill="${p?'#502810':'#fff6dc'}" stroke="${'#140c1c'}" stroke-width="2" pointer-events="none"/>`});
  if(G.rolled){const pip={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]};
    const [a,b]=G.rolled,all=a==b?[a,a,a,a]:[a,b],left=G.dice.slice(),cx=LX+PW*9+BARW-(all.length-1)*36;all.forEach((d,k)=>{let used=true;const j=left.indexOf(d);if(j>=0&&(a!=b||k<G.dice.length)){used=false;left.splice(j,1)}o+=`<g transform="translate(${cx+k*72} ${BH/2})" opacity="${used?.4:1}" pointer-events="none"><path d="M-25-31h50v3h3v3h3v50h-3v3h-3v3h-50v-3h-3v-3h-3v-50h3v-3h3z" fill="#140c1c"/><path d="M-25-28h50v3h3v50h-3v3h-50v-3h-3v-50h3z" fill="#fff6dc"/><path d="M-25 23h48v-48h5v50h-3v3h-50z" fill="#e8d8a8"/>${pip[d].map(([x,y])=>`<path d="M${x*15-3} ${y*15-6}h6v3h3v6h-3v3h-6v-3h-3v-6h3z" fill="${d==1?'#d8283c':'#140c1c'}"/>`).join('')}</g>`})}
  return `<svg viewBox="0 0 ${BW} ${BH}" class="tw" shape-rendering="crispEdges" direction="ltr">${o}</svg>`;
}
A.tp=v=>{v=+v;const lg=T.legal(G.s,G.turn,G.dice,mode);
  if(sel!==null&&sel!==v){const m=lg.filter(m=>m.from===sel&&m.to===v).sort((a,b)=>a.d-b.d)[0];if(m)return send({t:'move',from:m.from,to:m.to,d:m.d})}
  const own=lg.filter(m=>m.from===v);if(!own.length||sel===v){sel=null;return Core.again()}
  if(new Set(own.map(m=>m.to)).size==1&&sel===null&&own[0].to==T.OFF)return send({t:'move',from:v,to:own[0].to,d:Math.min(...own.map(m=>m.d))});
  sel=v;Core.again()};
A.troll=()=>send({t:'roll'});A.tundo=()=>send({t:'undo'});A.tdone=()=>send({t:'done'});A.tagain=()=>send({t:'again'});
A.taw=v=>{Core.award(pair[v],G.over.mars?400:200,'طاولة');G.paid=1;Core.again()};
let sure=0;const leave=()=>{if(G&&!G.over&&(how=='host'||how=='join')&&Date.now()-sure>3000){sure=Date.now();return Core.toast(L('اكبس كمان مرة لتطلع من الطاولة','اضغط مجدداً للخروج'))}quit();home()};
const table=()=>Core.show(()=>mode=='fr'?'فرنجية':'محبوسة',()=>{const mine=how=='local'||G.turn==me,ended=mine&&G.rolled&&!T.legal(G.s,G.turn,G.dice,mode).length,view=how=='join'?1:0;
 const pl=p=>`<div class="pl ${G.turn==p&&!G.over?'on':''}"><i class="c${p}"></i>${Look.av(names[p],'sm')}<b>${esc(names[p]||'')}</b><span>${T.pips(G.s,p)} ${L('خطوة','خطوة')}</span><strong>${G.wins[p]}</strong>${bb[p]?`<em>${bb[p]}</em>`:''}</div>`;
 const st=G.over?(G.over.w<0?L('انسدّت الطاولة! تعادل.','انسدت الطاولة، تعادل.'):`${esc(names[G.over.w])} ${G.over.mars?L('ربح مارس! يا عيني!','ربح مارس بنقطتين!'):L('ربح! صحتين.','فاز!')}`):G.rolled?`${G.msg}${G.none?L('، وما في ولا لعبة!','، لا توجد حركة ممكنة'):''}`:mine?L('كبّ الزهر','ارمِ الزهر'):L('عم يكبّ الزهر…','بانتظار الخصم…');
 return `<div class="twv">${pl(1-view)}${svg()}${pl(view)}<div class="ctl"><p role="status">${net||st}</p><div class="row">${G.over?`<button class="pri xl" data-a="tagain">${L('دور جديد','جولة جديدة')}</button>${how=='local'&&Core.on&&G.over.w>=0&&!G.paid?`<button class="xl" data-a="taw" data-v="${G.over.w}">${L('سجّلها بالسهرة','أضف إلى لوحة السهرة')} \u200e+${G.over.mars?400:200}</button>`:''}`:mine?(!G.rolled?`<button class="pri xl" data-a="troll">${L('كبّ الزهر','ارمِ الزهر')}</button>`:`<button class="xl" data-a="tundo" ${(G.hist.length??G.hist)?'':'disabled'}>${L('تراجع','تراجع')}</button><button class="pri xl" data-a="tdone" ${ended?'':'disabled'}>${L('خلصت','إنهاء الدور')}</button>`):''}</div>${how=='host'||how=='join'?`<div class="chips say">${SAY.map((s,i)=>`<button data-a="tsay" data-v="${i}">${s}</button>`).join('')}</div>`:''}
<details><summary>${L('كيف منلعب؟','كيف نلعب؟')}</summary><p>${mode=='fr'?L('الأبيض بيمشي لبيته تحت ع اليمين. إذا حجر خصمك لحاله بتاكله وبيرجع من الأول. جيب حجارك الـ15 ع بيتك وطلّعهن. مارس = الخصم ما طلّع ولا حجر، وبنقطتين.','تتحرك أحجارك نحو بيتك أسفل اليمين. الحجر المنفرد يؤكل ويعود من البداية. اجمع الأحجار الـ15 في بيتك ثم أخرجها. المارس فوز بنقطتين.'):L('الـ15 حجر بيبلّشوا من آخر خانة. ما في أكل: إذا حجر خصمك لحاله، حط حجرك فوقه وبينحبس لحد ما تقوم عنه. حجرين لخصمك أو حجر حابس = الخانة مسكّرة.','تبدأ الأحجار الـ15 من آخر خانة. لا أكل: إن وجدت حجراً منفرداً للخصم ضع حجرك فوقه فيُحبس حتى تتحرك. الخانة مغلقة إن كان عليها حجران للخصم أو حجر حابس.')}</p></details></div></div>`},leave);
Views.tawla=()=>{UrG.stop();if(G){table();Core.onLeave(()=>clearTimeout(aiT));bot()}else{home()}};
// نفس الرسمة للسهرة الأونلاين، بلا ما تلمس الدور المحلي
const room=(g,m,seat,s)=>{const o=[G,mode,how,me,sel];[G,mode,how,me,sel]=[g,m,'room',seat,s];try{return svg().replaceAll('data-a="tp"','data-a="rtp"')}finally{[G,mode,how,me,sel]=o}};
return {room,get G(){return G},set G(v){G=v}};
})();
