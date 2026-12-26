// ---------- طاولة الطرنيب: الرسم مشترك بين اللعب ضد شلّة القهوة والسهرة الأونلاين ----------
const CardT=(()=>{
const BOTS=['أبو صطيف','أبو عبدو','أم زكي','أبو مروان'];
const NM={tr:['طرنيب','طرنيب'],t41:['طرنيب 41','طرنيب 41']};
const card=(c,cls='',at='')=>`<${at?'button':'span'} class="cd ${cls}" ${at} aria-label="${CardArt.name(c)}">${CardArt.inner(c)}</${at?'button':'span'}>`;
const suit=k=>`<span class="sx">${CardArt.pip(k)} ${L(...CardArt.SN[k])}</span>`;
const sg=n=>`<b dir="ltr">${n>0?'+':''}${n}</b>`;
// v: شو بيشوف اللاعب (Trn.view). me: مقعدي أو -1. act: اسم الزر
function html(v,me,names,act,more=''){
  const base=me<0?0:me,rel=p=>(p-base+4)%4,at=r=>(base+r)%4,mine=me>=0&&v.turn==me,tr=v.m=='tr',us=base%2,nm=p=>esc(names[p]);
  const seat=r=>{const p=at(r),b=v.bids[p],on=['bid','trump','play'].includes(v.ph)&&v.turn==p;
    const bid=v.ph=='bid'||!tr?(b==null?'':b?`${L('طلب','طلب')} ${b}`:L('باس','باس')):v.hi&&v.hi.p==p?`${L('طلب','طلب')} ${v.hi.n}`:'';
    return `<div class="st_ r${r} ${on?'on':''} ${p%2==us?'us':''}"><b>${nm(p)}</b><span>${v.ph=='bid'?'':`${v.won[p]} ${L('لمّة','لمّة')}`}${bid?` <em>${bid}</em>`:''}${tr?'':` <i dir="ltr">${v.sc[p]}</i>`}</span></div>`};
  const lead=v.trick.length==4?Trn.best(v)[0]:-1,trick=v.trick.map(([p,c])=>card(c,`t${rel(p)} ${p==lead?'win':''}`)).join('');
  let mid='',say='';
  if(v.ph=='bid'){say=mine?(tr?L('كم لمّة بتاخدوا إنت وشريكك؟','كم لمّة ستأخذ مع شريكك؟'):L('كم لمّة بتاخد لحالك؟','كم لمّة ستأخذ وحدك؟')):'';
    if(mine){const l=Trn.legalBids(v);mid=`<div class="bd">${l.map(n=>`<button data-a="${act}" data-v="b:${n}">${n}</button>`).join('')}${tr?`<button class="pri" data-a="${act}" data-v="b:0">${L('باس','باس')}</button>`:''}</div>`}}
  if(v.ph=='trump'){say=mine?L('الطلب إلك! شو الطرنيب؟','فزت بالطلب! ما الطرنيب؟'):'';if(mine)mid=`<div class="bd su_">${[0,1,3,2].map(k=>`<button data-a="${act}" data-v="t:${k}">${suit(k)}</button>`).join('')}</div>`}
  if(v.ph=='redeal')say=tr?L('الكل باس. منعيد التوزيع…','الجميع باس، نعيد التوزيع…'):L('مجموع الطلب أقل من 11. منعيد التوزيع…','مجموع الطلبات أقل من 11، نعيد التوزيع…');
  if(v.ph=='play')say=mine?(v.trick.length?L('دورك! نزّل ورقة','دورك! العب ورقة'):L('إنت البادي، نزّل ورقة','أنت تبدأ، العب ورقة')):'';
  if(v.ph=='trick')say=`${nm(lead)} ${L('أخد اللمّة','أخذ اللمّة')}`;
  if(!say)say=`${L('الدور ع','الدور على')} ${nm(v.turn)}…`;
  if(v.ph=='hand'||v.ph=='over'){const R=v.res||[];say=v.ph=='over'?(me<0?`${nm(v.over)} و${nm(v.over+2)} ${L('ربحوا!','فازا!')}`:v.over==us?L('ربحتوا! الشاي ع حساب الباقي.','فزتم!'):L('خسرتوا هالمرة. بدها ثأر!','خسرتم هذه المرة.')):L('خلص الدور','انتهت الجولة');
    mid=`<div class="rs">${tr?`<p>${nm(v.hi.p)} ${L('طلب','طلب')} ${v.hi.n}، ${L('وأخد مع شريكه','وأخذ مع شريكه')} ${v.won[v.hi.p]+v.won[(v.hi.p+2)%4]}</p><p>${L('نحنا','نحن')} ${sg(R[us])} ، ${L('هنّي','هم')} ${sg(R[1-us])}</p>`:[0,1,2,3].map(r=>{const p=at(r);return `<p>${nm(p)}: ${L('طلب','طلب')} ${v.bids[p]}، ${L('أخد','أخذ')} ${v.won[p]} ${sg(R[p])}</p>`}).join('')}${more}</div>`}
  const ok=mine&&v.ph=='play'?new Set(Trn.legal({hands:{[me]:v.hand},trick:v.trick},me)):null;
  return `<div class="ct_ ${v.m}"><div class="sco"><span class="us">${L('نحنا','نحن')} <b dir="ltr">${tr?v.sc[us]:v.sc[us]+' / '+v.sc[us+2]}</b></span><span>${v.trump!=null&&v.ph!='bid'?`${L('الطرنيب','الطرنيب')} ${suit(v.trump)}`:tr?L('المزاد','المزاد'):`${L('الطرنيب','الطرنيب')} ${suit(0)}`} <small>${L('لـ','حتى')} ${v.target}</small></span><span>${L('هنّي','هم')} <b dir="ltr">${tr?v.sc[1-us]:v.sc[1-us]+' / '+v.sc[3-us]}</b></span></div>
<div class="felt" dir="ltr">${[2,3,1,0].map(seat).join('')}<div class="trk">${trick}</div>${mid?`<div class="mid_" dir="rtl">${mid}</div>`:''}</div>
<p class="worth" role="status">${say}</p>
<div class="hnd" dir="ltr">${v.hand.map(c=>card(c,ok?(ok.has(c)?'can':'no_'):'',`data-a="${act}" data-v="c:${c}" ${ok?.has(c)?'':'disabled'}`)).join('')}</div></div>`}
const parse=v=>{const [k,n]=String(v).split(':');return k=='b'?{bid:+n}:k=='t'?{trump:+n}:{card:+n}};
const rules=m=>`<details class="urr"><summary>${L('كيف منلعب؟','كيف نلعب؟')}</summary><ul>${(m=='tr'?[
['إنت وشريكك اللي قبالك فريق. كل واحد معه 13 ورقة.','أنت وشريكك المقابل فريق، ولكل لاعب 13 ورقة.'],['بالمزاد: قول كم لمّة بتاخدوا سوا (7 وفوق) أو باس. الأعلى بينقّي الطرنيب وبيبلّش.','في المزاد: حدّد كم لمّة ستأخذان معاً (7 فأكثر) أو قل باس. صاحب الأعلى يختار الطرنيب ويبدأ.'],['لازم تلعب من نفس النوع إذا معك. ما معك؟ اقطع بطرنيب أو ارمي أي ورقة.','يجب اللعب من النوع نفسه إن وُجد، وإلا فاقطع بالطرنيب أو ارمِ أي ورقة.'],['جبتوا طلبكم؟ بتاخدوا لمّاتكم نقاط. ما جبتوه؟ بينقصكم الطلب، والخصم بياخد لمّاته.','إن حققتم الطلب تُحسب لمّاتكم نقاطاً، وإلا يُخصم الطلب ويأخذ الخصم لمّاته.'],['كل الـ13 لمّة: 16 نقطة، وإذا طالبينها من الأول 26.','جميع اللمّات: 16 نقطة، أو 26 إن طُلبت.']]:[
['الكبة دايماً طرنيب. وشريكك اللي قبالك.','القلوب طرنيب دائماً، وشريكك هو المقابل.'],['كل واحد بيطلب لحاله من 2 وفوق. إذا المجموع أقل من 11 منعيد التوزيع.','يطلب كل لاعب وحده من 2 فأكثر، وإن قلّ المجموع عن 11 يُعاد التوزيع.'],['لازم تلعب من نفس النوع إذا معك. ما معك؟ اقطع بالكبة أو ارمي أي ورقة.','يجب اللعب من النوع نفسه إن وُجد، وإلا فاقطع بالقلوب أو ارمِ أي ورقة.'],['جبت طلبك؟ بتاخده نقاط. ما جبته؟ بينقصك. ومن 7 وفوق دبل.','إن حققت طلبك أُضيف إلى نقاطك وإلا خُصم، ويتضاعف من 7 فأكثر.'],['بيربح الفريق اللي واحد منه وصل للهدف وشريكه فوق الصفر.','يفوز الفريق الذي يبلغ أحد لاعبيه الهدف وشريكه فوق الصفر.']]).map(r=>`<li>${L(...r)}</li>`).join('')}</ul></details>`;

// ===== ضد شلّة القهوة =====
let s=null,tm=0;
const live=()=>s&&Core.open=='cards'&&$('.ct_'),names=()=>[L('إنت','أنت'),BOTS[0],BOTS[1],BOTS[2]];
const draw=()=>Core.show(()=>L(...NM[s.m]),()=>`<div class="play">${html(Trn.view(s,0),0,names(),'trc',s.ph=='hand'?`<button class="pri xl" data-a="trn_">${L('وزّع الدور الجاي','وزّع الجولة التالية')}</button>`:s.ph=='over'?`<button class="pri xl" data-a="trp" data-v="${s.m}">${L('لعبة جديدة','لعبة جديدة')}</button>`:'')}${rules(s.m)}</div>`,()=>{clearTimeout(tm);Views.cards()});
const wait=(ms,f)=>{clearTimeout(tm);const g=s;tm=setTimeout(()=>{if(s==g&&live())f()},ms)};
const go=()=>{clearTimeout(tm);
  if(s.ph=='redeal')return wait(1700,()=>{Trn.next(s);step()});
  if(s.ph=='trick')return wait(1000,()=>{Trn.collect(s);if(s.ph=='over')Core.snd(s.over==0?'win':'no');else if(s.ph=='hand')Core.snd((s.m=='tr'?s.res[0]:s.res[0])>0?'ok':'no');step()});
  if(s.ph=='hand'||s.ph=='over')return;
  if(s.turn)return wait(s.ph=='play'?620:850,()=>{Trn.act(s,s.turn,Trn.ai(s,s.turn));Core.snd('tap');step()});
  if(s.ph=='play'&&s.hands[0].length==1)wait(600,()=>{Trn.act(s,0,{card:s.hands[0][0]});Core.snd('tap');step()})};
const step=()=>{draw();go()};
A.trp=m=>{Core.stop();if(!NM[m])m='tr';if(!s||s.m!=m||s.ph=='over')s=Trn.start(m,41);step()};
A.trc=v=>{if(live()&&s.turn==0&&Trn.act(s,0,parse(v)))step()};
A.trn_=()=>{if(live()&&s.ph=='hand'){Trn.next(s);step()}};
return{html,parse,rules,BOTS,NM,get s(){return s}}})();
