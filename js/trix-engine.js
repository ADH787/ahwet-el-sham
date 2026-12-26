// ---------- محرّك التركس: القوانين واللاعب الآلي، بلا رسم ----------
// الورق متل محرّك الطرنيب. m: 'tx' كل عقد لحاله (20 دور)، 'cx' كومبلكس: الأربعة سوا وبعدها تركس (8 أدوار)
// كل واحد لحاله. صاحب أول مملكة هو اللي معه سبعة الكبة، وبعدها اللي ع يمينه
const Trx=(()=>{
const S=c=>c/13|0,V=c=>c%13,nx=p=>(p+1)%4,range=n=>[...Array(n).keys()],sum=a=>a.reduce((x,y)=>x+y,0);
const KH=11,PTS=[200,150,100,50],CONS={tx:['king','dia','girl','slap','trix'],cx:['cx','trix']};
const mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const sort=h=>h.slice().sort((a,b)=>S(a)-S(b)||V(b)-V(a));
const has=(s,k)=>s.con==k||s.con=='cx';
const pen=(s,c)=>(has(s,'king')&&c==KH?75:0)+(has(s,'dia')&&S(c)==2?10:0)+(has(s,'girl')&&V(c)==10?25:0);
const start=m=>deal({m,sc:[0,0,0,0],left:range(4).map(()=>CONS[m].slice()),own:null,n:0,tot:CONS[m].length*4,old:[]});
function deal(s){const d=mix(range(52)),hands=range(4).map(i=>sort(d.slice(i*13,i*13+13)));if(s.log?.length)s.old=s.log;if(s.own==null)s.own=hands.findIndex(h=>h.includes(5));else if(!s.left[s.own].length)s.own=nx(s.own);
  return Object.assign(s,{hands,ph:'pick',turn:s.own,con:null,trick:[],won:[0,0,0,0],run:[0,0,0,0],seen:[],brd:[null,null,null,null],fin:[],pas:[],res:null,over:null,log:[],n:s.n+1})}
const legal=(s,p)=>{const h=s.hands[p];
  if(s.con=='trix')return h.filter(c=>{const b=s.brd[S(c)],v=V(c);return b?v==b[0]-1||v==b[1]+1:v==9});
  if(s.trick.length){const l=S(s.trick[0][1]),f=h.filter(c=>S(c)==l);return f.length?f:h}
  if(has(s,'king')){const f=h.filter(c=>S(c));return f.length?f:h} // ممنوع تبدا بالكبة
  return h};
const best=s=>s.trick.reduce((w,x)=>w&&!(S(x[1])==S(w[1])&&V(x[1])>V(w[1]))?w:x,null);
function act(s,p,a){if(p!=s.turn)return false;
  if(s.ph=='pick'){if(!s.left[p].includes(a.con))return false;s.con=a.con;s.left[p]=s.left[p].filter(k=>k!=a.con);s.ph='play';if(s.con=='trix')turnOn(s,p);return true}
  if(s.ph!='play'||!legal(s,p).includes(a.card))return false;
  s.hands[p]=s.hands[p].filter(c=>c!=a.card);s.seen.push(a.card);
  if(s.con!='trix'){s.trick.push([p,a.card]);if(s.trick.length==4)s.ph='trick';else s.turn=nx(p);return true}
  const k=S(a.card),v=V(a.card),b=s.brd[k];s.brd[k]=b?[Math.min(b[0],v),Math.max(b[1],v)]:[v,v];s.lc=a.card;
  if(!s.hands[p].length)s.fin.push(p);
  if(s.fin.length==3){s.fin.push(range(4).find(i=>!s.fin.includes(i)));s.fin.forEach((q,i)=>s.run[q]=PTS[i]);score(s);return true}
  turnOn(s,nx(p));return true}
// اللي ما معه ورقة بتركب بيقول باس لحاله
function turnOn(s,p){s.pas=[];for(let i=0;i<4;i++,p=nx(p)){if(s.fin.includes(p))continue;if(legal(s,p).length){s.turn=p;return}s.pas.push(p)}}
function collect(s){if(s.ph!='trick')return;const w=best(s)[0];s.won[w]++;s.run[w]-=sum(s.trick.map(x=>pen(s,x[1])))+(has(s,'slap')?15:0);s.log.push({t:s.trick,w});s.trick=[];s.turn=w;s.ph='play';
  if(!s.hands[w].length||s.con=='king'&&s.seen.includes(KH)||s.con=='dia'&&s.seen.filter(c=>S(c)==2).length==13||s.con=='girl'&&s.seen.filter(c=>V(c)==10).length==4)score(s)}
function score(s){s.res=s.run.slice();s.sc=s.sc.map((x,i)=>x+s.res[i]);s.ph=s.left.every(l=>!l.length)?'over':'hand';if(s.ph=='over')s.over=wins(s)[0]}
const wins=s=>{const m=Math.max(...s.sc);return range(4).filter(i=>s.sc[i]==m)};

// ===== اللاعب الآلي: بيشوف ورقه واللي نزل بس =====
function ai(s,p){const h=s.hands[p];
  // العقد: منجرّب كل واحد ع توزيعات خيالية لورق الباقيين
  if(s.ph=='pick'){const o=s.left[p];if(o.length==1)return{con:o[0]};const rest=range(52).filter(c=>!h.includes(c)),AV={king:-19,dia:-32,girl:-25,slap:-49,trix:125,cx:-125};
    let b=null,bs=-1e9;for(const con of o){let v=0;for(let k=0;k<10;k++){const d=mix(rest);let j=0;const g={...s,sc:[0,0,0,0],left:[[1],[1],[1],[1]],hands:range(4).map(i=>i==p?h.slice():d.slice(13*j,13*++j)),trick:[],won:[0,0,0,0],run:[0,0,0,0],seen:[],brd:[null,null,null,null],fin:[],log:[],con,ph:'play'};if(con=='trix')turnOn(g,p);while(g.ph!='hand'){if(g.ph=='trick')collect(g);else act(g,g.turn,ai(g,g.turn))}v+=g.res[p]}v=v/10-AV[con];if(v>bs){bs=v;b=con}}return{con:b}}
  const L=legal(s,p);if(L.length==1)return{card:L[0]};
  const top=f=>({card:L.map(c=>[f(c),c]).sort((a,b)=>b[0]-a[0])[0][1]});
  if(s.con=='trix')return top(c=>{const k=S(c),v=V(c),o=x=>h.includes(k*13+x),w=(from,to)=>{let m=0;for(let x=from;x<=to;x++)m+=o(x)?2.2:-1;return m};return(v<=9?w(0,v-1)+(o(v-1)?3:0):0)+(v>=9?w(v+1,12)+(o(v+1)?3:0):0)+(v==0||v==12?4:0)});
  const known=new Set([...s.seen,...h]),un=(k,f)=>range(13).filter(v=>f(v)&&!known.has(k*13+v)),slap=has(s,'slap')?15:0;
  if(!s.trick.length)return top(c=>{const k=S(c),v=V(c),hi=un(k,x=>x>v).length,lo=un(k,x=>x<v).length,win=hi+lo?lo/(hi+lo):1,risk=sum(un(k,()=>true).map(x=>pen(s,k*13+x)));return-win*(slap+risk*.6+8)-(hi?0:6)-pen(s,c)*(hi?-.3:1)+(win<.4?v*.3:0)});
  const w=best(s),lead=S(w[1]),on=sum(s.trick.map(x=>pen(s,x[1]))),last=s.trick.length==3;
  if(S(L[0])!=lead)return top(c=>{const k=S(c),v=V(c),lo=un(k,x=>x<v).length;return pen(s,c)*2+v+(lo?v*.5:-6)-h.filter(x=>S(x)==k).length+(has(s,'girl')&&v>10&&un(k,x=>x==10).length?8:0)+(has(s,'king')&&k==0&&v==12&&un(0,x=>x==11).length?20:0)});
  const lose=L.filter(c=>V(c)<V(w[1]));
  if(last&&!on&&!slap)return top(c=>V(c)-pen(s,c)*(V(c)>V(w[1])?9:-9));
  if(lose.length)return top(c=>lose.includes(c)?100+pen(s,c)*3+V(c):0);
  return top(c=>last?V(c)-pen(s,c)*9:-V(c)-pen(s,c)*9)}
const view=(s,p)=>{const done=['hand','over','pick'].includes(s.ph);return{m:s.m,sc:s.sc,ph:s.ph,turn:s.turn,own:s.own,con:s.con,left:s.left,trick:s.trick,won:s.won,run:s.run,brd:s.brd,lc:s.lc,fin:s.fin,pas:s.pas,res:s.res,over:s.over,n:s.n,tot:s.tot,log:done?(s.log.length||s.ph!='pick'?s.log:s.old):s.log.slice(-1),cnt:s.hands.map(h=>h.length),hand:p>=0?s.hands[p]:[]}};
return{S,V,start,deal,next:deal,act,collect,legal,ai,view,best,wins,CONS}})();
if(typeof module!='undefined')module.exports=Trx;
