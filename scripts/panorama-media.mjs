import {readFileSync} from 'node:fs';

const media=JSON.parse(readFileSync(new URL('../data/panorama-media.json',import.meta.url),'utf8'));

// Wide screens get a separately composed photograph. Mobile gets a product crop;
// no image is distorted to fill a different aspect ratio.
export function panoramaPicture(prefix,name,{className='',eager=true}={}){
 const base=prefix+'images/panoramas/';
 const set=asset=>asset.variants.map(v=>`${base+v.file} ${v.width}w`).join(', ');
 const source=(asset,query)=>`<source media="${query}" srcset="${set(asset)}" sizes="100vw" width="${asset.width}" height="${asset.height}">`;
 const asset=media[name];
 return `<picture class="${className} hero-panorama hero-panorama--${name}" aria-hidden="true">${source(media[name+'-mobile'],'(max-width: 1100px), (min-width: 1101px) and (max-aspect-ratio: 4/3)')}${source(media[name+'-wide'],'(min-width: 2200px)')}${source(media[name+'-compact'],`(max-width: ${name==='bundle'?2199:1799}px)`)}<img src="${base+asset.variants.at(-1).file}" srcset="${set(asset)}" sizes="100vw" width="${asset.width}" height="${asset.height}" alt="" decoding="async" ${eager?'fetchpriority="high"':'loading="lazy" fetchpriority="low"'}></picture>`;
}
