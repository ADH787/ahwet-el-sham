// محرّك الطاولة: قواعد بس، بلا رسم.
// اللاعب 0 بيمشي من 23 لـ 0 وبيته 0-5. اللاعب 1 بيمشي من 0 لـ 23 وبيته 18-23.
// p[i] = كومة حجار من تحت لفوق، كل رقم صاحب الحجر.
const Tawla=(()=>{
const clone=s=>({p:s.p.map(a=>a.slice()),bar:s.bar.slice(),off:s.off.slice()});
const key=s=>s.p.map(a=>a.join('')).join(',')+'|'+s.bar+'|'+s.off;
const OFF=99,BAR=-1;
function start(mode){
  const s={p:Array.from({length:24},()=>[]),bar:[0,0],off:[0,0]};
  const put=(i,o,n)=>{for(let k=0;k<n;k++)s.p[i].push(o)};
  if(mode=='mahbusa'){put(23,0,15);put(0,1,15)}
  else for(const [i,n] of [[23,2],[12,5],[7,3],[5,5]]){put(i,0,n);put(23-i,1,n)}
  return s;
}
const top=a=>a[a.length-1];
const dist=(i,o)=>o?24-i:i+1;            // بُعد الخانة عن الخروج
const at=(d,o)=>o?24-d:d-1;              // العكس
function allHome(s,o){
  if(s.bar[o])return false;
  for(let i=0;i<24;i++)if(dist(i,o)>6&&s.p[i].includes(o))return false;
  return true;
}
const open=(s,i,o,mode)=>{const a=s.p[i];return !a.length||top(a)==o||a.length==1};
// حركة وحدة بزهر واحد؛ بترجع الخانة الهدف أو null
function target(s,o,from,d,mode){
  if(from==BAR){if(!s.bar[o])return null;const t=at(25-d,o);return open(s,t,o,mode)?t:null}
  if(s.bar[o]||!s.p[from].length||top(s.p[from])!=o)return null;
  const n=dist(from,o);
  if(n>d){const t=at(n-d,o);return open(s,t,o,mode)?t:null}
  if(!allHome(s,o))return null;
  if(n==d)return OFF;
  for(let k=n+1;k<=6;k++)if(s.p[at(k,o)].includes(o))return null;
  return OFF;
}
function apply(s,o,from,to,mode){
  s=clone(s);
  if(from==BAR)s.bar[o]--;else s.p[from].pop();
  if(to==OFF){s.off[o]++;return s}
  const a=s.p[to];
  if(mode!='mahbusa'&&a.length==1&&a[0]!=o){a.pop();s.bar[1-o]++}
  a.push(o);return s;
}
function steps(s,o,dice,mode){
  const r=[],seen=new Set();
  for(const d of dice){if(seen.has(d))continue;seen.add(d);
    if(s.bar[o]){const t=target(s,o,BAR,d,mode);if(t!==null)r.push({from:BAR,to:t,d});continue}
    for(let i=0;i<24;i++){const t=target(s,o,i,d,mode);if(t!==null)r.push({from:i,to:t,d})}}
  return r;
}
const drop=(dice,d)=>{const x=dice.slice();x.splice(x.indexOf(d),1);return x};
function depth(s,o,dice,mode,memo){
  if(!dice.length)return 0;
  const k=dice.join('')+key(s);if(memo.has(k))return memo.get(k);
  let best=0;
  for(const m of steps(s,o,dice,mode)){best=Math.max(best,1+depth(apply(s,o,m.from,m.to,mode),o,drop(dice,m.d),mode,memo));if(best==dice.length)break}
  memo.set(k,best);return best;
}
// الحركات المسموحة: لازم تلعب أكتر عدد ممكن من الزهر، وإذا واحد بس فالأكبر
function legal(s,o,dice,mode){
  const memo=new Map(),max=depth(s,o,dice,mode,memo);if(!max)return [];
  let r=steps(s,o,dice,mode).filter(m=>1+depth(apply(s,o,m.from,m.to,mode),o,drop(dice,m.d),mode,memo)==max);
  if(max==1&&dice.length==2&&dice[0]!=dice[1]){const hi=Math.max(...dice);if(r.some(m=>m.d==hi))r=r.filter(m=>m.d==hi)}
  return r;
}
// انسداد كامل: ولا لاعب عنده أي حركة بأي زهر = تعادل
const stuck=(s,mode)=>[0,1].every(o=>!steps(s,o,[1,2,3,4,5,6],mode).length);
const pips=(s,o)=>s.bar[o]*25+s.p.reduce((t,a,i)=>t+a.filter(x=>x==o).length*dist(i,o),0);
function score(s,o,mode){
  const e=1-o;if(s.off[o]==15)return 1e6;
  let v=pips(s,e)-pips(s,o)+s.off[o]*4;
  const eBack=[...s.p.keys()].filter(i=>s.p[i].includes(e));
  s.p.forEach((a,i)=>{if(!a.length)return;const n=a.length,mine=top(a)==o;
    if(mode=='mahbusa'){
      if(mine&&n>1&&a[0]==e)v+=14+dist(i,e)*.8;
      if(!mine&&n>1&&a[0]==o)v-=14+dist(i,o)*.8;
    }
    if(mine){
      if(n==1){const hit=eBack.some(j=>{const g=dist(j,e)-dist(i,e);return g>0&&g<=11})||s.bar[e];if(hit)v-=mode=='mahbusa'?7+dist(i,o)*.3:4+(25-dist(i,o))*.45}
      else v+=dist(i,o)<=7?6:3;
      if(n>4&&dist(i,o)<24)v-=(n-4)*1.5;
    }});
  return v+s.bar[e]*9;
}
function ai(s,o,dice,mode){
  let best=null,bv=-1e9;const seen=new Set();
  (function go(st,di,path){
    const k=di.join('')+key(st);if(seen.has(k))return;seen.add(k);
    const L=di.length?legal(st,o,di,mode):[];
    if(!L.length){const v=score(st,o,mode);if(v>bv){bv=v;best=path}return}
    if(seen.size>6000)return;
    for(const m of L)go(apply(st,o,m.from,m.to,mode),drop(di,m.d),[...path,m]);
  })(s,dice,[]);
  return best||[];
}
const N=[,'يك','دو','سه','جهار','بنج','شيش'],D=[,'هب يك','دوبارة','دوسة','درجي','دبش','دوشيش'];
const diceName=(a,b)=>a==b?D[a]:(a<b?[a,b]=[b,a]:0,a==6&&b==5?'شيش بيش':N[a]+' '+N[b]);
return {start,clone,legal,apply,drop,ai,pips,stuck,allHome,diceName,OFF,BAR,dist};
})();
if(typeof module!='undefined')module.exports=Tawla;
