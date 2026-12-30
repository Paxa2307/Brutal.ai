import sys,os; sys.path.insert(0,os.path.dirname(__file__)); from common import *
import numpy as np
s=reset(); PREV='--at' in sys.argv; setup(s,576,1024,8,3,.05)
s.view_settings.view_transform='AgX'; s.view_settings.look='AgX - Medium High Contrast'; s.view_settings.exposure=.85
random.seed(11); np.random.seed(11)
# --- небо
wn=s.world.node_tree; N,L=wn.nodes,wn.links; bg=N.get('Background') or N.new('ShaderNodeBackground'); wo=N.get('World Output') or N.new('ShaderNodeOutputWorld'); L.new(bg.outputs[0],wo.inputs[0])
tc=N.new('ShaderNodeTexCoord'); sp=N.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Generated'],sp.inputs[0]); cr=N.new('ShaderNodeValToRGB'); L.new(sp.outputs[2],cr.inputs[0]); e=cr.color_ramp; e.elements[0].position=0; e.elements[0].color=(.030,.085,.11,1); e.elements[1].position=.55; e.elements[1].color=(.003,.008,.028,1); q=e.elements.new(.14); q.color=(.018,.045,.085,1); L.new(cr.outputs[0],bg.inputs[0]); bg.inputs[1].default_value=1.0
# --- материалы
m_body,b=mat('body',(.86,.82,.74),.32,coat=.6); n=m_body.node_tree
t1=n.nodes.new('ShaderNodeTexNoise'); t1.inputs['Scale'].default_value=9; t1.inputs['Detail'].default_value=8; o1=n.nodes.new('ShaderNodeTexCoord'); n.links.new(o1.outputs['Object'],t1.inputs['Vector']); r1=n.nodes.new('ShaderNodeValToRGB'); r1.color_ramp.elements[0].position=.60; r1.color_ramp.elements[0].color=(.86,.80,.69,1); r1.color_ramp.elements[1].position=.70; r1.color_ramp.elements[1].color=(.40,.24,.13,1); n.links.new(t1.outputs[0],r1.inputs[0]); n.links.new(r1.outputs[0],b.inputs['Base Color'])
m_or,_=mat('orange',(.88,.23,.05),.35,coat=.5); m_dk,_=mat('dark',(.045,.05,.06),.42,metal=.6); m_scr,_=mat('screen',(.004,.006,.010),.08,coat=1)
m_eye,b_eye=mat('eye',(.1,.8,1),.3,emit=(.05,.55,1),es=3); m_ant,b_ant=mat('ant',(1,.5,.2),.3,emit=(1,.30,.04),es=2); m_chk,b_chk=mat('chk',(1,.4,.4),.4,emit=(1,.28,.25),es=0)
# --- робот
R=link(bpy.data.objects.new('R',None)); BD=link(bpy.data.objects.new('BD',None),R); BD.location=(0,0,.30)
sph('torso',(0,0,.13),(.20,.17,.20),m_body,BD,p=2.7); sph('belt',(0,0,.03),(.206,.176,.028),m_or,BD,p=2.6); sph('btn',(0,-.168,.17),(.035,.012,.035),m_or,BD)
for sd in(-1,1): sph('bolt',(sd*.11,-.150,.03),(.012,.03,.012),m_dk,BD)
NK=link(bpy.data.objects.new('NK',None),BD); NK.location=(0,0,.33); 
for k in range(3): sph('nk',(0,0,-.012+k*.022),(.07-.006*k,.07-.006*k,.014),m_dk,NK)
HD=link(bpy.data.objects.new('HD',None),NK); HD.location=(0,0,.05)
sph('head',(0,0,.20),(.31,.25,.23),m_body,HD,p=3.0,n=72,k=40); sph('face',(0,-.052,.20),(.258,.212,.178),m_scr,HD,p=3.4,n=72,k=40); sph('rim',(0,-.034,.20),(.274,.215,.194),m_or,HD,p=3.3,n=72,k=40)
for sd in(-1,1): sph('ear',(sd*.315,0,.20),(.045,.085,.085),m_or,HD,p=2.4); sph('ear2',(sd*.352,0,.20),(.02,.05,.05),m_dk,HD)
AN=link(bpy.data.objects.new('AN',None),HD); AN.location=(.10,0,.42); tube('an',[(0,0,0),(.005,0,.08),(.02,0,.16)],.0085,m_dk,AN); sph('anb',(.022,0,.18),(.028,.028,.028),m_ant,AN); sph('anr',(0,0,.0),(.035,.035,.02),m_dk,AN)
EY=[]
def surf(x,z): # передняя поверхность экрана (суперэллипсоид)
    q=1-abs(x/.258)**3.4-abs(z/.178)**3.4; return -.052-.212*max(q,.02)**(1/3.4)
def patch(name,cx,cz,w,h,m,p=2.4,thick=.006): # эмблема, лежащая на изогнутом экране
    vs=[];fs=[];K=28;RR=7
    for r in range(RR+1):
        for j in range(K):
            a=2*math.pi*j/K;f=lambda v:math.copysign(abs(v)**(2/p),v); x=cx+w*f(math.cos(a))*r/RR; z=cz+h*f(math.sin(a))*r/RR; vs.append((x-cx,surf(x,z)-thick,z-cz))
    for r in range(RR):
        for j in range(K): fs.append((r*K+j,r*K+(j+1)%K,(r+1)*K+(j+1)%K,(r+1)*K+j))
    o=obj(name,vs,fs,m,True,HD); o.location=(cx,0,.20+cz); return o
def arc(name,cx,cz,w,h,th,m,up=1):
    vs=[];fs=[];K=22
    for j in range(K+1):
        a=math.pi*j/K; 
        for q in(-1,1):
            x=cx-math.cos(a)*(w+q*th); z=cz+up*math.sin(a)*(h+q*th); vs.append((x-cx,surf(x,z)-.006,z-cz))
    for j in range(K): fs.append((2*j,2*j+1,2*j+3,2*j+2))
    o=obj(name,vs,fs,m,True,HD); o.location=(cx,0,.20+cz); return o
for sd in(-1,1): EY.append((patch('eye',sd*.105,.02,.047,.066,m_eye),arc('hap',sd*.105,-.005,.046,.052,.013,m_eye),patch('chk',sd*.172,-.075,.026,.015,m_chk,2)))
MO=arc('mouth',0,-.072,.036,.024,.007,m_eye,-1); MO2=patch('mo2',0,-.085,.016,.018,m_eye,2)
AR=[]
for sd in(-1,1):
    a=link(bpy.data.objects.new('A',None),BD); a.location=(sd*.205,0,.24); sph('sh',(0,0,0),(.045,.045,.045),m_dk,a); tube('arm',[(0,0,0),(sd*.03,0,-.08),(sd*.035,0,-.15)],.022,m_dk,a); sph('hand',(sd*.036,0,-.19),(.048,.044,.052),m_or,a,p=2.4); AR.append(a)
FT=[]
for sd in(-1,1): f=sph('foot',(sd*.10,-.02,.055),(.085,.125,.058),m_or,R,p=2.8); FT.append(f)
LG=[tube('leg',[(sd*.095,0,.08),(sd*.095,0,.2),(sd*.09,0,.33)],.03,m_dk,R) for sd in(-1,1)]
# --- земля и трава
def gz(x,y): return .10*math.sin(x*.7+1)*math.cos(y*.55)+.05*math.sin(x*1.9+y*1.3)-.03+ -.012*(x*x+y*y)*(1 if y<0 else .55)
z0=gz(0,0); G=70; v=[];F=[]
for i in range(G+1):
    for j in range(G+1): x=(i/G-.5)*26;y=(j/G-.5)*26+4; v.append((x,y,gz(x,y)-z0))
for i in range(G):
    for j in range(G): a=i*(G+1)+j; F.append((a,a+G+1,a+G+2,a+1))
m_g,_=mat('ground',(.018,.030,.014),.95); obj('gr',v,F,m_g,True)
def tuft(k,nb,h0,m):
    v=[];F=[];rg=random.Random(k)
    for _ in range(nb):
        a=rg.random()*6.28;r=.16*math.sqrt(rg.random());x=r*math.cos(a);y=r*math.sin(a);h=h0*(.5+rg.random());d=rg.random()*6.28;ln=rg.uniform(.15,.75)*h;w=.0055*(1+rg.random());px,py=-math.sin(d)*w,math.cos(d)*w;n=len(v)
        for q in(0,.45,.8): c=ln*q*q; v+= [(x+math.cos(d)*c-px*(1-q*.6),y+math.sin(d)*c-py*(1-q*.6),h*q),(x+math.cos(d)*c+px*(1-q*.6),y+math.sin(d)*c+py*(1-q*.6),h*q)]
        v.append((x+math.cos(d)*ln,y+math.sin(d)*ln,h)); F+=[(n,n+1,n+3,n+2),(n+2,n+3,n+5,n+4),(n+4,n+5,n+6)]
    me=bpy.data.meshes.new('t%d'%k); me.from_pydata(v,[],F); me.materials.append(m); return me
def leafmat(nm,c):
    m,b=mat(nm,c,.55,spec=.3); n=m.node_tree; tr=n.nodes.new('ShaderNodeBsdfTranslucent'); tr.inputs[0].default_value=(c[0]*1.6,c[1]*1.5,c[2],1); mx=n.nodes.new('ShaderNodeMixShader'); mx.inputs[0].default_value=.35; out=[q for q in n.nodes if q.type=='OUTPUT_MATERIAL'][0]; n.links.new(b.outputs[0],mx.inputs[1]); n.links.new(tr.outputs[0],mx.inputs[2]); n.links.new(mx.outputs[0],out.inputs[0]); return m
gm=[leafmat('g1',(.045,.115,.030)),leafmat('g2',(.07,.13,.028)),leafmat('g3',(.028,.095,.045))]
TM=[tuft(k,95,.12+.028*(k%4),gm[k%3]) for k in range(8)]; TF=[]
for i in range(2300):
    y=-3.4+random.random()**1.25*13; x=random.uniform(-1,1)*(1.7+abs(y+3.6)*.55)
    d=math.hypot(x,y); 
    if d<.24: continue
    o=link(bpy.data.objects.new('g',random.choice(TM))); o.location=(x,y,gz(x,y)-z0); k=random.uniform(.7,1.35)*(.55 if d<.45 else .8 if d<.8 else 1); o.scale=(k,k,k); o.rotation_euler=(0,0,random.random()*6.28)
    if d<4: TF.append((o,o.rotation_euler.z,x,y))
# цветы
fl=[]; cs=[(.95,.75,.25),(.9,.35,.55),(.55,.55,1),(.95,.9,.85)]; fm=[mat('f%d'%i,c,.5,emit=c,es=.0) for i,c in enumerate(cs)]; m_st,_=mat('stem',(.06,.14,.04),.6)
for i in range(46):
    a=random.uniform(0,6.28);r=random.uniform(.42,2.6);x,y=r*math.cos(a),r*math.sin(a)*.9+.3
    if abs(x)<.35 and y<0 and y>-1.2: x+=.6*(1 if x>0 else -1)
    e0=link(bpy.data.objects.new('fl',None)); e0.location=(x,y,gz(x,y)-z0); h=random.uniform(.16,.32); tube('st',[(0,0,0),(.01,0,h/2),(0,.01,h)],.0045,m_st,e0,4); k=i%4
    hd=link(bpy.data.objects.new('h',None),e0); hd.location=(0,.01,h); hd.rotation_euler=(random.uniform(.3,1.0),0,random.uniform(-.7,.7))
    for p in range(6): q=sph('p',(.024*math.cos(p*1.047),.024*math.sin(p*1.047),.004),(.021,.011,.004),fm[k][0],hd,n=10,k=6); q.rotation_euler=(0,-.25,p*1.047)
    sph('c',(0,0,.004),(.011,.011,.008),fm[3 if k==0 else 0][0],hd,n=10,k=6); fl.append((e0,r))
# лес на фоне
m_tr,_=mat('tree',(.016,.040,.050),1)
for i in range(70):
    x=random.uniform(-13,13); y=random.uniform(10,17); h=random.uniform(3.5,7.5)
    for k in range(5):
        z=h*.12+k*h*.17; r=h*.17*(1-k*.17); kk=9; v=[(r*math.cos(a*6.283/kk),r*math.sin(a*6.283/kk),0) for a in range(kk)]+[(0,0,h*.30)]; o=obj('tr',v,[(a,(a+1)%kk,kk) for a in range(kk)],m_tr); o.location=(x,y,z-1.2)
# луна
m_mo,_=mat('moon',(1,1,1),1,emit=(.75,.86,1),es=5.5); moon=sph('moon',(-3.6,24,8.6),(1.15,1.15,1.15),m_mo); m_mo.cycles.emission_sampling='NONE'
light('SUN',(0,0,0),2.1,(.45,.65,1),.03,(math.radians(-58),math.radians(-18),0)); light('AREA',(-2.6,-2.4,2.6),9,(.35,.55,.9),2.5,(math.radians(48),0,math.radians(-46)))
# светлячок-герой
m_ff,b_ff=mat('ff',(1,.8,.3),.3,emit=(1,.50,.06),es=9); FF=sph('ff',(0,0,0),(.017,.017,.017),m_ff,n=16,k=10); m_ff.cycles.emission_sampling='NONE'; FL=light('POINT',(0,0,0),2.2,(1,.60,.20),.03)
# рой
m_sw,b_sw=mat('sw',(1,.8,.3),.3,emit=(1,.50,.07),es=6); m_sw.cycles.emission_sampling='NONE'; SW=[]
base=sph('sw0',(0,0,-50),(.010,.010,.010),m_sw,n=8,k=6)
for i in range(230):
    y=random.uniform(-2.2,8); x=random.uniform(-1,1)*(1.2+abs(y+3)*.5); o=link(bpy.data.objects.new('sw',base.data)); SW.append((o,x,y,random.uniform(0,2.6),random.random()*100,random.uniform(.22,.62)))
SL=[light('POINT',(x,y,.9),0,(1,.62,.22),.25) for x,y in((-1.0,-.7),(1.1,.2),(-.6,1.6),(1.6,2.8))]
C=cam(s,40); C.data.dof.use_dof=True; C.data.dof.aperture_fstop=1.1; C.data.lens
FPS=24; DUR=13
def ffpos(t):
    w=lambda k:Vector((n1(t*2.1+k)*.055,n1(t*1.9+k+9)*.05,n1(t*2.4+k+20)*.05))
    P=[(0,(1.7,-.9,1.55)),(1.3,(.62,-.75,1.0)),(2.2,(.42,-.62,1.12)),(3.4,(.30,-.62,1.16)),(4.1,(-.34,-.60,1.10)),(4.8,(-.22,-.62,1.28)),(5.5,(.03,-.52,1.08)),(6.05,(.0,-.335,.945)),(7.3,(.0,-.335,.945)),(7.9,(.12,-.5,1.35)),(9.2,(-.12,-.45,1.95)),(13,(.25,.4,3.4))]
    p=Vector(kf(t,P)); hold=sm(t,5.8,6.1)*(1-sm(t,7.3,7.6)); return p+w(3)*(1-hold)
def blink(t): return max([0]+[1-abs(t-b)/.085 for b in(1.02,3.62,5.02,6.45,9.0) if abs(t-b)<.085])
def frame(t,i):
    p=ffpos(t); FF.location=p; pulse=.82+.18*math.sin(t*9); vis=1; FL.location=p+Vector((0,-.03,.02)); FL.data.energy=2.0*pulse; b_ff.inputs['Emission Strength'].default_value=9*pulse
    wake=sm(t,1.05,1.6); happy=1 if t>6.62 and not(7.75<t<8.6) else 0; joy=sm(t,8.35,8.8)
    # направление взгляда
    hp=Vector((0,0,.93)); d=p-hp
    yaw=math.atan2(d.x,-d.y)*.55; pit=math.atan2(d.z,math.hypot(d.x,d.y))*.55
    if t>7.6: k=sm(t,7.6,8.4); up=.62; yaw=mix(yaw,.10*math.sin(t*1.1),k); pit=mix(pit,up,k)
    if 5.6<t<7.6: q=sm(t,5.7,6.0)*(1-sm(t,7.4,7.6)); pit=mix(pit,.03,q); yaw*=1-q
    yaw=mix(.12,yaw,wake); pit=mix(-.40,pit,wake); tilt=.10*math.sin(t*1.7)*wake*(1-sm(t,5.6,6.0)*(1-sm(t,7.3,7.7)))+.16*sm(t,3.3,3.8)*(1-sm(t,4.6,5.2))-.14*sm(t,6.6,6.9)*(1-sm(t,7.4,7.8))
    HD.rotation_euler=(-pit,tilt,yaw)
    br=math.sin(t*2.2)*.006
    hop=0;sq=0
    for a in(8.7,9.35,10.0,10.65): 
        u=(t-a)/.46
        if 0<u<1: hop=max(hop,4*u*(1-u)*.15)
        if -.25<u<0: sq=max(sq,1-abs(u+.12)/.13)
        if 1<u<1.3: sq=max(sq,1-abs(u-1.12)/.13)
    sq=max(0,sq); R.location=(0,0,hop); BD.location=(0,0,.30+br-.045*sq-.035*(1-wake)); BD.rotation_euler=(.10*(1-wake),.03*math.sin(t*1.7),yaw*.25); BD.scale=(1+.06*sq,1+.06*sq,1-.08*sq+.03*(hop/.15))
    sw=.12*math.sin(t*1.9)
    rz=[.10+sw*.4,.10-sw*.4]; up=joy*(2.35+.22*math.sin(t*13))
    for k,a in enumerate(AR): sd=-1 if k==0 else 1; hand=sm(t,5.3,5.9)*(1-sm(t,7.5,7.9))*.55; a.rotation_euler=(-hand*1.5+.15*math.sin(t*1.9+k),-sd*(rz[k]+up+hand*.3),0)
    for k,f in enumerate(FT): f.rotation_euler=(-.25*hop/.15,0,(-1 if k==0 else 1)*-.18)
    AN.rotation_euler=(.12*math.sin(t*5)*wake-.4*hop,.14*math.sin(t*4.1)*wake+.25*(1-wake),0)
    bl=blink(t); op=mix(.16,1,sm(t,1.05,1.35)); big=1+.22*sm(t,1.55,1.75)*(1-sm(t,2.4,2.9))+.18*sm(t,7.7,7.9)*(1-sm(t,8.5,8.6)); lx=cl(d.x*.10,-.030,.030)*wake; lz=cl((p.z-.95)*.09,-.02,.028)*wake
    for k,(ey,hap,ck) in enumerate(EY):
        sd=-1 if k==0 else 1; cross=(.020*-sd)*sm(t,5.8,6.1)*(1-sm(t,6.5,6.6)); x0=sd*.105+lx+cross
        h=0.0001 if happy else 1; ey.scale=(h*big,1 if h==1 else .0001,h*big*max(.07,op*(1-bl*.95))); ey.location=(x0,0,.22+lz-(.02*(1-op))); hap.scale=(1,1,1) if happy else (.0001,)*3; hap.location=(sd*.105+lx*.4,0,.200+lz*.5); ck.scale=(1,1,1) if t>6.62 else (.0001,)*3
    b_eye.inputs['Emission Strength'].default_value=mix(.5,3.0,wake); b_chk.inputs['Emission Strength'].default_value=2.2*sm(t,6.62,7.0); b_ant.inputs['Emission Strength'].default_value=mix(.2,2.2,wake)*(1+.5*math.sin(t*6))
    MO.scale=(1,1,1) if t>6.62 and not(7.75<t<8.5) else (.0001,)*3; MO2.scale=(1,1,1) if(1.6<t<2.8 or 5.7<t<6.5 or 7.75<t<8.5) else (.0001,)*3; MO.location=(lx*.5,0,.128)
    # рой
    k=sm(t,7.7,10.2); b_sw.inputs['Emission Strength'].default_value=6
    for o,x,y,z,ph,v in SW:
        st=7.6+hsh(ph)*1.7+max(0,y)*.10; u=t-st
        if u<0: o.location=(0,0,-60); continue
        o.location=(x+n1(u*.8+ph)*.28,y+n1(u*.7+ph+40)*.28,.05+z*.15+v*u*1.1*min(1,u*1.2)+n1(u*1.3+ph)*.08); g=min(1,u*3)*(.65+.5*(.5+.5*math.sin(t*4+ph*7))); o.scale=(g,g,g)
    for q,l in enumerate(SL): l.data.energy=9*k; l.location.z=.5+.5*k
    gust=.5+.5*n1(t*.5)
    for o,rz_,x,y in TF: a=.07*math.sin(t*1.8+x*1.6+y*.9)*(.6+gust); o.rotation_euler=(a*.7,a,rz_)
    # камера
    if t<3.0: u=t/3; P=Vector((mix(-.95,-.55,u),mix(-3.5,-2.95,u),mix(.52,.66,u))); T_=(mix(.05,.12,u),0,mix(.66,.74,u)); fov=mix(37,35,u); foc=2.95-.1*u
    elif t<7.55: u=(t-3)/4.55; a=mix(.30,-.24,sm(t,3,7.4)); rr=mix(1.95,1.62,u); P=Vector((math.sin(a)*rr,-math.cos(a)*rr,.96+.06*math.sin(u*3))); T_=(0,-.05,mix(.93,.91,u)); fov=mix(38,35,u); foc=rr-.26
    else: u=sm(t,7.55,12.6); a=mix(-.30,.28,(t-7.55)/5.45); rr=mix(2.6,4.6,u); P=Vector((math.sin(a)*rr,-math.cos(a)*rr,mix(.42,1.25,u))); T_=(0,0,mix(.86,1.30,u)); fov=mix(43,46,u); foc=rr-.1
    P+=Vector((n1(t*.6)*.012,0,n1(t*.5+7)*.012)); look(C,P,T_,n1(t*.4+3)*.008); C.data.angle=math.radians(fov); C.data.dof.focus_distance=foc; C.data.dof.aperture_fstop=1.6 if t<3 else 1.3 if t<7.55 else 2.0
run(s,frame,FPS,DUR,'prev/rb' if PREV else 'frames/rb')
