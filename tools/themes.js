// حلّة كل بلد: الحيط والسقف والبلاط والأرض، والمنظر ورا البحرة والشبابيك. الأغراض ذاتها بكل البلاد.
// tools/build.js بيرسمها لـ art/cafe-<id>.png. الشام هي الأصل وما إلها شي هون.
const XCOL=['#ff00ff','#f0b878','#d89858','#b87840','#d8d0b8','#b8ac90','#988c74','#5a5260','#706878','#f4b0a0','#7c5c98','#3c3068','#3898c0','#1c6890','#a0b070','#6c8048','#f4f0e8','#d8dce0','#88c0d8','#5898b8','#c89468','#a87048','#e0b088','#a8b0b8'];
// هدوء الحيطان والأرض: 0 متل زمان، و1 لون سادة. لترجّعها حطّها 0 وشغّل build.js وmajlis.js من جديد
const CALM=.62;
// بيقرّب ألوان النقشة من بعضها ومن لون كلسي فاتح، والأغراض ما بتنلمس. COL مصفوفة [r,g,b] وبتكبر
const calmer=COL=>{if(!CALM)return t=>t;const mix=(a,b,k)=>a.map((v,i)=>Math.round(v+(b[i]-v)*k)),seen=new Map();
  const one=(f,k,y0,y1)=>{const m=[0,0,0];let n=0;for(let y=y0;y<y1;y++)for(let x=0;x<264;x+=3){const c=COL[f(x,y,4)];if(c){n++;c.forEach((v,i)=>m[i]+=v)}}const av=m.map(v=>v/n),base=mix(av,[250,236,206],av[0]+av[1]+av[2]<330?.16:.42),own=new Map();
    return(x,y,l)=>{const i=f(x,y,l);if(i==null||i<0||!COL[i])return i;let q=own.get(i);if(q==null){const c=mix(COL[i],base,k),h=c.join();q=seen.get(h);if(q==null){q=COL.length;COL.push(c);seen.set(h,q)}own.set(i,q)}return q}};
  return t=>({...t,top:one((x,y)=>t.top(x,y),CALM*.55,6,22),wall:one((x,y,l)=>t.wall(x,y,l),CALM,23,120),dado:one((x,y)=>t.dado(x,y),CALM*.9,180,210),floor:one((x,y)=>t.floor(x,y),CALM,213,290)})};
const TOWNS=(()=>{
const rnd=n=>{const v=Math.sin(n*127.1)*43758.5;return v-Math.floor(v)},rn=(x,y)=>rnd(x*12.9+y*78.2),abs=Math.abs,fl=Math.floor,B=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]],dz=(x,y)=>B[y&3][x&3]/16;
// مداميك حجر: كل صف [عرض، غامق، وسط، فاتح، كحلة]
const stone=(rows,h=15,o={})=>(x,y,l)=>{const row=fl((y-23)/h),t=(y-23)%h,[bw,a,m,z,j]=rows[row%rows.length],off=(row%2)*(bw>>1)+fl(rnd(row+(o.s||0))*10),bx=fl((x+off)/bw),jx=(x+off)%bw,k=l+(rnd(bx*7+row*31)-.5)*5,b=B[y&3][x&3];
  if(t==h-1||jx==0)return j;if(o.hi&&(t==0||jx==1))return z;if(o.pock&&rn(x,y)>.985)return a;if(o.st&&Math.sin(x*.07+row*2.1)+Math.sin(y*.09+x*.031)+rn(x>>2,y>>1)*.5>1.85)return o.st;return k>b*.8+3?z:k>-b*.5-1.5?m:a};
// كلسة: لون سادة بضو الفوانيس وتقشير خفيف
const plaster=(a,m,z,crk,under)=>(x,y,l)=>{const n=Math.sin(x*.071+y*.05)+Math.sin(x*.031-y*.09+2)+Math.sin(x*.19+y*.13)*.35,b=B[y&3][x&3];if(under!=null){const g=Math.sin(x*.043+1)+Math.sin(y*.083+x*.019)+Math.sin(x*.27+y*.11)*.22+Math.sin(y*.41-x*.17)*.2+(rn(x>>1,y>>1)-.5)*.16;if(g>1.72)return g<1.8?crk:(y%7==0||(x+fl(y/7)*6)%13==0)?24:under}if(rn(x>>1,y)>.992)return crk;return l>b*.8+4?z:l>-b*.5-2?m:a};
// شريط السقف (5..22) إطاره واحد وحشوته لكل بلد
const band=(f,e=19)=>(x,y)=>y<5?14:y<7?e:y==22?0:y==7||y==21?e:f(x,y-14);
// حاشية الحيط (175..212)
const dado=f=>(x,y)=>y==177||y==212?0:y<178||y>209?1:f(x,y-194);
// بلاط أرض w×h بكحلة
const tiles=(w,h,j,f)=>(x,y)=>{const Y=y-213,X=x%w,V=Y%h;let c=(X==0||V==0)?j:f(X-(w>>1),V-(h>>1),fl(x/w),fl(Y/h),x,y);return c};
// لوحة رسم زغيرة للمناظر
const pad=(w,h)=>{const g=new Int16Array(w*h).fill(0);const P=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<w&&y<h)g[y*w+x]=c},R=(x,y,W,H,c)=>{for(let j=0;j<H;j++)for(let i=0;i<W;i++)P(x+i,y+j,c)};
  return{w,h,g,P,R,at:(x,y)=>x<0||y<0||x>=w||y>=h?0:g[y*w+x],
  sky(cs,H){for(let y=0;y<H;y++)for(let x=0;x<w;x++){const t=y/H*(cs.length-1),i=fl(t);P(x,y,t-i>dz(x,y)*.9+.05?cs[Math.min(i+1,cs.length-1)]:cs[i])}for(let y=fl(H);y<h;y++)R(0,y,w,1,cs[cs.length-1])},
  disc(cx,cy,r,c,ry=r){for(let y=-ry;y<=ry;y++)for(let x=-r;x<=r;x++)if((x/r)**2+(y/ry)**2<=1.05)P(cx+x,cy+y,c)},
  // تلّة: ارتفاع لكل عمود
  hill(f,c,d,z){for(let x=0;x<w;x++){const t=Math.round(f(x));for(let y=t;y<h;y++)P(x,y,y==t&&z!=null?z:rn(x,y)>.86?d:c)}},
  // عمود بضو وظل وتاج
  col(x,y,W,H,c,d,z){this.R(x,y,W,H,c);this.R(x,y,1,H,z);this.R(x+W-1,y,1,H,d);this.R(x-1,y,W+2,2,z);this.R(x-1,y+2,W+2,1,d);this.R(x-1,y+H-2,W+2,2,c)},
  arch(x,y,W,H,c){const r=W/2;for(let j=0;j<H;j++)for(let i=0;i<W;i++)if(j>=r||Math.hypot(i+.5-r,j+.5-r)<=r)P(x+i,y+j,c)},
  dome(cx,y,r,c,d,z){for(let j=-r;j<=0;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r+r*.6)P(cx+i,y+j,i<-r*.35?z:i>r*.4?d:c)},
  minar(x,y,H,c,d,z,top){R(x,y,5,H,c);R(x,y,1,H,z);R(x+4,y,1,H,d);R(x-1,y,7,2,z);R(x-1,y+2,7,1,d);R(x+1,y-6,3,6,c);R(x+3,y-6,1,6,d);R(x+1,y-8,3,2,top);P(x+2,y-9,top);P(x+2,y-10,5);P(x+2,y-11,5)},
  palm(x,y,H){for(let i=0;i<H;i++){P(x+fl(Math.sin(i/9)*1.5),y-i,i%3?43:13);P(x+1+fl(Math.sin(i/9)*1.5),y-i,13)}const tx=x+fl(Math.sin(H/9)*1.5),ty=y-H;for(const [a,l] of [[-2.9,11],[-2.4,10],[-1.9,8],[-1.2,8],[-.7,10],[-.2,11],[.3,8],[2.8,8]])for(let i=0;i<l;i++){const X=tx+Math.cos(a)*i,Y=ty+Math.sin(a)*i*.8+i*i*.055;P(X,Y,10);P(X,Y+1,11);if(i>2&&i%2)P(X,Y+2,11)}R(tx-2,ty+1,2,3,6);R(tx+2,ty+1,2,3,6)},
  tree(cx,cy,r,c,d,z){for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++){const q=Math.hypot(x,y*1.2)+rn(cx+x,cy+y)*1.8;if(q<=r+.6)P(cx+x,cy+y,y<-r*.25&&x<r*.3?(rn(x+cx,y)>.4?z:c):y>r*.35||x>r*.6?d:c)}},
  cloud(x,y,c){R(x,y,14,2,c);R(x+3,y-2,7,2,c);R(x+5,y-3,3,1,c)},
  water(y,H,c,d,z){for(let j=0;j<H;j++)for(let x=0;x<w;x++){const n=rn(x>>2,j+y);P(x,y+j,n>.9?z:n<.14?d:c)}}}};
// حبال مدلّاة: f(put,x,len)
const hang=(step,min,rng,f)=>(put,w)=>{for(let x=8;x<w-8;x+=step){const n=rnd(x*3.7);if(n<.35)continue;f(put,x,min+fl(rnd(x*1.3)*rng))}};
const vine=(leaf,dark,fr,frd)=>hang(13,8,14,(p,x,n)=>{for(let y=0;y<n;y++){const X=x+Math.round(Math.sin(y/4+x)*2);p(X,23+y,13);if(y%4==1)for(const [i,j] of [[1,0],[2,0],[3,0],[2,-1],[2,1],[1,1]])p(X+i,23+y+j,j>0?dark:leaf);if(y%4==3)for(const [i,j] of [[-1,0],[-2,0],[-3,0],[-2,-1],[-2,1]])p(X+i,23+y+j,j>0?dark:leaf)}
  if(fr!=null&&rnd(x*9)>.4)[[0,5],[0,5],[1,3],[1,3],[2,1]].forEach(([o,k],j)=>{for(let i=0;i<k;i++)p(x-2+o+i,23+n+j,(i+j)%3?fr:frd)})});
const T={};
// ---------- حلب: الحجر الأشهب، والقلعة ع تلّتها ----------
T.halab={n:'حلب',tint:['#4a4436','#3a3428'],door:null,arch:{1:44,25:43},
 top:band((x,Y)=>{const X=abs(x%22-11),y=abs(Y),m=X+y*1.4;return m<2?5:m<4?2:m<6?1:X>9&&y<2?5:(X+y)%5==0?19:11}),
 wall:stone([[37,45,44,1,46],[29,46,45,44,46],[41,45,44,1,46]],15,{hi:1}),
 dado:dado((x,y)=>{const X=x%32-16,u=abs(X),v=abs(y),m=Math.max(u,v),q=u+v;if(v>13)return (x>>1)%2?19:13;return q<3?2:q<5?5:(abs(q-10)<1.1||(abs(m-8)<1&&q<14))?1:q<9?27:abs(u-v)<1.1&&q>12?19:u>14||v>12?13:12}),
 floor:tiles(36,29,46,(u,v,i,j,x,y)=>{const q=abs(u)/18+abs(v)/14.5,m=Math.max(abs(u)/18,abs(v)/14.5);return m>.9?44:m>.76?25:(i+j)%2?(q<.3?2:q<.75?19:q<.86?1:25):(m<.2?1:m<.36?25:q<.95?44:19)}),
 hang:vine(10,11,50,51),
 // القلعة من جنب الخندق: بلوك المدخل المربّع فوق السفح الأبيض، الجسر ع قناطره العالية، وبرج البوابة لحاله ع الطرف
 view(){const p=pad(100,134),st=(x,y,[l,m,d,j],o=0)=>{const r=fl((y+o)/4),t=(y+o)%4,w=x+(r%2)*4+r*3,n=rn(fl(w/7)*5+1,r*3);p.P(x,y,t==3?j:w%7==0?(n>.5?j:m):n>.78?l:n<.2?d:m)};
  const F=[1,44,38,39],SD=[39,22,22,24],T=[1,44,38,45];
  p.sky([58,58,18],100);p.cloud(70,24,1);p.cloud(61,44,1);p.cloud(6,20,1);
  // سور القلعة عم يبعد لليسار
  for(let x=0;x<12;x++)for(let y=fl(45+(12-x)*.3)-(x>2&&x<7?4:0);y<72;y++)st(x,y,F);for(let x=0;x<12;x+=4)p.R(x,fl(43+(12-x)*.3)-(x>2&&x<7?4:0),2,2,44);
  // السفح: عشب يابس فوق، وتلبيس حجر أبيض تحت لقعر الخندق
  const sl=x=>x<10?58+x*.3:x<50?61+(x-10)*.3:73+(x-50)*2.3;
  for(let x=0;x<76;x++)for(let y=fl(sl(x));y<112;y++){const n=rn(x,y),g=y<sl(x)+(x<34?9-x*.2+Math.sin(x/3)*1.5:1.5);p.P(x,y,g?(n>.82?24:n<.2?23:n<.3?47:42):n>.985?46:(y+fl(x*.45))%6==0?(n>.3?38:44):(x+fl((y+fl(x*.45))/6)*5)%11==0&&n>.35?38:n>.93?39:n<.1?44:1)}
  // بلوك المدخل: جنب بالظل ووش بالضو
  const tL=x=>25+(24-x)*.34,tR=x=>25+(x-24)*.1;
  for(let x=9;x<24;x++)for(let y=Math.round(tL(x));y<=Math.round(62+(x-9)*.55);y++)st(x,y,SD,Math.round((24-x)*.3));
  for(let x=24;x<56;x++)for(let y=Math.round(tR(x));y<=Math.round(71+(x-24)*.09);y++)st(x,y,F,60-Math.round((x-24)*.1));
  for(let x=9;x<24;x+=4)p.R(x,Math.round(tL(x))-2,2,3,22);for(let x=25;x<56;x+=4)p.R(x,Math.round(tR(x))-2,2,3,44);
  for(let y=24;y<71;y++){p.P(24,y,1);p.P(23,y,24);p.P(55,y,39)}
  // شبابيكه وبلكوناته المعلّقة
  for(const [x,y] of [[12,36],[18,34],[13,46],[19,45]])p.R(x,y,1,3,25);
  for(const x of [28,34,47,52]){p.R(x,31+(x>40?1:0),2,3,25)}for(const x of [28,33,48,52])p.R(x,40+(x>40?1:0),1,2,25);
  p.R(37,28,7,12,39);p.R(38,29,5,10,44);p.arch(39,30,3,4,25);p.R(39,35,3,3,25);p.P(40,35,1);p.P(40,36,1);p.P(40,37,1);
  for(const [x,y,c,d] of [[10,55,39,24],[15,54,39,24],[20,53,39,24],[26,49,1,22],[31,49,1,22],[47,51,1,22],[52,51,1,22]]){p.R(x,y,4,4,c);p.R(x+1,y+1,1,2,25);p.P(x,y+4,d);p.P(x+3,y+4,d);p.P(x+1,y+5,d);p.R(x,y-1,4,1,d)}
  // قوس المدخل العالي
  p.arch(35,43,11,31,39);p.arch(36,44,9,30,22);p.arch(37,45,8,29,25);p.arch(39,51,5,23,14);p.R(38,64,7,1,24);p.arch(39,66,4,8,0);
  // الجسر: سطحه نازل شوي، وتحته قناطر عالية
  const dk=x=>72+(x-46)*.22;for(let x=46;x<80;x++){const y=Math.round(dk(x)),e=x<76?Math.min(108,sl(x)+2):108;for(let j=y;j<e;j++)st(x,j,T);p.P(x,y-1,1);p.P(x,y+3,39)}
for(const x of [53,59,65,72]){const y=Math.round(dk(x))+6;for(let Y=y;Y<108;Y++)for(let u=0;u<5;u++){if(Y==y&&(u==0||u==4)||Y>=sl(x+u))continue;p.P(x+u,Y,u==0?24:u==1&&Y<104?22:Y<100?18:Y<104?10:11)}p.R(x,y-1,5,1,22);for(let Y=y+1;Y<Math.min(108,sl(x-1));Y++)p.P(x-1,Y,1)}
  // درج السترة الطالع ع البرج
  for(const [x,y] of [[71,73],[74,69],[77,64]])for(let i=0;i<4;i++)for(let j=y;j<80;j++)st(x+i,j,T);for(const [x,y] of [[71,73],[74,69],[77,64]])p.R(x,y,3,1,1);
  // برج البوابة البرّاني
  for(let y=54;y<110;y++){const k=y>92?fl((y-92)/7):0;for(let x=80-k;x<96+k;x++)st(x,y,x>91?SD:F)}for(let y=54;y<110;y++)p.P(80-(y>92?fl((y-92)/7):0),y,1);
  p.R(79,53,18,2,44);p.R(92,53,5,2,22);for(let x=79;x<96;x+=4)p.R(x,50,3,3,x>90?22:44);
  p.R(83,60,2,3,25);p.R(89,60,2,3,25);p.R(94,61,1,3,25);p.R(84,68,5,4,1);p.R(85,69,1,2,25);p.R(87,69,1,2,25);p.P(84,72,22);p.P(86,72,22);p.P(88,72,22);p.R(86,80,1,4,25);p.R(86,92,1,4,25);
  for(let x=96;x<100;x++)for(let y=86;y<110;y++)st(x,y,SD);p.arch(97,92,5,18,25);
  // قعر الخندق وحفّته
  for(let x=50;x<100;x++)for(let y=108;y<116;y++)p.P(x,y,rn(x,y)>.7?48:rn(y,x)>.8?10:47);
  p.R(0,112,100,22,45);p.R(0,112,100,2,1);p.R(0,114,100,1,46);for(let x=2;x<100;x+=6){p.R(x,115,3,5,44);p.R(x+2,115,1,5,46)}p.R(0,120,100,2,44);p.R(0,122,100,1,46);for(let y=123;y<134;y++)for(let x=0;x<100;x++)if(rn(x,y)>.85)p.P(x,y,46);
  p.tree(7,107,7,11,9,10);p.R(6,113,2,7,13);
  return p},
 pane(){const p=pad(25,44);p.sky([58,18,1],30);p.minar(5,14,30,44,46,1,44);p.R(12,26,13,20,45);p.R(12,24,13,2,1);p.dome(18,24,5,44,46,1);p.arch(16,31,5,9,25);return p}};
// ---------- حمص: حجر أسود وكحلة بيضا، وجامع خالد بقببه الفضّية ----------
T.homs={n:'حمص',tint:['#2c2c3c','#1c1c28'],door:null,arch:{1:1,25:25},
 top:band((x,Y)=>{const X=x%16,y=abs(Y);return y>5?(x>>1)%2?1:25:abs(X-8)+y<3?5:abs(X-8)+y<6?1:25}),
 wall:stone([[31,26,25,47,45],[25,26,25,47,45],[37,26,47,48,45]],13,{pock:1,s:5}),
 dado:dado((x,y)=>{const X=x%20-10,q=abs(X)+abs(y%20-(y<0?-10:10));return abs(y)<1?25:q<3?2:q<5?1:q<7?25:q<9?1:q<11?45:25}),
 floor:tiles(30,29,26,(u,v,i,j,x,y)=>{const q=abs(u)/15+abs(v)/14.5;return (i+j)%2?(q<.35?25:q<.5?1:rn(x,y)>.93?39:38):(q<.35?1:q<.5?25:rn(x,y)>.93?48:47)}),
 hang:vine(10,11,2,3),
 view(){const p=pad(100,134);p.sky([53,58,49],80);p.hill(x=>84+Math.sin(x/11)*2,55,11,54);p.cloud(6,20,49);p.cloud(70,16,1);
  p.minar(13,26,70,44,46,1,63);p.minar(82,26,70,44,46,1,63);p.R(12,46,7,2,25);p.R(81,46,7,2,25);
  p.dome(29,68,9,63,16,15);p.dome(71,68,9,63,16,15);p.R(40,48,20,8,44);for(let x=42;x<59;x+=4)p.arch(x,50,2,5,21);p.dome(50,48,13,63,16,15);p.R(50,30,1,5,5);
  p.R(16,68,68,34,44);for(let y=70;y<100;y+=6)p.R(16,y,68,3,25);p.R(16,66,68,2,1);
  for(const x of [20,30,62,72]){p.arch(x-1,76,9,26,1);p.arch(x,78,7,24,21)}p.arch(40,58,20,44,1);p.arch(42,61,16,41,25);p.arch(45,72,10,30,13);p.R(49,72,1,30,19);
  p.R(0,102,100,32,55);for(let y=102;y<134;y++)for(let x=0;x<100;x++)if(rn(x,y)>.75)p.P(x,y,11);p.R(38,102,24,32,45);for(const x of [6,94])p.tree(x,94,8,11,9,10);return p},
 pane(){const p=pad(25,44);p.sky([53,58,49],34);p.R(0,30,25,14,25);p.R(0,34,25,2,1);p.R(0,40,25,2,1);p.dome(10,30,8,63,16,15);p.minar(18,14,30,44,46,1,63);return p}};
// ---------- حماة: النواعير ع العاصي ----------
const noria=(p,cx,cy,r)=>{for(let y=-r-1;y<=r+1;y++)for(let x=-r-1;x<=r+1;x++){const d=Math.hypot(x,y),a=((Math.atan2(y,x)/Math.PI*8+16)%1);if(d<=r+.5&&d>r-1.6)p.P(cx+x,cy+y,12);else if(abs(d-r*.72)<.8||abs(d-r*.45)<.7)p.P(cx+x,cy+y,13);else if(d<r-1&&(a<.9/Math.max(1.5,d*.39)||a>1-.4/Math.max(1.5,d*.39)))p.P(cx+x,cy+y,12)}
  for(let i=0;i<24;i++){const a=i*Math.PI/12;p.R(cx+Math.cos(a)*(r+1)-1,cy+Math.sin(a)*(r+1)-1,2,2,i%2?13:43)}p.disc(cx,cy,3,13);p.P(cx,cy,5)};
T.hama={n:'حماة',tint:['#1c4a40','#123830'],door:null,arch:{1:1,25:47},
 top:band((x,Y)=>{const w=Math.sin(x*.26)*3;return abs(Y-w)<1.3?1:Y>w?52:abs(Y+3-w)<.8?18:29}),
 wall:stone([[47,45,44,1,46],[33,25,47,48,26],[39,43,42,41,43],[33,25,47,48,26]],12),
 dado:dado((x,y)=>{const X=x%34-17,d=Math.hypot(X,y),a=((Math.atan2(y,X)/Math.PI*4+8.5)%1);return d<2.5?5:d<13&&d>10.8?12:d<10.8&&(abs(d-6.5)<.7||abs(a-.5)<.9/d)?12:d<11?1:y>8+Math.sin(x*.37)*1.5?52:y>6+Math.sin(x*.37)*1.5?18:d<15&&abs(a-.5)<.25?12:7}),
 floor:tiles(40,29,46,(u,v,i,j,x,y)=>{const z=abs(((x%20)+20)%20-10);const q=(y-213+z)%12;return q<4?1:q<6?25:q<10?38:45}),
 hang:hang(9,16,22,(p,x,n)=>{for(let y=0;y<n;y++){const X=x+Math.round(Math.sin(y/9+x)*1.4);p(X,23+y,55);if(y%3==1){p(X+1,23+y,54);p(X+1,24+y,10)}if(y%3==2){p(X-1,23+y,54);p(X-1,24+y,11)}}}),
 view(){const p=pad(100,134);p.sky([17,18,1],66);p.hill(x=>70+Math.sin(x/12)*3,54,55,10);p.cloud(12,20,1);p.cloud(62,28,1);p.tree(8,66,14,11,9,10);p.tree(92,68,13,11,9,10);p.tree(78,72,9,10,11,54);
  p.minar(84,34,40,44,46,1,44);p.dome(74,62,6,44,46,1);p.R(66,62,20,14,44);
  // قناطر المي
  p.R(56,60,44,5,45);p.R(56,59,44,1,18);p.R(56,64,44,26,44);for(let x=60;x<100;x+=13)p.arch(x,69,9,22,8);for(let y=66;y<90;y+=5)for(let x=57;x<100;x+=7)p.P(x,y,46);
  p.R(0,86,100,5,46);p.water(90,44,52,53,18);
  noria(p,32,60,33);p.R(29,60,7,34,45);p.R(35,60,1,34,46);p.R(26,90,13,5,46);noria(p,80,82,13);
  for(let i=0;i<26;i++)p.P(8+rnd(i)*50,92+rnd(i+9)*6,1);p.water(96,38,52,53,18);for(let x=6;x<60;x+=3)if(rnd(x)>.3)p.R(x,95+fl(rnd(x+3)*3),3,1,1);return p},
 pane(){const p=pad(25,44);p.sky([17,18,1],30);p.tree(20,26,8,11,9,10);p.water(34,10,52,53,18);noria(p,10,26,12);return p}};
// ---------- الساحل: اللاذقية وطرطوس وأرواد ----------
T.sahel={n:'الساحل',tint:['#0c4c6c','#083850'],door:{12:59,28:53,13:21,27:52},arch:{1:56,25:52},
 top:band((x,Y)=>{const X=x%12-6;return (abs(X)+abs(Y)*.9)%6<1?22:Y>3&&abs(X)<2?6:53},22),
 wall:plaster(57,56,1,57,22),
 dado:dado((x,y)=>{const X=(x+(y>0?14:0))%28-14,Y=y>0?y-8:y+8,d=Math.hypot(X,Y*1.1);if(abs(y)<1)return 21;return d<2?5:d<4?1:d<7.5?52:d<9.3?1:d<12?29:d<13.2?1:17}),
 floor:tiles(28,29,45,(u,v,i,j,x,y)=>{const q=abs(u)/14+abs(v)/14.5;return (i+j)%2?(rn(x,y)>.9?45:44):q<.25?5:q<.55?52:q<.7?1:q<.95?58:1}),
 hang:(put,w)=>{for(let x=0;x<w;x++){const s=x%93,d=12+Math.round(14*Math.sin(s/93*Math.PI));for(let y=0;y<d;y++)if((x+y)%5==0||(x-y+500)%5==0)put(x,23+y,y>d-2?43:22);if(s%19==9)for(let j=-1;j<=2;j++)for(let i=-1;i<=1;i++)put(x+i,23+d+j,i<0?31:x%2?2:6)}},
 view(){const p=pad(100,134);p.sky([17,58,18,1],64);p.disc(74,22,8,36);p.disc(74,22,6,5);p.cloud(12,20,1);p.cloud(36,30,1);p.water(62,72,52,53,18);p.R(0,62,100,1,18);
  // أرواد وقلعتها
  p.R(20,52,46,11,23);p.R(20,60,46,3,24);p.R(34,42,20,12,41);p.R(50,42,4,12,42);for(let x=34;x<54;x+=4)p.R(x,40,2,2,41);p.arch(41,47,5,7,13);for(const [x,h,c] of [[22,5,1],[28,7,44],[55,6,1],[61,4,49]]){p.R(x,54-h,6,h+4,c);p.P(x+2,55-h+1,21);p.P(x+4,55-h+3,21)}p.minar(29,38,12,44,46,1,44);
  // فلوكة بشراعها
  for(let y=0;y<30;y++)p.R(78-fl(y*.5),68+y-8,fl(y*.5),1,y%8<1?57:56);for(let y=0;y<24;y++)p.R(80,66+y,fl(y*.42),1,1);p.R(79,58,1,34,13);p.R(64,92,32,2,1);for(let y=0;y<6;y++)p.R(65+y,94+y,30-2*y,1,y<2?2:29);
  for(const [x,y] of [[14,34],[22,38],[48,22],[90,42]]){p.P(x-2,y-1,25);p.P(x-1,y,25);p.P(x,y+1,25);p.P(x+1,y,25);p.P(x+2,y-1,25)}
  for(let y=112;y<134;y++)for(let x=0;x<100;x++){const s=114+Math.sin(x/8)*2;if(y>s)p.P(x,y,rn(x,y)>.9?24:23);else if(y>s-2)p.P(x,y,1)}
  for(let y=0;y<4;y++)p.R(8+y,106+y,22-2*y,1,y?7:1);return p},
 pane(){const p=pad(25,44);p.sky([17,58,18],26);p.water(26,18,52,53,18);p.disc(18,11,3,5);for(let y=0;y<14;y++)p.R(12-fl(y*.5),14+y,fl(y*.5),1,1);p.R(12,13,1,17,13);p.R(5,30,14,1,1);p.R(6,31,12,2,2);return p}};
// كنيسة قلب لوزة من الزاوية، ماشية ع صورتها: برج يسار مكسور، برج يمين أعلى، الباب المقوّس بينهن، وحيطها الطويل عم يبعد
const lozeh=(P,x0,y0,k)=>{const I=(g,x,y)=>{let c=false;for(let i=0,j=g.length-1;i<g.length;j=i++){const[a,b]=g[i],[d,e]=g[j];if((b>y)!=(e>y)&&x<(d-a)*(y-b)/(e-b)+a)c=!c}return c},
  LT_=[[42,296],[50,146],[56,108],[70,92],[72,86],[139,77],[144,88],[152,98],[150,128],[133,142],[140,166],[127,192],[136,216],[134,297]],LI=[[144,92],[154,98],[153,146],[166,166],[172,292],[130,296],[126,192],[140,166],[133,142],[150,128]],
  NV=[[154,97],[182,101],[250,137],[266,136],[266,100],[290,96],[292,70],[308,69],[320,95],[320,294],[165,294]],RT=[[318,28],[357,20],[371,38],[370,62],[380,306],[302,300],[304,182],[320,96]],SD=[[366,28],[384,68],[385,122],[438,192],[440,262],[379,306],[369,62]],BS=[[36,294],[382,300],[444,258],[444,268],[384,312],[36,306]],
  box=(x,y,a,b,w,h)=>x>=a&&x<a+w&&y>=b&&y<b+h,ar=(x,y,a,b,w,h)=>box(x,y,a,b,w,h)&&(y>b+w/2||Math.hypot(x-a-w/2,y-b-w/2)<w/2);
  const W=1/k;for(let Y=0;Y<320*k;Y++)for(let X=0;X<460*k;X++){const x=(X+.5)*W,y=(Y+.5)*W,z=I(BS,x,y)?5:I(RT,x,y)?4:I(SD,x,y)?3:I(LT_,x,y)?1:I(LI,x,y)?2:I(NV,x,y)?6:0;if(!z)continue;
    const o=n=>P(x0+X,y0+Y,n),sh=z==3||z==2,Yq=z==3?Y+(X-370*k)*-.55:Y,row=fl(Yq/3.4),j=Yq-row*3.4<1||(X+row*5+fl(rnd(row)*4))%9==0,n=rnd(fl((X+row*5)/9)*3+row*17),warm=y>232&&rn(X>>2,Y>>1)>.62;
    // الفتحات
    if(z==1&&(box(x,y,79,111,11,21)||box(x,y,94,109,10,21)||box(x,y,76,167,11,22)||box(x,y,91,166,11,22)||ar(x,y,68,212,13,34)||ar(x,y,90,210,13,35)))return_(o);
    else if(z==6&&(ar(x,y,210,182,30,18)||box(x,y,207,222,38,54)||box(x,y,254,214,26,48)||box(x,y,188,118,8,14)||box(x,y,204,124,8,14)||box(x,y,220,131,8,12)))return_(o);
    else if(z==6&&(Math.abs(Math.hypot(x-225,y-206)-26)<5&&y<206||box(x,y,198,206,54,9)))o(1);
    else if(z==2&&box(x,y,140,238,16,38))return_(o);
    else if(z==3&&(ar(x,y,397,186,8,22)||ar(x,y,411,198,7,20)||ar(x,y,424,208,6,18)))return_(o);
    else if(z==4&&box(x,y,331,54,10,18))return_(o);
    // الأفاريز: خط ضو وتحته ظل
    else if(z==1&&(y<98-(x-70)*.13||Math.abs(y-143+(x-50)*.05)<4||Math.abs(y-199)<4)||z==4&&(y<38-(x-318)*.2+4||Math.abs(y-98)<4))o(1);
    else if(z==5)o(y>301?24:30);
    else o(sh?(j?61:warm?43:n>.6?22:24):j?22:warm?42:n>.72?1:n<.2?23:30)}
  function return_(o){o(13)}};
// ---------- إدلب: الزيتون والمدن المنسية ----------
T.idlib={n:'إدلب',loz:lozeh,
 // محل الصحون: رقيم من مكتبة إيبلا ع رفّ. ومحل التفاح: سلّة كرز أريحا وتنكة زيت
 skip:(x,y)=>abs(x)<27&&(y>90&&y<156||y>200&&y<252),
 extra(put,cx){const m=new Map(),P=(x,y,c)=>m.set(Math.round(x)+','+Math.round(y),c),R=(x,y,w,h,c)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)P(x+i,y+j,c)};
  R(-24,146,49,4,12);R(-24,146,49,1,32);R(-24,149,49,1,13);for(const f of [-19,17])for(let j=0;j<5;j++)R(f,150+j,3-(j>>1),1,13);
  // الرقيم: طين مدوّر الزوايا، عواميد كتابة مسمارية
  for(let y=-19;y<=19;y++)for(let x=-15;x<=15;x++){const e=Math.min(15-abs(x),19-abs(y));if(e<3&&Math.hypot(3-Math.min(3,15-abs(x)),3-Math.min(3,19-abs(y)))>3.2)continue;P(x-2,125+y,e<1?61:x<-12||y<-16?62:x>12||y>16?61:60)}
  for(const c of [-14,-6,2])for(let r=0;r<8;r++){const y=109+r*4;for(let i=0;i<6;i++){const q=rnd(c*7+r*13+i);if(q>.35){P(c+i,y+(q>.7?1:0),13);if(q>.8)P(c+i,y+2,13)}}R(c-1,y+3,8,1,61)}
  R(-10,143,17,3,13);R(-10,143,17,1,12);
  for(let j=0;j<12;j++){const w=j<3?1:j<5?2:4;R(19-w,134+j,2*w+1,1,j<2?43:j<5?54:55)}R(16,140,1,5,54);
  // سلّة الكرز
  for(let y=0;y<24;y++){const w=Math.round(19-y*.18);for(let x=-w;x<=w;x++)P(x-6,222+y,y<3?(y?43:30):y>21?43:(fl((x+40)/4)+fl(y/3))%2?23:24)}
  // كل حبتين بعنق واحد
  const ch=(x,y)=>{for(let v=-3;v<=3;v++)for(let u=-3;u<=3;u++){const d=Math.hypot(u,v);if(d<3.4)P(x+u,y+v,d>2.6?4:u+v>1?3:2)}P(x-1,y-1,31);P(x-1,y-2,31)};
  for(const [x,y] of [[-20,219],[-13,220],[-6,219],[1,220],[8,219],[-17,214],[-9,214],[-1,214],[5,214],[-12,209],[-3,209]])ch(x,y);
  for(const [a,b,x,y] of [[-12,-3,-7,200],[5,8,8,206],[-20,-17,-20,207]]){for(let k=0;k<=6;k++){P(a+(x-a)*k/6,(a==-12?206:a==5?211:215)+(y-(a==-12?206:a==5?211:215))*k/6,11);P(b+(x-b)*k/6,(a==-12?206:a==5?215:211)+(y-(a==-12?206:a==5?215:211))*k/6,11)}}
  R(-6,199,5,2,10);R(-5,198,5,1,10);
  // تنكة الزيت
  R(16,224,11,22,54);R(16,224,2,22,1);R(25,224,2,22,55);R(16,231,11,8,1);for(const [x,y] of [[20,233],[22,234],[21,236]])R(x,y,2,2,11);R(20,221,4,3,16);R(16,224,11,1,57);
  for(const k of m.keys()){const[x,y]=k.split(',').map(Number);for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]])if(!m.has((x+i)+','+(y+j)))put(cx+x+i,y+j,0)}
  for(const[k,c]of m){const[x,y]=k.split(',').map(Number);put(cx+x,y,c)}},tint:['#4c4a2c','#36341e'],door:{12:55,28:55,13:11,27:54},arch:{1:30,25:22},
 top:band((x,Y)=>{const X=x%18-9,d=Math.hypot(X*.7,Y+Math.sin(x*.35)*1);return abs(Y-Math.sin(x*.35)*2)<.8?43:abs(X)<5&&abs(Y+3)<1.6?54:abs(X-4)<3&&abs(Y-3)<1.6?55:d<1?1:13}),
 wall:stone([[43,22,23,30,24],[37,45,44,1,24],[31,22,23,30,24],[47,24,22,23,24]],17,{pock:1,s:9,st:42}),
 dado:dado((x,y)=>{const X=x%30-15,d=Math.hypot(X,y);return d<2?5:d<11&&abs(((Math.atan2(y,X)/Math.PI*3+6.5)%1)-.5)<.3-abs(d-6)*.045?55:d<12?1:d<14?43:abs(X)>12&&abs(y)>11?2:30}),
 floor:tiles(46,29,43,(u,v,i,j,x,y)=>{const n=rn(x,y),k=rnd(i*5+j*17);return n>.95?24:n>.9?22:k>.6?30:k>.3?38:23}),
 hang:hang(11,8,14,(p,x,n)=>{for(let y=0;y<n;y++){const X=x+Math.round(Math.sin(y/5+x)*1.5);p(X,23+y,43);if(y%3==1)for(let i=1;i<4;i++)p(X+i,23+y-(i>2),54);if(y%3==2)for(let i=1;i<4;i++)p(X-i,23+y-(i>2),55);if(y%6==4){p(X+1,23+y,11);p(X+1,24+y,9)}}}),
 view(){const p=pad(100,134);p.sky([17,58,18,1],86);p.cloud(8,18,1);p.cloud(60,12,1);p.hill(x=>80+Math.sin(x/17)*3,55,11,54);
  lozeh(p.P,-3,29,.222);p.hill(x=>98+Math.sin(x/11),42,43,41);for(let x=20;x<80;x++)for(let y=99;y<134;y++)if(abs(x-46)<7+(y-99)*.4&&rn(x,y)>.12)p.P(x,y,41);
  // زيتون بجذع مفتول
  for(const [x,y,r] of [[5,108,9],[95,108,9]]){for(let i=0;i<9;i++){p.R(x-1+Math.sin(i)*1.2,y+r-6+i,3,1,13);p.P(x+1+Math.sin(i)*1.2,y+r-6+i,43)}p.tree(x-3,y+1,r-3,55,11,54);p.tree(x+3,y-1,r-2,55,11,54);for(let i=0;i<14;i++)p.P(x-r+3+rnd(i+x)*(2*r-5),y-r+4+rnd(i*5+x)*(r+2),i%3?45:9)}return p},
 pane(){const p=pad(25,44);p.sky([52,17,18],26);p.hill(x=>24+Math.sin(x/5)*2,54,55,10);p.hill(()=>34,42,43,41);for(let i=0;i<9;i++)p.R(11+Math.sin(i)*1.3,28+i,3,1,13);p.tree(9,22,7,55,11,54);p.tree(15,20,7,55,11,54);p.R(2,37,5,2,45);p.R(3,36,3,1,1);return p}};
// ---------- تدمر: عواميد بالصحرا وقت الغروب ----------
T.tadmor={n:'تدمر',tint:['#6c3c20','#4c2816'],door:null,arch:{1:30,25:42},
 top:band((x,Y)=>{const X=x%16,y=Y+7;if(y<1||y>12)return 43;return (y==2&&X<13)||(X==1&&y>1&&y<12)||(y==11&&X>0)||(X==12&&y>1&&y<9)||(y==8&&X>4&&X<13)||(X==5&&y>4&&y<9)?1:42}),
 wall:stone([[57,42,41,30,43],[43,43,42,41,43],[49,42,41,30,43]],21,{hi:1,pock:1,s:3}),
 dado:dado((x,y)=>{const w=Math.sin(x*.2)*6,X=x%31.4;const g=Math.hypot(X-7.8,y+4)<4.6,h=Math.hypot(X-23.5,y-4)<4.6;return abs(y-w)<1.2?13:g?((x+y)%3?50:51):h?((x*2+y)%5<2?11:55):abs(y)>13?((x>>2)%2?30:43):41}),
 floor:tiles(52,29,43,(u,v,i,j,x,y)=>{const n=rn(x>>1,y),k=rnd(i*3+j*11);return Math.sin(x*.05+y*.4)+n*1.2>1.75?30:k>.5?(n>.9?42:23):(n>.9?43:41)}),
 hang:hang(27,1,1,(p,x)=>{for(const s of [-1,1])for(let i=0;i<13;i++){const y=23+fl(i*i*.11);p(x+s*i,y,10);p(x+s*i,y+1,11);if(i>1&&i%2){p(x+s*i,y+2,11);p(x+s*(i+1),y+3,10);p(x+s*(i+1),y+4,11)}}for(let y=0;y<9;y++)for(let i=-2;i<=2;i++)if(abs(i)<=(y<6?2:1))p(x+i,25+y,(i+y)%2?43:6)}),
 view(){const p=pad(100,134);p.sky([50,49,41,5],80);p.disc(58,30,9,36);p.disc(58,30,7,5);
  p.hill(x=>x>54?46+abs(x-82)*.45:200,43,24,42);p.R(74,35,17,12,42);p.R(87,35,4,12,43);for(let x=74;x<91;x+=4)p.R(x,33,2,2,42);p.R(79,29,7,6,42);p.R(84,29,2,6,43);p.hill(x=>72+Math.sin(x/13)*2,42,43,41);
  // صف العواميد لبعيد
  p.R(50,52,50,1,43);p.R(50,53,50,4,30);p.R(50,57,50,1,43);for(let i=0;i<6;i++)p.col(51+i*9,58,4,34,41,43,30);
  // قوس النصر
  p.R(4,48,42,46,41);p.R(40,48,6,46,42);p.R(2,45,46,4,30);p.R(2,49,46,1,43);p.arch(15,56,18,40,43);p.arch(17,59,14,37,49);p.R(17,82,14,14,42);for(const x of [6,34]){p.arch(x,70,8,26,43);p.arch(x+1,72,6,24,49)}for(let x=5;x<46;x+=5)p.R(x,52,2,2,43);p.R(4,66,11,1,43);p.R(33,66,13,1,43);
  p.hill(x=>93+Math.sin(x/7),41,42,30);p.palm(90,112,40);p.palm(8,118,26);
  p.R(24,112,15,5,42);p.R(24,112,15,1,30);p.R(66,108,6,9,41);p.R(65,106,8,2,30);return p},
 pane(){const p=pad(25,44);p.sky([50,49,41,5],34);p.disc(8,25,5,5);p.hill(()=>36,41,42,30);p.R(10,12,15,3,41);p.R(10,15,15,1,43);for(const x of [11,18])p.col(x,16,4,21,41,43,30);return p}};
// ---------- حوران وجبل العرب: بازلت أسود، وموزاييك شهبا ----------
T.horan={n:'حوران',tint:['#3a2838','#281c28'],door:{12:47,28:25,13:26,27:48},arch:{1:48,25:26},
 top:band((x,Y)=>{const X=x%24,w=Math.sin(x*.26)*3.4;return abs(Y-w)<1.4?2:abs(Y+w)<1.4?5:Math.hypot(X%12-6,Y)<1.5?1:26}),
 wall:stone([[29,26,25,47,0],[41,26,47,48,0],[23,26,25,47,0],[35,25,47,48,0]],14,{pock:1,hi:0,s:2}),
 dado:dado((x,y)=>{const X=x%36-18,d=Math.hypot(X,y);if(abs(y)>12)return ((x>>2)+(y>>1))%2?25:1;const g=((x%3==0)||((y+30)%3==0));let c=d<3?5:d<6?2:d<8?1:d<10.5?29:abs(abs(X)-15)+abs(y)<4?6:abs(abs(X)-15)+abs(y)<6?25:44;return g&&c==44?45:c}),
 floor:tiles(38,29,0,(u,v,i,j,x,y)=>{const n=rn(x,y),k=rnd(i*7+j*13),q=abs(u)/19+abs(v)/14.5;return (i*2+j)%3==0&&q<.62?(q<.2?2:q<.34?5:q<.5?1:29):n>.93?26:n<.05?48:k>.5?47:25}),
 hang:vine(10,11,2,3),
 view(){const p=pad(100,134);p.sky([53,58,36],60);p.cloud(14,22,1);p.cloud(68,18,1);p.hill(x=>54-Math.max(0,14-abs(x-74)*.4),50,51,58);
  // مدرّج بصرى: المسرح وصفوفه
  p.R(6,46,88,18,47);p.R(6,44,88,2,48);for(let x=8;x<92;x+=8){p.arch(x+1,48,5,12,26);p.R(x-1,46,1,17,48)}
  p.R(0,62,100,46,47);for(let i=0;i<16;i++){const y=60+i*2.9;for(let x=0;x<100;x++){const e=(x-50)/50,Y=y+ (1-e*e)*9-4;p.R(x,Y,1,2,i%2?47:48);p.P(x,Y+2,26)}}
  for(const a of [-34,-18,0,18,34])for(let i=0;i<40;i++){const x=50+a*(1.25-i*.012),e=(x-50)/50;p.P(x,62+i+(1-e*e)*9-4,45);p.P(x+1,62+i+(1-e*e)*9-4,46)}
  // خشبة المسرح وعواميدها
  p.R(0,106,100,28,44);p.R(0,106,100,1,1);p.R(0,112,100,22,25);for(let x=4;x<100;x+=12)p.arch(x,114,7,20,26);for(const x of [4,16,80,92]){p.col(x,80,4,27,44,46,1)}p.R(2,76,20,4,44);p.R(2,75,20,1,1);p.R(78,76,20,4,44);p.R(78,75,20,1,1);return p},
 pane(){const p=pad(25,44);p.sky([53,58,36],26);p.hill(x=>18+abs(x-9)*.6,50,51,58);p.hill(()=>30,55,11,54);p.R(12,20,13,16,47);p.R(12,18,13,2,48);p.arch(16,25,5,11,26);p.tree(5,33,5,11,9,10);return p}};
// ---------- معلولا والقلمون: بيوت زرقا وصفرا فوق بعضها ع الصخر ----------
T.qalamoun={n:'معلولا',tint:['#285878','#1c4058'],door:{12:59,28:53,13:21,27:58},arch:{1:56,25:59},
 // جسور حور بالسقف
 top:(x,y)=>{if(y<5)return 14;const X=x%19,d=Math.hypot(X-9,y-14);return y==22?0:d<7?(d>6?13:d<1.5?13:abs(d-3.6)<.6?24:23):y<8?12:14},
 wall:plaster(59,58,18,59,23),
 dado:dado((x,y)=>{const X=x%26-13;return y>9?42:y>8?1:abs(X)+abs(y+2)<3?2:abs(X)+abs(y+2)<6?1:(abs(X)<1||abs(y+2)<1)&&abs(X)+abs(y+2)<10?5:abs(X)>11?1:36}),
 floor:(x,y)=>{const Y=y-213,j=fl(Y/11),X=x+j*13+fl(rnd(j)*9),i=fl(X/27),u=X%27,v=Y%11;return u==0||v==0||(u==1&&v==1)?24:v==1?1:rn(x,y)>.9?22:rnd(i*7+j*3)>.5?38:23},
 // حبال فليفلة وتين مجفّف
 hang:hang(21,14,12,(p,x,n)=>{const f=rnd(x*5)>.45;for(let y=0;y<n;y++){p(x,23+y,22);if(f){if(y%3==0&&y>2)for(let i=0;i<4;i++){p(x+1+(i>1),23+y+i,2);p(x-1-(i>1),24+y+i,3)}}else if(y%4==0&&y>2)for(let j=0;j<3;j++)for(let i=-2;i<=2;i++)if(abs(i)+abs(j-1)<3)p(x+i,23+y+j,i<0?41:43)}}),
 view(){const p=pad(100,134);p.sky([17,18],50);p.cloud(40,18,1);
  // الجبل وشقّه (الفجّ)
  for(let x=0;x<100;x++){const t=22+abs(Math.sin(x/8)*3)+(abs(x-62)<9?(9-abs(x-62))*4:0)+(x<12?(12-x):0);for(let y=fl(t);y<134;y++)p.P(x,y,abs(x-62)<3&&y<66?13:rn(x>>1,y>>2)>.8?43:y<t+2?30:(y+fl(Math.sin(x/9)*3))%9==0?43:x%17<2?42:41)}
  p.R(20,38,4,4,13);p.R(34,34,3,4,13);p.R(82,36,4,4,13);
  // الدير وقبّته
  p.R(8,48,30,14,1);p.R(8,46,30,2,57);p.dome(22,46,7,58,59,18);p.R(22,35,1,4,5);p.R(21,36,3,1,5);for(const x of [11,18,25,32])p.arch(x,51,3,6,21);
  const C=[56,58,36,1,58,41];for(let r=0;r<5;r++)for(let i=0;i<8;i++){const w=14,x=i*14-(r%2)*7-2,y=62+r*11-fl(rnd(i+r*9)*4),c=C[(i*5+r*2)%6];if(r==4&&(i==3||i==4))continue;p.R(x,y,w-1,14,c);p.R(x+w-3,y,2,14,c==1||c==56?57:c==58?59:42);p.R(x-1,y-1,w+1,1,13);p.R(x+3,y+4,3,4,(i+r)%3?21:5);p.R(x+8,y+4,3,(i+r)%2?4:9,(i+r)%2?21:59)}
  p.hill(x=>116+Math.sin(x/9),42,24,41);for(const x of [6,24,78,95])p.tree(x,112,6,11,9,10);return p},
 pane(){const p=pad(25,44);p.sky([17,18],16);p.hill(x=>12+abs(Math.sin(x/4)*2),41,43,30);[[0,24,58],[12,22,1],[-5,32,36],[8,32,56],[20,32,58]].forEach(([x,y,c],i)=>{p.R(x,y,11,12,c);p.R(x-1,y-1,12,1,13);p.R(x+3,y+3,3,4,i%2?5:21)});return p}};
// ---------- الجزيرة والفرات: طين وبساط، والجسر المعلّق بدير الزور ----------
T.furat={n:'الفرات والجزيرة',tint:['#5c3424','#40241a'],door:null,arch:{1:62,25:61},
 top:(x,y)=>{if(y<5)return 14;const X=x%23,d=Math.hypot(X-11,y-13);return y==22?0:d<6.6?(d>5.6?13:abs(d-3)<.6?43:42):(x+y)%3?22:24},
 wall:(x,y,l)=>{const j=fl((y-23)/9),t=(y-23)%9,X=x+(j%2)*11,n=rn(x,y),u=Math.sin(x*.05+y*.07)+Math.sin(x*.023-y*.06+1);if(u>1.05)return t==8||X%22==0?61:n>.9?30:60;const s=rn(x>>2,y);if(s>.965)return 30;return l>dz(x,y)*12+4?62:l>-dz(x,y)*8-2?60:61},
 // بساط بدوي
 dado:(x,y)=>{const Y=y-194,X=x%40-20,q=abs(X)+abs(Y);if(y==175||y==212)return 0;if(abs(Y)>14)return (x>>1)%2?1:3;if(abs(Y)>12)return 0;return q<3?1:q<6?25:q<9?5:q<12?2:q<14?1:q<17?0:abs(X)>17&&abs(Y)<9&&(abs(X)+abs(Y))%4<2?6:3},
 floor:(x,y)=>{const n=rn(x>>1,y),z=Math.sin(x*.04+y*.21)+Math.sin(x*.09-y*.13);return y<217?61:n>.95?43:n<.04?30:z>1.1?62:z<-1.3?61:60},
 hang:hang(17,1,1,(p,x)=>{for(let k=-3;k<=3;k++){for(let y=0;y<11;y++)p(x+k*(.3+y*.06),23+y,y==4||y==5?2:42);for(let y=0;y<7;y++){const X=x+k*(1+y*.12);p(X,34+y,5);p(X+(y%2?1:-1),34+y,19)}}}),
 view(){const p=pad(100,134);p.sky([58,49,41],70);p.disc(20,46,7,36);p.disc(20,46,5,5);p.cloud(64,18,1);p.hill(x=>68+Math.sin(x/15)*2,55,11,54);for(const x of [4,12,46,54,92])p.palm(x,74,9+fl(rnd(x)*4));p.water(76,58,52,53,18);
  // برجين وكابلات
  const cab=(x0,y0,x1,y1,s)=>{for(let x=x0;x<=x1;x++){const t=(x-x0)/(x1-x0),y=y0+(y1-y0)*t+s*4*t*(1-t);p.P(x,y,0);p.P(x,y+1,25);if(x%5==0)for(let j=fl(y)+2;j<76;j++)p.P(x,j,47)}};
  cab(29,38,71,38,31);cab(0,70,19,38,3);cab(81,38,99,70,3);p.R(0,78,100,3,44);p.R(0,81,100,1,46);p.R(0,75,100,1,25);
  for(const x of [20,72]){p.R(x,38,3,58,44);p.R(x+6,38,3,58,45);p.R(x-1,36,11,3,1);p.R(x,48,9,3,44);p.R(x,62,9,3,44);p.R(x-2,92,13,6,46);p.R(x-2,92,13,1,44)}
  p.water(98,36,52,53,18);for(let x=0;x<100;x++)if(rnd(x*3)>.45&&(x<30||x>70)){const h=8+rnd(x)*12;for(let i=0;i<h;i++)p.P(x+Math.sin(i/6)*1,126-i,i>h-4?43:i%2?11:55)}
  p.hill(x=>124+Math.sin(x/8),60,61,62);return p},
 pane(){const p=pad(25,44);p.sky([58,49,41],28);p.water(34,10,52,53,18);p.hill(x=>x<26?33:99,60,61,62);for(const [x,r,h] of [[7,6,14],[19,5,11]])for(let y=0;y<h;y++){const k=Math.round(r*Math.sqrt(y/h));p.R(x-k,35-h+y,2*k+1,1,60);p.P(x-k,35-h+y,62);p.R(x+k-1,35-h+y,2,1,61)}p.arch(5,29,4,7,13);return p}};
return T})();
