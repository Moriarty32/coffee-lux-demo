import { button, call, heroPicture, picture, site, svg } from './premium-shell.mjs';
import { cards, contact, faq, gallery, grinderViews, filterViews, heading, hero, list, metrics, section, sectionNav, split, table, textLink } from './premium-components.mjs';

const p = '../';
const retail = site.retailPrice;
const partnerText = 'Условия сотрудничества, объём закупки и формат поставки обсуждаем с каждым партнёром.';
const buyingFaq = [
  ['Сколько стоит кофемашина МСК?', `Профессиональная кофемашина МСК стоит ${retail}. Состав комплекта, наличие и срок поставки уточняйте у менеджера.`],
  ['Как подобрать машину для кофейни?', 'Учитывайте поток заказов в пиковые часы, долю молочных напитков, объём посуды и число бариста за стойкой. Обсудим ваше меню и рабочие сценарии по телефону.'],
  ['Что входит в комплектацию?', 'Перечень принадлежностей и документы для вашей машины уточняются в коммерческом предложении. Кофемолка и фильтр подбираются отдельно.'],
  ['Как оформить покупку и поставку?', 'Позвоните, чтобы согласовать комплектацию, наличие, оплату, способ и срок поставки. Прямые продажи — в Москве и Московской области.'],
  ['Какая гарантия на МСК?', 'Гарантия на кофемашину — 1 год. Условия и порядок обращения уточняются по документам поставки и на странице «Сервис».'],
];
const technology = prefix =>
  split(prefix, { title: 'Две высокие группы', text: '<p>Высота групп оставляет место для работы с разной посудой. Две группы помогают организовать параллельное приготовление напитков.</p><p>Бойлер из нержавеющей стали вмещает 10 литров.</p>', art: 'groups', alt: 'Рабочие группы и зона приготовления кофемашины МСК', tone: 'soft' }) +
  split(prefix, { title: 'Детали рабочего процесса', text: '<p>Таймеры позволяют отслеживать время экстракции. В конструкции предусмотрен экономайзер.</p><p>Манометр, органы управления и паровые трубки видны в галерее.</p>', art: 'controls', alt: 'Панель управления и дисплей таймеров МСК', reverse: true });
const serviceBanner = prefix => split(prefix, {
  title: 'Поддержка после покупки', text: '<p>Гарантия на кофемашину МСК — 1 год. Сервисная команда работает в Москве. С региональными партнёрами согласуем условия поддержки.</p>',
  art: 'service', alt: 'Кофемашина МСК на сервисной стойке, предметная визуализация',
  action: button('Гарантия и сервис', prefix + 'servis/'), tone: 'soft'
});

const slides = [
  { title: 'Профессиональная кофемашина МСК', intro: 'Для вашей кофейни. Сборка в России и сервисная команда в Москве.', art: 'machine', tone: 'dark' },
  { title: 'Станьте партнёром МСК', intro: 'Для дилеров, поставщиков и арендодателей кофейного оборудования по России.', art: 'partners', cta: 'Обсудить партнёрство', url: './partneram/', link: 'Условия партнёрства', tone: 'dark', extra: 'Объём закупки, поставку и поддержку согласуем индивидуально.' },
  { title: 'Кофейная станция МСК', intro: 'Кофемашина, кофемолка и водоподготовка — под задачи вашей кофейни.', art: 'equipment', cta: 'Обсудить подбор', url: './oborudovanie/', link: 'Смотреть оборудование', tone: 'dark', extra: 'Кофемашина — ' + retail + '. Кофемолка и фильтр подбираются отдельно.' },
];
function carousel() {
  const labels = ['Кофемашина МСК', 'Партнёрство', 'Оборудование'];
  return `<section class="carousel dark" data-carousel aria-label="Предложения МСК" aria-roledescription="слайдер">
   <div class="carousel-stage">${slides.map(({ title, intro, art, cta, url, link, tone, extra }, index) => {
     const tag = index === 0 ? 'h1' : 'h2';
     const offer = index === 0 ? `
       <ul class="hero-facts" aria-label="Основные характеристики"><li>2 высокие группы</li><li>Бойлер 10 л</li><li>Гарантия 1 год</li></ul>
       <p class="hero-offer"><strong class="price">${retail}</strong><span>за кофемашину</span></p>
       <div class="actions">${call('Обсудить покупку')}${textLink('Характеристики', './kofemashina/#specifications')}</div>
       <p class="hero-terms">Прямые продажи: Москва и область.<br>Комплектацию и срок поставки согласуем до заказа.</p>` : `
       <p class="slide-extra">${extra}</p><div class="actions">${call(cta)}${textLink(link, url)}</div>`;
     return `<article id="slide-${index + 1}" class="slide wide-hero ${tone}" data-tone="${tone}" aria-roledescription="слайд" aria-label="${index + 1} из 3"${index ? ' inert aria-hidden="true"' : ''}>
       ${heroPicture('./', art, { eager: index === 0 })}
       <div class="frame hero-grid"><div class="hero-copy">
       <${tag}>${title}</${tag}><p class="lead">${intro}</p>${offer}</div>
       </div>
     </article>`;
   }).join('')}</div>
   <div class="carousel-controls" hidden><div class="frame carousel-bar"><div class="carousel-navigation"><button class="icon-button" type="button" data-carousel-prev aria-label="Предыдущий слайд">${svg('prev')}</button>
    <div class="slide-index" role="group" aria-label="Выбор слайда">${labels.map((label, index) =>
       `<button type="button" data-slide="${index}" aria-controls="slide-${index + 1}" aria-label="${label}" aria-pressed="${index === 0}"><span class="slide-marker"></span><span class="slide-label">${label}</span></button>`
    ).join('')}</div><button class="icon-button" type="button" data-carousel-next aria-label="Следующий слайд">${svg('next')}</button></div>
    <button class="icon-button slide-pause" type="button" aria-label="Приостановить смену слайдов" aria-pressed="false">${svg('pause')}${svg('play')}<span data-playback-label>Пауза</span></button>
   </div></div><span class="visually-hidden" data-carousel-status aria-live="polite"></span>
  </section>`;
}
export const home = {
  title: 'Профессиональные кофемашины МСК для кофеен и дилеров',
  description: 'Профессиональная двухгруппная кофемашина МСК за 240 000 ₽, кофемолки и водоподготовка. Покупка для кофейни, дилерское сотрудничество, сервис и гарантия.',
  content: carousel() +
    cards('./', ['machine', 'grinder', 'filter'], 'Профессиональное оборудование МСК', 'equipment') +
    split('./', { title: 'Продумана для профессиональной работы', text: `<p>Двухгруппная МСК для кофеен Москвы и Московской области. Гарантия — 1 год.</p>${metrics()}<p class="price">${retail}</p>`, art: 'product', action: button('Подробнее о кофемашине', './kofemashina/'), tone: 'dark', id: 'machine' }) +
    gallery('./', undefined, 'Посмотрите МСК в деталях') +
    technology('./') +
    split('./', { title: 'Развивайте бизнес вместе с МСК', text: '<p>Приглашаем дилеров и профессиональных участников кофейного рынка по всей России.</p><p><strong>Гибкие условия сотрудничества.</strong></p>', art: 'showroom', action: button('Стать партнёром', './partneram/'), tone: 'soft', id: 'partnership' }) +
    cards('./', ['grinder', 'filter'], 'Продумайте каждую деталь вашей кофейни', 'accessories') +
    serviceBanner('./') +
    faq([...buyingFaq, ['Как стать дилером МСК?', partnerText + ' <a href="./partneram/">Условия партнёрства</a>.'], ['Можно ли заказать кофемолку и фильтр?', 'Да. Дополнительное оборудование подбираем отдельно под вашу кофейню. <a href="./oborudovanie/">Посмотреть категории</a>.']]) +
    contact('./'),
};
const s = site.specifications;
const machineSpecs = [
 ['Количество групп', `${s.groups} высокие`], ['Объём бойлера', `${s.boilerLitres} л`], ['Материал бойлера', s.boilerMaterial],
 ['Таймеры экстракции', 'Есть'], ['Экономайзер', 'Есть'], ['Мощность ТЭНа', `${s.heatingElementWatts} Вт`],
 ['Габариты', s.dimensionsMm.join(' × ') + ' мм'], ['Масса', s.weightKg + ' кг'], ['Гарантия', site.warranty], ['Производство', site.origin],
];
export const machine = {
  title: 'Кофемашина МСК — характеристики, цена 240 000 ₽ и покупка',
  description: 'Кофемашина МСК для профессиональной кофейни. Две высокие группы, бойлер 10 л, ТЭН 3500 Вт. Фото деталей, комплектация, гарантия 1 год.',
  art: 'product',
  content: hero(p, { art: 'product', title: 'Кофемашина МСК', intro: 'Две высокие группы для ежедневной работы за баром.', price: retail, note: 'Гарантия 1 год' }) +
    sectionNav([['gallery','Ракурсы'], ['specifications','Характеристики'], ['purchase','Покупка'], ['faq','Вопросы']]) +
    section(`${heading('Создана для работы в кофейне')}${metrics()}`) +
    split(p, { title: 'Подойдёт ли МСК вашей кофейне?', text: list(['<strong>Пиковые заказы.</strong> Оцените нагрузку и сколько напитков приходится готовить одновременно.', '<strong>Молочное меню.</strong> Учитывайте долю напитков с молоком и рабочий процесс бариста.', '<strong>Работа за стойкой.</strong> Сопоставьте привычную посуду и сценарии команды с рабочей зоной машины.']), art: 'showroom', tone: 'soft' }) +
    gallery(p) + technology(p) +
    section(`<div class="reading">${heading('Технические характеристики')}${table(machineSpecs)}<p class="note">Порядок размеров по осям уточняется по паспорту. 3500 Вт — мощность ТЭНа.</p>${textLink('Скачать сводку характеристик (PDF)', p + 'documents/msk-specifications.pdf')}</div>`, { id: 'specifications' }) +
    section(`${heading('Комплектация и покупка', 'Прямые продажи в Москве и Московской области. Условия фиксируем в коммерческом предложении.')}
    <div class="editorial-grid"><div><h3>Состав предложения</h3><p>Кофемашина МСК за ${retail}, согласованная комплектация и документы поставки. Уточните стандартные принадлежности у менеджера.</p></div>
    <div><h3>Согласуем отдельно</h3><p>Наличие, способ оплаты, срок и способ поставки, дополнительные принадлежности и работы. Кофемолка и фильтр приобретаются отдельно.</p></div></div>
    <ol class="steps"><li>Обсудим задачи вашей кофейни.</li><li>Согласуем комплект и предложение.</li><li>Подтвердим сроки и передачу.</li></ol><div class="actions">${call('Обсудить покупку')}</div>`, { tone: 'soft', id: 'purchase' }) +
    cards(p, ['grinder','filter'], 'Дополните кофейную станцию') + serviceBanner(p) +
    faq([...buyingFaq, ['Сколько чашек в час готовит МСК?', 'Фактический результат зависит от меню, рецептуры и команды. Обсудим пиковую нагрузку и рабочий процесс вашей кофейни.']], 'Вопросы о покупке МСК') +
    contact(p, 'Обсудим МСК для вашей кофейни'),
};

const accessoryNote = 'Предварительные визуализации. Модель, характеристики и условия поставки уточняются при подборе.';
export const equipment = {
  title: 'Профессиональное кофейное оборудование — кофемашина, кофемолка и фильтр | МСК',
  description: 'Профессиональное оборудование для кофейни: двухгруппная кофемашина МСК, кофемолка для эспрессо и система фильтрации воды. Поможем подобрать оборудование.',
  art: 'station',
  content: hero(p, { art: 'station', title: 'Профессиональные решения для вашей кофейни', intro: 'Кофемашина, помол и водоподготовка в одной рабочей системе. Оборудование подбирается отдельно.', action: button('Выбрать оборудование', '#categories') }) +
    split(p, { title: 'Кофемашина МСК', text: `<p>Две высокие группы, бойлер 10 л и гарантия 1 год. Стоимость кофемашины — ${retail}.</p>`, art: 'machine-light', action: button('О кофемашине', '../kofemashina/'), id: 'categories' }) +
    split(p, { title: 'Профессиональная кофемолка', text: `<p>Подбор кофемолки для приготовления эспрессо с учётом нагрузки, зерна и рабочего процесса.</p><p class="note">${accessoryNote}</p>`, art: 'grinder', action: button('О кофемолке', '../kofemolka/'), reverse: true, tone: 'soft' }) +
    split(p, { title: 'Фильтр для воды', text: `<p>Систему водоподготовки подбирают по качеству исходной воды, потреблению и требованиям оборудования.</p><p class="note">${accessoryNote}</p>`, art: 'filter', action: button('О фильтре', '../filtr-dlya-vody/') }) +
    contact(p, 'Подберём оборудование для вашей кофейни', 'Расскажите о меню, потоке заказов и условиях работы. Обсудим, что нужно для вашей кофейной станции.'),
};

export const grinder = {
  title: 'Профессиональная кофемолка для кофейни — подбор оборудования | МСК',
  description: 'Подбор профессиональной кофемолки для эспрессо и совместной работы с кофемашиной МСК. Назначение, галерея, условия приобретения.',
  art: 'grinder-dark',
  content: hero(p, { art: 'grinder-dark', title: 'Профессиональная кофемолка', intro: 'Свежий помол под рецепт и рабочий темп вашей кофейни.', price: 'Стоимость уточняйте', note: 'Предварительная визуализация' }) +
    split(p, { title: 'Помол для эспрессо', text: '<p>Размер помола влияет на скорость пролива. Бариста подбирает его под зерно, дозу и рецепт, а затем проверяет результат по напитку.</p><p>При выборе кофемолки учитывают частоту заказов, рабочее место и то, как команда меняет зерно или рецепт в течение смены.</p>', art: 'grinder' }) +
    gallery(p, grinderViews, 'Кофемолка в деталях') +
    split(p, { title: 'В паре с кофемашиной МСК', text: '<p>Кофемолка готовит порцию молотого кофе, а кофемашина выполняет экстракцию. Обсудим, сколько места есть рядом с машиной и какой поток заказов предстоит обслуживать.</p>', art: 'station', action: button('Смотреть кофемашину', '../kofemashina/'), tone: 'dark' }) +
    section(`${heading('Условия приобретения', 'Модель, комплектацию, цену и поставку уточняйте по телефону. Кофемолка подбирается отдельно от кофемашины.')}<div class="actions">${call('Уточнить стоимость')}</div>`) +
    cards(p, ['machine','filter'], 'Сопутствующее оборудование') + contact(p),
};

export const filter = {
  title: 'Фильтр для воды для профессиональной кофемашины | МСК',
  description: 'Подбор фильтра для воды с учётом состава исходной воды и требований оборудования. Роль водоподготовки для вкуса кофе и ухода за кофемашиной.',
  art: 'filter',
  content: hero(p, { art: 'filter', title: 'Фильтр для воды', intro: 'Водоподготовка для профессионального кофейного оборудования.', price: 'Стоимость по запросу', note: 'Предварительная визуализация', tone: 'soft' }) +
    split(p, { title: 'Вода влияет на вкус кофе', text: '<p>Минеральный состав воды отражается на вкусе напитка и работе с рецептурой. Обсудите исходную воду и требования производителя кофемашины до выбора системы.</p><p>Водоподготовка помогает учитывать условия, при которых образуется накипь. Уход за машиной выполняют по инструкции конкретной модели.</p>', art: 'filter-dark', reverse: true }) +
    gallery(p, filterViews, 'Система водоподготовки') +
    section(`${heading('Подбор и условия приобретения', 'Понадобятся данные об исходной воде, планируемом потреблении и требованиях оборудования. Модель, стоимость и комплект определим после обсуждения.')}<div class="actions">${call('Обсудить подбор')}</div>`) +
    cards(p, ['machine','grinder'], 'Сопутствующее оборудование') + contact(p),
};
