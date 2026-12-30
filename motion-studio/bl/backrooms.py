import sys,os; sys.path.insert(0,os.path.dirname(__file__)); from common import *
s=reset(); PREV='--at' in sys.argv
setup(s,360,640,6,3,.05); s.cycles.use_adaptive_sampling=False; s.cycles.diffuse_bounces=2; s.view_settings.view_transform='Standard'; s.view_settings.exposure=1.8
s.world.node_tree.nodes['Background'].inputs[0].default_value=(0,0,0,1) if 'Background' in s.world.node_tree.nodes else None
def nodes(m): return m.node_tree.nodes,m.node_tree.links
H=2.7
# обои
m_w,b=mat('wall',(.62,.52,.18),.75); N,L=nodes(m_w); tc=N.new('ShaderNodeNewGeometry'); sep=N.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Position'],sep.inputs[0])
ad=N.new('ShaderNodeMath'); ad.operation='ADD'; L.new(sep.outputs[0],ad.inputs[0]); L.new(sep.outputs[1],ad.inputs[1])
def M(op,a,b=None,c=None):
    n=N.new('ShaderNodeMath'); n.operation=op
    for i,x in enumerate((a,b,c)):
        if x is None: continue
        if isinstance(x,(int,float)): n.inputs[i].default_value=x
        else: L.new(x,n.inputs[i])
    return n.outputs[0]
u=ad.outputs[0]; v=sep.outputs[2]
st=M('SMOOTH_MIN',M('PINGPONG',u,.11),.09,.02); chev=M('PINGPONG',M('ADD',v,M('MULTIPLY',M('PINGPONG',u,.055),1.3)),.05)
pat=M('GREATER_THAN',chev,.036); line=M('LESS_THAN',M('PINGPONG',u,.11),.006)
nt=N.new('ShaderNodeTexNoise'); nt.inputs['Scale'].default_value=1.3; nt.inputs['Detail'].default_value=3; L.new(tc.outputs['Position'],nt.inputs['Vector'])
stain=M('SMOOTHSTEP' if False else 'MULTIPLY',M('MAXIMUM',M('SUBTRACT',nt.outputs[0],.52),0),3.2)
low=M('MULTIPLY',M('MAXIMUM',M('SUBTRACT',.5,v),0),.7)
dark=M('ADD',M('ADD',M('MULTIPLY',pat,.26),M('MULTIPLY',line,.3)),M('ADD',stain,low))
mx=N.new('ShaderNodeMix'); mx.data_type='RGBA'; L.new(M('MINIMUM',dark,.85),mx.inputs[0]); mx.inputs[6].default_value=(.66,.55,.19,1); mx.inputs[7].default_value=(.20,.125,.03,1); L.new(mx.outputs[2],b.inputs['Base Color'])
# ковролин
m_f,b=mat('carpet',(.3,.22,.08),.98); N,L=nodes(m_f); g=N.new('ShaderNodeNewGeometry'); a=N.new('ShaderNodeTexNoise'); a.inputs['Scale'].default_value=70; a.inputs['Detail'].default_value=3; L.new(g.outputs['Position'],a.inputs['Vector']); a2=N.new('ShaderNodeTexNoise'); a2.inputs['Scale'].default_value=.9; a2.inputs['Detail'].default_value=2; L.new(g.outputs['Position'],a2.inputs['Vector'])
mx=N.new('ShaderNodeMix'); mx.data_type='RGBA'; L.new(M('ADD',M('MULTIPLY',a.outputs[0],.55),M('MULTIPLY',M('SUBTRACT',a2.outputs[0],.4),1.5)),mx.inputs[0]); mx.inputs[6].default_value=(.40,.29,.12,1); mx.inputs[7].default_value=(.12,.075,.025,1); L.new(mx.outputs[2],b.inputs['Base Color'])
# потолок
m_c,b=mat('ceil',(.6,.55,.38),.9); N,L=nodes(m_c); g=N.new('ShaderNodeNewGeometry'); sep=N.new('ShaderNodeSeparateXYZ'); L.new(g.outputs['Position'],sep.inputs[0]); gx=M('LESS_THAN',M('PINGPONG',sep.outputs[0],.3),.012); gy=M('LESS_THAN',M('PINGPONG',sep.outputs[1],.3),.012); sp=N.new('ShaderNodeTexNoise'); sp.inputs['Scale'].default_value=90; L.new(g.outputs['Position'],sp.inputs['Vector']); a2=N.new('ShaderNodeTexNoise'); a2.inputs['Scale'].default_value=1.1; a2.inputs['Detail'].default_value=2; L.new(g.outputs['Position'],a2.inputs['Vector'])
mx=N.new('ShaderNodeMix'); mx.data_type='RGBA'; L.new(M('MINIMUM',M('ADD',M('MULTIPLY',M('MAXIMUM',gx,gy),.6),M('ADD',M('MULTIPLY',M('GREATER_THAN',sp.outputs[0],.62),.25),M('MULTIPLY',M('MAXIMUM',M('SUBTRACT',a2.outputs[0],.55),0),4))),.9),mx.inputs[0]); mx.inputs[6].default_value=(.68,.62,.42,1); mx.inputs[7].default_value=(.2,.15,.06,1); L.new(mx.outputs[2],b.inputs['Base Color'])
m_b,_=mat('plinth',(.30,.22,.07),.6)
obj('f',[(-20,-10,0),(20,-10,0),(20,50,0),(-20,50,0)],[(0,1,2,3)],m_f); obj('c',[(-20,-10,H),(20,-10,H),(20,50,H),(-20,50,H)],[(3,2,1,0)],m_c)
WI=[0]
def wall(x0,y0,x1,y1): # прямоугольник в плане
    WI[0]+=1; q=WI[0]*.0016; x0-=q;y0-=q;x1+=q;y1+=q
    c=((x0+x1)/2,(y0+y1)/2); box('w',(*c,H/2),(abs(x1-x0),abs(y1-y0),H),m_w); box('p',(*c,.05),(abs(x1-x0)+.03,abs(y1-y0)+.03,.1),m_b)
# план: зал 0..9, потом длинный коридор по +Y, ширина 2.4
for x0,y0,x1,y1 in [(-6.2,-4,-6,12),(6,-4,6.2,9),(-6,-4.2,6,-4),(-3.2,2.2,-2.2,2.45),(-3.2,2.2,-2.95,5.2),(1.9,1.2,2.4,1.7),(3.0,3.6,6,3.85),(-1.5,5.9,-1.0,6.4),(2.6,6.3,2.85,9),
 (-6,9,-1.2,9.2),(1.2,9,6,9.2),(-1.4,9,-1.2,17),(1.2,9,1.4,14),(1.4,13.8,5,14),(1.2,16.2,1.4,44),(1.4,16.2,5,16.4),(5,13.8,5.2,16.4),(-1.4,19.5,-1.2,44),(-5,16.8,-1.4,17),(-5,19.5,-1.4,19.7),(-5.2,16.8,-5,19.7),(-1.4,43,1.4,43.2)]: wall(x0,y0,x1,y1)
# светильники
LM=[]; m_t,_=mat('trim',(.75,.7,.55),.5)
def lamp(x,y,k,sx=1.15,sy=.55):
    m,b=mat('L%d'%len(LM),(.9,.85,.6),.4,emit=(1,.90,.60),es=k); LM.append((b,k,x,y)); box('l',(x,y,H-.012),(sx,sy,.02),m); 
    for dx,dy,ax,ay in((0,sy/2+.02,sx+.08,.04),(0,-sy/2-.02,sx+.08,.04),(sx/2+.02,0,.04,sy+.08),(-sx/2-.02,0,.04,sy+.08)): box('t',(x+dx,y+dy,H-.018),(ax,ay,.034),m_t)
for x in(-4.5,-.3,3.9):
    for y in(-1.5,1.5,4.5,7.5):
        if (x,y)!=(3.9,4.5): lamp(x,y,5.5)
for i,y in enumerate((10.8,13.8,16.8,19.8,22.8,25.8,28.8,31.8,34.8,38)): lamp(0,y,5.0 if i not in(4,7) else .15)
lamp(3.2,15.1,1.5); lamp(-3.2,18.2,.6)
# стул — деталь
m_ch,_=mat('chair',(.10,.09,.08),.5); ch=link(bpy.data.objects.new('ch',None)); box('s',(0,0,.45),(.42,.42,.05),m_ch,ch,.01); box('b',(0,.2,.78),(.42,.04,.35),m_ch,ch,.01)
for x in(-.18,.18):
    for y in(-.18,.18): tube('l',[(x,y,0),(x,y,.22),(x,y,.44)],.014,m_ch,ch)
    tube('l',[(x,.2,.44),(x,.2,.6),(x,.2,.8)],.014,m_ch,ch)
ch.location=(.75,7.1,0); ch.rotation_euler=(0,0,2.5)
# существо
m_e,_=mat('ent',(.006,.005,.005),.55,spec=.25); E=link(bpy.data.objects.new('E',None)); random.seed(4)
def wire(p,r,k=3):
    for q in range(k): tube('e',[(x+random.gauss(0,.022),y+random.gauss(0,.022),z+random.gauss(0,.015)) for x,y,z in p],[r*random.uniform(.6,1.1)*(1 if 0<i<len(p)-1 else .7) for i in range(len(p))],m_e,E)
for sd in(-1,1):
    wire([(sd*.07,0,1.18),(sd*.13,-.07,.92),(sd*.125,-.10,.62),(sd*.14,.05,.30),(sd*.15,.02,.06),(sd*.16,-.12,.02)],.034,3)
    wire([(sd*.10,0,1.98),(sd*.25,.02,1.90),(sd*.31,.05,1.58),(sd*.33,.02,1.25),(sd*.37,-.10,.92),(sd*.36,-.17,.60)],.026,3)
    for f in range(4): wire([(sd*.36,-.17,.64),(sd*(.335+.03*f),-.20,.48),(sd*(.33+.035*f),-.19,.34),(sd*(.34+.03*f),-.15,.24)],.0085,1)
wire([(0,0,1.12),(.02,.05,1.35),(.0,.05,1.65),(0,.0,1.95)],.07,4); wire([(-.2,.02,1.93),(0,.03,1.99),(.2,.02,1.93)],.04,3); wire([(0,.0,1.96),(.03,-.05,2.10),(.05,-.05,2.24)],.032,3)
bpy.context.view_layer.update(); dg=bpy.context.evaluated_depsgraph_get(); V_=[];F_=[]
for o in [o for o in E.children]:
    me=bpy.data.meshes.new_from_object(o.evaluated_get(dg)); n0=len(V_); V_+=[tuple(v.co) for v in me.vertices]; F_+=[tuple(i+n0 for i in p.vertices) for p in me.polygons]; bpy.data.objects.remove(o)
B=obj('body',V_,F_,m_e,True,E); r=B.modifiers.new('r','REMESH'); r.mode='VOXEL'; r.voxel_size=.011; r.use_smooth_shade=True; q=B.modifiers.new('s','SMOOTH'); q.iterations=5; tx=bpy.data.textures.new('n','CLOUDS'); tx.noise_scale=.05; d=B.modifiers.new('d','DISPLACE'); d.texture=tx; d.strength=.028
hd=sph('h',(.05,-.07,2.38),(.095,.115,.185),m_e,E,p=2.15,n=48,k=32); d=hd.modifiers.new('d','DISPLACE'); d.texture=tx; d.strength=.03
for sd in(-1,1): sph('so',(sd*.042,-.098,.02),(.026,.016,.034),mat('sock',(0,0,0),1,spec=0)[0],hd,n=16,k=12)
sph('mo',(0,-.095,-.09),(.034,.02,.055),mat('sock',(0,0,0),1,spec=0)[0],hd,n=16,k=12)
m_ey,_=mat('eye',(1,1,1),.2,emit=(1,.95,.8),es=2.2)
for sd in(-1,1): sph('ey',(sd*.042,-.113,.02),(.0085,.004,.0085),m_ey,hd,n=12,k=8)
C=cam(s,72); fl=light('SPOT',(0,0,0),0,(1,.96,.85),.03); fl.data.spot_size=1.1; fl.data.spot_blend=.6
FPS=25; DUR=14
def frame(t,i):
    # путь: зал -> коридор -> стоп -> бег назад
    P=kf(t,[(0,(-3.9,-1.6)),(1.6,(-1.5,1.6)),(3.4,(.7,4.7)),(4.9,(.1,8.4)),(6.6,(.05,11.6)),(8.2,(0,12.6)),(20,(0,12.55))])
    TG=kf(t,[(0,(0,4,1.35)),(1.3,(.6,6,1.45)),(2.4,(3.4,8,1.3)),(3.3,(-.6,10,1.35)),(4.6,(0,16,1.42)),(6.2,(.1,24,1.5)),(8,(0,24,1.45)),(10.58,(0,24,1.5)),(10.6,(0.04,24,8.5)),(20,(.04,24,9))])
    sp=kf(t,[(0,1.),(6.3,1.),(7.8,.12),(20,.12)]); ph=t*2*math.pi*1.75
    bob=(math.sin(ph)*.028*sp,abs(math.cos(ph/2))*.045*sp); tr=.006+.02*sm(t,8.5,11.5)
    look(C,(P[0]+bob[0],P[1],1.58+bob[1]+n1(t*1.3)*.02),(TG[0]+n1(t*.9+5)*.35+n1(t*7)*tr*14,TG[1],TG[2]+n1(t*.8+9)*.22+n1(t*8+3)*tr*10),math.sin(ph/2)*.016*sp+n1(t*.6+20)*.035)
    C.data.angle=math.radians(72-22*sm(t,7.1,8.1)+8*sm(t,10.6,10.62))
    fr=int(t*FPS)
    for k,(b,e,x,y) in enumerate(LM):
        f=1.
        if k%5==2: f=.35 if hsh(fr//2+k*31)<.25 else 1
        if y>16 and t>5: f*=.3 if hsh(fr//2*3+k*7)<.35 else 1
        if 8.6<=t<9.35 or 9.95<=t<10.6 or t>=11.35: f=0
        if t>=9.35 and y<16 and 9.35<=t<9.95: f=0 if y<14 else 1
        if 10.6<=t<11.35: f=1.3 if (y>19 and y<23 and hsh(fr*5)>.25) else 0
        b.inputs['Emission Strength'].default_value=e*f
    # фигура
    y=30.5
    if t>=9.35: y=20.6
    if t>=10.6: y=13.75-.08*sm(t,10.6,11.0)-.42*sm(t,11.05,11.35)
    E.location=(.05,y,0) if t>5.5 else (0,80,0); E.rotation_euler=(-.05 if t<10.6 else .20,0,math.sin(t*1.1)*.05); hd.rotation_euler=(.2,.45+(.25*math.sin(t*23) if t>10.6 else 0),0)
    E.scale=(1,1,1.0)
    if t>=10.6:
        bpy.context.view_layer.update(); h=E.matrix_world@Vector((.05,-.07,2.30)); j=.05; look(C,C.location,(h.x+n1(t*9)*j,h.y,h.z+n1(t*8+4)*j),.12+n1(t*6)*.05)
    on=1 if 10.6<=t<11.35 else 0; fl.data.energy=1.6*on*(1 if hsh(fr*3)>.2 else .3); fl.location=C.location+Vector((.1,-.1,-.05)); fl.rotation_mode='QUATERNION'; fl.rotation_quaternion=C.rotation_quaternion
run(s,frame,FPS,DUR,'prev/br' if PREV else 'frames/br',lambda t:8.6<=t<9.35 or 9.95<=t<10.6 or t>=11.36)
