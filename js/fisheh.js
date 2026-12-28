// ===== الفيشة: فوتبول الطاولة =====
// الحساب كله ع طاولة واقفة: لاعب 0 تحت وبيشوط لفوق، ولاعب 1 فوق وبيشوط لتحت. ع الشاشة العريضة منلفّ الرسمة ربع لفّة.
const Fish=(()=>{
// ست عصي. بتنقّي عصا، بتزيحها، وبتشوط. الكرة بتوقف عند رجل اللاعب، والشوطة دغري، أو مايلة إذا كنت عم تزيح وقتها
const W=120,H=188,G0=39,G1=81,R=3,MID=W/2,ROWS=[[0,1],[0,2],[1,3],[0,3],[1,2],[1,1]].map(([t,n],i)=>({t,n,i,y:H-14-32*i})),GAP={1:0,2:58,3:38},HR={1:23,2:24,3:15},DIR=[-1,1],HW=7,SW=.55,MAX=6,RS=125,OWN=[[0,1,3],[2,4,5]];
// مستوى أبو صطيف: سرعة إيده، قديش بيغلط بالمحل، كل قديش بيفكّر، قديش بيمسك الكرة، سرعة شوطته، قديش بيختار صح
const LV=[{v:22,e:26,th:.65,h:2.4,s:85,ok:.05,ms:.5},{v:44,e:16,th:.42,h:1.6,s:138,ok:.38,ms:.06},{v:92,e:6,th:.21,h:.85,s:200,ok:.82,ms:0}];
const base=(r,m)=>MID+(m-(r.n-1)/2)*GAP[r.n],men=(r,o)=>Array.from({length:r.n},(_,m)=>base(r,m)+o),cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const mk=(o={})=>{const s={sc:[0,0],to:o.to||5,ai:o.ai??null,o:ROWS.map(()=>0),tg:ROWS.map(()=>0),pv:ROWS.map(()=>0),mi:ROWS.map(()=>0),k:ROWS.map(()=>0),ig:ROWS.map(()=>0),b:null,h:null,wait:.5,idle:0,ev:[],w:null,think:0,side:0,sel:[3,2],go:[-1,-1],mv:[0,0],ln:[0,0]};return s};
const ang=(s,h=s.h)=>h.a!=null?h.a:s.ln[h.r.t]*SW;
// عصا لقدّام أو لورا. ما بتتغيّر والكرة معك
const pickR=(s,t,d)=>{if(s.h&&s.h.r.t==t)return;const l=OWN[t];s.sel[t]=l[cl(l.indexOf(s.sel[t])+d,0,2)]};
// الكرة بتوقف عند لاعب
const hold=(s,r,m)=>{const l=s.ai!=null&&r.t?LV[s.ai]:null;s.h={r,m,t:0,a:null,d:MAX};s.sel[r.t]=r.i;s.idle=0;if(l){s.h.d=l.h*(.8+Math.random()*.5);s.h.a=pickA(s,r,m,l)}s.ev.push(['hold',r.t])};
// أبو صطيف بينقّي زاوية: أوقات صح (فاضية وع الغول)، وأوقات كيف ما كان
const pickA=(s,r,m,l)=>{let best=(Math.random()-.5)*SW*1.6;if(Math.random()>l.ok)return best;let bs=-1e9;const x0=base(r,m)+s.o[r.i],y0=r.y+DIR[r.t]*7;for(let a=-SW;a<=SW;a+=.08){let sc=Math.random()*6;const at=y=>{let x=x0+Math.tan(a)*Math.abs(y-y0);if(x<R)x=2*R-x;if(x>W-R)x=2*(W-R)-x;return x};
  for(const q of ROWS)if(q.t!=r.t&&(q.y-y0)*DIR[r.t]>0){const d=Math.min(...men(q,s.o[q.i]).map(x=>Math.abs(x-at(q.y))));sc+=Math.min(14,d)}const g=at(r.t?H:0);if(g>G0+3&&g<G1-3)sc+=16;if(sc>bs){bs=sc;best=a}}return best};
const start=s=>{const r=ROWS[s.side?2:3];s.h=null;s.b={x:MID+s.o[r.i],y:r.y+DIR[r.t]*7,vx:0,vy:0};hold(s,r,1)};
const kick=(s,t)=>{const h=s.h;if(!h||h.r.t!=t||s.w!=null||h.t<.08)return false;const a=ang(s),v=s.ai!=null&&t?LV[s.ai].s:s.ai==null?190:200;s.b.vx=Math.sin(a)*v;s.b.vy=Math.cos(a)*v*DIR[t];s.k[h.r.i]=.2;s.ig[h.r.i]=.4;s.h=null;s.idle=0;s.ev.push(['kick',t]);return true};
const goal=(s,t)=>{s.sc[t]++;s.ev.push(['goal',t]);s.b=null;s.wait=1.4;s.side=t?0:1;if(s.sc[t]>=s.to){s.w=t;s.ev.push(['win',t])}};
// كل عصي الفريق بتحطّ أقرب لاعب عند x
const toX=(s,r,x)=>{const i=r.i;if(s.h&&s.h.r==r){s.mi[i]=s.h.m;s.tg[i]=cl(x-base(r,s.h.m),-HR[r.n],HR[r.n]);return}let be=1e9;const was=s.mi[i];for(let m=0;m<r.n;m++){const o=cl(x-base(r,m),-HR[r.n],HR[r.n]),e=Math.abs(base(r,m)+o-x)*3+Math.abs(o-s.o[i])*.5-(m==was?6:0);if(e<be){be=e;s.tg[i]=o;s.mi[i]=m}}};
const ai=(s,dt)=>{const l=LV[s.ai],b=s.b;if((s.think-=dt)>0||!b)return;s.think=l.th*(.7+Math.random()*.6);for(const r of ROWS)if(r.t){let x=b.x;const d=r.y-b.y;if(!s.h&&b.vy&&d/b.vy>0){x=b.x+b.vx*Math.min(.7,d/b.vy);if(x<R)x=2*R-x;if(x>W-R)x=2*(W-R)-x}toX(s,r,x+(Math.random()-.5)*2*l.e)}};
// العصا اللي الكرة رايحة لعندها بتنمسك لحالها. بتتبدّل بس لما تتغيّر وجهة الكرة، فإذا نقّيت غيرها بإيدك بتضل معك
const auto=s=>{const b=s.b,h=s.h;if(!b)return;const d=h?DIR[h.r.t]:Math.sign(b.vy);if(!d)return;for(const t of s.ai!=null?[0]:[0,1]){let w;if(h&&h.r.t==t)w=h.r.i;else{const l=OWN[t].filter(i=>(ROWS[i].y-b.y)*d>-6).sort((a,c)=>(ROWS[a].y-ROWS[c].y)*d);w=l.length?l[0]:OWN[t][d==DIR[t]?2:0];if(t&&!l.length)w=d==DIR[1]?2:5}if(s.go[t]!=w){s.go[t]=w;s.sel[t]=w}}};
const step=(s,dt)=>{if(s.w==null)auto(s);if(s.ai!=null&&s.w==null)ai(s,dt);
  for(const t of s.ai!=null?[0]:[0,1]){const i=s.sel[t],R_=HR[ROWS[i].n],m=s.mv[t];s.tg[i]=m?cl(s.o[i]+m*RS*.05,-R_,R_):s.o[i];for(const j of OWN[t])if(j!=i)s.tg[j]=s.o[j]-cl(s.o[j],-.12,.12);s.ln[t]+=cl(m-s.ln[t],-dt*5,dt*5)}
  ROWS.forEach((r,i)=>{s.k[i]=Math.max(0,s.k[i]-dt);s.ig[i]=Math.max(0,s.ig[i]-dt);const v=s.ai!=null&&r.t?LV[s.ai].v:RS,d=s.tg[i]-s.o[i],m=Math.sign(d)*Math.min(Math.abs(d),v*dt);s.o[i]+=m;s.pv[i]=m/dt});
  if(s.w!=null)return;if(!s.b){s.wait-=dt;if(s.wait<=0)start(s);return}
  const b=s.b,h=s.h;if(h){h.t+=dt;const x=base(h.r,h.m)+s.o[h.r.i],y=h.r.y+DIR[h.r.t]*7,q=Math.min(1,dt*30);b.x+=(cl(x,R,W-R)-b.x)*q;b.y+=(y-b.y)*q;b.vx=b.vy=0;if(h.t>h.d)kick(s,h.r.t);return}
  if((s.idle+=dt)>5){s.b=null;s.wait=.4;s.ev.push(['re']);return}
  b.x+=b.vx*dt;b.y+=b.vy*dt;const f=Math.exp(-.12*dt);b.vx*=f;b.vy*=f;
  if(b.x<R){b.x=R;b.vx=Math.abs(b.vx)*.95;s.ev.push(['wall'])}if(b.x>W-R){b.x=W-R;b.vx=-Math.abs(b.vx)*.95;s.ev.push(['wall'])}
  const inG=b.x>G0+1&&b.x<G1-1;if(b.y<R&&!inG){b.y=R;b.vy=Math.abs(b.vy)*.8;s.ev.push(['wall'])}if(b.y>H-R&&!inG){b.y=H-R;b.vy=-Math.abs(b.vy)*.8;s.ev.push(['wall'])}
  if(b.y<-R)return goal(s,0);if(b.y>H+R)return goal(s,1);
  for(const r of ROWS){if(s.ig[r.i]>0||Math.abs(b.y-r.y)>6)continue;const M=men(r,s.o[r.i]),m=M.findIndex(x=>Math.abs(x-b.x)<HW+R-1);if(m<0)continue;if(s.ai!=null&&r.t&&Math.random()<LV[s.ai].ms){s.ig[r.i]=.35;continue}const dx=b.x-M[m];
    // لمسة بطرف اللاعب: بترتدّ. بنصّه: بتوقف عنده
    if(Math.abs(dx)>HW-.5&&r.n>1&&Math.abs(b.vy)>90){s.ig[r.i]=.25;b.vy*=-.7;b.vx+=Math.sign(dx)*55;s.ev.push(['tok']);return}
    s.ev.push(['tok']);hold(s,r,m);return}
  const v=Math.hypot(b.vx,b.vy);if(v<70){const k=v?70/v:0;b.vx=k?b.vx*k:0;b.vy=k?b.vy*k:70}
  if(Math.abs(b.vy)<26)b.vy=(b.vy<0?-1:1)*26};
return{W,H,G0,G1,R,ROWS,DIR,men,mk,step,kick,pickR,ang,LV,MAX}})();
if(typeof A!='undefined')(()=>{
const{W,H,G0,G1,ROWS,DIR,men}=Fish,MX=20,MY=14,CW=W+MX*2,CH=H+MY*2,K='#140c1c',TC=[['#d8283c','#8c1430','#ff7080'],['#3070e0','#183c90','#80b0ff']];
const TCH=matchMedia('(pointer:coarse)').matches,cf=()=>({m:'1',to:5,...store.get('fsh',{})});
const NM=()=>{const c=cf();return c.m=='2'?[L('الأحمر','الأحمر'),L('الأزرق','الأزرق')]:[L('إنت','أنت'),'أبو صطيف']};
const GO=['غوووول! حتى اللي برّا القهوة سمعوا.','غول! يا سلام ع هالزنود.','دخلت! والحارس عم يتفرّج.','غول! حطّوها ع حسابي.','يا عيني عليك! هي بتنحطّ بالمتحف.','غول من نص الطاولة! الله أكبر.','شو هاد! الكرة لسا عم تلفّ حول حالها.'],
 BAD=['غول علينا… الشمس كانت بعيوني.','أبو صطيف سجّل! وعم يرقص حوالين الطاولة.','نام الحارس. حدا يجبله قهوة.','ما بتنحسب! الطاولة مايلة. طيب بتنحسب.','أبو صطيف: «هيك منلعب بالحارة».'],
 ON=['هزّ إيدك، ولا تهزّ الطاولة!','اللي بيخسر بيدفع الشاي.','ركّز، الكل عم يتفرّج.'],RE=['الكرة نامت، منرميها من جديد.'],
 WN=['بطل الفيشة! الطاولة إلك لآخر السهرة.','ربحت! والخسران يدفع الشاي للكل.','كفّ! روح ع كأس العالم دغري.'],LS=['خسرت من أبو صطيف وهو حامل الصينية بالإيد التانية.','بسيطة، العصا كانت مزيّتة. مو إنت.'];
let tip=0;let id=0,s=null,say='',land=false,flash=0,shake=0,key={},ptr=new Map,over=false;
// دقّة خشب: قصيرة وواطية
const knock=(f,v=.05,d=.05)=>{const ac=Core.audio?.();if(!ac)return;try{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type='triangle';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*.5,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d+.01)}catch{}};
// ---- الرسم: كل وحدة = بكسلين
let bg=null;const board=()=>{if(bg)return bg;const c=document.createElement('canvas');c.width=CW*2;c.height=CH*2;const x=c.getContext('2d'),r=(a,b,w,h,k)=>{x.fillStyle=k;x.fillRect(Math.round(a*2),Math.round(b*2),Math.round(w*2),Math.round(h*2))};
  const fx=MX-8,fw=W+16;r(fx-1,0,fw+2,CH,K);r(fx,1,fw,CH-2,'#6c3818');r(fx,1,fw,1.5,'#a86838');r(fx,1,1.5,CH-2,'#8c5028');r(fx+fw-1.5,1,1.5,CH-2,'#4a2410');r(fx,CH-2.5,fw,1.5,'#4a2410');
  // عروق الخشب
  for(let i=0;i<46;i++){const a=(i*37)%Math.round(fw-14),b=(i*71)%(CH-8);if(a<6||a>fw-12)r(fx+a%6+(a>fw/2?fw-7:1),4+b,.5,6+i%5,'#542a10')}
  // تطعيم صدف: معيّنات ع الطول والعرض
  const dia=(a,b)=>{r(a-.5,b-2,1,4,'#e8dcc0');r(a-1.5,b-1,3,2,'#fff6dc');r(a-.5,b-.5,1,1,'#c02838')};
  for(let y=16;y<CH-10;y+=10){dia(fx+3.5,y);dia(fx+fw-3.5,y)}for(let a=fx+12;a<fx+fw-6;a+=10)if(a<MX+G0-5||a>MX+G1+5){dia(a,5);dia(a,CH-5)}
  r(MX-1.5,MY-1.5,W+3,H+3,K);
  for(let y=0;y<H;y+=14)r(MX,MY+y,W,Math.min(14,H-y),(y/14)%2?'#1f7a38':'#237f3c');
  for(let i=0;i<150;i++)r(MX+(i*53)%W,MY+(i*89)%H,1,.5,i%2?'#2c8c46':'#19692f');
  const w='#cfe8c8';r(MX,MY+H/2-.5,W,1,w);
  const ring=(cx,cy,q,t0=0,t1=7)=>{for(let t=t0;t<t1;t+=.02)r(MX+cx+Math.round(Math.cos(t)*q*2)/2-.5,MY+cy+Math.round(Math.sin(t)*q*2)/2-.5,1,1,w)};ring(W/2,H/2,20);r(MX+W/2-1.5,MY+H/2-1.5,3,3,w);
  for(const top of[1,0]){const y=top?0:H,z=top?1:-1;for(const[a,d]of[[26,34],[42,15]]){r(MX+W/2-a,MY+(top?0:H-d),1,d,w);r(MX+W/2+a-1,MY+(top?0:H-d),1,d,w);r(MX+W/2-a,MY+y+z*d-.5,a*2,1,w)}
    // المرمى: فتحة غامقة وشبك
    r(MX+G0-1.5,top?1.5:MY+H,G1-G0+3,MY-1.5,K);r(MX+G0,top?2.5:MY+H,G1-G0,MY-2.5,'#241820');for(let a=G0+2;a<G1;a+=4)r(MX+a,top?2.5:MY+H,.5,MY-2.5,'#6a5a68');for(let b=2;b<MY-2;b+=4)r(MX+G0,top?2.5+b:MY+H+b-1,G1-G0,.5,'#6a5a68')}
  // ظل الحافة
  r(MX,MY,W,2,'#0004');r(MX,MY,2,H,'#0004');return bg=c};
const paint=c=>{const w=(land?CH:CW)*2,h=(land?CW:CH)*2;if(c.width!=w||c.height!=h){c.width=w;c.height=h}const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.setTransform(1,0,0,1,0,0);const q=shake>0?Math.round(Math.sin(shake*90)*2):0;
  if(land)x.setTransform(0,1,-1,0,CH*2+q,0);else x.setTransform(1,0,0,1,q,0);x.drawImage(board(),0,0);
  const r=(a,b,w,h,k)=>{const X=Math.round(a*2),Y=Math.round(b*2);x.fillStyle=k;x.fillRect(X,Y,Math.round((a+w)*2)-X,Math.round((b+h)*2)-Y)};
  // عدّاد خرز ع حافة كل لاعب، متل الطاولات الحقيقية
  for(const t of[0,1])for(let i=0;i<s.to;i++){const g=s.to>5?4:6,on=i<s.sc[t],a=t?MX-6+i*g+4:MX+W+2-i*g,y=t?2.5:CH-6.5;r(a,y,g-.5,4,K);r(a+.5,y+.5,g-1.5,3,on?TC[t][0]:'#b89868');if(on)r(a+.5,y+.5,g-1.5,1,TC[t][2])}
  const b=s.b;if(b){r(MX+b.x-2,MY+b.y+1.5,6,3,'#0005')}
  const ball=()=>{if(!b)return;const X=MX+b.x,Y=MY+b.y;r(X-2,Y-3,4,6,K);r(X-3,Y-2,6,4,K);r(X-2,Y-2.5,4,5,'#fff6dc');r(X-2.5,Y-2,5,4,'#fff6dc');r(X-1.5,Y-2,2,1.5,'#fff');const o=((b.x+b.y)/5|0)%2;r(X-.5+o,Y-.5,1.5,1.5,'#887868');r(X-1,Y+1.5,2.5,.5,'#c8b890')};
  ball();
  ROWS.forEach(R=>{const C=TC[R.t],D=DIR[R.t],y=MY+R.y,p=s.o[R.i],off=p/4,kk=s.k[R.i],ph=kk>0?1-kk/.2:0,ext=kk>0?(ph<.25?-5*ph/.25:-5+14*Math.min(1,(ph-.25)/.35)):0;
    r(0,y-1.5,CW,3,'#0003');r(1,y-1,CW-2,2,K);r(1,y-1,CW-2,1.5,'#a8a8b8');r(1,y-1,CW-2,.5,'#f0f0f8');
    // مسكة خشب من طرف صاحبها
    const hx=R.t?0:CW-10,ho=R.t?Math.max(0,1+off*.2):off*.2;r(hx+ho*.5,y-3,10,6,K);r(hx+ho*.5+.5,y-2.5,9,5,C[0]);r(hx+ho*.5+.5,y-2.5,9,1.5,C[2]);r(hx+ho*.5+.5,y+1.5,9,1,C[1]);
    // حلقة تحت اللاعب اللي ماسكه
    const on=s.w==null&&s.sel[R.t]==R.i&&(!R.t||s.ai==null),mm=s.h&&s.h.r==R?s.h.m:-1;if(on){r(1,y-2,CW-2,4,K);r(1,y-1.5,CW-2,3,'#ffcc33');r(1,y-1.5,CW-2,1,'#fff6dc');r(hx+ho*.5-.5,y-4,11,8,K);r(hx+ho*.5+.5,y-3,9,6,'#ffcc33')}men(R,p).forEach((m,mi)=>{const a=MX+m;if(mi==mm){r(a-10,y-7,20,1.5,'#ffcc33');r(a-10,y+5.5,20,1.5,'#ffcc33');r(a-10,y-7,1.5,14,'#ffcc33');r(a+8.5,y-7,1.5,14,'#ffcc33')}
      // الرجل: بتطلع لقدّام وقت الشوطة
      const f=y+D*ext;r(a-3,Math.min(y,f-1.5)+2,7,Math.abs(ext)+4,'#0003');if(Math.abs(ext)>1.5){r(a-2.5,Math.min(y,f)-1,5,Math.abs(ext)+2,K);r(a-2,Math.min(y,f)-.5,4,Math.abs(ext)+1,'#e8a878')}r(a-3,f-2.5,6,5,K);r(a-2.5,f-2,5,4,'#2c2030');r(a-2.5,f+(D<0?-2:1),5,1,'#584860');
      // الكتاف والراس من فوق
      r(a-7.5,y-4.5,15,9,K);r(a-7,y-4,14,8,C[0]);r(a-7,y-4,14,2,C[2]);r(a-7,y+2,14,2,C[1]);r(a-7,y-1.5,1.5,3.5,'#e8a878');r(a+5.5,y-1.5,1.5,3.5,'#e8a878');
      r(a-3,y-3,6,6,K);r(a-2.5,y-2.5,5,5,'#4a2410');r(a-2.5,D<0?y-2.5:y+1,5,1.5,'#e8a878')})});
  if(b&&b.y>-1&&b.y<H+1)ball();
  // السهم: وين رح تروح الكرة. أصفر إلك، وبيحمرّ قبل ما تنشاط لحالها
  if(b&&s.h){const h=s.h,g=Fish.ang(s),D=DIR[h.r.t],late=h.a==null&&h.t>Fish.MAX-1.5,c=h.r.t&&s.ai!=null?'#fff6dc':late?'#ff5040':'#ffcc33',dx=Math.sin(g),dy=Math.cos(g)*D,X=MX+b.x,Y=MY+b.y,L=26;
    for(let q=6;q<L;q+=4)r(X+dx*q-1.75,Y+dy*q-1.75,3.5,3.5,K);for(let q=6;q<L;q+=4)r(X+dx*q-1.25,Y+dy*q-1.25,2.5,2.5,c);
    for(let j=0;j<8;j++){const w=8-j;for(let i=-w;i<=w;i++){const q=L+j,e=i*.75,A=X+dx*q-dy*e,B=Y+dy*q+dx*e;r(A-1,B-1,2,2,j==0||Math.abs(i)>w-2?K:c)}}}
  if(flash>0&&(flash*8|0)%2){x.globalAlpha=.28;r(MX,MY,W,H,'#ffcc33');x.globalAlpha=1}};
// ---- الشاشة
const chip=(k,v,t)=>`<button data-a="fso" data-v="${k}|${v}" aria-pressed="${String(cf()[k])==String(v)}">${t}</button>`;
const intro=()=>{id++;over=false;Core.show(()=>L('الفيشة','كرة قدم الطاولة'),()=>`<div class="play fsi"><div class="card"><div class="q_">${L('فوتبول الطاولة: عصي، وخشب، وصوت بيوصل لآخر الحارة','كرة قدم الطاولة، ضد الجهاز أو مع صديق')}</div><p>${TCH?L('العصا الدهبية معك، وبتتبدّل لحالها مع الكرة. زيح واشوط. إذا شطت وإنت عم تزيح، الكرة بتروح مايلة','العصا الذهبية لك وتتبدّل تلقائياً مع الكرة. حرّكها وسدّد. إن سدّدت أثناء الحركة انحرفت الكرة'):cf().m=='2'?L('العصا الدهبية بتتبدّل لحالها مع الكرة. الأحمر: W وS بيزيحوا، والمسافة بتشوط. الأزرق: السهم فوق وتحت، وEnter','العصا الذهبية تتبدّل تلقائياً مع الكرة. الأحمر: W وS للتحريك والمسافة للتسديد. الأزرق: السهمان أعلى وأسفل، وEnter'):L('العصا الدهبية معك، وبتتبدّل لحالها مع الكرة. سهم فوق وتحت: زيح. المسافة: شوط. وإذا شطت وإنت عم تزيح، الكرة بتروح مايلة','العصا الذهبية لك وتتبدّل تلقائياً مع الكرة. السهمان أعلى وأسفل للتحريك، والمسافة للتسديد. إن سدّدت أثناء الحركة انحرفت الكرة')}</p></div>
<div class="chips"><b>${L('ضد مين؟','الخصم')}</b>${chip('m','0',L('أبو صطيف النعسان','سهل'))}${chip('m','1',L('أبو صطيف','متوسط'))}${chip('m','3',L('أبو صطيف بعد القهوة','صعب'))}${chip('m','2',L('رفيقي ع نفس الجهاز','صديق على الجهاز نفسه'))}</div>
<div class="chips"><b>${L('لكم غول؟','عدد الأهداف')}</b>${chip('to',5,'5')}${chip('to',10,'10')}</div>
<button class="pri xl" data-a="fsg">${L('يلا، ارمي الكرة!','ابدأ!')}</button></div>`,()=>{id++;Views.arcade()})};
A.fsh=intro;A.fso=v=>{const[k,x]=v.split('|');store.set('fsh',{...cf(),[k]:k=='m'?x:+x});intro()};
const bar=()=>{const n=NM().map(x=>Look.av(x,'sm')+x);return `<div class="fsb"><b style="--c:${TC[0][0]}">${n[0]} <i>${s.sc[0]}</i></b><span role="status">${say}</span><b style="--c:${TC[1][1]}"><i>${s.sc[1]}</i> ${n[1]}</b></div>`};
const hud=()=>{const e=$('.fsb');if(e)e.outerHTML=bar()};
const two=()=>cf().m=='2';
// أزرار التلفون: إزاحة، عصا، وشوطة. بالطول العصي نايمة فالإزاحة يمين وشمال، وبالعرض العكس
const AR='<svg viewBox="0 0 9 9" shape-rendering="crispEdges" aria-hidden="true"><path fill="currentColor" d="M4 1h1v1h1v1h1v1h1v2H1V4h1V3h1V2h1zM3 6h3v2H3z"/></svg>';
const pad=t=>`<div class="fsd ${two()?'p2':''} t${t}" style="--c:${TC[t][0]}"><div class="fsv">${[['s',-1,'a0',L('زيح','تحريك')],['s',1,'a1',L('زيح','تحريك')],['r',1,'a2',L('العصا اللي قدّام','العصا الأمامية')],['r',-1,'a3',L('العصا اللي ورا','العصا الخلفية')]].map(([k,d,c,n])=>`<button class="${c}" data-fd="${t}|${k}|${d}" aria-label="${n}">${AR}</button>`).join('')}</div><button class="fsk" data-fd="${t}|k|0">${L('شوط!','سدّد!')}</button></div>`;
const view=()=>{const n=NM(),w=s.w;if(over)return `<div class="play"><div class="card"><small>${s.sc[0]} - ${s.sc[1]}</small><div class="big">${two()?`${L('ربح','فاز')} ${n[w]}!`:w?L('ربح أبو صطيف','فاز أبو صطيف'):L('ربحت!','فزت!')}</div><p>${say}</p></div>${two()&&Core.on?Core.awardBtns(200,L('الفيشة','كرة قدم الطاولة'),()=>intro()):''}<div class="row two"><button class="xl" data-a="fsh">${L('غيّر اللعبة','تغيير الإعدادات')}</button><button class="pri xl" data-a="fsg">${L('كمان مرة','مرة أخرى')}</button></div></div>`;
  return `<div class="play fsp">${bar()}<div class="fsw"><canvas id="fc" aria-label="${L('طاولة الفيشة','طاولة كرة القدم')}"></canvas></div>${two()?pad(1):''}${pad(0)}</div>`};
const show=()=>Core.show(()=>L('الفيشة','كرة قدم الطاولة'),view,()=>intro());
const end=t=>{const c=cf(),lv={0:0,1:1,3:2}[c.m];say=two()?pick(WN):pick(t?LS:WN);Core.snd(t&&!two()?'no':'win');if(!two()&&!t){Core.award(Core.T(),[100,200,300][lv],L('الفيشة','كرة قدم الطاولة'));const b=store.get('best',{}),d=(lv+1)*100+(s.sc[0]-s.sc[1])*10;if(d>(b.fsh||0)){b.fsh=d;store.set('best',b)}}if(!two())Core.nextTurn();const me=id;setTimeout(()=>{if(me!=id||Core.open!='arcade')return;id++;over=true;show()},1300)};
A.fsg=()=>{Core.stop();const me=++id,c=cf();over=false;key={};ptr.clear();tip=0;flash=shake=0;s=Fish.mk({to:c.to,ai:{0:0,1:1,3:2}[c.m]??null});say=pick(ON);show();let t0=performance.now(),acc=0;
  const fr=t=>{if(me!=id||Core.open!='arcade')return;const e=$('#fc');if(!e)return;const dt=Math.min(.05,(t-t0)/1000);t0=t;const wide=innerWidth>innerHeight;if(wide!=land||!e.dataset.o){land=wide;e.dataset.o=1;$('.fsp').classList.toggle('land',land)}
    acc+=dt;flash=Math.max(0,flash-dt);shake=Math.max(0,shake-dt);const one=!two(),dn=k=>key[k]?1:0;
    const neg=land?['KeyW','ArrowUp']:['KeyA','ArrowLeft'],pos=land?['KeyS','ArrowDown']:['KeyD','ArrowRight'],ax=(t,j)=>dn(pos[j])-dn(neg[j]),bt=t=>[...ptr.values()].reduce((a,q)=>a+(q.t==t&&q.k=='s'?q.d*(t&&!land?-1:1):0),0);s.mv=[Math.sign(ax(0,0)+(one?ax(0,1):0)+bt(0)),one?0:Math.sign(ax(1,1)+bt(1))];
    while(acc>=1/240){acc-=1/240;Fish.step(s,1/240)}
    let wl=0;for(const[k,p]of s.ev.splice(0)){if(k=='kick')knock(150,.09,.07);else if(k=='tok')knock(320,.05,.04);else if(k=='wall'){if(!wl++)knock(420,.025,.03)}else if(k=='re'){say=pick(RE);hud()}else if(k=='hold'){if(!p&&one&&tip<3){tip++;say=TCH?L('الكرة معك! زيح واشوط','الكرة معك! تحرّك وسدّد'):L('الكرة معك! زيح لتلاقي فتحة، والمسافة بتشوط','الكرة معك! ابحث عن ثغرة، والمسافة للتسديد');hud()}}else if(k=='goal'){flash=1;shake=.35;say=pick(p&&!two()?BAD:GO);hud();if(s.w==null)Core.snd(p&&!two()?'no':'ok')}else if(k=='win')end(p)}
    paint(e);requestAnimationFrame(fr)};requestAnimationFrame(fr)};
// ---- التحكّم
const shoot=t=>{if(!s||over||Core.open!='arcade')return;Fish.kick(s,t)};
const at=e=>{const c=$('#fc'),b=c.getBoundingClientRect();let X=(e.clientX-b.left)/b.width,Y=(e.clientY-b.top)/b.height;return land?{x:Y*CW-MX,y:(1-X)*CH-MY}:{x:X*CW-MX,y:Y*CH-MY}};
const live=()=>s&&!over&&Core.open=='arcade'&&$('#fc');
// كبسة ع عصا بالطاولة بتنقّيها كمان
const press=(t,k,d)=>{if(k=='k')shoot(t);else if(k=='r')Fish.pickR(s,t,d*(t&&!land?-1:1))};
document.addEventListener('pointerdown',e=>{if(!live())return;const k=e.target.closest?.('[data-fd]');if(k){e.preventDefault();const[t,q,d]=k.dataset.fd.split('|');ptr.set(e.pointerId,{t:+t,k:q,d:+d,e:k});k.classList.add('dn');try{k.releasePointerCapture(e.pointerId)}catch{}press(+t,q,+d);return}
  if(e.target.id!='fc')return;e.preventDefault();const p=at(e),o=ROWS.filter(r=>two()||!r.t).reduce((a,c)=>Math.abs(c.y-p.y)<Math.abs(a.y-p.y)?c:a);if(!(s.h&&s.h.r.t==o.t))s.sel[o.t]=o.i});
const up_=e=>{const q=ptr.get(e.pointerId);if(!q)return;ptr.delete(e.pointerId);q.e.classList.remove('dn')};
addEventListener('pointerup',up_);addEventListener('pointercancel',up_);
const KS=e=>e.code=='Space'?0:/^(Numpad)?Enter$/.test(e.code)?(two()?1:0):null;
addEventListener('keydown',e=>{if(!live()||e.ctrlKey||e.metaKey||e.altKey)return;const k=KS(e);if(/^Arrow/.test(e.code)||k!=null){if(k!=null&&e.target.closest?.('button'))return;e.preventDefault()}if(e.repeat)return;key[e.code]=1;if(k!=null)return shoot(k);const F=land?['KeyD','ArrowRight']:['KeyW','ArrowUp'],B_=land?['KeyA','ArrowLeft']:['KeyS','ArrowDown'],f=F.indexOf(e.code),b=B_.indexOf(e.code);if(f>=0||b>=0)Fish.pickR(s,two()?Math.max(f,b):0,f>=0?1:-1)});
addEventListener('keyup',e=>{delete key[e.code]});addEventListener('blur',()=>{key={}});
A._fs=()=>s;
ICO.fsh=`nnnnnnnn
nggwwggn
yyryyryy
nggggggn
nggwwggn
yybyybyy
nggwwggn
nnnnnnnn`;
})();
