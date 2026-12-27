#!/usr/bin/env python3
"""بيعمل js/mandal-sm.js من شخصيات الذاكرة السورية (syrianmemory.org)، بإذن منهم ومع ذكر المصدر وكود كل شخصية.
python3 -I tools/mandal-sm.py people.jsonl     الوصف مكتوب من عنا من التصنيف والمنصب، مو منسوخ من الموقع."""
import json,re,sys,os
from collections import Counter,defaultdict
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
rd=lambda f:open(ROOT+'/js/'+f,encoding='utf8').read()
def clean(t):
    for a,b in(('[أإآٱ]','ا'),('ى','ي'),('ة','ه'),('ؤ','و'),('ئ','ي'),('[^\u0621-\u064Aa-zA-Z0-9 ]',''),('(^| )ال(?=..)',r'\1'),(' +',' ')):t=re.sub(a,b,t)
    return t.strip().lower()
P=[json.loads(l) for l in open(sys.argv[1],encoding='utf8')]
# الموجودين عنا: بالإيد (h) ومن ويكي بيانات (w مع العقد)
HAND={};D=rd('data-mandal.js')
for l in re.search(r'P:`\n(.*?)`',D,re.S)[1].split('\n'):
    f=l.split('|')
    if len(f)==4 and 'R' in f[2].split():HAND[clean(f[0])]=f[0]
W=rd('mandal-wiki.js');WX=re.search(r'MANDAL\.X="(.*?)";MANDAL',W)[1].split('|');WIKI=defaultdict(list)
for l in re.search(r'MANDAL\.W=`(.*?)`',W,re.S)[1].split('\n'):
    f=l.split('|')
    if len(f)<5:continue
    b=next((int(WX[int(x,36)][1:]) for x in f[4].split(',') if x and WX[int(x,36)][0]=='b'),None);WIKI[clean(f[0])].append((f[0],b))
SHORT=defaultdict(list)
for k,v in WIKI.items():
    w=k.split()
    if len(w)==3 and w[0] not in('عبد','ابو'):SHORT[w[0]+' '+w[2]]+=v
KEYS={'الجنس','الانحياز السياسي','المصدر','مكان الميلاد (محلي)','مكان الميلاد (دولي)','تصنيف الشخصية','منصب','الرتبة العسكرية','كود الذاكرة السورية'}
ENT=('كيانات منتمٍ إليها','الكيانات التي انتمى إليها في وقت سابق');OTH=('ملفات مرفقة','فيديوهات ذات صلة','يوميات مرتبطة','الوثائق المتعلقة','شخصيات مرتبطة','معلومات سريعة','لايوجد معلومات حالية')
RANK='فريق عماد لواء عميد عقيد مقدم رائد نقيب ملازم'.split()
PV=[('دمشق','sham','الشام'),('ريف دمشق','sham','ريف الشام'),('حلب','hal','حلب'),('حمص','hom','حمص'),('حماة','ham','حماة'),('اللاذقية','sahel','اللاذقية'),('طرطوس','sahel','طرطوس'),('إدلب','idl','إدلب'),('الرقة','jaz','الرقة'),('دير الزور','jaz','دير الزور'),('الحسكة','jaz','الحسكة'),('درعا','taf','درعا'),('السويداء','taf','السويدا'),('القنيطرة','taf','القنيطرة')]
JOB=[('رئيس جمهورية','pol pres','رئيس دولة'),('رئيس وزراء','pol pm','رئيس وزراء'),('معاون وزير','pol','مستشار أو معاون وزير'),('وزير','pol min','وزير'),('سفير','pol dip','سفير'),('دبلوماسي','pol dip','دبلوماسي'),('محافظ','pol','محافظ'),('نائب','pol mp','نائب'),('قائد فصيل','war','قائد فصيل'),('قائد مجلس عسكري','war','قائد مجلس عسكري'),('قائد ميداني','war','قائد ميداني'),('عضو قيادة عسكرية','war','من القيادة العسكرية'),('رئيس جهاز أمني','war','رئيس جهاز أمني'),('رئيس مجلس محلي','loc ?pol','رئيس مجلس محلي'),('أمين عام','pol','أمين عام أو رئيس حزب'),('رئيس هيئة','pol','رئيس هيئة سياسية'),('عضو هيئة سياسية','pol','عضو هيئة سياسية'),('عضو حزب','pol','سياسي حزبي'),('عالم دين','rel','عالم دين'),('رجل دين','rel','رجل دين'),('عضو هيئة شرعية','rel','من هيئة شرعية'),('راهب','rel chr','رجل دين مسيحي'),('طبيب','doc sci','طبيب'),('محامي','law','محامي'),('قاضي','law','قاضي'),('مهندس','eng','مهندس'),('صحفي','jrn','صحفي'),('كاتب/باحث','wr','كاتب وباحث'),('لاعب رياضي','spt','رياضي'),('شيخ عشيرة','trs','شيخ عشيرة'),('رجل أعمال','biz','رجل أعمال'),('مدير','?pol','مدير بمؤسسة عامة'),('رئيس منظمة','hr','رئيس منظمة مدنية'),('ناشط','hr','ناشط'),('عضو تنسيقية','hr','ناشط بالتنسيقيات'),('عضو مجلس محلي','loc','عضو مجلس محلي')]
CAT=[('فنان','?act ?sing','فنان'),('منشد مظاهرات','qsh ?sing hr','منشد مظاهرات'),('إعلامي','jrn ?tvh','إعلامي'),('ديني','rel','رجل دين'),('مثقف','wr ?uni ?sci','كاتب أو أكاديمي'),('رجل أعمال','biz','رجل أعمال'),('اجتماعي','trs','من الوجهاء'),('حوكمي - الإدارة الجديدة','pol gov','مسؤول بالدولة الجديدة'),('حكومي (نظام)','pol reg','مسؤول أيام الأسد'),('أمني','war ?mil','مسؤول أمني'),('دولي','fgn pol','مسؤول أجنبي'),('سياسي','pol','سياسي'),('حوكمي','?pol opp','مسؤول بمؤسسات المعارضة'),('ناشط ثوري','hr','ناشط'),('مجتمع مدني','hr','من المجتمع المدني'),('جيش حر','war fsa','من الجيش الحر'),('عسكري','war mil','عسكري'),('مدني','','شخصية عامة')]
why=Counter();out=[];seen=set()
for o in P:
    s=defaultdict(list);k=None;ents=[]
    for x in o['info']:
        x=x.replace('\xa0',' ')
        if x in KEYS:k=x;continue
        if x in ENT:k='ent';continue
        if x in OTH:k=None;continue
        if k=='ent':ents.append(x)
        elif k:s[k].append(x)
    ld=o['ld'];bio=ld.get('description','');n=re.sub(r'\s+',' ',o['n']).strip();code=ld.get('identifier',{}).get('value','')
    cat=s['تصنيف الشخصية'];pos=s['منصب'];side=s['الانحياز السياسي'];yr=lambda a:int(ld[a][:4]) if re.match(r'\d{4}',ld.get(a,'')) else None
    b,d=yr('birthDate'),yr('deathDate')
    if not n or not re.search('[\u0621-\u064a]',n) or '|' in n or '`' in n:why['اسم مو واضح']+=1;continue
    if re.search(r'\bالطفل|\bالطفلة|\bطفل',n+' '+bio[:60]) or b and b>2005:why['أطفال']+=1;continue
    if any(c in('جهادي','داعش') for c in cat):why['داعش وجهاديين']+=1;continue
    if not pos and not set(cat)-{'مدني','ناشط ثوري','مجند'} and (d or re.search('تعذيب|معتقل|مغيب|اختف|استشهد|شهيد|قُتل|ضحي',bio)):why['ضحايا']+=1;continue
    allr=cat+pos+s['الرتبة العسكرية']
    if any(re.match('مجند|عريف|رقيب|مقاتل|شرطي|مساعد أول|مساعد$|عنصر',c) for c in allr) and not any(re.match('قائد|عضو|رئيس',c) for c in pos) or re.match(r'\S+( \S+){0,4} عنصر (في|من|سابق)',bio):why['عناصر عاديين']+=1;continue
    if n in seen and not(b or pos or bio):why['مكرر']+=1;continue
    seen.add(n)
    T=set();jobs=[]
    for x,t,l in JOB:
        if any(c.startswith(x) for c in pos):T|=set(t.split());jobs.append(l)
    if 'معاون وزير' in ' '.join(pos) and 'وزير' not in pos:T.discard('min');jobs=[j for j in jobs if j!='وزير']
    cats=[]
    for x,t,l in CAT:
        if any(c.startswith(x) and not(x=='سياسي' and c!='سياسي') for c in cat):T|=set(t.split());cats.append(l)
    if s['الجنس']==['أنثى']:T.add('w')
    nat=[z['name'] for z in ld.get('nationality',[])];sy=any(z.startswith('سوري') for z in nat) or bool(s['مكان الميلاد (محلي)'])
    fg=not sy and (nat or 'fgn' in T or s['مكان الميلاد (دولي)'])
    big=fg and T&{'pres','pm','min'} and o['rel']>=20
    if 'min' in T and any('وزارة الخارجية' in e or 'وزارة خارجية' in e for e in ents):T.add('fmn')
    if fg:T|={'fgn','abr','wrl' if big or 'pres' in T else '?wrl'};T-={'fsa','gov','reg'};T.add('?opp');'pres' in T and T.add('?roy')
    else:
        T.discard('fgn');T.add('sy' if sy or not nat else '?sy');T.add('n')
        if len(nat)>1:T.add('?abr')
        if 'ثورة / معارضة' in side:T.add('opp')
        elif 'الدولة السورية الجديدة' in side:T.add('?opp')
        if 'نظام الأسد' in side:T.add('reg' if T&{'pol','mil','war'} else '?reg')
    rk=next((r for r in RANK if any(c.startswith(r) and 'نقابة' not in c for c in allr)),None)
    if rk:T|={'war','mil'}
    if rk and 'fsa' in T:T.add('dfc')   # ضابط مع الجيش الحر = انشقّ
    if not fg and re.search('منشق|انشق',bio) and (rk or T&{'pol','mil'}):T.add('dfc')
    if b:
        if b<1950:T.add('b50')
        elif b<1970:T.add('b69')
        else:T.add('b70')
        if b>=1985:T.add('b85')
        elif b==0:pass
    else:T|={'?b50','?b69','?b70','?b85'} 
    if fg:T.add('?n')
    if d:
        if d>=2010:T.add('d10')
        if b and d-b<45:T.add('yng')
        if re.search('استشهد|قُتل|قتل|اغتيال|اغتيل|اغتالت|أُعدم|تفجير|شهيد',bio):T.add('kil')
        else:T.add('?kil')
    else:T.add('liv' if not re.search('استشهد|قُتل|توفي|اغتيل',bio) and (b or 0)>1935 or T&{'gov'} else '?liv')
    X=set();pl=None
    loc=s['مكان الميلاد (محلي)']
    if loc:
        g=loc[0].split('-')[0].replace('محافظة ','').strip();m=next((q for q in PV if q[0]==g),None)
        if m:T.add(m[1]);pl=m[2]
        c=re.sub(r'^(مدينة|ناحية|منطقة|بلدة|قرية|محافظة|مركز) ','',loc[0].split('-')[-1].strip())
        if re.match(r'^[\u0621-\u0652 ]{2,24}$',c):X.add('c'+c)
    if fg:
        z=(nat or s['مكان الميلاد (دولي)'] or [''])[0].split('_')[0]
        if z:X.add('n'+z);pl=z
    if b and b>=1880:X.add('b%d'%(b//10*10))
    if rk:X.add('j'+rk)
    for e in ents[:7]:
        e=re.sub(r'\s*-\s.*$','',e).strip()
        if 5<len(e)<60 and not re.search(r'[a-zA-Z|,`$\\"]|SMI/|\.pdf',e):X.add('e'+e)
    T={x for x in T if x and not(x[0]=='?' and x[1:] in T)}
    nm,_,nick=n.partition(' - ');nick=nick.strip() if re.match(r'أبو |الحجي|حجي',nick.strip()) else ''
    nm=nm.strip() or n
    # وصف من عنا
    if 'fsa' in T and rk:ds=rk+(' منشق' if 'dfc' in T else '')+(' و'+jobs[0] if jobs and 'قائد' in jobs[0] else ' بالجيش الحر')
    elif rk and 'mil' in T and not jobs:ds=rk+(' منشق' if 'dfc' in T else '')
    elif jobs:ds=jobs[0]+(' بالدولة الجديدة' if 'gov' in T and T&{'min','mp'} else ' أيام الأسد' if 'reg' in T and 'pol' in T else '')
    else:ds=cats[0] if cats else 'شخصية عامة'
    if pl:ds+='، من '+pl if not fg else '، '+pl
    if nick:ds+='، '+nick
    # نفس الشخص موجود؟
    k=clean(nm);to=''
    if k in HAND and not(fg):to='h'
    else:
        c=WIKI.get(k) or (SHORT.get(k) if b else None) or []
        ok=[w for w in c if not b or not w[1] or abs(w[1]-b//10*10)<=10]
        if len(ok)==1 and (b or len(k.split())>2 or o['rel']>=8 or bio):to=ok[0][0]
    f=max(1,min(90,o['rel']))*(.6 if big or not fg else .35)
    out.append((f,nm,ds,T,X,re.sub(r'^SMI/A300/','',code),HAND[k] if to=='h' else to))
out.sort(key=lambda x:-x[0]);TAGS=sorted({t.strip('?') for o in out for t in o[3]});AL=[c for c in map(chr,range(48,127)) if c not in '?\\`|'];assert len(TAGS)<=len(AL)
def N36(n):return (N36(n//36) if n>35 else '')+'0123456789abcdefghijklmnopqrstuvwxyz'[n%36]
XC=Counter(x for o in out for x in o[4]);XS=[x for x,c in XC.most_common() if c>1];XI={x:N36(i) for i,x in enumerate(XS)}
enc=lambda T:''.join(('?' if t[0]=='?' else '')+AL[TAGS.index(t.strip('?'))] for t in sorted(T))
rows='\n'.join('|'.join((n,d,enc(T),str(max(1,round(f))),','.join(sorted(XI[x] for x in X if x in XI)),c,to)) for f,n,d,T,X,c,to in out)
open(ROOT+'/js/mandal-sm.js','w',encoding='utf8').write('// المصدر: الذاكرة السورية syrianmemory.org، بإذن منهم. مولّد من tools/mandal-sm.py\n// الاسم|مين هو|الصفات|الشهرة|تفاصيل|كود الذاكرة السورية SMI/A300/…|نفس الشخص عنا\nMANDAL.SK="%s";MANDAL.SL=%s;MANDAL.SX=%s;MANDAL.S=`%s`;\n'%(' '.join(TAGS),json.dumps(''.join(AL)),json.dumps('|'.join(XS),ensure_ascii=False),rows))
print('دخل',len(out),'منهن موجودين من قبل',sum(bool(o[6]) for o in out),'جداد',sum(not o[6] for o in out),'| برّا',dict(why),'KB',os.path.getsize(ROOT+'/js/mandal-sm.js')//1024)
sig=Counter((enc(o[3]),tuple(sorted(o[4]))) for o in out);print('بنفس الصفات والتفاصيل تماماً',sum(v for v in sig.values() if v>1),'تفاصيل',len(XS))
import random;random.seed(5)
for o in out[:14]+random.sample(out,16):print(o[1],'|',o[2],'|',' '.join(sorted(o[3])),'|',sorted(o[4])[:5],'|',o[5],o[6])
print('دمج:',[(o[1],o[6]) for o in out if o[6]][:70])
