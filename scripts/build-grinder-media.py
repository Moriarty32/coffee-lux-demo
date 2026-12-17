"""Downsample native grinder photographs; never upscale or alter product geometry."""
import json
import subprocess
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
DEST=ROOT/'public/images/grinder'
DEST.mkdir(exist_ok=True,parents=True)
media={}
for key in ['hero','hero-wide','hero-mobile','grounds','detail','station-wide']:
    master=ROOT/'assets/grinder-2026-12-17'/f'{"hero" if key=="hero-mobile" else key}.png'
    command=['convert',str(master)]
    if key=='hero-mobile':command+=['-crop','940x844+750+0','+repage']
    width,height=map(int,subprocess.check_output(command+['-format','%w %h','info:'],text=True).split())
    variants=[]
    for w in sorted(set([v for v in [480,800,1200,1600,1920]if v<width]+[width])):
        target=DEST/f'{key}-{w}.webp'
        subprocess.run(command+['-resize',f'{w}x','-quality','90',str(target)],check=True)
        iw,ih=map(int,subprocess.check_output(['identify','-format','%w %h',str(target)],text=True).split())
        variants.append({'file':target.name,'width':iw,'height':ih,'bytes':target.stat().st_size})
    media[key]={'master':str(master.relative_to(ROOT)),'width':width,'height':height,'variants':variants}
equipment=json.loads((ROOT/'data/equipment-media.json').read_text())
for key,existing in [('station','hero'),('station-mobile','hero-mobile'),('water','water')]:
    media[key]={**equipment[existing],'directory':'equipment'}
(ROOT/'data/grinder-media.json').write_text(json.dumps(media,indent=2)+'\n')
print({k:(v['width'],v['height'])for k,v in media.items()})
