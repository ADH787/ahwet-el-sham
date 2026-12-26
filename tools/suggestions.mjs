// بيشتغل ع GitHub Actions: بياخد الاقتراحات الجديدة من الموقع، وبيفتح Issue لكل وحدة.
// رقم آخر اقتراح محفوظ جوّا الـIssues نفسها، فما في شي بيتكرر
const {GITHUB_TOKEN:T,GITHUB_REPOSITORY:R,SITE}=process.env,LABEL='suggestion';
const KIND={game:'لعبة جديدة',q:'سؤال أو مثل',bug:'في شي خربان',idea:'فكرة'};
const gh=async(path,body)=>{const r=await fetch(`https://api.github.com/repos/${R}/${path}`,{method:body?'POST':'GET',headers:{Authorization:`Bearer ${T}`,Accept:'application/vnd.github+json','User-Agent':'suggestions'},body:body&&JSON.stringify(body)});if(!r.ok)throw new Error(`${path}: ${r.status} ${await r.text()}`);return r.json()};
const old=await gh(`issues?labels=${LABEL}&state=all&sort=created&direction=desc&per_page=100`);
const after=Math.max(0,...old.filter(i=>i.user?.type=='Bot').map(i=>+(/<!-- s:(\d+) -->/.exec(i.body||'')?.[1]||0)));
const res=await fetch(`${SITE}/suggest?after=${after}`);if(!res.ok)throw new Error('site: '+res.status);
const list=await res.json();console.log(`after ${after}: ${list.length} new`);
// كلام الزوار بينحط جوّا بلوك كود: لا منشن ولا روابط ولا HTML
for(const s of list){
  const clean=x=>String(x||'').replace(/[\u0000-\u0009\u000b-\u001f\u202a-\u202e\u2066-\u2069]/g,''),text=clean(s.text),fence='`'.repeat(Math.max(3,...(text.match(/`+/g)||[]).map(x=>x.length+1)));
  const title=`${KIND[s.kind]||'اقتراح'}: ${text.replace(/\s+/g,' ').slice(0,60)}`.replace(/[@#]/g,'$&\u200b');
  const i=await gh('issues',{title,labels:[LABEL],body:`<!-- s:${+s.id} -->\n**${KIND[s.kind]||'اقتراح'}** · ${clean(s.date)}\n\n${fence}text\n${text}${s.name?`\n\n— ${clean(s.name).replace(/\n/g,' ')}`:''}\n${fence}`});
  console.log('issue',i.number)}
