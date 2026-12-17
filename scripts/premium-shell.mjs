import { readFileSync } from 'node:fs';

const json = name => JSON.parse(readFileSync(new URL('../data/' + name + '.json', import.meta.url), 'utf8'));
export const site = json('site');
const seo = json('page-seo');
export const accessories = json('accessory-specifications');
export const purchase = json('purchase');
export const money = value => new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 0 }).format(value).replace(/\u00a0/g, ' ') + ' ₽';
export const contacts = json('contact-page');
export const company = contacts.company;
export const phone = contacts.common.phone;
export const hours = contacts.common.schedule.label;
export const serviceContact = contacts.service;
export const serviceCall = (label = 'Позвонить в сервис') => button(label, serviceContact.phone.uri, false, 'phone');
export const escape = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[char]);

export const labels = {
  '': 'Главная', kofemashina: 'Кофемашина', oborudovanie: 'Оборудование',
  kofemolka: 'Кофемолка', 'filtr-dlya-vody': 'Фильтр для воды',
  partneram: 'Партнёрам', servis: 'Сервис', kontakty: 'Контакты',
  'politika-konfidencialnosti': 'Политика обработки данных',
  'soglasie-na-obrabotku-personalnyh-dannyh': 'Согласие на обработку данных',
  cookies: 'Cookies и хранение данных', 'pravovaya-informatsiya': 'Правовая информация',
};
export const navigation = ['partneram', 'kofemashina', 'oborudovanie', 'servis', 'kontakty'];
const legal = ['politika-konfidencialnosti', 'soglasie-na-obrabotku-personalnyh-dannyh', 'cookies', 'pravovaya-informatsiya'];
const categories = ['kofemolka', 'filtr-dlya-vody'];
export const pagePath = (prefix, route = '') => prefix + (route && route + '/');
const canonical = route => new URL(pagePath('./', route), site.publicDemoUrl).href;
export const svg = (name, size = 20) => {
  const paths = {
    arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
    phone: '<path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2c-3-1.3-5.7-4-7-7l2-2-2-5Z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    pause: '<path d="M9 5v14M15 5v14"/>',
    play: '<path d="m8 5 11 7-11 7V5Z"/>',
    next: '<path d="m9 5 7 7-7 7"/>',
    prev: '<path d="m15 5-7 7 7 7"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>',
    zoom: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4m-12-9.5h5m-2.5-2.5v5"/>',
    download: '<path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/>',
    machine: '<rect x="3" y="4" width="18" height="14" rx="1"/><path d="M3 9h18M6 18v3m12-3v3M7 6h.01M12 6h.01M17 6h.01M8 11v3m8-3v3M6 16h12"/>',
    grinder: '<path d="M7 3h10l-2 7H9L7 3Zm2 7h6v4H9zM8 14h8l2 7H6l2-7Zm4 0v3m-2 2h4"/>',
    drop: '<path d="M12 2C9 7 5 11 5 15a7 7 0 0 0 14 0c0-4-4-8-7-13Z"/><path d="M8 15a4 4 0 0 0 4 4"/>',
    external: '<path d="M6 18 18 6M6 6h12v12"/>',
    copy: '<rect x="8" y="8" width="12" height="13" rx="1"/><path d="M15 8V3H3v13h5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v.1"/>',
    pin: '<path d="M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  };
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
};
export const button = (label, href, secondary = false, icon = 'arrow') =>
  `<a class="button${secondary ? ' button--outline' : ''}" href="${escape(href)}">${escape(label)}${svg(icon, 17)}</a>`;
export const call = (label = 'Позвонить') => button(label, phone.uri, false, 'phone');

const media = json('premium-media');
const heroMedia = json('hero-media');
export function heroPicture(prefix, name, { eager = true } = {}) {
  name = ({equipment: 'service', filter: 'documents'})[name] || name;
  const desktop = heroMedia[name];
  const mobile = heroMedia[name + '-mobile'];
  const base = prefix + 'images/heroes/';
  const sources = image => image.variants.map(item => `${base + item.file} ${item.width}w`).join(', ');
  const fallback = desktop.variants.at(-1);
  return `<picture class="hero-backdrop" aria-hidden="true"><source media="(max-width: 800px)" srcset="${sources(mobile)}" sizes="100vw" width="${mobile.width}" height="${mobile.height}">
    <img src="${base + fallback.file}" srcset="${sources(desktop)}" sizes="100vw" width="${desktop.width}" height="${desktop.height}" alt="" decoding="async" ${eager ? 'fetchpriority="high"' : 'loading="lazy" fetchpriority="low"'}></picture>`;
}
export const imageInfo = (name, width) => media[name].variants.find(item => item.width === width) || media[name].variants[0];
export function picture(prefix, name, alt, { eager = false, mobile = false, sizes = '(max-width: 800px) 100vw, 65vw' } = {}) {
  const base = prefix + 'images/premium/';
  const { file, width, height } = imageInfo(name);
  const sources = key => media[key].variants.filter(item => item.width > 160).map(item => base + item.file + ' ' + item.width + 'w').join(', ');
  return `<picture>${mobile ? `<source media="(max-width: 800px)" srcset="${sources(name + '-mobile')}" sizes="100vw">` : ''}
  <img src="${base + file}" srcset="${sources(name)}" sizes="${sizes}"
    width="${width}" height="${height}" alt="${escape(alt)}"
    ${eager ? 'fetchpriority="high"' : 'decoding="async" loading="lazy" fetchpriority="low"'}></picture>`;
}

function equipmentNav(prefix, current, context) {
  const active = ['oborudovanie', ...categories].includes(current);
  const items = [
    ['oborudovanie', 'Всё оборудование', 'Комплект для кофейни', 'machine'],
    ['kofemolka', 'Кофемолка JX-650', 'Помол для эспрессо', 'grinder'],
    ['filtr-dlya-vody', 'Фильтры для воды', 'OEM 150 и OEM 300', 'drop'],
  ];
  return `<details class="equipment-nav" data-equipment-nav>
    <summary${active ? ' class="nav-parent"' : ''} aria-controls="${context}-equipment-links">Оборудование${svg('chevron',14)}</summary>
    <div class="equipment-menu" id="${context}-equipment-links"><div class="equipment-menu-inner">${items.map(([route,title,description,icon]) =>
      `<a href="${pagePath(prefix,route)}"${route === current ? ' aria-current="page"' : ''}>${svg(icon,22)}<span>${title}<small>${description}</small></span>${svg('arrow',15)}</a>`
    ).join('')}</div></div>
  </details>`;
}
function nav(prefix, current, context = '') {
  return navigation.map(route => {
    if (context && route === 'oborudovanie') return equipmentNav(prefix,current,context);
    const active = categories.includes(current) ? 'oborudovanie' : current;
    const attr = route === current ? ' aria-current="page"' : route === active ? ' class="nav-parent"' : '';
    return `<a href="${pagePath(prefix, route)}"${attr}>${labels[route]}</a>`;
  }).join('');
}
function header(prefix, route, notFound = false) {
  return `<header class="site-header">
   <div class="topline"><div class="frame"><a href="${phone.uri}">${svg('phone',14)}${phone.display}</a><span>${svg('clock',14)}${hours}</span></div></div>
   <div class="frame header-main">
    <a class="brand" href="${prefix}" aria-label="МСК — главная"><img src="${prefix}brand/msk-wordmark-160.webp" srcset="${prefix}brand/msk-wordmark-160.webp 160w, ${prefix}brand/msk-wordmark-320.webp 320w, ${prefix}brand/msk-wordmark-480.webp 480w" sizes="(max-width: 360px) 105px, (max-width: 1060px) 130px, 154px" width="800" height="274" alt="МСК — кофемашины"></a>
    <nav class="primary-nav" aria-label="Главное меню">${nav(prefix, route, 'desktop')}</nav>
    ${call()}
    <details class="mobile-nav"><summary aria-label="Главное меню">${svg('menu')}${svg('close')}</summary><nav aria-label="Мобильное меню">${nav(prefix, route, 'mobile')}<div class="mobile-nav-contact"><a href="${phone.uri}">${phone.display}</a><p>${hours}</p></div></nav></details>
   </div>
  </header>`;
}
export function breadcrumbs(prefix, route) {
  if (!route) return '';
  const crumbs = categories.includes(route) ? ['', 'oborudovanie', route] : ['', route];
  return `<nav class="breadcrumbs frame" aria-label="Хлебные крошки"><ol>${crumbs.map(item =>
    item === route ? `<li aria-current="page">${labels[item]}</li>` : `<li><a href="${pagePath(prefix, item)}">${labels[item]}</a></li>`
  ).join('')}</ol></nav>`;
}
function footer(prefix, route) {
  return `<footer class="site-footer"><div class="frame">
    <div class="footer-grid"><div><a class="brand" href="${prefix}"><img src="${prefix}brand/msk-wordmark-160.webp" srcset="${prefix}brand/msk-wordmark-160.webp 160w, ${prefix}brand/msk-wordmark-320.webp 320w, ${prefix}brand/msk-wordmark-480.webp 480w" sizes="(max-width: 360px) 105px, (max-width: 1060px) 130px, 154px" width="800" height="274" alt="МСК — кофемашины"></a><p>${company.legalName}<br>ИНН ${company.inn} · ОГРН ${company.ogrn}</p></div>
    <nav aria-label="Разделы сайта">${nav(prefix, route)}</nav>
    <div><a class="footer-phone" href="${phone.uri}">${phone.display}</a><p>${hours}<br>${company.actualAddress}</p></div></div>
    <div class="footer-legal"><span>Демонстрационная версия МСК</span><nav aria-label="Правовые документы">${legal.map(item => `<a href="${pagePath(prefix, item)}">${labels[item]}</a>`).join('')}</nav></div>
  </div></footer>`;
}

function structuredData(route) {
  const organization = new URL('#company', site.publicDemoUrl).href;
  const graph = [{
    '@type': 'Organization', '@id': organization, name: company.legalName, alternateName: 'МСК',
    url: site.publicDemoUrl, logo: new URL('brand/msk-wordmark.png', site.publicDemoUrl).href,
    telephone: phone.display, taxID: company.inn,
    address: { '@type': 'PostalAddress', streetAddress: 'ул. 1905 года, д. 19, оф. 84', addressLocality: 'Москва', postalCode: '123022', addressCountry: 'RU' }
  }];
  if (route) {
    const crumbs = categories.includes(route) ? ['', 'oborudovanie', route] : ['', route];
    graph.push({ '@type': 'BreadcrumbList', itemListElement: crumbs.map((item, index) => ({
      '@type': 'ListItem', position: index + 1, name: labels[item], item: canonical(item)
    })) });
  }
  if (route === 'kofemashina') graph.push({
    '@type': 'Product', name: 'Профессиональная кофемашина ' + site.modelName,
    image: new URL('images/premium/product.webp', site.publicDemoUrl).href,
    brand: { '@type': 'Brand', name: 'МСК' },
    description: 'Две высокие группы, бойлер из нержавеющей стали объёмом 10 л, таймеры экстракции.',
    offers: { '@type': 'Offer', price: site.retailPriceRub, priceCurrency: 'RUB', url: canonical(route), seller: { '@id': organization } }
  });
  if (route === 'kofemolka') graph.push({ '@type': 'Product', name: 'Кофемолка JX-650', description: 'Плоские жернова 64 мм, бункер 1,5 кг, микрометрическая регулировка.', image: new URL('images/premium/' + imageInfo('grinder').file, site.publicDemoUrl).href, offers: { '@type': 'Offer', price: accessories.grinder.priceRub, priceCurrency: 'RUB', url: canonical(route), seller: { '@id': organization } } });
  if (route === 'filtr-dlya-vody') graph.push({ '@type': 'ItemList', itemListElement: accessories.filter.variants.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.model, url: canonical(route) + '#variants' })) });
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

export function documentPage(route, { title, description, art = 'flagship', content, notFound = false }) {
  const prefix = route ? '../' : './';
  const url = notFound ? new URL('404.html', site.publicDemoUrl).href : canonical(route);
  if (!notFound && seo[route]) { title = seo[route].title; description = seo[route].meta; }
  const titleText = escape(title);
  const descText = escape(description);
  const pageContent = route
    ? content.replace(/(<section[^>]*class="[^"]*feature-hero[^"]*"[^>]*>)/, '$1' + breadcrumbs(prefix, route))
    : content;
  return `<!doctype html>
<html lang="ru"><head>
<meta charset="utf-8">
${notFound ? `<base href="${new URL(site.publicDemoUrl).pathname}">` : ''}
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#ffffff">
<meta name="robots" content="noindex, nofollow">
<title>${titleText}</title>
<meta name="description" content="${descText}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:locale" content="ru_RU">
<meta property="og:title" content="${titleText}">
<meta property="og:description" content="${descText}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${new URL(`images/premium/${imageInfo(art).file}`, site.publicDemoUrl).href}">
<link rel="icon" href="${prefix}brand/msk-favicon.ico" type="image/x-icon" sizes="16x16 32x32 48x48">
<link rel="icon" href="${prefix}brand/msk-favicon-32.png" type="image/png" sizes="32x32">
<link rel="icon" href="${prefix}brand/msk-favicon-16.png" type="image/png" sizes="16x16">
<link rel="apple-touch-icon" href="${prefix}brand/msk-favicon-180.png" sizes="180x180">
<link rel="manifest" href="${prefix}site.webmanifest">
<meta name="apple-mobile-web-app-title" content="МСК">
${notFound ? `<link rel="preload" as="font" type="font/woff2" href="${prefix}fonts/manrope-cyrillic.woff2" crossorigin>\n<link rel="preload" as="font" type="font/woff2" href="${prefix}fonts/manrope-latin.woff2" crossorigin>\n` : ''}<link rel="stylesheet" href="${prefix}premium.css">${route === 'kontakty' ? `\n<link rel="stylesheet" href="${prefix}contacts.css">` : route === 'kofemashina' ? `\n<link rel="stylesheet" href="${prefix}machine.css">` : route === 'servis' ? `\n<link rel="stylesheet" href="${prefix}service.css">` : route === 'oborudovanie' ? `\n<link rel="stylesheet" href="${prefix}equipment.css">` : route === 'partneram' ? `\n<link rel="stylesheet" href="${prefix}partners.css">` : route === 'kofemolka' ? `\n<link rel="stylesheet" href="${prefix}grinder.css">` : route === 'filtr-dlya-vody' ? `\n<link rel="stylesheet" href="${prefix}filter.css">` : route === '' && !notFound ? `\n<link rel="stylesheet" href="${prefix}home.css">` : ''}
${notFound ? `<link rel="stylesheet" href="${prefix}not-found.css">\n` : ''}${['','partneram','kofemashina','oborudovanie','servis','kontakty','kofemolka'].includes(route)&&!notFound?`<link rel="stylesheet" href="${prefix}panoramas.css">\n`:''}<link rel="stylesheet" href="${prefix}shared.css">
<script type="module" src="${prefix}premium.js"></script>
<script type="application/ld+json">${structuredData(route)}</script>
</head><body data-page="${notFound ? '404' : route || 'home'}">
<a class="skip" href="#main">Перейти к содержанию</a>
${header(prefix, route, notFound)}
<main id="main">${pageContent}</main>
${footer(prefix, route)}
</body></html>
`.replace(/[ \t]+$/gm, '');
}
