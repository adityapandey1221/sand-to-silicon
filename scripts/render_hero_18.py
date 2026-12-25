"""
Render Hero Sequence 18: Continuous Data Center -> Rack -> 8-GPU Server -> SXM HBM3 Package -> Silicon Die Compute Tiles
Output: public/hero/18/frame_001.webp .. frame_024.webp (840x525, WebP q86)

Usage:
    blender --background --python scripts/render_hero_18.py
    blender --background --python scripts/render_hero_18.py -- --frames 1,6,10,15,20,24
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
TOTAL_FRAMES = 24
RES_X = 840
RES_Y = 525
SAMPLES = 24
WEBP_QUALITY = 86
MIN_LUMA = 10.0
MAX_LUMA = 235.0
MIN_STD = 8.0

REPO_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
OUT_DIR = os.path.join(REPO_ROOT, "public", "hero", "18")

# Anchor coords of Hero Rack & Hero GPU inside the unified world
HERO_RACK_Y = 4.4
HERO_TRAY_Z = 1.28
TRAY_X_IN = 2.02
TRAY_X_OUT = 1.04
HERO_GPU_LOCAL = Vector((-0.20, -0.10, 0.055))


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


def lerp_vec(a, b, t):
    return Vector((lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)))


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
if mean_l < {MIN_LUMA}:
    sys.exit(3)
if mean_l > {MAX_LUMA}:
    sys.exit(4)
if std_l < {MIN_STD}:
    sys.exit(5)
im.save({webp_path!r}, format="WEBP", quality={WEBP_QUALITY}, method=6)
im2 = Image.open({webp_path!r})
im2.verify()
"""
    res = subprocess.run(["python3", "-c", code], capture_output=True, text=True)
    if os.path.exists(denoised_path):
        os.remove(denoised_path)
    return res.returncode, res.stdout.strip(), res.stderr.strip()


def add_box(bm, cx, cy, cz, sx, sy, sz):
    """Append an axis-aligned box directly to a bmesh (fast batched geometry)."""
    hx, hy, hz = sx * 0.5, sy * 0.5, sz * 0.5
    v = [
        bm.verts.new((cx - hx, cy - hy, cz - hz)),
        bm.verts.new((cx + hx, cy - hy, cz - hz)),
        bm.verts.new((cx + hx, cy + hy, cz - hz)),
        bm.verts.new((cx - hx, cy + hy, cz - hz)),
        bm.verts.new((cx - hx, cy - hy, cz + hz)),
        bm.verts.new((cx + hx, cy - hy, cz + hz)),
        bm.verts.new((cx + hx, cy + hy, cz + hz)),
        bm.verts.new((cx - hx, cy + hy, cz + hz)),
    ]
    bm.faces.new((v[0], v[3], v[2], v[1]))
    bm.faces.new((v[4], v[5], v[6], v[7]))
    bm.faces.new((v[0], v[1], v[5], v[4]))
    bm.faces.new((v[2], v[3], v[7], v[6]))
    bm.faces.new((v[0], v[4], v[7], v[3]))
    bm.faces.new((v[1], v[2], v[6], v[5]))


def finalize_bmesh(name, bm, mat, parent=None, bevel_w=0.0):
    bm.normal_update()
    mesh = bpy.data.meshes.new(name + "Mesh")
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    if parent:
        obj.parent = parent
    obj.data.materials.append(mat)
    if bevel_w > 0.0:
        bev = obj.modifiers.new("Bevel", "BEVEL")
        bev.width = bevel_w
        bev.segments = 2
        bev.limit_method = "ANGLE"
    return obj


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
    scene.view_settings.exposure = 0.25

    world = bpy.data.worlds.new("DataCenterWorld")
    scene.world = world
    world.use_nodes = True
    wn = world.node_tree.nodes
    wl = world.node_tree.links
    wn.clear()
    bg = wn.new("ShaderNodeBackground")
    bg.inputs["Color"].default_value = hex_rgba("#090F18")
    bg.inputs["Strength"].default_value = 0.22
    out = wn.new("ShaderNodeOutputWorld")
    wl.new(bg.outputs["Background"], out.inputs["Surface"])

    # Compositor: subtle fog glow on LEDs, cold-aisle strips, HBM cyan edges, tensor tiles
    scene.use_nodes = True
    ct = scene.node_tree
    cn = ct.nodes
    cl = ct.links
    cn.clear()
    rl = cn.new("CompositorNodeRLayers")
    glare = cn.new("CompositorNodeGlare")
    glare.glare_type = "FOG_GLOW"
    glare.quality = "HIGH"
    glare.threshold = 1.2
    glare.size = 7
    glare.mix = -0.60
    comp = cn.new("CompositorNodeComposite")
    cl.new(rl.outputs["Image"], glare.inputs["Image"])
    cl.new(glare.outputs["Image"], comp.inputs["Image"])
    return scene, has_oidn


# ---------------------------------------------------------------------------
# Material Library
# ---------------------------------------------------------------------------
def make_materials():
    mats = {}

    def pbr(name, col, metallic=0.0, rough=0.35, coat=0.0, em_col=None, em_str=0.0):
        m = bpy.data.materials.new(name)
        m.use_nodes = True
        b = m.node_tree.nodes["Principled BSDF"]
        b.inputs["Base Color"].default_value = hex_rgba(col)
        b.inputs["Metallic"].default_value = metallic
        b.inputs["Roughness"].default_value = rough
        b.inputs["Coat Weight"].default_value = coat
        if em_col and em_str > 0.0:
            m.cycles.emission_sampling = "NONE"
            b.inputs["Emission Color"].default_value = hex_rgba(em_col)
            b.inputs["Emission Strength"].default_value = em_str
        mats[name] = m
        return m

    # Architectural data center materials
    pbr("floor_slate", "#121720", metallic=0.30, rough=0.20, coat=0.45)
    pbr("rack_body", "#161B24", metallic=0.55, rough=0.38, coat=0.10)
    pbr("rack_face", "#0F131A", metallic=0.65, rough=0.30)
    pbr("rack_trim", "#2D3645", metallic=0.75, rough=0.25)
    pbr("ceiling_dark", "#0E1219", metallic=0.30, rough=0.50)

    # Emissive accents (emission_sampling=NONE so area lights handle noise-free lighting)
    pbr("led_cyan", "#80F0FF", em_col="#00E5FF", em_str=9.0)
    pbr("led_amber", "#FFD180", em_col="#FF9E2C", em_str=8.0)
    pbr("aisle_blue", "#6CE0FF", em_col="#00C8FF", em_str=5.5)
    pbr("ceiling_led", "#F2F8FF", em_col="#DCEEFF", em_str=6.5)

    # Server tray & heatsink hardware
    pbr("aluminum", "#CFD5DE", metallic=0.92, rough=0.22, coat=0.15)
    pbr("aluminum_dark", "#6E7887", metallic=0.88, rough=0.28)
    pbr("heatsink_fin", "#B9C3D0", metallic=0.94, rough=0.18)
    pbr("copper", "#CF7F40", metallic=0.96, rough=0.16, coat=0.15)
    pbr("gold", "#E4AF48", metallic=0.98, rough=0.14, coat=0.20)
    pbr("ihs_nickel", "#D5DCE4", metallic=0.94, rough=0.19, coat=0.25)

    # GPU SXM PCB & Package
    pbr("pcb_green", "#133C2C", metallic=0.10, rough=0.26, coat=0.45)
    pbr("pkg_substrate", "#18202B", metallic=0.28, rough=0.24, coat=0.30)
    pbr("hbm_silicon", "#1E232D", metallic=0.88, rough=0.10, coat=0.50)
    pbr("hbm_cyan_edge", "#70F0FF", em_col="#00E5FF", em_str=7.5)

    # Central Mirrored Iridescent Silicon Die (#1C1E22 with grazing blue-violet-gold thin-film sheen)
    m = bpy.data.materials.new("gpu_die_mirror")
    m.use_nodes = True
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    lw = nt.nodes.new("ShaderNodeLayerWeight")
    lw.inputs["Blend"].default_value = 0.35
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = 0.0
    ramp.color_ramp.elements[0].color = hex_rgba("#1E2430")
    e1 = ramp.color_ramp.elements.new(0.45)
    e1.color = hex_rgba("#2E405A")
    e2 = ramp.color_ramp.elements.new(0.78)
    e2.color = hex_rgba("#4674A6")
    ramp.color_ramp.elements[3].position = 1.0
    ramp.color_ramp.elements[3].color = hex_rgba("#7CE0FF")
    nt.links.new(lw.outputs["Fresnel"], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], b.inputs["Base Color"])
    b.inputs["Metallic"].default_value = 0.92
    b.inputs["Roughness"].default_value = 0.09
    b.inputs["Coat Weight"].default_value = 0.85
    b.inputs["Coat Roughness"].default_value = 0.04
    mats["gpu_die_mirror"] = m

    # Tensor Compute Tile Copper/Gold (dynamic emission animated during frames 19-24)
    m_cu = bpy.data.materials.new("die_tile_copper")
    m_cu.use_nodes = True
    m_cu.cycles.emission_sampling = "NONE"
    b = m_cu.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = hex_rgba("#D68440")
    b.inputs["Metallic"].default_value = 0.95
    b.inputs["Roughness"].default_value = 0.16
    b.inputs["Emission Color"].default_value = hex_rgba("#FFAF45")
    b.inputs["Emission Strength"].default_value = 0.35
    mats["die_tile_copper"] = m_cu

    m_au = bpy.data.materials.new("die_tile_gold")
    m_au.use_nodes = True
    m_au.cycles.emission_sampling = "NONE"
    b = m_au.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = hex_rgba("#EAB952")
    b.inputs["Metallic"].default_value = 0.96
    b.inputs["Roughness"].default_value = 0.14
    b.inputs["Emission Color"].default_value = hex_rgba("#FFD56B")
    b.inputs["Emission Strength"].default_value = 0.55
    mats["die_tile_gold"] = m_au

    m_bus = bpy.data.materials.new("die_bus_cyan")
    m_bus.use_nodes = True
    m_bus.cycles.emission_sampling = "NONE"
    b = m_bus.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = hex_rgba("#7CEEFF")
    b.inputs["Emission Color"].default_value = hex_rgba("#00E5FF")
    b.inputs["Emission Strength"].default_value = 3.5
    mats["die_bus_cyan"] = m_bus

    return mats


# ---------------------------------------------------------------------------
# Act 1 Builder: Architectural Data Center Cold/Warm Aisle
# ---------------------------------------------------------------------------
def build_datacenter_aisle(mats):
    root = bpy.data.objects.new("DataCenterRoot", None)
    bpy.context.collection.objects.link(root)

    # Reflective tiled aisle floor (batched dark slate slabs with crisp micro-gaps)
    bm_floor = bmesh.new()
    for ix in range(-4, 5):
        for iy in range(-6, 28):
            add_box(bm_floor, ix * 0.72, iy * 0.72, -0.025, 0.70, 0.70, 0.05)
    finalize_bmesh("AisleFloorTiles", bm_floor, mats["floor_slate"], root)

    # Blue-cyan cold-aisle floor light strips running down both sides of aisle
    bm_strips = bmesh.new()
    for sx in (-1.22, 1.22):
        for iy in range(-3, 22):
            add_box(bm_strips, sx, iy * 0.95, 0.004, 0.055, 0.78, 0.008)
    # Transverse floor light bars near hero rack
    add_box(bm_strips, 0.0, HERO_RACK_Y, 0.003, 2.35, 0.025, 0.006)
    finalize_bmesh("ColdAisleStrips", bm_strips, mats["aisle_blue"], root)

    # Ceiling slab + overhead cable trays + cool-white linear LED fixtures
    bm_ceil = bmesh.new()
    add_box(bm_ceil, 0.0, 8.0, 3.55, 8.0, 28.0, 0.12)
    for cx in (-0.85, 0.85):
        add_box(bm_ceil, cx, 8.0, 3.18, 0.36, 26.0, 0.05)
    for iy in range(-2, 18):
        add_box(bm_ceil, 0.0, iy * 1.1, 3.20, 2.2, 0.06, 0.04)
    finalize_bmesh("AisleCeiling", bm_ceil, mats["ceiling_dark"], root)

    bm_cled = bmesh.new()
    for iy in range(-1, 12):
        add_box(bm_cled, 0.0, iy * 1.85, 3.45, 0.16, 1.35, 0.025)
    finalize_bmesh("CeilingLinearLEDs", bm_cled, mats["ceiling_led"], root)

    # End backwall with dramatic cyan architectural light portal at aisle vanishing point
    bm_back = bmesh.new()
    add_box(bm_back, 0.0, 18.2, 1.8, 7.6, 0.2, 3.6)
    finalize_bmesh("AisleBackWall", bm_back, mats["rack_body"], root)

    bm_portal = bmesh.new()
    add_box(bm_portal, -1.25, 18.08, 1.65, 0.05, 0.04, 3.1)
    add_box(bm_portal,  1.25, 18.08, 1.65, 0.05, 0.04, 3.1)
    add_box(bm_portal,  0.0,  18.08, 3.18, 2.55, 0.04, 0.05)
    finalize_bmesh("AisleEndPortal", bm_portal, mats["aisle_blue"], root)

    # Server Racks lining both sides of aisle (7 per side)
    bm_rack = bmesh.new()
    bm_trim = bmesh.new()
    bm_cyan = bmesh.new()
    bm_amber = bmesh.new()

    rack_ys = [0.2, 2.3, HERO_RACK_Y, 6.5, 8.6, 10.7, 12.8, 14.9]
    for side in (-1.0, 1.0):
        rx_center = side * 2.15
        front_x = side * 1.56
        for r_idx, ry in enumerate(rack_ys):
            is_hero_rack = (side > 0 and abs(ry - HERO_RACK_Y) < 0.1)
            # Outer chassis pillars & top/bottom headers
            add_box(bm_rack, rx_center, ry, 0.08, 1.18, 1.98, 0.16)   # plinth
            add_box(bm_rack, rx_center, ry, 2.66, 1.18, 1.98, 0.14)   # crown
            add_box(bm_rack, rx_center, ry - 0.94, 1.37, 1.18, 0.10, 2.48)  # left pillar
            add_box(bm_rack, rx_center, ry + 0.94, 1.37, 1.18, 0.10, 2.48)  # right pillar
            add_box(bm_rack, rx_center + side * 0.54, ry, 1.37, 0.10, 1.98, 2.48)  # rear wall

            # Vertical brushed trim strips framing rack front
            add_box(bm_trim, front_x, ry - 0.92, 1.37, 0.04, 0.045, 2.46)
            add_box(bm_trim, front_x, ry + 0.92, 1.37, 0.04, 0.045, 2.46)

            # Vertical cyan rack edge accent bar on crown
            add_box(bm_cyan, front_x - side * 0.01, ry, 2.65, 0.025, 1.55, 0.022)

            # Populate 10 server blade bays inside rack (leave bay 5 open on hero rack for sliding 8-GPU tray!)
            for bay in range(10):
                bz = 0.30 + bay * 0.23
                if is_hero_rack and bay in (4, 5):
                    continue  # Open 4U bay for our sliding hero 8-GPU tray!
                # Recessed matte dark server blade faceplate
                add_box(bm_rack, rx_center - side * 0.04, ry, bz, 1.06, 1.74, 0.19)
                # Brushed bezel handle rails
                add_box(bm_trim, front_x - side * 0.01, ry - 0.80, bz, 0.03, 0.035, 0.16)
                add_box(bm_trim, front_x - side * 0.01, ry + 0.80, bz, 0.03, 0.035, 0.16)
                # Horizontal vented grille bar
                add_box(bm_trim, front_x - side * 0.005, ry, bz, 0.02, 1.38, 0.014)

                # Status LED clusters (crisp cyan + occasional warm amber telemetry LEDs)
                led_x = front_x - side * 0.02
                for k in range(6):
                    ly = ry - 0.62 + k * 0.22
                    if (r_idx + bay + k) % 5 == 0:
                        add_box(bm_amber, led_x, ly, bz + 0.055, 0.016, 0.042, 0.014)
                    else:
                        add_box(bm_cyan, led_x, ly, bz + 0.055, 0.016, 0.052, 0.014)

    finalize_bmesh("ServerRacksBody", bm_rack, mats["rack_body"], root)
    finalize_bmesh("ServerRacksTrim", bm_trim, mats["rack_trim"], root)
    finalize_bmesh("ServerRacksCyanLEDs", bm_cyan, mats["led_cyan"], root)
    finalize_bmesh("ServerRacksAmberLEDs", bm_amber, mats["led_amber"], root)
    return root


# ---------------------------------------------------------------------------
# Acts 2, 3, 4 Builder: Sliding 8-GPU Server Tray -> SXM Package -> Die Tiles
# ---------------------------------------------------------------------------
def build_server_tray_and_hero_gpu(mats):
    tray_root = bpy.data.objects.new("ServerTrayRoot", None)
    bpy.context.collection.objects.link(tray_root)
    tray_root.location = (TRAY_X_IN, HERO_RACK_Y, HERO_TRAY_Z)

    # 1. Brushed Aluminum 4U Chassis Tray (1.02m X x 0.96m Y x 0.17m Z)
    bm_ch = bmesh.new()
    add_box(bm_ch, 0.0, 0.0, 0.0, 1.02, 0.96, 0.022)       # bottom deck
    add_box(bm_ch, 0.0, -0.47, 0.078, 1.02, 0.024, 0.16)   # left sidewall
    add_box(bm_ch, 0.0,  0.47, 0.078, 1.02, 0.024, 0.16)   # right sidewall
    add_box(bm_ch, 0.50, 0.0, 0.078, 0.024, 0.96, 0.16)    # rear wall
    add_box(bm_ch, -0.50, 0.0, 0.045, 0.024, 0.96, 0.095)  # low front lip so GPUs are open to view!
    # Telescoping slide rails extending back into rack
    add_box(bm_ch, 0.35, -0.495, 0.06, 1.45, 0.022, 0.045)
    add_box(bm_ch, 0.35,  0.495, 0.06, 1.45, 0.022, 0.045)
    # Front aluminum pull handles
    add_box(bm_ch, -0.54, -0.39, 0.06, 0.065, 0.022, 0.07)
    add_box(bm_ch, -0.54,  0.39, 0.06, 0.065, 0.022, 0.07)
    finalize_bmesh("ServerTrayChassis", bm_ch, mats["aluminum"], tray_root, bevel_w=0.004)

    # Rear cooling fan modules (5 dark fan shrouds across rear of tray)
    bm_fans = bmesh.new()
    for k in range(5):
        fy = -0.34 + k * 0.17
        add_box(bm_fans, 0.42, fy, 0.082, 0.085, 0.145, 0.135)
    finalize_bmesh("TrayCoolingFans", bm_fans, mats["aluminum_dark"], tray_root, bevel_w=0.003)

    # Deep-green HGX 8-GPU baseboard PCB inside tray
    bm_mb = bmesh.new()
    add_box(bm_mb, -0.04, 0.0, 0.020, 0.82, 0.88, 0.016)
    finalize_bmesh("ServerBaseboardPCB", bm_mb, mats["pcb_green"], tray_root)

    # Front bezel status LED strip on server tray
    bm_tled = bmesh.new()
    add_box(bm_tled, -0.514, -0.25, 0.072, 0.008, 0.14, 0.012)
    add_box(bm_tled, -0.514,  0.25, 0.072, 0.008, 0.14, 0.012)
    finalize_bmesh("TrayStatusLEDs", bm_tled, mats["led_cyan"], tray_root)

    # 2. 8-GPU Array (2 rows in X x 4 columns in Y) + Gold NVLink Bridges!
    gpu_xs = [-0.20, 0.14]
    gpu_ys = [-0.31, -0.10, 0.11, 0.32]

    bm_hs_comp = bmesh.new()
    bm_cu_comp = bmesh.new()
    bm_nvlink = bmesh.new()
    bm_pcb_comp = bmesh.new()

    # Gold NVLink high-speed interconnect bridges spanning across all 8 GPUs
    for gx in gpu_xs:
        add_box(bm_nvlink, gx, 0.005, 0.048, 0.028, 0.78, 0.012)
    for gy in gpu_ys:
        add_box(bm_nvlink, -0.03, gy, 0.050, 0.36, 0.024, 0.012)
    # Central NVSwitch gold heatsink bridge strip
    add_box(bm_nvlink, -0.03, 0.005, 0.040, 0.065, 0.80, 0.014)

    for ix, gx in enumerate(gpu_xs):
        for iy, gy in enumerate(gpu_ys):
            is_hero = (ix == 0 and iy == 1)  # Hero GPU at (-0.20, -0.10)
            if is_hero:
                continue
            # Companion SXM green carrier + finned brushed-aluminum heatsink + copper heatpipes
            add_box(bm_pcb_comp, gx, gy, 0.035, 0.17, 0.17, 0.012)
            add_box(bm_cu_comp, gx, gy, 0.048, 0.14, 0.14, 0.014)
            # Copper heatpipes wrapping out of heatsink
            add_box(bm_cu_comp, gx - 0.068, gy, 0.078, 0.012, 0.155, 0.012)
            add_box(bm_cu_comp, gx + 0.068, gy, 0.078, 0.012, 0.155, 0.012)
            # 12 fine brushed-aluminum cooling fins per companion GPU
            for f in range(12):
                fx = gx - 0.066 + f * 0.012
                add_box(bm_hs_comp, fx, gy, 0.090, 0.0045, 0.152, 0.074)

    finalize_bmesh("CompanionGPUPCBs", bm_pcb_comp, mats["pcb_green"], tray_root)
    finalize_bmesh("CompanionGPUCopper", bm_cu_comp, mats["copper"], tray_root)
    finalize_bmesh("CompanionGPUHeatsinks", bm_hs_comp, mats["heatsink_fin"], tray_root)
    finalize_bmesh("GoldNVLinkBridges", bm_nvlink, mats["gold"], tray_root, bevel_w=0.002)

    # 3. HERO GPU MODULE (at HERO_GPU_LOCAL inside tray_root)
    gpu_root = bpy.data.objects.new("HeroGPURoot", None)
    bpy.context.collection.objects.link(gpu_root)
    gpu_root.parent = tray_root
    gpu_root.location = HERO_GPU_LOCAL

    # Hero removable finned heatsink (lifts off during frames 11-13!)
    hs_root = bpy.data.objects.new("HeroHeatsinkRoot", None)
    bpy.context.collection.objects.link(hs_root)
    hs_root.parent = gpu_root
    bm_hhs = bmesh.new()
    for f in range(12):
        fx = -0.066 + f * 0.012
        add_box(bm_hhs, fx, 0.0, 0.056, 0.0045, 0.152, 0.068)
    finalize_bmesh("HeroGPUHeatsinkFins", bm_hhs, mats["heatsink_fin"], hs_root)
    bm_hcu = bmesh.new()
    add_box(bm_hcu, 0.0, 0.0, 0.022, 0.145, 0.145, 0.008)
    add_box(bm_hcu, -0.068, 0.0, 0.052, 0.012, 0.155, 0.012)
    add_box(bm_hcu,  0.068, 0.0, 0.052, 0.012, 0.155, 0.012)
    finalize_bmesh("HeroGPUHeatsinkBase", bm_hcu, mats["copper"], hs_root)

    # Hero SXM Deep-Green Carrier PCB (0.185 x 0.185 m)
    bm_spcb = bmesh.new()
    add_box(bm_spcb, 0.0, 0.0, -0.014, 0.186, 0.186, 0.010)
    finalize_bmesh("HeroSXM_PCB", bm_spcb, mats["pcb_green"], gpu_root, bevel_w=0.0015)

    # Gold ENIG SMD capacitors, corner mounting rings & copper routing traces around SXM PCB
    bm_smd = bmesh.new()
    for side in (-1.0, 1.0):
        for k in range(10):
            pos = -0.072 + k * 0.016
            add_box(bm_smd, side * 0.082, pos, -0.007, 0.006, 0.009, 0.004)
            add_box(bm_smd, pos, side * 0.082, -0.007, 0.009, 0.006, 0.004)
        # Corner mounting bosses
        for sy in (-1.0, 1.0):
            add_box(bm_smd, side * 0.083, sy * 0.083, -0.006, 0.012, 0.012, 0.006)
    finalize_bmesh("HeroSXM_GoldSMDs", bm_smd, mats["gold"], gpu_root)

    # Dark Organic Interposer / BGA Package Substrate (0.150 x 0.150 m)
    bm_sub = bmesh.new()
    add_box(bm_sub, 0.0, 0.0, -0.005, 0.150, 0.150, 0.008)
    finalize_bmesh("HeroPackageSubstrate", bm_sub, mats["pkg_substrate"], gpu_root, bevel_w=0.0012)

    # 6 Stacked HBM3 Memory Dies (3 on -Y flank, 3 on +Y flank) with glowing cyan interposer/TSV edges!
    bm_hbm_si = bmesh.new()
    bm_hbm_cy = bmesh.new()
    for side_y in (-1.0, 1.0):
        hy_pos = side_y * 0.056
        for k in range(3):
            hx_pos = -0.036 + k * 0.036
            # 4 stacked thin silicon memory layers per HBM3 stack
            for layer in range(4):
                lz = 0.0012 + layer * 0.0022
                add_box(bm_hbm_si, hx_pos, hy_pos, lz, 0.028, 0.022, 0.0015)
                # Luminous cyan TSV/micro-bump edge collar between layers
                add_box(bm_hbm_cy, hx_pos, hy_pos, lz - 0.0009, 0.0292, 0.0232, 0.00055)
            # Base cyan interposer bus connecting each HBM3 stack into central GPU die
            add_box(bm_hbm_cy, hx_pos, side_y * 0.043, -0.0004, 0.016, 0.010, 0.0008)
    finalize_bmesh("HeroHBM3_Silicon", bm_hbm_si, mats["hbm_silicon"], gpu_root)
    finalize_bmesh("HeroHBM3_CyanEdges", bm_hbm_cy, mats["hbm_cyan_edge"], gpu_root)

    # Brushed-Nickel Integrated Heat Spreader (IHS) Lid (lifts smoothly off during frames 14-18!)
    ihs_root = bpy.data.objects.new("HeroIHSRoot", None)
    bpy.context.collection.objects.link(ihs_root)
    ihs_root.parent = gpu_root
    bm_ihs = bmesh.new()
    # Lower rim flange + raised beveled top plateau (classic SXM/CPU IHS silhouette like ref gpu_02.jpg)
    add_box(bm_ihs, 0.0, 0.0, 0.006, 0.142, 0.142, 0.004)
    add_box(bm_ihs, 0.0, 0.0, 0.013, 0.122, 0.122, 0.010)
    finalize_bmesh("HeroIHS_Lid", bm_ihs, mats["ihs_nickel"], ihs_root, bevel_w=0.0025)

    # 4. CENTRAL MIRRORED SILICON GPU DIE (0.088m X x 0.076m Y) + GLOWING COPPER/GOLD COMPUTE TILES!
    bm_die = bmesh.new()
    add_box(bm_die, 0.0, 0.0, 0.0032, 0.088, 0.076, 0.0064)
    finalize_bmesh("HeroGPUDieBase", bm_die, mats["gpu_die_mirror"], gpu_root, bevel_w=0.0008)

    # Build intricate 8-column GPC x 4-row SM/Tensor compute grid right on the top of the silicon die (z=0.0064)!
    # Matches Branch Education refs gpu_03.jpg & gpu_04.jpg with real 3D metallic micro-relief!
    bm_cu_tiles = bmesh.new()
    bm_au_tiles = bmesh.new()
    bm_cyan_bus = bmesh.new()

    die_top = 0.0065
    cols = 8
    rows = 4
    span_x = 0.074
    span_y = 0.062
    cell_x = span_x / cols
    cell_y = span_y / rows

    # Outer die I/O ring traces (copper/gold peripheral pads framing the compute array)
    for k in range(18):
        px = -0.039 + k * (0.078 / 17.0)
        add_box(bm_au_tiles, px, -0.0345, die_top + 0.0003, 0.0028, 0.0026, 0.0005)
        add_box(bm_au_tiles, px,  0.0345, die_top + 0.0003, 0.0028, 0.0026, 0.0005)
    for k in range(14):
        py = -0.031 + k * (0.062 / 13.0)
        add_box(bm_au_tiles, -0.041, py, die_top + 0.0003, 0.0026, 0.0028, 0.0005)
        add_box(bm_au_tiles,  0.041, py, die_top + 0.0003, 0.0026, 0.0028, 0.0005)

    # Central horizontal L2 cache / crossbar cyan highway
    add_box(bm_cyan_bus, 0.0, 0.0, die_top + 0.00025, 0.076, 0.0014, 0.00045)
    for c in range(cols + 1):
        bx = -span_x * 0.5 + c * cell_x
        add_box(bm_cyan_bus, bx, 0.0, die_top + 0.00022, 0.00075, span_y, 0.0004)

    for c in range(cols):
        cx = -span_x * 0.5 + (c + 0.5) * cell_x
        for r in range(rows):
            # Leave clean central L2 crossbar gap between rows 1 and 2
            cy_raw = -span_y * 0.5 + (r + 0.5) * cell_y
            cy = cy_raw + (-0.0012 if r < 2 else 0.0012)
            # Base copper SM pad
            add_box(bm_cu_tiles, cx, cy, die_top + 0.00045, cell_x * 0.80, cell_y * 0.72, 0.00085)
            # 2x2 raised burnished-gold Tensor Core sub-blocks inside every SM tile!
            for sx in (-1.0, 1.0):
                for sy in (-1.0, 1.0):
                    tx = cx + sx * cell_x * 0.19
                    ty = cy + sy * cell_y * 0.17
                    add_box(bm_au_tiles, tx, ty, die_top + 0.00105, cell_x * 0.31, cell_y * 0.27, 0.00065)
            # Tiny cyan active data bus bar along each SM tile edge
            if (c + r) % 2 == 0:
                add_box(bm_cyan_bus, cx, cy - cell_y * 0.39, die_top + 0.00055, cell_x * 0.64, 0.00065, 0.00055)

    finalize_bmesh("DieSMTilesCopper", bm_cu_tiles, mats["die_tile_copper"], gpu_root)
    finalize_bmesh("DieTensorTilesGold", bm_au_tiles, mats["die_tile_gold"], gpu_root)
    finalize_bmesh("DieInterconnectCyan", bm_cyan_bus, mats["die_bus_cyan"], gpu_root)

    return tray_root, gpu_root, hs_root, ihs_root


# ---------------------------------------------------------------------------
# Studio + Architectural Lighting & Camera
# ---------------------------------------------------------------------------
def build_lights_and_camera(tray_root, gpu_root):
    # 1. Aisle overhead architectural key lights along the corridor
    for iy, y_pos in enumerate((0.5, 4.4, 8.8, 13.5)):
        ld = bpy.data.lights.new(f"AisleKey_{iy}", type="AREA")
        ld.energy = 260.0 if iy != 1 else 360.0
        ld.color = (0.86, 0.94, 1.0)
        ld.shape = "RECTANGLE"
        ld.size = 1.1
        ld.size_y = 2.6
        lo = bpy.data.objects.new(f"AisleKey_{iy}", ld)
        bpy.context.collection.objects.link(lo)
        lo.location = (0.0, y_pos, 3.25)

    # 2. Strong iconic cool cyan rim light (#80D8FF) washing down the aisle from far end
    rim_d = bpy.data.lights.new("AisleCyanRim", type="AREA")
    rim_d.energy = 1100.0
    rim_d.color = (0.38, 0.84, 1.0)
    rim_d.shape = "RECTANGLE"
    rim_d.size = 3.0
    rim_d.size_y = 3.2
    rim = bpy.data.objects.new("AisleCyanRim", rim_d)
    bpy.context.collection.objects.link(rim)
    rim.location = (0.0, 17.5, 1.8)
    rim.rotation_euler = (math.radians(90), 0, 0)

    # 3. Dedicated macro studio key + cyan rim attached to Hero GPU (scaled cleanly for close-ups!)
    mkey_d = bpy.data.lights.new("MacroGPUKey", type="AREA")
    mkey_d.energy = 12.0
    mkey_d.color = (1.0, 0.97, 0.92)
    mkey_d.shape = "RECTANGLE"
    mkey_d.size = 0.55
    mkey_d.size_y = 0.55
    mkey = bpy.data.objects.new("MacroGPUKey", mkey_d)
    bpy.context.collection.objects.link(mkey)
    mkey.parent = gpu_root
    mkey.location = (-0.32, -0.25, 0.58)
    mkey.rotation_euler = (math.radians(24), math.radians(-28), 0)

    mrim_d = bpy.data.lights.new("MacroCyanRim", type="AREA")
    mrim_d.energy = 26.0
    mrim_d.color = (0.42, 0.86, 1.0)
    mrim_d.shape = "RECTANGLE"
    mrim_d.size = 0.65
    mrim_d.size_y = 0.30
    mrim = bpy.data.objects.new("MacroCyanRim", mrim_d)
    bpy.context.collection.objects.link(mrim)
    mrim.parent = gpu_root
    mrim.location = (0.42, 0.25, 0.32)
    mrim.rotation_euler = (math.radians(-42), math.radians(52), 0)

    # Subtle warm gold specular glint light over die tiles (turns up in Act 4)
    mgold_d = bpy.data.lights.new("MacroGoldSpec", type="AREA")
    mgold_d.energy = 4.0
    mgold_d.color = (1.0, 0.85, 0.62)
    mgold_d.shape = "DISK"
    mgold_d.size = 0.25
    mgold = bpy.data.objects.new("MacroGoldSpec", mgold_d)
    bpy.context.collection.objects.link(mgold)
    mgold.parent = gpu_root
    mgold.location = (0.12, -0.20, 0.28)
    mgold.rotation_euler = (math.radians(32), math.radians(22), 0)

    target = bpy.data.objects.new("CamTarget", None)
    bpy.context.collection.objects.link(target)
    target.location = (0.0, 8.0, 1.35)

    cam_d = bpy.data.cameras.new("HeroCam")
    cam_d.lens = 35.0
    cam_d.clip_start = 0.003
    cam_d.clip_end = 120.0
    cam_d.dof.use_dof = True
    cam_d.dof.focus_object = target
    cam_d.dof.aperture_fstop = 4.5

    cam = bpy.data.objects.new("HeroCam", cam_d)
    bpy.context.collection.objects.link(cam)
    track = cam.constraints.new("TRACK_TO")
    track.target = target
    track.track_axis = "TRACK_NEGATIVE_Z"
    track.up_axis = "UP_Y"
    bpy.context.scene.camera = cam
    return cam, target, mkey, mrim, mgold


# ---------------------------------------------------------------------------
# Continuous 24-Frame Camera & Mechanical Choreography
# ---------------------------------------------------------------------------
def apply_frame_state(frame_idx, tray_root, gpu_root, hs_root, ihs_root, cam, target, mats, mkey, mrim, mgold):
    """
    Frames 01-06: Data center cold/warm aisle dolly toward Hero Rack
    Frames 07-12: Camera glides to rack as brushed-aluminum 8-GPU tray slides out & heatsink lifts
    Frames 13-18: Macro close-up of single SXM GPU package + 6 HBM3 stacks as IHS lid lifts off
    Frames 19-24: Dive onto dark iridescent silicon die revealing glowing copper/gold compute tiles
    """
    # 1. Tray slide-out (frames 7 -> 11)
    tray_u = smootherstep((frame_idx - 6.5) / 4.5)
    tray_x = lerp(TRAY_X_IN, TRAY_X_OUT, tray_u)
    tray_root.location = (tray_x, HERO_RACK_Y, HERO_TRAY_Z)

    # World coordinate of Hero GPU center for exact camera anchoring!
    gpu_world = Vector((tray_x, HERO_RACK_Y, HERO_TRAY_Z)) + HERO_GPU_LOCAL

    # 2. Hero GPU finned heatsink lift-off (frames 10 -> 13)
    hs_u = smootherstep((frame_idx - 9.8) / 3.0)
    hs_root.location = (0.0, 0.0, lerp(0.0, 0.65, hs_u))
    hs_root.hide_render = (frame_idx >= 13)

    # 3. Hero GPU IHS heat spreader lift-off (frames 14 -> 18)
    ihs_u = smootherstep((frame_idx - 13.5) / 4.2)
    ihs_root.location = (0.0, 0.0, lerp(0.0, 0.24, ihs_u))
    ihs_root.rotation_euler = (math.radians(lerp(0.0, -8.0, ihs_u)), math.radians(lerp(0.0, 6.0, ihs_u)), 0.0)
    ihs_root.hide_render = (frame_idx >= 19)

    # 4. Compute tile glow intensifies smoothly during Act 4 (frames 18 -> 24)
    pulse_u = smootherstep((frame_idx - 17.5) / 6.5)
    pulse_wave = 0.85 + 0.15 * math.sin(frame_idx * 1.1)
    mats["die_tile_copper"].node_tree.nodes["Principled BSDF"].inputs["Emission Strength"].default_value = lerp(0.18, 0.95, pulse_u) * pulse_wave
    mats["die_tile_gold"].node_tree.nodes["Principled BSDF"].inputs["Emission Strength"].default_value = lerp(0.30, 1.85, pulse_u) * pulse_wave
    mats["die_bus_cyan"].node_tree.nodes["Principled BSDF"].inputs["Emission Strength"].default_value = lerp(2.2, 7.5, pulse_u) * pulse_wave

    # Tune macro studio light intensity smoothly as we enter macro scale
    macro_u = smootherstep((frame_idx - 9.0) / 5.0)
    mkey.data.energy = lerp(2.0, 14.0, macro_u)
    mrim.data.energy = lerp(4.0, 28.0, macro_u)
    mgold.data.energy = lerp(1.0, 9.5, pulse_u)

    # 5. Piecewise Continuous Camera Trajectory (0-gap seamless continuity at boundaries!)
    if frame_idx <= 6:
        # Act 1: Data center aisle dolly (frames 1..6)
        u = smootherstep((frame_idx - 1.0) / 5.0)
        cam_pos = lerp_vec((-0.25, -2.10, 1.55), (-0.42, 2.35, 1.62), u)
        tgt_pos = lerp_vec((0.10, 9.50, 1.35), (1.40, HERO_RACK_Y + 0.15, HERO_TRAY_Z + 0.08), u)
        lens = lerp(30.0, 36.0, u)
        fstop = 5.6
    elif frame_idx <= 12:
        # Act 2: Glide into Rack R1 & orbit over sliding 8-GPU server tray (frames 6..12)
        u = smootherstep((frame_idx - 6.0) / 6.0)
        p_start = Vector((-0.42, 2.35, 1.62))
        p_end = gpu_world + Vector((-0.46, -0.34, 0.44))
        t_start = Vector((1.40, HERO_RACK_Y + 0.15, HERO_TRAY_Z + 0.08))
        t_end = gpu_world + Vector((0.03, 0.02, 0.03))
        cam_pos = lerp_vec(p_start, p_end, u)
        tgt_pos = lerp_vec(t_start, t_end, u)
        lens = lerp(36.0, 48.0, u)
        fstop = lerp(5.6, 4.5, u)
    elif frame_idx <= 18:
        # Act 3: Macro close-up of single SXM GPU + 6 HBM3 stacks as IHS lifts off (frames 12..18)
        u = smootherstep((frame_idx - 12.0) / 6.0)
        p_start = gpu_world + Vector((-0.46, -0.34, 0.44))
        p_end = gpu_world + Vector((-0.155, -0.115, 0.175))
        t_start = gpu_world + Vector((0.03, 0.02, 0.03))
        t_end = gpu_world + Vector((0.0, 0.0, 0.008))
        cam_pos = lerp_vec(p_start, p_end, u)
        tgt_pos = lerp_vec(t_start, t_end, u)
        lens = lerp(48.0, 56.0, u)
        fstop = lerp(4.5, 5.2, u)
    else:
        # Act 4: Dive onto dark iridescent silicon die -> glowing copper/gold tensor tiles (frames 18..24)
        u = smootherstep((frame_idx - 18.0) / 6.0)
        p_start = gpu_world + Vector((-0.155, -0.115, 0.175))
        p_end = gpu_world + Vector((-0.036, -0.052, 0.056))
        t_start = gpu_world + Vector((0.0, 0.0, 0.008))
        t_end = gpu_world + Vector((0.004, 0.004, 0.007))
        cam_pos = lerp_vec(p_start, p_end, u)
        tgt_pos = lerp_vec(t_start, t_end, u)
        lens = lerp(56.0, 62.0, u)
        fstop = lerp(5.2, 6.4, u)

    cam.location = cam_pos
    target.location = tgt_pos
    cam.data.lens = lens
    cam.data.dof.aperture_fstop = fstop


# ---------------------------------------------------------------------------
# Main
# ---------------------------------------------------------------------------
def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    frames = parse_frame_args()

    scene, has_oidn = reset_scene()
    mats = make_materials()
    build_datacenter_aisle(mats)
    tray_root, gpu_root, hs_root, ihs_root = build_server_tray_and_hero_gpu(mats)
    cam, target, mkey, mrim, mgold = build_lights_and_camera(tray_root, gpu_root)

    with tempfile.TemporaryDirectory(prefix="hero18_") as tmpdir:
        for f in frames:
            apply_frame_state(f, tray_root, gpu_root, hs_root, ihs_root, cam, target, mats, mkey, mrim, mgold)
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
                    print(f"[hero/18] frame_{f:03d}.webp OK ({size_kb:.1f} KB) | {out_msg}")
                    break
                print(f"[hero/18] frame_{f:03d} retry {attempt+1}: {out_msg} {err_msg}")
                scene.view_settings.exposure += 0.35
                scene.cycles.samples = min(64, scene.cycles.samples + 12)
            if os.path.exists(png_path):
                os.remove(png_path)
            if not ok:
                raise RuntimeError(f"Failed quality check for hero/18 frame {f}")


if __name__ == "__main__":
    main()
