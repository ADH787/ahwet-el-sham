// ---------- شكلي: شخصية كل واحد بالسهرة. تسع خانات، وكل خانة حرف، يعني الشكل كله تسع حروف ----------
const Look=(()=>{
const SK=['#f6cfa8','#e8a878','#d08c5c','#a8683c','#7c4828'],HC=['#241820','#5c3418','#8c4420','#d8a040','#8c8c9c','#f0ece4'],
 CC=['#d8283c','#2858a8','#1c7c48','#e0a020','#0c7078','#7c3c98','#f0e8d4','#3c3038','#d06090','#b85c20'];
// [الاسم، الخيارات]
const F=[
[['البشرة','البشرة'],['حنطي فاتح','حنطي','قمحي','أسمر','أسمر غامق']],
[['الشعر','الشعر'],['قصير','مفروق','كيرلي','طويل','كعكة','جدايل','أصلع','كاريه']],
[['لون الشعر','لون الشعر'],['أسود','بني','كستنائي','أشقر','شايب','أبيض']],
[['الدقن','اللحية'],['بلا','شوارب','شوارب مبرومة','دقن خفيفة','دقن كاملة','سكسوكة']],
[['ع الراس','غطاء الرأس'],['بلا','طربوش','شماغ أحمر','كوفية','غترة بيضا','حجاب سكري','حجاب زهر','حجاب تركواز','طاقية','طوق ياسمين','كاسكيت']],
[['اللبس','اللباس'],['قميص','صدرية','جلابية','ثوب مطرّز','عباية','كنزة','فستان','قميص رياضة']],
[['اللون','اللون'],['أحمر','أزرق','أخضر','خردلي','تركواز','بنفسجي','سكري','فحمي','زهر','قرفة']],
[['بالإيد','في اليد'],['ولا شي','شاي','متّة','قهوة مرّة','مسبحة','كتاب','وردة']],
[['إضافات','إضافات'],['بلا','نضارات','نضارات شمس','حلق','نمش']]];
const N=F.map(f=>f[1].length),d36='0123456789abcdefghijklmnopqrstuvwxyz';
const ok=s=>typeof s=='string'&&s.length==9&&[...s].every((c,i)=>{const n=d36.indexOf(c);return n>=0&&n<N[i]});
const hash=s=>{let h=7;for(const c of String(s))h=Math.imul(h,31)+c.charCodeAt(0)>>>0;return h};
const from=n=>{let r=n>>>0||1;const g=k=>{r=Math.imul(r^r>>>15,2246822519)+13>>>0;return(r>>>8)%k},wo=g(2),a=N.map(n=>g(n));
  a[0]=g(4);a[2]=g(5)?g(3):g(6);if(wo){a[1]=[3,4,5,7][g(4)];a[3]=0;a[4]=[0,0,5,6,7,9][g(6)];a[5]=[0,3,5,6][g(4)];a[8]=[0,3,1,3][g(4)]}else{a[1]=[0,1,2,6][g(4)];a[3]=[0,1,2,3,4,5][g(6)];a[4]=[0,0,1,2,3,10,8][g(7)];a[5]=[0,1,2,4,5,7][g(6)];a[8]=[0,0,1,2][g(4)]}return a.map(x=>d36[x]).join('')};
const rand=()=>from(Math.random()*4e9);
let me=store.get('look','');if(!ok(me)){me=rand();store.set('look',me)}
const sh=(h,k)=>'#'+[1,3,5].map(i=>Math.max(0,Math.min(255,Math.round(k<0?parseInt(h.slice(i,i+2),16)*(1+k):parseInt(h.slice(i,i+2),16)+(255-parseInt(h.slice(i,i+2),16))*k))).toString(16).padStart(2,'0')).join('');
const K='#140c1c',W=40,H=68;
// pose: 0 ع كرسي، 1 متربّع ع الأرض. بيرجّع خريطة بكسلات
const paint=(code,pose)=>{const [sk,hr,hc,bd,hd,cl,co,hn,ex]=[...code].map(c=>d36.indexOf(c)),m=new Map();
  const o=f=>{const n=new Map(),p=(x,y,c)=>n.set(Math.round(x)+','+Math.round(y),c),r=(x,y,w,h,c)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)p(x+i,y+j,c)};f(p,r);
    for(const k of n.keys()){const[x,y]=k.split(',').map(Number);for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]]){const q=(x+i)+','+(y+j);if(!n.has(q))m.set(q,K)}}for(const[k,c]of n)m.set(k,c)},
   p=(x,y,c)=>m.set(x+','+y,c),r=(x,y,w,h,c)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)p(x+i,y+j,c)};
  const S=SK[sk],s1=sh(S,-.17),s2=sh(S,.3),h0=HC[hc],h1=sh(h0,-.3),h2=sh(h0,.22),C=CC[co],c1=sh(C,-.28),c2=sh(C,.22),c3=sh(C,-.48),cream='#fff6dc',G='#ffcc33',g1='#c89838';
  const hij=hd>4&&hd<8,B=[,,,,,'#f0e4c8','#e08ca0','#28a0a0'][hd],b1=B&&sh(B,-.18),b2=B&&sh(B,.3),robe=[2,3,4,6].includes(cl),Y=pose?10:0,y0=31+Y; // y0: الرقبة
  const pants=cl==1?'#3c3038':cl==7?cream:'#34466c',pn=sh(pants,-.25);
  // شعر من ورا
  if(!hij&&(hr==3||hr==5||hr==7)){const L=hr==3?17:hr==7?6:0;if(L)o((p,r)=>{for(let y=y0-14;y<y0+L;y++){const w=y>y0+L-3?9:11;for(let x=-w;x<=w;x++)p(20+x-.0,y,Math.abs(x)>9?h1:h0)}})}
  if(hd>1&&hd<5)o((p,r)=>{for(let y=y0-15;y<y0+7;y++)for(let x=-10;x<=10;x++)p(20+x,y,hd==4?'#c8bfa8':'#b8a890')});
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
  // الراس
  const hy=y0-19;o((p,r)=>{for(let y=0;y<17;y++){const w=y<1?6:y<2?7:y<12?8:y<14?7:y<16?6:4;for(let x=-w;x<=w;x++)p(20+x,hy+y,x>w-2||y>15?s1:S)}if(!hij)for(const f of[-1,1]){r(20+f*9,hy+7,1,4,f>0?s1:S)}});
  // وش بيبتسم
  const br=hc==5||hc==4?'#8c8c9c':h1;for(const f of[-4,4]){r(20+f-1,hy+8,2,3,K);p(20+f-1,hy+8,'#fff');r(20+f-1-(f>0?0:0),hy+5,3,1,br)}r(20,hy+10,1,2,s1);p(19,hy+11,s1);p(13,hy+11,'#e88878');p(14,hy+11,'#e88878');p(26,hy+11,'#e88878');p(27,hy+11,'#e88878');
  if(bd<3||bd==5){r(18,hy+13,5,1,'#8c1430');p(17,hy+12,'#8c1430');p(23,hy+12,'#8c1430')}
  if(ex==4)for(const[x,y]of[[14,9],[16,12],[24,12],[26,9]])p(x,hy+y,s1);
  const beard=(f)=>{for(let y=9;y<20;y++){const w=y<13?8:y<16?7:y<18?5:3;for(let x=-w;x<=w;x++){if(y<13&&Math.abs(x)<7-(y>11?2:0))continue;if(y==13&&Math.abs(x)<3)continue;f(20+x,hy+y,x>w-2?h1:(x+y)%5==0?h2:h0)}}};
  if(bd==4){o(p_=>beard(p_));r(18,hy+13,5,1,'#8c1430');r(16,hy+12,9,1,h0)}
  if(bd==3){for(let y=10;y<17;y++){const w=y<14?8:y<16?6:4;for(let x=-w;x<=w;x++)if((Math.abs(x)>5||y>14)&&(x+y)%2==0)p(20+x,hy+y,h1)}r(18,hy+13,5,1,'#8c1430')}
  if(bd==1){r(16,hy+12,9,1,h0);r(17,hy+11,3,1,h0);r(21,hy+11,3,1,h0)}
  if(bd==2){r(15,hy+12,11,1,h0);r(17,hy+11,7,1,h0);for(const f of[-1,1]){p(20+f*6,hy+11,h0);p(20+f*7,hy+10,h0);p(20+f*7,hy+9,h0)}}
  if(bd==5){r(17,hy+12,7,1,h0);r(18,hy+15,5,2,h0);r(19,hy+17,3,1,h0)}
  // الشعر من قدّام
  if(!hij&&hr!=6&&!(hd>1&&hd<5)){o((p,r)=>{const cap=(y1,f)=>{for(let y=-3;y<y1;y++){const w=y<-2?6:y<0?8:9;for(let x=-w;x<=w;x++)if(f(x,y))p(20+x,hy+y,x>w-2?h1:(x+y*2+90)%7==0?h2:h0)}};
      if(hr==0)cap(9,(x,y)=>y<3||Math.abs(x)>7&&y<7);if(hr==1)cap(9,(x,y)=>y<2||y<5-(x+9)*.22||Math.abs(x)>7&&y<7);
      if(hr==2)for(let i=0;i<13;i++){const a=Math.PI*(1+i/12),X=20+Math.cos(a)*9,Z=hy+5+Math.sin(a)*7;for(let y=-3;y<=3;y++)for(let x=-3;x<=3;x++)if(x*x+y*y<9)p(X+x,Z+y,x+y>2?h1:x+y<-2?h2:h0)}
      if(hr==3||hr==7||hr==5)cap(14,(x,y)=>y<2||y<6-Math.abs(x+2)*.9||Math.abs(x)>7);if(hr==4)cap(8,(x,y)=>y<3-Math.abs(x)*.1||Math.abs(x)>7&&y<7)});
    if(hr==4&&hd!=1&&hd!=10&&hd!=8)o((p,r)=>{for(let y=-3;y<=3;y++)for(let x=-4;x<=4;x++)if(x*x+y*y*1.6<15)p(20+x,hy-5+y,x+y>2?h1:x+y<-2?h2:h0)});
    if(hr==5)o((p,r)=>{for(const f of[-1,1])for(let i=0;i<17;i++){const w=i>14?1:2;for(let x=-w;x<=w;x++)p(20+f*10+x,hy+12+i,i==14?'#d8283c':(i+Math.abs(x))%4==0?h1:(i+x)%4==1?h2:h0)}})}
  if(hr==6&&!hij&&!hd){r(15,hy+1,3,1,s2);p(14,hy+2,s2)}
  // ع الراس
  if(hij){o((p,r)=>{for(let y=-3;y<25;y++){const w=y<-2?6:y<-1?8:y<0?9:y<15?10:y<18?11:y<22?12:9;for(let x=-w;x<=w;x++){if(y>2&&y<16&&Math.abs(x)<=(y<4?5:y<13?7:y<15?5:3))continue;p(20+x,hy+y,x>w-3?b1:x<-w+2?b2:B)}}});for(let i=0;i<9;i++)p(14+i,hy+17+(i>>1),b1);for(let i=0;i<7;i++)p(25-i,hy+20+(i>>1),b1)}
  if(hd==1){o((p,r)=>{for(let y=-9;y<3;y++){const w=y<-7?6:7+(y+8)*.18;for(let x=-Math.round(w);x<=w;x++)p(20+x,hy+y,x>w-3?'#8c1430':x<-w+3&&x>-w+1?'#ff8868':'#d8283c')}});for(const[x,y]of[[20,-10],[21,-9],[23,-9],[25,-8],[27,-7],[28,-6],[28,-5]])r(x,hy+y,2,1,K);r(28,hy-4,2,1,G);r(27,hy-3,3,6,K);p(28,hy-2,'#3c3038')}
  if(hd>1&&hd<5){const A=hd==2?'#d8283c':hd==3?'#2c2430':'#e0d8c4';o((p,r)=>{for(let y=-4;y<27;y++){const w=y<-3?6:y<-2?8:y<3?9:y<14?11:y<22?12:11-(y-22);for(let x=-w;x<=w;x++){if(y>2&&Math.abs(x)<=(y<14?8:y<18?8:7))continue;p(20+x,hy+y,hd==4?(x>w-3?'#c8bfa8':'#fffaf0'):(x+y+80)%4==0||(x-y+80)%4==0?A:cream)}}});o((p,r)=>{r(11,hy-1,19,2,K);r(12,hy-1,16,1,'#3c3038')});if(hd!=4)for(const f of[-1,1])for(let i=0;i<3;i++)p(20+f*(9+i%2*2),hy+27,cream)}
  if(hd==8)o((p,r)=>{for(let y=-4;y<2;y++){const w=y<-3?6:y<-2?8:9;for(let x=-w;x<=w;x++)p(20+x,hy+y,y==1?'#d8ccb0':(x+y*2+40)%4==0?'#d8ccb0':'#fffaf0')}});
  if(hd==9)for(let i=0;i<9;i++){const x=11+i*2+(i>4?1:0),y=hy+1-Math.round(Math.sin(i/8*3.14)*3);r(x,y,2,2,i%2?'#1c6c38':'#fff');if(!(i%2)){p(x,y-1,'#fff');p(x-1,y,'#fff');p(x,y,G)}else p(x+1,y+1,'#38b048')}
  if(hd==10)o((p,r)=>{for(let y=-5;y<1;y++){const w=y<-4?6:y<-3?8:9;for(let x=-w;x<=w;x++)p(20+x,hy+y,x>w-3?'#4c4038':(x*2+y*3+60)%7==0?'#a89880':'#786858')}r(10,hy+1,21,2,'#4c4038')});
  if(ex==1||ex==2){for(const f of[-4,4]){for(let y=-2;y<=2;y++)for(let x=-3;x<=2;x++){const e=x==-3||x==2||y==-2||y==2;if(e&&(x==-3||x==2)&&Math.abs(y)==2)continue;if(ex==2)p(20+f+x,hy+9+y,y==-1&&x==-1?'#7884a0':K);else if(e)p(20+f+x,hy+9+y,'#88481c')}}r(19,hy+8,2,1,ex==2?K:'#88481c')}
  if(ex==3)for(const f of hij?[]:[-10,10]){p(20+f,hy+11,G);p(20+f,hy+12,g1)}
  return m};
const url={};const src=(code,pose=0)=>{if(!ok(code))code=from(hash(code));const k=code+pose;if(url[k])return url[k];const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');for(const[q,h]of paint(code,pose)){const[a,b]=q.split(',');x.fillStyle=h;x.fillRect(+a,+b,1,1)}return url[k]=c.toDataURL()};
return{F,N,ok,rand,from,hash,src,paint,d36,W,H,CC,SK,HC,get me(){return me},set me(v){if(ok(v)){me=v;store.set('look',v)}}}})();
