const section = (kind, id, html) =>
  `<section class="hp-section hp-${kind}" id="${id}"><div class="container">${html}</div></section>`;
const request = (label, topic, kind = "hp-text-link") =>
  `<a class="${kind}" href="#request" data-home-request="${topic}">${label}</a>`;
const path = (p, route, label, topic, source, kind = "hp-text-link") =>
  `<a class="${kind}" href="${p}${route}/" data-home-path="${topic}" data-home-source="${source}">${label}</a>`;
const icon = (name) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${{ phone: '<path d="M5 3 2 6c1 8 8 15 16 16l3-3-5-5-3 2c-3-1-5-3-6-6l2-3Z"/>', mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m3 6 9 7 9-7"/>', telegram: '<path d="m2 10 20-8-4 20-7-6-4 3 1-7 11-7-9 10"/>', expand: '<path d="M14 3h7v7m0-7-8 8M10 21H3v-7m0 7 8-8"/>', info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7v1"/>' }[name] || ""}</svg>`;
const photos = {
  front: [1600, 1000, "Кофемашина МСК целиком"],
  controls: [1600, 900, "Панель управления МСК"],
  groups: [1200, 1000, "Две группы и манометр МСК"],
};
const picture = (p, name) =>
  `<img src="${p}images/home-reference/${name}.webp" srcset="${p}images/home-reference/${name}-800.webp 800w, ${p}images/home-reference/${name}.webp ${photos[name][0]}w" sizes="(max-width:800px) 90vw, 55vw" width="${photos[name][0]}" height="${photos[name][1]}" alt="${photos[name][2]} — визуализация" loading="lazy">`;
const checkList = (items, cls = "") =>
  `<ul class="hp-checks ${cls}">${items.map((t) => `<li>${t}</li>`).join("")}</ul>`;
export function homeHero(p, site) {
  return `<section class="hp-hero"><picture class="hp-hero-background" aria-hidden="true"><img src="${p}images/home-viewport/background.webp" srcset="${p}images/home-viewport/background-1920.webp 1920w, ${p}images/home-viewport/background.webp 3840w" sizes="100vw" width="3840" height="2160" alt="" fetchpriority="high"></picture><div class="container hp-hero-layout"><div class="hp-hero-upper"><div class="hp-hero-copy"><p class="eyebrow">Российская сборка</p><h1>Профессиональная<br>кофемашина МСК</h1><p class="hp-intro">Для кофеен Москвы и Московской области.<br>Для дистрибьюторов в регионах России.</p><p class="hp-key-facts">Две высокие группы <span>·</span> Бойлер 10 л <span>·</span> Гарантия 1 год</p></div><picture class="hp-hero-picture"><source media="(max-width:1000px)" srcset="${p}images/home-reference/front-800.webp 800w, ${p}images/home-reference/front.webp 1600w" width="1600" height="1000"><img src="${p}images/home-viewport/machine.webp" srcset="${p}images/home-viewport/machine-800.webp 800w, ${p}images/home-viewport/machine-1100.webp 1100w, ${p}images/home-viewport/machine.webp 1536w" sizes="(max-width:1000px) 90vw, (min-width:1920px) 860px, 48vw" width="1536" height="1024" alt="Кофемашина МСК — детальная визуализация по фото клиента" fetchpriority="high"></picture></div><div class="hp-offers" aria-label="Два способа сотрудничества"><article data-home-offer="purchase"><h2>Для своей кофейни</h2><p class="hp-offer-region">Москва и Московская область</p><div class="hp-offer-price"><strong>${site.retailPrice}</strong><span>за кофемашину</span></div><p class="hp-offer-note">Комплектация и условия покупки — в предложении.</p>${path(p, "kofemashina", "Характеристики и покупка →", "purchase", "hero", "button")}</article><article data-home-offer="partnership"><h2>Для продаж в регионе</h2><p class="hp-offer-region">Партнёрство по России</p><div class="hp-offer-price"><strong>От 200 000 ₽</strong><span>за единицу<br>в партии</span></div><p class="hp-offer-note">Цена зависит от партии. Условия индивидуальные.</p>${path(p, "partneram", "Условия партнёрства →", "partnership", "hero", "button")}</article></div></div></section>`;
}
export function homeContent(p, site) {
  const s = site.specifications;
  return (
    section(
      "product",
      "product",
      `<h2>Познакомьтесь с кофемашиной МСК</h2><div class="hp-product-layout"><div class="hp-gallery" aria-label="Изображения одной модели МСК"><div class="hp-gallery-frame"><button class="photo-button" type="button" aria-label="Увеличить выбранное изображение МСК">${picture(p, "front")}<span class="hp-expand">${icon("expand")}</span></button><button type="button" class="hp-gallery-arrow hp-prev" data-home-gallery-step="-1" aria-label="Предыдущее изображение">←</button><button type="button" class="hp-gallery-arrow hp-next" data-home-gallery-step="1" aria-label="Следующее изображение">→</button><span class="hp-gallery-count" aria-live="polite" aria-atomic="true">01 / 03</span></div><div class="hp-thumbs">${Object.entries(
        photos,
      )
        .map(
          ([name, [w, h, alt]], i) =>
            `<button type="button" data-home-view="${name}" aria-label="${alt}" aria-pressed="${i === 0}">${picture(p, name)}</button>`,
        )
        .join(
          "",
        )}</div><p class="hp-media-note">Одна модель МСК · визуализации по фотографии аппарата</p></div><div class="hp-product-copy">${checkList(["Две высокие группы", "Бойлер 10 л из нержавеющей стали", "Таймеры экстракции"], "hp-product-facts")}<p>Перед покупкой обсудим меню, пиковую нагрузку и условия подключения в вашей кофейне.</p><p>Комплектацию, поставку и необходимые работы согласуем для вашего объекта.</p><details open><summary>Краткие характеристики</summary><dl><div><dt>Экономайзер</dt><dd>Есть</dd></div><div><dt>Мощность ТЭНа</dt><dd>${s.heatingElementWatts} Вт</dd></div><div><dt>Габариты</dt><dd>${s.dimensionsMm.join(" × ")} мм</dd></div><div><dt>Масса</dt><dd>${s.weightKg} кг</dd></div></dl><p>Мощность указана для ТЭНа. Порядок осей габаритов — по паспорту.</p></details><div class="hp-links">${path(p, "kofemashina", "Все характеристики и комплектация →", "purchase", "product")}${request("Обсудить покупку", "purchase", "button")}</div><p class="hp-demo-caption">Форма — предпросмотр без отправки.</p></div></div>`,
    ) +
    section(
      "distribution",
      "distribution",
      `<div class="hp-distribution-layout"><div><h2>Развивайте продажи<br>МСК в своём регионе</h2><p>Приглашаем поставщиков кофейного оборудования, сервисные компании и поставщиков кофе с клиентами среди заведений.</p><p>Добавьте МСК в свой ассортимент. Обсудим первую партию, региональные продажи и организацию обслуживания.</p></div><div class="hp-distribution-terms"><p class="hp-distribution-price"><strong>От 200 000 ₽</strong><span>за машину в партии</span></p><p class="hp-price-note">Цена зависит от партии.<br>Условия согласуем индивидуально.</p></div></div><ol class="hp-distribution-topics"><li><span>01</span>Партия, цена и оплата</li><li><span>02</span>Регион и работа с клиентами</li><li><span>03</span>Запуск оборудования и сервис</li></ol><div class="hp-distribution-actions">${request("Обсудить партнёрство", "partnership", "button")}${path(p, "partneram", "Партнёрская программа →", "partnership", "distribution")}<span class="hp-demo-caption">Форма — предпросмотр</span></div>`,
    ) +
    section(
      "service",
      "warranty",
      `<h2>Гарантия и обслуживание</h2><div class="hp-service-scenarios"><div class="hp-warranty-value"><strong>1 год</strong><span>Гарантия<br>на машину</span></div><div><h3>Кофейням Москвы и области</h3><p>Сервисная команда МСК находится в Москве. Условия установки, выезда и обслуживания согласуем для вашего адреса.</p></div><div><h3>Региональным партнёрам</h3><p>До первой поставки определим, кто выполняет запуск, принимает обращения и организует местное обслуживание.</p></div></div><p class="hp-service-note">Порядок гарантийного обращения и работы с деталями фиксируется в условиях сотрудничества. Распределение расходов согласуем отдельно.</p><div class="hp-links"><a href="${p}servis/">Гарантия и обслуживание →</a><a href="${p}servis/#request" data-home-service>Обратиться в сервис →</a></div>`,
    ) +
    section(
      "assembly",
      "assembly",
      `<h2>Сборка МСК в России</h2><div class="hp-assembly-layout"><div><p>Кофемашина собирается в России из комплектующих китайского производства.</p><p>Изучите устройство машины, характеристики и информацию о сборке.</p><a class="hp-text-link" href="${p}proizvodstvo/">Подробнее о сборке МСК →</a></div><figure><div class="hp-assembly-images"><button class="photo-button" type="button" aria-label="Увеличить панель управления">${picture(p, "controls")}</button><button class="photo-button" type="button" aria-label="Увеличить рабочую зону">${picture(p, "groups")}</button></div><figcaption>Корпус и рабочая зона МСК · визуализации по фото аппарата</figcaption></figure></div>`,
    )
  );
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
