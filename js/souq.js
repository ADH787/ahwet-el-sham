// ---------- دبّر راسك بالسوق: كاسر البيّاع ----------
const Souq=(()=>{
// [الاسم، الفصحى، أقل سعر، أعلى سعر، الرسمة]
const IT=[['شال بروكار','شال بروكار',90,160,'bro'],['صابون غار حلبي','صابون غار حلبي',14,30,'soap'],['علبة صدف','علبة صدف',60,130,'box'],['دلّة نحاس','دلّة نحاسية',45,95,'dal'],['بساط صوف','بساط صوف',110,220,'rug'],['عود دمشقي','عود دمشقي',180,340,'oud'],['كاسات معشّق','كؤوس زجاج معشّق',25,60,'cup'],['عباية مقصّبة','عباءة مقصّبة',70,150,'aba'],['طاولة زهر موزاييك','طاولة زهر موزاييك',80,170,'taw'],['علبة ملبّس وراحة','علبة ملبّس وراحة',12,28,'swe']];
// طبع كل بيّاع: g قديش بيزيد، c قديش بينزل بكل عرض، p صبره، pr مدح، nb «عند جارك»، wk «ماشي»
const SL=[
{n:'أبو فهد',lk:'152041010',g:1.7,c:.42,p:5,pr:1,nb:.16,wk:.4,h:['طيّب وبيحبّ الحكي الحلو','طيب ويحب الكلام اللطيف'],hi:'يا هلا بالغالي! المحل محلّك.',ok:'صحتين! والله ما ربحت فيها شي.',no:'الله معك يا خيّ، خاطرك.'},
{n:'أبو راتب',lk:'100130070',g:1.55,c:.2,p:5,pr:0,nb:-1,wk:.65,h:['عنيد، بس ما بيحبّ الزبون يروح','عنيد، لكنه يكره أن يغادر الزبون'],hi:'السعر واحد. تفضّل، بس السعر واحد.',ok:'خدها. وما تقول لحدا بقديش.',no:'قلتلك السعر واحد!'},
{n:'أبو عادل',lk:'100210090',g:1.8,c:.45,p:3,pr:1,nb:-1,wk:.3,h:['عصبي، انتبه من العرض القليل','عصبي، احذر العرض المتدني'],hi:'نعم؟ شو بدك؟ خلّصنا.',ok:'مشّي مشّي، مبروك.',no:'برّا! عم تتمسخر عليّ؟!'},
{n:'أبو نزار',lk:'110500050',g:2.6,c:.5,p:4,pr:-1,nb:.3,wk:.5,h:['مكّار: بيطلب تلات أضعاف، والمدح بيغلّيها','ماكر: يبالغ في السعر والمدح يرفعه'],hi:'لعيونك إلك سعر خاص، ما بعطيه لحدا.',ok:'خسّرتني يا زلمة! خسّرتني!',no:'روح دوّر، وبترجعلي ركض.'},
{n:'أم بشير',lk:'130051460',g:1.65,c:.32,p:5,pr:1,nb:.12,wk:.45,h:['شاطرة وبتعرف زبونها','ذكية وتعرف زبائنها'],hi:'أهلين حبيبي، بلا ما نتعب بعض.',ok:'مبروكة عليك، وسلّم ع الماما.',no:'لا يا ابني، مو هيك البيع والشرا.'},
{n:'أبو محمود',lk:'161080240',g:1.6,c:.55,p:4,pr:0,nb:.1,wk:.15,h:['نعسان، بيرضى بسرعة بس ما بينادي وراك','نعسان، يرضى بسرعة لكنه لا يلحق بك'],hi:'ها؟ إي… أهلين. وين كنا؟',ok:'إي إي، حطّهن ع الطاولة.',no:'سكّرنا. بدّي نام.'}];
const rng=s=>{let r=s>>>0||1;return()=>{r=Math.imul(r^r>>>15,2246822519)+0x9e37>>>0;r=(r^r>>>13)>>>0;return r/4294967296}},R=(x,b=5)=>Math.max(1,Math.round(x/b)*b),st_=f=>f>=60?5:1;
// نفس الرقم = نفس الأغراض والبيّاعين والأسعار، فبالسهرة الكل بيكاسر ع نفس الشي
const list=(seed,n=5)=>{const r=rng(seed),mixr=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},I=mixr([...IT.keys()]),B=mixr([...SL.keys()]);return Array.from({length:n},(_,k)=>{const[,,lo,hi]=IT[I[k]],s=SL[B[k]],f=R(lo+(hi-lo)*r(),st_(lo)),a=R(f*s.g*(.94+r()*.12),st_(lo));return{it:I[k],sl:B[k],fl:f,a0:a,ask:a,p:s.p,p0:s.p,used:{},ph:'talk',b:st_(lo),say:s.hi,r:[r(),r()],of:0}})};
const pts=d=>d.ph=='sold'?Math.max(10,Math.min(200,Math.round((d.a0-d.price)/(d.a0-d.fl)*20)*10)):0;
const sell=(d,x)=>{d.ph='sold';d.price=x;d.say=SL[d.sl].ok},out=d=>{d.ph='out';d.say=SL[d.sl].no},gap=d=>(d.ask-d.fl)/(d.a0-d.fl);
const act=(d,a,v)=>{if(d.ph!='talk')return;const s=SL[d.sl],G=d.ask-d.fl;
  if(a=='buy')return sell(d,d.ask);
  if(a=='offer'){v=Math.max(1,Math.round(+v));if(!Number.isFinite(v))return;if(v>=d.ask)return sell(d,d.ask);if(v<=d.of&&d.of){d.p--;d.say=d.p>0?'لورا عم ترجع؟! هيك ما بيمشي الحال.':'';if(d.p<1)out(d);return}
    const low=v<d.fl*.55;d.of=v;d.p-=low?2:1;d.ask=R(Math.max(d.fl,d.ask-Math.max(0,d.ask-Math.max(v,d.fl))*s.c),d.b);
    if(v>=d.ask||v>=d.fl&&v>=d.ask-d.b*1.01)return sell(d,v);if(d.p<1)return out(d);d.say=low?(s.p<4?'شو هالحكي! عم تشحد ولا عم تشتري؟':'هاد سعر العلبة الفاضية يا خيّ.'):gap(d)<.12?'هاد آخر كلام، ووحياة الغالي ما بتوفّي.':d.sl==3?'خسران فيها، بس كرمالك…':['لا والله قليل. خليها هيك.','زيد شوي، كلنا عنا ولاد.','قرّب، قرّب شوي كمان.'][Math.floor(d.r[0]*3+d.p)%3];return}
  if(d.used[a])return;d.used[a]=1;
  if(a=='praise'){if(s.pr>0){d.p=Math.min(d.p0,d.p+2);d.ask=R(d.ask-G*.08,d.b);d.say='الله يسلّم تمّك! زبون بيفهم.'}else if(s.pr<0){d.ask=R(d.ask*1.1,d.b);d.say='شفت؟ كنت بعرف إنك ذوّيق. هي بضاعة ملوك، وسعرها سعر ملوك.'}else d.say='إي بعرف إنها حلوة. والسعر؟';return}
  if(a=='near'){if(s.nb<0){d.p-=2;d.say='روح لعند جاري لكن! شو جايبك لعندي؟';if(d.p<1)out(d)}else{d.ask=R(d.ask-G*s.nb,d.b);d.p--;d.say='جاري؟! جاري بيبيع تقليد. طيب، هات لشوف.';if(d.p<1)out(d)}return}
  if(a=='walk'){if(gap(d)>.14&&d.r[1]<(s.wk>.4?.97:s.wk>.25?.75:.4)){d.ask=R(d.fl+G*(1-s.wk),d.b);d.p=Math.max(d.p,2);d.say='تعال تعال! وين رايح؟ خدها بهالسعر وخلّصنا.'}else{d.ph='out';d.say=s.wk<.2?'…ها؟ راح؟':'الله معك. وغيرك بياخدها.'}}};
if(typeof document=='undefined')return{list,act,pts,SL,IT};
// ===== الرسم =====
const dot=(f)=>{const c=document.createElement('canvas');c.width=c.height=28;const x=c.getContext('2d'),m=new Map(),p=(X,Y,k)=>m.set(Math.round(X)+','+Math.round(Y),k),r=(X,Y,w,h,k)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)p(X+i,Y+j,k)};f(p,r);x.fillStyle='#140c1c';for(const k of m.keys()){const[a,b]=k.split(',').map(Number);for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]])x.fillRect(a+i,b+j,1,1)}for(const[k,h]of m){const[a,b]=k.split(',');x.fillStyle=h;x.fillRect(+a,+b,1,1)}return c.toDataURL()};
const g='#c89838',Y='#ffcc33',w='#fff6dc',rd='#d8283c',dr='#8c1430',tl='#18a0a0',dt='#0c5c68',br='#88481c',db='#502810';
const DR={
bro:(p,r)=>{for(let y=0;y<20;y++)for(let x=0;x<22;x++){const q=Math.abs(x%8-4)+Math.abs(y%8-4);p(3+x,3+y,x<2||x>19?g:q<2?Y:q<4?rd:q==4?g:dt)}for(let x=3;x<25;x+=2)r(x,23,1,3,g)},
soap:(p,r)=>{for(const[x,y]of[[3,14],[15,14],[9,4]]){r(x,y,10,9,'#8ca048');r(x,y,10,2,'#c0cc70');r(x+8,y+2,2,7,'#647830');r(x+2,y+4,5,3,'#647830');r(x+3,y+5,3,1,'#c0cc70')}},
box:(p,r)=>{r(3,9,22,15,br);r(3,9,22,2,'#b06a30');for(let x=0;x<20;x++)for(let y=0;y<5;y++){const q=Math.abs(x%7-3)+Math.abs(y-2);p(4+x,14+y,q<1?rd:q<3?w:q<4?'#c0c8d8':db)}r(3,21,22,3,db);r(12,11,4,4,Y);r(3,6,22,3,db);r(4,6,20,1,g)},
dal:(p,r)=>{for(let y=0;y<18;y++){const q=y<4?3:y<12?3+(y-4)*.7:8-(y>15?y-15:0);for(let x=-q;x<=q;x++)p(12+x,7+y,x<-q*.3?'#ffe88c':x<q*.4?Y:g)}r(10,4,4,3,g);r(11,2,2,2,Y);r(18,10,3,2,g);r(20,8,3,2,Y);r(23,7,2,2,Y);r(3,10,3,2,db);r(2,12,2,8,db);r(3,20,3,2,db)},
rug:(p,r)=>{for(let y=0;y<20;y++)for(let x=0;x<22;x++){const q=Math.abs(x-10.5)*.8+Math.abs(y%10-5);p(3+x,3+y,x<2||x>19||y%10==0?'#140c1c':q<2?Y:q<4?w:q<6?'#140c1c':q<7?w:rd)}for(let x=3;x<25;x+=2)r(x,1,1,2,w),r(x,23,1,3,w)},
oud:(p,r)=>{for(let y=-9;y<=9;y++)for(let x=-8;x<=8;x++)if((x/8)**2+(y/(y<0?9.5:7))**2<=1)p(12+x,17+y,x>4?g:'#e0b060');for(let y=-2;y<=2;y++)for(let x=-2;x<=2;x++)if(x*x+y*y<7)p(12+x,14+y,db);r(9,21,7,2,db);for(let i=0;i<9;i++)r(11,1+i,3,1,i%2?br:db);r(14,1,6,3,db);for(const x of[11,13])r(x,9,1,12,w)},
cup:(p,r)=>{for(const[x,c,d]of[[3,'#2858a8','#102450'],[11,'#1c7c48','#0c4c2c'],[19,rd,dr]]){r(x,8,6,16,c);r(x+4,8,2,16,d);r(x,8,6,1,Y);r(x,22,6,2,g);r(x+1,10,1,8,w);p(x+2,15,Y);p(x+3,14,Y);p(x+3,16,Y);p(x+4,15,Y)}},
aba:(p,r)=>{for(let y=0;y<21;y++){const q=y<3?5+y*2:11;for(let x=-q;x<=q;x++)p(14+x,3+y,Math.abs(x)<2?w:Math.abs(x)<4?Y:Math.abs(x)==q||y==20?g:y>4&&y<14&&Math.abs(x)==7?db:'#3c3038')}},
taw:(p,r)=>{r(3,5,22,18,br);r(4,6,20,16,'#e0c08c');for(let i=0;i<5;i++)for(let y=0;y<6;y++)for(const f of[0,1]){const q=y<3?1:0;for(let x=-q;x<=q;x++)p(6+i*4+x,f?21-y:6+y,i%2?rd:db)}r(13,5,2,18,db);r(3,5,22,1,g);r(3,22,22,1,db)},
swe:(p,r)=>{r(3,10,22,13,rd);r(3,10,22,1,Y);r(3,20,22,3,dr);for(let i=0;i<5;i++)for(let j=0;j<2;j++){const c=['#f8c8d8',w,'#b8e0c0','#f8e0a0',w][(i+j*2)%5];r(4+i*4,5+j*3,4,3,c);p(4+i*4,5+j*3,'#fff')}for(let x=5;x<24;x+=5){p(x,15,Y);p(x+1,14,Y);p(x+1,16,Y);p(x+2,15,Y)}}};
const im={},pic=k=>im[k]||(im[k]=dot(DR[k]));
let D=null,i=0,of=0,cb=null,tot=0;
const li=n=>`${n} ${L('ليرة','ليرة')}`;
const start=(seed,fin)=>{D=list(seed);i=0;tot=0;of=0;cb=fin;of0()},of0=()=>{const d=D[i];of=R(d.a0*.45,d.b)};
const html=()=>{const d=D[i],s=SL[d.sl],[a,b]=IT[d.it],talk=d.ph=='talk',T=(k,t)=>`<button data-a="sqt" data-v="${k}" ${d.used[k]?'disabled':''}>${t}</button>`;
  return `<div class="sq_"><div class="sqs"><img class="sqv" src="${Look.src(s.lk,0)}" alt=""><div class="sqc"></div><img class="sqi" src="${pic(IT[d.it][4])}" alt="${L(a,b)}"><p class="sqb" role="status">«${d.say}»</p><b class="sqn">${s.n}</b><span class="sqp" aria-label="${L('صبره','صبره')} ${Math.max(0,d.p)}">${[...Array(d.p0)].map((_,k)=>`<i class="${k<d.p?'':'x'}"></i>`).join('')}</span></div>
<div class="sqr"><div class="mh"><b>${L(a,b)}</b><span>${i+1}/${D.length}</span><b class="rg">${tot}</b></div>
${talk?`<p class="sqh">${s.n}: ${L(...s.h)}</p><div class="sqa"><span>${L('طالب','يطلب')} <b>${li(d.ask)}</b></span>${d.ask<d.a0?`<s>${d.a0}</s>`:''}</div>
<div class="sqo"><button data-a="sqm" data-v="-1" aria-label="${L('نقّص','أنقص')}">−</button><label>${L('عرضي','عرضي')}<b>${li(of)}</b><input type="range" id="sqg" min="${d.b}" max="${d.ask}" step="${d.b}" value="${of}" aria-label="${L('عرضي','عرضي')}"></label><button data-a="sqm" data-v="1" aria-label="${L('زيد','زد')}">+</button></div>
<div class="row"><button class="pri xl" data-a="sqt" data-v="offer">${L('هاد عرضي','أقدّم العرض')}</button><button class="xl" data-a="sqt" data-v="buy">${L('باخدها بسعرك','أقبل سعره')}</button></div>
<div class="sqk">${T('praise',L('امدح بضاعته','امدح بضاعته'))}${T('near',L('«جارك أرخص»','«جارك أرخص»'))}${T('walk',L('اعمل حالك ماشي','تظاهر بالمغادرة'))}</div>`
:`<div class="card"><div class="big">${d.ph=='sold'?`${L('أخدتها بـ','اشتريتها بـ')} ${li(d.price)}`:L('راحت عليك!','ضاعت الصفقة!')}</div><p>${L('كان بيرضى لحد','كان سيقبل حتى')} <b>${li(d.fl)}</b>، ${L('وطلب بالأول','وطلب أولاً')} ${li(d.a0)}</p><b class="rg_" dir="ltr">+${pts(d)}</b></div><div class="row"><button class="pri xl" data-a="sqx">${i<D.length-1?L('المحل اللي بعده','المحل التالي'):L('خلصنا السوق','إنهاء')}</button></div>`}</div></div>`};
const redo=()=>Core.open=='room'?Room.again():Core.again();
A.sqm=v=>{const d=D[i];of=Math.max(d.b,Math.min(d.ask,R(of+(+v)*d.b*(d.ask>150?2:1),d.b)));redo()};
document.addEventListener('input',e=>{if(e.target.id=='sqg'){of=+e.target.value;const b=e.target.parentNode.querySelector('b');b.textContent=li(of)}});
A.sqt=k=>{const d=D?.[i];if(!d||d.ph!='talk')return;act(d,k,of);if(d.ph=='talk'){if(of<=d.of)of=R(d.of+(d.ask-d.of)*.25,d.b);of=Math.max(d.b,Math.min(of,d.ask));Core.snd('tap')}else{tot+=pts(d);Core.snd(d.ph=='sold'?(pts(d)>=140?'win':'ok'):'no')}redo()};
A.sqx=()=>{if(!D||D[i].ph=='talk')return;if(i<D.length-1){i++;of0();redo()}else{const f=cb;cb=null;f?.(tot)}};
A.souq=()=>{Core.stop();const b=store.get('best',{});start(Math.random()*4e9,t=>{Core.award(Core.T(),t,L('دبّر راسك','دبّر راسك'));Core.nextTurn();const n=store.get('best',{});if(t>(n.souq||0)){n.souq=t;store.set('best',n)}Core.show(()=>L('دبّر راسك بالسوق','فن المساومة'),()=>`<div class="play"><div class="card"><small>${L('من ألف','من ألف')}</small><div class="big">${t}</div><p>${t>=650?'معلّم! السوق كله صار يخاف منك.':t>=400?'مو بطّال. ستّك كانت بتجيبها أرخص، بس مو بطّال.':'يا حرام… باعوك الهوا وقلتلهن شكراً.'}</p></div><div class="row two"><button class="xl" data-a="go" data-v="bench">${L('رجوع','رجوع')}</button><button class="pri xl" data-a="souq">${L('جولة تانية','جولة أخرى')}</button></div></div>`,()=>Views.bench())});
  Core.show(()=>L('دبّر راسك بالسوق','فن المساومة'),()=>`<div class="play sqw">${html()}</div>`,()=>Views.bench())};
ICO.souq=`.rrrrrr.
rwrwrwrw
rwrwrwrw
.n.yy.n.
.nyyyyn.
nnnnnnnn
nccccccn
nnnnnnnn`;
return{start,html,list,act,pts,SL,IT,score:()=>tot,at:()=>D?i:-1,fin:()=>!!D&&i==D.length-1&&D[i].ph!='talk'}})();
if(typeof module!='undefined')module.exports=Souq;
