// عود وقانون بمقامات حقيقية وأرباع الصوت. وتر منقور على طريقة كاربلس-سترونغ، بلا ملفات صوت
const Maqam=(()=>{
// [الاسم، القرار فوق الدو بالسنت، الصعود، الهبوط إذا بيختلف]. 100 = نص صوت، 50 = ربع
const M=[
['الراست',0,[0,200,350,500,700,900,1050,1200],[1200,1000,900,700,500,350,200,0]],
['البيات',200,[0,150,300,500,700,800,1000,1200]],
['الحجاز',200,[0,100,400,500,700,800,1000,1200]],
['الصبا',200,[0,150,300,400,700,800,1000,1200]],
['النهاوند',0,[0,200,300,500,700,800,1100,1200],[1200,1000,800,700,500,300,200,0]],
['الهزام',350,[0,150,350,450,750,850,1050,1200]],
['الكرد',200,[0,100,300,500,700,800,1000,1200]],
['العجم',-200,[0,200,400,500,700,900,1100,1200]]];
// العود أوطى وأدفى، والقانون أعلى وألمع وبيندقّ بالإيدين ع أوكتافين
const T={oud:{f:130.81,beat:.23,sec:1.5,soft:5,keep:.996,vol:.34},qanun:{f:261.63,beat:.15,sec:1.7,soft:1,keep:.9985,vol:.2}};
const memo={};let bus=null;
// نغمة وحدة: خط التأخير عدد صحيح، والفرق منصلّحه بالسرعة لتطلع ربع الصوت مظبوطة
const string=(ac,k,f)=>{const id=k+f.toFixed(2);if(memo[id])return memo[id];const t=T[k],sr=ac.sampleRate,N=Math.max(2,Math.round(sr/f-.5)),n=Math.round(sr*t.sec),b=ac.createBuffer(1,n,sr),o=b.getChannelData(0);
  let l=Array.from({length:N},()=>Math.random()*2-1);for(let s=0;s<t.soft;s++)l=l.map((v,i)=>(v+l[(i+N-1)%N])/2);
  const p=Math.max(1,Math.round(N*.18));l=l.map((v,i)=>v-l[(i+N-p)%N]); // الريشة قريبة من الفرس
  const m=l.reduce((a,v)=>a+v,0)/N,x=Math.max(...l.map(v=>Math.abs(v-m)));
  for(let i=0;i<n;i++)o[i]=i<N?(l[i]-m)/x:t.keep*.5*(o[i-N]+(i>N?o[i-N-1]:0));
  const e=Math.round(sr*.12);for(let i=0;i<e;i++)o[n-1-i]*=i/e;
  return memo[id]={b,r:f*(N+.5)/sr}};
const seq=(i,k)=>{const [,root,up,down]=M[i],hz=c=>T[k].f*2**((root+c)/1200);return[...up,...(down||[...up].reverse()).slice(1)].map(hz)};
const at={oud:-1,qanun:3};
return{M,T,string,seq,
// بترجع اسم المقام وعدد النغمات والوقت بيناتهن
play(k){const i=at[k]=(at[k]+1)%M.length,t=T[k],l=seq(i,k),ac=Core.audio();
  if(ac)try{const now=ac.currentTime+.05;if(bus){bus.gain.setTargetAtTime(0,ac.currentTime,.03)}const g=bus=ac.createGain();g.gain.value=1;g.connect(ac.destination);
    const hit=(f,w,v)=>{const {b,r}=string(ac,k,f),s=ac.createBufferSource(),a=ac.createGain();s.buffer=b;s.playbackRate.value=r;a.gain.value=t.vol*v;s.connect(a).connect(g);s.start(w)};
    l.forEach((f,j)=>{const w=now+j*t.beat+(j>7?t.beat*.6:0);hit(f,w,1);if(k=='qanun')hit(f/2,w+.012,.6);if(j==l.length-1)hit(k=='oud'?f/2:f*2,w+.05,.5)})}catch{}
  return{name:M[i][0],n:l.length,ms:t.beat*1000}}}})();
