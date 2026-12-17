import {readFileSync} from 'node:fs';
import {escape,picture,svg} from './premium-shell.mjs';
import {contactPicture} from './contact-media.mjs';
import {equipmentPhoto} from './equipment-reference.mjs';
import {panoramaPicture} from './panorama-media.mjs';

const media=()=>JSON.parse(readFileSync(new URL('../data/machine-media.json',import.meta.url),'utf8'));
export function machinePhoto(name,{eager=false,mobile=false,alt='',sizes='(max-width: 800px) 90vw, 48vw'}={}){
 const m=media(),a=m[name],base='../images/machine/';
 const srcset=key=>m[key].variants.map(v=>`${base+v.file} ${v.width}w`).join(', ');
 return `<picture class="machine-photo machine-photo--${name}">${mobile?`<source media="(max-width: 1100px)" srcset="${srcset(name+'-mobile')}" sizes="100vw" width="${m[name+'-mobile'].width}" height="${m[name+'-mobile'].height}">`:''}<img src="${base+a.variants.at(-1).file}" srcset="${srcset(name)}" sizes="${sizes}" width="${a.width}" height="${a.height}" alt="${escape(alt)}" decoding="async" ${eager?'fetchpriority="high"':'loading="lazy"'}></picture>`;
}
function changeSection(html,id,change){
 const pattern=new RegExp(`(<section[^>]*id="${id}">)([\\s\\S]*?)(</section>)`);
 if(!pattern.test(html))throw new Error(`Missing machine section ${id}`);
 return html.replace(pattern,(_,start,content,end)=>start+change(content)+end);
}
function requiredMatch(content,pattern,label){const m=content.match(pattern);if(!m)throw new Error(`Missing machine content: ${label}`);return m;}
function kit(content){
 const header=requiredMatch(content,/<header class="section-heading">[\s\S]*?<\/header>/,'kit heading')[0];
 const inventory=requiredMatch(content,/<div class="inventory">([\s\S]*?)<\/div>/,'inventory')[1];
 const documents=requiredMatch(content,/<div class="purchase-documents">([\s\S]*?)<\/div>/,'documents')[1];
 const cut=documents.indexOf('<h3>Дополнительное оборудование</h3>');
 if(cut<0)throw new Error('Missing additional equipment content');
 const actions=requiredMatch(content,/<div class="actions">[\s\S]*?<\/div>/,'kit actions')[0];
 return `<div class="frame">${header}<div class="machine-kit-grid">${machinePhoto('kit',{alt:'Основные принадлежности: холдеры, подводка, фильтр, хомут и щётка'})}<div class="inventory">${inventory}</div><div class="machine-documents">${documents.slice(0,cut)}${actions}</div><div class="machine-extra">${documents.slice(cut)}</div></div></div>`;
}
function installation(content){
 const header=requiredMatch(content,/<header class="section-heading">[\s\S]*?<\/header>/,'installation heading')[0];
 const rows=[...content.matchAll(/<div><h3>[\s\S]*?<\/p><\/div>/g)].map(m=>m[0]);
 if(rows.length!==4)throw new Error('Expected four installation topics');
 const link=requiredMatch(content,/<a class="text-link"[\s\S]*?<\/a>/,'water link')[0];
 rows[2]=rows[2].replace(/<\/div>$/,link+'</div>');
 return `<div class="frame"><div class="machine-install-intro"><div>${header}${rows[0]}</div>${machinePhoto('counter',{alt:'Кофемашина МСК на подготовленной стойке кофейни'})}</div><div class="machine-install-details">${rows.slice(1).join('')}</div></div>`;
}
export function decorateMachine(html){
 html=html.replace(/<picture class="hero-backdrop"[\s\S]*?<\/picture>/,panoramaPicture('../','machine',{className:'machine-photo'})).replace('class="feature-hero wide-hero dark "','class="feature-hero machine-hero dark"');
 html=html.replace('Профессиональная кофемашина МСК для кофейни</h1>','Профессиональная <br>кофемашина МСК <br>для кофейни</h1>');
 html=html.replace(/(<nav class="section-nav"[\s\S]*?<\/nav>)/,nav=>nav.replace(/<\/a>/g,svg('arrow',16)+'</a>'));
 html=changeSection(html,'technology',content=>content.replace(/(<div class="split-media">)[\s\S]*?(<\/div>)/,(_,start,end)=>start+machinePhoto('extraction',{alt:'Эспрессо готовится параллельно на двух группах МСК'})+machinePhoto('milk',{alt:'Бариста взбивает молоко в питчере паровой трубкой МСК'})+end));
 html=changeSection(html,'gallery',content=>content.replace(/<img src="([^"]+)-160\.webp" width="160"/g,'<img src="$1-160.webp" srcset="$1-160.webp 160w, $1-720.webp 720w" sizes="(max-width: 600px) 44vw, (max-width: 1100px) 22vw, 140px" width="160"').replace('<figure><a class="gallery-main"','<figure><div class="machine-gallery-stage"><button class="icon-button machine-gallery-prev" type="button" data-gallery-step="-1" aria-label="Предыдущий ракурс" hidden>'+svg('prev')+'</button><a class="gallery-main"').replace('</a><figcaption','</a><button class="icon-button machine-gallery-next" type="button" data-gallery-step="1" aria-label="Следующий ракурс" hidden>'+svg('next')+'</button></div><figcaption'));
 html=changeSection(html,'complect',kit);
 html=changeSection(html,'specifications',content=>content.replace('</header>',`<div class="machine-spec-photos">${picture('../','controls','Панель управления и рабочая зона МСК',{sizes:'(max-width: 800px) 90vw, 448px'})}${picture('../','machine-side','Вид МСК сбоку',{sizes:'(max-width: 800px) 90vw, 448px'})}${picture('../','machine-rear','Вид МСК сзади',{sizes:'(max-width: 800px) 90vw, 448px'})}</div></header>`));
 html=changeSection(html,'installation',installation);
 html=changeSection(html,'preparation',content=>{
  let i=0;const images=[picture('../','gauge','Манометр кофемашины МСК',{sizes:'(max-width: 800px) 90vw, 30vw'}),machinePhoto('heating',{alt:'Пар выходит из паровой трубки кофемашины',sizes:'(max-width: 800px) 90vw, 30vw'}),machinePhoto('packed',{alt:'Принадлежности кофемашины в защитной упаковке',sizes:'(max-width: 800px) 90vw, 30vw'})];
  return content.replace(/<li><h3>/g,()=>'<li>'+images[i++]+'<h3>');
 });
 html=changeSection(html,'delivery',content=>content.replace('</header>',equipmentPhoto('installation')+'</header>'));
 html=changeSection(html,'payment',content=>content.replace('<div class="data-body"><p>','<div class="data-body"><p class="machine-pickup">'+svg('pin',22)+'<span>').replace('</p>','</span></p>'));
 // The existing accessories section did not have an anchor; add a local styling hook.
 html=html.replace('<section class="section "><div class="frame"><header class="section-heading"><h2>Дополните кофейную станцию','<section class="section dark" id="accessories"><div class="frame"><header class="section-heading"><h2>Дополните кофейную станцию');
 html=changeSection(html,'accessories',content=>content.replace(/<picture>[\s\S]*?<\/picture>/,picture('../','grinder-dark','Кофемолка JX-650 — предметная визуализация',{sizes:'(max-width: 800px) 45vw, 20vw'})).replace('<div class="oem-visual" aria-hidden="true">','<div class="oem-visual" aria-hidden="true">'+equipmentPhoto('water-dark')));
 html=changeSection(html,'support',content=>content.replace('<div class="frame">','<div class="frame"><div class="machine-support-copy">').replace(/<\/div>$/,`</div>${machinePhoto('care',{alt:'Сервисный специалист очищает холдер мягкой салфеткой'})}</div>`));
 html=changeSection(html,'faq',content=>content.replace('</header>',machinePhoto('faq',{alt:'Карандашная иллюстрация кофемашины МСК в блокноте',sizes:'(max-width: 800px) 90vw, 480px'})+'</header>'));
 html=changeSection(html,'contacts',content=>contactPicture('espresso',{mobile:true})+content);
 return html.replace('Обсудим МСК для вашей кофейни</h2>','Обсудим МСК <br>для вашей кофейни</h2>');
}
