import {readFileSync} from 'node:fs';
import {panoramaPicture} from './panorama-media.mjs';
import {picture,purchase,money,call,svg} from './premium-shell.mjs';
import {heading} from './premium-components.mjs';
const media=()=>JSON.parse(readFileSync(new URL('../data/equipment-media.json',import.meta.url),'utf8'));
export function equipmentPhoto(name,{eager=false,mobile=false}={}){
 const m=media(),a=m[name],base='../images/equipment/';const set=k=>m[k].variants.map(v=>`${base+v.file} ${v.width}w`).join(', ');
 const alt={station:'Кофейное оборудование на стойке кофейни',shipping:'Коробки с оборудованием на транспортировочном поддоне',water:'Капля воды над серебристой поверхностью',installation:'Специалист подключает водопроводную подводку под стойкой кофейни'};
 return `<picture class="equipment-photo equipment-photo--${name}">${mobile?`<source media="(max-width: 1100px)" srcset="${set(name+'-mobile')}" sizes="100vw" width="${m[name+'-mobile'].width}" height="${m[name+'-mobile'].height}">`:''}<img src="${base+a.variants.at(-1).file}" srcset="${set(name)}" sizes="${name==='hero'?'100vw':'(max-width: 800px) 90vw, 48vw'}" width="${a.width}" height="${a.height}" alt="${alt[name]||''}" decoding="async" ${eager?'fetchpriority="high"':'loading="lazy"'}></picture>`;
}
function changeSection(html,id,change){const p=new RegExp(`(<section[^>]*id="${id}">)([\\s\\S]*?)(</section>)`);if(!p.test(html))throw new Error(`Missing equipment section ${id}`);return html.replace(p,(_,start,content,end)=>start+change(content)+end);}
function bundle(){return `<div class="frame"><div class="bundle-layout"><div class="bundle-offer">${heading('Вся кофейная станция')}<p class="bundle-price">${money(purchase.bundlePriceRub)}</p><p class="note">Стоимость комплекта</p><div class="actions">${call('Обсудить комплект')}</div></div><div class="bundle-content"><h3>Что входит в комплект</h3><dl class="bundle-items">${purchase.bundleItems.map((item,i)=>`<div><dt><span class="bundle-item-icon">${svg(['machine','grinder','drop'][i],28)}</span>${item.name}</dt><dd>${money(item.priceRub)}</dd></div>`).join('')}</dl><p class="note">${purchase.bundleNote}</p></div></div><div class="bundle-terms"><div>${equipmentPhoto('station')}<h3>Установка в Москве</h3><p>${purchase.bundleInstallationText}</p></div><div>${equipmentPhoto('shipping')}<h3>Доставка по России</h3><p>${purchase.deliveryText}</p></div></div></div>`;}
export function decorateEquipment(html){
 html=html.replace(/<picture class="hero-backdrop"[\s\S]*?<\/picture>/,panoramaPicture('../','bundle',{className:'equipment-photo'})).replace('class="feature-hero wide-hero dark ', 'class="feature-hero equipment-hero dark ');
 html=changeSection(html,'bundle',()=>bundle());
 html=html.replace('<p class="choice-price">',picture('../','machine-light','Кофемашина МСК на светлом фоне',{sizes:'(max-width: 800px) 90vw, 44vw'})+'<p class="choice-price">');
 const title='<h3>Кофейная станция</h3>';const pos=html.indexOf(title)+title.length;
 html=html.slice(0,pos)+`<picture class="equipment-choice-photo"><img src="../images/home/station-1637.webp" srcset="../images/home/station-480.webp 480w, ../images/home/station-800.webp 800w, ../images/home/station-1200.webp 1200w, ../images/home/station-1637.webp 1637w" sizes="(max-width: 800px) 90vw, 44vw" width="1637" height="961" loading="lazy" decoding="async" alt="Кофемашина и кофемолка — пример комплектации"></picture>`+html.slice(pos);
 html=changeSection(html,'categories',content=>content.replace(/<picture>[\s\S]*?<\/picture>/,picture('../','grinder-dark','Кофемолка JX-650 — предметная визуализация',{sizes:'(max-width: 800px) 45vw, 20vw'})).replace('<div class="oem-visual" aria-hidden="true">','<div class="oem-visual" aria-hidden="true">'+equipmentPhoto('water-dark')));
 html=changeSection(html,'variants',content=>content.replace('<div class="frame">','<div class="frame"><div class="equipment-water-copy">').replace(/<\/div>$/,`</div>${equipmentPhoto('water')}</div>`));
 html=changeSection(html,'delivery',content=>content.replace('</header>',equipmentPhoto('installation')+'</header>'));
 // A stable local hook for the existing order steps, which previously had no section id.
 html=html.replace(/<section class="section "><div class="frame"><header class="section-heading"><h2>От согласования до запуска/, '<section class="section " id="order"><div class="frame"><header class="section-heading"><h2>От согласования до запуска');
 html=changeSection(html,'contacts',content=>`<picture class="equipment-contact-photo"><source media="(max-width: 1100px)" srcset="../images/contacts/espresso-mobile-1036.webp"><img src="../images/contacts/espresso-2071.webp" width="2071" height="759" loading="lazy" decoding="async" alt=""></picture>`+content);
 return html.replace('Кофейное оборудование для вашей кофейни</h1>','Кофейное <br>оборудование <br>для вашей кофейни</h1>').replace('Подберём оборудование для вашей кофейни</h2>','Подберём оборудование <br>для вашей кофейни</h2>');
}
