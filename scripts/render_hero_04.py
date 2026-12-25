"""
Render Hero Sequence 04: Czochralski Silicon Ingot Pull -> Mirrored 300mm Wafer
Output: public/hero/04/frame_001.webp .. frame_016.webp (840x525, WebP q86)

Usage:
    blender --background --python scripts/render_hero_04.py
    blender --background --python scripts/render_hero_04.py -- --frames 1,9,16
"""

import bpy
import bmesh
import math
import os
import subprocess
import sys
import tempfile
from mathutils import Vector

# ---------------------------------------------------------------------------
# Configuration
# ---------------------------------------------------------------------------
TOTAL_FRAMES = 16
RES_X = 840
RES_Y = 525
SAMPLES = 24
WEBP_QUALITY = 86
MIN_LUMA = 10.0
MAX_LUMA = 235.0
MIN_STD = 8.0

REPO_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
OUT_DIR = os.path.join(REPO_ROOT, "public", "hero", "04")


# ---------------------------------------------------------------------------
# Helpers: CLI, Easing, Color, Denoise, Quality Gate & WebP Export
# ---------------------------------------------------------------------------
def parse_frame_args():
    if "--" not in sys.argv:
        return list(range(1, TOTAL_FRAMES + 1))
    extra = sys.argv[sys.argv.index("--") + 1 :]
    if "--frames" in extra:
        raw = extra[extra.index("--frames") + 1]
        return sorted({max(1, min(TOTAL_FRAMES, int(x.strip()))) for x in raw.split(",") if x.strip()})
    return list(range(1, TOTAL_FRAMES + 1))


def hex_rgba(h, a=1.0):
    h = h.lstrip("#")
    r, g, b = (int(h[i : i + 2], 16) / 255.0 for i in (0, 2, 4))
    def to_lin(c):
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    return (to_lin(r), to_lin(g), to_lin(b), a)


def smootherstep(t):
    t = max(0.0, min(1.0, t))
    return t * t * t * (t * (t * 6.0 - 15.0) + 10.0)


def lerp(a, b, t):
    return a + (b - a) * t


def lerp_vec(a, b, t):
    return Vector((lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)))


def denoise_verify_and_convert_webp(png_path, webp_path, use_ffmpeg_denoise=True):
    """Apply clean edge-preserving denoise if OIDN unavailable, verify luma/std, export WebP q86."""
    src_path = png_path
    denoised_path = png_path.replace(".png", "_dn.png")
    if use_ffmpeg_denoise:
        dn = subprocess.run(
            ["ffmpeg", "-y", "-loglevel", "error", "-i", png_path, "-vf", "nlmeans=s=4.5:p=5:r=11,hqdn3d=1.2:1.2:2:2", denoised_path],
            capture_output=True,
            text=True,
        )
        if dn.returncode == 0 and os.path.exists(denoised_path):
            src_path = denoised_path

    code = f"""
import sys
from PIL import Image, ImageStat
im = Image.open({src_path!r}).convert("RGB")
w, h = im.size
if (w, h) != ({RES_X}, {RES_Y}):
    print(f"BAD_SIZE {{w}}x{{h}}")
    sys.exit(2)
gray = im.convert("L")
st = ImageStat.Stat(gray)
mean_l = st.mean[0]
std_l = st.stddev[0]
print(f"LUMA {{mean_l:.2f}} STD {{std_l:.2f}}")
if mean_l < {MIN_LUMA} or mean_l > {MAX_LUMA} or std_l < {MIN_STD}:
    sys.exit(3)
im.save({webp_path!r}, format="WEBP", quality={WEBP_QUALITY}, method=6)
im2 = Image.open({webp_path!r})
im2.verify()
"""
    res = subprocess.run(["python3", "-c", code], capture_output=True, text=True)
    if os.path.exists(denoised_path):
        os.remove(denoised_path)
    return res.returncode == 0, res.stdout.strip(), res.stderr.strip()


# ---------------------------------------------------------------------------
# Scene Reset & Render Engine Setup
# ---------------------------------------------------------------------------
def reset_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = SAMPLES
    scene.cycles.use_adaptive_sampling = True
    scene.cycles.adaptive_threshold = 0.035
    scene.cycles.max_bounces = 3
    scene.cycles.diffuse_bounces = 1
    scene.cycles.glossy_bounces = 2
    scene.cycles.transmission_bounces = 1
    scene.cycles.transparent_max_bounces = 2
    scene.cycles.caustics_reflective = False
    scene.cycles.caustics_refractive = False
    scene.cycles.sample_clamp_indirect = 3.5
    scene.render.use_persistent_data = True

    has_oidn = False
    try:
        denoiser_items = [i.identifier for i in scene.cycles.bl_rna.properties["denoiser"].enum_items]
        if "OPENIMAGEDENOISE" in denoiser_items:
            scene.cycles.use_denoising = True
            scene.cycles.denoiser = "OPENIMAGEDENOISE"
            has_oidn = True
        else:
            scene.cycles.use_denoising = False
    except Exception:
        scene.cycles.use_denoising = False

    scene.render.resolution_x = RES_X
    scene.render.resolution_y = RES_Y
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGB"

    scene.view_settings.view_transform = "AgX"
    try:
        scene.view_settings.look = "AgX - Medium High Contrast"
    except Exception:
        pass
    scene.view_settings.exposure = 0.20

    # World: subtle dark navy-slate studio ambience so mirror silicon catches clean horizon gradient
    world = bpy.data.worlds.new("StudioWorld")
    scene.world = world
    world.use_nodes = True
    wn = world.node_tree.nodes
    wl = world.node_tree.links
    wn.clear()
    tc = wn.new("ShaderNodeTexCoord")
    sep = wn.new("ShaderNodeSeparateXYZ")
    ramp = wn.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = 0.0
    ramp.color_ramp.elements[0].color = hex_rgba("#090D14")
    e1 = ramp.color_ramp.elements.new(0.45)
    e1.color = hex_rgba("#121D2C")
    ramp.color_ramp.elements[2].position = 0.90
    ramp.color_ramp.elements[2].color = hex_rgba("#1D334C")
    bg = wn.new("ShaderNodeBackground")
    bg.inputs["Strength"].default_value = 0.42
    out = wn.new("ShaderNodeOutputWorld")
    wl.new(tc.outputs["Generated"], sep.inputs["Vector"])
    wl.new(sep.outputs["Z"], ramp.inputs["Fac"])
    wl.new(ramp.outputs["Color"], bg.inputs["Color"])
    wl.new(bg.outputs["Background"], out.inputs["Surface"])

    # Compositor: subtle fog glow on molten silicon & cyan traces
    scene.use_nodes = True
    ct = scene.node_tree
    cn = ct.nodes
    cl = ct.links
    cn.clear()
    rl = cn.new("CompositorNodeRLayers")
    glare = cn.new("CompositorNodeGlare")
    glare.glare_type = "FOG_GLOW"
    glare.quality = "HIGH"
    glare.threshold = 1.15
    glare.size = 7
    glare.mix = -0.58
    comp = cn.new("CompositorNodeComposite")
    cl.new(rl.outputs["Image"], glare.inputs["Image"])
    cl.new(glare.outputs["Image"], comp.inputs["Image"])
    return scene, has_oidn


# ---------------------------------------------------------------------------
# PBR Material Library (Branch Education Visual Language)
# ---------------------------------------------------------------------------
def make_materials():
    mats = {}

    # 1. Dark Hex Floor Tile (#0D0F12 -> #16191E satin slate)
    m = bpy.data.materials.new("HexFloorTile")
    m.use_nodes = True
    bsdf = m.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = hex_rgba("#12161E")
    bsdf.inputs["Metallic"].default_value = 0.35
    bsdf.inputs["Roughness"].default_value = 0.25
    bsdf.inputs["Coat Weight"].default_value = 0.28
    bsdf.inputs["Coat Roughness"].default_value = 0.14
    mats["hex_tile"] = m

    # 2. Floor Underlay with soft radial cyan seam glow fading smoothly to black before horizon
    m = bpy.data.materials.new("HexFloorUnderlay")
    m.use_nodes = True
    m.cycles.emission_sampling = "NONE"
    nt = m.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    tc = nt.nodes.new("ShaderNodeTexCoord")
    mp = nt.nodes.new("ShaderNodeMapping")
    mp.inputs["Scale"].default_value = (0.14, 0.14, 0.14)
    grad = nt.nodes.new("ShaderNodeTexGradient")
    grad.gradient_type = "SPHERICAL"
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = 0.0
    ramp.color_ramp.elements[0].color = hex_rgba("#020408")
    e1 = ramp.color_ramp.elements.new(0.42)
    e1.color = hex_rgba("#006A8A")
    ramp.color_ramp.elements[2].position = 0.90
    ramp.color_ramp.elements[2].color = hex_rgba("#00E5FF")
    nt.links.new(tc.outputs["Object"], mp.inputs["Vector"])
    nt.links.new(mp.outputs["Vector"], grad.inputs["Vector"])
    nt.links.new(grad.outputs["Fac"], ramp.inputs["Fac"])
    bsdf.inputs["Base Color"].default_value = hex_rgba("#04070C")
    nt.links.new(ramp.outputs["Color"], bsdf.inputs["Emission Color"])
    bsdf.inputs["Emission Strength"].default_value = 2.2
    mats["hex_underlay"] = m

    # 3. Glowing Cyan Accent Ring / Trace (#00E5FF)
    m = bpy.data.materials.new("CyanTrace")
    m.use_nodes = True
    m.cycles.emission_sampling = "NONE"
    bsdf = m.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = hex_rgba("#80F0FF")
    bsdf.inputs["Emission Color"].default_value = hex_rgba("#00E5FF")
    bsdf.inputs["Emission Strength"].default_value = 5.0
    mats["cyan_trace"] = m

    # 4. Silicon Ingot (gleaming mirror-silver monocrystal matching ref 30_22m32s.jpg!)
    m = bpy.data.materials.new("SiliconIngot")
    m.use_nodes = True
    nt = m.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    tc = nt.nodes.new("ShaderNodeTexCoord")
    wave = nt.nodes.new("ShaderNodeTexWave")
    wave.wave_type = "BANDS"
    wave.bands_direction = "Z"
    wave.inputs["Scale"].default_value = 22.0
    wave.inputs["Distortion"].default_value = 0.8
    wave.inputs["Detail"].default_value = 1.5
    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.018
    bump.inputs["Distance"].default_value = 0.008
    nt.links.new(tc.outputs["Object"], wave.inputs["Vector"])
    nt.links.new(wave.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])

    lw = nt.nodes.new("ShaderNodeLayerWeight")
    lw.inputs["Blend"].default_value = 0.30
    mix = nt.nodes.new("ShaderNodeMix")
    mix.data_type = "RGBA"
    mix.inputs["A"].default_value = hex_rgba("#586578")
    mix.inputs["B"].default_value = hex_rgba("#B4D6F2")
    nt.links.new(lw.outputs["Facing"], mix.inputs["Factor"])
    nt.links.new(mix.outputs["Result"], bsdf.inputs["Base Color"])

    bsdf.inputs["Metallic"].default_value = 0.94
    bsdf.inputs["Roughness"].default_value = 0.115
    bsdf.inputs["Coat Weight"].default_value = 0.55
    bsdf.inputs["Coat Roughness"].default_value = 0.04
    mats["silicon_ingot"] = m

    # 5. Mirror 300mm Silicon Wafer (polished silver-black mirror + thin-film iridescent grazing sheen)
    m = bpy.data.materials.new("SiliconWafer")
    m.use_nodes = True
    nt = m.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    lw = nt.nodes.new("ShaderNodeLayerWeight")
    lw.inputs["Blend"].default_value = 0.42
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = 0.0
    ramp.color_ramp.elements[0].color = hex_rgba("#384252")
    e1 = ramp.color_ramp.elements.new(0.38)
    e1.color = hex_rgba("#5A718E")
    e2 = ramp.color_ramp.elements.new(0.72)
    e2.color = hex_rgba("#76AAD6")
    ramp.color_ramp.elements[3].position = 1.0
    ramp.color_ramp.elements[3].color = hex_rgba("#A2ECFF")
    nt.links.new(lw.outputs["Fresnel"], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], bsdf.inputs["Base Color"])

    # Subtle micro-die diffraction grid roughness (silky satin-mirror like ref 31)
    tc = nt.nodes.new("ShaderNodeTexCoord")
    brick = nt.nodes.new("ShaderNodeTexBrick")
    brick.offset = 0.0
    brick.inputs["Scale"].default_value = 10.0
    brick.inputs["Mortar Size"].default_value = 0.03
    brick.inputs["Mortar Smooth"].default_value = 0.12
    brick.inputs["Color1"].default_value = (0.105, 0.105, 0.105, 1.0)
    brick.inputs["Color2"].default_value = (0.135, 0.135, 0.135, 1.0)
    brick.inputs["Mortar"].default_value = (0.20, 0.20, 0.20, 1.0)
    nt.links.new(tc.outputs["Object"], brick.inputs["Vector"])
    nt.links.new(brick.outputs["Color"], bsdf.inputs["Roughness"])

    bsdf.inputs["Metallic"].default_value = 0.92
    bsdf.inputs["Coat Weight"].default_value = 0.85
    bsdf.inputs["Coat Roughness"].default_value = 0.06
    bsdf.inputs["Coat Tint"].default_value = hex_rgba("#A8ECFF")
    mats["silicon_wafer"] = m

    # 6. Rich Glowing Orange-Gold Molten Silicon Pool (saturated under AgX!)
    m = bpy.data.materials.new("MoltenSilicon")
    m.use_nodes = True
    m.cycles.emission_sampling = "NONE"
    nt = m.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    tc = nt.nodes.new("ShaderNodeTexCoord")
    noise = nt.nodes.new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = 6.0
    noise.inputs["Detail"].default_value = 5.0
    noise.inputs["Roughness"].default_value = 0.5
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = 0.20
    ramp.color_ramp.elements[0].color = hex_rgba("#C82C00")
    e1 = ramp.color_ramp.elements.new(0.58)
    e1.color = hex_rgba("#FF6F00")
    ramp.color_ramp.elements[2].position = 0.88
    ramp.color_ramp.elements[2].color = hex_rgba("#FFBF24")
    nt.links.new(tc.outputs["Object"], noise.inputs["Vector"])
    nt.links.new(noise.outputs["Fac"], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], bsdf.inputs["Base Color"])
    nt.links.new(ramp.outputs["Color"], bsdf.inputs["Emission Color"])
    bsdf.inputs["Emission Strength"].default_value = 4.2
    bsdf.inputs["Metallic"].default_value = 0.15
    bsdf.inputs["Roughness"].default_value = 0.10
    mats["molten_silicon"] = m

    # 7. Bright Incandescent Meniscus Collar right where crystal pulls from melt
    m = bpy.data.materials.new("MeniscusGlow")
    m.use_nodes = True
    m.cycles.emission_sampling = "NONE"
    bsdf = m.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = hex_rgba("#FFD54F")
    bsdf.inputs["Emission Color"].default_value = hex_rgba("#FF9E1B")
    bsdf.inputs["Emission Strength"].default_value = 7.5
    mats["meniscus"] = m

    # 8. Furnace Graphite / Dark Anodized Chamber
    m = bpy.data.materials.new("FurnaceGraphite")
    m.use_nodes = True
    bsdf = m.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = hex_rgba("#2B323F")
    bsdf.inputs["Metallic"].default_value = 0.80
    bsdf.inputs["Roughness"].default_value = 0.30
    mats["furnace_dark"] = m

    # 9. Tool Mechanical Grey (#D0D4DA brushed steel)
    m = bpy.data.materials.new("ToolMetal")
    m.use_nodes = True
    bsdf = m.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = hex_rgba("#C8D0D9")
    bsdf.inputs["Metallic"].default_value = 0.90
    bsdf.inputs["Roughness"].default_value = 0.22
    mats["tool_metal"] = m

    # 10. Warm Polished Copper Induction Coil (#C87A3E)
    m = bpy.data.materials.new("CopperCoil")
    m.use_nodes = True
    bsdf = m.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = hex_rgba("#D68440")
    bsdf.inputs["Metallic"].default_value = 0.96
    bsdf.inputs["Roughness"].default_value = 0.16
    mats["copper"] = m

    # 11. Quartz/Graphite Crucible Outer Wall (warm dark ceramic so glowing orange melt pops!)
    m = bpy.data.materials.new("QuartzCrucible")
    m.use_nodes = True
    bsdf = m.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = hex_rgba("#443530")
    bsdf.inputs["Metallic"].default_value = 0.22
    bsdf.inputs["Roughness"].default_value = 0.32
    bsdf.inputs["Emission Color"].default_value = hex_rgba("#B83200")
    bsdf.inputs["Emission Strength"].default_value = 0.18
    mats["crucible"] = m

    # 12. Dark Titanium Wafer Chuck
    m = bpy.data.materials.new("WaferChuck")
    m.use_nodes = True
    bsdf = m.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = hex_rgba("#202630")
    bsdf.inputs["Metallic"].default_value = 0.84
    bsdf.inputs["Roughness"].default_value = 0.22
    mats["chuck"] = m

    return mats


# ---------------------------------------------------------------------------
# Geometry Builders
# ---------------------------------------------------------------------------
def build_hex_floor(mats):
    bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=10.2, depth=0.01, location=(0.0, 0.0, -0.045))
    under = bpy.context.active_object
    under.name = "HexFloorUnderlay"
    under.data.materials.append(mats["hex_underlay"])

    mesh = bpy.data.meshes.new("HexFloorTilesMesh")
    bm = bmesh.new()
    hex_r = 0.62
    gap = 0.026
    r_inner = hex_r - gap
    dx = hex_r * 1.5
    dy = hex_r * math.sqrt(3.0)

    for ix in range(-11, 12):
        for iy in range(-9, 10):
            cx = ix * dx
            cy = iy * dy + (dy * 0.5 if (ix % 2) else 0.0)
            if cx * cx + cy * cy > 13.5 * 13.5:
                continue
            h_bot, h_mid, h_top = -0.04, -0.012, 0.0
            r_top = r_inner * 0.94
            v_bot, v_mid, v_top = [], [], []
            for k in range(6):
                ang = k * math.pi / 3.0
                ca, sa = math.cos(ang), math.sin(ang)
                v_bot.append(bm.verts.new((cx + r_inner * ca, cy + r_inner * sa, h_bot)))
                v_mid.append(bm.verts.new((cx + r_inner * ca, cy + r_inner * sa, h_mid)))
                v_top.append(bm.verts.new((cx + r_top * ca, cy + r_top * sa, h_top)))
            bm.faces.new(v_top)
            for k in range(6):
                kn = (k + 1) % 6
                bm.faces.new((v_mid[k], v_mid[kn], v_top[kn], v_top[k]))
                bm.faces.new((v_bot[k], v_bot[kn], v_mid[kn], v_mid[k]))

    bm.normal_update()
    bm.to_mesh(mesh)
    bm.free()

    obj = bpy.data.objects.new("HexFloorTiles", mesh)
    bpy.context.collection.objects.link(obj)
    obj.data.materials.append(mats["hex_tile"])
    return obj


def build_czochralski_furnace(mats):
    """Build cutaway Czochralski crystal puller centered at (-1.55, 0.35, 0)."""
    root = bpy.data.objects.new("CzFurnaceRoot", None)
    bpy.context.collection.objects.link(root)
    root.location = (-1.55, 0.35, 0.0)

    # Pedestal base ring
    bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=1.55, depth=0.22, location=(0, 0, 0.11))
    base = bpy.context.active_object
    base.name = "FurnaceBase"
    base.parent = root
    base.data.materials.append(mats["furnace_dark"])
    bpy.ops.object.shade_smooth()

    # Cutaway cylindrical chamber shell (back 210 degrees, open toward camera)
    mesh = bpy.data.meshes.new("FurnaceShellMesh")
    bm = bmesh.new()
    segs = 48
    r_in, r_out = 1.28, 1.48
    z0, z1 = 0.22, 4.6
    ang_start = -0.16 * math.pi
    ang_end = 1.06 * math.pi
    ring_in_b, ring_in_t, ring_out_b, ring_out_t = [], [], [], []
    for i in range(segs + 1):
        a = lerp(ang_start, ang_end, i / segs)
        ca, sa = math.cos(a), math.sin(a)
        ring_in_b.append(bm.verts.new((r_in * ca, r_in * sa, z0)))
        ring_in_t.append(bm.verts.new((r_in * ca, r_in * sa, z1)))
        ring_out_b.append(bm.verts.new((r_out * ca, r_out * sa, z0)))
        ring_out_t.append(bm.verts.new((r_out * ca, r_out * sa, z1)))
    for i in range(segs):
        bm.faces.new((ring_out_b[i], ring_out_b[i + 1], ring_out_t[i + 1], ring_out_t[i]))
        bm.faces.new((ring_in_b[i + 1], ring_in_b[i], ring_in_t[i], ring_in_t[i + 1]))
        bm.faces.new((ring_in_t[i], ring_out_t[i], ring_out_t[i + 1], ring_in_t[i + 1]))
        bm.faces.new((ring_out_b[i], ring_in_b[i], ring_in_b[i + 1], ring_out_b[i + 1]))
    bm.faces.new((ring_in_b[0], ring_out_b[0], ring_out_t[0], ring_in_t[0]))
    bm.faces.new((ring_out_b[-1], ring_in_b[-1], ring_in_t[-1], ring_out_t[-1]))
    bm.normal_update()
    bm.to_mesh(mesh)
    bm.free()

    shell = bpy.data.objects.new("FurnaceShell", mesh)
    bpy.context.collection.objects.link(shell)
    shell.parent = root
    shell.data.materials.append(mats["furnace_dark"])
    for p in shell.data.polygons:
        p.use_smooth = True

    # Vertical fluted architectural ribs along cutaway edges (ref 30_22m32s.jpg)
    for ang in (ang_start, ang_start + 0.08, ang_end - 0.08, ang_end):
        bpy.ops.mesh.primitive_cube_add(size=1.0)
        rib = bpy.context.active_object
        rib.scale = (0.06, 0.14, 2.18)
        rib.location = (1.39 * math.cos(ang), 1.39 * math.sin(ang), 2.40)
        rib.rotation_euler = (0, 0, ang)
        rib.parent = root
        rib.data.materials.append(mats["tool_metal"])

    # Copper induction heater coils encircling the crucible
    for k in range(5):
        z_coil = 0.40 + k * 0.165
        bpy.ops.mesh.primitive_torus_add(
            major_radius=1.08, minor_radius=0.040, major_segments=64, minor_segments=14, location=(0, 0, z_coil)
        )
        coil = bpy.context.active_object
        coil.parent = root
        coil.data.materials.append(mats["copper"])
        bpy.ops.object.shade_smooth()

    # Crucible Outer Bowl (ends cleanly at z=1.10 so molten silicon pool at z=1.14 is 100% open!)
    bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=0.98, depth=0.88, location=(0, 0, 0.66))
    cruc = bpy.context.active_object
    cruc.name = "QuartzCrucible"
    cruc.parent = root
    cruc.data.materials.append(mats["crucible"])
    bpy.ops.object.shade_smooth()

    # Crucible Rim Ring framing the glowing molten silicon pool
    bpy.ops.mesh.primitive_torus_add(
        major_radius=0.93, minor_radius=0.068, major_segments=64, minor_segments=16, location=(0, 0, 1.13)
    )
    rim = bpy.context.active_object
    rim.parent = root
    rim.data.materials.append(mats["crucible"])
    bpy.ops.object.shade_smooth()

    # Glowing Orange-Gold Molten Silicon Pool sitting cleanly INSIDE the crucible rim at z=1.145!
    bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=0.90, depth=0.04, location=(0, 0, 1.145))
    melt = bpy.context.active_object
    melt.name = "MoltenSiliconPool"
    melt.parent = root
    melt.data.materials.append(mats["molten_silicon"])
    bpy.ops.object.shade_smooth()

    # Incandescent meniscus collar hugging the crystal ingot where it emerges from the melt
    bpy.ops.mesh.primitive_torus_add(
        major_radius=0.435, minor_radius=0.036, major_segments=64, minor_segments=16, location=(0, 0, 1.175)
    )
    meniscus = bpy.context.active_object
    meniscus.name = "MeltMeniscus"
    meniscus.parent = root
    meniscus.data.materials.append(mats["meniscus"])
    bpy.ops.object.shade_smooth()

    # Warm orange-gold area light rising out of the crucible melt
    l_data = bpy.data.lights.new("MeltGlowLight", type="AREA")
    l_data.energy = 140.0
    l_data.color = (1.0, 0.44, 0.08)
    l_data.shape = "DISK"
    l_data.size = 1.65
    l_obj = bpy.data.objects.new("MeltGlowLight", l_data)
    bpy.context.collection.objects.link(l_obj)
    l_obj.parent = root
    l_obj.location = (0, 0, 1.24)
    l_obj.rotation_euler = (math.pi, 0, 0)

    # Czochralski Single-Crystal Silicon Ingot (extends deep into melt so it NEVER detaches!)
    ingot_mesh = bpy.data.meshes.new("SiliconIngotMesh")
    bm = bmesh.new()
    profile = [
        (0.42, -1.05),
        (0.42, 0.10),
        (0.425, 1.48),
        (0.415, 1.60),
        (0.37, 1.70),
        (0.30, 1.80),
        (0.22, 1.90),
        (0.14, 2.00),
        (0.06, 2.10),
        (0.025, 2.22),
        (0.022, 2.45),
    ]
    segs_lathe = 64
    rings = []
    for r, z in profile:
        ring = []
        for i in range(segs_lathe):
            a = 2.0 * math.pi * i / segs_lathe
            ring.append(bm.verts.new((r * math.cos(a), r * math.sin(a), z)))
        rings.append(ring)
    for j in range(len(rings) - 1):
        for i in range(segs_lathe):
            inext = (i + 1) % segs_lathe
            bm.faces.new((rings[j][i], rings[j][inext], rings[j + 1][inext], rings[j + 1][i]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])
    bm.normal_update()
    bm.to_mesh(ingot_mesh)
    bm.free()

    ingot = bpy.data.objects.new("SiliconIngot", ingot_mesh)
    bpy.context.collection.objects.link(ingot)
    ingot.parent = root
    ingot.data.materials.append(mats["silicon_ingot"])
    for p in ingot.data.polygons:
        p.use_smooth = True

    # Thin rotating stainless seed pull rod extending up from ingot crown
    bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=0.016, depth=3.2, location=(0, 0, 4.02))
    rod = bpy.context.active_object
    rod.name = "SeedPullRod"
    rod.parent = ingot
    rod.data.materials.append(mats["tool_metal"])
    bpy.ops.object.shade_smooth()

    return root, ingot, l_obj


def build_wafer_stage(mats):
    """Build sleek 300mm mirror wafer inspection stage at (1.85, -0.35, 0)."""
    root = bpy.data.objects.new("WaferStageRoot", None)
    bpy.context.collection.objects.link(root)
    root.location = (1.85, -0.35, 0.0)

    # Chamfered dark-titanium inspection pedestal
    bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=1.32, depth=0.14, location=(0, 0, 0.07))
    ped = bpy.context.active_object
    ped.name = "WaferPedestal"
    ped.parent = root
    ped.data.materials.append(mats["chuck"])
    bpy.ops.object.shade_smooth()

    # Subtle cyan glowing accent rings inlaid around pedestal
    bpy.ops.mesh.primitive_torus_add(
        major_radius=1.34, minor_radius=0.016, major_segments=96, minor_segments=12, location=(0, 0, 0.12)
    )
    ring = bpy.context.active_object
    ring.parent = root
    ring.data.materials.append(mats["cyan_trace"])
    bpy.ops.object.shade_smooth()

    bpy.ops.mesh.primitive_torus_add(
        major_radius=1.78, minor_radius=0.012, major_segments=96, minor_segments=12, location=(0, 0, 0.015)
    )
    outer_ring = bpy.context.active_object
    outer_ring.parent = root
    outer_ring.data.materials.append(mats["cyan_trace"])

    for k in range(3):
        a = k * 2.0 * math.pi / 3.0 + 0.3
        bpy.ops.mesh.primitive_cylinder_add(
            vertices=24, radius=0.045, depth=0.22, location=(0.68 * math.cos(a), 0.68 * math.sin(a), 0.24)
        )
        pin = bpy.context.active_object
        pin.parent = root
        pin.data.materials.append(mats["tool_metal"])
        bpy.ops.object.shade_smooth()

    def make_wafer(name, z_loc):
        w_mesh = bpy.data.meshes.new(name + "Mesh")
        bm = bmesh.new()
        segs = 128
        r = 1.22
        h = 0.024
        top_v, bot_v = [], []
        for i in range(segs):
            a = 2.0 * math.pi * i / segs
            d_ang = abs(((a + math.pi * 0.5 + math.pi) % (2 * math.pi)) - math.pi)
            rr = r - 0.044 * max(0.0, 1.0 - d_ang / 0.045)
            top_v.append(bm.verts.new((rr * math.cos(a), rr * math.sin(a), h * 0.5)))
            bot_v.append(bm.verts.new((rr * math.cos(a), rr * math.sin(a), -h * 0.5)))
        bm.faces.new(top_v)
        bm.faces.new(list(reversed(bot_v)))
        for i in range(segs):
            inext = (i + 1) % segs
            bm.faces.new((bot_v[i], bot_v[inext], top_v[inext], top_v[i]))
        bm.normal_update()
        bm.to_mesh(w_mesh)
        bm.free()

        w_obj = bpy.data.objects.new(name, w_mesh)
        bpy.context.collection.objects.link(w_obj)
        w_obj.parent = root
        w_obj.location = (0, 0, z_loc)
        w_obj.data.materials.append(mats["silicon_wafer"])
        bev = w_obj.modifiers.new("Bevel", "BEVEL")
        bev.width = 0.008
        bev.segments = 2
        for p in w_obj.data.polygons:
            p.use_smooth = True
        return w_obj

    wafer_hero = make_wafer("MirrorWafer300mm", 0.54)
    wafer_mid = make_wafer("WaferSliceMid", 0.37)
    wafer_low = make_wafer("WaferSliceLow", 0.22)
    return root, wafer_hero, wafer_mid, wafer_low


# ---------------------------------------------------------------------------
# Studio Lighting & Camera Rig
# ---------------------------------------------------------------------------
def build_lights_and_camera():
    # 1. Soft top-front key light (5500K neutral studio softbox)
    key_d = bpy.data.lights.new("TopKeyLight", type="AREA")
    key_d.energy = 420.0
    key_d.color = (0.98, 0.97, 0.96)
    key_d.shape = "RECTANGLE"
    key_d.size = 6.5
    key_d.size_y = 4.5
    key = bpy.data.objects.new("TopKeyLight", key_d)
    bpy.context.collection.objects.link(key)
    key.location = (0.2, -4.0, 6.0)
    key.rotation_euler = (math.radians(34), math.radians(-6), 0)

    # 2. Studio vertical reflection strip on front-left so the mirror silicon ingot gleams like chrome!
    ref_d = bpy.data.lights.new("IngotSpecStrip", type="AREA")
    ref_d.energy = 260.0
    ref_d.color = (0.82, 0.93, 1.0)
    ref_d.shape = "RECTANGLE"
    ref_d.size = 1.6
    ref_d.size_y = 4.8
    ref = bpy.data.objects.new("IngotSpecStrip", ref_d)
    bpy.context.collection.objects.link(ref)
    ref.location = (-3.8, -3.4, 2.6)
    ref.rotation_euler = (math.radians(80), 0, math.radians(-38))

    # 3. Iconic strong cool cyan rim light (#80D8FF) from behind/high-back
    rim_d = bpy.data.lights.new("CyanRimLight", type="AREA")
    rim_d.energy = 580.0
    rim_d.color = (0.42, 0.85, 1.0)
    rim_d.shape = "RECTANGLE"
    rim_d.size = 8.0
    rim_d.size_y = 2.8
    rim = bpy.data.objects.new("CyanRimLight", rim_d)
    bpy.context.collection.objects.link(rim)
    rim.location = (1.5, 4.6, 3.8)
    rim.rotation_euler = (math.radians(-128), 0, math.radians(-12))

    # 4. Large soft overhead studio cyclorama softbox (gives entire 300mm wafer silky silver-cyan sheen!)
    spec_d = bpy.data.lights.new("WaferSpecStrip", type="AREA")
    spec_d.energy = 260.0
    spec_d.color = (0.78, 0.93, 1.0)
    spec_d.shape = "RECTANGLE"
    spec_d.size = 9.0
    spec_d.size_y = 5.5
    spec = bpy.data.objects.new("WaferSpecStrip", spec_d)
    bpy.context.collection.objects.link(spec)
    spec.location = (2.4, 2.0, 5.2)
    spec.rotation_euler = (math.radians(-150), 0, math.radians(12))

    target = bpy.data.objects.new("CamTarget", None)
    bpy.context.collection.objects.link(target)
    target.location = (-1.55, 0.35, 1.75)

    cam_d = bpy.data.cameras.new("HeroCam")
    cam_d.lens = 42.0
    cam_d.clip_start = 0.05
    cam_d.clip_end = 100.0
    cam_d.dof.use_dof = True
    cam_d.dof.focus_object = target
    cam_d.dof.aperture_fstop = 4.8

    cam = bpy.data.objects.new("HeroCam", cam_d)
    bpy.context.collection.objects.link(cam)
    track = cam.constraints.new("TRACK_TO")
    track.target = target
    track.track_axis = "TRACK_NEGATIVE_Z"
    track.up_axis = "UP_Y"
    bpy.context.scene.camera = cam
    return cam, target


# ---------------------------------------------------------------------------
# Per-Frame Choreography (16 Seamless Scroll-Scrubbable Frames)
# ---------------------------------------------------------------------------
def apply_frame_state(frame_idx, ingot, melt_light, wafer_hero, wafer_mid, wafer_low, cam, target):
    p = (frame_idx - 1) / float(TOTAL_FRAMES - 1)

    # 1. Ingot pulls smoothly UP while lower stem stays continuously immersed in glowing melt!
    pull_p = smootherstep(min(1.0, p / 0.65))
    ingot.location = (0.0, 0.0, lerp(0.58, 1.38, pull_p))
    ingot.rotation_euler = (0.0, 0.0, p * math.pi * 2.5)
    melt_light.data.energy = 140.0 + 20.0 * math.sin(p * math.pi * 4.0)

    # 2. Wafer stack lifts & presents tilted mirror 300mm wafer cleanly
    wafer_p = smootherstep(max(0.0, (p - 0.32) / 0.68))
    wafer_hero.location = (0.0, 0.0, lerp(0.45, 0.78, wafer_p))
    wafer_hero.rotation_euler = (
        math.radians(lerp(5.0, 16.0, wafer_p)),
        math.radians(lerp(0.0, -5.0, wafer_p)),
        p * math.radians(40.0),
    )
    wafer_mid.location = (0.0, 0.0, lerp(0.32, 0.44, wafer_p))
    wafer_mid.rotation_euler = (math.radians(lerp(2.0, 5.0, wafer_p)), 0.0, p * math.radians(-20.0))
    wafer_low.location = (0.0, 0.0, lerp(0.22, 0.25, wafer_p))

    # 3. Seamless 3-act camera choreography with full ingot crown & full 300mm wafer framing!
    if p <= 0.42:
        u = smootherstep(p / 0.42)
        cam_pos = lerp_vec((-1.15, -5.35, 2.55), (-0.15, -5.05, 2.75), u)
        tgt_pos = lerp_vec((-1.55, 0.35, 1.85), (-0.65, 0.15, 1.85), u)
        lens = lerp(42.0, 40.0, u)
    elif p <= 0.72:
        u = smootherstep((p - 0.42) / 0.30)
        cam_pos = lerp_vec((-0.15, -5.05, 2.75), (1.20, -4.85, 2.55), u)
        tgt_pos = lerp_vec((-0.65, 0.15, 1.85), (1.85, -0.35, 0.68), u)
        lens = lerp(40.0, 42.0, u)
    else:
        u = smootherstep((p - 0.72) / 0.28)
        ang = lerp(math.radians(-98.0), math.radians(-62.0), u)
        rad = lerp(4.55, 4.70, u)
        cx = 1.85 + rad * math.cos(ang)
        cy = -0.35 + rad * math.sin(ang)
        cz = lerp(2.55, 2.22, u)
        cam_pos = Vector((cx, cy, cz))
        tgt_pos = lerp_vec((1.85, -0.35, 0.68), (1.85, -0.35, 0.66), u)
        lens = lerp(42.0, 44.0, u)

    cam.location = cam_pos
    target.location = tgt_pos
    cam.data.lens = lens


# ---------------------------------------------------------------------------
# Main Render Pipeline
# ---------------------------------------------------------------------------
def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    frames = parse_frame_args()

    scene, has_oidn = reset_scene()
    mats = make_materials()
    build_hex_floor(mats)
    _, ingot, melt_light = build_czochralski_furnace(mats)
    _, wafer_hero, wafer_mid, wafer_low = build_wafer_stage(mats)
    cam, target = build_lights_and_camera()

    with tempfile.TemporaryDirectory(prefix="hero04_") as tmpdir:
        for f in frames:
            apply_frame_state(f, ingot, melt_light, wafer_hero, wafer_mid, wafer_low, cam, target)
            bpy.context.view_layer.update()

            png_path = os.path.join(tmpdir, f"frame_{f:03d}.png")
            webp_path = os.path.join(OUT_DIR, f"frame_{f:03d}.webp")

            ok = False
            for attempt in range(3):
                scene.render.filepath = png_path
                bpy.ops.render.render(write_still=True)
                ok, out_msg, err_msg = denoise_verify_and_convert_webp(
                    png_path, webp_path, use_ffmpeg_denoise=(not has_oidn)
                )
                if ok:
                    size_kb = os.path.getsize(webp_path) / 1024.0
                    print(f"[hero/04] frame_{f:03d}.webp OK ({size_kb:.1f} KB) | {out_msg}")
                    break
                print(f"[hero/04] frame_{f:03d} retry {attempt+1}: {out_msg} {err_msg}")
                scene.view_settings.exposure += 0.35
                scene.cycles.samples = min(64, scene.cycles.samples + 12)
            if os.path.exists(png_path):
                os.remove(png_path)
            if not ok:
                raise RuntimeError(f"Failed quality check for hero/04 frame {f}")


if __name__ == "__main__":
    main()
