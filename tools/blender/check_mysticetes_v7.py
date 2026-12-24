"""Re-import every V7 GLB, check with EL4CTEO/blender-skills, never modify inputs.
Usage: blender -b --python tools/blender/check_mysticetes_v7.py -- /path/to/blender-skills
"""
import bpy
import json
import sys
from pathlib import Path

skills = Path(sys.argv[sys.argv.index("--") + 1])
for sub in ("blender-character-rigging", "blender-animation"):
    sys.path.insert(0, str(skills / "skills" / sub / "scripts"))
import rig_check
import loop_check

models = Path(__file__).resolve().parents[2] / "mysticetes" / "models"
results = []
for path in sorted(models.glob("*.glb")):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.context.scene.render.fps = 24
    bpy.ops.import_scene.gltf(filepath=str(path))
    rig, = [o for o in bpy.context.scene.objects if o.type == "ARMATURE"]
    meshes = [o for o in bpy.context.scene.objects if o.type == "MESH" and any(m.type == "ARMATURE" and m.object == rig for m in o.modifiers)]
    assert meshes, "No skinned mesh"
    # Blender may put imported clips on NLA tracks rather than the action slot.
    action, = list(bpy.data.actions)
    result = {
        "model": path.name,
        "rig": rig_check.run(armature=rig.name, meshes=[mesh.name for mesh in meshes], profile="game"),
        "loop": loop_check.run(object=rig.name, action=action.name),
        "vertices": sum(len(mesh.data.vertices) for mesh in meshes),
    }
    results.append(result)
    print("QA_RESULT", json.dumps(result, ensure_ascii=False), flush=True)
print("QA_SUMMARY", json.dumps({
    "blender": bpy.app.version_string,
    "models": len(results),
    "rig_pass": sum(x["rig"]["pass"] for x in results),
    "loop_pass": sum(x["loop"]["pass"] for x in results),
}), flush=True)
