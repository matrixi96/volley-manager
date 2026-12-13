"""Animacje meczu 3D (plik 3d/vbanim.glb) w Blenderze.
Instalacja Blendera w chmurze:  pip install --break-system-packages bpy
Użycie:
  import sys; sys.path.insert(0,'narzedzia/3d/blender'); import vbanim as V
  V.load()                       # wczytuje 3d/vbanim.glb (szkielet + akcje VB_*)
  act=V.action('VB_Attack')      # akcja do poprawiania (klatki 30 fps)
  ... zmiany klatek kluczowych / póz ...
  V.export()                     # zapisuje 3d/vbanim.glb z powrotem (wszystkie akcje)
"""
import bpy,os
REPO=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..','..'))
GLB=os.path.join(REPO,'3d','vbanim.glb')
FPS=30
def load(path=GLB):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc=bpy.context.scene;sc.render.fps=FPS
    bpy.ops.import_scene.gltf(filepath=path)
    global SK;SK=bpy.data.objects['skeleton']
    for a in bpy.data.actions:a.use_fake_user=True
    return SK
def action(name):return bpy.data.actions[name]
def use(name):
    SK.animation_data_create();SK.animation_data.action=bpy.data.actions[name];return SK
def pose_at(name,t):
    """ustawia szkielet w pozie akcji 'name' w czasie t (s od początku klipu)"""
    use(name);bpy.context.scene.frame_set(int(round(t*FPS))+1);bpy.context.view_layer.update();return SK
def export(path=GLB):
    for o in list(bpy.data.objects):o.select_set(o==SK or o.name=='Icosphere')
    SK.animation_data.action=None
    bpy.ops.export_scene.gltf(filepath=path,export_format='GLB',use_selection=True,export_animations=True,
        export_animation_mode='ACTIONS',export_force_sampling=True,export_frame_range=False,export_skins=True)
    return path
