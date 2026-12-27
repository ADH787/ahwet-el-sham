// ---------- مين الحرامي؟ القواعد بس. الرسم والمؤقّتات بـroom.js ----------
// h حرامي، m مخبر، d داية، z عكيد، f من أهل الحارة
const Hara=(()=>{
const cast=n=>{const t=n<9?1:2,r=[...Array(t).fill('h'),'m','d'];if(n>4)r.push('z');while(r.length<n)r.push('f');return r};
const mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const start=n=>({n,r:mix(cast(n)),al:Array(n).fill(1),day:0,ck:[],pr:-1,w:'',ev:null});
const live=s=>s.al.flatMap((a,i)=>a?[i]:[]);
// مين فيه يختار مين بالليل؟
const can=(s,i,t)=>Number.isInteger(t)&&!!s.al[i]&&!!s.al[t]&&(s.r[i]=='d'?t!=s.pr:t!=i)&&!(s.r[i]=='h'&&s.r[t]=='h');
const top=c=>{const k=Object.keys(c);if(!k.length)return[];const m=Math.max(...k.map(x=>c[x]));return k.filter(x=>c[x]==m).map(Number)};
const over=s=>{const l=live(s),h=l.filter(i=>s.r[i]=='h').length;return s.w=!h?'t':h>=l.length-h?'h':''};
const night=(s,a)=>{s.day++;const c={},hit=[];let pr=-1;for(const i of live(s)){const t=a[i];if(!can(s,i,t))continue;const r=s.r[i];if(r=='h')c[t]=(c[t]||0)+1;else if(r=='d')pr=t;else if(r=='m')s.ck.push([t,s.r[t]=='h'?1:0]);else if(s.r[t]=='h')hit.push(i)}
  s.pr=pr;let v=mix(top(c))[0]??-1;s.ev={k:'q'};if(v>=0){if(s.n<5&&s.day==1)s.ev={k:'q'};else if(v==pr)s.ev={k:'s'};else{s.al[v]=0;s.ev={k:'r',i:v}}}over(s);return hit};
// التصويت: صوت العكيد بتنين. -1 يعني ما حدا
const vote=(s,a)=>{const c={};for(const i of live(s)){const t=a[i];if(t===-1||Number.isInteger(t)&&s.al[t]&&t!=i)c[t]=(c[t]||0)+(s.r[i]=='z'?2:1)}const l=top(c);if(l.length==1&&l[0]>=0){s.al[l[0]]=0;s.ev={k:'o',i:l[0],h:s.r[l[0]]=='h'?1:0}}else s.ev={k:'n'};over(s)};
return{start,cast,live,can,night,vote,over}})();
if(typeof module!='undefined')module.exports=Hara;
