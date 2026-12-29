// ---------- وقّع الوشوش: 24 وش، كل واحد بينقّي وش بالسر، وبتوقّع الباقيين لحتى تلاقي وش خصمك ----------
// c: الوشوش [الاسم، كود الشكل (js/look.js)، بنت؟]، pk: مين نقّى كل واحد، dn: الواقعين عند كل لاعب، as: شو سأل كل لاعب وشو كان الجواب
// ph: pick، pass، quiz، knock، over. (مو «ask»: هالاسم بـjs/room.js إله وقت، تبع حرب المحافظات)
// الحركات: p:رقم (نقّي)، q:سؤال، s (سألت بالحكي)، k:رقم (وقّع أو رجّع)، a (وقّعهن لحالهن)، d (خلصت)، g:رقم (بعرفه)، o (وصل التلفون)
const Wish=(()=>{
const d36='0123456789abcdefghijklmnopqrstuvwxyz',at=(f,i)=>d36.indexOf(f[1][i]),is=(i,...l)=>f=>l.includes(at(f,i));
const bare=f=>![2,3,5,6,7,12].includes(at(f,4)),hair=(...l)=>f=>bare(f)&&at(f,1)!=6&&l.includes(at(f,2));
// [السؤال، بالفصحى، مين بينطبق عليه]. كل شي بينسأل عنه لازم يبيّن بالرسمة
const Q=[['بنت؟','امرأة؟',f=>!!f[2]],['لابس نضارات؟','يضع نظارات؟',is(8,1,2,4)],['نضاراته شمسية؟','نظاراته شمسية؟',is(8,2)],['حاطط حلق؟','يضع أقراطاً؟',is(8,3)],
['إله شوارب بلا دقن؟','له شارب دون لحية؟',is(3,1,2,7)],['إله دقن؟','له لحية؟',is(3,4,6)],
['ع راسه شي؟','على رأسه شيء؟',f=>at(f,4)>0],['لابس طربوش؟','يلبس طربوشاً؟',is(4,1)],['لابس كوفية أو شماغ؟','يلبس كوفية أو شماغاً؟',is(4,2,3)],['محجّبة؟','محجبة؟',is(4,5,6,7,12)],['لابس قبعة قش؟','يلبس قبعة قش؟',is(4,15)],['ع راسه ورد أو ياسمين؟','على رأسه ورد أو ياسمين؟',is(4,9,16)],
['أصلع؟','أصلع؟',is(1,6)],['شعره أشقر؟','شعره أشقر؟',hair(7)],['شعره أبيض؟','شعره أبيض؟',hair(5)],['شعره أحمر؟','شعره أحمر؟',hair(6)],['إله جدايل؟','له جدائل؟',f=>bare(f)&&at(f,1)==5],
['عم يغمز؟','يغمز بعينه؟',is(10,5)],['لسانه برّا؟','يُخرج لسانه؟',is(14,7)],
['تيابه حمر؟','ثيابه حمراء؟',is(6,0)],['تيابه زرق؟','ثيابه زرقاء؟',is(6,1)],['تيابه خضر؟','ثيابه خضراء؟',is(6,2)],['تيابه صفر؟','ثيابه صفراء؟',is(6,3)],['تيابه بنفسجي؟','ثيابه بنفسجية؟',is(6,5)]];
const M=['سامر','خالد','رامي','ياسر','جورج','نبيل','فادي','مازن','حسان','طلال','إلياس','وليد','أنس','زياد','كرم','باسل'],W=['ليلى','رنا','هدى','سلمى','ريم','نور','هالة','مايا','سوسن','دانا','لينا','رغد','ميسون','جوليا','لمى','عبير'];
const rnd=n=>Math.floor(Math.random()*n),one=l=>l[rnd(l.length)],mix=l=>{l=l.slice();for(let i=l.length;i>1;){const j=rnd(i--);[l[i],l[j]]=[l[j],l[i]]}return l};
const sig=f=>Q.map(q=>q[2](f)?1:0).join('');
const face=(g,hd,co,ex)=>{const a=Array(16).fill(0),cov=[2,3,5,6,7,12].includes(hd);a[0]=rnd(6);a[4]=hd;a[6]=co;a[8]=ex;a[9]=rnd(6);a[13]=rnd(6);a[5]=one([0,5]);
  a[2]=cov?0:one([0,0,1,5,6,7]);a[10]=ex?0:one([0,0,1,4,5]);a[14]=one([0,0,1,3,7]);
  if(g){a[1]=one([3,4,5,7]);a[12]=2}else{a[1]=hd?0:one([0,2,6,8]);a[3]=one([0,0,1,2,7,4,6]);a[12]=1;if(a[10]==4)a[10]=0;if(a[1]==6)a[2]=0}
  return a.map(x=>d36[x]).join('')};
// ما في وشّين بيجاوبوا نفس الجواب ع كل الأسئلة. إذا ما زبط وش بعد كم محاولة، منغيّر لون تيابه وبعدين نضاراته، مشان ما يعلق
const cast=()=>{const o=[],seen=new Set(),m=mix(M),w=mix(W),co=mix([...Array(25).keys()].map(i=>[0,1,2,3,5][i%5])),
  H=[mix([0,0,0,0,0,1,1,2,3,15,15,1]),mix([0,0,0,0,0,0,5,6,7,12,9,16])],X=[mix([0,0,0,0,0,0,0,1,1,4,2,2]),mix([0,0,0,0,3,3,3,1,1,4,2,2])];
  for(let i=0;i<24;i++){const g=i%2,k=i>>1,hd=H[g][k];let f,t=0;do{if(++t>20)co[i]=one([0,1,2,3,5]);let ex=t>60?one([0,1,2]):X[g][k];if(ex==3&&[5,6,7,12].includes(hd))ex=0;f=[(g?w:m)[k],face(g,hd,co[i],ex),g]}while(seen.has(sig(f)));seen.add(sig(f));o.push(f)}return mix(o)};
const up=(s,p)=>s.c.map((_,i)=>i).filter(i=>!s.dn[p].includes(i));
const pass=(s,p,ph)=>{s.turn=p;if(s.loc){s.ph='pass';s.nx=ph}else s.ph=ph};
return{Q,cast,up,has:(f,q)=>!!Q[q][2](f),
 start:(n,o={})=>({n:2,c:cast(),pk:[-1,-1],dn:[[],[]],as:[{},{}],turn:0,ph:'pick',loc:o.m==1,m:o.m||4,w:-1,last:null,k:0}),
 act(s,p,v){if(s.ph=='over'||p!=0&&p!=1)return false;const[a,x]=String(v).split(':'),i=Number(x),okI=Number.isInteger(i)&&i>=0&&i<24&&x!=='',mine=p==s.turn;
  const done=()=>{s.k++;if(s.last)s.last={...s.last,hit:0};return true};
  if(s.ph=='pass'){if(a!='o'||!mine)return false;s.ph=s.nx;return done()}
  if(s.ph=='pick'){if(a!='p'||!okI||s.pk[p]>=0||s.loc&&!mine)return false;s.pk[p]=i;if(s.pk[1-p]<0)pass(s,1-p,'pick');else pass(s,rnd(2),'quiz');return done()}
  if(a=='k'){if(!okI||s.loc&&!mine)return false;const d=s.dn[p],j=d.indexOf(i);j<0?d.push(i):d.splice(j,1);return done()}
  if(!mine)return false;
  if(s.ph=='quiz'){
   if(a=='q'){if(!x||!Q[i]||i in s.as[p])return false;done();const r=Q[i][2](s.c[s.pk[1-p]])?1:0;s.as[p][i]=r;s.last={p,q:i,r};s.ph='knock';return true}
   if(a=='s'){done();s.last={p,s:1};s.ph='knock';return true}
   if(a=='g'){if(!okI)return false;done();const r=i==s.pk[1-p]?1:0;s.last={p,g:i,r,hit:r?0:1};if(r){s.ph='over';s.w=p}else{if(!s.dn[p].includes(i))s.dn[p].push(i);pass(s,1-p,'quiz')}return true}
   return false}
  if(a=='a'&&s.last?.q!=null){for(const j of up(s,p))if((Q[s.last.q][2](s.c[j])?1:0)!=s.last.r)s.dn[p].push(j);return done()}
  if(a=='d'){pass(s,1-p,'quiz');return done()}
  return false},
 ai(s,p){if(s.ph=='pass')return'o';if(s.ph=='pick')return'p:'+rnd(24);const u=up(s,p),l=s.last;
  if(s.ph=='knock')return l?.q!=null&&u.some(j=>(Q[l.q][2](s.c[j])?1:0)!=l.r)?'a':'d';
  const o=Q.map((q,i)=>[i,u.filter(j=>q[2](s.c[j])).length]).filter(([i,n])=>!(i in s.as[p])&&n&&n<u.length);
  if(u.length<2||!o.length||s.m<3&&u.length<5&&Math.random()<.5)return'g:'+(u.length?one(u):rnd(24));
  if(s.m<3)return'q:'+one(o)[0];const best=Math.min(...o.map(([,n])=>Math.abs(n-u.length/2)));return'q:'+one(o.filter(([,n])=>Math.abs(n-u.length/2)==best))[0]},
 wait:()=>null,adv(){},wins:s=>s.w<0?[]:[s.w],
 // كل واحد بيشوف وشّه ولوحه بس. وشّ الخصم بيبيّن لما تخلص
 view:(s,i)=>({n:2,c:s.c,turn:s.turn,ph:s.ph,nx:s.nx,w:s.w,k:s.k,last:s.last,got:s.pk.map(x=>x>=0),left:s.dn.map(d=>24-d.length),me:s.pk[i]??-1,dn:s.dn[i]||[],as:s.as[i]||{},...(s.ph=='over'?{pk:s.pk}:{})})}})();
if(typeof module!='undefined')module.exports=Wish;
