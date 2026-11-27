"""Optional camera-facing relief model, not an authentic 360-degree reconstruction.
Dependencies: numpy, Pillow, trimesh, shapely. Web hero does NOT require these GLBs.
"""
from pathlib import Path
import json, numpy as np, trimesh
from PIL import Image
from shapely.geometry import Polygon
from shapely.ops import triangulate
from trimesh.visual.texture import TextureVisuals
from trimesh.visual.material import PBRMaterial
P=Path(__file__).resolve().parents[1]; A=P/'public/stonava/logo'; OUT=P/'source/relief-models'; OUT.mkdir(exist_ok=True)
spec=json.loads((P/'source/layer-masks.json').read_text()); W,H=spec['canvas']; scene=trimesh.Scene(); info={}
# Unit is 100 reference pixels. Registered screen-facing geometry is an approximation.
for order,name in enumerate(spec['layerOrder']):
 poly=Polygon(spec['polygons'][name]); assert poly.is_valid
 pts=np.array(poly.exterior.coords[:-1],dtype=float); k=len(pts); lookup={tuple(v):i for i,v in enumerate(pts)}
 front=[]
 for tri in triangulate(poly):
  if not poly.covers(tri):continue
  q=np.array(tri.exterior.coords[:-1]); ind=[lookup[tuple(v)] for v in q];front.append(ind[::-1]) # Y inverted
 xy=np.c_[(pts[:,0]-109)/100,(137-pts[:,1])/100]; z=order*.003; depth=.12 if name!='bronze' else .065
 verts=np.vstack([np.c_[xy,np.full(k,z)],np.c_[xy+np.array([.055,.055]),np.full(k,z-depth)]]);
 shell=[]
 for i in range(k):
  j=(i+1)%k;shell.extend([[i,j,j+k],[i,j+k,i+k]])
 back=[[i+k for i in f[::-1]] for f in front]
 closed=trimesh.Trimesh(verts,np.array(front+shell+back),process=True);trimesh.repair.fix_normals(closed)
 assert closed.is_watertight, name
 uv=np.c_[pts[:,0]/W,1-pts[:,1]/H]
 face=trimesh.Trimesh(verts[:k],front,process=False);face.visual=TextureVisuals(uv=uv,material=PBRMaterial(name=name+'-reference-front',baseColorTexture=Image.open(A/f'part-{name}.png').convert('RGBA'),metallicFactor=0,roughnessFactor=1,alphaMode='BLEND',doubleSided=True))
 side=trimesh.Trimesh(verts,shell+back,process=False);side.visual=TextureVisuals(material=PBRMaterial(name=name+'-approx-side',baseColorFactor=[.34,.30,.24,1] if name!='bronze' else [.53,.30,.13,1],metallicFactor=.15 if name!='bronze' else .7,roughnessFactor=.8 if name!='bronze' else .35,doubleSided=True))
 part=trimesh.Scene();part.add_geometry(face,node_name=name+'-front',geom_name=name+'-front');part.add_geometry(side,node_name=name+'-shell',geom_name=name+'-shell');part.export(OUT/f'monolith-{name}-relief.glb')
 scene.add_geometry(face,node_name=name+'-front',geom_name=name+'-front');scene.add_geometry(side,node_name=name+'-shell',geom_name=name+'-shell');info[name]={'solid_watertight_before_material_split':bool(closed.is_watertight),'front_triangles':len(front),'shell_triangles':len(shell)+len(back),'depth_units':depth}
scene.export(OUT/'monolith-relief.glb'); loaded=trimesh.load(OUT/'monolith-relief.glb',force='scene');info['reloaded_mesh_count']=len(loaded.geometry);(OUT/'model-check.json').write_text(json.dumps(info,indent=2));print(info)
