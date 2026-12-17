"""Generate downsampled WebP variants from the native filter-page masters."""
import json
import subprocess
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
DEST=ROOT/'public/images/filters'
DEST.mkdir(exist_ok=True,parents=True)
media={}
for key in ['hero','hero-wide','hero-mobile','hose','cafe']:
    master=ROOT/'assets/filters-2026-12-17'/f'{"hero" if key=="hero-mobile" else key}.png'
    command=['convert',str(master)]
    if key=='hero-mobile':command+=['-crop','1122x809+820+0','+repage']
    width,height=map(int,subprocess.check_output(command+['-format','%w %h','info:'],text=True).split())
    variants=[]
    for w in sorted(set([v for v in [480,800,1200,1600,1920]if v<width]+[width])):
        target=DEST/f'{key}-{w}.webp'
        subprocess.run(command+['-resize',f'{w}x','-quality','90',str(target)],check=True)
        iw,ih=map(int,subprocess.check_output(['identify','-format','%w %h',str(target)],text=True).split())
        variants.append({'file':target.name,'width':iw,'height':ih,'bytes':target.stat().st_size})
    media[key]={'master':str(master.relative_to(ROOT)),'width':width,'height':height,'variants':variants}
drop=json.loads((ROOT/'data/equipment-media.json').read_text())['water']
media['drop']={**drop,'directory':'equipment'}
(ROOT/'data/filter-media.json').write_text(json.dumps(media,indent=2)+'\n')
print({k:(v['width'],v['height'])for k,v in media.items()})
