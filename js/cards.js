// ---------- طاولة الشدّة: حاسبة النقاط. كل نظام بيحوّل المدخلات لنقاط ----------
const num=(id)=>{const v=parseInt($('#'+id)?.value,10);return isNaN(v)?0:v};
const opt=(id,arr,sel)=>`<select id="${id}">${arr.map(([v,t])=>`<option value="${v}" ${v==sel?'selected':''}>${esc(t)}</option>`).join('')}</select>`;
const range=(a,b)=>[...Array(b-a+1)].map((_,i)=>[a+i,a+i]);
const nf=(id,l,v='',at='')=>`<label>${l}<input id="${id}" type="number" inputmode="numeric" value="${v}" ${at}></label>`;
const ck=(id,l)=>`<label class="ck"><input type="checkbox" id="${id}">${l}</label>`;
const TRIX={king:['ختيار الكبة','ملك الكبة',1,-75],dia:['ديناري','الديناري',13,-10],girl:['بنات','البنات',4,-25],slap:['لطوش','اللطوش',13,-15]};
const SYS={
tarneeb:{n:['طرنيب','طرنيب'],d:['فريقين، طلب ولمّات','فريقان، طلب ولمّات'],np:2,names:['نحنا','هنّي'],targets:[31,41,61],opts:[['opp',['الخصم بياخد لمّاته حتى لو الطلب مشي','يحتسب الخصم لمّاته حتى عند نجاح الطلب']]],
 form:g=>`<label>${L('مين طلب؟','من طلب؟')}${opt('fb',g.p.map((n,i)=>[i,n]))}</label><label>${L('كم طلب؟','الطلب')}${opt('fq',range(7,13))}</label><label>${L('كم لمّة أخد؟','اللمّات')}${opt('ft',range(0,13),7)}</label>`,
 calc:g=>{const b=num('fb'),q=num('fq'),t=num('ft'),o=13-t,r=[0,0];if(t>=q){r[b]=q==13?26:t==13?16:t;if(g.o.opp)r[1-b]=o}else{r[b]=q==13?-16:-q;r[1-b]=q==13?o*2:o}return{r,l:`${g.p[b]} ${q}: ${t}`}}},
t41:{n:['طرنيب سوري 41','طرنيب سوري 41'],d:['كل واحد بيطلب لحاله، والشركا متقابلين','طلب فردي وشراكة متقابلة'],np:4,names:['أول','تاني','تالت','رابع'],targets:[41,31,61],pairs:true,opts:[['dbl',['من طلب 7 وفوق دبل','مضاعفة الطلب من 7 فما فوق']]],
 form:g=>g.p.map((n,i)=>`<fieldset><legend>${esc(n)}</legend><label>${L('طلب','الطلب')}${opt('q'+i,range(2,13))}</label>${ck('m'+i,L('جابها','نجح'))}</fieldset>`).join(''),
 calc:g=>{const r=g.p.map((_,i)=>{const q=num('q'+i);return(q>=7&&g.o.dbl?2:1)*q*($('#m'+i).checked?1:-1)});if(g.p.reduce((s,_,i)=>s+num('q'+i),0)<11)return{e:L('مجموع الطلب أقل من 11، عيدوا التوزيع','مجموع الطلبات أقل من 11، أعيدوا التوزيع')};return{r,l:g.p.map((_,i)=>num('q'+i)).join(' ، ')}}},
trix:{n:['تركس','تركس'],d:['ممالك وعقود، والمجموع بينحسب لحاله','ممالك وعقود مع حساب تلقائي'],np:4,names:['أول','تاني','تالت','رابع'],trix:true,
 form:g=>{const c=g.c||'king',cs=[...Object.entries(TRIX).map(([k,t])=>[k,L(t[0],t[1])]),['trix',L('تركس','تركس')],['cx',L('كومبلكس (الأربعة سوا)','كومبلكس (العقود الأربعة معاً)')]];
  const kk=c=='cx'?Object.keys(TRIX):[c];return `<label class="full">${L('شو العقد؟','العقد')}${opt('fc',cs,c)}</label>`+(c=='trix'?g.p.map((n,i)=>`<label>${esc(n)}${opt('r'+i,[[200,L('طلع الأول','الأول')],[150,L('التاني','الثاني')],[100,L('التالت','الثالث')],[50,L('الرابع','الرابع')]],[200,150,100,50][i])}</label>`).join(''):kk.map(k=>`<fieldset><legend>${L(TRIX[k][0],TRIX[k][1])} (${TRIX[k][3]}، ${L('المجموع','المجموع')} ${TRIX[k][2]})</legend>${g.p.map((n,i)=>nf(k+i,esc(n),'',`min="0" max="${TRIX[k][2]}" placeholder="0"`)).join('')}</fieldset>`).join(''))+`<fieldset><legend>${L('دبل؟ عدّل باليد (اختياري)','تعديل يدوي للمضاعفة (اختياري)')}</legend>${g.p.map((n,i)=>nf('a'+i,esc(n),'','placeholder="0"')).join('')}</fieldset>`},
 calc:g=>{const c=$('#fc').value,r=[0,0,0,0];if(c=='trix'){const v=g.p.map((_,i)=>num('r'+i));if(new Set(v).size<4)return{e:L('كل واحد لازم يكون بمركز مختلف','يجب أن يكون لكل لاعب مركز مختلف')};v.forEach((x,i)=>r[i]=x)}
  else for(const k of c=='cx'?Object.keys(TRIX):[c]){const v=g.p.map((_,i)=>num(k+i)),s=v.reduce((a,b)=>a+b,0);if(s!=TRIX[k][2]||v.some(x=>x<0))return{e:`${L(TRIX[k][0],TRIX[k][1])}: ${L('المجموع لازم يكون','يجب أن يكون المجموع')} ${TRIX[k][2]}، ${L('وهلق','وهو الآن')} ${s}`};v.forEach((x,i)=>r[i]+=x*TRIX[k][3])}
  g.p.forEach((_,i)=>r[i]+=num('a'+i));return{r,l:$('#fc').selectedOptions[0].textContent}}},
hand:{n:['هاند / كونكان','هاند / كونكان'],d:['نقاط كل واحد بكل دور، والأقل بيربح','نقاط كل لاعب، والأقل يفوز'],np:4,min:2,max:8,names:['أول','تاني','تالت','رابع'],low:true,targets:[0,101,151,201,501],plain:true},
leekha:{n:['ليخة','ليخة'],d:['كبة بواحد، بنت البستوني 13، عشرة الديناري 10','القلوب 1، بنت البستوني 13، عشرة الديناري 10'],np:4,names:['أول','تاني','تالت','رابع'],low:true,targets:[101,151],plain:true,sum:36},
free:{n:['عدّاد عام','عدّاد عام'],d:['باصرة، طاولة، أو أي لعبة ع كيفك','لأي لعبة أخرى'],np:2,min:2,max:10,names:['أول','تاني','تالت','رابع'],targets:[0,50,100,150,500],plain:true,opts:[['low',['الأقل نقاط هو الربحان','الأقل نقاطاً يفوز']]]}};
for(const s of Object.values(SYS))if(s.plain){s.form=g=>g.p.map((n,i)=>nf('a'+i,esc(n),'','placeholder="0"')).join('');s.calc=g=>{const r=g.p.map((_,i)=>num('a'+i)),t=r.reduce((a,b)=>a+b,0);if(s.sum&&t!=s.sum)return{e:L('مجموع الدور لازم يكون','مجموع الجولة يجب أن يكون')+' '+s.sum+L('، وهلق ','، وهو الآن ')+t};return{r,l:''}}}
// حساب الشدّة بيضل بس لو تحدّثت الصفحة، وبيروح لما تتسكّر
const tally={get(){try{return JSON.parse(sessionStorage.getItem('sham.cards'))}catch{return null}},set(v){try{sessionStorage.setItem('sham.cards',JSON.stringify(v))}catch{}}};
let cg=tally.get(),setup=null;
Views.cards=()=>Core.show(()=>L('طاولة الشدّة','طاولة الورق'),()=>`${hero('cards',L('إنتو العبوا، والحساب علينا. أي لعبة؟','العبوا ونحن نحسب. اختر نظام الحساب.'))}`+menu([...(cg?[['cres','',L('كفّي ','أكمل ')+L2(SYS[cg.k].n),cg.r.length+' '+L('دور مسجّل','جولة مسجّلة')]]:[]),...Object.entries(SYS).map(([k,s])=>['cset',k,L2(s.n),L2(s.d)])]));
A.cset=k=>{const s=SYS[k];if(setup?.k!=k)setup={k,p:Array.from({length:s.np},(_,i)=>s.names[i]||'لاعب '+(i+1)),o:{},t:s.targets?.[0]||0};
Core.show(()=>L2(s.n),()=>`<div class="setup"><h2>${L('مين قاعد ع الطاولة؟','اللاعبون')}</h2><div class="names">${setup.p.map((n,i)=>`<label><input id="cp${i}" value="${esc(n)}" maxlength="14" aria-label="${L('اسم','اسم')} ${i+1}">${s.min&&setup.p.length>s.min?`<button data-a="cpd" data-v="${i}" aria-label="${L('شيل','حذف')}">×</button>`:''}</label>`).join('')}</div>${s.max&&setup.p.length<s.max?`<button data-a="cpa">${L('زيد لاعب','إضافة لاعب')}</button>`:''}
${s.pairs?`<p>${L('الأول شريك التالت، والتاني شريك الرابع.','الأول شريك الثالث، والثاني شريك الرابع.')}</p>`:''}${s.targets?`<h2>${L('لكم منلعب؟','الهدف')}</h2><div class="chips">${s.targets.map(t=>`<button data-a="ct" data-v="${t}" aria-pressed="${setup.t==t}">${t||L('بلا حد','بلا حد')}</button>`).join('')}</div>`:''}
${(s.opts||[]).map(([k,t])=>`<label class="ck"><input type="checkbox" id="co-${k}" ${setup.o[k]?'checked':''}>${L2(t)}</label>`).join('')}<button class="pri xl" data-a="cgo">${L('فتّ الورق','ابدأ')}</button></div>`,Views.cards)};
document.addEventListener('input',e=>{let m;if(setup&&(m=/^cp(\d+)$/.exec(e.target.id)))setup.p[m[1]]=e.target.value});
document.addEventListener('change',e=>{let m;if(setup&&(m=/^co-(\w+)$/.exec(e.target.id)))setup.o[m[1]]=e.target.checked;if(e.target.id=='fc'){cg.c=e.target.value;Core.again()}});
A.cpd=i=>{setup.p.splice(+i,1);Core.again()};A.cpa=()=>{setup.p.push('لاعب '+(setup.p.length+1));Core.again()};A.ct=t=>{setup.t=+t;Core.again()};
A.cgo=()=>{cg={...setup,p:setup.p.map((n,i)=>n.trim()||'لاعب '+(i+1)),r:[]};setup=null;tally.set(cg);sheet()};
A.cres=()=>sheet();
const totals=g=>g.p.map((_,i)=>g.r.reduce((s,r)=>s+r.r[i],0));
function winner(g){const s=SYS[g.k],t=totals(g),low=s.low||g.o.low;
 if(s.trix)return g.kd>=20?t.indexOf(Math.max(...t)):-1;
 if(!g.t||!g.r.length)return -1;
 if(s.pairs){for(const i of t.map((v,i)=>[v,i]).sort((a,b)=>b[0]-a[0]).map(x=>x[1]))if(t[i]>=g.t&&t[(i+1)%4]+t[(i+3)%4]>0)return i;return -1}
 const m=Math.max(...t);if(m<g.t)return -1;const x=low?Math.min(...t):m;return t.filter(v=>v==x).length>1?-1:t.indexOf(x)}
let err='';
const sheet=()=>{err='';Core.show(()=>L2(SYS[cg.k].n)+(cg.t?` ${L('لـ','حتى')} ${cg.t}`:''),()=>{const s=SYS[cg.k],t=totals(cg);
 if(s.trix)cg.kd=cg.r.reduce((n,r)=>n+(r.cx?4:1),0);const w=winner(cg);const best=(s.low||cg.o.low)?Math.min(...t):Math.max(...t);
 return `${w>=0?`<div class="won">${s.pairs?`${esc(cg.p[w])} و${esc(cg.p[(w+2)%4])}`:esc(cg.p[w])}: ${L('ربحانين! الشاي ع حساب الباقي.','الفائز!')}</div>`:''}
<div class="tot" style="--n:${cg.p.length}">${cg.p.map((n,i)=>`<div class="${cg.r.length&&t[i]==best?'lead':''}"><span>${esc(n)}</span><b dir="ltr">${t[i]}</b></div>`).join('')}</div>
${s.trix?`<p class="worth">${L('لعبتوا','لُعب')} ${Math.min(20,cg.kd)} ${L('من 20 عقد (4 ممالك)','من 20 عقداً (4 ممالك)')}</p>`:''}
<form id="cf" class="cform">${s.form(cg)}<p class="err" id="cerr">${err}</p><button class="pri xl">${L('سجّل الدور','سجّل الجولة')}</button></form>
<div class="scroll"><table><thead><tr><th>#</th>${cg.p.map(n=>`<th>${esc(n)}</th>`).join('')}<th></th></tr></thead><tbody>${cg.r.map((r,i)=>`<tr><td>${i+1}${r.l?`<small>${esc(r.l)}</small>`:''}</td>${r.r.map(v=>`<td dir="ltr" class="${v<0?'neg':''}">${v}</td>`).join('')}<td><button data-a="crd" data-v="${i}" aria-label="${L('امحي الدور','حذف الجولة')} ${i+1}">×</button></td></tr>`).reverse().join('')||`<tr><td colspan="${cg.p.length+2}">${L('لسا ما في أدوار. يلا وزّعوا!','لا توجد جولات بعد.')}</td></tr>`}</tbody></table></div>
<div class="row"><button data-a="cagain">${L('لعبة جديدة بنفس الناس','لعبة جديدة بنفس اللاعبين')}</button></div>`},Views.cards)};
document.addEventListener('submit',e=>{if(e.target.id!='cf')return;const o=SYS[cg.k].calc(cg);if(o.e){$('#cerr').textContent=o.e;Core.snd('no');return}cg.r.push({r:o.r,l:o.l,cx:$('#fc')?.value=='cx'});tally.set(cg);Core.snd('ok');Core.again();const w=winner(cg);if(w>=0){Core.snd('win');$('#panel').scrollTop=0}});
A.crd=i=>{cg.r.splice(+i,1);tally.set(cg);Core.again()};
let ca=0;A.cagain=(v,b)=>{if(cg.r.length&&Date.now()-ca>3000){ca=Date.now();b.textContent=L('متأكد؟ بينمحى كلشي','متأكد؟ سيُحذف كل شيء');return}cg.r=[];tally.set(cg);Core.again()};
