// ---------- ضامة: اللوح، ومندخّلها مع باقي ألعاب الطاولة (js/more-games.js) ----------
XE.Dama=Dama;
(()=>{let sel=null;const T=['#d8283c','#102450'];
const pc=(v,cls='',st='')=>{const q=(v-1)%2,D=q?['#fff6dc','#d8ccb0','#a89880']:['#c02838','#8c1430','#5c0c24'];return `<svg class="dmp ${cls}" ${st} viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path fill="#140c1c" d="M5 1h6v1h2v1h1v2h1v6h-1v2h-1v1h-2v1H5v-1H3v-1H2v-2H1V5h1V3h1V2h2z"/><path fill="${D[0]}" d="M5 2h6v1h2v2h1v5h-1v2h-2v1H5v-1H3v-2H2V5h1V3h2z"/><path fill="${D[2]}" d="M2 10h1v1h1v1h1v1h6v-1h1v-1h1v-1h1v1h-1v2h-2v1H5v-1H3v-2H2z"/><path fill="${D[1]}" d="M6 4h4v1h1v1h1v3h-1v1h-1v1H6v-1H5V9H4V6h1V5h1z"/>${v>2?'<path fill="#140c1c" d="M4 4h1v1h1v1h1V4h2v2h1V5h1V4h1v6H4z"/><path fill="#ffcc33" d="M5 6h1v1h1V5h2v2h1V6h1v3H5z"/>':`<path fill="${D[0]}" d="M7 6h2v1h1v1H9v1H7V8H6V7h1z"/>`}</svg>`};
const html=(v,me,nm,act,more)=>{const b=[...v.b].map(Number),mine=me>=0&&v.turn==me&&v.ph=='play',fl=me==1&&!v.loc,st=mine?Dama.steps(b,me,v.at??null,v.ld??null):[],from=new Set(st.map(m=>m[0]));
  if(v.at!=null&&mine)sel=v.at;else if(sel!=null&&!from.has(sel))sel=null;if(from.size==1&&mine)sel=[...from][0];const to=new Set(st.filter(m=>m[0]==sel).map(m=>m[1])),cap=st[0]?.[2]>=0,l=v.last,n=p=>b.filter(x=>x&&(x-1)%2==p).length;
  const pl=p=>`<div class="pl ${v.turn==p&&v.ph!='over'?'on':''}">${pc(p+1)}${Look.av(nm[p],'sm')}<b>${esc(nm[p])}</b><span>${L('أكل','أكل')} ${16-n(1-p)}</span></div>`;
  const cell=i=>{const x=b[i],k=to.has(i),f=from.has(i)&&sel!==i;return `<button class="${((i>>3)+i)%2?'a_':''} ${sel===i?'sel':''} ${k?'to':''} ${f?(cap?'must':'can'):''} ${l&&(l.f==i||l.t==i)?'lst':''} ${l&&l.h==i?'hit':''}" data-a="${f||k?'dmc':''}" data-v="${act}|${i}" ${f||k?'':'tabindex="-1"'} aria-label="${L('خانة','خانة')} ${(i&7)+1}-${8-(i>>3)}${x?' '+esc(nm[(x-1)%2]):''}">${x?pc(x):''}</button>`};
  const ord=[...Array(64).keys()];if(fl)ord.reverse();
  return `<div class="dm_">${pl(fl?0:1)}<div class="dmb"><div>${ord.map(cell).join('')}</div></div>${pl(fl?1:0)}<div class="ctl"><p role="status">${v.ph=='over'?(v.w<0?L('تعادل! ولا واحد فيكن رضي يخسر.','تعادل!'):v.w==me&&!v.loc?L('ربحت! أبو صطيف عم يعيد العدّ.','فزت!'):`${esc(nm[v.w])} ${L('ربح! صحتين.','فاز!')}`):mine?(cap?(v.at!=null?L('كمّل الأكل!','تابع الأكل!'):L('في أكل، وإجباري تاكل!','الأكل إلزامي!')):L('دورك','دورك')+(v.loc?`، ${esc(nm[v.turn])}`:'')):`${L('الدور ع','الدور على')} ${esc(nm[v.turn])}…`}</p>${v.ph=='over'?`<div class="row">${more}</div>`:''}</div></div>`};
A.dmc=v=>{const[act,i]=v.split('|'),k=+i,c=$(`.dmb [data-v="${v}"]`);if(!c)return;if(c.classList.contains('to')){const s=sel;sel=null;A[act](s+','+k)}else{sel=sel===k?null:k;Core.snd('wood');Core.open=='room'?Room.again():Core.again()}};
const rules=()=>`<details class="urr"><summary>${L('كيف منلعب؟','كيف نلعب؟')}</summary><ul>${[['الحجر بيمشي خانة لقدّام أو ع الجنب، دغري. ما في ورب وما في رجعة.','يتحرك الحجر خطوة إلى الأمام أو الجانبين، لا قطرياً ولا إلى الخلف.'],['بتاكل بالنطّ فوق حجر خصمك إذا وراه فاضي. والأكل إجباري، ولازم تاكل أكتر عدد فيك تاكله.','تأكل بالقفز فوق حجر الخصم إلى خانة فارغة خلفه. الأكل إلزامي ويجب اختيار الأكثر.'],['وصلت لآخر صف؟ صار ضامة: بيمشي قد ما بدّه بالأربع جهات.','من يبلغ الصف الأخير يصبح ضامة ويتحرك أي مسافة في الاتجاهات الأربعة.'],['اللي ما بيضلّ عنده حجار أو ولا حركة بيخسر.','يخسر من لا تبقى له أحجار أو حركات.']].map(r=>`<li>${L(...r)}</li>`).join('')}</ul></details>`;
XG.DEF.dama={E:Dama,html,rules,room:'tawla',t:['ضامة','ضامة']};
A.dama=()=>{sel=null;XG.intro('dama',['ضامة؟ حضّر حالك، من أيام المدرسة ما حدا غلبني. إلا أم زكي.','لعبة ذكاء قديمة: 16 حجراً لكل لاعب، والحركة مستقيمة.'],[['2:1:4',['ضد أبو صطيف','ضد أبو صطيف'],['عم يلعب ع مهله وعينه عليك','مستوى قوي']],['2:1:2',['ضد أبو صطيف النعسان','ضد أبو صطيف النعسان'],['لسا ما شرب قهوته','مستوى سهل']],['2:2:4',['تنين ع نفس الجهاز','لاعبان على جهاز واحد'],['كل واحد بدوره','بالتناوب']]])};
ICO.dama=`wwbwwbww
wrrbwkkw
wrrwbkkw
bbwwwwbb
wwbbbbww
wkkwwrrw
wkkbwrrw
wwbwwbww`;
})();
