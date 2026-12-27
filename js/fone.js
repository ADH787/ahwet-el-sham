// ---------- التلفون الخربان: جملة، رسمة، حزورة، رسمة… وبالآخر منشوف شو صار فيها ----------
// ع جهاز واحد هون، وأونلاين بـroom.js. النكات بتضل سورية
const Fone=(()=>{
const IDEAS=`تيتا عم تلعب فوتبول|جمل راكب سرفيس|أبو صطيف واقع بالبحرة|بسينة لابسة طربوش|عريس هربان من العرس|بطيخة عم تسوق دراجة|جدّي نايم ع السطح|كبة طايرة بالسما|دجاجة عم تعطي درس|حمار عم يقرا جريدة|شاورما بتمشي ع رجلين|نملة شايلة براد|ناعورة عم تاكل بوظة|تنين عم يشوي كباب|فيل ع بلكون الجيران|سمكة عم تشرب شاي|خاروف بصالون الحلاقة|بيّاع بوظة بالتلج|رجل فضاء بسوق الحميدية|ديك عم يصيّح بالتلفون|برغوت عم يرقص دبكة|صرصور لابس قبقاب|ختيار ع سكيت بورد|أركيلة عم تنفخ فقاعات|بقرة عم تنشر غسيل|قرد عم يبيع موز|عروس راكبة طنبر|حرامي عم يسرق مكدوس|طبيب عم يعالج شجرة|سوبرمان عم يستنّى المي|قاضي نايم بالمحكمة|زرافة بتاكسي أصفر|بومة لابسة نضارات|شيف وقعت الطنجرة ع راسه|حلزون بسباق سيارات|أم عم ترمي شحاطة|روبوت عم يعمل قهوة|شبح خايف من البسينة|قلعة حلب من بوظة|تمساح عند طبيب الأسنان|بطة عم تقطع الشارع|ولد مخبّى بالخزانة|حوت ببحيرة صغيرة|معلمة عم تطير بشمسية|رجل تلج ع البحر|نحلة عم تلمّ مشمش|سلحفاة عم توصّل بيتزا|ضفدع عم يغنّي ع المسرح|جزرة هربانة من أرنب|باص مليان خواريف`.split('|');
const three=()=>shuffle(IDEAS).slice(0,3),kind=s=>s==0?'w':s%2?'d':'g';
const same=(a,b)=>{const f=s=>String(s).replace(/[ًٌٍَُِّْـ]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/\bال/g,'').replace(/[^ء-ي0-9a-z]+/gi,' ').trim();return !!f(a)&&f(a)==f(b)};
// صفحة وحدة من الدفتر
const entry=(e,who,like='')=>`<li class="fe_ ${e.k=='d'?'d':''}"><p>${who} ${e.k=='w'?L('كتب:','كتب:'):e.k=='d'?L('رسم:','رسم:'):L('حزر:','خمّن:')}</p>${e.k=='d'?(e.v?Pad.img(e.v,L('رسمة','رسمة')):`<div class="pimg none">${L('لوحة فاضية…','لوحة فارغة…')}</div>`):`<b>${esc(e.v||'…')}</b>`}${like}</li>`;
const ask=(k,o)=>k=='w'?`<div class="card"><div class="big">${L('اكتب جملة تنرسم','اكتب جملة ليرسمها غيرك')}</div><p>${L('كل ما كانت أغرب كان أحلى.','كلما كانت أغرب كان أفضل.')}</p></div><form id="fnf" class="row"><input id="fnw" maxlength="60" autocomplete="off" enterkeyhint="send" placeholder="${o.sg[0]}" aria-label="${L('جملتك','جملتك')}"><button class="pri">${L('تمام','تأكيد')}</button></form><p class="worth">${L('ما طلع معك شي؟ خود وحدة:','تحتاج فكرة؟')}</p><div class="chips fsg">${o.sg.map(x=>`<button data-a="fns" data-v="${esc(x)}">${esc(x)}</button>`).join('')}</div>`
 :k=='d'?`<div class="fnt"><small>${L('ارسم، بلا ولا حرف:','ارسم دون أي حرف:')}</small><b>${esc(o.w)}</b></div>${Pad.html()}<button class="pri xl" data-a="fnd">${L('خلصت الرسمة','أنهيت الرسم')}</button>`
 :`<div class="fnt"><b>${L('شو هاد؟','ما هذا؟')}</b></div>${o.p?Pad.img(o.p,L('رسمة اللي قبلك','رسمة اللاعب السابق')):`<div class="pimg none">${o.wait?L('عم توصل الرسمة…','الرسمة في الطريق…'):L('اللوحة فاضية! احزر ع كيفك.','اللوحة فارغة! خمّن ما تشاء.')}</div>`}<form id="fnf" class="row"><input id="fnw" maxlength="60" autocomplete="off" enterkeyhint="send" placeholder="${L('اكتب شو شايف','اكتب ما تراه')}" aria-label="${L('حزورتك','تخمينك')}"><button class="pri">${L('ابعت','أرسل')}</button></form>`;

// ===== ع نفس الجهاز: التلفون بيلفّ =====
let G=null,n=store.get('fnn',4),doc=null;
const nm=i=>`<i class="rp" style="--c:${COLORS[i%6]}">${L('لاعب','لاعب')} ${i+1}</i>`,back=()=>{G=null;Views.stage()};
A.fone=()=>{Core.stop();G=null;Core.show(()=>L('التلفون الخربان','الهاتف المعطّل'),()=>`<div class="play"><div class="card"><div class="big">${L('جملة بتصير رسمة، والرسمة بتصير جملة تانية!','جملة تصبح رسمة، والرسمة تصبح جملة أخرى!')}</div><p>${L('الأول بيكتب، التاني بيرسم، التالت بيحزر من الرسمة بس، والرابع بيرسم الحزورة… وبالآخر منشوف وين وصلت.','يكتب الأول، ويرسم الثاني، ويخمّن الثالث من الرسمة فقط، ثم تُرسم التخمينات… وفي النهاية نرى ما حدث.')}</p></div>
<div class="duo"><div class="card fnc"><h2>${L('كل واحد ع تلفونه','كل واحد على هاتفه')}</h2><p>${L('أحلى شي: الكل بيرسم سوا، وبالآخر دفتر لكل واحد. من 3 لـ12.','يرسم الجميع معاً، ولكل لاعب دفتر. من 3 إلى 12.')}</p><button class="pri xl" data-a="go" data-v="maj">${L('افتح سهرة','افتح سهرة')}</button></div>
<div class="card fnc"><h2>${L('ع هالجهاز','على هذا الجهاز')}</h2><div class="chips" role="group" aria-label="${L('كم واحد؟','عدد اللاعبين')}">${[3,4,5,6,7,8].map(k=>`<button data-a="fnn" data-v="${k}" aria-pressed="${k==n}">${k}</button>`).join('')}</div><button class="xl" data-a="fngo">${L('منمرّق التلفون لبعض','نمرّر الهاتف')}</button></div></div></div>`,back)};
A.fnn=v=>{n=+v;store.set('fnn',n);Core.again()};
A.fngo=()=>{G={s:0,b:[],sg:three(),st:'pass'};step()};
const step=()=>{const g=G,k=kind(g.s);if(g.st=='ask'&&k=='d'){doc=Pad.doc();Pad.use(doc,()=>{})}
  Core.show(()=>L('التلفون الخربان','الهاتف المعطّل'),()=>{if(!G)return'';
    if(g.st=='pass')return `<div class="play"><div class="card"><small>${g.s+1} / ${n}</small><div class="big">${g.s?L('عطي التلفون لـ','أعطِ الهاتف لـ'):L('التلفون مع','الهاتف مع')} ${L('لاعب','اللاعب')} ${g.s+1}</div><p>${L('والباقي ما يتطلّعوا!','وعلى الباقين ألا ينظروا!')}</p></div><button class="pri xl" data-a="fnr">${L('أنا هون، ورجيني','أنا جاهز')}</button></div>`;
    if(g.st=='ask')return `<div class="play fnp k_${k}">${ask(k,{sg:g.sg,w:g.b.at(-1)?.v,p:g.b.at(-1)?.v})}</div>`;
    return `<div class="play">${album(g.b.slice(0,g.r),(e,i)=>nm(i))}${g.r<g.b.length?`<button class="pri xl" data-a="fnm">${L('وبعدين؟','ثم ماذا؟')}</button>`:`<p class="worth">${same(g.b[0].v,g.b.filter(e=>e.k!='d').at(-1).v)?'وصلت متل ما هي! يا سلام، ولا التلفون الأرضي.':'من وين لوين! هيك بيصير لما أم زكي بتنقل الحكي.'}</p><button class="pri xl" data-a="fngo">${L('كمان مرة','مرة أخرى')}</button>`}</div>`},back)};
const album=(l,w,like)=>`<ol class="fnb">${l.map((e,i)=>entry(e,w(e,i),like?.(e,i))).join('')}</ol>`;
const low=()=>{const e=$('.fnb')?.lastElementChild;e?.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
const save=v=>{G.b.push({k:kind(G.s),v});G.s++;Core.snd('ok');if(G.s>=n){G.st='end';G.r=1}else G.st='pass';step()};
A.fnr=()=>{G.st='ask';step()};A.fnm=()=>{G.r++;Core.again();low()};
// الأزرار مشتركة: بالسهرة room.js بياخدها
let hook=null;const sub=v=>{v=String(v||'').replace(/\s+/g,' ').trim().slice(0,60);if(!v)return Core.toast(L('اكتب شي أول','اكتب شيئاً أولاً'));if(Core.open=='room')return hook?.(v);if(G?.st=='ask'&&kind(G.s)!='d')save(v)};
A.fns=v=>sub(v);A.fnd=()=>{if(Core.open=='room')return hook?.();if(G?.st!='ask')return;if(Pad.empty(doc))return Core.toast(L('اللوحة لسا فاضية!','اللوحة ما زالت فارغة!'));save(Pad.enc(doc))};
document.addEventListener('submit',e=>{if(e.target.id=='fnf'){e.preventDefault();sub($('#fnw').value)}});
return{IDEAS,three,kind,same,ask,album,low,on:f=>hook=f}})();
