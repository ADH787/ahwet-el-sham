// ===== الدفعة التانية من ألعاب المخ =====
// الأفكار من Braincup (سايمون شوبرت، مفتوح المصدر)، والكود والرسم والجو الشامي من عنّا.
// نفس نظام brain.js: كل لعبة بتاخد الجولة r وبترجع {html, on, sol}، واللي فيها سحب: dn, mv, up
const Brain2={BR:{
bdoor:[75,['كم واحد جوّا؟','كم شخصاً في الداخل؟'],['ناس فايتة وناس طالعة، والقهوة بدها عدّاد','أناس يدخلون ويخرجون، فكم بقي؟'],['القهوة فاضية بالأول. عدّ اللي بيفوت واللي بيطلع','المقهى فارغ أولاً. عُدّ الداخلين والخارجين']],
cups:[75,['الخاتم والفناجين','الخاتم والفناجين'],['لحاق الفنجان بعينك، والإيد أسرع','تابع الفنجان الذي يخفي الخاتم'],['احفظ وين الخاتم، ولا ترمش','احفظ مكان الخاتم وتابعه']],
spot:[75,['شو الجديد؟','ما الجديد؟'],['كل مرة بتزيد شغلة، لاقيها','كل مرة يُضاف شيء جديد، جده'],['كبّس ع الشغلة اللي ما شفتها قبل','اضغط الشيء الذي لم تره من قبل']],
trio:[90,['تلاتات','ثلاثيات'],['تلات كروت بيركبوا مع بعض، والعين بتغشّ','ثلاث بطاقات تتوافق معاً'],['اللون والشكل والعدد: كل وحدة يا متل بعض بالتلاتة، يا التلاتة غير','اللون والشكل والعدد: كل صفة إما متطابقة في الثلاث أو مختلفة فيها كلها']],
bulls:[180,['الرقم السري','الرقم السري'],['خمّن رقم القفل، وكل مرة منعطيك خبر','خمّن الرقم من التلميحات'],['أخضر: رقم صح وبمحلّه. أصفر: موجود بس بغير محل','أخضر: صحيح في مكانه. أصفر: موجود في مكان آخر']],
knot:[120,['شبك الخيطان','وصل الخيوط'],['وصّل كل لونين، بلا ما يتشربكوا','صل كل لونين دون تقاطع'],['اسحب من لون لأخوه. لا تقاطع، وعبّي كل الخانات','اسحب بين اللونين المتطابقين دون تقاطع واملأ كل الخانات']],
shik:[120,['قسمة الأرض','تقسيم الأرض'],['كل أخ بدّه حصته بالمتر، بلا مشاكل','قسّم الأرض إلى مستطيلات'],['اسحب لترسم مستطيل فيه رقم واحد، ومساحته قد الرقم','ارسم مستطيلاً يضم رقماً واحداً يساوي مساحته']],
schess:[150,['شطرنج لحالك','شطرنج منفرد'],['كل نقلة أكلة، ولازم يضل الملك','كل نقلة أسر حتى يبقى الملك'],['كل نقلة لازم تاكل. كل قطعة بتاكل مرتين بس، والملك بيضل للآخر','كل نقلة أسر، ولكل قطعة أسران فقط، ويبقى الملك أخيراً']],
rail:[75,['سكة الحجاز','سكة الحجاز'],['حوّل السكة، ووصّل كل قطار ع محطته','حوّل المسار ليصل كل قطار إلى محطته'],['كبّس ع التحويلة. كل قطار ع محطة لونه','اضغط التحويلة. كل قطار إلى محطة لونه']],
flock:[45,['كشّاش الحمام','سرب الحمام'],['لوين طايرة اللي بالنص؟ لا تطلّع بالباقي','إلى أين تتجه الحمامة الوسطى؟'],['كبّس جهة الحمامة اللي بالنص بس','اضغط اتجاه الحمامة الوسطى فقط']],
ops:[60,['شو الإشارة؟','ما العملية؟'],['زائد ولا ناقص؟ رجّع الإشارة الضايعة','أعد إشارة الحساب المفقودة'],['حطّ الإشارة اللي بتزبّط الحساب','ضع الإشارة التي تصحح المعادلة']],
bill:[75,['حساب السمّان','حساب البقّال'],['بيقول الأسعار بسرعة، وإنت بتجمع','أسعار تمر بسرعة، اجمعها'],['اجمع براسك، وبعدين اكتب المجموع','اجمع ذهنياً ثم اكتب المجموع']]},
make({rnd,range,grid,cell,near4,PC}){
const INK='#140c1c',now=()=>performance.now(),COL=[...PC,'#b868e8','#f07818','#fff6dc'];
// رسمة من أحرف، مع إطار غامق
const spr=(rows,pal,ol=.6)=>{let a='',b={};rows.split('/').forEach((l,y)=>[...l].forEach((k,x)=>{if(k=='.')return;a+=`M${x-ol} ${y-ol}h${1+ol*2}v${1+ol*2}h-${1+ol*2}z`;b[k]=(b[k]||'')+`M${x} ${y}h1.04v1.04h-1.04z`}));return `<path fill="${INK}" d="${a}"/>`+Object.entries(b).map(([k,d])=>`<path fill="${pal[k]||INK}" d="${d}"/>`).join('')};
const nums=(n,lo=0,dis=()=>'')=>`<div class="nums n5" dir="ltr">${range(n).map(i=>cell('n'+(i+lo),i+lo,dis(i+lo))).join('')}</div>`;
const say=t=>`<p class="bsy" role="status">${t||'&nbsp;'}</p>`;

// ناس القهوة: طربوش، شماغ، حجاب، بلا شي
const HEAD=['..rrrr../..rrrr../..rrrr../..ssss../..sksk../..ssss..','......../..wwww../.wwrww../.wssss../.wsksk../.wssss..','......../..bbbb../.bbbbb../.bssss../.bsksk../.bbsss..','......../..nnnn../..nnnn../..ssss../..sksk../..ssss..'];
const LEG=['..PPPP../..P..P../..P..P../..k..k..','..PPPP../...PP.../...PP.../...kk...'];
const BOD=['#1c5c80','#8c1430','#38783c','#c08830','#6848a0','#d8d0c0'];
const MAN=HEAD.map((h,i)=>LEG.map(l=>BOD.map((B,j)=>spr(`${h}/.BBBBBB./.BBBBBB./sBBBBBBs/.BBBBBB./.BBBBBB./${i==2?'.BBBBBB./.BBBBBB./.BBBBBB./..k..k..':l}`,{r:'#d8283c',w:'#fff6dc',b:'#48a8a0',n:'#4a2810',s:'#e8a878',B,P:'#3c3048'}))));
const SCENE=`<svg viewBox="0 0 200 104" class="scn_" shape-rendering="crispEdges" aria-hidden="true">${range(9).map(i=>`<path fill="${['#e0c08c','#4a3c48','#e0c08c','#a05840'][i%4]}" d="M0 ${i*9}h200v9H0z"/>`).join('')}<path fill="#d8c8a0" d="M0 81h200v23H0z"/><path fill="#a89878" d="M0 81h200v1.500H0zM0 92h200v1H0z"/><path fill="${INK}" d="M72 88V34h4v-8h6v-6h8v-4h20v4h8v6h6v8h4v54z"/><path fill="#fff6dc" d="M75 88V36h4v-7h6v-6h7v-4h16v4h7v6h6v7h4v52z"/><path fill="#2c1828" d="M81 88V40h4v-6h6v-5h18v5h6v6h4v48z"/><path fill="#ffcc33" d="M97 33h6v7h-6zM98 31h4v2h-4z"/><path fill="#8c1430" d="M81 82h38v6H81z"/><g id="bdp"></g></svg>`;

// فنجان مقلوب وخاتم
const CUP=spr('...cccccc.../..wwwwwwww../..wwwwwwww../.wwbwwbwwbw./.wbybbybbyb./.wwbwwbwwbw./.wwwwwwwwww./wwwwwwwwwwww/ccycycycycyc',{w:'#fff6dc',c:'#c89838',b:'#18808c',y:'#ffcc33'}),RNG=spr('...rr.../..rRRr../...rr.../..yyyy../.yy..yy./.y....y./.yy..yy./..yyyy..',{r:'#d8283c',R:'#ff9098',y:'#ffcc33'});
// حمامة من فوق، راسها لفوق
const BIRD=spr('.....oo...../....wwww..../....wwww..../...wwwwww.../..wwwwwwww../.wwwwwwwwww./wwwgwwwwgwww/wwg.wwww.gww/wg..wwww..gw/g....ww....g/....gwwg..../...gwwwwg...',{o:'#f07818',w:'#fff6dc',g:'#8898b0'});
const LOCO=c=>spr('................/...kk......cccc./...kk..yy..cwwc./...kk..yy..cwwc./.cccccccccccccc./.cCCCCCCCCCcccc./.cccccccccccccc./k.kkk.kkk..kkkk./..kyk.kyk..kyyk./..kkk.kkk..kkkk.',{c,C:'#ffffff66',w:'#bfe8ff',y:'#ffcc33',k:'#2c2434'});
const PIECE=Object.fromEntries(Object.entries({K:'....yy..../...yyyy.../....yy..../.pp.pp.pp./pppppppppp/pppppppppp/.pppppppp./..pppppp../..pppppp../.pppppppp.',Q:'....yy..../p..pppp..p/pp.pppp.pp/pppppppppp/.pppppppp./.pppppppp./..pppppp../...pppp.../..pppppp../.pppppppp.',R:'......../pp.pppp.pp/pppppppppp/.pppppppp./..pppppp../..pppppp../..pppppp../..pppppp../.pppppppp./pppppppppp',B:'....yy..../....pp..../...pppp.../..ppp.pp../..pp.ppp../..pppppp../...pppp.../....pp..../..pppppp../.pppppppp.',N:'....p.p.../...ppppp../..ppkpppp./.pppppppp./pppppppppp/pp..pppppp/...pppppp./..pppppp../..pppppp../.pppppppp.'}).map(([k,v])=>[k,[0,1].map(d=>spr(v,{p:k=='K'?'#d8283c':d?'#a89cb0':'#fff6dc',y:'#ffcc33',k:INK}))]));
const PNM={K:['ملك','ملك'],Q:['وزير','وزير'],R:['قلعة','قلعة'],B:['فيل','فيل'],N:['حصان','حصان']};

return {
bdoor(r){let S;const mk=()=>{const s=S={ph:'go',e:[],n:0,a:null},gap=Math.max(430,1000-r.lv*85),d=Math.max(750,1350-r.lv*70);let t=now()+900;
    for(let i=0;i<5+r.lv*2;i++){const into=s.n<1||Math.random()<(s.n>5?.4:.6);s.n+=into?1:-1;s.e.push({t,d,in:into,s:rnd(2)*2-1,h:rnd(4),b:rnd(6)});t+=gap*(r.lv>2&&Math.random()<.3?.35:.8+Math.random()*.5)}
    s.base=Math.max(0,s.n-rnd(5));r.later(()=>{if(S==s){s.ph='ask';r.draw()}},t+d-now()-gap*.4)};mk();
  r.frame(t=>{const g=$('#bdp');if(!g||S.ph!='go')return;g.innerHTML=S.e.map(e=>{const p=(t-e.t)/e.d;if(p<0||p>1)return'';const q=e.in?1-p:p,x=100+e.s*q*106,st=t/130&1;return `<g transform="translate(${(x-13).toFixed(1)} ${51+(q>.12?st:0)}) scale(2.6)">${MAN[e.h][st][e.b]}</g>`}).join('')});
  return{sol:()=>S.ph=='ask'?'n'+S.n:null,html:()=>`${SCENE}${S.ph=='go'?say(L('عم يفوتوا ويطلعوا… عدّ!','عُدّ الداخلين والخارجين…')):say(S.a==null?L('كم واحد ضلّ جوّا؟','كم شخصاً بقي في الداخل؟'):S.a==S.n?L('تمام! عدّاد الكهربا بيتعلّم منك.','أحسنت!'):`${L('كانوا','كانوا')} ${S.n}`)+nums(5,S.base,i=>S.a==null?'':i==S.n?'yes':i==S.a?'no':'')}`,
  on(v){if(S.ph!='ask'||S.a!=null||v[0]!='n')return;S.a=+v.slice(1);if(S.a==S.n)r.win(25+r.lv*10,mk);else{r.bad(10);r.later(()=>{mk();r.draw()},1300)}}}},

cups(r){let S;const T=[[3,1,4],[3,1,6],[4,1,6],[4,2,6],[5,2,7],[6,2,8]];
  const slot=(k,n)=>n<5?[(k+.5)*100/n,50]:[((k%3)+.5)*100/3+(k>2&&n==5?16.6:0),k<3?27:75];
  const pos=t=>{const p=range(S.n),o=[];let live;for(const w of S.w){if(t>=w.t+w.d)[p[w.a],p[w.b]]=[p[w.b],p[w.a]];else if(t>=w.t)live=w}
    p.forEach((s,c)=>o[c]=slot(s,S.n));if(live){const q=(t-live.t)/live.d,e=q*q*(3-2*q),A=slot(p[live.a],S.n),B=slot(p[live.b],S.n),h=Math.sin(Math.PI*q)*(S.n<5?26:14);for(const [c,f,g,z] of [[live.a,A,B,-1],[live.b,B,A,1]])o[c]=[f[0]+(g[0]-f[0])*e,f[1]+(g[1]-f[1])*e+z*h]}return o};
  const mk=()=>{const [n,k,m]=T[Math.min(5,r.lv)],s=S={n,w:[],ph:'show',up:new Set(),miss:null},sp=Math.max(230,560-r.lv*45);s.r=new Set(shuffle(range(n)).slice(0,k));s.up=new Set(s.r);let t=now()+2100,la,lb;
    for(let i=0;i<m+Math.max(0,r.lv-5);i++){let a,b;do{a=rnd(n);b=rnd(n)}while(a==b||a==la&&b==lb||a==lb&&b==la);la=a;lb=b;s.w.push({t,d:sp,a,b});t+=sp+60}
    r.later(()=>{if(S==s){s.up.clear();s.ph='mix';r.draw()}},1600);r.later(()=>{if(S==s){s.ph='ask';r.draw()}},t-now()+80)};mk();
  r.frame(t=>{if(S.ph!='mix')return;const p=pos(t);$$('.cps button').forEach((b,i)=>{b.style.left=p[i][0]+'%';b.style.top=p[i][1]+'%'})});
  return{sol:()=>S.ph=='ask'?[...S.r].find(c=>!S.up.has(c))??null:null,html:()=>{const p=pos(now());return `<div class="cps" dir="ltr" style="--w:${S.n<5?84/S.n:27}%">${range(S.n).map(i=>cell(i,`${S.up.has(i)&&S.r.has(i)?`<svg viewBox="-1 -1 10 10" class="rg_">${RNG}</svg>`:''}<svg viewBox="-1 -1 14 11" class="cu_ ${S.up.has(i)?'up':''}">${CUP}</svg>`,S.miss==i?'bad':'',`left:${p[i][0]}%;top:${p[i][1]}%`,L('فنجان','فنجان')+' '+(i+1))).join('')}</div>`+say(S.ph=='show'?(S.r.size>1?L('احفظ وين الخاتمين','احفظ مكان الخاتمين'):L('احفظ وين الخاتم','احفظ مكان الخاتم')):S.ph=='mix'?L('لاحقه بعينك…','تابعه بعينك…'):S.ph=='ask'?L('وين الخاتم؟','أين الخاتم؟')+(S.r.size>1?` <b>${[...S.r].filter(c=>S.up.has(c)).length}/${S.r.size}</b>`:''):S.miss!=null?L('راحت عليك! الإيد أسرع من العين.','للأسف!'):L('عينك صقر!','أحسنت!'))},
  on(v){v=+v;if(S.ph!='ask'||S.up.has(v)||!(v<S.n))return;S.up.add(v);if(S.r.has(v)){Core.snd('tap');if([...S.r].every(c=>S.up.has(c))){S.ph='end';r.win(35+r.lv*12,mk)}}else{S.miss=v;S.ph='end';S.r.forEach(c=>S.up.add(c));r.bad(10);r.later(()=>{mk();r.draw()},1500)}}}},

spot(r){const POOL='day ear place war kon brj xp ram ton quick wsaid ladder taboo fore draw prov ridd time five rather story cats lights flags catch snake mpin salfe wheel buzz tawla city'.split(' ');let q,seen,nw,b,ph,a;
  const turn=()=>{if(!q.length)return mk();nw=q.pop();b=shuffle([nw,...shuffle(seen).slice(0,19)]);ph='ask';a=null},mk=()=>{q=shuffle(POOL);seen=q.splice(0,3);b=seen.slice();ph='show';a=null;const s=seen;r.later(()=>{if(seen==s){turn();r.draw()}},2000)};mk();
  return{sol:()=>ph=='ask'&&a==null?nw:null,html:()=>grid(b.length==3?3:b.length<5?2:b.length<10?3:b.length<17?4:5,b.map(k=>cell(k,ico8(k),a==null?'':k==nw?'yes':k==a?'no':'')),'spt')+say(ph=='show'?L('احفظ هدول…','احفظ هذه…'):`${L('شفت لهلق','رأيت حتى الآن')} <b>${seen.length}</b>`),
  on(v){if(ph!='ask'||a!=null||!b.includes(v))return;a=v;const ok=v==nw;ok?r.add(8+seen.length):r.bad(10);seen.push(nw);r.later(()=>{turn();r.draw()},ok?260:1300)}}},

trio(r){const ALL=range(27),at=c=>[c%3,(c/3|0)%3,c/9|0],bad=l=>{const m=l.map(at);return range(3).find(i=>new Set(m.map(x=>x[i])).size==2)},find=b=>{for(let i=0;i<b.length;i++)for(let j=0;j<i;j++)for(let k=0;k<j;k++)if(bad([b[i],b[j],b[k]])==null)return[i,j,k]};
  let b,sel=[],msg='',lock=0;const fill=keep=>{let o;do{const rest=shuffle(ALL.filter(c=>!b?.includes(c)));o=keep?b.map((c,i)=>keep.includes(i)?rest.pop():c):shuffle(ALL).slice(0,9)}while(!find(o));b=o;sel=[]};fill();
  const SH=['M8 0l2.300 5.700L16 8l-5.700 2.300L8 16l-2.300-5.700L0 8l5.700-2.300z','M0 2h16v12H0z','M8 0a8 8 0 1 0 8 8 6.500 6.500 0 0 1-8-8z'],CC=['#d8283c','#18808c','#e09818'];
  const pic=c=>{const [k,s,n]=at(c);return `<svg viewBox="0 0 56 56" aria-hidden="true">${range(n+1).map(i=>{const [x,y]=[[[20,20]],[[8,20],[32,20]],[[20,6],[7,31],[33,31]]][n][i];return `<path transform="translate(${x} ${y})" d="${SH[s]}" fill="${CC[k]}" stroke="${INK}" stroke-width="1.600"/>`}).join('')}</svg>`};
  const NM=[['اللون','اللون'],['الشكل','الشكل'],['العدد','العدد']],lbl=c=>{const [k,s,n]=at(c);return `${n+1} ${['نجمة','مربع','هلال'][s]} ${['أحمر','أزرق','أصفر'][k]}`};
  return{sol:()=>{if(lock)return null;const s=find(b);return sel.find(i=>!s.includes(i))??s.find(i=>!sel.includes(i))},html:()=>grid(3,b.map((c,i)=>cell(i,pic(c),sel.includes(i)?(lock?'yes':'pk'):'','',lbl(c))),'tri_')+say(msg),
  on(v){v=+v;if(lock||b[v]==null)return;Core.snd('tap');if(sel.includes(v)){sel=sel.filter(x=>x!=v);return}sel.push(v);msg='';if(sel.length<3)return;const w=bad(sel.map(i=>b[i]));
    if(w==null){lock=1;r.add(30);r.lv++;msg=L('ركبت!','أحسنت!');const s=sel;r.later(()=>{lock=0;msg='';fill(s);r.draw()},500)}else{r.bad(10);msg=`${L(...NM[w])}: ${L('تنين متل بعض وواحد لأ','اثنان متطابقان والثالث مختلف')}`;sel=[]}}}},

bulls(r){let s,h,c,end;const mk=()=>{s=shuffle(range(10)).slice(0,r.lv?4:3);h=[];c=[];end=0};mk();
  return{sol:()=>end?null:c.some((d,i)=>d!=s[i])?'x':'n'+s[c.length],html:()=>`<div class="gsl" dir="ltr">${range(10).map(i=>{const g=h[i];return `<div class="${g?'':'em_'}"><small>${i+1}</small><b>${g?g.d.join(''):''}</b><span ${g?`aria-label="${g.y} ${L('بمحلّه','في مكانه')}، ${g.m} ${L('موجود','موجود')}"`:''}>${g?'<i class="y"></i>'.repeat(g.y)+'<i class="m"></i>'.repeat(g.m)+(g.y+g.m?'':'—'):''}</span></div>`}).join('')}</div>
<div class="cod" dir="ltr">${s.map((d,i)=>`<b class="${end?end>1?'yes':'no':i==c.length?'pk':''}">${end?d:c[i]??''}</b>`).join('')}${cell('x','⌫','','',L('امسح','امسح'))}</div>`+nums(10,0,i=>c.includes(i)?'dn':''),
  on(v){if(end)return;if(v=='x'){c.pop();Core.snd('tap');return}const d=+v.slice(1);if(c.includes(d))return;c.push(d);Core.snd('tap');if(c.length<s.length)return;const y=c.filter((x,i)=>x==s[i]).length;h.push({d:c,y,m:c.filter(x=>s.includes(x)).length-y});c=[];
    if(y==s.length){end=2;r.win(Math.max(40,150-h.length*12)+r.lv*10,mk)}else if(h.length>9){end=1;r.bad(0);r.later(()=>{mk();r.draw()},1800)}}}},

knot(r){let n,S,P,dot,cur,won,drag=0;const mk=()=>{n=r.lv<2?5:r.lv<5?6:7;won=0;cur=null;let h=range(n*n).map(i=>{const y=i/n|0;return y%2?y*n+n-1-i%n:i});
    const k=n-(r.lv<1?1:0);let ok=0;for(let t=0;t<300&&!ok;t++){for(let i=0;i<n*n*(t?1:12);i++){if(rnd(2))h.reverse();const e=h[h.length-1],w=pick(near4(e,n).filter(x=>x!=h[h.length-2])),j=h.indexOf(w);h=[...h.slice(0,j+1),...h.slice(j+1).reverse()]}
      const cut=shuffle(range(n*n-1).map(i=>i+1)).slice(0,k-1).sort((a,b)=>a-b);S=[0,...cut].map((a,i)=>h.slice(a,cut[i]??n*n));ok=S.every(s=>s.length>2&&!near4(s[0],n).includes(s[s.length-1]))}
    if(!ok)S=range(n).map(y=>range(n).map(x=>y*n+x));const col=shuffle(range(7));dot={};P=S.map(()=>[]);S.forEach((s,i)=>{s.c=COL[col[i]];dot[s[0]]=dot[s[s.length-1]]=i})};mk();
  const done=i=>P[i].length>1&&dot[P[i][P[i].length-1]]==i,left=()=>n*n-new Set([...P.flat(),...Object.keys(dot).map(Number)]).size;
  const XY=v=>`${v%n*10+5} ${(v/n|0)*10+5}`,over=()=>P.map((p,i)=>p.length>1?`<path d="M${p.map(XY).join('L')}" stroke="${INK}" stroke-width="5"/><path d="M${p.map(XY).join('L')}" stroke="${S[i].c}" stroke-width="3.400"/>`:'').join('')+Object.entries(dot).map(([v,i])=>`<circle cx="${v%n*10+5}" cy="${(v/n|0)*10+5}" r="3.400" fill="${S[i].c}" stroke="${INK}" stroke-width=".9"/>${cur==i&&!done(i)?`<circle cx="${v%n*10+5}" cy="${(v/n|0)*10+5}" r="1.200" fill="${INK}"/>`:''}`).join('');
  const step=v=>{if(won||!(v>=0&&v<n*n))return;const d=dot[v],p=P[cur],fin=cur!=null&&done(cur);
    if(p?.length&&!(fin&&d==cur&&!drag)){const i=p.indexOf(v);if(i>=0){p.length=i+1;return}const e=p[p.length-1];if(!fin&&near4(e,n).includes(v)&&(d==null||d==cur)){P.forEach((q,j)=>{const k=q.indexOf(v);if(j!=cur&&k>=0)q.length=k});p.push(v);Core.snd('tap');if(P.every((_,j)=>done(j))&&!left()){won=1;r.win(n*n*2+r.lv*8,mk)}return}}
    if(drag)return;if(d!=null){cur=d;P[d]=[v];return}const o=P.findIndex(q=>q.includes(v));if(o>=0){cur=o;P[o].length=P[o].indexOf(v)+1}};
  const paint=()=>{const g=$('.br .ov_');if(g)g.innerHTML=over()};
  return{gen:()=>({n,S}),sol:()=>{if(won)return null;for(let i=0;i<S.length;i++){const s=S[i],p=P[i];if(p.length==s.length&&(p.every((x,k)=>x==s[k])||p.every((x,k)=>x==s[s.length-1-k])))continue;return cur==i&&p.length&&p.length<s.length&&p.every((x,k)=>x==s[k])?s[p.length]:s[0]}return null},
  html:()=>`<div class="lay drg">${grid(n,range(n*n).map(i=>cell(i,'','','',`${(i/n|0)+1}-${i%n+1}`)),'kn__')}<svg class="ov_" viewBox="0 0 ${n*10} ${n*10}" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${over()}</svg></div>`+say(won?L('ولا عقدة!','أحسنت!'):P.every((_,j)=>done(j))?`${L('ضلّ خانات فاضية','بقيت خانات فارغة')}: <b>${left()}</b>`:`${L('خيطان','خيوط')} <b>${P.filter((_,j)=>done(j)).length}/${S.length}</b>`),
  on(v){step(+v)},dn(v){step(+v);drag=1;paint()},mv(v){step(+v);paint()},up(){drag=0}}},

shik(r){let n,S,cl,R,pd,won,lv_;const mk=()=>{n=[4,5,5,6,6,7][Math.min(5,r.lv)];won=0;pd=lv_=null;R=[];const mx=n<5?6:n<6?8:9;
    for(let t=0;t<4000;t++){const g=Array(n*n).fill(-1);S=[];let ok=1;for(let i=0;i<n*n&&ok;i++){if(g[i]>=0)continue;const x=i%n,y=i/n|0,o=[];for(let h=1;y+h<=n;h++)for(let w=1;x+w<=n;w++){if(w*h<2||w*h>mx)continue;let f=1;for(let a=0;a<h;a++)for(let b=0;b<w;b++)if(g[(y+a)*n+x+b]>=0)f=0;if(f)o.push([w,h])}
        if(!o.length){ok=0;break}const [w,h]=pick(o);for(let a=0;a<h;a++)for(let b=0;b<w;b++)g[(y+a)*n+x+b]=S.length;S.push([x,y,x+w-1,y+h-1])}if(ok)break;S=null}
    S=S||range(n).map(y=>[0,y,n-1,y]);cl={};S.forEach(q=>cl[(q[1]+rnd(q[3]-q[1]+1))*n+q[0]+rnd(q[2]-q[0]+1)]=ar(q))};
  const ar=q=>(q[2]-q[0]+1)*(q[3]-q[1]+1),box=(a,b)=>[Math.min(a%n,b%n),Math.min(a/n|0,b/n|0),Math.max(a%n,b%n),Math.max(a/n|0,b/n|0)],has=(q,v)=>v%n>=q[0]&&v%n<=q[2]&&(v/n|0)>=q[1]&&(v/n|0)<=q[3],hit=(p,q)=>p[0]<=q[2]&&q[0]<=p[2]&&p[1]<=q[3]&&q[1]<=p[3];
  const good=q=>{const k=Object.keys(cl).filter(v=>has(q,+v));return k.length==1&&cl[k[0]]==ar(q)};mk();
  const put=q=>{if(ar(q)<2)return;R=R.filter(p=>!hit(p,q));R.push(q);Core.snd('tap');if(R.every(good)&&R.reduce((s,q)=>s+ar(q),0)==n*n){won=1;r.win(n*n*2+r.lv*8,mk)}};
  const rc=(q,f,o)=>`<rect x="${q[0]*10+.7}" y="${q[1]*10+.7}" width="${(q[2]-q[0]+1)*10-1.400}" height="${(q[3]-q[1]+1)*10-1.400}" fill="${f}" fill-opacity="${o}" stroke="${f}" stroke-width="1.100"/>`,over=()=>R.map(q=>rc(q,good(q)?'#1c8c3c':'#d8283c',.38)).join('')+(lv_?rc(lv_,'#2858c8',.35):pd!=null?rc(box(pd,pd),'#2858c8',.35):''),paint=()=>{const g=$('.br .ov_');if(g)g.innerHTML=over()};
  return{gen:()=>({n,S,cl}),sol:()=>{if(won)return null;const q=S.find(q=>!R.some(p=>p.join()==q.join())),a=q[1]*n+q[0],b=q[3]*n+q[2];return pd==a?b:a},html:()=>`<div class="lay drg">${grid(n,range(n*n).map(i=>cell(i,cl[i]?`<b>${cl[i]}</b>`:'','','',`${(i/n|0)+1}-${i%n+1}${cl[i]?': '+cl[i]:''}`)),'sk_')}<svg class="ov_" viewBox="0 0 ${n*10} ${n*10}" aria-hidden="true">${over()}</svg></div>`+say(won?L('كل واحد أخد حقّه!','أحسنت!'):lv_?`<b>${ar(lv_)}</b> ${L('متر','متر')}`:pd!=null?L('كبّس ع الزاوية التانية','اضغط الزاوية المقابلة'):`${L('ضلّ','بقي')} <b>${n*n-R.reduce((s,q)=>s+ar(q),0)}</b> ${L('متر','متر')}`),
  on(v){v=+v;if(won||!(v>=0&&v<n*n))return;if(pd!=null){const q=box(pd,v);pd=null;put(q);return}const o=R.findIndex(q=>has(q,v));if(o>=0&&!(R.length&&S.some(q=>q[1]*n+q[0]==v)&&!good(R[o]))){R.splice(o,1);Core.snd('tap');return}if(o>=0)R.splice(o,1);pd=v;Core.snd('tap')},
  dn(v){if(won)return;pd=+v;lv_=box(pd,pd);paint()},mv(v){if(won||pd==null)return;lv_=box(pd,+v);paint();const s=$('.br .bsy');if(s)s.innerHTML=`<b>${ar(lv_)}</b> ${L('متر','متر')}`},up(){const q=lv_;pd=lv_=null;if(q&&!won)put(q)}}},

schess(r){let n,I,B,sel,sol,log,won,msg;const D={K:[[0,1],[1,0],[1,1],[1,-1]],R:[[0,1],[1,0]],B:[[1,1],[1,-1]],Q:[[0,1],[1,0],[1,1],[1,-1]],N:[[1,2],[2,1],[1,-2],[2,-1]]};
  const reach=(t,a,b,occ)=>{const dx=b%n-a%n,dy=(b/n|0)-(a/n|0);for(const [x,y] of D[t])for(const s of [1,-1])for(let k=1;k<(t=='K'||t=='N'?2:n);k++){const X=x*s*k,Y=y*s*k;if(X==dx&&Y==dy)return true;const c=[a%n+X,(a/n|0)+Y];if(c[0]<0||c[1]<0||c[0]>=n||c[1]>=n||occ(c[1]*n+c[0]))break}return false};
  const reset=()=>{B=I.map(p=>({...p,u:0}));sel=null;log=[]},mk=()=>{n=r.lv<4?4:5;const k=Math.min(3+r.lv,9);won=0;msg='';for(;;){const P=[{t:'K',s:rnd(n*n),u:0}];sol=[];for(let t=0;t<200&&P.length<k;t++){const p=pick(P.filter(x=>x.u<2));if(!p)break;const occ=q=>P.some(x=>x!=p&&x.s==q),c=range(n*n).filter(q=>q!=p.s&&!occ(q)&&reach(p.t,q,p.s,occ));if(!c.length)continue;const to=p.s;p.s=pick(c);p.u++;P.push({t:pick([...'RRBBNNNQ']),s:to,u:0});sol.unshift([p.s,to])}if(P.length==k){I=P.map(({t,s})=>({t,s}));break}}reset()};mk();
  const can=(p,q)=>p!=q&&p.u<2&&q.t!='K'&&reach(p.t,p.s,q.s,v=>B.some(x=>x.s==v));
  return{gen:()=>({n,I,sol}),sol:()=>{if(won||msg)return null;if(log.some((m,i)=>m.join()!=sol[i].join()))return'r';const m=sol[log.length];return sel?.s==m[0]?m[1]:m[0]},
  html:()=>grid(n,range(n*n).map(i=>{const p=B.find(x=>x.s==i);return cell(i,p?`<svg viewBox="-1 -1 12 12" aria-hidden="true">${PIECE[p.t][p.u>1?1:0]}</svg><em>${p.u<2?'<i></i>'.repeat(2-p.u):''}</em>`:'',`${(i%n+(i/n|0))%2?'dk':''} ${sel&&p==sel?'pk':sel&&p&&can(sel,p)?'can':''}`,'',p?L(...PNM[p.t]):L('فاضي','فارغ'))}),'chs')+`<div class="rowc">${say(msg||(won?L('كش ملك ع الوحدة!','أحسنت!'):`${L('ضلّ','بقي')} <b>${B.length}</b> · ${L('النقطة: أكلة باقية','النقطة: أسر متبقٍّ')}`))}${cell('r',L('من الأول','إعادة'))}</div>`,
  on(v){if(won||msg)return;if(v=='r'){reset();Core.snd('tap');return}const p=B.find(x=>x.s==+v);if(sel&&p&&can(sel,p)){log.push([sel.s,p.s]);B=B.filter(x=>x!=p);sel.s=p.s;sel.u++;Core.snd('tap');if(B.length==1){won=1;sel=null;r.win(I.length*15+r.lv*5,mk);return}if(sel.u>1)sel=null;if(!B.some(a=>B.some(b=>can(a,b)))){msg=L('علقت! ما ضلّ أكلات.','لا توجد نقلات متبقية.');r.bad(5);r.later(()=>{msg='';reset();r.draw()},1300)}return}
    sel=p&&p!=sel&&p.u<2?p:null;Core.snd('tap')}}},

rail(r){let n,sw,T,ok=0,col,nx,last=null;const W=320,X=i=>W-(i+.62)*W/n,Y0=70,Y1=140,mk=()=>{n=3+Math.min(2,r.lv);sw=Array(n-1).fill(0);T=[];col=shuffle(range(5)).slice(0,n);nx=0};mk();
  const xy=t=>t.k==null?[W+14-t.s,Y0]:[X(t.k),Y0+t.y],tr=()=>T.map(t=>{const [x,y]=xy(t);return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) ${t.k==null?'':'rotate(-90)'} scale(1.900) translate(-8 -9)">${LOCO(COL[t.c])}</g>`}).join('');
  r.frame(t=>{const dt=Math.min(60,t-(last??t));last=t;nx-=dt;if(nx<=0){T.push({c:rnd(n),s:0,i:0});const q=T[T.length-1];q.g=q.c;q.c=col[q.g];nx=Math.max(1250,2900-ok*75)}
    const v=dt*(48+Math.min(40,ok*1.6))/1000;let ch=0;T=T.filter(q=>{if(q.k!=null){q.y+=v;if(q.y<Y1-Y0-8)return true;ch=1;if(q.g==q.k){ok++;r.add(15)}else r.bad(5);return false}q.s+=v;if(W+14-q.s<=X(q.i)){if(q.i==n-1||sw[q.i]){q.k=q.i;q.y=0}else q.i++}return true});
    if(ch){const lv=ok>=14?2:ok>=5?1:0;if(lv!=r.lv){r.lv=lv;mk()}return r.draw()}const g=$('#rlt');if(g)g.innerHTML=tr()});
  const line=(d,on)=>`<path d="${d}" stroke="${INK}" stroke-width="13"/><path d="${d}" stroke="#7a4a20" stroke-width="11" stroke-dasharray="3 5"/><path d="${d}" stroke="${on?'#ffe08c':'#75788c'}" stroke-width="5"/><path d="${d}" stroke="#2c2434" stroke-width="2.200"/>`;
  return{sol:()=>{const by={};for(const q of T)if(q.k==null&&by[q.i]==null)by[q.i]=q;for(const i in by){if(i>=n-1)continue;const w=by[i].g==i?1:0;if(sw[i]!=w)return i}return null},
  html:()=>`<div class="lay ral" dir="ltr"><svg viewBox="0 0 ${W} 196" fill="none" aria-hidden="true"><path fill="#e0c08c" d="M0 0h${W}v196H0z"/><path fill="#c8a468" d="M0 98h40v4H0zM120 112h50v4h-50zM250 100h44v4h-44zM0 184h${W}v12H0z"/>${range(n).map(i=>line(`M${X(i)} ${Y0}V${Y1}`,i==n-1||sw[i])).join('')}${line(`M${W} ${Y0}H${X(0)}`,1)}${range(n-1).map(i=>line(`M${X(i)} ${Y0}H${X(i+1)-(i==n-2?6:0)}`,!sw[i])).join('')}
${range(n).map(i=>`<g transform="translate(${X(i)-22} ${Y1-4})"><path fill="${INK}" d="M-2 10L22-4 46 10v44H-2z"/><path fill="${COL[col[i]]}" d="M2 11L22-1 42 11z"/><path fill="#fff6dc" d="M2 13h40v38H2z"/><path fill="${COL[col[i]]}" d="M2 13h40v7H2z"/><path fill="${INK}" d="M15 51V31h3v-3h8v3h3v20zM6 28h5v9H6zM33 28h5v9h-5z"/></g>`).join('')}<g id="rlt">${tr()}</g></svg>
${sw.map((s,i)=>cell(i,`<svg viewBox="0 0 10 10" aria-hidden="true"><path d="${s?'M4 1h2v4h2.500L5 9 1.500 5H4z':'M9 4v2H5v2.500L1 5l4-3.500V4z'}" fill="${INK}"/></svg>`,s?'on_':'',`left:${X(i)/W*100}%;top:${29/196*100}%`,`${L('تحويلة','تحويلة')} ${i+1}: ${s?L('نزول','نزول'):L('دغري','مستقيم')}`)).join('')}</div>`+say(`${L('وصلوا','وصلت')} <b>${ok}</b>`),
  on(v){if(sw[v]==null)return;sw[v]^=1;Core.snd('tap')}}},

flock(r){let c,o,lay,sh;const K='urdl',mk=()=>{c=rnd(4);const m=Math.random(),f=m<.3?c:m<.75?(c+2)%4:(c+1+rnd(2)*2)%4;lay=pick(r.n>90?['row','col','x','v']:['row','col']);o=range(5).map(i=>i==2?c:r.n>150&&rnd(3)==0?rnd(4):f);sh=[rnd(17)-8,rnd(9)-4]};mk();
  const P={row:[[-64,0],[-32,0],[0,0],[32,0],[64,0]],col:[[0,-54],[0,-27],[0,0],[0,27],[0,54]],x:[[-32,-30],[32,-30],[0,0],[-32,30],[32,30]],v:[[-60,30],[-30,15],[0,0],[30,15],[60,30]]};
  return{sol:()=>K[c],html:()=>`<svg class="flk" viewBox="-100 -75 200 150" aria-hidden="true"><path fill="#58a8e0" d="M-100-75h200V75h-200z"/><path fill="#88c8f0" d="M-100 20h200v55h-200z"/><path fill="#fff6dc" d="M-90-60h34v5h6v5h-46v-5h6zM52-50h28v5h6v5H46v-5h6zM-84 46h30v5h6v5h-42v-5h6z"/><path fill="#a08058" d="M-100 66h200v9h-200z"/><path fill="#fff6dc" d="M54 40h10v26H54zM52 36h14v5H52zM57 30h4v7h-4z"/><g class="drf">${P[lay].map(([x,y],i)=>`<g transform="translate(${x+sh[0]} ${y+sh[1]}) rotate(${o[i]*90}) scale(1.900) translate(-6 -6)">${BIRD}</g>`).join('')}</g></svg><div class="pad" dir="ltr">${[['u','▲','فوق'],['l','◀','يسار'],['d','▼','تحت'],['r','▶','يمين']].map(([d,s,l])=>cell(d,s,'',`grid-area:${d}`,l)).join('')}</div>`,
  on(v){if(!K.includes(v))return;v==K[c]?r.add(10):r.bad(10);mk()}}},

ops(r){const O=['+','−','×','÷'],f=(a,o,b)=>o==0?a+b:o==1?a-b:o==2?a*b:b&&a%b==0?a/b:NaN,ev=(x,o)=>o.length<2?f(x[0],o[0],x[1]):o[1]>1&&o[0]<2?f(x[0],o[0],f(x[1],o[1],x[2])):f(f(x[0],o[0],x[1]),o[1],x[2]);
  let x,o,t,s,no=0,lock=0;const all=k=>k<2?range(4).map(i=>[i]):range(16).map(i=>[i%4,i/4|0]);
  const mk=()=>{const k=no<6?1:2,m=k<2?6+no*2:9;for(;;){o=pick(all(k));x=range(k+1).map(()=>1+rnd(m));if(k<2&&o[0]==3)x[0]=x[1]*(1+rnd(9));t=ev(x,o);if(!(t>=0&&t<200)||x.includes(1)&&rnd(4))continue;if(all(k).filter(q=>ev(x,q)==t).length==1)break}s=[]};mk();
  return{sol:()=>lock?null:s.some((v,i)=>v!=o[i])?null:'o'+o[s.length],html:()=>`<div class="eq_" dir="ltr">${x.map((v,i)=>`<b>${v}</b>${i<o.length?`<i class="${lock?'yes':i==s.length?'pk':''}">${s[i]!=null?O[s[i]]:''}</i>`:''}`).join('')}<b>=</b><b class="t_">${t}</b></div><div class="nums op_" dir="ltr">${O.map((q,i)=>cell('o'+i,q,'','',['زائد','ناقص','ضرب','تقسيم'][i])).join('')}</div>`+say(o.length>1?L('الضرب والتقسيم قبل الجمع والطرح','الضرب والقسمة أولاً'):''),
  on(v){if(lock||v[0]!='o')return;s.push(+v[1]);if(s.length<o.length)return Core.snd('tap');if(ev(x,s)==t){r.add(o.length>1?30:12);no++;lock=1;r.later(()=>{lock=0;mk();r.draw()},280)}else{r.bad(10);s=[]}}}},

bill(r){const IT='بندورة خيار بصل ليمون خبز لبنة زيتون شاي سكر رز عدس نعنع بيض جبنة صابون بقدونس'.split(' ');let S;
  const mk=()=>{const k=3+Math.min(5,r.lv>>1),s=S={l:shuffle(IT).slice(0,k).map(t=>[t,1+rnd(6+r.lv*3)]),i:-1,c:'',a:null},g=Math.max(620,1250-r.lv*80);s.t=s.l.reduce((q,x)=>q+x[1],0);for(let i=0;i<=k;i++)r.later(()=>{if(S==s){s.i=i;if(i<k)Core.snd('tap');r.draw()}},700+i*g)};mk();
  return{sol:()=>S.i<S.l.length||S.a!=null?null:'n'+String(S.t)[S.c.length],html:()=>{const go=S.i<S.l.length,x=S.l[S.i];return `<div class="tick_" ${go?'':'dir="ltr"'}>${go?(x?`<small>${x[0]}</small><b class="${S.i%2?'':'z_'}">${x[1]}</b>`:`<small>${L('جاهز؟','جاهز؟')}</small><b>…</b>`):`<small>${S.a==null?L('المجموع؟','المجموع؟'):S.a?L('مظبوط!','صحيح!'):`<span dir="ltr">${S.l.map(x=>x[1]).join(' + ')}</span>`}</small><b class="${S.a==null?'':S.a?'yes':'no'}">${S.a===false?S.t:S.c||'؟'}</b>`}</div>`+nums(10,0,()=>go||S.a!=null?'dn':'')+`<div class="nums op_">${cell('x',L('امسح','امسح'),go||S.a!=null?'dn':'')}</div>`},
  on(v){if(S.i<S.l.length||S.a!=null)return;if(v=='x'){S.c=S.c.slice(0,-1);return}S.c+=v.slice(1);Core.snd('tap');const t=String(S.t);if(S.c.length<t.length)return;S.a=S.c==t;if(S.a)r.win(20+S.l.length*5+r.lv*3,mk);else{r.bad(5);r.later(()=>{mk();r.draw()},1700)}}}}
}}};
Object.assign(ICO,Object.fromEntries(`bdoor ..wwww../.wkkkkw./wkkkkkkw/wkkrrkkw/wkkookkw/wkbbbbkw/wkkbbkkw/wkkbbkkw
cups ......../.wwwwww./.wbwwbw./.wwbbww./wwwwwwww/......../..yyyy../..y..y..
spot rrr.bbb./rrr.bbb./rrr.bbb./......../ggg.yyy./ggg.yry./ggg.yyy./........
trio ww......./wrw...../www.ww../...wbbw./...wbbw./ww..ww../wyyw..../ww......
bulls ..yyyy../.yy..yy./.yy..yy./cccccccc/cc.kk.cc/cc.kk.cc/ccckkccc/cccccccc
knot rr....bb/r......b/r.yyyy.b/r.y..y.b/r.y..y.b/r....y.b/rrrr.y.b/......bb
shik ggggyyyy/gwggywyy/ggggyyyy/kkkkkkkk/bbbbbbbb/bbwbbbbb/bbbbbbbb/bbbbbbbb
schess ...yy.../..yyyy../...yy.../r.rrrr.r/rrrrrrrr/.rrrrrr./..rrrr../.rrrrrr.
rail .kk...../.kk..rrr/.kk..rwr/rrrrrrrr/ryyyyyrr/rrrrrrrr/kwk.kwk./kkk.kkk.
flock ....oo../...www../w..www../ww.www../wwwwwww./.wwwww../..www.../.ww.....
ops ..g...../..g...../ggggg.../..g...../..g..rrr/......../.....rrr/........
bill wwwwww../wkkkkw../wwwwww../wkkkkw../wwwwwwyy/wkkkwyyy/wwwwwyyy/ww.ww.yy`.split('\n').map(l=>{const[k,v]=l.split(' ');return[k,v.replace(/\//g,'\n')]})));
