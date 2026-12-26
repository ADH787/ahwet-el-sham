// بيولّد js/districts.js من حدود المناطق: geoBoundaries gbOpen SYR ADM2 (CC BY 3.0 IGO، المصدر OCHA)
// node tools/districts.mjs مسار/geoBoundaries-SYR-ADM2_simplified.geojson
import fs from 'node:fs';
const root=new URL('../',import.meta.url),js=f=>fs.readFileSync(new URL('js/'+f,root),'utf8');
const GEO=new Function(js('geo.js')+';return GEO')();
const F=JSON.parse(fs.readFileSync(process.argv[2],'utf8')).features;
const R=[ // big: كبيرة كتير، منخليها تطلع برّا الإطار
['coast',['الساحل','الساحل'],1,{Lattakia:'اللاذقية',Jablah:'جبلة','Al-Haffa':'الحفة','Al-Qardaha':'القرداحة',Tartous:'طرطوس',Banyas:'بانياس',Safita:'صافيتا',Dreikish:'الدريكيش','Sheikh Badr':'الشيخ بدر'}],
['mid',['إدلب وحماة','إدلب وحماة'],0,{Idleb:'إدلب',"Al Ma'ra":'معرة النعمان',Harim:'حارم','Jisr-Ash-Shugur':'جسر الشغور',Ariha:'أريحا',Hama:'حماة','As-Suqaylabiyah':'السقيلبية','As-Salamiyeh':'السلمية',Masyaf:'مصياف',Muhradah:'محردة'}],
['halab',['حلب وريفها','حلب وريفها'],0,{'Jebel Saman':'جبل سمعان','Al Bab':'الباب',Afrin:'عفرين',"A'zaz":'أعزاز',Menbij:'منبج','Ain Al Arab':'عين العرب','As-Safira':'السفيرة',Jarablus:'جرابلس'}],
['homs',['حمص والبادية','حمص والبادية'],0,{Homs:'حمص','Al-Qusayr':'القصير','Tall Kalakh':'تلكلخ','Ar-Rastan':'الرستن',Tadmor:'تدمر','Al Makhrim':'المخرم'},['Tadmor']],
['sham',['الشام وريفها','دمشق وريفها'],0,{Damascus:'دمشق','Rural Damascus':'مركز ريف دمشق',Duma:'دوما','Al Qutayfah':'القطيفة','At Tall':'التل',Yabroud:'يبرود','An Nabk':'النبك','Az-Zabdani':'الزبداني',Qatana:'قطنا',Darayya:'داريا'},['Duma']],
['south',['حوران والجولان والسويدا','حوران والجولان والسويداء'],0,{"Dar'a":'درعا','As-Sanamayn':'الصنمين',"Izra'":'إزرع','As-Sweida':'السويداء',Salkhad:'صلخد',Shahba:'شهبا',Quneitra:'القنيطرة','Al Fiq':'فيق'}],
['east',['الجزيرة والفرات','الجزيرة والفرات'],0,{'Al-Hasakeh':'الحسكة',Quamishli:'القامشلي','Al-Malikeyyeh':'المالكية','Ras Al Ain':'رأس العين','Deir-ez-Zor':'دير الزور','Abu Kamal':'البوكمال','Al Mayadin':'الميادين','Ar-Raqqa':'الرقة','Tell Abiad':'تل أبيض','Ath-Thawrah':'الثورة'}]];
const X=lon=>20+(lon-GEO.lon0)*GEO.cos*GEO.k,Y=lat=>20+(GEO.lat1-lat)*GEO.k;
const names=R.flatMap(r=>Object.entries(r[3])),idx=Object.fromEntries(names.map(([k],i)=>[k,i]));
const P=names.map(([k])=>{const f=F.find(f=>f.properties.shapeName==k);if(!f)throw new Error('missing '+k);return(f.geometry.type=='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates).flat().map(r=>r.map(([a,b])=>[X(a),Y(b)]))});
if(names.length!=F.length)throw new Error(names.length+' != '+F.length);
const inside=(rings,x,y)=>{let c=false;for(const r of rings)for(let i=0,j=r.length-1;i<r.length;j=i++)if(r[i][1]>y!=r[j][1]>y&&x<(r[j][0]-r[i][0])*(y-r[i][1])/(r[j][1]-r[i][1])+r[i][0])c=!c;return c};
const raster=(x0,y0,u,w,h)=>{const g=new Int16Array(w*h).fill(-1);P.forEach((rs,k)=>{for(let y=0;y<h;y++){const Y=y0+(y+.5)*u,c=[];for(const r of rs)for(let i=0,j=r.length-1;i<r.length;j=i++)if(r[i][1]>Y!=r[j][1]>Y)c.push((r[j][0]-r[i][0])*(Y-r[i][1])/(r[j][1]-r[i][1])+r[i][0]);c.sort((a,b)=>a-b);for(let i=0;i<c.length;i+=2)for(let x=Math.max(0,Math.ceil((c[i]-x0)/u-.5));x<w&&x0+(x+.5)*u<c[i+1];x++)g[y*w+x]=k}});return g};
// حدود الخانات كمسار مسكّر، z = كم وحدة الخانة
const trace=(has,w,h,z)=>{const E=new Map(),add=(a,b,c,d)=>{const k=a+','+b;(E.get(k)||E.set(k,[]).get(k)).push([c,d])};
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(has(x,y)){if(!y||!has(x,y-1))add(x,y,x+1,y);if(x==w-1||!has(x+1,y))add(x+1,y,x+1,y+1);if(y==h-1||!has(x,y+1))add(x+1,y+1,x,y+1);if(!x||!has(x-1,y))add(x,y+1,x,y)}
  let o='';while(E.size){const s=[...E.keys()][0].split(',').map(Number);let p=s,pts=[s];do{const k=p.join(),l=E.get(k),q=pts.length>1?pts[pts.length-2]:null;let i=0;if(l.length>1&&q){const dx=p[0]-q[0],dy=p[1]-q[1];i=l.findIndex(n=>Math.sign(n[0]-p[0])==-Math.sign(dy)&&Math.sign(n[1]-p[1])==Math.sign(dx));if(i<0)i=0}const n=l.splice(i,1)[0];if(!l.length)E.delete(k);pts.push(n);p=n}while(p[0]!=s[0]||p[1]!=s[1]);
    let d=`M${s[0]*z} ${s[1]*z}`,run=0,ax='';for(let i=1;i<pts.length;i++){const a=pts[i][0]!=pts[i-1][0]?'h':'v',v=(pts[i][0]-pts[i-1][0])+(pts[i][1]-pts[i-1][1]);if(a==ax)run+=v;else{if(ax)d+=ax+run*z;ax=a;run=v}}o+=d+ax+run*z+'z'}return o};
// وين منحط الاسم: أبعد خانة عن الحدود
const middle=(has,w,h)=>{let b=[0,0,-1],n=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(has(x,y)){n++;let r=0;while(r<40&&x-r>0&&x+r<w-1&&y-r>0&&y+r<h-1&&has(x-r-1,y)&&has(x+r+1,y)&&has(x,y-r-1)&&has(x,y+r+1)&&has(x-r,y-r)&&has(x+r,y+r)&&has(x-r,y+r)&&has(x+r,y-r))r++;if(r>b[2])b=[x,y,r]}return[...b,n]};
const W=119,H=90;
const out=R.map(([id,n,sea,m,big=[]])=>{const ks=Object.keys(m),pt=ks.filter(k=>!big.includes(k)).flatMap(k=>P[idx[k]].flat()),xs=pt.map(p=>p[0]),ys=pt.map(p=>p[1]),mm=a=>[Math.min(...a),Math.max(...a)];
  const [a,b]=mm(xs),[c,d]=mm(ys),u=Math.max((b-a)/(W-6),(d-c)/(H-6)),x0=(a+b)/2-W*u/2,y0=(c+d)/2-H*u/2,g=raster(x0,y0,u,W,H),mine=new Set(ks.map(k=>idx[k])),at=k=>(x,y)=>g[y*W+x]==k;
  return{id,n,sea,x:+x0.toFixed(2),y:+y0.toFixed(2),u:+u.toFixed(4),o:[...new Set(g)].filter(k=>k>=0&&!mine.has(k)).map(k=>trace(at(k),W,H,10)).join(''),d:ks.map(k=>{const [x,y,r,cells]=middle(at(idx[k]),W,H);console.log(id,m[k],'cells',cells,'room',r);return{i:idx[k],n:m[k],c:[x*10+5,y*10+5],d:trace(at(idx[k]),W,H,10)}})}});
// خطوط رفيعة للمناطق ع خريطة سوريا كلها
const C=5,w=200,h=181,g=raster(0,0,C,w,h);let line='';
for(let y=1;y<h;y++)for(let x=0;x<w;x++){let e=x;while(e<w&&g[y*w+e]>=0&&g[(y-1)*w+e]>=0&&g[y*w+e]!=g[(y-1)*w+e])e++;if(e>x){line+=`M${x*C} ${y*C}h${(e-x)*C}`;x=e}}
for(let x=1;x<w;x++)for(let y=0;y<h;y++){let e=y;while(e<h&&g[e*w+x]>=0&&g[e*w+x-1]>=0&&g[e*w+x]!=g[e*w+x-1])e++;if(e>y){line+=`M${x*C} ${y*C}v${(e-y)*C}`;y=e}}
// كل مكان بأي منطقة
// أماكن ع الحدود أو تغيّرت منطقتها، منتركها برّا السؤال
const SKIP=/التنف|جبل الشيخ|الأتارب|دير حافر|حصن سليمان|سرجيلا|قصر الحير الغربي|بحيرة قطينة/;
const PLACES=new Function(js('data.js')+js('data-more.js')+';return PLACES')(),of={};
for(const p of PLACES){const k=P.findIndex(r=>inside(r,X(p.lon),Y(p.lat)));if(k>=0&&!SKIP.test(p.n))of[p.n]=k;console.log('مكان',p.n,'→',k<0?'برّا':names[k][1],p.g||'')}
fs.writeFileSync(new URL('js/districts.js',root),'// حدود المناطق (61): geoBoundaries gbOpen SYR ADM2. ملف مولّد من tools/districts.mjs\nconst DIS='+JSON.stringify({W:W*10,H:H*10,line,of,r:out}).replace(/"(\w+)":/g,(m,k)=>/^[a-zA-Z]\w*$/.test(k)?k+':':m)+';\nfor(const r of DIS.r)for(const d of r.d)d.r=r;\nDIS.d=DIS.r.flatMap(r=>r.d);\n');
