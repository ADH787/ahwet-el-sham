// ===== الفيشة: فوتبول الطاولة =====
// الحساب كله ع طاولة واقفة: لاعب 0 تحت وبيشوط لفوق، ولاعب 1 فوق وبيشوط لتحت. ع الشاشة العريضة منلفّ الرسمة ربع لفّة.
const Fish=(()=>{
const W=136,H=224,G0=47,G1=89,R=3,MID=W/2,ROWS=[[0,1],[0,2],[1,3],[0,5],[1,5],[0,3],[1,2],[1,1]].map(([t,n],i)=>({t,n,y:H-14-28*i})),
 GAP={1:0,2:50,3:38,5:25},RNG={1:[34,102],2:[31,105],3:[44,92],5:[56,80]},DIR=[-1,1];
// مستوى أبو صطيف: سرعة الإيد، قديش بيغلط، قديش بيتأخر ليشوط
const LV=[{v:.75,e:11,d:.42},{v:1.5,e:6,d:.22},{v:2.6,e:2.5,d:.1}];
const men=(r,p)=>{const[a,b]=RNG[r.n],c=a+(b-a)*p;return Array.from({length:r.n},(_,i)=>c+(i-(r.n-1)/2)*GAP[r.n])};
const mk=(o={})=>{const s={sc:[0,0],to:o.to||5,spin:!!o.spin,ai:o.ai??null,p:[.5,.5],tg:[.5,.5],pv:[0,0],k:[0,0],cd:[0,0],hold:[0,0],ig:ROWS.map(()=>0),hit:ROWS.map(()=>0),b:null,wait:.7,slow:0,ev:[],w:null,think:0,want:.5,near:0,side:Math.random()<.5?0:1};return s};
const drop=s=>{s.b={x:4,y:H/2+(s.side?-3:3),vx:70+Math.random()*35,vy:(s.side?-1:1)*(8+Math.random()*22)};s.slow=s.idle=0;s.ig.fill(0)};
const kick=(s,t)=>{if(s.cd[t]>0||s.w!=null)return false;s.k[t]=.15;s.cd[t]=.26;ROWS.forEach((r,i)=>{if(r.t==t)s.hit[i]=0});return true};
const goal=(s,t)=>{s.sc[t]++;s.ev.push(['goal',t]);s.b=null;s.wait=1.5;s.side=t?0:1;if(s.sc[t]>=s.to){s.w=t;s.ev.push(['win',t])}};
const ai=(s,dt)=>{const l=LV[s.ai],b=s.b;s.think-=dt;if(!b){s.tg[1]=.5;s.near=0;return}
  // أقرب عصا إله قدّام الكرة (الكرة جاية لعندها أو تحت رجلها)
  if(s.think<=0){s.think=.05+l.d*.35;let best=null,bd=1e9;for(const r of ROWS)if(r.t){const d=b.y-r.y,c=b.vy<-15?(d<-6?1e4-d:Math.abs(d)):(d<-13?300-d:Math.abs(d));if(c<bd){bd=c;best=r}}
    const tm=b.vy<-15&&b.y>best.y?Math.min(.6,(b.y-best.y)/-b.vy):.05;let x=b.x+b.vx*tm;if(x<0)x=-x;if(x>W)x=2*W-x;x+=(Math.random()-.5)*2*l.e;
    const[a,z]=RNG[best.n];let bp=.5,be=1e9;for(let i=0;i<best.n;i++){const p=Math.max(0,Math.min(1,(x-(i-(best.n-1)/2)*GAP[best.n]-a)/(z-a))),e=Math.abs(men(best,p)[i]-x)*3+Math.abs(p-s.p[1])*8;if(e<be){be=e;bp=p}}s.want=bp}
  const d=s.want-s.tg[1];s.tg[1]+=Math.sign(d)*Math.min(Math.abs(d),l.v*dt);
  const can=ROWS.some(r=>r.t&&b.y-r.y>-11&&b.y-r.y<13&&men(r,s.p[1]).some(x=>Math.abs(x-b.x)<6.5));s.near=can?s.near+dt:0;if(s.near>l.d&&Math.hypot(b.vx,b.vy)<260+s.ai*60){kick(s,1);s.near=0}};
const step=(s,dt)=>{for(const t of[0,1]){s.k[t]=Math.max(0,s.k[t]-dt);s.cd[t]=Math.max(0,s.cd[t]-dt);if(s.hold[t]>0){s.hold[t]+=dt;if(s.spin&&s.hold[t]>.35)kick(s,t)}
    const d=Math.max(0,Math.min(1,s.tg[t]))-s.p[t],m=Math.sign(d)*Math.min(Math.abs(d),6*dt);s.p[t]+=m;s.pv[t]=m/dt}
  if(s.w!=null)return;if(s.ai!=null)ai(s,dt);
  if(!s.b){s.wait-=dt;if(s.wait<=0)drop(s);return}
  const b=s.b;if((s.idle+=dt)>9){s.b=null;s.wait=.4;s.side=1-s.side;s.ev.push(['re']);return}b.x+=b.vx*dt;b.y+=b.vy*dt;const f=Math.exp(-.55*dt);b.vx*=f;b.vy*=f;
  if(b.x<R){b.x=R;b.vx=Math.abs(b.vx)*.8;s.ev.push(['wall'])}if(b.x>W-R){b.x=W-R;b.vx=-Math.abs(b.vx)*.8;s.ev.push(['wall'])}
  const inG=b.x>G0+1&&b.x<G1-1;if(b.y<R&&!inG){b.y=R;b.vy=Math.abs(b.vy)*.75;s.ev.push(['wall'])}if(b.y>H-R&&!inG){b.y=H-R;b.vy=-Math.abs(b.vy)*.75;s.ev.push(['wall'])}
  if(b.y<-R)return goal(s,0);if(b.y>H+R)return goal(s,1);
  ROWS.forEach((r,i)=>{s.ig[i]=Math.max(0,s.ig[i]-dt);const D=DIR[r.t],dy=(b.y-r.y)*D;if(Math.abs(dy)>16)return;const M=men(r,s.p[r.t]),rv=s.pv[r.t]*(RNG[r.n][1]-RNG[r.n][0]);
    if(s.k[r.t]>0&&!s.hit[i]&&dy>-12&&dy<14){const x=M.find(x=>Math.abs(x-b.x)<7);if(x!=null){const wild=s.spin&&s.hold[r.t]>.35;s.hit[i]=1;s.ig[i]=.3;s.idle=0;b.vy=D*(wild?330+Math.random()*90:290+Math.random()*30);b.vx=(b.x-x)*24+rv*.4+(wild?(Math.random()-.5)*190:(Math.random()-.5)*14);if(dy<2)b.y=r.y+D*2;s.ev.push(['kick',r.t]);return}}
    if(s.ig[i]>0||b.vy*D>90)return;   // كرة فريقه ماشية لقدّام: بيرفع رجله
    for(const x of M){const qx=Math.max(x-3.5,Math.min(x+3.5,b.x)),qy=Math.max(r.y-2.5,Math.min(r.y+2.5,b.y));let nx=b.x-qx,ny=b.y-qy,d=Math.hypot(nx,ny);if(d>=R)continue;if(d<.01){nx=0;ny=-Math.sign(b.vy)||D;d=1;b.y=r.y+ny*5.5}else{nx/=d;ny/=d;b.x=qx+nx*R;b.y=qy+ny*R}
      const vn=(b.vx-rv)*nx+b.vy*ny;if(vn<0){b.vx-=1.4*vn*nx;b.vy-=1.4*vn*ny;if(vn<-50)s.ev.push(['tok'])}}});
  const v=Math.hypot(b.vx,b.vy);if(v>430){b.vx*=430/v;b.vy*=430/v}
  // كرة نايمة: الطاولة مايلة شوي لأقرب عصا، وإذا طوّلت منرميها من جديد
  if(v<14){s.slow+=dt;if(s.slow>.6){const r=ROWS.reduce((a,c)=>Math.abs(c.y+DIR[c.t]*6-b.y)<Math.abs(a.y+DIR[a.t]*6-b.y)?c:a);b.vy+=Math.sign(r.y+DIR[r.t]*6-b.y)*40*dt;if(b.y<30||b.y>H-30)b.vx+=Math.sign(MID-b.x)*40*dt}if(s.slow>7){s.b=null;s.wait=.4;s.side=1-s.side;s.ev.push(['re'])}}else s.slow=Math.max(0,s.slow-dt*(v>40?9:.5))};
// التحكّم: أقرب عصا للكرة، ولاعبها الأقرب بيروح لعند x. m بتتذكّر العصا واللاعب لحتى ما ينطّوا كل شوي
const follow=(s,t,x,m)=>{const b=s.b,D=DIR[t],own=ROWS.filter(r=>r.t==t),sc=r=>{const d=(b.y-r.y)*D;return(d<-8?60:0)+Math.abs(d)};if(b){const n=own.reduce((a,c)=>sc(c)<sc(a)?c:a);if(!m.r||sc(n)<sc(m.r)-8)m.r=n}const r=m.r||own[2],[a,z]=RNG[r.n];
  let bp=s.tg[t],be=1e9,bi=0;for(let i=0;i<r.n;i++){const q=(x-(i-(r.n-1)/2)*GAP[r.n]-a)/(z-a),p=Math.max(0,Math.min(1,q)),e=(Math.abs(q-p)*3+Math.abs(p-s.tg[t])*.6)*(z-a)-(i==m.i?6:0);if(e<be){be=e;bp=p;bi=i}}m.i=bi;s.tg[t]=bp};
// الكرة قدّام رجل واحد من لاعبينه؟
const reach=(s,t)=>!!s.b&&ROWS.some(r=>r.t==t&&(s.b.y-r.y)*DIR[t]>-3&&(s.b.y-r.y)*DIR[t]<12&&men(r,s.p[t]).some(x=>Math.abs(x-s.b.x)<6.2));
return{W,H,G0,G1,R,ROWS,DIR,men,mk,step,kick,follow,reach,LV}})();
if(typeof A!='undefined')(()=>{
const{W,H,G0,G1,ROWS,DIR,men}=Fish,MX=20,MY=14,CW=W+MX*2,CH=H+MY*2,K='#140c1c',TC=[['#d8283c','#8c1430','#ff7080'],['#3070e0','#183c90','#80b0ff']];
const TCH=matchMedia('(pointer:coarse)').matches,cf=()=>({m:'1',to:5,spin:0,au:TCH?1:0,...store.get('fsh',{})});
const NM=()=>{const c=cf();return c.m=='2'?[L('الأحمر','الأحمر'),L('الأزرق','الأزرق')]:[L('إنت','أنت'),'أبو صطيف']};
const GO=['غوووول! حتى اللي برّا القهوة سمعوا.','غول! يا سلام ع هالزنود.','دخلت! والحارس عم يتفرّج.','غول! حطّوها ع حسابي.','يا عيني عليك! هي بتنحطّ بالمتحف.','غول من نص الطاولة! الله أكبر.','شو هاد! الكرة لسا عم تلفّ حول حالها.'],
 BAD=['غول علينا… الشمس كانت بعيوني.','أبو صطيف سجّل! وعم يرقص حوالين الطاولة.','نام الحارس. حدا يجبله قهوة.','ما بتنحسب! الطاولة مايلة. طيب بتنحسب.','أبو صطيف: «هيك منلعب بالحارة».'],
 ON=['هزّ إيدك، ولا تهزّ الطاولة!','اللي بيخسر بيدفع الشاي.','ركّز، الكل عم يتفرّج.'],RE=['الكرة نامت، منرميها من جديد.'],
 WN=['بطل الفيشة! الطاولة إلك لآخر السهرة.','ربحت! والخسران يدفع الشاي للكل.','كفّ! روح ع كأس العالم دغري.'],LS=['خسرت من أبو صطيف وهو حامل الصينية بالإيد التانية.','بسيطة، العصا كانت مزيّتة. مو إنت.'];
let aim=[null,null],mem=[{},{}],wait=[0,0];let id=0,s=null,say='',land=false,flash=0,shake=0,key={},ptr=new Map,sp=[0,0],over=false;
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
  for(let y=0;y<H;y+=14)r(MX,MY+y,W,14,(y/14)%2?'#1f7a38':'#237f3c');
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
  ROWS.forEach(R=>{const C=TC[R.t],D=DIR[R.t],y=MY+R.y,p=s.p[R.t],[lo,hi]=[-5,5],off=lo+(hi-lo)*p,kk=s.k[R.t],ph=kk>0?1-kk/.15:0,ext=kk>0?(ph<.25?-5*ph/.25:-5+14*Math.min(1,(ph-.25)/.35)):0;
    r(0,y-1.5,CW,3,'#0003');r(1,y-1,CW-2,2,K);r(1,y-1,CW-2,1.5,'#a8a8b8');r(1,y-1,CW-2,.5,'#f0f0f8');
    // مسكة خشب من طرف صاحبها
    const hx=R.t?0:CW-10,ho=R.t?Math.max(0,1+off*.2):off*.2;r(hx+ho*.5,y-3,10,6,K);r(hx+ho*.5+.5,y-2.5,9,5,C[0]);r(hx+ho*.5+.5,y-2.5,9,1.5,C[2]);r(hx+ho*.5+.5,y+1.5,9,1,C[1]);
    // حلقة تحت اللاعب اللي ماسكه
    const mm=aim[R.t]!=null&&mem[R.t].r==R?mem[R.t].i:-1;men(R,p).forEach((m,mi)=>{const a=MX+m;if(mi==mm){r(a-8,y-6,16,1.5,'#ffcc33');r(a-8,y+4.5,16,1.5,'#ffcc33');r(a-8,y-6,1.5,12,'#ffcc33');r(a+6.5,y-6,1.5,12,'#ffcc33')}
      // الرجل: بتطلع لقدّام وقت الشوطة
      const f=y+D*ext;r(a-3,Math.min(y,f-1.5)+2,7,Math.abs(ext)+4,'#0003');if(Math.abs(ext)>1.5){r(a-2.5,Math.min(y,f)-1,5,Math.abs(ext)+2,K);r(a-2,Math.min(y,f)-.5,4,Math.abs(ext)+1,'#e8a878')}r(a-3,f-2.5,6,5,K);r(a-2.5,f-2,5,4,'#2c2030');r(a-2.5,f+(D<0?-2:1),5,1,'#584860');
      // الكتاف والراس من فوق
      r(a-5.5,y-3.5,11,7,K);r(a-5,y-3,10,6,C[0]);r(a-5,y-3,10,1.5,C[2]);r(a-5,y+1.5,10,1.5,C[1]);r(a-5,y-1,1,2.5,'#e8a878');r(a+4,y-1,1,2.5,'#e8a878');
      r(a-2,y-2,4,4,K);r(a-1.5,y-1.5,3,3,'#4a2410');r(a-1.5,D<0?y-1.5:y+.5,3,1,'#e8a878')})});
  if(b&&b.y>-1&&b.y<H+1){const near=ROWS.some(R=>Math.abs(R.y-b.y)<5);if(near){x.globalAlpha=.55;ball();x.globalAlpha=1}}
  if(flash>0&&(flash*8|0)%2){x.globalAlpha=.28;r(MX,MY,W,H,'#ffcc33');x.globalAlpha=1}};
// ---- الشاشة
const chip=(k,v,t)=>`<button data-a="fso" data-v="${k}|${v}" aria-pressed="${String(cf()[k])==String(v)}">${t}</button>`;
const intro=()=>{id++;over=false;Core.show(()=>L('الفيشة','كرة قدم الطاولة'),()=>`<div class="play fsi"><div class="card"><div class="q_">${L('فوتبول الطاولة: عصي، وخشب، وصوت بيوصل لآخر الحارة','كرة قدم الطاولة، ضد الجهاز أو مع صديق')}</div><p>${TCH?L('حرّك إصبعك، ولاعبك بيلحقه','حرّك إصبعك فيتبعه لاعبك')+(cf().au?L('. وبيشوط لحاله لما توصله الكرة','، ويسدّد وحده عندما تصله الكرة'):L('. وانقر لتشوط','، وانقر للتسديد')):cf().m=='2'?L('الأحمر: W وS والمسافة. الأزرق: الأسهم وEnter','الأحمر: W وS والمسافة. الأزرق: الأسهم وEnter'):L('لاعبك بيلحق الماوس، والكبسة بتشوط. أو الأسهم والمسافة','لاعبك يتبع الفأرة، والنقر للتسديد. أو الأسهم والمسافة')}</p></div>
<div class="chips"><b>${L('ضد مين؟','الخصم')}</b>${chip('m','0',L('أبو صطيف النعسان','سهل'))}${chip('m','1',L('أبو صطيف','متوسط'))}${chip('m','3',L('أبو صطيف بعد القهوة','صعب'))}${chip('m','2',L('رفيقي ع نفس الجهاز','صديق على الجهاز نفسه'))}</div>
<div class="chips"><b>${L('لكم غول؟','عدد الأهداف')}</b>${chip('to',5,'5')}${chip('to',10,'10')}</div><div class="chips"><b>${L('الشوط','التسديد')}</b>${chip('au',1,L('لحاله','تلقائي'))}${chip('au',0,L('بإيدي','يدوي'))}</div><div class="chips"><b>${L('التدوير','التدوير')}</b>${chip('spin',0,L('ممنوع','ممنوع'))}${chip('spin',1,L('مسموح (ضلّك كابس)','مسموح (اضغط مطولاً)'))}</div>
<button class="pri xl" data-a="fsg">${L('يلا، ارمي الكرة!','ابدأ!')}</button></div>`,()=>{id++;Views.arcade()})};
A.fsh=intro;A.fso=v=>{const[k,x]=v.split('|');store.set('fsh',{...cf(),[k]:k=='m'?x:+x});intro()};
const bar=()=>{const n=NM().map(x=>Look.av(x,'sm')+x);return `<div class="fsb"><b style="--c:${TC[0][0]}">${n[0]} <i>${s.sc[0]}</i></b><span role="status">${say}</span><b style="--c:${TC[1][1]}"><i>${s.sc[1]}</i> ${n[1]}</b></div>`};
const hud=()=>{const e=$('.fsb');if(e)e.outerHTML=bar()};
const two=()=>cf().m=='2';
const view=()=>{const n=NM(),w=s.w;if(over)return `<div class="play"><div class="card"><small>${s.sc[0]} - ${s.sc[1]}</small><div class="big">${two()?`${L('ربح','فاز')} ${n[w]}!`:w?L('ربح أبو صطيف','فاز أبو صطيف'):L('ربحت!','فزت!')}</div><p>${say}</p></div>${two()&&Core.on?Core.awardBtns(200,L('الفيشة','كرة قدم الطاولة'),()=>intro()):''}<div class="row two"><button class="xl" data-a="fsh">${L('غيّر اللعبة','تغيير الإعدادات')}</button><button class="pri xl" data-a="fsg">${L('كمان مرة','مرة أخرى')}</button></div></div>`;
  return `<div class="play fsp">${bar()}<div class="fsw"><canvas id="fc" aria-label="${L('طاولة الفيشة','طاولة كرة القدم')}"></canvas></div>${two()?'':`<div class="fsd"><div class="fsm"><i></i><span>${L('حرّك إصبعك هون','حرّك إصبعك هنا')}</span><i></i></div>${cf().au&&!cf().spin?'':`<button class="pri xl fsk" data-fk="0">${L('شوط!','سدّد!')}</button>`}</div>`}</div>`};
const show=()=>Core.show(()=>L('الفيشة','كرة قدم الطاولة'),view,()=>intro());
const end=t=>{const c=cf(),lv={0:0,1:1,3:2}[c.m];say=two()?pick(WN):pick(t?LS:WN);Core.snd(t&&!two()?'no':'win');if(!two()&&!t){Core.award(Core.T(),[100,200,300][lv],L('الفيشة','كرة قدم الطاولة'));const b=store.get('best',{}),d=(lv+1)*100+(s.sc[0]-s.sc[1])*10;if(d>(b.fsh||0)){b.fsh=d;store.set('best',b)}}if(!two())Core.nextTurn();const me=id;setTimeout(()=>{if(me!=id||Core.open!='arcade')return;id++;over=true;show()},1300)};
A.fsg=()=>{Core.stop();const me=++id,c=cf();over=false;key={};ptr.clear();aim=[null,null];mem=[{},{}];wait=[0,0];flash=shake=0;s=Fish.mk({to:c.to,spin:c.spin,ai:{0:0,1:1,3:2}[c.m]??null});say=pick(ON);show();let t0=performance.now(),acc=0;
  const fr=t=>{if(me!=id||Core.open!='arcade')return;const e=$('#fc');if(!e)return;const dt=Math.min(.05,(t-t0)/1000);t0=t;const wide=innerWidth>innerHeight;if(wide!=land||!e.dataset.o){land=wide;e.dataset.o=1;$('.fsp').classList.toggle('land',land)}
    acc+=dt;flash=Math.max(0,flash-dt);shake=Math.max(0,shake-dt);const one=!two(),dn=k=>key[k]?1:0;
    const a0=dn('KeyS')+dn('KeyD')*!land-dn('KeyW')-dn('KeyA')*!land+(one?dn('ArrowDown')+dn('ArrowRight')*!land-dn('ArrowUp')-dn('ArrowLeft')*!land:0),a1=one?0:dn('ArrowDown')+dn('ArrowRight')*!land-dn('ArrowUp')-dn('ArrowLeft')*!land;
    if(a0)aim[0]=null;if(a1)aim[1]=null;const au=c.au,hu=one?[0]:[0,1];for(const t of hu){if(aim[t]!=null)Fish.follow(s,t,aim[t],mem[t]);if(au){wait[t]=Fish.reach(s,t)?wait[t]+dt:0;if(wait[t]>.07&&Fish.kick(s,t))wait[t]=0}}
    if(a0)s.tg[0]=Math.max(0,Math.min(1,s.tg[0]+Math.sign(a0)*dt*2.6));if(a1)s.tg[1]=Math.max(0,Math.min(1,s.tg[1]+Math.sign(a1)*dt*2.6));
    while(acc>=1/240){acc-=1/240;Fish.step(s,1/240)}
    let wl=0;for(const[k,p]of s.ev.splice(0)){if(k=='kick')knock(150,.09,.07);else if(k=='tok')knock(320,.05,.04);else if(k=='wall'){if(!wl++)knock(420,.025,.03)}else if(k=='re'){say=pick(RE);hud()}else if(k=='goal'){flash=1;shake=.35;say=pick(p&&!two()?BAD:GO);hud();if(s.w==null)Core.snd(p&&!two()?'no':'ok')}else if(k=='win')end(p)}
    paint(e);requestAnimationFrame(fr)};requestAnimationFrame(fr)};
// ---- التحكّم
const shoot=t=>{if(!s||over||Core.open!='arcade')return;s.hold[t]=.001;Fish.kick(s,t)},rel=t=>{if(s)s.hold[t]=0};
const at=e=>{const c=$('#fc'),b=c.getBoundingClientRect();let X=(e.clientX-b.left)/b.width,Y=(e.clientY-b.top)/b.height;return land?{x:Y*CW-MX,y:(1-X)*CH-MY}:{x:X*CW-MX,y:Y*CH-MY}};
const live=()=>s&&!over&&Core.open=='arcade'&&$('#fc');
// اللاعب بيروح لعند الإصبع وين ما كان ع الصفحة، فالإصبع بيقدر يضل تحت الطاولة وما يغطّي الكرة
document.addEventListener('pointerdown',e=>{if(!live())return;const k=e.target.closest?.('[data-fk]');if(k){e.preventDefault();ptr.set(e.pointerId,{t:0,btn:1});shoot(0);return}if(!e.target.closest?.('.fsp'))return;e.preventDefault();const p=at(e),t=two()&&p.y<H/2?1:0;
  if(e.pointerType=='mouse'&&!two()){ptr.set(e.pointerId,{t,btn:1});aim[0]=p.x;shoot(0);return}
  // إصبع تاني لنفس اللاعب = شوطة
  if([...ptr.values()].some(q=>q.t==t&&!q.btn)){ptr.set(e.pointerId,{t,btn:1});shoot(t);return}
  aim[t]=p.x;ptr.set(e.pointerId,{t,x:p.x,y:p.y,sx:p.x,sy:p.y,at:performance.now()})});
document.addEventListener('pointermove',e=>{if(!live())return;const q=ptr.get(e.pointerId);if(e.pointerType=='mouse'&&!two()){if(e.target.closest?.('.fsp'))aim[0]=at(e).x;return}if(!q||q.btn)return;const p=at(e);q.x=p.x;q.y=p.y;aim[q.t]=p.x});
const up_=e=>{const q=ptr.get(e.pointerId);if(!q)return;ptr.delete(e.pointerId);if(!s)return;if(!q.btn&&live()&&e.type=='pointerup'&&performance.now()-q.at<230&&Math.hypot(q.x-q.sx,q.y-q.sy)<7)shoot(q.t);rel(q.t)};
addEventListener('pointerup',up_);addEventListener('pointercancel',up_);
const KS=e=>e.code=='Space'?0:/^(Numpad)?Enter$/.test(e.code)?(two()?1:0):null;
addEventListener('keydown',e=>{if(!live()||e.ctrlKey||e.metaKey||e.altKey)return;const k=KS(e);if(/^Arrow/.test(e.code)||k!=null){if(k!=null&&e.target.closest?.('button:not([data-fk])'))return;e.preventDefault()}if(e.repeat)return;key[e.code]=1;if(k!=null)shoot(k)});
addEventListener('keyup',e=>{delete key[e.code];const k=KS(e);if(k!=null)rel(k)});addEventListener('blur',()=>{key={};if(s)s.hold=[0,0]});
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
