// ---------- لعبة أور الملكية: 7 حجار، 4 زهرات هرمية، وطريق 14 خانة ----------
const Ur=(()=>{
const ROS=[4,8,14],OUT=15,shared=k=>k>4&&k<13;
const start=()=>({p:[Array(7).fill(0),Array(7).fill(0)],turn:0,roll:null,over:null});
// كل الحركات المسموحة: من أي خانة، وين بيوصل
const legal=(s,pl,n)=>!n?[]:[...new Set(s.p[pl])].filter(a=>a<OUT).map(a=>({a,t:a+n})).filter(({t})=>t<=OUT&&(t==OUT||!s.p[pl].includes(t))&&!(t==8&&s.p[1-pl].includes(8)));
const move=(s,pl,{a,t})=>{const p=s.p.map(x=>x.slice()),i=p[pl].indexOf(a);p[pl][i]=t;let hit=false;if(shared(t)){const j=p[1-pl].indexOf(t);if(j>=0){p[1-pl][j]=0;hit=true}}return{s:{...s,p},hit,again:ROS.includes(t),win:p[pl].every(x=>x==OUT)}};
// أبو صطيف: بيحسب كل الزهرات لدورين لقدّام. الأوزان تعلّمها من آلاف الأدوار ضد حاله
const W=[.08,.16,.18,.21,.17,.24,.26,.3,.53,.41,.45,.51,.57,.65,.59,.7],PR=[1/16,4/16,6/16,4/16,1/16];
const risk=(a,b)=>{let v=0;for(const k of a)if(shared(k)&&k!=8)for(const o of new Set(b))if(o<k&&k-o<5)v+=PR[k-o]*k/4;return v};
const odds=(s,pl)=>{const a=s.p[pl],b=s.p[1-pl];let v=.06-.04*risk(a,b)+.09*risk(b,a);for(const k of a)v+=W[k];for(const k of b)v-=W[k];return 1/(1+Math.exp(-v))};
const node=(s,pl,d)=>{if(d<=0)return odds(s,pl);let v=0;for(let n=0;n<5;n++){const l=legal(s,pl,n);v+=PR[n]*(l.length?Math.max(...l.map(m=>val(s,pl,m,d))):1-node(s,1-pl,d-1))}return v};
const val=(s,pl,m,d)=>{const r=move(s,pl,m);return r.win?1:r.again?node(r.s,pl,d-1):1-node(r.s,1-pl,d-1)};
const ai=(s,pl,n)=>{let b=null,bs=-1;for(const m of legal(s,pl,n)){const v=val(s,pl,m,2);if(v>bs){bs=v;b=m}}return b};
return{start,legal,move,ai,ROS,OUT}})();
if(typeof module!='undefined')module.exports=Ur;
else (()=>{
let G=null,how='',names=[],tm=0,msg='',last=null;const die=()=>[0,0,0,0].map(()=>crypto.getRandomValues(new Uint8Array(1))[0]&1);
// الخانة ع اللوح: اللاعب 0 تحت، واللاعب 1 فوق
const cell=(pl,k)=>[k<5?4-k:k<13?k-5:k==13?7:k==14?6:5,k>4&&k<13?1:pl?0:2];
const back=()=>{clearTimeout(tm);G=null;Views.tawla()};
A.ur=()=>{clearTimeout(tm);G=null;Core.show(()=>L('لعبة أور الملكية','لعبة أور الملكية'),()=>`${hero('tawla',L('هي أقدم من جدّ جدّي! لعبوها ببلاد الرافدين من شي 4500 سنة.','من أقدم ألعاب الألواح في العالم، من بلاد الرافدين قبل نحو 4500 سنة.'))}`+menu([['url','local',L('تنين ع نفس الجهاز','لاعبان على جهاز واحد'),L('كل واحد إله سبع حجار','لكل لاعب سبعة أحجار')],['url','ai',L('ضد أبو صطيف','ضد أبو صطيف (الحاسوب)'),L('بيقول تعلّمها من ملك أور شخصياً','خصم آلي')]])+`<img class="urp" src="art/ur.png" alt="">`+rules(),()=>back())};
const rules=()=>`<details class="urr" ${G?'':'open'}><summary>${L('كيف منلعب؟','كيف نلعب؟')}</summary><ul><li>${L('كبّ الزهرات الأربعة: كل راس أبيض بيسوى خطوة، من صفر لأربعة.','ارمِ أحجار النرد الأربعة: كل رأس أبيض يساوي خطوة، من صفر إلى أربعة.')}</li><li>${L('نزّل حجارك من جهتك، وامشِ بالصف النصّاني، وارجع طلّعهن من جهتك.','أدخل أحجارك من جهتك، ثم اعبر الصف الأوسط، وأخرجها من جهتك.')}</li><li>${L('بالصف النصّاني، إذا وقفت ع حجر خصمك بترجّعه لبرّا.','في الصف الأوسط، الوقوف على حجر الخصم يعيده إلى البداية.')}</li><li>${L('الوردة بتعطيك دور زيادة، والوردة اللي بالنص أمان.','الوردة تمنحك دوراً إضافياً، والوردة الوسطى آمنة.')}</li><li>${L('الطلعة بدّها العدد بالزبط. أول واحد يطلّع السبعة بيربح.','الخروج يتطلب العدد بالضبط، والفائز أول من يخرج أحجاره السبعة.')}</li></ul></details>`;
A.url=v=>{how=v;names=v=='ai'?[L('إنت','أنت'),'أبو صطيف']:Core.on?Core.night.teams.slice(0,2).map(t=>t.n):[L('الأبيض','الأبيض'),L('الأزرق','الأزرق')];G=Ur.start();msg='';last=null;draw()};
const mine=()=>G&&!G.over&&(how=='local'||G.turn==0);
// الرسمة لحالها: بيستعملها الدور المحلي والسهرة الأونلاين. M = الحجر الماشي، fl = اللاعب التاني بيشوف جهته تحت
const parts=(G,Lg,M,names,fl,act)=>{const at=(pl,k)=>{const [x,y]=cell(fl?1-pl:pl,k);return[90+x*120,90+y*120]};
const walk=()=>{const [x,y]=at(M.pl,M.a+M.i);return `<image class="wk" href="${IMG['ur'+M.pl]}" x="-39" y="-39" width="78" height="78" style="transform:translate(${x}px,${y}px)"/>`};
const pc=(pl,k)=>{if(M&&pl==M.pl&&k==M.hide)return'';const [x,y]=at(pl,k),can=pl==G.turn&&Lg.some(m=>m.a==k);return `<g ${can?`data-a="${act}" data-v="${k}" role="button" tabindex="0" aria-label="${L('حجر بالخانة','حجر في الخانة')} ${k}" style="cursor:pointer"`:''}>${can?`<circle cx="${x}" cy="${y}" r="51" fill="#ffcc33"/><circle cx="${x}" cy="${y}" r="45" fill="#140c1c"/>`:''}<image href="${IMG['ur'+pl]}" x="${x-39}" y="${y-39}" width="78" height="78"/></g>`};
const tgt=Lg.filter(m=>m.t<Ur.OUT).map(m=>{const [x,y]=at(G.turn,m.t);return `<g data-a="${act}" data-v="${m.a}" style="cursor:pointer"><path d="M${x-60} ${y-60}h120v120h-120z" fill="transparent"/><path d="M${x-54} ${y-54}h108v108h-108zm9 9v90h90v-90z" fill="#38d048" fill-rule="evenodd"/></g>`}).join('');
const side=pl=>{const hand=G.p[pl].filter(k=>k==0).length-(M&&pl==M.pl&&M.hide==0?1:0),off=G.p[pl].filter(k=>k==Ur.OUT).length,ent=pl==G.turn&&Lg.some(m=>m.a==0);return `<div class="pl ${G.turn==pl&&!G.over?'on':''}">${Look.av(names[pl],'sm')}<b>${esc(names[pl])}</b><span class="hd">${`<img src="${IMG['ur'+pl]}" alt="">`.repeat(hand)}</span>${ent?`<button class="pri" data-a="${act}" data-v="0">${L('نزّل حجر','أدخل حجراً')}</button>`:''}<strong>${L('طلع','خرج')} ${off}/7</strong></div>`};
const board=`<svg viewBox="0 0 1020 420" class="tw" direction="ltr"><image href="art/ur.png" width="1020" height="420"/>${[1,0].map(pl=>G.p[pl].filter(k=>k>0&&k<Ur.OUT).map(k=>pc(pl,k)).join('')).join('')}${tgt}${M?walk():''}</svg>`,dice=(r,last,sum)=>`<div class="tet" aria-label="${sum??''}">${(r||last||[0,0,0,0]).map(d=>`<svg viewBox="0 0 16 14" shape-rendering="crispEdges" class="${r?'':'dim'}"><path d="M7 0h2v2h1v2h1v2h1v2h1v2h1v2h1v2H1v-2h1v-2h1V8h1V6h1V4h1V2h1z" fill="#140c1c"/><path d="M7 2h2v2h1v2h1v2h1v2h1v2H3v-2h1V8h1V6h1V4h1z" fill="#c89838"/><path d="M8 2h1v2h1v2h1v2h1v2h1v2H8z" fill="#88481c"/>${d?'<path d="M7 2h2v2h1v2H6V4h1z" fill="#fff6dc"/>':''}</svg>`).join('')}<b>${r||last?sum:'؟'}</b></div>`;
return{side,board,dice}};
const draw=()=>{Core.show(()=>L('لعبة أور الملكية','لعبة أور الملكية'),()=>{if(!G)return'';const Lg=G.roll&&!G.mv&&mine()?Ur.legal(G,G.turn,G.sum):[],M=G.mv,{side,board,dice}=parts(G,Lg,M&&{...M,pl:G.turn,i:G.i,hide:M.a},names,0,'urm');
return `<div class="twv ur">${side(1)}${board}${side(0)}<div class="ctl">${dice(G.roll,last,G.sum)}<p role="status">${msg||(M?"&nbsp;":mine()?(G.roll?L('نقّي حجر أو مربع أخضر','اختر حجراً أو مربعاً أخضر'):L('كبّ الزهرات','ارمِ النرد')):L('أبو صطيف عم يفكّر…','أبو صطيف يفكّر…'))}</p><div class="row">${G.over!=null?`<button class="pri xl" data-a="url" data-v="${how}">${L('دور جديد','جولة جديدة')}</button>`:mine()&&!G.roll&&!G.mv?`<button class="pri xl" data-a="urr">${L('كبّ!','ارمِ!')}</button>`:''}</div></div>${rules()}</div>`},()=>A.ur());bot()};
// كل شي بيصير لحاله: مشي الحجر، والدور الضايع، والحركة الوحيدة، ودور أبو صطيف
const later=(ms,f)=>{const g=G;tm=setTimeout(()=>{if(G==g&&Core.open=='tawla')f()},ms)};
const bot=()=>{clearTimeout(tm);if(!G||G.over!=null||Core.open!='tawla')return;
if(G.mv)return later(130,hop);
if(!G.roll){if(!mine())later(700,roll);return}
const l=Ur.legal(G,G.turn,G.sum);
if(!l.length)later(1100,()=>{last=G.roll;G={...G,roll:null,turn:1-G.turn};msg='';draw()});
else if(!mine())later(750,()=>step(Ur.ai(G,1,G.sum)));
else if(l.length==1)later(800,()=>step(l[0]))};
// خطوة خطوة ع الطريق، بلا ما ترجع تنرسم الصفحة كلها
const hop=()=>{if(G.i>=G.mv.t-G.mv.a)return land();G.i++;const e=$('.ur .wk');if(e){const [x,y]=cell(G.turn,G.mv.a+G.i);e.style.transform=`translate(${90+x*120}px,${90+y*120}px)`}Core.snd('wood');later(G.i==G.mv.t-G.mv.a?190:150,hop)};
const roll=()=>{const r=die();G={...G,roll:r,sum:r.reduce((a,b)=>a+b)};Core.snd('dice');msg=!G.sum?L('صفر! راح الدور','صفر! ضاع الدور'):!Ur.legal(G,G.turn,G.sum).length?L('ما في ولا حركة','لا توجد حركة ممكنة'):mine()&&Ur.legal(G,G.turn,G.sum).length==1?L('ما في غير هالحركة','حركة واحدة ممكنة'):'';draw()};
const step=m=>{if(G.mv)return;msg='';G={...G,mv:m,i:0};draw()};
const land=()=>{const pl=G.turn,r=Ur.move(G,pl,G.mv);last=G.roll;G={...r.s,mv:null,roll:null,turn:r.again||r.win?pl:1-pl};msg='';
if(r.win){G.over=pl;msg=esc(names[pl])+' '+L('ربح! ملك أور بيسلّم عليك.','فاز!');Core.snd('win');if(how=='local'&&Core.on)Core.award(pl,300,L('أور','أور'));if(how=='local'||pl==0)Core.egg('ur')}
else{Core.snd(r.hit?'no':'tap');if(r.hit)Core.toast(pick(['طار الحجر! ارجع من الأول.','مع السلامة يا حجر!','قلعوه ع بيت أهله!']));if(r.again)msg=how=='ai'&&pl?L('وردة! أبو صطيف إله دور كمان','وردة! لأبي صطيف دور إضافي'):L('وردة! إلك دور كمان','وردة! لك دور إضافي')}draw()};
A.urr=()=>{if(mine()&&!G.roll&&!G.mv)roll()};A.urm=v=>{if(!mine()||!G.roll||G.mv)return;const m=Ur.legal(G,G.turn,G.sum).find(m=>m.a==v);if(m)step(m)};
window.UrG={parts,cell,rules,get G(){return G},stop(){clearTimeout(tm);G=null}};
})();
