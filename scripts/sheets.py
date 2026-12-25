from PIL import Image
from pathlib import Path
import sys,math
for folder in sys.argv[1:]:
    root=Path(folder)
    files=[p for p in sorted(root.glob('*.jpg')) if not p.name.endswith('-m.jpg') and p.stem!='sheet']
    if not files:continue
    grid=Image.new('RGB',(4*384,240*math.ceil(len(files)/4)))
    for i,p in enumerate(files):grid.paste(Image.open(p).resize((384,240)),(384*(i%4),240*(i//4)))
    grid.save(root/'sheet.jpg',quality=86)
