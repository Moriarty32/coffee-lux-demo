"""Build responsive WebP files from native ImageGen masters, without upscaling."""
import json
import subprocess
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
SOURCE=ROOT/'assets/panoramas-2026-12-17'
DEST=ROOT/'public/images/panoramas'
DEST.mkdir(exist_ok=True,parents=True)
media={}
for name in ['partners','machine','bundle','service']:
    for kind in ['', '-wide','-compact','-mobile']:
        key=name+kind
        master=SOURCE/(name+(kind if kind in ['-wide','-compact'] else '')+'.png')
        if name=='service' and kind in ['', '-mobile']:
            master=ROOT/'assets/service-2026-12-17/hero.png'
        command=['convert',str(master)]
        if kind=='-mobile':
            # Keep all equipment, countertop and contact shadows in the narrow shot.
            w,h=map(int,subprocess.check_output(['identify','-format','%w %h',str(master)],text=True).split())
            left=int(w*({'bundle':.40,'service':.45}.get(name,.44)))
            command+=['-crop',f'{w-left}x{h}+{left}+0','+repage']
        width,height=map(int,subprocess.check_output(command+['-format','%w %h','info:'],text=True).split())
        variants=[]
        for w in sorted(set([v for v in [480,800,1200,1600,1920] if v<width]+[width])):
            target=DEST/f'{key}-{w}.webp'
            subprocess.run(command+['-resize',f'{w}x','-quality','90',str(target)],check=True)
            iw,ih=map(int,subprocess.check_output(['identify','-format','%w %h',str(target)],text=True).split())
            variants.append({'file':target.name,'width':iw,'height':ih,'bytes':target.stat().st_size})
        media[key]={'master':str(master.relative_to(ROOT)),'width':width,'height':height,'variants':variants}
(ROOT/'data/panorama-media.json').write_text(json.dumps(media,indent=2)+'\n')
print({k:(v['width'],v['height'])for k,v in media.items()})
