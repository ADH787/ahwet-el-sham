// ===== ألعاب المخ بزاوية الأتاري =====
// أفكار الألعاب من Braincup (سايمون شوبرت، مفتوح المصدر)، والكود والرسم من عنّا.
// كل لعبة: دالة بتاخد r (الجولة) وبترجع {html, on}. الوقت محدود، والنتيجة بتنزل ع فريقك أو ع السهرة الأونلاين.
const Brain=(()=>{
const BR={
simon:[60,['قلّدني','قلّدني'],['احفظ النغمة ورجّعها، وكل مرة بتطوّل','احفظ التسلسل وأعده، ويطول في كل مرة'],['احضر، وبعدين كبّس متلي','شاهد ثم كرّر']],
cats:[120,['بسينات القهوة','قطط المقهى'],['بسينة بكل سطر وعمود ولون، وما بيتحمّلوا بعض','قطة في كل صف وعمود ولون، دون تجاور'],['كبسة: ✕، كبستين: بسينة. وحدة بكل سطر وعمود ولون، بلا ما يلزقوا ببعض','ضغطة: ✕، ضغطتان: قطة. واحدة في كل صف وعمود ولون دون تلامس']],
lights:[90,['طفّي الفوانيس','أطفئ الفوانيس'],['كل كبسة بتقلب الفانوس وجيرانه','كل ضغطة تقلب الفانوس وجيرانه'],['بدنا ياهن كلهن مطفيين','أطفئها كلها']],
slide:[120,['البلاط المخربط','البلاط المبعثر'],['زحلق البلاط ورجّعه بالترتيب','حرّك البلاط وأعده إلى ترتيبه'],['رتّبهن من 1، والفاضي بالآخر','رتّبها من 1 والفراغ في النهاية']],
schulte:[60,['عدّ بالترتيب','الأرقام بالترتيب'],['كبّس الأرقام بالترتيب، وبسرعة','اضغط الأرقام بالترتيب بأسرع ما يمكن'],['بلّش من 1','ابدأ من 1']],
color:[45,['شو اللون؟','ما اللون؟'],['مكتوب أحمر ولونه أزرق. لا تنغشّ!','اختر لون الكلمة المكتوبة لا لون الخط'],['كبّس اللون المكتوب، مو لون الخط','اضغط اللون المكتوب، لا لون الخط']],
sudo:[150,['سودوكو صغيرة','سودوكو صغيرة'],['مربعات صغيرة ع قد فنجان قهوة','شبكات صغيرة وسريعة'],['كل رقم مرة بالسطر والعمود والمربع','كل رقم مرة في الصف والعمود والمربع']],
hanoi:[120,['برج الصواني','برج هانوي'],['انقل الصواني، والكبيرة ما بتقعد ع الصغيرة','انقل الصواني، ولا تضع كبيرة على صغيرة'],['انقلهن كلهن ع العمود اللي عليه سهم','انقلها كلها إلى العمود ذي السهم']],
flags:[60,['علم مين؟','علم أي بلد؟'],['أعلام من كل العالم، وفي كتير بيشبهوا بعض','أعلام من العالم، وبعضها متشابه'],['الغلط بينقّص نقاط','الخطأ ينقص النقاط']]};
const rnd=n=>Math.random()*n|0,range=n=>[...Array(n).keys()];
const grid=(n,cells,cls='')=>`<div class="bg ${cls}" dir="ltr" style="--n:${n}">${cells.join('')}</div>`;
const cell=(v,html,cls='',st='',lbl='')=>`<button data-a="br" data-v="${v}" class="${cls}" style="${st}" ${lbl?`aria-label="${lbl}"`:''}>${html}</button>`;
const TONE=[330,415,494,659],PC=['#d8283c','#ffcc33','#38b048','#58b8f8'],PN=['أحمر','أصفر','أخضر','أزرق'];
const ZC=['#f09090','#ffd860','#90d890','#90c8f8','#d8a8f0','#f8b070'];
// بسينات: وحدة بكل سطر وعمود، وما بيلزقوا
function catSolve(n,z,lim){let c=0;const go=(r,cols,zs,p)=>{if(c>=lim)return;if(r==n){c++;return}for(let k=0;k<n;k++){const zz=z[r*n+k];if(cols>>k&1||zs>>zz&1||r&&Math.abs(p-k)<2)continue;go(r+1,cols|1<<k,zs|1<<zz,k)}};go(0,0,0,-9);return c}
function catMake(n){for(let t=0;t<4000;t++){let q;do q=shuffle(range(n));while(q.some((c,i)=>i&&Math.abs(c-q[i-1])<2));const z=Array(n*n).fill(-1);q.forEach((c,r)=>z[r*n+c]=r);let left=n*n-n;
  while(left){const i=rnd(n*n);if(z[i]>=0)continue;const nb=near4(i,n).filter(j=>z[j]>=0);if(nb.length){z[i]=z[pick(nb)];left--}}if(catSolve(n,z,2)==1)return{z,q}}}
const near4=(i,n)=>{const r=i/n|0,c=i%n,o=[];if(r)o.push(i-n);if(r<n-1)o.push(i+n);if(c)o.push(i-1);if(c<n-1)o.push(i+1);return o};
// سودوكو n×n بمربعات h×w
function sudoCount(g,n,h,w,lim){let c=0;const ok=(i,v)=>{const r=i/n|0,k=i%n;for(let j=0;j<n;j++)if(g[r*n+j]==v||g[j*n+k]==v)return false;const R=(r/h|0)*h,K=(k/w|0)*w;for(let a=0;a<h;a++)for(let b=0;b<w;b++)if(g[(R+a)*n+K+b]==v)return false;return true};
  const go=()=>{if(c>=lim)return;let best=-1,bo;for(let i=0;i<n*n;i++)if(!g[i]){const o=[];for(let v=1;v<=n;v++)if(ok(i,v))o.push(v);if(!bo||o.length<bo.length){best=i;bo=o}}if(best<0){c++;return}for(const v of bo){g[best]=v;go();g[best]=0}};go();return c}
function sudoMake(n,h,w,holes){const rs=shuffle(range(n/h)).flatMap(b=>shuffle(range(h)).map(i=>b*h+i)),cs=shuffle(range(n/w)).flatMap(b=>shuffle(range(w)).map(i=>b*w+i)),d=shuffle(range(n)).map(x=>x+1);
  const s=rs.flatMap(r=>cs.map(c=>d[(w*(r%h)+(r/h|0)+c)%n])),g=s.slice();for(const i of shuffle(range(n*n))){if(!holes)break;const v=g[i];g[i]=0;if(sudoCount(g.slice(),n,h,w,2)==1)holes--;else g[i]=v}return{s,g}}
// أعلام: [اسم، نوع، ألوان]
const FC={r:'#d8283c',w:'#ffffff',b:'#2048a8',g:'#1c8c48',y:'#ffcc33',k:'#141414',o:'#f07818',s:'#58a8f0',m:'#8c1430'};
const star=(x,y,r,f)=>`<path fill="${f}" d="M${range(10).map(i=>{const a=Math.PI*(i/5-.5),q=i%2?r*.4:r;return (x+q*Math.cos(a)).toFixed(1)+' '+(y+q*Math.sin(a)).toFixed(1)}).join('L')}z"/>`;
const moon=(x,y,r,f,bg)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/><circle cx="${x+r*.28}" cy="${y}" r="${r*.8}" fill="${bg}"/>`;
const hs=c=>[...c].map((k,i)=>`<rect y="${i*40/c.length}" width="60" height="${40/c.length+.1}" fill="${FC[k]}"/>`).join(''),vs=c=>[...c].map((k,i)=>`<rect x="${i*60/c.length}" width="${60/c.length+.1}" height="40" fill="${FC[k]}"/>`).join('');
const cross=(a,b,c)=>`<rect width="60" height="40" fill="${FC[a]}"/><path d="M16 0h9v40h-9zM0 16h60v9H0z" fill="${FC[b]}"/>${c?`<path d="M18.500 0h4v40h-4zM0 18.500h60v4H0z" fill="${FC[c]}"/>`:''}`;
const tri=(c,w=24)=>`<path d="M0 0L${w} 20 0 40z" fill="${FC[c]}"/>`,bg=c=>`<rect width="60" height="40" fill="${FC[c]}"/>`,zig=n=>bg('m')+`<path fill="#fff" d="M0 0h16${range(n).map(i=>`l7 ${20/n}l-7 ${20/n}`).join('')}H0z"/>`;
const FLAGS=[
['سوريا','عرب',hs('gwk')+star(15,20,5,FC.r)+star(30,20,5,FC.r)+star(45,20,5,FC.r)],['فلسطين','عرب',hs('kwg')+tri('r',20)],['الأردن','عرب',hs('kwg')+tri('r',30)+star(10,20,4,'#fff')],['السودان','عرب',hs('rwk')+tri('g',20)],['الكويت','عرب',hs('gwr')+'<path d="M0 0l15 13.300v13.400L0 40z" fill="#141414"/>'],['الإمارات','عرب',hs('gwk')+'<rect width="15" height="40" fill="#d8283c"/>'],['اليمن','عرب',hs('rwk')],
['الجزائر','هلال',vs('gw')+moon(30,20,9,FC.r,'#fff')+star(35,20,4.5,FC.r)],['تونس','هلال',bg('r')+'<circle cx="30" cy="20" r="11" fill="#fff"/>'+moon(30,20,8,FC.r,'#fff')+star(33,20,4,FC.r)],['تركيا','هلال',bg('r')+moon(22,20,10,'#fff',FC.r)+star(36,20,5,'#fff')],['المغرب','نجمة',bg('r')+star(30,20,10,FC.g)+star(30,20,5.5,FC.r)],['الصومال','نجمة',bg('s')+star(30,20,10,'#fff')],['فيتنام','نجمة',bg('r')+star(30,20,11,FC.y)],
['قطر','سن',zig(9)],['البحرين','سن',zig(5).replace(FC.m,FC.r)],['اليابان','دائرة',bg('w')+'<circle cx="30" cy="20" r="11" fill="#d8283c"/>'],['بنغلادش','دائرة',bg('g')+'<circle cx="27" cy="20" r="11" fill="#d8283c"/>'],['سويسرا','صليب',bg('r')+'<path d="M26 8h8v8h8v8h-8v8h-8v-8h-8v-8h8z" fill="#fff"/>'],
['السويد','صليب',cross('b','y')],['الدنمارك','صليب',cross('r','w')],['فنلندا','صليب',cross('w','b')],['النرويج','صليب',cross('r','w','b')],['آيسلندا','صليب',cross('b','w','r')],
['ألمانيا','عرض',hs('kry')],['هولندا','عرض',hs('rwb')],['روسيا','عرض',hs('wbr')],['النمسا','عرض',hs('rwr')],['بولندا','عرض',hs('wr')],['إندونيسيا','عرض',hs('rw')],['أوكرانيا','عرض',hs('by')],['بلغاريا','عرض',hs('wgr')],['المجر','عرض',hs('rwg')],['إستونيا','عرض',hs('bkw').replace(FC.b,'#3888d8')],['ليتوانيا','عرض',hs('ygr')],['أرمينيا','عرض',hs('rbo')],['كولومبيا','عرض',hs('yybr')],['موريشيوس','عرض',hs('rbyg')],['سيراليون','عرض',hs('gws')],['الغابون','عرض',hs('gys')],['التشيك','عرض',hs('wr')+tri('b',30)],
['فرنسا','طول',vs('bwr')],['إيطاليا','طول',vs('gwr')],['إيرلندا','طول',vs('gwo')],['بلجيكا','طول',vs('kyr')],['رومانيا','طول',vs('byr')],['نيجيريا','طول',vs('gwg')],['مالي','طول',vs('gyr')],['غينيا','طول',vs('ryg')],['ساحل العاج','طول',vs('owg')],['بيرو','طول',vs('rwr')]];
// أربع خيارات بيشبهوا بعض، والعلم مرسوم. للعب لحالك وللسهرة
const flagOpts=c=>{const same=shuffle(FLAGS.filter(f=>f!=c&&f[1]==c[1])),k2=shuffle(FLAGS.filter(f=>f[1]==NEAR[c[1]])),rest=shuffle(FLAGS.filter(f=>f!=c));return shuffle([c,...[...new Set([...same,...k2,...rest])].slice(0,3)])};
const flagSvg=c=>`<svg class="flg" viewBox="0 0 60 40" role="img" aria-label="${L('علم','علم')}">${c[2]}</svg>`;
const NEAR={'هلال':'نجمة','نجمة':'هلال','سن':'عرب','دائرة':'صليب'};

const G={
simon(r){let seq=[],at=0,lit=-1,show=true,no=0;
  const play=()=>{show=true;at=0;lit=-1;r.draw();const sp=Math.max(230,460-seq.length*22);seq.forEach((c,i)=>{r.later(()=>{lit=c;Core.tune([[TONE[c],1]],sp/1500);r.draw()},500+i*sp);r.later(()=>{lit=-1;r.draw()},500+i*sp+sp*.7)});r.later(()=>{show=false;r.draw()},500+seq.length*sp)};
  const grow=k=>{while(seq.length<k)seq.push(rnd(4));play()};r.later(()=>grow(3),60);
  return{sol:()=>show?null:seq[at],html:()=>grid(2,range(4).map(i=>cell(i,'','pd '+(lit==i?'lit':''),`--c:${PC[i]}`,PN[i])),'sm')+`<p class="worth">${show?L('احضر…','شاهد…'):L('دورك!','دورك!')} <b>${at}/${seq.length}</b></p>`,
  on(v){if(show)return;lit=+v;const k=++no;r.later(()=>{if(no==k&&!show){lit=-1;r.draw()}},170);if(+v!=seq[at]){r.bad(0);seq=[];return r.later(()=>grow(3),500),show=true}Core.tune([[TONE[v],1]],.15);if(++at==seq.length){r.add(seq.length*15,1);show=true;r.later(()=>grow(seq.length+1),450)}}}},
cats(r){let n,z,m,won;const mk=()=>{n=r.lv<1?5:6;({z}=catMake(n));m=Array(n*n).fill(0);won=0};mk();
  const bad=()=>{const b=new Set();const c=range(n*n).filter(i=>m[i]==2);for(const i of c)for(const j of c)if(i<j){const a=i/n|0,d=j/n|0,p=i%n,q=j%n;if(a==d||p==q||z[i]==z[j]||Math.abs(a-d)<2&&Math.abs(p-q)<2){b.add(i);b.add(j)}}return b};
  return{sol:()=>{for(let r_=0;r_<n;r_++)for(let c=0;c<n;c++){const i=r_*n+c;if(m[i]==2)continue;const t=z.slice();const S=solveCats(n,z);if(S[r_]==c)return i}return null},
  html:()=>{const b=bad();return grid(n,z.map((k,i)=>cell(i,m[i]==2?`<img src="${IMG['k'+k%7]}" alt="${L('بسينة','قطة')}">`:m[i]?'✕':'',b.has(i)?'bad':'',`--c:${ZC[k]}`,`${(i/n|0)+1}-${i%n+1}`)),'ct')},
  on(v){if(won||m[v]==null)return;m[v]=(m[v]+1)%3;Core.snd('tap');if(m.filter(x=>x==2).length==n&&!bad().size){won=1;r.win(n*n*6,mk)}}}},
lights(r){let n,m,won;const flip=i=>[i,...near4(i,n)].forEach(j=>m[j]^=1);let key;const mk=()=>{n=r.lv<2?3:r.lv<5?4:5;won=0;do{m=Array(n*n).fill(0);key=shuffle(range(n*n)).slice(0,Math.min(2+r.lv,n*n/2|0));key.forEach(flip)}while(!m.some(x=>x))};mk();
  return{sol:()=>key[0],html:()=>grid(n,m.map((x,i)=>cell(i,'<i></i>',x?'on_':'',``,`${i+1} ${x?L('شاعل','مضاء'):L('مطفي','مطفأ')}`)),'lt'),
  on(v){if(won||m[v]==null)return;v=+v;flip(v);key=key.includes(v)?key.filter(x=>x!=v):[...key,v];Core.snd('tap');if(!m.some(x=>x)){won=1;r.win(40+r.lv*20,mk)}}}},
slide(r){const n=3;let m,won,path;const mk=()=>{won=0;m=[...range(8).map(i=>i+1),0];path=[];let last=-1;for(let k=0;k<[6,10,16,24][Math.min(3,r.lv)]||m.every((x,i)=>x==(i+1)%9);k++){const e=m.indexOf(0),j=pick(near4(e,n).filter(x=>x!=last));m[e]=m[j];m[j]=0;last=e;path.push(e)}};mk();
  return{sol:()=>path[path.length-1],html:()=>grid(n,m.map((x,i)=>x?cell(i,x,x==i+1?'ok_':''):'<span></span>'),'sl'),
  on(v){v=+v;const e=m.indexOf(0);if(won||!near4(e,n).includes(v))return;m[e]=m[v];m[v]=0;path[path.length-1]==v?path.pop():path.push(e);Core.snd('tap');if(m.every((x,i)=>x==(i+1)%9)){won=1;r.win(60+r.lv*40,mk)}}}},
schulte(r){let n,m,at;const mk=()=>{n=r.lv?5:4;m=shuffle(range(n*n)).map(x=>x+1);at=1};mk();
  return{sol:()=>m.indexOf(at),html:()=>grid(n,m.map((x,i)=>cell(i,x,x<at?'dn':'')),'sc'),
  on(v){if(m[v]==at){Core.snd('tap');at++;r.add(5,1);if(at>n*n){at=0;r.win(50,mk)}}else if(m[v]>at&&at)r.bad(5)}}},
color(r){let w,c,o;const C=[['أحمر','#ff5060'],['أزرق','#58b0ff'],['أخضر','#48d058'],['أصفر','#ffcc33'],['بنفسجي','#c888ff']];const mk=()=>{const p=c;do c=rnd(5);while(c==p);do w=rnd(5);while(w==c);o=shuffle([c,w,...shuffle(range(5).filter(x=>x!=c&&x!=w)).slice(0,2)])};mk();
  return{sol:()=>w,html:()=>`<div class="ink_" style="color:${C[c][1]}">${C[w][0]}</div><div class="opts cb_">${o.map(i=>cell(i,'','',`background:${C[i][1]}`,C[i][0])).join('')}</div>`,on(v){if(+v==w)r.add(15);else r.bad(10);mk()}}},
sudo(r){let n,h,w,s,g,g0,pk;const mk=()=>{[n,h,w]=r.lv<2?[4,2,2]:[6,2,3];({s,g}=sudoMake(n,h,w,r.lv<2?7+r.lv*2:14+r.lv*2));g0=g.slice();pk=g.indexOf(0)};mk();
  return{sol:()=>g[pk]?'c'+g.indexOf(0):'n'+s[pk],html:()=>grid(n,g.map((x,i)=>cell('c'+i,x||'',`${g0[i]?'fx':x?'ok_':''} ${pk==i?'pk':''} ${(i%n+1)%w==0&&i%n<n-1?'er':''} ${((i/n|0)+1)%h==0&&(i/n|0)<n-1?'eb':''}`,'',x||L('فاضي','فارغ'))),'su')+`<div class="nums" dir="ltr">${range(n).map(i=>cell('n'+(i+1),i+1)).join('')}</div>`,
  on(v){const k=+v.slice(1);if(v[0]=='c'){if(!g[k]){pk=k;Core.snd('tap')}return}if(g[pk])return;if(s[pk]!=k)return r.bad(10);g[pk]=k;r.add(10,1);Core.snd('tap');const e=g.indexOf(0);if(e<0)r.win(n*10,mk);else if(!g.slice(pk).includes(0))pk=e;else pk=g.indexOf(0,pk)}}},
hanoi(r){let n,p,pk,won;const mk=()=>{n=3+Math.min(3,r.lv);p=[range(n).map(i=>n-i),[],[]];pk=null;won=0};mk();
  const next=()=>{const pos=[];p.forEach((l,i)=>l.forEach(d=>pos[d]=i));let t=2;for(let d=n;d;d--)if(pos[d]!=t){const o=3-pos[d]-t;if(range(d-1).every(k=>pos[k+1]==o))return[pos[d],t];t=o}return null};
  return{sol:()=>{const m=next();return m&&(pk==null?m[0]:pk==m[0]?m[1]:pk)},html:()=>`<div class="hn" dir="ltr">${p.map((l,i)=>`<button data-a="br" data-v="${i}" class="${pk==i?'pk':''}" aria-label="${L('عمود','عمود')} ${i+1}: ${l.length}"><em>${i==2?'▼':''}</em><span>${l.map((d,k)=>`<i style="width:${24+d*76/n}%;--c:${PC[(d-1)%4]}" class="${pk==i&&k==l.length-1?'up':''}"></i>`).reverse().join('')}</span></button>`).join('')}</div>`,
  on(v){v=+v;if(won||!p[v])return;const top=l=>l[l.length-1];if(pk==null){if(p[v].length){pk=v;Core.snd('tap')}return}if(pk==v){pk=null;return}if(p[v].length&&top(p[v])<top(p[pk])){pk=null;return r.bad(0)}p[v].push(p[pk].pop());pk=null;Core.snd('tap');if(p[2].length==n){won=1;r.win((2**n-1)*8,mk)}}}},
flags(r){let c,o,a=null,q=shuffle(FLAGS);const mk=()=>{a=null;if(!q.length)q=shuffle(FLAGS);c=q.pop();o=flagOpts(c)};mk();
  return{sol:()=>a==null?o.indexOf(c):null,html:()=>`${flagSvg(c)}<div class="opts">${o.map((f,i)=>cell(i,f[0],a==null?'':f==c?'yes':a==i?'no':'')).join('')}</div>`,
  on(v){if(a!=null||!o[v])return;a=+v;const ok=o[v]==c;ok?r.add(20):r.bad(10);r.later(()=>{mk();r.draw()},ok?350:1100)}}}};
Object.assign(BR,Brain2.BR);Object.assign(G,Brain2.make({rnd,range,grid,cell,near4,PC}));
const solveCats=(n,z)=>{let out;const go=(r,cols,zs,p,l)=>{if(out)return;if(r==n){out=l;return}for(let k=0;k<n;k++){const y=z[r*n+k];if(cols>>k&1||zs>>y&1||r&&Math.abs(p-k)<2)continue;go(r+1,cols|1<<k,zs|1<<y,k,[...l,k])}};go(0,0,0,-9,[]);return out};

let cur=null;
// where: بأي صفحة مفتوحة. redraw بتنادى لما تتغير الرسمة
const start=(k,where,redraw)=>{const r={k,lv:0,n:0,off:false,lf:BR[k][4],draw(){if(!r.off&&Core.open==where&&cur==r)redraw()},frame(f){const go=t=>{if(r.off)return;if(Core.open==where&&cur==r&&$('.br'))f(performance.now());requestAnimationFrame(go)};requestAnimationFrame(go)},later(f,ms){setTimeout(()=>{if(!r.off)f()},ms)},
  add(p,q){r.n=Math.min(3000,r.n+p);if(!q)Core.snd('ok')},bad(p){r.n=Math.max(0,r.n-p);Core.snd('no');if(r.lf&&!--r.lf)r.later(()=>r.fin?.(),1400)},
  lives(){return `<span class="lvs" role="img" aria-label="${L('باقي غلطات','الأخطاء المتبقية')} ${r.lf}">${range(BR[k][4]).map(i=>`<i class="${i<r.lf?'':'x'}"></i>`).join('')}</span>`},win(p,mk){r.add(p);r.lv++;r.later(()=>{mk();r.draw()},650)},
  html(){cur=r;return `<div class="br">${r.g.html()}<p class="worth">${L(...BR[k][3])}</p></div>`},stop(){r.off=true}};cur=r;r.g=G[k](r);return r};
A.br=v=>{const r=cur;if(!r||r.off||!$('.br')||performance.now()-dragT<350)return;r.g.on(v);r.draw()};
// السحب بالإصبع أو الماوس (شبك الخيطان، قسمة الأرض)، والأرقام والأسهم من الكيبورد
let dg=null,dragT=-1e9;const under=(x,y)=>document.elementFromPoint(x,y)?.closest?.('.drg [data-a=br]')?.dataset.v,live=()=>cur&&!cur.off&&cur.g.dn&&$('.drg');
document.addEventListener('pointerdown',e=>{dg=null;if(!live())return;const v=under(e.clientX,e.clientY);if(v!=null)dg={v,x:e.clientX,y:e.clientY,id:e.pointerId,on:0,g:cur.g}});
document.addEventListener('pointermove',e=>{const d=dg;if(!d||e.pointerId!=d.id||!live()||cur.g!=d.g)return;const X=e.clientX,Y=e.clientY,k=Math.max(1,Math.ceil(Math.hypot(X-d.x,Y-d.y)/12));for(let i=1;i<=k;i++){const v=under(d.x+(X-d.x)*i/k,d.y+(Y-d.y)*i/k);if(v==null||v==d.v)continue;if(!d.on){d.on=1;d.g.dn(d.v)}d.v=v;d.g.mv(v)}d.x=X;d.y=Y});
const drop=e=>{const d=dg;dg=null;if(!d?.on)return;dragT=performance.now();d.g.up();if(live())cur.draw()};document.addEventListener('pointerup',drop);document.addEventListener('pointercancel',drop);
document.addEventListener('keydown',e=>{if(!cur||cur.off||!$('.br')||e.ctrlKey||e.metaKey||e.altKey||/INPUT|TEXTAREA/.test(e.target.tagName))return;const v=/^[0-9]$/.test(e.key)?'n'+e.key:e.key=='Backspace'?'x':{ArrowUp:'u',ArrowDown:'d',ArrowLeft:'l',ArrowRight:'r'}[e.key],b=v?$(`.br ${/^Arrow/.test(e.key)?'.pad ':''}[data-v="${v}"]`):null;if(b){e.preventDefault();b.click()}});
const NAMES=Object.keys(BR);
const GROUPS=[[['سرعة وتركيز','سرعة وتركيز'],'rail flock cups bdoor color schulte'],[['ذاكرة','ذاكرة'],'simon spot'],[['حزازير ومنطق','ألغاز ومنطق'],'knot shik cats trio bulls lights slide sudo hanoi'],[['حساب','حساب'],'bill ops']].map(([t,l])=>[t,l.split(' ')]);
// علم مين؟ ع حيط الخريطة، والحزازير والحساب ع لوح الحزازير، والخفّة والذاكرة بالأتاري
const BRD=GROUPS.slice(2).flatMap(g=>g[1]);
const PL=k=>k=='flags'?'map':BRD.includes(k)?'board':'arcade';
const groupsAt=at=>{const b=store.get('best',{});return GROUPS.filter(([,l])=>PL(l[0])==at).map(([t,l])=>`${menu.grab?'':`<h3 class="mgr">${L2(t)}</h3>`}${menu(menuRows(b,at,l))}`).join('')};
for(const k of NAMES)A[k]=()=>{Core.stop();let over=null;const ttl=()=>L(...BR[k][1]);
  const draw=()=>Core.show(ttl,()=>over!=null?endCard(L('خلصت الفيشة','انتهت اللعبة'),over,over>=300?'مخّك شغّال ع الديزل، ما بينطفي!':'اشرب كاسة شاي وارجع، المخ بدّه سكر.',k,PL(k)):`<div class="play">${Core.turnChip()}<div class="mh"><span>${L('النقاط','النقاط')} <b class="bs">${r.n}</b></span>${BR[k][4]?r.lives():`<b class="tm">${Math.ceil(t?.left()??BR[k][0])}</b>`}</div>${r.html()}</div>`,()=>{r.stop();Core.stop();Views[PL(k)]()});
  let t=null;const r=start(k,PL(k),()=>Core.again());draw();
  r.fin=()=>{if(r.off)return;r.stop();if(Core.open!=PL(k))return;over=r.n;const b=store.get('best',{});if(over>(b[k]||0)){b[k]=over;store.set('best',b)}if(over)Core.award(T_(),over,ttl());Core.nextTurn();draw()};if(!BR[k][4])t=Core.timer(BR[k][0],r.fin)};
const menuRows=(b,at='arcade',of=NAMES)=>of.filter(k=>PL(k)==at).map(k=>[k,'',L(...BR[k][1]),L(...BR[k][2])+(b[k]?` · ${L('أعلى نتيجة','الأعلى')} ${b[k]}`:'')]);
return{BR,NAMES,GROUPS,groupsAt,PL,start,menuRows,has:k=>!!BR[k],get cur(){return cur},T:{catMake,catSolve,sudoMake,sudoCount,FLAGS},flagOpts,flagSvg}})();
for(const k of Brain.NAMES)ALLG[Brain.PL(k)].push(k);
