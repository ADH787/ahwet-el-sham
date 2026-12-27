// ---------- القعدة: الكل قاعدين سوا، كل واحد بشكله، والمكان حسب البلد ----------
// الصور من tools/majlis.js (640×325، والقعدة 400×225 بنصها من فوق)، والكراسي 12: تمانية بالصدر واتنين ع كل جنب
const Maj=(()=>{
const BK=[60,100,140,180,220,260,300,340],SEAT=[...BK.map(x=>[x,158]),[22,182],[378,182],[62,218],[338,218]],ORD=[3,4,2,5,1,6,0,7,8,9,10,11];
const FLOOR=new Set(['idlib','tadmor','qalamoun','furat']);           // هون بيتربّعوا ع الأرض
const N={sham:['ليوان بيت شامي','إيوان بيت دمشقي'],halab:['قاعة حلبية','قاعة حلبية'],homs:['قاعة الحجر الأسود','قاعة الحجر الأسود'],hama:['قهوة ع العاصي','مقهى على العاصي'],sahel:['قعدة ع البحر','جلسة على البحر'],idlib:['مصطبة بكرم الزيتون','مصطبة في كرم الزيتون'],tadmor:['مدّ عربي ببيت شعر','جلسة عربية في بيت شعر'],horan:['مضافة حوران','مضافة حورانية'],qalamoun:['طرّاحات وصوبيا','جلسة قرب المدفأة'],furat:['ديوان الفرات','ديوان الفرات']};
const ok=t=>!!N[t],img=t=>`art/m-${ok(t)?t:'sham'}.png${VER}`,pose=t=>FLOOR.has(t)?1:0,src=(p,t)=>Look.src(Look.ok(p.lk)?p.lk:Look.from(Look.hash(p.n)),pose(t));
const free=ps=>{const u=new Set(ps.map(p=>p.st));return ORD.find(k=>!u.has(k))??0};
const at=k=>{const[x,y]=SEAT[k]||SEAT[0];return `left:${x/4-5}%;bottom:${(225-y)/2.25}%;z-index:${y}`};
// o: act/can/sel للاختيار، sit للكراسي الفاضية، dim ليل، sub(p) كلمة تحت الاسم، out(p) طلع
const html=(ps,t,o={})=>`<div class="mjw"><div class="mjs ${o.dim?'nt_':''}" style="background-image:url(${img(t)})">${o.sit?ORD.filter(k=>!ps.some(p=>p.st==k)).map(k=>`<button class="mjf" style="${at(k)}" data-a="rsit" data-v="${k}" aria-label="${L('اقعد هون','اجلس هنا')}"></button>`).join(''):''}${ps.map(p=>{const c=o.can?.(p),T=c?'button':'div',s=o.sub?.(p);return `<${T} data-p="${p.i}" class="mjp ${p.on===false?'zz':''} ${o.out?.(p)?'out':''} ${c?'can':''} ${o.sel===p.i?'sel':''} ${p.me?'me':''}" style="${at(p.st)};--d:${-(p.i*37%30)/10}s" ${c?`data-a="${o.act}" data-v="${p.i}"`:''}><img src="${src(p,t)}" alt="" draggable="false"><b style="--c:${p.c}">${esc(p.n)}${s?`<small>${s}</small>`:''}</b></${T}>`}).join('')}${o.top||''}</div></div>`;
// ع التلفون القعدة أعرض من الشاشة: منبلّش من النص، ومنضل محل ما وقف الواحد
let sx=null;const center=()=>{const w=$('.mjw');if(!w)return;w.scrollLeft=sx??(w.scrollWidth-w.clientWidth)/2;w.onscroll=()=>sx=w.scrollLeft};

// ===== تعديل الشكل =====
let tab=9,done=null,live=null;const SW={0:Look.SK,2:Look.HC,6:Look.CC,11:Look.EC};
const cur=k=>Look.d36.indexOf(Look.me[k]),set=(k,v)=>{const a=[...Look.me];a[k]=Look.d36[v];return a.join('')};
// اللي عم تنقّي منه لازم يبيّن بالصور: الشعر بلا حجاب، والعيون بلا نضارات شمس
const cover=()=>[1,2].includes(tab)&&[2,3,4,5,6,7,12,13].includes(cur(4)),shot=i=>{const a=[...set(tab,i)];if([1,2].includes(tab)&&cover())a[4]='0';if([9,10,11,12,13].includes(tab)&&a[8]=='2')a[8]='0';if(tab==14&&['4','6','7'].includes(a[3]))a[3]='1';return a.join('')};
const editor=t=>{const [name,l]=Look.F[tab],now=cur(tab),body=[5,7].includes(tab),gr=Look.G.findIndex(g=>g[1].includes(tab));
  return `<div class="lk_"><div class="lkp ${body?'':'fc'}" style="background-image:url(${img(t)})"><img src="${Look.src(Look.me,pose(t))}" alt="${L('شكلك','شكلك')}"></div>
<div class="lkr"><div><div class="chips lkg" role="group">${Look.G.map(([n],i)=>`<button data-a="lkt" data-v="${Look.G[i][1][0]}" aria-pressed="${i==gr}">${L2(n)}</button>`).join('')}</div><div class="chips lkt" role="group">${Look.G[gr][1].map(i=>`<button data-a="lkt" data-v="${i}" aria-pressed="${i==tab}">${L2(Look.F[i][0])}</button>`).join('')}</div>${cover()?`<p class="lkn">${L('شعرك مخبّى تحت اللي ع راسك، بس منقّيه إلك.','شعرك مخفي تحت غطاء الرأس، لكن اختيارك محفوظ.')}</p>`:''}</div>
<div class="lko" role="group" aria-label="${L2(name)}">${l.map((n,i)=>`<button data-a="lks" data-v="${i}" aria-pressed="${i==now}" aria-label="${n}">${SW[tab]?`<i style="background:${SW[tab][i]}"></i>`:`<span class="${body?'':'hd'}"><img src="${Look.src(shot(i),0)}" alt=""></span>`}<b>${n}</b></button>`).join('')}</div>
<div class="row lkb"><button class="xl" data-a="lkr">${L('شكل ع الحظ','شكل عشوائي')}</button><button class="pri xl" data-a="lkd">${L('هيك تمام','حفظ')}</button></div></div></div>`};
const redo=top=>{const y=top?0:$('.lko')?.scrollTop||0,x=$('.lkt')?.scrollLeft||0;Core.again();if($('.lko'))$('.lko').scrollTop=y;if($('.lkt'))$('.lkt').scrollLeft=x};
A.lkt=v=>{tab=+v;redo(1)};A.lks=v=>{Look.me=set(tab,+v);Core.snd('tap');redo();live?.()};A.lkr=()=>{Look.me=Look.rand();Core.snd('dice');redo();live?.()};A.lkd=()=>done?.();
return{SEAT,ORD,N,ok,img,pose,src,free,html,center,editor,onDone(f,l){done=f;live=l}}})();

// ---------- بطاقة السهرة: صورة وحدة للواتساب ----------
const Card=(()=>{
const load=u=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u});
// ps: [{n,s,lk,st}] مرتّبين. fun: سطر أو تنين
const make=async({ps,town,fun,sub})=>{const W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.imageSmoothingEnabled=false;try{await document.fonts.load('800 60px AhwaPixel');await document.fonts.load('600 40px AhwaPixel')}catch{}
  const bg=await load(Maj.img(town));x.fillStyle='#083844';x.fillRect(0,0,W,H);const k=2.7,y0=120;x.fillStyle='#8c4818';x.fillRect(0,0,W,120);x.fillStyle='#502810';x.fillRect(0,112,W,8);if(bg)x.drawImage(bg,120,0,400,225,0,y0,400*k,225*k);
  const sit=ps.filter(p=>p.lk).slice().sort((a,b)=>Maj.SEAT[a.st][1]-Maj.SEAT[b.st][1]),im=await Promise.all(sit.map(p=>load(Maj.src(p,town))));sit.forEach((p,i)=>{const[a,b]=Maj.SEAT[p.st];if(im[i])x.drawImage(im[i],(a-20)*k,y0+(b-75)*k,40*k,75*k)});
  x.direction='rtl';x.textBaseline='middle';const t=(s,X,Y,z,col,al='center',w=800,mx=1000)=>{let q=z;do x.font=`${w} ${q}px AhwaPixel, sans-serif`;while(x.measureText(s).width>mx&&(q-=2)>16);x.textAlign=al;x.fillStyle='#140c1c';x.fillText(s,X,Y+4);x.fillStyle=col;x.fillText(s,X,Y)};
  t('سهرة بقهوة الشام',W/2,58,66,'#ffcc33');const y1=y0+225*k;x.fillStyle='#140c1c';x.fillRect(0,y1,W,8);
  let y=y1+62;t(sub||new Date().toLocaleDateString('ar-SY-u-nu-latn',{weekday:'long',day:'numeric',month:'long',year:'numeric'}),W/2,y,34,'#b8ecf8','center',600);y+=52;
  const top=ps.slice(0,4),rh=68;top.forEach((p,i)=>{x.fillStyle=i?'#0c5c68':'#d8283c';x.fillRect(60,y,W-120,rh-8);x.fillStyle='#140c1c';x.fillRect(60,y+rh-14,W-120,6);t(String(i+1),W-95,y+28,40,'#ffcc33');t(p.n,W-140,y+28,40,'#fff6dc','right',800,560);x.direction='ltr';t(String(p.s),90,y+28,44,'#ffcc33','left');x.direction='rtl';y+=rh});
  if(fun?.length){y+=14;const h=H-92-y;x.fillStyle='#fff6dc';x.fillRect(60,y,W-120,h);x.fillStyle='#140c1c';for(const q of[[60,y,W-120,4],[60,y+h-4,W-120,4],[60,y,4,h],[W-64,y,4,h]])x.fillRect(...q);x.direction='rtl';x.textAlign='center';const F=(s,Y,z,col,w)=>{let q=z;do x.font=`${w} ${q}px AhwaPixel, sans-serif`;while(x.measureText(s).width>W-170&&(q-=2)>16);x.fillStyle=col;x.fillText(s,W/2,Y)};F('أحلى لحظة',y+h*.2,32,'#d8283c',800);F(fun[0],y+h*.5,40,'#140c1c',800);if(fun[1])F(fun[1],y+h*.79,32,'#502810',600)}
  x.direction='ltr';t('ahwet-el-sham.pages.dev',W/2,H-42,34,'#ffcc33','center',600);return c};
let blob=null,url='';const FN='sahra.png';
const open=async d=>{const o=document.createElement('div');o.className='cdw';o.setAttribute('role','dialog');o.setAttribute('aria-label',L('بطاقة السهرة','بطاقة السهرة'));o.innerHTML=`<p>${L('لحظة، عم نرسمها…','لحظة، جارٍ الرسم…')}</p>`;document.body.append(o);
  const c=await make(d);blob=await new Promise(r=>c.toBlob(r,'image/png'));if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(blob);let can=false;try{can=!!navigator.canShare?.({files:[new File([blob],FN,{type:'image/png'})]})}catch{}
  o.innerHTML=`<img src="${url}" alt="${L('بطاقة السهرة','بطاقة السهرة')}"><div class="row">${can?`<button class="pri xl" data-a="cdsh">${L('ابعتها','مشاركة')}</button>`:''}<button class="${can?'':'pri '}xl" data-a="cddl">${L('نزّلها','تنزيل')}</button><button class="xl" data-a="cdx">${L('سكّر','إغلاق')}</button></div>`;$('button',o)?.focus()};
A.tcard=()=>{const n=Core.night,b=n.log.find(l=>l.pts>0);open({ps:n.teams.map(t=>({n:t.n,s:t.s})).sort((a,b)=>b.s-a.s),town:Town.id(),fun:b?[`${n.teams[b.i]?.n||''} +${b.pts}`,b.why||'']:[]})};
A.cdx=()=>$('.cdw')?.remove();addEventListener('keydown',e=>{if(e.key=='Escape')A.cdx()});
A.cddl=()=>{const a=document.createElement('a');a.href=url;a.download=FN;document.body.append(a);a.click();a.remove()};
A.cdsh=()=>navigator.share({files:[new File([blob],FN,{type:'image/png'})]}).catch(()=>{});
return{open,make}})();
