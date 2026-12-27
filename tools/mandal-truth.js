// node tools/mandal-truth.js [كم مرة لكل واحد] [اسم: بيطبع اللعبة كلها]
// لاعب مستقل: أجوبته مكتوبة بالإيد من المعرفة العامة، مو من بيانات المحرّك. اللي مو مذكور = لأ، وبعد / = ما بعرف
const T={
'دريد لحام':'R w- liv sy act com wr dir sham xghw xkhr b50 mous- / tvh old n xegy d10 wrl fam mar',
'تيم حسن':'R liv sy act n b70 xleb xegy xhis mar / sahel sham com wrl dub mous',
'سلافة معمار':'R w liv sy act n b70 xleb mar xspt / sham xhis xbab com',
'قصي خولي':'R liv sy act n b70 xleb xegy xhis / sahel xspt mar com sham',
'باسم ياخور':'R liv sy act com n b70 xday xkhr xspt tvh xhis / hom xegy mar dir xleb sham',
'أيمن رضا':'R liv sy act com xspt / n sham b69 b70 xleb tvh xbab',
'جورج وسوف':'R liv sy sing tarab b69 abr / hom sahel mus wrl xegy n',
'أصالة نصري':'R w liv sy sing abr sham fam mar b69 xegy opp / n tarab wrl b70',
'نزار قباني':'R sy wr poet sham abr b50 dip / pol d10 wrl fr c19 xegy',
'بشار الأسد':'R liv sy pol pres asd n sci doc sham reg abr b69 bad wrl / mil war sahel eng',
'حافظ الأسد':'R sy pol pres asd war mil sahel coup reg wrl b50 bad / sham old n abr',
'أحمد الشرع':'R liv sy pol pres war gov opp n b70 wrl taf / sham abr rel b85 mil',
'صلاح الدين الأيوبي':'R war roy med cru wrl sham / rel sy pol abr hal',
'عمر السومة':'R liv sy spt ball fwd gul jaz n b85 abr / wrl b70',
'فيصل القاسم':'R liv sy tvh jrn taf abr opp n b69 / uni wr doc pol',
'مكسيم خليل':'R liv sy act n b70 opp xleb mar abr / xspt sham xhis com dub',
'كاريس بشار':'R w liv sy act n b70 xleb xspt / hom jaz xmry xhis com mar',
'أبو شهاب':'sy bab lead war mous shop / trb old cpl',
'جودة أبو خميس':'sy day com bad cpl / old shop mous',
'النمس':'sy bab com bad / trb shop cop mous',
'محمد الماغوط':'R sy wr poet com ham b50 / sham nov jrn opp abr old',
'زنوبيا':'R w sy roy war anc tad wrl pol / kil emp',
'خالد بن الوليد':'R war med hom rel wrl / roy pol sy sham',
'رفعت الأسد':'R sy pol war mil asd reg bad sahel abr b50 / liv d10 opp coup sham',
'أسعد الشيباني':'R liv sy pol min fmn gov n opp b85 jaz / abr dip war rel b70',
'رشيد عساف':'R liv sy act xhis xkhr / com sham b69 b50 mous xbab n',
'ستيف جوبز':'R dsc wrl abr biz n shop hom b69 d10 / sci eng yng',
'أيمن زيدان':'R liv sy act com fam xhis xegy b69 / dir sham tvh n mar xbab',
'غوار الطوشة':'sy com ghw bad trb / sing shop mous',
'باراك أوباما':'R liv pol fgn wrl pres abr b69 / wr law opp n',
'فلاديمير بوتين':'R liv pol fgn wrl pres abr / b69 bad n war pm mil b50',
'رجب طيب أردوغان':'R liv pol fgn wrl pres abr b69 / opp pm n war',
'ستيفان دي ميستورا':'R liv pol fgn dip abr b50 / wrl n min',
'هادي العبد الله':'R liv sy jrn opp n b85 b70 / hr tvh hom idl wrl',
'رياض فريد حجاب':'R liv sy pol pm opp n jaz dfc / min reg b69 abr',
'جورج صبرة':'R liv sy pol opp / n sham b50 wr abr',
'رياض الأسعد':'R liv sy war mil opp fsa dfc n b69 / idl abr',
'يوسف العظمة':'R sy war mil pol min fr sham kil yng c19 / b50 trb mous'};
const fs=require('fs'),D=__dirname+'/../js/',Rd=f=>fs.readFileSync(D+f,'utf8');
const {Mandal:M,MANDAL}=new Function(Rd('data-mandal.js')+Rd('mandal-wiki.js')+Rd('mandal-sm.js')+Rd('mandal.js')+';return{Mandal,MANDAL}')();M.setup([]);
const {post,next,ready,lost,val,TQ,C}=M,XS=MANDAL.X.split('|');{const o={};XS.forEach((x,i)=>o[x]=i);MANDAL.SX.split('|').forEach(x=>{if(o[x]==null)XS.push(x)})}const XS2=XS;
const names=new Set(C.map(c=>c.k)),cl=t=>t.replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/[^\u0621-\u064A ]/g,'').replace(/(^| )ال(?=..)/g,'$1').replace(/ +/g,' ').trim();
const miss=new Set;for(const l of (MANDAL.T+'\n'+Object.values(MANDAL.G).map(x=>'|'+x).join('\n')).trim().split('\n'))for(const x of l.split('|')[1].split(','))if(!names.has(cl(x.replace('?',''))))miss.add(x);console.log('أسماء مو موجودة:',[...miss].join('، '));
const only=process.argv[3],NR=+process.argv[2]||4;let ok=0,all=0,qs=0,fg=0;
for(const [n,t] of Object.entries(T)){if(only&&!n.includes(only))continue;const c=C.find(x=>x.n==n);if(!c){console.log('مو موجود',n);continue}const[y,m='']=t.split('/').map(x=>x.trim().split(' ')),Y=new Set(y),D_=new Set(m);let res=[];
 for(let k=0;k<NR;k++){const s={a:[],no:[],at:0},lg=[];let out='LOST';for(let i=0;i<70;i++){if(lost(s))break;if(!ready(s)){const q=next(s);if(q){let a;if(q[0]=='#')a=C[+q.slice(1)]==c?'y':'n';else if(q[0]=='@')a=c.x.includes(+q.slice(1))?'y':XS2[+q.slice(1)]?.[0]=='n'?'n':'d';else a=Y.has(q)?'y':D_.has(q)?(Math.random()<.5?'d':Math.random()<.5?'p':'u'):'n';if(q!='R'&&Math.random()<.04)a=a=='y'?'n':'y';s.a.push([q,a]);const p=post(s);lg.push(s.a.length+' '+(q[0]=='#'?'#'+C[+q.slice(1)].u:q[0]=='@'?'@'+XS[+q.slice(1)]:MANDAL.Q[q][0])+' '+a+' | '+p.slice(0,3).map(x=>x.c.n+' '+(x.p*100|0)).join('، ')+' un'+(p.un*100|0));continue}}const P=post(s)[0];lg.push('GUESS '+P.c.n);if(P.c==c){out=s.no.length+1;break}s.no.push(P.k);s.at=s.a.length}
 all++;if(out!='LOST')ok++;if(out==1)fg++;qs+=s.a.length;res.push(out+'/'+s.a.length);if(only&&k==0)console.log(lg.join('\n'))}console.log(n,res.join(' '))}
console.log('عرف',(ok*100/all).toFixed(0)+'%','من أول حزر',(fg*100/all).toFixed(0)+'%','أسئلة',(qs/all).toFixed(1));
