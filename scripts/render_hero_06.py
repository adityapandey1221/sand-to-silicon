"""
Render Hero Sequence 06: 3D FinFET Cutaway Orbiting Smoothly (Branch ref 12_04m30s.jpg)
Output: public/hero/06/frame_001.webp .. frame_016.webp (840x525, WebP q86)

Usage:
    blender --background --python scripts/render_hero_06.py
    blender --background --python scripts/render_hero_06.py -- --frames 1,8,16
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
OUT_DIR = os.path.join(REPO_ROOT, "public", "hero", "06")


# ---------------------------------------------------------------------------
# Helpers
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


def denoise_verify_and_convert_webp(png_path, webp_path, use_ffmpeg_denoise=True):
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
# Scene & Render Setup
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
    scene.view_settings.exposure = 0.2

    world = bpy.data.worlds.new("FinFETWorld")
    scene.world = world
    world.use_nodes = True
    wn = world.node_tree.nodes
    wl = world.node_tree.links
    wn.clear()
    bg = wn.new("ShaderNodeBackground")
    bg.inputs["Color"].default_value = hex_rgba("#090E15")
    bg.inputs["Strength"].default_value = 0.24
    out = wn.new("ShaderNodeOutputWorld")
    wl.new(bg.outputs["Background"], out.inputs["Surface"])

    # Compositor: subtle fog glow on cyan channel & electrons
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
    glare.mix = -0.60
    comp = cn.new("CompositorNodeComposite")
    cl.new(rl.outputs["Image"], glare.inputs["Image"])
    cl.new(glare.outputs["Image"], comp.inputs["Image"])
    return scene, has_oidn


# ---------------------------------------------------------------------------
# Materials (Exact Branch Education Color Code)
# ---------------------------------------------------------------------------
def make_materials():
    mats = {}

    # Dark hex-grid floor tile (#0D0F12)
    m = bpy.data.materials.new("HexTile")
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = hex_rgba("#11151C")
    b.inputs["Metallic"].default_value = 0.35
    b.inputs["Roughness"].default_value = 0.28
    b.inputs["Coat Weight"].default_value = 0.22
    mats["hex_tile"] = m

    # Faint cyan glowing underlay with soft radial fade to black before horizon
    m = bpy.data.materials.new("HexUnderlay")
    m.use_nodes = True
    m.cycles.emission_sampling = "NONE"
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    tc = nt.nodes.new("ShaderNodeTexCoord")
    mp = nt.nodes.new("ShaderNodeMapping")
    mp.inputs["Scale"].default_value = (0.18, 0.18, 0.18)
    grad = nt.nodes.new("ShaderNodeTexGradient")
    grad.gradient_type = "SPHERICAL"
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = 0.0
    ramp.color_ramp.elements[0].color = hex_rgba("#020408")
    e1 = ramp.color_ramp.elements.new(0.45)
    e1.color = hex_rgba("#006B88")
    ramp.color_ramp.elements[2].position = 0.90
    ramp.color_ramp.elements[2].color = hex_rgba("#00E5FF")
    nt.links.new(tc.outputs["Object"], mp.inputs["Vector"])
    nt.links.new(mp.outputs["Vector"], grad.inputs["Vector"])
    nt.links.new(grad.outputs["Fac"], ramp.inputs["Fac"])
    b.inputs["Base Color"].default_value = hex_rgba("#04070C")
    nt.links.new(ramp.outputs["Color"], b.inputs["Emission Color"])
    b.inputs["Emission Strength"].default_value = 1.7
    mats["hex_underlay"] = m

    # Dark Silicon Substrate (#1C1E22 -> #2A3039 satin mirror silicon)
    m = bpy.data.materials.new("SiliconSubstrate")
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = hex_rgba("#242933")
    b.inputs["Metallic"].default_value = 0.78
    b.inputs["Roughness"].default_value = 0.18
    b.inputs["Coat Weight"].default_value = 0.45
    b.inputs["Coat Roughness"].default_value = 0.08
    mats["substrate"] = m

    # Shallow Trench Isolation (STI) flanking dielectric pads (muted cool slate-blue/charcoal so sage fin pops!)
    m = bpy.data.materials.new("STIPads")
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = hex_rgba("#38424F")
    b.inputs["Metallic"].default_value = 0.15
    b.inputs["Roughness"].default_value = 0.30
    b.inputs["Coat Weight"].default_value = 0.25
    mats["sti"] = m

    # Sage-Green Silicon Fin (#75985C, satin semiconductor with crisp specular edges)
    m = bpy.data.materials.new("SageFin")
    m.use_nodes = True
    m.cycles.emission_sampling = "NONE"
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = hex_rgba("#75985C")
    b.inputs["Metallic"].default_value = 0.18
    b.inputs["Roughness"].default_value = 0.22
    b.inputs["Coat Weight"].default_value = 0.35
    b.inputs["Coat Roughness"].default_value = 0.12
    # Subtle internal cyan channel glow mapped right under the gate (|Y| < 0.48)
    tc = nt.nodes.new("ShaderNodeTexCoord")
    sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    abs_y = nt.nodes.new("ShaderNodeMath")
    abs_y.operation = "ABSOLUTE"
    mr = nt.nodes.new("ShaderNodeMapRange")
    mr.inputs["From Min"].default_value = 0.55
    mr.inputs["From Max"].default_value = 0.15
    mr.inputs["To Min"].default_value = 0.0
    mr.inputs["To Max"].default_value = 1.65
    mr.clamp = True
    nt.links.new(tc.outputs["Object"], sep.inputs["Vector"])
    nt.links.new(sep.outputs["Y"], abs_y.inputs[0])
    nt.links.new(abs_y.outputs["Value"], mr.inputs["Value"])
    b.inputs["Emission Color"].default_value = hex_rgba("#00E5FF")
    nt.links.new(mr.outputs["Result"], b.inputs["Emission Strength"])
    mats["sage_fin"] = m

    # Ivory Dielectric Oxide Collar (#E3DAC9, off-white bone satin dielectric)
    m = bpy.data.materials.new("IvoryOxide")
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = hex_rgba("#ECE4D4")
    b.inputs["Metallic"].default_value = 0.0
    b.inputs["Roughness"].default_value = 0.22
    b.inputs["Coat Weight"].default_value = 0.42
    b.inputs["Coat Roughness"].default_value = 0.10
    mats["ivory_oxide"] = m

    # Terracotta Orange Satin Gate (#B84328, matching Branch ref 12_04m30s.jpg)
    m = bpy.data.materials.new("TerracottaGate")
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = hex_rgba("#C2472A")
    b.inputs["Metallic"].default_value = 0.14
    b.inputs["Roughness"].default_value = 0.24
    b.inputs["Coat Weight"].default_value = 0.42
    b.inputs["Coat Roughness"].default_value = 0.14
    mats["terracotta_gate"] = m

    # Warm Polished Copper Source/Drain Contacts (#C87A3E -> #E09A5A)
    m = bpy.data.materials.new("PolishedCopper")
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = hex_rgba("#D68848")
    b.inputs["Metallic"].default_value = 0.96
    b.inputs["Roughness"].default_value = 0.15
    b.inputs["Coat Weight"].default_value = 0.25
    b.inputs["Coat Roughness"].default_value = 0.08
    mats["copper"] = m

    # Glowing Cyan Channel Strip & Electrons (#00E5FF)
    m = bpy.data.materials.new("CyanChannelGlow")
    m.use_nodes = True
    m.cycles.emission_sampling = "NONE"
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = hex_rgba("#80F0FF")
    b.inputs["Emission Color"].default_value = hex_rgba("#00E5FF")
    b.inputs["Emission Strength"].default_value = 7.5
    mats["cyan_glow"] = m

    # Subtle background micro-cell terracotta & sage (echoing DOF transistor sea of ref 12)
    m = bpy.data.materials.new("BgTransistorGate")
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = hex_rgba("#4A2118")
    b.inputs["Roughness"].default_value = 0.35
    mats["bg_gate"] = m

    m = bpy.data.materials.new("BgTransistorFin")
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = hex_rgba("#2D3D26")
    b.inputs["Roughness"].default_value = 0.35
    mats["bg_fin"] = m

    return mats


# ---------------------------------------------------------------------------
# Geometry Helpers
# ---------------------------------------------------------------------------
def add_bevel(obj, width=0.025, segments=3):
    bev = obj.modifiers.new("Bevel", "BEVEL")
    bev.width = width
    bev.segments = segments
    bev.limit_method = "ANGLE"
    for p in obj.data.polygons:
        p.use_smooth = True


def build_hex_floor_and_micro_array(mats):
    """Dark beveled hex-grid stage floor with radial cyan underlay fading cleanly into dark horizon."""
    bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=8.6, depth=0.01, location=(0.0, 0.0, -0.45))
    under = bpy.context.active_object
    under.data.materials.append(mats["hex_underlay"])

    mesh = bpy.data.meshes.new("HexFloorMesh")
    bm = bmesh.new()
    hex_r = 0.56
    r_in = hex_r - 0.022
    r_top = r_in * 0.93
    dx = hex_r * 1.5
    dy = hex_r * math.sqrt(3.0)
    z_base = -0.42
    for ix in range(-10, 11):
        for iy in range(-9, 10):
            cx = ix * dx
            cy = iy * dy + (dy * 0.5 if (ix % 2) else 0.0)
            if cx * cx + cy * cy > 11.0 * 11.0:
                continue
            v_b, v_m, v_t = [], [], []
            for k in range(6):
                a = k * math.pi / 3.0
                ca, sa = math.cos(a), math.sin(a)
                v_b.append(bm.verts.new((cx + r_in * ca, cy + r_in * sa, z_base - 0.03)))
                v_m.append(bm.verts.new((cx + r_in * ca, cy + r_in * sa, z_base - 0.01)))
                v_t.append(bm.verts.new((cx + r_top * ca, cy + r_top * sa, z_base)))
            bm.faces.new(v_t)
            for k in range(6):
                kn = (k + 1) % 6
                bm.faces.new((v_m[k], v_m[kn], v_t[kn], v_t[k]))
                bm.faces.new((v_b[k], v_b[kn], v_m[kn], v_m[k]))
    bm.normal_update()
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new("HexFloor", mesh)
    bpy.context.collection.objects.link(obj)
    obj.data.materials.append(mats["hex_tile"])

    # Subtle glowing cyan pedestal ring beneath the hero FinFET
    bpy.ops.mesh.primitive_torus_add(
        major_radius=2.35, minor_radius=0.015, major_segments=96, minor_segments=12, location=(0, 0, -0.40)
    )
    ring = bpy.context.active_object
    ring.data.materials.append(mats["cyan_glow"])


def build_trapezoid_prism(name, x_bot, x_top, y_len, z_bot, z_top, mat, bevel_w=0.028):
    """Build a tapered trapezoidal bar along Y (classic FinFET fin cross-section matching ref 12!)."""
    mesh = bpy.data.meshes.new(name + "Mesh")
    bm = bmesh.new()
    hy = y_len * 0.5
    v = [
        bm.verts.new((-x_bot * 0.5, -hy, z_bot)),
        bm.verts.new(( x_bot * 0.5, -hy, z_bot)),
        bm.verts.new(( x_top * 0.5, -hy, z_top)),
        bm.verts.new((-x_top * 0.5, -hy, z_top)),
        bm.verts.new((-x_bot * 0.5,  hy, z_bot)),
        bm.verts.new(( x_bot * 0.5,  hy, z_bot)),
        bm.verts.new(( x_top * 0.5,  hy, z_top)),
        bm.verts.new((-x_top * 0.5,  hy, z_top)),
    ]
    bm.faces.new((v[0], v[3], v[2], v[1]))  # front (-Y)
    bm.faces.new((v[4], v[5], v[6], v[7]))  # back (+Y)
    bm.faces.new((v[0], v[1], v[5], v[4]))  # bottom
    bm.faces.new((v[3], v[7], v[6], v[2]))  # top
    bm.faces.new((v[0], v[4], v[7], v[3]))  # left (-X)
    bm.faces.new((v[1], v[2], v[6], v[5]))  # right (+X)
    bm.normal_update()
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    obj.data.materials.append(mat)
    add_bevel(obj, width=bevel_w, segments=3)
    return obj


def build_u_arch_over_fin(name, x_outer, x_inner_bot, x_inner_top, y_len, z_bot, z_inner_top, z_outer_top, mat, bevel_w=0.022):
    """
    Build a true U-shaped 3-sided wrap arch straddling the trapezoidal fin along X,
    with a crisp tunnel cutout underneath so the fin unmistakably passes THROUGH it!
    """
    mesh = bpy.data.meshes.new(name + "Mesh")
    bm = bmesh.new()
    hy = y_len * 0.5
    ho = x_outer * 0.5
    hib = x_inner_bot * 0.5
    hit = x_inner_top * 0.5

    # 8-vertex U-profile in XZ plane (CCW)
    prof = [
        (-ho, z_bot),
        (-hib, z_bot),
        (-hit, z_inner_top),
        ( hit, z_inner_top),
        ( hib, z_bot),
        ( ho, z_bot),
        ( ho, z_outer_top),
        (-ho, z_outer_top),
    ]
    front = [bm.verts.new((px, -hy, pz)) for px, pz in prof]
    back = [bm.verts.new((px, hy, pz)) for px, pz in prof]

    # Split U-profile into 3 convex quads on front & back caps for clean shading/beveling:
    # Left leg: (0,1,2,7), Top bridge: (2,3,6,7), Right leg: (4,5,6,3)
    quads = [(0, 1, 2, 7), (2, 3, 6, 7), (4, 5, 6, 3)]
    for a, b, c, d in quads:
        bm.faces.new((front[a], front[d], front[c], front[b]))
        bm.faces.new((back[a], back[b], back[c], back[d]))

    n = len(prof)
    for i in range(n):
        inext = (i + 1) % n
        bm.faces.new((front[i], front[inext], back[inext], back[i]))

    bm.normal_update()
    bm.to_mesh(mesh)
    bm.free()

    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    obj.data.materials.append(mat)
    add_bevel(obj, width=bevel_w, segments=3)
    return obj


def build_finfet_hero(mats):
    """Build the iconic hero FinFET assembly centered at origin, sitting cleanly on stage."""
    root = bpy.data.objects.new("FinFETRoot", None)
    bpy.context.collection.objects.link(root)

    # 1. Dark Silicon Substrate Block (base slab from z=-0.38 to z=0.05)
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0.0, 0.0, -0.165))
    sub = bpy.context.active_object
    sub.name = "SiliconSubstrate"
    sub.scale = (2.85, 2.75, 0.43)
    bpy.ops.object.transform_apply(scale=True)
    sub.parent = root
    sub.data.materials.append(mats["substrate"])
    add_bevel(sub, width=0.032, segments=3)

    # 2. Shallow Trench Isolation (STI) flanking pads on left & right of fin (z=0.05 to z=0.34)
    for side, sname in ((-1.0, "STILeft"), (1.0, "STIRight")):
        bpy.ops.mesh.primitive_cube_add(size=1.0, location=(side * 0.89, 0.0, 0.195))
        sti = bpy.context.active_object
        sti.name = sname
        sti.scale = (1.02, 2.62, 0.29)
        bpy.ops.object.transform_apply(scale=True)
        sti.parent = root
        sti.data.materials.append(mats["sti"])
        add_bevel(sti, width=0.025, segments=3)

    # 3. Raised Sage-Green Silicon Fin running cleanly front-to-back along Y (z=0.04 to z=1.22)
    # Tapered trapezoid matching Branch ref 12_04m30s.jpg!
    fin = build_trapezoid_prism(
        "SageSiliconFin",
        x_bot=0.56,
        x_top=0.34,
        y_len=2.66,
        z_bot=0.04,
        z_top=1.22,
        mat=mats["sage_fin"],
        bevel_w=0.028,
    )
    fin.parent = root

    # 4. Subtle Glowing Cyan Channel Accent Strips embedded cleanly along the fin's 3 gated surfaces
    # (just peeking from the gate edges so the inversion channel inside the fin is unmistakably readable!)
    for side in (-1.0, 1.0):
        bpy.ops.mesh.primitive_cube_add(size=1.0, location=(side * 0.232, 0.0, 0.72))
        strip = bpy.context.active_object
        strip.name = f"ChannelGlowSide_{'L' if side < 0 else 'R'}"
        strip.scale = (0.018, 0.96, 0.56)
        strip.rotation_euler = (0.0, side * math.radians(5.3), 0.0)
        strip.parent = root
        strip.data.materials.append(mats["cyan_glow"])

    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0.0, 0.0, 1.222))
    top_strip = bpy.context.active_object
    top_strip.name = "ChannelGlowTop"
    top_strip.scale = (0.28, 0.96, 0.016)
    top_strip.parent = root
    top_strip.data.materials.append(mats["cyan_glow"])

    # 5. Wrapped Ivory Dielectric Oxide Collar (#E3DAC9)
    # Slightly longer along Y (0.94 vs gate's 0.76) so the crisp ivory collar visibly lines
    # the top and BOTH sidewalls right where the sage fin enters & exits the terracotta gate!
    oxide = build_u_arch_over_fin(
        "IvoryOxideCollar",
        x_outer=0.72,
        x_inner_bot=0.535,
        x_inner_top=0.355,
        y_len=0.94,
        z_bot=0.33,
        z_inner_top=1.228,
        z_outer_top=1.325,
        mat=mats["ivory_oxide"],
        bevel_w=0.016,
    )
    oxide.parent = root

    # 6. Terracotta Orange Satin Gate (#B84328) wrapping over the ivory oxide collar on all 3 sides!
    gate = build_u_arch_over_fin(
        "TerracottaGate",
        x_outer=2.66,
        x_inner_bot=0.69,
        x_inner_top=0.67,
        y_len=0.76,
        z_bot=0.33,
        z_inner_top=1.32,
        z_outer_top=1.74,
        mat=mats["terracotta_gate"],
        bevel_w=0.032,
    )
    gate.parent = root

    # 7. Warm Polished Copper Source & Drain Contacts (#C87A3E) landing cleanly on front/back fin ends
    for y_sign, label in ((-1.0, "Source"), (1.0, "Drain")):
        y_pos = y_sign * 1.05
        # Saddled copper contact cap hugging the top & upper flanks of the sage fin
        cap = build_u_arch_over_fin(
            f"Copper{label}Cap",
            x_outer=0.64,
            x_inner_bot=0.49,
            x_inner_top=0.355,
            y_len=0.40,
            z_bot=0.68,
            z_inner_top=1.225,
            z_outer_top=1.38,
            mat=mats["copper"],
            bevel_w=0.020,
        )
        cap.location = (0.0, y_pos, 0.0)
        cap.parent = root

        # Sleek beveled copper via pillar rising from contact cap to upper metal interconnect bar
        bpy.ops.mesh.primitive_cylinder_add(vertices=32, radius=0.115, depth=0.48, location=(0.0, y_pos, 1.60))
        via = bpy.context.active_object
        via.name = f"Copper{label}Via"
        via.parent = root
        via.data.materials.append(mats["copper"])
        add_bevel(via, width=0.016, segments=2)

        # Short horizontal copper M1 landing pad on top of via
        bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0.0, y_pos, 1.88))
        pad = bpy.context.active_object
        pad.name = f"Copper{label}Pad"
        pad.scale = (0.62, 0.34, 0.11)
        bpy.ops.object.transform_apply(scale=True)
        pad.parent = root
        pad.data.materials.append(mats["copper"])
        add_bevel(pad, width=0.018, segments=2)

    # Subtle copper gate contact via on left wing of the terracotta gate
    bpy.ops.mesh.primitive_cylinder_add(vertices=32, radius=0.10, depth=0.22, location=(-0.96, 0.0, 1.84))
    gvia = bpy.context.active_object
    gvia.name = "CopperGateVia"
    gvia.parent = root
    gvia.data.materials.append(mats["copper"])
    add_bevel(gvia, width=0.014, segments=2)

    # 8. Luminous Cyan Electron Spheres drifting along the fin channel from Source (-Y) to Drain (+Y)
    electrons = []
    for k in range(10):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=16, ring_count=12, radius=0.036)
        el = bpy.context.active_object
        el.name = f"Electron_{k:02d}"
        el.parent = root
        el.data.materials.append(mats["cyan_glow"])
        bpy.ops.object.shade_smooth()
        electrons.append(el)

    # Subtle cyan inner-channel point light (visible_glossy=False prevents circular orb reflection!)
    cl_d = bpy.data.lights.new("ChannelGlowLight", type="POINT")
    cl_d.energy = 10.0
    cl_d.color = (0.05, 0.88, 1.0)
    cl_d.shadow_soft_size = 0.20
    cl_obj = bpy.data.objects.new("ChannelGlowLight", cl_d)
    bpy.context.collection.objects.link(cl_obj)
    cl_obj.parent = root
    cl_obj.location = (0.0, -0.58, 0.90)
    cl_obj.visible_glossy = False

    cl_obj2 = bpy.data.objects.new("ChannelGlowLightBack", cl_d)
    bpy.context.collection.objects.link(cl_obj2)
    cl_obj2.parent = root
    cl_obj2.location = (0.0, 0.58, 0.90)
    cl_obj2.visible_glossy = False

    return root, electrons


# ---------------------------------------------------------------------------
# Studio Lighting & Camera
# ---------------------------------------------------------------------------
def build_lights_and_camera():
    # Big soft top key (5500K)
    key_d = bpy.data.lights.new("TopKey", type="AREA")
    key_d.energy = 320.0
    key_d.color = (1.0, 0.97, 0.94)
    key_d.shape = "RECTANGLE"
    key_d.size = 5.5
    key_d.size_y = 4.5
    key = bpy.data.objects.new("TopKey", key_d)
    bpy.context.collection.objects.link(key)
    key.location = (-2.2, -2.8, 5.4)
    key.rotation_euler = (math.radians(28), math.radians(-20), 0)

    # Gentle cool front-right fill
    fill_d = bpy.data.lights.new("SideFill", type="AREA")
    fill_d.energy = 120.0
    fill_d.color = (0.78, 0.89, 1.0)
    fill_d.shape = "RECTANGLE"
    fill_d.size = 4.2
    fill_d.size_y = 3.2
    fill = bpy.data.objects.new("SideFill", fill_d)
    bpy.context.collection.objects.link(fill)
    fill.location = (4.2, -3.0, 2.4)
    fill.rotation_euler = (math.radians(62), 0, math.radians(52))

    # Strong cool cyan rim light (#80D8FF) from behind
    rim_d = bpy.data.lights.new("CyanRim", type="AREA")
    rim_d.energy = 440.0
    rim_d.color = (0.45, 0.85, 1.0)
    rim_d.shape = "RECTANGLE"
    rim_d.size = 6.5
    rim_d.size_y = 2.4
    rim = bpy.data.objects.new("CyanRim", rim_d)
    bpy.context.collection.objects.link(rim)
    rim.location = (0.8, 4.6, 3.2)
    rim.rotation_euler = (math.radians(-125), 0, math.radians(-8))

    # Secondary back-left rim to separate copper & dark silicon edges cleanly during orbit
    rim2_d = bpy.data.lights.new("SecondaryRim", type="AREA")
    rim2_d.energy = 180.0
    rim2_d.color = (0.55, 0.88, 1.0)
    rim2_d.shape = "RECTANGLE"
    rim2_d.size = 4.0
    rim2_d.size_y = 2.0
    rim2 = bpy.data.objects.new("SecondaryRim", rim2_d)
    bpy.context.collection.objects.link(rim2)
    rim2.location = (-4.6, 2.4, 2.8)
    rim2.rotation_euler = (math.radians(-115), 0, math.radians(60))

    target = bpy.data.objects.new("CamTarget", None)
    bpy.context.collection.objects.link(target)
    target.location = (0.0, 0.0, 0.80)

    cam_d = bpy.data.cameras.new("HeroCam")
    cam_d.lens = 48.0
    cam_d.clip_start = 0.05
    cam_d.clip_end = 100.0
    cam_d.dof.use_dof = True
    cam_d.dof.focus_object = target
    cam_d.dof.aperture_fstop = 5.0

    cam = bpy.data.objects.new("HeroCam", cam_d)
    bpy.context.collection.objects.link(cam)
    track = cam.constraints.new("TRACK_TO")
    track.target = target
    track.track_axis = "TRACK_NEGATIVE_Z"
    track.up_axis = "UP_Y"
    bpy.context.scene.camera = cam
    return cam, target


# ---------------------------------------------------------------------------
# Per-Frame Orbit + Electron Drift Choreography
# ---------------------------------------------------------------------------
def apply_frame_state(frame_idx, electrons, cam, target):
    """Smooth 115-degree product orbit showcasing fin-through-oxide-and-gate 3-sided wrap."""
    p = (frame_idx - 1) / float(TOTAL_FRAMES - 1)
    u = smootherstep(p)

    # Orbit from classic Branch 3/4 isometric view (-134 deg) smoothly around front to (-24 deg)
    azim = lerp(math.radians(-134.0), math.radians(-24.0), u)
    # Slight vertical arc: starts slightly elevated (like ref 12), dips closer to fin level mid-orbit so
    # the 3-sided wrap tunnel is crystal clear, then rises gracefully at the end
    elev = math.radians(lerp(33.0, 26.0, math.sin(u * math.pi)) - 3.0 * u)
    radius = lerp(6.85, 6.35, math.sin(u * math.pi))

    cx = radius * math.cos(elev) * math.cos(azim)
    cy = radius * math.cos(elev) * math.sin(azim)
    cz = 0.72 + radius * math.sin(elev)

    cam.location = Vector((cx, cy, cz))
    target.location = Vector((0.0, 0.0, lerp(0.80, 0.76, u)))
    cam.data.lens = lerp(48.0, 50.0, math.sin(u * math.pi))

    # Animate drifting cyan electron spheres flowing along the fin sidewalls from Source (-Y) to Drain (+Y)
    for k, el in enumerate(electrons):
        phase = ((k / float(len(electrons))) + p * 0.85) % 1.0
        y_pos = lerp(-1.12, 1.12, phase)
        # Alternate left/right fin flank and top crest
        lane = k % 3
        if lane == 0:
            x_pos, z_pos = -0.255, 0.86 + 0.06 * math.sin(phase * math.pi * 4.0)
        elif lane == 1:
            x_pos, z_pos = 0.255, 0.76 + 0.06 * math.cos(phase * math.pi * 4.0)
        else:
            x_pos, z_pos = 0.0, 1.255
        # Hide slightly when deep inside opaque gate wall so electrons emerge cleanly from the tunnel
        in_gate = abs(y_pos) < 0.44
        el.location = (x_pos, y_pos, z_pos)
        sc = 0.01 if in_gate else 1.0
        el.scale = (sc, sc, sc)


# ---------------------------------------------------------------------------
# Main
# ---------------------------------------------------------------------------
def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    frames = parse_frame_args()

    scene, has_oidn = reset_scene()
    mats = make_materials()
    build_hex_floor_and_micro_array(mats)
    _, electrons = build_finfet_hero(mats)
    cam, target = build_lights_and_camera()

    with tempfile.TemporaryDirectory(prefix="hero06_") as tmpdir:
        for f in frames:
            apply_frame_state(f, electrons, cam, target)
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
                    print(f"[hero/06] frame_{f:03d}.webp OK ({size_kb:.1f} KB) | {out_msg}")
                    break
                print(f"[hero/06] frame_{f:03d} retry {attempt+1}: {out_msg} {err_msg}")
                scene.view_settings.exposure += 0.35
                scene.cycles.samples = min(64, scene.cycles.samples + 12)
            if os.path.exists(png_path):
                os.remove(png_path)
            if not ok:
                raise RuntimeError(f"Failed quality check for hero/06 frame {f}")


if __name__ == "__main__":
    main()
