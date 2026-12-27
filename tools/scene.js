// رسم القهوة المتجهي الأصلي. tools/build.js بيحوّله لبكسل آرت (art/cafe.png)
const W=8373,H=900,S=560,ORDER=['trivia','stage','kitchen','bell','tawla','cards','map','board','bench','salfe','arcade','wheel','mandal'],X=i=>W-990-S*i-S/2;
// بين كل زاويتين: شبّاك أو طاقة أو شجرة نارنج، بالترتيب
const GAP=['win','oud','tree','win','clock','plates','win','niche','tree','win','qanun','win','oud'];
const glass=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="0" cy="3" rx="19" ry="5" fill="#f4f0e2"/><path d="M-11-34H11Q5-20 9-4Q0 2-9-4Q-5-20-11-34z" fill="#b3261e"/><path d="M3-34h8Q5-20 9-4L3-1Q2-20 3-34z" fill="#7e1712"/><path d="M-11-34H11L10-27H-10z" fill="#fff8" /><path d="M-7-28Q-3-18-6-7" stroke="#fff9" stroke-width="2" fill="none"/></g>`;
const chair=(x,y,f=1,c='#e0a100')=>`<g transform="translate(${x} ${y}) scale(${f} 1)"><path d="M-34 0-40 96M30 0l6 96M-30 40l60 0" stroke="#5b2f1a" stroke-width="8" stroke-linecap="round"/><path d="M-34 0-46-100" stroke="#7a4122" stroke-width="9" stroke-linecap="round"/><path d="M-46-96q-12 46 6 80l8-2q-10-40-2-78z" fill="${c}"/><rect x="-42" y="-8" width="80" height="14" rx="6" fill="${c}"/><rect x="-42" y="0" width="80" height="6" rx="3" fill="#0003"/></g>`;
const table=(w,c='#8a4a26')=>`<ellipse cx="0" cy="222" rx="${w*.6}" ry="16" fill="#0003"/><path d="M-10 100h20l6 112h-32z" fill="#4c2614"/><path d="M-60 218q60-24 120 0z" fill="#5b2f1a"/><ellipse cx="0" cy="104" rx="${w}" ry="30" fill="#4c2614"/><ellipse cx="0" cy="94" rx="${w}" ry="30" fill="${c}"/><ellipse cx="0" cy="94" rx="${w-12}" ry="23" fill="none" stroke="#ffffff30" stroke-width="2"/>`;
// أركيلة شامية: قاعدة قزاز منفوخة، قلب نحاس مخروط، صينية، راس فخار وجمر، ونبريش
const arg=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M9-108C52-116 62-70 50-34S66 10 92-10 92-84 108-112" fill="none" stroke="#5c0c24" stroke-width="10"/><path d="M9-110C52-118 60-72 48-36S66 6 90-12 90-84 106-112" fill="none" stroke="#d8283c" stroke-width="6"/><path d="M102-138l12 4-8 30-9-3z" fill="#88481c"/><path d="M104-150l9 3-3 14-8-3z" fill="#ffcc33"/>
<path d="M-9-84H9Q8-66 20-54 34-40 32-22 30-4 24 0H-24Q-30-4-32-22-34-40-20-54-8-66-9-84z" fill="#18a0a0"/><path d="M9-84Q8-66 20-54 34-40 32-22 30-4 24 0H8Q20-20 14-44 4-58 3-84z" fill="#0c5c68"/><path d="M-31-30Q0-20 31-30V-21Q0-11-31-21z" fill="#ffcc33"/><path d="M-22-44q-5 6-5 12h6q0-7 5-12z" fill="#b8ecf8"/><path d="M-26-6h52v7h-52z" fill="#c89838"/>
<path d="M-11-92h22v9h-22z" fill="#ffcc33"/><path d="M-4-190h8v100h-8z" fill="#c89838"/><path d="M-9-116H9v12H-9z" fill="#ffcc33"/><path d="M0-146q10 6 10 13T0-120q-10-6-10-13t10-13z" fill="#c89838"/><path d="M-3-142h4v18h-4z" fill="#ffcc33"/><path d="M-7-158H7v8H-7z" fill="#ffcc33"/><path d="M-24-180h48v5l-12 6h-24l-12-6z" fill="#ffcc33"/><path d="M-6-190H6v10H-6z" fill="#88481c"/><path d="M-7-190-15-208H15L7-190z" fill="#a05840"/><path d="M-15-211h30v5h-30z" fill="#c0c8d8"/><path d="M-12-219h9v8h-9zM3-219h9v8H3z" fill="#140c1c"/><path d="M-3-222h7v9h-7zM-10-219h4v4h-4z" fill="#f07818"/></g>`;
// طاولة زهر مفتوحة ع طربيزة، بحجم طبيعي
const tawlaArt=()=>{const pt=(u,v)=>[(u-.5)*(158+30*v),534+62*v],p=(u,v)=>pt(u,v).map(n=>n.toFixed(1)).join(' '),q=(a,b,c,d,f)=>`<path d="M${p(a,b)}L${p(c,b)}L${p(c,d)}L${p(a,d)}z" fill="${f}"/>`;
let o=q(-.065,-.13,1.065,1.13,'#502810')+q(-.045,-.08,1.045,1.08,'#c89838')+q(-.02,-.04,1.02,1.04,'#502810');
for(const h of [0,.52]){o+=q(h,0,h+.48,1,'#e8d8a8');for(let i=0;i<6;i++){const a=h+i*.08,A='#d8283c',B='#502810';o+=`<path d="M${p(a,0)}L${p(a+.08,0)}L${p(a+.04,.42)}z" fill="${i%2?A:B}"/><path d="M${p(a,1)}L${p(a+.08,1)}L${p(a+.04,.58)}z" fill="${i%2?B:A}"/>`}}
o+=q(.485,-.08,.515,1.08,'#502810');
const ck=(i,n,top,c)=>{for(let k=0;k<n;k++){const [x,y]=pt((i>5?.52+(i-6)*.08:i*.08)+.04,top?.07+k*.13:.93-k*.13);o+=`<path d="M${x-6} ${y-3}h12v6h-12z" fill="${c?'#fff6dc':'#140c1c'}"/>`}};
ck(0,3,1,1);ck(4,2,1,0);ck(6,2,1,0);ck(11,3,1,0);ck(0,3,0,0);ck(5,2,0,1);ck(7,2,0,1);ck(11,3,0,1);
return `${chair(-152,650,1,'#f07818')}${chair(152,650,-1,'#f07818')}<path d="M-104 618h16l-6 122h-10zM88 618h16v122H94z" fill="#502810"/><path d="M-98 690H98v9H-98z" fill="#502810"/><path d="M-126 604h252v12h-252z" fill="#88481c"/><path d="M-126 604h252v4h-252z" fill="#c89838"/><path d="M-112 616h224v18h-224z" fill="#502810"/>${[...Array(9)].map((_,i)=>`<path d="M${-96+i*24} 618l8 7-8 7-8-7z" fill="${i%2?'#ffcc33':'#fff6dc'}"/>`).join('')}${o}<g transform="translate(-112 602)">${glass(0,0,.7)}</g><g transform="translate(113 602)">${glass(0,0,.7)}</g>${arg(-64,812,.88)}`};
// كل زاوية مرسومة حوالين x=0، الأرض عند y=640
// رسم بكسل بكسل: p نقطة، r مستطيل، a صورة من حروف
const PC={k:'#140c1c',w:'#fff6dc',e:'#e8d8a8',r:'#d8283c',d:'#8c1430',o:'#ff8868',y:'#ffcc33',G:'#c89838',s:'#e0c08c',t:'#18a0a0',T:'#0c5c68',g:'#38b048',v:'#1c6c38',b:'#58b8f8',B:'#2858a8',N:'#102450',i:'#b8ecf8',n:'#88481c',D:'#502810',V:'#301408',L:'#a05840',f:'#f07818'};
Object.assign(PC,{l:'#c0c8d8',x:'#7884a0',S:'#e8a878',c:'#c07850',P:'#d08c78',q:'#3c3038'});
// o(رسمة): طبقة إلها خط غامق حواليها، لتبيّن فوق اللي وراها
const pxl=draw=>{const pen=m=>{const p=(x,y,c)=>m.set(Math.round(x)+','+Math.round(y),PC[c]||c),r=(x,y,w,h,c)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)p(x+i,y+j,c)},a=(x,y,t,c)=>t.trim().split(/\s+/).forEach((l,j)=>[...l].forEach((k,i)=>{if(k!='.')p(x+i,y+j,k=='#'?c:k)})),
  o=f=>{const n=new Map();f(...pen(n));for(const k of n.keys()){const [x,y]=k.split(',').map(Number);for(const [i,j] of [[1,0],[-1,0],[0,1],[0,-1]]){const q=(x+i)+','+(y+j);if(!n.has(q)&&m.has(q))p(x+i,y+j,'k')}}for(const [k,c] of n)m.set(k,c)};return[p,r,a,o]};
  const m=new Map();draw(...pen(m));return[...m].map(([k,c])=>{const [x,y]=k.split(',').map(Number);return `<path d="M${x*3} ${y*3}h3v3h-3z" fill="${c}"/>`}).join('')};
// صحون قيشاني، كل واحد نقشة
const platePx=(cx,cy,kind)=>pxl(p=>{for(let y=-11;y<=11;y++)for(let x=-11;x<=11;x++){const d=Math.hypot(x,y);if(d>11.3)continue;const A=Math.atan2(y,x)/Math.PI,f=n=>Math.abs(((A*n/2+n+.5)%1)-.5)*2,u=Math.abs(x),v=Math.abs(y),st=k=>Math.max(u,v)<k||u+v<k*1.42;let c='w';
  if(kind==0){c=d>10.4?'B':d>8.4?(f(12)<.42?'b':'w'):d>7.4?'B':d>2.6?(f(8)<(d>6?.3:.62)?(d>5.4?'B':'b'):'w'):d>1.5?'B':'y'}
  if(kind==1){c=d>10.4?'d':d>8.6?(f(16)<.5?'r':'w'):d>7.7?'d':st(5.2)?(st(4.2)?(st(2.6)?(st(1.5)?'y':'T'):'w'):'r'):f(8)<.4&&d>6?'t':'w'}
  if(kind==2){c=d>10.4?'G':d>8.6?(f(10)<.4?'v':'y'):d>7.7?'B':d<1.6?'r':d<6.4&&f(6)<(d<4.8?.66:.36)?(d>4.9?'f':'y'):d<7&&d>4.6&&f(6)>.78?'g':'w'}
  if(c=='w'&&x+y>9)c='e';p(cx+x,cy+y,c)}});
// سلّة تفاح مجدولة
const basketPx=()=>pxl((p,r)=>{const ap=(cx,cy,red)=>{for(let y=-5;y<=5;y++)for(let x=-5;x<=5;x++){const d=Math.hypot(x,y*1.05);if(d>5.3)continue;p(cx+x,cy+y,d>4.4?(red?'d':'v'):x+y>3?(red?'d':'v'):red?'r':'g')}p(cx-2,cy-2,red?'o':'#f0d890');p(cx-1,cy-3,red?'o':'#f0d890');p(cx-2,cy-1,red?'o':'#f0d890');p(cx,cy-4,'D');p(cx,cy-5,'D');p(cx+1,cy-6,'D');p(cx+2,cy-6,red?'g':'v')};
  [[-8,215,0],[0,213,1],[8,215,0]].forEach(a=>ap(...a));[[-12,220,1],[-4,220,0],[4,220,1],[12,220,0]].forEach(a=>ap(...a));
  for(let y=227;y<247;y++){const h=Math.round(16-(y-227)*.2),row=Math.floor((y-227)/3);for(let x=-h;x<=h;x++){const q=(((x+(row%2)*3)%6)+6)%6,t=(y-227)%3;let c=q==0?'D':t==2?'n':q<3?(t?'G':'s'):'G';if(x>h-3)c=c=='s'||c=='G'?'n':'D';if(y>244)c=(x+40)%4<2?'n':'D';p(x,y,c)}}
  for(let x=-17;x<=17;x++){const q=(x+36)%4;p(x,224,q<2?'s':'G');p(x,225,q==1||q==2?'G':'n');p(x,226,q<2?'n':'D')}
  // شريط ملوّن بالنص
  for(let x=-14;x<=14;x++){const q=(x+30)%6;p(x,234,q==0?'y':q==3?'w':'r');p(x,235,q==0?'y':q==3?'w':'d')}});
// دفتر النتيجة المعلّق
const sheetPx=()=>pxl((p,r,a)=>{r(-23,115,47,35,'w');r(23,116,1,34,'e');r(-23,149,47,1,'e');
  r(-23,115,47,10,'r');r(-23,115,47,1,'o');r(-23,124,47,1,'d');
  for(let y=130;y<149;y+=4)for(let x=-22;x<23;x++)p(x,y,(x+y)%2?'i':'e');
  r(0,125,1,25,'G');r(1,125,1,25,'e');
  for(let x=-20;x<=20;x+=5){p(x,115,'k');p(x,114,'#c0c8d8');p(x,113,'#c0c8d8');p(x,116,'#7884a0')}
  a(8,117,`#.....# #..#..# #.....# #..#..# #######`,'w');a(-16,117,`....##..# ...#....# ....#...# .##..#..# .######## #........`,'w');
  // خمسة ومعها تنين، وتنين
  for(const x of [-18,-15,-12,-9])r(x,128,1,7,'k');for(let i=0;i<13;i++)p(-20+i,134-Math.round(i*.42),'r');for(const x of [-18,-15])r(x,139,1,7,'k');for(const x of [8,11])r(x,128,1,7,'k');
  // طرف الورقة مطوي
  for(let j=0;j<6;j++)for(let i=0;i<6-j;i++)p(23-i,149-j,i+j==5?'G':i+j>2?'s':'e');
  // قلم رصاص بخيط
  [[25,117],[26,118],[26,119],[27,120],[27,121],[27,122]].forEach(([x,y])=>p(x,y,'e'));r(26,123,3,2,'r');r(26,125,3,1,'#c0c8d8');r(26,126,1,9,'y');r(27,126,1,9,'y');r(28,126,1,9,'G');r(26,135,3,1,'s');p(27,136,'s');p(27,137,'k')});
// شدّة: آس وختيار وبنت وشب
const FIG=[`...k... ..kkk.. .kkykk. kkyyykk kyywyyk kkyyykk kkkykkk .k.k.k. ...k... ..kkk.. .kkkkk.`,
`y..yy..y y.yyyy.y yyryyryy .yyyyyy. .ssssss. .skssks. .ssssss. .DDDDDD. .DDrrDD. ..DDDD.. .rrwwrr. rryrryrr rrywwyrr rrryyrrr rrrrrrrr`,
`..y..y.. .yyyyyy. .yryyry. DDDDDDDD DDssssDD DskssksD DssssssD DDsrrsDD .DDssDD. ..tsst.. .ttyytt. tttwwttt ttwttwtt tttyyttt tttttttt`,
`...rrr.y .rrrrry. rrrrrrr. yyyyyyyy .ssssss. .skssks. .ssssss. .ssrrss. ..ssss.. .BByyBB. BBByyBBB BBrBBrBB BBByyBBB BBrBBrBB BBBBBBBB`],
RK=[`.#. #.# ### #.# #.#`,`#.# ##. #.. ##. #.#`,`### #.# #.# ### ..#`,`..# ..# ..# #.# .#.`],PIP=[`.#. ### #.#`,`#.# ### .#.`,`.#. ### .#.`,`.#. ### .#.`];
const cardPx=(x,y,i)=>pxl((p,r,a)=>{const c=i%2?'r':'k';r(x,y,18,23,'k');r(x+1,y+1,16,21,'w');r(x+16,y+2,1,20,'e');r(x+2,y+21,15,1,'e');for(const [q,w] of [[1,1],[16,1],[1,21],[16,21]])p(x+q,y+w,'k');
  a(x+5,y+(i?4:6),FIG[i],c);a(x+2,y+2,RK[i],c);a(x+2,y+8,PIP[i],c);const f=t=>t.split(' ').reverse().map(l=>[...l].reverse().join('')).join(' ');a(x+13,y+16,f(RK[i]),c);a(x+13,y+12,f(PIP[i]),c)});
// الطاولة: جوخ مخيّط بدهبي، حرف خشب بمسامير نحاس، ورجل مخروطة
const cardTablePx=()=>pxl((p,r)=>{const E=(x,y,a,b)=>(x/a)**2+(y/b)**2<=1;
  for(let y=214;y<251;y++){const t=y-214,h=t<8?4:t<10?6:t<13?3:t<23?Math.round(3+3*Math.sin((t-13)/10*Math.PI)):t<25?6:t<30?4:5+(t-30);for(let x=-h;x<=h;x++)p(x,y,(t==8||t==23)?'G':x<-h+2?'L':x>h-2-(h>5?1:0)?'V':x>0?'D':'n')}
  for(let s of [-1,1])for(let i=0;i<9;i++){r(s*(10+i)-(s<0?0:0),249+(i>5?1:0),1,3-(i>5?1:0),i>6?'G':s<0?'n':'D')}
  for(let y=-11;y<=15;y++)for(let x=-47;x<=47;x++){if(E(x,y-3,46.4,10.4)&&!E(x,y,46.4,10.4)){const top=E(x,y-1,46.4,10.4);p(x,211+y,top?'L':'D')}
    if(!E(x,y,46.4,10.4))continue;let c=E(x,y,44.6,9.2)?(E(x,y,43.6,8.4)?'v':'k'):y<0?'L':'n';
    if(c=='v'){if(E(x,y,39.5,6.6)&&!E(x,y,38.4,5.7))c='G';else if(E(x,y,36,5)&&(x*7+y*13+400)%11==0)c='g';const u=Math.abs(x)/2.2,v=Math.abs(y);if(u+v<4.4)c=u+v<1.3?'r':u+v<2.5?'y':u+v<3.5?'v':'G'}p(x,211+y,c)}
  for(let x=-42;x<=42;x+=6){const y=Math.round(10.4*Math.sqrt(1-(x/46.4)**2))+2;p(x,211+y,'y')}});
// كاسة شاي بصحنها وملعقتها
const teaPx=()=>pxl((p,r,a)=>{a(29,208,`..wwwwwwwww.. wweeeeeeeeeww .GGwwwwwwwGG. ...GGGGGGG...`);a(32,198,`iiiiiii i.....i irrrrdi iorrrdi .irrdi. .iordi. .irrdi. iorrrdi irrrrdi irrrrdi .iiiii.`);for(let i=0;i<5;i++)p(40+(i>>1),208-i,'#c0c8d8')});
// كنباية الختيارية
const sofaPx=(p,r,a,o)=>{
  o((p,r)=>{r(-62,157,125,46,'D');r(-61,158,123,1,'L');r(-61,159,123,4,'n');for(let x=-58;x<=58;x+=6){p(x,161,'y');p(x-1,161,'G');p(x+1,161,'G');p(x,160,'G');p(x,162,'G')}
    for(const x of [-62,58]){r(x,157,5,85,'n');r(x,157,1,85,'L');r(x+4,157,1,85,'D');r(x+1,152,3,5,'G');p(x+2,151,'y');p(x+1,153,'y');r(x,183,5,1,'G');r(x,206,5,1,'G');r(x,238,5,4,'D')}});
  r(-57,163,115,24,'V');
  // مخدّات منقوشة
  [[-57,'r','d'],[-28,'t','T'],[1,'G','n'],[30,'r','d']].forEach(([x,c,d])=>{r(x,164,28,24,c);r(x,164,28,1,d);r(x+27,164,1,24,d);r(x,164,1,24,d);for(let i=0;i<28;i+=2){p(x+i,166,'w');p(x+i,185,'w')}
    for(let v=-8;v<=8;v++)for(let u=-9;u<=9;u++){const q=Math.abs(u)+Math.abs(v);if(q<9.1)p(x+13+u,175+v,q>7.9?'w':q>5?d:q>3?'y':q>1?'w':d)}for(const u of [4,22])for(const v of [170,180]){p(x+u,v,'y');p(x+u+1,v,'y')}});
  // فرشة مقلّمة وشراشيب
  r(-57,187,115,12,'d');for(let x=-57;x<58;x++){const k=((x+57)%12);const c=k<5?'r':k==5||k==11?'y':k<8||k>8?'d':'w';for(let y=188;y<198;y++)p(x,y,y==188&&c=='r'?'o':y>195&&c=='r'?'d':c);p(x,198,x%2?'y':'G')}
  r(-62,199,125,8,'n');r(-62,199,125,1,'L');r(-62,206,125,1,'D');for(let x=-54;x<=54;x+=9){for(let v=-2;v<=2;v++)for(let u=-3;u<=3;u++){const q=Math.abs(u)+Math.abs(v)*1.4;if(q<3.3)p(x+u,203+v,q<1?'r':q<2.2?'w':'D')}}
  // قناطر خشب تحت
  o((p,r)=>{for(let x=-57;x<=57;x++){const u=Math.abs(((x+57)%38)-19),h=Math.max(2,Math.round(u*u/36));for(let y=0;y<h;y++)p(x,207+y,y==h-1?'D':'n')}});
  // شحّاطات ع الأرض
  [[-36,'n','D'],[-26,'n','D'],[22,'d','r'],[32,'d','r']].forEach(([x,c,d])=>o((p,r)=>{r(x,238,8,3,c);r(x+1,236,6,2,c);r(x+2,237,4,1,'V');r(x,240,8,1,d);p(x+2,236,'y');p(x+5,236,'y')}))};
// ختيار متربّع. k=0 أبو عقال: كوفية ولحية وكاسة شاي. k=1 أبو طربوش: نضّارات وشوارب وعم يحكي قصة
const oldPx=(X,k)=>(p,r,a,o)=>{const Y=133,
  disc=(P,x,y,R,c)=>{for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++)if(Math.hypot(i,j)<=R+.3)P(x+i,y+j,c)},
  limb=(P,pts,R,c,d)=>{for(const [dx,cc] of [[1,d],[0,c]])for(let n=1;n<pts.length;n++){const [ax,ay]=pts[n-1],[bx,by]=pts[n],L=Math.max(Math.abs(bx-ax),Math.abs(by-ay));for(let t=0;t<=L;t++)disc(P,Math.round(X+ax+(bx-ax)*t/L)+dx,Math.round(ay+(by-ay)*t/L)+dx,R,cc)}};
  // الشروال والتربيعة
  const A=k?'q':'N',B=k?'x':'B';
  o((p,r)=>{for(let y=178;y<=195;y++)for(let x=-24;x<=24;x++){const e=(u,rx,ry,cy)=>((x-u)/rx)**2+((y-cy)/ry)**2<=1;if(e(-13,11.5,7.6,188)||e(13,11.5,7.6,188)||e(0,15,9,186))p(X+x,y,A)}
    for(let i=0;i<13;i++){p(X-5+i,185+Math.round(i*.62),'k');p(X-6+i,185+Math.round(i*.62),B)}for(let i=0;i<8;i++)p(X+3-i,188+Math.round(i*.7),'k');
    for(let i=0;i<8;i++){p(X-21+i,184-Math.round(i*.35),B);p(X+14+i,182+Math.round(i*.35),B)}for(let i=0;i<5;i++){p(X-19+i,189+(i>>1),'k');p(X+15+i,190-(i>>1),'k')}});
  for(const f of [-1,1])o((p,r)=>{r(X+(f<0?-11:5),193,7,3,'w');r(X+(f<0?-11:5),195,7,1,'e');p(X+f*8,193,'e')});
  // الجسم: قميص وصدرية وشملة
  const V1=k?'v':'x',V2=k?'g':'l',V3=k?'T':'q';
  o((p,r)=>{for(let y=155;y<=183;y++){const h=y<158?10+(y-155)*2:y<172?15:14;for(let x=-h;x<=h;x++){let c=Math.abs(x)<4?(x>1?'e':'w'):x<0?V1:V1;if(Math.abs(x)==4)c='y';if(x<-h+3&&x<-4)c=V2;if(x>h-3&&x>4)c=V3;if(Math.abs(x)>5&&Math.abs(x)<8&&y>160&&y<176&&(y+Math.abs(x))%4==0)c='y';p(X+x,y,c)}}
    for(let y=160;y<178;y+=4)p(X,y,k?'d':'x');
    for(let y=177;y<=183;y++)for(let x=-15;x<=15;x++)p(X+x,y,k?((y+(x>>2))%3==0?'d':x%7==0?'y':'r'):((y+(x>>2))%3==0?'n':x%7==0?'w':'G'))});
  // الراس
  o((p,r)=>{
    if(!k){for(let y=-13;y<=27;y++){const h=y<-11?9:y<-9?11:y<-6?13:y<4?13:y<14?14:y<22?16:17;for(let x=-h;x<=h;x++){if(y>24&&Math.abs(x)<6)continue;p(X+x,Y+y,((x+y+80)%5==0||(x-y+80)%5==0)?'r':x>h-3?'e':'w')}}
      r(X-13,Y-5,27,2,'k');r(X-13,Y-3,27,1,'q');r(X-13,Y-2,27,2,'k');for(let x=-11;x<13;x+=4)p(X+x,Y-5,'x')}
    for(let y=0;y<=21;y++){const h=y<12?11:y<16?10:y<19?9:y<20?8:y<21?7:5;if(k&&y>4&&y<12){p(X-12,Y+y,'S');p(X-13,Y+y,y<11?'S':'c');p(X+12,Y+y,'c');p(X+13,Y+y,'c')}for(let x=-h;x<=h;x++)p(X+x,Y+y,x>h-2||y>19?'c':'S')}
    if(k)r(X-5,Y+22,11,2,'c');
    for(const f of [-1,1]){r(X+(f<0?-9:4),Y+7,6,3,'w');r(X+(f<0?-9:4),Y+10,6,1,'c');r(X+(f<0?-9:4),Y+6,6,1,'c');const q=(f<0?-7:6)+(k?-1:1);r(X+q,Y+7,2,3,'k');p(X+q,Y+7,'x');
      r(X+(f<0?-10:4),Y+(k?2:3),7,2,'w');p(X+f*10,Y+(k?4:5),'w');r(X+(f<0?-9:4),Y+(k?3:4),5,1,'l');r(X+(f<0?-9:7),Y+12,3,2,'P');p(X+f*10,Y+8,'c')}
    p(X-4,Y+1,'c');p(X-3,Y+1,'c');p(X+2,Y+1,'c');p(X+3,Y+1,'c');
    // المنخار
    r(X-1,Y+5,3,7,'S');r(X+2,Y+6,1,6,'c');p(X-1,Y+8,'#e0c08c');p(X-1,Y+9,'#e0c08c');r(X-3,Y+11,7,3,'P');p(X-2,Y+11,'#e0c08c');r(X-2,Y+14,5,1,'c');
    if(k){for(const f of [-1,1]){const x0=f<0?-10:3;r(X+x0,Y+5,8,1,'k');r(X+x0,Y+11,8,1,'k');r(X+x0,Y+6,1,5,'k');r(X+x0+7,Y+6,1,5,'k');p(X+x0+1,Y+7,'i')}r(X-2,Y+7,5,1,'k');p(X-11,Y+7,'k');p(X+11,Y+7,'k')}
    if(!k)for(let y=10;y<=28;y++){const h=y<14?12:y<19?12:y<22?11:y<24?9:y<26?7:y<27?5:3,n=y<13?10:y<16?9:0;for(let x=-h;x<=h;x++)if(Math.abs(x)>=n)p(X+x,Y+y,(x*3+y*5+90)%8==0?'l':x>h-2?'l':'w')}
    // الشوارب والتمّ
    r(X-4,Y+17,9,3,k?'S':'w');r(X-2,Y+18,5,1,'d');r(X-1,Y+19,3,1,'r');
    for(const f of [-1,1]){const q=(a,b,y,c)=>{for(let x=a;x<=b;x++)p(X+f*x,Y+y,c)};q(1,6,14,'w');q(0,9,15,'w');q(1,11,16,'w');q(3,k?12:9,17,k?'l':'l');if(k){q(11,13,15,'w');q(12,14,14,'w');q(13,14,13,'w');q(13,13,12,'l')}else q(8,11,17,'w')}
    p(X,Y+15,'l');p(X,Y+16,'l');
    if(k){r(X-3,Y+20,7,1,'c');
      for(let y=-17;y<=0;y++){const h=Math.round(9+(y+17)*.2);for(let x=-h;x<=h;x++)p(X+x,Y+y,y==-17?'d':x>h-5?'d':x<-h+3&&y>-15?'o':'r')}r(X-12,Y,25,1,'d');
      r(X-1,Y-19,3,2,'k');r(X+1,Y-19,11,1,'k');r(X+10,Y-18,3,2,'k');r(X+11,Y-16,3,3,'k');r(X+10,Y-13,5,1,'y');for(let i=0;i<5;i+=1)r(X+10+i,Y-12,1,i%2?8:9,i%2?'q':'k')}
  });
  const cup=(x,y)=>o((p,r,a)=>a(X+x,y,`iiiiiii irrrrdi .orrdi. .irrdi. .irrdi. irrrrdi irrrrdi .iiiii.`)),cup2=(x,y)=>o((p,r,a)=>a(X+x,y,`wDDDDDDw.. wwwwwwwwww wBwyBwye.w wwBwwBwww. .wwwwwe... ..GGGG....`)),hand=(x,y,t)=>o((p,r,a)=>a(X+x,y,t));
  if(!k){ // كاسة شاي بإيد، ومسبحة بالتانية
    o(p=>limb(p,[[15,162],[19,175],[16,183]],3,'w','e'));hand(11,184,`.SSSSS. SSSSSSc SSSSSSc ScScSc. .c.c.c.`);
    const b=[[11,188],[9,190],[8,192],[8,195],[9,198],[11,200],[13,201],[15,200],[17,198],[18,195],[18,192],[17,190]];o(p=>b.forEach(([x,y],i)=>{p(X+x,y,i%4==1?'y':'f');p(X+x+1,y,'n')}));o((p,r)=>{r(X+13,203,1,2,'y');r(X+12,205,3,4,'f');r(X+13,205,1,4,'y')});
    o(p=>limb(p,[[-15,162],[-20,176],[-11,174]],3,'w','e'));cup(-12,160);hand(-13,168,`.SSSSSS. SSSSSSSc ScccccSc SSSSSSSc .cccccc.`);
    a(X-10,155,`.l... l.... .l... ..l..`)}
  else{ // إيد ع الركبة، والتانية: اسمع هالقصة
    o(p=>limb(p,[[-15,162],[-19,175],[-16,183]],3,'w','e'));hand(-19,184,`.SSSSS. SSSSSSc SSSSSSc ScScSc. .c.c.c.`);
    o(p=>limb(p,[[15,162],[21,176],[22,169]],3,'w','e'));cup2(16,157);hand(18,164,`.SSSSS.. SSSSSSSc ScccccSc SSSSSSSc .ccccc..`)}
};
const teaCup=(x,y)=>(p,r,a,o)=>{o((p,r,a)=>{a(x-6,y-2,`wwwwwwwwwwwww .eGGeeeeeGGe.`);a(x-3,y-13,`iiiiiii i.....i irrrrdi iorrrdi .irrdi. .iordi. .irrdi. iorrrdi irrrrdi irrrrdi .iiiii.`.replace('i.....i','iwbbbbi'))})};
// رفوف البوفيه وكل اللي عليها
const buffetPx=(p,r,a,o)=>{
  for(const y of [110,140])o((p,r)=>{r(-60,y,120,5,'n');r(-60,y,120,1,'L');r(-60,y+4,120,1,'D');for(let x=-56;x<58;x+=9)r(x,y+2,4,1,'D');for(const x of [-52,44]){r(x,y+5,5,2,'D');r(x+1,y+7,3,2,'D');p(x+2,y+9,'D')}for(let x=-58;x<60;x+=8)p(x,y+3,'y')});
  // مرطبانات بهار: كركم، سمّاق، زعتر
  [[-51,'f','y','n'],[-37,'d','r','k'],[-23,'v','g','e']].forEach(([x,c,l,d],n)=>o((p,r)=>{r(x-5,94,11,16,'i');for(let y=97;y<109;y++)for(let i=-4;i<=4;i++){if(y==97&&(i+n)%3)continue;const q=(i*7+y*11+n*3+200)%9;p(x+i,y,q==0?d:q<4?l:c)}r(x-4,95,9,2,'#b8ecf8');r(x-4,96,1,11,'w');r(x-3,96,1,3,'w');r(x+5,95,1,15,'b');r(x-5,109,11,1,'b');
    r(x-5,90,11,4,'G');r(x-5,90,11,1,'y');r(x-5,93,11,1,'n');for(let i=-4;i<=4;i+=2)p(x+i,92,'n');r(x-1,88,3,2,'G');p(x-1,88,'y');
    r(x-3,100,7,6,'w');r(x-3,105,7,1,'e');r(x-2,102,5,1,c);r(x-1,104,3,1,c)}));
  // ركوات نحاس محفورة
  [[-50,'G','n','y'],[-31,'L','D','o'],[-12,'G','n','y']].forEach(([x,c,d,h])=>{o((p,r)=>{for(let i=0;i<13;i++){const y=125-Math.round(i*.55);r(x+7+i,y,1,3,'D');p(x+7+i,y,'L')}r(x+6,124,3,4,'l');p(x+19,117,'y');p(x+19,118,'G')});
    o((p,r)=>{const H=[7,7,6,5,5,5,6,7,8,8,9,9,9,9,8,8,7];H.forEach((w,y)=>{for(let i=-w;i<=w;i++)p(x+i,123+y,i>w-3?d:i<-w+2?h:c)});r(x-7,123,15,1,h);p(x-8,123,h);p(x-9,122,h);p(x-8,124,c);
      for(let i=-6;i<=5;i++)p(x+i,130,i%2?d:h);for(let i=-7;i<=6;i++){p(x+i,136,d);if(i%3==0)p(x+i,133,d);if(i%3==1){p(x+i,132,d);p(x+i,134,d)}}r(x-6,132,2,4,'w');p(x-5,131,'w')});
    o((p,r)=>{r(x-5,121,11,2,'D');r(x-4,120,8,1,'n');p(x-3,121,'L');p(x,120,'G');p(x+2,121,'L')});[[0,117],[1,116],[0,115],[-1,114],[0,113]].forEach(([i,y])=>{if(y>115)p(x+i-1,y,'l')})});
};
// السماور الفضي وبقلاوة بالفستق
const counterPx=(p,r,a,o)=>{
  o((p,r)=>{r(-68,179,137,9,'w');r(-68,185,137,3,'e');r(-68,187,137,1,'G');for(const [x,y] of [[-60,182],[-59,183],[-58,183],[-57,182],[-30,183],[-29,184],[-28,184],[4,181],[5,182],[6,182],[7,183],[8,183],[58,182],[59,183],[60,183],[61,182]])p(x,y,'l')});
  const M=37;o((p,r)=>{r(M-1,133,3,2,'y');r(M-2,135,5,2,'G');p(M-2,135,'y');r(M-5,137,11,2,'G');r(M-5,137,11,1,'y')});
  o((p,r)=>{for(let y=139;y<=175;y++){const w=y<148?Math.round(6+9*Math.sqrt(1-((148-y)/9.5)**2)):15;for(let x=-w;x<=w;x++){const t=x/w;p(M+x,y,t<-.86?'l':t<-.5?'w':t<-.34?'#b8ecf8':t<.3?'w':t<.62?((x+y)%2&&t<.45?'w':'l'):t<.88?'l':'x')}}
    for(const y of [148,171]){r(M-15,y,31,2,'G');r(M-15,y,20,1,'y');r(M+11,y,5,2,'n');for(let x=-13;x<15;x+=4)p(M+x,y+1,'n')}
    // نقش وساعة ضغط
    for(let v=-6;v<=6;v++)for(let u=-6;u<=6;u++){const d=Math.hypot(u,v);if(d<6.3)p(M+u,160+v,d>5.2?'n':d>4.2?(u+v<0?'y':'G'):'w')}for(const [u,v] of [[0,-3],[3,0],[-3,0],[2,-2],[-2,-2]])p(M+u,160+v,'x');p(M,160,'k');p(M+1,159,'r');p(M+2,158,'r');p(M+1,160,'k');
    for(const x of [-11,11])for(let y=153;y<169;y+=3){p(M+x,y,'x');p(M+x+1,y+1,'l')}
    r(M-13,176,27,1,'x');r(M-14,177,5,2,'G');r(M+10,177,5,2,'G');r(M-14,177,5,1,'y')});
  // الحنفية
  o((p,r)=>{r(M-23,166,8,3,'G');r(M-23,166,8,1,'y');r(M-25,167,3,6,'G');p(M-25,167,'y');p(M-25,168,'y');r(M-20,162,1,4,'G');r(M-22,161,5,2,'r');p(M-22,161,'o')});
  o((p,r)=>{r(M+16,157,3,2,'G');r(M+18,158,2,8,'G');r(M+16,165,3,2,'n');r(M+18,158,1,8,'y')});p(M-24,174,'b');p(M-24,176,'b');
  // صدر البقلاوة
  const Z=-29;o((p,r)=>{r(Z-25,175,51,2,'G');r(Z-25,175,51,1,'y');r(Z-22,177,45,1,'n');r(Z-9,178,19,1,'G');for(let x=-24;x<25;x+=3)p(Z+x,176,'n')});
  const bak=(x,y)=>o((p,r)=>{for(let v=0;v<3;v++){const w=[3,5,4][v];r(x-w,y+v,w*2+1,1,v==1?'G':'y')}for(let v=3;v<7;v++)r(x-5,y+v,11,1,v%2?'n':'#e8d8a8');for(let v=3;v<7;v++)r(x+3,y+v,3,1,v%2?'D':'G');for(const [i,j] of [[-1,0],[1,0],[0,1],[-2,1],[2,1],[-1,2],[1,2]])p(x+i,y+j,(i+j)%2?'g':'v')});
  for(const x of [-18,-6,6,18])bak(Z+x,168);for(const x of [-12,0,12])bak(Z+x,161);for(const x of [-6,6])bak(Z+x,154);
  // وش البوفيه: شريط دهبي ونجوم
  for(let x=-63;x<=62;x++){p(x,190,'y');p(x,191,'G');p(x,192,'d')}
  for(let i=0;i<9;i++){const x=Math.round((-190+i*42.2+21)/3),q=(u,v,c)=>p(x+u,203+v,c);for(let v=-5;v<=5;v++)for(let u=-5;u<=5;u++){const A=Math.abs(u),B=Math.abs(v);if(Math.max(A,B)<3.5||A+B<5)q(u,v,Math.max(A,B)<1.5?'r':Math.max(A,B)<2.5||A+B<3.4?'w':'y')}
    for(let k=0;k<=10;k++)for(const f of [-1,1])if(k<=7)p(x+f*k,213+Math.round(k*1.42),'y');for(let v=-3;v<=3;v++)for(let u=-2;u<=2;u++)if(Math.abs(u)*1.5+Math.abs(v)<3.6)p(x+u,229+v,Math.abs(u)+Math.abs(v)<1.5?'y':'r')}
  r(-63,239,126,1,'G');r(-63,240,126,3,'V')};
// زجاج معشّق: جص أبيض مفرّغ، وبكل فتحة قطعة قزاز صغيرة ملوّنة
const mashPx=(p,r,a,o)=>{const C=97,out=(x,y,h)=>y>=C?Math.abs(x)<=h&&y<=128:Math.hypot(x,y-C)<=h+.4;
  for(let y=78;y<=128;y++)for(let x=-18;x<=18;x++)if(out(x,y,17)){const A=Math.floor((Math.atan2(C-y,x)/Math.PI)*9);p(x,y,!out(x,y,14)?(y<C?(A%2?'w':'q'):(Math.floor((y-C)/4)%2?'w':'q')):!out(x,y,13)?'k':(x>11||y>126)?'e':'w')}
  // w: قطعة قزاز وحواليها خيط جص
  const Q=f=>{const n=new Map();f((x,y,c)=>n.set(x+','+y,c));for(const k of n.keys()){const [x,y]=k.split(',').map(Number);for(const [i,j] of [[1,0],[-1,0],[0,1],[0,-1]])if(!n.has((x+i)+','+(y+j))&&out(x+i,y+j,12))p(x+i,y+j,'w')}for(const [k,c] of n){const [x,y]=k.split(',').map(Number);p(x,y,c)}};
  // أرضية زرقا مقطّعة
  for(let y=84;y<=126;y++)for(let x=-12;x<=12;x++)if(out(x,y,12)){const u=Math.abs(x);p(x,y,(u+y)%7==0||(y-u+70)%9==0?'w':y%3==0&&u%2?'b':(u+y)%7<4?'B':'N')}
  // حاشية قطع زغيرة ملوّنة
  const C4=[['r','o'],['g','v'],['y','G'],['b','B']];
  for(let y=84;y<=126;y++)for(let x=-12;x<=12;x++){const d=y>=C?Math.abs(x):Math.hypot(x,y-C);if(!out(x,y,12)||(d<9.4&&y<124))continue;
    if(d<10.2&&y<123){p(x,y,'w');continue}const t=y>=124?20+Math.abs(x)/4:y>=C?9+(y-C)/4:Math.abs(Math.atan2(x,C-y))/Math.PI*18,n=Math.floor(t),z=t-n;p(x,y,y==123||z<.24?'w':C4[n%4][d>11.3?1:0])}
  r(-9,123,19,1,'w');
  // وردة تمانية
  for(let y=-9;y<=9;y++)for(let x=-9;x<=9;x++){const d=Math.hypot(x,y),q=((Math.atan2(y,x)/Math.PI*4+8.5)%8),f=Math.abs(q%1-.5),i=Math.floor(q);if(d>9.2)continue;p(x,C+y,d<1.6?'y':d<2.6?'w':d<8.2&&f<(d>7?.24:.37)?(i%2?(d>5.4?'y':'G'):(d>5.4?'o':'r')):d>7.4&&f>.42&&d<8.6?'g':'w')}
  // زهور ومزهرية
  Q(q=>{for(let y=108;y<118;y++)q(0,y,'g');for(const f of [-1,1]){[[1,116],[2,115],[3,114],[4,113],[5,112],[1,117],[2,117],[3,117],[4,116],[5,116],[6,115]].forEach(([x,y])=>q(f*x,y,'g'))}});
  for(const f of [-1,1]){Q(q=>[[4,108],[6,108],[8,108],[4,109],[5,109],[6,109],[7,109],[8,109],[5,110],[6,110],[7,110],[6,111]].forEach(([x,y],i)=>q(f*x,y,i<3?'o':'r')));Q(q=>[[7,114],[8,113],[8,114],[8,115],[7,115]].forEach(([x,y],i)=>q(f*x,y,i?'y':'f')));Q(q=>[[7,119],[8,119],[7,120],[8,120],[7,121],[8,121]].forEach(([x,y],i)=>q(f*x,y,i<2?'g':'v')))}
  Q(q=>[[0,107],[-1,108],[0,108],[1,108],[0,109]].forEach(([x,y],i)=>q(x,y,i==2?'y':'f')));
  Q(q=>[2,4,4,3,2].forEach((w,y)=>{for(let x=-w;x<=w;x++)q(x,118+y,y==0||y==4?'y':Math.abs(x)<2?'r':x<0?'o':'d')}));
};
// آرمة خشب جوز مطعّمة صدف، شغل دمشقي. h نص العرض، y0 لـy1 الارتفاع، top: تاج محفور وسلاسل
const signPx=(h,y0,y1,top)=>(p,r,a,o)=>{
  const wood=(x,y)=>p(x,y,(x*3+y*17+600)%23<2?'D':'n'),star=(cx,cy)=>{for(let y=-5;y<=5;y++)for(let x=-5;x<=5;x++){const u=Math.abs(x),v=Math.abs(y),k=n=>Math.max(u,v)<n||u+v<n*1.42;if(k(4.2))p(cx+x,cy+y,k(1.3)?'y':k(2.3)?'r':k(3.3)?'w':'T')}};
  if(top){for(const f of [-1,1])for(let y=20;y<y0;y++){const q=y%4;if(q==0)p(f*48,y,'y');else if(q==2){p(f*48-1,y,'y');p(f*48+1,y,'G')}else{p(f*48-1,y,'G');p(f*48+1,y,'n')}}
    for(let x=-26;x<=26;x++){const u=Math.abs(x),t=Math.round(u<9?10-u*u*.05:u<20?6-(u-9)*.12:4.6-(u-20)*.8);for(let y=y0-t;y<y0;y++)y==y0-t?p(x,y,'y'):y==y0-t+1?p(x,y,'G'):wood(x,y)}
    for(const f of [-1,1])[[11,-2],[12,-3],[13,-3],[14,-2],[15,-2],[16,-3],[17,-3],[18,-2],[19,-2],[20,-1]].forEach(([x,y])=>p(f*x,y0+y,'y'));star(0,y0-4)}
  // طرف تحتاني مقوّس بخرز نحاس
  for(let x=-h+4;x<=h-4;x++){const q=((x%12)+12)%12,d=Math.round(3.4*Math.sin(Math.PI*(q+.5)/12))+1;for(let y=0;y<d;y++)p(x,y1+1+y,y==d-1?'G':'D');if(q==5||q==6)p(x,y1+5,'y')}
  for(let y=y0;y<=y1;y++)for(let x=-h;x<=h;x++){const u=h-Math.abs(x),e=Math.min(u,y-y0,y1-y);if(u+Math.min(y-y0,y1-y)<2)continue;
    if(e==0)p(x,y,y==y0||x==-h?'L':'D');else if(e==1)wood(x,y);
    else if(e<5){const side=u<Math.min(y-y0,y1-y),t=side?y-y0:x+h,b=e-2,q=t%8,k=Math.abs(q-4);p(x,y,q==0?(b==1?'r':'w'):k<=b+.5?'w':b==0?'T':k==4-0?'w':'D')}
    else if(e==5)p(x,y,'G');else p(x,y,e==6?'#140c1c':(x*5+y*29+900)%41<3&&y%3==0?'D':'V')}
  for(const f of [-1,1])for(const y of [y0+3,y1-3])star(f*(h-3),y)};
// القانون وطاولته: نفس الشكل القديم بالزبط، بتفاصيل أكتر. القديم محفوظ بتاغ qanun-simple
const qanunPx=(p,r,a,o)=>{const R=y=>y>=206?31:Math.round(1+(y-183)*1.3);
  // الطاولة
  o((p,r)=>{for(const f of [0,1])for(let y=224;y<=246;y++){const x=(f?22:-24)+(y>234?(f?1:-1):0);for(let i=0;i<4;i++)p(x+i,y,i==0?'L':i==3?'D':'n');if(y==226||y==235||y==243){for(let i=0;i<4;i++)p(x+i,y,i<2?'y':'G')}if(y>244)for(let i=0;i<4;i++)p(x+i,y,'D')}
    for(let x=-20;x<=22;x++){p(x,237,'L');p(x,238,(x+40)%7==0?'D':'n');p(x,239,'D')}for(let v=-1;v<=1;v++)for(let u=-2;u<=2;u++)if(Math.abs(u)+Math.abs(v)<3)p(1+u,238+v,u||v?'G':'r')});
  o((p,r)=>{r(-25,218,51,6,'D');r(-25,218,51,1,'V');r(-25,223,51,1,'n');for(let x=-23;x<=24;x+=2){p(x,219,'G')}
    [-20,-12,-4,4,12,20].forEach((x,i)=>{for(let v=-2;v<=2;v++)for(let u=-3;u<=3;u++){const q=Math.abs(u)+Math.abs(v)*1.2;if(q<3.5)p(x+u,221+v,q<1?'y':q<2.3?(i%2?'w':'t'):i%2?'G':'T')}});for(const x of [-16,-8,0,8,16])p(x,221,'r')});
  o((p,r)=>{r(-28,213,57,1,'y');r(-28,214,57,1,'G');r(-28,215,57,2,'n');r(-28,217,57,1,'D');for(let x=-26;x<=27;x+=9)r(x,216,4,1,'D');r(-28,213,1,4,'L')});
  // الصندوق
  o((p,r)=>{for(let y=183;y<=212;y++)for(let x=-29;x<=R(y);x++)p(x,y,y==183||x==-29?'L':'n');
    // وش خشب فاتح بعروقه
    for(let y=185;y<=208;y++){const e=Math.min(R(y)-4,28);for(let x=-18;x<=e;x++)p(x,y,(x*2+y*13+300)%19<3?'#e0c08c':x>e-2||y==208?'#e0c08c':'#f0d890')}
    // تطعيم حوالين الوش
    for(let x=-18;x<=R(185)-4;x+=1)p(x,185,x%3?'G':'w');for(let x=-18;x<=27;x++)p(x,208,x%3?'G':'w');
    // رقمة الجلد: أربع قطع
    for(let i=0;i<4;i++){const y=185+i*6;r(-27,y,6,5,'w');r(-27,y+4,6,1,'e');r(-22,y,1,5,'e');p(-26,y+1,'#e8d8a8');p(-24,y+3,'#e8d8a8');p(-25,y+2,'l')}
    // الفرس
    r(-20,184,2,26,'D');r(-20,184,1,26,'L');
    // شمسات محفورة
    const sun=(cx,cy,k)=>{for(let v=-k-1;v<=k+1;v++)for(let u=-k-1;u<=k+1;u++){const d=Math.hypot(u,v);if(d>k+.4)continue;p(cx+u,cy+v,d>k-.7?'n':d>k-1.7?'y':u==0&&v==0?'r':u==0||v==0||Math.abs(u)==Math.abs(v)?'G':'V')}};
    sun(-8,194,5);sun(5,202,4);sun(-9,203,3);
    // الأوتار: لمعة ع الجلد ودهبي ع الوش
    for(let y=187;y<=207;y+=3)for(let x=-27;x<=R(y)-3;x++){const q=Math.hypot(x+8,y-194)<4.6||Math.hypot(x-5,y-202)<3.6||Math.hypot(x+9,y-203)<2.6;if(!q||x%2)p(x,y,x<-20?'x':q?'y':(x+y)%6==0?'w':'G')}
    // حرف المفاتيح المايل، والعُرَب الزغيرة
    for(let y=184;y<=208;y++){const e=R(y);for(let x=e-3;x<=e;x++)p(x,y,x==e-3?'V':x==e?'L':'D');if(y%2)p(e-4,y,'w')}
    r(-29,210,61,3,'D');for(let x=-28;x<=30;x++){const q=(x+60)%6;p(x,210,'G');p(x,211,q<3?(q==1?'r':'w'):q==4?'t':'D');p(x,212,q==1?'w':'D')}});
  // المفاتيح
  for(let i=0;i<7;i++){const x=2+i*4,y=181+Math.round(i*3.13);o((p,r)=>{r(x,y,2,4,'G');r(x,y,1,4,'y');p(x,y,'w');p(x+1,y+3,'n')})}
};
// سجادة الحيط: نفس الشكل والألوان، بإطار منقوش ومعيّن مسنّن وورود بالزوايا
const rugPx=(p,r,a,o)=>{for(let y=100;y<=176;y++)for(let x=-23;x<=23;x++){const u=Math.abs(x),v=Math.abs(y-138),e=Math.min(23-u,38-v),t=23-u<38-v?v:u+3,v2=Math.floor(v/2)*2,q=u/13.4+v2/26.8;let c;
  if(e==0)c='#5c0c24';else if(e==1)c=t%4==0?'G':'d';else if(e==2)c='d';else if(e==3)c='G';
  else if(e<6){const k=t%8;c=k==0?'w':k==1||k==7?(e==4?'y':'w'):k==4?'#102450':'r'}
  else if(e==6)c=t%2?'G':'y';
  else if(q<=1.02){c=q>.94?'n':q>.86?'y':q>.66?((u+v2/2)%4==0?'r':'y'):q>.6?'n':q>.52?'o':q>.36?((u+v2/2)%4==1?'y':'r'):q>.3?'d':u<2&&v<3?'r':u+v/2<4&&(u<1||v<1)?'G':'w'}
  else if(q<1.16&&v2%4==0&&v<26)c='G';
  else{const A=(m,n)=>Math.abs(u-m)+Math.abs(v-n),f=A(12,25);c=f==0?'y':f<2?'r':f==2&&(u==12||v==25)?'w':f==3&&(u==12||v==25)?'g':A(6,29)==0?'y':A(6,29)==1?'t':A(14,14)==0?'y':A(14,14)==1?'t':A(14,5)<1?'G':e==7&&t%4==1?'#2858a8':'#102450'}
  p(x,y,c)}
  r(-23,177,47,1,'G');for(let x=-22;x<=22;x+=4){r(x,178,3,2,'w');p(x+1,180,'G');for(let j=0;j<4;j++){p(x,181+j,'w');p(x+1,181+j,j==3?'e':'w');p(x+2,181+j,'e')}}};
// فوانيس: لكل بلد فانوسه. كل واحد: وين بيبلّش وبيخلص، نص عرضه عند كل سطر، ولون كل نقطة
const FANUS=(()=>{const a=Math.abs,f=Math.floor,met=(z,c,d)=>(x,w)=>x<-w*.35?z:x>w*.45?d:c,br=met('#ffcc33','#c89838','#88481c'),ir=met('#7884a0','#3c3038','#281c28'),lit=(x,y,cy)=>{const d=Math.hypot(x,(y-cy)*.8);return d<2.6?'#fff6dc':d<5?'#ffe88c':'#ffcc33'};
const chain=(p,to,c='#c89838',d='#502810')=>{for(let y=6;y<to;y++){const k=y%4;if(k==0||k==3)p(0,y,c);else{p(-1,y,c);p(1,y,d)}}};
const body=(y0,y1,W,C,ch,cc,cd)=>(p,r)=>{chain(p,ch??y0,cc,cd);for(let y=y0;y<=y1;y++){const w=Math.round(W(y));if(w<0)continue;for(let x=-w;x<=w;x++){const c=C(x,y,w);if(c)p(x,y,c)}}};
return{
// نحاس مسدّس وقزاز ملوّن
sham:body(24,67,y=>y<27?1:y<35?1+(y-26)*1.2:y<37?12:y<56?10:y<58?12:y<62?10-(y-57)*1.9:y<65?1:y<67?2:0,(x,y,w)=>{if(y<37||y>55)return y==30||y==33?(a(x)%3==1?'#502810':br(x,w)):br(x,w);if(a(x)==w||a(x)==4)return br(x,w);const m=a(x)<4,cx=m?0:x<0?-7:7,u=a(x-cx),v=a(y-46);
  if(y<40&&u>y-37+(m?1:0))return '#c89838';if(m)return u+v<3?'#fff6dc':u+v<5?'#ffe88c':(u+v)%4==1?'#c89838':'#ffcc33';return u+a(v-5)*1<2?'#ffe88c':u+v<2?'#ffcc33':v==5?'#c89838':v>5?(x<0?'#18a0a0':'#2858a8'):(x<0?'#d8283c':'#38b048')}),
// حلب: كرة نحاس أحمر مخرّمة
halab:body(24,66,y=>y<28?1:y<32?4:y<34?6:y<=58?Math.sqrt(Math.max(0,156-(y-46)**2)):y<60?4:y<63?2:1,(x,y,w)=>{const c=met('#f0b878','#b87840','#783c30')(x,w);if(y<34||y>57||a(x)>=w)return c;if(y==45||y==46&&0)return '#f0b878';const X=x*(12.5/Math.max(5,w)),d=(a(f(X+40.5)%5-2))+(a((y+3)%6-3));return d<1.2?'#fff6dc':d<2.3?'#ffcc33':c}),
// حمص: حديد أسود وقزاز أبيض
homs:body(24,66,y=>y<27?2:y<35?2+(y-26)*1.15:y<37?12:y<59?9:y<61?11:y<63?7:y<66?1:0,(x,y,w)=>{if(y<37||y>58)return y==35||y==59?'#c0c8d8':ir(x,w);if(a(x)==w||x==0||y==47||y==37)return ir(x,w);const u=a(a(x)-4.5),v=a((y<47?42:53)-y);return u+v<2?'#ffe88c':a(u+v-4)<.8?'#7884a0':'#fff6dc'}),
// حماة: قنديل قزاز منفوخ أزرق بتلات سلاسل
hama:(p,r)=>{chain(p,22);r(-2,22,5,2,'#c89838');for(let y=24;y<38;y++){const k=(y-23)*.62;p(-k,y,'#c89838');p(k,y,'#88481c');if(y%2)p(0,y,'#c89838')}for(let y=38;y<=66;y++){const w=Math.round(y<41?10-(y-38)*1:y<45?7:y<58?6+5*Math.sin((y-44)/14*Math.PI):y<62?6-(y-57)*1.1:y<64?1:2);for(let x=-w;x<=w;x++){const d=Math.hypot(x,(y-50)*.9);p(x,y,y==38?'#c89838':y>61?'#c89838':x==-w+1&&y>45?'#b8ecf8':d<2.5?'#fff6dc':d<4.2?'#ffcc33':a(x)>=w?'#0c5c68':y%5==1&&y<48?'#58b8f8':x>w*.4?'#0c5c68':'#18a0a0')}}},
// الساحل: فانوس مراكب
sahel:(p,r)=>{chain(p,22,'#e8d8a8','#c8a070');for(let i=-7;i<=7;i++)p(i,22+Math.round(i*i/7),'#c0c8d8');body(28,64,y=>y<32?4+(y-28)*1.4:y<35?10:y<54?8:y<57?10:y<62?9:y<64?7:0,(x,y,w)=>y<32?met('#fff6dc','#c0c8d8','#7884a0')(x,w):y<35?met('#58b8f8','#2858a8','#102450')(x,w):y<54?(a(x)==w||a(x)==4||y==40||y==48?met('#c0c8d8','#7884a0','#3c3038')(x,w):lit(x,y,45)):y<57?met('#fff6dc','#e8d8a8','#c8a070')(x,w):met('#ff8868','#d8283c','#8c1430')(x,w),28,'#0000')((x,y,c)=>c!='#0000'&&y>=28&&p(x,y,c),r)},
// إدلب: فانوس كاز أخضر
idlib:(p,r)=>{chain(p,20,'#7884a0','#3c3038');for(let y=21;y<58;y++){const k=y<30?Math.sqrt(Math.max(0,100-(30-y)**2)):10;p(-k,y,'#7884a0');p(k,y,'#3c3038')}for(let y=26;y<=66;y++){const w=y<28?2:y<31?4:y<34?6:y<52?Math.round(4+3.2*Math.sin((y-33)/19*Math.PI)):y<55?5:y<57?7:y<64?10:y<66?8:-1;for(let x=-w;x<=w;x++)p(x,y,y<34||y>=52?(y==58?'#a0b070':met('#a0b070','#38b048','#1c6c38')(x,w)):a(x)==w?'#b8ecf8':x==-w+1?'#fff6dc':lit(x,y,45))}},
// تدمر: سراج برونز بشعلة
tadmor:(p,r)=>{chain(p,22,'#d89858','#783c30');r(-2,22,5,2,'#d89858');for(let y=24;y<51;y++){const k=(y-23)*.38;p(-k,y,'#d89858');p(k,y,'#b87840')}for(let y=36;y<51;y++){const w=y<43?(y-36)*.6:4.2-(y-43)*.15;for(let x=-f(w);x<=w;x++){const q=a(x)/Math.max(1,w)+(50-y)*.03;p(x,y,q<.42&&y>41?'#fff6dc':q<.75?'#ffcc33':'#f07818')}}for(let y=51;y<=65;y++){const w=Math.round(y<53?12:y<60?Math.sqrt(Math.max(0,121-(y-52)**2*2)):y<62?3:y<64?5:1);for(let x=-w;x<=w;x++)p(x,y,y==54?((x+20)%4<2?'#ffcc33':'#783c30'):met('#f0b878','#b87840','#783c30')(x,w))}},
// حوران: كرة موزاييك متل أرضيات شهبا
horan:body(24,66,y=>y<28?1:y<33?5:y<=59?Math.sqrt(Math.max(0,160-(y-46)**2)):y<62?5:y<64?2:1,(x,y,w)=>{if(y<34||y>58)return ir(x,w);if(a(x)>=w)return '#281c28';const i=f((x+30)/3),j=f(y/3);if((x+30)%3==2||y%3==2)return '#3c3038';const b=a(i-10)+a(j-15);return b<1?'#fff6dc':b==1?'#ffcc33':b==2?'#f07818':b==3?'#d8283c':(i+j)%2?'#58b8f8':'#2858a8'}),
// معلولا: نجمة قزاز زرقا
qalamoun:(p,r)=>{chain(p,31,'#fff6dc','#5898b8');for(let y=-14;y<=14;y++)for(let x=-14;x<=14;x++){const u=a(x),v=a(y),s=Math.max(u,v)<9||u+v<13,i=Math.max(u,v)<8&&u+v<12.5;if(!s||u>12)continue;const d=Math.hypot(x,y);p(x,46+y,d<3?'#fff6dc':d<5?'#ffcc33':u==v||u<1||v<1?'#fff6dc':Math.max(u,v)>=8||u+v>=12?'#1c6890':(x>y)==(x>-y)?(x>0==y>0?'#58b8f8':'#88c0d8'):'#2858a8')}r(-1,60,3,2,'#5898b8');for(let i=-1;i<=1;i++)r(i,62,1,5-a(i),'#ffcc33')},
// الفرات: سلّة قصب بشراشيب
furat:(p,r)=>{chain(p,24,'#c89468','#502810');for(let y=24;y<=53;y++){const w=Math.round(y<27?2:3+(y-27)*.36);for(let x=-w;x<=w;x++){const g=(f((x+30)/2)+f(y/2))%2;p(x,y,y==52||y==53||y==27?'#783c30':y>38&&y<43?((x+40+y)%4<2?'#d8283c':'#fff6dc'):g?(x>w*.4?'#a87048':'#e0b088'):y>42?(a(x)<w*.5?'#ffcc33':'#d89858'):'#c89468')}}for(let x=-12;x<=12;x+=3){r(x,54,2,5+(x+12)%2*2,(x+12)%2?'#ffcc33':'#d8283c')}for(let y=54;y<58;y++)for(let x=-3;x<=3;x++)if(a(x)<4-(y-54)*.8)p(x,y,'#ffe88c')}
}})();
const all=(...f)=>pxl((...q)=>f.forEach(g=>g(...q)));
// من سوق الأنتيكا: صدر نحاس محفور، مفتاح دار قديم ومراية صدف، ورفّ عليه دلّة وصندوق صدف وقزاز منفوخ
const antiquePx=(p,r,a,o)=>{
  o(p=>{for(let y=-17;y<=17;y++)for(let x=-17;x<=17;x++){const d=Math.hypot(x,y),A=Math.atan2(y,x)/Math.PI,g=n=>Math.abs(((A*n/2+n+.5)%1)-.5)*2,u=Math.abs(x),v=Math.abs(y),st=k=>Math.max(u,v)<k||u+v<k*1.42;if(d>15.6+(g(16)<.55?1:0))continue;
    let c=d>15?'n':d>13.6?(x+y<-5?'w':x+y<6?'y':'G'):d>12.8?'n':d>9.8?(g(20)<.45||Math.abs(d-11.3)<.45?'n':'y'):d>9?'n':st(6.2)?(st(5.2)?(st(3.2)?(st(2)?'r':'w'):'T'):'n'):g(8)<.35?'n':'G';if(c=='y'&&x+y>9)c='G';p(x,112+y,c)}});
  p(0,94,'l');
  // مفتاح دار نحاس معلّق
  p(-26,99,'l');p(-26,100,'x');o((p,r)=>{for(let y=-4;y<=4;y++)for(let x=-4;x<=4;x++){const d=Math.hypot(x,y);if(d<4.5&&d>2.2)p(-26+x,105+y,x+y<-1?'y':x+y>3?'n':'G')}
    r(-28,110,5,2,'G');r(-28,110,5,1,'y');r(-27,112,3,17,'G');r(-27,112,1,17,'y');r(-25,112,1,17,'n');r(-28,117,5,1,'G');r(-24,122,4,2,'G');r(-24,125,5,3,'G');r(-24,127,5,1,'n');p(-21,122,'y');p(-20,125,'y');r(-28,129,4,1,'n')});
  // مراية بإطار صدف
  p(26,98,'l');o((p,r)=>{for(let y=-14;y<=14;y++)for(let x=-7;x<=7;x++){const w=y<-6?Math.sqrt(Math.max(0,1-((y+6)/8.5)**2))*7:7;if(Math.abs(x)>w+.3)continue;const e=Math.min(w-Math.abs(x),14-y,y<-6?99:99);const q=(x+y*2+80)%4;
    p(26+x,114+y,e<.8?'D':e<2.8?(q==0?'T':q==2?'r':'w'):e<3.8?'G':(x-y+40)%11<3?'w':x+y>5?'b':'i')}r(24,99,5,2,'y')});
  o((p,r)=>{r(-31,163,63,5,'n');r(-31,163,63,1,'L');r(-31,167,63,1,'D');for(let x=-29;x<=30;x+=4){p(x,165,'w');p(x+1,165,x%8?'r':'t');p(x+2,165,'w')}for(const x of [-25,22]){r(x,168,4,2,'n');r(x+1,170,2,2,'D')}});
  // دلّة
  o((p,r,a)=>a(-31,143,`
......y.........
.....GyG........
.....yGG........
....yyGGn.......
...yyyGGGn......
ww.nnnnnnn.nnn..
yyyyyyGGGnnn.nn.
.GyyywyGGn....n.
...GywyGGn....n.
...yywyGGGn...n.
..yywyyGGGGn.nn.
..ynGnGnGnGnnn..
.yywyyGGGGGGn...
.yywyyGGGGGGn...
.yyyyyGGGGGGn...
.nGnGnGnGnGnn...
.yyyyGGGGGGnn...
..yyyGGGGGnn....
...nnnnnnnn.....
..GGGGGGGGGn....`));
  // صندوق صدف
  o((p,r)=>{for(let y=0;y<4;y++)r(-10+(3-y>1?1:0),150+y,20-(3-y>1?2:0),1,y?'n':'L');r(-10,154,20,9,'n');r(-10,154,20,1,'V');for(let x=-9;x<9;x++){p(x,152,['w','r','w','T'][(x+12)%4]);p(x,156,(x+9)%2?'w':'D');p(x,161,(x+9)%2?'w':'D')}
    for(const c of [-6,5])for(let v=-2;v<=2;v++)for(let u=-3;u<=3;u++){const q=Math.abs(u)+Math.abs(v);if(q<3.2)p(c+u,158.6+v|0,q<1?'r':q<2.1?'w':'G')}r(-1,153,2,4,'y');p(-1,155,'k');p(0,155,'k');r(9,154,1,9,'D')});
  // قزاز دمشقي منفوخ
  o((p,r)=>{[5,4,3,2,2,2,3,2,2,3,5,6,7,7,7,7,6,5,4,5].forEach((w,y)=>{for(let x=-w;x<=w;x++)p(23+x,143+y,y==6||y==19?(x<0?'y':'G'):x<-w+2?'b':x>w-2?'N':'B')});r(18,155,1,4,'i');p(19,154,'i');p(22,145,'i');for(let x=-5;x<=5;x+=2){p(23+x,156+(x+5)/2%2,'y')}for(let x=-4;x<=4;x+=4)p(23+x,159,'w')});
};
// خشب مطعّم صدف وموزاييك شامي: t ع طول الشريط، d من برّا لجوّا (0..8)
const PEARL=['#f4f0e8','#d8dce0','#f4f0e8','#f4b0a0','#b8ecf8','#f4f0e8'],pearl=(x,y)=>PEARL[((x*3+y*5)%6+6)%6];
const mosaic=(t,d)=>{if(d<=0||d>=8)return'#301408';if(d==1||d==7)return'#c89838';const q=((t%12)+12)%12,u=Math.abs(q-6),v=Math.abs(d-4),m=u+v;
  return m==0?'#ffcc33':m==1?'#d8283c':m<=2||(u==2&&v==1)?pearl(t,d):m==3?'#301408':u>=5&&v<=0?'#f4f0e8':u>=4&&v>=1?((t+d)%2?'#0c5c68':'#18a0a0'):u==5?'#301408':'#a05840'};
// نجمة تمانية صدف
const sstar=(p,cx,cy,n)=>{for(let y=-n;y<=n;y++)for(let x=-n;x<=n;x++){const u=Math.abs(x),v=Math.abs(y),k=q=>Math.max(u,v)<q||u+v<q*1.42;if(k(n*.86))p(cx+x,cy+y,k(n*.2)?'#ffcc33':k(n*.4)?'#d8283c':k(n*.66)?pearl(x,y):'#0c5c68')}};
// لوح الحزازير: نفس محلّه وقياسه، إطاره مطعّم ورجليه جوز
const boardPx=(p,r)=>{
  for(let y=114;y<=233;y++)for(const f of [-1,1]){const c=f*Math.round(27+(y-114)*.12);for(let i=-3;i<=3;i++)p(c+i,y,Math.abs(i)==3?'#301408':i==-2?'#a05840':i>0?'#502810':'#88481c');if(y>205&&y<229){const k=(y-206)%8-3.5,a=Math.abs(k);for(let i=-2;i<=2;i++)if(Math.abs(i)+a<3)p(c+i,y,a+Math.abs(i)<1?'#d8283c':pearl(i,y))}}
  for(const f of [-1,1])r(f*41-5,231,11,3,'#301408');r(-37,216,75,3,'#502810');r(-37,216,75,1,'#a05840');for(let x=-34;x<=34;x+=4)p(x,217,'#f4f0e8');
  for(let y=109;y<=200;y++)for(let x=-54;x<=54;x++){const u=54-Math.abs(x),v=Math.min(y-109,200-y),d=Math.min(u,v);if(u+v<2)continue;if(d>8){const n=Math.sin(x*12.9+y*78.2)*43758.5;p(x,y,d==9?'#140c1c':(n-Math.floor(n))>.985?'#18a0a0':'#0c3844')}else p(x,y,mosaic(u<v?y-154:x,d))}
  for(const a of [-50,50])for(const b of [113,196]){r(a-4,b-4,9,9,'#301408');sstar(p,a,b,5)}
  // تاج محفور
  for(let x=-22;x<=22;x++){const u=Math.abs(x),t=Math.round(u<8?9-u*u*.06:u<17?5-(u-8)*.1:4-(u-17)*.8);for(let y=109-t;y<109;y++)p(x,y,y==109-t?'#c89838':(x*3+y*7+90)%13<2?'#502810':'#88481c')}sstar(p,0,106,5);
  // طباشير ومسّاحة ورسمة الحزورة
  r(-24,200,49,4,'#502810');r(-24,200,49,1,'#a05840');for(let x=-22;x<=22;x+=4)p(x,202,'#f4f0e8');r(-14,197,10,3,'#fff6dc');r(-14,199,10,1,'#c0c8d8');r(8,196,11,4,'#88481c');r(8,199,11,1,'#fff6dc');
  for(const x of [-20,-9,2,13])r(x,178,7,2,'#fff6dc');
};
// دولاب الأحكام: ترس موزاييك، وشرائح خشب وصدف، وقاعدة مشربية
const wheelPx=(p,r)=>{const CY=157,W=['#783c30','#f4f0e8','#0c5c68','#c89838','#502810'];
  // القاعدة
  for(let y=205;y<=245;y++){const h=Math.round(9+(y-205)*.16);for(let x=-h;x<=h;x++){const u=h-Math.abs(x);p(x,y,u==0?'#301408':u==1?'#c89838':x<-h*.4?'#a05840':x>h*.45?'#502810':'#88481c')}}
  for(let y=214;y<=242;y++)for(let x=-6;x<=6;x++){const e=Math.min(6-Math.abs(x),y-214,242-y);p(x,y,e==0?'#301408':e==1?'#c89838':(()=>{const u=Math.abs(x),v=Math.abs((y-228+42)%14-7);return u+v<2?'#d8283c':u+v<4?pearl(x,y):u+v==4?'#301408':(x+y)%2?'#0c5c68':'#18a0a0'})())}
  for(let y=244;y<=251;y++){const h=y<246?27:30;for(let x=-h;x<=h;x++){const q=((x%6)+6)%6;p(x,y,y==244||y==246?'#a05840':y==251||Math.abs(x)==h?'#301408':y>247&&y<250?(q<2?pearl(x,y):q<3?'#d8283c':q<5?'#0c5c68':'#301408'):'#88481c')}}
  for(let y=-53;y<=53;y++)for(let x=-53;x<=53;x++){const R=Math.hypot(x,y);if(R>52.6)continue;const a=(Math.atan2(y,x)/(2*Math.PI)+1)%1;
    if(R>43.6){p(x,CY+y,mosaic(Math.floor(a*300),Math.floor(52.6-R)));continue}
    const s=a*10,i=Math.floor(s),f=(s-i-.5)*2*Math.PI/10,al=R*Math.cos(f),ac=Math.abs(R*Math.sin(f)),ed=R*Math.sin(Math.PI/10-Math.abs(f)),c=W[i%5],P=i%5==1;
    let k=P?pearl(x,y):((x*3+y*11+600)%19<2?({'#783c30':'#5c0c24','#0c5c68':'#083844','#c89838':'#a87c54','#502810':'#301408'})[c]:c);
    if(ed<.8)k='#ffcc33';else if(R>41.8)k='#301408';
    else{const m=Math.abs(al-32)+ac*1.15,n=Math.abs(al-18.5)*1.1+ac*1.5;if(m<1.6)k='#ffcc33';else if(m<3.4)k='#d8283c';else if(m<6)k=P?'#0c5c68':pearl(x,y);else if(m<7)k='#301408';else if(n<2.6)k=P?'#d8283c':'#f4f0e8';else if(n<3.6)k='#301408'}
    p(x,CY+y,k)}
  for(let y=-11;y<=11;y++)for(let x=-11;x<=11;x++){const R=Math.hypot(x,y);if(R<=10.8)p(x,CY+y,R>9.6?'#301408':R>8.4?'#ffcc33':'#502810')}sstar(p,0,CY,8);
  // المؤشّر
  for(let y=0;y<11;y++){const h=Math.round((10-y)*.55);for(let x=-h;x<=h;x++)p(x,101+y,Math.abs(x)==h||y==0?'#301408':x<0?'#ffcc33':'#c89838')}p(0,104,'#d8283c');p(0,105,'#d8283c');
};
// تطعيم صدف وموزاييك: شريط نقشته معيّنات. i ع طول الشريط، j ع عرضه (0..4)
const sadaf=(i,j)=>{const d=Math.abs(((i%8)+8)%8-4)+Math.abs(j-2);return d<1?'r':d<2?'w':d<3?'l':d<4?'V':j==0||j==4?'w':'G'};
// ضو وظل ع شي مدوّر: t من -1 (شمال) لـ1 (يمين)
const round_=(t,x,y,C)=>{const k=(t+1)/2*(C.length-1)+((x+y)%2?.28:-.28);return C[Math.max(0,Math.min(C.length-1,Math.round(k)))]};
const BRASS=['G','y','#ffe88c','y','y','G','G','#b06a30','n'],WOOD=['L','n','n','n','D'];
// طاولة الجرس: رخام، خشب جوز مطعّم، وجرس نحاس محفور
const bellPx=(p,r,a,o)=>{
  // جسم الطاولة
  o((p,r)=>{r(-53,196,107,48,'n');
    for(let y=199;y<=241;y++)for(let x=-52;x<=52;x++)if((x*3+y*11+900)%23<2)p(x,y,'D');
    r(-53,196,107,1,'V');r(-53,197,107,1,'D');for(let x=-51;x<=51;x++)for(let j=0;j<5;j++)p(x,199+j,sadaf(x,j));r(-52,198,105,1,'G');r(-52,204,105,1,'G');
    r(-53,239,107,5,'D');r(-53,239,107,1,'L');r(-53,243,107,1,'V');
    // أربع قناطر محفورة
    [-39,-13,13,39].forEach((c,q)=>{const M=q%2?'y':'r',m=q%2?'G':'d';
      for(let y=207;y<=237;y++)for(let x=-11;x<=11;x++){const top=207+Math.round(Math.abs(x)**1.7*.13);if(y<top)continue;const e=Math.min(11-Math.abs(x),y-top,237-y);let C=e==0?'V':e==1?'G':e==2?'D':(x+y)%6==0||(x-y+600)%6==0?'#083844':'T';
        const d=Math.abs(x)*1.25+Math.abs(y-223);if(e>2){if(d<2)C='y';else if(d<4)C='w';else if(d<5)C='V';else if(d<8.4)C=x+y-223<0?M:m;else if(d<9.6)C='w';else if(d<10.6)C='V'}p(c+x,y,C)}
      for(const [x,y] of [[-7,216],[7,216],[-7,231],[7,231]]){p(c+x,y,'y');p(c+x-1,y,'G');p(c+x+1,y,'G')}});
    for(const c of [-52,-26,0,26,52])for(let y=206;y<=238;y++){p(c,y,y%6==0?'y':y%6==3?'w':'D')}});
  // وش رخام
  o((p,r)=>{r(-57,187,115,9,'w');r(-57,187,115,1,'#ffffff');r(-57,192,115,1,'e');r(-56,193,113,2,'e');r(-55,195,111,1,'G');for(let x=-55;x<=55;x+=3)p(x,195,'y');
    for(const [x,y,n,f] of [[-50,188,7,1],[-22,191,6,-1],[4,188,5,1],[31,191,7,-1],[48,188,4,1]])for(let i=0;i<n;i++){p(x+i*2,y+Math.round(i*.5)*f,'l');p(x+i*2+1,y+Math.round(i*.5)*f,'e')}});
  // إطار الجرس: عواميد مخروطة
  for(const c of [-25,24])o((p,r)=>{for(let y=116;y<=186;y++){const k=y-116,b=k%22,w=k>63?4:b<3?3:b<14?2+(b>5&&b<12?1:0):b<17?1:2;for(let x=-w;x<=w;x++)p(c+x,y,b==1||b==15?(x<0?'y':'G'):round_(x/w,x,y,WOOD))}r(c-4,182,9,2,'G');r(c-4,182,5,1,'y')});
  o((p,r)=>{for(let x=-30;x<=29;x++){const u=Math.abs(x+.5),t=110-Math.round(5*Math.max(0,1-(u/17)**2));for(let y=t;y<=116;y++)p(x,y,y==t?'L':y==116?'V':y>111?'D':'n')}for(let x=-28;x<=27;x++){p(x,112,'G');p(x,115,'G');p(x,113,x%4==0?'w':x%4==2?'r':'V');p(x,114,x%4==0?'V':x%4==2?'w':'V')}
    for(let v=-2;v<=2;v++)for(let u=-3;u<=3;u++){const d=Math.abs(u)*.8+Math.abs(v);if(d<2.8)p(u,108+v,d<1?'r':d<2?'y':'G')}});
  for(const c of [-30,29])o((p,r)=>{for(let v=-2;v<=2;v++)for(let u=-2;u<=2;u++)if(u*u+v*v<6)p(c+u,107+v,u+v<-1?'#ffe88c':u+v<2?'y':'G')});
  // الجرس
  o((p,r)=>{r(-4,117,9,3,'D');r(-4,117,9,1,'L');r(-2,120,5,3,'G');r(-2,120,2,3,'y')});
  o((p,r)=>{for(let y=174;y<=177;y++)r(-1,y,3,1,'n');for(let v=-4;v<=4;v++)for(let u=-4;u<=4;u++)if(Math.hypot(u,v)<4.4)p(u,179+v,round_((u*.8+v*.6)/4.4,u,v,BRASS))});
  o((p,r)=>{for(let y=122;y<=173;y++){const w=Math.round(y<134?5+11.5*Math.sqrt(1-((134-y)/12.5)**2):y<158?16.5+(y-134)*.05:17.7+(y-158)**2*.0125);for(let x=-w;x<=w;x++)p(x,y,round_(x/(w+.5),x,y,BRASS))}
    // حزّات ونقش
    const W=y=>Math.round(y<158?16.5+(y-134)*.05:17.7+(y-158)**2*.0125);
    for(const y of [135,142,157,164,171])for(let x=-W(y);x<=W(y);x++){p(x,y,x<8?'#b06a30':'D');if(x>-W(y)&&x<4)p(x,y+1,'#ffe88c')}
    for(let x=-15;x<=15;x++){const k=((x%6)+6)%6;p(x,137+(k<3?k:6-k),x<7?'#88481c':'D');if(k==0)p(x,139,'d')}
    for(const c of [-12,-4,4,12])for(const [u,v] of [[0,-2],[-1,-1],[1,-1],[-2,0],[2,0],[-1,1],[1,1],[0,2],[0,0]])p(c+u,161+v-0,u||v?(c<6?'n':'D'):'r');
    // نجمة تمانية بالنص
    for(let v=-6;v<=6;v++)for(let u=-6;u<=6;u++){const A=Math.abs(u),B=Math.abs(v),s=k=>Math.max(A,B)<k||A+B<k*1.42;if(s(4.4))p(u,150+v,s(1.3)?'r':s(2.2)?'y':s(3.4)?'n':'#ffe88c')}
    // لمعة
    for(let y=128;y<=155;y++)if(y<134||y>143)p(-10+Math.round((y-128)*-.08),y,'w');for(let y=129;y<=133;y++)p(-9,y,'w')});
  // زرّين: أحمر وأزرق، ع علبة خشب
  for(const [c,C] of [[-42,['o','r','r','d','#5c0c24']],[42,['i','b','b','B','N']]])o((p,r)=>{for(let y=171;y<=179;y++){const w=Math.round(8.4*Math.sqrt(1-((179-y)/9.4)**2));for(let x=-w;x<=w;x++)p(c+x,y,round_(x/8.4+(y-175)*.05,x,y,C))}
    p(c-4,173,'w');p(c-3,173,'w');p(c-5,174,'w');r(c-9,180,19,2,'G');r(c-9,180,13,1,'y');r(c-11,182,23,5,'n');r(c-11,182,23,1,'L');r(c-11,186,23,1,'V');for(let x=-9;x<=9;x++)p(c+x,184,x%4==0?'w':x%4==2?'y':'D')});
};
// كرسي الحكواتي: عرش جوز محفور ومطعّم، مخمل، وطربوش ع مخدّة
const thronePx=(p,r,a,o)=>{
  // المنصة والسجادة
  o((p,r)=>{for(let y=233;y<=253;y++){const k=(y-233)/20,w=Math.round(53+9*k);for(let x=-w;x<=w;x++){const e=Math.min(w-Math.abs(x),(y-233),(253-y)),X=x/w*62,q=((X%16)+16+8)%16-8,d=Math.abs(q)+Math.abs(y-243)*1.3;
      p(x,y,e==0?'#5c0c24':e==1?'G':e==2?(Math.round(X+99)%3?'d':'y'):e==3?'G':d<1.6?'y':d<3.4?'w':d<5?'T':d<6.2?'G':d<7.2?'#5c0c24':(Math.round(X)+y*2+400)%9==0?'r':'d')}}
    r(-62,254,125,8,'#5c0c24');r(-62,254,125,1,'V');for(let x=-61;x<=61;x++){p(x,256,x%2?'G':'y');const k=((x%10)+10)%10-5;if(Math.abs(k)<=2)p(x,257+Math.abs(k),'y');if(Math.abs(k)<=1)p(x,258+Math.abs(k),'r');p(x,261,x%3?'G':'V')}});
  // الرجلين
  for(const f of [-1,1])o((p,r)=>{for(let y=226;y<=234;y++){const w=y<229?4:y<232?3:4;for(let x=-w;x<=w;x++)p(f*26+x,y,y>=232?(x<0?'y':'G'):round_(x/w,x,y,WOOD))}});
  // الضهر: قنطرة، إطار مطعّم، ومخمل مكبتن
  const T=x=>114+Math.round((x/30)**2*11);
  o((p,r)=>{for(let x=-30;x<=30;x++)for(let y=T(x);y<=212;y++){const e=Math.min(30-Math.abs(x),y-T(x));let c;
      if(e==0)c=x<0||y<T(x)+1?'L':'V';else if(e==1)c='n';else if(e<=6){const side=30-Math.abs(x)<=y-T(x);c=e==6?'V':sadaf(side?y:x,e-2)=='V'&&0?'D':e==2?'G':sadaf(side?y:x,e-1.5|0)}
      else if(e==7)c='G';else if(e==8)c=(x+y)%2?'y':'G';
      else{const u=((x%10)+10)%10,v=((y%10)+10)%10,A=(x+y+400)%10,B=(x-y+400)%10;c=e==9?'#083844':A==0||B==0?'#083844':(A==1&&B<5||B==1&&A<5)?'t':'T';if(A==0&&B==0)c='y'}
      p(x,y,c)}});
  // نجمة بوجهين
  for(let v=-17;v<=17;v++)for(let u=-17;u<=17;u++){const R=Math.hypot(u,v),A=Math.atan2(u,-v),s=Math.PI/5,k=((A%(2*s))+2*s)%(2*s),t=Math.min(k,2*s-k),L=q=>q*.42*Math.sin(s)/(Math.sin(s-t)*.42*1+Math.sin(t)*1||1e-6);const i=R/(L(16)||1);
    if(i<=1.13)p(u,145+v,i>1?'V':i>.86?'#ffe88c':k<s?'y':'G')}
  for(let v=-2;v<=2;v++)for(let u=-2;u<=2;u++)if(Math.abs(u)+Math.abs(v)<3)p(u,145+v,u||v?'d':'w');
  // تاج محفور
  o((p,r)=>{a_(p,[[0,105,'y'],[0,106,'y']]);for(let x=-13;x<=13;x++){const u=Math.abs(x),h=u<4?8-u:u<9?4-Math.abs(u-6.5)*.8:13-u<3?2:1;for(let y=0;y<h;y++)p(x,115-y+Math.round((x/30)**2*11),y>=h-1?'L':(u+y)%3==0?'G':'n')}
    for(let v=-2;v<=2;v++)for(let u=-2;u<=2;u++)if(Math.abs(u)+Math.abs(v)<3)p(u,112+v,u||v?'y':'r')});
  for(const c of [-29,29])o((p,r)=>{r(c-1,122,3,4,'G');for(let v=-3;v<=3;v++)for(let u=-3;u<=3;u++)if(Math.hypot(u,v)<3.4)p(c+u,119+v,round_((u+v*.6)/3.4,u,v,BRASS))});
  // قاعدة الكرسي
  o((p,r)=>{for(let y=209;y<=227;y++)for(let x=-30;x<=30;x++){if(y>224&&Math.abs(((x+30)%12)-6)>(227-y)*2+1)continue;p(x,y,y==209?'V':(x*3+y*7+500)%19<2?'D':'n')}
    for(let x=-29;x<=29;x++)for(let j=0;j<5;j++)p(x,211+j,sadaf(x,j));r(-30,210,61,1,'G');r(-30,216,61,1,'G');
    for(const c of [-20,0,20])for(let v=-3;v<=3;v++)for(let u=-6;u<=6;u++){const d=Math.abs(u)*.6+Math.abs(v);if(d<3.8)p(c+u,221+v,d<1?'y':d<2?'w':d<3?'r':'V')}for(const c of [-10,10])for(const [u,v] of [[-2,0],[-1,-1],[0,0],[1,1],[2,0]])p(c+u,221+v,'G')});
  // مخدة القعدة
  o((p,r)=>{for(let y=194;y<=208;y++)for(let x=-28;x<=28;x++){const u=Math.abs(x),top=194+(u>25?2:u>21?1:0);if(y<top)continue;p(x,y,y==top?'o':y<200?((x+y*2+300)%11==0?'o':'r'):y==200?'y':y==201?'G':y>206?'#5c0c24':(x+300)%8==0?'#5c0c24':(x+300)%8==1?'r':'d')}
    for(let x=-27;x<=27;x+=2){p(x,209,'y');p(x,210,'G')}});
  // الدراعين: لفّة محفورة من فوق
  for(const f of [-1,1])o((p,r)=>{for(let y=180;y<=212;y++)for(let i=0;i<9;i++){const x=f*(28+i);p(x,y,i==0||i==8?'V':i==1||i==7?'G':y%33==0?'G':sadaf(y,i-2))}
    for(let v=-6;v<=6;v++)for(let u=-6;u<=6;u++){const d=Math.hypot(u,v);if(d<6.5)p(f*32+u,177+v,d>5.4?(u+v<0?'L':'D'):d>4.3?'n':d>3.2?'G':d>2?'n':d>1?'y':'r')}
    r(f*32-5,212,11,2,'D');r(f*32-5,212,11,1,'G')});
  // مخدّة زغيرة والطربوش
  o((p,r)=>{for(let y=190;y<=197;y++){const w=y<192?14:y<196?16:14;for(let x=-w;x<=w;x++)p(x,y,y==190?'#ffe88c':y==193||y==194?(Math.abs(x)%4==0?'r':'n'):x<4?'y':'G')}for(const c of [-17,17]){r(c-1,193,2,2,'r');p(c-1,195,'d');p(c,195,'d');p(c,196,'d')}});
  o((p,r)=>{for(let y=167;y<=191;y++){const w=Math.round(9+(y-167)*.19),b=y>189?1:0;for(let x=-w+b;x<=w-b;x++)p(x,y,round_(x/w,x,y,['r','o','r','r','r','d','d','#5c0c24']))}
    for(let y=166;y<=168;y++){const w=y==167?9:7;for(let x=-w;x<=w;x++)p(x,y,y==166?'r':'d')}for(let x=-12;x<=12;x++)p(x,188,x<5?'d':'#5c0c24')});
  // الشرّابة: خيط من نص الطربوش، وخيطان حرير مبيّنة
  r(-1,164,2,2,'k');for(const [x,y] of [[1,165],[2,165],[3,165],[4,165],[5,166],[6,166],[7,167],[8,168],[9,169],[10,170],[10,171]]){p(x,y,'x');p(x,y+1,'k')}
  r(8,172,5,2,'y');r(11,172,2,2,'G');for(let y=174;y<=185;y++)for(let x=7;x<=13;x++){const w=y<176?2:3;if(Math.abs(x-10)<=w&&(y<184||x%2))p(x,y,x%2?'x':'N')}r(8,177,5,1,'G');
  // حامل نحاس وكتاب مفتوح
  o((p,r)=>{for(let y=196;y<=228;y++){const k=y==203||y==204||y==215||y==216;for(let x=k?-2:-1;x<=(k?2:1);x++)p(47+x,y,x<0?'y':x==0?'G':'n')}for(let i=0;i<=8;i++)for(const f of [-1,1]){p(47+f*i,227+Math.round(i*.75),'y');p(47+f*i,228+Math.round(i*.75),'G')}r(46,228,3,4,'G')});
  o((p,r)=>{for(const f of [-1,1])for(let i=0;i<=12;i++){const t=182+Math.round(4*Math.sin((12-i)/12*1.5)-0)-(i>10?0:0),x=47+f*i;p(x,t+14,'d');p(x,t+15,'d');for(let y=t;y<t+14;y++)p(x,y,i==0?'e':i==1?'e':i==12?'#e8d8a8':y==t?'#ffffff':'w');
      if(i>2&&i<11)for(const [j,g] of [[3,'x'],[5,'x'],[7,'x'],[9,'x'],[11,'x']])if((i*7+j*3)%10>1)p(x,t+j,f==1&&j==3&&i>8?'r':f==1&&j<=5&&i>8?'r':g)}
    for(let y=186;y<=204;y++)p(47,y,y>200?'r':'G');p(47,205,'d')});
};
const a_=(p,l)=>l.forEach(([x,y,c])=>p(x,y,c));
// خيمة المندل: زلمة طيّب ورا طاولته، وقدّامه طاسة نحاس. نفس الوش اللي بـjs/mandal.js
const mandalPx=(p,r)=>{const K='#140c1c',Y='#ffcc33',G='#c89838',I='#fff6dc',R='#d8283c',M='#8c1430',V='#5c0c24',T='#0c5c68',N='#102450';
  // بساط
  for(let y=238;y<=251;y++){const w=58+Math.round((y-238)*.7);for(let x=-w;x<=w;x++){const e=Math.min(w-Math.abs(x),y-238,251-y),k=(x+240)%12;p(x,y,e==0?V:e==1?G:e==2?M:Math.abs(k-6)+Math.abs(y-245)<3?Y:Math.abs(k-6)+Math.abs(y-245)<5?T:M)}}
  for(let y=239;y<=250;y+=2){const w=59+Math.round((y-238)*.7);p(-w,y,I);p(w,y,I);p(-w-1,y,I);p(w+1,y,I)}
  // جوّا الخيمة: ليل ونجوم وهلال
  r(-52,112,105,128,K);r(-51,112,103,127,N);
  for(const [x,y] of [[-8,124],[12,121],[25,131],[-31,143],[31,146],[-28,121],[19,138],[-17,131],[34,122]]){p(x,y,Y);if((x+y)%2){p(x-1,y,G);p(x+1,y,G);p(x,y-1,G);p(x,y+1,G)}}
  for(let v=-6;v<=6;v++)for(let u=-6;u<=6;u++)if(u*u+v*v<=36&&(u-3)**2+(v+1)**2>24)p(-23+u,132+v,u<-4?'#ffe88c':Y);
  // ستاير مربوطة
  for(const f of [-1,1])for(let y=112;y<=238;y++){const w=Math.round(y<172?20-(y-112)*.17:10+Math.min(6,(y-172)*.16));for(let i=0;i<=w;i++){const x=f*(51-i);p(x,y,i==w?K:y>=171&&y<=174?(y==171||y==174?G:Y):i%5==0?V:i%5<3?M:R)}}
  // عواميد
  for(const x of [-57,54]){r(x-1,112,6,135,K);r(x,112,4,134,'#88481c');r(x,112,1,134,'#a05840');r(x+3,112,1,134,'#502810');for(const y of [126,180,226]){r(x,y,4,3,G);r(x,y,4,1,Y)}}
  // سقف الخيمة
  for(let y=95;y<=113;y++){const w=Math.round(30+(y-95)*1.75);for(let x=-w;x<=w;x++){const k=((Math.round(x*62/w)+130)%20);p(x,y,Math.abs(x)==w||y==95?K:k==0||k==10?Y:k<10?(y<99?R:M):(y<99?'#18a0a0':T))}}
  r(-63,113,127,1,K);r(-62,114,125,2,G);r(-62,114,125,1,Y);
  for(let i=0;i<13;i++){const c=-60+i*10;for(let y=0;y<6;y++){const w=y<3?4:y<4?3:y<5?2:1;for(let u=-w;u<=w;u++)p(c+u,116+y,Math.abs(u)==w||y==5?K:i%2?T:M)}p(c,122,Y);p(c,123,G)}
  r(0,87,1,8,G);r(-1,89,3,5,G);r(-2,90,5,3,G);r(-1,90,1,2,'#ffe88c');r(0,87,1,2,Y);
  // هو
  const b=(x,y,w,h,c)=>r(x-52,y+134,w,h,c),S='#e8a878',S2='#c07850',W2='#c0c8d8';
  b(27,42,50,24,K);b(29,40,46,2,K);b(29,44,46,22,T);b(31,42,42,2,T);b(30,44,2,20,'#18a0a0');b(45,41,14,25,I);b(43,42,2,24,Y);b(59,42,2,24,Y);for(const [x,y] of [[33,48],[37,54],[65,48],[69,54]])b(x,y,2,2,Y);
  b(38,18,28,22,K);b(36,24,32,8,K);b(40,19,24,20,S);b(37,25,3,6,S);b(64,25,3,6,S);b(61,19,3,14,S2);
  b(37,33,30,9,K);b(39,42,26,3,K);b(43,45,18,2,K);b(38,33,28,8,I);b(40,41,24,3,I);b(44,44,16,2,I);b(38,33,2,8,W2);b(64,33,2,8,W2);b(41,41,2,3,W2);b(48,37,8,1,M);b(46,36,2,1,M);b(56,36,2,1,M);
  b(43,22,5,1,W2);b(56,22,5,1,W2);b(44,25,3,4,K);b(57,25,3,4,K);b(44,25,1,1,I);b(57,25,1,1,I);b(51,27,3,5,S2);
  b(36,8,32,11,K);b(38,5,28,3,K);b(37,9,30,9,I);b(39,6,26,3,I);for(let i=0;i<5;i++)b(39+i*6,10+i%2*3,4,2,'#e8d8a8');b(46,2,12,5,K);b(47,3,10,4,R);b(50,11,4,4,'#18a0a0');b(51,12,2,2,'#b8ecf8');
  // الطاولة وغطاها
  r(-47,196,95,47,K);r(-46,197,93,3,'#a05840');r(-46,199,93,1,'#502810');
  for(let y=200;y<=241;y++)for(let x=-46;x<=46;x++){const k=(x+46+6)%16-8,d=Math.abs(k)+Math.abs(y-227);p(x,y,y<202||y==213||y==214?Y:y>=239?((x+60)%3?G:K):d<2?I:d<4?R:d<6?Y:d==6?K:(x+y)%9==0&&y>214?'#083844':T)}
  for(const c of [-34,34]){r(c-3,179,6,18,K);r(c-2,180,4,16,I);r(c+1,180,1,16,'#e8d8a8');r(c-1,177,2,3,K);r(c-2,172,4,5,'#f07818');r(c-1,169,2,7,Y);p(c,174,I);r(c-5,195,10,3,G);r(c-5,195,10,1,Y)}
  b(30,60,44,3,K);b(28,62,48,6,K);b(31,68,42,5,K);b(35,73,34,4,K);b(40,77,24,3,K);b(29,63,46,4,G);b(32,67,40,5,G);b(36,72,32,4,'#b06a30');b(41,76,22,3,'#88481c');b(31,61,42,4,'#083844');b(37,62,30,2,'#18a0a0');b(44,61,16,1,'#b8ecf8');b(29,63,2,2,'#ffe88c');b(33,68,8,1,'#ffe88c');for(const x of [36,44,52,60,66])b(x,69,2,2,M);
  b(24,54,12,9,K);b(68,54,12,9,K);b(25,55,8,6,T);b(71,55,8,6,T);b(32,56,5,5,S);b(67,56,5,5,S);
};
const ART={
mandal:`<g transform="translate(-1 0)">${all(mandalPx)}</g>`,
trivia:`<path d="M42 392 4 304M42 392l52-88" stroke="#7884a0" stroke-width="5"/><path d="M-2 298h10v10H-2zM90 298h10v10H90z" fill="#c0c8d8"/><path d="M22 392q0-16 20-16t20 16z" fill="#3c3038"/>
<path d="M-104 612h16l-8 124h-14zM88 612h16l6 124H96z" fill="#502810"/><path d="M-100 676H100v9H-100z" fill="#502810"/><path d="M-134 392q0-6 6-6h256q6 0 6 6v216q0 8-8 8h-252q-8 0-8-8z" fill="#88481c"/><path d="M-134 392q0-6 6-6h256q6 0 6 6v4h-268z" fill="#c89838"/><path d="M-134 600h268v8q0 8-8 8h-252q-8 0-8-8z" fill="#502810"/>
<path d="M-122 404H58V594H-122z" fill="#c89838"/><path d="M-117 409H53V589H-117z" fill="#140c1c"/><path d="M-108 430q0-12 12-13 64-8 128 0 12 1 12 13 6 69 0 138 0 12-12 13-64 8-128 0-12-1-12-13-6-69 0-138z" fill="#58b8f8"/>
<path d="M-110 520H46q0 26-2 48 0 12-12 13-64 8-128 0-12-1-12-13-2-22-2-48z" fill="#c8a070"/><path d="M-110 514H46v7h-156z" fill="#502810"/>
<path d="M-98 583q0-46 20-52h36q20 6 20 52-38 4-76 0z" fill="#8c1430"/><path d="M-68 531h16l-8 30z" fill="#fff6dc"/><path d="M-62 540h5l3 22-6 8-5-8z" fill="#140c1c"/><path d="M-81 480h42v32q0 18-21 20-21-2-21-20z" fill="#c8a070"/><path d="M-76 488h12v4h-12zM-56 488h12v4h-12z" fill="#140c1c"/><path d="M-73 495h6v6h-6zM-53 495h6v6h-6z" fill="#140c1c"/><path d="M-63 498h6v9h-6z" fill="#a87c54"/><path d="M-78 508h36v6h-9v3h-18v-3h-9z" fill="#140c1c"/><path d="M-65 519h10v4h-10z" fill="#8c1430"/><path d="M-77 446h34l6 35h-46z" fill="#d8283c"/><path d="M-53 446h10l6 35h-10z" fill="#8c1430"/><path d="M-60 442h20q5 2 5 24h-6l-2-19h-17z" fill="#140c1c"/>
<path d="M-24 432h58v62H-8l-14 14 2-14h-4z" fill="#fff6dc"/><text x="5" y="482" font-family="A8" font-size="58" text-anchor="middle" fill="#d8283c">؟</text><path d="M-101 428h16v5h-11v12h-5z" fill="#fff6dc"/>
<path d="M66 404h58V594H66z" fill="#502810"/>${[436,488].map((y,i)=>`<circle cx="95" cy="${y}" r="21" fill="#c89838"/><circle cx="95" cy="${y}" r="16" fill="#fff6dc"/><circle cx="95" cy="${y}" r="9" fill="#c0c8d8"/><path d="${i?`M93 ${y-2}h14v5H93z`:`M93 ${y-15}h5v15h-5z`}" fill="#140c1c"/>`).join('')}${[0,1,2,3,4,5].map(i=>`<path d="M74 ${520+i*9}h42v4H74z" fill="#c89838"/>`).join('')}<path d="M74 577h12v9H74z" fill="#d8283c"/><path d="M92 577h24v9H92z" fill="#c0c8d8"/>`,
stage:`<g transform="translate(-1 0)">${all(thronePx)}</g>`,
kitchen:`<path d="M-190 560h380v170h-380z" fill="#d8283c"/><path d="${[...Array(9)].map((_,i)=>`M${-190+i*42.2} 730v-60l21-30 21 30v60z`).join('')}" fill="#8c1430"/><g transform="translate(-1 0)">${all(buffetPx,...[4,20,36,52].map(x=>teaCup(x,110)),counterPx)}</g>`,
tawla:tawlaArt(),
cards:`${chair(-150,650,1,'#0c6b70')}${chair(150,650,-1,'#0c6b70')}<g transform="translate(-1 0)">${cardTablePx()}${sheetPx()}${[0,1,2,3].map(i=>cardPx(-35+i*17,[180,177,177,180][i],i)).join('')}${teaPx()}</g>`,
map:`<rect x="-184" y="316" width="368" height="336" rx="6" fill="#5b2f1a"/><rect x="-170" y="330" width="340" height="308" fill="#bfe6e4"/><g transform="translate(-160 345) scale(.32)">${GEO.g.map((g,i)=>`<path d="${g.d}" fill="${['#e8a93a','#d95d39','#f0cf7a','#7fb069'][i%4]}" stroke="#fff" stroke-width="5"/>`).join('')}</g><g transform="translate(110 610)"><path d="M0 0q-22-30-22-48a22 22 0 0 1 44 0Q22-30 0 0z" fill="#c22a35"/><circle cy="-48" r="8" fill="#fff"/></g>`,
board:`<g transform="translate(-1 0)">${all(boardPx)}</g>`,
salfe:`<path d="M-186 660V356Q-186 262 0 226 186 262 186 356V660z" fill="#fff6dc"/><clipPath id="ab"><path d="M-186 660V356Q-186 262 0 226 186 262 186 356V660z"/></clipPath><g clip-path="url(#ab)">${[...Array(11)].map((_,i)=>{const a=(184+i*16.5)*Math.PI/180,b=a+.14;return i%2?'':`<path d="M${(120*Math.cos(a)).toFixed(0)} ${(362+90*Math.sin(a)).toFixed(0)}L${(240*Math.cos(a)).toFixed(0)} ${(362+120*Math.sin(a)).toFixed(0)}L${(240*Math.cos(b)).toFixed(0)} ${(362+120*Math.sin(b)).toFixed(0)}L${(120*Math.cos(b)).toFixed(0)} ${(362+90*Math.sin(b)).toFixed(0)}z" fill="#3c3038"/>`}).join('')}</g>${[0,1,2,3,4].map(i=>`<path d="M-186 ${390+i*54}h36v27h-36zM150 ${390+i*54}h36v27h-36z" fill="#3c3038"/>`).join('')}
<path d="M-150 660V360Q-150 288 0 256 150 288 150 360V660z" fill="#102450"/>${[[-96,342],[-38,300],[24,322],[-66,386],[104,384],[2,372]].map(([x,y])=>`<path d="M${x} ${y}h4v4h-4z" fill="#fff6dc"/>`).join('')}<circle cx="66" cy="336" r="20" fill="#f0d890"/><circle cx="75" cy="329" r="17" fill="#102450"/>
<path d="M-150 430H150V660H-150z" fill="#e0c08c"/>${[0,1,2,3].map(i=>`<path d="M-150 ${448+i*36}H150v18H-150z" fill="${i%2?'#a05840':'#3c3038'}"/>`).join('')}<path d="M-150 422H150v10H-150z" fill="#fff6dc"/>${[-100,0,100].map(x=>`<path d="M${x-36} 660V528q0-26 36-44 36 18 36 44V660z" fill="#fff6dc"/><path d="M${x-27} 660V532q0-20 27-34 27 14 27 34V660z" fill="${x?'#083844':'#f07818'}"/>${x?'':'<path d="M-18 660V540q0-14 18-24 18 10 18 24V660z" fill="#ffcc33"/>'}`).join('')}
<path d="M-126 660v-110h9v110zM117 660v-110h9v110z" fill="#88481c"/>${[-122,122].map(x=>`<circle cx="${x+(x<0?6:-6)}" cy="520" r="36" fill="#1c6c38"/><circle cx="${x+(x<0?-2:-14)}" cy="506" r="25" fill="#38b048"/>${[[-12,-4],[10,-14],[14,12],[-4,16]].map(([a,b])=>`<circle cx="${x+(x<0?6:-6)+a}" cy="${518+b}" r="6" fill="#ffcc33"/>`).join('')}`).join('')}
<path d="M-166 692-98 664H98L166 692 98 722H-98z" fill="#fff6dc"/><path d="M-142 692-88 672H88L142 692 88 712H-88z" fill="#58b8f8"/><path d="M-142 692-88 672H88L142 692 124 698 84 682H-84L-124 698z" fill="#2858a8"/><path d="M-60 700h34v4h-34zM30 696h40v4H30z" fill="#b8ecf8"/>
<path d="M-166 692l68 30v62l-58-30z" fill="#e8d8a8"/><path d="M166 692l-68 30v62l58-30z" fill="#c8a070"/><path d="M-98 722H98v62H-98z" fill="#fff6dc"/><path d="M-98 722H98v7H-98zM-98 776H98v8H-98z" fill="#d08c78"/>${[-64,0,64].map((x,i)=>`<path d="M${x-28} 734h56v38h-56z" fill="#3c3038"/><path d="M${x-24} 738h48v30h-48z" fill="${i%2?'#d08c78':'#e8d8a8'}"/><path d="M${x} 739l18 14-18 14-18-14z" fill="${i%2?'#fff6dc':'#d08c78'}"/><path d="M${x} 746l9 7-9 7-9-7z" fill="#3c3038"/>`).join('')}<path d="M-152 712l40 18v36l-40-20zM152 712l-40 18v36l40-20z" fill="#3c3038"/><path d="M-147 720l30 13v25l-30-15zM147 720l-30 13v25l30-15z" fill="#d08c78"/>
<path d="M-8 694h16l-4-92h-8z" fill="#e8d8a8"/><path d="M-14 690h28v8h-28z" fill="#fff6dc"/><path d="M-9 640H9v8H-9z" fill="#d08c78"/><path d="M-44 586h88q-6 20-34 22h-20q-28-2-34-22z" fill="#fff6dc"/><path d="M-38 586h76v6h-76z" fill="#58b8f8"/><g class="w" fill="none" stroke="#c9f3ff" stroke-width="5" stroke-linecap="round"><path d="M0 580q-10-60-60-10v90"/><path d="M0 580q10-60 60-10v90"/><path d="M0 580v-60"/></g>`,
wheel:`<g transform="translate(-1 0)">${all(wheelPx)}</g>`,
bell:`<g transform="translate(-1 0)">${all(bellPx)}</g>`,
bench:`<path d="M-180 340h130v12h-130z" fill="#502810"/><g transform="translate(-115 340)"><path d="M-46-56h92V0h-92z" fill="#88481c"/><path d="M-38-48h44v40h-44z" fill="#f0d890"/><path d="M-30-40h28v5h-28zM-30-30h28v5h-28zM-30-20h28v5h-28z" fill="#502810"/><circle cx="26" cy="-36" r="9" fill="#ffcc33"/><circle cx="26" cy="-14" r="7" fill="#fff6dc"/><path d="M30-56 60-100" stroke="#c0c8d8" stroke-width="6"/></g><g transform="translate(-1 0)">${all(sofaPx,oldPx(-29,0),oldPx(29,1),teaCup(0,199))}</g>`,
arcade:`<path d="M-124 740V572l10-34V292q0-18 18-18H96q18 0 18 18v246l10 34v168z" fill="#ffcc33"/><path d="M-116 734V574l10-34V294q0-12 12-12H94q12 0 12 12v246l10 34v160z" fill="#0c5c68"/>
<path d="M-96 292H96v58H-96z" fill="#140c1c"/><path d="M-90 298H90v46H-90z" fill="#d8283c"/><path d="M-90 298H90v6H-90z" fill="#ff8868"/><text x="0" y="337" font-family="A8" font-size="44" text-anchor="middle" fill="#fff6dc">أتاري</text>
<path d="M-96 358H96l8 156h-208z" fill="#083844"/><path d="M-80 370H80v130H-80z" fill="#140c1c"/><path d="M-72 378H72v114H-72z" fill="#102450"/><path d="M-72 386h22v8h-22zM-44 386h10v8h-10z" fill="#fff6dc"/><path d="M46 386h8v8h-8zM58 386h8v8h-8z" fill="#d8283c"/>
<path d="M-54 464h48v-32h36v-16h12v28H6v32h-60z" fill="#38b048"/><path d="M28 412h16v14H28z" fill="#90e070"/><path d="M36 415h5v5h-5z" fill="#140c1c"/><path d="M50 446h13v13H50z" fill="#d8283c"/><path d="M55 440h5v6h-5z" fill="#38b048"/>${[-60,-36,-12,12,36,60].map(x=>`<path d="M${x-2} 480h4v4h-4z" fill="#58b8f8"/>`).join('')}<path d="M-72 378h14l-14 30z" fill="#2858a8"/>
<path d="M-106 512H106l14 52h-240z" fill="#3c3038"/><path d="M-106 512H106l2 8h-216z" fill="#7884a0"/><path d="M-120 564h240v12h-240z" fill="#140c1c"/>${[[-78,'#d8283c'],[24,'#58b8f8']].map(([x,c])=>`<path d="M${x-13} 542h26v8h-26z" fill="#140c1c"/><path d="M${x-3} 516h7v30h-7z" fill="#c0c8d8"/><circle cx="${x}" cy="508" r="12" fill="${c}"/><path d="M${x-7} 501h5v5h-5z" fill="#fff6dc"/>${[30,50].map((d,i)=>`<path d="M${x+d-7} ${534+i*4}h15v11h-15z" fill="#140c1c"/><path d="M${x+d-5} ${532+i*4}h11v9h-11z" fill="${i?'#38b048':'#ffcc33'}"/>`).join('')}`).join('')}
<path d="M-104 590H104v22L-104 662z" fill="#f07818"/><path d="M-104 606H104v0L-104 648z" fill="#ffcc33"/><path d="M-44 616H44v88h-88z" fill="#140c1c"/><path d="M-38 622H38v76h-76z" fill="#3c3038"/>${[-20,20].map(x=>`<path d="M${x-11} 630h22v28h-22z" fill="#d8283c"/><path d="M${x-2} 635h4v18h-4z" fill="#ffcc33"/>`).join('')}<path d="M-24 672h48v16h-48z" fill="#140c1c"/><path d="M-116 718h232v16h-232z" fill="#140c1c"/><g transform="translate(168 640)"><path d="M-30 0h56v14h-56z" fill="#d8283c"/><path d="M-24 14h10v80h-10zM12 14h10v80H12z" fill="#7884a0"/></g>`
};
// شغلات بين الزوايا. x=0 نص الفراغ
const arch=(w,h,f)=>`<path d="M${-w} 0V${-h}Q${-w} ${-h-w*1.05} 0 ${-h-w*1.35} ${w} ${-h-w*1.05} ${w} ${-h}V0z" fill="${f}"/>`;
const tin=(x,c='#d8283c')=>`<g transform="translate(${x} 740)"><path d="M-3-60-22-104M0-60 2-124M4-60 24-100" stroke="#1c6c38" stroke-width="5"/>${[[-27,-74,15],[-9,-84,16],[13,-72,16],[29,-78,13],[-20,-98,12],[4,-104,14],[24,-96,12]].map(([a,b,q],i)=>`<circle cx="${a}" cy="${b}" r="${q}" fill="${i%2?'#38b048':'#1c6c38'}"/><path d="M${a-5} ${b-2}h10v3h-10z" fill="${i%2?'#1c6c38':'#38b048'}"/>`).join('')}${[[-27,-108],[4,-128],[29,-106]].map(([a,b])=>`<path d="M${a-11} ${b-4}h22v9h-22zM${a-5} ${b-10}h11v21h-11z" fill="${c}"/><path d="M${a-7} ${b-7}h5v5h-5z" fill="#fff6dc"/><path d="M${a-1} ${b-1}h4v4h-4z" fill="#ffcc33"/>`).join('')}
<path d="M-29-62h58V0h-58z" fill="#c0c8d8"/><path d="M16-62h13V0H16z" fill="#7884a0"/><path d="M-31-64h62v7h-62zM-31-6h62v6h-62z" fill="#7884a0"/><path d="M-29-50h58v38h-58z" fill="#ffcc33"/><path d="M-29-50h58v7h-58zM-29-19h58v7h-58z" fill="#1c6c38"/><path d="M-10-31q0-9 10-9t10 9-10 9-10-9z" fill="#d8283c"/><path d="M-3-34h6v6h-6z" fill="#fff6dc"/></g>`;
const stool=x=>`<g transform="translate(${x} 740)"><path d="M-32-64h64v14h-64z" fill="#f0d890"/><path d="M-32-56h64v6h-64z" fill="#c89838"/><path d="M-28-50h9V0h-9zM19-50h9V0h-9zM-22-28h44v8h-44z" fill="#88481c"/></g>`;
// ساعة الحيط بكسل بكسل: كل خانة 3 وحدات، العمود 0 بالنص والسطر 0 راس التاج
const clockPx=()=>pxl((p,r)=>{
const W='#88481c',D='#502810',V='#301408',L='#a05840',G='#c89838',Y='#ffcc33',I='#fff6dc',K='#140c1c',R='#d8283c',T='#18a0a0';
// التاج: حفر ونجمة ورمانة نحاس
for(let y=0;y<12;y++){const h=Math.round(1+y*1.17);r(-h,y,2*h+1,1,D);p(-h,y,L);p(1-h,y,L);p(h,y,W);if(y>4){p(3-h,y,V);p(h-3,y,V)}}
r(-1,-3,3,2,G);p(0,-4,Y);p(-1,-3,Y);r(0,-1,1,1,G);
[[0,5],[-2,7],[2,7],[0,9],[-1,6],[1,6],[-1,8],[1,8],[-1,7],[1,7],[0,6],[0,8]].forEach(([x,y])=>p(x,y,G));p(0,7,R);p(-1,6,Y);
r(-15,12,31,1,L);r(-15,13,31,1,D);
// الصندوق وعروق الخشب
r(-14,14,29,47,W);r(-14,14,1,47,L);r(14,14,1,47,D);for(const [x,y,h] of [[-12,42,5],[-13,52,6],[12,45,7],[13,17,4],[12,54,4],[-12,17,3]])r(x,y,1,h,D);
// الوش: طوق نحاس، علامات الساعات، وعقارب
for(let y=-13;y<=13;y++)for(let x=-13;x<=13;x++){const d=Math.hypot(x,y);if(d<=13.2)p(x,28+y,d>12.4?D:d>10.7?(x+y<-7?Y:x+y>9?L:G):d>9.9?K:I)}
for(let i=0;i<12;i++){const a=i*Math.PI/6,x=Math.round(8.4*Math.sin(a)),y=28-Math.round(8.4*Math.cos(a));p(x,y,i%3?L:K);if(i%3==0)p(Math.round(7.4*Math.sin(a)),28-Math.round(7.4*Math.cos(a)),K)}
[[-1,-1],[-2,-1],[-3,-2],[-4,-2],[1,-1],[1,-2],[2,-3],[3,-4],[3,-5],[4,-6]].forEach(([x,y])=>p(x,28+y,K));p(0,28,R);
for(const x of [-12,12])for(const y of [16,40]){p(x,y,Y);p(x-Math.sign(x),y,G);p(x,y+(y<28?1:-1),G)}
// شريط صدف
r(-13,42,27,1,D);for(let x=-13;x<=13;x++){const k=((x+13)%6+6)%6;p(x,43,k==3?R:k==0?T:I)}r(-13,44,27,1,D);
// شبّاك الرقّاص
r(-11,46,23,15,G);r(-10,47,21,14,K);for(const x of [-1,1]){p(10*x,47,G);p(9*x,47,G);p(10*x,48,G)}r(-11,46,1,15,Y);
r(0,47,1,6,G);for(let y=-4;y<=4;y++)for(let x=-4;x<=4;x++){const d=Math.hypot(x,y);if(d<4.3)p(x,56+y,d>3.3?G:Y)}p(0,56,R);p(-2,54,I);
for(const x of [-7,7]){for(let y=48;y<53;y+=2)p(x,y,G);r(x-1,x<0?53:51,3,5,G);r(x-1,x<0?53:51,1,5,Y)}
for(let i=0;i<4;i++)p(9-i,57+i,'#3c3038');
// القاعدة
r(-15,61,31,1,L);r(-15,62,31,1,G);r(-14,63,29,1,D);r(-12,64,25,1,W);
});
const PROP={
win:`<g transform="translate(-1 0)">${all(mashPx)}</g><g transform="translate(0 520)"><path d="M-70-136H70v26H-70z" fill="#fff6dc"/>${[-3,-2,-1,0,1,2,3].map(i=>i%2?'':`<path d="M${i*20-8}-110h16l${2+i*1.6}-26h-20z" fill="#3c3038"/>`).join('')}<path d="M-70-110H70V0H-70z" fill="#e8d8a8"/><path d="M-42-110h84V-4h-84z" fill="#502810"/><path d="M-36-104h72V-6h-72z" fill="#c89838"/><path d="M-36-104h72v46h-72z" fill="#ffcc33"/>${[-24,-8,8,24].map(x=>`<path d="M${x-2}-104h5V-6h-5z" fill="#140c1c"/>`).join('')}${[-84,-60,-36].map(y=>`<path d="M-36 ${y}h72v5h-72z" fill="#140c1c"/>${[-24,-8,8,24].map(x=>`<path d="M${x-4} ${y-2}h9v9h-9z" fill="#140c1c"/>`).join('')}`).join('')}
${[-1,1].map(f=>`<g transform="scale(${f} 1)"><path d="M42-112h27V0H42z" fill="#88481c"/><path d="M47-106h17v44H47zM47-54h17v46H47z" fill="#502810"/><path d="M55-100l6 16-6 16-5-16zM55-48l6 17-6 17-5-17z" fill="#c89838"/></g>`).join('')}<path d="M-78-6H78V10H-78z" fill="#fff6dc"/><path d="M-78 5H78v5H-78z" fill="#c8a070"/></g>${tin(-44)}${stool(48)}`,
oud:`<g transform="translate(0 520)">${arch(62,142,'#c89838')}${arch(50,138,'#083844')}<path d="M-50-8H50V0H-50z" fill="#88481c"/><path d="M-5-160H7L32-178l-5-9L4-172z" fill="#301408"/>${[[10,-178,6,-187],[18,-184,14,-193],[17,-164,22,-156],[25,-170,30,-162]].map(([a,b,c,d])=>`<path d="M${a} ${b}L${c} ${d}" stroke="#ffcc33" stroke-width="4"/>`).join('')}<path d="M-6-162H7V-94H-6z" fill="#502810"/><path d="M0-8C-46-8-46-62-8-110H8C46-62 46-8 0-8z" fill="#88481c"/><path d="M0-13C-38-13-39-60-6-105H6C39-60 38-13 0-13z" fill="#f0d890"/><path d="M6-105C39-60 38-13 0-13 26-24 24-66 3-105z" fill="#c89838"/><circle cy="-66" r="13" fill="#88481c"/><circle cy="-66" r="9" fill="#140c1c"/><circle cx="-16" cy="-45" r="5" fill="#140c1c"/><circle cx="16" cy="-45" r="5" fill="#140c1c"/><path d="M-9-48H9l3 12-12 7-12-7z" fill="#88481c"/><path d="M-14-26h28v6h-28z" fill="#502810"/><path d="M-3-160h2V-24h-2zM3-160h2V-24H3z" fill="#fff6dc"/></g><g transform="translate(-30 740)"><path d="M-28 0q-14-60 14-78v-24h28v24q28 18 14 78z" fill="#c89838"/><path d="M4-98h10v20q28 18 14 78H10q12-50-6-98z" fill="#88481c"/><path d="M-16-108h32v10h-32z" fill="#ffcc33"/></g>${tin(44,'#ff8868')}`,
// قانون: شبه منحرف، رقمة جلد ع اليسار، والمفاتيح ع الضلع المايل
qanun:`<g transform="translate(-2 0)">${all(antiquePx,qanunPx)}</g>`,
tree:`<g transform="translate(0 740)"><path d="M-44-80h88l-12 80h-64z" fill="#0c5c68"/><path d="M14-80h30l-12 80H12z" fill="#083844"/><path d="M-48-88h96v16h-96z" fill="#18a0a0"/><path d="M-34-50l12-14 12 14-12 14zM-6-50l12-14 12 14-12 14z" fill="#fff6dc"/><path d="M-9-230H9v144H-9z" fill="#88481c"/><circle cx="-34" cy="-250" r="44" fill="#1c6c38"/><circle cx="36" cy="-246" r="42" fill="#1c6c38"/><circle cy="-296" r="48" fill="#38b048"/><circle cx="-16" cy="-244" r="34" fill="#38b048"/>${[[-52,-240],[-20,-280],[22,-306],[44,-256],[4,-236],[-34,-310],[30,-222]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="11" fill="#f07818"/><path d="M${x-5} ${y-7}h5v5h-5z" fill="#ffcc33"/>`).join('')}</g>`,
clock:`<g transform="translate(-2 276)">${clockPx()}</g>${stool(-40)}${tin(44)}`,
plates:`${platePx(-10,107,0)}${platePx(12,120,1)}${platePx(-9,137,2)}${basketPx()}`,
niche:`${all(rugPx)}${tin(-38,'#ffcc33')}${stool(40)}`};


// قعدة السهرة: باب بقوس أبلق ودرفتين مفتوحين، وبيبيّن منه نص القاعة. اللي جوّا (الصورة والناس) بيرسمه js/cafe.js
const MX=W-660,majTop=x=>Math.round(134-34*Math.sqrt(Math.max(0,1-(x/66.5)**2)));
const majPx=(p,r,a,o)=>{const star=(x,y,R,f)=>{for(let v=-R*2;v<=R*2;v++)for(let u=-R;u<=R;u++){const A=Math.abs(u),B=Math.abs(v)*.8;if(Math.max(A,B)<R*.72||A+B<R)p(x+u,y+v,f(A+B))}};
  // الدرفتين: من المفصّلة لبرّا، والطرف البعيد عن الحيط أكبر لأنه أقرب إلك
  for(const s of[-1,1])o(p=>{for(let i=0;i<27;i++){const t=i/26,top=Math.round(133-37*Math.sqrt(1-(1-t)**2)),bot=Math.round(213+8*t);for(let y=top;y<=bot;y++){const v=(y-133)/(bot-133),e=Math.min(i,26-i),V=v<0?-1:v*2%1,k=(i-13)/13;
      p(s*(77+i),y,e<1||y==top||y>bot-1?'#502810':e<3||y==top+1||y==top+2?(s<0?'#88481c':'#783c30'):v<0?(Math.abs(i-15)+Math.abs(y-120)<4?'#c89838':'#783c30'):v<.05||v>.95||Math.abs(v-.5)<.045?((i+y)%5==0?'#ffcc33':'#3c3038'):V<.16||V>.84||e<5?'#502810':(q=>q<.18?'#ffcc33':q<.42?'#c89838':q<.6?'#502810':'#88481c')(Math.abs(k)+Math.abs(V-.5)*2))}}});
  // القوس الأبلق
  o(p=>{for(let x=-76;x<=76;x++)for(let y=90;y<=213;y++){const A=Math.abs(x),out=y<134&&(x/76.5)**2+((134-y)/45)**2>1;if(out||(A<=66&&y>=majTop(x)))continue;
      const n=y>=134?Math.floor((y-134)/10):Math.floor((Math.atan2(134-y,x)*(1/Math.PI))*13),key=y<134&&n==6;p(x,y,A<=67&&y>=134||y<134&&(x/67.6)**2+((134-y)/35.4)**2<1?'#c89838':key?'#c89838':(y<134?n%2:(n+1)%2)?'#3c3038':'#fff6dc')}});
  // العتبة
  o(p=>{for(let y=214;y<=218;y++)for(let x=-82;x<=82;x++)p(x,y,y<215?'#fff6dc':y>217?'#a87c54':Math.abs(x)%28==14?'#c8a070':'#e8d8a8')});};
// بسينات الحارة: قاعدة ونايمة، بألوان مختلفة. m لون، d غامق، b بطن، e عيون
const sitCat=(m,d,b,e,k)=>`<path d="M52 78q24 2 20-22-2-10-10-8" fill="none" stroke="${m}" stroke-width="9"/><path d="M66 46h-7v7h7z" fill="${d}"/><path d="M14 84Q8 50 26 42h16q20 10 16 42z" fill="${m}"/><path d="M46 52l12 6v5l-14-5zM48 66l11 3v5l-13-3z" fill="${d}"/><path d="M26 44h16l2 26q-9 8-18 0z" fill="${b}"/><path d="M18 76h14v9H18zM36 76h14v9H36z" fill="${b}"/><path d="M8 6l16 9h18L58 6l2 26q-2 17-26 17T8 32z" fill="${m}"/><path d="M12 12l8 6-7 6zM54 12l-8 6 7 6z" fill="#ff8868"/><path d="M28 14h4v9h-4zM36 14h4v9h-4z" fill="${d}"/><path d="M${k?13.5:15} 24H27V36H${k?13.5:15}zM${k?40.5:42} 24H54V36H${k?40.5:42}z" fill="${e}"/><path d="${k?'M18 24h4.5v12H18zM45 24h4.5v12H45z':'M18 24h6v12h-6zM45 24h6v12h-6z'}" fill="#140c1c"/><path d="M25 36h18v9q-9 5-18 0z" fill="${b}"/><path d="M31 35h6v5h-6z" fill="#d8283c"/><path d="M33 41h3v4h-3z" fill="#140c1c"/>`;
const napCat=(m,d,b)=>`<path d="M14 50Q6 14 50 10q44 2 42 28 0 12-10 14z" fill="${m}"/><path d="M52 11h7l3 17h-7zM68 14h7l2 16h-7zM82 21h6l1 14h-6z" fill="${d}"/><path d="M92 38q2 18-22 17H38" fill="none" stroke="${m}" stroke-width="9"/><path d="M36 51h10v9H36z" fill="${d}"/><path d="M6 18l12 8h12l12-8 1 20q-3 16-19 16T5 38z" fill="${m}"/><path d="M10 24l6 5-6 4zM38 24l-6 5 6 4z" fill="#ff8868"/><path d="M11 37h9v3h-9zM28 37h9v3h-9z" fill="#140c1c"/><path d="M17 42h14v8q-7 4-14 0z" fill="${b}"/><path d="M21 41h6v4h-6z" fill="#d8283c"/>`;
// أم فستق: واقفة، ونفس وجه البقية
const standCat=(m,d,b,e,k)=>`<path d="M86 56q14-8 9-24-5-10-1-20" fill="none" stroke="${m}" stroke-width="9"/><path d="M89 8h10v8H89z" fill="${b}"/><path d="M28 84V44h56q12 2 12 18v22H83V72H42v12z" fill="${m}"/><path d="M28 78h14v7H28zM83 78h13v7H83z" fill="${b}"/><path d="M50 72h10v13H50zM72 72h8v13h-8z" fill="${d}"/><path d="M58 44h7l2 15h-7zM71 44h7l2 14h-7zM84 46l7 3v10h-6z" fill="${d}"/>`+`<path d="M8 6l16 9h18L58 6l2 26q-2 17-26 17T8 32z" fill="${m}"/><path d="M12 12l8 6-7 6zM54 12l-8 6 7 6z" fill="#ff8868"/><path d="M28 14h4v9h-4zM36 14h4v9h-4z" fill="${d}"/><path d="M${k?13.5:15} 24H27V36H${k?13.5:15}zM${k?40.5:42} 24H54V36H${k?40.5:42}z" fill="${e}"/><path d="${k?'M18 24h4.5v12H18zM45 24h4.5v12H45z':'M18 24h6v12h-6zM45 24h6v12h-6z'}" fill="#140c1c"/><path d="M25 36h18v9q-9 5-18 0z" fill="${b}"/><path d="M31 35h6v5h-6z" fill="#d8283c"/><path d="M33 41h3v4h-3z" fill="#140c1c"/>`;
