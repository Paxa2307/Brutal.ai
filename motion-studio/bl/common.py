import bpy,math,random,sys,os,time
from mathutils import Vector,Matrix,Euler,Quaternion
def reset(eng='CYCLES'):
    bpy.ops.wm.read_factory_settings(use_empty=True); s=bpy.context.scene; s.render.engine=eng
    w=bpy.data.worlds.new('w'); s.world=w
    try: w.use_nodes=True
    except: pass
    return s
def setup(s,w,h,samples,bounces=6,thr=.03):
    r=s.render; r.resolution_x=w; r.resolution_y=h; r.resolution_percentage=100; r.use_persistent_data=True
    c=s.cycles; c.samples=samples; c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'; c.denoising_input_passes='RGB_ALBEDO_NORMAL'; c.use_adaptive_sampling=True; c.adaptive_threshold=thr
    c.max_bounces=bounces; c.diffuse_bounces=min(3,bounces); c.glossy_bounces=3; c.transmission_bounces=4; c.sample_clamp_indirect=4; c.caustics_reflective=False; c.caustics_refractive=False
    r.image_settings.file_format='JPEG'; r.image_settings.quality=96
    if hasattr(c,'use_light_tree'): c.use_light_tree=True
def mat(name,col=(.8,.8,.8),rough=.5,metal=0,emit=None,es=1,sss=0,coat=0,spec=.5):
    m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes.get('Principled BSDF')
    if b is None:
        b=m.node_tree.nodes.new('ShaderNodeBsdfPrincipled'); o=m.node_tree.nodes.new('ShaderNodeOutputMaterial'); m.node_tree.links.new(b.outputs[0],o.inputs[0])
    b.inputs['Base Color'].default_value=(*col,1); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    b.inputs['Coat Weight'].default_value=coat; b.inputs['Specular IOR Level'].default_value=spec
    if sss: b.inputs['Subsurface Weight'].default_value=sss; b.inputs['Subsurface Radius'].default_value=(.1,.05,.03)
    if emit: b.inputs['Emission Color'].default_value=(*emit,1); b.inputs['Emission Strength'].default_value=es
    return m,b
def link(o,parent=None): bpy.context.scene.collection.objects.link(o); o.parent=parent; return o
def obj(name,verts,faces,m=None,smooth=False,parent=None):
    me=bpy.data.meshes.new(name); me.from_pydata(verts,[],faces); me.update()
    if m: me.materials.append(m)
    if smooth: me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    return link(bpy.data.objects.new(name,me),parent)
def box(name,c,s,m,parent=None,bev=0,seg=3):
    x,y,z=[k/2 for k in s]; v=[(a*x,b*y,d*z) for a in(-1,1) for b in(-1,1) for d in(-1,1)]
    o=obj(name,v,[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)],m,parent=parent); o.location=c
    if bev:
        b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=seg; o.data.polygons.foreach_set('use_smooth',[True]*6)
    return o
def sph(name,c,s,m,parent=None,p=2.0,n=48,k=24):
    # суперэллипсоид
    f=lambda a:math.copysign(abs(a)**(2/p),a); v=[];F=[]
    for i in range(k+1):
        th=math.pi*i/k
        for j in range(n):
            ph=2*math.pi*j/n; v.append((s[0]*f(math.sin(th))*f(math.cos(ph)),s[1]*f(math.sin(th))*f(math.sin(ph)),s[2]*f(math.cos(th))))
    for i in range(k):
        for j in range(n): a=i*n+j;b=i*n+(j+1)%n; F.append((a,a+n,b+n,b))
    o=obj(name,v,F,m,True,parent); o.location=c; return o
def tube(name,pts,rad,m,parent=None,res=12):
    cu=bpy.data.curves.new(name,'CURVE'); cu.dimensions='3D'; sp=cu.splines.new('BEZIER'); sp.bezier_points.add(len(pts)-1)
    for i,(p,b) in enumerate(zip(pts,sp.bezier_points)): b.co=p; b.handle_left_type=b.handle_right_type='AUTO'; b.radius=rad[i] if isinstance(rad,(list,tuple)) else rad
    cu.bevel_depth=1; cu.bevel_resolution=4; cu.resolution_u=res; cu.use_fill_caps=True
    if m: cu.materials.append(m)
    return link(bpy.data.objects.new(name,cu),parent)
def cam(s,fov=60):
    c=bpy.data.cameras.new('c'); o=link(bpy.data.objects.new('c',c)); s.camera=o; c.sensor_fit='VERTICAL'; c.angle=math.radians(fov); c.clip_start=.01; return o
def look(o,p,t,roll=0):
    o.location=p; d=(Vector(t)-Vector(p)); o.rotation_mode='QUATERNION'; o.rotation_quaternion=d.to_track_quat('-Z','Y')@Quaternion((0,0,1),roll)
def light(kind,loc,e,col=(1,1,1),size=1,rot=None):
    l=bpy.data.lights.new('l',kind); l.energy=e; l.color=col
    if kind=='AREA': l.size=size
    elif kind in('POINT','SPOT'): l.shadow_soft_size=size
    elif kind=='SUN': l.angle=size
    o=link(bpy.data.objects.new('l',l)); o.location=loc
    if rot: o.rotation_euler=rot
    return o
def cl(x,a=0,b=1): return min(b,max(a,x))
def sm(t,a,b): x=cl((t-a)/(b-a)); return x*x*(3-2*x)
def mix(a,b,t): return a+(b-a)*t
def hsh(n): x=math.sin(n*127.1+311.7)*43758.5453; return x-math.floor(x)
def n1(x): i=math.floor(x);f=x-i;u=f*f*(3-2*f); return mix(hsh(i),hsh(i+1),u)*2-1
def kf(t,ks):
    if t<=ks[0][0]: return ks[0][1]
    for a,b in zip(ks,ks[1:]):
        if t<b[0]:
            u=sm(t,a[0],b[0]); return tuple(mix(p,q,u) for p,q in zip(a[1],b[1])) if isinstance(a[1],tuple) else mix(a[1],b[1],u)
    return ks[-1][1]
def run(s,frame,fps,dur,outdir,skip=lambda t:False):
    # args: start end step | --at a,b,c
    A=sys.argv[1:]; os.makedirs(outdir,exist_ok=True)
    if A and A[0]=='--at': L=[(k,round(float(x)*fps)) for k,x in enumerate(A[1].split(','))]
    else:
        a,b,st=(int(A[0]),int(A[1]),int(A[2])) if len(A)>2 else (0,round(dur*fps),1); L=[(i,i) for i in range(a,min(b,round(dur*fps)),st)]
    if A and A[0]=='--at': s.render.resolution_percentage=int(os.environ.get('PCT','60')); s.cycles.samples=int(os.environ.get('SPP','8'))
    if A and A[0]=='--at': [os.remove(os.path.join(outdir,f)) for f in os.listdir(outdir) if f.endswith('.jpg')]
    t0=time.time()
    if os.environ.get('THR'): s.render.threads_mode='FIXED'; s.render.threads=int(os.environ['THR'])
    for k,i in L:
        if A and A[0]!='--at' and skip(i/fps): continue
        fn=f'{outdir}/{k:05d}.jpg'
        if A and A[0]!='--at' and os.path.exists(fn): continue
        frame(i/fps,i); s.cycles.seed=i; s.render.filepath=fn; bpy.ops.render.render(write_still=True)
    print('AVG',(time.time()-t0)/max(1,len(L)))
