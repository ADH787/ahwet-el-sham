// ---------- بلد القهوة: نفس القهوة ونفس الألعاب، بس بحلّة كل بلد. الصور من tools/themes.js ----------
const Town=(()=>{
const T={ // الاسم، شو بتشوف، ترحيب أبو صطيف (سوري دايماً)، لونين ورا الألعاب
sham:[['الشام','دمشق'],['حجر أبلق وياسمين','حجر أبلق وياسمين'],'رجعنا ع الشام! ريحة الياسمين لحالها بتكفّي.','#0c5c68','#083844'],
halab:[['حلب','حلب'],['القلعة وحجر أشهب','القلعة والحجر الأشهب'],'أهلين خيّو! الكبّة عنّا أنواع، نقّي نوعك.','#4a4436','#3a3428'],
homs:[['حمص','حمص'],['حجر أسود وجامع خالد','الحجر الأسود وجامع خالد بن الوليد'],'أهلين! اليوم الأربعا… عنّا كل يوم أربعا.','#34344a','#1c1c28'],
hama:[['حماة','حماة'],['النواعير ع العاصي','النواعير على العاصي'],'سامعين هالصوت؟ هي الناعورة، مو ضهر أبو صطيف.','#1c4a40','#123830'],
sahel:[['الساحل','الساحل'],['أرواد والبحر وشبك الصيد','أرواد والبحر وشباك الصيد'],'يا ميت هلا! السمك طازة، والبحر ع الحساب.','#0c4c6c','#083850'],
idlib:[['إدلب','إدلب'],['زيتون وقلب لوزة','الزيتون وكنيسة قلب لوزة'],'أهلين! الزيت من عنّا، والخبز عليكن.','#3c4c2c','#2c3a20'],
tadmor:[['تدمر','تدمر'],['عواميد وغروب ونخيل','أعمدة وغروب ونخيل'],'أهلا بضيوف زنوبيا! لا تتّكوا ع العواميد.','#6c3c20','#4c2816'],
horan:[['حوران وجبل العرب','حوران وجبل العرب'],['مسرح بصرى وحجر بازلت','مسرح بصرى وحجر البازلت'],'يا هلا بالنشامى! المليحي ع النار.','#3a2838','#281c28'],
qalamoun:[['معلولا','معلولا'],['بيوت زرقا فوق بعضها','بيوت زرقاء متراكبة على الصخر'],'أهلا وسهلا! اطلعوا شوي شوي، الدرج طويل.','#285878','#1c4058'],
furat:[['الفرات والجزيرة','الفرات والجزيرة'],['الجسر المعلّق وبيوت طين','الجسر المعلّق وبيوت الطين'],'هلا بيكم عيوني! الشاي تقيل والفرات قدّامكم.','#5c3424','#40241a']};
let id=store.get('town','sham');if(!T[id])id='sham';
const file=k=>(k=='sham'?'art/cafe.png':`art/cafe-${k}.png`)+VER,art=()=>file(id);
const paint=()=>{const s=document.documentElement.style,[,,,a,b]=T[id];if(id=='sham'){for(const v of ['--art','--pa','--pb','--pc','--pd'])s.removeProperty(v);return}
  s.setProperty('--art',`url(${new URL(art(),location.href.split('#')[0])})`);s.setProperty('--pa',a+'f2');s.setProperty('--pb',a+'d9');s.setProperty('--pc',b+'b8');s.setProperty('--pd',a)};
paint();
// ضيف بسهرة: بيشوف بلد صاحب السهرة، وبلده المحفوظ ما بيتغيّر
const as=k=>{const n=k&&T[k]?k:store.get('town','sham'),m=T[n]?n:'sham';want='';if(m==id)return;id=m;paint();Core.hud();Cafe.draw()};
let want='';
A.town=k=>{if(!T[k])return;if(k==id&&!want){A.view('walk');return}want=k;$$('.town button').forEach(b=>b.classList.toggle('ld',b.dataset.v==k));
  const im=new Image();im.onload=()=>{if(want!=k)return;want='';id=k;store.set('town',k);paint();Core.hud();Cafe.draw();Core.snd('ok');Room.moved();
    if(Core.open=='town'){A.view('walk');setTimeout(()=>Cafe.say(T[k][2]),500)}};
  im.onerror=()=>{if(want!=k)return;want='';$$('.town .ld').forEach(b=>b.classList.remove('ld'));Core.toast(L('ما قدرنا نوصل لهالبلد. جرّب كمان شوي.','تعذّر تحميل الصورة، حاول بعد قليل.'))};im.src=file(k)};
return{as,art,waiter:i=>WAITER[id][i],id:()=>id,name:()=>L2(T[id][0]),hi:()=>id=='sham'?null:T[id][2],
 view:()=>Core.show(()=>L('بلد القهوة','مدينة المقهى'),()=>`<p class="townp">${L('نفس القهوة ونفس الألعاب، وين بدك تفتحها اليوم؟','المقهى نفسه والألعاب نفسها، أين تريد أن تفتحه اليوم؟')}</p><div class="town">${Object.entries(T).map(([k,[n,d]])=>`<button data-a="town" data-v="${k}" aria-pressed="${k==id}"><img src="art/t-${k}.png${VER}" alt="" width="150" height="112"><b>${L2(n)}</b><span>${L2(d)}</span></button>`).join('')}</div>${Ram.toggle()}${langBar()}`)}})();
