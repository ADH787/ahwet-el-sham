// الواجهة العادية: كل الألعاب بصفحة وحدة، بلا مشي. ماكينة حظ، وفلتر حسب العدد، وبسينات نايمة ع العناوين
Views.home=(()=>{
let who='all',sec='all',sl=null,spin=0,top=0;
const SOLO=new Set('quick ladder tf emoji prov mem ridd scr city time word mgov mpin mname mnear fsh catch snake tawla ur trp simon cats lights slide schulte color sudo hanoi flags day ear place war bas kon brj dama souq mandal mdrv ram'.split(' ').concat(Brain.NAMES)),
  DUO=new Set([...SOLO,...'rather draw bset cset buzz whom wsaid char taboo fore five story wheel fone'.split(' ')]),NOCROWD=new Set('day bas brj dama souq mdrv mem tawla ur trp fsh snake catch word simon cats lights slide schulte color sudo hanoi flags'.split(' ').concat(Brain.NAMES));
const fits=a=>alone()||who=='all'||(who=='solo'?SOLO.has(a):who=='duo'?DUO.has(a):!NOCROWD.has(a));
// منسأل كل زاوية عن ألعابها بدل ما نكتبها مرتين
const list=id=>{
  if(id=='tawla')return [['tawla','',L('طاولة الزهر','طاولة الزهر'),L('محبوسة، فرنجية… مع رفيقك أو ضد أبو صطيف','مع صديق أو ضد الجهاز')],['ur','',L('لعبة أور الملكية','لعبة أور الملكية'),L('أقدم من جدّ جدّي','من أقدم ألعاب العالم')],['dama','',L('ضامة','ضامة'),L('حجر بياكل حجر، والأكل إجباري','لعبة ذكاء بأحجار، والأكل إلزامي')],['brj','',L('برجيس','برجيس'),L('لعبة ستّي ع القماش، بالودع','لعبة شامية قديمة بالودع')]];
  if(id=='salfe')return [['salfe','',L('برّا السالفة','خارج الموضوع'),L('الكل بيعرف الكلمة إلا واحد','الجميع يعرف الكلمة إلا واحداً')]];
  if(id=='wheel')return [['wheel','',L('دولاب الأحكام','عجلة الأحكام'),L('مين الخسران؟ يلفّ!','على الخاسر أن يدير العجلة')]];
  if(id=='mandal')return [['mandal','',L('المندل','المندل'),L('فكّر بشخصية سورية، وأبو المندل بيعرفها من جواباتك','فكّر بشخصية سورية وسيعرفها من إجاباتك')],['mdrv','',L('إنت المندل','أنت المندل'),L('هو بيفكّر بحدا، وإنت بتسأل وبتحزر','يفكّر هو بشخصية وأنت تسأل وتخمّن')]];
  const out=[],show=Core.show;Core.show=(t,d)=>d();menu.grab=out;try{Views[id]()}finally{Core.show=show;menu.grab=null}
  return out.filter(x=>x[0]!='cres')};
// سبع أقسام حسب نوع اللعبة، مو حسب الزاوية: [الرقم، الاسم، الزوايا]
const GP=[['q',['أسئلة','أسئلة'],['trivia','bell']],['draw',['تمثيل ورسم','تمثيل ورسم'],['stage']],['tbl',['شدّة وطاولة','ورق وطاولة'],['cards','tawla']],['crew',['للشلّة','للمجموعة'],['salfe','bench','wheel','mandal']],['map',['خريطة','خريطة'],['map']],['word',['كلمات وحزازير','كلمات وألغاز'],['kitchen','board']],['fun',['أتاري','أركيد'],['arcade']]];
const all=()=>GP.map((s,i)=>[s,s[2].flatMap(id=>list(id).filter(x=>fits(x[0])).map(x=>[id,x])),i]).filter(x=>x[1].length);
const val=(id,[a,v])=>`${id}|${a}|${v}`;
const reel=a=>`<i class="ic">${ico8(a).replace(/^<i[^>]*>|<\/i>$/g,'')}</i>`;
const slot=()=>`<div class="luck"><div class="reels" aria-hidden="true">${(sl?.r||['quick','tawla','emoji']).map(reel).join('')}</div>
<div class="sltxt" role="status"><b class="d">${sl?.g?sl.g[2]:L('محتارين شو تلعبوا؟','محتارون ماذا تلعبون؟')}</b><span>${sl?.g?sl.g[3]:L('اسحبوا، والماكينة بتقرّر عنكن.','اسحبوا ودعوا الآلة تختار.')}</span></div>
<div class="slbtn">${sl?.g?`<button class="pri" data-a="play" data-v="${val(sl.id,sl.g)}">${L('يلا نلعبها','لنلعبها')}</button>`:''}<button class="${sl?.g?'':'pri'}" data-a="pull">${sl?.g?L('ما عجبتني، كمان مرة','مرة أخرى'):L('اسحب!','اسحب!')}</button></div></div>`;
const draw=()=>`${slot()}${modeBar()}${alone()?'':`
<div class="chips who" role="group" aria-label="${L('كم واحد إنتو؟','كم عددكم؟')}"><b>${L('كم واحد إنتو؟','كم عددكم؟')}</b>${[['all',L('كل الألعاب','كل الألعاب')],['solo',L('لحالي','وحدي')],['duo',L('تنين','اثنان')],['crew',L('شلّة','مجموعة')]].map(([k,n])=>`<button data-a="hwho" data-v="${k}" aria-pressed="${who==k}">${n}</button>`).join('')}</div>`}
<nav class="hnv" aria-label="${L('الأقسام','الأقسام')}">${[['all',['الكل','الكل']],...all().map(x=>x[0])].map(([k,n])=>`<button data-a="hsec" data-v="${k}" aria-pressed="${sec==k}">${L2(n)}</button>`).join('')}</nav>
${all().filter(([s])=>sec=='all'||s[0]==sec).map(([s,g,i])=>`<section class="sec" style="--c:${Cafe.ST.find(x=>x[0]==s[2][0])[3]}"><h2>${L2(s[1])} <small>${g.length}</small>${Cafe.CATS[i]?`<button class="nap" data-a="kit" data-v="${i}" aria-label="${Cafe.CATS[i][5]}"><img src="${IMG[Cafe.CATS[i][0]]}" alt="" style="width:${Cafe.CATS[i][3]*.72}px"></button>`:''}</h2>
<div class="menu">${g.map(([id,x])=>`<button data-a="play" data-v="${val(id,x)}" ${need(x[0],x[1])?'disabled':''}>${ico8(x[0])}<b>${x[2]}</b><span>${need(x[0],x[1])||x[3]}</span></button>`).join('')}</div></section>`).join('')}`;
A.hsec=v=>{sec=v;sl=null;spin++;Core.again();const n=$('.hnv');if(n)$('#panel').scrollTop=Math.min($('#panel').scrollTop,n.offsetTop-70)};
A.hwho=v=>{const y=$('#panel').scrollTop;who=v;sl=null;if(sec!='all'&&!all().some(x=>x[0][0]==sec))sec='all';spin++;Core.again();$('#panel').scrollTop=y};
A.play=v=>{const [id,a,p]=v.split('|');top=$('#panel').scrollTop;spin++;Core.go(id,1);if(a==id)return;Core.direct();
  if(a=='ur')A.ur();else if(GAME.has(a))A.start(a+'|'+p);else A[a](p)};
A.pull=()=>{const me=++spin,pool=all().filter(([s])=>sec=='all'||s[0]==sec).flatMap(x=>x[1]).filter(([,x])=>!need(x[0],x[1])),[id,g]=pick(pool.filter(x=>x[1]!==sl?.g&&x[1][2]!=sl?.g?.[2])||pool),keys=pool.map(x=>x[1][0]);
  const end=()=>{sl={id,g,r:[g[0],g[0],g[0]]};const y=$('#panel').scrollTop;Core.again();$('#panel').scrollTop=y;$(".luck").classList.add('hit');Core.snd('win');$('.slbtn .pri')?.focus({preventScroll:true})};
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return end();
  $$('.slbtn button').forEach(b=>b.disabled=true);$('.sltxt b').textContent=L('عم تلفّ…','تدور…');$('.sltxt span').textContent='';let n=0;
  const t=setInterval(()=>{if(me!=spin||Core.open!='home')return clearInterval(t);const R=$$('.reels .ic');n++;R.forEach((r,i)=>{const stop=10+i*7;if(n<=stop)r.outerHTML=reel(n==stop?g[0]:pick(keys))});Core.snd('tick');if(n>=24){clearInterval(t);end()}},75)};
return ()=>{spin++;sl=null;Core.show(()=>L('شو بتلعبوا اليوم؟','ماذا ستلعبون اليوم؟'),draw);$('#panel').scrollTop=top;A.back=()=>{}};
})();
Views.town=Town.view;
