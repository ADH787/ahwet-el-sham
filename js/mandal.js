// ===== المندل: فكّر بشخصية، وأبو المندل بيعرفها =====
// كل جواب بيغيّر احتمال كل شخصية (بايز)، فجواب غلط أو تنين ما بيخرّبوا اللعبة. والسؤال الجاي هو اللي بيفرّق أكتر.
const Mandal=(()=>{
const PLACE='sham hal sahel hom ham taf jaz idl tad'.split(' '),TQ=Object.keys(MANDAL.Q);
// لأي درجة منتوقع «إي»: موجودة، مو أكيدة، أو مو مذكورة
const SOFT={mous:.2,trb:.12,old:.3,shop:.14,bad:.1,lead:.2,com:.09,abr:.16,wrl:.14,n:.12,fr:.07,tvh:.09,mus:.09};
const build=(n,d,tags,u)=>{const T=new Set(tags.split(' ').filter(Boolean)),R=T.has('R'),pl=PLACE.some(p=>T.has(p)||T.has('?'+p)),v={};
  for(const q of TQ){if(T.has(q))v[q]=.94;else if(T.has('?'+q))v[q]=.5;else if(PLACE.includes(q))v[q]=pl?.05:R?.2:.12;else if(!R&&!T.has('?R')&&(q=='liv'||q=='act'||q=='n'||q=='fr'))v[q]={liv:.4,act:.15,n:.4,fr:T.has('bab')?.45:.05}[q];else if(!R&&q=='abr')v[q]=.08;else v[q]=SOFT[q]??.04}
  return{n,d,v,u}};
const base=MANDAL.P.trim().split('\n').map(l=>build(...l.split('|')));
let mine=[];const load=()=>{mine=(typeof store=='undefined'?[]:store.get('mnd',[])).map(c=>({n:c.n,d:'',v:Object.fromEntries(TQ.map(q=>[q,c.a[q]??.35])),own:1}))};
const all=()=>[...base,...mine];
const like=(p,a)=>a=='y'?p:a=='n'?1-p:a=='m'?.25+Math.min(p,1-p)*.6:1;
const val=(c,q)=>q[0]=='#'?(c.n==q.slice(1)?.96:.02):c.v[q];
// الجلسة: اسئلة وأجوبة وتخمينات غلط. الاحتمالات منحسبها من أول، فالرجوع سهل
const post=s=>{const C=all(),w=C.map(c=>s.no.includes(c.n)?0:s.a.reduce((p,[q,a])=>p*like(val(c,q),a),1)),t=w.reduce((a,b)=>a+b,0)||1;return C.map((c,i)=>({c,p:w[i]/t})).sort((a,b)=>b.p-a.p)};
const H=p=>p<=0||p>=1?0:-p*Math.log2(p)-(1-p)*Math.log2(1-p);
const next=(s,rnd=Math.random)=>{const P=post(s).filter(x=>x.p>1e-5),used=new Set(s.a.map(x=>x[0])),Q=TQ.filter(q=>!used.has(q));
  if(s.a.length>4)for(const x of P.slice(0,5))if(x.c.u&&x.p>.03&&!used.has('#'+x.c.n))Q.push('#'+x.c.n);
  const g=Q.map(q=>{let y=0,h=0;for(const x of P){const v=val(x.c,q);y+=x.p*v;h+=x.p*H(v)}return[q,H(y)-h]}).sort((a,b)=>b[1]-a[1]);if(!g.length||g[0][1]<.004)return null;
  const top=g.filter(x=>x[1]>g[0][1]*(s.a.length?.93:.6)).slice(0,4);return top[rnd()*top.length|0][0]};
const ready=s=>{const P=post(s),n=s.a.length-(s.at||0);return s.a.length>=30||n>=20||(s.at?n>=3:s.a.length>=7)&&P[0].p>.86||n>=12&&P[0].p>.7};
const text=q=>q[0]=='#'?all().find(c=>c.n==q.slice(1))?.u||'':L(...MANDAL.Q[q]);
if(typeof A=='undefined')return{base,post,next,ready,TQ,val};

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
 HOT=['خلص، عرفته تقريباً…','صار واقف قدّامي، بس معطيني ضهره.','حرف واحد وبيكمل الاسم.'],
 WIN=['قلتلك! المندل ما بيكذب. إلا أيام الجمعة.','شو، بضرب بالمندل؟ إي بضرب بالمندل!','المرة الجاية فكّر بشي أصعب، زعّلتني.','حطّ ليرة بالطاسة وقوم.'],
 LOSE='والله غلبتني. هالمي مغشوشة، لازم غيّرها.';
let s,q,say,ph,g;
const start=()=>{load();s={a:[],no:[],at:0};ph='ask';say='فكّرت؟ منيح. اتطلّع بالطاسة وجاوب من قلبك.';q=next(s)};
const step=()=>{if(ready(s)||!(q=next(s))){const P=post(s);if(s.no.length>2||!P[0].p||s.a.length>=36)return ph='lose';ph='guess';g=P[0].c}else{ph='ask';const p=post(s)[0].p;say=p>.45?pick(HOT):s.a.length%2?pick(SAY):say}};
const btn=(a,v,t,c='')=>`<button data-a="${a}" data-v="${v}" class="${c}">${t}</button>`;
const view=()=>{if(ph=='intro')return `<div class="play mdl">${scene('ask',.2)}<div class="card"><div class="q_">${L('فكّر بشخصية إلها علاقة بسوريا، ولا تقول مين','فكّر بشخصية لها علاقة بسوريا ولا تخبر أحداً')}</div><p>${L('ممثلين، مطربين، ملوك، ثوار، رياضيين، ناس من المسلسلات، ومن حكايات زمان','ممثلون ومطربون وملوك وثوار ورياضيون وشخصيات من المسلسلات والحكايات')}</p></div><div class="row"><button class="pri xl" data-a="mdgo">${L('فكّرت، افتح المندل','فكّرت، ابدأ')}</button></div></div>`;
  const P=post(s),p=Math.min(1,P[0].p*1.1);
  if(ph=='ask')return `<div class="play mdl">${scene(s.a.length%3==2?'think':'ask',p)}<p class="sy_">«${say}»</p><div class="card"><small>${L('سؤال','سؤال')} ${s.a.length+1}</small><div class="q_" role="status">${text(q)}</div></div><div class="ans4">${btn('mda','y',L('إي','نعم'),'y_')}${btn('mda','n',L('لأ','لا'),'n_')}${btn('mda','m',L('يعني، شوي','إلى حد ما'))}${btn('mda','d',L('ما بعرف','لا أعرف'))}</div><div class="row">${s.a.length?btn('mdb','',L('رجّعني سؤال','السؤال السابق')):''}</div></div>`;
  if(ph=='guess')return `<div class="play mdl">${scene('sure',1)}<p class="sy_">«${s.no.length?'طيب طيب، هالمرة أكيد…':'وضحت الصورة! اللي ببالك هو…'}»</p><div class="card"><div class="big">${esc(g.n)}</div>${g.d?`<p>${g.d}</p>`:''}</div><div class="ans4 two_">${btn('mdr','1',L('إي، هو!','نعم، هو!'),'y_')}${btn('mdr','0',L('لأ، مو هو','لا، ليس هو'),'n_')}</div></div>`;
  if(ph=='win')return `<div class="play mdl">${scene('sure',1)}<p class="sy_">«${say}»</p><div class="card"><div class="big">${esc(g.n)}</div><p>${L('عرفها من','عرفها بعد')} <b>${s.a.length}</b> ${s.a.length>10?L('سؤال','سؤالاً'):L('أسئلة','أسئلة')}</p></div><div class="row"><button class="pri xl" data-a="mandal">${L('كمان مرة','مرة أخرى')}</button></div></div>`;
  if(ph=='lose')return `<div class="play mdl">${scene('sad',.1)}<p class="sy_">«${LOSE}»</p><form class="card" id="mdf"><label class="q_" for="mdn">${L('ربحت! مين كان ببالك؟','فزت! من كان في بالك؟')}</label><input id="mdn" maxlength="30" autocomplete="off" required><p>${L('المرة الجاية بيعرفه ع هالجهاز','سيتذكره في المرة القادمة على هذا الجهاز')}</p><div class="row"><button class="pri">${L('علّمه','علّمه')}</button><button type="button" data-a="mandal">${L('بلا، كمان مرة','مرة أخرى')}</button></div></form></div>`;
  return `<div class="play mdl">${scene('ask',.4)}<p class="sy_">«${say}»</p><div class="row"><button class="pri xl" data-a="mandal">${L('كمان مرة','مرة أخرى')}</button></div></div>`};
const draw=()=>Core.show(()=>L('المندل','المندل'),view,Views.stage);
A.mandal=()=>{Core.stop();start();ph='intro';draw()};
A.mdgo=()=>{ph='ask';Core.snd('tap');draw()};
A.mda=v=>{if(ph!='ask')return;s.a.push([q,v]);Core.snd('tap');step();if(ph=='guess')Core.snd('ok');draw()};
A.mdb=()=>{if(ph!='ask'||!s.a.length)return;q=s.a.pop()[0];s.at=Math.min(s.at,s.a.length);draw()};
A.mdr=v=>{if(ph!='guess')return;if(+v){ph='win';say=pick(WIN);Core.snd('win')}else{Core.snd('no');s.no.push(g.n);s.at=s.a.length;step()}draw()};
const norm=t=>t.replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[^\u0621-\u064Aa-z0-9 ]/gi,'').replace(/(^| )ال/g,'$1').trim().toLowerCase();
document.addEventListener('submit',e=>{if(e.target.id!='mdf')return;e.preventDefault();const n=$('#mdn').value.trim().slice(0,30);if(!n)return;const k=all().find(c=>norm(c.n)==norm(n));
  if(k&&!k.own)say=`${esc(n)}؟! كان ع راس لساني! أكيد في جواب مو مزبوط بالنص.`;else{const o=store.get('mnd',[]).filter(c=>norm(c.n)!=norm(n)),a={};for(const [q,v] of s.a)if(q[0]!='#'&&v!='d')a[q]={y:.92,n:.06,m:.5}[v];o.push({n,a});store.set('mnd',o.slice(-60));say=`${esc(n)}… حفظته. جرّبني كمان مرة وشوف.`}ph='done';Core.snd('ok');draw()});
ICO.mandal=`....y...
...yyy..
.bbwbbb.
cbbbwbbc
cccccccc
.cccccc.
..cccc..
.cccccc.`;
ALLG.stage.push('mandal');
return{base,post,next,ready,TQ,val,get s(){return s},get q(){return q},get ph(){return ph},get g(){return g}}})();
