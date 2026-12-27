// ---------- طاولة الطرنيب: الرسم مشترك بين اللعب ضد شلّة القهوة والسهرة الأونلاين ----------
const CardT=(()=>{
const BOTS=['أبو صطيف','أبو عبدو','أم زكي','أبو مروان'];
const NM={tr:['طرنيب','طرنيب'],t41:['طرنيب 41','طرنيب 41'],tx:['تركس','تركس'],cx:['تركس كومبلكس','تركس كومبلكس']};
const eng=m=>m=='tx'||m=='cx'?Trx:Trn;
const card=(c,cls='',at='')=>`<${at?'button':'span'} class="cd ${cls}" ${at} aria-label="${CardArt.name(c)}">${CardArt.inner(c)}</${at?'button':'span'}>`;
const suit=k=>`<span class="sx">${CardArt.pip(k)} ${L(...CardArt.SN[k])}</span>`;
const sg=n=>`<b dir="ltr">${n>0?'+':''}${n}</b>`;
// ===== الطاولة: خشب مطعّم، وجوه، والورق اللي نزل =====
let rv=null,rk='';                 // مراجعة اللطوش: رقم اللطش المفتوحة
// ورقة مجهّزة قبل الدور: بترفع شوي، وبتنزل لحالها أول ما يوصل الدور
let rdy=null,dk='',fly=null;
const pre=(v,me)=>{if(me<0||!['play','trick'].includes(v.ph)||v.turn==me&&v.ph=='play')return null;
  return new Set(v.ph=='play'&&v.trick.length&&!v.trick.some(([p])=>p==me)?eng(v.m).legal({...v,hands:{[me]:v.hand}},me):v.hand)};
const fresh=(v,act)=>{const k=act+v.m+v.n;if(k!=dk){dk=k;rdy=fly=null}if(!v.hand.includes(rdy))rdy=null;if(!v.hand.includes(fly))fly=null};
const lift=()=>$$('.hnd .cd').forEach(b=>b.classList.toggle('up_',[rdy,fly].includes(+b.dataset.c)));
A.rdy=v=>{rdy=rdy==+v?null:+v;lift()};
// بتنادى قبل الرسم. play: كيف منلعب الورقة
const auto=(v,me,act,play)=>{fresh(v,act);const ok=can(v,me);if(rdy==null||fly!=null)return false;const c=rdy,al=ok||pre(v,me);
  if(al&&!al.has(c)){rdy=null;Core.toast(L('الورقة اللي جهّزتها ما بتزبط هون، نقّي غيرها','الورقة المجهّزة لا تصلح هنا، اختر غيرها'));return false}
  if(!ok)return false;rdy=null;fly=c;setTimeout(()=>{if(fly!=c)return;fly=null;play(c)},120);return true};
const TP=c=>`<svg class="bk_" viewBox="0 0 10 14" shape-rendering="crispEdges" aria-hidden="true"><path fill="#140c1c" d="M0 0h10v14H0z"/><path fill="#fff6dc" d="M1 1h8v12H1z"/><path fill="#d8283c" d="M2 2h6v10H2z"/><path fill="#ffcc33" d="M4 5h2v1h1v2H6v1H4V8H3V6h1z"/></svg>`;
const table=(v,me,names,act,o)=>{
  const base=me<0?0:me,rel=p=>(p-base+4)%4,at=r=>(base+r)%4,nm=p=>esc(names[p]);
  fresh(v,act);const ahead=pre(v,me);
  const key=v.n+'|'+v.won.join()+v.ph.replace(/trick|play/,'');if(key!=rk){rk=key;rv=null}
  const pile=(t,w)=>t.map(([p,c])=>card(c,`t${rel(p)} ${p==w?'win':''}`)).join('');
  const seat=r=>{const p=at(r),b=BOTS.indexOf(names[p]);return `<div class="st_ r${r} ${o.on(p)?'on':''} ${o.us(p)?'us':''}">${b<0&&Look.av(names[p])||CardArt.av(b<0?4:b,b<0?p:0)}<span class="tx"><b>${nm(p)}</b>${o.stat(p)}</span>${r&&v.cnt[p]?`<i class="fan">${TP().repeat(v.cnt[p])}</i>`:''}</div>`};
  const R=rv!=null&&v.log[rv],n=v.log.length,name=n>1?`${L('اللطش','اللطش')} ${rv+1} ${L('من','من')} ${n}`:L('آخر لطش','آخر لطش');
  const rev=R?`<div class="rev" dir="rtl"><div class="trk" dir="ltr">${pile(R.t,R.w)}</div>${R.t.map(([p])=>`<em class="w${rel(p)} ${p==R.w?'win':''}">${nm(p)}</em>`).join('')}<div class="rvb"><b>${name}</b>${n>1?`<button data-a="lst" data-v="-1" ${rv?'':'disabled'}>${L('قبله','السابق')}</button><button data-a="lst" data-v="1" ${rv<n-1?'':'disabled'}>${L('بعده','التالي')}</button>`:''}<button class="pri" data-a="lst" data-v="x">${L('سكّر','إغلاق')}</button></div></div>`:'';
  return `<div class="ct_ ${v.m} ${o.lay?'lay':''}"><div class="sco">${o.top}</div>
<div class="felt" dir="ltr">${[2,3,1,0].map(seat).join('')}${o.lay||`<div class="trk">${pile(v.trick,v.trick.length==4?eng(v.m).best(v)[0]:-1)}</div>`}${o.mid&&!R?`<div class="mid_" dir="rtl">${o.mid}</div>`:''}${rev}${n&&!R?`<button class="lst" data-a="lst" data-v="o" dir="rtl">${n>1?L('راجع اللطوش','مراجعة اللطوش'):L('آخر لطش','آخر لطش')}</button>`:''}</div>
<p class="worth" role="status">${o.say}</p>
<div class="hnd" dir="ltr">${v.hand.map(c=>{const k=o.ok||ahead,y=k?.has(c);return card(c,(o.ok?(y?'can':'no_'):ahead?(y?'pr_':'no_'):'')+(c==rdy||c==fly?' up_':''),`data-c="${c}" data-a="${o.ok?act:'rdy'}" data-v="${o.ok?'c:':''}${c}" ${y?'':'disabled'}`)}).join('')}</div></div>`};
const wait_=(v,names,me)=>`${L('الدور ع','الدور على')} ${esc(names[v.turn])}…${v.ph=='play'&&me>=0&&v.hand.length?' '+L('جهّز ورقتك','جهّز ورقتك'):''}`;
const can=(v,me)=>me>=0&&v.turn==me&&v.ph=='play'?new Set(eng(v.m).legal({...v,hands:{[me]:v.hand}},me)):null;
// v: شو بيشوف اللاعب. me: مقعدي أو -1. act: اسم الزر
const html=(v,me,names,act,more='')=>(eng(v.m)==Trx?trix:tarn)(v,me,names,act,more);
function tarn(v,me,names,act,more){
  const base=me<0?0:me,at=r=>(base+r)%4,mine=me>=0&&v.turn==me,tr=v.m=='tr',us=base%2,nm=p=>esc(names[p]);
  const stat=p=>{const b=v.bids[p],bid=v.ph=='bid'||!tr?(b==null?'':b?`${L('طلب','طلب')} ${b}`:L('باس','باس')):v.hi&&v.hi.p==p?`${L('طلب','طلب')} ${v.hi.n}`:'';
    return `<span>${v.ph=='bid'?'':`${v.won[p]} ${L('لطش','لطش')}`}${bid?` <em>${bid}</em>`:''}${tr?'':` <i dir="ltr">${v.sc[p]}</i>`}</span>`};
  let mid='',say='';
  if(v.ph=='bid'){say=mine?(tr?L('كم لطش بتاخدوا إنت وشريكك؟','كم لطش ستأخذ مع شريكك؟'):L('كم لطش بتاخد لحالك؟','كم لطش ستأخذ وحدك؟')):'';
    if(mine){const l=Trn.legalBids(v);mid=`<div class="bd">${l.map(n=>`<button data-a="${act}" data-v="b:${n}">${n}</button>`).join('')}${tr?`<button class="pri" data-a="${act}" data-v="b:0">${L('باس','باس')}</button>`:''}</div>`}}
  if(v.ph=='trump'){say=mine?L('الطلب إلك! شو الطرنيب؟','فزت بالطلب! ما الطرنيب؟'):'';if(mine)mid=`<div class="bd su_">${[0,1,3,2].map(k=>`<button data-a="${act}" data-v="t:${k}">${suit(k)}</button>`).join('')}</div>`}
  if(v.ph=='redeal')say=tr?L('الكل باس! منخلط ومنوزّع من جديد…','الجميع باس! نخلط ونوزّع من جديد…'):L('مجموع الطلب أقل من 11. منعيد التوزيع…','مجموع الطلبات أقل من 11، نعيد التوزيع…');
  if(v.ph=='play')say=mine?(v.trick.length?L('دورك! نزّل ورقة','دورك! العب ورقة'):L('إنت البادي، نزّل ورقة','أنت تبدأ، العب ورقة')):'';
  if(v.ph=='trick')say=`${nm(Trn.best(v)[0])} ${L('أخد اللطش','أخذ اللطش')}`;
  if(!say)say=wait_(v,names,me);
  if(v.ph=='hand'||v.ph=='over'){const R=v.res||[];say=v.ph=='over'?(me<0?`${nm(v.over)} و${nm(v.over+2)} ${L('ربحوا!','فازا!')}`:v.over==us?L('ربحتوا! الشاي ع حساب الباقي.','فزتم!'):L('خسرتوا هالمرة. بدها ثأر!','خسرتم هذه المرة.')):L('خلص الدور','انتهت الجولة');
    mid=`<div class="rs">${tr?`<p>${nm(v.hi.p)} ${L('طلب','طلب')} ${v.hi.n}، ${L('وأخد مع شريكه','وأخذ مع شريكه')} ${v.won[v.hi.p]+v.won[(v.hi.p+2)%4]}</p><p>${L('نحنا','نحن')} ${sg(R[us])} ، ${L('هنّي','هم')} ${sg(R[1-us])}</p>`:[0,1,2,3].map(r=>{const p=at(r);return `<p>${nm(p)}: ${L('طلب','طلب')} ${v.bids[p]}، ${L('أخد','أخذ')} ${v.won[p]} ${sg(R[p])}</p>`}).join('')}${more}</div>`}
  const pts=k=>tr?v.sc[k]:v.sc[k]+' / '+v.sc[k+2];
  return table(v,me,names,act,{mid,say,ok:can(v,me),stat,on:p=>['bid','trump','play'].includes(v.ph)&&v.turn==p,us:p=>p%2==us,
    top:`<span class="us">${L('نحنا','نحن')} <b dir="ltr">${pts(us)}</b></span><span>${v.trump!=null&&v.ph!='bid'?`${L('الطرنيب','الطرنيب')} ${suit(v.trump)}`:tr?L('المزاد','المزاد'):`${L('الطرنيب','الطرنيب')} ${suit(0)}`} <small>${L('لـ','حتى')} ${v.target}</small></span><span>${L('هنّي','هم')} <b dir="ltr">${pts(1-us)}</b></span>`})}
// ===== التركس =====
const CN={king:[['ختيار الكبة','ملك القلوب'],'-75',['لا تاخد ختيار الكبة!','تجنّب ملك القلوب!']],dia:[['ديناري','الديناري'],'-10',['كل ديناري بـ10 ناقص','كل ورقة ديناري بـ10 ناقصة']],girl:[['بنات','البنات'],'-25',['كل بنت بـ25 ناقص','كل بنت بـ25 ناقصة']],slap:[['لطوش','اللطوش'],'-15',['كل لطش بـ15 ناقص','كل لطش بـ15 ناقصة']],trix:[['تركس','تركس'],'+200',['خلّص ورقك قبل الكل','تخلّص من ورقك أولاً']],cx:[['كومبلكس','كومبلكس'],'-500',['ما تاخد شي!','تجنّب كل شيء!']]};
function trix(v,me,names,act,more){
  const base=me<0?0:me,at=r=>(base+r)%4,mine=me>=0&&v.turn==me,nm=p=>esc(names[p]),tx=v.con=='trix'&&v.ph!='pick',end=v.ph=='hand'||v.ph=='over';
  const stat=p=>`<span>${v.ph=='pick'||end?'':tx?(v.fin.includes(p)?`<em>${L('خلّص','انتهى')} ${v.fin.indexOf(p)+1}</em> `:v.pas.includes(p)?`<em>${L('باس','باس')}</em> `:''):v.run[p]?`<em class="neg_" dir="ltr">${v.run[p]}</em> `:''}<i dir="ltr">${v.sc[p]}</i></span>`;
  let mid='',say='',lay='';
  if(tx)lay=`<div class="tb4">${[0,1,3,2].map(k=>`<div>${[...Array(13).keys()].map(x=>{const b=v.brd[k],on=b&&x>=b[0]&&x<=b[1];return `<i class="${on?'on':x==9?'jk':''} ${k%2?'':'rd'} ${on&&v.lc==k*13+x?'lc':''}">${on?`<b>${CardArt.RK[x]}</b>`:x==9?CardArt.pip(k):''}${on?CardArt.pip(k):''}</i>`}).join('')}</div>`).join('')}</div>`;
  if(v.ph=='pick'){say=mine?L('مملكتك! شو منلعب؟','مملكتك! اختر العقد'):`${L('مملكة','مملكة')} ${nm(v.own)}، ${L('عم ينقّي…','يختار العقد…')}`;
    if(mine)mid=`<div class="bd cn_">${v.left[me].map(k=>`<button data-a="${act}" data-v="k:${k}"><b>${L(...CN[k][0])}</b> <small dir="ltr">${CN[k][1]}</small></button>`).join('')}</div>`}
  else if(v.ph=='trick')say=`${nm(Trx.best(v)[0])} ${L('أخد اللطش','أخذ اللطش')}`;
  else if(end){const top=Math.max(...v.sc),w=[0,1,2,3].filter(p=>v.sc[p]==top);say=v.ph=='over'?(w.includes(me)?L('ربحت! ختيار الطاولة إنت.','فزت!'):`${w.map(nm).join(' و')} ${L('ربح!','فاز!')}`):L('خلص الدور','انتهت الجولة');
    mid=`<div class="rs"><table><tr><th></th><th>${L('هالدور','الجولة')}</th><th>${L('المجموع','المجموع')}</th></tr>${[0,1,2,3].map(at).sort((a,b)=>v.sc[b]-v.sc[a]).map(p=>`<tr class="${p==me?'me':''}"><td>${nm(p)}</td><td>${sg(v.res[p])}</td><td dir="ltr">${v.sc[p]}</td></tr>`).join('')}</table>${more}</div>`}
  else if(mine)say=`${v.pas.length&&tx?v.pas.map(nm).join(' و')+' '+L('باس. ','باس. '):''}${L('دورك!','دورك!')} ${L(...CN[v.con][2])}`;
  if(!say)say=wait_(v,names,me);
  return table(v,me,names,act,{mid,say,lay,stat,ok:can(v,me),on:p=>['pick','play'].includes(v.ph)&&v.turn==p,us:p=>p==me,
    top:`<span>${L('مملكة','مملكة')} ${nm(v.own)}</span><span class="sx">${v.con&&v.ph!='pick'?L(...CN[v.con][0]):L('شو العقد؟','ما العقد؟')}</span><span>${L('دور','جولة')} <b>${v.n}</b>/${v.tot}</span>`})}
const parse=v=>{const [k,n]=String(v).split(':');return k=='b'?{bid:+n}:k=='t'?{trump:+n}:k=='k'?{con:n}:{card:+n}};
const TXR=[['كل واحد لحاله. اللي معه سبعة الكبة بيبلّش أول مملكة.','كل لاعب وحده، وصاحب سبعة القلوب يبدأ المملكة الأولى.'],['صاحب المملكة بينقّي عقد كل دور، وما بيعيد نفس العقد.','يختار صاحب المملكة عقداً لكل جولة دون تكرار.'],['ختيار الكبة 75 ناقص، كل بنت 25، كل ديناري 10، وكل لطش 15.','ملك القلوب ‎-75، والبنت ‎-25، والديناري ‎-10، واللطش ‎-15.'],['بعقد الختيار ممنوع تبدا بالكبة إلا إذا ما معك غيرها.','في عقد الملك يُمنع البدء بالقلوب إلا إن لم يكن معك غيرها.'],['بالتركس: بيبلّش الشب، ومنركّب فوقه وتحته. ما معك؟ باس لحاله. الأول 200، بعده 150 و100 و50.','في التركس نبدأ بالولد ثم نبني صعوداً ونزولاً. الأول 200 ثم 150 و100 و50.'],['بالكومبلكس العقود الأربعة بدور واحد، وبعدها تركس.','في الكومبلكس تُجمع العقود الأربعة في جولة واحدة ثم تركس.'],['أعلى مجموع بالآخر بيربح. هون منلعب بلا دبل.','يفوز صاحب أعلى مجموع، واللعب هنا بلا مضاعفة.']];
const rules=m=>`<details class="urr"><summary>${L('كيف منلعب؟','كيف نلعب؟')}</summary><ul>${(eng(m)==Trx?TXR:m=='tr'?[
['إنت وشريكك اللي قبالك فريق. كل واحد معه 13 ورقة.','أنت وشريكك المقابل فريق، ولكل لاعب 13 ورقة.'],['بالمزاد: قول كم لطش بتاخدوا سوا (7 وفوق) أو باس. الأعلى بينقّي الطرنيب وبيبلّش. وإذا الكل باس، منوزّع من جديد.','في المزاد: حدّد كم لطش ستأخذان معاً (7 فأكثر) أو قل باس. صاحب الأعلى يختار الطرنيب ويبدأ، وإن قال الجميع باس يُعاد التوزيع.'],['لازم تلعب من نفس النوع إذا معك. ما معك؟ اقطع بطرنيب أو ارمي أي ورقة.','يجب اللعب من النوع نفسه إن وُجد، وإلا فاقطع بالطرنيب أو ارمِ أي ورقة.'],['جبتوا طلبكم؟ بتاخدوا لطوشكم نقاط. ما جبتوه؟ بينقصكم الطلب، والخصم بياخد لطوشه.','إن حققتم الطلب تُحسب لطوشكم نقاطاً، وإلا يُخصم الطلب ويأخذ الخصم لطوشه.'],['كل الـ13 لطش: 16 نقطة، وإذا طالبينهن من الأول 26.','جميع اللطوش: 16 نقطة، أو 26 إن طُلبت.']]:[
['الكبة دايماً طرنيب. وشريكك اللي قبالك.','القلوب طرنيب دائماً، وشريكك هو المقابل.'],['كل واحد بيطلب لحاله من 2 وفوق. إذا المجموع أقل من 11 منعيد التوزيع.','يطلب كل لاعب وحده من 2 فأكثر، وإن قلّ المجموع عن 11 يُعاد التوزيع.'],['لازم تلعب من نفس النوع إذا معك. ما معك؟ اقطع بالكبة أو ارمي أي ورقة.','يجب اللعب من النوع نفسه إن وُجد، وإلا فاقطع بالقلوب أو ارمِ أي ورقة.'],['جبت طلبك؟ بتاخده نقاط. ما جبته؟ بينقصك. ومن 7 وفوق دبل.','إن حققت طلبك أُضيف إلى نقاطك وإلا خُصم، ويتضاعف من 7 فأكثر.'],['بيربح الفريق اللي واحد منه وصل للهدف وشريكه فوق الصفر.','يفوز الفريق الذي يبلغ أحد لاعبيه الهدف وشريكه فوق الصفر.']]).map(r=>`<li>${L(...r)}</li>`).join('')}</ul></details>`;

// ===== ضد شلّة القهوة =====
let s=null,tm=0;const keep={};
const live=()=>s&&Core.open=='cards'&&$('.ct_'),names=()=>[L('إنت','أنت'),BOTS[0],BOTS[1],BOTS[2]],E=()=>eng(s.m);
const draw=()=>Core.show(()=>L(...NM[s.m]),()=>`<div class="play">${html(E().view(s,0),0,names(),'trc',s.ph=='hand'?`<button class="pri xl" data-a="trn_">${L('وزّع الدور الجاي','وزّع الجولة التالية')}</button>`:s.ph=='over'?`<button class="pri xl" data-a="trp" data-v="${s.m}">${L('لعبة جديدة','لعبة جديدة')}</button>`:'')}${rules(s.m)}</div>`,()=>{clearTimeout(tm);Views.cards()});
const wait=(ms,f)=>{clearTimeout(tm);const g=s;tm=setTimeout(()=>{if(s==g&&live())f()},ms)};
const go=()=>{clearTimeout(tm);if(rv!=null)return;              // عم يراجع لطش: الكل بينطر
  if(s.ph=='redeal')return wait(1300,()=>{E().next(s);step()});
  if(s.ph=='trick')return wait(650,()=>{E().collect(s);done();step()});
  if(s.ph=='hand'||s.ph=='over')return;
  if(s.turn)return wait(s.ph=='play'?380:600,()=>{E().act(s,s.turn,E().ai(s,s.turn));Core.snd('card');done();step()});
  if(s.ph=='play'&&s.hands[0].length==1)wait(300,()=>{E().act(s,0,{card:s.hands[0][0]});Core.snd('card');done();step()})};
const done=()=>{if(s.ph=='over')Core.snd(E().wins(s).includes(0)?'win':'no');else if(s.ph=='hand')Core.snd(s.res[0]>0?'ok':'no')};
const step=()=>{const f=auto(E().view(s,0),0,'trc',c=>A.trc('c:'+c));draw();if(!f)go()};
A.trp=m=>{Core.stop();if(!NM[m])m='tr';s=keep[m];rv=null;if(!s||s.ph=='over')s=keep[m]=eng(m).start(m,41);step()};
A.trc=v=>{fly=null;if(live()&&s.turn==0&&E().act(s,0,parse(v))){done();step()}};
A.trn_=()=>{if(live()&&s.ph=='hand'){E().next(s);step()}};
A.lst=v=>{const n=lastN();rv=v=='x'?null:v=='o'?n-1:Math.max(0,Math.min(n-1,rv+ +v));const y=$('#panel').scrollTop;Core.again();$('#panel').scrollTop=y;if(live()&&!(rv==null&&auto(E().view(s,0),0,'trc',c=>A.trc('c:'+c))))go()};
const lastN=()=>Core.open=='room'?Room.V.d.G.log.length:E().view(s,0).log.length;
return{html,auto,sent(v){if(/^c:/.test(v)){fly=+v.slice(2);lift()}},parse,rules,eng,BOTS,NM,get s(){return s}}})();
