const section = (kind, id, html) =>
  `<section class="hp-section hp-${kind}" id="${id}"><div class="container">${html}</div></section>`;
const request = (label, topic, kind = "hp-text-link") =>
  `<a class="${kind}" href="#request" data-home-request="${topic}">${label}</a>`;
const path = (p, route, label, topic, source, kind = "hp-text-link") =>
  `<a class="${kind}" href="${p}${route}/" data-home-path="${topic}" data-home-source="${source}">${label}</a>`;
const icon = (name) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${{ phone: '<path d="M5 3 2 6c1 8 8 15 16 16l3-3-5-5-3 2c-3-1-5-3-6-6l2-3Z"/>', mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m3 6 9 7 9-7"/>', telegram: '<path d="m2 10 20-8-4 20-7-6-4 3 1-7 11-7-9 10"/>', expand: '<path d="M14 3h7v7m0-7-8 8M10 21H3v-7m0 7 8-8"/>', info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7v1"/>' }[name] || ""}</svg>`;
const photos = {
  front: [1600, 1000, "Двухгруппная рожковая кофемашина МСК целиком"],
  controls: [1600, 900, "Панель управления МСК"],
  groups: [1200, 1000, "Две группы и манометр МСК"],
};
const picture = (p, name) =>
  `<img src="${p}images/home-reference/${name}.webp" srcset="${p}images/home-reference/${name}-800.webp 800w, ${p}images/home-reference/${name}.webp ${photos[name][0]}w" sizes="(max-width:800px) 90vw, 55vw" width="${photos[name][0]}" height="${photos[name][1]}" alt="${photos[name][2]} — визуализация" loading="lazy">`;
const checkList = (items, cls = "") =>
  `<ul class="hp-checks ${cls}">${items.map((t) => `<li>${t}</li>`).join("")}</ul>`;
export function homeHero(p, site) {
  return `<section class="hp-hero hp-hero-reference" aria-labelledby="home-hero-title"><div class="hp-ref-stage"><picture class="hp-ref-picture"><source data-home-wide-backdrop media="(min-width:1101px)" srcset="${p}images/home-hero-reference/hero-wide-v2-1280.webp 1280w, ${p}images/home-hero-reference/hero-wide-v2.webp 2079w" sizes="100vw" width="2079" height="756"><img src="${p}images/home-hero-reference/hero.webp" srcset="${p}images/home-hero-reference/hero-1280.webp 1280w, ${p}images/home-hero-reference/hero.webp 1852w" sizes="(max-width:1100px) 180vw, 100vw" width="1852" height="849" alt="Кофемашина МСК целиком на деревянной стойке — предметная визуализация" fetchpriority="high"></picture><div class="container hp-ref-inner"><div class="hp-ref-copy"><p class="eyebrow">МСК · Сборка в России</p><h1 id="home-hero-title"><span>Профессиональная</span> <span>кофемашина МСК</span> <span>для вашей кофейни</span></h1><p class="hp-ref-intro">Для кофеен Москвы и Московской области.<br> Российская сборка и сервисная команда в Москве.</p><ul class="hp-ref-facts" aria-label="Ключевые характеристики"><li>2 высокие группы</li><li>Бойлер ${site.specifications.boilerLitres} л</li><li>Гарантия ${site.warranty}</li></ul><div class="hp-ref-purchase"><p class="hp-ref-price"><strong>${site.retailPrice}</strong><span>за кофемашину</span></p>${request('Получить предложение <span aria-hidden="true">→</span>', "purchase", "hp-ref-button")}</div>${path(p, "kofemashina", 'Характеристики кофемашины <span aria-hidden="true">→</span>', "purchase", "hero", "hp-ref-specs")}<p class="hp-ref-note">Комплектацию и условия покупки согласуем до заказа.</p></div></div></div><aside class="hp-ref-partners" aria-label="Предложение для дистрибьюторов"><div class="container hp-ref-partner-grid"><div><h2>Для дистрибьюторов по России</h2><p>Добавьте МСК в свой ассортимент.</p></div><div class="hp-ref-partner-price"><p><strong>От <span class="hp-ref-partner-amount">${site.partnerPrice.replace(/^от\s*/i, "")}</span></strong><span>за единицу в партии</span></p><p class="hp-ref-partner-note">Цена зависит от партии.</p></div><div class="hp-ref-partner-action">${request('Обсудить партнёрство <span aria-hidden="true">→</span>', "partnership", "hp-ref-button hp-ref-outline")}<p class="hp-ref-partner-note">Условия согласуем индивидуально.</p></div></div></aside></section>`;
}
export function homeContent(p, site) {
  const s = site.specifications;
  return (
    section(
      "product",
      "product",
      `<h2>Двухгруппная кофемашина МСК</h2><div class="hp-product-layout"><div class="hp-gallery" aria-label="Изображения одной модели МСК"><div class="hp-gallery-frame"><button class="photo-button" type="button" aria-label="Увеличить выбранное изображение МСК">${picture(p, "front")}<span class="hp-expand">${icon("expand")}</span></button><button type="button" class="hp-gallery-arrow hp-prev" data-home-gallery-step="-1" aria-label="Предыдущее изображение">←</button><button type="button" class="hp-gallery-arrow hp-next" data-home-gallery-step="1" aria-label="Следующее изображение">→</button><span class="hp-gallery-count" aria-live="polite" aria-atomic="true">01 / 03</span></div><div class="hp-thumbs">${Object.entries(
        photos,
      )
        .map(
          ([name, [w, h, alt]], i) =>
            `<button type="button" data-home-view="${name}" aria-label="${alt}" aria-pressed="${i === 0}">${picture(p, name)}</button>`,
        )
        .join(
          "",
        )}</div><p class="hp-media-note">Одна модель МСК · визуализации по фотографии аппарата</p></div><div class="hp-product-copy">${checkList(["Две высокие группы", `Бойлер ${s.boilerLitres} л из нержавеющей стали`, "Таймеры экстракции"], "hp-product-facts")}<p>МСК — рожковая кофемашина для приготовления эспрессо. Перед покупкой обсудим меню, пиковую нагрузку и условия подключения в вашей кофейне.</p><p>Прямые продажи — в Москве и Московской области. Комплектацию, поставку и необходимые работы согласуем для вашего объекта.</p><details open><summary>Краткие характеристики</summary><dl><div><dt>Экономайзер</dt><dd>Есть</dd></div><div><dt>Мощность ТЭНа</dt><dd>${s.heatingElementWatts} Вт</dd></div><div><dt>Габариты</dt><dd>${s.dimensionsMm.join(" × ")} мм</dd></div><div><dt>Масса</dt><dd>${s.weightKg} кг</dd></div></dl><p>Мощность указана для ТЭНа. Порядок осей габаритов — по паспорту.</p></details><div class="hp-links">${path(p, "kofemashina", "Цена, характеристики и комплектация МСК →", "purchase", "product")}${request("Обсудить покупку", "purchase", "button")}</div><p class="hp-demo-caption">Форма — предпросмотр без отправки.</p></div></div>`,
    ) +
    section(
      "distribution",
      "distribution",
      `<div class="hp-distribution-layout"><div><h2>Кофемашины МСК<br>для дистрибьюторов</h2><p>Приглашаем поставщиков кофейного оборудования, сервисные компании и поставщиков кофе с клиентами среди заведений.</p><p>Добавьте МСК в свой ассортимент. Обсудим первую партию для перепродажи, региональные продажи и организацию обслуживания.</p></div><div class="hp-distribution-terms"><p class="hp-distribution-price"><strong>${site.partnerPrice.replace(/^от\s*/i, "От ")}</strong><span>за машину в партии</span></p><p class="hp-price-note">Цена зависит от партии.<br>Условия согласуем индивидуально.</p></div></div><ol class="hp-distribution-topics"><li><span>01</span>Партия, цена и оплата</li><li><span>02</span>Регион и работа с клиентами</li><li><span>03</span>Запуск оборудования и сервис</li></ol><div class="hp-distribution-actions">${request("Обсудить партнёрство", "partnership", "button")}${path(p, "partneram", "Условия дистрибуции кофемашин МСК →", "partnership", "distribution")}<span class="hp-demo-caption">Форма — предпросмотр</span></div>`,
    ) +
    section(
      "service",
      "warranty",
      `<h2>Гарантия и сервис кофемашины МСК</h2><div class="hp-service-scenarios"><div class="hp-warranty-value"><strong>${site.warranty}</strong><span>Гарантия<br>на машину</span></div><div><h3>Кофейням Москвы и области</h3><p>Сервисная команда МСК находится в Москве. Условия установки, выезда и обслуживания согласуем для вашего адреса.</p></div><div><h3>Региональным партнёрам</h3><p>До первой поставки определим, кто выполняет запуск, принимает обращения и организует местное обслуживание.</p></div></div><p class="hp-service-note">Порядок гарантийного обращения и работы с деталями фиксируется в условиях сотрудничества. Распределение расходов согласуем отдельно.</p><div class="hp-links"><a href="${p}servis/">Гарантия и обслуживание МСК →</a><a href="${p}servis/#request" data-home-service>Обратиться в сервис →</a></div>`,
    ) +
    section(
      "assembly",
      "assembly",
      `<h2>Сборка МСК в России</h2><div class="hp-assembly-layout"><div><p>Кофемашина собирается в России из комплектующих китайского производства.</p><p>Изучите устройство машины, характеристики и информацию о сборке.</p><a class="hp-text-link" href="${p}proizvodstvo/">Как собирают кофемашину МСК →</a></div><figure><div class="hp-assembly-images"><button class="photo-button" type="button" aria-label="Увеличить панель управления">${picture(p, "controls")}</button><button class="photo-button" type="button" aria-label="Увеличить рабочую зону">${picture(p, "groups")}</button></div><figcaption>Корпус и рабочая зона МСК · визуализации по фото аппарата</figcaption></figure></div>`,
    ) +
    homeQuestions(p, site)
  );
}
function homeQuestions(p, site) {
  const s = site.specifications;
  const questions = [
    [
      "Сколько стоит купить МСК для кофейни?",
      `${site.retailPrice} за кофемашину. Комплектацию, сроки и стоимость поставки согласуем до заказа. Условия установки и выезда сервисной команды зависят от адреса.`,
      "kofemashina/#purchase-steps", "Цена и условия покупки МСК →",
    ],
    [
      "Подойдёт ли двухгруппная МСК вашей кофейне?",
      `У модели две высокие группы и бойлер ${s.boilerLitres} л. Для выбора важны меню, число бариста и нагрузка в пиковые часы. Обсудим эти условия перед заказом.`,
      "kofemashina/#specifications", "Характеристики и комплектация МСК →",
    ],
    [
      "Что учесть перед установкой?",
      `Габариты машины — ${s.dimensionsMm.join(" × ")} мм, масса — ${s.weightKg} кг. Мощность ТЭНа — ${s.heatingElementWatts} Вт. Порядок осей габаритов и требования к питанию, воде и сливу нужно уточнить по паспорту перед подготовкой стойки.`,
      "kofemashina/#installation", "Размеры и подключение кофемашины →",
    ],
    [
      "Можно ли продавать МСК в другом регионе?",
      `Приглашаем региональных дистрибьюторов. Партнёрская цена — ${site.partnerPrice} за машину в партии для перепродажи. Объём закупки, поставку и организацию местного сервиса обсуждаем индивидуально.`,
      "partneram/", "Партнёрство с МСК в вашем регионе →",
    ],
  ];
  return section("questions", "buying-questions", `<div class="hp-questions-heading"><h2>Перед покупкой кофемашины</h2><p>Цена, подбор и подготовка стойки — что обсудить до заказа МСК.</p></div><div class="hp-questions-list">${questions.map(([question, answer, route, label]) => `<div class="hp-question"><h3>${question}</h3><div><p>${answer}</p><a class="hp-text-link" href="${p}${route}">${label}</a></div></div>`).join("")}</div>`);
}
const field = (label, name, auto, type = "text") =>
  `<label class="hp-field-${name}"><span ${name === "city" ? "data-home-city-label" : ""}>${label}</span><input name="${name}" type="${type}" autocomplete="${auto}" ${["city", "contact"].includes(name) ? "required" : ""} aria-describedby="hp-error-${name}"><span class="error" id="hp-error-${name}" data-error="${name}"></span></label>`;
export function homeForm(p, site) {
  return (
    section(
      "request",
      "request",
      `<div class="hp-request-layout"><div><h2 id="request-title" tabindex="-1">Обсудим<br>вашу задачу</h2><p>Покупка для кофейни или продажи МСК в вашем регионе — выберите подходящий вариант.</p>${checkList(["Продукт и комплектация", "Условия покупки или партии", "Поставка и обслуживание"])}<aside class="form-intro hp-preview-notice"><strong>Предпросмотр формы</strong><p>Приём обращений не подключён. Данные не отправляются.</p></aside><p class="hp-service-entry"><a href="${p}servis/#request" data-home-service>Нужна помощь с машиной? В сервис →</a></p></div><form data-page="home" data-endpoint="${site.leadEndpoint || ""}" novalidate aria-labelledby="request-title"><input type="hidden" name="topic" value=""><input type="hidden" name="requestPage" value="home"><fieldset class="hp-scenarios" aria-describedby="hp-error-scenario"><legend>Что вас интересует?</legend><label><input type="radio" name="scenario" value="purchase"><span>Для своей кофейни</span></label><label><input type="radio" name="scenario" value="partnership"><span>Продажи в регионе</span></label><span class="error" id="hp-error-scenario" data-error="scenario"></span></fieldset><p class="hp-form-description" aria-live="polite">Выберите задачу — уточним поля и тему обращения.</p>${field("Компания *", "company", "organization")}${field("Город или населённый пункт *", "city", "address-level2")}<div class="hp-contact-method"><span id="hp-contact-method-label" class="hp-visually-hidden">Способ связи</span><div role="group" aria-labelledby="hp-contact-method-label"><button type="button" data-home-contact="phone" aria-pressed="true">Телефон</button><button type="button" data-home-contact="email" aria-pressed="false">Email</button></div><select name="contactMethod" hidden aria-label="Способ связи"><option value="phone">Телефон</option><option value="email">Email</option></select></div>${field("Контакт *", "contact", "tel", "tel")}${field("Имя — необязательно", "name", "name")}<label class="hp-field-message">Комментарий — необязательно<textarea name="message" rows="2" placeholder="Расскажите о вашей задаче" aria-describedby="hp-message-hint"></textarea><span id="hp-message-hint" class="hp-visually-hidden">Можно оставить вопрос до уточнения всех условий.</span></label><p class="hp-form-data">${icon("info")}<span>Предпросмотр. Данные не передаются.<br><button type="button" data-privacy>О данных формы</button></span></p><button class="button" type="submit">Проверить пример обращения</button><p class="form-status" role="status" tabindex="-1"></p></form></div>`,
    ) +
    section(
      "contacts",
      "contacts",
      `<h2>Свяжитесь с МСК</h2><div class="hp-contact-channels" aria-label="Каналы готовятся к подключению">${[
        ["phone", "Телефон МСК"],
        ["mail", "Email МСК"],
        ["telegram", "Мессенджеры"],
      ]
        .map(
          ([i, t]) =>
            `<div>${icon(i)}<span>${t}<small>Готовится к подключению</small></span></div>`,
        )
        .join(
          "",
        )}</div><div class="hp-contacts-bottom"><a class="hp-text-link" href="${p}kontakty/">Все контакты и схема проезда →</a><p>Рабочие контакты и адрес будут опубликованы после подтверждения.</p></div>`,
    )
  );
}
export function homeFooter(p, nav) {
  return `<footer class="hp-footer"><div class="container"><div class="hp-footer-top"><a class="brand" href="${p}" aria-label="МСК — главная"><img src="${p}brand/msk-logo.webp" width="800" height="180" alt="МСК — кофемашины"></a><nav aria-label="Навигация в подвале">${nav}</nav></div><div class="hp-footer-bottom"><span>© МСК, 2026</span><button type="button" data-privacy>О данных формы</button><p id="demo-info">Демонстрационный сайт. Изображения — визуализации. Рабочие контакты и приём обращений готовятся к подключению.</p></div></div></footer>`;
}
