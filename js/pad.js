// ---------- لوح الرسم: 240×160 بكسل، 16 لون، ريشة وسطل ومحّاية وتراجع. مشترك بين «ارسمها» و«التلفون الخربان»، ع الجهاز وأونلاين ----------
const Pad=(()=>{
const W=240,H=160,MAXU=20,BG=1;
const C=['#140c1c','#fff6dc','#8c8c94','#88481c','#d8283c','#f07818','#ffcc33','#e8a878','#38b048','#1c6c38','#18a0a0','#58b8f8','#2858c8','#8038a8','#ff70b0','#8c1430'];
const CN=[['أسود','أسود'],['أبيض','أبيض'],['رمادي','رمادي'],['بني','بني'],['أحمر','أحمر'],['برتقالي','برتقالي'],['أصفر','أصفر'],['لون جلد','لون البشرة'],['أخضر','أخضر'],['زيتي','أخضر داكن'],['تركواز','تركواز'],['سماوي','سماوي'],['أزرق','أزرق'],['بنفسجي','بنفسجي'],['زهر','وردي'],['نبيذي','نبيذي']];
const RGB=C.map(h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16))),SZ=[0,2,4,9,18];
const doc=()=>({px:new Uint8Array(W*H).fill(BG),un:[],n:0});
// ===== الحركات. نفس الحركة بتعطي نفس الرسمة عند الكل =====
// [0,x,y,x2,y2,لون,قياس] خط، [1,x,y,لون] سطل، [2] امسح الكل، [3] رجّع، [4] بداية حركة
const LEN=[7,4,1,1,1],okOp=q=>Array.isArray(q)&&q.length==LEN[q[0]]&&q.every(Number.isInteger)&&q.slice(1,q[0]?3:5).every(n=>n>-60&&n<300)&&(q[0]>1||q[0]==1?(q[0]!=1||C[q[3]]):C[q[5]]&&q[6]>0&&q[6]<5);
const dot=(p,x,y,c,s)=>{const r=s/2,x0=Math.round(x-r),y0=Math.round(y-r);for(let j=0;j<s;j++)for(let i=0;i<s;i++){if(s>4&&(i+.5-r)**2+(j+.5-r)**2>r*r)continue;const X=x0+i,Y=y0+j;if(X>=0&&Y>=0&&X<W&&Y<H)p[Y*W+X]=c}};
const fill=(p,x,y,c)=>{if(x<0||y<0||x>=W||y>=H)return;const o=p[y*W+x];if(o==c)return;const st=[y*W+x];while(st.length){let i=st.pop();if(p[i]!=o)continue;const r=i-i%W,e=r+W;while(i>r&&p[i-1]==o)i--;let a=0,b=0;for(;i<e&&p[i]==o;i++){p[i]=c;if(i>=W){if(p[i-W]==o){if(!a)st.push(i-W);a=1}else a=0}if(i<W*(H-1)){if(p[i+W]==o){if(!b)st.push(i+W);b=1}else b=0}}}};
const ap=(d,q)=>{d.n++;const p=d.px;if(q[0]===0){const[,a,b,u,v,c,s]=q,n=Math.max(1,Math.ceil(Math.hypot(u-a,v-b)));for(let i=0;i<=n;i++)dot(p,a+(u-a)*i/n,b+(v-b)*i/n,c,SZ[s])}else if(q[0]==1)fill(p,q[1],q[2],q[3]);else if(q[0]==2)p.fill(BG);else if(q[0]==3){const u=d.un.pop();if(u)d.px=u}else{d.un.push(p.slice());if(d.un.length>MAXU)d.un.shift()}};
// ===== الصورة كلام قصير: حرف للون، ورقم لكم بكسل ورا بعض =====
const enc=d=>{const p=d.px;let o='';for(let i=0;i<p.length;){let n=1;while(p[i+n]==p[i])n++;o+=String.fromCharCode(97+p[i])+(n>1?n.toString(36).toUpperCase():'');i+=n}return o};
const ok=s=>typeof s=='string'&&s.length>1&&s.length<90000&&/^(?:[a-p][0-9A-Z]{0,4})+$/.test(s);
const dec=s=>{const p=new Uint8Array(W*H).fill(BG);let i=0;for(const m of s.matchAll(/([a-p])([0-9A-Z]*)/g)){const n=m[2]?parseInt(m[2],36):1;if(i>=p.length)break;p.fill(m[1].charCodeAt(0)-97,i,i+n);i+=n}return p};
const put=(c,p)=>{const x=c.getContext('2d'),I=x.createImageData(W,H),a=I.data;for(let i=0,k=0;i<p.length;i++,k+=4){const r=RGB[p[i]];a[k]=r[0];a[k+1]=r[1];a[k+2]=r[2];a[k+3]=255}x.putImageData(I,0,0)};
const urls=new Map,url=s=>{if(!ok(s))return'';let u=urls.get(s);if(!u){const c=document.createElement('canvas');c.width=W;c.height=H;put(c,dec(s));urls.set(s,u=c.toDataURL());if(urls.size>90)urls.delete(urls.keys().next().value)}return u};
const img=(s,alt='')=>`<img class="pimg" src="${url(s)}" alt="${alt}" width="${W}" height="${H}">`;
const empty=d=>d.px.every(x=>x==BG);
// ===== اللوح ع الشاشة: واحد بس بنفس الوقت =====
let D=null,on=null,col=0,sz=2,tool='pen',last=null,dirty=false;
const use=(d,f)=>{D=d;on=f||null;last=null;tool='pen';dirty=true;draw()};
const draw=()=>{const c=$('.pad_');if(c&&D)put(c,D.px);dirty=false};
const soon=()=>{if(!dirty){dirty=true;requestAnimationFrame(draw)}};
const op=q=>{if(!D||!on)return;ap(D,q);on(q);soon()};
const IC={pen:'....rr/...yrr/..yyy./.yyy../nyy.../kn....',fill:'..k.../.kck../kccck./bbbbkb/.bbk.b/..k..b',erase:'..rrr./.rrrrr/wrrrr./wwrr../.ww.../kkkkkk',undo:'..k.../.kk.../kkkkk./.kk..k/..k..k/..kkk.',clear:'..kk../kkkkkk/.cccc./.ckck./.ckck./.cccc.'};
const ic=k=>`<svg viewBox="0 0 6 6" shape-rendering="crispEdges" aria-hidden="true">${px(IC[k].split('/').join('\n'))}</svg>`;
const tools=()=>`<div class="ptl" role="toolbar" aria-label="${L('عدّة الرسم','أدوات الرسم')}"><div class="pcl">${C.map((c,k)=>`<button data-a="pdc" data-v="${k}" style="--c:${c}" aria-label="${L2(CN[k])}" aria-pressed="${k==col&&tool!='erase'}"></button>`).join('')}</div>
<div class="psz">${[1,2,3,4].map(k=>`<button data-a="pds" data-v="${k}" aria-label="${L('سماكة','سماكة')} ${k}" aria-pressed="${k==sz}"><i style="--s:${[5,9,16,26][k-1]}px"></i></button>`).join('')}</div>
<div class="pto">${[['pen','ريشة','ريشة'],['fill','سطل دهان','تعبئة'],['erase','محّاية','ممحاة']].map(([k,a,b])=>`<button data-a="pdt" data-v="${k}" aria-label="${L(a,b)}" title="${L(a,b)}" aria-pressed="${tool==k}">${ic(k)}</button>`).join('')}<button data-a="pdu" aria-label="${L('رجّع خطوة','تراجع')}" title="${L('رجّع خطوة','تراجع')}">${ic('undo')}</button><button data-a="pdx" aria-label="${L('امسح الكل','مسح الكل')}" title="${L('امسح الكل','مسح الكل')}">${ic('clear')}</button></div></div>`;
const html=(mine=true)=>`<div class="pdw ${mine?'mine':''}"><canvas class="pad_" width="${W}" height="${H}" aria-label="${L('لوح الرسم','لوحة الرسم')}"></canvas>${mine?tools():''}</div>`;
const mark=()=>{$$('.ptl [data-a=pdc]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==col&&tool!='erase'));$$('.ptl [data-a=pds]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==sz));$$('.ptl [data-a=pdt]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==tool))};
A.pdc=k=>{col=+k;if(tool=='erase')tool='pen';mark()};A.pds=k=>{sz=+k;mark()};A.pdt=k=>{tool=k;mark()};
A.pdu=()=>{if(D?.un.length)op([3]);else Core.snd('no')};A.pdx=()=>{op([4]);op([2]);Core.snd('next')};
const at=(e,c)=>{const r=c.getBoundingClientRect(),f=n=>Math.max(-50,Math.min(290,Math.round(n)));return[f((e.clientX-r.left)*W/r.width-.5),f((e.clientY-r.top)*H/r.height-.5)]};
document.addEventListener('pointerdown',e=>{const c=e.target;if(!on||!c.matches?.('.pdw.mine .pad_')||e.button>0||last)return;e.preventDefault();document.activeElement?.blur?.();const p=at(e,c);op([4]);if(tool=='fill'){op([1,...p,col]);return Core.snd('pop')}last={id:e.pointerId,p};try{c.setPointerCapture(e.pointerId)}catch{}op([0,...p,...p,tool=='erase'?BG:col,sz])});
document.addEventListener('pointermove',e=>{if(!last||e.pointerId!=last.id)return;const c=$('.pad_');if(!c||!on)return last=null;const l=e.getCoalescedEvents?.();for(const x of l?.length?l:[e]){const p=at(x,c);if(p[0]==last.p[0]&&p[1]==last.p[1])continue;op([0,...last.p,...p,tool=='erase'?BG:col,sz]);last.p=p}});
for(const n of['pointerup','pointercancel'])document.addEventListener(n,e=>{if(last?.id==e.pointerId)last=null});
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()=='z'&&on&&$('.pdw.mine')){e.preventDefault();A.pdu()}});
// الصفحة انرسمت من جديد: منرجّع اللوح متل ما كان
new MutationObserver(l=>{if(D&&l.some(m=>[...m.addedNodes].some(n=>n.nodeType==1&&(n.matches('.pad_')||n.querySelector('.pad_')))))draw()}).observe($('#view'),{childList:true,subtree:true});
return{W,H,doc,ap,okOp,enc,ok,dec,img,empty,use,html,soon,get doc_(){return D}}})();
