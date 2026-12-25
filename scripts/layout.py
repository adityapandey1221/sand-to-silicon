"""python scripts/layout.py tt_um_tt_tinyQV.oas tt_um_tt_tinyQV.v (gdstk, Pillow)"""
import sys, json, hashlib, pathlib, gdstk
from PIL import Image, ImageDraw
layout, netlist = map(pathlib.Path,sys.argv[1:])
for file,digest in [(layout,'eb32d2405ecee7bc0059d9c2086608b2a828ed8b0ba6fa89870dedf8d7265268'),(netlist,'13cbe6c3e5e9931a88c7ccc3a19bfd44df28ee5e137296e131060e6761f1d2b8')]:
    assert hashlib.sha256(file.read_bytes()).hexdigest()==digest
chip,=gdstk.read_oas(str(layout)).top_level()
assert chip.bounding_box()==((0.,0.),(854.4,313.74))
ref,=[r for r in chip.references if r.cell_name=='sg13g2_nand2_1' and abs(r.origin[0]-88.8)<.0001 and abs(r.origin[1]-253.26)<.0001]
assert not ref.x_reflection and ref.rotation==0
# Preserve polygon boundaries in micrometres around the selected instance.
x,y=89.76,255.15
window=gdstk.rectangle((x-4,y-3),(x+4,y+3))
layers=[1,5,6,8,19,10,29,30,49,50,66,67,125,126]
palette=['518f82','c05943','cdd7df','b48060','ffd178','7e9fbe','ffbd51','d89e67','ffdf91','5b86a7','e9bb8e','b88358','f7cd90','ce9a70']
out=pathlib.Path('src/scroll')
image=Image.new('RGB',(2563,941),'#152333')
draw=ImageDraw.Draw(image)
crop=[]
for layer,color in zip(layers,palette):
    polys=chip.get_polygons(layer=layer,datatype=0)
    nearby=[]
    for p in polys:
        (a,b),(c,d)=p.bounding_box()
        if a<x+4 and c>x-4 and b<y+3 and d>y-3: nearby.append(p)
        if (d-b)>.23 or (c-a)>.23: draw.polygon([(round(u*3),940-round(v*3)) for u,v in p.points],fill='#'+color)
    clipped=gdstk.boolean(nearby,window,'and') if nearby else []
    crop.append([layer,[[[round(a-x,3),round(b-y,3)] for a,b in p.points] for p in clipped]])
    print(layer,len(polys),len(clipped))
image.save(out/'borg.webp',quality=89)
(out/'borg.json').write_text(json.dumps(dict(net=netlist.read_text().splitlines()[14535:14538],layers=crop),separators=(',',':'))+'\n')
