// ---------- وقّع الوشوش: اللوح والأسئلة، ومندخّلها مع باقي ألعاب الطاولة (js/more-games.js). القوانين بـjs/wish-engine.js ----------
XE.Wish=Wish;
(()=>{let gm=false,gk=-1;const Q=Wish.Q,qt=i=>L(Q[i][0],Q[i][1]),im=f=>`<img src="${Look.src(f[1],0)}" alt="">`,redo=()=>Core.open=='room'?Room.again():Core.again();
const html=(v,me,nm,act,more)=>{const mine=me>=0&&v.turn==me,op=1-Math.max(0,me),l=v.last,bot=XG.BOTS.includes(nm[op]),o=esc(nm[op]);if(gk!=v.k){gk=v.k;gm=false}
  if(v.ph=='pass')return `<div class="ws_"><div class="card"><div class="big">${L('عطي التلفون لـ','أعطِ الهاتف لـ')} ${esc(nm[v.turn])}</div><p>${v.nx=='pick'?L('والباقي لا يتطلّع! رح ينقّي وشّه بالسر.','وليغضّ الآخر بصره! سيختار وجهه سرّاً.'):l?.g!=null?`${esc(nm[l.p])} ${L('حزر','خمّن')} ${v.c[l.g][0]}، ${L('وطلع غلط!','وأخطأ!')}`:L('كل واحد إله لوحه، فلا تتطلّع ع لوح غيرك.','لكل لاعب لوحه، فلا تنظر إلى لوح غيرك.')}</p></div><button class="pri xl" data-a="${act}" data-v="o">${esc(nm[v.turn])}: ${L('أنا جاهز','أنا جاهز')}</button></div>`;
  const over=v.ph=='over',pk=v.ph=='pick',can=me>=0&&(pk?v.me<0&&(mine||!v.loc):!over&&(!gm||mine)),dn=new Set(v.dn);
  const say=over?(v.w==me&&!v.loc?L('لقيته! ربحت!','وجدته! فزت!'):`${esc(nm[v.w])} ${L('لقاه وربح!','وجده وفاز!')}`):me<0?`${L('الدور ع','الدور على')} ${esc(nm[v.turn])}`:pk?(can?L('نقّي وش بالسر، وخصمك لازم يلاقيه','اختر وجهاً سرّاً ليبحث عنه خصمك'):`${o} ${L('عم ينقّي…','يختار…')}`):!mine?`${o} ${L('عم يفكّر…','يفكّر…')}`:gm?L('اكبس ع الوش اللي ببالك. إذا غلطت بيروح الدور!','اضغط على الوجه الذي تظنه. الخطأ يُضيّع دورك!'):v.ph=='quiz'?L('دورك! اسأل سؤال','دورك! اطرح سؤالاً'):L('وقّع اللي ما بيزبطوا، وبعدين كبّس خلصت','أسقط من لا تنطبق عليهم الإجابة ثم اضغط انتهيت');
  // آخر سؤال: شو انسأل وشو كان الجواب. إذا خصمك سأل، الجواب عن وشّك إنت
  const lg=!l||over||pk?'':l.q!=null?`<b>${l.p==me?L('سألت:','سألت:'):`${esc(nm[l.p])}:`}</b> ${qt(l.q)} <i class="${l.r?'y':'n'}">${l.r?L('إي','نعم'):L('لأ','لا')}</i>`:l.s?`<b>${esc(nm[l.p])}</b> ${L('سأل بالحكي','سأل شفهياً')}`:l.g!=null?`<b>${esc(nm[l.p])}</b> ${L('حزر','خمّن')} ${v.c[l.g][0]} <i class="n">${L('غلط','خطأ')}</i>`:'';
  const cell=(f,i)=>{const d=dn.has(i)&&!over,w=over&&v.pk.includes(i);return `<button class="${d?'dn':''} ${v.me==i&&!v.loc||w?'me':''} ${gm&&!d?'gs':''}" ${can&&!(gm&&d)?`data-a="wsc" data-v="${act}|${pk?'p':gm?'g':'k'}:${i}"`:'disabled'} aria-pressed="${d}" aria-label="${f[0]}${d?' '+L('(واقع)','(مُسقَط)'):''}">${im(f)}<b>${f[0]}</b></button>`};
  const qs=mine&&v.ph=='quiz'&&!gm?`<div class="wsq">${Q.map((_,i)=>v.c.some(f=>Wish.has(f,i))?`<button data-a="${act}" data-v="q:${i}" ${i in v.as?'disabled':''}>${qt(i)}${i in v.as?` <i class="${v.as[i]?'y':'n'}">${v.as[i]?L('إي','نعم'):L('لأ','لا')}</i>`:''}</button>`:'').join('')}</div>`:'';
  const bt=over?more:!mine||pk?'':v.ph=='quiz'?`<button class="${gm?'':'pri'}" data-a="wsg">${gm?L('لأ، بدي أسأل','لا، أريد أن أسأل'):L('عرفته!','عرفته!')}</button>${gm||bot?'':`<button data-a="${act}" data-v="s">${L('سألته بالحكي','سألته شفهياً')}</button>`}`:`${l?.q!=null?`<button data-a="${act}" data-v="a">${L('وقّعهن لحالهن','أسقطهم تلقائياً')}</button>`:''}<button class="pri" data-a="${act}" data-v="d">${L('خلصت','انتهيت')}</button>`;
  const who=over?v.pk.map((x,p)=>`<div class="wsm">${im(v.c[x])}<span>${esc(nm[p])}<b>${v.c[x][0]}</b></span></div>`).join(''):`${v.me>=0?`<div class="wsm">${im(v.c[v.me])}<span>${L('وشّك','وجهك')}<b>${v.c[v.me][0]}</b></span></div>`:''}${pk?'':nm.map((n,p)=>`<div class="wsn ${v.turn==p?'on':''}"><span>${esc(n)}</span><b>${v.left[p]}</b></div>`).join('')}`;
  return `<div class="ws_"><div class="wst">${who}</div><p class="wss" role="status">${say}</p>${lg?`<p class="wsl">${lg}</p>`:''}<div class="wsb">${v.c.map(cell).join('')}</div>${bt?`<div class="row">${bt}</div>`:''}${qs}</div>`};
A.wsg=()=>{gm=!gm;Core.snd('tap');redo()};
A.wsc=v=>{const[act,x]=v.split('|');Core.snd('wood');A[act](x)};
const rules=()=>`<details class="urr"><summary>${L('كيف منلعب؟','كيف نلعب؟')}</summary><ul>${[['نفس الوشوش عند التنين. كل واحد بينقّي وش بالسر.','الوجوه نفسها عند اللاعبين، ويختار كل واحد وجهاً سرّاً.'],['بدورك اسأل سؤال جوابه إي أو لأ، واللعبة بتجاوب عن وش خصمك. أو اسأله بالحكي وهو بيجاوبك.','في دورك اطرح سؤالاً جوابه نعم أو لا وتجيب اللعبة عن وجه خصمك، أو اسأله شفهياً.'],['وقّع كل اللي ما بيزبطوا. كبسة تانية بترجّع الوش.','أسقط من لا تنطبق عليهم الإجابة. ضغطة ثانية تعيد الوجه.'],['عرفته؟ احزره بدورك. إذا صح ربحت، وإذا غلط راح دورك.','عرفته؟ خمّنه في دورك. الصواب فوز، والخطأ يُضيّع الدور.']].map(r=>`<li>${L(...r)}</li>`).join('')}</ul></details>`;
XG.DEF.wish={E:Wish,html,rules,room:'salfe',t:['وقّع الوشوش','خمّن الوجه']};
A.wish=()=>XG.intro('wish',['أربعة وعشرين وش، وواحد منهن ببال خصمك. اسأل ووقّع!','24 وجهاً، أحدها في بال خصمك. اسأل وأسقط الباقي!'],[['2:2:1',['تنين ع نفس الجهاز','لاعبان على جهاز واحد'],['مرّروا التلفون، وكل واحد إله لوحه','مرّروا الهاتف، ولكل لاعب لوحه']],['2:1:4',['ضد أبو صطيف','ضد أبو صطيف'],['بيعرف الناس من عيونهن','مستوى قوي']],['2:1:2',['ضد أبو صطيف النعسان','ضد أبو صطيف النعسان'],['بيسأل ع كيفه','مستوى سهل']]]);
ICO.wish=`wwwwwwww
wkkkkkkw
wkyyyykw
wybyybyw
wyyyyyyw
wyrrrryw
wwyyyyww
wwwwwwww`;
})();
