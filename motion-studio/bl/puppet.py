# Кукольная анимация: уличный угол 1915 и кабинет босса. 15 рисунков в секунду, как в покадровой съёмке.
import sys,os; sys.path.insert(0,os.path.dirname(__file__)); from common import *
from PIL import Image,ImageDraw,ImageFont
s=reset(); PREV='--at' in sys.argv; setup(s,1280,720,6,3,.06)
s.view_settings.view_transform='AgX'; s.view_settings.look='AgX - Medium High Contrast'; s.view_settings.exposure=.55; random.seed(5)
bg=s.world.node_tree.nodes.get('Background') or s.world.node_tree.nodes.new('ShaderNodeBackground'); bg.inputs[0].default_value=(.012,.022,.060,1); bg.inputs[1].default_value=1
wo=s.world.node_tree.nodes.get('World Output') or s.world.node_tree.nodes.new('ShaderNodeOutputWorld'); s.world.node_tree.links.new(bg.outputs[0],wo.inputs[0])
def felt(name,c,sc=60,st=.35,rough=.95):
    m,b=mat(name,c,rough,spec=.15); n=m.node_tree; t=n.nodes.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=sc; t.inputs['Detail'].default_value=3; o=n.nodes.new('ShaderNodeTexCoord'); n.links.new(o.outputs['Object'],t.inputs['Vector']); bp=n.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=st; bp.inputs['Distance'].default_value=.01; n.links.new(t.outputs[0],bp.inputs['Height']); n.links.new(bp.outputs[0],b.inputs['Normal']); return m
SK,_=mat('skin',(.88,.85,.78),.55,sss=.08); BK,_=mat('ink',(.012,.010,.014),.35); WH,_=mat('eye',(.95,.95,.95),.12,coat=.6); CK,_=mat('cheek',(.86,.42,.36),.7)
RED=felt('red',(.50,.025,.035)); BRN=felt('brn',(.23,.125,.055)); CAPM=felt('cap',(.27,.155,.065),45); PNT=felt('pnt',(.06,.055,.085)); SHOE,_=mat('shoe',(.035,.018,.015),.35); SUIT=felt('suit',(.022,.020,.034),70,.2); HATM=felt('hat',(.030,.028,.045),50,.25); GR=felt('grey',(.26,.25,.27),30,.6); SHIRT,_=mat('sh',(.82,.80,.76),.8)
def lathe(name,prof,m,par,dy=.82,n=40):
    v=[(r*math.cos(a*2*math.pi/n),r*dy*math.sin(a*2*math.pi/n),z) for r,z in prof for a in range(n)]; F=[(i*n+a,i*n+(a+1)%n,(i+1)*n+(a+1)%n,(i+1)*n+a) for i in range(len(prof)-1) for a in range(n)]+[tuple(range(n))[::-1],tuple((len(prof)-1)*n+a for a in range(n))]
    return obj(name,v,F,m,True,par)
def E(par,loc=(0,0,0)): o=link(bpy.data.objects.new('e',None),par); o.location=loc; return o
class Pup: pass
def puppet(x,y,S,rot,coat,kind,hat,old=0,tall=1.0,pants=PNT):
    q=Pup(); q.R=E(None,(x,y,0)); q.R.scale=(S,)*3; q.R.rotation_euler=(0,0,rot); q.B=E(q.R,(0,0,.14*tall)); H=.44*tall
    for sd in(-1,1): tube('leg',[(sd*.07,0,.05),(sd*.07,0,.12*tall),(sd*.065,0,.20*tall)],.045,pants,q.R); sph('shoe',(sd*.075,-.035,.035),(.058,.095,.038),SHOE,q.R,p=2.5)
    lathe('coat',[(.02,0),(.185,.0),(.192,.02),(.17,H*.45),(.135,H*.80),(.10,H*.95),(.05,H)],coat,q.B); tube('seam',[(0,-.158,.02),(0,-.142,H*.45),(0,-.112,H*.80)],.004,BK,q.B)
    for k in range(3): sph('btn',(.03,-.153+k*.012,.07+k*.09),(.012,.008,.012),BK,q.B,n=12,k=8)
    q.A=[]
    for sd in(-1,1): a=E(q.B,(sd*.115,-.01,H*.82)); L=.24*(.8+.2*tall); tube('arm',[(0,0,0),(sd*.035,-.01,-L*.5),(sd*.03,-.02,-L)],[.050,.052,.050],coat,a); h=sph('hand',(sd*.03,-.02,-L-.045),(.046,.046,.052),SK,a,n=20,k=12); q.A.append(a)
    q.L=L; q.H=E(q.B,(0,0,H+.19)); h=q.H; r=.24; sph('head',(0,0,0),(r,r,r*.98),SK,h,n=64,k=40)
    for sd in(-1,1): sph('ear',(sd*.235,.02,-.01),(.035,.04,.05),SK,h,n=20,k=12)
    q.e=[]; q.p=[]; q.br=[]; q.lid=[]
    for sd in(-1,1):
        X=sd*.088; g=E(h,(X,-.206,.025)); g.rotation_euler=(0,0,sd*.30); q.e.append(g); sph('ring',(0,0,0),(.074,.024,.080),BK,g,n=28,k=16); sph('wh',(0,-.007,0),(.063,.025,.069),WH,g,n=28,k=16); p=sph('pup',(0,-.029,0),(.026,.011,.029),BK,g,n=18,k=10); q.p.append(p); sph('gl',(-.008,-.010,.010),(.007,.003,.007),WH,p,n=10,k=6)
        l=sph('lid',(0,-.010,.052),(.076,.034,.050),SK,g,n=24,k=14); l2=sph('lidl',(0,-.026,.006),(.066,.012,.005),BK,g,n=20,k=8); q.lid.append((l,l2))
        b=E(h,(X,-.205,.135)); tube('brow',[(-.055,.010,-.006),(0,-.008,.010),(.055,.010,-.006)],.013 if not old else .022,GR if old else BK,b); q.br.append(b)
        if kind=='kid': c=sph('chk',(sd*.158,-.164,-.055),(.038,.012,.026),CK,h,n=20,k=10); c.rotation_euler=(0,0,sd*.75)
    q.m={'flat':tube('m',[(-.05,-.212,-.115),(0,-.219,-.115),(.05,-.212,-.115)],.008,BK,h),'sad':tube('m',[(-.055,-.205,-.130),(0,-.217,-.108),(.055,-.205,-.130)],.008,BK,h),'smirk':tube('m',[(-.05,-.210,-.118),(.02,-.214,-.125),(.075,-.202,-.090)],.009,BK,h)}
    o=E(h,(0,-.200,-.115)); sph('mo',(0,0,0),(.048,.022,.050),BK,o,n=24,k=14); sph('mt',(0,-.010,-.020),(.034,.016,.022),RED,o,n=20,k=10); q.m['open']=o
    if hat=='cap': k=E(h,(0,.01,.10)); k.rotation_euler=(-.08,0,0); sph('c',(0,.01,.07),(.275,.275,.125),CAPM,k,p=2.3); sph('band',(0,0,.0),(.248,.246,.045),CAPM,k,p=3); b=sph('brim',(0,-.235,-.012),(.175,.13,.016),CAPM,k,p=2.4); b.rotation_euler=(.22,0,0); sph('bt',(0,.01,.20),(.025,.025,.016),CAPM,k,n=14,k=8); [tube('sm',[(0,.01,.196),(.17*math.cos(a),.01+.17*math.sin(a),.165),(.262*math.cos(a),.01+.262*math.sin(a),.09)],.0035,BK,k) for a in(.5,1.6,2.7,3.8,4.71,5.6)]
    if hat=='fed': k=E(h,(0,.0,.10)); k.rotation_euler=(-.10,0,0); sph('c',(0,.01,.11),(.205,.215,.135),HATM,k,p=3); sph('band',(0,.01,.045),(.212,.222,.035),RED,k,p=3.4); sph('brim',(0,0,.012),(.345,.36,.018),HATM,k,p=2.2)
    if hat=='hair': sph('hr',(0,.035,.035),(.252,.235,.228),GR,h); [sph('sb',(sd*.215,-.045,.04),(.040,.06,.085),GR,h,n=20,k=12) for sd in(-1,1)]; fr=sph('hf',(.03,-.115,.185),(.17,.10,.050),GR,h); fr.rotation_euler=(.5,.12,0)
    return q
def face(q,m,lx=0,lz=0,lid=0,bl=0,brow=0,by=0):
    for k,o in q.m.items():
        for z in(o,*o.children): z.hide_render=k!=m
    for i,sd in enumerate((-1,1)):
        q.p[i].location=(lx*.030,-.029,lz*.030); c=max(lid,bl); l,l2=q.lid[i]; l.hide_render=l2.hide_render=c<.05; l.location=(0,-.010,mix(.10,.0,c)); l.scale=(1,1,mix(1,1.55,c)); l2.location=(0,-.034+.012*abs(c-.5),mix(.052,-.055,c)); q.br[i].rotation_euler=(0,sd*brow*.45,0); q.br[i].location.z=.135+by*.03
def tex(name,im):
    p=os.path.abspath('bl/%s.png'%name); im.save(p); m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes.get('Principled BSDF'); t=m.node_tree.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(p); m.node_tree.links.new(t.outputs[0],b.inputs['Base Color']); b.inputs['Roughness'].default_value=.85; return m
def card(name,w,h,m,par): o=obj(name,[(-w/2,0,-h/2),(w/2,0,-h/2),(w/2,0,h/2),(-w/2,0,h/2)],[(0,1,2,3)],m,parent=par); uv=o.data.uv_layers.new(); [setattr(uv.data[i],'uv',c) for i,c in enumerate([(0,0),(1,0),(1,1),(0,1)])]; return o
FB='/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf'; F_=lambda z: ImageFont.truetype(FB,z) if os.path.exists(FB) else ImageFont.load_default(z)
def news():
    im=Image.new('RGB',(400,520),(226,214,186)); d=ImageDraw.Draw(im); d.text((200,62),'EXTRA!',font=F_(82),fill=(20,16,18),anchor='mm'); d.rectangle((24,112,376,120),fill=(20,16,18)); d.rectangle((24,140,196,300),fill=(120,112,100))
    for i in range(9): d.rectangle((214,144+i*18,376-(i%3)*20,150+i*18),fill=(90,82,74))
    for i in range(10): d.rectangle((24,324+i*18,376-(i%4)*24,330+i*18),fill=(90,82,74))
    return im
def letter():
    im=Image.new('RGB',(560,400),(216,192,140)); d=ImageDraw.Draw(im); c=(16,12,16); d.ellipse((86,170,206,300),fill=c); d.rectangle((106,270,186,350),fill=c)
    for a,b,w in((92,90,30),(122,56,32),(154,52,32),(186,76,30)): d.line((a+(146-a)*.25,210,a,b),fill=c,width=w); d.ellipse((a-w/2,b-w/2,a+w/2,b+w/2),fill=c)
    d.line((190,230,244,170),fill=c,width=30); d.ellipse((229,155,259,185),fill=c); d.text((400,120),'PAGA',font=F_(84),fill=c,anchor='mm'); d.text((400,250),'$ 5',font=F_(110),fill=(150,16,26),anchor='mm'); return im
NEWS=tex('news',news()); LET=tex('letter',letter())
# --- улица
SN,b=mat('snow',(.80,.86,.96),.6,sss=.15); G=60; v=[];F=[]
for i in range(G+1):
    for j in range(G+1): x=(i/G-.5)*9;y=(j/G)*4.2-2.6; v.append((x,y,.02*n1(x*2.1+y*3)+.015*n1(x*5-y*4)-.02+.10*cl((y-.75)/.4)))
for i in range(G):
    for j in range(G): a=i*(G+1)+j; F.append((a,a+G+1,a+G+2,a+1))
obj('gr',v,F,SN,True); [sph('bank',(x,.95+.1*math.sin(x*9),.03),(.36,.20,.12+.06*hsh(x)),SN,p=2.1) for x in(-3.4,-2.7,-1.35,-.75,1.75,2.4,3.1)]
def brick(name,c1,c2):
    m,b=mat(name,c1,.95); n=m.node_tree; t=n.nodes.new('ShaderNodeTexBrick'); t.inputs['Color1'].default_value=(*c1,1); t.inputs['Color2'].default_value=(*c2,1); t.inputs['Mortar'].default_value=(.045,.035,.040,1); t.inputs['Scale'].default_value=5.2; t.inputs['Mortar Size'].default_value=.018; g=n.nodes.new('ShaderNodeTexCoord'); mp=n.nodes.new('ShaderNodeMapping'); mp.inputs['Rotation'].default_value=(math.pi/2,0,0); n.links.new(g.outputs['Object'],mp.inputs[0]); n.links.new(mp.outputs[0],t.inputs['Vector']); n.links.new(t.outputs[0],b.inputs['Base Color']); bp=n.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.6; bp.inputs['Distance'].default_value=-.02; n.links.new(t.outputs[1],bp.inputs['Height']); n.links.new(bp.outputs[0],b.inputs['Normal']); return m
B1=brick('b1',(.24,.075,.045),(.17,.055,.040)); B2=brick('b2',(.15,.085,.060),(.11,.065,.055)); TRIM,_=mat('trim',(.10,.055,.045),.8); IRON,_=mat('iron',(.012,.013,.018),.4,metal=.5)
W1,_=mat('w1',(1,.7,.3),.5,emit=(1,.42,.09),es=1.15); W2,_=mat('w2',(1,.7,.3),.5,emit=(1,.50,.14),es=.75); W0,_=mat('w0',(.02,.03,.06),.15)
for m in(W1,W2): m.cycles.emission_sampling='NONE'
def house(x0,w,h,m,seed):
    box('h',(x0+w/2,1.75,h/2),(w,1,h),m); box('cor',(x0+w/2,1.20,h),(w+.1,.22,.12),TRIM,bev=.02); sph('cs',(x0+w/2,1.20,h+.07),(w/2+.05,.13,.045),SN,p=5); n=int(w/.62)
    for f in range(3):
        for k in range(n):
            x=x0+(k+.5)*w/n; z=1.75+f*.95
            if z>h-.35: continue
            on=hsh(seed+f*7+k*3); box('fr',(x,1.235,z),(.40,.05,.62),TRIM,bev=.01); box('wi',(x,1.215,z),(.31,.04,.52),W1 if on>.62 else W2 if on>.35 else W0); box('mu',(x,1.19,z),(.31,.02,.022),TRIM); box('mv',(x,1.19,z),(.022,.02,.52),TRIM); box('sl',(x,1.17,z-.33),(.46,.14,.045),TRIM,bev=.01); sph('ss',(x,1.16,z-.30),(.23,.075,.028),SN,p=3.5,n=24,k=12)
house(-4.6,2.55,3.1,B2,1); house(-2.0,2.9,4.1,B1,4); house(.98,3.4,2.9,B2,9)
# лавка
box('shop',(-.55,1.20,.62),(2.3,.10,1.16),TRIM,bev=.02); box('gl',(-.95,1.14,.70),(1.25,.03,.70),W1); [box('gm',(-.95+k*.42,1.12,.70),(.03,.03,.70),TRIM) for k in(-1,0,1)]; box('door',(.22,1.13,.60),(.46,.04,1.0),B2); box('dg',(.22,1.10,.80),(.30,.03,.44),W2)
BRD,_=mat('bread',(.50,.24,.08),.7); [sph('br',(-1.44+k*.165,1.07,.41),(.085,.05,.055),BRD,n=20,k=12) for k in range(7)]
AW=[felt('aw0',(.45,.03,.04),40,.2),felt('aw1',(.72,.66,.55),40,.2)]
for k in range(12): x=-1.70+k*.192; obj('aw',[(x,1.15,1.42),(x+.192,1.15,1.42),(x+.192,.70,1.16),(x,.70,1.16),(x+.192,.69,1.06),(x+.096,.69,1.03),(x,.69,1.06)],[(0,1,2,3),(3,2,4,5,6)],AW[k%2])
sph('as',(-.55,1.02,1.40),(1.18,.17,.035),SN,p=4); light('AREA',(-.95,.95,.72),9,(1,.55,.20),.9,(math.radians(80),0,0))
# фонарь
LX=.95; tube('post',[(LX,.35,0),(LX,.35,1),(LX,.35,2.02)],.030,IRON); sph('pb',(LX,.35,.08),(.085,.085,.11),IRON,p=3); box('lt',(LX,.35,2.17),(.17,.17,.26),W1,bev=.01); lathe('cap',[(.02,2.42),(.17,2.31),(.17,2.29),(.02,2.29)],IRON,None,1).location=(LX,.35,0); sph('lcs',(LX,.35,2.40),(.13,.13,.05),SN,n=20,k=12)
LP=light('SPOT',(LX-.05,.10,2.25),230,(1,.66,.32),.07); LP.data.spot_size=math.radians(100); LP.data.spot_blend=.7; look(LP,(LX-.05,.10,2.25),(.05,-.35,.2)); light('POINT',(LX,.18,2.12),14,(1,.62,.28),.08)
light('AREA',(-2.8,-3.0,3.6),55,(.30,.45,1),3,(math.radians(48),0,math.radians(-42)))
mo,_=mat('moon',(1,1,1),1,emit=(.8,.88,1),es=3); sph('moon',(2.6,9,6.2),(.62,.62,.62),mo); mo.cycles.emission_sampling='NONE'
BOY=puppet(-.12,-.35,1.0,.10,BRN,'kid','cap'); sph('sc',(0,-.0,.395),(.155,.14,.055),RED,BOY.B,p=2.6); t=box('sct',(-.06,-.145,.30),(.075,.03,.20),RED,BOY.B,bev=.012); t.rotation_euler=(.10,.12,0)
PAP=E(BOY.A[1],(.03,-.03,-.29)); c1=card('np',.27,.35,NEWS,PAP); c1.location=(0,-.05,-.13); c1.rotation_euler=(0,math.pi,0)
STK=E(BOY.A[0],(-.01,-.05,-.26)); PW,_=mat('pw',(.74,.68,.55),.9); [box('st',(.004*(k%3),0,-.03+k*.019),(.25,.19,.015),PW,STK) for k in range(7)]
MAN=puppet(.98,-.42,1.14,-.85,SUIT,'man','fed',tall=1.5,pants=SUIT); LC=E(MAN.A[0],(-.03,-.04,-.34)); lc=card('let',.36,.26,LET,LC); lc.location=(0,-.04,-.06)
SNOW=[]; fb=sph('fl',(0,0,-9),(.011,.011,.011),SN,n=8,k=6)
for i in range(210): o=link(bpy.data.objects.new('f',fb.data)); k=random.uniform(.6,1.5); o.scale=(k,)*3; SNOW.append((o,random.uniform(-2.6,2.6),random.uniform(-2.2,.9),random.random()*3.2,random.uniform(.45,.8)))
# --- кабинет
OX=30; WD=mat('wood',(.16,.060,.028),.35,coat=.4)[0]; DW=felt('wall',(.055,.028,.035),8,.05); box('wl',(OX,1.6,1.6),(8,.1,4),DW); box('fl',(OX,0,-.05),(8,5,.1),WD); box('pan',(OX,1.52,.5),(8,.06,1.0),WD); [box('ps',(OX-3.6+k*.6,1.48,.5),(.05,.04,.9),TRIM) for k in range(13)]
BL,_=mat('bl',(.4,.55,1),.5,emit=(.22,.38,1),es=2.0); BL.cycles.emission_sampling='NONE'; box('wfr',(OX-1.45,1.52,1.75),(1.25,.08,1.35),TRIM,bev=.02); [box('bs',(OX-1.45,1.46,1.20+k*.105),(1.08,.02,.060),BL) for k in range(11)]
box('pf',(OX+1.35,1.52,1.85),(.80,.06,.95),mat('gold',(.55,.34,.10),.35,metal=.9)[0],bev=.02); pc=card('pic',.62,.77,NEWS,None); pc.location=(OX+1.35,1.475,1.85)
box('dk',(OX,-.55,.60),(2.5,.85,.09),WD,bev=.02); box('dk2',(OX,-.50,.28),(2.2,.6,.56),WD); CH=felt('chair',(.22,.02,.028),20,.15,.5); sph('chb',(OX,.42,.95),(.50,.12,.70),CH,p=4)
BOSS=puppet(OX,.10,1.22,0,SUIT,'man','hair',old=1,tall=1.15); BOSS.R.location.z=.18; H=.44*1.15
obj('shf',[(-.055,-.128,H*.93),(.055,-.128,H*.93),(0,-.160,H*.42)],[(0,2,1)],SHIRT,parent=BOSS.B); obj('tie',[(-.020,-.140,H*.92),(.020,-.140,H*.92),(.026,-.166,H*.52),(0,-.168,H*.45),(-.026,-.166,H*.52)],[(0,4,3,2,1)],RED,parent=BOSS.B); sph('col',(0,-.01,H*.95),(.112,.10,.032),SHIRT,BOSS.B,p=2.6)
GD,_=mat('coin',(.83,.55,.16),.28,metal=1); CO=[]
def coin(x,y,z): o=lathe('co',[(.001,0),(.052,0),(.055,.003),(.055,.012),(.052,.015),(.001,.015)],GD,None,1,24); o.location=(x,y,z); return o
random.seed(2)
for x,y,n in((-.62,-.52,9),(-.49,-.62,6),(-.74,-.66,12),(-.58,-.74,4)): [coin(OX+x+random.uniform(-.004,.004),y+random.uniform(-.004,.004),.645+k*.016) for k in range(n)]
for k in range(6): CO.append(coin(OX+.02+(k%3)*.035-.03,-.66+.02*(k%2),-5))
GRN,_=mat('grn',(.015,.16,.075),.15,coat=.8); tube('lps',[(OX+.78,-.42,.65),(OX+.78,-.42,.85),(OX+.78,-.46,1.06)],.014,GD); sph('lpb',(OX+.78,-.42,.66),(.11,.09,.02),GD,n=24,k=10); q=lathe('shd',[(.10,.0),(.20,-.12),(.195,-.125),(.09,-.01)],GRN,None,.75); q.location=(OX+.78,-.46,1.14); BU,_=mat('bu',(1,1,1),.5,emit=(1,.72,.36),es=12); sph('blb',(OX+.78,-.46,1.045),(.04,.04,.04),BU,n=16,k=10); light('POINT',(OX+.66,-.62,1.0),24,(1,.68,.34),.05)
light('AREA',(OX-1.2,-2.6,2.4),46,(.80,.76,1),1.6,(math.radians(52),0,math.radians(-32))); light('AREA',(OX-1.3,1.2,1.8),14,(.25,.42,1),1.0,(math.radians(-100),0,math.radians(-25)))
ENV=E(None,(OX,-2,.65)); EM,_=mat('env',(.80,.72,.55),.9); box('en',(0,0,.012),(.36,.22,.022),EM,ENV,bev=.004); sph('seal',(0,0,.026),(.028,.028,.008),RED,ENV,n=20,k=8); HN=E(ENV,(.06,-.11,.02)); HN.rotation_euler=(0,0,.75); sph('hh',(0,-.02,.03),(.075,.07,.045),SK,HN); [tube('fi',[(x,.0,.045),(x*1.1,.055,.045),(x*1.15,.085,.018)],.019,SK,HN) for x in(-.05,-.017,.017,.05)]; tube('sl',[(0,-.07,.04),(0,-.35,.06),(0,-.9,.10)],.075,BRN,HN); tube('cf',[(0,-.06,.04),(0,-.09,.04),(0,-.115,.04)],.070,SHIRT,HN)
C=cam(s,34); C.data.dof.use_dof=True; FPS=15; DUR=10.6; T1,T2=3.8,6.9
def frame(t,i):
    jt=lambda k,a=.006: (hsh(i*1.7+k)-.5)*2*a
    for o,x,y,z,v in SNOW: o.location=(x+.10*math.sin(t*1.5+z*9),y,3.2-((z+t*v)%3.2)) if t<T2 else (0,0,-9)
    bl=1 if any(a<=t<a+.13 for a in(1.0,2.93,4.6,6.0,8.0,9.9)) else 0; LP.data.energy=230*(1+.05*n1(t*9))
    if t<T2:
        sh=sm(t,.5,.9)*(1-sm(t,3.75,3.85)); w=math.sin(t*11)*.16*sh; look_up=sm(t,T1+.25,T1+.7); BOY.B.location.z=.14+.012*abs(math.sin(t*5.5))*sh; BOY.B.rotation_euler=(.10*look_up,.05*math.sin(t*5.5)*sh+jt(1),0)
        BOY.H.rotation_euler=(-.05-.24*look_up+jt(2),.07*math.sin(t*5.5)*sh+jt(3),.45*math.sin(t*1.7)*sh*.6+.55*look_up)
        BOY.A[1].rotation_euler=(-.35-.2*look_up,-(1.92*sh+.25+w),0); BOY.A[0].rotation_euler=(-.75,.10+.1*look_up,0); c1.rotation_euler=(0,math.pi*(sh>.5),0)
        call=sh>.5 and math.sin(t*8)>-.1; face(BOY,'open' if call else 'sad' if t>T1 else 'flat',.75*look_up,.75*look_up,0,bl,-.35-.65*look_up,.3+.6*look_up)
        k=sm(t,T1-.1,T1+.35); MAN.R.location=(9 if t<T1-.1 else mix(2.3,1.06,k),-.42,.02*abs(math.sin(k*9))); MAN.B.rotation_euler=(.17*sm(t,T1+.3,T1+.7)+jt(5),0,0); MAN.H.rotation_euler=(.30*sm(t,T1+.3,T1+.7),jt(6),0); g=sm(t,T1+.55,T1+.95); MAN.A[0].rotation_euler=(-1.30*g,.15,0); LC.rotation_euler=(1.30*g,0,.95*0); MAN.A[1].rotation_euler=(.1,-.15,0); lc.rotation_euler=(0,0,.95*.55); LC.hide_render=False; face(MAN,'smirk',0,-.6,.45,0,.7,-.5)
        if t<T1: u=t/T1; P=Vector((mix(-.75,-.35,u),mix(-3.5,-2.75,u),mix(1.05,.86,u))); Q=(mix(.05,.05,u),0,mix(.98,.80,u)); fov=37; foc=(P-Vector((-.05,-.45,.7))).length
        else: u=(t-T1)/(T2-T1); P=Vector((mix(.22,.34,u),mix(-3.25,-2.95,u),mix(.60,.66,u))); Q=(.44,-.2,mix(.90,.92,u)); fov=36; foc=(P-Vector((.3,-.5,.8))).length
        fs=2.2
    else:
        u=(t-T2)/(DUR-T2); a=sm(t,T2+.15,T2+1.15); r=sm(t,T2+1.35,T2+1.9); ENV.location=(OX-.05,mix(-1.7,-.72,a),.65); HN.location=(.06+.95*r,-.11-1.0*r,.02+.03*r); lk=sm(t,T2+.4,T2+.8)*(1-sm(t,T2+2.2,T2+2.5))
        BOSS.B.rotation_euler=(.05+jt(7,.004),0,0); BOSS.H.rotation_euler=(.18*lk+jt(8,.004),.03*math.sin(t*1.3),-.05); [setattr(A,'rotation_euler',(-1.02,sd*-.12*-1 if 0 else sd*.42,0)) for A,sd in zip(BOSS.A,(-1,1))]
        face(BOSS,'smirk' if t>T2+2.45 else 'flat',0,-.75*lk+.05,mix(.42,.34,sm(t,T2+2.2,T2+2.5)),bl,.35,-.2+.5*sm(t,T2+2.3,T2+2.6))
        for k,o in enumerate(CO):
            f=(t-(T2+1.7+k*.16))/.22; z0=.69+k*.016; o.location=(o.location.x,o.location.y,-5 if f<0 else mix(1.9,z0,cl(f)**2)+(.03*abs(math.sin((f-1)*6))*math.exp(-(f-1)*3) if f>1 else 0)); o.rotation_euler=(0,(1-cl(f))*3,0) if f>0 else (0,0,0)
        P=Vector((OX+mix(-.42,-.12,u),mix(-3.0,-2.15,u),mix(1.52,1.34,u))); Q=(OX+.03,0,mix(1.02,1.10,u)); fov=36; foc=(P-Vector((OX,-.15,1.1))).length; fs=2.6
    look(C,P,Q); C.data.angle=math.radians(fov); C.data.dof.focus_distance=foc; C.data.dof.aperture_fstop=fs
run(s,frame,FPS,DUR,'prev/pup' if PREV else 'frames/pup')
