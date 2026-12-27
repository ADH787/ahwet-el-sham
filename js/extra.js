// ---------- سؤال اليوم: نفس السؤال للكل، مرة باليوم ----------
const Day=(()=>{
const num=()=>{const d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
const pool=()=>CATS.flatMap(c=>c.q.filter(q=>q.l<3).map(q=>({q,c}))),gcd=(a,b)=>b?gcd(b,a%b):a;
// كل يوم سؤال جديد، وما بيرجع لحد ما يخلصوا
const get=n=>{const P=pool();let k=379;while(gcd(k,P.length)>1)k++;const {q,c}=P[n*k%P.length];let r=n*2654435761>>>0;const o=q.o.slice();for(let i=3;i>0;i--){r=(Math.imul(r^r>>>15,2246822519)+i)>>>0;const j=r%(i+1);[o[i],o[j]]=[o[j],o[i]]}return{q,c,o}};
const st=()=>{const s=store.get('day',{d:0,s:0,b:0,h:{}});if(s.d<num()-1)s.s=0;return s};
const left=()=>{const d=new Date(),m=Math.ceil((new Date(d.getFullYear(),d.getMonth(),d.getDate()+1)-d)/6e4);return `${Math.floor(m/60)}:${String(m%60).padStart(2,'0')}`};
const sub=()=>{const s=st();return s.d==num()?L('جاوبت اليوم. ارجع بكرا!','أجبت اليوم، عُد غداً!'):s.s>1?`${L('سلسلتك','سلسلتك')} ${s.s} ${L('أيام، لا تقطعها','أيام، لا تقطعها')}`:L('سؤال واحد باليوم، نفسه لكل الناس','سؤال واحد يومياً للجميع')};
A.day=()=>{const n=num(),{q,c,o}=get(n);let fresh=false;
  const draw=()=>Core.show(()=>L('سؤال اليوم','سؤال اليوم'),()=>{const s=st(),dn=s.d==n,ok=dn&&s.h[n]===1;return `<div class="play dyq"><div class="card"><small>${L2(c.n)}، ${new Date().toLocaleDateString('ar-SY-u-nu-latn',{weekday:'long',day:'numeric',month:'long'})}</small><div class="big q">${L(q.s,q.f)}</div>${dn?`<p>${ok?(fresh?pick(CHEERS):L('جاوبت صح!','إجابة صحيحة!')):L('مو هي المرة. بكرا أحسن!','ليس اليوم، حظاً أوفر غداً!')}</p>`:`<p>${L('محاولة وحدة بس، فكّر منيح','محاولة واحدة فقط')}</p>`}</div>
<div class="opts">${o.map((x,k)=>`<button data-a="dya" data-v="${k}" class="${dn?(x==q.o[0]?'y':s.p==k?'n':''):''}" ${dn?'disabled':''}>${x}</button>`).join('')}</div>
<div class="dys"><div><b>${s.s}</b>${L('سلسلتك','سلسلتك')}</div><div class="wk_">${[6,5,4,3,2,1,0].map(i=>`<i class="${s.h[n-i]===1?'y':s.h[n-i]===0?'n':''}" title="${i?i:''}"></i>`).join('')}</div><div><b>${s.b}</b>${L('أطول سلسلة','أطول سلسلة')}</div></div>
${dn?`<p class="worth">${L('السؤال الجاي بعد','السؤال التالي بعد')} <b dir="ltr">${left()}</b> ${L('ساعة','ساعة')}</p><button class="pri xl" data-a="dys">${L('تحدّى رفقاتك','تحدَّ أصدقاءك')}</button>`:''}</div>`},Views.trivia);
  A.dya=k=>{const s=st();if(s.d==n)return;const ok=o[k]==q.o[0];s.s=ok?s.s+1:0;s.b=Math.max(s.b,s.s);s.d=n;s.p=+k;s.h[n]=ok?1:0;for(const d in s.h)if(d<n-7)delete s.h[d];store.set('day',s);fresh=true;Core.snd(ok?'win':'no');draw()};
  A.dys=()=>{const s=st(),t=`${L('سؤال اليوم بقهوة الشام','سؤال اليوم في قهوة الشام')}: ${[6,5,4,3,2,1,0].map(i=>s.h[n-i]===1?'🟩':s.h[n-i]===0?'🟥':'⬜').join('')} ${L('وإنت؟','وأنت؟')}`,u=location.origin+location.pathname;if(navigator.share&&matchMedia('(pointer:coarse)').matches)navigator.share({text:t,url:u}).catch(()=>{});else navigator.clipboard?.writeText(t+'\n'+u).then(()=>Core.toast(L('انتسخ، ابعته للشلّة','تم النسخ')),()=>Core.toast(L('ما زبط النسخ','تعذّر النسخ')))};draw()};
return{sub,get,num}})();

// ---------- مين هالصوت؟ آلات ومقامات وإيقاعات، كلها مولّدة بالمتصفح ----------
const Ear=(()=>{
const IN={oud:['عود','عود'],qanun:['قانون','قانون'],nay:['ناي','ناي'],kaman:['كمنجة','كمان'],darb:['دربكة','دربكة'],riq:['رق','رق']};
const RY={maq:['مقسوم','مقسوم','DT-TD-T-',.19],mal:['ملفوف','ملفوف','D--T--T-',.115],sam:['سماعي ثقيل','سماعي ثقيل','D--T-DDT--',.2],ayb:['أيوب','أيوب','D--TD-T-',.13],sai:['صعيدي','صعيدي','DT-DD-T-',.19]};
const RN={maq:['مقسوم: أكتر إيقاع بتسمعه بالأغاني الشرقية','المقسوم: أشيع الإيقاعات في الأغاني الشرقية'],mal:['ملفوف: سريع، وعليه كتير دبكات وأهازيج','الملفوف: سريع وشائع في الدبكات'],sam:['سماعي ثقيل: عشر ضربات، وعليه الموشحات والسماعيات','السماعي الثقيل: عشر وحدات، للموشحات والسماعيات'],ayb:['أيوب: دائري، وبينسمع بالزار والحضرات','أيوب: إيقاع دائري يُسمع في الزار والحضرات'],sai:['صعيدي: متل المقسوم بس بدُمّين ورا بعض بالنص','الصعيدي: كالمقسوم لكن بدُمّين متتاليين في الوسط']};
const MN={'الراست':['بيقولوا عنه أبو المقامات','يُلقّب بأبي المقامات'],'البيات':['من أكتر المقامات بالأغاني الشعبية والتلاوة','من أكثر المقامات شيوعاً في الغناء والتلاوة'],'الحجاز':['بتعرفه من القفزة الكبيرة بين التانية والتالتة','يتميز بالبعد الواسع بين درجتيه الثانية والثالثة'],'الصبا':['مقام الحزن','يرتبط بالحزن'],'النهاوند':['قريب من المينور الغربي','قريب من السلم الصغير الغربي'],'الهزام':['من عيلة السيكاه، وبيبلّش من ربع صوت','من عائلة السيكاه ويبدأ من ربع صوت'],'الكرد':['ما فيه ولا ربع صوت، وعليه كتير أغاني جديدة','بلا أرباع صوت وشائع في الأغاني الحديثة'],'العجم':['قريب من الماجور الغربي، وعليه كتير أناشيد','قريب من السلم الكبير الغربي']};
let bus=null;
const stop=()=>{if(bus){try{bus.gain.setTargetAtTime(0,bus.context.currentTime,.02)}catch{}bus=null}};
const noise=ac=>{const b=ac.createBuffer(1,ac.sampleRate,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=ac.createBufferSource();s.buffer=b;s.loop=true;return s};
const env=(ac,t,a,v,d,out)=>{const g=ac.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.setValueAtTime(v,t+Math.max(a,d*.7));g.gain.linearRampToValueAtTime(.0001,t+d);g.connect(out);return g};
const blow=(ac,t,f,d,out)=>{const g=env(ac,t,.06,.22,d,out),o=ac.createOscillator(),o2=ac.createOscillator(),g2=ac.createGain(),n=noise(ac),bp=ac.createBiquadFilter(),gn=ac.createGain(),l=ac.createOscillator(),lg=ac.createGain();o.frequency.setValueAtTime(f*.97,t);o.frequency.linearRampToValueAtTime(f,t+.07);o2.frequency.value=f*2;g2.gain.value=.16;bp.type='bandpass';bp.frequency.value=f*2;bp.Q.value=2.5;gn.gain.value=.55;l.frequency.value=5.2;lg.gain.value=f*.007;l.connect(lg).connect(o.frequency);o.connect(g);o2.connect(g2).connect(g);n.connect(bp).connect(gn).connect(g);for(const x of [o,o2,n,l]){x.start(t);x.stop(t+d+.05)}};
const bow=(ac,t,f,d,out)=>{const g=env(ac,t,.05,.12,d,out),lp=ac.createBiquadFilter(),pk=ac.createBiquadFilter(),l=ac.createOscillator(),lg=ac.createGain();lp.type='lowpass';lp.frequency.value=Math.min(5200,f*7);pk.type='peaking';pk.frequency.value=2600;pk.gain.value=7;l.frequency.value=6;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(f*.011,t+d*.6);l.connect(lg);for(const k of [1,1.003]){const o=ac.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(f*k*.985,t);o.frequency.linearRampToValueAtTime(f*k,t+.05);lg.connect(o.frequency);o.connect(lp);o.start(t);o.stop(t+d+.05)}lp.connect(pk).connect(g);l.start(t);l.stop(t+d+.05)};
const drum=(ac,t,h,riq,out)=>{const o=ac.createOscillator(),g=ac.createGain(),D=h=='D';o.type=D?'sine':'triangle';o.frequency.setValueAtTime(D?(riq?190:165):riq?520:780,t);o.frequency.exponentialRampToValueAtTime(D?(riq?150:78):riq?420:560,t+.09);g.gain.setValueAtTime(D?.6:.22,t);g.gain.exponentialRampToValueAtTime(.0001,t+(D?(riq?.16:.36):.09));o.connect(g).connect(out);o.start(t);o.stop(t+.4);
  const n=noise(ac),f=ac.createBiquadFilter(),gn=ac.createGain();f.type='highpass';f.frequency.value=riq?6800:D?300:2200;gn.gain.setValueAtTime(riq?.2:D?.05:.26,t);gn.gain.exponentialRampToValueAtTime(.0001,t+(riq?.2:.05));n.connect(f).connect(gn).connect(out);n.start(t);n.stop(t+.25)};
// p: {k:الآلة، m:رقم المقام، s:خطوات} أو {r:إيقاع، k}
const BT=p=>p.w?RY[p.w][3]*(p.w=='maq'||p.w=='sai'?1:2):p.k=='qanun'?.2:.3,len=p=>p.s.reduce((a,x)=>a+x[1],0)*BT(p);
const play=p=>{const ac=Core.audio();if(!ac)return false;try{stop();const g=bus=ac.createGain();g.gain.value=1;g.connect(ac.destination);let t=ac.currentTime+.08;
  const beat=(r,k,n)=>{const [,,pt,dt]=RY[r]||RY.maq;let u=t;for(let l=0;l<n;l++)for(const h of pt){if(h!='-')drum(ac,u,h,k=='riq',g);u+=dt}return u-t};
  if(p.r){beat(p.r,p.k,3);return true}
  if(p.w){const y=RY[p.w];beat(p.w,'darb',Math.ceil(len(p)/(y[2].length*y[3])))}
  const [,root,up]=Maqam.M[p.m]||Maqam.M[0],base=p.k=='oud'?130.81:p.k=='nay'?523.25:261.63,hz=i=>base*2**((root+up[((i%7)+7)%7]+Math.floor(i/7)*1200)/1200),bt=BT(p);
  p.s.forEach(([i,d],j)=>{const f=hz(i),len=d*bt;if(p.k=='nay')blow(ac,t,f,len*1.02,g);else if(p.k=='kaman')bow(ac,t,f,len*1.03,g);else for(const q of p.k=='qanun'?[f,f/2]:[f]){const {b,r}=Maqam.string(ac,p.k,q),s=ac.createBufferSource(),v=ac.createGain();s.buffer=b;s.playbackRate.value=r;v.gain.value=Maqam.T[p.k].vol*(q==f?1:.5);s.connect(v).connect(g);s.start(t)}t+=len});return true}catch{return false}};
const phrase=()=>{let i=pick([0,2,4]);const s=[[i,1]];for(let k=0;k<9;k++){i=Math.max(-1,Math.min(8,i+pick([-2,-1,-1,1,1,2])));s.push([i,pick([1,1,1,2])])}s.push([0,3]);return s};
const scale=()=>[...[0,1,2,3,4,5,6,7].map(i=>[i,1]),...[6,5,4,3,2,1].map(i=>[i,1]),[0,1],[1,1],[2,2],[1,1],[0,3]];
const others=(o,r,n=3)=>shuffle(o.filter(x=>x!=r)).slice(0,n);
let lk='';
// سؤال: الجواب الصح أول واحد بـo
const q=()=>{let k;do k=pick(['i','i','m','r']);while(k==lk&&k!='i');lk=k;
  if(k=='i'){const r=pick(Object.keys(IN)),dr=r=='darb'||r=='riq',w=dr?[r=='darb'?'riq':'darb',...others(['oud','qanun','nay','kaman'],'',2)]:others(Object.keys(IN),r);const mk=x=>x=='darb'||x=='riq'?{r:pick(['maq','mal','sai']),k:x}:{k:x,m:pick([0,1,2,4]),s:phrase()};return{t:['شو هالآلة؟','ما هذه الآلة؟'],o:[r,...w].map(x=>IN[x]),p:[r,...w].map(mk),n:null}}
  if(k=='r'){const r=pick(Object.keys(RY)),l=[r,...others(Object.keys(RY),r)];return{t:['شو هالإيقاع؟','ما هذا الإيقاع؟'],o:l.map(x=>[RY[x][0],RY[x][1]]),p:l.map(x=>({r:x,k:'darb'})),n:RN[r]}}
  const M=Maqam.M,i=pick([...M.keys()]),l=[i,...others([...M.keys()],i)];return{t:['شو هالمقام؟','ما هذا المقام؟'],o:l.map(x=>[M[x][0],M[x][0]]),p:l.map(x=>({k:'oud',m:x,s:scale()})),n:MN[M[i][0]]}};
const btn=p=>`<button class="spk" data-a="eplay" data-v='${esc(JSON.stringify(p))}'>${icon('spk',44)}<b>${L('سمّعني','استمع')}</b></button>`;
A.eplay=v=>{let p;try{p=JSON.parse(v)}catch{return}if(muted){A.mute();Core.toast(L('شغّلنا الصوت','تم تشغيل الصوت'))}play(p)};
return{q,phrase,len,noise,play,stop,btn,IN,RY}})();

// ---------- وين هالمكان؟ صورة حقيقية مبكسلة عم توضح ----------
const Pic=(()=>{
const STEP=[5,7,10,14,20,30,46,70,112,168],T={},im={};
const src=i=>`art/places/${String(i+1).padStart(2,'0')}.png`,load=i=>im[i]||(im[i]=Object.assign(new Image(),{src:src(i)}));
const others=i=>{const t=PICS[i][1],l=shuffle([...PICS.keys()].filter(x=>x!=i)),s=l.filter(x=>PICS[x][1]==t);return[...s,...l.filter(x=>PICS[x][1]!=t)].slice(0,3)};
const html=(i,key,show)=>`<canvas class="pic_" width="168" height="112" data-i="${+i}" data-k="${esc(key)}" ${show?'data-show="1"':''} role="img" aria-label="${L('صورة المكان','صورة المكان')}"></canvas>`;
const tiny=document.createElement('canvas');
const paint=()=>{const c=$('canvas.pic_');if(!c)return;const i=+c.dataset.i,k=c.dataset.k,a=load(i);if(!T[k]){for(const x in T)delete T[x];T[k]=Date.now()}const s=c.dataset.show?168:STEP[Math.min(STEP.length-1,Math.floor((Date.now()-T[k])/2000))];if(!a.complete||!a.naturalWidth||c._s==s)return;c._s=s;
  const x=c.getContext('2d'),h=Math.max(1,Math.round(s*2/3));tiny.width=s;tiny.height=h;const t=tiny.getContext('2d');t.imageSmoothingEnabled=s<168;t.imageSmoothingQuality='high';t.drawImage(a,0,0,s,h);x.imageSmoothingEnabled=false;x.clearRect(0,0,168,112);x.drawImage(tiny,0,0,168,112)};
setInterval(paint,80);new MutationObserver(paint).observe($('#view'),{childList:true,subtree:true});
const cred=i=>`${PICS[i][3]}، ${PICS[i][4]}، Wikimedia Commons`;
return{html,others,load,paint,cred}})();

// لعبة خيارات عامة: make() بترجع {t,o,a,key,...}، وbody بترسم الراس
const optG=(id,N,title,make,body,after,sec,back)=>{let i=-1,q,a,sc=0,good=0,tm;const h=[];
  const next=()=>{i++;a=null;if(i>=N){Core.stop();Core.snd('win');A.ogr=()=>A[id]('');return Core.show(title,()=>`<div class="play"><div class="card"><small>${L('خلصت الجولة','انتهت الجولة')}</small><div class="big">${good}/${N}</div><p>${good>N*.7?pick(CHEERS):good>N*.3?L('مو بطّال!','لا بأس!'):pick(BOOS)}</p></div><div class="row two"><button class="xl" data-a="go" data-v="${back}">${L('لعبة تانية','لعبة أخرى')}</button><button class="pri xl" data-a="ogr">${L('كمان مرة','مرة أخرى')}</button></div></div>`,()=>Views[back]())}
    q=make();draw();q.go?.();tm=Core.timer(sec,()=>A.oga(-1))};
  const draw=()=>Core.show(title,()=>`<div class="play og_"><div class="mh">${Core.turnChip()}<b class="big">${L2(q.t)}</b>${a==null?`<b class="tm">${sec}</b>`:''}</div>${cntBar(h,N,a!=null)}${body(q,a!=null)}<div class="opts">${q.o.map((o,k)=>`<button data-a="${a==null?'oga':after?'ogp':''}" data-v="${k}" class="${a==null?'':k==q.a?'y':k==a?'n':''}" ${a!=null&&!after?'disabled':''}>${esc(L2(o))}</button>`).join('')}</div>${a!=null?`${q.n?`<p class="worth">${L2(q.n)}</p>`:''}<button class="pri xl" data-a="ogn">${L('اللي بعده','التالي')}</button>`:''}</div>`,()=>{Core.stop();Ear.stop();Views[back]()});
  A.oga=k=>{if(a!=null)return;const l=tm?Math.ceil(tm.left()):0;Core.stop();Ear.stop();a=+k;h.push(a==q.a?1:0);if(a==q.a){good++;const p=100+l*10;sc+=p;Core.award(Core.T(),p,title())}else Core.snd('no');draw()};
  A.ogp=k=>after&&after(q,+k);A.ogn=()=>{Ear.stop();Core.nextTurn();next()};next()};
const mix4=(o,p)=>{const k=shuffle([0,1,2,3]);return{o:k.map(i=>o[i]),p:p&&k.map(i=>p[i]),a:k.indexOf(0)}};
A.ear=()=>{if(muted){A.mute();Core.toast(L('شغّلنا الصوت لهاللعبة','تم تشغيل الصوت لهذه اللعبة'))}
  optG('ear',8,()=>L('مين هالصوت؟','ما هذا الصوت؟'),()=>{const e=Ear.q(),m=mix4(e.o,e.p);return{t:e.t,n:e.n,...m,go:()=>Ear.play(m.p[m.a])}},(q,dn)=>`<div class="card earc">${Ear.btn(q.p[q.a])}${dn?`<p>${L('اكبس ع أي خيار لتسمع الفرق','اضغط أي خيار لتسمع الفرق')}</p>`:''}</div>`,(q,k)=>Ear.play(q.p[k]),25,'bell')};
A.place=()=>optG('place',8,()=>L('وين هالمكان؟','أين هذا المكان؟'),()=>{const i=Core.deal('pic',[...PICS.keys()].map(String)),l=[+i,...Pic.others(+i)],m=mix4(l.map(x=>[PICS[x][0],PICS[x][0]]));Pic.load(+i);return{t:['وين هالمكان؟','أين هذا المكان؟'],i:+i,key:i+'-'+Date.now(),n:[PICS[i][2],PICS[i][2]],...m}},(q,dn)=>`<div class="picw">${Pic.html(q.i,q.key,dn)}${dn?`<small dir="auto">${esc(Pic.cred(q.i))}</small>`:''}</div>`,null,20,'map');
ALLG.bell.push('ear');ALLG.map.push('place');
