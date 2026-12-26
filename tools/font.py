# بيعدّل خط Handjet (OFL): هاء وسطية أوضح، صفر بلا نقطة، وضعف عدد البكسلات (Scale2x). الاستعمال: python3 font.py in.ttf out.woff الوزن
import sys
from fontTools.ttLib import TTFont
from fontTools.ttLib.tables._g_l_y_f import Glyph
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools import subset
# سفاري ما بيوصل الحروف إلا إذا الخط بيصرّح إنه بيدعم "arab"، ومنعطيه كمان أشكال الحروف الجاهزة (U+FE70…)
def arab(f):
    import copy,unicodedata
    for t in('GSUB','GPOS'):
        L=f[t].table.ScriptList;R=L.ScriptRecord
        if any(r.ScriptTag=='arab' for r in R):continue
        r=copy.deepcopy(next(r for r in R if r.ScriptTag=='DFLT'));r.ScriptTag='arab';r.Script.LangSysRecord=[];r.Script.LangSysCount=0
        R.append(r);R.sort(key=lambda r:r.ScriptTag);L.ScriptCount=len(R)
    g=f['GSUB'].table;m={}
    for r in g.FeatureList.FeatureRecord:
        if r.FeatureTag in('init','medi','fina'):
            for i in r.Feature.LookupListIndex:
                for st in g.LookupList.Lookup[i].SubTable:m.setdefault(r.FeatureTag,{}).update(getattr(st,'ExtSubTable',st).mapping)
    cm=f.getBestCmap();add={}
    for u in[*range(0xfb50,0xfc00),*range(0xfe80,0xfef5)]:
        d=unicodedata.decomposition(chr(u)).split()
        if len(d)!=2:continue
        b=cm.get(int(d[1],16));k={'<initial>':'init','<medial>':'medi','<final>':'fina','<isolated>':''}.get(d[0])
        if b and k is not None:
            v=m[k].get(b) if k else b
            if v:add[u]=v
    for t in f['cmap'].tables:
        if t.isUnicode():t.cmap.update(add)
    return len(add)
src,out,w=sys.argv[1:]
f=TTFont(src)
o=subset.Options();o.layout_features=['*'];o.name_IDs=['*'];o.hinting=False;o.glyph_names=True
s=subset.Subsetter(o);s.populate(unicodes=[*range(0x20,0x100),*range(0x600,0x700),0x200c,0x200d,0x200e,0x200f,*range(0x2010,0x2027),0x2212]);s.subset(f)
G=f['glyf'];U=480;px=G['pixel'];ext=(px.xMax-px.xMin-U)/2;ox=(px.xMax+px.xMin-U)/2;oy=(px.yMax+px.yMin-U)/2
def cells(n,dx=0,dy=0):
    if n=='pixel':return {(dx,dy)}
    g=G[n]
    if not g.isComposite():return set()
    r=set()
    for c in g.components:r|=cells(c.glyphName,dx+c.x,dy+c.y)
    return r
rows=['...XXXX...','..X....X..','..X....X..','..X....X..','XXXXXXXXXX','..X....X..','..X....X..','...XXXX...'] # السطر الخامس هو سطر الكتابة
C={n:cells(n) for n in f.getGlyphOrder()}
C['arHeh.medi']={(i*U,(4-j)*U) for j,r in enumerate(rows) for i,c in enumerate(r) if c=='X'}
C['zero']=set(C['O']);f['hmtx']['zero']=f['hmtx']['O']
new={}
for n,c in C.items():
    if not c or n=='pixel':continue
    H=U//2;g={(x//H+a,y//H+b) for x,y in c for a in(0,1) for b in(0,1)}
    F=lambda x,y:(x,y) in g
    s=set(g)
    for x,y in {(x+i,y+j) for x,y in g for i in(-1,0,1) for j in(-1,0,1)}:
        for i,j in((1,1),(1,-1),(-1,1),(-1,-1)):
            near=F(x+i,y) and F(x,y+j);far=F(x-i,y) or F(x,y-j)
            if near and not far:
                # درجة بين بكسلين بالقطر: منعبّيها. زاوية برّانية لخط طويل: منبريها
                if not F(x,y) and not F(x+i,y+j):s.add((x,y))
                elif F(x,y) and F(x+2*i,y) and F(x,y+2*j) and F(x+i,y+j):s.discard((x,y))
    pen=TTGlyphPen(None);e=ext
    for y in sorted({y for _,y in s}):
        xs=sorted(x for x,yy in s if yy==y);i=0
        while i<len(xs):
            j=i
            while j+1<len(xs) and xs[j+1]==xs[j]+1:j+=1
            a,b=round(ox+xs[i]*H-e),round(ox+(xs[j]+1)*H+e);lo,hi=round(oy+y*H-e),round(oy+(y+1)*H+e)
            pen.moveTo((a,lo));pen.lineTo((a,hi));pen.lineTo((b,hi));pen.lineTo((b,lo));pen.closePath();i=j+1
    new[n]=pen.glyph()
for n,g in new.items():
    G[n]=g;g.recalcBounds(G);f['hmtx'][n]=(f['hmtx'][n][0],g.xMin)
for n in f['name'].names:
    if n.nameID in(1,3,4,6,16):n.string='AhwaPixel'+('-'+w if n.nameID in(3,4,6) else '')
arab(f);f.flavor='woff';f.save(out);print(w,'ext',ext,len(new))
