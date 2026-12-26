// ---------- محرّك الطرنيب: القوانين واللاعب الآلي، بلا رسم ----------
// الورقة رقم 0..51: النوع = c/13 (0 كبة، 1 بستوني، 2 ديناري، 3 سباتي)، والقيمة = c%13 (0 = اتنين … 12 = آس)
// m: 'tr' طرنيب فريقين بمزاد، 't41' كل واحد بيطلب لحاله والكبة دايماً طرنيب. الشركا: 0 مع 2، و1 مع 3
const Trn=(()=>{
const S=c=>c/13|0,V=c=>c%13,nx=p=>(p+1)%4,range=n=>[...Array(n).keys()];
const mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const ORD=[0,1,2,3]; // كبة، بستوني، ديناري، سباتي: أحمر وأسود ورا بعض
const sort=h=>h.slice().sort((a,b)=>ORD[S(a)]-ORD[S(b)]||V(b)-V(a));
const start=(m,target)=>deal({m,target:target||41,sc:m=='tr'?[0,0]:[0,0,0,0],dealer:Math.random()*4|0,n:0});
function deal(s){if(s.log?.length)s.old=s.log;s.log=[];const d=mix(range(52));Object.assign(s,{hands:range(4).map(i=>sort(d.slice(i*13,i*13+13))),ph:'bid',turn:nx(s.dealer),bids:[null,null,null,null],hi:null,trump:s.m=='t41'?0:null,trick:[],won:[0,0,0,0],seen:[],res:null,over:null,n:s.n+1});return s}
const legalBids=s=>s.m=='t41'?range(12).map(i=>i+2):range(7).map(i=>i+7).filter(n=>!s.hi||n>s.hi.n);
const legal=(s,p)=>{const h=s.hands[p];if(!s.trick.length)return h;const l=S(s.trick[0][1]),f=h.filter(c=>S(c)==l);return f.length?f:h};
const beats=(a,b,t)=>S(a)==S(b)?V(a)>V(b):S(a)==t; // a نزلت بعد b
const best=s=>s.trick.reduce((w,x)=>w&&!beats(x[1],w[1],s.trump)?w:x,null);
// حركة لاعب: {bid:n} (0 = باس)، {trump:s}، {card:c}. بترجع false إذا ممنوعة
function act(s,p,a){
  if(p!=s.turn)return false;
  if(s.ph=='bid'){const n=a.bid;if(!Number.isInteger(n)||n&&!legalBids(s).includes(n)||!n&&s.m=='t41')return false;s.bids[p]=n;
    if(s.m=='t41'){s.turn=nx(p);if(s.bids.every(b=>b!=null)){if(s.bids.reduce((x,y)=>x+y)<11){s.ph='redeal';return true}s.ph='play'}return true}
    if(n)s.hi={p,n};
    if(n==13||s.hi&&s.bids.every((b,i)=>i==s.hi.p||b===0)){s.ph='trump';s.turn=s.hi.p;return true}
    if(s.bids.every(b=>b===0)){s.ph='redeal';return true}
    do s.turn=nx(s.turn);while(s.bids[s.turn]===0);return true}
  if(s.ph=='trump'){if(![0,1,2,3].includes(a.trump))return false;s.trump=a.trump;s.ph='play';return true}
  if(s.ph=='play'){if(!legal(s,p).includes(a.card))return false;s.hands[p]=s.hands[p].filter(c=>c!=a.card);s.trick.push([p,a.card]);s.seen.push(a.card);if(s.trick.length==4)s.ph='trick';else s.turn=nx(p);return true}
  return false}
// اللمّة خلصت: مين أخدها؟
function collect(s){if(s.ph!='trick')return;const w=best(s)[0];s.won[w]++;s.log.push({t:s.trick,w});s.trick=[];s.turn=w;s.ph='play';if(!s.hands[0].length&&s.hands.every(h=>!h.length))score(s)}
// طرنيب: جابها الفريق بياخد لمّاته، ما جابها بيخسر طلبه والخصم بياخد لمّاته. 13 لمّة كبّوت
const calc=(b,q,t)=>{const r=[0,0];if(t>=q)r[b]=q==13?26:t==13?16:t;else{r[b]=-q;r[1-b]=13-t}return r};
function score(s){s.ph='hand';
  if(s.m=='tr'){const b=s.hi.p%2,t=s.won[b]+s.won[b+2];s.res=calc(b,s.hi.n,t);s.sc=s.sc.map((x,i)=>x+s.res[i]);const m=Math.max(...s.sc);if(m>=s.target&&s.sc[0]!=s.sc[1])s.over=s.sc.indexOf(m)}
  else{s.res=s.bids.map((q,i)=>(s.won[i]>=q?1:-1)*q*(q>6?2:1));s.sc=s.sc.map((x,i)=>x+s.res[i]);const w=range(4).filter(i=>s.sc[i]>=s.target&&s.sc[(i+2)%4]>0).sort((a,b)=>s.sc[b]-s.sc[a]);if(w.length)s.over=w[0]%2}
  if(s.over!=null)s.ph='over'}
const next=s=>{s.dealer=nx(s.dealer);return deal(s)};

// ===== اللاعب الآلي: بيشوف ورقه واللي نزل بس =====
const est=(h,t)=>{let v=0;for(const k of range(4)){const r=h.filter(c=>S(c)==k).map(V),n=r.length,has=x=>r.includes(x);
  if(k==t){v+=(has(12)?1:0)+(has(11)?.95:0)+(has(10)&&n>2?.75:0)+(has(9)&&n>3?.45:0)+Math.max(0,n-4)*.9}
  else{v+=(has(12)?.95:0)+(has(11)&&n>1?(has(12)?.85:.6):0)+(has(10)&&n>2?.3:0);const tr=h.filter(c=>S(c)==t).length;if(tr>2)v+=n==0?1.1:n==1?.55:0}}return v};
const bestSuit=h=>range(4).map(k=>[est(h,k)+h.filter(c=>S(c)==k).length*.12,k]).sort((a,b)=>b[0]-a[0])[0];
function ai(s,p){const h=s.hands[p];
  if(s.ph=='bid'){if(s.m=='t41')return{bid:Math.max(2,Math.min(13,Math.round(est(h,0)+.25)))};
    const k=bestSuit(h)[1],mate=s.hi&&s.hi.p==(p+2)%4,cap=Math.floor(est(h,k)+3.5-(mate?.9:0)),lo=s.hi?s.hi.n+1:7;return{bid:cap>=lo&&lo<14?Math.min(13,lo==7&&cap>8?cap-1:lo):0}}
  if(s.ph=='trump')return{trump:bestSuit(h)[1]};
  const L=legal(s,p),t=s.trump,low=a=>a.slice().sort((x,y)=>(S(x)==t)-(S(y)==t)||V(x)-V(y))[0];
  if(L.length==1)return{card:L[0]};
  const known=new Set([...s.seen,...h]),boss=c=>!range(13).some(v=>v>V(c)&&!known.has(S(c)*13+v)),left=13-[...known].filter(c=>S(c)==t).length; // طرنيبات عند غيري
  const need=s.m=='t41'&&s.won[p]<s.bids[p];
  if(!s.trick.length){const mineBid=s.m=='tr'&&s.hi.p%2==p%2,T=h.filter(c=>S(c)==t),B=h.filter(c=>S(c)!=t&&boss(c));
    if(left&&T.length&&(mineBid||T.length>4)&&T.some(boss))return{card:T.filter(boss).sort((a,b)=>V(b)-V(a))[0]};
    if(B.length)return{card:B.sort((a,b)=>h.filter(c=>S(c)==S(a)).length-h.filter(c=>S(c)==S(b)).length)[0]};
    if(left&&mineBid&&s.hi.p==p&&T.length>3)return{card:low(T)};
    const O=h.filter(c=>S(c)!=t);if(!O.length)return{card:T.some(boss)?T.filter(boss)[0]:low(T)};
    const g=range(4).map(k=>O.filter(c=>S(c)==k)).filter(a=>a.length).sort((a,b)=>T.length>1?a.length-b.length:b.length-a.length)[0];return{card:low(g)}}
  const w=best(s),win=L.filter(c=>beats(c,w[1],t)).sort((a,b)=>(S(a)==t)-(S(b)==t)||V(a)-V(b)),lastP=s.trick.length==3,lead=S(s.trick[0][1]);
  if(!win.length)return{card:low(L)};
  const safe=w[0]==(p+2)%4&&(lastP||S(w[1])==t&&boss(w[1])||S(w[1])!=t&&boss(w[1]))&&!need;
  if(safe)return{card:low(L)};
  if(lastP)return{card:win[0]};
  if(S(win[0])==t&&lead!=t){if(w[0]==(p+2)%4&&!need&&V(w[1])>8)return{card:low(L)};return{card:win[0]}}
  const top=win[win.length-1];
  if(boss(top))return{card:top};
  if(s.trick.length==2&&(w[0]!=(p+2)%4||V(top)-V(w[1])>2))return{card:top};
  return{card:low(L)}}
// شو بيشوف اللاعب p: ورقه بس، وعدد ورق غيره. -1 = متفرّج
const view=(s,p)=>({m:s.m,target:s.target,sc:s.sc,ph:s.ph,turn:s.turn,dealer:s.dealer,bids:s.bids,hi:s.hi,trump:s.trump,trick:s.trick,won:s.won,res:s.res,over:s.over,n:s.n,log:['play','trick'].includes(s.ph)?s.log.slice(-1):s.log.length?s.log:s.old||[],cnt:s.hands.map(h=>h.length),hand:p>=0?s.hands[p]:[]});
const wins=s=>[s.over,s.over+2];
return{S,V,wins,start,deal,next,act,collect,legal,legalBids,ai,view,calc,best,est}})();
if(typeof module!='undefined')module.exports=Trn;
