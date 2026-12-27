# أيقونة التطبيق: كاسة شاي شامية لابسة طربوش، قدّام قمرية بنجمة تمانية. python3 tools/icons.py
from PIL import Image
import math,os,sys
O=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(__file__),'..','art')
C=lambda h:tuple(int(h[i:i+2],16) for i in(1,3,5))
K='#140c1c';N=64;im=Image.new('RGB',(N,N),C('#0c5c68'));q=im.load()
def P(x,y,c):
    if 0<=x<N and 0<=y<N:q[x,y]=C(c)
def layer(f):  # رسمة إلها خط غامق حواليها
    m={};f(lambda x,y,c:m.__setitem__((x,y),c))
    for x,y in list(m):
        for a,b in((1,0),(-1,0),(0,1),(0,-1),(1,1),(-1,1),(1,-1),(-1,-1)):
            if(x+a,y+b) not in m:P(x+a,y+b,K)
    for(x,y),c in m.items():P(x,y,c)
# خلفية: نجمة تمانية كبيرة. الأطراف بلون واحد لأن التلفون بيقصّها دايرة
for y in range(N):
    for x in range(N):
        u,v=abs(x-31.5),abs(y-31.5);s=lambda k:max(u,v)<k or u+v<k*1.414
        c='#ffcc33' if s(24) and not s(22.6) else '#18a0a0' if s(22.6) and not s(20) else '#fff6dc' if s(20) and not s(19) else '#0a4c58' if s(19) else '#0c5c68' if (x+y)%8 and (x-y)%8 else '#0f6874'
        P(x,y,c)
CX=31
def saucer(p):
    for y in range(4):
        w=[15,16,14,9][y]
        for x in range(-w,w+2):p(CX+x,51+y,['#fff6dc','#fff6dc','#c89838','#e8d8a8'][y] if not(y==1 and x%4==0) else '#d8283c')
def glass(p):
    W=[11,11,11,10,10,9,8,8,8,9,10,11,11,11,10,9]
    for i,w in enumerate(W):
        y=35+i
        for x in range(-w,w+2):
            e=x<=-w+1 or x>=w
            c='#b8ecf8' if e else '#7c1c10' if x>w-4 else '#f08040' if x in(-w+3,-w+4) and 1<i<14 else '#c8381c'
            if i<1:c='#b8ecf8'
            if i==1 and not e:c='#f08040'
            if i==7 and not e:c='#ffcc33'
            if i>14:c='#b8ecf8'
            p(CX+x,y,c)
def fez(p):
    for y in range(16):
        w=9+y*4//15
        for x in range(-w,w+2):p(CX+x,17+y,'#8c1430' if x>w-5 else '#ff8868' if x in(-w+3,-w+4) and 1<y<13 else '#a81c34' if y>13 else '#d8283c')
def tassel(p):
    for x,y in[(0,15),(1,15),(2,15),(3,15),(4,15),(5,15),(6,16),(7,16),(8,16),(9,17),(10,17),(11,18),(12,19),(12,20)]:p(CX+x,y,'#3c3038');p(CX+x,y+1,'#3c3038')
    for y in range(22,30):
        for x in range(4):p(CX+11+x,y,'#ffcc33' if y<24 else '#3c3038' if x%2 else '#5c4c58')
layer(saucer);layer(glass);layer(fez);layer(tassel)
# وش بيضحك ع الكاسة
for f in(-5,5):
    for y in range(3):
        for x in range(2):P(CX+f+x,37+y,K)
    P(CX+f,37,'#ffffff')
for x in range(-2,4):P(CX+x,41,K)
P(CX-3,40,K);P(CX+4,40,K)
def out(name,size,pad=0):
    # pad: قص الأطراف لأيقونة أكبر برّا الدايرة
    a=im.crop((pad,pad,N-pad,N-pad));k=max(1,size//a.width);b=a.resize((a.width*k,a.height*k),0)
    if b.width!=size:b=a.resize((a.width*(k+1),)*2,0).resize((size,size),Image.LANCZOS)
    b.save(os.path.join(O,name),optimize=True)
out('icon-mask-512.png',512);out('icon-mask-192.png',192)
out('icon-512.png',512,6);out('icon-192.png',192,6);out('icon-180.png',180,6);out('icon-32.png',32,6)
