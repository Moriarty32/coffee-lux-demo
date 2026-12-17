import {readFileSync} from 'node:fs';
import {picture} from './premium-shell.mjs';
import {panoramaPicture} from './panorama-media.mjs';
const media=()=>JSON.parse(readFileSync(new URL('../data/partners-media.json',import.meta.url),'utf8'));
export function partnerPhoto(name,{eager=false,mobile=false}={}){
 const m=media(),a=m[name],base='../images/partners/';
 const set=k=>m[k].variants.map(v=>`${base+v.file} ${v.width}w`).join(', ');
 const alt={dealers:'Обсуждение оборудования в кофейном шоуруме',roasters:'Обжаренный кофе поступает в охлаждающий лоток',rental:'Кофемашина МСК на транспортировочном кейсе',service:'Обслуживание узла профессиональной кофемашины',sketch:'Рисунок кофемашины МСК в блокноте'};
 const sizes=['hero','region'].includes(name)?'100vw':name==='sketch'?'(max-width: 1100px) 90vw, 36vw':'(max-width: 600px) 90vw, (max-width: 1100px) 45vw, 23vw';
 return `<picture class="partner-photo partner-photo--${name}">${mobile?`<source media="(max-width: 1100px)" srcset="${set(name+'-mobile')}" sizes="100vw" width="${m[name+'-mobile'].width}" height="${m[name+'-mobile'].height}">`:''}<img src="${base+a.variants.at(-1).file}" srcset="${set(name)}" sizes="${sizes}" width="${a.width}" height="${a.height}" alt="${alt[name]||''}" decoding="async" ${eager?'fetchpriority="high"':'loading="lazy"'}></picture>`;
}
function changeSection(html,id,change){
 const pattern=new RegExp(`(<section[^>]*id="${id}">)([\\s\\S]*?)(</section>)`);
 if(!pattern.test(html))throw new Error(`Missing partner section ${id}`);
 return html.replace(pattern,(_,start,content,end)=>start+change(content)+end);
}
export function decoratePartners(html){
 html=html.replace(/<picture class="hero-backdrop"[\s\S]*?<\/picture>/,panoramaPicture('../','partners',{className:'partner-photo'}));
 html=html.replace('class="feature-hero wide-hero dark ', 'class="feature-hero partner-hero dark ');
 const audiences=['dealers','roasters','rental','service'];let i=0;
 html=changeSection(html,'audiences',content=>content.replace(/<li><h3>/g,()=>`<li>${partnerPhoto(audiences[i++])}<h3>`));
 html=changeSection(html,'equipment',content=>content.replace('class="split"','class="split split--reverse"').replace(/(<div class="split-media">[\s\S]*?<\/picture>)(<\/div>)/,(_,main,end)=>main+`<div class="partner-product-details">${picture('../','controls','Панель управления МСК')}${picture('../','gauge','Манометр МСК')}${picture('../','steam','Паровая трубка МСК')}</div>`+end));
 html=changeSection(html,'service-partners',content=>partnerPhoto('region',{mobile:true})+content);
 html=changeSection(html,'faq',content=>content.replace('</header>',partnerPhoto('sketch')+'</header>'));
 html=changeSection(html,'contacts',content=>`<picture class="partner-contact-photo"><source media="(max-width: 1100px)" srcset="../images/contacts/espresso-mobile-1036.webp"><img src="../images/contacts/espresso-2071.webp" width="2071" height="759" loading="lazy" decoding="async" alt=""></picture>`+content);
 return html.replace('Кофемашины МСК для дилеров и партнёров</h1>','Кофемашины МСК <br>для дилеров и партнёров</h1>');
}
