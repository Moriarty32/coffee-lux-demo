import {readFileSync} from 'node:fs';
import {escape,picture,svg} from './premium-shell.mjs';
import {contactPicture} from './contact-media.mjs';
import {panoramaPicture} from './panorama-media.mjs';

const media=()=>JSON.parse(readFileSync(new URL('../data/service-media.json',import.meta.url),'utf8'));
export function servicePhoto(name,{eager=false,mobile=false,alt='',sizes='(max-width: 800px) 90vw, 48vw'}={}){
 const m=media(),a=m[name],base='../images/service/';
 const srcset=key=>m[key].variants.map(v=>`${base+v.file} ${v.width}w`).join(', ');
 return `<picture class="service-photo service-photo--${name}">${mobile?`<source media="(max-width: 1100px)" srcset="${srcset(name+'-mobile')}" sizes="100vw" width="${m[name+'-mobile'].width}" height="${m[name+'-mobile'].height}">`:''}<img src="${base+a.variants.at(-1).file}" srcset="${srcset(name)}" sizes="${sizes}" width="${a.width}" height="${a.height}" alt="${escape(alt)}" decoding="async" ${eager?'fetchpriority="high"':'loading="lazy"'}></picture>`;
}
function changeSection(html,id,change){
 const pattern=new RegExp(`(<section[^>]*id="${id}">)([\\s\\S]*?)(</section>)`);
 if(!pattern.test(html))throw new Error(`Missing service section ${id}`);
 return html.replace(pattern,(_,start,content,end)=>start+change(content)+end);
}
export function decorateService(html){
 html=html.replace(/<picture class="hero-backdrop"[\s\S]*?<\/picture>/,panoramaPicture('../','service',{className:'service-photo'})).replace('class="feature-hero wide-hero dark hero--service"','class="feature-hero service-hero dark hero--service"');
 html=html.replace('Сервис МСК в Москве и области</h1>','Сервис МСК <br>в Москве и области</h1>');
 html=html.replace(/(<nav class="section-nav"[\s\S]*?<\/nav>)/,nav=>nav.replace(/<\/a>/g,svg('arrow',16)+'</a>'));
 html=changeSection(html,'documents',content=>content.replace('<div class="data-layout">','<div class="data-layout">'+servicePhoto('manual',{alt:'Иллюстрация кофемашины МСК на обложке блокнота'})));
 html=changeSection(html,'warranty',content=>content.replace('1 год с даты покупки</h2>','<span class="service-warranty-number">1 год</span> с даты покупки</h2>').replace('</header>',picture('../','gauge','Манометр и паровая трубка кофемашины МСК',{sizes:'(max-width: 800px) 90vw, 440px'})+'</header>'));
 html=changeSection(html,'process',content=>{
  const start=content.indexOf('<p class="note">');
  if(start<0)throw new Error('Missing service process note');
  return content.slice(0,start)+'<div class="service-process-footer">'+content.slice(start).replace('<p class="note">','<p class="note">'+svg('info',19)+'<span>').replace('</p>','</span></p>').replace(/<\/div>$/,'</div></div>');
 });
 html=changeSection(html,'service-address',content=>contactPicture('moscow',{sizes:'100vw'})+content.replace('<address>','<address>'+svg('pin',22)));
 html=changeSection(html,'parts',content=>content.replace('<h3>Запчасти и ремонт</h3>',servicePhoto('parts',{alt:'Разрезной накидной ключ охватывает грани латунной гайки кофемашины'})+'<h3>Запчасти и ремонт</h3>').replace('<h3>Подменное оборудование</h3>',servicePhoto('loan',{alt:'Кофемашины МСК на рабочем столе сервисной мастерской'})+'<h3>Подменное оборудование</h3>'));
 html=changeSection(html,'care-products',content=>content.replace('</header>',servicePhoto('care',{alt:'Щётки, фильтры, салфетка и ёмкость для средств ухода'})+'</header>'));
 html=changeSection(html,'service-partners',content=>content.replace('<div class="data-layout">','<div class="data-layout">'+servicePhoto('technician',{alt:'Сервисный специалист работает с кофейным оборудованием'})));
 html=changeSection(html,'contacts',content=>contactPicture('espresso',{mobile:true})+content);
 return html;
}
