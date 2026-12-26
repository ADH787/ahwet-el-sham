// ---------- حيط الخريطة ----------
const Geo={xy:(lat,lon)=>[20+(lon-GEO.lon0)*GEO.cos*GEO.k,20+(GEO.lat1-lat)*GEO.k],
 km:(dx,dy)=>Math.hypot(dx,dy)/GEO.k*111.2};
Views.map=()=>Core.show(()=>L('حيط الخريطة','جدار الخريطة'),()=>hero('map',L('بتعرف بلدك ولا بس بتعرف الطريق ع بيت حماك؟','كم تعرف عن خريطة سوريا؟'))+menu([
['mgov','',L('وين المحافظة؟','أين المحافظة؟'),L('اكبس ع المحافظة الصح','اضغط على المحافظة الصحيحة')],
['mpin','',L('حطّ الدبوس','ضع الدبوس'),L('مدن وقلاع وآثار، وكل ما قرّبت ربحت أكتر','مدن وقلاع وآثار، والأقرب يربح أكثر')],
['mpuz','',L('ركّب الخريطة','ركّب الخريطة'),L('الخريطة فرطت، رجّع كل محافظة لمحلها','أعد كل محافظة إلى مكانها')],
['mname','',L('شو اسمها؟','ما اسمها؟'),L('مدينة أو محافظة مضوّية، وأربع أسامي','مدينة أو محافظة مضاءة وأربعة أسماء')],
['mnear','',L('البوصلة','البوصلة'),L('أقرب، أبعد، أشمل، بأي محافظة… كل سؤال شكل','أقرب وأبعد وأقصى الشمال وفي أي محافظة، كل سؤال مختلف')],...Brain.menuRows(store.get('best',{}),'map')]));
// الخريطة أعرض من سوريا شوي، ليطلعوا أسامي الساحل بالبحر، وفيها زووم ع الشام
const VX=-190,VW=1190,zx=GEO.zoom,ZK=Math.floor(Math.min(330/zx.w,250/zx.h)),ZX=1000-zx.w*ZK-24,ZY=GEO.h-zx.h*ZK-24;
const deco=`<path d="M-190 0h190v${GEO.h}h-190z" fill="#58b8f8"/>${[[-150,120],[-90,210],[-160,330],[-60,80],[-120,470],[-170,600]].map(([x,y])=>`<path d="M${x} ${y}h30v6h-30zM${x+30} ${y-6}h20v6h-20zM${x+50} ${y}h30v6h-30z" fill="#b8ecf8"/>`).join('')}<g transform="translate(-120 ${GEO.h-90})"><path d="M-6-50H6V50H-6zM-50-6H50V6H-50z" fill="#102450"/><path d="M-14-30 0-62 14-30z" fill="#d8283c"/></g>`;
const svgMap=(inner,cls='',o='')=>`<div class="map ${cls}"><svg viewBox="${VX} 0 ${VW} ${GEO.h}" id="ms" shape-rendering="crispEdges">${deco}${inner}${o}</svg></div>`;
const paths=(f)=>GEO.g.map(g=>`<path d="${g.d}" ${f(g)}/>`).join('');
// العدسة: نفس صفة المحافظة ع القطعة الكبيرة
const zoomDI=(f,name)=>{const g=GEO.g.find(g=>g.id=='DI'),R=GEO.g.find(g=>g.id=='RD'),k=`transform="translate(${ZX} ${ZY}) scale(${ZK})" vector-effect="non-scaling-stroke"`;const noTab=x=>x.replace(/tabindex="0" role="button"[^>]*?aria-label="[^"]*"/,'');
return `<g class="zoom"><path d="M${g.c[0]} ${g.c[1]}L${ZX-8} ${ZY-8}M${g.c[0]} ${g.c[1]}L${ZX-8} ${ZY+zx.h*ZK+8}" stroke="#140c1c" stroke-width="5" stroke-dasharray="10 10"/><path d="M${ZX-14} ${ZY-14}h${zx.w*ZK+28}v${zx.h*ZK+28}h${-zx.w*ZK-28}z" fill="#140c1c"/><path d="M${ZX-7} ${ZY-7}h${zx.w*ZK+14}v${zx.h*ZK+14}h${-zx.w*ZK-14}z" fill="#ffcc33"/><path d="M${ZX} ${ZY}h${zx.w*ZK}v${zx.h*ZK}h${-zx.w*ZK}z" fill="#c8a070"/><g ${k}><path d="${zx.rd}" ${noTab(f(R))} style="stroke:none"/><path d="${zx.di}" style="fill:#140c1c;stroke:#140c1c;stroke-width:1.5"/><path d="${zx.di}" ${noTab(f(g))} style="stroke:none"/></g><text x="${ZX+zx.w*ZK/2}" y="${ZY-26}" font-size="34" text-anchor="middle">${L('زووم ع الشام','تكبير دمشق')}</text>${name?`<text x="${ZX+zx.w*ZK/2}" y="${ZY+zx.h*ZK/2+14}" font-size="44" text-anchor="middle">${g.n}</text>`:''}</g>`};
// أسامي الصغار برّا الخريطة مع خط
const OUT={LA:[-85,-10],TA:[-85,10],QU:[-120,0]};
const lab=(g,c='')=>{if(g.id=='DI')return'';const o=OUT[g.id];if(o){const x=Math.min(g.c[0]+o[0],g.b[0]-85),y=g.c[1]+o[1];return `<path d="M${x+70} ${y}L${g.c[0]} ${g.c[1]}" stroke="#140c1c" stroke-width="5" pointer-events="none"/><text class="${c}" x="${x}" y="${y+12}" font-size="36" text-anchor="middle">${g.n}</text>`}const s={SU:32,DR:32,RD:36,ID:36}[g.id]||44;return `<text class="${c}" x="${g.c[0]}" y="${g.c[1]+s/3}" font-size="${s}" text-anchor="middle">${g.n}</text>`};
const wmap=(f,inner='',name=false,cls='')=>svgMap(paths(f)+inner,cls,zoomDI(f,name));
const HC=['#ffcc33','#f07818','#f0d890','#58c060','#ff8868'];
A.mgov=()=>{let q=shuffle(GEO.g),i=0,tries=0,ok={},bad=null,sc=0;const cur=()=>q[i];
const draw=()=>Core.show(()=>L('وين المحافظة؟','أين المحافظة؟'),()=>i<q.length?`<div class="mh">${Core.turnChip()}<b class="big">${cur().n}</b><span>${i+1}/${q.length}</span></div>${wmap(g=>`class="gv ${ok[g.id]??''} ${bad==g.id?'bad':''}" data-a="mg" data-v="${g.id}"  tabindex="0" role="button" aria-label="${ok[g.id]?g.n:L('محافظة','محافظة')}"`,GEO.g.filter(g=>ok[g.id]).map(g=>lab(g)).join(''),!!ok.DI)}`:finish(sc,A.mgov),Views.map);
A.mg=id=>{if(ok[id])return;if(id==cur().id){const p=[100,50][tries]||0;ok[id]=p?'y':'n';if(p){sc+=p;Core.award(Core.night.turn%Core.night.teams.length,p,L('خريطة','خريطة'))}bad=null;tries=0;i++;Core.nextTurn()}else{Core.snd('no');bad=id;tries++;Core.toast(L('لأ، هي ','لا، هذه ')+GEO.g.find(g=>g.id==id).n);if(tries>2){ok[cur().id]='n';tries=0;bad=null;i++;Core.nextTurn()}}draw()};
draw()};
const finish=(sc,f)=>{A.mre=f;return `<div class="play"><div class="card"><small>${L('خلصت الخريطة','انتهت الخريطة')}</small><div class="big">${sc}</div><p>${sc>800?'والله شوفير بولمان قديم!':sc>400?'مو بطّال، بس لا تسوق لحالك.':'إنت آخرك ع البرامكة.'}</p></div><div class="row two"><button class="xl" data-a="go" data-v="map">${L('لعبة تانية','لعبة أخرى')}</button><button class="pri xl" data-a="mre">${L('كمان مرة','مرة أخرى')}</button></div></div>`};
A.mpin=()=>{const qs=[...Array(8)].map(()=>Core.deal('plc',PLACES));let i=0,pin=null,done=false,sc=0,km=0,p=0;
const draw=()=>Core.show(()=>L('حطّ الدبوس','ضع الدبوس'),()=>{if(i>=qs.length)return finish(sc,A.mpin);const c=qs[i],t=Geo.xy(c.lat,c.lon);
const P=(x,y,f)=>`<g transform="translate(${x-24.5} ${y-70}) scale(3.5)" pointer-events="none">${px(up('..kkk..\n.kfffk.\nkfwwffk\nkfwwffk\nkfffffk\n.kfffk.\n.kfffk.\n..kfk..\n..kfk..\n...k...')).replace(/undefined/g,f)}</g>`;
return `<div class="mh">${Core.turnChip()}<b class="big">${c.n}</b><span>${i+1}/${qs.length}</span></div>${svgMap(paths(g=>`class="gv"`)+(done?`<path d="M${pin}L${t}" stroke="#140c1c" stroke-width="7" stroke-dasharray="14 14"/>`:'')+(pin?P(...pin,'#d8283c'):'')+(done?P(...t,'#38b048'):''),'pin')}<div class="mf">${done?`<p><b>${Math.round(km)} ${L('كم','كم')}</b> ${L('بعيد عنها','بُعداً')}${Core.on?`، \u200e+${p}`:''}<span>${c.t}</span></p><button class="pri xl" data-a="pn">${L('اللي بعده','التالي')}</button>`:`<p>${pin?L('أكيد؟ فيك تنقل الدبوس قبل ما تثبّت.','يمكنك نقل الدبوس قبل التثبيت.'):L('اكبس ع الخريطة وين بتتوقع.','اضغط على الخريطة حيث تتوقع.')}</p><button class="pri xl" data-a="pf" ${pin?'':'disabled'}>${L('ثبّت الدبوس','ثبّت الدبوس')}</button>`}</div>`},Views.map);
A._pin=e=>{if(done||i>=qs.length)return;const s=$('#ms'),m=s.getScreenCTM().inverse(),pt=new DOMPoint(e.clientX,e.clientY).matrixTransform(m);pin=[Math.round(pt.x),Math.round(pt.y)];Core.again()};
A.pf=()=>{const c=qs[i],t=Geo.xy(c.lat,c.lon);km=Geo.km(pin[0]-t[0],pin[1]-t[1]);p=km<15?300:Math.max(0,Math.round((300-km*1.6)/10)*10);done=true;sc+=p;if(p)Core.award(Core.night.turn%Core.night.teams.length,p,c.n);else Core.snd('no');draw()};
A.pn=()=>{i++;pin=null;done=false;Core.nextTurn();draw()};draw()};
document.addEventListener('click',e=>{if(e.target.closest('.map.pin'))A._pin(e)});
// تركيب: اسحب القطعة، أو اكبس عليها ثم ع محلها
const tray=(left,sel,a)=>`<div class="tray">${left.map(g=>{const [x,y,X,Y]=g.b;return `<button class="pc ${sel==g.id?'sel':''}" data-pc="${g.id}" data-a="${a}" data-v="${g.id}"><svg viewBox="${g.id=='DI'?`0 0 ${zx.w} ${zx.h}`:`${x-4} ${y-4} ${X-x+8} ${Y-y+8}`}"><path d="${g.id=='DI'?zx.di:g.d}" fill="${HC[GEO.g.indexOf(g)%5]}"/></svg>${g.n}</button>`}).join('')}</div>`;
A.mpuz=()=>{let left=shuffle(GEO.g),ok=new Set(),t0=Date.now(),miss=0,sel=null;
const draw=()=>Core.show(()=>L('ركّب الخريطة','ركّب الخريطة'),()=>ok.size==GEO.g.length?(()=>{const s=Math.round((Date.now()-t0)/1000),p=Math.max(100,1000-miss*50-s*2);if(!A._pz){A._pz=p;Core.award(Core.night.turn%Core.night.teams.length,p,L('تركيب الخريطة','تركيب الخريطة'));Core.nextTurn();Core.snd('win')}return wmap(g=>`fill="${HC[GEO.g.indexOf(g)%5]}" class="pl"`,GEO.g.map(g=>lab(g,'dk')).join(''),true)+finish(A._pz,A.mpuz)})()
:`<div class="mh">${Core.turnChip()}<span>${L('اسحب القطعة لمحلها، أو اكبسها وبعدين اكبس محلها.','اسحب القطعة إلى مكانها أو اضغطها ثم اضغط مكانها.')}</span><span>${ok.size}/14</span></div>${wmap(g=>ok.has(g.id)?`fill="${HC[GEO.g.indexOf(g)%5]}" class="pl"`:`class="slot" data-a="ps" data-v="${g.id}" tabindex="0" role="button" aria-label="${L('مكان فاضي','مكان فارغ')}"`,GEO.g.filter(g=>ok.has(g.id)).map(g=>lab(g,'dk')).join(''),ok.has('DI'))}
${tray(left,sel,'pt')}`,Views.map);
A._pz=0;
A._try=(id,slot)=>{if(id==slot){ok.add(id);left=left.filter(g=>g.id!=id);sel=null;Core.snd('ok');draw()}else{miss++;Core.snd('no');Core.toast(pick(BOOS))}};
A.pt=id=>{sel=sel==id?null:id;Core.again()};A.ps=v=>{if(sel)A._try(sel,v);else Core.toast(L('نقّي قطعة أول','اختر قطعة أولاً'))};
draw()};
let dg=null;
document.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-pc]');if(!b)return;dg={id:b.dataset.pc,x:e.clientX,y:e.clientY,b,on:false,t:e.pointerType}});
document.addEventListener('pointermove',e=>{if(!dg)return;const dx=e.clientX-dg.x,dy=e.clientY-dg.y;
 if(!dg.on){if(Math.hypot(dx,dy)<8)return;if(dg.t!='mouse'&&Math.abs(dx)>Math.abs(dy)){dg=null;return}dg.on=true;const g=GEO.g.find(g=>g.id==dg.id),k=$('#ms').getBoundingClientRect().width/VW,s=$('svg',dg.b).cloneNode(true);s.setAttribute('class','ghostpc');s.style.width=(g.b[2]-g.b[0]+8)*k+'px';s.style.height=(g.b[3]-g.b[1]+8)*k+'px';document.body.append(s);dg.s=s;dg.g=g}
 dg.s.style.left=e.clientX+'px';dg.s.style.top=e.clientY+'px'});
const dend=e=>{if(!dg)return;const d=dg;dg=null;if(!d.on)return;d.s.remove();if(e.type=='pointercancel')return;
 const pt=new DOMPoint(e.clientX,e.clientY).matrixTransform($('#ms').getScreenCTM().inverse()),cx=(d.g.b[0]+d.g.b[2])/2,cy=(d.g.b[1]+d.g.b[3])/2;
 const f=x=>x.stopPropagation();addEventListener('click',f,true);setTimeout(()=>removeEventListener('click',f,true),50);
 const inZ=pt.x>ZX-20&&pt.y>ZY-20;if(inZ)return A._try(d.id,d.id=='DI'?'DI':'-');if(pt.x<VX||pt.x>1020||pt.y<-20||pt.y>GEO.h+20)return;A._try(d.id,Math.hypot(pt.x-cx,pt.y-cy)<65?d.id:'-')};
document.addEventListener('pointerup',dend);document.addEventListener('pointercancel',dend);

// نقطة ع الخريطة مع اسمها
const dot=(p,f,n='')=>{const [x,y]=Geo.xy(p.lat,p.lon);return `<path d="M${x-11} ${y-11}h22v22h-22z" fill="${f}" stroke="#140c1c" stroke-width="5"/><text x="${Math.max(-80,Math.min(880,x))}" y="${y<60?y+44:y-20}" font-size="32" text-anchor="middle">${n}</text>`};
const dist=(p,q)=>{const a=Geo.xy(p.lat,p.lon),b=Geo.xy(q.lat,q.lon);return Geo.km(a[0]-b[0],a[1]-b[1])},gn=id=>GEO.g.find(g=>g.id==id);
const next_=a=>`<button class="pri xl" data-a="${a}">${L('اللي بعده','التالي')}</button>`;
// مدينة ومحافظة بالتناوب
A.mname=()=>{const G=shuffle(GEO.g).slice(0,4),qs=[...Array(10)].map((_,i)=>i%5==2||i%5==4?G.pop():Core.deal('plc',PLACES));let i=0,a=null,sc=0,o;
const nx=()=>{const q=qs[i];o=shuffle([q,...(q.d?shuffle(GEO.g.filter(g=>g!=q)):shuffle(PLACES.filter(p=>p!=q&&dist(p,q)>45))).slice(0,3)]);a=null};nx();
const draw=()=>Core.show(()=>L('شو اسمها؟','ما اسمها؟'),()=>{if(i>=qs.length)return finish(sc,A.mname);const q=qs[i],dn=a!=null;return `<div class="mh">${Core.turnChip()}<b class="big">${q.d?L('شو هالمحافظة؟','ما هذه المحافظة؟'):L('شو هالمكان؟','ما هذا المكان؟')}</b><span>${i+1}/${qs.length}</span></div>${q.d?wmap(g=>`class="gv ${g==q?'hot_':''}"`,dn?lab(q):'',dn&&q.id=='DI'):svgMap(paths(()=>'class="gv"')+dot(q,dn?'#38b048':'#d8283c',dn?q.n:'؟'))}<div class="play"><div class="opts">${o.map((g,k)=>`<button data-a="mna" data-v="${k}" class="${dn?(g==q?'y':k==a?'n':''):''}" ${dn?'disabled':''}>${g.n}</button>`).join('')}</div>${dn?(q.t?`<p class="worth">${q.t}</p>`:'')+next_('mnn'):''}</div>`},Views.map);
A.mna=k=>{if(a!=null)return;a=+k;if(o[a]==qs[i]){sc+=100;Core.award(Core.T(),100,L('خريطة','خريطة'))}else Core.snd('no');draw()};A.mnn=()=>{i++;Core.nextTurn();if(i<qs.length)nx();draw()};draw()};
// البوصلة: كل سؤال نوع، والمكان ما بيرجع بنفس اللعبة
A.mnear=()=>{const kinds=[...shuffle(['near','far','n','gov','km']),...shuffle(['s','e','w','gov','near'])],N=kinds.length;let i=0,sc=0,a,q,seen=new Set();
const get=(ok=()=>true)=>{const l=shuffle(PLACES.filter(p=>!seen.has(p)&&ok(p)));const p=l[0]||pick(PLACES);seen.add(p);return p};
const DIR={n:['أشمل، يعني أقرب ع تركيا','أقصى الشمال',p=>p.lat*111],s:['أجنب، يعني أقرب ع الأردن','أقصى الجنوب',p=>-p.lat*111],e:['أشرق، يعني أقرب ع العراق','أقصى الشرق',p=>p.lon*91],w:['أغرب، يعني أقرب ع البحر','أقصى الغرب',p=>-p.lon*91]};
const nx=()=>{a=null;const k=kinds[i];
if(k=='gov'){const c=Core.deal('plc',PLACES.filter(p=>p.g!='DI'&&!/التنف|جبل الشيخ/.test(p.n)&&!p.n.includes(gn(p.g).n)));seen.add(c);const g=gn(c.g);const near=GEO.g.filter(x=>x!=g).sort((x,y)=>Math.hypot(x.c[0]-g.c[0],x.c[1]-g.c[1])-Math.hypot(y.c[0]-g.c[0],y.c[1]-g.c[1])).slice(0,5);q={k,c,t:L(`${c.n}: بأي محافظة؟`,`في أي محافظة تقع ${c.n}؟`),o:shuffle([g,...shuffle(near).slice(0,2)]).map(x=>({n:x.n,g:x,y:x==g}))};return}
if(k=='km'){let c=get(),d=get(p=>dist(p,c)>70),r=Math.round(dist(c,d)/10)*10;const f=pick([[.45,1.7],[1.6,2.3],[.35,.65]]).map(m=>Math.max(20,Math.round(r*m/10)*10));q={k,c,d,t:L(`قديش بين ${c.n} و${d.n}؟`,`كم المسافة بين ${c.n} و${d.n}؟`),o:shuffle([r,...f]).map(x=>({n:x+' '+L('كم','كم'),y:x==r}))};return}
if(DIR[k]){const f=DIR[k][2];let l,z;for(let t=0;t<200;t++){l=shuffle(PLACES.filter(p=>!seen.has(p))).slice(0,3);z=l.map(f).sort((x,y)=>y-x);if(z[0]-z[1]>25)break}l.forEach(p=>seen.add(p));q={k,t:L('مين ','أيها في ')+L(DIR[k][0],DIR[k][1])+'؟',o:l.map(p=>({n:p.n,p,y:f(p)==z[0]}))};return}
const c=get(),far=k=='far';let l,z;for(let t=0;t<200;t++){l=shuffle(PLACES.filter(p=>!seen.has(p))).slice(0,3);z=l.map(p=>dist(c,p)).sort((x,y)=>far?y-x:x-y);if(Math.abs(z[0]-z[1])>30&&Math.min(...z)>15)break}l.forEach(p=>seen.add(p));q={k,c,t:far?L(`مين أبعد عن ${c.n}؟`,`أيها أبعد عن ${c.n}؟`):L(`مين أقرب ع ${c.n}؟`,`أيها أقرب إلى ${c.n}؟`),o:l.map(p=>({n:p.n,p,km:dist(c,p),y:dist(c,p)==z[0]}))}};nx();
const line=(p,r,f)=>{const [x,y]=Geo.xy(p.lat,p.lon),[u,v]=Geo.xy(r.lat,r.lon);return `<path d="M${x} ${y}L${u} ${v}" stroke="${f}" stroke-width="6" stroke-dasharray="14 10"/>`};
const draw=()=>Core.show(()=>L('البوصلة','البوصلة'),()=>{if(i>=N)return finish(sc,A.mnear);const dn=a!=null,col=x=>x.y?'#38b048':'#d8283c';let m='';
if(q.k=='gov')m=dn?dot(q.c,'#ffcc33',q.c.n):'';else if(q.k=='km')m=dot(q.c,'#ffcc33',q.c.n)+(dn?line(q.c,q.d,'#1c6c38')+dot(q.d,'#38b048',q.d.n):'');else m=(q.c?dot(q.c,'#ffcc33',q.c.n):'')+(dn?q.o.map(x=>(q.c?line(q.c,x.p,x.y?'#1c6c38':'#8c1430'):'')+dot(x.p,col(x),x.n)).join(''):'');
return `<div class="mh">${Core.turnChip()}<b class="big">${q.t}</b><span>${i+1}/${N}</span></div>${svgMap(paths(g=>`class="gv ${dn&&q.k=='gov'&&g.id==q.c.g?'y':''}"`)+m)}<div class="play"><div class="opts three">${q.o.map((x,k)=>`<button data-a="mra" data-v="${k}" class="${dn?(x.y?'y':k==a?'n':''):''}" ${dn?'disabled':''}>${x.n}${dn&&x.km?`<small>${Math.round(x.km)} ${L('كم','كم')}</small>`:''}</button>`).join('')}</div>${dn?(q.c?`<p class="worth">${q.c.n}: ${q.c.t}</p>`:'')+next_('mrn'):''}</div>`},Views.map);
A.mra=k=>{if(a!=null)return;a=+k;if(q.o[a].y){sc+=100;Core.award(Core.T(),100,L('خريطة','خريطة'))}else Core.snd('no');draw()};A.mrn=()=>{i++;Core.nextTurn();if(i<N)nx();draw()};draw()};
