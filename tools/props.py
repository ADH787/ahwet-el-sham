# التلفون والفنجان، وبسينات قاعدة للي كانوا نايمين: بيكتب js/props.js. python3 tools/props.py <art.js من البناء> [preview]
from PIL import Image
import base64,io,json,os,re,sys
R=os.path.join(os.path.dirname(__file__),'..');C=lambda h:tuple(int(h[i:i+2],16) for i in(1,3,5))+(255,);K='#140c1c'
def url(im):b=io.BytesIO();im.save(b,'PNG',optimize=True);return 'data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
class G:
    def __init__(s,w,h):s.w,s.h=w,h;s.im=Image.new('RGBA',(w,h));s.p=s.im.load()
    def d(s,x,y,c):
        if 0<=x<s.w and 0<=y<s.h:s.p[x,y]=C(c) if c else (0,0,0,0)
    def r(s,x,y,w,h,c):
        for j in range(h):
            for i in range(w):s.d(x+i,y+j,c)
    def line(s):
        q=[(x,y) for y in range(s.h) for x in range(s.w) if not s.p[x,y][3] and any(0<=x+a<s.w and 0<=y+b<s.h and s.p[x+a,y+b][3] for a,b in((1,0),(-1,0),(0,1),(0,-1)))]
        for x,y in q:s.d(x,y,K)
        return s
# تلفون حيط بقرص
t=G(30,48);t.r(4,11,22,30,'#8c1430');t.r(5,10,20,1,'#8c1430');t.r(5,41,20,1,'#5c0c24');t.r(4,11,2,30,'#d8283c');t.r(5,10,18,1,'#ff8868');t.r(24,12,2,29,'#5c0c24')
for y in range(-8,9):
    for x in range(-8,9):
        d=(x*x+y*y)**.5
        if d<8.4:t.d(15+x,26+y,'#c89838' if d>7.3 else '#fff6dc' if d>2.6 else '#c89838' if d>1.4 else '#d8283c')
import math
for i in range(10):
    a=math.radians(-60-i*29);x=round(15+5.1*math.cos(a));y=round(26+5.1*math.sin(a));t.d(x,y,K);t.d(x+1,y,K) if i%5==0 else None
t.r(9,37,12,2,'#ffcc33');t.r(10,38,10,1,'#c89838')
t.r(1,3,28,4,'#502810');t.r(1,3,28,1,'#a05840');t.r(0,5,7,5,'#502810');t.r(23,5,7,5,'#502810');t.r(1,5,2,2,'#a05840');t.r(24,5,2,2,'#a05840');t.r(9,7,3,3,'#c89838');t.r(18,7,3,3,'#c89838')
t.line()
for i in range(18):t.d(2+(i%2),12+i,'#3c3038');t.d(2-(i%2)+0,13+i,K) if i%2 else None
for i in range(6):t.d(3+i,31+[0,2,3,3,2,1][i],K)
# فنجان وصحنه
c=G(18,14);c.r(4,2,9,7,'#fff6dc');c.r(5,9,7,1,'#fff6dc');c.r(11,2,2,7,'#c0c8d8');c.r(5,2,7,1,'#502810');c.r(4,4,9,1,'#18a0a0')
for x in(5,8,11):c.d(x,6,'#d8283c')
c.r(14,3,1,4,'#fff6dc');c.r(13,3,2,1,'#fff6dc');c.r(13,6,2,1,'#fff6dc');c.r(1,11,15,1,'#fff6dc');c.r(3,12,11,1,'#c0c8d8');c.line()
u=G(18,14);u.r(4,3,9,8,'#fff6dc');u.r(5,2,7,1,'#fff6dc');u.r(6,1,5,1,'#c0c8d8');u.r(11,3,2,8,'#c0c8d8');u.r(4,9,9,1,'#18a0a0')
for x in(5,8,11):u.d(x,7,'#d8283c')
u.r(14,6,1,4,'#fff6dc');u.r(13,6,2,1,'#fff6dc');u.r(13,9,2,1,'#fff6dc');u.r(1,11,15,1,'#fff6dc');u.r(3,12,11,1,'#c0c8d8');u.d(3,11,'#502810');u.d(8,11,'#502810');u.line()
f=G(15,8);f.r(4,2,7,4,'#7884a0');f.r(3,3,9,2,'#c0c8d8');f.r(4,2,6,1,'#5898b8');f.r(0,1,2,2,'#7884a0');f.r(0,5,2,2,'#7884a0');f.r(1,3,2,2,'#7884a0');f.d(10,3,K);f.line()
A=open(sys.argv[1]).read();g=lambda n:Image.open(io.BytesIO(base64.b64decode(re.search(r'"%s":\s*"data:image/png;base64,([^"]+)"'%n,A).group(1)))).convert('RGBA')
def swap(im,m):
    im=im.copy();p=im.load();m={C(a):C(b) for a,b in m.items()}
    for y in range(im.height):
        for x in range(im.width):p[x,y]=m.get(p[x,y],p[x,y])
    return im
k0,k5=g('k0'),g('k5')
o={'phone':t.im,'cup':c.im,'cupd':u.im,'fish':f.im,'s1':k5,'s3':swap(k0,{'#7884a0':'#f0d890','#3c3038':'#a05840'}),'s4':swap(k0,{'#7884a0':'#a05840','#3c3038':'#502810','#fff6dc':'#e0c08c'})}
J={k:url(v) for k,v in o.items()};J['open']=re.search(r'"open":\s*"([^"]+)"',A).group(1)
open(R+'/js/props.js','w').write('// أغراض القهوة اللي بتنكبس. ملف مولّد من tools/props.py\nconst PROPS='+json.dumps(J,indent=1)+';\n')
if len(sys.argv)>2:
    z=Image.new('RGBA',(230,50),C('#c8a070'));x=2
    for v in o.values():z.alpha_composite(v,(x,1));x+=v.width+3
    z.resize((230*6,300),0).convert('RGB').save(sys.argv[2])
