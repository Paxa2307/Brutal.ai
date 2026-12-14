import bpy, math, colorsys, sys
from mathutils import Vector

OUT = sys.argv[-1] if len(sys.argv) > 1 else "render"
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene

def mat(name, **p):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    for k, v in p.items():
        b.inputs[k].default_value = v
    return m

# --- Wave field of columns coloured by Object Info -> Color ---
col_mat = bpy.data.materials.new("Columns"); col_mat.use_nodes = True
nt = col_mat.node_tree; bsdf = nt.nodes["Principled BSDF"]
info = nt.nodes.new("ShaderNodeObjectInfo")
nt.links.new(info.outputs["Color"], bsdf.inputs["Base Color"])
nt.links.new(info.outputs["Color"], bsdf.inputs["Emission Color"])
bsdf.inputs["Emission Strength"].default_value = 0.06
bsdf.inputs["Roughness"].default_value = 0.25
bsdf.inputs["Metallic"].default_value = 0.3

bpy.ops.mesh.primitive_cube_add(size=1)
proto = bpy.context.object
bev = proto.modifiers.new("bevel", "BEVEL"); bev.width = 0.06; bev.segments = 3
proto.data.materials.append(col_mat)
mesh = proto.data
bpy.data.objects.remove(proto)

N, step = 22, 0.5
for i in range(N):
    for j in range(N):
        x, y = (i - N/2) * step, (j - N/2) * step
        r = math.hypot(x, y)
        if r < 1.6:   # clear the centre for hero objects
            continue
        h = 0.2 + 0.9 * min(1, (r-1.6)/2.5) * (0.5 + 0.5 * math.sin(r * 1.6 - math.atan2(y, x) * 2))
        o = bpy.data.objects.new(f"col_{i}_{j}", mesh)
        o.location = (x, y, h / 2 - 0.5)
        o.scale = (step * 0.9, step * 0.9, h)
        hue = (0.52 + r * 0.045 + h * 0.06) % 1.0
        o.color = (*colorsys.hsv_to_rgb(hue, 0.9, 0.85), 1)
        m = o.modifiers.new("bevel", "BEVEL"); m.width = 0.03; m.segments = 3
        scene.collection.objects.link(o)

# --- Floor (glossy dark) ---
bpy.ops.mesh.primitive_plane_add(size=60, location=(0, 0, -0.5))
bpy.context.object.data.materials.append(
    mat("Floor", **{"Base Color": (0.02, 0.02, 0.025, 1), "Roughness": 0.15}))

# --- Hero: glass sphere ---
bpy.ops.mesh.primitive_uv_sphere_add(radius=1.0, location=(0, 0, 0.6), segments=96, ring_count=48)
bpy.ops.object.shade_smooth()
bpy.context.object.data.materials.append(
    mat("Glass", **{"Transmission Weight": 1.0, "Roughness": 0.0, "IOR": 1.45,
                    "Base Color": (0.9, 0.95, 1.0, 1)}))

# --- Hero: gold torus orbiting the sphere ---
bpy.ops.mesh.primitive_torus_add(major_radius=1.45, minor_radius=0.09,
                                 major_segments=128, minor_segments=32,
                                 location=(0, 0, 0.6), rotation=(math.radians(70), math.radians(20), 0))
bpy.ops.object.shade_smooth()
bpy.context.object.data.materials.append(
    mat("Gold", **{"Base Color": (1.0, 0.72, 0.3, 1), "Metallic": 1.0, "Roughness": 0.12}))

# --- Small glowing satellites ---
glow = mat("Glow", **{"Base Color": (1, 0.5, 0.1, 1), "Emission Color": (1, 0.45, 0.08, 1),
                      "Emission Strength": 25.0})
for k in range(5):
    a = k / 5 * 2 * math.pi
    bpy.ops.mesh.primitive_ico_sphere_add(radius=0.09, subdivisions=3,
        location=(math.cos(a) * 2.1, math.sin(a) * 2.1, 1.4 + 0.3 * math.sin(a * 2)))
    bpy.ops.object.shade_smooth()
    bpy.context.object.data.materials.append(glow)

# --- Lights ---
def area(loc, energy, color, size):
    d = bpy.data.lights.new("Area", "AREA"); d.energy = energy; d.color = color; d.size = size
    o = bpy.data.objects.new("Area", d); o.location = loc
    o.rotation_euler = (Vector((0, 0, 0.5)) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    scene.collection.objects.link(o)
area((4, -4, 6), 1200, (1.0, 0.85, 0.7), 4)    # warm key
area((-6, 3, 4), 600, (0.4, 0.6, 1.0), 6)      # cool rim

world = bpy.data.worlds.new("World"); scene.world = world; world.use_nodes = True
world.node_tree.nodes["Background"].inputs["Color"].default_value = (0.005, 0.006, 0.012, 1)

# --- Camera with depth of field ---
cam_d = bpy.data.cameras.new("Cam"); cam_d.lens = 50
cam_d.dof.use_dof = True; cam_d.dof.aperture_fstop = 2.2
cam = bpy.data.objects.new("Cam", cam_d); scene.collection.objects.link(cam)
cam.location = (7.0, -8.0, 5.5)
target = Vector((0, 0, 0.5))
cam.rotation_euler = (target - cam.location).to_track_quat("-Z", "Y").to_euler()
cam_d.dof.focus_distance = (target - cam.location).length
scene.camera = cam

# --- Render settings ---
scene.render.engine = "CYCLES"
scene.cycles.device = "CPU"
scene.cycles.samples = 96
scene.cycles.use_denoising = True
scene.render.resolution_x, scene.render.resolution_y = 1600, 900
scene.view_settings.view_transform = "AgX"
scene.view_settings.look = "AgX - Punchy"
scene.render.filepath = OUT + ".png"
bpy.ops.wm.save_as_mainfile(filepath=OUT + ".blend")
bpy.ops.render.render(write_still=True)
print("DONE", OUT)
