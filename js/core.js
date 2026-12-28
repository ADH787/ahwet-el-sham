// أدوات مشتركة: لغة، حفظ، فرق، مؤقّت، تنقّل
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const store={get(k,d){try{const v=JSON.parse(localStorage.getItem('sham.'+k));return v??d}catch{return d}},set(k,v){try{localStorage.setItem('sham.'+k,JSON.stringify(v))}catch{}}};
let lang=store.get('lng','sy'),muted=store.get('mute',false);
const L=(sy,ms)=>lang=='sy'||ms===undefined?sy:ms;   // النكات والمراجع بتضلّ سورية دايماً
const L2=a=>L(a[0],a[1]);
const COLORS=['#c81e34','#2858c8','#1c7c3c','#8038a8','#b84c08','#88481c'];
const tc=i=>COLORS[Core.night.teams[i]?.c??i%6];       // لون الفريق بيضل معه ولو انحذف غيره
// رقم النسخة: بيتغيّر مع كل رفع، فالمتصفح ما بيضل ع صورة قديمة
const VER=(v=>v&&v!='dev'?'?v='+v:'')(document.querySelector('meta[name=ver]')?.content);
const A={};                                          // أفعال الأزرار: data-a / data-v
const Views={};                                      // الشاشات
const Core=(()=>{
// الفرق والنقاط ما بينحفظوا: كل زيارة سهرة جديدة، ومنمحي شو كان محفوظ من قبل
for(const k of ['night','teams','bg','cards','lang','view'])try{localStorage.removeItem('sham.'+k)}catch{}
const newNight=()=>({teams:[{n:'فريق الزعيم',s:0},{n:'فريق العكيد',s:0}],log:[],turn:0});
let night=newNight();
night.teams.forEach((t,i)=>t.c??=i%6);
let on=false;                    // بلا فرق إلا إذا اختاروها لما يفتحوا اللعبة
let tpick=false;const T=()=>on?night.turn%night.teams.length:0;
let redraw=null,tick=null,ac=null,cleanup=null,openId='',direct=false,skip=null;
// walk: القهوة، list: كل الألعاب بصفحة. كل زيارة بتبلّش بالمشي، والاختيار بيضل بس لهالزيارة
let view_='walk';try{view_=sessionStorage.getItem('sham.view')||'walk'}catch{}
const RM=()=>typeof Room=='undefined'?null:Room;   // بالسهرة الأونلاين القهوة هي القعدة، مهما كانت الواجهة
const listy=()=>view_=='list'&&!RM()?.full();
const save=()=>hud();
// الأصوات: بلا ملفات. bip نغمة (من تردد لتردد)، puff نفخة: ورق وخشب وكبسات
const bip=(c,f,to,at,d,v,ty='square')=>{const o=c.createOscillator(),g=c.createGain(),t=c.currentTime+at;o.type=ty;o.frequency.setValueAtTime(f,t);if(to!=f)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v,t);g.gain.setValueAtTime(v*.75,t+d*.4);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(c.destination);o.start(t);o.stop(t+d+.02)};
let nzb=null;const puff=(c,f,at,d,v,q=1)=>{if(!nzb||nzb.sampleRate!=c.sampleRate){nzb=c.createBuffer(1,c.sampleRate/4|0,c.sampleRate);const x=nzb.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1}const n=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain(),t=c.currentTime+at;n.buffer=nzb;b.type='bandpass';b.frequency.value=f;b.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);n.connect(b).connect(g).connect(c.destination);n.start(t,Math.random()*.1);n.stop(t+d+.02)};
const seq=(l,st,d,v)=>c=>l.forEach((f,i)=>bip(c,f,f,i*st,d,v));
const SND={ok:seq([659,784,1319,1047,1175,1568],.1,.12,.04),no:seq([233,185],.1,.12,.04),win:seq([523,523,523,523,415,466,523,466,523],.1,.12,.04),bell:seq([1568,1568,1568],.1,.12,.04),tick:seq([900],.1,.1,.014),
  dice:c=>[0,.05,.11,.16,.24].forEach((t,i)=>{puff(c,1500+i*260,t,.04,.2,2);bip(c,300-i*25,150,t,.04,.05,'triangle')}),
  tap:seq([660],.1,.06,.036),
  open:c=>{bip(c,440,440,0,.05,.034);bip(c,660,660,.05,.08,.034)},        // دخلت ع زاوية أو لعبة
  back:c=>{bip(c,520,520,0,.05,.03);bip(c,347,347,.05,.08,.03)},           // رجعت
  sel:c=>{bip(c,880,880,0,.03,.026);bip(c,1175,1175,.03,.05,.026)},        // نقّيت خيار
  pri:c=>{bip(c,523,523,0,.05,.034);bip(c,784,784,.045,.05,.034);bip(c,1047,1047,.09,.08,.03)},
  next:c=>{puff(c,2400,0,.11,.16,.8);bip(c,587,784,.02,.07,.024)},         // قلبت الصفحة
  card:c=>{puff(c,3200,0,.05,.2,.7);puff(c,900,.045,.04,.26,1.2)},
  wood:c=>{bip(c,340,150,0,.06,.12,'triangle');puff(c,1300,0,.03,.16,2)},
  type:c=>puff(c,2900,0,.022,.12,2),step:c=>puff(c,260,0,.05,.12,1.5),
  pop:c=>bip(c,420,930,0,.08,.06,'sine'),join:seq([523,659,784],.07,.1,.034),
  meow:c=>{bip(c,560,900,0,.12,.05,'triangle');bip(c,900,480,.12,.26,.05,'triangle')},
  glass:c=>{bip(c,2093,2093,0,.12,.03,'sine');bip(c,3136,3100,.02,.2,.022,'sine')}};
// كل كبسة إلها صوت واحد: إذا اللعبة عزفت نغمتها ما منضيف فوقها شي، وإذا طلبت كم صوت بيطلع الأهم
let clk=null;const RANK=['win','no','ok','bell','dice','card','wood','pop','join','next','sel','glass'];
const ring=k=>{const c=audio();if(c)try{(SND[k]||SND.tap)(c)}catch{}};
function snd(k){if(muted)return;clk?clk.l.push(k):ring(k)}
const KIND={go:'open',start:'open',play:'open',rgo2:'open',walk:'open',inv:'open',rmenu:'open',maj:'open',town:'open',back:'back',cafe:'back',popx:'back',rbye:'back',rlob:'back',rcfg:'back',aw:'next',ogn:'next',qn:'next',rnx:'next',rnext:'next',tfn:'next',ln:'next',bzn:'next',rather:'next',most:'next',kit:'meow',cat:'meow',wk:'type',trc:'card',rcd:'card',rdy:'card',lst:'card',mm:'card',dmc:'wood',hset:'sel',lang:'sel',joke:'glass'};
const kindOf=b=>KIND[b.dataset.a]||(b.closest('.hnd,.cd')?'card':b.closest('.tw,.dmb')?'wood':b.hasAttribute('aria-pressed')||b.hasAttribute('aria-expanded')?'sel':b.matches('.pri.xl')?'pri':'tap');
// نغمة من عنّا: [تردد، طول]
function tune(n,beat=.16){if(muted)return;if(clk)clk.t=1;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state=='suspended')ac.resume();let t=ac.currentTime+.05;for(const [f,d] of n){if(f){const o=ac.createOscillator(),g=ac.createGain();o.type='square';o.frequency.value=f;g.gain.setValueAtTime(.035,t);g.gain.setValueAtTime(.02,t+d*beat*.6);g.gain.setValueAtTime(.0001,t+d*beat*.92);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d*beat)}t+=d*beat}}catch{}}
// الصوت إذا مو مكتوم
function audio(){if(muted)return null;if(clk)clk.t=1;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state=='suspended')ac.resume();return ac}catch{return null}}
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.className='on';clearTimeout(tt);tt=setTimeout(()=>t.className='',2600)}
function stop(){clearInterval(tick);tick=null}
// مؤقّت واحد بكل اللعبة
function timer(sec,done){stop();let end=Date.now()+sec*1000,last=sec;const show=()=>{const l=Math.max(0,Math.ceil((end-Date.now())/1000));$$('.tm').forEach(e=>{e.textContent=l;e.classList.toggle('low',l<=5)});if(l!=last&&l<=5&&l)snd('tick');last=l;if(l<=0){stop();snd('no');done&&done()}};tick=setInterval(show,200);show();return{add(s){end+=s*1000},left:()=>Math.max(0,(end-Date.now())/1000)}}
function hud(){
  const lead=Math.max(...night.teams.map(t=>t.s)),b=$('#bscore');b.classList.toggle('many',on&&night.teams.length>2);b.classList.toggle('off',!on);
  const rm=document.body.classList.contains('inroom');b.classList.toggle('onl',rm);b.innerHTML=!on||rm?`<i style="--c:${rm?'#d8283c':'#140c1c'}">${icon('fez',26)}<b>${L('السهرة','السهرة')}${rm?` <u dir="ltr">${RM()?.V?.code||''}</u>`:''}</b></i>`:night.teams.map((t,i)=>`<i style="--c:${tc(i)}" class="${lead>0&&t.s==lead?'top':''} ${i==T()?'now':''}"><span>${esc(t.n.replace(/^فريق /,''))}</span><b>${t.s}</b></i>`).join('');
  const w=$('.now',b);if(w&&b.scrollWidth>b.clientWidth)b.scrollLeft=w.offsetLeft-b.clientWidth/2+w.offsetWidth/2;
  $('#bscore').setAttribute('aria-label',L('السهرة','السهرة'));$('#bbox').innerHTML=`${icon('box',26)}<b>${L('اقترح لعبة','اقترح لعبة')}</b>`;$('#bbox').setAttribute('aria-label',L('اقترح لعبة','اقترح لعبة'));
  const bt=$('#btown');if(typeof Town!='undefined'){bt.innerHTML=`${Town.ico()}<b>${L('بلد القهوة','مدينة المقهى')}</b>`;bt.setAttribute('aria-label',L('بلد القهوة','مدينة المقهى')+': '+Town.name())}
  const seg=(on,a)=>a.map((t,i)=>`<span class="${on==i?'on':''}">${t}</span>`).join('');
  $('#blang').innerHTML=`<b>${L('الحكي','اللغة')}</b><i>${seg(lang=='sy'?0:1,['سوري','فصحى'])}</i>`;$('#blang').setAttribute('aria-label',lang=='sy'?'اللهجة: سوري. اكبس للفصحى':'اللغة: فصحى. اضغط للهجة السورية');
  $('#bview').innerHTML=listy()?`${icon('fez',26)}<b><u>${L('امشي ب','تجوّل في ')}</u>${L('القهوة','المقهى')}</b>`:`<i class="grd"></i><b><u>كل </u>الألعاب</b>`;$('#bview').setAttribute('aria-label',listy()?L('امشي بالقهوة','تجوّل في المقهى'):'كل الألعاب');
  $('#bmute').innerHTML=`<b>${L('الصوت','الصوت')}</b><i>${seg(muted?1:0,[L('شغّال','يعمل'),L('مسكّر','مغلق')])}</i>`;$('#bmute').setAttribute('aria-label',muted?L('شغّل الصوت','تشغيل الصوت'):L('سكّر الصوت','كتم الصوت'));
  $('#bbox2').innerHTML=`<b>${L('اقترح لعبة','اقترح لعبة')}</b>${icon('box',26)}`;
  $('#bset').innerHTML=`<svg class="px" viewBox="0 0 12 12" shape-rendering="crispEdges" aria-hidden="true"><path fill="currentColor" d="M0 1h12v2H0zM0 5h12v2H0zM0 9h12v2H0z"/><path fill="#ffcc33" d="M7 0h3v4H7zM2 4h3v4H2zM6 8h3v4H6z"/></svg>`;$('#bset').setAttribute('aria-label',L('إعدادات: الحكي والصوت','الإعدادات: اللغة والصوت'));
}
function award(i,pts,why){if(!on){if(pts>0){snd('ok');toast(pick(CHEERS))}else snd('no');return}night.teams[i].s+=pts;night.log.unshift({i,pts,why});night.log.length=Math.min(night.log.length,60);save();snd(pts>0?'ok':'no');if(pts>0)toast(pick(CHEERS)+' \u200e+'+pts)}
// draw بترجع HTML؛ منحفظها لنعيد الرسم لما تتغير اللغة
// إذا زر المتابعة نازل تحت الشاشة، منثبّته تحت بلا ما ينزلوا له
function dock(){const v=$('#view');v.classList.remove('dk');$$('.dock',v).forEach(x=>x.classList.remove('dock'));const l=$$('.pri.xl,.award',v),c=l[l.length-1];if(!c||c.closest('form,.rban'))return;const t=c.closest('.row')||c,b=t.getBoundingClientRect();if(!b.height||b.height>innerHeight*.4||b.bottom+$('#panel').scrollTop<innerHeight-6)return;t.classList.add('dock');v.classList.add('dk')}
addEventListener('resize',()=>openId&&dock());
// Enter للمتابعة، و1-4 للجواب
document.addEventListener('keydown',e=>{if(!openId||e.ctrlKey||e.metaKey||e.altKey||e.target.closest('input,textarea,select,button,[role=button],summary'))return;const v=$('#view');if($('.kb',v))return;if(e.key=='Enter'){const l=$$('.pri.xl:not([disabled])',v);l[l.length-1]?.click()}else if(/^[1-4]$/.test(e.key))$$('.opts button',v)[e.key-1]?.click()});
function show(title,draw,back){
  if(direct&&!back){direct=false;go('');return}   // اللعبة انفتحت من صفحة كل الألعاب، فمنرجع لهونيك
  redraw=()=>{$('#bar').innerHTML=`<button data-a="${back?'back':'cafe'}" class="bk">${icon('back',21)}${openId=='room'&&RM()?.V&&RM().V.ph!='lobby'?L('اطلع','خروج'):back?L('رجوع','رجوع'):listy()?L('كل الألعاب','كل الألعاب'):L('ع القهوة','إلى المقهى')}</button><h1>${typeof title=='function'?title():title}</h1>`;$('#view').innerHTML=draw();const h=$('#view .hero');if(h)$('#view').insertAdjacentHTML('beforeend',hubFoot(h.dataset.id));dock()};
  tpick=false;A.back=back||A.cafe;redraw();$('#panel').scrollTop=0;
}
const again=()=>redraw&&redraw();
function route(){
  const h0=location.hash.slice(1),h={bell:'trivia',kitchen:'board',bench:'salfe'}[h0]||h0,id0=!h&&listy()?'home':h=='home'?'':h,id=RM()?RM().gate(id0):id0;if(id!==id0)history.replaceState(null,'',location.pathname+location.search+(id?'#'+id:''));direct=false;document.body.classList.toggle('home',id=='home');stop();cleanup&&cleanup();cleanup=null;
  if(Views[id]){openId=id;$('#panel').hidden=false;$('#panel').style.setProperty('--sx',(Cafe.ST.some(s=>s[0]==id)?Cafe.mid(id):Cafe.MX)/900);document.body.classList.add('in');RM()?.corner(id)||Views[id]();}
  else{const was=openId;openId='';redraw=null;$('#panel').hidden=true;document.body.classList.remove('in');if(was)Cafe.focus(was)}
}
addEventListener('hashchange',()=>{const s=skip;skip=null;if(s!==location.hash.slice(1))route()});
const go=(id,now)=>{if(location.hash.slice(1)==id)return route();location.hash=id;if(now){skip=id;route()}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const f=A[b.dataset.a];if(!f)return;const kd=kindOf(b),me=clk={l:[]};try{f(b.dataset.v,b,e)}finally{clk=null;const k=RANK.find(x=>me.l.includes(x));if(!me.t||k=='win')ring(me.t?k:k||kd)}});
let tpt=0;document.addEventListener('input',e=>{if(e.target.matches('input:not([type=checkbox]):not([type=range]),textarea')&&performance.now()-tpt>45){tpt=performance.now();snd('type')}});
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&openId)A.back();
  if((e.key=='Enter'||e.key==' ')&&e.target.matches?.('g[data-a],path[data-a],[role=button][data-a]')){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))}});
A.go=go;A.cafe=()=>go('');
A.view=v=>{view_=v||(listy()?'walk':'list');try{sessionStorage.setItem('sham.view',view_)}catch{}hud();go('')};
A.lang=()=>{lang=lang=='sy'?'ms':'sy';store.set('lng',lang);hud();Cafe.draw();again()};
A.mute=()=>{muted=!muted;store.set('mute',muted);hud()};
// لوحة الإعدادات الزغيرة: بتتسكّر إذا كبست برّاها
const hset=v=>{const e=$('#hset');e.hidden=v??!e.hidden;$('#bset').setAttribute('aria-expanded',!e.hidden)};A.hset=()=>hset();
for(const t of['pointerdown','click'])document.addEventListener(t,e=>{if(!e.target.closest?.('#hset,#bset'))hset(true)},true);addEventListener('keydown',e=>{if(e.key=='Escape')hset(true)});addEventListener('hashchange',()=>hset(true));
// أزرار «مين جاوب؟»
let onAward=null;
const awardBtns=(pts,why,cb,only,two)=>{onAward={pts,why,cb,two};if(!on&&two)return `<div class="row two"><button class="xl" data-a="aw" data-v="-4">${L('ما عرفناها','لم نعرفها')}</button><button class="pri xl" data-a="aw" data-v="-3">${L('عرفناها!','عرفناها!')}</button></div>`;if(!on)return `<button class="pri xl" data-a="aw" data-v="-2">${L('اللي بعده','التالي')}</button>`;return `<div class="award"><p>${L('مين جاوب صح؟','من أجاب إجابة صحيحة؟')}</p><div class="row">${night.teams.map((t,i)=>only!=null&&only!=i?'':`<button class="team" style="--c:${tc(i)}" data-a="aw" data-v="${i}">${esc(t.n)}<b dir="ltr">+${pts}</b></button>`).join('')}<button class="ghost" data-a="aw" data-v="-1">${L('ولا حدا','لا أحد')}</button></div></div>`};
A.aw=v=>{const o=onAward;if(!o)return;onAward=null;if(+v>=0)award(+v,o.pts,o.why);else if(+v==-3){snd('ok');toast(pick(CHEERS))}else if(+v==-4){snd('no');toast(pick(BOOS))}else if(+v==-1)toast(pick(BOOS));o.two?.(+v>=0||+v==-3?1:0);o.cb&&o.cb(Math.max(-1,+v))};
// بطاقات بلا تكرار لحد ما تخلص
function deal(id,arr,k=x=>typeof x=='string'?x:x.s||x.w||x[0]||x.n){
  let used=new Set(store.get('used.'+id,[]));let left=arr.filter(x=>!used.has(k(x)));
  if(!left.length){left=arr;used=new Set()}
  const c=pick(left);used.add(k(c));store.set('used.'+id,[...used]);return c;
}
// اكبس ع اسم الفريق لتغيّر الدور
const turnChip=()=>{if(!on)return'';const t=night.teams[T()],p=t.p?.length?t.p[(t.k||0)%t.p.length]:'';return `<div class="tw_"><button class="turn" data-a="turns" aria-expanded="${tpick}" style="--c:${tc(T())}">${L('الدور على','دور')} ${esc(t.n)}${p?`<small>${esc(p)}</small>`:''}</button>${tpick?`<div class="tpk">${night.teams.map((t,i)=>i==T()?'':`<button class="team" style="--c:${tc(i)}" data-a="tset" data-v="${i}">${esc(t.n)}</button>`).join('')}</div>`:''}</div>`};
A.turns=()=>{tpick=!tpick;again()};A.tset=v=>{tpick=false;night.turn=+v;save();again()};
const nextTurn=()=>{if(!on)return;const t=night.teams[T()];if(t.p?.length)t.k=((t.k||0)+1)%t.p.length;night.turn=(T()+1)%night.teams.length;save()};
// ---- المخبّيات
const EGGS={lamp:['انقطعت الكهربا','في شي مدلّى من السقف'],door:['مين ع الباب؟','حدا عم يدقّ'],cat:['بسينة بطربوش','البسينة بتحب الدلال'],quit:['استقالة أبو صطيف','لا تزعج الشغّيل'],radio:['راديو الختيارية','موسيقا فوق المصطبة'],dabke:['حفلة دبكة','كود الأتاري القديم بالأسهم، أو عشر كبسات ع اسم القهوة'],clock:['ساعة القهوة','شو الوقت؟'],oud:['عود جدّي','طاقة بالحيط فيها وتر'],cats:['مختار البسينات','سبع بسينات غير بسينة البوفيه، سلّم عليهن كلهن'],qanun:['فوق القانون','وتاره كتار، وقاعد جنب الأتاري'],tree:['حرامي النارنج','شجرة ومحمّلة'],win:['أم زكي عم تراقب','ورا الشبّاك في حدا'],coin:['ليرة بالبحرة','تمنّى أمنية'],six:['دوشيش!','بدّها حظ بالزهر'],ur:['ملك أور','اربح لعبة أقدم من الطاولة'],name:['الاسم إله هيبة','سمّي فريقك ع اسم حدا من المسلسلات']};
const egg=id=>{const g=store.get('eggs',[]);if(g.includes(id))return;g.push(id);store.set('eggs',g);snd('win');setTimeout(()=>toast(`لقيت مخبّاية: ${EGGS[id][0]} (${g.length}/${Object.keys(EGGS).length})`),900)};
setTimeout(hud);
return {get walking(){return !listy()},direct:(v=1)=>direct=!!v,get on(){return on},set on(v){on=!!v;if(on)night.used=true;hud()},get night(){return night},set night(v){night=v},newNight,save,snd,toast,timer,stop,hud,award,show,again,route,go,awardBtns,deal,turnChip,nextTurn,onLeave:f=>cleanup=f,T,egg,EGGS,tune,audio,get open(){return openId}};
})();
// قائمة ألعاب بزاوية وحدة
// الألعاب اللي بتزبط بفرق: منسأل عنها لما تنفتح اللعبة بس
const GAME=new Set('quick bset wsaid ladder whom char taboo fore draw emoji prov mem ridd scr city time word buzz tf five story mgov mpin mname mnear catch snake ear place ram tl|local url|local'.split(' '));
// لحالك بالقعدة: ما منسأل عن العدد ولا عن الفرق، واللي بدها ناس بتبهت
const alone=()=>typeof Room!='undefined'&&Room.one(),CREW=new Set('rather draw bset cset buzz whom wsaid char taboo fore five story wheel fone most salfe'.split(' '));
const need=(a,v='')=>alone()&&(CREW.has(a)||v=='local'||a=='xp'&&+v.split(':')[1]>1)?(a=='most'||a=='salfe'||a=='fone'?L('بدها تلاتة ع القليلة','تحتاج ثلاثة لاعبين على الأقل'):L('بدها تنين ع القليلة','تحتاج لاعبين على الأقل')):'';
const modeBar=()=>{if(alone())return'';const n=Core.night;return `<div class="mode">${Core.on?`<b>${L('عم تلعبوا فرق:','اللعب بفرق:')}</b>${n.teams.map((t,i)=>`<i style="--c:${tc(i)}">${esc(t.n)} <strong>${t.s}</strong></i>`).join('')}<button data-a="tnew">${L('فرق جديدة','فرق جديدة')}</button><button data-a="tmode" data-v="0">${L('بلا فرق','بدون فرق')}</button>`:`<b>${L('عم تلعبوا بلا فرق','اللعب بدون فرق')}</b>${n.used?`<button data-a="tmode" data-v="1">${L('رجّعوا الفرق','استعادة الفرق')}</button>`:''}<button data-a="tnew">${n.used?L('فرق جديدة','فرق جديدة'):L('بدنا نلعب فرق','نريد اللعب بفرق')}</button>`}</div>`};
const menu=(items)=>{if(menu.grab){menu.grab.push(...items);return''}return `${items.some(([a,v])=>GAME.has(a)||GAME.has(a+'|'+v))?modeBar():''}<div class="menu">${items.map(([a,v,t,d])=>`<button ${GAME.has(a)||GAME.has(a+'|'+v)?`data-a="start" data-v="${a}|${v}"`:`data-a="${a}" data-v="${v}"`} ${need(a,v)?'disabled':''}>${ico8(a)}<b>${t}</b><span>${need(a,v)||d}</span></button>`).join('')}</div>`};
A.start=v=>{const [a,p]=v.split('|');if(a=='buzz'&&!Core.on)return teamsPage(()=>A[a](p),true);A[a](p)};
A.tnew=()=>{const id=Core.open;teamsPage(()=>Views[id]())};
// فرق جديدة من الصفر؛ وإذا رجعوا قبل ما يكبسوا «يلا» بترجع القديمة
const teamsPage=(done,must)=>{const prev=Core.night,home=Views[Core.open];Core.night=Core.newNight();Core.save();
A.stgo=()=>{document.dispatchEvent(new Event('newnight'));Core.on=1;done()};
Core.show(()=>L('الفرق','الفرق'),()=>`<div class="play"><div class="card"><div class="big">${must?L('مين ضد مين؟','من ضد من؟'):L('مين الفرق؟','ما هي الفرق؟')}</div><p>${must?L('الجرس بدّه فريقين ع القليلة، أو حط أساميكن.','يحتاج الجرس فريقين على الأقل، أو اكتبوا أسماءكم.'):L('غيّروا الأسامي متل ما بدكن.','غيّروا الأسماء كما تشاؤون.')}</p></div>
<ul class="tset">${Core.night.teams.map((t,i)=>`<li style="--c:${tc(i)}"><input id="tn${i}" value="${esc(t.n)}" maxlength="18" aria-label="${L('اسم الفريق','اسم الفريق')}">${Core.night.teams.length>2?`<button data-a="tdel" data-v="${i}" aria-label="${L('شيل','حذف')}">×</button>`:''}</li>`).join('')}</ul><div class="row">${Core.night.teams.length<6?`<button data-a="tadd">${L('زيد فريق','إضافة فريق')}</button>`:''}</div><button class="pri xl" data-a="stgo">${L('يلا نلعب','ابدأ اللعب')}</button></div>`,()=>{Core.night=prev;Core.save();home()})};
A.tmode=v=>{Core.on=+v;Core.again()};
// ---------- السهرة: أول سؤال، أونلاين ولا كلنا ع نفس الجهاز؟ ----------
Views.sahra=()=>Core.show(()=>L('السهرة','السهرة'),()=>`<div class="ask2"><p class="lead">${L('وين الشلّة؟','أين المجموعة؟')}</p><div class="duo"><button data-a="go" data-v="maj">${icon('phone',84)}<b>${L('كل واحد ع تلفونه','كل واحد على هاتفه')}</b><span>${L('افتح سهرة وابعت الكود لرفقاتك','افتح سهرة وأرسل الرمز لأصدقائك')}</span></button><button data-a="shere">${icon('sofa',84)}<b>${L('كلنا ع نفس الجهاز','كلنا على جهاز واحد')}</b><span>${L('شاشة وحدة، بفرق أو بلا فرق','شاشة واحدة، بفرق أو بدونها')}</span></button></div>${typeof Room=='undefined'?'':Room.jn()}</div>`);
A.sahra=()=>Core.go(document.body.classList.contains('inroom')?'room':Core.on?'score':'sahra');
A.shere=()=>Core.show(()=>L('ع نفس الجهاز','على جهاز واحد'),()=>`<div class="ask2"><p class="lead">${L('بدكن تحسبوا نقاط؟','هل تريدون حساب النقاط؟')}</p><div class="duo"><button data-a="view" data-v="list"><b>${L('لا، بس لعب','لا، نلعب فقط')}</b><span>${L('دغري ع الألعاب','مباشرة إلى الألعاب')}</span></button><button data-a="steam"><b>${L('إي، فرق ونقاط','نعم، فرق ونقاط')}</b><span>${L('سمّوا فرقكن، وآخر السهرة في زعيم','سمّوا فرقكم، وفي النهاية بطل')}</span></button></div><button class="ghost" data-a="go" data-v="score">${L('مخبّيات القهوة','مخبّآت المقهى')}</button></div>`,()=>Views.sahra());
A.steam=()=>teamsPage(()=>A.view('list'));
// ---------- لوح النقاط ----------
Views.score=()=>Core.show(()=>L('لوح السهرة','لوحة السهرة'),()=>{const n=Core.night;const eggs=(()=>{const g=store.get('eggs',[]),E=Core.EGGS;return `<h2>مخبّيات القهوة ${g.length}/${Object.keys(E).length}</h2><ul class="eggs">${Object.keys(E).map(k=>`<li class="${g.includes(k)?'y':''}"><b>${g.includes(k)?E[k][0]:'؟؟؟'}</b><span>${E[k][1]}</span></li>`).join('')}</ul>`})();
if(!Core.on)return `<div class="card"><div class="big">${L('هلق عم تلعبوا بلا فرق','أنتم تلعبون بدون فرق')}</div><p>${L('فيكن تشغّلوا الفرق من فوق الألعاب بكل زاوية، أو من هون.','يمكنكم تشغيل الفرق من أعلى الألعاب في كل زاوية أو من هنا.')}</p><button class="pri" data-a="tmode" data-v="1">${L('شغّل الفرق والنقاط','تشغيل الفرق والنقاط')}</button></div>${eggs}`;
return `<button class="ghost" data-a="go" data-v="room">${L('العبوا أونلاين','العبوا عبر الإنترنت')}</button><p class="lead">${L('كل الألعاب بتصبّ هون. آخر السهرة منتوّج زعيم القهوة.','نقاط كل الألعاب تُجمع هنا، وفي نهاية السهرة نتوّج الفائز.')}</p>
<ul class="teams">${n.teams.map((t,i)=>`<li style="--c:${tc(i)}"><div class="tn"><input id="tn${i}" value="${esc(t.n)}" maxlength="18" aria-label="${L('اسم الفريق','اسم الفريق')}">${t.p?.length?`<small>${t.p.map(esc).join('، ')}</small>`:''}</div><strong>${t.s}</strong><div class="tb"><button data-a="adj" data-v="${i},-50" aria-label="ناقص 50" dir="ltr">−50</button><button data-a="adj" data-v="${i},50" aria-label="زائد 50" dir="ltr">+50</button><button data-a="sturn" data-v="${i}" aria-pressed="${i==Core.T()}">${i==Core.T()?L('دورهن','دورهم'):L('عطيهن الدور','أعطهم الدور')}</button>${n.teams.length>2?`<button data-a="tdel" data-v="${i}">${L('شيل','حذف')}</button>`:''}</div></li>`).join('')}</ul>
<div class="row">${n.teams.length<6?`<button data-a="tadd">${L('زيد فريق','إضافة فريق')}</button>`:''}<button data-a="undo" ${n.log.length?'':'disabled'}>${L('تراجع عن آخر نقطة','تراجع')}</button><button data-a="tmode" data-v="0">${L('بلا فرق','بدون فرق')}</button><button data-a="reset">${L('سهرة جديدة','سهرة جديدة')}</button><button class="pri" data-a="crown">${L('توّج زعيم القهوة','تتويج الفائز')}</button></div>
<h2>${L('مين مع مين؟','توزيع اللاعبين')}</h2><form id="pf" class="row"><input id="pn" placeholder="${L('سامر، ليلى، أبو أحمد، رنا','سامر، ليلى، أحمد، رنا')}" aria-label="${L('أسامي اللاعبين وبيناتهن فاصلة','أسماء اللاعبين مفصولة بفواصل')}"><button>${L('اخلطهن ع الفرق','وزّع عشوائياً')}</button>${n.teams.some(t=>t.p?.length)?`<button type="button" data-a="pclr">${L('شيل الأسامي','حذف الأسماء')}</button>`:''}</form>
${n.log.length?`<h2>${L('شو صار لهلق','ما حدث حتى الآن')}</h2><ul class="log">${n.log.slice(0,15).map(l=>`<li><i style="--c:${tc(l.i)}"></i>${esc(n.teams[l.i]?.n||'—')}<span>${esc(l.why||'')}</span><b dir="ltr">${l.pts>0?'+':''}${l.pts}</b></li>`).join('')}</ul>`:''}
${eggs}`});
A.sturn=v=>{Core.night.turn=+v;Core.save();Core.again()};
A.pclr=()=>{Core.night.teams.forEach(t=>{delete t.p;delete t.k});Core.save();Core.again()};
document.addEventListener('submit',e=>{if(e.target.id!='pf')return;e.preventDefault();const a=shuffle($('#pn').value.split(/[,،\n]+/).map(x=>x.trim().slice(0,14)).filter(Boolean)),T=Core.night.teams;if(a.length<T.length)return Core.toast(L('بدنا اسم لكل فريق ع القليلة','نحتاج اسماً لكل فريق على الأقل'));T.forEach((t,i)=>{t.p=a.filter((_,k)=>k%T.length==i);t.k=0});Core.save();Core.again()});
document.addEventListener('change',e=>{const m=/^tn(\d)$/.exec(e.target.id);if(m){const t=Core.night.teams[m[1]];t.n=e.target.value.trim()||t.n;Core.save();if(/غوار|عنتر|عصام|شهاب|بدر|جودة|أسعد|النمس|ياسين|فطوم|العكيد|ادعشر|إدعشر/.test(t.n)&&t.n!='فريق العكيد'){Core.toast(pick(['عكيد والله!','«إنّي أشمّ ريحة مقلب.»','يا أهلا بهالهيبة!']));Core.egg('name')}}});
A.adj=v=>{const [i,p]=v.split(',').map(Number);Core.award(i,p,L('تعديل باليد','تعديل يدوي'));Core.again()};
A.tadd=()=>{const N=['فريق الشيش بيش','فريق المتة','فريق الياسمين','فريق أبو عنتر'];Core.night.teams.push({n:N.find(x=>!Core.night.teams.some(t=>t.n==x))||'فريق '+(Core.night.teams.length+1),s:0,c:[0,1,2,3,4,5].find(c=>!Core.night.teams.some(t=>t.c==c))});Core.save();Core.again()};
A.tdel=v=>{const n=Core.night,i=+v,t=Core.T();n.teams.splice(i,1);n.log=n.log.filter(l=>l.i!=i).map(l=>({...l,i:l.i>i?l.i-1:l.i}));n.turn=(t>i?t-1:t)%n.teams.length;if(bg){bg.pw.splice(i,1)}Core.save();Core.again()};
A.undo=()=>{const n=Core.night,l=n.log.shift();if(l&&n.teams[l.i])n.teams[l.i].s-=l.pts;Core.save();Core.again()};
let armed=0;A.reset=(v,b)=>{if(Date.now()-armed>3000){armed=Date.now();b.textContent=L('متأكد؟ اكبس كمان مرة','اضغط مجدداً للتأكيد');return}armed=0;Core.night.teams.forEach(t=>t.s=0);Core.night.log=[];Core.night.turn=0;Core.save();Core.again()};
A.crown=()=>{const T=Core.night.teams,m=Math.max(...T.map(t=>t.s)),w=T.filter(t=>t.s==m),lo=T.filter(t=>t.s<m).sort((a,b)=>a.s-b.s)[0];Core.snd('win');
Core.show(()=>L('زعيم القهوة','بطل السهرة'),()=>`<div class="crown">${[...Array(24)].map((_,i)=>`<i style="left:${(i*37)%100}%;background:${COLORS[i%6]};animation-delay:${(i%8)*.25}s"></i>`).join('')}
${icon('fez',168,'#140c1c')}
<h2>${w.map(t=>esc(t.n)).join(' و')}</h2><p>${w.length>1?'تعادل! يا بتلعبوا دور زيادة يا بتتقاسموا الشاي.':'زعيم القهوة الليلة! القعدة ع راس الطاولة إلك.'}</p><strong>${m}</strong>
${lo?`<p>${esc(lo.n)}: ${L('عليكن حكم','عليكم حكم')}</p><button class="pri" data-a="go" data-v="wheel">${L('ع دولاب الأحكام','إلى عجلة الأحكام')}</button>`:''}<button data-a="tcard">${L('بطاقة السهرة','بطاقة السهرة')}</button></div>`,()=>Views.score())};

// نسخة جديدة؟ منعمل تحديث لحالنا، بس لما يكون بالقهوة مو بنص لعبة
(()=>{if(!VER)return;let nw=false,last=Date.now();const idle=()=>!location.hash||/^#(home|town|score)$/.test(location.hash),re=()=>{if(nw&&idle()&&!sessionStorage.getItem('sham.room')){try{if(sessionStorage.getItem('sham.upd')==nw)return;sessionStorage.setItem('sham.upd',nw)}catch{}location.reload()}};
const chk=async()=>{if(document.hidden||Date.now()-last<6e4)return re();last=Date.now();try{const v=(await(await fetch('version.txt',{cache:'no-store'})).text()).trim();if(/^[0-9a-f]{6,16}$/.test(v)&&'?v='+v!=VER)nw=v}catch{}re()};
document.addEventListener('visibilitychange',chk);addEventListener('hashchange',()=>setTimeout(re,50));setInterval(chk,3e5)})();
// العدّاد: رقم السؤال، والصح والغلط. h: الأجوبة لهلق (1 صح، 0 غلط)، N: كم سؤال إذا معروف، dn: انجاوب ع السؤال اللي ع الشاشة
const cntBar=(h,N,dn)=>{const g=h.filter(Boolean).length,i=h.length+(dn?0:1);return `<div class="cnt_" role="status"><span>${L('سؤال','سؤال')} <b>${i}${N?`<small>/${N}</small>`:''}</b></span>${N?`<i class="cq_" aria-hidden="true">${[...Array(N)].map((_,k)=>`<u class="${k<h.length?(h[k]?'y':'n'):k==h.length?'on':''}"></u>`).join('')}</i>`:''}<span class="y">${L('صح','صحيح')} <b>${g}</b></span><span class="n">${L('غلط','خطأ')} <b>${h.length-g}</b></span></div>`};
