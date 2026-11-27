"""Run inside Blender: blender -b --python blender-import-relief.py
Creates an editable relief scene, not a fully modeled photorealistic monolith.
The reference-facing geometry is intended for a locked camera. Not tested here (Blender unavailable).
"""
import bpy
from pathlib import Path
from mathutils import Vector
p=Path(__file__).resolve().parent
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
bpy.ops.import_scene.gltf(filepath=str(p/'relief-models'/'monolith-relief.glb'))
# glTF importer maps original Y-up into Blender Z-up. Imported local plane faces are viewed from negative Y.
for name in ['upper','middle','lower','bronze']:
 root=bpy.data.objects.new('MONOLITH_'+name.upper(),None);bpy.context.collection.objects.link(root)
 for o in list(bpy.context.scene.objects):
  if o.name.startswith(name+'-'):
   m=o.matrix_world.copy();o.parent=root;o.matrix_world=m
bpy.ops.object.camera_add(location=(0,-8,0));cam=bpy.context.object;cam.rotation_euler=(Vector((0,0,0))-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.type='ORTHO';cam.data.ortho_scale=3.0;bpy.context.scene.camera=cam
bpy.ops.object.light_add(type='AREA',location=(-3,-4,4));light=bpy.context.object;light.data.energy=450;light.data.shape='DISK';light.data.size=4;light.rotation_euler=(Vector((0,0,0))-light.location).to_track_quat('-Z','Y').to_euler()
s=bpy.context.scene;s.render.resolution_x=1920;s.render.resolution_y=1080;s.render.resolution_percentage=100;s.render.film_transparent=True
bpy.ops.wm.save_as_mainfile(filepath=str(p/'monolith-relief.blend'))
