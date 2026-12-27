// بيبني art/cafe.png و js/geo.js. التشغيل: node tools/build.js <playwright-core> <firefox> <geojson>
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..');
const {firefox}=require(process.argv[2]);
const N={DI:'دمشق',HL:'حلب',RD:'ريف دمشق',HI:'حمص',HM:'حماة',LA:'اللاذقية',ID:'إدلب',HA:'الحسكة',DY:'دير الزور',TA:'طرطوس',RA:'الرقة',DR:'درعا',SU:'السويداء',QU:'القنيطرة'};
// ---- خريطة مربعات: كل خلية للمحافظة اللي فيها مركزها، فما في فراغات بين المحافظات
function geo(file,C=5){
  const g=JSON.parse(fs.readFileSync(file)).features.map(f=>({id:f.properties.shapeISO.slice(4),p:f.geometry.type=='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates}));
  let a=[1e9,1e9,-1e9,-1e9];for(const f of g)for(const p of f.p)for(const [x,y] of p[0])a=[Math.min(a[0],x),Math.min(a[1],y),Math.max(a[2],x),Math.max(a[3],y)];
  const cos=Math.cos(34.8*Math.PI/180),K=960/((a[2]-a[0])*cos),X=l=>20+(l-a[0])*cos*K,Y=l=>20+(a[3]-l)*K,h=Math.ceil(40+(a[3]-a[1])*K);
  const cw=Math.ceil(1000/C),ch=Math.ceil(h/C),grid=Array.from({length:ch},()=>Array(cw).fill(''));
  const inside=(r,x,y)=>{let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [xi,yi]=r[i],[xj,yj]=r[j];if((yi>y)!=(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c}return c};
  for(const f of g)for(const p of f.p){const r=p[0].map(([x,y])=>[X(x),Y(y)]);for(let y=0;y<ch;y++)for(let x=0;x<cw;x++)if(!grid[y][x]&&inside(r,(x+.5)*C,(y+.5)*C))grid[y][x]=f.id}
  // أرواد صغيرة كتير، منحط لها خلية
  const ax=Math.floor(X(35.858)/C),ay=Math.floor(Y(34.856)/C);grid[ay][ax]=grid[ay][ax]||'TA';
  // الجيران
  const adj={};const link=(a,b)=>{if(a&&b&&a!=b){const k=[a,b].sort().join();adj[k]=(adj[k]||0)+1}};
  grid.forEach((r,y)=>r.forEach((v,x)=>{link(v,r[x+1]);link(v,grid[y+1]?.[x])}));
  // زوم ع الشام بخلايا أنعم
  const D=g.find(f=>f.id=='DI').p[0][0].map(([x,y])=>[X(x),Y(y)]),bx=[Math.min(...D.map(p=>p[0])),Math.min(...D.map(p=>p[1])),Math.max(...D.map(p=>p[0])),Math.max(...D.map(p=>p[1]))];
  const zc=.85,z0=[bx[0]-9,bx[1]-9],zw=Math.ceil((bx[2]-bx[0]+18)/zc),zh=Math.ceil((bx[3]-bx[1]+18)/zc);let zd='',zr='';
  const RR=g.find(f=>f.id=='RD').p[0][0].map(([x,y])=>[X(x),Y(y)]);
  for(let y=0;y<zh;y++)for(let x=0;x<zw;x++){const px=z0[0]+(x+.5)*zc,py=z0[1]+(y+.5)*zc,d=inside(D,px,py);const q=`M${x} ${y}h1v1h-1z`;if(d)zd+=q;else if(inside(RR,px,py))zr+=q}
  const zoom={w:zw,h:zh,di:zd,rd:zr};
  // ريف الشام بلا جورة: الشام بتنرسم فوقه
  const out=g.map(({id})=>{const E=new Map(),add=(a,b)=>{const k=a.join();E.has(k)?E.get(k).push(b):E.set(k,[b])};let b=[1e9,1e9,-1e9,-1e9],sx=0,sy=0,n=0;
    const is=(x,y)=>{const v=grid[y]?.[x];return v==id||(id=='RD'&&v=='DI')};
    for(let y=0;y<ch;y++)for(let x=0;x<cw;x++)if(is(x,y)){n++;sx+=x+.5;sy+=y+.5;b=[Math.min(b[0],x),Math.min(b[1],y),Math.max(b[2],x+1),Math.max(b[3],y+1)];
      if(!is(x,y-1))add([x,y],[x+1,y]);if(!is(x+1,y))add([x+1,y],[x+1,y+1]);if(!is(x,y+1))add([x+1,y+1],[x,y+1]);if(!is(x-1,y))add([x,y+1],[x,y])}
    let d='';while(E.size){const s=E.keys().next().value;let c=s.split(',').map(Number),pts=[c];for(;;){const k=c.join(),l=E.get(k);if(!l)break;const nx=l.pop();if(!l.length)E.delete(k);c=nx;if(c.join()==s)break;pts.push(c)}
      pts=pts.filter((p,i)=>{const q=pts[(i+pts.length-1)%pts.length],r=pts[(i+1)%pts.length];return !((q[0]==p[0]&&p[0]==r[0])||(q[1]==p[1]&&p[1]==r[1]))});d+='M'+pts.map(p=>p[0]*C+' '+p[1]*C).join('L')+'Z'}
    return{id,n:N[id],d,b:b.map(v=>v*C),c:[Math.round(sx/n*C),Math.round(sy/n*C)]}});
  fs.writeFileSync(R+'/js/geo.js',`// حدود المحافظات مربّعات: geoBoundaries (gbOpen SYR ADM1). ملف مولّد من tools/build.js\nconst GEO={w:1000,h:${h},zoom:${JSON.stringify(zoom)},adj:${JSON.stringify(Object.keys(adj).filter(k=>adj[k]>2))},cell:${C},lon0:${a[0]},lat1:${a[3]},cos:${cos},k:${K},g:[\n${out.sort((a,b)=>(a.id=='DI')-(b.id=='DI')).map(o=>JSON.stringify(o)).join(',\n')}\n]};\n`);
}
(async()=>{
geo(process.argv[4]);
const b=await firefox.launch({executablePath:process.argv[3]}),p=await b.newPage();
await p.goto('about:blank');
for(const f of ['js/geo.js','tools/scene.js','tools/themes.js','js/sprites.js'])await p.addScriptTag({content:fs.readFileSync(path.join(R,f),'utf8')});
const res=await p.evaluate(async FONT=>{
const Q=3,w=W/Q,h=H/Q,hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
const COL=['#140c1c','#fff6dc','#d8283c','#8c1430','#5c0c24','#ffcc33','#f07818','#18a0a0','#0c5c68','#083844','#38b048','#1c6c38','#88481c','#502810','#301408','#c0c8d8','#7884a0','#58b8f8','#b8ecf8','#c89838','#e8d8a8','#102450','#c8a070','#e0c08c','#a87c54','#3c3038','#281c28','#a05840','#783c30','#2858a8','#f0d890','#ff8868','#b06a30','#e8a878','#c07850','#90e070','#ffe88c','#d08c78','#dccfae','#bfae8a',...XCOL].map(hex);
// أفتح وأغمق لكل لون: ظل وضو تلقائي
const LT={2:31,3:2,4:3,5:36,6:5,7:17,8:7,10:35,11:10,12:32,13:12,14:13,16:15,19:5,20:1,29:17,33:20,34:33,25:16,27:34},DK={1:20,2:3,3:4,5:19,6:27,7:8,8:9,10:11,12:13,13:14,15:16,17:29,18:17,19:12,20:22,30:19,31:2,32:12,33:34,34:27,16:25};
const XI=new Map(COL.map((c,i)=>[c[0]<<16|c[1]<<8|c[2],i]).filter(([,i])=>i>40));XI.set(0xffe88c,36);
const memo=new Map(),near=(r,g,b)=>{const K=r<<16|g<<8|b;let k=memo.get(K);if(k!==undefined)return k;let m=1e9;if(K==0xe8a878)return 33;if(K==0xc07850)return 34;if(K==0xff00ff)return 40;const xk=XI.get(K);if(xk)return xk;COL.forEach((c,i)=>{if(i>31&&i!=37)return;const d=(c[0]-r)**2*.9+(c[1]-g)**2*1.2+(c[2]-b)**2*.8;if(d<m){m=d;k=i}});memo.set(K,k);return k};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const o=c.getContext('2d');return{w,h,c,put(x,y,k){if(x<0||y<0||x>=w||y>=h||k<0)return;o.fillStyle=`rgb(${COL[k]})`;o.fillRect(x,y,1,1)},url:()=>c.toDataURL('image/png')}};
const B=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]],rnd=n=>{const v=Math.sin(n*127.1)*43758.5;return v-Math.floor(v)},rn2=(x,y)=>rnd(x*12.9+y*78.2);
const out=mk(w,h),put=out.put;
// نجمة تمانية: مربع + معيّن
const star=(u,v,k)=>Math.max(u,v)<k||(u+v)<k*1.42;
const lampX=ORDER.map((_,i)=>(X(i)+S/2)/Q);lampX.push((MX+262)/Q);lampX.push((X(ORDER.length-1)-S/2)/Q);
// نفس نقوش النسخة القديمة (وحدتها 5)، بس ببكسل أصغر: .6 = 3/5
const base=(x,y)=>{let c;const b=B[y%4][x%4];
  if(y<5)c=14;else if(y<7)c=19;
  else if(y<23){const XX=(x%27-13)*.6,Y=(y-14)*.6,d=Math.abs(XX)+Math.abs(Y);c=y==22?0:y==7||y==21?19:d<1.5?5:d<3.4?7:d<4.9?1:Math.abs(XX)>5.6&&Math.abs(Y)<1.6?5:3}
  else if(y<175){const row=Math.floor((y-23)/15),t=(y-23)%15,kind=[0,1,0,2][row%4],bw=kind==1?43:33,off=(row%2)*(bw>>1)+Math.floor(rnd(row)*10),bx=Math.floor((x+off)/bw),jx=(x+off)%bw;
    let L=0;for(const l of lampX){const d=1-Math.hypot((x-l)/103,(y-57)/87);if(d>L)L=d}
    const dark=(33-y)/23+(y>153?(y-153)/33:0),tone=(rnd(bx*7+row*31)-.5)*5+L*17-dark*8,S3=kind==0?[24,22,23]:kind==1?[26,25,25]:[28,27,27];
    c=tone>b*.8+3?S3[2]:tone>-b*.5-1.5?S3[1]:S3[0];
    if(t==14||jx==0)c=kind==1?0:kind==0?24:28;else if(t==0&&kind!=1)c=S3[2]}
  else if(y<178)c=y==177?0:1;
  else if(y<210){const u=Math.abs(x%31-15)*.6,v=Math.abs(y-193.5)*.6,m=u+v;c=m<2?5:m<4.4?2:(u<.9||v<.9)&&m<8.6?10:Math.abs(u-v)<.95&&m<11.2?7:u>8.6||v>8.9?29:Math.abs(m-13)<.75?29:1}
  else if(y<213)c=y==212?0:1;
  // أرض دار شامية: حجر كلسي، ومزّي زهري، وبازلت أسود، بنجوم تمانية
  else{const X=x%44,Y=(y-213)%29,k=Math.floor(x/44)+Math.floor((y-213)/29),u=Math.abs(X-21.5)/22,v=Math.abs(Y-14)/14.5,m=Math.max(u,v),n=rn2(x,y);
    if(m>.93)c=25;else if(m>.84)c=38;else if(m>.78)c=37;
    else if(k%2)c=star(u,v,.14)?37:star(u,v,.3)?1:star(u,v,.42)?25:38;
    else c=u+v<.16?25:u+v<.6?37:u+v<.7?25:38;
    if(c==38&&n>.93)c=39;if(y<221&&(x+y)%2)c=c==25?0:c==37?28:39}
  return c};
{const q=calmer(COL)({top:base,wall:base,dado:base,floor:base});for(let y=0;y<h;y++)for(let x=0;x<w;x++)put(x,y,(y<5?base:y<23?q.top:y<175?q.wall:y<213?q.dado:q.floor)(x,y))}
// ياسمين مدلّى من السقف
for(let x=6;x<w-6;x+=5){const n=rnd(x*3.7),len=n>.45?Math.floor((n-.4)*57*(.5+.5*Math.sin(x/28)))+5:0;for(let y=0;y<len;y++){const xx=x+Math.round(Math.sin(y/4+x)*1.5);put(xx,23+y,11);if(y%4==1){put(xx,23+y,10);put(xx+1,23+y,10);put(xx-1,22+y,11)}if(y%4==3)put(xx-1,23+y,11);if(y%3==0&&rnd(x*13+y)>.66)for(const [i,j] of [[1,0],[2,-1],[3,0],[2,1],[2,0]])put(xx+i,23+y+j,1)}}
async function rast(svg,vx,vy,vw,vh,w,h){const K=5,im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w*K}" height="${h*K}" viewBox="${vx} ${vy} ${vw} ${vh}">${svg.includes('A8')?`<style>@font-face{font-family:A8;src:url(${FONT})}</style>`:''}${svg}</svg>`);await im.decode();
  const c=document.createElement('canvas');c.width=w*K;c.height=h*K;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);const d=x.getImageData(0,0,w*K,h*K).data,g=new Int8Array(w*h).fill(-1),v=new Uint8Array(COL.length);
  for(let y=0;y<h;y++)for(let X=0;X<w;X++){v.fill(0);let n=0;for(let j=0;j<K;j++)for(let i=0;i<K;i++){const k=((y*K+j)*w*K+X*K+i)*4;if(d[k+3]>200){n++;v[near(d[k],d[k+1],d[k+2])]++}}if(n>12){let m=0;for(let q=1;q<v.length;q++)if(v[q]>v[m])m=q;g[y*w+X]=m}}
  return g}
const blit=(T,g,w,h,ox=0,oy=0,line=true)=>{for(let y=0;y<h;y++)for(let x=0;x<w;x++){const k=y*w+x;if(g[k]>=0)T.put(ox+x,oy+y,g[k]);else if(line&&((x&&g[k-1]>=0)||(x<w-1&&g[k+1]>=0)||(y&&g[k-w]>=0)||(y<h-1&&g[k+w]>=0)))T.put(ox+x,oy+y,0)}};
// باب شامي: قوس أبلق، خشب مسمّر، حشوات نجوم، خوخة، ومطارق نحاس
const st8=(x,y,r,f)=>`<path d="M${x-r} ${y-r}h${2*r}v${2*r}h${-2*r}z" fill="${f}"/><path d="M${x} ${y-r*1.42}L${x+r*1.42} ${y} ${x} ${y+r*1.42} ${x-r*1.42} ${y}z" fill="${f}"/>`;
const door=`<g transform="translate(${W-170} 0)"><path d="M-136 640V332Q-136 214 0 186 136 214 136 332V640z" fill="#fff6dc"/>${[0,1,2,3,4].map(i=>`<path d="M-136 ${350+i*58}h32v29h-32zM104 ${350+i*58}h32v29h-32z" fill="#3c3038"/>`).join('')}${[0,1,2,3,4,5,6,7,8].map(i=>{if(i%2)return'';const a=(188+i*19)*Math.PI/180,b=a+.2,q=(R,t)=>`${(R*Math.cos(t)).toFixed(0)} ${(334+R*1.02*Math.sin(t)).toFixed(0)}`;return `<path d="M${q(104,a)}L${q(134,a)}L${q(134,b)}L${q(104,b)}z" fill="#3c3038"/>`}).join('')}
<path d="M-104 640V336Q-104 240 0 214 104 240 104 336V640z" fill="#c89838"/><path d="M-97 640V338Q-97 248 0 222 97 248 97 338V640z" fill="#88481c"/><path d="M0 222Q97 248 97 338V640H0z" fill="#783c30"/>
<path d="M-97 330H97v10H-97z" fill="#502810"/>${st8(0,290,24,'#502810')}${st8(0,290,19,'#c89838')}${st8(0,290,12,'#0c5c68')}${st8(0,290,6,'#ffcc33')}${[-52,52].map(x=>st8(x,306,9,'#502810')+st8(x,306,5,'#c89838')).join('')}
${[-50,50].map(x=>`<path d="M${x-38} 350h76v84h-76z" fill="#502810"/><path d="M${x-33} 355h66v74h-66z" fill="#88481c"/>${st8(x,392,21,'#502810')}${st8(x,392,16,'#c89838')}${st8(x,392,10,'#88481c')}${st8(x,392,5,'#ffcc33')}${[[-26,-30],[26,-30],[-26,30],[26,30]].map(([a,b])=>`<path d="M${x+a} ${392+b-7}l7 7-7 7-7-7z" fill="#c89838"/>`).join('')}`).join('')}
${[442,628].map(y=>`<path d="M-97 ${y}H97v10H-97z" fill="#3c3038"/>${[...Array(12)].map((_,i)=>`<path d="M${-91+i*16} ${y+2}h6v6h-6z" fill="#ffcc33"/>`).join('')}`).join('')}
<path d="M12 462h76v156H12z" fill="#502810"/><path d="M17 467h66v146H17z" fill="#88481c"/>${[0,1,2].map(i=>`<path d="M${50} ${472+i*48}l27 22-27 22-27-22z" fill="#502810"/><path d="M50 ${479+i*48}l18 15-18 15-18-15z" fill="#c89838"/><path d="M50 ${487+i*48}l8 7-8 7-8-7z" fill="#502810"/>`).join('')}
<path d="M-90 628V508q0-28 39-42 39 14 39 42V628z" fill="#502810"/><path d="M-84 628V510q0-22 33-35 33 13 33 35V628z" fill="#a05840"/>${[-68,-51,-34].map(x=>`<path d="M${x} 484h3v144h-3z" fill="#502810"/>`).join('')}${[522,560,598].map(y=>`<path d="M-84 ${y}h66v7h-66z" fill="#3c3038"/>${[-78,-62,-46,-30].map(x=>`<path d="M${x} ${y+1}h5v5h-5z" fill="#ffcc33"/>`).join('')}`).join('')}
<path d="M-3 340h6v300h-6z" fill="#140c1c"/>${[-14,14].map(x=>`<path d="M${x-6} 452h12v9h-12z" fill="#ffcc33"/><path d="M${x-9} 460h18v24h-18zm5 4v14h8v-14z" fill="#ffcc33" fill-rule="evenodd"/>`).join('')}</g>`;
// الأغراض بطبقة لحالها: مرة للشام، ومرة مكان المنظر فيها زهري (رقم 40) لباقي البلاد
const objs=async(T,win,arch)=>{const ob=async(svg,cx)=>{const x0=Math.floor((cx-330)/Q),n=220,K=x0+svg;if(!RC.has(K))RC.set(K,await rast(svg,x0*Q,0,n*Q,H,n,h));blit(T,RC.get(K),n,h,x0,0)},obj=ob;
await obj(door,W-170);
await obj(`<g transform="translate(${MX} 0)">${all(majPx)}</g>`,MX);
for(let i=0;i<GAP.length-1;i++)await obj(`<g transform="translate(${X(i)-S/2} 0)">${GAP[i]=='win'?win:PROP[GAP[i]]}</g>`,X(i)-S/2);
for(let i=0;i<ORDER.length;i++)await obj(`<g transform="translate(${X(i)} 0)">${(ORDER[i]=='salfe'?arch:ART[ORDER[i]]).replace(/<ellipse[^>]*fill="#0003"\/>/g,'').replace(/<g class="w"[\s\S]*?<\/g>/,'')}</g>`,X(i));
// الآرمات فوق كل زاوية، والاسم بينكتب بـjs/cafe.js
for(let i=0;i<ORDER.length;i++)await obj(`<g transform="translate(${X(i)-X(i)%3} 0)">${all(signPx(67,33,82,1))}</g>`,X(i));
await obj(`<g transform="translate(${MX-MX%3} 0)">${all(signPx(67,33,82,1))}</g>`,MX);
await obj(`<g transform="translate(${W-171} 0)">${all(signPx(53,20,59,0))}</g>`,W-170);
};
const RC=new Map();
// الفوانيس: قبل الأغراض. اللي جنب الباب مزاح شوي ليبيّن كله بين الآرمتين
const lamps=async(T,id)=>{const g=await rast(all(FANUS[id]),-60,0,120,240,40,80);lampX.forEach((l,i)=>blit(T,g,40,80,Math.round(l)-20,0))};
await lamps(out,'sham');
await objs(out,PROP.win,ART.salfe);
const lay=()=>{const g=new Int16Array(w*h).fill(-1);return{g,w,h,put(x,y,k){x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<w&&y<h&&k>=0)g[y*w+x]=k}}};
const a0=ART.salfe.indexOf('<path d="M-150 660V360'),a1=ART.salfe.indexOf('<path d="M-166 692-98 664'),OB=lay(),pane=pxl(p=>{for(let y=85;y<=126;y++)for(let x=-12;x<=12;x++)if(y>=97||Math.hypot(x,y-97)<=12.4)p(x,y,'#ff00ff')});
await objs(OB,PROP.win+`<g transform="translate(-1 0)">${pane}</g>`,ART.salfe.slice(0,a0)+'<path d="M-150 660V360Q-150 288 0 256 150 288 150 360V660z" fill="#ff00ff"/>'+ART.salfe.slice(a1));
const TW={},OPEN=(()=>{const X0=Math.round(X(ORDER.indexOf('salfe'))/Q)-50,o=[];for(let y=0;y<134;y++){let r='';for(let x=0;x<100;x++)r+=OB.g[(y+85)*w+x+X0]==40?'1':'0';o.push(BigInt('0b'+r).toString(36))}return o})(),sx=Math.round(X(ORDER.indexOf('salfe'))/Q),dx=Math.round((W-170)/Q),jx=MX/Q,wins=GAP.map((k,i)=>k=='win'?Math.round((X(i)-S/2)/Q):-1e4);
const thumb=c=>{const t=document.createElement('canvas');t.width=150;t.height=112;t.getContext('2d').drawImage(c,sx-75,84,150,112,0,0,150,112);return t.toDataURL('image/png')};
TW.sham={th:thumb(out.c)};
const px_=Math.round((X(GAP.indexOf('plates'))-S/2)/Q);
const quiet=calmer(COL);for(const [id,t0] of Object.entries(TOWNS)){const t=quiet(t0),G=lay(),v=t.view(),pn=t.pane();
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){let L=0;if(y>22&&y<175)for(const l of lampX){const d=1-Math.hypot((x-l)/103,(y-57)/87);if(d>L)L=d}
    G.g[y*w+x]=y<23?t.top(x,y):y<175?t.wall(x,y,L*17-((33-y)/23+(y>153?(y-153)/33:0))*8):y<213?t.dado(x,y):t.floor(x,y)}
  t.hang(G.put,w);await lamps(G,id);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){let k=OB.g[y*w+x];if(k<0||t.skip?.(x-px_,y))continue;
    if(k==40){const wi=wins.find(q=>Math.abs(q-x)<16);k=wi!=null&&Math.abs(x-sx)>60?pn.at(x-wi+12,y-84):v.at(x-sx+50,y-85)}
    else if(t.arch&&(k==1||k==25)&&y>(Math.abs(x-sx)<70?87:70)&&y<220&&(Math.abs(x-sx)<64&&(Math.abs(x-sx)>=50||y<122)||Math.abs(x-dx)<47&&(Math.abs(x-dx)>35||y<108)||Math.abs(x-jx)<77&&y<214||y<148&&wins.some(q=>Math.abs(q-x)<25)))k=t.arch[k];
    else if(t.door&&(Math.abs(x-dx)<34&&y>70&&y<214||Math.abs(x-jx)>76&&Math.abs(x-jx)<105&&y>90&&y<224)&&t.door[k]!=null)k=t.door[k];
    G.g[y*w+x]=k}
  t.extra?.(G.put,px_);
  const c=document.createElement('canvas');c.width=w;c.height=h;const o=c.getContext('2d'),I=o.createImageData(w,h);for(let i=0;i<w*h;i++){const q=COL[G.g[i]]||[255,0,255];I.data.set([q[0],q[1],q[2],255],i*4)}o.putImageData(I,0,0);TW[id]={art:c.toDataURL('image/png'),th:thumb(c)}}
const IMG={};IMG.open=OPEN.join(' ');
// أبو صطيف والبسّة: نفس السبرايت القديم، مضاعف البكسل
const spr=(n,parts,cw,ch)=>{const c=document.createElement('canvas');c.width=cw;c.height=ch;const o=c.getContext('2d');for(const [t,oy] of parts)up(t).split('\n').map((r,y)=>{const q=t.trim().split('\n')[y>>1];return n=='w0'&&y>15&&y<24?[...r].map((k,x)=>x>9&&x<26?q[x>>1]:k).join(''):r}).forEach((r,y)=>[...r].forEach((k,x)=>{if(k!='.'){o.fillStyle=PAL[k];o.fillRect(x,y+oy,1,1)}}));if(n=='w0'){o.clearRect(36,0,20,18);o.clearRect(36,18,7,3);SPR.tray.trim().split('\n').forEach((r,y)=>[...r].forEach((k,x)=>{if(k!='.'){o.fillStyle=PAL[k];o.fillRect(36+x,y,1,1)}}))}IMG[n]=c.toDataURL('image/png')};
spr('w0',[[SPR.waiter[0],0]],56,70);spr('w1',[[SPR.waiter[1],54]],56,70);spr('w2',[[SPR.waiter[2],54]],56,70);
const vec=async(n,svg,vw,vh)=>{const pw=Math.round(vw/3),ph=Math.round(vh/3),c=mk(pw,ph);blit(c,await rast(svg,-3,-3,vw,vh,pw,ph),pw,ph);IMG[n]=c.url()};
await vec('cat',standCat('#f07818','#a05840','#fff6dc','#38b048'),105,90);await vec('k0',sitCat('#7884a0','#3c3038','#fff6dc','#ffcc33'),84,93);await vec('k1',napCat('#3c3038','#140c1c','#fff6dc'),105,66);await vec('k2',sitCat('#fff6dc','#c89838','#fff6dc','#58b8f8'),84,93);
await vec('k3',napCat('#f0d890','#a05840','#fff6dc'),105,66);await vec('k4',napCat('#a05840','#502810','#e0c08c'),105,66);await vec('k5',sitCat('#3c3038','#140c1c','#fff6dc','#38b048'),84,93);await vec('k6','<g transform="scale(.66667)">'+sitCat('#f07818','#a05840','#fff6dc','#38b048',1)+'</g>',63,69);
// حجار الطاولة وأور
const disc=(n,N,f)=>{const c=mk(N,N),m=(N-1)/2;for(let y=0;y<N;y++)for(let x=0;x<N;x++){const r=Math.hypot(x-m,y-m);if(r<=N/2-.2)c.put(x,y,f(x-m,y-m,r))}IMG[n]=c.url()};
[[1,20,22,19,1],[13,14,0,12,32]].forEach(([m,d,e,g,l],i)=>disc('ck'+i,24,(x,y,r)=>r>10.9?0:r>9.4?(x+y<-4?l:x+y>4?e:d):r>7.6?m:r>6.6?(x+y<0?e:l):star(Math.abs(x),Math.abs(y),1.6)?g:star(Math.abs(x),Math.abs(y),3)?d:m));
[[1,20,22,29],[21,0,0,1]].forEach(([m,d,e,g],i)=>disc('ur'+i,26,(x,y,r)=>r>11.9?0:r>10.6?(x+y<-3?(i?29:1):e):[[0,0],[-5,-5],[5,-5],[-5,5],[5,5]].some(([a,b])=>Math.hypot(x-a,y-b)<2)?g:r>9.4?d:m));
// لوح الطاولة 400×304
const tb=mk(400,304);const mos=(a,b,n)=>{const u=Math.abs(a%10-4.5),v=Math.abs(b-3.5);return u+v<1.6?1:u+v<3.4?[2,7,5][Math.floor(n/10)%3]:u+v<4.4?19:14};
const wood=(x,y,m)=>{const n=rn2(Math.floor((x+y*5)/14),y);return y%3==1&&n>.5?DK[m]:n>.94?LT[m]??m:m};
for(let y=0;y<304;y++)for(let x=0;x<400;x++){let c=wood(x,y,12);const e=Math.min(x,y,399-x,303-y);
  const fx=x>=18&&x<180?x-18:x>=202&&x<364?x-202:-1,iny=y>=15&&y<289;
  if(e<1)c=0;else if(e<2)c=32;else if(e==2||e==11)c=19;else if(e>2&&e<11&&(y<11||y>292))c=mos(x,y<11?y-3:300-y,x);else if(e>2&&e<11)c=mos(y,x<11?x-3:396-x,y);
  if(x>=364&&e>=11){c=x==364||x==387?0:x>366&&(Math.abs(y-151.5)>7&&y>14&&y<289)?wood(x,y,14):12;if(x<366)c=13}
  if(fx>=0&&iny){const top=y<152,t=top?y-15:288-y,col=Math.floor(fx/27),hw=13*(1-t/110),d=Math.abs(fx%27-13),dk=(col+(top?0:1))%2;
    c=rn2(Math.floor((x+y*3)/18),y)>.72?22:rn2(x,y)>.97?1:23;
    if(t<110&&d<=hw){const m=dk?13:3;c=d>hw-1.3?19:d>hw-2.4?0:wood(x,y,m);if(t<92&&d<1.2+Math.abs((t%16)-8)*-.18+1.2&&t%16>3&&t%16<13)c=dk?5:1}
    const tip=Math.hypot(fx%27-13,t-112);if(tip<3.4)c=tip<1.6?1:tip<2.6?2:0;
    const u=Math.abs(fx-80.5),v=Math.abs(y-151.5);if(star(u,v,15))c=star(u,v,3)?5:star(u,v,5)?2:star(u,v,7)?1:star(u,v,10)?7:star(u,v,11)?0:star(u,v,13.6)?(Math.floor(Math.atan2(y-151.5,fx-80.5)*8/Math.PI+8)%2?1:2):0}
  if((iny&&(x==17||x==180||x==201||x==364))||((x>=17&&x<=180||x>=201&&x<=364)&&(y==14||y==289)))c=0;
  if(x>180&&x<201&&iny){const u=x-181;c=u<1||u>18?13:u==5||u==14?19:u>5&&u<14?mos(y,u-6,y):wood(x,y,12);if(Math.abs(y-70)<9||Math.abs(y-234)<9)c=u<2||u>17?0:(y%6==0)?12:u<4?36:5}
  tb.put(x,y,c)}
// لوح أور 340×140
const ub=mk(340,140),LAY=['REDE..RZ','ZDERDEDZ'];LAY.push(LAY[0]);
for(let y=0;y<140;y++)for(let x=0;x<340;x++){const cx=Math.floor((x-10)/40),cy=Math.floor((y-10)/40),X=(x-10)%40,Y=(y-10)%40,k=x>=10&&y>=10&&cx<8&&cy<3?LAY[cy][cx]:'';
  const hole=(px,py)=>px>=176&&px<244&&(py<44||py>=96);if(hole(x,y))continue;
  let c=wood(x,y,12);if(x<1||y<1||x>338||y>138||hole(x-1,y)||hole(x+1,y)||hole(x,y-1)||hole(x,y+1))c=0;else if(x<2||y<2)c=32;else if(x>337||y>137)c=13;else if((x+y)%8<2&&(x<8||y<8||x>331||y>131)&&x>2&&y>2&&x<337&&y<137)c=5;
  if(k&&k!='.'){const u=X-19.5,v=Y-19.5,a=Math.abs(u),b=Math.abs(v),m=Math.max(a,b),r=Math.hypot(u,v);
    if(m>19)c=0;else if(m>16.5)c=(Math.floor((a>b?Y:X)/4))%2?21:29;else if(m>15.5)c=0;else c=rn2(x,y)>.93?20:1;
    if(m<=15.5){if(k=='R'){const th=((Math.atan2(v,u)/Math.PI*4+8)%1),i=Math.floor(Math.atan2(v,u)/Math.PI*4+8);c=r<2.5?1:r<4.5?5:r<5.5?0:r<15&&Math.abs(th-.5)<.42-(r>11?(r-11)*.09:0)?(Math.abs(th-.5)>.32-(r>11?(r-11)*.09:0)?0:i%2?2:29):20}
      else if(k=='E'){const p=Math.hypot(a-7.7,(b-7.7)*1.35);c=p<1.8?0:p<3.6?29:p<5.6?1:p<6.8?0:20;if(a<.8||b<.8)c=2}
      else if(k=='D'){const q=Math.min(r,Math.hypot(a-9,b-9));c=q<1.4?1:q<3.4?2:q<4.4?0:q<5.2?5:c}
      else{const q=(Math.floor((X)/4)+Math.floor(Y/4))%2;c=m>12?20:star(a,b,3)?2:star(a,b,4)?0:q?29:1}}}
  ub.put(x,y,c)}
return{TW,cafe:out.url(),tawla:tb.url(),ur:ub.url(),IMG}},'data:font/woff;base64,'+fs.readFileSync(R+'/vendor/fonts/ahwa-pixel-800.woff').toString('base64'));
for(const n of ['cafe','tawla','ur'])fs.writeFileSync(`${R}/art/${n}.png`,Buffer.from(res[n].split(',')[1],'base64'));
for(const [id,t] of Object.entries(res.TW)){const f=(n,u)=>fs.writeFileSync(`${R}/art/${n}.png`,Buffer.from(u.split(',')[1],'base64'));f('t-'+id,t.th);if(t.art)f('cafe-'+id,t.art)}
fs.writeFileSync(R+'/js/art.js','// سبرايتات مولّدة من tools/build.js\nconst IMG='+JSON.stringify(res.IMG,null,1)+';\n');
await b.close();
})().catch(e=>{console.error(e);process.exit(1)});
