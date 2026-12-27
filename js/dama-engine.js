// ---------- ضامة: 8×8، 16 حجر لكل واحد، والمشي دغري مو بالورب ----------
// b: 64 حرف. 0 فاضي، 1/2 حجر لاعب 0/1، 3/4 ضامة. لاعب 0 تحت وبيطلع لفوق.
// الأكل إجباري، ولازم تاكل أكتر عدد. اللي بينأكل بينشال دغري، وما فيك ترجع لورا بنفس الأكلة.
const Dama=(()=>{
const D=[[-1,0],[0,-1],[0,1],[1,0]],own=(c,p)=>c>0&&(c-1)%2==p,foe=(c,p)=>c>0&&(c-1)%2!=p,inn=(r,c)=>r>=0&&r<8&&c>=0&&c<8;
const back=(p,d)=>d==(p?0:3);                     // الحجر ما بيرجع لورا
const start_=()=>[...Array(64)].map((_,i)=>i>=8&&i<24?2:i>=40&&i<56?1:0);
// أكلات حجر وحدة: [لوين، مين انأكل، الاتجاه]
const jumps=(b,i,ld)=>{const v=b[i],p=(v-1)%2,k=v>2,o=[],r=i>>3,c=i&7;for(let d=0;d<4;d++){if(ld!=null&&d==3-ld||!k&&back(p,d))continue;const [y,x]=D[d];let R=r+y,C=c+x;if(k)while(inn(R,C)&&!b[R*8+C]){R+=y;C+=x}
  if(!inn(R,C)||!foe(b[R*8+C],p))continue;const h=R*8+C;R+=y;C+=x;while(inn(R,C)&&!b[R*8+C]){o.push([R*8+C,h,d]);if(!k)break;R+=y;C+=x}}return o};
// أطول أكلة من هون
const deep=(b,i,ld)=>{let m=0;const v=b[i];for(const [t,h,d] of jumps(b,i,ld)){const w=b[h];b[i]=0;b[h]=0;b[t]=v;m=Math.max(m,1+deep(b,t,d));b[t]=0;b[h]=w;b[i]=v}return m};
// كل الخطوات المسموحة هلق: [من، لوين، المأكول أو -1، الاتجاه]
const steps=(b,p,at=null,ld=null)=>{let best=0,o=[];b=b.slice();for(let i=0;i<64;i++){if(!own(b[i],p)||at!=null&&i!=at)continue;const v=b[i];for(const [t,h,d] of jumps(b,i,at!=null?ld:null)){const w=b[h];b[i]=0;b[h]=0;b[t]=v;const n=1+deep(b,t,d);b[t]=0;b[h]=w;b[i]=v;if(n>best){best=n;o=[]}if(n==best)o.push([i,t,h,d])}}
  if(best||at!=null)return o;for(let i=0;i<64;i++){if(!own(b[i],p))continue;const k=b[i]>2;for(let d=0;d<4;d++){if(!k&&back(p,d))continue;let R=(i>>3)+D[d][0],C=(i&7)+D[d][1];while(inn(R,C)&&!b[R*8+C]){o.push([i,R*8+C,-1,d]);if(!k)break;R+=D[d][0];C+=D[d][1]}}}return o};
// بيعمل خطوة، وبيرجّع إذا لسا في أكل
const put=(b,m)=>{const n=b.slice(),v=n[m[0]];n[m[0]]=0;if(m[2]>=0)n[m[2]]=0;n[m[1]]=v;return n};
const crown=(b,t)=>{const v=b[t];if(v==1&&t<8||v==2&&t>55)b[t]=v+2};
// دور كامل (الأكلة كلها سوا)، للتفكير
const turns=(b,p,at=null,ld=null)=>{const o=[],go=(b,m,f)=>{const n=put(b,m);f=f||m;if(m[2]>=0){const l=jumps(n,m[1],m[3]);if(l.length){for(const x of steps(n,p,m[1],m[3]))go(n,x,f);return}}crown(n,m[1]);if(o.length<80)o.push([n,f])};for(const m of steps(b,p,at,ld))go(b,m);return o};
const val=(b,p)=>{let s=0;for(let i=0;i<64;i++){const v=b[i];if(!v)continue;const q=(v-1)%2,r=i>>3,a=q?r:7-r,x=v>2?430:100+a*4+(a>4?(a-4)*9:0)+((i&7)==0||(i&7)==7?3:0);s+=q==p?x:-x}return s};
let left=0;const ab=(b,p,d,a,z)=>{left--;const T=turns(b,p);if(!T.length)return -9e4-d;if(d<=0&&steps(b,p)[0][2]<0||d<-6||left<0)return val(b,p);if(T.length>1)T.sort((x,y)=>val(y[0],p)-val(x[0],p));for(const [n] of T){const v=-ab(n,1-p,d-1,-z,-a);if(v>a)a=v;if(a>=z)break}return a};
const think=(s,p)=>{const T=turns(s.b,p,s.at,s.ld);for(let i=T.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[T[i],T[j]]=[T[j],T[i]]}if(T.length==1)return T[0][1];let best=T[0][1];const D_=s.m<3?1:5;left=26000;
  for(let d=0;d<D_;d++){let a=-1e9,m=null;const o=[];for(const [n,f] of T){const v=s.m<3?-ab(n,1-p,d,-1e9,1e9)+Math.random()*70:-ab(n,1-p,d,-1e9,-a);o.push([v,n,f]);if(v>a){a=v;m=f}}if(left<0)break;best=m;const w=new Map(o.map(x=>[x[1],x[0]]));T.sort((x,y)=>w.get(y[0])-w.get(x[0]))}return best};
const cnt=(b,p)=>b.filter(v=>own(v,p)).length;
return{steps,turns,start_,
 start:(n,o={})=>({n:2,b:start_(),turn:Math.random()<.5?0:1,ph:'play',at:null,ld:null,q:0,k:0,m:o.m||4,w:-1,last:null,hist:{}}),
 act(s,p,v){if(s.ph!='play'||p!=s.turn)return false;const x=String(v).split(',').map(Number),m=steps(s.b,p,s.at,s.ld).find(m=>m[0]==x[0]&&m[1]==x[1]);if(!m)return false;const man=s.b[m[0]]<3;s.b=put(s.b,m);s.k++;s.last={f:m[0],t:m[1],h:m[2],p};
  if(m[2]>=0&&jumps(s.b,m[1],m[3]).length){s.at=m[1];s.ld=m[3];s.q=0;return true}
  const was=s.b[m[1]];crown(s.b,m[1]);s.last.c=was!=s.b[m[1]]?1:0;s.at=s.ld=null;s.q=m[2]>=0||man?0:s.q+1;s.turn=1-p;
  if(m[2]>=0||man)s.hist={};const key=s.b.join('')+s.turn;s.hist[key]=(s.hist[key]||0)+1;
  const a=cnt(s.b,0),z=cnt(s.b,1);if(!steps(s.b,s.turn).length){s.ph='over';s.w=p}else if(a==1&&z==1&&s.b.filter(Boolean).every(v=>v>2)||s.q>=50||s.hist[key]>2){s.ph='over';s.w=-1}return true},
 ai:(s,p)=>think(s,p).slice(0,2).join(','),wait:()=>null,adv(){},wins:s=>s.w<0?[]:[s.w],
 view:s=>({n:2,b:s.b.join(''),turn:s.turn,ph:s.ph,at:s.at,ld:s.ld,k:s.k,w:s.w,last:s.last})}})();
if(typeof module!='undefined')module.exports=Dama;
