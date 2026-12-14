import bpy, sys
bpy.ops.wm.open_mainfile(filepath="/home/user/Brutal.ai/blender_demo/demo.blend")
cols = [o for o in bpy.data.objects if o.name.startswith("col_")]
# bake each column's object colour into a vertex colour, then join into one mesh
for o in cols:
    o.data = o.data.copy(); o.modifiers["bevel"].segments = 1
    a = o.data.color_attributes.new("Col", "BYTE_COLOR", "CORNER")
    for d in a.data: d.color = o.color
bpy.ops.object.select_all(action="DESELECT")
dg = bpy.context.evaluated_depsgraph_get()
for o in cols:
    bpy.context.view_layer.objects.active = o; o.select_set(True)
    bpy.ops.object.modifier_apply(modifier="bevel")
bpy.context.view_layer.objects.active = cols[0]
bpy.ops.object.join()
f = cols[0]; f.name = "Columns"
m = bpy.data.materials.new("ColumnsVC"); nt = m.node_tree
b = nt.nodes["Principled BSDF"]; ca = nt.nodes.new("ShaderNodeVertexColor"); ca.layer_name = "Col"
nt.links.new(ca.outputs["Color"], b.inputs["Base Color"])
b.inputs["Roughness"].default_value = 0.3; b.inputs["Metallic"].default_value = 0.2
f.data.materials.clear(); f.data.materials.append(m)
for o in bpy.data.objects:
    if o.type == "MESH" and o.name.startswith("Plane"): o.scale = (0.5,0.5,1)
bpy.ops.export_scene.gltf(filepath=sys.argv[-1], export_format="GLB", use_selection=False,
    export_cameras=False, export_lights=False, export_apply=True, export_draco_mesh_compression_enable=False)
