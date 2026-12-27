// ---------- شكلي: شخصية كل واحد بالسهرة. 16 خانة، وكل خانة حرف: 0-8 البشرة والشعر واللبس، و9-15 ملامح الوش ----------
const Look=(()=>{
const SK=['#fce0c4','#f6cfa8','#e8a878','#d08c5c','#b87848','#985c34','#6c4024'],HC=['#241820','#5c3418','#8c4420','#d8a040','#8c8c9c','#f0ece4','#b8441c','#e8c878'],
 CC=['#d8283c','#2858a8','#1c7c48','#e0a020','#0c7078','#7c3c98','#f0e8d4','#3c3038','#d06090','#b85c20'],EC=['#241820','#6c3c18','#a8742c','#2c7c44','#2c70b8','#687888'];
// [الاسم، الخيارات]
const F=[
[['البشرة','البشرة'],['فاتح','حنطي فاتح','حنطي','قمحي','أسمر','أسمر غامق','أسود']],
[['الشعر','الشعر'],['قصير','مفروق','كيرلي','طويل','كعكة','جدايل','أصلع','كاريه','واقف','منكوش كبير','غرّة','ديل حصان','صلعة ع الخفيف','مرفوع لورا']],
[['لون الشعر','لون الشعر'],['أسود','بني','كستنائي','أشقر','شايب','أبيض','حنّة','أشقر فاتح']],
[['الدقن والشوارب','اللحية والشارب'],['بلا','شوارب','شوارب مبرومة','دقن خفيفة','دقن كاملة','سكسوكة','دقن طويلة','شوارب كثيفة','سوالف']],
[['ع الراس','غطاء الرأس'],['بلا','طربوش','شماغ أحمر','كوفية','غترة بيضا','حجاب سكري','حجاب زهر','حجاب تركواز','طاقية','طوق ياسمين','كاسكيت','عمامة','حجاب أسود','حجاب منقوش','طاقية صوف','قبعة قش','وردة بالشعر','بندانة']],
[['اللبس','اللباس'],['قميص','صدرية','جلابية','ثوب مطرّز','عباية','كنزة','فستان','قميص رياضة']],
[['لون اللبس','لون اللباس'],['أحمر','أزرق','أخضر','خردلي','تركواز','بنفسجي','سكري','فحمي','زهر','قرفة']],
[['بالإيد','في اليد'],['ولا شي','شاي','متّة','قهوة مرّة','مسبحة','كتاب','وردة']],
[['نضارات وحلق','نظارات وأقراط'],['بلا','نضارات مدوّرة','نضارات شمس','حلق','نضارات مربّعة','نضارات ع المنخار','قلم ورا الأدن']],
[['شكل الوش','شكل الوجه'],['عادي','مدوّر','طويل','مربّع','دقن مدبّبة','خدود مليانة']],
[['العيون','العيون'],['عادية','واسعة','ضحكانة','نعسانة','كحيلة','غمزة','صغيرة','لوزية']],
[['لون العيون','لون العيون'],['سودا','بنية','عسلية','خضرا','زرقا','رمادية']],
[['الحواجب','الحواجب'],['عادية','عريضة','رفيعة','موصولة','حاجب مرفوع','حنونة','معقودة']],
[['المنخار','الأنف'],['صغير','عادي','كبير','طويل','مدوّر','عريض']],
[['التمّ','الفم'],['ابتسامة','ضحكة','نص ابتسامة','مسكّر','حمرة','سنّ دهب','مصفّر','لسان برّا']],
[['علامات','علامات'],['بلا','نمش','شامة','غمّازات','خدود زهر','تجاعيد ضحك','شامة ع الخد']]];
const G=[[['الوش','الوجه'],[9,0,10,11,12,13,14,15]],[['الراس','الرأس'],[1,2,3,4,8]],[['اللبس','اللباس'],[5,6,7]]];
const N=F.map(f=>f[1].length),d36='0123456789abcdefghijklmnopqrstuvwxyz';
const ok=s=>typeof s=='string'&&s.length==N.length&&[...s].every((c,i)=>{const n=d36.indexOf(c);return n>=0&&n<N[i]});
const hash=s=>{let h=7;for(const c of String(s))h=Math.imul(h,31)+c.charCodeAt(0)>>>0;return h};
const from=n=>{let r=n>>>0||1;const g=k=>{r=Math.imul(r^r>>>15,2246822519)+13>>>0;return(r>>>8)%k},o=l=>l[g(l.length)],wo=g(2),a=N.map(n=>g(n));
  a[0]=g(6);a[2]=o([0,0,1,1,2,3,6,7,4]);a[9]=g(6);a[11]=o([0,1,1,2,2,3,4,5]);a[13]=g(6);a[15]=o([0,0,1,2,3,4,5,6]);
  if(wo){a[1]=o([3,4,5,7,9,10,11]);a[3]=0;a[4]=o([0,0,0,5,6,7,9,12,13,16]);a[5]=o([0,3,5,6]);a[8]=o([0,0,3,1,3,4]);a[10]=o([0,1,2,4,4,7,5]);a[12]=o([0,2,2,4,5]);a[14]=o([0,1,2,3,4,4]);if(a[2]==4)a[2]=1}
  else{a[1]=o([0,1,2,6,8,9,12,13]);a[3]=o([0,1,2,3,4,5,6,7,8]);a[4]=o([0,0,0,1,2,3,10,8,11,14,15]);a[5]=o([0,1,2,4,5,7]);a[8]=o([0,0,0,1,2,4,5,6]);a[10]=o([0,1,2,3,5,6,7]);a[12]=o([0,1,1,3,4,5,6]);a[14]=o([0,1,2,3,5,6,7]);if(a[15]==4)a[15]=0}return a.map(x=>d36[x]).join('')};
const rand=()=>from(Math.random()*4e9);
let me=store.get('look','');// الشكل القديم (تسع حروف) بيضل متل ما هو، ومنزيدله ملامح ع الحظ. النمش صار علامة
if(!ok(me)){const o=/^[0-9a-z]{9}$/.test(me)&&[...me],n=[...rand()];if(o){o[0]=d36[+o[0]+1];if(o[8]=='4'){o[8]='0';n[15]='1'}me=o.concat(n.slice(9)).join('')}if(!ok(me))me=rand();store.set('look',me)}
const sh=(h,k)=>'#'+[1,3,5].map(i=>Math.max(0,Math.min(255,Math.round(k<0?parseInt(h.slice(i,i+2),16)*(1+k):parseInt(h.slice(i,i+2),16)+(255-parseInt(h.slice(i,i+2),16))*k))).toString(16).padStart(2,'0')).join('');
const K='#140c1c',W=40,H=75;
// pose: 0 ع كرسي، 1 متربّع ع الأرض. بيرجّع خريطة بكسلات
const paint=(code,pose)=>{const [sk,hr,hc,bd,hd,cl,co,hn,ex,fs,ey,ec,bw,ns,mo,mk]=[...code].map(c=>d36.indexOf(c)),m=new Map();
  const o=f=>{const n=new Map(),p=(x,y,c)=>n.set(Math.round(x)+','+Math.round(y),c),r=(x,y,w,h,c)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)p(x+i,y+j,c)};f(p,r);
    for(const k of n.keys()){const[x,y]=k.split(',').map(Number);for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]]){const q=(x+i)+','+(y+j);if(!n.has(q))m.set(q,K)}}for(const[k,c]of n)m.set(k,c)},
   p=(x,y,c)=>m.set(x+','+y,c),r=(x,y,w,h,c)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)p(x+i,y+j,c)};
  const S=SK[sk],s1=sh(S,-.17),s2=sh(S,.3),h0=HC[hc],h1=sh(h0,-.3),h2=sh(h0,.22),C=CC[co],c1=sh(C,-.28),c2=sh(C,.22),c3=sh(C,-.48),cream='#fff6dc',G='#ffcc33',g1='#c89838';
  const hij=[5,6,7,12,13].includes(hd),B=[,,,,,'#f0e4c8','#e08ca0','#28a0a0',,,,,'#3c3444','#8c1430'][hd],b1=B&&sh(B,-.18),b2=B&&sh(B,.3),robe=[2,3,4,6].includes(cl),Y=pose?10:0,y0=38+Y,hy=y0-22,hat=[1,8,10,11,14,15,17].includes(hd),kef=hd>1&&hd<5,
  FW=y=>y<0?0:y<1?7:y<2?9:y<4?10:fs==1?(y<18?11:y<20?10:y<21?8:6):fs==2?(y<16?9:y<19?8:y<21?7:5):fs==3?(y<4?10:y<19?11:y<21?10:9):fs==4?(y<11?11:y<13?10:y<15?9:y<17?7:y<19?5:y<21?4:2):fs==5?(y<10?10:y<18?12:y<20?10:y<21?8:6):y<12?11:y<16?10:y<19?9:y<20?8:y<21?7:5; // y0: الرقبة
  const pants=cl==1?'#3c3038':cl==7?cream:'#34466c',pn=sh(pants,-.25);
  // شعر من ورا
  if(!hij&&!kef){const L={3:20,5:0,7:3,10:12}[hr];if(L!=null&&L)o((p,r)=>{for(let y=hy+3;y<y0+L;y++){const w=y>y0+L-3?11:13;for(let x=-w;x<=w;x++)p(20+x,y,Math.abs(x)>11?h1:h0)}});
    if(hr==9)o((p,r)=>{for(let y=-6;y<20;y++)for(let x=-17;x<=17;x++){const q=(x/16.5)**2+((y-7)/13)**2+((x*5+y*3+90)%7<2?.08:0);if(q<1&&(!hat||y>1))p(20+x,hy+y,x+y>14?h1:(x*3+y*5+99)%11<2?h2:h0)}});
    if(hr==11)o((p,r)=>{for(let y=0;y<27;y++){const x=11+Math.round(Math.sin(y/9)*4);for(let i=0;i<(y>23?2:5);i++)p(20+x+i,hy+2+y,i>3?h1:(y+i)%6==0?h2:h0)}r(31,hy+3,4,2,'#d8283c')})}
  if(kef)o((p,r)=>{for(let y=hy-2;y<y0+8;y++)for(let x=-13;x<=13;x++)p(20+x,y,hd==4?'#c8bfa8':'#b8a890')});
  // الرجلين
  if(pose){o((p,r)=>{const A=robe?C:pants,a1=robe?c1:pn;for(let y=0;y<9;y++){const w=[12,14,15,16,17,17,17,16,14][y];for(let x=-w;x<=w;x++)p(20+x,y0+17+y,y>6?a1:Math.abs(x)>w-2?a1:(y==4&&Math.abs(x)<9)||(y==5&&Math.abs(x)>8&&Math.abs(x)<12)?a1:A)}
      if(cl==3)for(let x=-14;x<=14;x++)p(20+x,y0+23,x%4==0?G:x%2?c3:cream);if(!robe||1)for(const f of[-1,1]){r(20+f*8-2,y0+23,5,2,robe?S:'#6c3818')}})}
  else{o((p,r)=>{if(robe){for(let y=0;y<20;y++){const lap=y<8,w=lap?[11,13,14,14,14,14,14,13][y]:11;for(let x=-w;x<=w;x++){const u=Math.abs(Math.abs(x)-7);p(20+x,y0+14+y,lap?(y<5&&u<4&&y>0?c2:y>6||x==0&&y>2?c1:C):(y==8||Math.abs(x)>9||x==0?c3:c1))}}for(let x=-12;x<=12;x++){if(cl==3){p(20+x,y0+30,Math.abs(x)%4==0?G:cream);p(20+x,y0+31,Math.abs(x)%4==2?'#d8283c':c3);p(20+x,y0+32,Math.abs(x)%2?G:c3)}if(cl==4)p(20+x,y0+33,g1)}}
      else{const pl=sh(pants,.16),pd=sh(pants,-.42);for(let y=0;y<8;y++){const w=[11,13,14,14,14,14,14,13][y];for(let x=-w;x<=w;x++){const u=Math.abs(Math.abs(x)-7);p(20+x,y0+14+y,y<5&&y>0&&u<4?pl:y>6||x==0?pn:pants)}}for(const f of[10,23])for(let y=0;y<12;y++)for(let i=0;i<8;i++)p(f+i,y0+22+y,y<2||i>5?pd:pn)}});
    o((p,r)=>{for(const f of[9,22]){r(f,y0+33,10,3,cl==7?'#d8283c':robe?'#88481c':'#502810');r(f,y0+33,10,1,cl==7?cream:'#b06a30')}})}
  // الجسم
  o((p,r)=>{r(17,y0-3,7,5,s1);for(let y=0;y<19;y++){const w=y<1?6:y<2?9:y<4?11:cl==4||cl==2?12:11;for(let x=-w;x<=w;x++)p(20+x,y0+y,x>w-3?c1:x<-w+2?c2:C)}
    if(cl==0){for(const f of[-1,1])for(let i=0;i<4;i++)r(20+f*(1+i)-(f<0?1:0),y0+i-1<y0?y0:y0+i-1,2,2,c2);r(20,y0+1,1,18,c1);for(const y of[5,9,13])p(20,y0+y,cream);r(24,y0+7,5,5,c1);r(25,y0+8,3,3,C)}
    if(cl==1){for(let y=0;y<19;y++)for(let x=-11;x<=11;x++)if(Math.abs(x)<=Math.max(0,5-y*.42)||Math.abs(x)>7)if(y>1||Math.abs(x)<8)p(20+x,y0+y,Math.abs(x)>9&&x>0?'#d8ccb0':cream);for(let y=2;y<18;y++)for(const f of[-1,1])p(20+f*Math.round(Math.max(1,6-y*.42)),y0+y,G);for(const y of[10,13,16])p(21,y0+y,G);r(9,y0+17,23,2,'#ffcc33');for(let x=9;x<32;x+=3)p(x,y0+17,'#18a0a0')}
    if(cl==2){r(20,y0,1,10,c1);r(17,y0,7,1,cream);for(const y of[2,5,8])p(20,y0+y,cream);for(let y=3;y<19;y++)if(y%5<3){p(14,y0+y,c2);p(26,y0+y,c1)}}
    if(cl==3){for(let y=1;y<13;y++)for(let x=-5;x<=5;x++){const q=Math.abs(x)+Math.abs(y%6-3);p(20+x,y0+y,Math.abs(x)==5||y==12?G:q<1?cream:q<3?(co==0||co==8?G:'#d8283c'):q<4?G:c3)}r(17,y0,7,1,G)}
    if(cl==4){for(let y=0;y<19;y++)for(let x=-3-(y>10?0:0);x<=3;x++)p(20+x,y0+y,x==0?'#d8ccb0':cream);for(let y=0;y<19;y++)for(const f of[-4,4]){p(20+f,y0+y,G);p(20+f+Math.sign(f),y0+y,g1)}}
    if(cl==5){r(14,y0,13,3,c1);r(16,y0,9,2,c3);p(17,y0+4,cream);p(17,y0+5,cream);p(23,y0+4,cream);p(23,y0+5,cream);r(13,y0+12,15,1,c1);for(let x=9;x<32;x+=2)p(x,y0+18,c1)}
    if(cl==6){for(let y=0;y<6;y++)for(let x=-4+y;x<=4-y;x++)p(20+x,y0+y-1,S);r(9,y0+13,23,2,c3);p(20,y0+13,G);p(20,y0+14,G);for(let y=3;y<13;y+=3)for(let x=11+(y%2)*2;x<31;x+=5)p(x,y0+y,cream)}
    if(cl==7){r(9,y0+7,23,3,cream);r(17,y0,7,2,cream);for(const y of[3,4,5])p(25,y0+y,G)}});
  // الإيدين بالحضن أو ماسكة شي
  const up=hn>0&&hn!=4;o((p,r)=>{for(const f of up?[-1]:[-1,1])for(let i=0;i<11;i++){const x=20+f*(12-Math.max(0,i-5)*.9);r(Math.round(x)-2,y0+4+i,4,1,f>0?c1:cl==1?cream:C)}for(const f of up?[-1]:[-1,1])r(20+f*6-1,y0+14,4,3,S)});
  if(up){o((p,r)=>{for(let i=0;i<8;i++)r(30-Math.max(0,i-4),y0+4+i,4,1,cl==1?cream:i>5?c3:c1);r(27,y0+9,4,4,S)});const X=29,Q=y0+8;
    if(hn==1)o((p,r)=>{r(X-2,Q-7,5,1,'#b8ecf8');r(X-1,Q-6,3,3,'#e06018');r(X-2,Q-3,5,3,'#c02818');p(X-2,Q-6,'#b8ecf8');p(X+2,Q-6,'#b8ecf8');r(X-3,Q,7,1,'#fff')});
    if(hn==2)o((p,r)=>{r(X-3,Q-5,7,6,'#6c3818');r(X-3,Q-5,2,6,'#a05840');r(X-2,Q-6,5,1,'#58883c');r(X+1,Q-11,1,5,'#c0c8d8');p(X,Q-12,'#c0c8d8')});
    if(hn==3)o((p,r)=>{r(X-2,Q-4,5,4,'#fff');r(X-2,Q-4,5,1,'#301408');p(X,Q-2,'#2858a8');p(X-1,Q-1,'#2858a8');p(X+1,Q-1,'#2858a8')});
    if(hn==5)o((p,r)=>{r(X-5,Q-6,11,9,'#1c6c38');r(X-4,Q-7,9,1,'#fff');r(X-3,Q-4,7,1,G);r(X-3,Q+1,7,1,G);r(X-1,Q-3,3,3,G)});
    if(hn==6)o((p,r)=>{r(X,Q-5,1,8,'#1c6c38');r(X+1,Q-2,2,1,'#38b048');r(X-2,Q-9,5,4,'#d8283c');p(X,Q-8,'#8c1430');p(X-1,Q-7,'#8c1430');p(X+1,Q-10,'#ff8868');p(X-1,Q-10,'#d8283c')});
    r(27,y0+9,3,1,S)}
  if(hn==4)for(let i=0;i<11;i++){const a=i/11*6.28;const x=Math.round(20+Math.cos(a)*4),y=Math.round(y0+19+Math.sin(a)*3.4);p(x,y,i%3?'#e08020':'#ffcc33');p(x,y+1,'#884010')}
  // الراس: نفس قياس ختيارية المصطبة
  o((p,r)=>{for(let y=0;y<22;y++){const w=FW(y);for(let x=-w;x<=w;x++)p(20+x,hy+y,x>w-2||y>20?s1:S)}if(!hij&&!kef)for(const f of[-1,1]){r(20+f*12-(f<0?1:0),hy+9,2,5,f>0?s1:S);p(20+f*12,hy+11,s1)}});
  // العيون
  const br=hc==5||hc==4?'#8c8c9c':h1,I=EC[ec],iL=sh(I,.35),W_='#fffaf0',cy=hy+10;
  for(const f of[-1,1]){const X=20+f*5,q=(x,y,c)=>p(X+f*x,cy+y,c),t=ey==5?(f>0?2:0):ey; // q: x لبرّا
    if(t==2){for(const[x,y]of[[-2,1],[-1,0],[0,-1],[1,0],[2,1]]){q(x,y,K);q(x,y+1,ey==5?S:s1)}continue}
    if(t==6){r(X-1,cy-1,2,3,ec?I:K);p(X-1,cy-1,'#fff');for(let x=-1;x<2;x++)q(x,-2,s1);continue}
    const wd=t==1?1:0,T=t==3?0:-1-wd;
    for(let y=T;y<=1+(t==1?1:0);y++)for(let x=-2-(wd&&y>T?0:0);x<=2;x++)if(!((y==1+wd)&&Math.abs(x)==2))q(x,y,W_);
    r(X-1,Math.max(cy+T,cy-1),3,t==3?2:3,I);r(X,cy+(t==3?0:0),1,t==3?1:1,K);p(X-1,Math.max(cy+T,cy-1),'#fff');if(ec)p(X+1,cy+1,iL);
    for(let x=-2;x<=2;x++)q(x,T-1,K);if(t==3)for(let x=-2;x<=2;x++)q(x,-2,s1);
    if(t==4){q(3,T,K);q(4,T-1,K);q(-2,T,K);q(3,T-1,K);q(2,T-2,K);for(let x=-1;x<=1;x++)q(x,2,s1)}
    if(t==7){q(3,T-1,K);q(3,T-2,K);q(-2,T-1,S);q(-2,T,K);q(2,1,S)}}
  // الحواجب
  for(const f of[-1,1]){const q=(x,y,c=br)=>p(20+f*(5+x),hy+6+y,c);
    if(bw==0)for(let x=-2;x<=2;x++)q(x,x>1?1:0);if(bw==1)for(let x=-3;x<=3;x++){q(x,0);if(x<3)q(x,-1);if(x>2)q(x,1)}if(bw==2){for(const[x,y]of[[-2,0],[-1,-1],[0,-1],[1,-1],[2,0]])q(x,y)}
    if(bw==3){for(let x=-5;x<=3;x++){q(x,x>2?1:0);if(x>-4&&x<2)q(x,-1)}}if(bw==4)for(let x=-2;x<=2;x++){const u=f>0?-2:0;q(x,u+(x>1?1:0));if(f>0&&x<2)q(x,u-1)}
    if(bw==5)for(let x=-2;x<=2;x++)q(x,x<-1?-1:x<1?0:1);if(bw==6)for(let x=-3;x<=2;x++){q(x,x<-1?1:0);q(x,x<-1?0:-1)}}
  // المنخار
  const nz=(l,c=s1)=>l.forEach(([x,y])=>p(20+x,hy+y,c));
  if(ns==0){nz([[0,13],[1,13]])}if(ns==1){nz([[1,11],[1,12],[1,13],[0,14],[-1,14],[1,14]]);nz([[0,12],[0,13]],s2)}
  if(ns==2){r(18,hy+11,5,4,S);nz([[2,10],[2,11],[3,12],[3,13],[3,14],[2,15],[1,15],[0,15],[-1,15],[-2,15],[-3,14],[-3,13]]);nz([[0,12],[0,13],[-1,13]],s2)}
  if(ns==3){nz([[1,8],[2,9],[2,10],[2,11],[2,12],[2,13],[2,14],[1,15],[0,15],[-1,14]]);nz([[0,9],[0,10],[1,10],[0,11],[0,12],[0,13]],s2)}
  if(ns==4){for(const[x,y,w]of[[-1,11,3],[-2,12,5],[-2,13,5],[-1,14,3]])r(20+x,hy+y,w,1,'#e89078');nz([[2,13],[1,14],[0,14],[2,14]],sh('#e89078',-.2));nz([[-1,12]],'#ffd0b8')}
  if(ns==5){nz([[-3,13],[3,13],[-3,14],[-2,14],[-1,14],[0,14],[1,14],[2,14],[3,14]]);nz([[-2,14],[2,14]],sh(S,-.4));nz([[0,12],[0,13]],s2)}
  // العلامات
  if(mk==1)nz([[-8,12],[-6,14],[-9,14],[-4,13],[8,12],[6,14],[9,14],[4,13]],sh(S,-.28));if(mk==2)nz([[5,17]],K);if(mk==6){nz([[-7,14]],K)}
  if(mk==3)nz([[-7,16],[-7,17],[7,16],[7,17]]);if(mk==4)for(const f of[-1,1]){r(20+f*8-1,hy+13,3,2,'#f08c88')}
  if(mk==5){nz([[-9,9],[-9,11],[9,9],[9,11],[-5,14],[-6,15],[-6,16],[5,14],[6,15],[6,16],[-3,3],[-2,3],[-1,3],[0,3],[1,3],[2,3],[3,3]])}
  // التمّ
  const my=hy+17,M='#8c1430',RL='#d8283c',mouth=()=>{const q=(x,y,c)=>p(20+x,my+y,c);
    if(mo==0||mo==5||mo==7){for(let x=-3;x<=3;x++)q(x,0,M);q(-4,-1,M);q(4,-1,M);if(mo==5){for(let x=-3;x<=3;x++){q(x,-1,'#fff');q(x,0,'#fff')}for(let x=-2;x<=2;x++)q(x,1,M);q(1,-1,'#ffcc33');q(1,0,'#ffcc33');for(const x of[-4,4])q(x,0,M)}if(mo==7){r(20,my,3,3,'#f07080');q(1,1,'#c84860')}}
    if(mo==1){r(16,my-1,9,1,M);r(16,my,9,1,M);r(17,my+1,7,1,M);r(18,my+2,5,1,M);r(17,my-1,7,1,'#fff');r(18,my+1,5,1,'#f07080')}
    if(mo==2){for(let x=-2;x<=2;x++)q(x,0,M);q(3,-1,M);q(4,-2,M)}if(mo==3){for(let x=-2;x<=3;x++)q(x,0,sh(S,-.45));for(let x=-1;x<=2;x++)q(x,1,s1)}
    if(mo==4){q(-1,-1,RL);q(1,-1,RL);for(let x=-3;x<=3;x++)q(x,0,x==-3||x==3?RL:M);for(let x=-2;x<=2;x++)q(x,1,x==-1?'#ff8890':RL)}if(mo==6){for(const[x,y]of[[0,-1],[1,-1],[-1,0],[2,0],[0,1],[1,1]])q(x,y,sh(S,-.35));q(0,0,M);q(1,0,M)}};
  // الدقن
  const bC=(x,y,w)=>x>w-2?h1:(x*3+y*5+90)%8==0?h2:h0,beard=(top,ex_)=>o(p=>{for(let y=top;y<22+ex_;y++){const w=y<22?FW(y):Math.max(1,FW(21)+1-(y-22)*(ex_>5?.45:1.3));for(let x=-Math.round(w);x<=w;x++){if(y<15&&Math.abs(x)<w-1)continue;if(y>14&&y<19&&Math.abs(x)<(y<16?5:4)&&!(y==15&&0))continue;p(20+x,hy+y,bC(x,y,w))}}});
  if(bd==4)beard(10,3);if(bd==6)beard(10,11);if(bd==3)for(let y=13;y<22;y++){const w=FW(y);for(let x=-w;x<=w;x++)if((x+y)%2==0&&(Math.abs(x)>w-3||y>18))p(20+x,hy+y,h1)}
  if(bd==5)o(p=>{for(let y=19;y<25;y++){const w=y<21?3:y<23?2:1;for(let x=-w;x<=w;x++)p(20+x,hy+y,bC(x,y,w))}});if(bd==8)for(let y=9;y<18;y++){const w=FW(y),n=y>14?4:2;for(const f of[-1,1])for(let i=0;i<n;i++)p(20+f*(w-i),hy+y,f>0&&i<1?h1:h0)}
  mouth();
  const mus=l=>l.forEach(([a,b,y,c])=>{for(let x=a;x<=b;x++)for(const f of[-1,1])p(20+f*x,hy+y,c||h0)});
  if(bd==1||bd==4||bd==5||bd==6)mus([[0,3,15],[2,5,16,bd==1?h1:h0]]);if(bd==2)mus([[0,4,15],[2,7,16],[7,9,15],[9,9,14],[8,9,13,h1]]);if(bd==7)mus([[0,3,14],[0,6,15],[1,7,16],[4,7,17,h1]]);
  // الشعر من قدّام. تحت الطاقية بيضل بس اللي ع الجناب
  if(!hij&&!kef&&hr!=6){const cap=(top,y1,f)=>o(p=>{for(let y=top;y<y1;y++){if(hat&&y<2)continue;const w=y<top+1?7:y<top+2?9:y<1?11:12;for(let x=-w;x<=w;x++)if(f(x,y))p(20+x,hy+y,x>w-2?h1:(x+y*2+90)%7==0?h2:h0)}}),side=(x,y,n)=>Math.abs(x)>10&&y<n;
    if(hr==0)cap(-3,9,(x,y)=>y<3||y<4&&x%3||side(x,y,8));if(hr==1)cap(-3,9,(x,y)=>y<2||y<6-(x+12)*.24||side(x,y,8));if(hr==3||hr==7)cap(-3,17,(x,y)=>y<2||y<7-Math.abs(x+2)*.8||Math.abs(x)>9+(y>7?1:0));
    if(hr==5||hr==11||hr==4)cap(-3,10,(x,y)=>y<3-Math.abs(x)*.12||y<4&&Math.abs(x)>6||side(x,y,9));if(hr==10)cap(-3,18,(x,y)=>y<5&&!(y==4&&(x+20)%5==0)||Math.abs(x)>10);
    if(hr==9)cap(-3,9,(x,y)=>y<3+((x+20)%4<2?1:0)||side(x,y,9));if(hr==12)cap(1,13,(x,y)=>Math.abs(x)>10||y>4&&Math.abs(x)>9);
    if(hr==8)o(p=>{for(let x=-11;x<=11;x++){const t=hat?2:-3-[0,2,4,1,3,5,2,0,3,5,4,1,2][(x+22)%13]+Math.abs(x)*.22;for(let y=Math.round(t);y<(Math.abs(x)>10?8:3+(x&1));y++)p(20+x,hy+y,x>9?h1:(x+22)%6==3&&y<0?h2:h0)}});
    if(hr==13)o(p=>{for(let y=-8;y<8;y++){if(hat&&y<2)continue;const w=y<-7?6:y<-6?9:y<-2?11:12;for(let x=-w;x<=w;x++)if(y<2-(x>4?1:0)||Math.abs(x)>10)p(20+x,hy+y,x>w-2?h1:(x-y*2+90)%6==0?h2:y==1?h1:h0)}});
    if(hr==2){cap(-3,5,(x,y)=>y<2);for(let i=0;i<13;i++){const a=Math.PI*(1+i/12),X=20+Math.cos(a)*11,Z=hy+5+Math.sin(a)*8;for(let y=-4;y<=4;y++)for(let x=-4;x<=4;x++)if(x*x+y*y<13&&(!hat||Z+y>hy+2))p(Math.round(X+x),Math.round(Z+y),x+y>3?h1:x+y<-3?h2:h0)}}
    if(hr==4&&!hat)o(p=>{for(let y=-4;y<=4;y++)for(let x=-5;x<=5;x++)if(x*x+y*y*1.6<24)p(20+x,hy-6+y,x+y>3?h1:x+y<-3?h2:h0)});
    if(hr==5)o(p=>{for(const f of[-1,1])for(let i=0;i<20;i++){const w=i>17?1:2;for(let x=-w;x<=w;x++)p(20+f*13+x,hy+12+i,i==17?'#d8283c':(i+Math.abs(x))%4==0?h1:(i+x)%4==1?h2:h0)}})}
  if((hr==6||hr==12)&&!hd){r(14,hy+2,4,1,s2);p(13,hy+3,s2)}
  // ع الراس
  if(hij){o(p=>{for(let y=-4;y<29;y++){const w=y<-3?7:y<-2?10:y<0?12:y<19?13:y<22?14:y<27?15:12;for(let x=-w;x<=w;x++){if(y>2&&y<21&&Math.abs(x)<=Math.min(y<4?4:y<5?6:y<7?8:y<16?9:y<18?8:y<20?6:4,FW(y)))continue;p(20+x,hy+y,hd==13&&(x+40)%5==0&&(y+x+40)%4==0?G:x>w-3?b1:x<-w+3?b2:B)}}});for(let i=0;i<11;i++)p(12+i,hy+21+(i>>1),b1);for(let i=0;i<8;i++)p(27-i,hy+24+(i>>1),b1)}
  if(hd==1){o(p=>{for(let y=-12;y<3;y++){const w=Math.round(y<-11?8:8.6+(y+11)*.2);for(let x=-w;x<=w;x++)p(20+x,hy+y,x>w-4?'#8c1430':x<-w+4&&x>-w+1?'#ff8868':'#d8283c')}});for(const[x,y]of[[20,-13],[21,-12],[23,-12],[25,-11],[27,-10],[29,-9],[30,-8],[30,-7]])r(x,hy+y,2,1,K);r(30,hy-6,2,1,G);r(29,hy-5,3,6,K);p(30,hy-4,'#3c3038')}
  if(kef){const A=hd==2?'#d8283c':hd==3?'#2c2430':'#e0d8c4';o(p=>{for(let y=-5;y<31;y++){const w=y<-4?7:y<-3?10:y<2?12:y<17?14:y<25?15:14-(y-25);for(let x=-w;x<=w;x++){if(y>2&&Math.abs(x)<=(y<5?10:y<17?11:y<22?10:9))continue;p(20+x,hy+y,hd==4?(x>w-3?'#c8bfa8':'#fffaf0'):(x+y+80)%4==0||(x-y+80)%4==0?A:cream)}}});o((p,r)=>{r(8,hy-1,25,2,K);r(9,hy-1,21,1,'#3c3038')});if(hd!=4)for(const f of[-1,1])for(let i=0;i<3;i++)p(20+f*(10+i%2*2),hy+31,cream)}
  if(hd==8)o(p=>{for(let y=-5;y<3;y++){const w=y<-4?7:y<-3?10:12;for(let x=-w;x<=w;x++)p(20+x,hy+y,y==2?'#d8ccb0':(x+y*2+40)%4==0?'#d8ccb0':'#fffaf0')}});
  if(hd==9)for(let i=0;i<11;i++){const x=9+i*2+(i>5?1:0),y=hy+2-Math.round(Math.sin(i/10*3.14)*4);r(x,y,2,2,i%2?'#1c6c38':'#fff');if(!(i%2)){p(x,y-1,'#fff');p(x-1,y,'#fff');p(x,y,G)}else p(x+1,y+1,'#38b048')}
  if(hd==10)o((p,r)=>{for(let y=-6;y<1;y++){const w=y<-5?7:y<-4?10:12;for(let x=-w;x<=w;x++)p(20+x,hy+y,x>w-3?'#4c4038':(x*2+y*3+60)%7==0?'#a89880':'#786858')}r(7,hy+1,27,2,'#4c4038')});
  if(hd==11)o((p,r)=>{for(let y=-9;y<3;y++){const w=y<-8?6:y<-6?9:y<-4?11:13;for(let x=-w;x<=w;x++)p(20+x,hy+y,y<-6?'#8c1430':(y*2+Math.round(Math.abs(x+(y&1?3:-3))*.5)+40)%5==0?'#c8bfa8':x>w-3?'#d8ccb0':'#fffaf0')}});
  if(hd==14)o((p,r)=>{for(let y=-7;y<2;y++){const w=y<-6?6:y<-5?9:y<-3?11:12;for(let x=-w;x<=w;x++)p(20+x,hy+y,y==-3||y==-2?(x+40)%4<2?cream:C:x>w-3?c1:C)}for(let x=-13;x<=13;x++)for(let y=1;y<4;y++)p(20+x,hy+y,(x+40)%3==0?c3:c1);r(18,hy-10,5,4,cream);r(19,hy-11,3,1,cream)});
  if(hd==15)o((p,r)=>{for(let y=-8;y<0;y++){const w=y<-7?7:9;for(let x=-w;x<=w;x++)p(20+x,hy+y,y>-3?'#8c1430':(x+y*2+60)%3==0?'#c89838':'#f0d890')}for(let x=-17;x<=17;x++)for(let y=0;y<3;y++)if(y<2||Math.abs(x)<15)p(20+x,hy+y,y==2?'#c89838':(x+60)%3==0?'#c89838':'#f0d890')});
  if(hd==16)o((p,r)=>{r(29,hy-1,6,5,'#d8283c');r(30,hy-2,4,7,'#d8283c');r(31,hy,2,2,'#ffcc33');p(30,hy-1,'#ff8868');p(33,hy+3,'#8c1430');r(27,hy+3,2,2,'#38b048')});
  if(hd==17)o((p,r)=>{for(let y=-4;y<3;y++){const w=y<-3?7:y<-2?10:12;for(let x=-w;x<=w;x++)p(20+x,hy+y,(x+y*3+60)%6==0&&y%2==0?cream:x>w-3?c1:C)}r(32,hy+1,3,3,c1);r(33,hy+4,2,4,C)});
  // نضارات وحلق
  if([1,2,4,5].includes(ex)){const gy=ex==5?hy+13:hy+10,fr=ex==1?'#88481c':ex==5?'#c89838':K,R=ex==5?2:3;for(const f of[-1,1]){const X=20+f*5;for(let y=-R;y<=R;y++)for(let x=-R-(ex==4?1:0);x<=R+(ex==4&&0);x++){const e=Math.abs(y)==R||x==R||x==-R-(ex==4?1:0),co_=Math.abs(y)==R&&(x==R||x==-R-(ex==4?1:0));if(ex!=4&&co_)continue;if(ex==2)p(X+x,gy+y,y==-1&&x==-1||y==0&&x==-2?'#7884a0':K);else if(e)p(X+x,gy+y,fr)}if(ex!=5)p(20+f*10,gy-1,fr)}r(ex==4?19:18+1,gy-1,3,1,fr)}
  if(ex==3&&!hij&&!kef)for(const f of[-1,1]){p(20+f*13,hy+14,G);r(20+f*13-(f>0?0:0),hy+15,1,3,g1);p(20+f*13,hy+17,'#d8283c')}
  if(ex==6)o((p,r)=>{for(let i=0;i<8;i++)p(29+(i>>1)+ (i>3?1:0),hy+11-i,i<2?'#e8a878':i>6?'#d8283c':G)});
  return m};
const url={};const src=(code,pose=0)=>{if(!ok(code))code=from(hash(code));const k=code+pose;if(url[k])return url[k];const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');for(const[q,h]of paint(code,pose)){const[a,b]=q.split(',');x.fillStyle=h;x.fillRect(+a,+b,1,1)}return url[k]=c.toDataURL()};
// وجه اللاعب من اسمه: إنت، أو واحد من السهرة، أو واحد من شلّة القهوة. اسم ما منعرفه (لون، فريق): ولا شي
const BT=['أبو صطيف','أبو عبدو','أم زكي','أبو مروان'];
const av=(nm,c='')=>{const p=typeof Room!='undefined'&&Room.V?.ps?.find(p=>p.n==nm),lk=p?p.lk:nm=='إنت'||nm=='أنت'?me:'',b=BT.indexOf(nm);return lk?`<img class="av lkf ${c}" src="${src(lk,0)}" alt="">`:b>=0?`<i class="avb ${c}">${CardArt.av(b)}</i>`:''};
return{av,F,G,EC,N,ok,rand,from,hash,src,paint,d36,W,H,CC,SK,HC,get me(){return me},set me(v){if(ok(v)){me=v;store.set('look',v)}}}})();
