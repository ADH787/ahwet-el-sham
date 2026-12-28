# زينة رمضان: art/ramadan.png (نفس قياس القهوة) وart/msh.png المسحّراتي. python3 tools/ramadan.py
from PIL import Image
import math,os
R=os.path.join(os.path.dirname(__file__),'..','art')
C=lambda h:tuple(int(h[i:i+2],16) for i in (1,3,5))+(255,)
K,Y,Yl,Br,Dk=C('#140c1c'),C('#ffcc33'),C('#ffe88c'),C('#c89838'),C('#88481c')
def outline(im):
    p=im.load();w,h=im.size;o=im.copy();q=o.load()
    for y in range(h):
        for x in range(w):
            if p[x,y][3]==0 and any(0<=x+a<w and 0<=y+b<h and p[x+a,y+b][3] for a,b in((1,0),(-1,0),(0,1),(0,-1))):q[x,y]=K
    return o
W,H=2471,300;im=Image.new('RGBA',(W,H));p=im.load()
def P(x,y,c):
    x,y=round(x),round(y)
    if 0<=x<W and 0<=y<H:p[x,y]=c
FL=[C(c) for c in('#d8283c','#ffcc33','#18a0a0','#fff6dc','#f07818','#38b048')]
# حدود الزوايا من اليمين، متل tools/scene.js
ED=[7083];[ED.append(ED[-1]-w) for w in(960,560,560,560,560,560,560,980,560,560,560)]
for i in range(len(ED)-1):
    a,b=ED[i+1]/3,ED[i]/3;S=b-a;y0,sag=70,34
    f=lambda x:y0+sag*(1-((x-(a+b)/2)/(S/2))**2)
    n=0;x=a+8
    while x<b-14:
        c=FL[n%6];d=tuple(int(v*.72) for v in c[:3])+(255,)
        if n%4==2: # هلال ونجمة
            cx,cy=x+4,f(x+4)+9
            for u in range(-5,6):
                for v in range(-6,7):
                    if u*u+v*v<=30 and (u-3)**2+(v+1)**2>17:P(cx+u,cy+v,Yl if u<-3 else Y)
            for u,v in((3,-1),(2,0),(3,0),(4,0),(3,1)):P(cx+u,cy+v-1,C('#fff6dc'))
        else:
            for v in range(10):
                w=int((9-v)/2)
                for u in range(-w,w+1):P(x+4+u,f(x+4)+2+v,c if u<=0 else d)
        x+=13;n+=1
    for x in range(round(a),round(b)):P(x,f(x),K);P(x,f(x)+1,Br)
# فوانيس كبار ع الأرض
def fan(cx,by,col):
    for y in range(46):
        w=2 if y<4 else 3+(y-4)*1.1 if y<12 else 12 if y<14 else 9+(y-14)*.12 if y<36 else 13 if y<39 else 11 if y<42 else 14
        for u in range(-round(w),round(w)+1):
            g=14<=y<36
            if g and abs(u) not in(4,round(w)) : 
                k=0 if abs(u)<4 else 1;d=abs(u)*1.0+abs(y-26)*.8;c=C('#fff6dc') if d<3 else Yl if d<6 else (Y if not k else C(col[(y//5+(u>0))%len(col)]))
            else:c=Yl if u<-w*.4 else Dk if u>w*.45 else Br
            P(cx+u,by-46+y,c)
    for t in range(40):
        a=t/40*math.pi*2;P(cx+5*math.cos(a),by-51+5*math.sin(a),Br)
fan(2878//3,250,['#d8283c','#18a0a0','#2858a8']);fan(1783//3+16,250,['#38b048','#d8283c','#f07818']);fan(4443//3-46,250,['#2858a8','#d8283c','#38b048'])
outline(im).save(f'{R}/ramadan.png',optimize=True)
# المسحّراتي
w,h=44,60;m=Image.new('RGBA',(w,h));q=m.load()
def B(x,y,a,b,c):
    for j in range(b):
        for i in range(a):
            if 0<=x+i<w and 0<=y+j<h:q[x+i,y+j]=C(c)
wh,ws,sk,sd='#fff6dc','#d8c898','#e8a878','#b87850'
for y in range(25,56):
    ww=8+int((y-25)*.13);B(22-ww,y,ww*2,1,wh);B(22+ww-4,y,4,1,ws)
for x in(17,22,27):B(x,34,1,21,ws)
B(13,25,7,18,'#88481c');B(24,25,7,18,'#88481c');B(13,25,2,18,'#a86830');B(29,25,2,18,'#502810');B(19,25,1,18,'#ffcc33');B(24,25,1,18,'#ffcc33')
B(14,42,17,4,'#d8283c');B(14,43,17,1,'#ffcc33');B(27,42,4,4,'#8c1430')
B(14,56,7,3,'#502810');B(24,56,7,3,'#502810')
B(16,11,13,12,sk);B(26,12,3,10,sd);B(18,15,2,2,'#140c1c');B(24,15,2,2,'#140c1c');B(17,13,4,1,'#7884a0');B(23,13,4,1,'#7884a0');B(21,16,2,4,sd)
B(16,20,13,5,'#c0c8d8');B(18,19,8,2,'#fff6dc');B(20,21,4,1,'#8c1430');B(18,25,9,2,'#c0c8d8')
B(14,4,17,7,wh);B(16,2,13,2,wh);B(14,6,17,1,ws);B(15,9,16,1,ws);B(27,4,4,7,ws);B(19,1,7,2,'#d8283c')
B(9,27,5,9,wh);B(6,34,6,4,wh);B(4,35,3,3,sk)
B(31,26,5,6,wh);B(34,21,4,7,wh);B(35,17,3,4,sk)
for i in range(9):B(34-i,17-i+0,2,1,'#c89838')
B(24,7,3,3,'#f07818')
for y in range(36,50):
    ww=[8,9,9,8,8,7,7,6,6,5,5,4,3,2][y-36];B(9-ww,y,ww*2,1,'#c89838');B(9+ww-3,y,3,1,'#88481c')
B(1,36,16,3,wh);B(2,35,14,1,wh);B(1,39,16,1,'#d8283c')
for i in range(12):B(13+i//2,34-i//1+0,1,1,'#502810') if i<3 else None
outline(m).save(f'{R}/msh.png',optimize=True)
