// ---------- سهرة أونلاين بكود: كل واحد من تلفونه، والمضيف هو الحكم ----------
// المضيف بيحسب كل شي، وبيبعت لكل لاعب شاشته هو بس. يعني كلمة السر ما بتوصل لتلفون مو لازم يشوفها.
const Room=(()=>{
const PRE='sham-party-',MAX=12,now=()=>performance.now();
const COL=['#c81e34','#2858c8','#1c7c3c','#8038a8','#b84c08','#88481c','#0c7c88','#c03080','#58606c','#6a7a10','#4038a0','#a05060'];
const inArtifact=/claude/.test(location.hostname)||!!window.claude?.use;
const ses={get(){try{return JSON.parse(sessionStorage.getItem('sham.room'))}catch{return null}},set(v){try{v?sessionStorage.setItem('sham.room',JSON.stringify(v)):sessionStorage.removeItem('sham.room')}catch{}}};
const tx=x=>esc(Array.isArray(x)?L(x[0],x[1]):x??'');
const str=(x,n)=>String(x??'').replace(/\s+/g,' ').trim().slice(0,n);
const norm=s=>str(s,60).replace(/[\u064b-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي').split(/[^\u0621-\u064aa-z0-9]+/i).map(w=>w.length>4?w.replace(/^ال/,''):w).join('');
const near=(a,b)=>{if(Math.abs(a.length-b.length)>1||b.length<4)return false;let i=0;while(i<a.length&&a[i]==b[i])i++;let j=0;while(j<Math.min(a.length,b.length)-i&&a[a.length-1-j]==b[b.length-1-j])j++;return Math.max(a.length,b.length)-i-j<=1};

// ===== الألعاب =====
const some=(pool,not,n=3)=>{const o=[],s=new Set([not]);for(const x of shuffle(pool))if(!s.has(x)){s.add(x);o.push(x);if(o.length==n)break}return o};
const mc=(q,right,wrong)=>{const o=shuffle([right,...wrong]);return{...q,o,a:o.indexOf(right)}};
const QZ={
quick(){const c=pick(CATS),q=Core.deal('rq'+c.id,c.q.filter(q=>q.l<3));return mc({top:c.n,big:[q.s,q.f??q.s]},q.o[0],q.o.slice(1))},
emoji(){const c=Core.deal('emoji',EMOJI),same=EMOJI.filter(x=>x[2]==c[2]).map(x=>x[1]);return mc({top:c[2],big:c[0],emo:1},c[1],some(same.length>3?same:EMOJI.map(x=>x[1]),c[1]))},
prov(){const c=Core.deal('prov',PROVERBS);return mc({top:['شو التكملة؟','ما التكملة؟'],big:c[0]+' …',n:c[2]},c[1],some(PROVERBS.map(x=>x[1]),c[1]))},
tf(){const c=Core.deal('tf',TF);return{top:['صح ولا كذب؟','صح أم خطأ؟'],big:c[0],n:c[2],o:[['صح','صحيح'],['كذب','خطأ']],a:c[1]=='1'?0:1}},
whom(){const c=Core.deal('who',WHOAMI);return mc({top:['مين أنا؟','من أنا؟'],big:c[2],h:[c[3],c[4]]},c[0],some(WHOAMI.filter(x=>x[1]==c[1]).map(x=>x[0]),c[0]))},
wsaid(){const c=Core.deal('said',WHOSAID);return mc({top:['مين هالشخصية؟','من هذه الشخصية؟'],big:c[0],n:c[2]},c[1],some(WHOSAID.map(x=>x[1]),c[1]))},
city(){const c=Core.deal('city',CITIES);return mc({top:['أي مدينة أنا؟','أي مدينة أنا؟'],big:c[1],h:[c[2],c[3]]},c[0],some(CITIES.map(x=>x[0]),c[0]))}};
QZ.mix=()=>QZ[pick(['quick','quick','emoji','prov','tf','whom','wsaid','city'])]();
// [الأيقونة، أقل عدد، الاسم، الشرح]
const GM={
mix:['bset',2,['خبيصة','تشكيلة'],['عشر أسئلة من كل شي، والأسرع بياخد أكتر','عشرة أسئلة منوعة، والأسرع يربح أكثر']],
quick:['quick',2,['ع السريع','الجولة السريعة'],['تاريخ وأكل ومسلسلات وجغرافيا','أسئلة من كل الفئات']],
salfe:['salfe',3,['برّا السالفة','خارج الموضوع'],['كل واحد بتوصله الكلمة ع تلفونه، إلا واحد','تصل الكلمة إلى الجميع إلا واحداً']],
draw:['draw',2,['ارسمها','ارسمها'],['واحد بيرسم والباقي بيكتبوا شو هي','يرسم أحدكم والبقية يكتبون التخمين']],
mpin:['mpin',2,['حطّ الدبوس','ضع الدبوس'],['وين هالمكان؟ والأقرب بيربح','أين هذا المكان؟ والأقرب يربح']],
most:['most',3,['مين أكتر واحد؟','من الأكثر؟'],['صوّتوا ع بعض بالسر','تصويت سري على بعضكم']],
rather:['rather',2,['لو خيّروك','لو خيّروك'],['مين متلك ومين ضدك؟','من يوافقك الرأي؟']],
emoji:['emoji',2,['شو هاد الإيموجي؟','ما هذه الرموز؟'],['أكلات ومسلسلات بالصور','أكلات ومسلسلات على شكل رموز']],
prov:['prov',2,['كمّل المثل','أكمل المثل'],['نحنا منبلّش وإنتو بتكفّوا','نبدأ المثل وأنتم تكملونه']],
tf:['tf',2,['صح ولا كذب؟','صح أم خطأ؟'],['حكي قهوة، صدّقوه أو لأ','معلومات، منها الصحيح ومنها الخاطئ']],
whom:['whom',2,['مين أنا؟','من أنا؟'],['شخصيات سورية وعالمية','شخصيات سورية وعالمية']],
wsaid:['wsaid',2,['مين هالشخصية؟','من هذه الشخصية؟'],['من المسلسلات السورية','من المسلسلات السورية']],
city:['city',2,['أي مدينة أنا؟','أي مدينة أنا؟'],['تلات تلميحات ومدينة وحدة','ثلاثة تلميحات ومدينة واحدة']]};

// ===== جهة المضيف =====
let H=null,ht=0;
const live=()=>H.ps.filter(p=>!p.gone),here=()=>live().filter(p=>p.on),byI=i=>live().find(p=>p.i==i);
const keep=()=>H&&ses.set({r:'host',code:H.code,ps:H.ps.map(({id,i,n,s,gone})=>({id,i,n,s,gone}))});
const phase=(ph,sec,done)=>{clearTimeout(ht);H.ph=ph;H.k++;H.end=now()+sec*1000;H.sec=sec;H.done=done;if(sec)ht=setTimeout(done,sec*1000);sync()};
const left=()=>Math.max(0,H.end-now());
const give=(p,n)=>{if(!p||!n)return;p.s+=n;p.r+=n;H.R.got[p.id]=(H.R.got[p.id]||0)+n};
const begin=(g,opt)=>{if(!GM[g]||here().length<GM[g][1])return;H.g=g;H.opt=opt;H.i=-1;live().forEach(p=>p.r=0);H.order=shuffle(here().map(p=>p.id));
  H.N=g=='salfe'?1:g=='draw'?Math.min(12,H.order.length<4?H.order.length*2:H.order.length):g=='mpin'?6:g=='most'||g=='rather'?8:10;turn()};
const finish=()=>{H.R={a:{},got:{}};keep();phase('end',0)};
const lobby=()=>{H.g=null;H.R=null;phase('lobby',0)};
const turn=()=>{if(++H.i>=H.N)return finish();const R=H.R={a:{},got:{}},g=H.g;
  if(QZ[g]){R.q=QZ[g]();return phase('ask',g=='tf'?15:22,reveal)}
  if(g=='mpin'){const c=Core.deal('plc',PLACES);R.q={n:c.n,t:c.t,p:Geo.xy(c.lat,c.lon).map(Math.round)};return phase('ask',30,reveal)}
  if(g=='rather'){R.q=Core.deal('rather',RATHER);return phase('ask',25,reveal)}
  if(g=='most'){R.q=Core.deal('most',MOST);R.pl=here().map(p=>p.id);return phase('ask',30,reveal)}
  if(g=='draw'){// اللي طلع من السهرة منمرّق دوره
    let id;for(let t=0;t<H.order.length;t++){id=H.order[(H.i+t)%H.order.length];if(here().some(p=>p.id==id))break}
    R.by=id;R.st=[];R.log=[];const all=[...DECKS.food.w,...DECKS.animal.w,...DECKS.place.w,...SALFE.thing.w];R.w3=[0,0,0].map(()=>Core.deal('draw',all));return phase('pick',15,()=>drawGo(R.w3[0]))}
  if(g=='salfe'){const ws=(SALFE[H.opt]||SALFE.food).w;R.w=Core.deal('salfe'+H.opt,ws);R.pl=shuffle(here().map(p=>p.id));R.out=pick(R.pl);R.six=shuffle([R.w,...some(ws,R.w,5)]);R.cl=[];return phase('clue',60,clues)}};
const drawGo=w=>{const R=H.R;R.w=w;phase('draw',80,reveal);const k=H.k;setTimeout(()=>{if(H&&H.R==R&&H.k==k&&H.ph=='draw'){R.hint=1;sync()}},40000)};
const clues=()=>{const R=H.R;R.cl.push(Object.fromEntries(R.pl.map(id=>[id,R.a[id]?.v||''])));R.a={};R.cl.length<2?phase('clue',60,clues):phase('vote',45,judge)};
const judge=()=>{const R=H.R,c={};R.votes=R.a;for(const id in R.a){const t=byI(R.a[id].v);if(t)c[t.id]=(c[t.id]||0)+1}
  const m=Math.max(0,...Object.values(c)),top=Object.keys(c).filter(k=>c[k]==m);R.hit=top.length==1&&top[0]==R.out;
  R.pl.forEach(id=>{const p=H.ps.find(p=>p.id==id);if(id==R.out){if(!R.hit)give(p,500)}else{if(R.hit)give(p,200);if(R.a[id]&&byI(R.a[id].v)?.id==R.out)give(p,200)}});R.a={};phase('guess',25,reveal)};
const reveal=()=>{const R=H.R,g=H.g;
  if(QZ[g])for(const p of live()){const a=R.a[p.id];if(a&&a.v==R.q.a)give(p,500+Math.round(a.l/H.sec/20)*10)}
  if(g=='mpin')for(const p of live()){const a=R.a[p.id];if(!a)continue;a.km=Math.round(Geo.km(a.v[0]-R.q.p[0],a.v[1]-R.q.p[1]));give(p,a.km<15?1000:Math.max(0,Math.round((1000-a.km*5)/10)*10))}
  if(g=='rather'){const c=[0,1].map(k=>Object.values(R.a).filter(a=>a.v==k).length),m=Math.max(...c);for(const p of live()){const a=R.a[p.id];if(a&&c[a.v]==m)give(p,100)}}
  if(g=='most'){const c={};Object.values(R.a).forEach(a=>c[a.v]=(c[a.v]||0)+1);const m=Math.max(0,...Object.values(c));for(const p of live()){const a=R.a[p.id];if(a&&c[a.v]==m)give(p,100)}}
  if(g=='salfe'){const a=R.a[R.out];R.right=!!a&&R.six[a.v]==R.w;if(R.right)give(H.ps.find(p=>p.id==R.out),300)}
  keep();phase('show',g=='salfe'?0:g=='tf'?8:9,g=='salfe'?undefined:turn)};
// مين لازم يجاوب بهالمرحلة؟
const must=()=>{const R=H.R,P=here();if(H.g=='draw')return P.filter(p=>p.id!=R.by);if(H.g=='salfe')return P.filter(p=>H.ph=='guess'?p.id==R.out:R.pl.includes(p.id));if(H.g=='most')return P.filter(p=>R.pl.includes(p.id));return P};
const OPEN=['ask','clue','vote','guess','draw'];
const settle=()=>{if(!H.R||!OPEN.includes(H.ph))return false;const m=must();if(H.ph=='draw'&&!here().some(p=>p.id==H.R.by)&&!H.ps.some(p=>p.id==H.R.by&&!p.gone)){clearTimeout(ht);H.done();return true}if(!m.length||!m.every(p=>H.R.a[p.id]?.f))return false;clearTimeout(ht);H.done();return true};
// كل شي بيبعته لاعب بيمرق من هون، وما منصدّق شي بلا فحص
const got=(p,d)=>{if(!H||p.gone)return;const R=H.R;
  if(d.t=='go'&&p.id==H.me)return H.ph=='lobby'||H.ph=='end'?begin(d.g,d.o):0;
  if(d.t=='nx'&&p.id==H.me){if(d.k!=H.k)return;if(H.ph=='show')return turn();if(H.done&&H.ph!='end'&&H.ph!='lobby'){clearTimeout(ht);return H.done()}return}
  if(d.t=='lob'&&p.id==H.me)return lobby();
  if(d.t=='zero'&&p.id==H.me){H.ps.forEach(p=>p.s=0);keep();return sync()}
  if(d.t=='kick'&&p.id==H.me){const q=byI(d.i);if(!q||q.id==H.me)return;tell(q,{t:'kick'});q.gone=true;q.on=false;q.ban=true;keep();return settle()||sync()}
  if(!R||d.k!==H.k)return;
  if(d.t=='w3'&&H.ph=='pick'&&p.id==R.by&&R.w3[d.v]!=null)return clearTimeout(ht),drawGo(R.w3[d.v]);
  if(d.t=='dr'&&H.ph=='draw'&&p.id==R.by&&Array.isArray(d.s)){const s=d.s.slice(0,200).filter(q=>Array.isArray(q)&&(q[0]===-1||q.length==5&&q.every(Number.isFinite))).map(q=>q[0]===-1?[-1]:q.map(n=>Math.max(-20,Math.min(200,Math.round(n)))));
    for(const q of s)q[0]===-1&&q.length==1?R.st=[]:R.st.length<6000&&R.st.push(q);live().forEach(o=>o.id!=p.id&&tell(o,{t:'dr',k:H.k,s}));return}
  if(d.t!='a'||!OPEN.includes(H.ph)||!must().some(q=>q.id==p.id)||R.a[p.id]?.f)return;
  const l=left(),n=Number(d.v);
  if(H.ph=='draw'){const v=str(d.v,30);if(!v)return;if(norm(v)==norm(R.w)){const pts=300+Math.round(l/H.sec/20)*10;R.a[p.id]={f:1};give(p,pts);give(H.ps.find(q=>q.id==R.by),150);R.log.push({i:p.i,ok:1})}
    else{R.log.push({i:p.i,v});if(near(norm(v),norm(R.w)))tell(p,{t:'near'})}R.log=R.log.slice(-30);return settle()||sync()}
  let v;if(H.ph=='clue'){v=str(d.v,24);if(!v||p.id!=R.out&&norm(v).includes(norm(R.w)))return}
  else if(H.g=='mpin'){if(!Array.isArray(d.v)||d.v.length!=2||!d.v.every(Number.isFinite))return;v=d.v.map(Math.round)}
  else if(H.ph=='vote'||H.g=='most'){const q=byI(n);if(!q||!R.pl.includes(q.id)||H.ph=='vote'&&q.id==p.id)return;v=n}
  else{const m=H.ph=='guess'?R.six.length:H.g=='rather'?2:R.q.o.length;if(!(Number.isInteger(n)&&n>=0&&n<m))return;v=n}
  R.a[p.id]={v,l,f:H.g=='mpin'?!!d.f:1};if(H.g=='mpin'&&!d.f)return;
  settle()||sync()};
// شو بيشوف كل لاعب
const viewFor=p=>{const R=H.R,ph=H.ph,g=H.g,ix=id=>H.ps.find(q=>q.id==id)?.i,A_=()=>Object.fromEntries(Object.entries(R.a).map(([id,a])=>[ix(id),a.v]));
  const v={t:'v',code:H.code,k:H.k,ph,g,i:H.i,N:H.N,me:p.i,host:p.id==H.me,sec:H.sec,left:H.sec?left():0,ps:live().map(q=>({i:q.i,n:q.n,s:q.s,r:q.r||0,on:q.on,h:q.id==H.me,d:!!R?.a[q.id]?.f}))};
  if(!R||ph=='end'||ph=='lobby')return v;const d=v.d={mine:R.a[p.id]?.v,got:R.got[p.id]||0},show=ph=='show';
  if(QZ[g]){const{a,n,...q}=R.q;Object.assign(d,q);if(show){d.a=a;d.n=n;d.all=A_()}}
  else if(g=='mpin'){d.n=R.q.n;if(show){d.t=R.q.t;d.p=R.q.p;d.all=A_();d.km=Object.fromEntries(Object.entries(R.a).map(([id,a])=>[ix(id),a.km]))}}
  else if(g=='rather'){d.o=R.q;if(show)d.all=A_()}
  else if(g=='most'){d.q=R.q;d.pl=R.pl.map(ix);d.in=R.pl.includes(p.id);if(show){const c={};Object.values(R.a).forEach(a=>c[a.v]=(c[a.v]||0)+1);d.c=c}}
  else if(g=='draw'){d.by=ix(R.by);const mine=p.id==R.by;if(ph=='pick'){if(mine)d.w3=R.w3}else{d.log=R.log;d.w=mine||show||R.a[p.id]?.f?R.w:null;d.len=R.w.split(' ').map(w=>w.length);if(R.hint)d.h=R.w[0]}}
  else if(g=='salfe'){d.in=R.pl.includes(p.id);d.pl=R.pl.map(ix);d.top=H.opt;d.cl=R.cl.map(c=>Object.fromEntries(Object.entries(c).map(([id,w])=>[ix(id),w])));
    if(ph=='guess'||show){d.out=ix(R.out);d.hit=R.hit;d.votes=Object.fromEntries(Object.entries(R.votes).map(([id,a])=>[ix(id),a.v]))}
    if(show){d.w=R.w;d.right=R.right}else if(p.id==R.out){d.imp=1;if(ph=='guess')d.six=R.six}else if(d.in)d.w=R.w}
  return v};
const tell=(p,m)=>{if(p.id==H.me)return hear(m);const c=p.c;if(!c)return;try{c.open?c.send(m):c.once('open',()=>c.send(m))}catch{}};
const sync=()=>{for(const p of live())if(p.on||p.id==H.me)tell(p,viewFor(p))};

// ===== الاتصال =====
let peer=null,conn=null,role='',V=null,ui={},err='',end=0,tk=0,beat=0,tries=0,rt=0,seen=0,myId='',code='',want='',name_=store.get('tname',''),lock=null,busy=false,topic='food',cfg=false;
const E={'peer-unavailable':['ما في سهرة بهالكود. تأكدوا منه، أو المضيف سكّرها.','لا توجد سهرة بهذا الرمز.'],network:['النت مقطوع أو السيرفر ما عم يرد','تعذّر الاتصال بالخادم'],moved:['السهرة انفتحت بتبويب تاني','فُتحت السهرة في تبويب آخر'],full:['السهرة مليانة','السهرة ممتلئة'],kick:['المضيف طالعك من السهرة','أخرجك المضيف من السهرة'],bye:['المضيف سكّر السهرة','أغلق المضيف السهرة'],old:['ما زبط الاتصال، جرّب كمان مرة','فشل الاتصال، حاول مجدداً']};
const cut=()=>{clearTimeout(rt);clearInterval(beat);const p=peer;peer=conn=null;try{p?.destroy()}catch{}};
const awake=async()=>{try{if(role&&document.visibilityState=='visible'&&!lock)(lock=await navigator.wakeLock.request('screen')).addEventListener('release',()=>lock=null)}catch{}};
const out=(e='')=>{clearTimeout(ht);clearInterval(tk);if(H)live().forEach(p=>p.id!=H.me&&tell(p,{t:'bye'}));else if(conn?.open)try{conn.send({t:'bye'})}catch{}
  const p=peer;peer=conn=null;clearTimeout(rt);clearInterval(beat);setTimeout(()=>{try{p?.destroy()}catch{}},400);H=V=null;role='';busy=false;cfg=false;ses.set(null);err=e;lock?.release?.().catch(()=>{});lock=null;badge();if(Core.open=='room')door()};
const uid=()=>[...crypto.getRandomValues(new Uint8Array(12))].map(x=>x.toString(36)).join('');
const uniq=(n,id)=>{n=str(n,14)||L('ضيف','ضيف');let m=n,i=2;while(H.ps.some(p=>!p.gone&&p.id!=id&&p.n==m))m=n.slice(0,11)+' '+i++;return m};
function host(old){busy=true;err='';again();cut();
  code=old?.code||String(10000+crypto.getRandomValues(new Uint32Array(1))[0]%90000);myId=old?old.ps[0].id:uid();const me=peer=Net.host(PRE+code);let ok=false;
  me.on('open',()=>{if(peer!=me||ok)return;ok=true;busy=false;tries=0;role='host';H={code,me:myId,ps:[],k:Math.floor(Math.random()*1e6),ph:'lobby',end:0,sec:0};
    H.ps=old?old.ps.map((p,i)=>({...p,r:0,on:i==0})):[{id:myId,i:0,n:str(name_,14)||L('صاحب البيت','المضيف'),s:0,r:0,on:true}];keep();awake();
    beat=setInterval(()=>{for(const p of live()){if(p.id==H.me)continue;if(p.on&&now()-p.seen>16000){p.on=false;settle()||sync()}else if(p.on)tell(p,{t:'hb'})}},4000);sync()});
  me.on('error',e=>{if(peer!=me)return;if(ok)return out(L2(E.moved));if(e.type=='unavailable-id'){if(old&&tries++<8)return rt=setTimeout(()=>host(old),2500);tries=0;return host(old&&{...old,code:null})}if(!ok){busy=false;err=L2(E[e.type]||E.old);cut();if(!old)ses.set(null);again()}});
  me.on('connection',c=>{let p=null;c.on('data',d=>{if(!H||!d||typeof d!='object')return;
      if(d.t=='hi'){const id=str(d.id,60);if(id.length<8||id==H.me)return;p=H.ps.find(q=>q.id==id);if(p?.ban)return c.send({t:'kick'}),setTimeout(()=>c.close(),400);
        if(!p||p.gone){if(live().length>=MAX){c.send({t:'full'});return setTimeout(()=>c.close(),400)}if(!p)H.ps.push(p={id,i:H.ps.length,s:0,r:0});p.gone=false}
        const o=p.c;p.c=c;p.on=true;p.seen=now();p.n=uniq(d.n,id);if(o&&o!=c)try{o.close()}catch{}
        keep();sync();if(H.ph=='draw'||H.g=='draw'&&H.ph=='show')tell(p,{t:'dh',k:H.k,s:H.R.st});return}
      if(!p||p.c!=c)return;p.seen=now();if(!p.on){p.on=true;sync()}
      if(d.t=='bye'){p.gone=true;p.on=false;p.c=null;keep();return settle()||sync()}
      if(d.t!='hb')got(p,d)});
    c.on('close',()=>{if(H&&p&&p.c==c&&!p.gone){p.on=false;settle()||sync()}})})}
function join(c,back){if(!back){busy=true;err='';tries=0;again()}cut();code=c;const s=ses.get();myId=s?.r=='join'&&s.code==c?s.id:uid();ses.set({r:'join',code:c,id:myId});
  const me=peer=conn=Net.join(PRE+c),lost=type=>{if(peer!=me)return;cut();
    if(type=='away'&&tries++<200){err=L('المضيف طالع من الصفحة، عم نستناه يرجع…','المضيف خارج الصفحة، بانتظار عودته…');busy=!V;again();rt=setTimeout(()=>join(c,true),3000);return}
    if((V||back)&&type!='peer-unavailable'&&type!='full'&&tries++<25){role='join';err=L('انقطع الخط، عم نرجّعه…','انقطع الاتصال، جارٍ إعادته…');again();rt=setTimeout(()=>join(c,true),tries<3?800:3000);return}
    V=null;role='';busy=false;ses.set(null);err=L2(E[type]||E.old);badge();if(Core.open=='room')door()};
  me.on('error',e=>lost(e.type));
  const k=me;k.on('open',()=>{if(peer!=me)return;err='';seen=now();k.send({t:'hi',id:myId,n:name_});clearInterval(beat);beat=setInterval(()=>{if(peer!=me)return;if(now()-seen>16000)return lost();try{k.send({t:'hb'})}catch{}},4000)});
    k.on('data',d=>{if(peer!=me||!d||typeof d!='object')return;seen=now();if(E[d.t]&&d.t!='network'){conn=null;return out(L2(E[d.t]))}hear(d)});
    k.on('close',()=>lost())}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState!='visible')return;awake();if(role=='join'&&now()-seen>16000&&peer&&V){tries=0;clearTimeout(rt);join(code,true)}});
const send=d=>{if(!V)return;const m={...d,k:V.k};if(H)got(H.ps[0],m);else if(conn?.open)conn.send(m);else Core.toast(L('الخط مقطوع، لحظة…','الاتصال مقطوع، لحظة…'))};

// ===== شو بيوصل للشاشة =====
// كلام جاي من تلفون تاني: منشيل منه كل شي ممكن يصير HTML
const clean=x=>typeof x=='string'?x.replace(/[<>"&`]/g,'').slice(0,400):Array.isArray(x)?x.slice(0,60).map(clean):x&&typeof x=='object'?Object.fromEntries(Object.entries(x).slice(0,80).map(([k,v])=>[k.replace(/\W/g,''),clean(v)])):x;
function hear(d){
  if(d.t=='near')return Core.toast(L('قرّبت كتير! حرف واحد بس','اقتربت جداً! حرف واحد فقط'));
  if(d.t=='dh'||d.t=='dr'){if(d.k!=V?.k&&!(d.t=='dh'))return;if(!Array.isArray(d.s))return;if(d.t=='dh')ui.st=[];for(const q of d.s){if(!Array.isArray(q))continue;q.length==1?ui.st=[]:ui.st.push(q)}return paint(d.t=='dr'&&!d.s.some(q=>q.length==1)?d.s:null)}
  if(d.t!='v'||!Array.isArray(d.ps))return;
  d=clean(d);const was=V,fresh=!V||V.k!=d.k;V=d;err='';busy=false;role=role||'join';end=now()+(+d.left||0);tries=0;
  if(fresh){const st=d.g=='draw'&&d.ph=='show'&&was?.ph=='draw'?ui.st:[];ui={st,col:0,sel:d.d?.mine};cfg=false;clearInterval(tk);if(d.left){let last=99;tk=setInterval(()=>{const l=Math.max(0,Math.ceil((end-now())/1000));if(Core.open=='room')$$('#view .tm').forEach(e=>{e.textContent=l;e.classList.toggle('low',l<=5)});if(l!=last&&l<=5&&l&&V.ph!='show'&&Core.open=='room')Core.snd('tick');last=l},200)}
    if(was&&d.ph=='show')Core.snd(d.d?.got?'ok':'no');if(was&&d.ph=='end')Core.snd('win');
    if(was&&was.ph=='lobby'&&d.g&&Core.open!='room')Core.toast(L('بلّشت اللعبة! ارجع ع السهرة','بدأت اللعبة! عد إلى السهرة'));awake()}
  badge();if(Core.open=='room')fresh?screen():again()}
const badge=()=>{document.body.classList.toggle('inroom',!!V);$$('[data-a=go][data-v=room]').forEach(b=>{const t=$('.rl',b)||b;t.textContent=label()})};
const label=()=>V?L('ارجع ع السهرة','العودة إلى السهرة'):L('سهرة أونلاين','سهرة عبر الإنترنت');

// ===== الشاشات =====
const P=i=>V.ps.find(p=>p.i==i)||{i,n:'؟',s:0},chip=(p,x='')=>`<i class="rp ${p.on===false?'zz':''}" style="--c:${COL[p.i%COL.length]}">${esc(p.n)}${x}</i>`;
const again=()=>{if(Core.open!='room')return;const v=$('#view'),c=$('#rdc');
  if(c&&V&&V.ph=='draw'&&c.dataset.k==V.k){$('#rside').innerHTML=side();$('#rtop').innerHTML=dtop();return note()}  // ما منلمس اللوح والإيد عليه
  if($('#rci')&&V?.ph=='clue'&&ui.sel==null)return note();   // عم يكتب
  const f=document.activeElement,id=v.contains(f)?f.id:'',val=id&&f.value,y=$('#panel').scrollTop;Core.again();$('#panel').scrollTop=y;if(id&&$('#'+id)){const n=$('#'+id);if(val!=null)n.value=val;n.focus({preventScroll:true})}note();paint()};
const note=()=>{let n=$('#rnet');if(!V||!err)return n?.remove();if(!n){n=document.createElement('p');n.id='rnet';n.setAttribute('role','status');$('#view').prepend(n)}n.textContent=err};
let sure=0;const leave=()=>{if(V&&Date.now()-sure>3000){sure=Date.now();return Core.toast(H?L('اكبس كمان مرة لتسكّر السهرة عالكل','اضغط مجدداً لإغلاق السهرة على الجميع'):L('اكبس كمان مرة لتطلع من السهرة','اضغط مجدداً للخروج'))}if(V||busy)out();Core.go('')};
const url=()=>location.origin+location.pathname+'#room-'+code;
const door=()=>{const web=/^http/.test(location.protocol);Core.show(()=>L('سهرة أونلاين','سهرة عبر الإنترنت'),()=>inArtifact?`<div class="play"><div class="card"><div class="big">${L('هالصفحة ما بتسمح بالأونلاين','اللعب عبر الإنترنت غير متاح هنا')}</div><p>${L('معاينة claude.ai بتمنع الاتصال بين الأجهزة. افتحوا الموقع من رابطه العادي.','تمنع معاينة claude.ai الاتصال بين الأجهزة. افتحوا الموقع من رابطه العادي.')}</p></div></div>`
:`<div class="setup"><p class="lead">${L('واحد بيفتح السهرة وبيبعت الكود، والكل بيلعب من تلفونه.','يفتح أحدكم السهرة ويرسل الرمز، ويلعب كل واحد من هاتفه.')}</p><label>${L('شو اسمك؟','اسمك')}<input id="rname" value="${esc(name_)}" maxlength="14" autocomplete="off"></label>
<div class="duo"><form class="card" id="rj"><h2>${L('معك كود؟','لديك رمز؟')}</h2><input id="rcode" inputmode="numeric" maxlength="5" autocomplete="off" placeholder="12345" dir="ltr" value="${esc(want)}" aria-label="${L('الكود','الرمز')}"><button class="xl ${want?'pri':''}" ${busy?'disabled':''}>${L('فوت ع السهرة','انضم')}</button></form>
<div class="card"><h2>${L('افتح سهرة جديدة','افتح سهرة جديدة')}</h2><p>${L('لحد 12 واحد','حتى 12 لاعباً')}</p><button class="${want?'':'pri'} xl" data-a="rhost" ${busy?'disabled':''}>${L('عطيني كود','أنشئ رمزاً')}</button></div></div><p class="err" role="status">${busy&&!err?L('لحظة، عم نوصل…','لحظة، جارٍ الاتصال…'):err}</p></div>`,()=>{if(busy)out();Core.go('')})};
const board=(r)=>{const l=V.ps.slice().sort((a,b)=>r?b.r-a.r||b.s-a.s:b.s-a.s);return `<ol class="rb">${l.map((p,k)=>`<li class="${p.i==V.me?'me':''}"><b>${k+1}</b>${chip(p)}<span></span>${r?`<em dir="ltr">+${p.r}</em>`:''}<strong>${p.s}</strong></li>`).join('')}</ol>`};
const lobbyV=()=>{const n=V.ps.filter(p=>p.on).length;return `<div class="rlob"><div class="card rcode"><small>${L('كود السهرة','رمز السهرة')}</small><div class="big code" dir="ltr">${esc(V.code)}</div><div class="row"><button data-a="rshare">${L('ابعت الرابط','أرسل الرابط')}</button><button data-a="rcopy">${L('انسخ الكود','نسخ الرمز')}</button></div>
<h2>${L('مين موجود؟','الحاضرون')} ${n}/${MAX}</h2><div class="rps">${V.ps.map(p=>`<span>${chip(p,p.s?` <b>${p.s}</b>`:'')}${V.host&&!p.h?`<button data-a="rkick" data-v="${p.i}" aria-label="${L('طالع','أخرج')} ${esc(p.n)}">×</button>`:''}</span>`).join('')}</div>${V.host&&V.ps.some(p=>p.s)?`<button data-a="rzero">${L('صفّر النقاط','تصفير النقاط')}</button>`:''}</div>
${V.host?(cfg?`<div class="card"><h2>${L('عن شو السالفة؟','اختر الموضوع')}</h2><div class="chips">${Object.entries(SALFE).map(([k,s])=>`<button data-a="rtop" data-v="${k}" aria-pressed="${topic==k}">${L2(s.n)}</button>`).join('')}</div><div class="row two"><button class="xl" data-a="rcfg">${L('لعبة تانية','لعبة أخرى')}</button><button class="pri xl" data-a="rgo2" data-v="salfe">${L('يلا نلعب','ابدأ')}</button></div></div>`
:`<div><h2>${n<2?L('ناطرين حدا يفوت…','بانتظار انضمام اللاعبين…'):L('شو منلعب؟','ماذا نلعب؟')}</h2><div class="menu">${Object.entries(GM).map(([k,[ic,min,t,d]])=>`<button data-a="rgo2" data-v="${k}" ${n<min?'disabled':''}>${ico8(ic)}<b>${L2(t)}</b><span>${n<min&&min>2?L('بدها تلاتة ع القليلة','تحتاج ثلاثة لاعبين على الأقل'):L2(d)}</span></button>`).join('')}</div></div>`)
:`<div class="card"><div class="big">${L('إنت جوّا!','انضممت!')}</div><p>${L('المضيف عم ينقّي اللعبة. اطلب كاسة شاي وخلي الصفحة مفتوحة.','يختار المضيف اللعبة الآن. أبقِ الصفحة مفتوحة.')}</p></div>`}</div>`};
const wait=()=>{const w=V.ps.filter(p=>p.on&&!p.d&&!(V.g=='draw'&&p.i==V.d.by)&&(!V.d.pl||V.d.pl.includes(p.i)));return w.length?`<p class="rw">${L('ناطرين','بانتظار')} ${w.map(p=>chip(p)).join('')}</p>`:''};
const nxt=(t)=>V.host?`<button class="${V.ph=='show'?'pri ':'ghost '}xl" data-a="rnx">${t||L('اللي بعده','التالي')}</button>`:'';
const gain=()=>V.d.got?`<b class="rg" dir="ltr">+${V.d.got}</b>`:'';
const head=x=>`<div class="mh">${x||`<b>${L2(GM[V.g][2])}</b>`}${V.N>1?`<span>${V.i+1}/${V.N}</span>`:''}${V.ph!='show'?'<b class="tm"></b>':gain()}</div>`;
const who=k=>V.ps.filter(p=>V.d.all?.[p.i]===k).map(p=>chip(p)).join('');
const G_={
quiz(){const d=V.d,sh=V.ph=='show',me=ui.sel;return `${head()}<div class="card"><small>${tx(d.top)}</small><div class="big q ${d.emo?'emo':''}">${d.emo?pxEmo(String(d.big)):tx(d.big)}</div>${(sh?[]:d.h||[]).map(h=>`<p class="hint">${tx(h)}</p>`).join('')}${sh&&d.n?`<p>${tx(d.n)}</p>`:''}</div>
<div class="opts">${d.o.map((o,k)=>`<button data-a="ra" data-v="${k}" class="${sh?(k==d.a?'y':k===me?'n':''):k===me?'sel':''}" ${sh||me!=null?'disabled':''}>${tx(o)}${sh?`<span class="rps">${who(k)}</span>`:''}</button>`).join('')}</div>${sh?nxt():me!=null?wait():''}`},
rather(){const d=V.d,sh=V.ph=='show',me=ui.sel,c=[0,1].map(k=>Object.values(d.all||{}).filter(x=>x==k).length),s=c[0]+c[1];return `${head()}<div class="vs">${[0,1].map(k=>`<button data-a="ra" data-v="${k}" class="${me===k?'sel':''}" style="--c:${k?'#2858c8':'#c81e34'}" ${sh||me!=null?'disabled':''}><b>${tx(d.o[k])}</b><strong>${sh?(s?Math.round(c[k]*100/s):0)+'%':'؟'}</strong><span class="rps">${sh?who(k):''}</span></button>`).join('')}</div>${sh?nxt():me!=null?wait():''}`},
most(){const d=V.d,sh=V.ph=='show',me=ui.sel,m=Math.max(1,...Object.values(d.c||{0:0})),pl=d.pl.map(P);if(sh)pl.sort((a,b)=>(d.c[b.i]||0)-(d.c[a.i]||0));return `${head()}<div class="card"><small>${L('مين أكتر واحد ممكن…','من الأكثر احتمالاً أن…')}</small><div class="big">${tx(d.q)}؟</div></div><div class="opts">${pl.map(p=>`<button data-a="ra" data-v="${p.i}" class="${sh?(d.c[p.i]==m?'y':''):me===p.i?'sel':''}" ${sh||me!=null||!d.in?'disabled':''}>${chip(p)}${sh?`<b>${d.c[p.i]||0} ${L('صوت','صوت')}</b>`:''}</button>`).join('')}</div>${sh?nxt():me!=null?wait():''}`},
mpin(){const d=V.d,sh=V.ph=='show',done=V.ps.find(p=>p.i==V.me)?.d,pin=ui.pin||d.mine,dt=(xy,f,n)=>`<path d="M${xy[0]-12} ${xy[1]-12}h24v24h-24z" fill="${f}" stroke="#140c1c" stroke-width="6"/>${n?`<text x="${Math.max(-80,Math.min(900,xy[0]))}" y="${xy[1]<60?xy[1]+46:xy[1]-22}" font-size="32" text-anchor="middle">${n}</text>`:''}`;
const ok=a=>Array.isArray(a)&&a.length==2&&a.every(Number.isFinite);let m='';if(sh){for(const p of V.ps){const a=d.all[p.i];if(ok(a))m+=`<path d="M${a}L${d.p.map(Number)}" stroke="${COL[p.i%COL.length]}" stroke-width="5" stroke-dasharray="12 10"/>`+dt(a,COL[p.i%COL.length])}m+=dt(d.p.map(Number),'#38d048',tx(d.n))}else if(ok(pin))m=dt(pin,'#d8283c');
const l=sh?V.ps.filter(p=>d.km[p.i]!=null).sort((a,b)=>d.km[a.i]-d.km[b.i]):[];return `${head(`<b class="big">${tx(d.n)}</b>`)}${svgMap(paths(()=>'class="gv"')+m,'pin')}<div class="mf">${sh?`<p>${l.slice(0,4).map(p=>`${chip(p)} ${+d.km[p.i]} ${L('كم','كم')}`).join(' ')||L('ما حدا حط دبوس!','لم يضع أحد دبوساً!')}<span>${tx(d.t)}</span></p>${nxt()}`:done?wait():`<p>${pin?L('أكيد؟ فيك تنقل الدبوس قبل ما تثبّت.','يمكنك نقل الدبوس قبل التثبيت.'):L('اكبس ع الخريطة وين بتتوقع.','اضغط على الخريطة حيث تتوقع.')}</p><button class="pri xl" data-a="rpin" ${pin?'':'disabled'}>${L('ثبّت الدبوس','ثبّت الدبوس')}</button>`}</div>`},
draw(){const d=V.d,me=d.by==V.me;if(V.ph=='pick')return `${head()}<div class="card"><div class="big">${me?L('نقّي شو بدك ترسم','اختر ما سترسمه'):`${esc(P(d.by).n)} ${L('عم ينقّي كلمة…','يختار كلمة…')}`}</div></div>${me?`<div class="opts">${d.w3.map((w,k)=>`<button data-a="rw3" data-v="${k}">${esc(w)}</button>`).join('')}</div>`:''}`;
if(V.ph=='show')return `${head()}<div class="card"><small>${L('كانت','كانت الكلمة')}</small><div class="big">${esc(d.w)}</div></div><canvas id="rdc" width="144" height="96" data-k="${V.k}"></canvas><p class="rw">${V.ps.filter(p=>p.d).length?L('عرفوها:','عرفها:')+' '+V.ps.filter(p=>p.d).map(p=>chip(p)).join(''):L('ولا حدا عرفها! بيكاسو والله.','لم يعرفها أحد!')}</p>${nxt()}`;
return `<div id="rtop">${dtop()}</div><canvas id="rdc" class="${me?'mine':''}" width="144" height="96" data-k="${V.k}"></canvas>${me?`<div class="pal">${CO.map((c,k)=>`<button data-a="rcol" data-v="${k}" style="--c:${c}" aria-label="${CN[k]}" aria-pressed="${k==ui.col}"></button>`).join('')}<button data-a="rclr">${L('امسح الكل','مسح الكل')}</button></div>`:`<form id="rgf" class="row"><input id="rgi" maxlength="30" autocomplete="off" enterkeyhint="send" placeholder="${L('شو عم يرسم؟','ماذا يرسم؟')}" aria-label="${L('شو عم يرسم؟','ماذا يرسم؟')}"><button class="pri">${L('ابعت','أرسل')}</button></form>`}<div id="rside">${side()}</div>`},
salfe(){const d=V.d,ph=V.ph,sec=d.imp?`<div class="ans out">${L('إنت برّا السالفة!','أنت خارج الموضوع!')}<span>${L('الموضوع:','الموضوع:')} ${tx(SALFE[d.top]?.n)}. ${L('اعمل حالك فهمان.','تظاهر بأنك تعرف.')}</span></div>`:d.in?`<div class="ans">${esc(d.w)}<span>${L('إنت جوّا السالفة','أنت داخل الموضوع')}</span></div>`:`<p>${L('فتت بنص اللعبة، تفرّج هالدور.','انضممت أثناء اللعب، تابع هذه الجولة.')}</p>`;
const n=d.cl.length,cl=n?`<table class="rcl">${d.pl.map(i=>`<tr><th>${chip(P(i))}</th>${d.cl.map(c=>`<td>${esc(c[i])||'—'}</td>`).join('')}${d.votes?`<td class="vt">${d.votes[i]!=null?L('صوّت ع','صوّت على')+' '+esc(P(d.votes[i]).n):''}</td>`:''}</tr>`).join('')}</table>`:'';const mine=ui.sel!=null;
if(ph=='clue')return `${head()}<div class="card">${sec}</div>${cl}${!d.in?'':mine?`<p class="worth">${esc(ui.sel)}</p>${wait()}`:`<p class="worth">${n?L('كمان كلمة وحدة عنها','كلمة أخرى عنها'):L('اكتب كلمة وحدة عن السالفة، بلا ما تفضحها','اكتب كلمة واحدة عن الموضوع دون أن تكشفه')}</p><form id="rcf" class="row"><input id="rci" maxlength="24" autocomplete="off" enterkeyhint="send" aria-label="${L('كلمتك','كلمتك')}"><button class="pri">${L('ابعت','أرسل')}</button></form>`}`;
if(ph=='vote')return `${head()}<div class="card"><div class="big">${L('مين برّا السالفة؟','من خارج الموضوع؟')}</div>${d.w?`<p>${L('السالفة:','الكلمة:')} <b>${esc(d.w)}</b></p>`:''}</div>${cl}${d.in?`<div class="opts">${d.pl.filter(i=>i!=V.me).map(i=>`<button data-a="ra" data-v="${i}" class="${ui.sel===i?'sel':''}" ${mine?'disabled':''}>${chip(P(i))}</button>`).join('')}</div>`:''}${mine?wait():''}`;
if(ph=='guess')return `${head()}<div class="card"><div class="ans ${d.hit?'':'out'}">${d.hit?L('كشفتوه!','كشفتموه!'):L('زمط منكن!','نجا منكم!')}<span>${L('برّا السالفة كان','كان خارج الموضوع')} ${esc(P(d.out).n)}</span></div>${d.imp?`<p>${L('حزّر شو السالفة:','خمّن الكلمة:')}</p>`:`<p>${L('هلق عم يحزّر شو السالفة…','يحاول الآن تخمين الكلمة…')}</p>`}</div>${d.imp?`<div class="opts">${d.six.map((w,k)=>`<button data-a="ra" data-v="${k}" ${mine?'disabled':''}>${esc(w)}</button>`).join('')}</div>`:cl}`;
return `${head()}<div class="card"><small>${L('السالفة كانت','الكلمة كانت')}</small><div class="big">${esc(d.w)}</div><p>${L('برّا السالفة:','خارج الموضوع:')} ${chip(P(d.out))} ${d.hit?L('وانكشف','وقد انكشف'):L('وزمط منكن','ونجا منكم')}، ${d.right?L('وعرف الكلمة كمان!','وعرف الكلمة أيضاً!'):L('وما عرف الكلمة.','ولم يعرف الكلمة.')}</p></div>${cl}${nxt(L('شوفوا النقاط','عرض النقاط'))}`}};
const CO=['#140c1c','#d8283c','#2858c8','#38b048','#ffcc33','#88481c','#fff6dc'],CN=['أسود','أحمر','أزرق','أخضر','أصفر','بني','محّاية'];
const dtop=()=>{const d=V.d,me=d.by==V.me;return head(d.w?`<b class="big">${esc(d.w)}</b>`:`<b class="big rbl" dir="rtl" aria-label="${L('عدد الحروف','عدد الحروف')} ${d.len.map(Number).join('، ')}">${d.len.map((n,w)=>[...Array(Math.min(20,+n))].map((_,k)=>`<i>${d.h&&!w&&!k?esc(d.h):''}</i>`).join('')).join('<u></u>')}</b>`)};
const side=()=>`<div class="rlog" role="log">${V.d.log.slice(-6).reverse().map(l=>`<p>${chip(P(l.i))} ${l.ok?`<b class="ok">${L('عرفها!','عرفها!')}</b>`:esc(l.v)}</p>`).join('')||`<p>${V.d.by==V.me?L('ارسم بلا أحرف ولا أرقام.','ارسم دون حروف أو أرقام.'):`${esc(P(V.d.by).n)} ${L('عم يرسم','يرسم الآن')}`}</p>`}</div>`;
const paint=(add)=>{const c=$('#rdc');if(!c)return;const x=c.getContext('2d');if(!add){x.fillStyle='#fff6dc';x.fillRect(0,0,144,96)}for(const [a,b,u,v,k] of add||ui.st||[]){const n=Math.max(1,Math.ceil(Math.hypot(u-a,v-b))),s=k==6?8:3;x.fillStyle=CO[k]||CO[0];for(let i=0;i<=n&&n<400;i++)x.fillRect(Math.round(a+(u-a)*i/n-s/2),Math.round(b+(v-b)*i/n-s/2),s,s)}};
const endV=()=>{const l=V.ps.slice().sort((a,b)=>b.r-a.r),m=l[0]?.r;return `<div class="card"><small>${L2(GM[V.g][2])}</small><div class="big">${m?l.filter(p=>p.r==m).map(p=>esc(p.n)).join(L(' و',' و')):'ولا حدا! القهوة كلها نايمة.'}</div><p>${m?pick(CHEERS):''}</p></div>${board(1)}${V.host?`<div class="row two"><button class="xl" data-a="rlob">${L('لعبة تانية','لعبة أخرى')}</button><button class="pri xl" data-a="rgo2" data-v="${esc(V.g)}">${L('كمان مرة','مرة أخرى')}</button></div>`:`<p class="worth">${L('المضيف عم ينقّي اللعبة الجاية','يختار المضيف اللعبة التالية')}</p>`}`};
const screen=()=>{Core.show(()=>V?.g?L2(GM[V.g][2]):L('سهرة أونلاين','سهرة عبر الإنترنت'),()=>{if(!V)return'';if(V.ph=='lobby')return lobbyV();if(!GM[V.g])return'';return `<div class="play room">${V.ph=='end'?endV():(G_[V.g]||G_.quiz)()}</div>`},leave);
  $$('#view .tm').forEach(e=>e.textContent=Math.ceil((end-now())/1000));note();paint();A._pin=pinned;$('#rgi,#rci')&&matchMedia('(hover:hover)').matches&&$('#rgi,#rci').focus({preventScroll:true})};
const pinned=e=>{if(V?.g!='mpin'||V.ph!='ask'||V.ps.find(p=>p.i==V.me)?.d)return;const pt=new DOMPoint(e.clientX,e.clientY).matrixTransform($('#ms').getScreenCTM().inverse());ui.pin=[Math.round(pt.x),Math.round(pt.y)];send({t:'a',v:ui.pin,f:0});again()};

// ===== أزرار =====
A.rhost=()=>{if(!busy){want='';host()}};
A.rgo2=v=>{if(v=='salfe'&&V.ph=='lobby'&&!cfg){cfg=true;return again()}cfg=false;send({t:'go',g:v,o:v=='salfe'?topic:null})};
A.rcfg=()=>{cfg=false;again()};A.rtop=v=>{topic=v;again()};
A.rnx=()=>send({t:'nx'});A.rlob=()=>send({t:'lob'});A.rzero=()=>send({t:'zero'});A.rkick=v=>send({t:'kick',i:+v});
A.ra=v=>{if(ui.sel!=null||!conn?.open&&!H)return;ui.sel=+v;send({t:'a',v:+v});if(V.ph!='show')again()};
A.rw3=v=>send({t:'w3',v:+v});A.rpin=()=>{const v=ui.pin||V.d.mine;if(v)send({t:'a',v,f:1})};
A.rcol=v=>{ui.col=+v;$$('.pal [data-v]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==v))};
A.rclr=()=>{ui.st=[];paint();buf=[];send({t:'dr',s:[[-1]]})};
A.rcopy=()=>navigator.clipboard?.writeText(V.code).then(()=>Core.toast(L('انتسخ','تم النسخ')),()=>Core.toast(V.code));
A.rshare=()=>{code=V.code;if(!/^http/.test(location.protocol))return A.rcopy();const t=L('تعوا نلعب بقهوة الشام! الكود: ','لنلعب في قهوة الشام! الرمز: ')+V.code;if(navigator.share&&matchMedia('(pointer:coarse)').matches)navigator.share({title:'قهوة الشام',text:t,url:url()}).catch(()=>{});else navigator.clipboard?.writeText(t+'\n'+url()).then(()=>Core.toast(L('انتسخ الرابط، ابعته للشلّة','تم نسخ الرابط')),()=>Core.toast(V.code))};
document.addEventListener('input',e=>{if(e.target.id=='rname'){name_=e.target.value;store.set('tname',name_)}if(e.target.id=='rcode')want=digits(e.target.value)});
const digits=s=>s.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\D/g,'');
document.addEventListener('submit',e=>{const id=e.target.id;if(id=='rj'){const c=digits($('#rcode').value);if(busy)return;if(c.length!=5)return Core.toast(L('الكود خمس أرقام','الرمز خمسة أرقام'));want=c;if(!str(name_,14)){Core.toast(L('اكتب اسمك أول','اكتب اسمك أولاً'));return $('#rname').focus()}join(c)}
  if(id=='rgf'){const i=$('#rgi'),v=str(i.value,30);i.value='';if(v)send({t:'a',v})}
  if(id=='rcf'){const v=str($('#rci').value,24);if(!v)return;if(V.d.w&&norm(v).includes(norm(V.d.w)))return Core.toast(L('هيك فضحت السالفة! كلمة تانية.','هكذا كشفت الكلمة! اختر غيرها.'));ui.sel=v;send({t:'a',v});if(V.ph=='clue')again()}});
// الرسم: منجمّع الخطوط ومنبعتها كل شوي
let pen=null,buf=[];const pt=e=>{const r=$('#rdc').getBoundingClientRect();return[Math.round((e.clientX-r.left)*144/r.width),Math.round((e.clientY-r.top)*96/r.height)]};
const flush=()=>{if(buf.length){const s=buf;buf=[];send({t:'dr',s})}};setInterval(()=>buf.length&&flush(),70);
const stroke=e=>{const p=pt(e),q=[...(pen||p),...p,ui.col];pen=p;ui.st.push(q);buf.push(q);paint([q])};
document.addEventListener('pointerdown',e=>{if(e.target.id=='rdc'&&V?.ph=='draw'&&V.d.by==V.me){e.preventDefault();pen=null;stroke(e)}});
document.addEventListener('pointermove',e=>{if(pen&&e.buttons&&$('#rdc')&&V?.ph=='draw')stroke(e)});
for(const n of ['pointerup','pointercancel'])document.addEventListener(n,()=>{pen=null;flush()});

Views.room=()=>{if(V)return screen();door();const s=ses.get();if(busy||inArtifact||role)return;if(s?.r=='host'&&s.ps?.length)host(s);else if(s?.r=='join'&&(!want||want==s.code)){busy=true;join(s.code,true)}};
// رابط الدعوة: ‎#room-12345
const link=()=>{const m=/^#room-(\d{5})$/.exec(location.hash);if(!m)return;if(V&&V.code!=m[1])out();want=m[1];history.replaceState(null,'',location.pathname+location.search+'#room')};link();
addEventListener('hashchange',()=>{if(/^#room-\d{5}$/.test(location.hash)){link()}},true);
addEventListener('pagehide',()=>{if(!H&&conn?.open)try{conn.close()}catch{}});
return{label,get V(){return V},get H(){return H},wire(){peer?.w?.end(1006)},drop(){conn?.w?.end(1006)},norm,near};
})();
