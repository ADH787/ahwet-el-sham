#!/usr/bin/env python3
"""بيعمل js/mandal-wiki.js: كل السوريين اللي إلهم صفحة بويكيبيديا العربية، من ويكي بيانات (CC0).
python3 -I tools/mandal-wiki.py CACHE_DIR   (أول مرة بياخد كم دقيقة، وبعدها من الكاش)"""
import csv,json,os,re,sys,time,urllib.parse,urllib.request,urllib.error
from collections import defaultdict
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..');os.chdir(sys.argv[1]);UA={'User-Agent':'pixel-art-reference/1.0'}
def sparql(s):
    for _ in range(5):
        try:
            r=urllib.request.Request('https://query.wikidata.org/sparql',data=urllib.parse.urlencode({'query':s}).encode(),headers={**UA,'Accept':'text/csv'});return urllib.request.urlopen(r,timeout=62).read().decode()
        except urllib.error.HTTPError as e:time.sleep(min(60,int(e.headers.get('Retry-After') or 10)))
        except Exception:time.sleep(5)
    sys.exit('ويكي بيانات ما ردّت')
def cached(f,fn):
    if not os.path.exists(f):open(f,'w').write(fn());time.sleep(1.5)
R=lambda f:list(csv.reader(open(f)))
Q=lambda u:u.split('/')[-1]
U='{?p wdt:P27 wd:Q858} UNION {?b wdt:P17 wd:Q858. ?p wdt:P19 ?b}';AR='?a schema:about ?p; schema:isPartOf <https://ar.wikipedia.org/>'
cached('c_base.csv',lambda:sparql('SELECT DISTINCT ?p ?t ?n WHERE{%s ?p wdt:P31 wd:Q5; wikibase:sitelinks ?n. %s; schema:name ?t.}'%(U,AR)))
cached('c_desc.csv',lambda:sparql('SELECT DISTINCT ?p ?l WHERE{%s %s. ?p schema:description ?l. FILTER(lang(?l)="ar")}'%(U,AR)))
PR='P21 P106 P19 P20 P569 P570 P39 P641 P413 P1196 P27 P54'.split()
for P in PR:cached('c_%s.csv'%P,lambda:sparql('SELECT DISTINCT ?p ?v WHERE{%s %s. ?p wdt:%s ?v.}'%(U,AR,P)))
def look(ps,body):
    ids=sorted({'wd:'+Q(r[1]) for p in ps for r in R('c_%s.csv'%p)[1:] if '/entity/Q' in r[1]});o=''
    for i in range(0,len(ids),400):o+=sparql(body%' '.join(ids[i:i+400])).split('\n',1)[1];time.sleep(1)
    return o
cached('l_val.csv',lambda:look(['P106','P39','P1196','P27','P641','P413','P54'],'SELECT ?v ?a ?e WHERE{VALUES ?v {%s} OPTIONAL{?v rdfs:label ?a. FILTER(lang(?a)="ar")} OPTIONAL{?v rdfs:label ?e. FILTER(lang(?e)="en")}}'))
cached('l_place.csv',lambda:look(['P19','P20'],'SELECT ?v ?c ?k ?a WHERE{VALUES ?v {%s} OPTIONAL{?v wdt:P625 ?c} OPTIONAL{?v wdt:P17 ?k} OPTIONAL{?v rdfs:label ?a. FILTER(lang(?a)="ar")}}'))
# الشهرة: قديش الناس بتقرا عن كل واحد بويكيبيديا (QRank، CC0). الملف 120 ميغا، منقراه ع الماشي ومنحتفظ بس بالسوريين
def fame():
    import gzip
    W={Q(r[0]).encode() for r in R('c_base.csv')[1:]};o=[]
    for l in gzip.GzipFile(fileobj=urllib.request.urlopen(urllib.request.Request('https://qrank.wmcloud.org/download/qrank.csv.gz',headers=UA),timeout=60)):
        q,_,v=l.strip().partition(b',')
        if q in W:o.append(q.decode()+','+v.decode())
    return '\n'.join(o)+'\n'
cached('qrank.csv',fame)
FAME={r[0]:int(r[1]) for r in R('qrank.csv')}

C={P:defaultdict(list) for P in PR}
for P in PR:
    for r in R('c_%s.csv'%P)[1:]:C[P][Q(r[0])].append(r[1])
LAB={Q(r[0]):(r[2] or r[1]).lower() for r in R('l_val.csv') if len(r)>2}
# المحافظة: أقرب مدينة من بيانات لعبة الخريطة
CITY=[(float(m[1]),float(m[2]),m[3]) for m in re.findall(r'^([^|\n]+)\|(3[2-7]\.\d+)\|([34]\d\.\d+)\|[^|\n]*\|([A-Z]{2})\b',''.join(open(ROOT+'/js/'+f).read() for f in('data.js','data-more.js','data-plus.js')),re.M)]
CITY+=[(33.513,36.292,'DI'),(36.2,37.16,'HL'),(34.73,36.72,'HM' if 0 else 'HI'),(35.13,36.75,'HM'),(35.52,35.79,'LA'),(34.89,35.89,'TA'),(35.93,36.63,'ID'),(35.95,39.01,'RA'),(35.34,40.14,'DY'),(36.5,40.75,'HA'),(37.05,41.22,'HA'),(32.62,36.1,'DR'),(32.71,36.57,'SU'),(33.12,35.82,'QU')]
GOV={'DI':'sham','RD':'sham','HL':'hal','HI':'hom','HM':'ham','LA':'sahel','TA':'sahel','ID':'idl','RA':'jaz','DY':'jaz','HA':'jaz','DR':'taf','SU':'taf','QU':'taf'}
PL={}
for r in R('l_place.csv'):
    m=re.match(r'Point\(([-\d.]+) ([-\d.]+)\)',r[1]);g=None;sy=r[2].endswith('/Q858')
    if m and sy and Q(r[0])!='Q858':
        o,a=float(m[1]),float(m[2]);d,g=min(((a-x)**2+(o-y)**2*.68,c) for x,y,c in CITY);g='tad' if abs(a-34.56)<.06 and abs(o-38.27)<.08 else GOV[g]
    PL.setdefault(Q(r[0]),(sy,g))
JOB=[('act',r'\bactor|actress'),('dub',r'voice actor|dub'),('com',r'comedian'),('sing',r'singer|vocalist|recording artist'),('mus',r'composer|musician|pianist|oud player|instrumentalist|violinist|clarinetist|conductor|songwriter|ney player|maestro'),
('wr',r'writer|author|poet|novelist|essayist|playwright|publicist|columnist|translator'),('poet',r'poet|lyricist'),('nov',r'novelist|short story|prose writer'),('tr',r'translator|interpreter'),('jrn',r'journalist|editor|reporter|correspondent|blogger'),('tvh',r'presenter|television presenter|sports commentator|radio personality|talk show|sports analyst|political analyst'),
('dir',r'film director|television director|theatre director|^director$|filmmaker'),('art',r'painter|visual artist|sculptor|calligrapher|caricatur|cartoonist|illustrator|graphic artist|printmaker|installation artist'),
('sci',r'scientist|physician|philosopher|mathematician|astronomer|physicist|researcher|chemist|surgeon|ologist|economist|geographer|scholar|linguist|academic|professor|university teacher|historian|archaeologist|philologist|doctor|dentist|pharmacist|polymath|inventor'),
('doc',r'physician|surgeon|doctor$|dentist|ophthalm|gynecolog|psychiatrist|neurologist|pharmacist|nurse'),('his',r'historian|biographer|archaeologist|chronicler|manuscript|genealogist'),('uni',r'university teacher|professor|academic|docent|lecturer|president of .*university'),('eng',r'engineer|architect'),
('law',r'lawyer|judge|jurist|attorney|qadi|legal scholar|barrister'),('rel',r'islamic jurist|ulema|imam|muhaddith|theologian|mufti|khaṭīb|cleric|sheikh|shaykh|preacher|qāri|priest|bishop|patriarch|monk|nun$|sufi|exegete|presbyter|da\'awah|saint|metropolitan|pope|deacon|mystic|catholicos|exarch|rabbi|archimandrite'),
('chr',r'priest|bishop|patriarch|monk|presbyter|deacon|metropolitan|\bpope|catholicos|exarch|archimandrite|christian|cardinal'),
('pol',r'politician|minister|president|governor|ambassador|diplomat|statesperson|parliament|people\'s council|official|vizier|ruler|caliph|\bemir|\bamir|king|sovereign|monarch|emperor|\bwali|beylerbey|mp$|knesset|revolutionary|political activist'),
('min',r'minister(?! plenip)'),('pm',r'prime minister of syria'),('mp',r'parliament|people\'s council|knesset|national assembly'),('dip',r'diplomat|ambassador|envoy|permanent representative|consul|minister of foreign'),
('pres',r'president of syria|president of the syrian republic|leader of syria'),('roy',r'caliph|\bking|\bemir|\bamir|sovereign|monarch|emperor|sultan|queen|\bruler|atabeg|beylerbey|aristocrat'),('emp',r'roman emperor|praetorian|roman senator|roman consul'),
('war',r'military|army|general$|officer|soldier|fighter|partisan|combatant|chief of the general staff|warrior|knight|commander'),('mil',r'military|army officer|major general|fighter pilot|chief of the general staff|minister of defense|soldier'),
('hr',r'human rights|activist|peace|humanitarian|dissident'),('biz',r'businessperson|entrepreneur|merchant|banker|financier|manufacturer'),
('spt',r'football|athlet|wrestler|swimmer|boxer|basketball|chess|weightlift|judoka|cyclist|sport shooter|tennis|kickbox|handball|bodybuilder|equestrian|triathlete|coach|referee'),('ball',r'football player'),('coach',r'coach|referee'),('bsk',r'basketball'),('fgt',r'wrestler|boxer|judoka|kickbox|weightlift|bodybuilder')]
JOB=[(t,re.compile(x)) for t,x in JOB]
SKIP=re.compile(r'jihadist|terrorist|criminal|kidnapper|fugitive|arms trafficker|prophet|refugee|assassin|mujahid')
# ناس ما إلهم محل بلعبة سهرة: ضحايا معتقلات، قادة جهاديين، ووزير مستوطن
DROP=set('بتسلئيل سموتريش|مازن الحمادة|رانية العباسي|حمزة الخطيب|حمزة علي الخطيب|أبو مصعب السوري|أبو جابر الشيخ|عصام البويضاني|زهران علوش|باهوز إردال'.split('|'))
POS={'goalkeeper':'gk','defender':'dfn','forward':'fwd','striker':'fwd','midfielder':'mid','centre-back':'dfn','winger':'fwd','full-back':'dfn'}
yr=lambda l:min((int(x) for x in (re.match(r'(-?\d+)',v)[1] for v in l if re.match(r'-?\d+-',v))),default=None)
LA_={Q(r[0]):r[1].strip() for r in R('l_val.csv') if len(r)>1};LP={Q(r[0]):r[3].strip() for r in R('l_place.csv') if len(r)>3}
# تفاصيل دقيقة لآخر الأسئلة: مدينة الولادة، العقد، النادي، والمهنة بالزبط
ARB=re.compile(r'^[\u0621-\u0652 \-]{2,32}$')
def det(k,b):
    o={'c'+LP.get(Q(v),'') for v in C['P19'][k] if Q(v)!='Q858'}|{'t'+LA_.get(Q(v),'') for v in C['P54'][k]}|{'j'+LA_.get(Q(v),'') for v in C['P106'][k]}
    o={x for x in o if ARB.match(x[1:]) and not re.search('منتخب|تحت',x)}
    if b and b>=1880:o.add('b%d'%(b//10*10))
    return o
desc={Q(r[0]):r[1] for r in R('c_desc.csv')[1:]};out=[];why=defaultdict(int)
for u,t,n in R('c_base.csv')[1:]:
    k=Q(u);n=int(n);jobs=[LAB.get(Q(v),'') for v in C['P106'][k]+C['P39'][k]];T=set()
    if any(SKIP.search(j) for j in jobs) or re.sub(r'\s*\([^)]*\)','',t) in DROP or re.search(r'النبي|عليه السلام|\bنبي',t+' '+desc.get(k,'')):why['skip']+=1;continue
    for g,x in JOB:
        if any(x.search(j) for j in jobs):T.add(g)
    if not T:why['nojob']+=1;continue
    if C['P641'][k] and 'spt' not in T:T.add('spt')
    b,d=yr(C['P569'][k]),yr(C['P570'][k])
    if b and b>2007:why['young']+=1;continue
    if any(Q(v)=='Q6581072' for v in C['P21'][k]):T.add('w')
    if 'poet' in T or 'nov' in T:T.add('wr')
    if T&{'min','pm','pres','mp','dip'}:T.add('pol')
    e=b or (d and d-60)
    if d is None and (b or 0)>1935:T.add('liv' if b>1945 else '?liv')
    elif d is None and not b:T|={'?liv','?b50','?b70','?b85','?c19','?med','?anc','?d10'}
    if e:
        if e<580:T.add('anc')
        elif e<1500:T.add('med')
        elif e<1885:T.add('c19')
        elif e<1950:T.add('b50')
        if 1950<=e<1970:T.add('b69')
        if e>=1970:T.add('b70')
        if e>=1985:T.add('b85')
        if e>=1975:T.add('n')
        elif e>=1950 and (d or 2026)>2002:T.add('?n')
        if 1860<e<1918 and T&{'pol','war','jrn'}:T.add('?fr')
    if d and d>=2010:T.add('d10')
    if b and d and 0<d-b<45:T.add('yng')
    if re.search('إسرائيلي|إسرائيلية',desc.get(k,'')) or (e or 0)>1940 and any(Q(v)=='Q801' for v in C['P27'][k]) and not any(Q(v)=='Q858' for v in C['P27'][k]):why['notsy']+=1;continue
    m=[LAB.get(Q(v),'') for v in C['P1196'][k]]
    if any(re.search('homicide|capital|battle|killing',x) for x in m):T.add('kil')
    pb=[PL.get(Q(v)) for v in C['P19'][k]];pd=[PL.get(Q(v)) for v in C['P20'][k]]
    for x in pb:
        if x and x[1]:T.add(x[1])
    for x in pd:
        if x and x[1] and x[1] not in T:T.add('?'+x[1])
        if x and not x[0]:T.add('abr')
    nat={Q(v) for v in C['P27'][k]}
    if 'Q858' in nat and len(nat)==1 or 'Q858' not in nat and not nat and any(x and x[0] for x in pb):T.add('sy')
    elif 'Q858' in nat or (e or 0)<1920:T.add('?sy');len(nat)>1 and (e or 0)>1900 and T.add('?abr')
    else:T|={'?sy','abr'}
    for v in C['P413'][k]:
        for x,g in POS.items():
            if x in LAB.get(Q(v),''):T.add(g)
    if n>=30:T.add('wrl')
    elif n>=14:T.add('?wrl')
    T={x for x in T if not(x[0]=='?' and x[1:] in T)}
    nm=re.sub(r'\s*\([^)]*\)','',t).replace('|',' ').strip();ds=re.sub(r'[|`\\$]','',desc.get(k,'')).strip()
    if len(ds)>48:ds=ds[:48].rsplit(' ',1)[0]
    if re.search(r'\d',ds) and len(ds)<16:ds=''
    f=FAME.get(k,0)/1000
    if n>25:f*=(25/n)**1.2   # مشهور برّا أكتر من جوّا
    if T&{'anc'}:f*=.4
    if 'sy' not in T and (e or 0)>1900:f*=.3
    out.append((f,nm,ds,' '.join(sorted(T)),det(k,b)))
out.sort(key=lambda x:-x[0]);print(len(out),dict(why));print([o[1] for o in out[:40]])
TAGS=sorted({t.strip('?') for o in out for t in o[3].split()});AL=[c for c in map(chr,range(48,127)) if c not in '?\\`|'];assert len(TAGS)<=len(AL),len(TAGS)
from collections import Counter
N36=lambda n:(N36(n//36) if n>35 else '')+'0123456789abcdefghijklmnopqrstuvwxyz'[n%36]
XC=Counter(x for o in out for x in o[4]);XS=[x for x,c in XC.most_common() if not(x[0]=='j' and (c>25 or re.search('تسجيلات|تلفز|شخصية|موظف|مؤد',x))) and c>0];XI={x:N36(i) for i,x in enumerate(XS)}
enc=lambda s:''.join(('?' if t[0]=='?' else '')+AL[TAGS.index(t.strip('?'))] for t in s.split())
open(ROOT+'/js/mandal-wiki.js','w').write('// مولّد من tools/mandal-wiki.py — ويكي بيانات (CC0). الاسم|مين هو|الصفات|الشهرة\nMANDAL.K="%s";MANDAL.AL=%s;MANDAL.X=%s;MANDAL.W=`%s`;\n'%(' '.join(TAGS),json.dumps(''.join(AL)),json.dumps('|'.join(XS),ensure_ascii=False),'\n'.join(f'{n}|{d}|{enc(t)}|{max(1,round(p))}|{",".join(sorted(XI[y] for y in x if y in XI))}' for p,n,d,t,x in out)))
print('KB',os.path.getsize(ROOT+'/js/mandal-wiki.js')//1024,len(TAGS))
from collections import Counter
print(Counter(t for o in out for t in o[3].split()).most_common(90));sig=Counter(o[3] for o in out);print('same tags',sum(v for v in sig.values() if v>1),sig.most_common(4))
