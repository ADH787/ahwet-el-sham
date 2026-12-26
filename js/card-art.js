// ---------- رسم ورق الشدّة. كل رسمة نصها اليسار بس، والنص التاني مراية ----------
// C وD لون التياب حسب النوع، والباقي من ألوان PAL
const CardArt=(()=>{
const ART={
k:`......y..y
......yy.y
......yyyy
......yryy
.....kkkkk
.....kssss
....lksLLs
....lkskks
....lkssss
....kksssn
....klllll
....klllkk
....kkllll
..kkCkllll
.kCCCCklll
kCCCyCCkll
kCCCyCCCkl
kCDCCyCCCk
kCDCCyCCCy
kCDCCCyCCy`,
q:`.........w
......yywy
....kkkkkk
...knnnnnn
..knnnnnnn
..knnnssss
..knnsssss
..knnsNNss
..knnskkss
..knnsssss
..knnosssn
..knnsssrr
..knnkssss
..knykkkss
..knnkCkss
..knkCCwss
.kkCCCCwws
kCCCwCCCww
kCCDCCyCCw
kCCDCCCCCy`,
j:`......dddd
.....krrrr
.....krrrr
.....krrrr
.....kdddd
.....kkkkk
.....kNsss
.....kssss
.....ksNNs
.....kskks
.....kssss
.....ksssn
.....ksNNN
.....kssss
......kkss
...kkkwkss
..kCCCCwkk
.kCCyCCCww
.kCDyCCCww
.kCDCCyCCw`,
a:`.........k
........kk
.......kkk
......kkkk
.....kkkkk
....kkkkky
...kkkkkky
..kkkkyyyy
.kkkkkyykk
.kkkkkyktt
kkkkkyyktw
kkkkkyyktw
kkkkkkyktt
kkkkkkyykk
kkkkkkyyyy
.kkkkkkkky
.kkkkk.kky
..kkk..kkk
.......kkk
......kkkk
.....kyyyy
.....kkkkk`};
const SUIT=['.rr.\nrrrr\nrrrr\nrrrr\n.rrr\n..rr\n...r','...k\n..kk\n.kkk\nkkkk\nkkkk\n.k.k\n..kk','...r\n..rr\n.rrr\nrrrr\n.rrr\n..rr\n...r','..kk\n..kk\nkk.k\nkkkk\nkk.k\n...k\n..kk'];
const CLO=[['#d8283c','#8c1430'],['#18a0a0','#0c5c68'],['#f07818','#a04808'],['#38b048','#1c6c38']];
const both=t=>t.split('\n').map(l=>l+[...l].reverse().join('')).join('\n');
const svg=(t,cls,C)=>{const R=t.split('\n'),w=R[0].length;let o='';R.forEach((l,y)=>{for(let x=0;x<w;){const k=l[x];let n=1;while(l[x+n]==k)n++;if(k!='.')o+=`<path fill="${k=='C'?C[0]:k=='D'?C[1]:PAL[k]}" d="M${x} ${y}h${n}v1h-${n}z"/>`;x+=n}});return `<svg class="${cls}" viewBox="0 0 ${w} ${R.length}" shape-rendering="crispEdges" aria-hidden="true">${o}</svg>`};
// شرّابة الطربوش بتطلع ع جهة وحدة
const tassel=t=>{const R=t.split('\n').map(l=>[...l]);[[0,15],[1,15],[2,16],[3,16],[4,16],[5,16]].forEach(([y,x])=>R[y][x]='k');[[6,16],[7,16]].forEach(([y,x])=>R[y][x]='y');return R.map(r=>r.join('')).join('\n')};
const memo={},m=(k,f)=>memo[k]||(memo[k]=f());
const pip=s=>m('s'+s,()=>svg(both(SUIT[s]),'pip'));
const face=(s,k)=>m(k+s,()=>svg(k=='j'?tassel(both(ART.j)):both(ART[k]),'fc '+k,CLO[s]));
// وجوه الشلّة: أبو صطيف، أبو عبدو، أم زكي، أبو مروان، وآخر واحد للاعبين الحقيقيين
const AV=[`....dddd
...rrrrr
...rrrrr
...ddddd
..kkkkkk
..ksssss
..kskkss
..kssNss
..kssNNs
..kssnnn
..ksnkkk
..kkssss
...kksss
.kkwwkss
kwwwwwkk
kwwwrrww
kwwwrrww`,`...wwwww
..wwwwww
.wwrwwrw
.kkkkkkk
.wkkkkkk
.wwsssss
.wwskkss
.wwsssNs
.wwslsNs
.wwlllll
.wwllkkk
.wwlllll
.wwwllll
.kwwwlll
kTTTwwll
kTTTTwwl
kTTTTTww`,`....tttt
..tttttt
.ttttttt
.tttssss
.ttsssss
.ttsNNss
.ttskkss
.ttsssns
.ttossss
.ttssrrr
.tttssss
..tttsss
.ktttttt
kTTtttty
kTTTtttt
kTTTTttt
kTTTTTtt`,`........
...LLLLL
..LLLLLL
..LLssss
..Lsssss
..LsNNss
..kkkkkk
..kwkwks
..kkkkss
..ksssNs
..kssNNN
..ksssss
...kksss
.kknnkss
knnnnwkk
knnncwwd
knnncwwd`,`....NNNN
...NNNNN
..NNNNNN
..NNNsNN
..Nsssss
..ksNNss
..kskkss
..ksssss
..kssnns
..ksssss
..kssrrr
..kkssss
...kksss
.kkCCkss
kCCCCCkk
kCDCCCCC
kCDCCCCC`];
const SHIRT=[['#d8283c','#8c1430'],['#58b8f8','#18a0a0'],['#ffcc33','#c89838'],['#38b048','#1c6c38']];
const av=(i,c=0)=>m('v'+i+c,()=>svg(both(AV[i]),'av',SHIRT[c]));
const RK=['2','3','4','5','6','7','8','9','10','J','Q','K','A'],SN=[['كبة','القلوب'],['بستوني','البستوني'],['ديناري','الديناري'],['سباتي','السباتي']],RN=[['شب','الولد'],['بنت','البنت'],['ختيار','الملك'],['آس','الآس']];
const name=c=>{const v=c%13,s=c/13|0;return (v>8?L(...RN[v-9]):RK[v])+' '+L(...SN[s])};
const inner=c=>{const v=c%13,s=c/13|0;return `<span class="ix ${s%2?'':'rd'}"><b>${RK[v]}</b>${pip(s)}</span>${v==12&&s==1?face(1,'a'):v>8&&v<12?face(s,'jqk'[v-9]):`<span class="mid">${pip(s)}</span>`}`};
return{pip,inner,name,SN,RK,face,av}})();
