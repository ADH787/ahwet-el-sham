# أبو صطيف بلبس كل بلد: بيكتب js/waiters.js (تلات صور لكل بلد: الجسم، رجل، ورجل). python3 tools/waiter.py [preview.png]
from PIL import Image
import base64,io,json,os,re,sys
R=os.path.join(os.path.dirname(__file__),'..')
C=lambda h:tuple(int(h[i:i+2],16) for i in (1,3,5))+(255,)
K='#140c1c';SK,SD,SL='#e8a878','#c07850','#f4c89c'
src=open(R+'/js/sprites.js').read();PAL=dict(re.findall(r"(\w):'(#\w+)'",src.split('PAL={')[1].split('}')[0]))
TRAY=re.search(r'tray:`\n(.*?)`',src,re.S).group(1).split('\n')
class L:
    def __init__(s):s.im=Image.new('RGBA',(56,70));s.p=s.im.load()
    def d(s,x,y,c):
        if 0<=x<56 and 0<=y<70:s.p[x,y]=C(c) if c else (0,0,0,0)
    def r(s,x,y,w,h,c):
        for j in range(h):
            for i in range(w):s.d(x+i,y+j,c)
    def rows(s,y,t,c):# t: [(x0,x1)..]
        for j,(a,b) in enumerate(t):s.r(a,y+j,b-a+1,1,c)
    def has(s,x,y):return 0<=x<56 and 0<=y<70 and s.p[x,y][3]>0
    def line(s):
        q=[(x,y) for y in range(70) for x in range(56) if not s.has(x,y) and any(s.has(x+a,y+b) for a,b in((1,0),(-1,0),(0,1),(0,-1)))]
        for x,y in q:s.d(x,y,K)
        return s
    def over(s,o):s.im.alpha_composite(o.im);s.p=s.im.load();return s
DARK=lambda h,k=.72:'#%02x%02x%02x'%tuple(int(v*k) for v in C(h)[:3])
LITE=lambda h,k=.35:'#%02x%02x%02x'%tuple(int(v+(255-v)*k) for v in C(h)[:3])
def head(o):
    a=L()
    a.r(15,30,8,4,SD);a.r(15,30,5,3,SK)                                  # رقبة
    a.rows(14,[(10,26)]*11+[(10,26),(11,25),(11,25),(12,24),(13,23),(15,21)],SK)
    for y in range(14,29):a.r(25 if y<25 else 23,y,2,1,SD)
    a.r(12,27,12,2,SD);a.r(13,29,10,1,SD)                                 # دقن محلوقة
    a.r(27,19,2,5,SD);a.d(27,20,SK);a.r(8,19,2,5,SK);a.d(9,21,SD)         # أدنين
    a.line()
    B,M,ML='#502810','#3c2418','#6c4428'
    for x in(12,19):                                                      # حواجب رفيعة مرفوعة، وعيون مدوّرة فيها لمعة
        a.r(x+1,16,3,1,B);a.d(x,17,B);a.d(x+4,17,B)
        a.r(x+1,19,2,3,'#301408');a.d(x+1,19,'#fff6dc')
    a.r(17,20,2,3,SL);a.r(16,22,4,2,SK);a.d(16,23,SD);a.d(19,23,SD);a.d(19,22,SD)
    a.r(10,23,3,2,'#f0a080');a.r(23,23,3,2,'#e09070')                     # خدود
    # شوارب زغيرة مبرومة لفوق، وتحتها ضحكة
    a.r(13,24,10,2,M);a.r(12,24,1,1,M);a.r(23,24,1,1,M);a.d(11,23,M);a.d(24,23,M);a.r(17,24,2,1,SK);a.r(14,24,2,1,ML);a.r(20,24,2,1,ML)
    a.d(14,26,'#a04038');a.d(21,26,'#a04038');a.r(15,27,6,1,'#a04038');a.r(16,28,4,1,SD)
    h=o['hat'];c=o.get('hc','#d8283c');b=L()
    if h in('fez','laf'):
        b.rows(1,[(12,24)]*3+[(11,25)]*5+[(10,26)]*6,c)
        for y in range(1,15):b.r(23,y,(24 if y<4 else 25 if y<9 else 26)-22,1,DARK(c));b.r(12,y,2,1,LITE(c,.25))
        b.r(13,1,11,1,LITE(c,.3))
    if h=='fez':b.line();b.r(17,0,3,1,K);b.r(20,0,7,1,K);b.r(27,1,2,7,K);b.r(26,8,4,4,K);b.d(27,12,K);b.d(29,12,K);b.d(27,9,'#4c3c50')
    if h=='laf':                                                          # طربوش وعليه لفّة
        w=o['wrap'];b.rows(7,[(9,27),(8,28),(7,29),(7,29),(7,29),(7,29),(8,28),(9,27)],w)
        for y in range(7,15):
            for x in range(7,30):
                if b.has(x,y):
                    q=(x+y*2)%7
                    if q==0:b.d(x,y,DARK(w,.78))
                    elif q==3 and y%2 and o.get('wd'):b.d(x,y,o['wd'])
        b.line()
    if h=='turban':                                                       # لفّة بيضا كبيرة
        w='#fff6dc';b.rows(1,[(14,22),(11,25),(10,26),(8,28),(7,29),(7,29),(7,29),(7,29),(7,29),(7,29),(8,28),(9,27),(10,26)],w)
        for y in range(1,14):
            for x in range(7,30):
                if b.has(x,y):
                    q=(x-y*2+40)%9
                    if q==0:b.d(x,y,'#c0c8d8')
                    if x>25 or y>12:b.d(x,y,'#c0c8d8')
        b.r(15,1,7,2,o.get('hc','#d8283c'));b.line()
    if h=='leb':                                                          # لبّادة صوف
        b.rows(3,[(14,22),(12,24),(11,25),(10,26),(10,26),(9,27),(9,27),(9,27),(9,27),(8,28),(8,28)],c)
        for y in range(3,14):
            for x in range(8,29):
                if b.has(x,y) and (x>23 or y>11):b.d(x,y,DARK(c))
                elif b.has(x,y) and (x*3+y*5)%11==0:b.d(x,y,LITE(c,.2))
        b.line()
    if h in('hatta','shm'):                                               # حطّة، مع عقال أو ملفوفة
        w=o['wrap'];d=o['wd']
        b.rows(3,[(13,23),(11,25),(10,26),(9,27),(8,28),(8,28),(7,29),(7,29),(7,29),(7,29),(7,29)],w)
        if h=='hatta':
            for y in range(14,38):b.r(5 if y>20 else 6,y,4 if y<30 else 6,1,w);b.r(28 if y<30 else 26,y,4 if y<30 else 6,1,w)
        else:
            b.r(7,14,3,5,w);b.r(27,14,3,6,w);b.r(28,20,4,9,w);b.r(29,29,3,5,w)
        for y in range(3,40):
            for x in range(0,40):
                if b.has(x,y):
                    if d and (x+y)%4==0 and (x-y)%4==0 or d and (x%4==1 and y%4==1):b.d(x,y,d)
                    if d and h=='shm' and (x+y*2)%9==0:b.d(x,y,d)
                    if x>27 and (x+y)%2==0 and not d:b.d(x,y,'#c0c8d8')
        b.line()
        if h=='hatta':b.r(7,9,23,2,K);b.r(8,12,21,1,K);b.r(9,9,4,1,'#4c3c50')
    return a.over(b)
def body(o):
    s=o['shirt'];sd=DARK(s,.8);a=L()
    # إيد شايلة الصينية
    u=o.get('slv',s);ud=DARK(u,.8)
    for i in range(12):a.r(28+i,36+i//4,1,8-i//5,u)
    for i in range(20):a.r(38+i//4,40-i,7-i//7,1,u if i<17 else SK)
    for i in range(16):a.d(43+i//4,41-i,ud)
    a.r(30,43,8,1,ud);a.r(42,21,6,3,o.get('cuff',ud));a.line()
    # كم التاني وعليه بشكير
    b=L();b.rows(35,[(5,10),(4,10),(3,10),(3,9),(3,9),(2,9),(2,9),(2,8),(2,8),(2,8),(3,9),(3,9),(4,10),(5,11)],u)
    b.r(2,40,1,6,ud);b.r(6,38,1,8,ud);b.r(8,48,5,4,SK);b.d(9,51,SD);b.d(11,51,SD);b.line()
    t=L();robe=o.get('robe')
    t.rows(33,[(12,24),(9,27),(8,29),(7,30),(7,30),(7,30)]+[(8,29)]*14,s)
    for y in range(35,53):t.r(27,y,3 if y<39 else 3,1,sd)
    if robe:
        t.rows(50,[(8,29),(8,29),(7,30),(7,30),(7,30),(6,30),(6,31),(6,31),(6,31),(5,31),(5,31),(5,32),(5,32),(5,32)],robe)
        t.rows(33,[(12,24),(9,27),(8,29),(7,30),(7,30),(7,30)]+[(8,29)]*12,robe)
        st=o.get('str')
        for y in range(33,64):
            for x in range(5,33):
                if t.has(x,y):
                    if st and x%4==1:t.d(x,y,st)
                    if st and x%4==2 and o.get('str2'):t.d(x,y,o['str2'])
                    if x>27:t.d(x,y,DARK(robe,.78))
        t.r(18,33,1,31,DARK(robe,.62))
        for y in range(56,64):t.d(12,y,DARK(robe,.75));t.d(24,y,DARK(robe,.75))
    v=o.get('vest')
    if v:
        vd,vl=DARK(v),LITE(v,.18);g=o.get('trim','#ffcc33')
        for y in range(34,53 if not o.get('coat') else 63):
            w=6 if y<38 else 7
            lx=(9 if y<35 else 8 if y<39 else 8) if y<53 else 6;rx=29 if y<53 else 31
            t.r(lx,y,14-lx+ (1 if y>40 else 0),1,v);t.r(23,y,rx-22,1,v);t.r(27,y,rx-26,1,vd);t.d(lx+1,y,vl)
            e=14 if y>40 else 13;t.d(e,y,g);t.d(23,y,g)
        if o.get('emb'):
            for y in(37,43,49):
                for x in(10,25):
                    for i,j in((0,0),(1,-1),(1,1),(2,0)):t.d(x+i,y+j,g)
        if o.get('fur'):
            for y in range(34,53):
                for x in(12,13,14,15,22,23,24):
                    if (x+y)%3:t.d(x,y,'#fff6dc')
                    else:t.d(x,y,'#d8c898')
    if not robe or v:
        for y in(38,42,46):t.d(18,y,o.get('btn','#c89838'))
    if not robe:t.r(16,33,2,2,LITE(s,.5));t.r(20,33,2,2,LITE(s,.5));t.r(18,33,1,3,SD)
    z=o.get('sash')
    if z:
        t.r(8,48,22,5,z);t.r(27,48,3,5,DARK(z))
        for x in range(8,30):
            if o.get('sash2'):
                if (x)%4<2:t.d(x,49,o['sash2']);t.d((x+2-8)%22+8,51,o['sash2'])
            elif x%3==0:t.d(x,50,DARK(z))
        t.r(24,53,4,6,z);t.d(24,58,DARK(z));t.d(26,58,DARK(z));t.r(24,53,1,6,DARK(z))
    t.line()
    w=L();w.r(3,42,7,9,'#fff6dc');w.r(9,42,1,9,'#c0c8d8');w.r(3,47,7,1,'#d8283c');w.r(3,49,7,1,'#d8283c');w.line() # بشكير
    q=L().over(a).over(t).over(b).over(w).over(head(o))
    for y in range(18):
        for x in range(36,56):q.d(x,y,None)
    for y in(18,19,20):
        for x in range(36,43):q.d(x,y,None)
    for y,row in enumerate(TRAY):
        for x,c in enumerate(row):
            if c!='.' and c in PAL:q.d(36+x,y,PAL[c])
    q.r(45,18,5,4,SK);q.r(49,18,1,4,SD);q.r(44,18,1,4,K);q.r(50,18,1,4,K)   # المعصم بين الإيد والكم
    return q.im
def legs(o,f):
    a=L();p=o['pants'];pd=DARK(p);sh=o.get('shoe','#88481c')
    if o.get('robe'):
        for x,up in((10,f),(20,0)):
            a.r(x+1,62,6,5-up*2,o.get('pants'));a.r(x-1,66-up*2,9,3,sh);a.r(x-1,68-up*2,9,1,DARK(sh))
        return a.line().im
    # شروال: وسيع وحجره نازل، وبيضيق عند الكاحل
    a.rows(52,[(8,29),(7,30),(6,31),(6,31),(5,32),(5,32),(5,32),(6,31)],p)
    for x,up in((7,f),(20,0)):
        a.r(x,59,10,3,p);a.r(x+1,62,8,2-up,p);a.r(x+2,63-up,6,2,LITE(p,.15) if p!=K else '#3c3038');a.r(x+1,65-up*2,7,1,'#fff6dc' if o.get('sock') else SD)
        a.r(x-1,66-up*2,10,3,sh);a.r(x-2,67-up*2,2,1,sh);a.r(x-1,68-up*2,10,1,DARK(sh))
    for y in range(53,62):
        for x in(11,17,22):
            if a.has(x,y) and (y+x)%5:a.d(x,y,pd)
        for x in(29,30,31):
            if a.has(x,y):a.d(x,y,pd)
        a.d(9,y,LITE(p,.18)) if a.has(9,y) else 0
    a.r(17,60,3,2,None);return a.line().im
T={
'sham':dict(hat='fez',shirt='#fff6dc',vest='#8c1430',emb=1,sash='#18a0a0',sash2='#ffcc33',pants='#3c3048',sock=1),
'halab':dict(hat='laf',wrap='#f0d890',wd='#c89838',shirt='#fff6dc',robe='#e8d8a8',str='#8c1430',str2='#c89838',vest='#1c3c5c',trim='#ffcc33',sash='#d8283c',sash2='#fff6dc',pants='#fff6dc'),
'homs':dict(hat='hatta',wrap='#fff6dc',wd='#3c3038',shirt='#fff6dc',vest='#34344a',trim='#c0c8d8',emb=1,sash='#7884a0',pants='#282434',shoe='#3c3038'),
'hama':dict(hat='laf',wrap='#fff6dc',wd='#2858a8',shirt='#fff6dc',robe='#d8e4f0',str='#2858a8',sash='#38b048',sash2='#fff6dc',pants='#fff6dc'),
'sahel':dict(hat='leb',hc='#c8a070',shirt='#fff6dc',vest='#2858a8',trim='#fff6dc',sash='#d8283c',pants='#1c4068',shoe='#502810'),
'idlib':dict(hat='shm',wrap='#fff6dc',wd='#d8283c',shirt='#e8d8a8',vest='#5c6c34',trim='#ffcc33',sash='#c89838',sash2='#88481c',pants='#6c4428'),
'tadmor':dict(hat='hatta',wrap='#fff6dc',wd='#d8283c',shirt='#fff6dc',robe='#fff6dc',vest='#88481c',coat=1,trim='#ffcc33',slv='#88481c',cuff='#ffcc33',pants='#fff6dc'),
'horan':dict(hat='turban',shirt='#fff6dc',vest='#282434',trim='#d8283c',emb=1,sash='#fff6dc',pants='#282434',shoe='#502810'),
'qalamoun':dict(hat='shm',wrap='#fff6dc',wd='#282434',shirt='#58a0c8',vest='#a87048',fur=1,trim='#fff6dc',sash='#5c3424',pants='#4c5068',sock=1),
'furat':dict(hat='hatta',wrap='#fff6dc',wd='#d8283c',shirt='#f0e4c8',robe='#f0e4c8',vest='#5c6478',trim='#3c4050',slv='#5c6478',pants='#f0e4c8',shoe='#502810')}
out={};shots=[]
for k,o in T.items():
    F=[body(o),legs(o,0),legs(o,1)];u=[]
    for im in F:
        b=io.BytesIO();im.save(b,'PNG',optimize=True);u.append('data:image/png;base64,'+base64.b64encode(b.getvalue()).decode())
    out[k]=u;s=F[1].copy();s.alpha_composite(F[0]);shots.append(s)
open(R+'/js/waiters.js','w').write('// أبو صطيف بلبس كل بلد. ملف مولّد من tools/waiter.py\nconst WAITER='+json.dumps(out,indent=1)+';\n')
if len(sys.argv)>1:
    z=Image.new('RGBA',(5*62,2*76),C('#c8a070'))
    for i,s in enumerate(shots):z.alpha_composite(s,(i%5*62+3,i//5*76+3))
    z.resize((z.width*5,z.height*5),0).convert('RGB').save(sys.argv[1])
