// قعدة السهرة الأونلاين: مكان لكل بلد، والناس بيقعدوا فيه. بيكتب art/m-<id>.png (640×325: الكراسي بالنص، والباقي حيطان وأرض لتعبّي الشاشة)
// node tools/majlis.js [id…]     الكراسي نفسها بكل الأماكن (js/majlis.js)، بس شو تحتهن بيختلف
const fs=require('fs'),path=require('path'),zlib=require('zlib'),R0=path.join(__dirname,'..');
const src=fs.readFileSync(R0+'/tools/themes.js','utf8'),{XCOL,TOWNS,calmer}=new Function(src+';return{XCOL,TOWNS,calmer}')();
const COL=[...'#140c1c #fff6dc #d8283c #8c1430 #5c0c24 #ffcc33 #f07818 #18a0a0 #0c5c68 #083844 #38b048 #1c6c38 #88481c #502810 #301408 #c0c8d8 #7884a0 #58b8f8 #b8ecf8 #c89838 #e8d8a8 #102450 #c8a070 #e0c08c #a87c54 #3c3038 #281c28 #a05840 #783c30 #2858a8 #f0d890 #ff8868 #b06a30 #e8a878 #c07850 #90e070 #ffe88c #d08c78 #dccfae #bfae8a'.split(' '),...XCOL].map(c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)));
// الرسم كله بإحداثيات القعدة 0..400، والصورة أعرض من كل جنب بـ120 وأطول من تحت بـ100
let W=400,H=325,X0=-120,X1=520,NW=640;const WY=122,FY=134,BK=[60,100,140,180,220,260,300,340],SD=[[22,182],[378,182],[62,218],[338,218]];
const rnd=n=>{const v=Math.sin(n*127.1)*43758.5;return v-Math.floor(v)},rn=(x,y)=>rnd(x*12.9+y*78.2),abs=Math.abs,fl=Math.floor,B4=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]],mod=(a,b)=>((a%b)+b)%b;
const star=(u,v,k)=>Math.max(u,v)<k||u+v<k*1.42;
// ===== لوحة =====
const mk=()=>{const g=new Int16Array(NW*H).fill(0),T={g};
  T.P=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(x>=X0&&y>=0&&x<X1&&y<H&&c>=0)g[y*NW+x-X0]=c};T.R=(x,y,w,h,c)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)T.P(x+i,y+j,c)};T.at=(x,y)=>g[y*NW+x-X0];
  // طبقة إلها خط غامق حواليها
  T.o=f=>{const m=new Map(),P=(x,y,c)=>m.set(Math.round(x)+','+Math.round(y),c),R=(x,y,w,h,c)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)P(x+i,y+j,c)};f(P,R);const e=[];for(const k of m.keys()){const[x,y]=k.split(',').map(Number);for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]])if(!m.has((x+i)+','+(y+j)))e.push([x+i,y+j])}e.forEach(([x,y])=>T.P(x,y,0));for(const[k,c]of m){const[x,y]=k.split(',').map(Number);T.P(x,y,c)}};
  T.ball=(cx,cy,r,C,ry=r)=>T.o(P=>{for(let y=-ry;y<=ry;y++)for(let x=-r;x<=r;x++)if((x/r)**2+(y/ry)**2<=1.06){const k=(x/r*.8+y/ry*.6+1)/2*(C.length-1)+(mod(x+y,2)?.3:-.3);P(cx+x,cy+y,C[Math.max(0,Math.min(C.length-1,Math.round(k)))])}});
  return T};
// ===== قطع بتتكرر =====
const lamps=[-90,70,200,330,490];
const room=(T,t)=>{for(let y=0;y<H;y++)for(let x=X0;x<X1;x++){let c;if(y<17)c=t.top(x+120,y+6);else if(y<WY){let l=0;for(const q of lamps){const d=1-Math.hypot((x-q)/95,(y-40)/75);if(d>l)l=d}c=t.wall(x+120,y+6,l*17-(y>104?(y-104)/3:0)*1.2)}else if(y<FY)c=t.dado(x+120,186+(y-WY));else c=t.floor(x+120,213+(y-FY));T.P(x,y,c)}for(let x=X0;x<X1;x++){T.P(x,FY-1,0);for(let y=FY;y<FY+5;y++)if((x+y)%2)T.P(x,y,25)}};
// منظر من بلد: قص من y0
const view=(T,p,x0,y0,oy=0,h=99,w=p.w,ox=0,mask)=>{for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(!mask||mask(x,y))T.P(x0+x,y0+y,p.at(x+ox,y+oy))};
const arch=(T,cx,y0,w,h,[a,b],p,ox=0,oy=0,t=6)=>{const r=w/2+t;for(let y=-t;y<h;y++)for(let x=-r;x<=r;x++){const top=y<w/2,d=top?Math.hypot(x,(y-w/2)):abs(x);if(d>r)continue;if(d>w/2){const an=top?fl((Math.atan2(y-w/2,x)/Math.PI+1)*9):fl(y/9);T.P(cx+x,y0+y,d>r-1||d<w/2+1?0:an%2?a:b)}else T.P(cx+x,y0+y,p?p.at(x+(p.w>>1)+ox,y+oy):0)}};
const sadaf=(i,j)=>{const d=abs(mod(i,8)-4)+abs(j-2);return d<1?2:d<2?1:d<3?15:d<4?14:j==0||j==4?1:19};
// فانوس معلّق
const lamp=(T,x,y,C=[36,5,6])=>{for(let i=12;i<y;i++)T.P(x,i,i%2?13:19);T.o((P,R)=>{R(x-1,y,3,2,19);for(let j=0;j<5;j++)R(x-j-1,y+2+j,2*j+3,1,j%2?19:5);for(let j=0;j<11;j++)for(let i=-4;i<=4;i++)P(x+i,y+7+j,abs(i)==4||i==0?19:j%5==2?2:C[(i+j+20)%3]);for(let j=0;j<4;j++)R(x-4+j,y+18+j,9-2*j,1,j%2?5:19);P(x,y+22,5)})};
// سجادة أرض بمنظور: f(u -1..1, v 0..1, X, y)
const rug=(T,cx,y0,y1,w0,w1,f)=>T.o(P=>{for(let y=y0;y<=y1;y++){const v=(y-y0)/(y1-y0),w=w0+(w1-w0)*v;for(let x=-Math.round(w);x<=w;x++)P(cx+x,y,f(x/w,v,Math.round(x/w*w1),y,Math.min(w-abs(x),y-y0,y1-y)))}});
const persian=(a,b,c,d)=>(u,v,X,y,e)=>{if(e<1)return 14;if(e<2)return c;if(e<5)return mod(X+y,6)<2?c:mod(X+y,6)<4?1:b;if(e<6)return c;const m=abs(X)*.62+abs(y-(195))*1.9;if(m<8)return c;if(m<14)return 1;if(m<20)return d;if(m<23)return c;const q=abs(mod(X,22)-11)+abs(mod(y*2,20)-10);return q<2?1:q<4?c:q<5?b:mod(X*3+y*7,17)<1?d:a};
// نقشات بساط/مدّ بدوي (سدو): خطوط ومعيّنات
const sadu=(C=[2,0,1,5])=>(X,y)=>{const Y=mod(y,12);return Y<1||Y==11?C[1]:Y<3?(mod(X,4)<2?C[2]:C[1]):Y>8?(mod(X,4)<2?C[1]:C[2]):(d=>d<2?C[3]:d<3?C[1]:d<5?C[2]:C[0])(abs(mod(X,14)-7)+abs(Y-5.5)*1.3)};
const calm=(a,b,C)=>(X,y)=>{const Y=mod(y,28);return Y<12?sadu(C)(X,y-fl(y/28)*28):Y<14||Y>25?b:Y==19?(mod(X,6)<3?b:a):a};
const stripe=C=>(X)=>C[mod(fl(X/2),C.length)];
// ديوان: خشب مطعّم وفرشة ومساند
const divan=(T,x0,x1,o)=>{const w=x1-x0;T.o((P,R)=>{R(x0,o.top??104,w,30,o.wood);for(let x=0;x<w;x++)for(let j=0;j<5;j++)P(x0+x,(o.top??104)+1+j,o.inlay?sadaf(x,j):j==2?19:o.wood)});
  // مساند الضهر
  for(let x=x0+3,i=0;x<x1-8;x+=o.cw||32,i++){const cw=Math.min(o.cw||32,x1-3-x)-2;if(cw<9)break;T.o(P=>{for(let j=0;j<22;j++)for(let k=0;k<cw;k++){if((j<2||j>19)&&(k<2-j%19||k>cw-3))continue;const e=Math.min(k,cw-1-k,j,21-j);P(x+k,109+j,e<1?o.edge:o.pat(k+i*3,j,i,cw))}})}
  T.o(P=>{for(let j=0;j<9;j++)for(let x=0;x<w;x++)P(x0+x,130+j,j==0?o.hi:j>6?o.edge:o.seat(x,j))});
  T.o((P,R)=>{for(let j=0;j<16;j++)for(let x=0;x<w;x++){const g=mod(x,26);P(x0+x,140+j,j<5?(o.inlay?sadaf(x,j):j==2?19:o.wood):j==5?14:g<2?o.wood:g<4||g>23||j<7||j>13?14:o.panel(g-13,j-10,x))}})};
// طبلية/صينية نحاس وعليها كاسات شاي ودلّة
const cup=(T,x,y)=>{T.o((P,R)=>{R(x-2,y+4,5,1,1);R(x-1,y-1,3,1,18);R(x-1,y,3,2,6);R(x-1,y+2,3,2,2);P(x-1,y+1,5)})};
const dallah=(T,x,y,s=1)=>T.o((P,R)=>{for(let j=0;j<13;j++){const w=j<3?2:j<8?2+(j-3)*.7:5-(j>10?j-10:0);for(let i=-Math.round(w);i<=w;i++)P(x+i,y-13+j,i<-w*.3?36:i<w*.4?5:19)}R(x-1,y-16,3,2,19);P(x,y-17,5);R(x+4,y-12,3,1,19);R(x+7,y-13,2,2,5);P(x+9,y-14,5);P(x+6,y-11,19);R(x-6,y-11,2,1,13);R(x-7,y-10,1,6,13);R(x-6,y-4,2,1,13)});
const tray=(T,x,y,rx=30)=>{T.o(P=>{for(let j=-7;j<=7;j++)for(let i=-rx;i<=rx;i++){const d=(i/rx)**2+(j/7)**2;if(d<=1.04)P(x+i,y+j,d>.8?(i+j<0?36:19):d>.62?12:mod(i*3+j*5,11)<2?5:d<.2&&(i+j)%3?5:19)}})};
const legs=(T,x,y,w,h)=>T.o((P,R)=>{for(const f of [-1,1]){for(let j=0;j<h;j++)R(x+f*(w-j*.6)-1,y+j,3,1,j%4?12:13)}for(let j=0;j<h;j++)R(x-1,y+j+2,3,1,j%4?12:13)});
const table=(T,x,y,rx,o={})=>{legs(T,x,y+4,rx-6,18);tray(T,x,y,rx);if(o.mat){for(const i of [-14,0,14])T.o((P,R)=>{R(x+i-3,y-6,7,6,13);R(x+i-3,y-6,7,1,24);R(x+i-2,y-7,5,1,55);R(x+i+2,y-12,1,6,15);P(x+i+3,y-13,15)})}else{for(const i of [-18,-8,14])cup(T,x+i,y-3+(i==-8?3:0));dallah(T,x+4,y+1)}};
const hearth=(T,x,y,fire=1)=>{T.o(P=>{for(let j=-7;j<=9;j++)for(let i=-31;i<=31;i++){const d=(i/31)**2+(j/8.5)**2;if(d<=1)P(x+i,y+j,d>.72?(mod(fl(Math.atan2(j,i)*7),2)?45:46):d>.62?25:(fire&&rn(i,j)>.55)?(rn(j,i)>.5?6:2):rn(i,j)>.4?25:47)}});
  if(fire)for(let i=-13;i<=13;i++){const h=(14-abs(i))*(.6+rnd(i+x)*.7);for(let j=0;j<h;j++)T.P(x+i,y+1-j,j<h*.35?5:j<h*.7?6:2)}T.o((P,R)=>{for(let k=0;k<20;k++){P(x-12+k,y+3-(k>>2),13);P(x-12+k,y+4-(k>>2),12);P(x+10-k,y+4-(k>>2),13);P(x+10-k,y+5-(k>>2),12)}});dallah(T,x-23,y+5);dallah(T,x+22,y+6)};
const stool=(T,x,y)=>T.o((P,R)=>{R(x-12,y-20,25,4,20);for(let i=-12;i<=12;i++)for(let j=0;j<4;j++)P(x+i,y-20+j,(i+j*2+40)%4<2?23:19);for(const f of [-10,8]){R(x+f,y-16,3,17,12);R(x+f,y-16,1,17,32)}R(x-8,y-9,17,2,13)});
const chair=(T,x,y,c,d)=>{T.o((P,R)=>{R(x-14,y-46,3,44,c);R(x+12,y-46,3,44,c);for(const j of [-44,-37])R(x-11,y+j,23,3,d)});stool2(T,x,y,c,d)};
const stool2=(T,x,y,c,d)=>T.o((P,R)=>{for(let i=-14;i<=14;i++)for(let j=0;j<4;j++)P(x+i,y-20+j,j==3?19:(i+j*2+40)%4<2?20:23);for(const f of [-14,12]){R(x+f,y-16,3,17,c);R(x+f,y-16,1,17,d)}R(x-11,y-10,23,2,d);R(x-11,y-5,23,1,c)});
// فرشة ع الأرض ومسند: للي بيقعدوا متربّعين
const mat=(T,x,y,w,pat,edge,bk)=>{if(bk)T.o(P=>{for(let j=0;j<24;j++)for(let i=-w;i<=w;i++){if((j<2||j>21)&&abs(i)>w-2)continue;P(x+i,y-31+j,Math.min(w-abs(i),j,23-j)<1?edge:bk(i+w,j))}});T.o(P=>{for(let j=0;j<11;j++)for(let i=-w-2;i<=w+2;i++)P(x+i,y-7+j,j<1||j>9||abs(i)>w+1?edge:pat(i+90,j))})};
const madd=(T,y,o)=>{T.o(P=>{for(let j=0;j<24;j++)for(let x=36;x<=364;x++){const g=mod(x-40,40);P(x,y-32+j,g==0||g==39?0:j<1||j>22||g==1||g==38?o.edge:o.bk(g-2,j,fl((x-40)/40)))}});T.o(P=>{for(let j=0;j<13;j++)for(let x=34;x<=366;x++)P(x,y-8+j,j<1||j>11?o.edge:o.pat(x,j))});for(const[x,Y]of SD)mat(T,x,Y,20,o.pat,o.edge)};
const pot=(T,x,y,c=11,f=2)=>{T.o((P,R)=>{for(let j=0;j<14;j++)R(x-7+fl(j/5),y-14+j,15-2*fl(j/5),1,j<3?27:j%5==3?31:27)});T.o(P=>{for(let i=0;i<150;i++){const a=rnd(i)*6.28,r=rnd(i+50)*11;P(x+Math.cos(a)*r,y-24+Math.sin(a)*r*.9,rnd(i*3)>.86?f:rnd(i*5)>.5?c:10)}})};
const small=t=>t.pane();
// الشام مرسومة بـbuild.js مو بـthemes.js، فمنعيد حيطها وأرضها هون
let SHAM={top:(x,y)=>{if(y<5)return 14;if(y<7)return 19;const X=(x%27-13)*.6,Y=(y-14)*.6,d=abs(X)+abs(Y);return y==22?0:y==7||y==21?19:d<1.5?5:d<3.4?7:d<4.9?1:abs(X)>5.6&&abs(Y)<1.6?5:3},
 wall:(x,y,l)=>{const r=fl((y-23)/15),t=(y-23)%15,k=[0,1,0,2][mod(r,4)],bw=k==1?43:33,off=(r%2)*(bw>>1)+fl(rnd(r)*10),bx=fl((x+off)/bw),jx=(x+off)%bw,n=(rnd(bx*7+r*31)-.5)*5+l,b=B4[y&3][x&3],C=k==0?[24,22,23]:k==1?[26,25,25]:[28,27,27];return t==14||jx==0?(k==1?0:k==0?24:28):n>b*.8+3?C[2]:n>-b*.5-1.5?C[1]:C[0]},
 dado:(x,y)=>{const u=abs(x%31-15)*.6,v=abs(y-193.5)*.6,m=u+v;return m<2?5:m<4.4?2:(u<.9||v<.9)&&m<8.6?10:abs(u-v)<.95&&m<11.2?7:abs(m-13)<.75?29:1},
 floor:(x,y)=>{const X=x%44,Y=(y-213)%29,k=fl(x/44)+fl((y-213)/29),u=abs(X-21.5)/22,v=abs(Y-14)/14.5,m=Math.max(u,v);return m>.93?25:m>.84?38:m>.78?37:k%2?(star(u,v,.14)?37:star(u,v,.3)?1:star(u,v,.42)?25:38):u+v<.16?25:u+v<.6?37:u+v<.7?25:38}};
const quiet=calmer(COL);SHAM=quiet(SHAM);for(const k in TOWNS)TOWNS[k]=quiet(TOWNS[k]);
// لوحة منظر عريضة للأماكن المفتوحة
const wide=(T,y1,f)=>{for(let y=0;y<y1;y++)for(let x=X0;x<X1;x++)T.P(x,y,f(x,y))};
const sky=(cs,h)=>(x,y)=>{const t=y/h*(cs.length-1),i=fl(t);return y>=h?cs.at(-1):t-i>B4[y&3][x&3]/16*.9+.05?cs[Math.min(i+1,cs.length-1)]:cs[i]};
const post=(T,x,c,d,z,y0=0,y1=136,w=6)=>T.o((P,R)=>{R(x-w/2,y0,w,y1-y0,c);R(x-w/2,y0,1,y1-y0,z);R(x+w/2-1,y0,1,y1-y0,d)});
const niche=(T,cx,y0,w,h,f)=>T.o(P=>{for(let y=0;y<h;y++)for(let x=-w;x<=w;x++){const top=y<w?Math.sqrt(Math.max(0,w*w-(w-y)**2)):w;if(abs(x)>top+.5)continue;const e=Math.min(top-abs(x),h-1-y,y);P(cx+x,y0+y,e<2?19:f(x,y,e))}});
// أغراض الجناحين: صندوق خشب، نبتة، صينية ع قوايم، وكنبة صغيرة. كل بلد إله لونه
const chest=(T,x,y,o={})=>T.o((P,R)=>{const w=o.w||30;for(let j=0;j<26;j++)for(let i=-w;i<=w;i++)P(x+i,y-26+j,j<5?(o.inlay?sadaf(i+w,j):j==2?19:o.c||12):j==5||j==6?14:abs(i)>w-2||j>23?o.d||13:(d=>d<3?5:d<5?1:d<7?19:d<8?14:o.c||12)(abs(mod(i+w,o.g||20)-(o.g||20)/2)+abs(j-15)*1.1));R(x-w+2,y,5,4,13);R(x+w-6,y,5,4,13);R(x-2,y-22,5,5,19);R(x-1,y-20,3,2,14)});
const wings=(f)=>{f(-62,1);f(462,-1)};
const S={
// ليوان بيت شامي: ديوان صدف ومخمل، وبحرة قدّامه
sham(T){room(T,SHAM);const glass=(x,y)=>{const u=abs(x),v=abs(mod(y,18)-9);return u<1||v<.6?14:u+v<3?5:u+v<6?2:u+v<9?17:(x+y)%7<3?10:36};
  for(const x of [-62,44,356,462])arch(T,x,28,34,66,[1,25],{w:0,at:glass});
  // صدر الليوان: خشب عجمي مدهون وقوس
  arch(T,200,24,150,84,[1,25],{w:0,at:(x,y)=>{const X=mod(x,30)-15,Y=mod(y-6,30)-15,q=abs(X)+abs(Y);return abs(X)>13||abs(Y)>13?(abs(X)>14||abs(Y)>14?14:19):q<3?5:q<6?2:star(abs(X),abs(Y),7)?1:star(abs(X),abs(Y),8.5)?19:(X*Y)%5==0&&q>12?10:8}},0,0,8);
  for(const x of [-9,96,304,409])lamp(T,x,30);lamp(T,200,22);
  divan(T,38,362,{wood:13,inlay:1,edge:19,hi:31,seat:(x,j)=>mod(x,10)<2?3:j>4?3:2,cw:36,pat:(k,j,i,w)=>{const d=abs(k-i*3-w/2)+abs(j-11);return d<2?5:d<5?1:d<7?19:(k+j)%6==0?(i%2?3:9):i%2?2:8},panel:(u,v)=>{const d=abs(u)*.7+abs(v);return d<1.5?5:d<3?1:d<4?14:8}});
  rug(T,200,164,221,112,150,persian(3,2,19,8));for(const[x,y]of SD)stool(T,x,y);
  // بحرة تمانية
  T.o(P=>{for(let y=-14;y<=20;y++)for(let x=-52;x<=52;x++){const Y=y<0?y:y>12?y-12:0,w=52-(abs(Y)>4?(abs(Y)-4)*2.2:0);if(abs(x)>w)continue;P(200+x,192+y,y>3+(-abs(x)*.0)&&y>11-abs(x)*.12?(y<9?1:mod(x,18)<2?25:abs(mod(x,18)-10)+abs(y-14)<4?2:abs(mod(x,18)-10)+abs(y-14)<6?25:20):abs(x)>w-4||y<-11?1:abs(x)>w-5||y<-10?45:rn(x>>2,y)>.85?18:rn(x>>2,y)<.15?29:17)}});
  T.o((P,R)=>{R(198,176,5,16,44);R(198,176,1,16,1);R(191,174,19,3,1);R(193,177,15,1,45)});for(let i=-9;i<=9;i++){const h=9-(i*i)*.11;T.P(200+i,173-h,18);T.P(200+i,174-h,i%2?1:18)}for(let y=162;y<174;y++)T.P(200,y,1);wings((x,f)=>{chest(T,x,158,{inlay:1,c:13});pot(T,x-44*f,156,11,1);pot(T,x+f*2,132,11,2)})},
// قاعة حلبية: خشب مدهون، حجر أشهب، وصينية نحاس
halab(T){const t=TOWNS.halab;room(T,t);const v=t.view();arch(T,200,24,92,84,[1,25],v,0,14,7);
  for(const x of [-28,84,316,428])T.o((P,R)=>{for(let y=0;y<76;y++)for(let i=-32;i<=32;i++){const X=mod(i+32,22)-11,Y=mod(y,25)-12,e=Math.min(32-abs(i),y,75-y);P(x+i,30+y,e<1?13:e<3?19:abs(X)>9||abs(Y)>10?(abs(X)==10||abs(Y)==11?19:12):abs(X)+abs(Y)<2?5:abs(X)+abs(Y)<5?2:Y>-7&&Y<0&&abs(X)<4?31:Y>=0&&Y<7&&abs(X)<3-Y*.3?1:(X+Y)%4==0&&abs(X)>4?10:21)}});
  for(const x of [-86,28,372,486])arch(T,x,34,24,60,[1,25],t.pane(),0,0,4);lamp(T,136,28);lamp(T,264,28);
  divan(T,38,362,{wood:12,inlay:0,edge:4,hi:31,seat:(x,j)=>[2,2,3,5,3,2,2,1][mod(x,8)],cw:40,pat:(k,j,i)=>[3,3,2,19,2,3,3,1][mod(k,8)],panel:(u,v)=>star(abs(u),abs(v)*1.6,3)?5:star(abs(u),abs(v)*1.6,5)?1:3});
  rug(T,200,164,221,112,150,persian(21,2,19,3));for(const[x,y]of SD)stool(T,x,y);wings((x,f)=>{chest(T,x,158,{c:12});dallah(T,x-12,131);dallah(T,x+12,131)});table(T,200,190,34)},
// حمص: أبلق أسود وأبيض، ومنظر جامع خالد، ومنقل فحم
homs(T){const t=TOWNS.homs;room(T,t);wings((x,f)=>{chest(T,x,158,{c:25,d:14});pot(T,x+44*f,158,11,2)});arch(T,200,22,96,86,[1,25],t.view(),0,18,8);for(const x of [-26,82,318,426])arch(T,x,30,36,70,[1,25],{w:0,at:(x,y)=>{const u=abs(x),v=mod(y,14)-7;return u<1||abs(v)<.6?14:u+abs(v)<4?2:u+abs(v)<7?1:18}},0,0,5);for(const x of [-82,28,372,482])niche(T,x,42,11,46,(x,y)=>y>20&&y<23?19:y==22?14:y>30&&abs(x)<4?(y%4<2?15:16):y>9&&y<20&&abs(x)<5?27:26);
  lamp(T,125,26);lamp(T,275,26);divan(T,38,362,{wood:25,edge:1,hi:18,seat:(x,j)=>mod(x,12)<6?29:21,cw:32,pat:(k,j,i,w)=>{const d=abs(k-i*3-w/2)+abs(j-11);return d<3?5:d<6?1:mod(k+j,6)<1?17:i%2?21:29},panel:(u,v)=>abs(u)+abs(v)<4?1:abs(u)+abs(v)<5?0:47});
  rug(T,200,164,221,112,150,persian(21,29,1,2));for(const[x,y]of SD)stool(T,x,y);hearth(T,200,194,0);for(let i=-16;i<=16;i++)for(let j=-3;j<3;j++)if(rn(i,j)>.4)T.P(200+i,193+j,rn(j,i)>.6?6:rn(j+9,i)>.4?2:25);T.o((P,R)=>{for(let j=0;j<9;j++)R(193-(j>2?2:0),177+j,15+(j>2?4:0),1,j<2?15:16);R(198,174,4,3,15);R(212,181,5,2,16);R(187,178,2,7,14)})},
// حماة: قهوة ع العاصي، والناعورة ورا، وكراسي قش
hama(T){const t=TOWNS.hama,v=t.view();wide(T,FY,sky([17,18,1],80));for(let x=X0;x<X1;x++){const h=58+Math.sin(x/15)*4+Math.sin(x/6)*2;for(let y=fl(h);y<100;y++)T.P(x,y,rn(x,y)>.75?10:y>h+16?11:55)}
  for(let x=X0;x<X1;x++)for(let y=93;y<FY;y++){const n=rn(x>>2,y);T.P(x,y,y<95?11:n>.9?18:n<.15?53:52)}
  const hy=(cx,w)=>T.o((P,R)=>{for(let i=0;i<w;i+=22)for(let y=0;y<34;y++)for(let x=0;x<22;x++){const ax=x-11;if(y>8&&Math.hypot(ax,Math.max(0,16-y))<8)continue;P(cx+i+x,60+y,y<2?1:y%6==0||(x+(fl(y/6)%2)*5)%10==0?46:44)}});hy(-132,264);hy(268,264);
  view(T,v,150,10,10,90,100);for(const x of [150,249])for(let y=10;y<100;y++)T.P(x,y,T.at(x+(x<200?-1:1),y));
  // عريشة عنب وعواميد خشب
  T.o((P,R)=>{R(X0,0,NW,9,12);R(X0,2,NW,1,32);R(X0,7,NW,2,13);for(let x=X0+6;x<X1;x+=20)R(x,5,6,8,13)});for(const x of [-116,10,146,254,390,516])post(T,x,12,13,32,8,150,7);
  for(let i=0;i<1440;i++){const x=X0+rnd(i)*NW,y=9+rnd(i*3)**2*(15+Math.sin(x/21)*7);T.R(x,y,2,2,rnd(i*7)>.6?10:rnd(i*5)>.4?11:35)}for(const x of [-94,-52,-16,32,76,118,178,222,284,326,368,414,450,492])for(let j=0;j<12;j++)for(let i=-4;i<=4;i++)if(abs(i)<5-j*.38&&(i+j)%2)T.P(x+i,20+j,(i+j)%4==1?50:51);
  // حيط واطي بين القهوة والنهر، وأرض
  T.o((P,R)=>{for(let y=0;y<16;y++)for(let x=X0;x<X1;x++)P(x,120+y,y<3?1:t.wall(x+120,40+y,4))});for(let y=136;y<H;y++)for(let x=X0;x<X1;x++)T.P(x,y,t.floor(x+120,213+y-136));
  for(const x of [-84,-40,440,484])chair(T,x,158,12,32);wings(x=>table(T,x,176,26));for(const x of BK)chair(T,x,158,12,32);for(const[x,y]of SD)chair(T,x,y,11,10);table(T,200,192,34)},
// الساحل: طاولات ع البحر، شبك، ومتّة
sahel(T){const t=TOWNS.sahel,v=t.view();wide(T,FY,sky([17,58,18,1],70));for(let x=X0;x<X1;x++)for(let y=66;y<FY;y++){const n=rn(x>>2,y);T.P(x,y,y==66?18:n>.91?18:n<.13?53:52)}
  // أرواد والفلوكة من منظر القهوة، بلا الشط
  view(T,v,150,4,0,108,100);for(const [x,y] of [[60,30],[300,22]])for(const [i,j,w] of [[0,0,26],[5,-3,14],[9,-5,7]])T.R(x+i,y+j,w,3,1);
  for(const [cx,cy,s] of [[-62,92,1.2],[70,84,1],[322,90,1.2],[462,82,.9]]){for(let y=0;y<26*s;y++)T.R(cx-fl(y*.5),cy-28*s+y,fl(y*.5),1,56);T.R(cx+1,cy-28*s,1,30*s,13);for(let y=0;y<5;y++)T.R(cx-14+y,cy+2+y,30-2*y,1,y<1?1:y<3?2:29)}
  // سقف قصب وعواميد زرق وشبك صيد
  T.o((P,R)=>{for(let y=0;y<12;y++)for(let x=X0;x<X1;x++)P(x,y,y>9?13:mod(x+(y%4<2?2:0),5)==0?43:rn(x,y)>.8?22:30)});for(const x of [-116,10,146,254,390,516])post(T,x,59,53,58,11,150,7);
  for(let x=X0;x<X1;x++){const s=mod(x-10,68),d=8+Math.round(13*Math.sin(s/68*Math.PI));if((x>146&&x<254))continue;for(let y=0;y<d;y++)if((x+y)%5==0||mod(x-y,5)==0)T.P(x,13+y,y>d-2?43:22);if(s%17==8){T.R(x-1,13+d,3,3,s%2?2:6);T.P(x-1,13+d,31)}}
  // درابزين حبال
  for(const x of [-116,-75,-32,10,60,100,146,254,300,340,390,432,475,516])post(T,x,1,45,1,106,136,6);for(let x=X0;x<X1;x++)for(const y of [110,121]){if(x>146&&x<254)continue;const s=Math.sin(mod(x-10,45)/45*Math.PI)*4;T.R(x,y+s,1,2,x%4<2?23:43)}
  for(let y=132;y<H;y++)for(let x=X0;x<X1;x++){const j=fl((y-132)/11),n=rn(x>>2,y);T.P(x,y,(y-132)%11==0?43:mod(x+j*37,74)==0?43:n>.9?24:n<.1?30:j%2?23:22)}
  [-84,-40,440,484].forEach((x,i)=>chair(T,x,158,i%2?53:1,i%2?52:57));wings(x=>table(T,x,176,26,{mat:1}));BK.forEach((x,i)=>chair(T,x,158,i%2?53:1,i%2?52:57));SD.forEach(([x,y],i)=>chair(T,x,y,i%2?3:53,i%2?2:52));table(T,200,192,36,{mat:1});
  T.o((P,R)=>{for(let y=0;y<12;y++)R(300+y*.3,206+y,26-y*.6,1,y%3?22:43)});},
// إدلب: مصطبة حجر كلسي قدّام قلب لوزة، بين كروم الزيتون والتربة الحمرا
idlib(T){const t=TOWNS.idlib;wide(T,140,sky([17,58,18,1],92));
  const cl=(x,y,w)=>{T.R(x,y,w,3,1);T.R(x+w*.2,y-3,w*.5,3,1);T.R(x+2,y+3,w-6,1,18)};cl(54,30,34);cl(316,22,40);cl(262,44,22);cl(-60,40,30);cl(430,46,28);
  // تلال وكروم: صفوف زيتون ع تراب أحمر
  for(let x=X0;x<X1;x++){const a=fl(84+Math.sin(x/37)*5+Math.sin(x/90+1)*4),b=fl(97+Math.sin(x/52+2)*3);for(let y=a;y<b;y++)T.P(x,y,y==a?54:55);for(let y=b;y<153;y++)T.P(x,y,rn(x>>1,y)>.9?42:41)}
  for(let r=0;r<3;r++)for(let k=-8;k<32;k++){const x=k*17+r*8-6,y=98+r*7+fl(Math.sin(x/52+2)*2),z=3+r;if(x>112&&x<296)continue;T.ball(x,y,z+1,[54,55,11],z-1);T.R(x,y+z,1,2,13)}
  t.loz(T.P,136,33,.27);
  for(let x=92;x<310;x++)for(let y=112;y<128;y++)if(y>113+abs(x-200)*.02&&(x<130||x>284||y>114))T.P(x,y,rn(x>>1,y)>.86?42:43);
  // زيتونة ع كل جنب بجذع مفتول، وغصونها ع الأطراف بس
  for(const [x,f] of [[-38,1],[438,-1]]){T.o(P=>{for(let y=44;y<152;y++){const w=8+(y>132?(y-132)*.35:0)+Math.sin(y/9)*1.5;for(let i=-w;i<=w;i++)P(x+i+Math.sin(y/15)*3,y,i*f<-w*.35?13:mod(fl(i+Math.sin(y/8)*3),6)==0?13:i*f>w*.4?24:43)}});
    for(const [dx,y,r] of [[-6,34,24],[24,20,22],[48,8,17],[4,8,24]])T.o(P=>{for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const n=rn((x+dx*f+i)>>1,(y+j)>>1),q=Math.hypot(i,j*1.35)/r+n*.2;if(q<1.08)P(x+dx*f+i,y+j,n>.72&&j<r*.2?54:n<.22||j>r*.42?11:j<-r*.3&&n>.45?54:55)}});
    for(let i=0;i<46;i++){const X=x+f*(rnd(i*3)*66-14),y=rnd(i*7)*44;if(T.at(fl(clampx(X)),fl(y))==55)T.R(X,y,2,2,i%3?54:51)}}
  function clampx(v){return Math.max(X0,Math.min(X1-1,v))}
  // المصطبة: ضهر حجر، مقعد، ووش
  const ST=(x0,y0,w,h,bw,bh)=>{for(let y=0;y<h;y++)for(let x=0;x<w;x++){const r=fl(y/bh),k=x+(r%2)*(bw>>1),n=rnd(fl(k/bw)*3+r*17+y0);T.P(x0+x,y0+y,y%bh==bh-1||k%bw==0?24:y%bh==0?1:n>.75?30:n<.2?23:rn(x0+x,y0+y)>.97?42:38)}};
  ST(X0,120,NW,32,26,11);T.R(X0,117,NW,4,1);T.R(X0,121,NW,1,24);T.R(X0,116,NW,1,0);
  // الأرض: بلاط حجر كبير
  for(let y=152;y<H;y++){const v=(y-152)/73,s=1+v*.35;for(let x=X0;x<X1;x++){const X=(x-200)/s,r=fl(Math.sqrt(v)*4.2),q=mod(X+(r%2)*24,48),e=fl(Math.sqrt(Math.max(0,v-1/73))*4.2)!=r;T.P(x,y,q<1||e?24:rn(x,y)>.975?42:rnd(fl((X+(r%2)*24)/48)*5+r*11)>.6?38:30)}}
  ST(28,160,344,11,26,11);T.R(26,157,348,4,1);T.R(26,171,348,1,0);for(let x=26;x<374;x++)for(let y=172;y<175;y++)if((x+y)%2)T.P(x,y,43);
  BK.forEach((x,i)=>mat(T,x,157,17,()=>i%2?2:11,i%2?4:9,(k,j)=>abs(k-17)+abs(j-12)<4?5:i%2?2:11));SD.forEach(([x,y],i)=>mat(T,x,y,20,i=>mod(i,8)<2?1:2,4));
  // حجر معصرة قديم صار طاولة: زيت وزعتر وزيتون وخبز
  T.o((P,R)=>{for(let j=0;j<=16;j++)for(let i=-46;i<=46;i++){const d=(i/46)**2,b=9*Math.sqrt(Math.max(0,1-d));if(j<=8+b-1&&d<=1&&j+200>=200-b)P(i+200,200+j,mod(i,13)==0?24:i<-20?38:i>24?24:23)}});
  T.o(P=>{for(let j=-9;j<=9;j++)for(let i=-46;i<=46;i++){const d=(i/46)**2+(j/9)**2;if(d<=1)P(200+i,196+j,d>.88?1:mod(fl(Math.atan2(j*4,i)*5),3)==0&&d>.55&&d<.8?23:30)}});
  const bowl=(x,y,c,d)=>T.o((P,R)=>{for(let i=-8;i<=8;i++)for(let j=-3;j<=5;j++){if(j<=2&&(i/8)**2+(j/3)**2<=1)P(x+i,y+j,(i/8)**2+(j/3)**2>.6?1:rn(x+i,y+j)>.6?d:c);else if(j>0&&abs(i)<8-j)P(x+i,y+j,i<0?7:8)}});
  bowl(178,192,54,11);bowl(200,199,5,36);bowl(222,193,11,55);
  T.o((P,R)=>{for(let j=0;j<13;j++){const w=j<4?1:j<6?2:4;R(200-w,177+j,2*w+1,1,j<2?43:j<7?54:19)}R(197,185,1,4,5)});
  for(const [x,y] of [[163,198],[238,199]])T.o(P=>{for(let j=-3;j<=3;j++)for(let i=-9;i<=9;i++)if((i/9)**2+(j/3)**2<=1)P(x+i,y+j,rn(x+i,y+j)>.8?24:j>1?22:30)});
  wings((x,f)=>{for(const i of [-26,26])mat(T,x+i,157,17,()=>i<0?2:11,i<0?4:9,(k,j)=>abs(k-17)+abs(j-12)<4?5:i<0?2:11)});
  // جرّة زيت وسلّة زيتون ع الأطراف
  T.o((P,R)=>{for(let j=0;j<30;j++){const w=j<4?4:j<7?3:3+7*Math.sin((j-6)/24*2.6);for(let i=-w;i<=w;i++)P(110+i,206+j-14,i<-w*.4?33:i>w*.4?32:61)}});
  T.o((P,R)=>{for(let j=0;j<13;j++)R(280+j*.2,206+j,24-j*.4,1,j%3?43:22);for(let i=0;i<24;i++)R(281+(i*5)%21,203+(i%3)-(abs((i*5)%21-10)<6?2:0),3,3,i%3?54:55)})},
// تدمر: بيت شعر، ومدّ عربي، ونار ودلال، والعواميد ورا
tadmor(T){const t=TOWNS.tadmor,v=t.view();wide(T,140,sky([50,49,41,5],96));const cv=(x)=>x<150||x>249;
  for(let x=X0;x<X1;x++)if(cv(x)){const a=70+Math.sin(x/17)*3,h=x<150?a-Math.max(0,20-abs(x-70)*.35):a-Math.max(0,14-abs(x-330)*.25);for(let y=fl(h);y<140;y++)T.P(x,y,y<a+2?(rn(x,y)>.8?24:43):y<a+4?30:rn(x>>1,y)>.85?43:42)}
  // شارع العواميد عم يكمّل يمين ويسار
  const colm=(x,y,h)=>{T.o((P,R)=>{R(x,y,5,h,41);R(x,y,1,h,30);R(x+4,y,1,h,43);R(x-1,y,7,2,30);R(x-1,y+2,7,1,43);R(x-1,y+h-3,7,3,42);R(x,y+(h>>1),5,2,30)})};
  T.o((P,R)=>{R(252,52,268,5,30);R(252,56,268,2,43)});for(let i=0;i<18;i++)colm(256+i*15,58,44);for(const [x,h] of [[-96,34],[-70,42],[-24,22],[24,40],[44,26],[64,42],[84,42],[124,18]])colm(x,102-h,h);T.o((P,R)=>{R(60,56,34,4,30);R(60,59,34,1,43)});
  view(T,v,150,8,16,90,100);for(let x=X0;x<X1;x++)for(let y=fl(97+Math.sin(x/21)*2);y<H;y++){const n=rn(x>>1,y);T.P(x,y,Math.sin(x*.05+y*.3)+n>1.5?30:n>.9?43:n<.1?42:41)}
  // بيت الشعر: قماش غامق مخطّط، وعمدان وحبال
  T.o(P=>{for(let x=X0;x<X1;x++){const s=x<0?mod(x,148)/148:x<148?x/148:x<252?(x-148)/104:mod(x-252,148)/148,d=22+Math.sin(s*Math.PI)*15;for(let y=0;y<d;y++)P(x,y,y>d-4?(mod(x,6)<3?1:2):mod(y+Math.round(Math.sin(s*Math.PI)*-10),12)<2?45:mod(y+Math.round(Math.sin(s*Math.PI)*-10),12)==6?47:rn(x>>2,y)>.8?26:14)}});
  for(let x=X0+2;x<X1;x+=5){const s=x<0?mod(x,148)/148:x<148?x/148:x<252?(x-148)/104:mod(x-252,148)/148,d=22+Math.sin(s*Math.PI)*15;T.R(x,d+1,1,4,x%2?2:1);T.P(x,d+5,5)}for(const x of [0,148,252,400])post(T,x,12,13,32,14,146,6);
  // شقّة منسوجة ع الجنبين
  const sd=sadu([3,14,1,5]);
  rug(T,200,140,223,180,199,(u,v,X,y,e)=>e<1?14:e<3?1:e<4?14:calm(3,4,[3,14,1,5])(X,y));
  madd(T,156,{edge:14,pat:(x,j)=>sadu([2,14,1,5])(x,j+0),bk:(k,j,i)=>{const d=abs(k-18)+abs(j-12)*1.4;return d<3?5:d<6?14:d<9?1:d<11?14:j<4||j>19?(mod(k,4)<2?1:14):2}});
  wings((x,f)=>{for(const i of [-26,26])mat(T,x+i,170,20,sadu([2,14,1,5]),14,(k,j)=>abs(k-20)+abs(j-12)<4?5:j<4||j>19?(mod(k,4)<2?1:14):3);table(T,x,196,24)});
  hearth(T,200,196)},
// مضافة حوران: قناطر بازلت، مسطبة حجر، ومهباج
horan(T){const t=TOWNS.horan;room(T,t);arch(T,200,18,96,90,[47,25],t.view(),0,14,9);
  for(const x of [-56,72,328,456]){T.o(P=>{for(let y=0;y<112;y++)for(let i=-58;i<=58;i++){const d=Math.hypot(i,Math.max(0,58-y)*1.0),k=y<58?d:abs(i);if(k<46||k>58)continue;const a=y<58?fl((Math.atan2(58-y,i)/Math.PI)*15):fl(y/12);P(x+i,10+y,k<47||k>57?0:mod(a,2)?47:48)}});for(let y=22;y<112;y++)for(let i=-45;i<=45;i++)if(y<68?Math.hypot(i,68-y)<45:1)if(rn(x+i,y)>.02)T.P(x+i,y,t.wall(x+i+120,y+20,2));arch(T,x,46,22,44,[47,25],t.pane(),0,0,3)}
  // بساط معلّق ومهباج
  for(const x of [-88,-24,40,104,296,360,424,488])T.o(P=>{for(let y=0;y<34;y++)for(let i=-8;i<=8;i++)P(x+i,54+y,abs(i)>7||y<1||y>32?14:sadu([3,0,1,6])(i+7,y))});
  T.o((P,R)=>{for(let y=0;y<30;y++)for(let x=36;x<=364;x++)P(x,130+y,y<5?(rn(x,y)>.8?63:48):mod(y-5,12)==0||mod(x+fl((y-5)/12)*17,34)==0?0:rn(x,y)>.85?25:47)});
  T.o(P=>{for(let y=0;y<22;y++)for(let x=38;x<=362;x++){const g=mod(x-40,40);P(x,108+y,g==0?0:y<1||y>20?14:g==1||g==39?14:((d)=>d<3?5:d<6?1:d<8?14:y<4||y>17?(mod(g,4)<2?1:14):fl((x-40)/40)%2?6:3)(abs(g-20)+abs(y-11)*1.3))}});T.o(P=>{for(let y=0;y<8;y++)for(let x=37;x<=363;x++)P(x,130+y,y<1||y>6?14:sadu([2,14,1,6])(x,y+2))});
  rug(T,200,164,221,118,152,(u,v,X,y,e)=>e<1?14:e<3?6:e<4?14:calm(4,3,[4,14,1,6])(X,y));for(const[x,y]of SD){T.o((P,R)=>{for(let j=0;j<20;j++)for(let i=-17;i<=17;i++)P(x+i,y-19+j,j<5?sadu([2,14,1,6])(i+20,j+3):rn(i+x,j)>.85?48:47)})}
  wings((x,f)=>{chest(T,x,160,{c:12});dallah(T,x-12,133);dallah(T,x+12,133)});
  hearth(T,196,194);T.o((P,R)=>{for(let j=0;j<17;j++){const w=j<3?7:j<6?5:6+(j>13?1:0);R(248-w,188+j,2*w+1,1,mod(j,5)==1?5:mod(j,5)==3?2:12)}R(246,166,5,22,32);R(246,166,1,22,41);R(245,164,7,3,13)})},
// معلولا: أوضة زرقا، طرّاحات، وصوبيا
qalamoun(T){const t=TOWNS.qalamoun;room(T,t);wings((x,f)=>{chest(T,x,158,{c:59,d:53});pot(T,x+44*f,158,11,2)});arch(T,200,24,92,84,[56,59],t.view(),0,26,6);for(const x of [-28,84,316,428])arch(T,x,38,30,52,[56,59],t.pane(),0,2,4);
  for(const x of [-84,28,372,484])niche(T,x,40,13,46,(x,y)=>y==22||y==23?12:y>12&&y<22?(abs(mod(x,7)-3)<3&&y>13?[1,2,17][mod(fl(x/7),3)]:53):y>32?(abs(x)<5&&y>34?(y%5?27:13):53):53);
  T.o((P,R)=>{for(let y=0;y<13;y++)for(let x=36;x<=364;x++)P(x,152-1+y,y<2?56:mod(x,40)<2?59:58)});
  madd(T,154,{edge:21,pat:(x,j)=>mod(x,16)<8?(mod(x+j,4)<1?1:29):(mod(x-j,4)<1?29:1),bk:(k,j,i)=>{const d=abs(k-18)+abs(j-12);return d<3?5:d<6?2:d<8?1:mod(k+j*3,11)<1?1:i%2?2:53}});
  rug(T,200,166,222,116,150,persian(53,29,1,2));
  // صوبيا مازوت وبواريها وإبريق
  T.o((P,R)=>{for(let y=0;y<150;y++)R(237,14+y,6,1,y%26==0?25:15);for(let y=0;y<150;y++)R(241,14+y,2,1,16)});T.o((P,R)=>{R(237,160,6,14,16)});T.o((P,R)=>{for(let j=0;j<30;j++)R(178,172+j,68,1,j<3?16:j==3?0:47);R(178,175,3,27,48);R(182,180,30,17,25);for(let j=0;j<15;j++)for(let i=0;i<28;i++)P(183+i,181+j,j>14-(6+4*Math.sin(i*.9)+rn(i,j)*4)?(j>10?5:6):14);R(216,180,20,4,25);R(218,188,5,5,15);R(228,188,5,5,2);for(const x of [180,240])R(x,202,4,7,25)});
  T.o((P,R)=>{for(let j=0;j<12;j++)R(190-(j>3?3:0),159+j,14+(j>3?6:0),1,j%4==1?18:17);R(195,155,5,4,53);R(210,162,6,2,53);R(214,160,2,3,53);R(183,160,2,8,14)});for(const x of [212,221])for(let j=-2;j<=2;j++)for(let i=-3;i<=3;i++)if(abs(i)+abs(j)<4)T.P(x+i,169+j,j<0?32:13)},
// الفرات: مضافة طين، مدّ ببسط ملوّنة، ودلّة
furat(T){const t=TOWNS.furat;room(T,t);arch(T,200,22,96,86,[62,61],t.view(),0,18,7);for(const x of [-34,86,314,434])arch(T,x,38,28,50,[62,61],t.pane(),0,0,4);
  // عيدان الحور بالسقف وبسط معلّقة
  T.o((P,R)=>{for(let x=X0+4;x<X1;x+=26){R(x,0,9,20,12);R(x,0,2,20,32);R(x+7,0,2,20,13)}});const K=[[2,0,1,5],[29,0,1,6],[11,0,1,5],[6,0,1,2]];
  for(const [x,k] of [[-96,2],[28,0],[372,1],[496,3]])T.o(P=>{for(let y=0;y<58;y++)for(let i=-15;i<=15;i++)P(x+i,34+y,abs(i)>14||y<1||y>56?0:sadu(K[k])(i+7,y))});for(const x of [-96,28,372,496])for(let i=-14;i<=14;i+=3)T.R(x+i,92,1,4,1);
  lamp(T,128,26);lamp(T,272,26);
  rug(T,200,140,223,180,199,(u,v,X,y,e)=>e<1?0:e<3?5:e<4?0:calm(3,4,[3,0,1,6])(X,y));
  madd(T,156,{edge:0,pat:(x,j)=>sadu(K[mod(fl((x-40)/40),4)])(x,j),bk:(k,j,i)=>{const C=K[mod(i+1,4)],d=abs(mod(k,18)-9)+abs(j-12)*.9;return d<2?C[3]:d<5?1:d<6?0:d<9?C[0]:mod(k+j,4)<1?1:C[0]}});
  wings((x,f)=>{chest(T,x,160,{c:12});dallah(T,x-12,133);dallah(T,x+12,133)});
  table(T,200,190,38)}};
// سوق الحميدية لـjs/souq.js: art/souq.png
S.souq=T=>{const vx=200,vy=92;for(let y=0;y<H;y++)for(let x=0;x<400;x++){const dx=x-vx,dy=y-vy,far=Math.max(abs(dx)/200,abs(dy)/100);let c;const r=Math.hypot(dx*.62,dy);
  if(y<vy+6&&r>22){const a=Math.atan2(-dy,dx),dp=Math.log(r/22)*7,rib=mod(dp,1)<.13;c=rib?14:rn(fl(dp*3)*7,fl(a*26))>.86&&mod(a*26,1)>.3&&mod(a*26,1)<.75&&mod(dp*3,1)>.25&&mod(dp*3,1)<.75?(r>60?1:36):rn(x>>1,y>>1)>.8?47:25;if(abs(dx)>r*1.25&&y>40)c=13}
  else if(y>vy+22+abs(dx)*.0&&dy>abs(dx)*.42){const z=30/(dy+1e-6),q=fl(dx*z*.35)+fl(z*22);c=mod(q,2)?46:39;if(rn(x,y)>.93)c=45}
  else if(abs(dx)<24)c=y<vy-8?36:y<vy+10?(rn(x,y)>.5?30:41):42;
  else{const u=Math.log(abs(dx)/22)*3.2,b=mod(u,1);c=b<.1?12:b<.16?13:y<vy-abs(dx)*.12?(mod(fl(b*9),2)?2:1):(k=>k==0?[2,3,5][mod(fl(y/5)+fl(b*6),3)]:k==1?[7,8,1][mod(fl(b*8),3)]:k==2?[19,12,5][mod(fl(y/7)+fl(b*5),3)]:[50,29,30][mod(fl(b*7)+fl(y/9),3)])(mod(fl(u)+(dx<0?0:2),4))}
  T.P(x,y,c)}
 // محلّنا: رفّين جنب البيّاع
 for(const f of[0,1]){const x0=f?292:0;T.o((P,R)=>{R(x0,40,108,120,13);for(const y of[74,108,142])R(x0,y,108,5,12);for(const y of[74,108,142])R(x0,y,108,1,32);R(x0,40,108,4,19)});
  for(let i=0;i<6;i++){const x=x0+5+i*17,C=[2,29,11,5,50,7][(i+f*2)%6];T.o((P,R)=>{for(let j=0;j<3;j++){R(x,65+j*3-0,14,3,[C,1,C][j]);P(x+13,65+j*3,14)}R(x,62,14,3,19)})}
  for(let i=0;i<5;i++){const x=x0+8+i*20;if(i%2)dallah(T,x+4,107);else T.o((P,R)=>{R(x,92,11,15,[17,10,2][i>>1]);R(x,92,3,15,18);R(x+2,89,7,3,19);R(x+1,99,9,2,5)})}
  for(let i=0;i<4;i++){const x=x0+4+i*26;T.o((P,R)=>{for(let j=0;j<12;j++)for(let k=0;k<22;k++)P(x+k,129+j,j<5?sadaf(k,j):j==5?14:12)})}}
 for(let i=0;i<3;i++)lamp(T,[128,200,272][i],[30,18,30][i])};
const png=(g)=>{const crc=b=>{let c,r=~0;for(const x of b){c=(r^x)&255;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;r=(r>>>8)^c}return~r>>>0},ch=(t,d)=>{const b=Buffer.concat([Buffer.from(t),d]),l=Buffer.alloc(4),e=Buffer.alloc(4);l.writeUInt32BE(d.length);e.writeUInt32BE(crc(b));return Buffer.concat([l,b,e])};
  const h=Buffer.alloc(13);h.writeUInt32BE(NW);h.writeUInt32BE(H,4);h[8]=8;h[9]=3;const raw=Buffer.alloc((NW+1)*H);for(let y=0;y<H;y++)for(let x=0;x<NW;x++)raw[y*(NW+1)+1+x]=g[y*NW+x];
  return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),ch('IHDR',h),ch('PLTE',Buffer.from(COL.flat())),ch('IDAT',zlib.deflateSync(raw,{level:9})),ch('IEND',Buffer.alloc(0))])};
for(const id of process.argv[2]?process.argv.slice(2):Object.keys(S)){if(id=='souq'){H=225;X0=0;X1=NW=400}const T=mk();S[id](T);fs.writeFileSync(`${R0}/art/${id=='souq'?'souq':'m-'+id}.png`,png(T.g))}
