// ===== حكي السهرة: كتابة وصوت =====
// الكتابة بتمرق من المضيف متل باقي اللعبة. الصوت عن طريق Voxa: المضيف بيعطي كل لاعب تذكرته، والباقي ع سيرفرها. إذا ما ردّت، اللعب والكتابة بيكمّلوا بلا صوت.
const Talk=(()=>{
const VX='https://voxa.deshli.site/embed/v1/voxa.js',now=()=>performance.now(),cut=(x,n)=>String(x??'').replace(/\s+/g,' ').trim().slice(0,n);
// ---------- عند المضيف ----------
const hs={code:'',l:[],id:0},SK='sham.chat';
const hist=()=>{const c=Room.H.code;if(hs.code!=c){let o=null;try{o=JSON.parse(sessionStorage.getItem(SK))}catch{}Object.assign(hs,o?.code==c?o:{code:c,l:[],id:0})}return hs};
const keep=()=>{try{sessionStorage.setItem(SK,JSON.stringify(hs))}catch{}};
const all=m=>{for(const p of Room.live())if(p.on)Room.tell(p,m)};
const spoil=m=>{const H=Room.H,R=H.R;if(!R||['lobby','show','end'].includes(H.ph))return false;const w=typeof R.w=='string'?Room.norm(R.w):'';return w.length>2&&Room.norm(m).includes(w)};
const on=(p,d)=>{const H=Room.H;if(d.t=='chat'){const m=cut(d.m,200);if(!m)return true;const T=now();p.ct=(p.ct||[]).filter(t=>t>T-7000);if(p.ct.length>=6){Room.tell(p,{t:'chx',w:'slow'});return true}if(spoil(m)){Room.tell(p,{t:'chx',w:'spoil'});return true}
    p.ct.push(T);const h=hist(),x={i:p.i,n:p.n,m,k:++h.id};h.l.push(x);h.l=h.l.slice(-60);keep();all({t:'chat',x});return true}
  if(d.t=='vxr'){grant(p);return true}
  if(d.t=='kick'&&p.id==H.me)try{v?.remove(d.i)}catch{}
  return false};
const hi=p=>{Room.tell(p,{t:'chh',l:hist().l});grant(p)};
// مفتاح الصوت بيضل عند المضيف، وكل لاعب بياخد تذكرة إله وحده
const SV='sham.vx',secret=()=>{const c=Room.H.code;let o=null;try{o=JSON.parse(sessionStorage.getItem(SV))}catch{}if(o?.c!=c){o=key_?.c==c?key_:{c,s:Voxa.newSecret()};try{sessionStorage.setItem(SV,JSON.stringify(o))}catch{}}key_=o;return o.s};let key_=null;
const grant=async p=>{if(p.id==Room.H?.me)return;const c=Room.H.code;try{await load();if(Room.H?.code!=c)return;const s=secret(),[room,k]=await Promise.all([Voxa.roomFor(s),Voxa.ticket(s,p.i)]);if(Room.H?.code==c&&p.on&&!p.gone)Room.tell(p,{t:'vx',room,k})}catch{}};

// ---------- عند كل واحد ----------
let msgs=[],last=0,unread=0,open=false,bar=false,qk=false,room='',list=[],v=null,st=null,cred=null,busy=false,tok=0,tried=-1e9,shut=false,pref=new Map,sel=null,spk=new Set;
const post=m=>Room.post(m),P=i=>Room.V?.ps.find(p=>p.i==i),pf=i=>pref.get(i)||{v:1,m:false};
const hear=d=>{
  if(d.t=='chh'){if(Array.isArray(d.l)&&d.l.length){const old=last;msgs=d.l.filter(x=>x&&typeof x=='object').map(fix);last=msgs.at(-1)?.k||0;if(old&&last>old&&!seen())unread+=msgs.filter(x=>x.k>old&&x.i!=Room.V?.me).length;log();hud()}return true}
  if(d.t=='chat'){if(!d.x||typeof d.x!='object')return true;const x=fix(d.x);if(x.k<last)msgs=[];last=x.k;msgs.push(x);msgs=msgs.slice(-60);if(!open)bubble(x);if(x.i!=Room.V?.me){if(!seen())unread++;Core.snd('pop')}log();hud();return true}
  if(d.t=='chx'){Core.toast({slow:L('ع مهلك! خلّي غيرك يحكي.','تمهّل قليلاً.'),spoil:L('لا تحرق الجواب!','لا تكشف الإجابة!')}[d.w]||'');return true}
  if(d.t=='vx'){if(Room.H||typeof d.room!='string'||typeof d.k!='string'||d.room.length>300||d.k.length>600)return true;cred={room:d.room,ticket:d.k};if(v)return true;if(busy)enter();else link(true);return true}
  return false};
const fix=x=>({i:+x.i||0,n:cut(x.n,16),m:cut(x.m,200),k:+x.k||0});
// ---------- الصوت ----------
let ld=null;const load=()=>window.Voxa?Promise.resolve():ld=ld||new Promise((ok,no)=>{const e=document.createElement('script'),bad=()=>{clearTimeout(t);ld=null;e.remove();no(new Error('voxa'))},t=setTimeout(bad,12000);e.src=VX;e.onload=()=>{clearTimeout(t);window.Voxa?ok():bad()};e.onerror=bad;document.head.append(e)});
const WHY=e=>({full:L('الصوت مليان هلق، جرّبوا بعد شوي.','الصوت ممتلئ الآن.'),voice_full:L('الصوت مليان هلق، جرّبوا بعد شوي.','الصوت ممتلئ الآن.'),replaced:L('الصوت انفتح بصفحة تانية','فُتح الصوت في صفحة أخرى'),removed:L('المضيف طالعك من الصوت','أخرجك المضيف من الصوت'),outdated:L('حدّث الصفحة ليشتغل الصوت','حدّث الصفحة ليعمل الصوت')})[e]||L('الصوت مو شغّال هلق. اللعب والكتابة ماشيين.','الصوت غير متاح الآن. اللعب والكتابة يعملان.');
const inV=()=>!!st?.inVoice,micOn=()=>inV()&&st.mic=='live'&&!st.muted&&!st.mutedByHost;
// وصلة ساكتة: ما بتطلب مايك وما بتطلّع صوت، بس منعرف مين عم يحكي
const open_=()=>{if(v||!window.Voxa||!Room.V)return v;const V=Room.V,o=Room.H?{secret:secret()}:cred;if(!o)return null;
  let x;try{x=Voxa.connect({...o,user:V.me,name:P(V.me)?.n||'؟',title:'قهوة الشام'})}catch{return null}
  v=x;for(const[i,o]of pref)x.setVolume(i,o.m?0:o.v);x.on('change',s=>v==x&&got(s));x.on('problem',p=>{if(v!=x)return;if(p=='voice_full'){busy=false;voice()}if(p!='host_only')Core.toast(WHY(p))});got(x.state);return v};
const got=s=>{if(!s)return;const was=st;st=s;list=(s.people||[]).filter(p=>p.inVoice).map(p=>({i:+p.user,m:!!p.muted,h:!!p.mutedByHost,w:!!p.away,k:!!p.speaking}));spk=new Set(list.filter(x=>x.k&&!x.m&&!x.h).map(x=>x.i));
  if(s.inVoice&&s.mutedByHost&&!was?.mutedByHost)Core.toast(L('المضيف كتم صوتك','كتم المضيف صوتك'));
  if(s.inVoice&&s.mic!=was?.mic){if(['denied','missing','failed'].includes(s.mic))Core.toast(L('ما في إذن للمايك، فرح تسمع بس','لا يتوفر ميكروفون، ستسمع فقط'));else if(s.mic=='lost')Core.toast(L('المايك انقطع','انقطع الميكروفون'))}
  if(s.status=='closed'){const say=was?.inVoice||busy||s.error=='removed',e=s.error;shut=e=='replaced'||e=='removed';drop();if(say&&e)Core.toast(WHY(e))}else if(s.inVoice)busy=false;
  voice();hud()};
const drop=()=>{const x=v;v=st=null;list=[];spk.clear();busy=false;try{x?.leave()}catch{}};
const link=async f=>{if(v||shut||!live()||!f&&now()-tried<60000)return;tried=now();const k=tok;try{await load();if(k==tok&&live())open_()}catch{}};
// لازم يبلّش دغري مع الكبسة، الآيفون ما بيقبل غير هيك
const enter=()=>{if(!Room.V||inV())return;shut=false;if(open_()){busy=true;v.startVoice();return voice()}
  if(busy&&window.Voxa&&!cred&&!Room.H)return;busy=true;const k=tok;voice();setTimeout(()=>{if(k==tok&&busy&&!v){busy=false;voice();Core.toast(WHY())}},13000);
  load().then(()=>{if(k!=tok||!busy)return;if(Room.H)for(const p of Room.live())grant(p);if(open_())v.startVoice();else post({t:'vxr'})},()=>{if(k!=tok)return;busy=false;voice();Core.toast(WHY())})};
const leave=()=>{busy=false;try{v?.stopVoice()}catch{}voice()},reset=()=>{tok++;drop();cred=null;shut=false;tried=-1e9;pref.clear();sel=null;msgs=[];last=unread=0};
// ---------- فقاعة الحكي فوق الشخصية، وإذا مو مبيّنة ع الشاشة بتطلع تحت الشريط ----------
const inR=()=>document.body.classList.contains('mjin'),seen=()=>open||bar||inR();
const bb=new Map();let bT=0;
const who_=i=>{for(const e of $$(document.body.classList.contains('in')?`#mjv [data-p="${i}"],.mjs [data-p="${i}"]`:`#maj [data-p="${i}"]`)){const r=($('image,img',e)||e).getBoundingClientRect();if(r.width&&r.right>30&&r.left<innerWidth-30&&r.bottom>70&&r.top<innerHeight)return r}return null};
const place=()=>{if(!bb.size){clearInterval(bT);bT=0;return}const T=now(),top=($('#hud').getBoundingClientRect().bottom||64)+6,put_=[];let y0=top+(bar&&!inR()?($('#tkb')?.offsetHeight||0)+8:0);
  for(const[i,b]of bb){if(T>b.t||!Room.V){b.e.remove();bb.delete(i);continue}const r=who_(i),w=b.e.offsetWidth,h=b.e.offsetHeight;b.e.classList.toggle('fr',!r);let x,y;
    if(r){const c=r.left+r.width/2;x=Math.max(6,Math.min(innerWidth-w-6,c-w/2));y=r.top+r.height*.07-h-12;for(const q of put_)if(x<q.x+q.w+4&&x+w+4>q.x&&y<q.y+q.h+4&&y+h+4>q.y)y=q.y-h-6;y=Math.max(top,y);b.e.style.setProperty('--tx',Math.max(14,Math.min(w-14,c-x))+'px')}
    else{x=10;y=y0;y0+=h+8}
    put_.push({x,y,w,h});b.e.style.transform=`translate(${Math.round(x)}px,${Math.round(y)}px)`}};
const bubble=x=>{bb.get(x.i)?.e.remove();bb.delete(x.i);const e=document.createElement('div');e.className='bbu';e.style.setProperty('--c',Room.COL[x.i%Room.COL.length]);e.innerHTML=`<b>${pic(P(x.i))}${esc(x.n)}</b><span dir="auto">${esc(x.m)}</span>`;document.body.append(e);bb.set(x.i,{e,t:now()+4500+x.m.length*60});if(!bT)bT=setInterval(place,120);place()};
// مين عم يحكي هلق: حلقة صفرا حوالين شخصيته
const glow=()=>{$$('[data-p]').forEach(e=>e.classList.toggle('spk',spk.has(+e.dataset.p)));$$('#bvoc,.tkM').forEach(e=>e.classList.toggle('spk',spk.has(Room.V?.me)))};
const put=(e,h)=>{if(e.h_!==h){e.h_=h;e.innerHTML=h}};
// ---------- الشاشة ----------
const B=r=>{let d='';r.split('/').forEach((l,y)=>[...l].forEach((c,x)=>{if(c=='#')d+=`M${x} ${y}h1v1h-1z`}));return `<svg class="tki" viewBox="0 0 12 12" shape-rendering="crispEdges" aria-hidden="true"><path fill="currentColor" d="${d}"/></svg>`};
const IC={chat:B('.##########./############/############/##.##.##.###/##.##.##.###/############/############/.##########./...###....../...##......./...#......../............'),mic:B('....####..../....####..../....####..../....####..../.#..####..#./.#..####..#./.#..####..#./.##......##./..########../.....##...../.....##...../...######...'),
 off:B('#...####..../##..####..../.##.####..../..######..../.#.#####..#./.#..####..#./.#...####.#./.##...##.##./..######.##./.....##..##./.....##...##/...######...#'),snd:B('.....#....../....##...#../...###....#./######.#..#./######..#.#./######..#.#./######..#.#./######..#.#./######.#..#./...###....#./....##...#../.....#......'),nsnd:B('.....#....../....##....../...###....../######.#...#/######..#.#./######...#../######...#../######..#.#./######.#...#/...###....../....##....../.....#......'),bye:B('######....../#....#....../#....#..#.../#....#..##../#....######./#...########/#...########/#....######./#....#..##../#....#..#.../#....#....../######......')};
const QK=['يلا بلا كسل!','عم تغشّ!','شو هاللعب يا معلّم!','لحظة، عم صبّ شاي','صحتين وعافية','وحياة شواربي مو أنا','خسرت بس بكرامة','مين جاب هالزلمة؟'];
const live=()=>!!Room.V&&Room.full();
const hud=()=>{const v=$('#bvoc'),c=$('#bchat');if(!v)return;const l=live();v.hidden=c.hidden=!l;line();if(!l)return;document.body.classList.add('talk');const o=inV();c.setAttribute('aria-expanded',bar);
  put(c,IC.chat+(unread?`<b>${unread>9?'9+':unread}</b>`:''));c.setAttribute('aria-label',L('الحكي','المحادثة')+(unread?` (${unread})`:''));put(v,(o&&!micOn()?IC.off:IC.mic)+(!o&&list.length?`<b>${list.length}</b>`:''));v.classList.toggle('on',o&&micOn());v.classList.toggle('no',o&&!micOn());v.setAttribute('aria-label',o?(micOn()?L('اكتم المايك','كتم الميكروفون'):L('افتح المايك','فتح الميكروفون')):L('الحكي بالصوت','المحادثة الصوتية'));
  const m=$('#tkb .tkM');if(m){put(m,o&&!micOn()?IC.off:IC.mic);m.className='tkM'+(o?micOn()?' on':' no':'');m.disabled=busy;m.setAttribute('aria-label',v.getAttribute('aria-label'));$('#tkb voxa-badge').hidden=!o}glow()};
// سطر الكتابة: بالقعدة مفتوح دايماً، وبباقي المحلات بيطلع من زر الحكي
const keys=e=>{e.addEventListener('keydown',x=>{x.stopPropagation();if(x.key=='Escape'){hide();if(bar)A.tkc()}});e.addEventListener('keyup',x=>x.stopPropagation());
  e.addEventListener('submit',x=>{x.preventDefault();x.stopPropagation();const i=$('input:not([type=range])',x.target),m=cut(i.value,200);if(!m)return;post({t:'chat',m});i.value='';i.focus()})};
const line=()=>{const on=live()&&(bar||inR());let e=$('#tkb');document.body.classList.toggle('tkl_',on);if(!on){e?.remove();return}
  const k=lang_();if(e&&e.dataset.k==k){$('.tkq',e).hidden=!qk;return}const old=$('#tki',e||document.createElement('i'))?.value||'',f=e?.contains(document.activeElement);e?.remove();
  e=document.createElement('section');e.id='tkb';e.dataset.k=k;e.setAttribute('aria-label',L('حكي السهرة','محادثة السهرة'));
  e.innerHTML=`<div class="tkq" ${qk?'':'hidden'}>${QK.map((q,i)=>`<button type="button" data-a="tkq" data-v="${i}">${q}</button>`).join('')}</div><form autocomplete="off"><button type="button" class="tkM" data-a="tkv"></button><input id="tki" maxlength="200" enterkeyhint="send" placeholder="${L('احكي مع الشلّة…','اكتب رسالة…')}" aria-label="${L('رسالتك','رسالتك')}"><button class="pri">${L('ابعت','إرسال')}</button><button type="button" data-a="tkr" class="tkR" aria-label="${L('جمل جاهزة','عبارات جاهزة')}">${IC.chat}</button><button type="button" data-a="tkp" class="tkH">${L('السجل','السجل')}</button></form><voxa-badge hidden></voxa-badge>`;
  document.body.append(e);keys(e);const i=$('#tki');i.value=old;if(f)i.focus()};
const lang_=()=>L('s','m');
const pic=p=>p?.lk?`<img src="${Look.src(p.lk,0)}" alt="">`:'';
const voice=()=>{const e=$('#tkp .tkv');if(!e||!Room.V)return;const V=Room.V,A_=document.activeElement;if(A_?.type=='range'&&e.contains(A_)&&sel!=null&&list.some(x=>x.i==sel))return;
  const lg=$('#tkp .tkl'),low=lg&&lg.scrollHeight-lg.scrollTop-lg.clientHeight<70;
  const who=list.map(x=>{const p=P(x.i);if(!p)return'';const o=pf(x.i),mu=x.m||x.h||o.m;return `<button data-a="tks" data-v="${x.i}" data-p="${x.i}" class="${sel==x.i?'sel':''} ${mu?'mu':''}" ${x.i==V.me?'disabled':''} aria-label="${esc(p.n)}">${pic(p)}<span>${esc(p.n)}</span>${mu?IC.off:x.w?'<i>…</i>':''}</button>`}).join('');
  const me=inV(),s=me&&sel!=null&&sel!=V.me&&list.find(x=>x.i==sel),o=s&&pf(sel),ear=me&&!['live','starting'].includes(st.mic),deaf=!!st?.deafened;
  put(e,`${me?`<div class="tkc"><button data-a="tkm" class="${micOn()?'on':'no'}" ${st.mutedByHost||['starting','held'].includes(st.mic)?'disabled':''}>${micOn()?IC.mic:IC.off}<span>${st.mic=='starting'?L('لحظة…','لحظة…'):st.mic=='held'?L('المايك مشغول','الميكروفون مشغول'):st.mutedByHost?L('المضيف كاتمك','كتمك المضيف'):ear?L('عم تسمع بس','تسمع فقط'):st.muted?L('المايك مسكّر','الميكروفون مغلق'):L('المايك شغّال','الميكروفون يعمل')}</span></button><button data-a="tkd" class="${deaf?'no':''}" aria-pressed="${deaf}">${deaf?IC.nsnd:IC.snd}<span>${deaf?L('ما عم تسمع','الصوت مغلق'):L('عم تسمع','الصوت يعمل')}</span></button><button data-a="tkl" aria-label="${L('طلاع من الصوت','مغادرة الصوت')}">${IC.bye}</button></div>`:`<button class="pri tkj" data-a="tkj" ${busy?'disabled':''}>${IC.mic} ${busy?L('لحظة، عم نوصل الصوت…','جارٍ وصل الصوت…'):list.length?`${L('فوت احكي معهن','انضم إلى الصوت')} (${list.length})`:L('افتحوا الصوت','ابدأ المحادثة الصوتية')}</button><p>${L('الصوت بيمرق من سيرفر Voxa وما بيتسجّل. إذا قاعدين جنب بعض حطّوا سمّاعات.','يمر الصوت عبر خادم Voxa ولا يُسجَّل. استخدموا سماعات إن كنتم متجاورين.')}</p>`}${me&&st.status=='reconnecting'?`<p class="bad" role="status">${L('انقطع الصوت، عم نرجّعه…','انقطع الصوت، جارٍ إعادته…')}</p>`:''}${me&&st.soundBlocked?`<p class="bad" role="status">${L('اكبس وين ما كان لتسمع','اضغط في أي مكان لتسمع')}</p>`:''}
${who?`<div class="tkw">${who}</div>`:''}${s?`<div class="tko"><label>${L('صوته عندي','مستوى صوته')}<input type="range" min="0" max="100" value="${Math.round(o.v*100)}" data-vol="${sel}"></label><button data-a="tkx" data-v="${sel}" aria-pressed="${o.m}">${o.m?L('رجّع صوته عندي','إلغاء الكتم'):L('اكتمه عندي','كتم عندي')}</button>${V.host?`<button data-a="tkh" data-v="${sel}" aria-pressed="${s.h}">${s.h?L('رجّع صوته للكل','إلغاء الكتم للجميع'):L('اكتمه للكل','كتم للجميع')}</button>`:''}</div>`:''}<voxa-badge></voxa-badge>`);if(low)lg.scrollTop=1e6;glow()};
const log=()=>{const e=$('#tkp .tkl');if(!e)return;const V=Room.V,end=e.scrollHeight-e.scrollTop-e.clientHeight<70||!e.dataset.o;e.dataset.o=1;
  e.innerHTML=msgs.length?msgs.map((x,k)=>{const p=P(x.i),same=msgs[k-1]?.i==x.i;return `<div class="tkb ${x.i==V?.me?'me':''} ${same?'sm':''}">${same?'<i></i>':`<i>${pic(p)}</i>`}<p>${same?'':`<b style="--c:${Room.COL[x.i%Room.COL.length]}">${esc(x.n)}</b>`}<span dir="auto">${esc(x.m)}</span></p></div>`}).join(''):`<p class="tke">${L('لسا ما حدا حكى. قول شي!','لا رسائل بعد.')}</p>`;if(end)e.scrollTop=1e6};
const show=()=>{if(!live())return;open=true;unread=0;let e=$('#tkp');if(!e){e=document.createElement('section');e.id='tkp';e.setAttribute('role','dialog');document.body.append(e);
    // كبسات الكتابة ما لازم توصل للعبة اللي ورا
    keys(e);
    e.addEventListener('input',x=>{const i=x.target.dataset.vol;if(i==null)return;x.stopPropagation();pref.set(+i,{...pf(+i),v:x.target.value/100});vol(+i)});e.addEventListener('change',x=>{if(x.target.dataset.vol!=null)x.target.blur()})}
  e.setAttribute('aria-label',L('حكي السهرة','محادثة السهرة'));e.innerHTML=`<div class="tkh"><b>${L('حكي السهرة','محادثة السهرة')}</b><button data-a="tkp" aria-label="${L('سكّر','إغلاق')}">×</button></div><div class="tkv"></div><div class="tkl" role="log"></div><div class="tkq">${QK.map((q,i)=>`<button data-a="tkq" data-v="${i}">${q}</button>`).join('')}</div><form autocomplete="off"><input id="tkx" maxlength="200" enterkeyhint="send" placeholder="${L('اكتب شي…','اكتب رسالة…')}" aria-label="${L('رسالتك','رسالتك')}"><button class="pri">${L('ابعت','إرسال')}</button></form>`;
  document.body.classList.add('tkon');voice();log();hud();if(matchMedia('(hover:hover) and (pointer:fine)').matches)$(inR()?'#tki':'#tkx')?.focus({preventScroll:true})};
const hide=()=>{open=false;sel=null;$('#tkp')?.remove();document.body.classList.remove('tkon');hud()};
// بتناديها السهرة كل ما تغيّر شي
const tick=()=>{const V=Room.V;if(!V){if(room||v){room='';reset()}if(open)hide();bar=qk=false;hud();place();return document.body.classList.remove('talk')}if(room&&room!=V.code)reset();room=V.code;link();if(open&&!live())hide();hud();if(open)voice()};
const vol=i=>{const o=pf(i);try{v?.setVolume(i,o.m?0:o.v)}catch{}};
A.tkc=()=>{if(!live())return;if(open)hide();bar=!bar;qk=false;if(bar)unread=0;hud();if(bar)$('#tki')?.focus({preventScroll:true});place()};
A.tkp=()=>{A.popx?.();open?hide():show()};A.tkr=()=>{qk=!qk;line()};
A.tkv=()=>{if(inV())return A.tkm();if(busy)return;if(!open&&!told){told=true;Core.toast(L('الصوت بيمرق من سيرفر Voxa وما بيتسجّل','يمر الصوت عبر خادم Voxa ولا يُسجَّل'))}enter()};let told=false;A.tkj=enter;A.tkl=leave;
A.tkm=()=>{if(!inV())return;if(st.mutedByHost||['starting','held'].includes(st.mic))return open?0:show();v.setMuted(st.mic=='live'&&!st.muted)};A.tkd=()=>{if(!inV())return;v.setDeafened(!st.deafened)};
A.tks=v=>{sel=sel==+v?null:+v;voice()};A.tkx=i=>{const o=pf(+i);pref.set(+i,{...o,m:!o.m});vol(+i);voice()};A.tkh=i=>{const x=list.find(x=>x.i==+i);if(x&&Room.H)v?.muteFor(+i,!x.h)};A.tkq=v=>{post({t:'chat',m:QK[+v]});qk=false;line()};
addEventListener('hashchange',()=>setTimeout(()=>{if(inR()){bar=false;unread=0}hud();place()},30));addEventListener('resize',place);
// كيبورد التلفون: اللوحة بتطلع فوقه
const vv=window.visualViewport;vv?.addEventListener('resize',()=>document.documentElement.style.setProperty('--kb',Math.max(0,innerHeight-vv.height-vv.offsetTop)+'px'));
return{on,hi,hear,tick,get dbg(){return{v,st,list,msgs,unread,busy,cred,spk:[...spk]}}}})();
