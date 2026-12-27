// ===== حكي السهرة: كتابة وصوت =====
// الكتابة بتمرق من المضيف متل باقي اللعبة. الصوت دغري بين التلفونات (WebRTC)، والمضيف بس بيعرّفهن ع بعض. ما منسجّل ولا منحفظ صوت.
const Talk=(()=>{
const MAXV=8,ICE=[{urls:'stun:stun.cloudflare.com:3478'}],now=()=>performance.now(),cut=(x,n)=>String(x??'').replace(/\s+/g,' ').trim().slice(0,n),sid_=()=>Math.random().toString(36).slice(2,10);
// ---------- عند المضيف ----------
const hs={code:'',l:[],id:0},SK='sham.chat';
const hist=()=>{const c=Room.H.code;if(hs.code!=c){let o=null;try{o=JSON.parse(sessionStorage.getItem(SK))}catch{}Object.assign(hs,o?.code==c?o:{code:c,l:[],id:0})}return hs};
const keep=()=>{try{sessionStorage.setItem(SK,JSON.stringify(hs))}catch{}};
const vs=()=>({t:'vs',l:Room.live().filter(p=>p.vc).map(p=>({i:p.i,s:p.vc.s,m:p.vc.m?1:0,h:p.hm?1:0}))}),all=m=>{for(const p of Room.live())if(p.on)Room.tell(p,m)};
const spoil=m=>{const H=Room.H,R=H.R;if(!R||['lobby','show','end'].includes(H.ph))return false;const w=typeof R.w=='string'?Room.norm(R.w):'';return w.length>2&&Room.norm(m).includes(w)};
const on=(p,d)=>{const H=Room.H;if(d.t=='chat'){const m=cut(d.m,200);if(!m)return true;const T=now();p.ct=(p.ct||[]).filter(t=>t>T-7000);if(p.ct.length>=6){Room.tell(p,{t:'chx',w:'slow'});return true}if(spoil(m)){Room.tell(p,{t:'chx',w:'spoil'});return true}
    p.ct.push(T);const h=hist(),x={i:p.i,n:p.n,m,k:++h.id};h.l.push(x);h.l=h.l.slice(-60);keep();all({t:'chat',x});return true}
  if(d.t=='vc'){if(d.on&&!p.vc&&Room.live().filter(q=>q.vc).length>=MAXV){Room.tell(p,{t:'chx',w:'vfull'});return true}p.vc=d.on?{s:cut(d.s,12),m:!!d.m}:null;all(vs());return true}
  if(d.t=='rtc'){const q=Room.live().find(q=>q.i===d.to);if(p.vc&&q?.vc&&q!=p&&q.on&&d.d&&typeof d.d=='object'&&JSON.stringify(d.d).length<24000)Room.tell(q,{t:'rtc',f:p.i,d:d.d});return true}
  if(d.t=='vmt'){const q=Room.live().find(q=>q.i===d.v);if(p.id==H.me&&q&&q!=p){q.hm=!q.hm;all(vs())}return true}
  return false};
const hi=p=>{Room.tell(p,{t:'chh',l:hist().l});Room.tell(p,vs())},sweep=()=>{let k=0;for(const p of Room.H.ps)if(p.vc&&(!p.on||p.gone)){p.vc=null;k=1}if(k)all(vs())};

// ---------- عند كل واحد ----------
let msgs=[],last=0,unread=0,open=false,room='',list=[],peers=new Map,me=null,busy=false,tok=0,deaf=false,pref=new Map,sel=null,ac=null,iv=0,spk=new Set;
const post=m=>Room.post(m),P=i=>Room.V?.ps.find(p=>p.i==i),pf=i=>pref.get(i)||{v:1,m:false};
const hear=d=>{
  if(d.t=='chh'){if(Array.isArray(d.l)&&d.l.length){const old=last;msgs=d.l.filter(x=>x&&typeof x=='object').map(fix);last=msgs.at(-1)?.k||0;if(old&&last>old&&!open)unread+=msgs.filter(x=>x.k>old&&x.i!=Room.V?.me).length;log();hud()}return true}
  if(d.t=='chat'){if(!d.x||typeof d.x!='object')return true;const x=fix(d.x);if(x.k<last)msgs=[];last=x.k;msgs.push(x);msgs=msgs.slice(-60);if(x.i!=Room.V?.me){if(!open){unread++;Core.toast(x.n+': '+(x.m.length>46?x.m.slice(0,45)+'…':x.m))}Core.snd('tap')}log();hud();return true}
  if(d.t=='chx'){Core.toast({slow:L('ع مهلك! خلّي غيرك يحكي.','تمهّل قليلاً.'),spoil:L('لا تحرق الجواب!','لا تكشف الإجابة!'),vfull:L('الصوت مليان، بيوسع تمنية بس.','الصوت ممتلئ (8 أشخاص).')}[d.w]||'');if(d.w=='vfull')leave();return true}
  if(d.t=='vs'){list=(Array.isArray(d.l)?d.l:[]).filter(x=>Number.isInteger(x?.i)).map(x=>({i:x.i,s:cut(x.s,12),m:!!x.m,h:!!x.h}));match();voice();hud();return true}
  if(d.t=='rtc'){got(d.f,d.d);return true}
  return false};
const fix=x=>({i:+x.i||0,n:cut(x.n,16),m:cut(x.m,200),k:+x.k||0});
// ---------- الصوت ----------
const mine=()=>list.find(x=>x.i==Room.V?.me),micOn=()=>!!me?.track&&!me.mute&&!mine()?.h,tell=()=>post({t:'vc',on:1,s:me.s,m:!me.track||me.mute});
const gate=()=>{if(me?.track)me.track.enabled=micOn();for(const[i,p]of peers){const o=pf(i);p.el.muted=deaf||o.m||!!list.find(x=>x.i==i)?.h;try{p.el.volume=o.v}catch{}}};
let wasH=false;
const match=()=>{if(!me)return;const V=Room.V,h=!!mine()?.h;if(!mine()&&!busy)tell();if(h&&!wasH)Core.toast(L('المضيف كتم صوتك','كتم المضيف صوتك'));wasH=h;
  for(const x of list)if(x.i!=V.me){const p=peers.get(x.i);if(!p||p.s!=x.s)link(x.i,x.s)}
  for(const[i,p]of peers)if(!list.some(x=>x.i==i)){if(!p.bye)p.bye=setTimeout(()=>{if(!list.some(x=>x.i==i)){drop(i);voice()}},5000)}else{clearTimeout(p.bye);p.bye=0}
  gate()};
const drop=i=>{const p=peers.get(i);if(!p)return;peers.delete(i);clearTimeout(p.bye);clearTimeout(p.re);clearTimeout(p.to);p.pc.onicecandidate=p.pc.ontrack=p.pc.onconnectionstatechange=null;try{p.src?.disconnect()}catch{}try{p.pc.close()}catch{}p.el.srcObject=null;p.el.remove();spk.delete(i)};
const ear=(st)=>{try{const src=ac.createMediaStreamSource(st),an=ac.createAnalyser();an.fftSize=512;src.connect(an);return{src,an,b:new Uint8Array(512),t:0}}catch{return null}};
const link=(i,s,n=0)=>{if(!me)return;drop(i);const pc=new RTCPeerConnection({iceServers:ICE,bundlePolicy:'max-bundle'}),el=document.createElement('audio'),p={pc,el,s,n,q:[],st:'…',first:Room.V.me<i};el.autoplay=true;el.setAttribute('playsinline','');el.hidden=true;document.body.append(el);peers.set(i,p);
  const say=d=>post({t:'rtc',to:i,d:{a:me.s,b:s,n,...d}});p.say=say;
  if(me.track)pc.addTrack(me.track,me.st);else if(p.first)pc.addTransceiver('audio',{direction:'recvonly'});
  pc.onicecandidate=e=>{if(e.candidate&&me)say({c:e.candidate.toJSON()})};
  pc.ontrack=e=>{const st=e.streams[0]||new MediaStream([e.track]);el.srcObject=st;el.play().catch(()=>{});Object.assign(p,ear(st)||{});gate()};
  // ما وصلوا ببعض: منجرّب كم مرة، وبعدها منقول بصراحة
  const bad=()=>{if(peers.get(i)!=p||p.re)return;p.st=n<3?'…':'x';voice();if(p.first&&n<3)p.re=setTimeout(()=>peers.get(i)==p&&link(i,s,n+1),1200)};
  p.to=setTimeout(()=>pc.connectionState!='connected'&&bad(),14000);
  pc.onconnectionstatechange=()=>{const c=pc.connectionState;if(c=='connected'){p.st='ok';clearTimeout(p.to);rate(pc);voice()}else if(c=='failed')bad()};
  if(p.first)(async()=>{try{await pc.setLocalDescription(await pc.createOffer());say({o:pc.localDescription.sdp})}catch{bad()}})();gate();return p};
const rate=pc=>{try{for(const s of pc.getSenders()){if(!s.track)continue;const q=s.getParameters();if(!q.encodings?.length)continue;q.encodings[0].maxBitrate=28000;s.setParameters(q).catch(()=>{})}}catch{}};
const got=async(i,d)=>{if(!me||!d||d.b!=me.s||typeof d.a!='string')return;let p=peers.get(i);
  try{if(typeof d.o=='string'){if(Room.V.me<i)return;if(!p||p.s!=d.a||p.n!=d.n||p.pc.remoteDescription)p=link(i,d.a,+d.n||0);await p.pc.setRemoteDescription({type:'offer',sdp:d.o});await flush(p);await p.pc.setLocalDescription(await p.pc.createAnswer());p.say({r:p.pc.localDescription.sdp})}
    else if(!p||p.s!=d.a||p.n!=d.n)return;
    else if(typeof d.r=='string'){await p.pc.setRemoteDescription({type:'answer',sdp:d.r});await flush(p)}
    else if(d.c){if(p.pc.remoteDescription)await p.pc.addIceCandidate(d.c);else if(p.q.length<60)p.q.push(d.c)}}catch{}};
const flush=async p=>{for(const c of p.q.splice(0))try{await p.pc.addIceCandidate(c)}catch{}};
const enter=async()=>{if(me||busy||!Room.V)return;if(!window.RTCPeerConnection)return Core.toast(L('متصفحك ما بيدعم الصوت','متصفحك لا يدعم الصوت'));if(list.length>=MAXV)return hear({t:'chx',w:'vfull'});
  busy=true;const k=++tok;voice();try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume()}catch{}
  let st=null;try{st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}})}catch{}
  if(k!=tok||!Room.V){st?.getTracks().forEach(t=>t.stop());return}
  busy=false;me={s:sid_(),st,track:st?.getAudioTracks()[0]||null,mute:false,ear:st&&ac?ear(st):null};wasH=false;
  if(me.track)me.track.onended=()=>{if(me){me.track=null;tell();voice();hud();Core.toast(L('المايك انقطع','انقطع الميكروفون'))}};else Core.toast(L('ما في إذن للمايك، فرح تسمع بس','لا إذن للميكروفون، ستسمع فقط'));
  tell();clearInterval(iv);iv=setInterval(meter,120);match();voice();hud()};
const leave=()=>{tok++;busy=false;if(!me)return voice();const m=me;me=null;clearInterval(iv);for(const i of[...peers.keys()])drop(i);m.st?.getTracks().forEach(t=>{t.onended=null;t.stop()});try{m.ear?.src.disconnect()}catch{}spk.clear();glow();if(Room.V)post({t:'vc',on:0});voice();hud()};
// مين عم يحكي هلق: حلقة صفرا حوالين شخصيته
const lvl=e=>{if(!e?.an)return false;e.an.getByteTimeDomainData(e.b);let s=0;for(const v of e.b)s+=(v-128)**2;if(Math.sqrt(s/e.b.length)>3.2)e.t=now();return now()-e.t<350};
const glow=()=>{$$('[data-p]').forEach(e=>e.classList.toggle('spk',spk.has(+e.dataset.p)));$('#bvoc')?.classList.toggle('spk',spk.has(Room.V?.me))};
const meter=()=>{if(!me||!Room.V)return;spk.clear();if(micOn()&&lvl(me.ear))spk.add(Room.V.me);for(const[i,p]of peers)if(!p.el.muted&&lvl(p))spk.add(i);glow()};
// ---------- الشاشة ----------
const B=r=>{let d='';r.split('/').forEach((l,y)=>[...l].forEach((c,x)=>{if(c=='#')d+=`M${x} ${y}h1v1h-1z`}));return `<svg class="tki" viewBox="0 0 12 12" shape-rendering="crispEdges" aria-hidden="true"><path fill="currentColor" d="${d}"/></svg>`};
const IC={chat:B('.##########./############/############/##.##.##.###/##.##.##.###/############/############/.##########./...###....../...##......./...#......../............'),mic:B('....####..../....####..../....####..../....####..../.#..####..#./.#..####..#./.#..####..#./.##......##./..########../.....##...../.....##...../...######...'),
 off:B('#...####..../##..####..../.##.####..../..######..../.#.#####..#./.#..####..#./.#...####.#./.##...##.##./..######.##./.....##..##./.....##...##/...######...#'),snd:B('.....#....../....##...#../...###....#./######.#..#./######..#.#./######..#.#./######..#.#./######..#.#./######.#..#./...###....#./....##...#../.....#......'),nsnd:B('.....#....../....##....../...###....../######.#...#/######..#.#./######...#../######...#../######..#.#./######.#...#/...###....../....##....../.....#......'),bye:B('######....../#....#....../#....#..#.../#....#..##../#....######./#...########/#...########/#....######./#....#..##../#....#..#.../#....#....../######......')};
const QK=['يلا بلا كسل!','عم تغشّ!','شو هاللعب يا معلّم!','لحظة، عم صبّ شاي','صحتين وعافية','وحياة شواربي مو أنا','خسرت بس بكرامة','مين جاب هالزلمة؟'];
const live=()=>!!Room.V&&Room.full();
const hud=()=>{const v=$('#bvoc'),c=$('#bchat');if(!v)return;const l=live();v.hidden=c.hidden=!l;if(!l)return;document.body.classList.add('talk');const o=!!me;
  c.innerHTML=IC.chat+(unread?`<b>${unread>9?'9+':unread}</b>`:'');c.setAttribute('aria-label',L('الحكي','المحادثة')+(unread?` (${unread})`:''));v.innerHTML=(o&&!micOn()?IC.off:IC.mic)+(!o&&list.length?`<b>${list.length}</b>`:'');v.classList.toggle('on',o&&micOn());v.classList.toggle('no',o&&!micOn());v.setAttribute('aria-label',o?(micOn()?L('اكتم المايك','كتم الميكروفون'):L('افتح المايك','فتح الميكروفون')):L('الحكي بالصوت','المحادثة الصوتية'))};
const pic=p=>p?.lk?`<img src="${Look.src(p.lk,0)}" alt="">`:'';
const voice=()=>{const e=$('#tkp .tkv');if(!e||!Room.V)return;const V=Room.V,A_=document.activeElement;if(A_?.type=='range'&&e.contains(A_)&&sel!=null&&list.some(x=>x.i==sel))return;
  const lg=$('#tkp .tkl'),low=lg&&lg.scrollHeight-lg.scrollTop-lg.clientHeight<70;
  const who=list.map(x=>{const p=P(x.i);if(!p)return'';const q=peers.get(x.i),o=pf(x.i),mu=x.m||x.h||o.m;return `<button data-a="tks" data-v="${x.i}" data-p="${x.i}" class="${sel==x.i?'sel':''} ${mu?'mu':''}" ${x.i==V.me?'disabled':''} aria-label="${esc(p.n)}">${pic(p)}<span>${esc(p.n)}</span>${mu?IC.off:me&&q&&q.st!='ok'?`<i>${q.st=='x'?'!':'…'}</i>`:''}</button>`}).join('');
  const s=me&&sel!=null&&sel!=V.me&&list.find(x=>x.i==sel),o=s&&pf(sel),bad=me&&[...peers].filter(([,p])=>p.st=='x').map(([i])=>P(i)?.n).filter(Boolean);
  e.innerHTML=`${me?`<div class="tkc"><button data-a="tkm" class="${micOn()?'on':'no'}" ${me.track&&!mine()?.h?'':'disabled'}>${micOn()?IC.mic:IC.off}<span>${!me.track?L('عم تسمع بس','تسمع فقط'):mine()?.h?L('المضيف كاتمك','كتمك المضيف'):me.mute?L('المايك مسكّر','الميكروفون مغلق'):L('المايك شغّال','الميكروفون يعمل')}</span></button><button data-a="tkd" class="${deaf?'no':''}" aria-pressed="${deaf}">${deaf?IC.nsnd:IC.snd}<span>${deaf?L('ما عم تسمع','الصوت مغلق'):L('عم تسمع','الصوت يعمل')}</span></button><button data-a="tkl" aria-label="${L('طلاع من الصوت','مغادرة الصوت')}">${IC.bye}</button></div>`:`<button class="pri tkj" data-a="tkj" ${busy?'disabled':''}>${IC.mic} ${busy?L('عم نطلب المايك…','جارٍ طلب الميكروفون…'):list.length?`${L('فوت احكي معهن','انضم إلى الصوت')} (${list.length})`:L('افتحوا الصوت','ابدأ المحادثة الصوتية')}</button><p>${L('الصوت دغري بين أجهزتكن، وما بينحفظ. إذا قاعدين جنب بعض حطّوا سمّاعات.','الصوت مباشر بين أجهزتكم ولا يُحفظ. استخدموا سماعات إن كنتم متجاورين.')}</p>`}
${who?`<div class="tkw">${who}</div>`:''}${s?`<div class="tko"><label>${L('صوته عندي','مستوى صوته')}<input type="range" min="0" max="100" value="${Math.round(o.v*100)}" data-vol="${sel}"></label><button data-a="tkx" data-v="${sel}" aria-pressed="${o.m}">${o.m?L('رجّع صوته عندي','إلغاء الكتم'):L('اكتمه عندي','كتم عندي')}</button>${V.host?`<button data-a="tkh" data-v="${sel}" aria-pressed="${s.h}">${s.h?L('رجّع صوته للكل','إلغاء الكتم للجميع'):L('اكتمه للكل','كتم للجميع')}</button>`:''}</div>`:''}${bad?.length?`<p class="bad" role="status">${L('ما زبط الصوت مع','تعذّر الصوت مع')} ${bad.map(esc).join(L(' و',' و'))}. ${L('شبكتو أو شبكتك مانعته، جرّبوا واي فاي تاني.','قد تمنعه إحدى الشبكتين، جرّبوا شبكة أخرى.')}</p>`:''}`;if(low)lg.scrollTop=1e6;glow()};
const log=()=>{const e=$('#tkp .tkl');if(!e)return;const V=Room.V,end=e.scrollHeight-e.scrollTop-e.clientHeight<70||!e.dataset.o;e.dataset.o=1;
  e.innerHTML=msgs.length?msgs.map((x,k)=>{const p=P(x.i),same=msgs[k-1]?.i==x.i;return `<div class="tkb ${x.i==V?.me?'me':''} ${same?'sm':''}">${same?'<i></i>':`<i>${pic(p)}</i>`}<p>${same?'':`<b style="--c:${Room.COL[x.i%Room.COL.length]}">${esc(x.n)}</b>`}<span dir="auto">${esc(x.m)}</span></p></div>`}).join(''):`<p class="tke">${L('لسا ما حدا حكى. قول شي!','لا رسائل بعد.')}</p>`;if(end)e.scrollTop=1e6};
const show=()=>{if(!live())return;open=true;unread=0;let e=$('#tkp');if(!e){e=document.createElement('section');e.id='tkp';e.setAttribute('role','dialog');document.body.append(e);
    // كبسات الكتابة ما لازم توصل للعبة اللي ورا
    e.addEventListener('keydown',x=>{x.stopPropagation();if(x.key=='Escape')hide()});e.addEventListener('keyup',x=>x.stopPropagation());
    e.addEventListener('submit',x=>{x.preventDefault();x.stopPropagation();const i=$('#tkx'),m=cut(i.value,200);if(!m)return;post({t:'chat',m});i.value='';i.focus()});
    e.addEventListener('input',x=>{const i=x.target.dataset.vol;if(i==null)return;x.stopPropagation();pref.set(+i,{...pf(+i),v:x.target.value/100});gate()});e.addEventListener('change',x=>{if(x.target.dataset.vol!=null)x.target.blur()})}
  e.setAttribute('aria-label',L('حكي السهرة','محادثة السهرة'));e.innerHTML=`<div class="tkh"><b>${L('حكي السهرة','محادثة السهرة')}</b><button data-a="tkc" aria-label="${L('سكّر','إغلاق')}">×</button></div><div class="tkv"></div><div class="tkl" role="log"></div><div class="tkq">${QK.map((q,i)=>`<button data-a="tkq" data-v="${i}">${q}</button>`).join('')}</div><form autocomplete="off"><input id="tkx" maxlength="200" enterkeyhint="send" placeholder="${L('اكتب شي…','اكتب رسالة…')}" aria-label="${L('رسالتك','رسالتك')}"><button class="pri">${L('ابعت','إرسال')}</button></form>`;
  document.body.classList.add('tkon');voice();log();hud();if(matchMedia('(hover:hover) and (pointer:fine)').matches)$('#tkx').focus({preventScroll:true})};
const hide=()=>{open=false;sel=null;$('#tkp')?.remove();document.body.classList.remove('tkon');hud()};
// بتناديها السهرة كل ما تغيّر شي
const tick=()=>{const V=Room.V;if(!V){if(room||me){room='';leave();msgs=[];list=[];last=unread=0;pref.clear();deaf=false}if(open)hide();hud();return document.body.classList.remove('talk')}if(room&&room!=V.code){leave();msgs=[];list=[];last=unread=0;pref.clear()}room=V.code;if(open&&!live())hide();hud();if(open)voice()};
A.tkc=()=>open?hide():show();A.tkv=()=>me?A.tkm():open?enter():show();A.tkj=enter;A.tkl=leave;
A.tkm=()=>{if(!me)return;if(!me.track||mine()?.h)return open?0:show();me.mute=!me.mute;gate();tell();voice();hud()};A.tkd=()=>{deaf=!deaf;gate();voice()};
A.tks=v=>{sel=sel==+v?null:+v;voice()};A.tkx=v=>{const o=pf(+v);pref.set(+v,{...o,m:!o.m});gate();voice()};A.tkh=v=>post({t:'vmt',v:+v});A.tkq=v=>post({t:'chat',m:QK[+v]});
// كيبورد التلفون: اللوحة بتطلع فوقه
const vv=window.visualViewport;vv?.addEventListener('resize',()=>document.documentElement.style.setProperty('--kb',Math.max(0,innerHeight-vv.height-vv.offsetTop)+'px'));
addEventListener('pagehide',()=>{if(me)me.st?.getTracks().forEach(t=>t.stop())});
return{on,hi,sweep,hear,tick,get dbg(){return{me,list,msgs,unread,spk:[...spk],peers:[...peers].map(([i,p])=>[i,p.pc.connectionState,p.st,p.el.muted,p.el.volume,p.el.srcObject?.getAudioTracks().length||0])}}}})();
