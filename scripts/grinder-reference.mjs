import {readFileSync} from 'node:fs';
import {escape,svg} from './premium-shell.mjs';
import {contactPicture} from './contact-media.mjs';

// Presentation only: original product copy, links, metadata and gallery hooks are retained.
export function grinderPhoto(name,{eager=false,alt='',sizes}={}){
 const media=JSON.parse(readFileSync(new URL('../data/grinder-media.json',import.meta.url),'utf8'));
 const asset=media[name];
 const srcset=key=>media[key].variants.map(v=>`../images/${media[key].directory||'grinder'}/${v.file} ${v.width}w`).join(', ');
 const source=(key,query)=>`<source media="${query}" srcset="${srcset(key)}" sizes="100vw" width="${media[key].width}" height="${media[key].height}">`;
 const sources=name==='hero'?source('hero-mobile','(max-width: 1100px)')+source('hero-wide','(min-width: 2200px)'):name==='station'?source('station-mobile','(max-width: 1100px)')+source('station-wide','(min-width: 2200px)'):'';
 sizes||=['hero','station'].includes(name)?'100vw':name==='detail'?'(max-width: 600px) 90vw, 475px':name==='water'?'(max-width: 600px) 90vw, 300px':'(max-width: 1100px) 90vw, 700px';
 return `<picture class="grinder-photo grinder-photo--${name}">${sources}<img src="../images/${asset.directory||'grinder'}/${asset.variants.at(-1).file}" srcset="${srcset(name)}" sizes="${sizes}" width="${asset.width}" height="${asset.height}" alt="${escape(alt)}" decoding="async" ${eager?'fetchpriority="high"':'loading="lazy"'}></picture>`;
}
const burrIcon='<svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><circle cx="20" cy="20" r="16"/><circle cx="20" cy="20" r="9"/><circle cx="20" cy="20" r="3"/><path d="m20 4 3 7m8-3-2 8m7 4-7 3m3 8-8-2m-4 7-3-7m-8 3 2-8m-7-4 7-3M8 9l8 2"/></svg>';
export function decorateGrinder(html){
 html=html.replace(/(<nav class="section-nav"[\s\S]*?<\/nav>)/,nav=>nav.replace(/<\/a>/g,svg('arrow',16)+'</a>'));
 let count=0;
 html=html.replace(/<section\b[\s\S]*?<\/section>/g,section=>{
  count++;
  if(section.includes('feature-hero'))return section
   .replace(/class="feature-hero wide-hero dark\s*"/,'class="feature-hero grinder-hero dark"')
   .replace(/<picture class="hero-backdrop"[\s\S]*?<\/picture>/,grinderPhoto('hero',{eager:true,alt:'Кофемолка Jiehui JX-650 на графитовой стойке'}))
   .replace('</span> для эспрессо</h1>','</span> <br>для эспрессо</h1>');
  if(section.includes('id="purchase"'))return section
   .replace('<div class="frame">','<div class="frame grinder-purchase"><div class="grinder-purchase-copy">')
   .replace('</header><div class="actions">','</header><div class="actions">')
   .replace('</a></div><p>Запасные','</a></div></div><div class="grinder-purchase-notes"><div>'+burrIcon+'<p>Запасные')
   .replace('</p><p>Кофемолку можно подобрать','</p></div><div>'+svg('machine',40)+'<p>Кофемолку можно подобрать')
   .replace(/<\/div><\/section>$/,'</div></div></div></section>');
  if(section.includes('<h2>Помол под ваше зерно и рецепт'))return section
   .replace('class="section "','class="section grinder-intro"')
   .replace('Помол под ваше зерно и рецепт</h2>','Помол под ваше <br>зерно и рецепт</h2>')
   .replace('жерновами диаметром','жерновами <br>диаметром').replace('зерна. Номинальная','зерна. <br>Номинальная')
   .replace('диаметром 64 мм','диаметром <strong>64 мм</strong>').replace('на 1,5 кг зерна','на <strong>1,5 кг</strong> зерна').replace('— 350 Вт.','— <strong>350 Вт</strong>.');
  if(section.includes('<h2>Настройка под ваш эспрессо'))return section
   .replace('class="section soft"','class="section dark grinder-settings"')
   .replace('<div class="frame">',grinderPhoto('grounds',{alt:'Молотый кофе в корзине холдера — крупный план'})+'<div class="frame">')
   .replace('Настройка под ваш эспрессо</h2>','Настройка под ваш <br>эспрессо</h2>');
  if(section.includes('id="specifications"'))return section
   .replace('class="section soft"','class="section grinder-specifications"')
   .replace('Характеристики JX-650</h2></header>','Характеристики <br>JX-650</h2>'+grinderPhoto('detail',{alt:'Панель, регулировка и держатель холдера кофемолки JX-650'})+'</header>');
  if(section.includes('id="gallery"'))return section.replace(/(<header class="section-heading">[\s\S]*?<\/header>)\s*(<div class="gallery" data-gallery>)/,'$2$1');
  if(section.includes('<h2>В составе кофейной станции'))return section
   .replace('class="section "','class="section dark grinder-station"')
   .replace('<div class="frame">',grinderPhoto('station',{alt:'Кофемашина МСК и кофемолка JX-650 на кофейной стойке'})+'<div class="frame">')
   .replace('В составе кофейной станции</h2>','В составе <br>кофейной станции</h2>');
  if(section.includes('id="faq"'))return section.replace('Вопросы о кофемолке</h2>','Вопросы <br>о кофемолке</h2>');
  if(section.includes('<h2>Сопутствующее оборудование'))return section
   .replace('class="section "','class="section grinder-related"')
   .replace('<div class="oem-visual" aria-hidden="true">','<div class="oem-visual" aria-hidden="true">'+grinderPhoto('water'));
  if(section.includes('id="contacts"'))return section
   .replace('class="section dark"','class="section dark grinder-contact"')
   .replace('<div class="frame">',contactPicture('espresso',{mobile:true}).replace('(max-width: 900px)','(max-width: 1100px)')+'<div class="frame">');
  throw new Error('Unrecognised grinder section: '+count);
 });
 if(count!==10)throw new Error(`Expected 10 grinder sections, got ${count}`);
 return html;
}
