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
prov(){const c=Core.deal('prov',PROVERBS);return mc({top:['شو التكملة؟','ما التكملة؟'],big:c[0]+' …',n:c[2]},c[1],PFAKE[c[0]])},
tf(){const c=Core.deal('tf',TF);return{top:['صح ولا كذب؟','صح أم خطأ؟'],big:c[0],n:c[2],o:[['صح','صحيح'],['كذب','خطأ']],a:c[1]=='1'?0:1}}};
// حزازير وخريطة بنفس نظام الأسئلة
Object.assign(QZ,{
mgov(){const g=Core.deal('rdis',DIS.d,g=>g.n);return{big:g.n,m:DIS.r.indexOf(g.r),o:g.r.d.map(d=>d.i),a:g.r.d.indexOf(g)}},
mname(){if(Math.random()<.35){const g=Core.deal('rdis',DIS.d,g=>g.n);return{...mc({big:['شو هالمنطقة؟','ما هذه المنطقة؟']},g.n,some(g.r.d.map(x=>x.n),g.n)),m:g.i}}
  const c=Core.deal('plc',PLACES);return{...mc({big:['شو هالمكان؟','ما هذا المكان؟'],n:c.t},c.n,some(PLACES.filter(p=>dist(p,c)>45).sort((a,b)=>dist(a,c)-dist(b,c)).slice(0,9).map(p=>p.n),c.n)),p:Geo.xy(c.lat,c.lon).map(Math.round)}},
mnear(){const k=pick(['near','near','far','n','s','e','w','km']),c=Core.deal('plc',PLACES),rest=shuffle(PLACES.filter(p=>p!=c)),n=c.n+': '+c.t,top=['البوصلة','البوصلة'];
  if(k=='km'){const d=rest.find(p=>dist(p,c)>70),r=Math.round(dist(c,d)/10)*10,f=pick([[.45,1.7],[1.6,2.3],[.35,.65]]).map(m=>Math.max(20,Math.round(r*m/10)*10)+' كم');return mc({top,n,big:[`قديش بين ${c.n} و${d.n}؟`,`كم المسافة بين ${c.n} و${d.n}؟`]},r+' كم',f)}
  const D={n:[p=>p.lat*111,'مين أشمل، يعني أقرب ع تركيا؟','أيها في أقصى الشمال؟'],s:[p=>-p.lat*111,'مين أجنب، يعني أقرب ع الأردن؟','أيها في أقصى الجنوب؟'],e:[p=>p.lon*91,'مين أشرق، يعني أقرب ع العراق؟','أيها في أقصى الشرق؟'],w:[p=>-p.lon*91,'مين أغرب، يعني أقرب ع البحر؟','أيها في أقصى الغرب؟'],near:[p=>-dist(c,p),`مين أقرب ع ${c.n}؟`,`أيها أقرب إلى ${c.n}؟`],far:[p=>dist(c,p),`مين أبعد عن ${c.n}؟`,`أيها أبعد عن ${c.n}؟`]}[k];
  let l;for(let t=0;t<200;t++){l=shuffle(rest).slice(0,3).sort((a,b)=>D[0](b)-D[0](a));if(D[0](l[0])-D[0](l[1])>30)break}
  return mc({top,n:k=='near'||k=='far'?l.map(p=>p.n+' '+Math.round(dist(c,p))+' كم').join('، '):l[0].n+': '+l[0].t,big:[D[1],D[2]]},l[0].n,l.slice(1).map(p=>p.n))}});
QZ.ear=()=>{const e=Ear.q(),k=shuffle([0,1,2,3]);return{top:['مين هالصوت؟','ما هذا الصوت؟'],big:e.t,o:k.map(i=>e.o[i]),a:k.indexOf(0),n:e.n,p:e.p[0]}};
QZ.place=()=>{const i=+Core.deal('pic',[...PICS.keys()].map(String));return{...mc({top:['وين هالمكان؟','أين هذا المكان؟'],big:'',n:PICS[i][2]},PICS[i][0],Pic.others(i).map(x=>PICS[x][0])),i}};
// الأعلام بالسهرة: نفس العلم ونفس الخيارات عند الكل بنفس اللحظة
QZ.flags=()=>{const F=Brain.T.FLAGS,i=+Core.deal('flg',[...F.keys()].map(String)),o=Brain.flagOpts(F[i]);return{top:['علم مين؟','علم أي بلد؟'],o:o.map(f=>f[0]),a:o.indexOf(F[i]),i}};
QZ.mix=()=>QZ[pick(['quick','quick','prov','tf'])]();
// أسئلة بتنكتب كتابة، بلا خيارات تفضح الجواب: w الجواب، alt أجوبة مقبولة كمان، tips تلميحات بتجي وحدة وحدة
const plain=w=>w.replace(/\s*\(.*\)/,''),paren=w=>(w.match(/\((.*)\)/)||[])[1];
const parts=w=>[...new Set(plain(w).split(' ').map(norm).filter(x=>x.length>2))],TITLE=['باشا','الملك','ابو','الدين','شيخ','العام'].map(norm);
const alts=(w,all)=>[plain(w),paren(w),...parts(w).filter(x=>!TITLE.includes(x)&&all.filter(y=>parts(y).includes(x)).length==1)].filter(Boolean);
const ALT={'محمد صلاح':['صلاح','مو صلاح'],'محمد علي كلاي':['محمد علي'],'صلاح الدين الأيوبي':['صلاح الدين'],'الظاهر بيبرس':['بيبرس'],'دمشق':['الشام'],'حماة':['حما'],'معرة النعمان':['المعرة'],'سعاد (أم عصام)':['سعاد'],'الجرو (هجرس)':['الجرو','هجرس'],
'التلفون':['موبايل','هاتف','جوال'],'اسمك':['اسمي','الاسم'],'الضو':['النور','الشمس','ضوء'],'الصمت':['السكوت'],'القنينة':['زجاجة','قزازة'],'إنت':['انا','نفسك','نفسي'],'المكنسة':['مقشة'],'أثر القدم':['الاثر','اثار القدم','اثر رجلي','خطواتك','الخطوات','اثار'],'الماي':['المي','الماء','ماء'],'خيالك':['الخيال','ظل','ظلك','خيالي','ظلي','الضل'],'الخيال':['ظل','ظلك','خيالك','الضل'],'أمك':['امي','الام','ماما'],'الضو أو الصوت':['الضو','الصوت','ضوء','نور'],'المركب':['سفينة','قارب','شختورة'],'القلم':['قلم رصاص'],'السور':['الحيط','سياج'],'النَفَس':['الهوا','الهواء','التنفس'],'الطنجرة':['قدر','طنجره'],'العيون':['العينين','عيونك','عين'],'الأصابع':['اصابع اليد','اصابيع','الاصبع'],'الفحم تحت الأركيلة':['الفحم','فحمة','القهوة','قهوه'],'السمسم (نصه: سم)':['سمسم'],'الملعب':['ملعب كرة قدم','استاد'],'الدخان':['سيجارة','سيكارة','السيجاره'],'الباب':['باب البيت'],'العمر':['عمرك','عمري'],'الغيمة':['غيوم','السحابة'],'الطاولة':['طربيزة','الكرسي'],'الإبرة':['ابره'],'المسمار':['مسامير'],'الفطر':['مشروم'],'البصل':['بصلة'],'البيضة':['بيض'],'الخريطة':['خارطة'],'البيانو':['بيانو'],'الرمانة':['رمان'],'الحفرة':['جورة'],'الكتاب':['دفتر']};
const TY={
emoji(){const c=Core.deal('emoji',EMOJI);return{e:c[0],top:c[2],w:c[1],alt:[c[1]],tips:[c[3]]}},
ridd(){const c=Core.deal('ridd',RIDDLES);return{q:c[0]+'؟',top:['شو هو؟','ما هو؟'],w:c[1],alt:[plain(c[1])],tips:[]}},
whom(){const c=Core.deal('who',WHOAMI);return{q:c[2],top:['مين أنا؟','من أنا؟'],w:c[0],alt:alts(c[0],WHOAMI.map(x=>x[0])),tips:[c[3],c[4]]}},
wsaid(){const c=Core.deal('said',WHOSAID);return{q:c[0],top:['مين هالشخصية؟','من هذه الشخصية؟'],w:c[1],alt:alts(c[1],WHOSAID.map(x=>x[1])),tips:[c[2],c[3]]}},
city(){const c=Core.deal('city',CITIES);return{q:c[1],top:['أي مدينة أنا؟','أي مدينة أنا؟'],w:c[0],alt:alts(c[0],CITIES.map(x=>x[0])),tips:[c[2],c[3]]}}};
// [الأيقونة، أقل عدد، الاسم، الشرح]
const GM={
mix:['bset',2,['خبيصة','تشكيلة'],['عشر أسئلة من كل شي، والأسرع بياخد أكتر','عشرة أسئلة منوعة، والأسرع يربح أكثر']],
quick:['quick',2,['ع السريع','الجولة السريعة'],['تاريخ وأكل ومسلسلات وجغرافيا','أسئلة من كل الفئات']],
salfe:['salfe',3,['برّا السالفة','خارج الموضوع'],['كل واحد بتوصله الكلمة ع تلفونه، إلا واحد','تصل الكلمة إلى الجميع إلا واحداً']],
draw:['draw',2,['ارسمها','ارسمها'],['واحد بيرسم والباقي بيكتبوا شو هي','يرسم أحدكم والبقية يكتبون التخمين']],
mpin:['mpin',2,['حطّ الدبوس','ضع الدبوس'],['وين هالمكان؟ والأقرب بيربح','أين هذا المكان؟ والأقرب يربح']],
most:['most',3,['مين أكتر واحد؟','من الأكثر؟'],['صوّتوا ع بعض بالسر','تصويت سري على بعضكم']],
rather:['rather',2,['لو خيّروك','لو خيّروك'],['مين متلك ومين ضدك؟','من يوافقك الرأي؟']],
emoji:['emoji',2,['شو هاد الإيموجي؟','ما هذه الرموز؟'],['اكتب الجواب، بلا خيارات','اكتب الإجابة، دون خيارات']],
prov:['prov',2,['كمّل المثل','أكمل المثل'],['نحنا منبلّش وإنتو بتكفّوا','نبدأ المثل وأنتم تكملونه']],
tf:['tf',2,['صح ولا كذب؟','صح أم خطأ؟'],['حكي قهوة، صدّقوه أو لأ','معلومات، منها الصحيح ومنها الخاطئ']],
whom:['whom',2,['مين أنا؟','من أنا؟'],['اكتب الاسم، وكل شوي بيجيك تلميح','اكتب الاسم، والتلميحات تظهر تباعاً']],
wsaid:['wsaid',2,['مين هالشخصية؟','من هذه الشخصية؟'],['من المسلسلات السورية، واكتب الاسم كتابة','من المسلسلات السورية، واكتب الاسم']],
city:['city',2,['أي مدينة أنا؟','أي مدينة أنا؟'],['تلات تلميحات واكتب اسم المدينة','ثلاثة تلميحات واكتب اسم المدينة']],
tawla:['tawla',2,['طاولة محبوسة','طاولة محبوسة'],['واحد ضد واحد، والباقي بيتفرّج','واحد ضد واحد والبقية تشاهد']],
tawfr:['tawla',2,['طاولة فرنجية','طاولة فرنجية'],['الكلاسيكية: بتاكل الحجر وبيرجع من الأول','الكلاسيكية: الحجر المأكول يعود من البداية']],
ur:['ur',2,['لعبة أور الملكية','لعبة أور الملكية'],['أقدم من الطاولة: لعبة ملوك عمرها 4500 سنة','لعبة ملكية عمرها 4500 سنة']],
mem:['mem',2,['وين جوزها؟','أين توأمها؟'],['اقلب كرتين، وإذا لقيت الجوز بتكمّل','اقلب بطاقتين، وتتابع إن تطابقتا']],
word:['word',2,['كلمة السر','كلمة السر'],['نفس الكلمة للكل، ومين بيلاقيها أول؟','الكلمة نفسها للجميع، فمن يجدها أولاً؟']],
time:['time',2,['مين قبل مين؟','رتّب الأحداث'],['خمس أحداث من الأقدم للأجدد','خمسة أحداث من الأقدم إلى الأحدث']],
ridd:['ridd',2,['حزّر فزّر','ألغاز شعبية'],['حزازير من أيام ستّي، واكتب الجواب','ألغاز من التراث، واكتب الإجابة']],
scr:['scr',2,['حروف مخربطة','حروف مبعثرة'],['اكتب الكلمة قبل رفيقك','اكتب الكلمة قبل غيرك']],
taboo:['taboo',2,['ممنوع تقول','كلمات ممنوعة'],['واحد بيشرح كتابة بلا الكلمات الحمرا','يشرح أحدكم كتابةً دون الكلمات الحمراء']],
mgov:['mgov',2,['وين المنطقة؟','أين المنطقة؟'],['اكبس عليها قبل الباقي','اضغط عليها قبل الآخرين']],
mname:['mname',2,['شو اسمها؟','ما اسمها؟'],['مكان مضوّي ع الخريطة','مكان مضاء على الخريطة']],
mnear:['mnear',2,['البوصلة','البوصلة'],['مين أقرب ومين أشمل؟','من أقرب ومن في الشمال؟']],

catch:['catch',2,['الحق الكاسة!','التقط الكأس!'],['كلكن سوا، ومين بيلقّط أكتر؟','العبوا معاً، ومن يلتقط أكثر؟']],
snake:['snake',2,['خرطوم الأركيلة','خرطوم الأركيلة'],['خمسين ثانية، والأطول بيربح','خمسون ثانية والأطول يفوز']]};
GM.ear=['ear',2,['مين هالصوت؟','ما هذا الصوت؟'],['آلات ومقامات وإيقاعات، علّوا الصوت','آلات ومقامات وإيقاعات، ارفعوا الصوت']];GM.place=['place',2,['وين هالمكان؟','أين هذا المكان؟'],['صورة مبكسلة عم توضح، والأسرع بياخد أكتر','صورة مبكسلة تتضح، والأسرع يربح أكثر']];
GM.war=['war',2,['حرب المحافظات','حرب المحافظات'],['لحد ستة، وكل جواب صح بمحافظة','حتى ستة لاعبين، وكل إجابة صحيحة بمحافظة']];GM.bas=['bas',2,['باصرة','باصرة'],['تنين، أو أربعة شركا','اثنان، أو أربعة شركاء']];GM.kon=['kon',2,['كونكان','كونكان 51'],['من تنين لأربعة، تلات أدوار','من اثنين إلى أربعة، ثلاث جولات']];GM.brj=['brj',2,['برجيس','برجيس'],['من تنين لأربعة، بالودع','من اثنين إلى أربعة، بالودع']];
const GR=[[['لعب الشلّة','ألعاب المجموعة'],'har salfe most rather souq'],[['رسم وتمثيل','رسم وتمثيل'],'fone draw taboo'],[['قدّام بعض','وجهاً لوجه'],'trn t41 trx trxc bas kon tawla tawfr dama wish brj ur mem'],[['سؤال وجواب','أسئلة وأجوبة'],'quick mix tf whom wsaid time ear'],[['كلمات وأمثال','كلمات وأمثال'],'emoji prov ridd scr word'],[['جغرافيا','جغرافيا'],'war place mpin mgov mname mnear city flags'],[['أتاري','أركيد'],'catch snake'],...Brain.GROUPS.map(([t,l])=>[t,l.join(' ')])].map(([t,l])=>[t,l.split(' ')]);
GM.har=['har',4,['مين الحرامي؟','من الحرامي؟'],['الليل للحرامي والنهار للتصويت، وأبو صطيف بيحكي القصة','أدوار سرية وتصويت، والراوي أبو صطيف']];GM.wish=['wish',2,['وقّع الوشوش','خمّن الوجه'],['كل واحد بينقّي وش بالسر، والتاني بيسأل لحتى يلاقيه','يختار كل لاعب وجهاً سرّاً، ويسأل الآخر حتى يجده']];GM.dama=['dama',2,['ضامة','ضامة'],['واحد ضد واحد، والأكل إجباري','واحد ضد واحد والأكل إلزامي']];GM.souq=['souq',2,['دبّر راسك بالسوق','فن المساومة'],['نفس البيّاعين للكل، ومين بيكاسر أحسن؟','البائعون أنفسهم للجميع، فمن يساوم أفضل؟']];GM.trn=['trp',2,['طرنيب','طرنيب'],['لحد أربعة، وشلّة القهوة بتعبّي المقاعد الفاضية','حتى أربعة، ولاعبون آليون للمقاعد الفارغة']];GM.trx=['trp',2,['تركس','تركس'],['أربع ممالك، 20 دور. للسهرات الطويلة','أربع ممالك، 20 جولة']];GM.trxc=['trp',2,['تركس كومبلكس','تركس كومبلكس'],['العقود الأربعة سوا وبعدها تركس، 8 أدوار','العقود الأربعة معاً ثم تركس، 8 جولات']];GM.t41=['trp',2,['طرنيب 41','طرنيب 41'],['كل واحد بيطلب لحاله، والكبة طرنيب','طلب فردي والقلوب طرنيب']];
GM.fone=['fone',3,['التلفون الخربان','الهاتف المعطّل'],['اكتب جملة، غيرك بيرسمها، وغيره بيحزرها، وشوفوا وين بتوصل','جملة يرسمها غيرك ثم يخمّنها آخر، وانظروا أين تصل']];
for(const k of Brain.NAMES)GM[k]=[k,2,Brain.BR[k][1],Brain.BR[k][2]];
const ARCD=['catch','snake',...Brain.NAMES.filter(k=>k!='flags')],DR=g=>g=='draw'||g=='taboo';

// ===== جهة المضيف =====
let H=null,ht=0;
const live=()=>H.ps.filter(p=>!p.gone),here=()=>live().filter(p=>p.on),byI=i=>live().find(p=>p.i==i);
const keep=()=>H&&ses.set({r:'host',code:H.code,pc:H.pc,ps:H.ps.map(({id,i,n,s,gone,lk,st})=>({id,i,n,s,gone,lk,st}))});
const phase=(ph,sec,done)=>{clearTimeout(ht);H.ph=ph;H.k++;H.end=now()+sec*1000;H.sec=sec;H.done=done;if(sec)ht=setTimeout(done,sec*1000);sync()};
const left=()=>Math.max(0,H.end-now());
const give=(p,n)=>{if(!p||!n)return;p.s+=n;p.r+=n;H.R.got[p.id]=(H.R.got[p.id]||0)+n};
const begin=(g,opt)=>{if(!GM[g]||here().length<GM[g][1])return;H.g=g;H.opt=opt;H.i=-1;live().forEach(p=>p.r=0);H.order=shuffle(here().map(p=>p.id));
  H.N=g=='salfe'||g=='har'||g=='souq'||g=='fone'||BD[g]?1:ARCD.includes(g)&&Brain.has(g)?1:ARCD.includes(g)?2:g=='word'?3:g=='time'?5:g=='scr'||TY[g]?8:DR(g)?Math.min(12,H.order.length<4?H.order.length*2:H.order.length):g=='mpin'?6:g=='most'||g=='rather'?8:10;turn()};
const finish=()=>{H.R={a:{},got:{}};keep();phase('end',0)};
const lobby=()=>{H.g=null;H.R=null;phase('lobby',0)};
const turn=()=>{if(++H.i>=H.N)return finish();const R=H.R={a:{},got:{}},g=H.g;
  if(BD[g])return seat(g);
  if(g=='har')return HR.start(R);
  if(g=='fone')return FN.start(R);
  if(g=='souq'){R.sd=rnd(4e9)+1;return phase('ask',240,reveal)}
  if(g=='word'){R.w=Core.deal('word',WORDS);R.g={};return phase('ask',150,reveal)}
  if(g=='time'){let c;do c=shuffle(TIMELINE).slice(0,5);while(new Set(c.map(x=>x.y)).size<5);R.o=c;R.right=c.slice().sort((a,b)=>a.y-b.y);return phase('ask',75,reveal)}
  if(g=='scr'){const c=Core.deal('scr',SCRAMBLE),w=[...c[0].replace(/ /g,'')];R.w=c[0];R.tip=c[1];do R.t=shuffle(w);while(R.t.join('')==w.join(''));phase('ask',45,reveal);const k=H.k;return void setTimeout(()=>{if(H&&H.R==R&&H.k==k){R.hint=1;sync()}},22000)}
  const ty=TY[g]?g:g=='mix'&&Math.random()<.5?pick(['whom','wsaid','city','ridd','emoji']):0;
  if(ty){const q=R.ty=TY[ty](),n=q.tips.length+1;R.w=q.w;q.alt.push(q.w,...(ALT[q.w]||[]));R.hint=0;phase('ask',60,reveal);const k=H.k;for(let i=1;i<=n;i++)setTimeout(()=>{if(H&&H.R==R&&H.k==k){R.hint=i;sync()}},i*54e3/(n+1));return}
  if(ARCD.includes(g))return phase('ask',Brain.has(g)?Brain.BR[g][0]+5:62,reveal);
  if(QZ[g]){R.q=QZ[g]();return phase('ask',g=='tf'||g=='flags'?15:22,reveal)}
  if(g=='mpin'){const c=Core.deal('plc',PLACES);R.q={n:c.n,t:c.t,p:Geo.xy(c.lat,c.lon).map(Math.round)};return phase('ask',30,reveal)}
  if(g=='rather'){R.q=Core.deal('rather',RATHER);return phase('ask',25,reveal)}
  if(g=='most'){R.q=Core.deal('most',MOST);R.pl=here().map(p=>p.id);return phase('ask',30,reveal)}
  if(DR(g)){// اللي طلع من السهرة منمرّق دوره
    let id;for(let t=0;t<H.order.length;t++){id=H.order[(H.i+t)%H.order.length];if(here().some(p=>p.id==id))break}
    R.by=id;R.st=[];R.log=[];if(g=='taboo'){const c=Core.deal('taboo',TABOO);R.w=c.w;R.b=c.b;return phase('draw',90,reveal)}const all=[...DECKS.food.w,...DECKS.animal.w,...DECKS.place.w,...SALFE.thing.w];R.w3=[0,0,0].map(()=>Core.deal('draw',all));return phase('pick',15,()=>drawGo(R.w3[0]))}
  if(g=='salfe'){const ws=(SALFE[H.opt]||SALFE.food).w;R.w=Core.deal('salfe'+H.opt,ws);R.pl=shuffle(here().map(p=>p.id));R.out=pick(R.pl);R.six=shuffle([R.w,...some(ws,R.w,5)]);R.cl=[];return phase('clue',60,clues)}};
const drawGo=w=>{const R=H.R;R.w=w;phase('draw',80,reveal);const k=H.k;setTimeout(()=>{if(H&&H.R==R&&H.k==k&&H.ph=='draw'){R.hint=1;sync()}},40000)};
// ===== واحد ضد واحد: الطاولة وأور والذاكرة. الرابح بيضل، والباقي بالدور =====
const byId=id=>H.ps.find(p=>p.id==id),lat=(ms,f)=>{const R=H.R;clearTimeout(R.tm);R.tm=setTimeout(()=>{if(H&&H.R==R&&H.ph=='board')f()},ms)},rnd=n=>{const a=new Uint32Array(1);do crypto.getRandomValues(a);while(a[0]>=4294967296-4294967296%n);return a[0]%n};
const seat=g=>{const R=H.R,c=H.cnt=H.cnt||{},l=shuffle(here().map(p=>p.id)).sort((a,b)=>(c[a]||0)-(c[b]||0));if(H.wg==g&&l.length>2&&l.includes(H.win))l.unshift(...l.splice(l.indexOf(H.win),1));
  R.pl=shuffle(g=='mem'?l:l.slice(0,XB[g]||(CDS[g]?4:2)));R.pl.forEach(id=>c[id]=(c[id]||0)+1);R.G=BD[g].start(R);phase('board',0)};
const won=(i,n)=>{const R=H.R;clearTimeout(R.tm);R.win=i;if(i>=0){give(byId(R.pl[i]),n);H.win=R.pl[i];H.wg=H.g}keep();phase('show',0)};
const twb=mode=>({start:()=>({s:Tawla.start(mode),mode,turn:rnd(2),rolled:null,dice:[],hist:[],none:false}),
  pass(R){const G=R.G;Object.assign(G,{turn:1-G.turn,rolled:null,dice:[],hist:[],none:false});if(Tawla.stuck(G.s,mode))return won(-1);sync()},
  on(R,i,d){const G=R.G;if(i!=G.turn)return;const lg=()=>Tawla.legal(G.s,i,G.dice,mode);
    if(d.a=='roll'&&!G.rolled){const x=rnd(6)+1,y=rnd(6)+1;G.rolled=[x,y];G.dice=x==y?[x,x,x,x]:[x,y];G.hist=[];if(!lg().length){G.none=true;lat(2200,()=>this.pass(R))}return sync()}
    if(d.a=='move'&&G.rolled){const m=lg().find(m=>m.from===d.from&&m.to===d.to&&m.d===d.d);if(!m)return;G.hist.push({s:G.s,dice:G.dice});G.s=Tawla.apply(G.s,i,m.from,m.to,mode);G.dice=Tawla.drop(G.dice,m.d);if(G.s.off[i]==15){R.mars=!G.s.off[1-i];return won(i,R.mars?1000:500)}return sync()}
    if(d.a=='undo'&&G.hist.length){const h=G.hist.pop();G.s=h.s;G.dice=h.dice;return sync()}
    if(d.a=='done'&&G.rolled&&!G.none&&!lg().length)this.pass(R)},
  view:G=>({...G,hist:G.hist.length})});
// الطرنيب: لحد أربع لاعبين. تنين بيكونوا شركا، والآلي بياخد المقاعد الفاضية واللي انقطع خطه
const CDS={trn:'tr',t41:'t41',trx:'tx',trxc:'cx'};
const trb=(m,E=CardT.eng(m))=>({start(R){const n=R.pl.length,G=E.start(m,m=='tr'?31:21);G.seats=n==2?[0,-1,1,-1]:n==3?[0,1,2,-1]:[0,1,2,3];R.G=G;this.go(R);return G},
  go(R){const G=R.G,nx=()=>{this.go(R);sync()};clearTimeout(R.tm);
    if(G.ph=='redeal')return lat(1500,()=>{E.next(G);nx()});
    if(G.ph=='trick')return lat(750,()=>{E.collect(G);nx()});
    if(G.ph=='hand')return lat(6500,()=>{E.next(G);nx()});
    if(G.ph=='over')return lat(1500,()=>{const w=E.wins(G).filter(p=>G.seats[p]>=0).map(p=>G.seats[p]);w.forEach(i=>give(byId(R.pl[i]),500));won(w.length?w[0]:-1,0)});
    const h=G.seats[G.turn],here_=()=>{const p=h>=0&&byId(R.pl[h]);return p&&p.on&&!p.gone};
    if(!here_())lat(h<0?(G.ph=='play'?420:700):5000,()=>{if(!here_())E.act(G,G.turn,E.ai(G,G.turn));nx()})},
  on(R,i,d){const G=R.G,p=G.seats.indexOf(i);if(i<0||p<0||typeof d.v!='string')return;if(E.act(G,p,CardT.parse(d.v))){this.go(R);sync()}},
  view:(G,i)=>({...E.view(G,i<0?-1:G.seats.indexOf(i)),seats:G.seats})});
// باصرة وكونكان وبرجيس وحرب المحافظات: محرّكاتهن كلها بنفس الأزرار
ICO.har=`..kkkk..
.kkkkkk.
kkkkkkkk
kwbkkwbk
kkkkkkkk
.kssssk.
.ksrrsk.
..kkkk..`;
const XB={dama:2,wish:2,bas:4,kon:4,brj:4,war:6};
const xb=(id,E=XG.DEF[id].E)=>({start(R){const h=R.pl.length,n=id=='bas'&&h>2?4:h,G=E.start(n,{tot:3,m:h>2?2:4,ask:XG.ask});G.seats=[...Array(n).keys()].map(i=>i<h?i:-1);R.G=G;this.go(R);return G},
  go(R){const G=R.G,nx=()=>{this.go(R);sync()},w=E.wait(G);clearTimeout(R.tm);
    if(G.ph=='over')return lat(1500,()=>{const l=E.wins(G).filter(p=>G.seats[p]>=0).map(p=>G.seats[p]);l.forEach(i=>give(byId(R.pl[i]),500));won(l.length?l[0]:-1,0)});
    if(w!=null&&G.ph!='ask')return lat(w,()=>{E.adv(G);nx()});
    const h=G.seats[G.turn],here_=()=>{const p=h>=0&&byId(R.pl[h]);return p&&p.on&&!p.gone};
    if(!here_())return lat(h<0?1100:5000,()=>{if(!here_())E.act(G,G.turn,E.ai(G,G.turn));nx()});
    if(G.ph=='ask'){G.due=now()+w;lat(w,()=>{E.adv(G);nx()})}},
  on(R,i,d){const G=R.G,p=G.seats.indexOf(i);if(i<0||p<0||typeof d.v!='string'||d.v.length>120)return;if(E.act(G,p,d.v)){this.go(R);sync()}},
  view:(G,i)=>({...E.view(G,i<0?-1:G.seats.indexOf(i)),seats:G.seats,ms:G.ph=='ask'?Math.max(0,G.due-now()):0})});
const BD={dama:xb('dama'),wish:xb('wish'),bas:xb('bas'),kon:xb('kon'),brj:xb('brj'),war:xb('war'),trn:trb('tr'),t41:trb('t41'),trx:trb('tx'),trxc:trb('cx'),tawla:twb('mahbusa'),tawfr:twb('fr'),
ur:{start:()=>({...Ur.start(),turn:rnd(2),n:0}),
  step(R,m){const G=R.G,i=G.turn,r=Ur.move(G,i,m);R.G={...r.s,roll:null,sum:null,last:G.roll,lsum:G.sum,n:G.n+1,mv:{pl:i,a:m.a,t:m.t,hit:r.hit,ro:r.again},turn:r.again||r.win?i:1-i};if(r.win)won(i,500);else sync()},
  on(R,i,d){const G=R.G;if(i!=G.turn)return;
    if(d.a=='roll'&&!G.roll){G.roll=[0,0,0,0].map(()=>rnd(2));G.sum=G.roll.reduce((a,b)=>a+b);const l=Ur.legal(G,i,G.sum);G.none=!l.length;if(G.none)lat(1900,()=>{R.G={...G,roll:null,last:G.roll,lsum:G.sum,none:false,turn:1-i};sync()});else if(l.length==1)lat(1100,()=>this.step(R,l[0]));return sync()}
    if(d.a=='go'&&G.roll){const m=Ur.legal(G,i,G.sum).find(m=>m.a===d.v);if(m){clearTimeout(R.tm);this.step(R,m)}}},view:G=>G},
mem:{start(){const E=shuffle('🫖 ☕ 🍉 🍋 🧆 🥙 🍢 🧅 🍆 🫒 🍯 🍅 🥚 🍇 🌶️ 🥜'.split(' ')).slice(0,8);return{f:shuffle([...E,...E]),ok:{},up:[],turn:0}},
  next(R){const G=R.G,n=R.pl.length;G.up=[];for(let t=1;t<=n;t++){const i=(G.turn+t)%n,p=byId(R.pl[i]);if(p&&p.on&&!p.gone){G.turn=i;break}}},
  on(R,i,d){const G=R.G,k=d.v;if(i!=G.turn||d.a!='go'||!Number.isInteger(k)||k<0||k>15||G.up.length>1||G.up.includes(k)||G.ok[k]!=null)return;G.up.push(k);
    if(G.up.length==2){const[a,b]=G.up;if(G.f[a]==G.f[b]){G.ok[a]=G.ok[b]=i;G.up=[];give(byId(R.pl[i]),100);if(Object.keys(G.ok).length==16){R.end=1;lat(900,()=>won(-1))}}else lat(1300,()=>{this.next(R);sync()})}sync()},
  view:G=>({turn:G.turn,up:G.up,ok:G.ok,f:G.f.map((e,k)=>G.up.includes(k)||G.ok[k]!=null?e:'')})}};
// حدا من اللاعبين طلع
const quitB=()=>{const R=H.R;if(CDS[H.g]||XB[H.g]){if(!here().some(p=>R.pl.includes(p.id))){won(-1);return true}BD[H.g].go(R);return false}if(H.g=='mem'){if(R.end)return false;if(here().filter(p=>R.pl.includes(p.id)).length<1){won(-1);return true}const p=byId(R.pl[R.G.turn]);if(!p||!p.on||p.gone){clearTimeout(R.tm);BD.mem.next(R)}return false}
  const g=R.pl.findIndex(id=>byId(id)?.gone);if(g<0)return false;R.left=1;won(1-g,0);return true};
// ===== كل واحد ع شاشته: كلمة السر، الترتيب، الحروف، التركيب، الأتاري =====
// الأمثال كل واحد بيكتبها شكل، فمنسامح بكم حرف
const lev=(a,b)=>{let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]!=b[j-1]));p=c}return p[b.length]};
const XT={
word(p,v,l){const R=H.R;if(typeof v!='string'||!/^[ء-ي]{5}$/.test(v))return;const g=R.g[p.id]=R.g[p.id]||[],W=[...R.w].map(nz);if(g.length>5)return;const t=[...v].map(nz);g.push(t.join(''));const ok=t.join('')==W.join('');if(ok||g.length>5)R.a[p.id]={v:ok?g.length:0,l,f:1};return 1},
time(p,v,l){if(!Array.isArray(v)||v.length!=5||v.slice().sort().join()!='0,1,2,3,4')return;H.R.a[p.id]={v:v.map(Number),l,f:1};return 1},
scr(p,v,l){v=str(v,30);if(!v)return;const R=H.R,a=norm(v),b=norm(R.w);if(a==b){R.a[p.id]={v:1,l,f:1};give(p,400+Math.round(l/H.sec*.06)*10);return 1}tell(p,{t:near(a,b)?'near':'no'})},
typed(p,v,l){v=str(v,60);const a=norm(v);if(!a)return;const R=H.R,m=Math.min(...R.ty.alt.map(w=>{const b=norm(w),n=lev(a,b);return n<=Math.floor(b.length/5)?0:n/b.length}));if(!m){R.a[p.id]={v:1,l,f:1};give(p,300+Math.round(l/H.sec*.07)*10);return 1}if(m>.4&&a.length>2)(R.wr=R.wr||[]).push({n:p.n,v:v.slice(0,30)});tell(p,{t:m<=.4?'warm':'no'})},
catch(p,v,l){if(!Number.isInteger(v)||v<0||v>3000)return;H.R.a[p.id]={v,l,f:1};return 1}};XT.snake=XT.catch;for(const k of Brain.NAMES)if(k!='flags')XT[k]=XT.catch;XT.souq=(p,v,l)=>Number.isInteger(v)&&v>=0&&v<=1000&&XT.catch(p,v,l);XT.har=(p,v,l)=>HR.take(p,v,l);XT.fone=(p,v,l)=>FN.take(p,v,l);
// ===== التلفون الخربان: كل واحد معه دفتر، والدفاتر بتلفّ. الشكل بـfone.js =====
const FN={
  start(R){R.pl=shuffle(here().map(p=>p.id)).slice(0,12);R.n=Math.min(R.pl.length,8);R.s=0;R.id=rnd(1e9);R.bk=R.pl.map(()=>[]);R.sg=R.pl.map(()=>Fone.three());this.go()},
  book:(R,i)=>(i+R.s)%R.pl.length,
  go(){const R=H.R;R.a={};R.df={};phase('ask',{w:60,d:110,g:50}[Fone.kind(R.s)],()=>this.next());here().forEach(p=>this.pics(p))},
  clean:(R,v)=>Fone.kind(R.s)=='d'?(Pad.ok(v)?v:''):str(v,60),
  take(p,v,l){const R=H.R;if(H.ph!='ask'||!R.pl.includes(p.id))return;v=this.clean(R,v);if(!v)return;R.a[p.id]={v,l,f:1};return 1},
  next(){const R=H.R,k=Fone.kind(R.s);R.pl.forEach((id,i)=>{const b=R.bk[this.book(R,i)];b.push({id,k,v:R.a[id]?.v||R.df[id]||(k=='w'?R.sg[i][0]:'')})});if(++R.s<R.n)return this.go();R.a={};R.b=0;R.s--;this.page()},
  page(){const R=H.R,b=R.bk[R.b];R.lk=b.map(()=>new Set());for(let i=2;i<b.length;i+=2)if(Fone.same(b[i].v,b[i-2].v)){give(byId(b[i].id),150);give(byId(b[i-1].id),150)}
    phase('book',0,()=>{if(++R.b<R.bk.length)return this.page();finish()});here().forEach(p=>this.pics(p))},
  like(p,e){const R=H.R,x=R.bk[R.b][e];if(!x||!Number.isInteger(e)||x.id==p.id||R.lk[e].has(p.id))return;R.lk[e].add(p.id);give(byId(x.id),50);sync()},
  // الصور بتنبعت لحالها، كل وحدة مرة، وبس للي لازم يشوفها
  pics(p){const R=H.R;if(!R?.bk)return;const go=(b,s)=>R.bk[b][s]?.k=='d'&&R.bk[b][s].v&&tell(p,{t:'bp',id:R.id+'-'+b+'-'+s,s:R.bk[b][s].v});
    if(H.ph=='book')R.bk[R.b].forEach((_,s)=>go(R.b,s));else if(H.ph=='ask'&&Fone.kind(R.s)=='g'){const i=R.pl.indexOf(p.id);if(i>=0)go(this.book(R,i),R.s-1)}},
  view(d,p){const R=H.R,i=R.pl.indexOf(p.id),ix=id=>byId(id)?.i;d.mine=R.a[p.id]?1:undefined;d.pl=R.pl.map(ix);d.s=R.s;d.n=R.n;d.in=i>=0;d.kd=Fone.kind(R.s);
    if(H.ph=='book'){d.b=R.b;d.nb=R.bk.length;d.ow=ix(R.pl[R.b]);d.bk=R.bk[R.b].map((e,s)=>({i:ix(e.id),k:e.k,v:e.k=='d'?(e.v?R.id+'-'+R.b+'-'+s:''):e.v,l:R.lk[s].size,me:R.lk[s].has(p.id)?1:0}));return}
    if(i<0)return;const b=this.book(R,i),e=R.bk[b][R.s-1];if(d.kd=='w')d.sg=R.sg[i];else if(d.kd=='d')d.w=e.v||L('شي بيضحّك','شيء مضحك');else d.p=e.v?R.id+'-'+b+'-'+(R.s-1):''}};
// ===== مين الحرامي؟ القواعد بـhara-engine.js =====
const HR={ix:id=>H.R.pl.indexOf(id),acts(){const R=H.R,o={};for(const id in R.a){const i=this.ix(id),v=R.a[id].v;if(i>=0)o[i]=v}return o},
  start(R){R.pl=shuffle(here().map(p=>p.id)).slice(0,12);R.S=Hara.start(R.pl.length);R.log=[];phase('role',15,()=>this.dusk())},
  dusk(){if(this.away())return;H.R.a={};phase('night',35,()=>{const R=H.R;Hara.night(R.S,this.acts()).forEach(i=>give(byId(R.pl[i]),50));R.a={};phase('dawn',8,()=>R.S.w?this.end():this.talk())})},
  talk(){if(this.away())return;H.R.a={};H.R.log=[];phase('talk',120,()=>this.poll())},poll(){H.R.a={};phase('vote',40,()=>{const R=H.R;R.vt=this.acts();Hara.vote(R.S,R.vt);R.a={};phase('verdict',9,()=>R.S.w?this.end():this.dusk())})},
  end(){const R=H.R,S=R.S;R.a={};R.pl.forEach((id,i)=>{const p=byId(id);if(!p||p.gone)return;if(S.w=='h'?S.r[i]=='h':S.r[i]!='h')give(p,S.w=='h'?800:S.al[i]?600:500)});keep();phase('show',0)},
  take(p,v,l){const R=H.R,S=R.S,i=this.ix(p.id);if(i<0||!S.al[i])return;if(H.ph=='role'||H.ph=='talk')v=1;else if(H.ph=='night'){if(!Hara.can(S,i,v))return}else if(H.ph=='vote'){if(v!==-1&&!(Number.isInteger(v)&&S.al[v]&&v!=i))return}else return;R.a[p.id]={v,l,f:1};return 1},
  // اللي مقطوع فحصين ورا بعض (الليل والنهار) بيطلع من الدور، والقطعة الصغيرة ما بتأذي حدا
  away(){const R=H.R,S=R.S,w=R.aw||[];let c=0;R.aw=R.pl.filter((id,i)=>{const p=byId(id);if(!S.al[i]||p?.on)return false;if(w.includes(id)){S.al[i]=0;c=1}return true});if(c&&Hara.over(S)){this.end();return true}return false},
  // اللي طلع من السهرة عن جد، منعتبره طلع من الحارة
  left(){const R=H.R,S=R.S;if(!S||H.ph=='show')return false;let c=0;R.pl.forEach((id,i)=>{if(S.al[i]&&byId(id)?.gone){S.al[i]=0;c=1}});if(c&&Hara.over(S)){clearTimeout(ht);this.end();return true}return false}};
const clues=()=>{const R=H.R;R.cl.push(Object.fromEntries(R.pl.map(id=>[id,R.a[id]?.v||''])));R.a={};R.cl.length<2?phase('clue',60,clues):phase('vote',45,judge)};
const judge=()=>{const R=H.R,c={};R.votes=R.a;for(const id in R.a){const t=byI(R.a[id].v);if(t)c[t.id]=(c[t.id]||0)+1}
  const m=Math.max(0,...Object.values(c)),top=Object.keys(c).filter(k=>c[k]==m);R.hit=top.length==1&&top[0]==R.out;
  R.pl.forEach(id=>{const p=H.ps.find(p=>p.id==id);if(id==R.out){if(!R.hit)give(p,500)}else{if(R.hit)give(p,200);if(R.a[id]&&byI(R.a[id].v)?.id==R.out)give(p,200)}});R.a={};phase('guess',25,reveal)};
const reveal=()=>{const R=H.R,g=H.g;
  if(R.q&&QZ[g])for(const p of live()){const a=R.a[p.id];if(a&&a.v==R.q.a)give(p,500+Math.round(a.l/H.sec/20)*10)}
  if(g=='mpin')for(const p of live()){const a=R.a[p.id];if(!a)continue;a.km=Math.round(Geo.km(a.v[0]-R.q.p[0],a.v[1]-R.q.p[1]));give(p,a.km<15?1000:Math.max(0,Math.round((1000-a.km*5)/10)*10))}
  if(R.wr?.length&&R.w){const x=pick(R.wr);(H.mo=H.mo||[]).push({n:x.n,v:x.v,w:plain(R.w)});H.mo=H.mo.slice(-20)}
  for(const p of live()){const a=R.a[p.id];if(!a)continue;
    if(g=='word'&&a.v)give(p,1100-a.v*100+Math.round(a.l/H.sec/50)*10);
    if(g=='time')give(p,a.v.filter((x,k)=>R.o[x]==R.right[k]).length*150);
    if(ARCD.includes(g)||g=='souq')give(p,a.v)}
  if(g=='rather'){const c=[0,1].map(k=>Object.values(R.a).filter(a=>a.v==k).length),m=Math.max(...c);for(const p of live()){const a=R.a[p.id];if(a&&c[a.v]==m)give(p,100)}}
  if(g=='most'){const c={};Object.values(R.a).forEach(a=>c[a.v]=(c[a.v]||0)+1);const m=Math.max(0,...Object.values(c));for(const p of live()){const a=R.a[p.id];if(a&&c[a.v]==m)give(p,100)}}
  if(g=='salfe'){const a=R.a[R.out];R.right=!!a&&R.six[a.v]==R.w;if(R.right)give(H.ps.find(p=>p.id==R.out),300)}
  keep();phase('show',g=='salfe'?0:g=='flags'?6:g=='tf'?8:['word','time','mname','mnear'].includes(g)?12:9,g=='salfe'?undefined:turn)};
// مين لازم يجاوب بهالمرحلة؟
const must=()=>{const R=H.R,P=here();if(DR(H.g))return P.filter(p=>p.id!=R.by);if(H.g=='salfe')return P.filter(p=>H.ph=='guess'?p.id==R.out:R.pl.includes(p.id));if(H.g=='most'||H.g=='fone')return P.filter(p=>R.pl.includes(p.id));if(H.g=='har')return P.filter(p=>R.S.al[R.pl.indexOf(p.id)]);return P};
const OPEN=['ask','clue','vote','guess','draw','role','night','talk'];
const settle=()=>{if(H.R&&H.ph=='board')return quitB();if(H.R&&H.g=='har'&&HR.left())return true;if(!H.R||!OPEN.includes(H.ph))return false;const m=must();if(H.ph=='draw'&&!here().some(p=>p.id==H.R.by)&&!H.ps.some(p=>p.id==H.R.by&&!p.gone)){clearTimeout(ht);H.done();return true}if(!m.length||!m.every(p=>H.R.a[p.id]?.f))return false;clearTimeout(ht);H.done();return true};
// كل شي بيبعته لاعب بيمرق من هون، وما منصدّق شي بلا فحص
const got=(p,d)=>{if(!H||p.gone)return;if(Talk.on(p,d))return;const R=H.R;
  if(d.t=='go'&&p.id==H.me)return H.ph=='lobby'||H.ph=='end'?begin(d.g,d.o):0;
  if(d.t=='nx'&&p.id==H.me){if(d.k!=H.k)return;if(H.ph=='show')return turn();if(H.done&&H.ph!='end'&&H.ph!='lobby'){clearTimeout(ht);return H.done()}return}
  if(d.t=='lob'&&p.id==H.me)return lobby();
  if(d.t=='lk'){if(!Look.ok(d.v)||p.lk==d.v)return;p.lk=d.v;keep();return sync()}
  if(d.t=='nm'){const n=str(d.v,14);if(!n)return;p.n=uniq(n,p.id);keep();return sync()}
  if(d.t=='sit'){const v=+d.v;if(!Number.isInteger(v)||v<0||v>11||live().some(q=>q.st==v))return;p.st=v;keep();return sync()}
  if(d.t=='plc'&&p.id==H.me){if(!Maj.ok(d.v))return;H.pc=d.v;keep();return sync()}
  if(d.t=='zero'&&p.id==H.me){H.ps.forEach(p=>p.s=0);keep();return sync()}
  if(d.t=='kick'&&p.id==H.me){const q=byI(d.i);if(!q||q.id==H.me)return;tell(q,{t:'kick'});q.gone=true;q.on=false;q.ban=true;keep();return settle()||sync()}
  if(!R||d.k!==H.k)return;
  if(d.t=='ch'){if(H.g!='har'||H.ph!='talk'||!R.S.al[R.pl.indexOf(p.id)])return;const v=str(d.v,80);if(!v)return;R.log.push({i:p.i,v});R.log=R.log.slice(-30);return sync()}
  if(d.t=='df'){if(H.g=='fone'&&H.ph=='ask'&&R.pl.includes(p.id)&&!R.a[p.id])R.df[p.id]=FN.clean(R,d.v);return}
  if(d.t=='lv')return H.g=='fone'&&H.ph=='book'&&FN.like(p,d.v);
  if(d.t=='b')return H.ph=='board'&&BD[H.g].on(R,R.pl.indexOf(p.id),d);
  if(d.t=='cl'&&H.ph=='draw'&&H.g=='taboo'&&p.id==R.by){const v=str(d.v,60),n=norm(v);if(!v||!n)return;if([R.w,...R.b].some(w=>n.includes(norm(w))))return tell(p,{t:'ban'});R.log.push({i:p.i,v,c:1});R.log=R.log.slice(-30);return sync()}
  if(d.t=='w3'&&H.ph=='pick'&&p.id==R.by&&R.w3[d.v]!=null)return clearTimeout(ht),drawGo(R.w3[d.v]);
  if(d.t=='dr'&&H.ph=='draw'&&p.id==R.by&&Array.isArray(d.s)){const s=d.s.slice(0,200).filter(Pad.okOp);
    for(const q of s)if(R.st.length<9000)R.st.push(q);live().forEach(o=>o.id!=p.id&&tell(o,{t:'dr',k:H.k,s}));return}
  if(d.t!='a'||!OPEN.includes(H.ph)||!must().some(q=>q.id==p.id)||R.a[p.id]?.f)return;
  const l=left(),n=Number(d.v);
  // بستسلم: بيشوف الجواب بلا نقاط، وإذا الكل خلصوا منكمّل دغري
  if(d.gu)return H.ph=='ask'&&(R.ty||H.g=='scr')?(R.a[p.id]={v:0,l,f:1,gu:1},settle()||sync()):0;
  const X=R.ty?XT.typed:XT[H.g];if(X)return X(p,d.v,l)?settle()||sync():0;
  if(H.ph=='draw'){const v=str(d.v,30);if(!v)return;if(norm(v)==norm(R.w)){const pts=300+Math.round(l/H.sec/20)*10;R.a[p.id]={f:1};give(p,pts);give(H.ps.find(q=>q.id==R.by),150);R.log.push({i:p.i,ok:1})}
    else{R.log.push({i:p.i,v});if(norm(v).length>2)(R.wr=R.wr||[]).push({n:p.n,v});if(near(norm(v),norm(R.w)))tell(p,{t:'near'})}R.log=R.log.slice(-30);return settle()||sync()}
  let v;if(H.ph=='clue'){v=str(d.v,24);if(!v||p.id!=R.out&&norm(v).includes(norm(R.w)))return}
  else if(H.g=='mpin'){if(!Array.isArray(d.v)||d.v.length!=2||!d.v.every(Number.isFinite))return;v=d.v.map(Math.round)}
  else if(H.ph=='vote'||H.g=='most'){const q=byI(n);if(!q||!R.pl.includes(q.id)||H.ph=='vote'&&q.id==p.id)return;v=n}
  else{const m=H.ph=='guess'?R.six.length:H.g=='rather'?2:R.q.o.length;if(!(Number.isInteger(n)&&n>=0&&n<m))return;v=n}
  R.a[p.id]={v,l,f:H.g=='mpin'?!!d.f:1};if(H.g=='mpin'&&!d.f)return;
  settle()||sync()};
// شو بيشوف كل لاعب
const viewFor=p=>{const R=H.R,ph=H.ph,g=H.g,ix=id=>H.ps.find(q=>q.id==id)?.i,A_=()=>Object.fromEntries(Object.entries(R.a).map(([id,a])=>[ix(id),a.v]));
  const v={t:'v',code:H.code,k:H.k,ph,g,i:H.i,N:H.N,me:p.i,host:p.id==H.me,sec:H.sec,left:H.sec?left():0,pc:H.pc,ps:live().map(q=>({i:q.i,n:q.n,lk:q.lk,st:q.st,s:q.s,r:q.r||0,on:q.on,h:q.id==H.me,d:!!R?.a[q.id]?.f,gu:R?.a[q.id]?.gu}))};
  if(ph=='end'||ph=='lobby'){if(H.mo?.length)v.mo=H.mo[H.k%H.mo.length]}
  if(!R||ph=='end'||ph=='lobby')return v;const d=v.d={mine:R.a[p.id]?.v,got:R.got[p.id]||0},show=ph=='show';
  if(R.ty){const q=R.ty,n=q.tips.length;d.ty=1;d.q=q.q;d.e=q.e;d.top=q.top;d.tips=q.tips.slice(0,R.hint);if(R.hint>n)d.h=firstLetters(plain(R.w));if(show||R.a[p.id]?.f)d.w=R.w}
  else if(QZ[g]){const{a,n,...q}=R.q;Object.assign(d,q);if(show){d.a=a;d.n=n;d.all=A_()}}
  else if(BD[g]){d.seat=R.pl.map(ix);d.G=BD[g].view(R.G,R.pl.indexOf(p.id));if(show){d.win=R.win;d.mars=R.mars;d.left=R.left}}
  else if(g=='word'){const W=[...R.w].map(nz),mk=t=>wmark(W,[...t]).join('');d.rows=(R.g[p.id]||[]).map(t=>[t,mk(t)]);d.oth=Object.fromEntries(Object.entries(R.g).map(([id,l])=>[ix(id),l.map(mk)]));if(show){d.w=R.w;d.all=A_()}}
  else if(g=='time'){d.o=R.o.map(x=>x.t);if(show){d.r=R.right.map(x=>[R.o.indexOf(x),x.y]);d.all=A_()}}
  else if(g=='scr'){d.t=R.t;d.tip=R.tip;d.two=R.w.includes(' ');if(R.hint)d.h=R.w[0];if(show||R.a[p.id]?.f)d.w=R.w}
  else if(g=='har'){const S=R.S,i=R.pl.indexOf(p.id),o=i<0||!S.al[i],all=show||o;d.pl=R.pl.map(ix);d.al=S.al.join('');d.i=i;d.day=S.day;d.ev=S.ev;d.w=show?S.w:'';d.r=i<0?'':S.r[i];d.rs=S.r.map((r,k)=>all||r=='h'&&d.r=='h'?r:!S.al[k]&&r=='h'?'h':'').join(',');if(d.r=='m')d.ck=S.ck;if(d.r=='d')d.pr=S.pr;if(ph=='talk')d.log=R.log;if(ph=='verdict'||show)d.vt=Object.entries(R.vt||{}).map(([k,t])=>[+k,t])}
  else if(g=='fone')FN.view(d,p);
  else if(g=='souq'){d.sd=R.sd;d.all=A_()}
  else if(ARCD.includes(g)){d.all=A_()}
  else if(g=='mpin'){d.n=R.q.n;if(show){d.t=R.q.t;d.p=R.q.p;d.all=A_();d.km=Object.fromEntries(Object.entries(R.a).map(([id,a])=>[ix(id),a.km]))}}
  else if(g=='rather'){d.o=R.q;if(show)d.all=A_()}
  else if(g=='most'){d.q=R.q;d.pl=R.pl.map(ix);d.in=R.pl.includes(p.id);if(show){const c={};Object.values(R.a).forEach(a=>c[a.v]=(c[a.v]||0)+1);d.c=c}}
  else if(DR(g)){d.by=ix(R.by);const mine=p.id==R.by;if(ph=='pick'){if(mine)d.w3=R.w3}else{d.log=R.log;d.w=mine||show||R.a[p.id]?.f?R.w:null;d.len=R.w.split(' ').map(w=>w.length);if(R.b&&(mine||show))d.b=R.b;if(R.hint)d.h=R.w[0]}}
  else if(g=='salfe'){d.in=R.pl.includes(p.id);d.pl=R.pl.map(ix);d.top=H.opt;d.cl=R.cl.map(c=>Object.fromEntries(Object.entries(c).map(([id,w])=>[ix(id),w])));
    if(ph=='guess'||show){d.out=ix(R.out);d.hit=R.hit;d.votes=Object.fromEntries(Object.entries(R.votes).map(([id,a])=>[ix(id),a.v]))}
    if(show){d.w=R.w;d.right=R.right}else if(p.id==R.out){d.imp=1;if(ph=='guess')d.six=R.six}else if(d.in)d.w=R.w}
  return v};
const tell=(p,m)=>{if(p.id==H.me)return hear(m);const c=p.c;if(!c)return;try{c.open?c.send(m):c.once('open',()=>c.send(m))}catch{}};
const sync=()=>{for(const p of live())if(p.on||p.id==H.me)tell(p,viewFor(p))};

// ===== الاتصال =====
let peer=null,conn=null,role='',V=null,ui={},err='',end=0,tk=0,beat=0,tries=0,rt=0,seen=0,myId='',code='',want='',name_=store.get('tname',''),lock=null,busy=false,topic='food',cfg=false,menu=false,gone=false,iv=false;
const E={'peer-unavailable':['ما في سهرة بهالكود. تأكدوا منه، أو المضيف سكّرها.','لا توجد سهرة بهذا الرمز.'],network:['النت مقطوع أو السيرفر ما عم يرد','تعذّر الاتصال بالخادم'],moved:['السهرة انفتحت بتبويب تاني','فُتحت السهرة في تبويب آخر'],full:['السهرة مليانة','السهرة ممتلئة'],kick:['المضيف طالعك من السهرة','أخرجك المضيف من السهرة'],bye:['المضيف سكّر السهرة','أغلق المضيف السهرة'],old:['ما زبط الاتصال، جرّب كمان مرة','فشل الاتصال، حاول مجدداً']};
const cut=()=>{clearTimeout(rt);clearInterval(beat);const p=peer;peer=conn=null;try{p?.destroy()}catch{}};
const awake=async()=>{try{if(role&&document.visibilityState=='visible'&&!lock)(lock=await navigator.wakeLock.request('screen')).addEventListener('release',()=>lock=null)}catch{}};
const out=(e='')=>{clearTimeout(ht);clearInterval(tk);if(H)live().forEach(p=>p.id!=H.me&&tell(p,{t:'bye'}));else if(conn?.open)try{conn.send({t:'bye'})}catch{}
  const p=peer;peer=conn=null;clearTimeout(rt);clearInterval(beat);setTimeout(()=>{try{p?.destroy()}catch{}},400);H=V=null;role='';busy=cfg=menu=gone=false;ses.set(null);err=e;Town.as();if(e&&Core.open!='room')Core.toast(e);lock?.release?.().catch(()=>{});lock=null;badge();if(Core.open=='room')door();else if(Core.open=='maj'&&e)Core.go('')};
const uid=()=>[...crypto.getRandomValues(new Uint8Array(12))].map(x=>x.toString(36)).join('');
const uniq=(n,id)=>{n=str(n,14)||L('ضيف','ضيف');let m=n,i=2;while(H.ps.some(p=>!p.gone&&p.id!=id&&p.n==m))m=n.slice(0,11)+' '+i++;return m};
function host(old){busy=true;err='';again();cut();
  code=old?.code||String(10000+crypto.getRandomValues(new Uint32Array(1))[0]%90000);myId=old?old.ps[0].id:uid();const me=peer=Net.host(PRE+code);let ok=false;
  me.on('open',()=>{if(peer!=me||ok)return;ok=true;busy=false;tries=0;role='host';H={code,me:myId,ps:[],k:Math.floor(Math.random()*1e6),ph:'lobby',end:0,sec:0};
    H.ps=old?old.ps.map((p,i)=>({...p,r:0,on:i==0})):[{id:myId,i:0,n:str(name_,14)||L('صاحب البيت','المضيف'),s:0,r:0,on:true,lk:Look.me,st:Maj.ORD[0]}];H.pc=Town.id();keep();awake();
    beat=setInterval(()=>{for(const p of live()){if(p.id==H.me)continue;if(p.on&&now()-p.seen>16000){p.on=false;settle()||sync()}else if(p.on)tell(p,{t:'hb'})}},4000);sync()});
  me.on('error',e=>{if(peer!=me)return;if(ok)return out(L2(E.moved));if(e.type=='unavailable-id'){if(old&&tries++<8)return rt=setTimeout(()=>host(old),2500);tries=0;return host(old&&{...old,code:null})}if(!ok){busy=false;err=L2(E[e.type]||E.old);cut();if(!old)ses.set(null);again();badge()}});
  me.on('connection',c=>{let p=null;c.on('data',d=>{if(!H||!d||typeof d!='object')return;
      if(d.t=='hi'){const id=str(d.id,60);if(id.length<8||id==H.me)return;p=H.ps.find(q=>q.id==id);if(p?.ban)return c.send({t:'kick'}),setTimeout(()=>c.close(),400);
        if(!p||p.gone){if(live().length>=MAX){c.send({t:'full'});return setTimeout(()=>c.close(),400)}if(!p)H.ps.push(p={id,i:H.ps.length,s:0,r:0});p.gone=false}
        const o=p.c;p.c=c;p.on=true;p.seen=now();p.n=uniq(d.n,id);if(Look.ok(d.lk))p.lk=d.lk;if(!Look.ok(p.lk))p.lk=Look.from(Look.hash(id));if(!Number.isInteger(p.st)||live().some(q=>q!=p&&q.st==p.st))p.st=Maj.free(live().filter(q=>q!=p));if(o&&o!=c)try{o.send({t:'moved'});setTimeout(()=>o.close(),400)}catch{}
        keep();sync();Talk.hi(p);if(H.ph=='draw'||H.g=='draw'&&H.ph=='show')tell(p,{t:'dh',k:H.k,s:H.R.st});if(H.g=='fone')FN.pics(p);return}
      if(!p||p.c!=c)return;p.seen=now();if(!p.on){p.on=true;sync()}
      if(d.t=='bye'){p.gone=true;p.on=false;p.c=null;keep();return settle()||sync()}
      if(d.t!='hb')got(p,d)});
    c.on('close',()=>{if(H&&p&&p.c==c&&!p.gone){p.on=false;settle()||sync()}})})}
function join(c,back){if(!back){busy=true;err='';tries=0;again()}cut();code=c;const s=ses.get();const m=store.get('meid',null);myId=s?.r=='join'&&s.code==c?s.id:m?.c==c&&typeof m.id=='string'?m.id:uid();store.set('meid',{c,id:myId});ses.set({r:'join',code:c,id:myId});
  const me=peer=conn=Net.join(PRE+c),lost=type=>{if(peer!=me)return;cut();
    if(type=='away'&&tries++<200){err=L('المضيف طالع من الصفحة، عم نستناه يرجع…','المضيف خارج الصفحة، بانتظار عودته…');busy=!V;again();rt=setTimeout(()=>join(c,true),3000);return}
    if((V||back)&&type!='peer-unavailable'&&type!='full'&&tries++<25){role='join';err=L('انقطع الخط، عم نرجّعه…','انقطع الاتصال، جارٍ إعادته…');again();rt=setTimeout(()=>join(c,true),tries<3?800:3000);return}
    if(V&&Core.open!='room')Core.toast(L2(E[type]||E.old));V=null;role='';busy=false;ses.set(null);err=L2(E[type]||E.old);Town.as();badge();if(Core.open=='room')door();else if(Core.open=='maj')Core.go('')};
  me.on('error',e=>lost(e.type));
  const k=me;k.on('open',()=>{if(peer!=me)return;err='';seen=now();k.send({t:'hi',id:myId,n:name_,lk:Look.me});clearInterval(beat);beat=setInterval(()=>{if(peer!=me)return;if(now()-seen>16000)return lost();try{k.send({t:'hb'})}catch{}},4000)});
    k.on('data',d=>{if(peer!=me||!d||typeof d!='object')return;seen=now();if(E[d.t]&&d.t!='network'){conn=null;return out(L2(E[d.t]))}hear(d)});
    k.on('close',()=>lost())}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState!='visible')return;awake();if(role=='join'&&now()-seen>16000&&peer&&V){tries=0;clearTimeout(rt);join(code,true)}});
const send=d=>{if(!V)return;const m={...d,k:V.k};if(H)got(H.ps[0],m);else if(conn?.open)conn.send(m);else Core.toast(L('الخط مقطوع، لحظة…','الاتصال مقطوع، لحظة…'))};

// ===== شو بيوصل للشاشة =====
// كلام جاي من تلفون تاني: منشيل منه كل شي ممكن يصير HTML
const clean=x=>typeof x=='string'?x.replace(/[<>"&`]/g,'').slice(0,400):Array.isArray(x)?x.slice(0,60).map(clean):x&&typeof x=='object'?Object.fromEntries(Object.entries(x).slice(0,80).map(([k,v])=>[k.replace(/\W/g,''),clean(v)])):x;
function hear(d){
  if(Talk.hear(d))return;
  if(d.t=='no'){Core.snd('no');return Core.toast(pick(BOOS))}if(d.t=='ban'){Core.snd('no');return Core.toast(L('هي ممنوعة! اشرح بلاها.','هذه كلمة ممنوعة! اشرح دونها.'))}
  if(d.t=='warm')return Core.toast(L('قرّبت! كمّل عليها.','اقتربت! تابع.'));
  if(d.t=='near')return Core.toast(L('قرّبت كتير! حرف واحد بس','اقتربت جداً! حرف واحد فقط'));
  if(d.t=='dh'||d.t=='dr'){if(d.k!=V?.k&&!(d.t=='dh'))return;if(!Array.isArray(d.s))return;if(d.t=='dh'){ui.pd=Pad.doc();pads()}else ui.pd=ui.pd||Pad.doc();for(const q of d.s)if(Pad.okOp(q))Pad.ap(ui.pd,q);return Pad.soon()}
  if(d.t=='bp'){if(typeof d.id=='string'&&/^\d+-\d+-\d+$/.test(d.id)&&Pad.ok(d.s)){if(Object.keys(PX).length>120)PX={};PX[d.id]=d.s;if(Core.open=='room'&&V?.g=='fone')again()}return}
  if(d.t!='v'||!Array.isArray(d.ps))return;
  d=clean(d);const was=V,fresh=!V||V.k!=d.k;V=d;if(was&&was.code==d.code&&!d.g)for(const p of d.ps)if(p.on&&p.i!=d.me&&!was.ps.some(q=>q.i==p.i&&q.on))Core.toast(L('نوّرت القعدة يا ','أهلاً بك يا ')+p.n+'!'),Core.snd('join');err='';busy=false;role=role||'join';if(fresh)stopArc();boardSnd(was,d);end=now()+(+d.left||0);tries=0;
  if(fresh){const pd=d.g=='draw'&&d.ph=='show'&&was?.ph=='draw'?ui.pd:Pad.doc();ui={pd,sel:d.d?.mine};if(d.g=='draw')pads();if(d.g=='fone'&&d.ph=='ask'&&d.d.kd=='d'&&d.d.in)Pad.use(ui.pd,()=>ui.dty=1);if(d.g=='fone'&&d.ph=='book')ui.rv=1;cfg=false;if(d.g)menu=false;clearInterval(tk);if(d.left){let last=99;tk=setInterval(()=>{const l=Math.max(0,Math.ceil((end-now())/1000));if(Core.open=='room')$$('#view .tm').forEach(e=>{e.textContent=l;e.classList.toggle('low',l<=5)});if(l!=last&&l<=5&&l&&V.ph!='show'&&!noT()&&Core.open=='room')Core.snd('tick');last=l},200)}
    if(was&&d.ph=='show')Core.snd(d.d?.got?'ok':'no');if(was&&d.ph=='end')Core.snd('win');
    if(was&&was.ph=='lobby'&&d.g&&!['room','box'].includes(Core.open)){if(Core.open=='shakl')send({t:'lk',v:Look.me});A.popx();Core.go('room')}else if(was&&was.ph=='lobby'&&d.g&&Core.open!='room')Core.toast(L('بلّشت اللعبة! ارجع ع السهرة','بدأت اللعبة! عد إلى السهرة'));awake()}
  if(!d.host)Town.as(d.pc);badge();if(fresh_&&d.host){fresh_=false;setTimeout(()=>Core.open=='maj'&&!iv&&inv(),350)}if(iv)inv();const to=gate(Core.open);if(to!==Core.open)Core.go(to);else if(Core.open=='room'){if(inCafe()){const g=gone&&d.host;gone=false;Core.go(g?'':'maj')}else fresh?screen():again()}else if(d.host&&d.ph=='lobby'&&AT[Core.open]!=null&&was&&was.ps.filter(p=>p.on).length!=d.ps.filter(p=>p.on).length&&$('#view .hero')){if(was.ps.length<2||d.ps.length<2)corner(Core.open)||Views[Core.open]();else re_()}Core.hud()}
// بين الألعاب السهرة بتقعد بالقهوة نفسها (js/cafe.js)، واللوحة بتفتح بس للألعاب
const inCafe=()=>V&&V.ph=='lobby'&&!menu;
// القعدة وحدة للكل. بس صاحب السهرة بيطلع ع القهوة لينقّي، وكل زاوية بتفرجيه ألعاب السهرة اللي فيها
const AT={trivia:'quick mix wsaid whom time tf ear',stage:'fone draw taboo',tawla:'tawla tawfr ur dama brj',cards:'trn t41 trx trxc bas kon',map:'war place mpin mgov mname mnear city flags',board:['word ridd scr emoji prov',...Brain.NAMES.filter(k=>Brain.PL(k)=='board')].join(' '),salfe:'wish salfe har most rather souq',arcade:['mem','catch','snake',...Brain.NAMES.filter(k=>Brain.PL(k)=='arcade')].join(' '),wheel:'',mandal:''};
const full=()=>!!V&&(!V.host||V.ph!='lobby'||V.ps.length>1);   // لحالك: الكود شغّال، والقهوة وألعابها متل ما هي
const gate=id=>{if(!V)return id;if(id=='maj'&&V.ph!='lobby')return'room';if(!full())return id=='sahra'?'maj':id;if(['maj','room','shakl','box'].includes(id))return id;if(!V.host||id=='sahra')return V.ph=='lobby'?'maj':'room';if(id=='home')return'';return AT[id]!=null&&V.ph!='lobby'?'room':id};
// دولاب السهرة: تمن ألعاب ع الدولاب، لفّ والعبوا اللي بتطلع
let wh=null;const WHC=['#d8283c','#ffcc33','#18a0a0','#fff6dc','#f07818','#38b048','#58b8f8','#ff70b0'];
const whN=n=>{const l=shuffle(Object.keys(GM).filter(k=>!fitN(k,n)&&k!='salfe'&&GM[k][2]!=GM.har[2]||n>3&&k=='har'));wh={l:l.slice(0,8),a:0,g:null,n}};
const whV=n=>{if(n<2)return `<div class="row"><button class="pri xl" data-a="inv">${L('اعزم رفقاتك','ادعُ أصدقاءك')}</button></div>`;if(!wh||wh.n!=n)whN(n);const at=(d,r)=>[Math.sin(d*Math.PI/180)*r,-Math.cos(d*Math.PI/180)*r].map(x=>x.toFixed(1)).join(' ');
  return `<div class="whp"><div class="whd"><svg viewBox="-104 -104 208 208" role="img" aria-label="${L('دولاب الألعاب','عجلة الألعاب')}"><circle r="103" fill="#140c1c"/><circle r="100" fill="#88481c"/><g class="whg" style="transform:rotate(${wh.a}deg)">${wh.l.map((k,i)=>`<path d="M0 0L${at(i*45-22.5,92)}A92 92 0 0 1 ${at(i*45+22.5,92)}z" fill="${WHC[i]}" stroke="#140c1c" stroke-width="3"/><g transform="rotate(${i*45}) translate(-15 -80)"><rect x="-3" y="-3" width="36" height="36" fill="#140c1c"/><svg width="30" height="30" viewBox="0 0 16 16" shape-rendering="crispEdges">${ICO[GM[k][0]]?px(up(ICO[GM[k][0]])):''}</svg></g>`).join('')}</g><circle r="13" fill="#ffcc33" stroke="#140c1c" stroke-width="4"/><path d="M-10-104h20L0-84z" fill="#fff6dc" stroke="#140c1c" stroke-width="3"/></svg></div>
<div class="whr"><div class="card"><small>${L('طلعلكن','النتيجة')}</small><div class="big" id="whn" role="status">${wh.g?L2(GM[wh.g][2]):'؟ ؟ ؟'}</div><p>${wh.g?L2(GM[wh.g][3]):L('لفّ الدولاب، واللي بتطلع بتلعبوها.','أدر العجلة والعبوا ما يظهر.')}</p></div>${wh.g?`<button class="xl" data-a="rspin">${L('ما عجبتنا، لفّ كمان','أدرها مجدداً')}</button><button class="pri xl" data-a="rgo2" data-v="${wh.g}">${L('يلا نلعبها','لنلعبها')}</button>`:`<button class="pri xl" data-a="rspin">${L('لفّ الدولاب','أدر العجلة')}</button>`}<button class="ghost" data-a="rdare">${L('طلّع حكم للخسران','حكم للخاسر')}</button></div></div>`};
A.rspin=()=>{if(!wh||wh.b)return;if(wh.g)whN(wh.n);wh.b=1;wh.g=null;re_();const w=wh,i=Math.floor(Math.random()*w.l.length),to=360*5-i*45+(Math.random()-.5)*32,g=$('.whg'),q=matchMedia('(prefers-reduced-motion:reduce)').matches,D=q?30:3200;$$('.whr button').forEach(b=>b.disabled=true);
  g.getBoundingClientRect();g.style.transition=`transform ${D}ms cubic-bezier(.15,.7,.2,1)`;g.style.transform=`rotate(${to}deg)`;let k=0;const tk=()=>{if(wh!=w||!w.b||Core.open!='wheel')return;$('#whn').textContent=L2(GM[w.l[k++%w.l.length]][2]);Core.snd('tick');setTimeout(tk,70+k*k*.55)};if(!q)tk();
  setTimeout(()=>{w.b=0;w.a=((to%360)+360)%360;w.g=w.l[i];if(wh==w&&Core.open=='wheel'){re_();Core.snd('win')}},D+60)};
A.rdare=()=>{const m=pick(dares);send({t:'chat',m:'حكم الخسران: '+m});Core.toast(m)};
const corner=id=>{if(!full()||!V.host||V.ph!='lobby'||AT[id]==null)return;menu=false;cfg=false;const s=Cafe.ST.find(x=>x[0]==id),ks=AT[id]?AT[id].split(' '):[];
  Core.show(()=>id=='wheel'?L('دولاب السهرة','عجلة السهرة'):L2(s[1]),()=>{const n=V.ps.filter(p=>p.on).length;return hero(id,n<2?L('لسا ما فات حدا. اعزم رفقاتك أول.','لم ينضم أحد بعد. ادعُ أصدقاءك أولاً.'):ks.length?L('نقّي لعبة، والكل بيفوت عليها دغري.','اختر لعبة ليدخلها الجميع مباشرة.'):id=='wheel'?L('محتار؟ الدولاب بينقّي لعبة للسهرة.','محتار؟ دع العجلة تختار لعبة.'):id=='mandal'&&L('المندل لواحد بس. للسهرة نقّي زاوية تانية.','المندل للاعب واحد. اختر ركناً آخر.'))+(cfg?topicV():id=='wheel'?whV(n):`<div class="menu pgm">${gms(ks,n)}</div>`)})
  ;return true};
const rnd0=A.rnd;A.rnd=()=>{if(!full()||!V.host||V.ph!='lobby')return rnd0();const n=V.ps.filter(p=>p.on).length,l=Object.keys(GM).filter(k=>!fitN(k,n)&&k!='salfe');l.length?A.rgo2(pick(l)):Core.toast(L('لسا ما فات حدا. اعزم رفقاتك أول.','لم ينضم أحد بعد. ادعُ أصدقاءك أولاً.'))};
// شو بيزبط مع عددكن: 0 تمام، 1 أكتر من كراسيها (الباقي بيتفرّج)، 2 ناقصكن ناس
const seats=k=>!BD[k]||k=='mem'?99:XB[k]||(CDS[k]?4:2),fitN=(k,n)=>n<GM[k][1]?2:n>seats(k)?1:0;
const gms=(ks,n)=>ks.slice().sort((a,b)=>fitN(a,n)-fitN(b,n)).map(k=>{const[ic,min,t,d]=GM[k],f=fitN(k,n);return `<button data-a="rgo2" data-v="${k}" class="${f==1?'few_':''}" ${f==2?'disabled':''}>${ico8(ic)}<b>${L2(t)}</b><span>${n<min&&min>2?(min==4?L('بدها أربعة ع القليلة','تحتاج أربعة لاعبين على الأقل'):L('بدها تلاتة ع القليلة','تحتاج ثلاثة لاعبين على الأقل')):f==1?(seats(k)==2?L('لتنين بس، والباقي بيتفرّج','لاعبان فقط، والبقية تشاهد'):`${L('لـ','لـ')}${seats(k)} ${L('بس، والباقي بيتفرّج','فقط، والبقية تشاهد')}`):L2(d)}</span></button>`}).join('');
const topicV=()=>`<div class="card"><h2>${L('عن شو السالفة؟','اختر الموضوع')}</h2><div class="chips">${Object.entries(SALFE).map(([k,s])=>`<button data-a="rtop" data-v="${k}" aria-pressed="${topic==k}">${L2(s.n)}</button>`).join('')}</div><div class="row two"><button class="xl" data-a="rcfg">${L('لعبة تانية','لعبة أخرى')}</button><button class="pri xl" data-a="rgo2" data-v="salfe">${L('يلا نلعب','ابدأ')}</button></div></div>`;
const moved=()=>{if(V?.host)send({t:'plc',v:Town.id()})};
const roomPs=()=>V.ps.map(p=>({...p,me:p.i==V.me,c:COL[p.i%COL.length],st:Number.isInteger(p.st)&&Maj.SEAT[p.st]?p.st:0}));
const boardSnd=(w,d)=>{if(d.ph!='board'||w?.ph!='board'||Core.open!='room')return;const a=w.d.G,b=d.d.G;if(b.trick){if(b.cnt.join()!=a.cnt?.join()||b.ph!=a.ph||JSON.stringify(b.bids)!=JSON.stringify(a.bids))Core.snd(b.ph=='play'&&a.ph=='trump'?'ok':'card');return}if((b.rolled||b.roll)&&!(a.rolled||a.roll))return Core.snd('dice');if(d.g=='mem'?b.up.length||Object.keys(b.ok).length!=Object.keys(a.ok).length:JSON.stringify(b.s||b.p)!=JSON.stringify(a.s||a.p))Core.snd(b.mv?.hit&&b.n!=a.n?'no':d.g=='mem'||d.g=='bas'||d.g=='kon'?'card':'wood')};
const badge=()=>{setTimeout(()=>{Cafe.maj();strip();Talk.tick()});document.body.classList.toggle('inroom',!!V);document.body.classList.toggle('guest',!!V&&!V.host);$$('[data-a=go][data-v=room]').forEach(b=>{if(!b.closest('.ask2'))($('.rl',b)||b).textContent=label()});Core.hud()};
const label=()=>V?L('ارجع ع السهرة','العودة إلى السهرة'):L('سهرة أونلاين','سهرة عبر الإنترنت');

// ===== الشاشات =====
const P=i=>V.ps.find(p=>p.i==i)||{i,n:'؟',s:0},face=p=>p.lk?`<img class="fc_" src="${Look.src(p.lk,0)}" alt="">`:'',chip=(p,x='')=>`<i class="rp ${p.on===false?'zz':''}" style="--c:${COL[p.i%COL.length]}">${face(p)}${esc(p.n)}${x}</i>`;
// الإصبع ع الزر: منستنى لترفعها، وإلا الزر بيتبدّل تحتها والكبسة بتضيع
let prs=0,late=0;addEventListener('pointerdown',()=>{prs=Date.now()},true);for(const n of['pointerup','pointercancel'])addEventListener(n,()=>{prs=0;if(late){late=0;setTimeout(()=>V&&again())}},true);
const again=()=>{if(Core.open!='room')return;if(prs&&Date.now()-prs<1500){late=1;return}const v=$('#view'),c=$('#rside');if(c&&V?.g=='fone'&&V.ph=='ask'&&V.d.kd=='d'&&!V.d.mine){c.innerHTML=wait();return note()}
  if(c&&V&&V.ph=='draw'&&V.g=='draw'&&c.dataset.k==V.k){c.innerHTML=side();$('#rtop').innerHTML=dtop();return note()}  // ما منلمس اللوح والإيد عليه
  if($('#rci')&&V?.ph=='clue'&&ui.sel==null)return note();   // عم يكتب
  const f=document.activeElement,id=v.contains(f)?f.id:'',val=id&&f.value,y=$('#panel').scrollTop,typed=$$('input[id]:not([type=range]):not([type=checkbox]),textarea[id]',v).map(e=>[e.id,e.value]);Core.again();for(const[k,x]of typed)if(x&&$('#'+k,v))$('#'+k,v).value=x;$('#panel').scrollTop=y;if(id&&$('#'+id)){const n=$('#'+id);if(val!=null)n.value=val;n.focus({preventScroll:true})}note();Maj.center()};
const note=()=>{let n=$('#rnet');if(!V||!err)return n?.remove();if(!n){n=document.createElement('p');n.id='rnet';n.setAttribute('role','status');$('#view').prepend(n)}n.textContent=err};
let sure=0;const one=()=>!!V&&!full();const back_=()=>{if(V?.ph=='lobby'){menu=cfg=false;return Core.go(V.host?'':'maj')}leave()},leave=()=>{if(full()&&Date.now()-sure>3000){sure=Date.now();return Core.toast(H?L('اكبس كمان مرة لتسكّر السهرة عالكل','اضغط مجدداً لإغلاق السهرة على الجميع'):L('اكبس كمان مرة لتطلع من السهرة','اضغط مجدداً للخروج'))}if(V||busy)out();Core.go('')};
const url=()=>location.origin+location.pathname+'#room-'+code;
const door=()=>{const web=/^http/.test(location.protocol);Core.show(()=>L('سهرة أونلاين','سهرة عبر الإنترنت'),()=>inArtifact?`<div class="play"><div class="card"><div class="big">${L('هالصفحة ما بتسمح بالأونلاين','اللعب عبر الإنترنت غير متاح هنا')}</div><p>${L('معاينة claude.ai بتمنع الاتصال بين الأجهزة. افتحوا الموقع من رابطه العادي.','تمنع معاينة claude.ai الاتصال بين الأجهزة. افتحوا الموقع من رابطه العادي.')}</p></div></div>`
:`<div class="setup"><p class="lead">${L('واحد بيفتح السهرة وبيبعت الكود، والكل بيلعب من تلفونه.','يفتح أحدكم السهرة ويرسل الرمز، ويلعب كل واحد من هاتفه.')}</p><label>${L('شو اسمك؟','اسمك')}<input id="rname" value="${esc(name_)}" maxlength="14" autocomplete="off"></label><button class="lkme" data-a="rlook"><img src="${Look.src(Look.me,0)}" alt=""><b>${L('غيّر شكلك','غيّر شكلك')}</b></button>
<div class="duo"><form class="card" id="rj"><h2>${L('معك كود؟','لديك رمز؟')}</h2><input id="rcode" inputmode="numeric" maxlength="5" autocomplete="off" placeholder="12345" dir="ltr" value="${esc(want)}" aria-label="${L('الكود','الرمز')}"><button class="xl ${want?'pri':''}" ${busy?'disabled':''}>${L('فوت ع السهرة','انضم')}</button></form>
<div class="card"><h2>${L('افتح سهرة جديدة','افتح سهرة جديدة')}</h2><p>${L('لحد 12 واحد','حتى 12 لاعباً')}</p><button class="${want?'':'pri'} xl" data-a="rhost" ${busy?'disabled':''}>${L('عطيني كود','أنشئ رمزاً')}</button></div></div><p class="err" role="status">${busy&&!err?L('لحظة، عم نوصل…','لحظة، جارٍ الاتصال…'):err}</p></div>`,()=>{if(busy)out();Core.go('')})};
const board=(r)=>{const l=V.ps.slice().sort((a,b)=>r?b.r-a.r||b.s-a.s:b.s-a.s);return `<ol class="rb">${l.map((p,k)=>`<li class="${p.i==V.me?'me':''}"><b>${k+1}</b>${chip(p)}<span></span>${r?`<em dir="ltr">+${p.r}</em>`:''}<strong>${p.s}</strong></li>`).join('')}</ol>`};
const seatPic=(o={})=>Maj.html(roomPs(),V.pc,o);
const lobbyV=()=>{const n=V.ps.filter(p=>p.on).length;
return `<div class="rlob2 mnu">${V.ps.some(p=>p.s)?`<div class="row"><button data-a="rzero">${L('صفّر النقاط','تصفير النقاط')}</button></div>`:''}
${cfg?topicV():`<div class="rgm"><h2>${n<2?L('ناطرين حدا يفوت…','بانتظار انضمام اللاعبين…'):L('شو منلعب؟','ماذا نلعب؟')}</h2>${GR.map(([gt,ks])=>`<h3 class="rgr">${L2(gt)}</h3><div class="menu">${gms(ks,n)}</div>`).join('')}</div>`}</div>`};
const wait=()=>{const w=V.ps.filter(p=>p.on&&!p.d&&!(DR(V.g)&&p.i==V.d.by)&&(!V.d.pl||V.d.pl.includes(p.i)));return w.length?`<p class="rw">${L('ناطرين','بانتظار')} ${w.map(p=>chip(p)).join('')}</p>`:''};
const nxt=(t)=>V.host?`<button class="${V.ph=='show'?'pri ':'ghost '}xl" data-a="rnx">${t||L('اللي بعده','التالي')}</button>`:'';
const gain=()=>V.d.got?`<b class="rg" dir="ltr">+${V.d.got}</b>`:'';
const noT=()=>Brain.has(V.g)&&Brain.BR[V.g][4];
const head=x=>`<div class="mh">${x||`<b>${L2(GM[V.g][2])}</b>`}${V.N>1?`<span class="cn_">${V.i+1}<small>/${V.N}</small></span>${V.d?.G?'':`<span class="cn_ p">${V.ps.find(p=>p.i==V.me)?.r||0} <small>${L('نقطة','نقطة')}</small></span>`}`:''}${V.ph=='show'?gain():noT()?'':'<b class="tm"></b>'}</div>`;
const who=k=>V.ps.filter(p=>V.d.all?.[p.i]===k).map(p=>chip(p)).join('');
const nm=i=>esc(P(V.d.seat[i]).n),mySeat=()=>V.d.seat.indexOf(V.me),off=i=>P(V.d.seat[i]).on===false;
const stopB=()=>V.host&&V.ph=='board'?`<button class="ghost" data-a="rstop">${L('وقّف اللعبة','إيقاف اللعبة')}</button>`:'';
const wonT=()=>{const d=V.d;return d.left?`${L('الخصم طلع،','غادر الخصم،')} ${nm(d.win)} ${L('ربح!','فاز!')}`:d.win<0?L('انسدّت! تعادل.','تعادل.'):`${nm(d.win)} ${d.mars?L('ربح مارس! يا عيني!','ربح مارس!'):L('ربح! صحتين.','فاز!')}`};
const turnT=t=>{const G=V.d.G;return off(G.turn)?`${nm(G.turn)} ${L('خطه مقطوع، ناطرينو…','انقطع اتصاله، بانتظاره…')}`:mySeat()==G.turn?t:`${L('الدور ع','الدور على')} ${nm(G.turn)}…`};
const giveUp=()=>`<div class="row gup"><button class="ghost" data-a="rgu">${L('بستسلم','أستسلم')}</button></div>`,gaveUp=()=>P(V.me).gu?`<p class="worth">${L('استسلمت! المرة الجاية إلك.','استسلمت! حظاً أوفر في المرة القادمة.')}</p>`:'';
A.rgu=()=>{if(V?.ph=='ask'&&!P(V.me).d)send({t:'a',gu:1})};
const typeF=(ph)=>`<form id="rgf" class="row"><input id="rgi" maxlength="${V.d.by==V.me||V.d.ty?60:30}" autocomplete="off" enterkeyhint="send" placeholder="${ph}" aria-label="${ph}"><button class="pri">${L('ابعت','أرسل')}</button></form>`;
const G_={
trn(){const d=V.d,G=d.G,sh=V.ph=='show',m=mySeat(),me=m<0?-1:G.seats.indexOf(m);if(!sh)CardT.auto(G,me,'rcd',c=>A.rcd('c:'+c));
return `${CardT.html(G,me,G.seats.map((h,k)=>h<0?CardT.BOTS[k]:P(d.seat[h]).n),'rcd',!sh&&G.ph=='hand'?`<p>${L('الدور الجاي عم يتوزّع…','تُوزَّع الجولة التالية…')}</p>`:'')}${sh?nxt(L('شوفوا النقاط','عرض النقاط')):`${me<0?`<p class="worth">${L('أربعة ع الطاولة، وإنت عم تتفرّج هالدور.','أنت تتابع هذه الجولة.')}</p>`:''}${stopB()}`}`},
tawla(){const d=V.d,G=d.G,me=mySeat(),fl=me==1?1:0,sh=V.ph=='show',mine=!sh&&me==G.turn,md=V.g=='tawfr'?'fr':'mahbusa',end=mine&&G.rolled&&!Tawla.legal(G.s,G.turn,G.dice,md).length;
const pl=p=>`<div class="pl ${G.turn==p&&!sh?'on':''}"><i class="c${p}"></i>${Look.av(P(V.d.seat[p]).n,'sm')}<b>${nm(p)}</b><span>${Tawla.pips(G.s,p)} ${L('خطوة','خطوة')}</span></div>`;
return `<div class="twv">${pl(1-fl)}${Tw.room({...G,over:sh?1:null},md,sh?-1:me,ui.pk??null)}${pl(fl)}<div class="ctl"><p role="status">${sh?wonT():G.rolled?Tawla.diceName(...G.rolled)+(G.none?L('، وما في ولا لعبة!','، لا توجد حركة ممكنة'):mine?'':'، '+turnT('')):turnT(L('دورك! كبّ الزهر','دورك! ارمِ الزهر'))}</p><div class="row">${sh?nxt(L('شوفوا النقاط','عرض النقاط')):!mine?'':!G.rolled?`<button class="pri xl" data-a="rbt" data-v="roll">${L('كبّ الزهر','ارمِ الزهر')}</button>`:G.none?'':`<button class="xl" data-a="rbt" data-v="undo" ${G.hist?'':'disabled'}>${L('تراجع','تراجع')}</button><button class="pri xl" data-a="rbt" data-v="done" ${end?'':'disabled'}>${L('خلصت','إنهاء الدور')}</button>`}</div></div></div>${stopB()}`},
ur(){const d=V.d,G=d.G,me=mySeat(),fl=me==1?1:0,sh=V.ph=='show';
if(ui.sn==null)ui.sn=G.n;else if(G.n!=ui.sn){ui.sn=G.n;clearInterval(ui.it);const u=ui;u.an={...G.mv,i:0,hide:G.mv.t};u.it=setInterval(()=>{if(ui!=u||!u.an)return clearInterval(u.it);const M=u.an;if(M.i>=M.t-M.a){clearInterval(u.it);u.an=null;if(G.mv.hit)Core.toast(pick(['طار الحجر! ارجع من الأول.','مع السلامة يا حجر!','قلعوه ع بيت أهله!']));if(Core.open=='room')again();return}M.i++;const e=$('.ur .wk'),[x,y]=UrG.cell(fl?1-M.pl:M.pl,M.a+M.i);if(e)e.style.transform=`translate(${90+x*120}px,${90+y*120}px)`;Core.snd('tap')},150)}
const M=ui.an||null,mine=!sh&&!M&&me==G.turn,Lg=mine&&G.roll?Ur.legal(G,G.turn,G.sum):[],{side,board,dice}=UrG.parts({...G,over:sh?1:null},Lg,M,d.seat.map(i=>P(i).n),fl,'rum');
return `<div class="twv ur">${side(1-fl)}${board}${side(fl)}<div class="ctl">${dice(G.roll,G.last,G.sum??G.lsum)}<p role="status">${sh?wonT():M?'&nbsp;':G.roll?(G.none?(G.sum?L('ما في ولا حركة','لا توجد حركة ممكنة'):L('صفر! راح الدور','صفر! ضاع الدور')):turnT(Lg.length==1?L('ما في غير هالحركة','حركة واحدة ممكنة'):L('نقّي حجر أو مربع أخضر','اختر حجراً أو مربعاً أخضر'))):(G.mv?.ro&&G.mv.pl==G.turn?L('وردة! ','وردة! '):'')+turnT(L('دورك! كبّ الزهرات','دورك! ارمِ النرد'))}</p><div class="row">${sh?nxt(L('شوفوا النقاط','عرض النقاط')):mine&&!G.roll?`<button class="pri xl" data-a="rbt" data-v="roll">${L('كبّ!','ارمِ!')}</button>`:''}</div></div></div>${sh?'':UrG.rules().replace(' open','')}${stopB()}`},
mem(){const d=V.d,G=d.G,sh=V.ph=='show',me=mySeat(),mine=!sh&&me==G.turn&&G.up.length<2,im=e=>ui['e'+e]||(ui['e'+e]=pxEmo(e)),n=i=>Object.values(G.ok).filter(x=>x==i).length/2;
return `<p class="rw">${d.seat.map((s,i)=>`<span class="${!sh&&i==G.turn?'trn':''}">${chip(P(s),` <b>${n(i)}</b>`)}</span>`).join('')}</p><div class="mem">${G.f.map((e,k)=>`<button data-a="rmm" data-v="${k}" class="${G.ok[k]!=null?'ok':G.up.includes(k)?'up':''}" style="${G.ok[k]!=null?`background:${COL[d.seat[G.ok[k]]%COL.length]}`:''}" ${mine&&!e?'':'disabled'} aria-label="${e||L('كرت','بطاقة')+' '+(k+1)}">${e?im(e):''}</button>`).join('')}</div>${sh?nxt(L('شوفوا النقاط','عرض النقاط')):`<p class="worth" role="status">${me<0?L('فتت بنص اللعبة، تفرّج هالدور.','انضممت أثناء اللعب، تابع هذه الجولة.'):turnT(L('دورك! اقلب كرتين','دورك! اقلب بطاقتين'))}</p>${stopB()}`}`},
word(){const d=V.d,sh=V.ph=='show',cur=ui.cur||'',done=sh||P(V.me).d,K={};d.rows.forEach(([t,m])=>[...t].forEach((c,i)=>{const o=K[c];if(m[i]=='y'||!o||m[i]=='m'&&o=='n')K[c]=m[i]}));
const oth=V.ps.filter(p=>p.i!=V.me&&d.oth[p.i]?.length).map(p=>`<span class="wo">${chip(p,sh&&d.all?.[p.i]!=null?` <b>${d.all[p.i]?d.all[p.i]+'/6':'×'}</b>`:'')}<span class="wm">${d.oth[p.i].map(r=>`<i>${[...r].map(c=>`<u class="${esc(c)}"></u>`).join('')}</i>`).join('')}</span></span>`).join('');
return `${head()}<div class="wd">${[0,1,2,3,4,5].map(r=>{const t=d.rows[r]?[...d.rows[r][0]]:r==d.rows.length&&!done?[...cur]:[],m=d.rows[r]?.[1]||'';return `<div>${[0,1,2,3,4].map(i=>`<i class="${m[i]||''}">${esc(t[i]||'')}</i>`).join('')}</div>`}).join('')}</div>${sh?`<div class="card"><div class="ans">${esc(d.w)}</div></div>`:''}${oth?`<p class="rw">${oth}</p>`:''}${sh?nxt():done?wait():`<div class="kb">${['ضصثقفغعهخحجد','شسيبلاتنمكط','ئءؤرذةوزظ⌫'].map(r=>`<div>${[...r].map(c=>`<button data-a="rwk" data-v="${c}" class="${K[c]||''}" ${c=='⌫'?`aria-label="${L('امسح','حذف')}"`:''}>${c=='⌫'?L('امسح','حذف'):c}</button>`).join('')}</div>`).join('')}<button class="pri" data-a="rwk" data-v="Enter" ${cur.length==5?'':'disabled'}>${L('جرّبها','تحقق')}</button></div>`}`},
time(){const d=V.d,sh=V.ph=='show',me=d.mine,s=me||ui.s||(ui.s=[]),Y=y=>y<0?-y+' '+L('ق.م','ق.م'):y;
const say=L('اكبسهن بالترتيب، من الأقدم للأجدد','اضغط الأحداث من الأقدم إلى الأحدث');
if(sh)return `${head()}<div class="card"><ol class="tl">${d.r.map(([x,y],k)=>`<li class="${me?me[k]==x?'y':'n':''}"><b>${k+1}</b>${esc(d.o[x])}<i dir="ltr">${Y(+y)}</i></li>`).join('')}</ol></div><p class="rw">${V.ps.filter(p=>d.all[p.i]).map(p=>chip(p,` <b>${d.all[p.i].filter((x,k)=>x==d.r[k][0]).length}/5</b>`)).join('')}</p>${nxt()}`;
return `${head()}<p class="worth">${say}</p><div class="opts one">${d.o.map((t,k)=>{const n=s.indexOf(k);return `<button data-a="rtl" data-v="${k}" class="${n<0?'':'sel'}" ${me?'disabled':''}><b class="nb">${n<0?'':n+1}</b>${esc(t)}</button>`}).join('')}</div>${me?wait():`<button class="pri xl" data-a="rtc" ${s.length==5?'':'disabled'}>${L('هيك تمام','تأكيد')}</button>`}`},
scr(){const d=V.d,sh=V.ph=='show',ok=P(V.me).d;return `${head()}<div class="card"><small>${d.two?L('كلمتين','كلمتان'):L('كلمة وحدة','كلمة واحدة')}</small><div class="big"><span class="tiles">${d.t.map(x=>`<i>${esc(x)}</i>`).join('')}</span></div><p class="hint">${tx(d.tip)}${d.h&&!d.w?`، ${L('أول حرف','الحرف الأول')} ${esc(d.h)}`:''}</p>${d.w?`<div class="ans">${esc(d.w)}</div>`:''}</div>${sh?`<p class="rw">${V.ps.filter(p=>p.d&&!p.gu).length?L('عرفوها:','عرفها:')+' '+V.ps.filter(p=>p.d&&!p.gu).map(p=>chip(p)).join(''):L('ولا حدا عرفها!','لم يعرفها أحد!')}</p>${nxt()}`:ok?gaveUp()+wait():typeF(L('شو الكلمة؟','ما الكلمة؟'))+giveUp()}`},
typed(){const d=V.d,sh=V.ph=='show',ok=P(V.me).d;return `${head()}<div class="card"><small>${tx(d.top)}</small>${d.e?`<div class="big q emo">${pxEmo(String(d.e))}</div>`:`<div class="big q">${esc(d.q)}</div>`}${d.w?`<div class="ans">${esc(d.w)}</div>`:`${d.tips.map(t=>`<p class="hint">${tx(t)}</p>`).join('')}${d.h?`<p class="hint">${esc(d.h)}</p>`:''}`}</div>${sh?`<p class="rw">${V.ps.filter(p=>p.d&&!p.gu).length?L('عرفوها:','عرفها:')+' '+V.ps.filter(p=>p.d&&!p.gu).map(p=>chip(p)).join(''):L('ولا حدا عرفها!','لم يعرفها أحد!')}</p>${nxt()}`:ok?gaveUp()+wait():typeF(L('شو الجواب؟','ما الإجابة؟'))+giveUp()}`},
taboo(){const d=V.d,sh=V.ph=='show',me=d.by==V.me,b=d.b?`<ul class="tabu">${d.b.map(w=>`<li>${esc(w)}</li>`).join('')}</ul>`:'';
if(sh)return `${head()}<div class="card"><small>${L('كانت','كانت الكلمة')}</small><div class="big">${esc(d.w)}</div>${b}</div><p class="rw">${V.ps.filter(p=>p.d).length?L('عرفوها:','عرفها:')+' '+V.ps.filter(p=>p.d).map(p=>chip(p)).join(''):L('ولا حدا عرفها!','لم يعرفها أحد!')}</p>${nxt()}`;
return `${head()}<div class="card">${me?`<small>${L('اشرحها كتابة، بلا هالكلمات:','اشرحها كتابةً دون هذه الكلمات:')}</small><div class="big">${esc(d.w)}</div>${b}`:d.w?`<div class="ans">${esc(d.w)}</div>`:`<div class="big">${L('شو عم يشرح','ماذا يشرح')} ${esc(P(d.by).n)}؟</div>`}</div><div class="rlog" role="log">${d.log.slice(-6).reverse().map(l=>`<p class="${l.c?'cl':''}">${chip(P(l.i))} ${l.ok?`<b class="ok">${L('عرفها!','عرفها!')}</b>`:esc(l.v)}</p>`).join('')||`<p>${me?L('اكتب أول تلميح.','اكتب أول تلميح.'):L('ناطرين أول تلميح…','بانتظار أول تلميح…')}</p>`}</div>${me||!d.w?typeF(me?L('اشرح هون','اشرح هنا'):L('شو الكلمة؟','ما الكلمة؟')):wait()}`},
mgov(){const d=V.d,sh=V.ph=='show',me=ui.sel,r=DIS.r[+d.m]||DIS.r[0],g=r.d[d.a];return `${head(`<b class="big">${tx(d.big)}</b><small>${L2(r.n)}</small>`)}${rmap(r,x=>{const k=r.d.indexOf(x);return `class="gv ${sh?(k==d.a?'y':k===me?'bad':''):k===me?'hot_':''}" ${sh||me!=null?'':`data-a="ra" data-v="${k}" tabindex="0" role="button" aria-label="${L('منطقة','منطقة')}"`}`},sh&&g?dlab(g):'')}<div class="mf">${sh?`<p class="rw">${who(d.a)||L('ولا حدا عرفها!','لم يعرفها أحد!')}</p>${nxt()}`:me!=null?wait():`<p>${L('اكبس ع المنطقة','اضغط على المنطقة')}</p>`}</div>`},
mname(){const d=V.d,sh=V.ph=='show',me=ui.sel,g=d.m!=null&&DIS.d.find(x=>x.i==d.m),xy=d.p?.map(Number);
return `${head(`<b class="big">${tx(d.big)}</b>`)}${g?rmap(g.r,x=>`class="gv ${x==g?'hot_':''}"`,sh?dlab(g):''):svgMap(paths(()=>'class="gv"')+`<path d="M${xy[0]-13} ${xy[1]-13}h26v26h-26z" fill="${sh?'#38b048':'#d8283c'}" stroke="#140c1c" stroke-width="6"/>`)}<div class="opts two">${d.o.map((o,k)=>`<button data-a="ra" data-v="${k}" class="${sh?(k==d.a?'y':k===me?'n':''):k===me?'sel':''}" ${sh||me!=null?'disabled':''}>${tx(o)}${sh?`<span class="rps">${who(k)}</span>`:''}</button>`).join('')}</div>${sh?nxt():me!=null?wait():''}`},
catch(){const d=V.d,sh=V.ph=='show',done=P(V.me).d,l=V.ps.filter(p=>d.all[p.i]!=null).sort((a,b)=>d.all[b.i]-d.all[a.i]);
if(sh||done||ui.pts!=null)return `${head()}<div class="card"><small>${L('نتيجتك','نتيجتك')}</small><div class="big">${+(d.mine??ui.pts??0)}</div></div><p class="rw">${l.map(p=>chip(p,` <b>${+d.all[p.i]}</b>`)).join('')}</p>${sh?nxt():wait()}`;
if(Brain.has(V.g)){if(!ui.br){const u=ui,b=u.br=Brain.start(V.g,'room',again);b.fin=()=>{if(b.off)return;b.stop();if(ui!=u)return;u.pts=b.n;send({t:'a',v:b.n});if(Core.open=='room')again()};setTimeout(b.fin,Math.min(Brain.BR[V.g][0]*1e3,Math.max(0,end-now()-2500)))}return `${head()}<p class="worth">${L('النقاط','النقاط')} <b class="bs">${ui.br.n}</b>${ui.br.lf!=null?' '+ui.br.lives():''}</p>${ui.br.html()}`}
if(!ui.run){const u=ui;u.run=1;setTimeout(()=>ui==u&&runArc(V.g,50e3,p=>{if(ui!=u)return;u.pts=p;send({t:'a',v:p});again()}))}
return `${head()}<div class="gcw"><canvas id="gc" width="400" height="280"></canvas></div>${V.g=='snake'?snPad():`<p class="worth">${L('حرّك إصبعك أو استعمل الأسهم','حرّك إصبعك أو استخدم الأسهم')}</p>`}`},
quiz(){const d=V.d,sh=V.ph=='show',me=ui.sel;return `${head()}<div class="card"><small>${tx(d.top)}</small><div class="big q ${d.emo?'emo':''}">${d.emo?pxEmo(String(d.big)):tx(d.big)}</div>${(sh?[]:d.h||[]).map(h=>`<p class="hint">${tx(h)}</p>`).join('')}${sh&&d.n?`<p>${tx(d.n)}</p>`:''}</div>
<div class="opts">${d.o.map((o,k)=>`<button data-a="ra" data-v="${k}" class="${sh?(k==d.a?'y':k===me?'n':''):k===me?'sel':''}" ${sh||me!=null?'disabled':''}>${tx(o)}${sh?`<span class="rps">${who(k)}</span>`:''}</button>`).join('')}</div>${sh?nxt():me!=null?wait():''}`},
rather(){const d=V.d,sh=V.ph=='show',me=ui.sel,c=[0,1].map(k=>Object.values(d.all||{}).filter(x=>x==k).length),s=c[0]+c[1];return `${head()}<div class="vs">${[0,1].map(k=>`<button data-a="ra" data-v="${k}" class="${me===k?'sel':''}" style="--c:${k?'#2858c8':'#c81e34'}" ${sh||me!=null?'disabled':''}><b>${tx(d.o[k])}</b><strong>${sh?(s?Math.round(c[k]*100/s):0)+'%':'؟'}</strong><span class="rps">${sh?who(k):''}</span></button>`).join('')}</div>${sh?nxt():me!=null?wait():''}`},
most(){const d=V.d,sh=V.ph=='show',me=ui.sel,m=Math.max(1,...Object.values(d.c||{0:0})),pl=d.pl.map(P);if(sh)pl.sort((a,b)=>(d.c[b.i]||0)-(d.c[a.i]||0));return `${head()}<div class="card"><small>${L('مين أكتر واحد ممكن…','من الأكثر احتمالاً أن…')}</small><div class="big">${tx(d.q)}؟</div></div><div class="opts">${pl.map(p=>`<button data-a="ra" data-v="${p.i}" class="${sh?(d.c[p.i]==m?'y':''):me===p.i?'sel':''}" ${sh||me!=null||!d.in?'disabled':''}>${chip(p)}${sh?`<b>${d.c[p.i]||0} ${L('صوت','صوت')}</b>`:''}</button>`).join('')}</div>${sh?nxt():me!=null?wait():''}`},
mpin(){const d=V.d,sh=V.ph=='show',done=V.ps.find(p=>p.i==V.me)?.d,pin=ui.pin||d.mine,dt=(xy,f,n)=>`<path d="M${xy[0]-12} ${xy[1]-12}h24v24h-24z" fill="${f}" stroke="#140c1c" stroke-width="6"/>${n?`<text x="${Math.max(-80,Math.min(900,xy[0]))}" y="${xy[1]<60?xy[1]+46:xy[1]-22}" font-size="32" text-anchor="middle">${n}</text>`:''}`;
const ok=a=>Array.isArray(a)&&a.length==2&&a.every(Number.isFinite);let m='';if(sh){for(const p of V.ps){const a=d.all[p.i];if(ok(a))m+=`<path d="M${a}L${d.p.map(Number)}" stroke="${COL[p.i%COL.length]}" stroke-width="5" stroke-dasharray="12 10"/>`+dt(a,COL[p.i%COL.length])}m+=dt(d.p.map(Number),'#38d048',tx(d.n))}else if(ok(pin))m=dt(pin,'#d8283c');
const l=sh?V.ps.filter(p=>d.km[p.i]!=null).sort((a,b)=>d.km[a.i]-d.km[b.i]):[];return `${head(`<b class="big">${tx(d.n)}</b>`)}${svgMap(paths(()=>'class="gv"')+m,'pin')}<div class="mf">${sh?`<p>${l.slice(0,4).map(p=>`${chip(p)} ${+d.km[p.i]} ${L('كم','كم')}`).join(' ')||L('ما حدا حط دبوس!','لم يضع أحد دبوساً!')}<span>${tx(d.t)}</span></p>${nxt()}`:done?wait():`<p>${pin?L('أكيد؟ فيك تنقل الدبوس قبل ما تثبّت.','يمكنك نقل الدبوس قبل التثبيت.'):L('اكبس ع الخريطة وين بتتوقع.','اضغط على الخريطة حيث تتوقع.')}</p><button class="pri xl" data-a="rpin" ${pin?'':'disabled'}>${L('ثبّت الدبوس','ثبّت الدبوس')}</button>`}</div>`},
draw(){const d=V.d,me=d.by==V.me;if(V.ph=='pick')return `${head()}<div class="card"><div class="big">${me?L('نقّي شو بدك ترسم','اختر ما سترسمه'):`${esc(P(d.by).n)} ${L('عم ينقّي كلمة…','يختار كلمة…')}`}</div></div>${me?`<div class="opts">${d.w3.map((w,k)=>`<button data-a="rw3" data-v="${k}">${esc(w)}</button>`).join('')}</div>`:''}`;
if(V.ph=='show')return `${head()}<div class="card"><small>${L('كانت','كانت الكلمة')}</small><div class="big">${esc(d.w)}</div></div>${Pad.html(false)}<p class="rw">${V.ps.filter(p=>p.d).length?L('عرفوها:','عرفها:')+' '+V.ps.filter(p=>p.d).map(p=>chip(p)).join(''):L('ولا حدا عرفها! بيكاسو والله.','لم يعرفها أحد!')}</p>${nxt()}`;
return `<div id="rtop">${dtop()}</div>${Pad.html(me)}${me?'':`<form id="rgf" class="row"><input id="rgi" maxlength="30" autocomplete="off" enterkeyhint="send" placeholder="${L('شو عم يرسم؟','ماذا يرسم؟')}" aria-label="${L('شو عم يرسم؟','ماذا يرسم؟')}"><button class="pri">${L('ابعت','أرسل')}</button></form>`}<div id="rside" data-k="${V.k}">${side()}</div>`},
salfe(){const d=V.d,ph=V.ph,sec=d.imp?`<div class="ans out">${L('إنت برّا السالفة!','أنت خارج الموضوع!')}<span>${L('الموضوع:','الموضوع:')} ${tx(SALFE[d.top]?.n)}. ${L('اعمل حالك فهمان.','تظاهر بأنك تعرف.')}</span></div>`:d.in?`<div class="ans">${esc(d.w)}<span>${L('إنت جوّا السالفة','أنت داخل الموضوع')}</span></div>`:`<p>${L('فتت بنص اللعبة، تفرّج هالدور.','انضممت أثناء اللعب، تابع هذه الجولة.')}</p>`;
const n=d.cl.length,cl=n?`<table class="rcl">${d.pl.map(i=>`<tr><th>${chip(P(i))}</th>${d.cl.map(c=>`<td>${esc(c[i])||'—'}</td>`).join('')}${d.votes?`<td class="vt">${d.votes[i]!=null?L('صوّت ع','صوّت على')+' '+esc(P(d.votes[i]).n):''}</td>`:''}</tr>`).join('')}</table>`:'';const mine=ui.sel!=null;
if(ph=='clue')return `${head()}<div class="card">${sec}</div>${cl}${!d.in?'':mine?`<p class="worth">${esc(ui.sel)}</p>${wait()}`:`<p class="worth">${n?L('كمان كلمة وحدة عنها','كلمة أخرى عنها'):L('اكتب كلمة وحدة عن السالفة، بلا ما تفضحها','اكتب كلمة واحدة عن الموضوع دون أن تكشفه')}</p><form id="rcf" class="row"><input id="rci" maxlength="24" autocomplete="off" enterkeyhint="send" aria-label="${L('كلمتك','كلمتك')}"><button class="pri">${L('ابعت','أرسل')}</button></form>`}`;
if(ph=='vote')return `${head()}<div class="card"><div class="big">${L('مين برّا السالفة؟','من خارج الموضوع؟')}</div>${d.w?`<p>${L('السالفة:','الكلمة:')} <b>${esc(d.w)}</b></p>`:''}</div>${cl}${d.in?`<div class="opts">${d.pl.filter(i=>i!=V.me).map(i=>`<button data-a="ra" data-v="${i}" class="${ui.sel===i?'sel':''}" ${mine?'disabled':''}>${chip(P(i))}</button>`).join('')}</div>`:''}${mine?wait():''}`;
if(ph=='guess')return `${head()}<div class="card"><div class="ans ${d.hit?'':'out'}">${d.hit?L('كشفتوه!','كشفتموه!'):L('زمط منكن!','نجا منكم!')}<span>${L('برّا السالفة كان','كان خارج الموضوع')} ${esc(P(d.out).n)}</span></div>${d.imp?`<p>${L('حزّر شو السالفة:','خمّن الكلمة:')}</p>`:`<p>${L('هلق عم يحزّر شو السالفة…','يحاول الآن تخمين الكلمة…')}</p>`}</div>${d.imp?`<div class="opts">${d.six.map((w,k)=>`<button data-a="ra" data-v="${k}" ${mine?'disabled':''}>${esc(w)}</button>`).join('')}</div>`:cl}`;
return `${head()}<div class="card"><small>${L('السالفة كانت','الكلمة كانت')}</small><div class="big">${esc(d.w)}</div><p>${L('برّا السالفة:','خارج الموضوع:')} ${chip(P(d.out))} ${d.hit?L('وانكشف','وقد انكشف'):L('وزمط منكن','ونجا منكم')}، ${d.right?L('وعرف الكلمة كمان!','وعرف الكلمة أيضاً!'):L('وما عرف الكلمة.','ولم يعرف الكلمة.')}</p></div>${cl}${nxt(L('شوفوا النقاط','عرض النقاط'))}`}};
for(const g of Object.keys(XB))G_[g]=()=>{const d=V.d,G=d.G,sh=V.ph=='show',m=mySeat(),me=m<0?-1:G.seats.indexOf(m),D=XG.DEF[g];
return `<div class="x${g}">${D.html(G,me,G.seats.map((h,k)=>h<0?XG.BOTS[k-V.d.seat.length]||XG.BOTS[0]:P(d.seat[h]).n),'rcx',!sh&&G.ph=='hand'?`<p>${L('الدور الجاي عم يتوزّع…','تُوزَّع الجولة التالية…')}</p>`:'')}</div>${sh?nxt(L('شوفوا النقاط','عرض النقاط')):`${me<0?`<p class="worth">${L('الطاولة مليانة، تفرّج هالدور.','أنت تتابع هذه الجولة.')}</p>`:''}${stopB()}`}`};
A.rcx=v=>send({t:'b',v});
const optB=()=>{const d=V.d,sh=V.ph=='show',me=ui.sel;return `<div class="opts">${d.o.map((o,k)=>`<button data-a="ra" data-v="${k}" class="${sh?(k==d.a?'y':k===me?'n':''):k===me?'sel':''}" ${sh||me!=null?'disabled':''}>${tx(o)}${sh?`<span class="rps">${who(k)}</span>`:''}</button>`).join('')}</div>${sh?(d.n?`<p class="worth">${tx(d.n)}</p>`:'')+nxt():me!=null?wait():''}`};
G_.ear=()=>{const d=V.d,u=ui;if(!u.pl&&V.ph=='ask'){u.pl=1;setTimeout(()=>{if(ui==u)Ear.play(d.p)},250)}return `${head(`<b class="big">${tx(d.big)}</b>`)}<div class="card earc">${Ear.btn(d.p)}</div>${optB()}`};
G_.place=()=>{const d=V.d,sh=V.ph=='show';return `${head(`<b class="big">${tx(d.top)}</b>`)}<div class="picw">${Pic.html(d.i,'r'+V.i+V.code,sh)}${sh&&PICS[+d.i]?`<small dir="auto">${esc(Pic.cred(+d.i))}</small>`:''}</div>${optB()}`};
G_.tawfr=G_.tawla;G_.t41=G_.trx=G_.trxc=G_.trn;A.rcd=v=>{CardT.sent(v);send({t:'b',v})};G_.snake=G_.catch;for(const k of Brain.NAMES)G_[k]=G_.catch;
G_.flags=()=>{const f=Brain.T.FLAGS[+V.d.i];return `${head(' ')}<div class="picw">${f?Brain.flagSvg(f):''}</div>${optB()}`};
G_.dama=()=>{const d=V.d,G=d.G,sh=V.ph=='show',me=mySeat();return `${XG.DEF.dama.html(sh?{...G,ph:'over'}:G,me,G.seats.map(h=>P(d.seat[h]).n),'rcx','')}${sh?`${d.left?`<p class="worth">${wonT()}</p>`:''}${nxt(L('شوفوا النقاط','عرض النقاط'))}`:stopB()}`};
G_.souq=()=>{const sh=V.ph=='show',done=P(V.me).d;if(sh){const l=V.ps.filter(p=>V.d.all?.[p.i]!=null).sort((a,b)=>V.d.all[b.i]-V.d.all[a.i]);return `${head()}<ol class="rb">${l.map((p,k)=>`<li class="${p.i==V.me?'me':''}"><b>${k+1}</b>${chip(p)}<span></span><strong>${V.d.all[p.i]}</strong></li>`).join('')}</ol>${nxt()}`}
  if(ui.sq!=V.d.sd&&!done){ui.sq=V.d.sd;Souq.start(+V.d.sd,t=>send({t:'a',v:t}))}return `${head()}${done?`<div class="card"><div class="big">${Souq.score()}</div><p>${L('خلصت السوق، ناطرين الباقي','أنهيت السوق، بانتظار البقية')}</p></div>${wait()}`:Souq.html()}`};
// مين الحرامي؟ اللعبة بنص القعدة: بتختار حدا بالكبس عليه
const RL={h:[['الحرامي','الحرامي'],['كل ليلة نقّي بيت تسرقه. اللي بينسرق بيطلع من الحارة يدوّر ع مصرياته.','اختر كل ليلة من تسرقه فيخرج من اللعبة.']],m:[['المخبر','المخبر'],['كل ليلة بتسأل عن واحد، وبتعرف إذا هو الحرامي. لا تفضح حالك بسرعة!','تكشف كل ليلة حقيقة شخص واحد.']],d:[['الداية','الداية'],['كل ليلة بتسهري ع باب واحد، وما حدا بيسرقه. مو نفس الباب ليلتين ورا بعض.','تحمي كل ليلة بيتاً واحداً، ولا يتكرر ليلتين متتاليتين.']],z:[['العكيد','العكيد'],['صوتك بتنين. بس الحرامي كمان بيعرف يقرا وجوه.','صوتك محسوب بصوتين.']],f:[['من أهل الحارة','من أهل الحارة'],['ما معك غير عقلك ولسانك. راقب مين عم يتلبّك.','راقب واستنتج وصوّت.']]};
const q1=s=>pick(s),NAR={q:['مرقت الليلة ع خير. ولا كلب نبح.','نمتوا متل القتلى، وما صار شي.','ليلة هادية. هادية زيادة عن اللزوم…'],s:['الحرامي وصل ع الباب، ولقى الداية قاعدة عم تنقّي عدس! هرب.','سمعنا صريخ، وطلعت الداية عم تضرب الحرامي بالقبقاب!'],r:['صحينا ع صوت بكي… سرقوا {n}! حتى المخدّة أخدوها.','يا ويلي يا {n}! ما تركولك غير المفتاح.','{n} فاق لقى البيت ع البلاط. راح يدوّر ع مصرياته.'],n:['ما اتفقتوا! كل واحد عم يأشّر ع واحد. منكفّي.','تعادل بالأصوات. والحرامي عم يضحك بعبّه.'],oh:['مسكناه! {n} هو الحرامي، والسجادة لسا تحت باطه!','{n} حرامي! وأنا اللي كنت سقّيه شاي ببلاش!'],of:['يا عيب الشوم! {n} طلع بريء. اعتذروا بالدور.','{n} آدمي وابن آدمي. والحرامي لسا بيناتكن.']};
const evT=e=>{if(!e)return'';const k=e.k=='o'?(+e.h?'oh':'of'):e.k,l=NAR[k];if(!l)return'';ui.nr??=Math.floor((V.k*7919)%l.length);return l[ui.nr%l.length].replace('{n}',esc(e.i!=null?P(V.d.pl[e.i]).n:''))};
G_.har=()=>{const d=V.d,ph=V.ph,al=[...String(d.al)].map(Number),rs=String(d.rs).split(','),ix=i=>d.pl.indexOf(i),im=d.i>=0&&al[d.i],r=d.r,sh=ph=='show',done=ui.sel!=null||P(V.me).d,R=RL[r];
  const ck=new Map((d.ck||[]).map(([t,h])=>[t,h])),vt=new Map();for(const[a,t]of d.vt||[])vt.set(t,(vt.get(t)||0)+(rs[a]=='z'&&sh?2:1));
  const sub=p=>{const k=ix(p.i);if(k<0)return L('متفرّج','متفرج');if(sh||rs[k])return L2(RL[rs[k]||'f'][0]);if(k==d.i&&ph!='role')return L2(R[0]);if(ck.has(k))return ck.get(k)?L('حرامي!','حرامي!'):L('نضيف','بريء');if(ph=='verdict'&&vt.get(k))return `${vt.get(k)} ${L('صوت','صوت')}`;return al[k]?'':L('برّا الحارة','خارج اللعبة')};
  const can=p=>{const k=ix(p.i);if(!im||done||k<0||!al[k])return false;if(ph=='vote')return k!=d.i;if(ph!='night')return false;return r=='d'?k!==d.pr:k!=d.i&&!(r=='h'&&rs[k]=='h')};
  const pic=seatPic({act:'rhr',can,sel:ui.sel,sub,dim:ph=='night',out:p=>{const k=ix(p.i);return k>=0&&!al[k]}});
  const say=(t,s='',x='')=>`<div class="hrs"><svg viewBox="0 0 28 22" aria-hidden="true"><image href="${Town.waiter(0)}" width="28" height="35"/></svg><p role="status"><b>${t}</b>${s?`<span>${s}</span>`:''}</p>${x}</div>`;
  const me=R&&im?`<b class="hrr r_${r}">${L2(R[0])}</b>`:`<b class="hrr">${L('عم تتفرّج','متفرج')}</b>`,top=head(`<b>${ph=='role'?L('أدواركن','الأدوار'):ph=='night'?`${L('الليلة','الليلة')} ${+d.day+1}`:sh?L('خلصت القصة','انتهت اللعبة'):`${L('النهار','النهار')} ${d.day}`}</b>`);
  if(ph=='role')return `${top}<div class="card hrc r_${r}">${R?`<img src="${Look.src(Look.me,0)}" alt=""><small>${L('دورك بالسر','دورك السري')}</small><div class="big">${L2(R[0])}</div><p>${L2(R[1])}</p>${r=='h'&&rs.filter(x=>x=='h').length>1?`<p><b>${L('شريكك:','شريكك:')} ${rs.map((x,k)=>x=='h'&&k!=d.i?esc(P(d.pl[k]).n):'').filter(Boolean).join('، ')}</b></p>`:''}`:`<p>${L('فتت بنص اللعبة، تفرّج هالدور.','انضممت أثناء اللعب، تابع هذه الجولة.')}</p>`}</div>${im&&!done?`<button class="pri xl" data-a="rhk">${L('فهمت، خبّي الورقة','فهمت')}</button>`:wait()}`;
  const N={h:['مين بدك تسرق الليلة؟','من ستسرق الليلة؟'],m:['عن مين بدك تسأل؟','عمّن تريد أن تتحرى؟'],d:['ع باب مين بتسهري؟','من ستحمين الليلة؟'],z:['نام وإنت مفتّح عين. بمين شاكك؟','بمن تشك؟'],f:['ما عم تقدر تنام. بمين شاكك؟','بمن تشك؟']};
  let bar='';
  if(ph=='night')bar=im?(done?say(L('تمام. غمّض عيونك واستنّى الصبح.','حسناً، انتظر الصباح.')):say(L(...N[r]),L('اكبس ع واحد من القاعدين','اضغط على أحد الجالسين'))):say(L('إنت برّا، بتشوف كل شي. لا تفضح حدا!','أنت خارج اللعبة وترى كل شيء، فلا تكشف أحداً!'));
  if(ph=='dawn'||ph=='verdict')bar=say(evT(d.ev));
  if(ph=='talk')bar=`<div class="hrt"><div class="rlog" role="log">${(d.log||[]).slice(-5).reverse().map(l=>`<p>${chip(P(l.i))} ${esc(l.v)}</p>`).join('')||`<p>${L('احكوا مع بعض، أو اكتبوا هون. مين شكله ما نام؟','تناقشوا أو اكتبوا هنا. من يبدو مريباً؟')}</p>`}</div>${im?`<form id="rch" class="row"><input id="rci2" maxlength="80" autocomplete="off" enterkeyhint="send" placeholder="${L('شو عندك تقول؟','ماذا لديك لتقول؟')}" aria-label="${L('شو عندك تقول؟','ماذا لديك لتقول؟')}"><button>${L('ابعت','أرسل')}</button></form>${done?wait():`<button class="pri xl" data-a="rhk">${L('خلصنا حكي، ع التصويت','انتهى النقاش، إلى التصويت')}</button>`}`:''}</div>`;
  if(ph=='vote')bar=im?(done?say(L('صوّتت. ناطرين الباقي.','تم التصويت، بانتظار البقية.')):say(L('مين الحرامي؟','من الحرامي؟'),L('اكبس عليه','اضغط عليه'),`<button data-a="rhr" data-v="-1">${L('ما بعرف','لا أحد')}</button>`)):say(L('عم يصوّتوا…','جارٍ التصويت…'));
  if(sh)bar=`${say(d.w=='h'?L('الحرامي ربح! خبّوا جزادينكن.','فاز الحرامي!'):L('الحارة ربحت! ورجعت المصريات لأصحابها.','فازت الحارة!'),evT(d.ev))}${nxt(L('شوفوا النقاط','عرض النقاط'))}`;
  return `<div class="hrw p_${ph}">${top.replace('<b class="tm">',me+'<b class="tm">')}${pic}<div class="hrb">${bar}</div></div>`};
const dtop=()=>{const d=V.d,me=d.by==V.me;return head(d.w?`<b class="big">${esc(d.w)}</b>`:`<b class="big rbl" dir="rtl" aria-label="${L('عدد الحروف','عدد الحروف')} ${d.len.map(Number).join('، ')}">${d.len.map((n,w)=>[...Array(Math.min(20,+n))].map((_,k)=>`<i>${d.h&&!w&&!k?esc(d.h):''}</i>`).join('')).join('<u></u>')}</b>`)};
const side=()=>`<div class="rlog" role="log">${V.d.log.slice(-6).reverse().map(l=>`<p>${chip(P(l.i))} ${l.ok?`<b class="ok">${L('عرفها!','عرفها!')}</b>`:esc(l.v)}</p>`).join('')||`<p>${V.d.by==V.me?L('ارسم بلا أحرف ولا أرقام.','ارسم دون حروف أو أرقام.'):`${esc(P(V.d.by).n)} ${L('عم يرسم','يرسم الآن')}`}</p>`}</div>`;
// لوح «ارسمها»: الرسّام بيرسم وبينبعت كل شوي، والباقي بيتفرّجوا
const pads=()=>Pad.use(ui.pd,V?.g=='draw'&&V.ph=='draw'&&V.d.by==V.me?q=>buf.push(q):null);
// التلفون الخربان
let PX={};
Fone.on(v=>{if(V?.g!='fone'||V.ph!='ask'||V.d.mine)return;if(V.d.kd=='d'){if(Pad.empty(ui.pd))return Core.toast(L('اللوحة لسا فاضية!','اللوحة ما زالت فارغة!'));v=Pad.enc(ui.pd)}V.d.mine=1;send({t:'a',v});if(V.ph=='ask')Core.again()});
setInterval(()=>{if(V?.g!='fone'||V.ph!='ask'||!V.d.in||V.d.mine)return;const pic=V.d.kd=='d',v=pic?ui.dty&&Pad.enc(ui.pd):$('#fnw')?.value.trim();if(end-now()<1600){if(v||pic&&!Pad.empty(ui.pd)){V.d.mine=1;send({t:'a',v:v||Pad.enc(ui.pd)});if(V?.ph=='ask')Core.again()}return}if(v&&v!=ui.ld&&now()-(ui.lt||0)>3500){ui.ld=v;ui.lt=now();ui.dty=0;send({t:'df',v})}},400);
setInterval(()=>{if(V?.g!='fone'||V.ph!='book'||Core.open!='room'||ui.rv>=V.d.bk.length||now()-(ui.rt||(ui.rt=now()))<2300)return;ui.rv++;ui.rt=now();Core.again();Core.snd('pop');Fone.low()},300);
A.flv=e=>{send({t:'lv',v:+e});Core.snd('pop')};
G_.fone=()=>{const d=V.d;if(V.ph=='book'){const l=d.bk.slice(0,ui.rv||1),all=l.length==d.bk.length;return `${head(`<b>${L('دفتر','دفتر')} ${esc(P(d.ow).n)}</b><span>${d.b+1}/${d.nb}</span>`)}${Fone.album(l.map(e=>e.k=='d'?{...e,v:PX[e.v]||''}:e),e=>chip(P(e.i)),(e,i)=>`<button class="flv ${e.me?'on':''}" data-a="flv" data-v="${i}" ${e.me||e.i==V.me?'disabled':''} aria-label="${L('ضحّكتني','أعجبتني')}"><svg viewBox="0 0 7 6" shape-rendering="crispEdges" aria-hidden="true"><path fill="currentColor" d="M1 0h2v1h1V0h2v1h1v2H6v1H5v1H4v1H3V5H2V4H1V3H0V1h1z"/></svg>${e.l||''}</button>`)}${V.host?`<button class="pri xl" data-a="rnx">${d.b+1<d.nb?L('الدفتر اللي بعده','الدفتر التالي'):L('شوفوا النقاط','عرض النقاط')}</button>`:all?`<p class="worth">${L('اكبس القلب ع اللي ضحّكك','اضغط القلب على ما أعجبك')}</p>`:''}`}
const top=head(`<b>${{w:L('اكتب','اكتب'),d:L('ارسم','ارسم'),g:L('احزر','خمّن')}[d.kd]}</b><span>${d.s+1}/${d.n}</span>`);
if(!d.in||d.mine)return `${top}<div class="card"><div class="big">${d.in?L('وصلت!','تم الإرسال!'):L('فتت بنص اللعبة','انضممت أثناء اللعب')}</div><p>${d.in?L('ناطرين الباقي يخلصوا…','بانتظار بقية اللاعبين…'):L('استنّى شوي، وبتشوف الدفاتر مع الكل.','انتظر قليلاً لترى الدفاتر مع الجميع.')}</p></div>${wait()}`;
return `<div class="fnp k_${d.kd}">${top}${Fone.ask(d.kd,{sg:d.sg,w:d.w,p:PX[d.p],wait:!!d.p})}<div id="rside">${wait()}</div></div>`};
const endV=()=>{const l=V.ps.slice().sort((a,b)=>b.r-a.r),m=l[0]?.r;return `<div class="card endc"><small>${L2(GM[V.g][2])}</small>${m?`<div class="wnr">${l.filter(p=>p.r==m).slice(0,4).map(p=>`<img src="${Look.src(Look.ok(p.lk)?p.lk:Look.from(p.i),0)}" alt="">`).join('')}</div>`:''}<div class="big">${m?l.filter(p=>p.r==m).map(p=>esc(p.n)).join(L(' و',' و')):'ولا حدا! القهوة كلها نايمة.'}</div><p>${m?pick(CHEERS):''}</p><button class="crd_" data-a="rcard">${icon('phone',30)}<b>${L('بطاقة السهرة','بطاقة السهرة')}</b></button></div>${board(1)}${V.host?`<div class="row two"><button class="xl" data-a="rlob">${L('لعبة تانية','لعبة أخرى')}</button><button class="pri xl" data-a="rgo2" data-v="${esc(V.g)}">${L('كمان مرة','مرة أخرى')}</button></div>`:`<p class="worth">${L('المضيف عم ينقّي اللعبة الجاية','يختار المضيف اللعبة التالية')}</p>`}`};
const screen=()=>{Core.show(()=>V?.g?L2(GM[V.g][2]):L('سهرة أونلاين','سهرة عبر الإنترنت'),()=>{if(!V)return'';if(V.ph=='lobby')return lobbyV();if(!GM[V.g])return'';return `<div class="play room">${V.ph=='end'?endV():(V.d?.ty?G_.typed:G_[V.g]||G_.quiz)()}</div>`},back_);
  $$('#view .tm').forEach(e=>e.textContent=Math.ceil((end-now())/1000));note();Maj.center();A._pin=pinned;$('#rgi,#rci')&&matchMedia('(hover:hover)').matches&&$('#rgi,#rci').focus({preventScroll:true})};
const pinned=e=>{if(V?.g!='mpin'||V.ph!='ask'||V.ps.find(p=>p.i==V.me)?.d)return;const pt=new DOMPoint(e.clientX,e.clientY).matrixTransform($('#ms').getScreenCTM().inverse());ui.pin=[Math.round(pt.x),Math.round(pt.y)];send({t:'a',v:ui.pin,f:0});again()};

// ===== أزرار =====
A.rhost=()=>{if(!busy){want='';host()}};
A.rgo2=v=>{if(v=='salfe'&&V.ph=='lobby'&&!cfg){cfg=true;return re_()}cfg=false;send({t:'go',g:v,o:v=='salfe'?topic:null})};
A.rbt=v=>{ui.pk=null;send({t:'b',a:v})};A.rum=v=>send({t:'b',a:'go',v:+v});A.rmm=A.rum;
A.rtp=v=>{v=+v;const G=V.d.G,md=V.g=='tawfr'?'fr':'mahbusa';if(mySeat()!=G.turn||!G.rolled)return;const lg=Tawla.legal(G.s,G.turn,G.dice,md),go=m=>{ui.pk=null;send({t:'b',a:'move',from:m.from,to:m.to,d:m.d})},pk=ui.pk??null;
  if(pk!==null&&pk!==v){const m=lg.filter(m=>m.from===pk&&m.to===v).sort((a,b)=>a.d-b.d)[0];if(m)return go(m)}
  const own=lg.filter(m=>m.from===v).sort((a,b)=>a.d-b.d);if(!own.length||pk===v){ui.pk=null;return again()}
  if(pk===null&&own.every(m=>m.to==Tawla.OFF))return go(own[0]);ui.pk=v;again()};
let stp=0;A.rstop=()=>{if(Date.now()-stp>3000){stp=Date.now();return Core.toast(L('اكبس كمان مرة لتوقّف اللعبة','اضغط مجدداً لإيقاف اللعبة'))}send({t:'lob'})};
A.rwk=c=>{if(V?.g!='word'||V.ph!='ask'||P(V.me).d)return;let u=ui.cur||'';if(c=='⌫'||c=='Backspace')u=u.slice(0,-1);else if(c=='Enter'){if(u.length<5)return;send({t:'a',v:u});u=''}else if(u.length<5&&/^[ء-ي]$/.test(c))u+=nz(c);else return;ui.cur=u;again()};
addEventListener('keydown',e=>{if(Core.open=='room'&&V?.g=='word'&&$('.kb')&&!e.ctrlKey&&!e.metaKey&&(e.key.length==1||e.key=='Enter'||e.key=='Backspace')){e.preventDefault();A.rwk(e.key)}});
A.rtl=v=>{v=+v;if(V.d.mine)return;ui.s=ui.s.includes(v)?ui.s.filter(x=>x!=v):[...ui.s,v];again()};A.rtc=()=>{if(ui.s.length==5)send({t:'a',v:ui.s})};
let lkT=0,from_='';A.rlook=()=>{from_=Core.open=='shakl'?'':Core.open;Core.go('shakl')};
const view0=A.view;A.view=v=>{if(full()){if(!V.host)return Core.go('maj');return v=='walk'?Core.go(''):V.ph=='lobby'?A.rmenu():Core.go('room')}view0(v);badge()};
Views.shakl=()=>{Maj.onDone(()=>{if(V)send({t:'lk',v:Look.me});Core.go(from_);from_=''},()=>{clearTimeout(lkT);lkT=setTimeout(()=>V&&send({t:'lk',v:Look.me}),250)});Core.show(()=>L('شكلك بالقهوة','شكلك في المقهى'),()=>Maj.editor(V?V.pc:Town.id()),()=>A.lkd())};
// ===== القعدة بالقهوة: العزيمة، الكراسي، والشريط اللي تحت =====
const inv=()=>{if(inArtifact)return Core.go('room');const off=()=>iv=false;iv=true;if(V&&document.activeElement?.id=='ivn')return;
  if(V)return Fun.pop('inv',L('اعزم رفقاتك','ادعُ أصدقاءك'),`<b class="ivc" dir="ltr">${esc(V.code)}</b><p>${L('ابعتلهن الرابط، أو بيكتبوا هالكود من زر «السهرة». وبتلاقيهن قاعدين جنبك!','أرسل الرابط، أو يكتبون هذا الرمز من زر «السهرة»، ثم يظهرون بجانبك!')}</p><form id="ivf" class="nm_"><label>${L('اسمك','اسمك')}<input id="ivn" value="${esc(name_)}" maxlength="14" autocomplete="off" placeholder="${L('شو اسمك؟','اسمك')}"></label><button class="${name_?'':'pri'}">${L('تمام','حفظ')}</button></form>`,[[L('ابعت الرابط','أرسل الرابط'),'rshare','','pri'],[L('انسخ الكود','نسخ الرمز'),'rcopy']],off);
  if(busy||role)return Fun.pop('inv',L('اعزم رفقاتك','ادعُ أصدقاءك'),`<p>${err||L('لحظة، عم نجهّز القعدة…','لحظة، جارٍ التجهيز…')}</p>`,[],off);
  if($('#ivn'))return;Fun.pop('inv',L('اعزم رفقاتك','ادعُ أصدقاءك'),`${err?`<p class="err">${err}</p>`:''}<form id="ivf"><label>${L('شو اسمك؟','اسمك')}<input id="ivn" value="${esc(name_)}" maxlength="14" autocomplete="off"></label><button class="pri xl">${L('افتح السهرة','افتح السهرة')}</button></form>`,[[L('معي كود، بدي فوت','لدي رمز للانضمام'),'rjoin']],off)};
A.inv=()=>{err=V||busy?err:'';inv()};
A.mjs=k=>V?Fun.pop('seat',L('كرسي فاضي','مقعد فارغ'),'',[[L('اقعد هون','اجلس هنا'),'rsit',k,'pri'],[L('اعزم حدا','ادعُ أحداً'),'inv']]):A.inv();
const SAY=['صبّولي كاسة شاي!','مين دوره؟','هالكرسي مريح والله.','ناطر حدا يخسر.','الشاي بارد، بس القعدة دافية.','أنا جاي أربح وبس.','لا تتطلّع بورقي!'];
A.mjt=i=>{i=+i;if(!V||i==V.me)return A.rlook();const p=P(i);if(!V.host)return Core.toast(`${p.n}: «${SAY[(i*3+Date.now()/4000|0)%SAY.length]}»`);Fun.pop('who',p.n,`<p>${p.s} ${L('نقطة','نقطة')}</p>`,[[L('طالعو من القعدة','إخراجه من الجلسة'),'rkick',i]])};
A.rmenu=()=>{if(V.ph!='lobby')return Core.go('room');menu=true;cfg=false;A.popx();Core.go('room')};A.rbye=()=>leave();
// شريط السهرة جوّا القاعة بس. بالقهوة بتكفّي القوس والزر اللي فوق
const strip=()=>{let e=$('#pty');if(!V){if(e){e.remove();document.body.classList.remove('pty');Cafe.fit()}return}if(!e){e=document.createElement('div');e.id='pty';document.body.append(e);document.body.classList.add('pty');Cafe.fit()}const lob=V.ph=='lobby',al=!full();
  const h=`${!lob?`<button class="pri" data-a="go" data-v="room">${L('ارجع ع اللعبة','عد إلى اللعبة')}</button>`:!V.host?`<span class="i_">${L('المضيف عم ينقّي','المضيف يختار')}</span>`:al?'':`<button class="pri i_" data-a="cafe">${L('نقّي لعبة','اختر لعبة')}</button>`}<button class="${al?'pri':''}" data-a="inv">${L('اعزم','دعوة')} <b class="code" dir="ltr">${esc(V.code)}</b></button>${al?`<button class="i_" data-a="rjoin">${L('معي كود','لدي رمز')}</button>`:''}<button class="i_" data-a="rlook">${L('شكلك','شكلك')}</button>${lob&&V.ps.some(p=>p.s)?`<button class="i_ w_" data-a="rcard">${L('بطاقة السهرة','بطاقة السهرة')}</button>`:''}${err?`<em role="status">${err}</em>`:''}`;if(e.innerHTML!=h&&e.dataset.h!=h){e.dataset.h=h;e.innerHTML=h;Cafe.fit()}};
A.rsit=v=>{send({t:'sit',v:+v});A.popx()};
A.rcard=()=>{const m=V.mo;Card.open({ps:roomPs().sort((a,b)=>b.s-a.s),town:V.pc,fun:m?[`${m.n} كتب «${m.v}»`,`والجواب كان: ${m.w}`]:[pick(['ولا حدا غلط اليوم… هاد مو طبيعي.','أبو صطيف طلب الحساب، والكل طلع ع التواليت.','تلات أباريق شاي، وما حدا دفع.'])]})};
A.rhr=v=>{if(V.g!='har'||ui.sel!=null)return;ui.sel=+v;send({t:'a',v:v=='-1'?-1:V.d.pl.indexOf(+v)});again()};A.rhk=()=>{if(ui.sel!=null)return;ui.sel=1;send({t:'a',v:1});again()};
const re_=()=>{const y=$('#panel').scrollTop;Core.again();$('#panel').scrollTop=y};A.rcfg=()=>{cfg=false;re_()};A.rtop=v=>{topic=v;re_()};
A.rnx=()=>send({t:'nx'});A.rlob=()=>{gone=true;send({t:'lob'})};A.rzero=()=>send({t:'zero'});A.rkick=v=>{send({t:'kick',i:+v});A.popx()};
A.ra=v=>{if(ui.sel!=null||!conn?.open&&!H)return;ui.sel=+v;send({t:'a',v:+v});if(V.ph!='show')again()};
A.rw3=v=>send({t:'w3',v:+v});A.rpin=()=>{const v=ui.pin||V.d.mine;if(v)send({t:'a',v,f:1})};
A.rcopy=()=>navigator.clipboard?.writeText(V.code).then(()=>Core.toast(L('انتسخ','تم النسخ')),()=>Core.toast(V.code));
A.rshare=()=>{code=V.code;if(!/^http/.test(location.protocol))return A.rcopy();const t=L('تعوا نلعب بقهوة الشام! الكود: ','لنلعب في قهوة الشام! الرمز: ')+V.code;if(navigator.share&&matchMedia('(pointer:coarse)').matches)navigator.share({title:'قهوة الشام',text:t,url:url()}).catch(()=>{});else navigator.clipboard?.writeText(t+'\n'+url()).then(()=>Core.toast(L('انتسخ الرابط، ابعته للشلّة','تم نسخ الرابط')),()=>Core.toast(V.code))};
document.addEventListener('input',e=>{if(e.target.id=='rname'){name_=e.target.value;store.set('tname',name_)}if(e.target.id=='rcode')want=digits(e.target.value)});
const digits=s=>s.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\D/g,'');
document.addEventListener('submit',e=>{const id=e.target.id;if(id=='ivf'){const v0=V;name_=str($('#ivn').value,14);if(!name_){Core.toast(L('اكتب اسمك أول','اكتب اسمك أولاً'));return $('#ivn').focus()}store.set('tname',name_);if(v0){send({t:'nm',v:name_});$('#ivn')?.blur();inv();return Core.toast(L('أهلا ','أهلاً ')+name_+'!')}if(!busy){want='';host();inv()}return}
  if(id=='rj'){const c=digits($('#rcode').value);if(busy)return;if(c.length!=5)return Core.toast(L('الكود خمس أرقام','الرمز خمسة أرقام'));want=c;if(!str(name_,14)){Core.toast(L('اكتب اسمك أول','اكتب اسمك أولاً'));return $('#rname').focus()}join(c)}
  if(id=='rch'){const i=$('#rci2'),v=str(i.value,80);i.value='';if(v)send({t:'ch',v})}
  if(id=='rgf'){const i=$('#rgi'),v=str(i.value,60);i.value='';if(v)send({t:V.g=='taboo'&&V.d.by==V.me?'cl':'a',v})}
  if(id=='rcf'){const v=str($('#rci').value,24);if(!v)return;if(V.d.w&&norm(v).includes(norm(V.d.w)))return Core.toast(L('هيك فضحت السالفة! كلمة تانية.','هكذا كشفت الكلمة! اختر غيرها.'));ui.sel=v;send({t:'a',v});if(V.ph=='clue')again()}});
// الرسم: منجمّع الخطوط ومنبعتها كل شوي
let buf=[];const flush=()=>{while(buf.length)send({t:'dr',s:buf.splice(0,200)})};setInterval(()=>buf.length&&flush(),70);

// أول ما تفوت ع القعدة بينفتح كود لحاله. وإذا إلك سهرة مفتوحة، منرجّعك عليها
const enter=()=>{if(V||busy||role||inArtifact)return;resume();if(busy||role)return;want='';host();fresh_=!name_};let fresh_=false;
const state=()=>busy?L('عم نجهّز الكود…','جارٍ إنشاء الرمز…'):err;
// الكود بينكتب وين ما كنت: من زر السهرة، ومن القعدة نفسها. خمس أرقام واسم، وبتفوت دغري
const jn=()=>inArtifact||full()?'':`<form id="jnf" class="jn_"><b>${L('معك كود؟','لديك رمز؟')}</b><input id="jnc" inputmode="numeric" maxlength="5" autocomplete="off" placeholder="12345" dir="ltr" aria-label="${L('الكود','الرمز')}"><input id="jnn" maxlength="14" autocomplete="off" value="${esc(name_)}" placeholder="${L('شو اسمك؟','اسمك')}" aria-label="${L('اسمك','اسمك')}"><button class="pri">${L('فوت','انضم')}</button></form>`;
const jgo=()=>{const c=digits($('#jnc').value),n=str($('#jnn').value,14);if(c.length!=5){Core.toast(L('الكود خمس أرقام','الرمز خمسة أرقام'));return $('#jnc').focus()}if(!n){Core.toast(L('اكتب اسمك أول','اكتب اسمك أولاً'));return $('#jnn').focus()}
  if(V?.code==c)return Core.toast(L('هي سهرتك إنت! ابعت الكود لرفقاتك.','هذه سهرتك! أرسل الرمز لأصدقائك.'));name_=n;store.set('tname',n);A.popx?.();if(V||role)out();want=c;ses.set(null);Core.go('room',1);if(!busy)join(c)};
document.addEventListener('submit',e=>{if(e.target.id=='jnf'){e.preventDefault();jgo()}});
document.addEventListener('input',e=>{if(e.target.id=='jnc'&&digits(e.target.value).length==5)str($('#jnn').value,14)?jgo():$('#jnn').focus()});
A.rjoin=()=>{iv=false;Fun.pop('join',L('معك كود؟','لديك رمز؟'),jn(),[]);$('#jnc')?.focus()};
const resume=()=>{const s=ses.get();if(busy||inArtifact||role)return;if(s?.r=='host'&&s.ps?.length)host(s);else if(s?.r=='join'&&(!want||want==s.code)){busy=true;join(s.code,true)}};
Views.room=()=>{if(inCafe())return Core.go('maj');if(V)return screen();door();resume();if(want.length==5&&str(name_,14)&&!busy&&!role&&!err)join(want)};
// رابط الدعوة: ‎#room-12345
const link=()=>{const m=/^#room-(\d{5})$/.exec(location.hash);if(!m)return;if(V&&V.code!=m[1])out();want=m[1];history.replaceState(null,'',location.pathname+location.search+'#room')};link();
addEventListener('hashchange',()=>{if(/^#room-\d{5}$/.test(location.hash)){link()}},true);
addEventListener('pagehide',()=>{if(!H&&conn?.open)try{conn.close()}catch{}});
if(location.hash!='#room')setTimeout(resume);   // تحديث الصفحة بالقهوة بيرجّعك ع قعدتك
return{one,jn,gate,corner,moved,full,enter,state,party:()=>V&&{ps:roomPs(),town:Maj.ok(V.pc)?V.pc:'sham',code:V.code,host:V.host,ph:V.ph},label,again,get V(){return V},get H(){return H},COL,live:()=>H?live():[],tell,post:m=>{if(H)got(H.ps[0],m);else if(conn?.open)conn.send(m)},wire(){peer?.w?.end(1006)},drop(){conn?.w?.end(1006)},norm,near};
})();
