import { accessories, button, call, escape, hours, money, heroPicture, imageInfo, phone, picture, site, svg } from './premium-shell.mjs';

export const section = (content, { id = '', tone = '' } = {}) =>
  `<section class="section ${tone}"${id ? ` id="${id}"` : ''}><div class="frame">${content}</div></section>`;
export const heading = (title, text = '') =>
  `<header class="section-heading"><h2>${title}</h2>${text ? `<p>${text}</p>` : ''}</header>`;
export const textLink = (label, href) => `<a class="text-link" href="${escape(href)}">${label}${svg(/\.(pdf|txt)$/.test(href) ? 'download' : 'arrow', 17)}</a>`;
export const sectionNav = items => `<nav class="section-nav" aria-label="На этой странице"><div class="frame">${items.map(([id,label]) => `<a href="#${id}">${label}</a>`).join('')}</div></nav>`;
export const list = rows => `<ul class="plain-list">${rows.map(row => `<li>${row}</li>`).join('')}</ul>`;
export const table = rows => `<table class="data-table"><tbody>${rows.map(([key, value]) =>
  `<tr><th scope="row">${escape(key)}</th><td>${escape(value)}</td></tr>`).join('')}</tbody></table>`;
export const dataSection = (title, content, options = {}, intro = '') =>
  section(`<div class="data-layout">${heading(title, intro)}<div class="data-body">${content}</div></div>`, options);
export const groupedTable = groups => groups.map(([title, rows]) =>
  `<div class="spec-group"><h3>${title}</h3>${table(rows)}</div>`).join('');
export const faq = (items, title = 'Ответы на важные вопросы') =>
  section(`<div class="faq">${heading(title, 'Выберите вопрос, чтобы узнать подробности.')}${items.map(([question, answer]) => `<details name="faq">
    <summary>${question}${svg('plus')}</summary><p>${answer}</p></details>`).join('')}</div>`, { id: 'faq' });
export const contact = (prefix, title = 'Обсудим вашу задачу', text = 'Поможем подобрать оборудование и обсудить условия покупки или сотрудничества.', links = true, channel = { phone, hours }) =>
  section(`<div class="contact-band">${heading(title, text)}
   <div><a class="display-phone" href="${channel.phone.uri}">${channel.phone.display}</a><p>${channel.hours}</p>
   <div class="actions">${button('Позвонить', channel.phone.uri, false, 'phone')}${links ? button('Все контакты', prefix + 'kontakty/', true) : ''}</div></div></div>`, { id: 'contacts', tone: 'dark' });

const products = {
  machine: ['machine-light', 'Кофемашина ' + site.modelName, 'Две высокие группы и бойлер 10 л.', 'kofemashina/', false, money(site.retailPriceRub) + ' с НДС'],
  grinder: ['grinder-card', 'Кофемолка JX-650', 'Плоские жернова 64 мм. Бункер 1,5 кг.', 'kofemolka/', true, money(accessories.grinder.priceRub)],
  filter: [null, 'Фильтры OEM', 'Умягчение и фильтрация воды. Две модели.', 'filtr-dlya-vody/', false, 'От 10 000 ₽'],
};
export function cards(prefix, names, title, id = '') {
  return section(`${heading(title)}<div class="cards cards--${names.length}">${names.map(name => {
    const [art, label, description, href, preliminary, price] = products[name];
    return `<a class="product-card" href="${prefix + href}">
      <div class="card-media">${art ? picture(prefix, art, label + ' — предметная визуализация', { sizes: `(max-width: 800px) 90vw, (min-width: 1440px) ${names.length === 2 ? 646 : 422}px, ${names.length === 2 ? 46 : 30}vw` }) : '<div class="oem-visual" aria-hidden="true"><span>Водоподготовка</span><strong>OEM</strong><span>150 / 300</span></div>'}</div>
      <div class="card-copy"><h3>${label}</h3><p>${description}</p><p class="card-price">${price}</p>${preliminary ? '<p class="note">Предварительная визуализация</p>' : ''}
      <span class="card-arrow">${svg('arrow')}</span></div></a>`;
  }).join('')}</div>`, { id });
}
export function hero(prefix, { art, title, intro, action = call(), tone = 'dark', kicker = '', price = '', note = '', variant = '' }) {
  const scene = ({ product: 'machine', station: 'equipment', showroom: 'partners', 'grinder-dark': 'grinder', 'filter-dark': 'filter' })[art] || art;
  return `<section class="feature-hero ${art ? 'wide-hero dark' : 'text-hero soft'} ${variant ? 'hero--' + variant : ''}">
  ${art ? heroPicture(prefix, scene) : ''}
  <div class="frame hero-grid">
   <div class="hero-copy">
    ${kicker ? `<p class="eyebrow">${kicker}</p>` : ''}<h1>${title}</h1><p class="lead">${intro}</p>
${price ? `    <p class="price">${price}</p>
` : ''}    <div class="actions">${action}</div>
${note ? `    <p class="note">${note}</p>
` : ''}
   </div>
  </div></section>`;
}
export function split(prefix, { title, text, art, alt, action = '', reverse = false, tone = '', id = '' }) {
  return section(`<div class="split${reverse ? ' split--reverse' : ''}">
    <div class="split-copy">${heading(title)}${text}${action ? `<div class="actions">${action}</div>` : ''}</div>
    <div class="split-media">${picture(prefix, art, alt || title + ' — визуализация', { sizes: '(max-width: 800px) 90vw, 52vw' })}</div></div>`, { tone, id });
}
export const metrics = () => `<dl class="metrics">
 <div><dt>Высокие рабочие группы</dt><dd>${site.specifications.groups}</dd></div>
 <div><dt>Объём бойлера</dt><dd>${site.specifications.boilerLitres} л</dd></div>
 <div><dt>Мощность ТЭНа</dt><dd>${site.specifications.heatingElementWatts} Вт</dd></div>
 </dl>`;

export const machineViews = [
  ['machine-light', 'Вид спереди'], ['product', 'Вид в три четверти'], ['machine-side', 'Вид сбоку'],
  ['machine-rear', 'Вид сзади'], ['controls', 'Панель управления'], ['groups', 'Рабочие группы'],
  ['gauge', 'Манометр'], ['steam', 'Паровая трубка'],
];

export function gallery(prefix, views = machineViews, title = 'Кофемашина в деталях', id = 'gallery') {
  const [first, caption] = views[0];
  return section(`${heading(title, 'Выберите ракурс. Нажмите на изображение, чтобы увеличить его.')}
   <div class="gallery" data-gallery>
    <figure><a class="gallery-main" data-zoom href="${prefix}images/premium/${imageInfo(first).file}" aria-label="Увеличить изображение">
      ${picture(prefix, first, caption, { sizes: '(max-width: 800px) 90vw, 900px' })}
      <span class="gallery-zoom">${svg('zoom')}</span></a><figcaption aria-live="polite"><span data-view-caption>${caption}</span><span class="gallery-count">1 / ${views.length} · Визуализация</span></figcaption></figure>
    <p class="gallery-status note" role="status" hidden></p>
    <div class="gallery-choices${views.length <= 2 ? ' gallery-choices--pair' : ''}" aria-label="Ракурсы">${views.map(([file, label], index) =>
      `<a href="${prefix}images/premium/${imageInfo(file).file}" data-view data-width="${imageInfo(file).width}" data-height="${imageInfo(file).height}" data-alt="${escape(label)}" aria-current="${index === 0}">
       <img src="${prefix}images/premium/${imageInfo(file, 160).file}" width="160" height="${Math.round(160 * imageInfo(file).height / imageInfo(file).width)}" alt="" loading="lazy"><span>${label}</span></a>`
    ).join('')}</div>
    <dialog class="lightbox" aria-label="Увеличенное изображение"><div class="lightbox-content">
     <button type="button" class="icon-button lightbox-close" data-close aria-label="Закрыть">${svg('close')}</button>
     <button type="button" class="icon-button" data-previous aria-label="Предыдущий ракурс">${svg('prev')}</button>
     <figure><figcaption></figcaption></figure>
     <button type="button" class="icon-button" data-next aria-label="Следующий ракурс">${svg('next')}</button>
    </div></dialog>
   </div>`, { id, tone: 'soft' });
}
export const grinderViews = [['grinder', 'Кофемолка на светлом фоне'], ['grinder-dark', 'Кофемолка на графитовом фоне']];
export const filterViews = [['filter', 'Фильтр на светлом фоне'], ['filter-dark', 'Фильтр на графитовом фоне']];

export const preflight = () => section(`${heading('Проверяем перед отправкой', 'Каждая машина проходит проверку перед передачей покупателю.')}<ol class="steps"><li><h3>Опрессовка</h3><p>Проверяем герметичность системы.</p></li><li><h3>Нагрев</h3><p>Проверяем работу нагрева.</p></li><li><h3>Комплектность</h3><p>Проверяем состав поставки.</p></li></ol>`, { id: 'preparation', tone: 'soft' });
export const filterOptions = (prefix, compact = false) => section(`${heading('Две модели водоподготовки', 'Система состоит из головной части и сменного картриджа. Вариант подбираем по исходной воде и условиям работы.')}<div class="oem-options">${accessories.filter.variants.map(item => `<article class="oem-option"><p class="eyebrow">Фильтрация и умягчение</p><h3>${item.model}</h3><p class="oem-price">${money(item.priceRub)}<span>головная часть + картридж</span></p><dl><div><dt>Сменный картридж</dt><dd>${money(item.cartridgePriceRub)}</dd></div><div><dt>Гарантия на головную часть</dt><dd>1 год</dd></div></dl>${compact ? textLink('О фильтрах OEM', prefix + 'filtr-dlya-vody/') : call('Обсудить ' + item.model)}</article>`).join('')}</div><p class="note">Комплектацию, наличие и условия поставки согласуем до заказа. Период замены картриджа зависит от эксплуатации.</p>`, { id: 'variants' });
