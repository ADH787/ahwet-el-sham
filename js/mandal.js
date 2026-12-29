// ===== المندل: فكّر بشخصية، وأبو المندل بيعرفها =====
// كل جواب بيغيّر احتمال كل شخصية (بايز)، فجواب غلط أو تنين ما بيخرّبوا اللعبة. والسؤال الجاي هو اللي بيفرّق أكتر.
const Mandal=(()=>{
// أقل شهرة للي كتبناهم بإيدنا: هدول أول ناس بيخطروا ع البال
const HF=400,PLACE=new Set('sham hal sahel hom ham taf jaz idl tad'.split(' ')),TQ=Object.keys(MANDAL.Q);
// قديش محتمل ينقال «إي» لما الصفة مو مذكورة. مو صفر، لأنه الناس بتختلف والبيانات بتنقص
const SOFT={mous:.2,trb:.14,old:.3,shop:.14,bad:.1,lead:.2,com:.12,abr:.18,wrl:.12,n:.14,tvh:.1,mus:.1,uni:.12,jrn:.1,his:.1,hr:.12,biz:.1,pol:.08,sci:.09,wr:.09,d10:.08,c19:.09},
 // الصفات من MANDAL.T: مين المفروض ينطبق عليه السؤال أصلاً، وقديش الاحتمال إذا مو مكتوب
 ACT={xbab:.13,xspt:.16,xmry:.14,xday:.03,xkhr:.05,xghw:.05,xhis:.2,xleb:.1,xegy:.1,fam:.1,mar:.12},SNG={fam:.08,mar:.1,xegy:.12,tal:.07,pop:.12},FAC=new Set('xbab xspt xmry xday xkhr xghw xhis xleb xegy fam mar tal pop gul eur oly coup asd gov opp reg fmn umy cru cpl fsa dfc loc fgn qsh trs'.split(' ')),
 soft=(q,T)=>T.has('act')&&ACT[q]||T.has('sing')&&SNG[q]||(T.has('ball')?{gul:.3,eur:.15}[q]:T.has('spt')&&q=='oly'?.2:T.has('pol')||T.has('mil')?{reg:.2,opp:.18,coup:.06,gov:.06,fmn:.05}[q]:q=='fgn'&&T.has('R')&&!T.has('sy')?.3:q=='opp'&&T.has('R')&&T.has('liv')?.15:0)||.02,
 TIME=new Set('b50 b69 b70 b85 c19 d10 med anc'.split(' ')),POSN=new Set('gk dfn mid fwd'.split(' ')),YES=.92,NO=.055;
const clean=t=>t.replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/[^\u0621-\u064Aa-z0-9 ]/gi,'').replace(/(^| )ال(?=..)/g,'$1').replace(/ +/g,' ').trim().toLowerCase();
const DV={},QI=Object.fromEntries(TQ.map((q,i)=>[q,i])),KF='R act sing ball spt pol mil liv sy bab ?R'.split(' '),PQ=[...PLACE].flatMap(p=>[p,'?'+p]),MQ=[...TIME].flatMap(p=>[p,'?'+p]),OQ=[...POSN];
const build=(n,d,T,u,f,x='',s='')=>{const R=T.has('R'),pl=PQ.some(p=>T.has(p)),tm=MQ.some(p=>T.has(p)),pos=OQ.some(p=>T.has(p)),key=[pl,tm,pos,...KF.map(k=>T.has(k))].map(Number).join('');
  // القيم الأصلية نفسها لكل اللي متل بعض، فمنحسبها مرة وحدة
  const v=(DV[key]||=Float32Array.from(TQ,q=>PLACE.has(q)?(pl?NO:R?.2:.12):TIME.has(q)&&R&&!tm?.3:POSN.has(q)&&T.has('ball')&&!pos?.3:!R&&!T.has('?R')&&q=='liv'?.4:!R&&q=='act'?.15:!R&&q=='n'?.4:!R&&q=='fr'?(T.has('bab')?.45:NO):FAC.has(q)?soft(q,T):SOFT[q]??NO)).slice();for(const t of T){const m=t[0]=='?',b=m?t.slice(1):t,i=QI[b];if(i!=null&&!(m&&T.has(b)))v[i]=m?.5:YES}
  const X=x?x.split(',').map(i=>parseInt(i,36)):[];return{n,d,v,u,f,s,k:clean(n),x:X,ty:new Set(X.map(i=>XS[i][0]))}};
const store_=(k,d)=>typeof store=='undefined'?d:store.get(k,d);
let C,PRI,COL,HV,BG,XS=[],FQ={};
// القديمين المكتوبين بالإيد + ويكي بيانات (إذا نفس الشخص، منجمع الصفات)
const setup=mine=>{XS=(MANDAL.X||'').split('|');const XO={},x0=XS.length;XS.forEach((x,i)=>XO[x]=i);const SXI=(MANDAL.SX||'').split('|').map(x=>XO[x]??(XS.push(x),XS.length-1));const UQ={};for(const l of MANDAL.U.trim().split('\n')){const[a,b]=l.split('|');UQ[clean(a)]=b}
  const F=new Map,G={},add=(k,T)=>(F.get(k)||[]).forEach(x=>{const b=x.replace('?','');if(T.has(b))return;if(x[0]=='?')T.add(x);else{T.delete('?'+b);T.add(b)}});
  for(const l of (MANDAL.T||'').trim().split('\n')){const[q,p]=l.split('|');for(const x of (p||'').split(',')){const m=x[0]=='?',k=clean(x.slice(m));F.has(k)||F.set(k,[]);F.get(k).push((m?'?':'')+q)}}
  for(const t of 'BAS')for(const n of (MANDAL.G?.[t]||'').split(','))G[clean(n)]=t;
  const M=new Map(),AKA={'عمر خريبين':'عمر خربين','إيلاغابال':'إيل جبل','أبولودور الدمشقي':'أبولودوروس الدمشقي'},dec=s=>{const T=new Set(['R']);for(let i=0;i<s.length;i++)s[i]=='?'?T.add('?'+K[MANDAL.AL.indexOf(s[++i])]):T.add(K[MANDAL.AL.indexOf(s[i])]);return T},K=(MANDAL.K||'').split(' '),W=[];
  for(const l of (MANDAL.W||'').split('\n')){if(!l)continue;const[n,d,t,f,x]=l.split('|');const o={n,d,T:dec(t),f:+f,x};W.push(o);const k=clean(n);if(!M.has(k))M.set(k,o)}
  // شخصيات الذاكرة السورية: يا منكمّل حدا عنا، يا حدا جديد
  const SK=(MANDAL.SK||'').split(' '),WI=['liv','sy','abr'];
  for(const l of (MANDAL.S||'').split('\n')){if(!l)continue;const[n,d,t,f,x,s,to]=l.split('|'),T=new Set(['R']);for(let i=0;i<t.length;i++)t[i]=='?'?T.add('?'+SK[MANDAL.SL.indexOf(t[++i])]):T.add(SK[MANDAL.SL.indexOf(t[i])]);
    const X=x?x.split(',').map(i=>SXI[parseInt(i,36)].toString(36)):[],e=to&&M.get(clean(to));
    if(e){const pl=[...e.T].some(q=>PLACE.has(q)),tm=[...e.T].some(q=>TIME.has(q));if(T.has('war')&&!T.has('pol')&&!['min','pres','pm','mp','dip'].some(q=>e.T.has(q))&&e.T.delete('pol'))e.T.add('?pol');for(const q of T){const b=q.replace('?','');if(WI.includes(b)||PLACE.has(b)&&pl||TIME.has(b)&&tm||e.T.has(b)||q[0]=='?'&&e.T.has(q))continue;e.T.delete('?'+b);e.T.add(q)}const ty=new Set((e.x||'').split(',').filter(Boolean).map(i=>XS[parseInt(i,36)][0]));e.x=[...(e.x||'').split(',').filter(Boolean),...X.filter(i=>!ty.has(XS[parseInt(i,36)][0]))].join();e.s=s}
    else{const o={n,d,T,f:+f,x:X.join(),s};if(to)M.set(clean(to),o);else W.push(o)}}
  C=MANDAL.P.trim().split('\n').map(l=>{const[n,d,t,u]=l.split('|'),T=new Set(t.split(' ').filter(Boolean)),o=T.has('R')&&M.get(clean(AKA[n]||n));if(o){o.dup=1;for(const x of o.T){const b=x.replace('?','');if(b=='sy'||b=='liv'||PLACE.has(b)&&x[0]=='?'||T.has(b))continue;T.delete('?'+b);T.add(x)}}else if(T.has('R')){for(const x of ['uni','his','jrn','b50','b69','b70','b85','c19','d10','law','eng','min','mp','dip','mil','nov'])if(!(T.has('anc')||T.has('med'))||!TIME.has(x))T.add('?'+x)}add(clean(n),T);
    return build(n,d,T,u,Math.max(HF,Math.min(HF*4,o?o.f:0)),o?o.x:'',o?o.s:'')});C.forEach(c=>c.h=1);
  for(const o of W)if(!o.dup)add(clean(o.n),o.T),C.push(build(o.n,o.d,o.T,UQ[clean(o.n)]||'',Math.min(HF,Math.max(1,o.f)),o.x,o.s));
  for(const c of mine){const k=clean(c.n);C.push({n:c.n,d:'',v:Float32Array.from(TQ,q=>c.a[q]??.35),u:'',f:HF,k,own:1,x:[],ty:new Set})}
  // الاحتمال قبل أول سؤال: المشهورين أول، وكل الباقيين سوا شي 15%. واللي انلعب عليه ع هالجهاز بيطلع شوي
  const LR=store_('mdl',{}),TIER={S:60,A:25,B:10},w=C.map(c=>c.own?25:TIER[G[c.k]]||(c.h?18:0)),tail=C.map((c,i)=>w[i]?0:c.f**.8),st=w.reduce((x,y)=>x+y,0),tt=tail.reduce((x,y)=>x+y,0)||1;
  PRI=C.map((c,i)=>(w[i]||Math.min(5,tail[i]/tt*st*.2))*(1+Math.min(6,LR[c.k]?._||0)*.25));{const t=PRI.reduce((x,y)=>x+y,0);PRI=PRI.map(x=>x/t*.97)}
  const LQ=Object.keys(LR).length;COL=TQ.map((q,j)=>{const e=.02+.14*(1-(EASY[q]??.75));const o=new Float32Array(C.length);for(let i=0;i<o.length;i++){let v=C[i].v[j];const l=LQ&&LR[C[i].k]?.[q];if(l)v=(v*3+l[0])/(3+l[0]+l[1]);o[i]=e+v*(1-2*e)}return o});HV=[];
  // «حدا ما بعرفه»: بيجاوب متل أي حدا، فإذا ما ركب الحكي ع حدا، هو بيطلع أقوى
  BG=COL.map(a=>{let s=0;a.forEach((x,i)=>s+=x*PRI[i]);return s*.55+.225})};
const H=p=>p<=0||p>=1?0:-p*Math.log2(p)-(1-p)*Math.log2(1-p);
const like=(p,a)=>a=='y'?p:a=='n'?1-p:a=='m'?.25+Math.min(p,1-p)*.6:a=='p'?.25+p*.5:a=='u'?.75-p*.5:1;
// الأسئلة: صفة، أو «#رقم» سؤال خاص بواحد، أو «@رقم» تفصيل (مدينة، عقد، نادي، مهنة). إذا ما منعرف عنه هالتفصيل، ما منحاسبه
const val=(c,q)=>q[0]=='#'?(C[+q.slice(1)]==c?.95:.03):q[0]=='@'?(c.x.includes(+q.slice(1))?.93:c.ty.has(XS[+q.slice(1)][0])?.05:.3):c.v[TQ.indexOf(q)];
const bg=q=>q[0]=='#'?.06:q[0]=='@'?.2:BG[TQ.indexOf(q)];
let memo={};const post=s=>{const id=s.a.join()+'/'+s.no;if(memo.id==id&&memo.C==C)return memo.o;const w=PRI.slice();let un=.04;for(const[q,a]of s.a){const i=TQ.indexOf(q),c=COL[i];if(i>=0)for(let k=0;k<w.length;k++)w[k]*=like(c[k],a);else for(let k=0;k<w.length;k++)if(w[k])w[k]*=like(val(C[k],q),a);un*=like(bg(q),a)}
  for(const k of s.no){un+=w[k]*.5;w[k]=0}const t=w.reduce((a,b)=>a+b,un);const o=[];w.forEach((x,k)=>{if(x/t>1e-6)o.push({c:C[k],k,p:x/t})});o.sort((a,b)=>b.p-a.p);o.un=un/t;memo={id,C,o};return o};
// قديش السؤال سهل ع الناس: حدا بيعرف إذا الشخص ممثل، بس قليل اللي بيعرف بأي سنة خلق
const EASY={R:1,w:1,liv:1,act:1,sing:1,spt:1,com:.95,pol:1,wr:.9,ball:1,roy:.95,pres:1,sy:.8,abr:.65,wrl:.6,n:.75,dir:.85,mus:.8,tvh:.85,art:.9,war:.85,rel:.9,sci:.75,med:.8,anc:.75,poet:.95,jrn:.8,kil:.8,yng:.6,fr:.7,dsc:.6,tarab:.7,
 b50:.4,b69:.42,b70:.5,b85:.5,c19:.6,d10:.55,min:.75,pm:.7,mp:.55,dip:.65,mil:.7,law:.6,doc:.7,eng:.6,uni:.5,his:.6,nov:.8,tr:.45,hr:.6,biz:.6,dub:.6,chr:.75,sham:.75,hal:.75,sahel:.75,hom:.7,ham:.7,taf:.7,jaz:.7,idl:.65,tad:.7};
const DEASY={n:.95,e:.7,c:.5,t:.7,b:.35,j:.6};
// سؤال ما بينسأل إلا إذا اللي قبله ماشي: ما منسأل «حارس مرمى؟» قبل ما نعرف إنه رياضي
const UP={liv:'R',n:'R',ball:'spt',bsk:'spt',fgt:'spt',coach:'spt',gk:'ball',dfn:'ball',mid:'ball',fwd:'ball',poet:'wr',nov:'wr',tr:'wr',min:'pol',pm:'pol',mp:'pol',dip:'pol',pres:'pol',emp:'anc',chr:'rel',tarab:'sing',mil:'war',dub:'act',xbab:'act dir',xspt:'act dir',xmry:'act dir',xday:'act dir',xkhr:'act dir',xghw:'act',xhis:'act dir',xleb:'act dir',xegy:'act sing dir',fam:'act sing dir',mar:'act sing dir',tal:'sing',pop:'sing',gul:'ball',eur:'ball',oly:'spt',coup:'pol war',asd:'pol war',gov:'pol',opp:'R',reg:'pol war',fmn:'pol',umy:'roy',cru:'war',fsa:'R',dfc:'war pol',loc:'R',fgn:'R',qsh:'R',trs:'R'};
const yes=a=>a=='y'||a=='p',no_=a=>a=='n'||a=='u';
// جواب بيسكّر أسئلة: إذا عايش ما منسأل إيمت مات، وإذا من مسلسل ما منسأل بأي جامعة بيدرّس
const TALE='bab day khr ghw tale bad cop shop lead old mous trb cpl'.split(' '),REAL='b50 b69 b70 b85 c19 d10 n min pm mp dip mil law doc eng uni his jrn nov tr hr biz dub chr gk dfn mid fwd coach bsk fgt ball fr med anc sci rel dir wrl abr dsc tarab yng pres emp sy xbab xspt xmry xday xkhr xghw xhis xleb xegy fam mar tal pop gul eur oly coup asd gov opp reg fmn umy cru fsa dfc loc fgn qsh trs'.split(' '),OLD='fsa dfc loc fgn qsh gov opp reg asd fmn coup n b50 b69 b70 b85 d10 jrn tvh dir dub pm mp ball bsk'.split(' ');
const NOT={'liv:y':'d10 c19 med anc kil yng fr roy emp'.split(' '),'liv:n':['b85'],'R:n':REAL,'R:y':TALE,'anc:y':OLD.concat('med','c19','fr'),'med:y':OLD.concat('anc','c19','fr'),'c19:y':['b69','b70','b85','n','d10','med','anc'],'b70:y':['b50','b69','c19','med','anc'],'b85:y':['b50','b69','c19'],'b69:y':['b50','b70','b85','c19'],'b50:y':['b69','b70','b85'],'ball:y':['bsk','fgt'],'gk:y':['dfn','mid','fwd'],'dfn:y':['gk','mid','fwd'],'mid:y':['gk','dfn','fwd'],'fwd:y':['gk','dfn','mid'],'spt:y':'roy emp med anc rel sci poet wr nov tr min pm'.split(' '),'sy:y':['dsc','fgn'],'dsc:y':['sy']};
for(const q of 'hom ham sahel taf jaz idl tad'.split(' '))NOT[q+':y']='hom ham sahel taf jaz idl tad'.split(' ').filter(x=>x!=q);
// أسئلة ما بتركب مع جواب قبلها: منعرفها من الشخصيات نفسها. إذا ما في حدا (تقريباً) بيجمع الجوابين، السؤال متناقض وما بينسأل
const yv=(c,q)=>q[0]=='@'?(c.x.includes(+q.slice(1))?.92:c.ty.has(XS[+q.slice(1)][0])?.05:.3):c.v[QI[q]];
let CF={},CFC,WHO={};const who=q=>WHO[q]||=C.filter(c=>!c.own&&yv(c,q)>=.9);
const clash=(q1,a,q2)=>{if(CFC!=C){CF={};WHO={};CFC=C}return CF[q1+a+q2]??=(()=>{const l=who(q2);if(l.length<3)return false;let n=0;for(const c of l){const v=yv(c,q1);if(a=='y'?v>=.15:v<.9){if(c.h)return false;n++}}return n/(a=='y'?Math.min(who(q1).length,l.length)||1:l.length)<.03})()};
const MAXQ=36,MINQ=14; // MINQ: قبلها ما بيحزر، إلا إذا ما ضلّ ولا سؤال
const FIRST=new Set(['R']),BIG=new Set('R w liv act sing spt pol wr roy war com rel ball'.split(' '));
// لما يكون في واحد غالب، منخفّف ثقته وقت اختيار السؤال، مشان يسأل عن اللي بيفرّقه عن اللي بيشبهوه بدل ما يحزر دغري
const next=(s,rnd=Math.random)=>{const P0=post(s).slice(0,s.a.length>3?900:4000),P=P0[0]?.p>.6?P0.map(x=>({...x,p:x.p**.5})):P0,T=P.reduce((a,x)=>a+x.p,0)||1,top1=P0[0]?.p||0,n=s.a.length,ban=new Set,ans={},g=[],dk={};
  // إذا مرتين قال «ما بعرف» عن نفس نوع التفاصيل (رتب، تنظيمات، مدن)، منبطّل نسأل عنه
  for(const[q,a]of s.a)if(q[0]=='@'){const t=XS[+q.slice(1)][0];dk[t]=(dk[t]||0)+(a=='d'?(t=='e'?.6:1):yes(a)?-9:0)}
  for(const[q,a]of s.a){ban.add(q);ans[q]=a;(NOT[q+':'+({p:'y',u:'n'}[a]||a)]||[]).forEach(x=>ban.add(x));if(q[0]=='@'&&a=='y')XS.forEach((x,i)=>x[0]==XS[+q.slice(1)][0]&&'cbn'.includes(x[0])&&ban.add('@'+i))}
  const firm=s.a.filter(([q,a])=>q[0]!='#'&&a!='d'&&a!='m').map(([q,a])=>[q,yes(a)?'y':'n']),sy=yes(ans.sy);
  const odd=q=>firm.some(([p,a])=>clash(p,a,q))||sy&&q[0]=='@'&&XS[+q.slice(1)][0]=='n';
  const pr=q=>{const c=COL[TQ.indexOf(q)];let y=0;for(const x of P)y+=x.p*c[x.k];return y/T};
  TQ.forEach((q,i)=>{if(ban.has(q)||n<1&&!FIRST.has(q)||n<4&&!BIG.has(q)||odd(q))return;const u=UP[q];if(u){const l=u.split(' ');if(!l.some(x=>yes(ans[x]))&&(l.every(x=>no_(ans[x]))||l.reduce((t,x)=>t+(no_(ans[x])?0:pr(x)),0)<.7))return}
    let y=0,h=0;const c=COL[i],e=HV[i]||=c.map(H);for(const x of P){y+=x.p*c[x.k];h+=x.p*e[x.k]}g.push([q,(H(y/T)-h/T)*(EASY[q]??.75)])});
  const dyn=(q,f)=>{if(ban.has(q)||q[0]=='@'&&odd(q))return;let y=0,h=0;for(const x of P){const v=val(x.c,q);y+=x.p*v;h+=x.p*H(v)}g.push([q,(H(y/T)-h/T)*f])};
  if(n>4)for(const x of P.slice(0,6))if(x.c.u&&x.p/T>.04)dyn('#'+x.k,1);
  if(n>6&&(top1<.8||n<MINQ))new Set(P.slice(0,40).flatMap(x=>x.c.x)).forEach(i=>{if((dk[XS[i][0]]||0)<2)dyn('@'+i,DEASY[XS[i][0]])});
  g.sort((a,b)=>b[1]-a[1]);
  // إذا ما ضل سؤال بيفيد، أحسن يحزر من إنه يضيّع وقتك
  if(!g.length||g[0][1]<(n<MINQ?.0005:.02))return null;const top=g.filter(x=>x[1]>g[0][1]*(n?.93:.5)).slice(0,3);return top[rnd()*top.length|0][0]};
// ما بيحزر إلا إذا صار متأكد عن جد، أو طوّلت كتير
const ready=s=>{const P=post(s),n=s.a.length,f=n-(s.at||0),p=P[0]?.p||0;return n>=MAXQ||(s.at?f>=4:n>=MINQ)&&p>.95||n>=20&&f>=5&&p>.85||n>=27&&f>=6&&p>.6};
const lost=s=>{const P=post(s);return!P.length||s.no.length>3||s.a.length>=MAXQ&&P[0].p<.12||s.a.length>=20&&P.un>.88};
const det=x=>{const v=x.slice(1);return x[0]=='n'?L(`من ${v}؟`,`هل هو من ${v}؟`):x[0]=='e'?L(`كان إله علاقة بـ«${v}»؟`,`هل كانت له صلة بـ«${v}»؟`):x[0]=='c'?L(`مكان ولادته بالزبط: ${v}؟`,`هل وُلد في ${v} تحديداً؟`):x[0]=='t'?L(`لعب مع ${v}؟`,`هل لعب مع ${v}؟`):x[0]=='b'?L(`مواليد ما بين ${v} و${+v+9}؟`,`هل وُلد بين ${v} و${+v+9}؟`):L(`إذا سألت عن شغله، بيقولوا «${v}»؟`,`هل يوصف بأنه «${v}»؟`)};
const text=q=>q[0]=='#'?C[+q.slice(1)].u:q[0]=='@'?det(XS[+q.slice(1)]):L(...MANDAL.Q[q]);
if(typeof A=='undefined')return{setup,post,next,ready,lost,TQ,val,get C(){return C}};

// ---- الرسمة: زلمة طيّب، وقدّامه طاسة نحاس فيها مي وزيت
const b=(x,y,w,h,c)=>`<path fill="${c}" d="M${x} ${y}h${w}v${h}h-${w}z"/>`,K='#140c1c';
const scene=(mood,p,name)=>{const eyes=mood=='think'?b(43,27,5,1,K)+b(44,26,3,1,K)+b(56,27,5,1,K)+b(57,26,3,1,K):mood=='sad'?b(43,23,3,1,'#c0c0d0')+b(46,22,3,1,'#c0c0d0')+b(55,22,3,1,'#c0c0d0')+b(58,23,3,1,'#c0c0d0')+b(45,26,2,3,K)+b(57,26,2,3,K):b(43,22,5,1,'#c0c0d0')+b(56,22,5,1,'#c0c0d0')+b(44,25,3,4,K)+b(57,25,3,4,K)+b(44,25,1,1,'#fff')+b(57,25,1,1,'#fff');
  const candle=x=>b(x,46,6,15,K)+b(x+1,47,4,13,'#fff6dc')+b(x+1,47,1,13,'#fff')+b(x+2,43,2,3,K)+`<g class="fl_">${b(x+1,38,4,5,'#f07818')+b(x+2,36,2,6,'#ffcc33')}</g>`+b(x-2,60,10,3,'#c89838');
  return `<svg class="mnd ${mood}" viewBox="0 0 104 84" shape-rendering="crispEdges" aria-hidden="true">${b(0,0,104,84,'#241038')}${[[8,8],[20,18],[88,10],[96,24],[78,5],[12,30],[92,38],[28,6]].map(([x,y])=>b(x,y,1,1,'#ffcc33')).join('')}${b(0,0,14,60,'#5c1030')+b(3,0,2,60,'#8c1430')+b(9,0,2,60,'#8c1430')+b(90,0,14,60,'#5c1030')+b(93,0,2,60,'#8c1430')+b(99,0,2,60,'#8c1430')+b(0,0,104,5,'#8c1430')+b(0,5,104,1,'#ffcc33')}
${b(27,42,50,24,K)+b(29,40,46,2,K)+b(29,44,46,22,'#18606c')+b(31,42,42,2,'#18606c')+b(45,41,14,25,'#fff6dc')+b(43,42,2,24,'#ffcc33')+b(59,42,2,24,'#ffcc33')+b(33,48,2,2,'#ffcc33')+b(37,54,2,2,'#ffcc33')+b(65,48,2,2,'#ffcc33')+b(69,54,2,2,'#ffcc33')}
${b(38,18,28,22,K)+b(36,24,32,8,K)+b(40,19,24,20,'#e8a878')+b(37,25,3,6,'#e8a878')+b(64,25,3,6,'#e8a878')+b(61,19,3,14,'#c88858')}
${b(37,33,30,9,K)+b(39,42,26,3,K)+b(43,45,18,2,K)+b(38,33,28,8,'#e8e4e8')+b(40,41,24,3,'#e8e4e8')+b(44,44,16,2,'#e8e4e8')+b(38,33,2,8,'#c0c0d0')+b(64,33,2,8,'#c0c0d0')+b(44,32,16,3,'#fffaf0')+(mood=='sure'?b(47,36,10,2,'#8c1430')+b(48,38,8,1,'#8c1430'):mood=='sad'?b(49,37,6,1,'#8c1430'):b(48,37,8,1,'#8c1430')+b(46,36,2,1,'#8c1430')+b(56,36,2,1,'#8c1430'))}${eyes}${b(51,27,3,5,'#c88858')}
${b(36,8,32,11,K)+b(38,5,28,3,K)+b(37,9,30,9,'#fff6dc')+b(39,6,26,3,'#fff6dc')+[0,1,2,3,4].map(i=>b(39+i*6,10+i%2*3,4,2,'#d8d0c0')).join('')+b(46,2,12,5,K)+b(47,3,10,4,'#d8283c')+b(50,11,4,4,'#18a0a0')+b(51,12,2,2,'#b8f0f0')}
${b(0,62,104,22,K)+b(0,63,104,21,'#6c3818')+b(0,63,104,2,'#8c5028')+b(0,72,104,1,'#4a2410')}${candle(10)+candle(88)}
${b(30,60,44,3,K)+b(28,62,48,6,K)+b(31,68,42,5,K)+b(35,73,34,4,K)+b(40,77,24,3,K)+b(29,63,46,4,'#c89838')+b(32,67,40,5,'#c89838')+b(36,72,32,4,'#a07820')+b(41,76,22,3,'#a07820')+b(31,61,42,4,'#0c4860')+b(29,63,2,2,'#ffe080')+b(33,68,8,1,'#ffe080')+[36,44,52,60,66].map(x=>b(x,69,2,2,'#8c1430')).join('')}<g opacity="${(.25+p*.75).toFixed(2)}">${b(37,62,30,2,'#48e0c8')+b(44,61,16,1,'#b8fff0')}</g><g class="rp_">${b(41,62,8,1,'#ffcc33')+b(55,63,7,1,'#ffcc33')}</g>
${b(24,54,12,9,K)+b(68,54,12,9,K)+b(25,55,8,6,'#18606c')+b(71,55,8,6,'#18606c')+b(32,56,5,5,'#e8a878')+b(67,56,5,5,'#e8a878')}</svg>`};
// حكيه بيضل سوري دايماً
const SAY=['امممم… الزيت عم يتحرّك.','لحظة، لا تنفخ ع المي.','شايف خيال… بعيد لسا.','وقّف وقّف، عم توضح.','المي حلوة اليوم، بركة.','مين جاب سيرته؟ هالاسم مرّ من هون.','قرّبت. وحياة شواربي قرّبت.','لا تضحك، بيزعل المندل.','هاد يا قريبك يا قريبي.','خليني شوف من الطرف التاني.','المي قالت شي، بس بصوت واطي.','ركّز معي، عقلك عم يسرح ع الأكل.'],
 HOT=['في واحد عم يقرّب، بس مو متأكد منه.','ببالي حدا، بس بدّي إسأل كمان لأتأكد.','يمكن عرفته. يمكن. لا تحمّلني مسؤولية.'],
 COLD=['المي معكّرة اليوم… في كتير ناس بيشبهوه.','لسا ضايع، ما بدّي إكذب عليك.','عندي شي ميت واحد بالطاسة، اصبر عليّ.'],
 WIN=['قلتلك! المندل ما بيكذب. إلا أيام الجمعة.','شو، بضرب بالمندل؟ إي بضرب بالمندل!','المرة الجاية فكّر بشي أصعب، زعّلتني.','حطّ ليرة بالطاسة وقوم.'],
 LOSE='والله غلبتني. هالمي مغشوشة، لازم غيّرها.';
let s,q,say,ph,g,gp=0,close=[];
const load1=(k,f)=>new Promise(ok=>{if(MANDAL[k])return ok();const e=document.createElement('script');e.src=f+VER;e.onload=e.onerror=ok;document.head.append(e)}),load=()=>Promise.all([load1('W','js/mandal-wiki.js'),load1('S','js/mandal-sm.js')]);
const src=c=>c.s?`<p class="smi">${L('المصدر: الذاكرة السورية','المصدر: الذاكرة السورية')} <bdi>SMI/A300/${esc(c.s)}</bdi></p>`:'';
let ver=-1;const start=()=>{const m=store.get('mnd',[]),k=m.length+(MANDAL.W?1e4:0)+(MANDAL.S?2e4:0)+(m.at(-1)?.n||'').length*100;if(k!=ver||!C){setup(m);ver=k}s={a:[],no:[],at:0};ph='ask';say='فكّرت؟ منيح. اتطلّع بالطاسة وجاوب من قلبك.';q=next(s)};
// بيتعلّم من كل لعبة: شو جاوبوا الناس عن هالشخص، وقديش بينلعب عليه (ع هالجهاز بس)
const learn=c=>{if(!c||c.own)return;const m=store.get('mdl',{}),o=m[c.k]||={_:0};o._++;for(const[q,a]of s.a)if(!/[#@]/.test(q[0])&&(yes(a)||no_(a))){const l=o[q]||=[0,0];l[yes(a)?0:1]+=a=='y'||a=='n'?1:.5}const ks=Object.keys(m);if(ks.length>150)delete m[ks.find(k=>k!=c.k)];store.set('mdl',m);ver=-1};
const tally=i=>{const t=store.get('mds',[0,0]);t[i]++;store.set('mds',t)};
const step=()=>{const P=post(s);if(lost(s)){close=P.slice(0,4);tally(1);return ph='lose'}
  if(ready(s)||!(q=next(s))){ph='guess';g=P[0];gp=g.p}else{ph='ask';const p=P[0].p,n=s.a.length;say=p>.6?pick(HOT):n>10&&p<.15?pick(COLD):n%2?pick(SAY):say}};
const btn=(a,v,t,c='')=>`<button data-a="${a}" data-v="${v}" class="${c}">${t}</button>`;
const view=()=>{if(ph=='intro')return `<div class="play mdl">${scene('ask',.2)}<div class="card"><div class="q_">${L('فكّر بشخصية إلها علاقة بسوريا، ولا تقول مين','فكّر بشخصية لها علاقة بسوريا ولا تخبر أحداً')}</div><p>${L('ممثلين، مطربين، ملوك، ثوار، رياضيين، ناس من المسلسلات، ومن حكايات زمان','ممثلون ومطربون وملوك وثوار ورياضيون وشخصيات من المسلسلات والحكايات')}</p><div class="mdt">${[[L('عرف','عرف'),0],[L('غلبتوه','غلبتموه'),1]].map(([t,i])=>`<span>${t}<b>${store.get('mds',[0,0])[i]}</b></span>`).join('')}<span>${L('تعلّم منكن','تعلّم منكم')}<b>${store.get('mnd',[]).length}</b></span></div><p class="smi">${L('كتير من الشخصيات من','كثير من الشخصيات من')} <a href="https://syrianmemory.org" target="_blank" rel="noopener">الذاكرة السورية</a></p></div><div class="row"><button class="pri xl" data-a="mdgo">${L('فكّرت، افتح المندل','فكّرت، ابدأ')}</button><button class="xl" data-a="mdrv">${L('اعكسها: هو بيفكّر','اعكسها: هو يفكّر')}</button></div></div>`;
  const p=post(s)[0]?.p||0;
  if(ph=='ask')return `<div class="play mdl">${scene(s.a.length%3==2?'think':'ask',p)}<p class="sy_">«${say}»</p><div class="card"><small>${L('سؤال','سؤال')} ${s.a.length+1}</small><div class="q_" role="status">${text(q)}</div></div><div class="ans4">${btn('mda','y',L('إي','نعم'),'y_')}${btn('mda','n',L('لأ','لا'),'n_')}${btn('mda','p',L('ع الأغلب إي','غالباً نعم'))}${btn('mda','u',L('ع الأغلب لأ','غالباً لا'))}${btn('mda','d',L('ما بعرف','لا أعرف'),'d_')}</div><div class="row">${s.a.length?btn('mdb','',L('رجّعني سؤال','السؤال السابق')):''}</div></div>`;
  if(ph=='guess')return `<div class="play mdl">${scene(gp>.7?'sure':'think',gp)}<p class="sy_">«${gp>.9?(s.no.length?'طيب، هالمرة شايفه أوضح. هو…':'وضحت الصورة. بظن إنه…'):gp>.7?'مو متأكد مية بالمية، بس حاسس إنه…':'رح إحزر حزر، لا تضحك عليّ…'}»</p><div class="card"><div class="big">${esc(g.c.n)}</div>${g.c.d?`<p>${esc(g.c.d)}</p>`:''}${src(g.c)}</div><div class="ans4 two_">${btn('mdr','1',L('إي، هو!','نعم، هو!'),'y_')}${btn('mdr','0',L('لأ، مو هو','لا، ليس هو'),'n_')}</div></div>`;
  if(ph=='win')return `<div class="play mdl">${scene('sure',1)}<p class="sy_">«${say}»</p><div class="card"><div class="big">${esc(g.c.n)}</div><p>${L('عرفها من','عرفها بعد')} <b>${s.a.length}</b> ${s.a.length>10?L('سؤال','سؤالاً'):L('أسئلة','أسئلة')}</p></div><div class="row"><button class="pri xl" data-a="mandal">${L('كمان مرة','مرة أخرى')}</button></div></div>`;
  if(ph=='lose')return `<div class="play mdl">${scene('sad',.1)}<p class="sy_">«${LOSE}»</p><form class="card" id="mdf"><label class="q_" for="mdn">${L('ربحت! مين كان ببالك؟','فزت! من كان في بالك؟')}</label>${close.length?`<div class="cl4">${close.map(x=>btn('mdc',x.k,esc(x.c.n))).join('')}</div>`:''}<input id="mdn" maxlength="30" autocomplete="off" required><p>${L('المرة الجاية بيعرفه ع هالجهاز','سيتذكره في المرة القادمة على هذا الجهاز')}</p><div class="row"><button class="pri">${L('علّمه','علّمه')}</button><button type="button" data-a="mandal">${L('بلا، كمان مرة','مرة أخرى')}</button></div></form></div>`;
  return `<div class="play mdl">${scene('ask',.4)}<p class="sy_">«${say}»</p><div class="row"><button class="pri xl" data-a="mandal">${L('كمان مرة','مرة أخرى')}</button></div></div>`};
const draw=()=>Core.show(()=>L('المندل','المندل'),view,ph=='intro'?null:()=>A.mandal());
Views.mandal=A.mandal=()=>{if(Core.open!='mandal')return Core.go('mandal');Core.stop();ph='intro';load();draw()};
A.mdgo=async()=>{Core.snd('tap');const at=ph;await load();if(ph!=at||Core.open!='mandal')return;start();draw()};
A.mdc=v=>{const c=C[+v];if(ph!='lose'||!c)return;g={c,k:+v,p:0};learn(c);ph='win';say='شفت؟ كان بالطاسة، بس كان متخبّي ورا الباقيين.';Core.snd('ok');draw()};
A.mda=v=>{if(ph!='ask')return;s.a.push([q,v]);Core.snd('tap');step();if(ph=='guess')Core.snd('ok');draw()};
A.mdb=()=>{if(ph!='ask'||!s.a.length)return;q=s.a.pop()[0];s.at=Math.min(s.at,s.a.length);draw()};
A.mdr=v=>{if(ph!='guess')return;if(+v){ph='win';learn(g.c);say=pick(WIN);tally(0);Core.snd('win')}else{Core.snd('no');s.no.push(g.k);s.at=s.a.length;step()}draw()};
document.addEventListener('submit',e=>{if(e.target.id!='mdf')return;e.preventDefault();const n=$('#mdn').value.trim().slice(0,30);if(!n)return;const k=C.find(c=>c.k==clean(n));
  if(k&&!k.own)learn(k),say=`${esc(n)}؟! كان ع راس لساني! أكيد في جواب مو مزبوط بالنص.`;else{const o=store.get('mnd',[]).filter(c=>clean(c.n)!=clean(n)),a={};for(const [q,v] of s.a)if(!/[#@]/.test(q[0])&&v!='d')a[q]={y:.92,n:.06,p:.7,u:.25,m:.5}[v];o.push({n,a});store.set('mnd',o.slice(-60));say=`${esc(n)}… حفظته. جرّبني كمان مرة وشوف.`}ph='done';Core.snd('ok');draw()});
// ===== إنت المندل: هو بيفكّر، وإنت بتسأل =====
const TAB=[[['مين هو','من هو'],'R w liv sy old yng kil wrl abr dsc n lead bad mous trb'],[['شو بيعمل','عمله'],'act com sing tarab pop tal mus wr poet dir tvh art pol pres roy emp war sci rel spt ball gul eur oly shop cop coup asd gov reg opp fmn umy cru'],[['من وين','من أين'],'sham hal sahel hom ham taf jaz idl tad'],[['إيمت','متى'],'anc med fr b50 b69 b70 b85 c19 d10'],[['من شو','من أي عمل'],'bab day khr ghw tale cpl xbab xday xkhr xspt xmry xghw xhis xleb xegy fam mar']].map(([t,l])=>[t,l.split(' ').filter(q=>TQ.includes(q))]),RQ=20;
let r=null;const hand=()=>C.map((c,k)=>k).filter(k=>C[k].f>=HF&&!C[k].own&&C[k].h),yn=p=>p>=.7?'y':p<=.1?'n':p<.36?'p':'d';
const AN={y:['إي','نعم'],n:['لأ','لا'],p:['ما بظن','لا أظن'],d:['والله ما بعرف','لا أعرف']};
// ما منعرض سؤال صار ما إله معنى
const fitq=q=>{const a=r.a;for(const[k,v]of a)if(k==q||(NOT[k+':'+v]||[]).includes(q))return false;const u=UP[q];if(!u)return true;return u.split(' ').some(k=>a.some(x=>x[0]==k&&x[1]=='y'))};
const left=()=>r.pool.filter(k=>!r.no.includes(k)&&r.a.every(([q,v])=>{const z=yn(C[k].v[TQ.indexOf(q)]);return z==v||z=='d'||v=='d'||z=='p'&&v=='n'||z=='n'&&v=='p'})).length;
const rpts=()=>Math.max(50,1000-r.a.length*35-r.no.length*100);
const rend=ok=>{r.ph=ok?'win':'lose';if(ok){const p=rpts(),b=store.get('best',{});if(p>(b.mdrv||0)){b.mdrv=p;store.set('best',b)}Core.award(Core.T(),p,L('إنت المندل','أنت المندل'));Core.nextTurn()}Core.snd(ok?'win':'no')};
const RS=['شطّور. وغيره؟','إي، قرّبت. يمكن.','اسأل اسأل، ما رح تعرفه.','هاد سؤال ذكي، ما بحبّه.','المي حكتلي قول الصراحة.','لا تتطلّع بعيوني، بنفضح.','امممم. طيب جاوبتك.'];
const rview=()=>{const c=C[r.k],n=RQ-r.a.length,end=r.ph!='ask';
  if(end)return `<div class="play mdl">${scene(r.ph=='win'?'sad':'sure',1)}<p class="sy_">«${r.ph=='win'?'هيك؟! صرت إنت المندل وأنا الزبون!':'هاهاها! ولا قريب. اقعد جنبي وتعلّم.'}»</p><div class="card"><small>${L('كان ببالي','كنت أفكّر في')}</small><div class="big">${esc(c.n)}</div><p>${esc(c.d)}</p>${r.ph=='win'?`<b class="rg_" dir="ltr">+${rpts()}</b>`:''}</div><div class="row"><button class="xl" data-a="mandal">${L('رجوع','رجوع')}</button><button class="pri xl" data-a="mdrv">${L('كمان واحد','مرة أخرى')}</button></div></div>`;
  const last=r.a.at(-1),l=TAB[r.tab][1].filter(fitq);
  return `<div class="play mdl mdv">${scene('ask',1-n/RQ)}<p class="sy_" role="status">${last?`${text(last[0])} <b>${L(...AN[last[1]])}!</b> `:''}«${r.say}»</p><div class="card"><div class="mvh"><span>${L('ضلّ معك','بقي لك')} <b>${n}</b> ${L('سؤال','سؤالاً')}</span><span>${L('بينطبق ع','ينطبق على')} <b>${left()}</b></span></div><div class="chips">${TAB.map(([t],i)=>`<button data-a="mvt" data-v="${i}" aria-pressed="${i==r.tab}">${L2(t)}</button>`).join('')}</div><div class="mvq">${n?l.map(q=>`<button data-a="mvq" data-v="${q}">${text(q)}</button>`).join('')||`<p>${L('ما ضل شي ينسأل هون','لا أسئلة متبقية هنا')}</p>`:`<p>${L('خلصت أسئلتك. لازم تحزر!','انتهت أسئلتك، عليك التخمين!')}</p>`}</div></div>
<form class="row mvf" id="mvf"><div><input id="mvi" maxlength="30" autocomplete="off" placeholder="${L('عرفته؟ اكتب اسمه','عرفته؟ اكتب اسمه')}" aria-label="${L('اسم الشخصية','اسم الشخصية')}"><div class="mvs" id="mvs"></div></div><button class="pri">${L('احزر','خمّن')}</button><button type="button" data-a="mvx">${L('استسلمت','استسلام')}</button></form></div>`};
const rdraw=()=>Core.show(()=>L('إنت المندل','أنت المندل'),rview,()=>A.mandal());
A.mdrv=()=>{if(Core.open!='mandal'){Core.go('mandal')}Core.stop();if(!C||ver<0)start();ph='rv';const pool=hand(),sn=store.get('mdv',[]),fr=pool.filter(k=>!sn.includes(C[k].k)),k=pick(fr.length?fr:pool);store.set('mdv',[...sn,C[k].k].slice(-90));r={k,a:[],no:[],pool,tab:0,ph:'ask',say:'فكّرت بواحد. يلا، اسأل!'};rdraw()};
A.mvt=v=>{r.tab=+v;rdraw()};A.mvq=q=>{if(!r||r.ph!='ask'||r.a.length>=RQ||!fitq(q))return;r.a.push([q,yn(C[r.k].v[TQ.indexOf(q)])]);r.say=pick(RS);Core.snd('tap');rdraw()};
A.mvx=()=>{if(r?.ph=='ask'){rend(false);rdraw()}};
const guess=n=>{const g_=clean(n);if(!g_)return;const c=C[r.k],al=(MANDAL.AK||{})[c.n],hit=c.k==g_||clean(c.n.replace(/\(.*\)/,''))==g_||g_.length>3&&Room.near(g_,c.k);if(hit){rend(true);return rdraw()}const k=C.findIndex(x=>x.k==g_);if(k>=0){if(r.no.includes(k))return Core.toast(L('هاد حزرته قبل!','سبق أن خمّنته!'));r.no.push(k)}else return Core.toast(L('ما بعرف حدا بهالاسم. اكتبه كامل.','لا أعرف هذا الاسم. اكتبه كاملاً.'));Core.snd('no');r.say=`${esc(C[k].n)}؟ لأ! وراح عليك مية نقطة.`;if(r.no.length>4)rend(false);rdraw()};
document.addEventListener('submit',e=>{if(e.target.id=='mvf'){e.preventDefault();guess($('#mvi').value)}});
document.addEventListener('input',e=>{if(e.target.id!='mvi')return;const v=clean(e.target.value),o=v.length<2?[]:r.pool.filter(k=>C[k].k.split(' ').some(w=>w.startsWith(v))||C[k].k.startsWith(v)).slice(0,5);$('#mvs').innerHTML=o.map(k=>`<button type="button" data-a="mvg" data-v="${k}">${esc(C[k].n)}</button>`).join('')});
A.mvg=k=>{if(r?.ph=='ask')guess(C[+k].n)};
ICO.mdrv=`..kkkk..
.k....k.
.....yk.
....yy..
...yy...
cccccccc
.cccccc.
..cccc..`;
ICO.mandal=`....y...
...yyy..
.bbwbbb.
cbbbwbbc
cccccccc
.cccccc.
..cccc..
.cccccc.`;
ALLG.mandal=['mandal'];
return{post,next,ready,lost,TQ,val,text,get C(){return C},get s(){return s},get q(){return q},get ph(){return ph},get g(){return g}}})();
