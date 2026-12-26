// ---------- صندوق الاقتراحات: بيوصل لصاحب القهوة، بلا حساب ولا إيميل ----------
(()=>{
const KINDS=[['game',['لعبة جديدة','لعبة جديدة']],['q',['سؤال أو مثل','سؤال أو مثل']],['bug',['في شي خربان','خلل في الموقع']],['idea',['فكرة تانية','فكرة أخرى']]];
const HINT={game:['شو اللعبة وكيف بتنلعب؟','ما اللعبة وكيف تُلعب؟'],q:['اكتب السؤال وجوابه الصح','اكتب السؤال وإجابته الصحيحة'],bug:['وين كنت، وشو صار معك؟','أين كنت وماذا حدث؟'],idea:['احكيلنا شو ببالك','أخبرنا بفكرتك']};
let k='game',txt='',by='',st='';
Views.box=()=>{if(st=='done')st='';Core.show(()=>L('صندوق الاقتراحات','صندوق الاقتراحات'),()=>st=='done'
?`<div class="card"><div class="big">${L('وصلت! يسلمو إيديك.','وصل اقتراحك، شكراً لك!')}</div><p>${L('رح تبيّن ع GitHub بعد شوي. الشاي عنّا المرة الجاي.','سيظهر على GitHub بعد قليل.')}</p><button class="pri xl" data-a="bxn">${L('عندي كمان وحدة','اقتراح آخر')}</button></div>`
:`<form id="bxf" class="setup"><h2>${L('شو ناقص القهوة؟','ماذا ينقص المقهى؟')}</h2><div class="chips" role="group">${KINDS.map(([v,n])=>`<button type="button" data-a="bxk" data-v="${v}" aria-pressed="${k==v}">${L2(n)}</button>`).join('')}</div>
<textarea id="bxt" maxlength="800" rows="4" required aria-label="${L('اقتراحك','اقتراحك')}" placeholder="${L(...HINT[k])}">${esc(txt)}</textarea>
<label>${L('اسمك (إذا بدك)','اسمك (اختياري)')} <input id="bxb" maxlength="30" autocomplete="off" value="${esc(by)}"></label>
<p class="err" role="status">${st=='err'?L('ما وصلت. جرّب كمان شوي.','لم يصل الاقتراح، حاول بعد قليل.'):st=='many'?L('شوي شوي! بعتت كتير، ارجعلنا بعد ساعة.','أرسلت كثيراً، حاول بعد ساعة.'):''}</p>
<p class="bxp">${L('اقتراحك واسمك بيبيّنوا للكل ع صفحة المشروع بـGitHub. لا تكتب رقمك ولا شي خاص.','يظهر اقتراحك واسمك للجميع في صفحة المشروع على GitHub، فلا تكتب معلومات خاصة.')}</p><button class="pri xl" ${st=='wait'?'disabled':''}>${st=='wait'?L('عم تنبعت…','يُرسل…'):L('ابعتها','أرسل')}</button></form>
<div class="card bxg"><b>${L('بتعرف تبرمج أو ترسم بكسل؟','هل تجيد البرمجة أو رسم البكسل؟')}</b><p>${L('كود القهوة مفتوح للكل. فوت وساعدنا.','شيفرة الموقع مفتوحة للجميع، شاركنا.')}</p><a class="btn" href="https://github.com/ADH787/ahwet-el-sham" target="_blank" rel="noopener noreferrer">${L('شارك ع GitHub','شارك على GitHub')}</a></div>`)};
A.bxk=v=>{k=v;Core.again()};A.bxn=()=>{st='';Core.again()};
document.addEventListener('input',e=>{if(e.target.id=='bxt')txt=e.target.value;if(e.target.id=='bxb')by=e.target.value});
document.addEventListener('submit',async e=>{if(e.target.id!='bxf')return;e.preventDefault();if(st=='wait'||!txt.trim())return;st='wait';Core.again();
  try{const r=await fetch('/suggest',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({k,txt:txt.trim(),by:by.trim()})});st=r.status==429?'many':r.ok?'done':'err'}catch{st='err'}
  if(st=='done'){txt='';Core.snd('ok')}else Core.snd('no');if(Core.open=='box')Core.again()});
// الرسومات والكلام ما بينسحبوا ولا بينتسخوا، إلا جوّا خانات الكتابة
const field=e=>e.target.closest?.('input,textarea');
for(const n of ['contextmenu','copy','cut','dragstart','selectstart'])document.addEventListener(n,e=>{if(!field(e))e.preventDefault()});
// بلا تكبير بالأصابع
for(const n of ['gesturestart','gesturechange'])document.addEventListener(n,e=>e.preventDefault(),{passive:false});
document.addEventListener('touchmove',e=>{if(e.touches.length>1)e.preventDefault()},{passive:false});
document.addEventListener('wheel',e=>{if(e.ctrlKey)e.preventDefault()},{passive:false});
// الإطار حوالين الزر بيبيّن بس للي عم يتنقّل بالكيبورد
const tab=v=>document.documentElement.classList.toggle('tab',v);
addEventListener('keydown',e=>{if(e.key=='Tab')tab(true)},true);addEventListener('pointerdown',()=>tab(false),true);
})();
