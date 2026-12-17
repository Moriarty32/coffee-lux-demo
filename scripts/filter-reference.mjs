import {readFileSync} from 'node:fs';
import {escape,svg} from './premium-shell.mjs';
import {contactPicture} from './contact-media.mjs';

const media=()=>JSON.parse(readFileSync(new URL('../data/filter-media.json',import.meta.url),'utf8'));
export function filterPhoto(name,{eager=false,alt='',sizes}={}){
 const m=media(),asset=m[name];
 const sources=key=>m[key].variants.map(v=>`../images/${m[key].directory||'filters'}/${v.file} ${v.width}w`).join(', ');
 const source=(key,query)=>`<source media="${query}" srcset="${sources(key)}" sizes="100vw" width="${m[key].width}" height="${m[key].height}">`;
 sizes||=name==='hero'?'100vw':name==='drop'?'(max-width: 600px) 90vw, (max-width: 1100px) 42vw, 435px':name==='hose'?'(max-width: 1100px) 90vw, 472px':'(max-width: 1100px) 90vw, 610px';
 return `<picture class="filter-photo filter-photo--${name}">${name==='hero'?source('hero-mobile','(max-width: 1100px)')+source('hero-wide','(min-width: 2200px)'):''}<img src="../images/${asset.directory||'filters'}/${asset.variants.at(-1).file}" srcset="${sources(name)}" sizes="${sizes}" width="${asset.width}" height="${asset.height}" alt="${escape(alt)}" decoding="async" ${eager?'fetchpriority="high"':'loading="lazy"'}></picture>`;
}
function changeSection(html,id,change){
 const pattern=new RegExp(`(<section[^>]*id="${id}">)([\\s\\S]*?)(</section>)`);
 if(!pattern.test(html))throw new Error(`Missing filter section ${id}`);
 return html.replace(pattern,(_,start,content,end)=>start+change(content)+end);
}
export function decorateFilter(html){
 const opening=/<section class="feature-hero text-hero soft\s*">/;
 if(!opening.test(html))throw new Error('Missing filter opening');
 html=html.replace(opening,'<section class="feature-hero filter-hero dark">'+filterPhoto('hero',{eager:true}));
 html=html.replace('Фильтры OEM для кофемашины</h1>','Фильтры OEM <br>для кофемашины</h1>').replace('OEM 150 и OEM 300. Подберём','OEM 150 и OEM 300. <br>Подберём');
 html=html.replace(/(<nav class="section-nav"[\s\S]*?<\/nav>)/,nav=>nav.replace(/<\/a>/g,svg('arrow',16)+'</a>'));
 html=changeSection(html,'variants',content=>content.replace('<div class="frame">','<div class="frame filter-options-layout"><div class="filter-options-copy">').replace(/<\/div>$/,`</div>${filterPhoto('drop',{alt:'Капля чистой воды над кругами на поверхности'})}</div>`));
 html=changeSection(html,'specifications',content=>content.replace('</header>',filterPhoto('hose',{alt:'Резьбовое соединение гибкой подводки — иллюстрация подключения'})+'</header>'));
 const icons=[svg('drop',40),'<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6m10-6v6M3 10h18m-12 5 2 2 4-4"/></svg>','<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="m12 2 9 4v6c0 5-9 10-9 10S3 17 3 12V6l9-4Z"/><path d="m8 12 3 3 5-6"/></svg>'];
 html=changeSection(html,'capacity',content=>{let i=0;return content.replace(/<div><h3>/g,()=>`<div>${icons[i++]}<h3>`);});
 html=changeSection(html,'purchase',content=>content.replace('<div class="frame">','<div class="frame filter-purchase-layout"><div class="filter-purchase-copy">').replace(/<\/div>$/,`</div>${filterPhoto('cafe',{alt:'Кофемашина МСК на стойке кофейни у окна'})}</div>`).replace('Подберём систему для вашей кофейни</h2>','Подберём систему <br>для вашей кофейни</h2>'));
 html=changeSection(html,'faq',content=>content.replace('Вопросы о водоподготовке</h2>','Вопросы <br>о водоподготовке</h2>'));
 html=html.replace('<section class="section "><div class="frame"><header class="section-heading"><h2>Сопутствующее оборудование','<section class="section filter-related"><div class="frame"><header class="section-heading"><h2>Сопутствующее оборудование');
 html=html.replace('<section class="section dark" id="contacts">','<section class="section dark filter-contact" id="contacts">'+contactPicture('espresso',{mobile:true}).replace('(max-width: 900px)','(max-width: 1100px)'));
 return html;
}
