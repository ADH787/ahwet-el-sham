// ---------- محرّكات باصرة وكونكان وبرجيس وحرب المحافظات: قوانين ولاعب آلي، بلا رسم ----------
// كلهن نفس الأزرار: start(n) · act(s,p,'حركة') · ai(s,p) · wait(s) بيرجع كم ملّي قبل ما يصير شي لحاله · adv(s) · view(s,p) · wins(s)
const XE=(()=>{
const S=c=>c/13|0,V=c=>c%13,range=n=>[...Array(n).keys()],sum=a=>a.reduce((x,y)=>x+y,0),rnd=n=>Math.random()*n|0;
const mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const sort=h=>h.slice().sort((a,b)=>S(a)-S(b)||V(b)-V(a));

// ===== باصرة (القوانين عن pagat). تنين، أو أربعة كل تنين متقابلين شركا =====
const Bas=(()=>{
const J=9,KOMI=31,num=c=>V(c)==12?1:V(c)<9?V(c)+2:0,tm=(s,p)=>p%2;   // KOMI: سبعة الديناري
// شو بتاكل هالورقة: كل اللي متلها، وأكتر مجموعات بيطلع مجموعها قدّها
const takes=(floor,c)=>{if(!floor.length)return[];if(V(c)==J||c==KOMI)return floor.slice();
  const same=floor.filter(x=>V(x)==V(c)),n=num(c);if(!n)return same;const o=floor.filter(x=>num(x)&&num(x)<n),sets=[];
  const go=(i,m,t)=>{if(t==n){sets.push(m);return}for(let j=i;j<o.length;j++)if(t+num(o[j])<=n)go(j+1,m|1<<j,t+num(o[j]))};go(0,0,0);
  let best=0,bn=0;const bits=m=>{let k=0;for(;m;m&=m-1)k++;return k},memo=new Set();
  const pack=(m,i)=>{if(bits(m)>bn){bn=bits(m);best=m}for(let j=i;j<sets.length;j++)if(!(m&sets[j])){const k=(m|sets[j])*4096+j;if(!memo.has(k)){memo.add(k);pack(m|sets[j],j+1)}}};pack(0,0);
  return[...same,...o.filter((_,j)=>best>>j&1)]};
const isB=(floor,c,got)=>got.length==floor.length&&got.length>0&&V(c)!=J&&(c!=KOMI||floor.every(num)&&sum(floor.map(num))<=10);
const give=s=>{for(let p=0;p<s.n;p++)s.hands[p]=sort(s.deck.splice(0,4))};
const deal=s=>{s.deck=mix(range(52));s.hands=range(s.n).map(()=>[]);give(s);let f=[];while(f.length<4){const c=s.deck.shift();if(V(c)==J||c==KOMI)s.deck.splice(5+rnd(s.deck.length-5),0,c);else f.push(c)}
  return Object.assign(s,{floor:f,cnt:[0,0],pts:[0,0],bs:[0,0],lt:null,last:null,ph:'play',turn:s.own,res:null,over:null,k:s.k+1,rd:s.rd+1,seen:[]})};
const start=(n=2,o={})=>deal({n:n==2?2:4,k:0,rd:0,own:rnd(n==2?2:4),sc:[0,0],carry:0,tgt:o.tgt||101});
const act=(s,p,a)=>{const c=+String(a).slice(2);if(s.ph!='play'||p!=s.turn||a[0]!='c'||!s.hands[p].includes(c))return false;
  s.hands[p]=s.hands[p].filter(x=>x!=c);s.seen.push(c);const got=takes(s.floor,c),b=isB(s.floor,c,got),t=tm(s,p);
  if(got.length){s.floor=s.floor.filter(x=>!got.includes(x));for(const x of [c,...got]){s.cnt[t]++;s.pts[t]+=(V(x)==J||V(x)==12?1:0)+(x==39?2:0)+(x==34?3:0)}if(b)s.bs[t]++;s.lt=t}else s.floor.push(c);
  s.last={p,c,got,b,k:++s.k};s.turn=(p+1)%s.n;
  if(s.hands.every(h=>!h.length)){if(s.deck.length)s.ph='deal';else fin(s)}return true};
const fin=s=>{if(s.floor.length&&s.lt!=null){for(const x of s.floor){s.cnt[s.lt]++;s.pts[s.lt]+=(V(x)==J||V(x)==12?1:0)+(x==39?2:0)+(x==34?3:0)}s.floor=[]}
  const m=s.cnt[0]==s.cnt[1]?-1:s.cnt[0]>s.cnt[1]?0:1;s.res=[0,1].map(t=>({cnt:s.cnt[t],pts:s.pts[t],bs:s.bs[t],maj:m==t?30+s.carry:0}));s.carry=m<0?s.carry+30:0;
  s.res.forEach((r,t)=>{r.t=r.pts+r.bs*10+r.maj;s.sc[t]+=r.t});s.ph=Math.max(...s.sc)>=s.tgt&&s.sc[0]!=s.sc[1]?'over':'hand';if(s.ph=='over')s.over=s.sc[0]>s.sc[1]?0:1};
const wait=s=>s.ph=='deal'?900:s.ph=='hand'?7000:null;
const adv=s=>{if(s.ph=='deal'){give(s);s.ph='play';s.k++}else if(s.ph=='hand'){s.own=(s.own+1)%s.n;deal(s)}};
const worth=x=>1+(V(x)==J||V(x)==12?1:0)+(x==39?2:0)+(x==34?3:0);
const ai=(s,p)=>{let b=null,bs=-1e9;for(const c of s.hands[p]){const g=takes(s.floor,c),f=g.length?s.floor.filter(x=>!g.includes(x)):[...s.floor,c],known=new Set([...s.seen,...s.floor,...s.hands[p]]);
    let v=g.length?sum(g.map(worth))+worth(c)+(isB(s.floor,c,g)?12:0):-worth(c)*.6;
    // قديش محتمل الخصم يباصر بعدي؟
    if(f.length){let r=0;for(const d of range(52))if(!known.has(d)){const t=takes(f,d);if(isB(f,d,t))r+=12;else if(t.length)r+=sum(t.map(worth))*.35}v-=r/Math.max(8,52-known.size)*3}
    if((V(c)==J||c==KOMI)&&g.length<3)v-=5;if(v>bs){bs=v;b=c}}return 'c:'+b};
const view=(s,p)=>({n:s.n,k:s.k,rd:s.rd,ph:s.ph,turn:s.turn,floor:s.floor,last:s.last,cnt:s.cnt,bs:s.bs,sc:s.sc,res:s.res,over:s.over,tgt:s.tgt,left:s.deck.length,hn:s.hands.map(h=>h.length),hand:p>=0?s.hands[p]:[]});
return{start,act,ai,wait,adv,view,takes,isB,num,wins:s=>s.over==null?[]:range(s.n).filter(p=>p%2==s.over)}})();

// ===== كونكان 51: ورقتين شدّة وجوكرين، 14 ورقة (القوانين متل «هاند» بجواكر) =====
const Kon=(()=>{
const JK=104,isJ=c=>c>=JK,F=c=>isJ(c)?-1:c%52,pv=v=>v==12?11:v>7?10:v+2,val=c=>isJ(c)?15:pv(V(F(c)));
const pos=f=>V(f)==12?14:V(f)+2,fAt=(k,x)=>k*13+(x==1||x==14?12:x-2);
// مجموعة من ورق مختار: بترجع null إذا ما بتزبط
const meld=ids=>{const n=ids.length,j=ids.filter(isJ),a=ids.filter(c=>!isJ(c));if(n<3||j.length>1||a.length<2)return null;
  const v=V(F(a[0])),k=S(F(a[0]));
  if(a.every(c=>V(F(c))==v)){const su=a.map(c=>S(F(c)));if(n>4||new Set(su).size!=su.length)return null;const miss=range(4).filter(x=>!su.includes(x));const f=ids.map(c=>isJ(c)?miss[0]*13+v:F(c));return{t:'set',c:ids.slice(),f,pts:n*pv(v)}}
  if(!a.every(c=>S(F(c))==k))return null;
  for(const hi of [1,0]){const P=new Map(a.map(c=>[V(F(c))==12?(hi?14:1):pos(F(c)),c]));if(P.size!=a.length)continue;const xs=[...P.keys()].sort((x,y)=>x-y);let lo=xs[0],up=xs[xs.length-1];const gap=up-lo+1-a.length;if(gap>j.length)continue;if(j.length&&!gap){if(up<14)up++;else if(lo>1)lo--;else continue}
    const c=[],f=[];for(let x=lo;x<=up;x++){c.push(P.has(x)?P.get(x):j[0]);f.push(fAt(k,x))}return{t:'run',c,f,lo,k,pts:sum(f.map(y=>pv(V(y))))}}
  return null};
// كل المجموعات الممكنة من ورقة إيد
const cand=h=>{const out=[],by={},js=[];h.forEach((c,i)=>isJ(c)?js.push(i):(by[F(c)]=by[F(c)]||[]).push(i));
  const comb=(fs,m,ids,jk)=>{if(!fs.length){out.push(ids);return}const f=fs[0];if(f<0){comb(fs.slice(1),m,[...ids,jk],jk);return}for(const i of by[f])comb(fs.slice(1),m,[...ids,i],jk)};
  const add=fs=>{const mis=fs.filter(f=>!by[f]).length;if(!mis)comb(fs,0,[],-1);else if(mis==1&&js.length)for(const j of js)comb(fs.map(f=>by[f]?f:-1),0,[],j)};
  for(let v=0;v<13;v++)for(let m=1;m<16;m++){const su=range(4).filter(k=>m>>k&1);if(su.length>2)add(su.map(k=>k*13+v))}
  for(let k=0;k<4;k++)for(let lo=1;lo<=12;lo++)for(let n=3;n<=5&&lo+n-1<=14;n++)add(range(n).map(i=>fAt(k,lo+i)));
  return out.map(ix=>{const c=ix.map(i=>h[i]),M=meld(c);return M&&{m:ix.reduce((a,i)=>a|1<<i,0),pts:M.pts,n:c.length,c}}).filter(Boolean)};
// أحسن تقسيمة. all: منعدّ الورق مو النقاط
const pack=(h,all)=>{const C=cand(h);if(!C.length)return{pts:0,n:0,g:[]};const low=range(h.length).map(()=>[]);for(const x of C)low[Math.log2(x.m&-x.m)|0].push(x);const memo=new Map(),full=(1<<h.length)-1,sc=r=>all?r.n*100+r.pts:r.pts;
  const go=u=>{if(u==full)return{pts:0,n:0,g:[]};let r=memo.get(u);if(r)return r;const i=Math.log2(~u&-~u)|0;r=go(u|1<<i);for(const x of low[i])if(!(x.m&u)){const q=go(u|x.m),z={pts:q.pts+x.pts,n:q.n+x.n,g:null,q,x};if(sc(z)>sc(r))r=z}memo.set(u,r);return r};
  let r=go(0);const g=[];while(r.x){g.push(r.x.c);r=r.q}const t=go(0);return{pts:t.pts,n:t.n,g}};
// لازم تضل ورقة وحدة ع القليلة لترميها
const best=(h,all)=>{const r=pack(h,all);if(r.n<h.length)return r;let b={pts:0,n:0,g:[]};for(let i=0;i<h.length;i++){const q=pack(h.filter((_,j)=>j!=i),all);if((all?q.n*100+q.pts:q.pts)>(all?b.n*100+b.pts:b.pts))b=q}return b};
// تركيب ورقة ع مجموعة نازلة، أو تبديل الجوكر
const fit=(c,M)=>{const jx=M.c.findIndex(isJ),f=F(c);
  if(!isJ(c)&&jx>=0&&M.f[jx]==f&&(M.t=='run'||M.c.length==4))return'swap';
  if(isJ(c)&&jx>=0)return null;
  if(M.t=='set'){if(M.c.length>3)return null;if(isJ(c))return'add';const v=V(M.f[0]);if(V(f)!=v||M.c.some(x=>F(x)==f))return null;return'add'}
  const up=M.lo+M.c.length-1;if(isJ(c))return up<14?'hi':M.lo>1?'lo':null;if(S(f)!=M.k)return null;if(up<14&&fAt(M.k,up+1)==f)return'hi';if(M.lo>1&&fAt(M.k,M.lo-1)==f)return'lo';return null};
const put=(c,M,w)=>{if(w=='swap'){const i=M.c.findIndex(isJ),j=M.c[i];M.c[i]=c;return j}
  if(w=='add'){const N=meld([...M.c,c]);Object.assign(M,N)}else if(w=='hi'){M.c.push(c);M.f.push(fAt(M.k,M.lo+M.c.length-1))}else{M.lo--;M.c.unshift(c);M.f.unshift(fAt(M.k,M.lo))}return null};
const deal=s=>{const d=mix(range(106)),own=s.own;s.hands=range(s.n).map(i=>d.splice(0,i==own?15:14));return Object.assign(s,{stock:d,pile:[],melds:[],down:range(s.n).map(()=>false),turn:own,ph:'play',took:null,rs:0,res:null,over:null,last:null,k:s.k+1,rd:s.rd+1})};
const start=(n=4,o={})=>deal({n,k:0,rd:0,tot:o.tot||5,own:rnd(n),sc:range(n).map(()=>0)});
const top=s=>s.pile[s.pile.length-1];
const canTake=(s,p)=>{const c=top(s);if(c==null)return false;const h=[...s.hands[p],c];if(!s.down[p])return best(h).pts>=51;if(s.melds.some(M=>fit(c,M)))return true;return pack(h,true).n>pack(s.hands[p],true).n&&best(h,true).n>0};
const lay=(s,p,gs)=>{const M=gs.map(meld);if(M.some(m=>!m))return false;const ids=gs.flat(),h=s.hands[p];if(new Set(ids).size!=ids.length||!ids.every(c=>h.includes(c))||ids.length>=h.length)return false;if(!s.down[p]&&sum(M.map(m=>m.pts))<51)return false;
  if(!s.down[p]){s.down[p]=true;s.opn=true}s.hands[p]=h.filter(c=>!ids.includes(c));M.forEach(m=>{m.p=p;m.k=s.k+1;s.melds.push(m)});s.took=null;s.last={p,a:'lay',n:ids.length};return true};
const act=(s,p,a)=>{if(p!=s.turn)return false;a=String(a);const x=a.slice(2),h=s.hands[p];
  if(s.ph=='draw'){if(a=='d:s'){if(!s.stock.length){if(++s.rs>1||s.pile.length<2){s.k++;fin(s,-1);return true}const t=s.pile.pop();s.stock=mix(s.pile);s.pile=[t]}const c=s.stock.pop();s.hands[p]=[...h,c];s.got=c;s.took=null}
    else if(a=='d:p'){if(!canTake(s,p))return false;const c=s.pile.pop();s.hands[p]=[...h,c];s.got=c;s.took=c}else return false;
    s.last={p,a:a=='d:s'?'stock':'pile'};s.ph='play';s.opn=false;s.adds=0;s.k++;return true}
  if(s.ph!='play')return false;
  if(a=='o'){const b=best(h,s.down[p]);if(!b.g.length||!lay(s,p,b.g))return false;s.k++;return true}
  if(a[0]=='l'){if(!lay(s,p,x.split('/').map(g=>g.split('.').map(Number))))return false;s.k++;return true}
  if(a[0]=='a'){const [c,i]=x.split('.').map(Number),M=s.melds[i];if(!s.down[p]||!M||!h.includes(c))return false;const w=fit(c,M);if(!w||w!='swap'&&h.length<2)return false;const j=put(c,M,w);s.hands[p]=h.filter(y=>y!=c);if(j!=null)s.hands[p].push(j);M.k=s.k+1;s.took=null;s.adds=1;s.last={p,a:w=='swap'?'swap':'add',c};s.k++;return true}
  if(a[0]=='x'){const c=+x;if(!h.includes(c)||s.took!=null)return false;s.hands[p]=h.filter(y=>y!=c);s.pile.push(c);s.last={p,a:'drop',c};s.k++;if(!s.hands[p].length)return fin(s,p),true;s.turn=(p+1)%s.n;s.ph='draw';s.got=null;s.opn=false;s.adds=0;return true}
  return false};
// هاند: نزّل كل ورقه بدور واحد بلا ما يركّب ع حدا، فكل شي دبل
const fin=(s,w)=>{const x=w>=0&&s.opn&&!s.adds?2:1;s.hd=x==2;s.res=s.hands.map((h,p)=>x*(p==w?-30:s.down[p]?sum(h.map(val)):100));s.sc=s.sc.map((v,i)=>v+s.res[i]);s.win=w;s.ph=s.rd>=s.tot?'over':'hand';if(s.ph=='over')s.over=wins(s)[0]};
const wins=s=>{const m=Math.min(...s.sc);return range(s.n).filter(i=>s.sc[i]==m)};
const ai=(s,p)=>{const h=s.hands[p];if(s.ph=='draw')return canTake(s,p)?'d:p':'d:s';
  const b=best(h,s.down[p]);if(b.g.length&&(s.down[p]||b.pts>=51))return'o';
  if(s.down[p])for(const c of h)for(let i=0;i<s.melds.length;i++){const w=fit(c,s.melds[i]);if(w=='swap'||w&&(!isJ(c)||s.took===c||h.length<4)&&h.length>1)return`a:${c}.${i}`}
  const g=new Set(pack(h).g.flat()),keep=c=>{if(isJ(c))return s.down[p]&&h.length<4?-9:99;const f=F(c),v=V(f);let k=g.has(c)?20:0;const seen=new Set();for(const d of h)if(d!=c&&!isJ(d)&&!seen.has(F(d))){seen.add(F(d));const e=F(d);if(e==f)k-=1;else if(V(e)==v)k+=3;else if(S(e)==S(f)){const q=Math.min(Math.abs(pos(e)-pos(f)),v==12?Math.abs(pos(e)-1):99,V(e)==12?Math.abs(pos(f)-1):99);if(q<3)k+=4-q}}return k-(s.down[p]?pv(v)*.35:pv(v)*.04)-(s.melds.some(M=>fit(c,M))?-1:0)};
  return'x:'+h.map(c=>[keep(c),c]).sort((a,b)=>a[0]-b[0])[0][1]};
const view=(s,p)=>{const h=p>=0?s.hands[p]:[],my=p>=0&&p==s.turn,b=p>=0&&s.ph!='hand'&&s.ph!='over'?best(h,s.down[p]):null;return{n:s.n,k:s.k,rd:s.rd,tot:s.tot,ph:s.ph,turn:s.turn,top:top(s)??null,stock:s.stock.length,melds:s.melds,down:s.down,hn:s.hands.map(x=>x.length),sc:s.sc,res:s.res,over:s.over,win:s.win,hd:s.hd,last:s.last,hand:h,got:my?s.got:null,took:my&&s.took!=null,take:my&&s.ph=='draw'&&canTake(s,p),b:b&&{pts:b.pts,n:b.n,c:b.g.flat()}}};
return{start,act,ai,view,wins,meld,fit,F,isJ,val,best,wait:s=>s.ph=='hand'?9000:null,adv:s=>{if(s.ph=='hand'){s.own=(s.own+1)%s.n;deal(s)}}}})();

// ===== برجيس: ست ودعات، شيرة، وخال (القوانين عن جواكر وويكيبيديا العربية) =====
const Brj=(()=>{
const HOME=74,VAL=[6,10,2,3,4,25,12],SP=new Set([0,1,5,6]),arm=(s,p)=>s.n==2?p*2:p;
const ring=(s,p,k)=>k>0&&k<67?(arm(s,p)*17+k-1)%68:-1,safe=r=>r%17==0||r%17==11;
// مكان الخانة ع لوح 19×19، والشجرة تبع a
const cell=(a,k)=>{let x,y;if(k<=6)[x,y]=[10,17-k];else if(k<=65){const q=k-7,e=q/17|0,r=q%17;let u,v;if(r<8)[u,v]=[11+r,10];else if(r==8)[u,v]=[18,9];else[u,v]=[27-r,8];for(let i=0;i<e;i++)[u,v]=[v,18-u];[x,y]=[u,v];if(k>57)[x,y]=[8,k-47]}else if(k==66)[x,y]=[9,18];else[x,y]=[9,84-k];
  for(let i=0;i<a;i++)[x,y]=[y,18-x];return[x,y]};
const start=(n=2,o={})=>({n,m:o.m||4,p:range(n).map(()=>Array(o.m||4).fill(0)),turn:rnd(n),ph:'throw',pool:[],sh:null,cnt:null,thr:0,k:0,last:null,over:null});
const legal=s=>{const o=[],p=s.turn;if(s.ph!='move'&&s.ph!='pass')return o;for(const v of new Set(s.pool))for(const k of new Set(s.p[p])){if(k==HOME)continue;if(!k){if(v==1)o.push({k,v,t:1});continue}const t=k+v;if(t>HOME)continue;const r=ring(s,p,t);if(r>=0&&safe(r)&&s.p.some((q,i)=>i!=p&&q.some(x=>ring(s,i,x)==r)))continue;o.push({k,v,t})}return o};
const next=s=>{s.turn=(s.turn+1)%s.n;s.ph='throw';s.pool=[];s.thr=0};
const chk=s=>{if(!s.pool.length)next(s);else if(!legal(s).length)s.ph='pass'};
const act=(s,p,a)=>{if(p!=s.turn)return false;
  if(a=='t'){if(s.ph!='throw')return false;s.sh=range(6).map(()=>rnd(2));const c=s.cnt=sum(s.sh);s.pool.push(VAL[c]);if(c==1||c==5)s.pool.push(1);s.thr++;s.k++;s.last={p,a:'t',c};if(!SP.has(c)||s.thr>7){s.ph='move';if(!legal(s).length)s.ph='pass'}return true}
  const m=/^m:(\d+):(\d+)$/.exec(a);if(!m||s.ph!='move')return false;const L=legal(s).find(x=>x.k==+m[1]&&x.v==+m[2]);if(!L)return false;
  const P=s.p[p];P[P.indexOf(L.k)]=L.t;s.pool.splice(s.pool.indexOf(L.v),1);const r=ring(s,p,L.t);let hit=0;if(r>=0&&!safe(r))s.p.forEach((q,i)=>{if(i!=p)q.forEach((x,j)=>{if(ring(s,i,x)==r){q[j]=0;hit++}})});
  s.k++;s.last={p,a:'m',f:L.k,t:L.t,hit};if(P.every(x=>x==HOME)){s.ph='over';s.over=p}else chk(s);return true};
const PR=[1,6,15,20,15,6,1].map(x=>x/64);
const danger=(s,p,k)=>{const r=ring(s,p,k);if(r<0||safe(r))return 0;let d=0;s.p.forEach((q,i)=>{if(i!=p)for(const x of new Set(q))if(x>0&&x<67)VAL.forEach((v,c)=>{if(x+v<67&&ring(s,i,x+v)==r)d+=PR[c]})});return d};
const ai=(s,p)=>{if(s.ph=='throw')return't';let b=null,bs=-1e9;for(const m of legal(s)){const r=ring(s,p,m.t);let v=m.v*.25+m.t*.02;if(m.t==HOME)v+=30;if(!m.k)v+=26;if(r>=0&&!safe(r))s.p.forEach((q,i)=>{if(i!=p)q.forEach(x=>{if(ring(s,i,x)==r)v+=16+x*.5})});if(r>=0&&safe(r))v+=5;if(m.t>66)v+=6;v-=danger(s,p,m.t)*(m.t*.6+6);if(m.k)v+=danger(s,p,m.k)*(m.k*.6+6);if(v>bs){bs=v;b=m}}return`m:${b.k}:${b.v}`};
return{start,act,ai,legal,cell,arm,ring,safe,HOME,VAL,wait:s=>s.ph=='pass'?1500:null,adv:s=>{if(s.ph=='pass')next(s)},view:s=>({...s}),wins:s=>s.over==null?[]:[s.over]}})();

// ===== حرب المحافظات: جاوب صح وخود المحافظة =====
const War=(()=>{
const N=['حلب','ريف دمشق','حمص','حماة','اللاذقية','إدلب','الحسكة','دير الزور','طرطوس','الرقة','درعا','السويداء','القنيطرة','دمشق'];
const AD=[[9,5,3],[2,13,12,10,11],[8,3,9,7,1],[0,9,5,4,8,2],[5,3,8],[0,3,4],[9,7],[6,9,2],[4,3,2],[6,7,0,3,2],[12,1,11],[10,1],[1,10],[1]];
const HOMES={2:[[0,1],[6,4],[7,8],[5,11]],3:[[0,7,1],[4,6,10],[8,9,11]],4:[[0,7,8,1],[6,4,2,10],[5,9,8,11]],5:[[0,6,2,4,11]],6:[[0,6,7,8,1,10]]};
const pick=a=>a[rnd(a.length)];
const start=(n=2,o={})=>{const own=N.map(()=>-1);mix(pick(HOMES[n])).forEach((g,p)=>own[g]=p);return{n,own,turn:rnd(n),ph:'pick',left:n*({2:10,3:7,4:6,5:5,6:4}[n]),q:null,g:null,ans:null,k:0,over:null,ask:o.ask,sk:o.sk||.6}};
const legal=s=>{const me=N.map((_,i)=>i).filter(i=>s.own[i]==s.turn),a=[...new Set(me.flatMap(i=>AD[i]))].filter(i=>s.own[i]!=s.turn);return a.length?a:range(14).filter(i=>s.own[i]!=s.turn)};
const cnt=s=>range(s.n).map(p=>s.own.filter(x=>x==p).length);
const next=s=>{s.left--;s.q=s.g=s.ans=null;const c=cnt(s);if(s.left<=0||c.some(x=>x==14)){s.ph='over';s.over=wins(s)[0];return}do s.turn=(s.turn+1)%s.n;while(!c[s.turn]&&c.filter(Boolean).length>1&&s.left%s.n&&false);s.ph='pick'};
const wins=s=>{const c=cnt(s),m=Math.max(...c);return range(s.n).filter(p=>c[p]==m)};
const act=(s,p,a)=>{if(p!=s.turn)return false;const x=+String(a).slice(2);
  if(a[0]=='g'){if(s.ph!='pick'||!legal(s).includes(x))return false;s.g=x;s.from=s.own[x];s.q=s.ask();s.ph='ask';s.k++;return true}
  if(a[0]=='a'){if(s.ph!='ask'||!(x>=-1&&x<4))return false;s.ans=x;s.ok=x==s.q.a;if(s.ok)s.own[s.g]=p;s.ph='show';s.k++;return true}return false};
const ai=(s,p)=>{if(s.ph=='pick'){const c=cnt(s),l=legal(s);return'g:'+l.map(i=>[(s.own[i]<0?2:c[s.own[i]]>=Math.max(...c)?2.6:1.4)+AD[i].filter(j=>s.own[j]!=p).length*.15+Math.random(),i]).sort((a,b)=>b[0]-a[0])[0][1]}return'a:'+(Math.random()<s.sk?s.q.a:(s.q.a+1+rnd(3))%4)};
const view=s=>{const{ask,q,...v}=s;return{...v,leg:s.ph=='pick'?legal(s):[],c:cnt(s),q:q&&{s:q.s,f:q.f,o:q.o,n:q.n,...(s.ph=='show'?{a:q.a}:{})}}};
return{N,AD,start,act,ai,legal,view,wins,cnt,wait:s=>s.ph=='ask'?25000:s.ph=='show'?2600:null,adv:s=>{if(s.ph=='ask')act(s,s.turn,'a:-1');else if(s.ph=='show')next(s)}}})();
return{Bas,Kon,Brj,War}})();
if(typeof module!='undefined')module.exports=XE;
