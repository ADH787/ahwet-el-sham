// ---------- لعبة «كشف البطاقة»: أمثال، إيموجي، حزازير، مدن، مين أنا… ----------
// card(c) => {top, big, hints[], a, n}
function reveal({id,title,cards,card,back,base=300,key}){
  let c,shown,open;const h=[];const next=()=>{c=card(Core.deal(id,cards(),key));shown=0;open=false;draw()};
  const pts=()=>Math.max(100,base-100*shown);
  A.rhint=()=>{shown++;Core.again()};
  A.ropen=()=>{open=true;Core.again()};
  A.rnext=()=>{Core.nextTurn();next()};
  const draw=()=>Core.show(title,()=>`<div class="play">${Core.turnChip()}${cntBar(h)}<div class="card"><small>${c.top||''}</small><div class="big ${c.cls||''}">${c.big}</div>
${c.hints.slice(0,shown).map(h=>`<p class="hint">${h}</p>`).join('')}
${open?`<div class="ans">${c.a}${c.n?`<span>${c.n}</span>`:''}</div>`:''}</div>
${open?Core.awardBtns(pts(),typeof title=='function'?title():title,()=>A.rnext(),null,ok=>h.push(ok)):`<div class="row">${shown<c.hints.length?`<button data-a="rhint">${L('تلميح','تلميح')} ${Core.on?'(−100)':''}</button>`:''}<button class="pri" data-a="ropen">${L('ورجينا الجواب','أظهر الإجابة')}</button></div>${Core.on?`<p class="worth">${L('بتسوى','القيمة')} <b>${pts()}</b> ${L('نقطة','نقطة')}</p>`:''}`}</div>`,back);
  next();
}
// إيموجي مبكسل: منرسمه صغير ومنكبّره
const pxEmo=t=>{try{const g=[...new Intl.Segmenter('en',{granularity:'grapheme'}).segment(t)].map(x=>x.segment);
  return g.map(e=>{const c=document.createElement('canvas');c.width=c.height=40;const x=c.getContext('2d',{willReadFrequently:true});x.font='32px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(e,20,22);
    const d=x.getImageData(0,0,40,40);let any=0;for(let i=0;i<d.data.length;i+=4){for(let k=0;k<3;k++)d.data[i+k]=Math.round(d.data[i+k]/51)*51;d.data[i+3]=d.data[i+3]>110?(any=1,255):0}if(!any)return esc(e);x.putImageData(d,0,0);return `<img src="${c.toDataURL()}" alt="${esc(e)}">`}).join('')}catch{return esc(t)}};
A.emoji=()=>reveal({id:'emoji',title:()=>L('شو هاد الإيموجي؟','ما هذه الرموز؟'),cards:()=>EMOJI,back:Views.board,card:c=>({top:c[2],big:pxEmo(c[0]),cls:'emo',hints:[c[3],firstLetters(c[1])],a:c[1]})});
A.prov=()=>reveal({id:'prov',title:()=>L('كمّل المثل','أكمل المثل'),cards:()=>PROVERBS,back:Views.board,card:c=>({top:L('شو التكملة؟','ما التكملة؟'),big:c[0]+' …',hints:[c[2],firstLetters(c[1])],a:c[0]+' '+c[1],n:c[2]})});
const firstLetters=s=>s.split(' ').map(w=>w[0]+' ـ'.repeat(Math.min(3,Math.max(1,w.length-1)))).join('   ');
// ---------- لوح الحزازير ----------
Views.board=()=>Core.show(()=>L('لوح الحزازير','لوح الألغاز'),()=>`${hero('board',L('شغّل مخّك شوي.','تحدَّ عقلك.'))}`+menu([
['ridd','',L('حزّر فزّر','ألغاز شعبية'),L('حزازير من أيام ستّي','ألغاز من التراث')],
['scr','',L('حروف مخربطة','حروف مبعثرة'),L('رتّب الحروف لتطلع الكلمة','رتّب الحروف لتكوين الكلمة')],
['word','',L('كلمة السر','كلمة السر'),L('خمس حروف وست محاولات','خمسة أحرف وست محاولات')],
['emoji','',L('شو هاد الإيموجي؟','ما هذه الرموز؟'),L('أكلات ومسلسلات وأمثال مكتوبة بالصور','أكلات ومسلسلات وأمثال على شكل رموز')],
['prov','',L('كمّل المثل','أكمل المثل'),L('نحنا منبلّش وإنتو بتكفّوا','نبدأ المثل وأنتم تكملونه')]])+Brain.groupsAt('board'));
A.ridd=()=>reveal({id:'ridd',title:()=>L('حزّر فزّر','ألغاز شعبية'),cards:()=>RIDDLES,back:Views.board,card:c=>({top:L('شو هو؟','ما هو؟'),big:c[0]+'؟',hints:[firstLetters(c[1])],a:c[1]})});
A.scr=()=>reveal({id:'scr',title:()=>L('حروف مخربطة','حروف مبعثرة'),cards:()=>SCRAMBLE,back:Views.board,card:c=>{const w=[...c[0].replace(/ /g,'')];let s;do s=shuffle(w);while(s.join('')==w.join(''));return{top:c[0].includes(' ')?L('كلمتين','كلمتان'):L('كلمة وحدة','كلمة واحدة'),big:`<span class="tiles">${s.map(x=>`<i>${x}</i>`).join('')}</span>`,hints:[c[1],L('أول حرف: ','الحرف الأول: ')+c[0][0]],a:c[0]}}});
A.city=()=>reveal({id:'city',title:()=>L('أي مدينة أنا؟','أي مدينة أنا؟'),cards:()=>CITIES,back:Views.map,card:c=>({top:L('أول تلميح','التلميح الأول'),big:c[1],hints:[c[2],c[3]],a:c[0]})});
// ---------- كرسي الحكواتي ----------
Views.stage=()=>Core.show(()=>L('كرسي الحكواتي','كرسي الحكواتي'),()=>`${hero('stage',L('حدا يطلع ع المسرح ويفرجينا.','ليصعد أحدكم إلى المسرح.'))}`+menu([
['char','',L('مثّلها بلا حكي','تمثيل صامت'),L('دقيقة وحدة، وفريقك لازم يحزر','دقيقة واحدة وفريقك يخمّن')],
['taboo','',L('ممنوع تقول','كلمات ممنوعة'),L('اشرح الكلمة بلا الكلمات الحمرا','اشرح الكلمة دون الكلمات الحمراء')],
['fore','',L('ع الجبين','على الجبين'),L('التلفون ع جبينك واسأل: أنا سوري؟ أنا عايش؟','الهاتف على جبينك واسأل أسئلة نعم/لا')],
['draw','',L('ارسمها','ارسمها'),L('واحد بيرسم هون ع اللوح، والباقي بيحزروا','يرسم أحدكم على اللوح والبقية يخمّنون')],
['fone','',L('التلفون الخربان','الهاتف المعطّل'),L('جملة، رسمة، حزورة، رسمة… وشوف وين بتوصل','جملة ثم رسمة ثم تخمين، وانظر أين تصل')],
['story','',L('كان يا ما كان','كان يا ما كان'),L('تلات كلمات ودقيقة، وألّف قصة','ثلاث كلمات ودقيقة لتأليف قصة')]]));
let who=store.get('who','all');
A.whom=()=>{const f=[['all',L('خليط','الكل')],['س',L('سوريين','سوريون')],['ع',L('من كل العالم','عالميون')]];
Core.show(()=>L('مين أنا؟','من أنا؟'),()=>menu(f.map(([v,t])=>['whogo',v,t,(v=='all'?WHOAMI:WHOAMI.filter(w=>w[1]==v)).length+' '+L('شخصية','شخصية')])),Views.trivia)};
A.whogo=v=>{who=v;store.set('who',v);reveal({id:'who',title:()=>L('مين أنا؟','من أنا؟'),cards:()=>WHOAMI.filter(w=>v=='all'||w[1]==v),back:A.whom,card:c=>({top:c[1]=='س'?L('شخصية سورية','شخصية سورية'):L('شخصية عالمية','شخصية عالمية'),big:c[2],hints:[c[3],c[4]],a:c[0]})})};
// جولة بمؤقّت: تمثيل، ممنوعات، جبين
// own: كلمات اللاعبين. ما بتنعاد بنفس الجولة، واللي بينقال «مرّق» بيرجع بالآخر، وإذا خلصوا بتخلص الجولة
function rush({id,title,deck,card,back,sec=60,own}){
  let n=0,res=[],c,q,st='ready';const ttl=()=>title();
  const nx=()=>{if(!own){c=Core.deal(id,deck);return}c=q.shift();if(c==null){Core.stop();st='end';Core.snd('win');draw()}};
  A.rgo=()=>{st='on';n=0;res=[];if(own)q=own.left();nx();draw();Core.timer(sec,()=>{st='end';draw()})};
  A.rok=()=>{if(st!='on')return;n++;res.push([card(c).w,1]);Core.snd('ok');own?.done(c);nx();if(st=='on')paint()};
  A.rpass=()=>{if(st!='on')return;res.push([card(c).w,0]);if(own)q.push(c);nx();paint()};
  A.rend=()=>{if(Core.on)Core.award(Core.T(),n*100,ttl());Core.nextTurn();st='ready';draw()};
  const paint=()=>{const k=card(c);$('#rc').innerHTML=`<div class="big">${esc(k.w)}</div>${k.x||''}`;$('#rn').textContent=n};
  const draw=()=>{Core.show(title,()=>st=='ready'?`<div class="play">${Core.turnChip()}<div class="card"><div class="big">${L('جاهزين؟','مستعدون؟')}</div><p>${id=='taboo'?L('واحد بيشرح، وفريقه بيحزر. الخصم بيراقب الكلمات الممنوعة.','يشرح أحدكم ويخمّن فريقه، والخصم يراقب الكلمات الممنوعة.'):id.startsWith('f')?L('حط التلفون ع جبينك والشاشة لبرّا، ورفيقك بيكبس.','ضع الهاتف على جبينك والشاشة للخارج، وزميلك يضغط الأزرار.'):L('واحد بيمثّل بلا ولا كلمة، وفريقه بيحزر.','يمثّل أحدكم دون كلام ويخمّن فريقه.')}</p></div><button class="pri xl" data-a="rgo">${L('يلا نبلّش','ابدأ')}</button></div>`
  :st=='on'?`<div class="play"><div class="tm">${sec}</div><div class="card" id="rc"></div><div class="row two"><button class="ghost xl" data-a="rpass">${L('مرّق','تجاوز')}</button><button class="pri xl" data-a="rok">${L('صح!','صحيح')} <b id="rn">0</b></button></div></div>`
  :`<div class="play"><div class="card"><small>${own&&!q.length&&c==null?L('خلصوا الكلمات!','انتهت الكلمات'):L('خلص الوقت!','انتهى الوقت')}</small><div class="big">${n}</div><ul class="res">${res.map(([w,o])=>`<li class="${o?'y':''}">${esc(w)}</li>`).join('')}</ul></div><button class="pri xl" data-a="rend">${Core.on?`${L('سجّل','سجّل')} \u200e+${n*100}`:L('كمان جولة','جولة أخرى')}</button></div>`,back);if(st=='on')paint()};
  Core.stop();draw();
}
A.char=()=>{Core.stop();Core.show(()=>L('مثّلها بلا حكي','تمثيل صامت'),()=>menu(['tv','food','place','act','job','animal','proverb'].map(k=>['chgo',k,L2(DECKS[k].n),DECKS[k].w.length+' '+L('بطاقة','بطاقة')])),Views.stage)};
A.chgo=k=>rush({id:'c'+k,title:()=>L('مثّلها بلا حكي','تمثيل صامت'),deck:DECKS[k].w,card:w=>({w}),back:A.char});
A.taboo=()=>rush({id:'taboo',title:()=>L('ممنوع تقول','كلمات ممنوعة'),deck:TABOO,card:t=>({w:t.w,x:`<ul class="tabu">${t.b.map(b=>`<li>${b}</li>`).join('')}</ul>`}),back:()=>{Core.stop();Views.stage()}});
// ع الجبين: كلمات جاهزة، أو كلمات بيكتبوها اللاعبين (بتنحفظ ع الجهاز، وما بتبيّن وقت الكتابة مشان اللي رح يحزر)
const FT=()=>L('ع الجبين','على الجبين');
let fw=store.get('forew',{w:[],d:[]}),fsee=false,fdr='';
const fsave=()=>store.set('forew',fw),fkey=t=>t.replace(/[\u064b-\u0652ـ]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/\s+/g,' ').toLowerCase();
const fown={left(){let l=fw.w.filter(x=>!fw.d.includes(x));if(!l.length){fw.d=[];fsave();l=fw.w}return shuffle(l)},done(x){fw.d.push(x);fsave()}};
A.fore=()=>{Core.stop();Core.show(FT,()=>menu([['foreg','',L('كلمات جاهزة','كلمات جاهزة'),DECKS.who.w.length+' '+L('شخصية من عنّا','شخصية جاهزة')],['forew','',L('كلماتكن إنتو','كلماتكم أنتم'),fw.w.length?`${L('كلمات مكتوبة:','كلمات مكتوبة:')} ${fw.w.length}`:L('كل واحد بيكتب كلمات، والباقي بيحزروا','اكتبوا الكلمات بأنفسكم')]]),()=>Views.stage())};
A.foreg=()=>rush({id:'fore',sec:90,title:FT,deck:DECKS.who.w,card:w=>({w}),back:A.fore});
A.forew=()=>{Core.stop();fsee=false;Core.show(()=>L('كلماتكن إنتو','كلماتكم أنتم'),()=>`<div class="play"><div class="card"><p>${L('مرّروا التلفون وكل واحد يزيد كلمات: أسامي، أكلات، أي شي. الكلمات مخبّاية، فاللي رح يحزر ما بيشوفها.','مرّروا الهاتف وليضف كل واحد كلمات: أسماء أو أكلات أو أي شيء. الكلمات مخفية عمّن سيخمّن.')}</p><div class="big">${fw.w.length}</div><small>${L('عدد الكلمات','عدد الكلمات')}</small></div>
<form id="fwf" class="row"><input id="fwi" value="${esc(fdr)}" maxlength="200" autocomplete="off" enterkeyhint="done" placeholder="${L('كلمة، أو كذا كلمة وبيناتهن فاصلة','كلمة أو عدة كلمات بينها فواصل')}" aria-label="${L('كلمة جديدة','كلمة جديدة')}"><button>${L('زيدها','أضف')}</button></form>
${fw.w.length?`<div class="row"><button data-a="fwsee" aria-expanded="${fsee}">${fsee?L('خبّي الكلمات','إخفاء الكلمات'):L('فرجيني الكلمات','إظهار الكلمات')}</button><button data-a="fwclr">${L('امسح الكل','حذف الكل')}</button></div>${fsee?`<div class="chips">${fw.w.map((x,i)=>`<button data-a="fwdel" data-v="${i}" aria-label="${L('شيل','حذف')} ${esc(x)}">${esc(x)} ×</button>`).join('')}</div>`:''}`:''}
<button class="pri xl" data-a="fwgo" ${fw.w.length<3?'disabled':''}>${fw.w.length<3?L('بدنا تلات كلمات ع القليلة','نحتاج ثلاث كلمات على الأقل'):L('يلا نلعب','ابدأ اللعب')}</button></div>`,A.fore)};
A.fwsee=()=>{fsee=!fsee;Core.again()};
A.fwdel=i=>{const[x]=fw.w.splice(+i,1);fw.d=fw.d.filter(y=>y!=x);fsave();Core.again()};
let fclr=0;A.fwclr=(v,b)=>{if(Date.now()-fclr>3000){fclr=Date.now();b.textContent=L('متأكد؟ اكبس كمان مرة','اضغط مجدداً للتأكيد');return}fclr=0;fw={w:[],d:[]};fsave();Core.again()};
A.fwgo=()=>rush({id:'forew',sec:90,title:FT,own:fown,card:w=>({w}),back:A.forew});
document.addEventListener('input',e=>{if(e.target.id=='fwi')fdr=e.target.value});
document.addEventListener('submit',e=>{if(e.target.id!='fwf')return;e.preventDefault();const have=new Set(fw.w.map(fkey));let k=0;
  for(const x of $('#fwi').value.split(/[,،؛;\n]+/).map(x=>x.trim().slice(0,40))){if(!x||have.has(fkey(x))||fw.w.length>=200)continue;have.add(fkey(x));fw.w.push(x);k++}
  if(k){fdr='';fsave();Core.snd('ok');Core.again()}else if($('#fwi').value.trim())Core.toast(fw.w.length>=200?L('امتلت القائمة','امتلأت القائمة'):L('هالكلمة مكتوبة من قبل','هذه الكلمة مضافة من قبل'));$('#fwi')?.focus()});
// ---------- برّا السالفة ----------
let sal=store.get('sal',{names:['لاعب 1','لاعب 2','لاعب 3','لاعب 4'],k:'food'});
Views.salfe=()=>{Core.stop();Core.show(()=>L('قعدة البحرة','جلسة البحرة'),()=>hero('salfe',L('هون بتجتمع الشلّة. ما في صح وغلط، في علاك مصدّي بس.','هنا تجتمع المجموعة: أحاديث وضحك.'))+menu([
['salfe','',L('برّا السالفة','خارج الموضوع'),L('الكل بيعرف الكلمة إلا واحد','الجميع يعرف الكلمة إلا واحداً')],
['wish','',L('وقّع الوشوش','خمّن الوجه'),L('خصمك نقّى وش بالسر. اسأل ووقّع لحتى تلاقيه','اختار خصمك وجهاً سرّاً، فاسأل حتى تجده')],
['souq','',L('دبّر راسك بالسوق','فن المساومة'),L('خمس محلات، وكل بيّاع إله طبع. كاسر!','خمسة متاجر، ولكل بائع طبعه. ساوم!')],
['rather','',L('لو خيّروك','لو خيّروك'),L('خيارين أحلاهما مرّ، ومين متلك؟','خياران صعبان، ومن يوافقك؟')],
['most','',L('مين أكتر واحد؟','من الأكثر؟'),L('عدّوا للتلاتة وأشّروا ع الضحية','أشيروا معاً إلى الشخص')],
]))};
A.salfe=()=>Core.show(()=>L('برّا السالفة','خارج الموضوع'),()=>`${hero('salfe',L('الكل بيعرف الكلمة إلا واحد. مرّروا التلفون، واسألوا بعض، واكشفوا مين برّا السالفة.','الجميع يعرف الكلمة إلا واحداً. مرّروا الهاتف واسألوا بعضكم واكشفوه.'))}
<h2>${L('عن شو السالفة؟','اختر الموضوع')}</h2><div class="chips">${Object.entries(SALFE).map(([k,s])=>`<button data-a="sk" data-v="${k}" aria-pressed="${sal.k==k}">${L2(s.n)}</button>`).join('')}</div>
<h2>${L('مين عم يلعب؟','اللاعبون')}</h2><div class="names">${sal.names.map((n,i)=>`<label><input id="sn${i}" value="${esc(n)}" maxlength="14" aria-label="${L('اسم اللاعب','اسم اللاعب')}">${sal.names.length>3?`<button data-a="sdel" data-v="${i}" aria-label="${L('شيل','حذف')}">×</button>`:''}</label>`).join('')}</div>
<div class="row">${sal.names.length<12?`<button data-a="sadd">${L('زيد لاعب','إضافة لاعب')}</button>`:''}<button class="pri" data-a="sgo">${L('وزّع الأدوار','وزّع الأدوار')}</button></div>`,()=>Views.salfe());
document.addEventListener('input',e=>{const m=/^sn(\d+)$/.exec(e.target.id);if(m){sal.names[m[1]]=e.target.value;store.set('sal',sal)}});
A.sk=k=>{sal.k=k;store.set('sal',sal);Core.again()};
A.sadd=()=>{sal.names.push('لاعب '+(sal.names.length+1));store.set('sal',sal);Core.again()};
A.sdel=i=>{sal.names.splice(+i,1);store.set('sal',sal);Core.again()};
A.sgo=()=>{const N=sal.names.map((n,i)=>n.trim()||'لاعب '+(i+1)),words=SALFE[sal.k].w,word=Core.deal('salfe'+sal.k,words),out=Math.floor(Math.random()*N.length);
let i=0,up=false,st='deal',vote=-1;const ask=shuffle(N.map((_,k)=>k));let q=0;
const guess=shuffle([word,...shuffle(words.filter(w=>w!=word)).slice(0,5)]);
A.sup=()=>{up=true;Core.again()};A.snx=()=>{up=false;if(++i>=N.length)st='ask';Core.again()};
A.sq=()=>{q++;Core.again()};A.sv=()=>{st='vote';Core.again()};A.spick=v=>{vote=+v;st='guess';Core.snd(vote==out?'ok':'no');Core.again()};
A.sg=v=>{st='end';A._r=guess[v]==word;Core.snd(A._r?'win':'no');Core.again()};
Core.show(()=>L('برّا السالفة','خارج الموضوع'),()=>st=='deal'?`<div class="play"><div class="card"><small>${L('عطي التلفون لـ','مرّر الهاتف إلى')}</small><div class="big">${esc(N[i])}</div>${up?(i==out?`<div class="ans out">${L('إنت برّا السالفة!','أنت خارج الموضوع!')}<span>${L('اعمل حالك فهمان، ولا تفضح حالك.','تظاهر بأنك تعرف.')}</span></div>`:`<div class="ans">${esc(word)}<span>${L('إنت جوّا السالفة','أنت داخل الموضوع')}</span></div>`):''}</div><button class="pri xl" data-a="${up?'snx':'sup'}">${up?L('خبّيها ومرّر','أخفِ ومرّر'):L('ورجيني، ما حدا عم يتطلّع','أظهر، لا أحد ينظر')}</button></div>`
:st=='ask'?`<div class="play"><div class="card"><small>${L('سؤال','سؤال')} ${q+1}</small><div class="big">${esc(N[ask[q%N.length]])}<br>${L('بيسأل','يسأل')}<br>${esc(N[ask[(q+1)%N.length]])}</div><p>${L('اسأل عن الكلمة بلا ما تقولها، ولا تكون واضح كتير.','اسأل عن الكلمة دون ذكرها ودون وضوح زائد.')}</p></div><div class="row two"><button class="xl" data-a="sq">${L('اللي بعده','التالي')}</button><button class="pri xl" data-a="sv" >${L('صوّتوا','التصويت')}</button></div></div>`
:st=='vote'?`<div class="play"><div class="card"><div class="big">${L('مين برّا السالفة؟','من خارج الموضوع؟')}</div><p>${L('عدّوا للتلاتة وأشّروا سوا، واختاروا اللي أخد أكتر أصوات.','أشيروا معاً ثم اختاروا الأكثر أصواتاً.')}</p></div><div class="opts">${N.map((n,k)=>`<button data-a="spick" data-v="${k}">${esc(n)}</button>`).join('')}</div></div>`
:st=='guess'?`<div class="play"><div class="card"><div class="ans ${vote==out?'':'out'}">${vote==out?L('كشفتوه!','كشفتموه!'):L('غلطانين!','أخطأتم!')}<span>${L('برّا السالفة كان','كان خارج الموضوع')} ${esc(N[out])}</span></div><p>${esc(N[out])}، ${L('حزّر شو السالفة:','خمّن الكلمة:')}</p></div><div class="opts">${guess.map((w,k)=>`<button data-a="sg" data-v="${k}">${esc(w)}</button>`).join('')}</div></div>`
:`<div class="play"><div class="card"><small>${L('السالفة كانت','الكلمة كانت')}</small><div class="big">${esc(word)}</div><p>${A._r?L('عرفها! برّا السالفة بس مو برّا الدنيا.','عرفها رغم أنه خارج الموضوع!'):vote==out?L('ولا عرفها، والشاي ع حسابه.','لم يعرفها، وفاز الجميع.'):L('ما عرفها بس زمط منكن!','لم يعرفها لكنه نجا منكم!')}</p></div><div class="row two"><button class="xl" data-a="go" data-v="salfe">${L('غيّر الإعدادات','الإعدادات')}</button><button class="pri xl" data-a="sgo">${L('كمان دور','جولة أخرى')}</button></div></div>`,Views.salfe)};
// ---------- دولاب الأحكام ----------
let dares=store.get('dares',null)||DARES.slice(),ang=0;
const WC=i=>['#d8283c','#ffcc33','#18a0a0','#fff6dc','#f07818','#38b048'][i%6];
// دولاب مرسوم بكسل بكسل حسب الزاوية
const wheelPaint=()=>{const c=$('#whl');if(!c)return;const Z=184,K=112/Z,x=c.getContext('2d'),N=dares.length;x.clearRect(0,0,Z,Z);
  for(let j=0;j<Z;j++)for(let i=0;i<Z;i++){const dx=(i+.5)*K-56,dy=(j+.5)*K-58,r=Math.hypot(dx,dy);if(r>54)continue;let f;if(r>53||r<4.4)f='#140c1c';else if(r>48){const a=(Math.atan2(dy,dx)+Math.PI)*6/Math.PI;f=Math.hypot((a%1-.5)*26,r-50.5)<1.7?'#fff6dc':r>52?'#c89838':r<48.7?'#502810':Math.floor(a)%2?'#88481c':'#b06a30'}else if(r>47.3)f='#140c1c';else if(r<10)f=r>9.2?'#140c1c':r>7.6?'#c89838':dx+dy<0?'#ffe88c':'#ffcc33';else{const t=((Math.atan2(dx,-dy)*180/Math.PI-ang)%360+360)%360,k=Math.floor(t*N/360),e=Math.abs(t-Math.round(t*N/360)*360/N)*Math.PI/180*r;f=e<.45?'#140c1c':WC(k%N==N-1&&(N-1)%6==0?2:k);if(e>=.45&&r>43&&r<44&&(i+j)%2)f='#140c1c'}x.fillStyle=f;x.fillRect(i,j,1,1)}
  x.fillStyle='#140c1c';for(let k=0;k<17;k++)x.fillRect(75+k,k,34-2*k,1);x.fillStyle='#d8283c';for(let k=1;k<15;k++)x.fillRect(77+k,k,30-2*k,1);x.fillStyle='#ff8868';x.fillRect(79,1,26,1)};
Views.wheel=()=>{let res='',busy=false;const n=()=>dares.length;
Core.show(()=>L('دولاب الأحكام','عجلة الأحكام'),()=>{const N=n();setTimeout(wheelPaint);return `<div class="wheelv"><div><div class="wh"><canvas id="whl" width="184" height="184" role="img" aria-label="${L('دولاب الأحكام','عجلة الأحكام')}"></canvas></div><button class="pri xl" data-a="spin">${L('لفّ الدولاب','أدر العجلة')}</button></div>
<div><div class="card"><small>${L('الحكم','الحكم')}</small><div class="big" id="dare">${esc(res)||L('مين الخسران؟','من الخاسر؟')}</div></div><h2>${L('زيد حكم من عندك','أضف حكماً')}</h2><form id="df" class="row"><input id="dn" maxlength="40" placeholder="${L('مثلاً: قلّد حماتك','مثال: قلّد صديقك')}"><button>${L('زيد','أضف')}</button></form><ul class="dl">${dares.map((d,i)=>`<li><i style="background:${WC(i)}"></i>${esc(d)}${N>4?`<button data-a="ddel" data-v="${i}" aria-label="${L('شيل','حذف')}">×</button>`:''}</li>`).join('')}</ul></div></div>`});
A.spin=()=>{if(busy)return;busy=true;const i=Math.floor(Math.random()*n()),a=360/n();const goal=360-(i+.5)*a+(Math.random()-.5)*a*.6;ang=ang-(ang%360)+360*5+goal;const to=ang,from=to-360*5-goal,t0=performance.now(),D=matchMedia('(prefers-reduced-motion:reduce)').matches?1:3400;let last=-1;
const fr=t=>{if(Core.open!='wheel'||!$('#dare')){busy=false;ang=to;return}const q=Math.min(1,Math.max(0,(t-t0)/D));ang=Math.round((from+(to-from)*(1-(1-q)**3))/2)*2;if(q==1)ang=to;wheelPaint();const k=Math.floor((((-ang)%360+360)%360)*n()/360)%n();if(k!=last){last=k;$('#dare').textContent=dares[k];if(q<1)Core.snd('tick')}
if(q<1)requestAnimationFrame(fr);else{busy=false;res=dares[i];$('#dare').textContent=res;Core.snd('win')}};requestAnimationFrame(fr)};
A.ddel=i=>{if(busy)return;dares.splice(+i,1);store.set('dares',dares);Core.again()}};
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id=='df'){const v=$('#dn').value.trim();if(v&&dares.length<20){dares.push(v);store.set('dares',dares);Core.again()}}});
