// node tools/mandal-test.js [0,1,2] [كم مرة لكل شخصية] — كل شخصية: أجوبة مزبوطة، وبعدين مع جواب غلط، ومنشوف إذا بتنعرف
const fs=require('fs'),vm=require('vm'),D=__dirname+'/../js/';
const M=vm.runInNewContext(fs.readFileSync(D+'data-mandal.js','utf8')+fs.readFileSync(D+'mandal.js','utf8')+';({Mandal,MANDAL})',{Math});const {base,post,next,ready,val,TQ}=M.Mandal;
const bad=[];M.MANDAL.P.trim().split('\n').forEach(l=>{const f=l.split('|');if(f.length!=4)bad.push('أعمدة: '+l);(f[2]||'').split(' ').forEach(t=>{if(!TQ.includes(t.replace('?','')))bad.push(f[0]+': '+t)})});
const N=base.map(c=>c.n);if(new Set(N).size!=N.length)bad.push('اسم مكرر');
const play=(c,wrong)=>{const s={a:[],no:[],at:0};const W=new Set();while(W.size<wrong)W.add(1+Math.random()*9|0);for(let k=0;k<60;k++){if(!ready(s)){const q=next(s);if(q){let v=val(c,q);let a=v>.6?'y':v>=.4?(Math.random()<.5?'y':'d'):v>.13&&Math.random()<v?'y':'n';if(W.has(s.a.length)&&q[0]!='#')a=a=='y'?'n':'y';s.a.push([q,a]);continue}}const P=post(s);if(P[0].c==c)return{g:s.no.length+1,q:s.a.length};s.no.push(P[0].c.n);s.at=s.a.length;if(s.no.length>2)return{g:9,q:s.a.length,as:s.no}}return{g:9}};
console.log('شخصيات',base.length,'أسئلة عامة',TQ.length,bad.length?bad:'البيانات سليمة');
const [,,WR='0,1,2',REP=2]=process.argv;for(const w of WR.split(',').map(Number)){const R=[];for(const c of base)for(let i=0;i<REP;i++)R.push([c.n,play(c,w)]);const ok=k=>(R.filter(r=>r[1].g<=k).length*100/R.length).toFixed(1)+'%',miss={};R.filter(r=>r[1].g>1).forEach(r=>miss[r[0]]=(miss[r[0]]||0)+1);
console.log(`أجوبة غلط ${w}: من أول مرة ${ok(1)}، خلال تلات تخمينات ${ok(3)}، معدل الأسئلة ${(R.reduce((t,r)=>t+r[1].q,0)/R.length).toFixed(1)}`,w?'':Object.entries(miss).filter(x=>x[1]>1).map(x=>x.join(' ')).join('، '))}
