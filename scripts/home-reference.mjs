import {readFileSync} from 'node:fs';
import {picture,svg} from './premium-shell.mjs';
import {panoramaPicture} from './panorama-media.mjs';
const media=()=>JSON.parse(readFileSync(new URL('../data/home-media.json',import.meta.url),'utf8'));
export function homePhoto(name,{eager=false,mobile=false}={}) {
 const m=media(),a=m[name],base='./images/home/';
 const set=k=>m[k].variants.map(v=>`${base+v.file} ${v.width}w`).join(', ');
 return `<picture class="home-photo home-photo--${name}">${mobile?`<source media="(max-width: 900px)" srcset="${set(name+'-mobile')}" sizes="100vw" width="${m[name+'-mobile'].width}" height="${m[name+'-mobile'].height}">`:''}<img src="${base+a.variants.at(-1).file}" srcset="${set(name)}" sizes="${name==='hero'?'100vw':'(max-width: 900px) 100vw, 57vw'}" width="${a.width}" height="${a.height}" alt="${({groups:'Две группы кофемашины МСК готовят эспрессо',care:'Руки специалиста очищают холдер кофемашины',heat:'Пар из металлической трубки кофемашины',kit:'Холдеры и принадлежности в защитной упаковке',station:'Кофемашина МСК и кофемолка — пример комплектации'})[name]||''}" decoding="async" ${eager?'fetchpriority="high"':'loading="lazy"'}></picture>`;
}
const icons=[
 '<path d="M3 3h9l9 9-9 9-9-9V3Z"/><circle cx="7" cy="7" r="1"/><path d="m9 15 6-6m-5 1h.01m4 4h.01"/>',
 '<path d="M3 21h18M5 18v-5m5 5V9m5 9v-7m5 7V5M3 10l6-6 6 4 6-6m-5 0h5v5"/>',
 '<path d="M3 13v-2a9 9 0 0 1 18 0v5a4 4 0 0 1-4 4h-3"/><rect x="2" y="11" width="4" height="7" rx="1"/><rect x="18" y="11" width="4" height="7" rx="1"/><path d="M11 19h4v3h-4z"/>'
];
export function decorateHome(html) {
 // Keep the existing content and URLs; add the photographic structure from the approved design.
 let slide=0;
 html=html.replace(/<picture class="hero-backdrop"[\s\S]*?<\/picture>/g,()=>{
  const index=slide++;
  return panoramaPicture('./',['partners','machine','bundle'][index],{className:'home-photo',eager:index===0});
 });
 let i=0;
 html=html.replace(/<div><h3>(Оптовая скидка|Без жёсткого плана продаж|Запчасти и консультации)<\/h3>/g,(_,label)=>`<div><svg class="commitment-icon" width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true">${icons[i++]}</svg><h3>${label}</h3>`);
 const start=html.indexOf('<section',html.indexOf('id="partnership"')+1);
 const end=html.indexOf('</section>',start)+10;
 let machine=html.slice(start,end).replace('class="section "','class="section home-machine dark"');
 machine=machine.replace(/<div class="split-media">[\s\S]*?<\/picture><\/div>/,`<div class="split-media">${homePhoto('groups')}</div>`);
 html=html.slice(0,start)+machine+html.slice(end);
 html=html.replace('<p class="choice-price">',picture('./','machine-light','Кофемашина МСК на светлом фоне',{sizes:'(max-width: 900px) 90vw, 44vw'})+'<p class="choice-price">');
 const cardStart=html.indexOf('<h3>Кофейная станция</h3>')+ '<h3>Кофейная станция</h3>'.length;
 html=html.slice(0,cardStart)+homePhoto('station')+html.slice(cardStart);
 html=html.replace(/(<section[^>]*id="support">)([\s\S]*?)(<\/section>)/,(_,a,b,c)=>a+b+homePhoto('care')+c);
 let checkIndex=0;
 html=html.replace(/(<section[^>]*id="preparation">)([\s\S]*?)(<\/section>)/,(_,a,b,c)=>a+b.replace(/<li><h3>/g,()=>`<li>${[picture('./','gauge','Манометр кофемашины МСК'),homePhoto('heat'),homePhoto('kit')][checkIndex++]}<h3>`)+c);
 html=html.replace('<section class="section dark" id="contacts">','<section class="section dark home-contact" id="contacts"><picture class="home-contact-photo"><source media="(max-width: 900px)" srcset="./images/contacts/espresso-mobile-1036.webp"><img src="./images/contacts/espresso-2071.webp" width="2071" height="759" loading="lazy" alt="" decoding="async"></picture>');
 return html.replace('Начните с одной машины</h2>','Начните<br>с одной машины</h2>').replace('Одна модель. Два рабочих поста</h2>','Одна модель.<br>Два рабочих поста</h2>');
}
