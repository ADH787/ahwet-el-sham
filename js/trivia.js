// ---------- زاوية التلفزيون: لوح الفئات + سريع + مين الشخصية ----------
let tcat=store.get('tcat',['hist','tv','food','say','geo','cult']),bg=null;
document.addEventListener('newnight',()=>bg=null);
const qtxt=q=>L(q.s,q.f);
Views.trivia=()=>{Core.stop();Core.show(()=>L('زاوية التلفزيون','ركن التلفاز'),()=>hero('trivia',L('إذا أردنا أن نعرف ماذا في إيطاليا، يجب أن نعرف ماذا في البرازيل. يلا نشوف شو بتعرفوا.','اختر طريقة اللعب.'))+menu([
...(bg&&bg.done.length<bg.b.flat().length?[['bres','',L('كفّي اللوح اللي قبل','أكمل اللوح السابق'),(bg.b.flat().length-bg.done.length)+' '+L('سؤال باقي','سؤالاً متبقياً')]]:[]),
['bset','',L('لوح الفئات','لوح الفئات'),L('الفرق بتختار الفئة والنقاط، والصعب بيسوى أكتر','تختار الفرق الفئة والنقاط')],
['day','',L('سؤال اليوم','سؤال اليوم'),Day.sub()],...Ram.rows(),['quick','',L('ع السريع','الجولة السريعة'),L('أربع خيارات لكل سؤال، والوقت عم يركض','أسئلة بأربعة خيارات ومؤقّت')],
['wsaid','',L('مين هالشخصية؟','من هذه الشخصية؟'),L('جملة أو وصف من مسلسل، وإنتو احزروا مين','جملة أو وصف من مسلسل سوري')],
['whom','',L('مين أنا؟','من أنا؟'),L('شخصيات سورية وعالمية بتلات تلميحات','شخصيات سورية وعالمية بثلاثة تلميحات')],
['time','',L('مين قبل مين؟','رتّب الأحداث'),L('خمس أحداث، رتّبهن من الأقدم للأجدد','رتّب خمسة أحداث من الأقدم إلى الأحدث')],
['ladder','',L('مين رح يصير زعيم؟','من سيصبح الزعيم؟'),L('عشر درجات، تلات مساعدات، وغلطة وحدة بتوقّعك','عشر درجات وثلاث مساعدات')],
['buzz','',L('دقّ الجرس','اضغط الجرس'),L('أول فريق بيكبس بيجاوب، والغلط بيطلّعك من السؤال','أول فريق يضغط يجيب، والخطأ يخرجه من السؤال')],
['ear','',L('مين هالصوت؟','ما هذا الصوت؟'),L('آلات ومقامات وإيقاعات، علّي الصوت','آلات ومقامات وإيقاعات، ارفع الصوت')],['tf','',L('صح ولا كذب؟','صح أم خطأ؟'),TF.length+' '+L('معلومة، نصها كذب بكذب','معلومة بعضها خاطئ')],
['five','',L('خمس ثواني','خمس ثوانٍ'),L('سمّي تلاتة قبل ما يخلص الوقت','اذكر ثلاثة أشياء قبل انتهاء الوقت')]]))};
A.wsaid=()=>reveal({id:'said',title:()=>L('مين هالشخصية؟','من هذه الشخصية؟'),cards:()=>WHOSAID,back:Views.trivia,card:c=>({top:L('من مسلسل سوري','من مسلسل سوري'),big:c[0],hints:[c[2],c[3]],a:c[1],n:c[2]})});
A.bset=()=>Core.show(()=>L('لوح الفئات','لوح الفئات'),()=>`<p class="lead">${L('نقّوا من تلاتة لستة.','اختر من ثلاث إلى ست فئات.')} <b>${tcat.length}/6</b></p><div class="chips big">${CATS.map(c=>`<button data-a="tc" data-v="${c.id}" aria-pressed="${tcat.includes(c.id)}">${L2(c.n)}</button>`).join('')}</div><div class="row"><button class="pri xl" data-a="bnew" ${tcat.length<3?'disabled':''}>${L('يلا نبلّش','ابدأ')}</button></div>`,Views.trivia);
A.tc=v=>{if(tcat.includes(v))tcat=tcat.filter(x=>x!=v);else if(tcat.length<6)tcat.push(v);else Core.toast(L('ستة بيكفّوا يا غالي','الحد الأقصى ست فئات'));store.set('tcat',tcat);Core.again()};
const cat=id=>CATS.find(c=>c.id==id);
A.bnew=()=>{bg={cats:tcat.slice(),done:[],h:[],pw:Core.night.teams.map(()=>({x2:1,steal:1,call:1})),b:tcat.map(id=>[1,2,3].map(l=>Core.deal('q'+id+l,cat(id).q.filter(q=>q.l==l))))};board()};
A.bres=()=>{while(bg.pw.length<Core.night.teams.length)bg.pw.push({x2:1,steal:1,call:1});board()};
const board=()=>{Core.stop();Core.show(()=>L('لوح الفئات','لوح الفئات'),()=>`<div class="bwrap">${Core.turnChip()}${bg.done.length<bg.cats.length*3?cntBar(bg.h,bg.cats.length*3):cntBar(bg.h,bg.cats.length*3,1)}<div class="board" style="--n:${bg.cats.length}">${bg.cats.map((id,c)=>`<div><h3>${L2(cat(id).n)}</h3>${[0,1,2].map(r=>{const k=c+'-'+r,d=bg.done.includes(k);return `<button data-a="bq" data-v="${k}" ${d?'disabled':''}>${d?'':(r+1)*200}</button>`}).join('')}</div>`).join('')}</div>${bg.done.length==bg.cats.length*3&&Core.on?`<button class="pri xl" data-a="crown">${L('خلص اللوح! توّجوا الزعيم','انتهى اللوح! إلى التتويج')}</button>`:''}</div>`,Views.trivia)};
const PW={x2:['دبل','ضعف النقاط'],call:['اتصل بصديق','اتصل بصديق'],steal:['خطف السؤال','خطف السؤال']};
A.bq=k=>{const [c,r]=k.split('-').map(Number),q=bg.b[c][r],opts=shuffle(q.o);let open=false,sh=false,x2=false,only=null,tm;
const pts=()=>(r+1)*200*(x2?2:1)/(sh?2:1);
const draw=()=>Core.show(()=>L2(cat(bg.cats[c]).n),()=>`<div class="play">${Core.turnChip()}<div class="card"><small>${pts()} ${L('نقطة','نقطة')}${x2?' ×2':''}</small><div class="big q">${qtxt(q)}</div>${sh?`<ul class="ol">${opts.map(o=>`<li class="${open&&o==q.o[0]?'y':''}">${o}</li>`).join('')}</ul>`:''}${open?`<div class="ans">${q.o[0]}</div>`:'<div class="tm"></div>'}</div>
${open?Core.awardBtns(pts(),L2(cat(bg.cats[c]).n),()=>{bg.done.push(k);Core.nextTurn();board()},only,ok=>bg.h.push(ok)):`<div class="row"><button data-a="bsh" ${sh?'disabled':''}>${L('ورجينا خيارات (نص النقاط)','أظهر الخيارات (نصف النقاط)')}</button><button class="pri" data-a="bop">${L('ورجينا الجواب','أظهر الإجابة')}</button></div>
${!Core.on?'':`<div class="pw"><div style="--c:${tc(Core.T())}">${['x2','call'].map(p=>`<button data-a="pw" data-v="${Core.T()},${p}" ${bg.pw[Core.T()]?.[p]?'':'disabled'}>${L2(PW[p])}</button>`).join('')}</div>${only==null&&Core.night.teams.some((t,i)=>i!=Core.T()&&bg.pw[i]?.steal)?`<div class="st_"><b>${L('خطف:','خطف السؤال:')}</b>${Core.night.teams.map((t,i)=>i!=Core.T()&&bg.pw[i]?.steal?`<button class="team" style="--c:${tc(i)}" data-a="pw" data-v="${i},steal">${esc(t.n.replace(/^فريق /,''))}</button>`:'').join('')}</div>`:''}</div>`}`}</div>`,()=>board());
A.bsh=()=>{sh=true;Core.again()};A.bop=()=>{open=true;Core.stop();Core.again()};
A.pw=v=>{const [i,p]=v.split(',');bg.pw[i][p]=0;if(p=='x2')x2=true;if(p=='call'){tm.add(30);Core.toast(L('معك 30 ثانية زيادة، دق لحدا فهمان','30 ثانية إضافية'))}if(p=='steal'){only=+i;Core.toast(esc(Core.night.teams[i].n)+' '+L('خطفوا السؤال!','خطف السؤال!'))}Core.again()};
draw();tm=Core.timer(60,()=>{open=true;Core.again()})};
// ---------- ع السريع ----------
A.quick=()=>{let good=0,h=[],i=-1,q,opts,picked,tm,qs=shuffle(CATS.flatMap(c=>c.q.filter(q=>q.l<3).map(q=>({...q,c})))).slice(0,Math.ceil(10/Core.night.teams.length)*Core.night.teams.length),sum=Core.night.teams.map(()=>0);
const next=()=>{i++;picked=null;if(i>=qs.length){Core.stop();Core.snd('win');return Core.show(()=>L('ع السريع','الجولة السريعة'),()=>`<div class="play"><div class="card"><small>${L('خلصت الجولة','انتهت الجولة')}</small>${!Core.on?`<div class="big">${good}/${qs.length}</div>`:Core.night.teams.map((t,k)=>`<p class="fin" style="--c:${tc(k)}">${esc(t.n)} <b dir="ltr">+${sum[k]||0}</b></p>`).join('')}</div><div class="row two"><button class="xl" data-a="go" data-v="trivia">${L('لعبة تانية','لعبة أخرى')}</button><button class="pri xl" data-a="quick">${L('كمان جولة','جولة أخرى')}</button></div></div>`,Views.trivia)}
q=qs[i];opts=shuffle(q.o);draw();tm=Core.timer(20,()=>A.qa('-1'))};
const draw=()=>Core.show(()=>L('ع السريع','الجولة السريعة'),()=>`<div class="play">${Core.turnChip()}${cntBar(h,qs.length,picked!=null)}<div class="card"><small>${L2(q.c.n)}</small><div class="big q">${qtxt(q)}</div>${picked==null?'<div class="tm">20</div>':`<p>${picked==q.o[0]?pick(CHEERS):pick(BOOS)}</p>`}</div><div class="opts">${opts.map((o,k)=>`<button data-a="qa" data-v="${k}" class="${picked!=null?(o==q.o[0]?'y':o==picked?'n':''):''}" ${picked!=null?'disabled':''}>${o}</button>`).join('')}</div>${picked!=null?`<button class="pri xl" data-a="qn">${L('اللي بعده','التالي')}</button>`:''}</div>`,()=>{Core.stop();Views.trivia()});
A.qa=v=>{if(picked!=null)return;const left=tm?Math.ceil(tm.left()):0,T=Core.night.turn%Core.night.teams.length;Core.stop();picked=opts[v]??'';h.push(picked==q.o[0]?1:0);if(picked==q.o[0]){good++;const p=100+left*5;sum[T]=(sum[T]||0)+p;Core.award(T,p,L('ع السريع','الجولة السريعة'))}else Core.snd('no');Core.again()};
A.qn=()=>{Core.nextTurn();next()};
next()};
