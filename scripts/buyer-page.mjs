const icon = (name) => {
  const paths = {
    cube: '<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10"/>',
    bolt: '<path d="m14 2-9 12h7l-2 8 9-13h-7z"/>',
    water: '<path d="M12 2S4 12 4 16a8 8 0 0 0 16 0c0-4-8-14-8-14Z"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7v1"/>',
    download: '<path d="M12 2v14m-6-6 6 6 6-6M3 20h18"/>',
    file: '<path d="M5 2h10l4 4v16H5zM14 2v6h5M8 12h8M8 16h8"/>',
    arrow: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
    play: '<path d="m8 4 13 8-13 8z"/>',
    expand: '<path d="M14 3h7v7m0-7-8 8M10 21H3v-7m0 7 8-8"/>',
  };
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.arrow}</svg>`;
};
const cta = (
  text = "Получить предложение",
  context = "purchase",
  kind = "button",
) =>
  `<a class="${kind}" href="#request" data-buyer-cta="${context}">${text}</a>`;
const image = (name, p, alt, extra = "") =>
  `<img src="${p}images/msk-v2/${name}.webp" srcset="${p}images/msk-v2/${name}-800.webp 800w, ${p}images/msk-v2/${name}.webp 1800w" sizes="(max-width:800px) 90vw, 55vw" width="1800" height="1350" alt="${alt}" loading="lazy" ${extra}>`;
const section = (cls, id, body) =>
  `<section class="bp-section ${cls}" id="${id}"><div class="container">${body}</div></section>`;
const specs = (items) =>
  `<dl class="bp-specs">${items.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>`;
export function buyerHero(p, site) {
  return `<nav class="bp-breadcrumb" aria-label="Хлебные крошки"><ol class="container"><li><a href="${p}">Главная</a></li><li aria-current="page"><span aria-hidden="true">/</span> Кофемашина МСК</li></ol></nav><section class="bp-hero"><picture><source media="(max-width:1000px)" srcset="${p}images/msk-v2/machine-front-800.webp 800w, ${p}images/msk-v2/machine-front.webp 1800w" sizes="100vw" width="1800" height="1350"><img src="${p}images/msk-v2/hero.webp" srcset="${p}images/msk-v2/hero-1280.webp 1280w, ${p}images/msk-v2/hero.webp 2400w" sizes="100vw" width="2400" height="1100" alt="Двухгруппная рожковая кофемашина МСК — визуализация по фотографии аппарата" fetchpriority="high"></picture><div class="container"><div class="bp-hero-copy"><p class="eyebrow">Рожковая · Сборка в России</p><h1>Профессиональная<br>кофемашина МСК<br>для кофейни</h1><p class="bp-key-facts">2 высокие группы · Бойлер ${site.specifications.boilerLitres} л · ТЭН ${site.specifications.heatingElementWatts} Вт</p><p class="bp-hero-intro">Обсудим вашу нагрузку,<br>подключение и условия поставки.</p><div class="bp-price-row"><strong>${site.retailPrice}</strong><span>Гарантия ${site.warranty}</span></div><div class="bp-hero-actions">${cta()}<a href="#specifications">Посмотреть характеристики →</a></div><p class="bp-hero-caption">Продажи в Москве и Московской области.<br>Условия поставки согласуем до заказа.</p></div></div></section><nav class="bp-subnav" aria-label="Разделы страницы"><div class="container">${[
    ["suitability", "Для кофейни"],
    ["work", "Машина в деталях"],
    ["installation", "Подключение"],
    ["purchase-steps", "Цена и комплектация"],
    ["warranty", "Гарантия"],
    ["buyer-questions", "Вопросы"],
  ]
    .map(([id, t]) => `<a href="#${id}">${t}</a>`)
    .join("")}</div></nav>`;
}
export function dimensionFigure(p) {
  return `<figure class="bp-dimension-figure"><div class="bp-dimension-canvas">${image("machine-front", p, "МСК: размерная иллюстрация по фото клиента")}<svg class="bp-arrows" viewBox="0 0 760 640" aria-hidden="true"><defs><marker id="dim-arrow" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto-start-reverse"><path d="M0 0 7 3.5 0 7 2 3.5Z" fill="currentColor"/></marker></defs><g stroke="currentColor" stroke-width="1.5" fill="none"><path d="M105 110v385" marker-start="url(#dim-arrow)" marker-end="url(#dim-arrow)"/><path d="M85 110h95M85 495h65M150 495v70M600 510v55M155 550h440" marker-start="none"/><path d="M160 550h430" marker-start="url(#dim-arrow)" marker-end="url(#dim-arrow)"/><path d="m615 545 90-98" marker-start="url(#dim-arrow)" marker-end="url(#dim-arrow)"/></g></svg><span class="bp-dim-height">Высота<br><strong>495 мм</strong></span><span class="bp-dim-width">Ширина <strong>625 мм</strong></span><span class="bp-dim-depth">Глубина<br><strong>425 мм</strong></span><span class="bp-dim-mass">Масса 46 кг</span></div></figure>`;
}
export function buyerContent(p, site) {
  const s = site.specifications;
  return (
    section(
      "bp-fit",
      "suitability",
      `<div class="bp-fit-layout"><div><h2>Подойдёт ли МСК<br>вашей кофейне?</h2><p>МСК — двухгруппная рожковая кофемашина для работы бариста и приготовления эспрессо. При выборе обсудим меню, пиковые заказы и организацию стойки вашей кофейни.</p>${cta("Обсудить нагрузку моей кофейни →", "purchase", "bp-text-link")}</div><ol class="bp-fit-list">${[
        [
          "Пиковые заказы",
          "Сколько напитков нужно приготовить в самый загруженный час.",
        ],
        [
          "Молочное меню",
          "Доля капучино и латте, объём чашек и последовательность заказов.",
        ],
        [
          "Работа бариста",
          "Количество сотрудников, кофемолка и свободное место за стойкой.",
        ],
      ]
        .map(
          ([a, b], i) =>
            `<li><span>0${i + 1}</span><h3>${a}</h3><p>${b}</p></li>`,
        )
        .join("")}</ol></div>`,
    ) +
    section(
      "bp-work",
      "work",
      `<p class="eyebrow">Рассмотрите машину</p><h2>Двухгруппная МСК в деталях</h2><div class="bp-work-layout"><div class="bp-carousel" aria-label="Ракурсы одной кофемашины"><div class="bp-main-photo"><button class="photo-button" type="button" aria-label="Увеличить изображение">${image("machine-front", p, "Двухгруппная рожковая кофемашина МСК спереди — визуализация")}</button><button type="button" class="bp-expand" data-gallery-expand aria-label="Увеличить выбранный ракурс">${icon("expand")}</button><button type="button" class="bp-prev" data-gallery-step="-1" aria-label="Предыдущий ракурс">←</button><button type="button" class="bp-next" data-gallery-step="1" aria-label="Следующий ракурс">→</button><span class="bp-counter" aria-live="polite">01 / 03</span></div><div class="bp-thumbs">${[
        ["machine-front", "Вид спереди"],
        ["machine-side", "Вид сбоку"],
        ["machine-rear", "Вид сзади"],
      ]
        .map(
          ([n, a], i) =>
            `<button type="button" data-gallery-image="${n}" data-gallery-alt="${a} кофемашины МСК — визуализация" aria-label="${a}" aria-pressed="${i === 0}">${image(n, p, `${a} кофемашины МСК — визуализация`)}</button>`,
        )
        .join(
          "",
        )}</div><p class="bp-media-note">Визуализации по фотографии вашей МСК. Ракурсы переключаются вручную.</p></div><div class="bp-work-details"><div class="bp-demo-card"><img src="${p}images/cl2-steam.webp" width="1448" height="1086" loading="lazy" alt="Рабочая зона МСК — визуализация"><div><span class="bp-play">${icon("play")}</span>${cta("Запросить демонстрацию →", "specifications", "bp-demo-link")}<small>Видео пока не опубликовано</small></div></div><div class="bp-detail-row"><img src="${p}images/cl2-controls-720.webp" width="720" height="540" loading="lazy" alt="Панель управления МСК — визуализация"><div><h3>Таймеры экстракции</h3><p>Контроль времени приготовления эспрессо.</p></div></div><div class="bp-detail-row">${image("machine-front", p, "Две высокие группы МСК")}<div><h3>Две высокие группы</h3><p>Рабочая зона для приготовления напитков.</p></div></div></div></div><div id="specifications" class="bp-specification"><p class="eyebrow">Характеристики МСК</p><h2>Характеристики кофемашины МСК</h2><div class="bp-spec-columns">${specs(
        [
          ["Группы", `${s.groups} высокие`],
          ["Объём бойлера", `${s.boilerLitres} л`],
          ["Материал бойлера", s.boilerMaterial],
          ["Таймеры экстракции", "Есть"],
        ],
      )}${specs([
        ["Экономайзер", "Есть"],
        ["Мощность ТЭНа", `${s.heatingElementWatts} Вт`],
        ["Габариты", `${s.dimensionsMm.join(" × ")} мм`],
        ["Масса", `${s.weightKg} кг`],
      ])}</div><p class="bp-spec-note">Мощность указана для ТЭНа. Порядок осей габаритов и параметры подключения уточняются по паспорту.</p><p class="bp-origin">Сборка в России из комплектующих китайского производства. <a href="${p}proizvodstvo/">О конструкции и сборке МСК →</a></p><div class="bp-document-row"><a class="bp-outline" href="${p}documents/msk-specifications.pdf" download>${icon("file")}Характеристики · PDF ${icon("download")}</a>${cta(`${icon("file")}Запросить руководство →`, "specifications", "bp-outline")}</div></div>`,
    ) +
    section(
      "bp-installation",
      "installation",
      `<h2>Подготовьте место для МСК</h2><div class="bp-installation-layout">${dimensionFigure(p)}<div class="bp-installation-notes">${[
        [
          "cube",
          "Место на стойке",
          "Предусмотрите свободный доступ к машине для обслуживания.",
        ],
        [
          "bolt",
          "Электроподключение",
          "ТЭН 3500 Вт. Параметры подключения — по паспорту.",
        ],
        [
          "water",
          "Вода и слив",
          "Требования к воде и подключению согласуются отдельно.",
        ],
      ]
        .map(
          ([i, a, b]) =>
            `<div class="bp-install-row">${icon(i)}<div><h3>${a}</h3><p>${b}</p></div></div>`,
        )
        .join(
          "",
        )}<div class="bp-install-alert">${icon("info")}<strong>Условия установки уточняются<br>для вашего объекта.</strong></div><a class="bp-outline" href="${p}documents/msk-installation-demo.pdf" download>${icon("download")}Скачать размерную схему</a><p class="bp-installation-contact">${cta("Уточнить подключение →", "installation", "bp-text-link")}</p></div></div><p class="bp-dimension-note">Порядок размеров по осям принят для макета. Требует подтверждения по паспорту. Размерная иллюстрация — не схема электроподключения.</p>`,
    ) +
    section(
      "bp-purchase",
      "purchase-steps",
      `<h2>Цена и комплектация МСК</h2><div class="bp-purchase-layout"><div class="bp-purchase-card"><div><strong>${site.retailPrice}</strong><span class="bp-warranty-badge">Гарантия ${site.warranty}</span>${cta()}</div>${image("machine-front", p, "Кофемашина МСК")}</div><div><div class="bp-package-columns"><div><h3>Состав предложения</h3><ul class="bp-check-list"><li>Кофемашина МСК</li><li>Принадлежности — по комплектации</li><li>Документы на поставку</li></ul></div><div><h3>Согласуем отдельно</h3><ul class="bp-plus-list"><li>Кофемолка и водоподготовка</li><li>Доставка и логистика</li><li>Подключение, запуск и обучение</li></ul></div></div><h3 class="bp-purchase-subtitle">Этапы покупки</h3><ol class="bp-purchase-steps">${[
        [
          "Задача и предложение",
          "Обсуждаем задачи, меню и особенности вашей точки.",
        ],
        [
          "Комплектация и оплата",
          "Согласуем состав поставки и условия оплаты.",
        ],
        ["Поставка и запуск", "Согласуем получение машины и порядок запуска."],
      ]
        .map(
          ([a, b], i) =>
            `<li><span>0${i + 1}</span><div><h4>${a}</h4><p>${b}</p></div></li>`,
        )
        .join(
          "",
        )}</ol><p class="bp-purchase-note">Наличие, срок поставки и состав работ фиксируем в предложении.</p></div></div>`,
    ) +
    section(
      "bp-service",
      "warranty",
      `<div class="bp-service-layout"><div class="bp-service-year"><p class="eyebrow">Гарантия на машину</p><strong>${site.warranty}</strong></div><div class="bp-service-description"><h2>Гарантия и сервис МСК</h2><p>Сервисная команда МСК находится в Москве. Условия установки, выезда и обслуживания согласуем для вашего адреса в Москве и Московской области.</p><a href="${p}servis/#warranty">Условия гарантии МСК →</a><a class="bp-text-link" href="${p}servis/#care">Уход за кофемашиной МСК →</a></div><div><ol class="bp-service-steps">${[
        ["Обращение", "Сообщите модель и опишите вопрос."],
        ["Диагностика", "Согласуем проверку и дальнейшие действия."],
        ["Обслуживание", "Работы — по условиям гарантии и договорённости."],
      ]
        .map(
          ([a, b], i) =>
            `<li><span>0${i + 1}</span><h3>${a}</h3><p>${b}</p></li>`,
        )
        .join(
          "",
        )}</ol><p class="bp-service-note">Ежедневный уход и плановое обслуживание — по инструкции.</p></div></div>`,
    ) +
    buyerQuestions(site)
  );
}
function buyerQuestions(site) {
  const rows = [
    [
      `Что входит в цену ${site.retailPrice}?`,
      "Указана цена кофемашины МСК. Состав принадлежностей и документов фиксируем в предложении. Кофемолку, водоподготовку, доставку, подключение, запуск и обучение согласуем отдельно.",
      '<a class="bp-text-link" href="#purchase-steps">Состав поставки и этапы покупки →</a>',
    ],
    [
      "Есть ли МСК в наличии и когда возможна поставка?",
      "Наличие машины, срок получения и условия оплаты подтверждаем в предложении до заказа. Сообщите плановую дату открытия или замены оборудования, чтобы обсудить поставку для вашей кофейни.",
      cta("Уточнить наличие и срок поставки →", "purchase", "bp-text-link"),
    ],
    [
      "Сколько чашек в час готовит МСК?",
      "Показатель в чашках в час требует подтверждения испытаниями. Для подбора укажите меню, пиковое число заказов, долю молочных напитков и количество бариста. Обсудим вашу нагрузку перед заказом.",
      cta("Обсудить нагрузку кофейни →", "purchase", "bp-text-link"),
    ],
    [
      "Подойдёт ли питание 220 В?",
      `Для МСК указана мощность ТЭНа ${site.specifications.heatingElementWatts} Вт. Напряжение, число фаз и требования к электролинии уточняем по паспорту конкретной поставки. Согласуйте параметры подключения перед подготовкой стойки.`,
      cta("Уточнить подключение МСК →", "installation", "bp-text-link"),
    ],
  ];
  return section("bp-questions", "buyer-questions", `<div class="bp-questions-heading"><h2>Вопросы о покупке МСК</h2><p>Что уточнить до заказа машины и подготовки кофейной стойки.</p></div><div class="bp-questions-list">${rows.map(([question, answer, link]) => `<div class="bp-question"><h3>${question}</h3><div><p>${answer}</p>${link}</div></div>`).join("")}</div>`);
}
export function buyerForm() {
  return `<section id="request" class="bp-section bp-request"><div class="container bp-request-layout"><div><h2 id="request-title" tabindex="-1">Обсудим МСК<br>для вашей кофейни</h2><p>Запросите комплектацию, условия<br>поставки и подключения для вашей точки.</p><ul class="bp-check-list"><li>Состав предложения</li><li>Требования к установке</li><li>Условия обслуживания</li></ul><p class="bp-contact-pending">Рабочие контакты готовятся к подключению.</p></div><form novalidate data-page="kofemashina" aria-labelledby="request-title"><input type="hidden" name="requestPage" value="kofemashina"><input type="hidden" name="topic" value="purchase"><input type="hidden" name="requestContext" value="purchase"><div class="bp-contact-tabs" role="group" aria-label="Способ связи"><button type="button" data-contact-type="phone" aria-pressed="true">Телефон</button><button type="button" data-contact-type="email" aria-pressed="false">Email</button></div><label class="bp-hidden">Способ связи<select name="contactMethod"><option value="phone">Телефон</option><option value="email">Email</option></select></label><label class="bp-form-contact"><span data-contact-label>Контакт *</span><input name="contact" type="tel" autocomplete="tel" required aria-describedby="contact-hint error-contact" placeholder="+7 (___) ___-__-__"><span id="contact-hint" class="bp-hidden">Телефон или Email — обязательное поле.</span><span class="error" id="error-contact" data-error="contact"></span></label><label>Имя<input name="name" autocomplete="given-name"></label><label>Город<input name="city" autocomplete="address-level2"></label><label class="bp-form-comment">Комментарий<textarea name="message" rows="3" placeholder="Пиковые заказы, молочные напитки, дата открытия или ваш вопрос"></textarea><span class="error" data-error="message"></span></label><p class="buyer-context" aria-live="polite">Запрос: покупка МСК</p><p class="form-intro bp-form-demo">Демонстрационная форма. Данные не отправляются. <button type="button" data-privacy>О данных формы</button></p><button class="button" type="submit">Получить предложение</button><p class="form-status" role="status" tabindex="-1"></p></form></div></section>`;
}
export function buyerFooter(p, nav) {
  return `<footer class="bp-footer"><div class="container"><div class="bp-footer-top"><a class="brand" href="${p}" aria-label="МСК — главная"><img src="${p}brand/msk-logo.webp" width="800" height="180" alt="МСК — кофемашины"></a><nav aria-label="Навигация в подвале">${nav}</nav><div class="bp-footer-contact"><strong>Связаться с МСК</strong><a href="${p}kontakty/">Выбрать тему обращения →</a></div></div><div class="bp-footer-bottom"><span>© МСК, 2026</span><button type="button" data-privacy>О данных формы</button><p id="demo-info">Демонстрационный сайт. Изображения — визуализации. Комплектация и условия поставки согласуются в предложении.</p></div></div></footer>`;
}
