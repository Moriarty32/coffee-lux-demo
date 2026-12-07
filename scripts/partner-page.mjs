const cta = (
  label = "Обсудить партнёрские условия",
  context = "partnership",
  kind = "button",
) =>
  `<a class="${kind}" href="#request" data-partner-cta="${context}">${label}</a>`;
const section = (kind, id, html) =>
  `<section class="pt-section pt-${kind}" id="${id}"><div class="container">${html}</div></section>`;
const views = [
  ["machine-front", "Кофемашина МСК целиком", 1600, 1000],
  ["machine-controls", "Панель управления МСК", 1448, 1086],
  ["machine-workzone", "Рабочая зона и паровой кран МСК", 1448, 1086],
];
const image = ([name, alt, width, height], p) =>
  `<img src="${p}images/partners-v2/${name}.webp" srcset="${p}images/partners-v2/${name}-800.webp 800w, ${p}images/partners-v2/${name}.webp ${width}w" sizes="(max-width:800px) 90vw, 55vw" width="${width}" height="${height}" alt="${alt} — визуализация" loading="lazy">`;
const pairs = (items) =>
  `<dl class="pt-pairs">${items.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>`;
const checks = (items, cls = "") =>
  `<ul class="pt-checks ${cls}">${items.map((x) => `<li>${x}</li>`).join("")}</ul>`;
const partnerAmount = (site) => site.partnerPrice.replace(/^от\s*/i, "От ").replace(/\s/g, "&nbsp;");
export function partnerHero(p, site) {
  return `<nav class="pt-breadcrumbs" aria-label="Хлебные крошки"><ol class="container"><li><a href="${p}">Главная</a></li><li aria-current="page"><span aria-hidden="true">/</span> Партнёрам</li></ol></nav><section class="pt-hero"><picture><source media="(max-width:1100px)" srcset="${p}images/partners-v2/machine-front-800.webp 800w, ${p}images/partners-v2/machine-front.webp 1600w" sizes="100vw" width="1600" height="1000"><img src="${p}images/partners-v2/hero.webp" srcset="${p}images/partners-v2/hero-1280.webp 1280w, ${p}images/partners-v2/hero.webp 2400w" sizes="100vw" width="2400" height="1150" alt="Профессиональная рожковая кофемашина МСК на стойке — предметная визуализация" fetchpriority="high"></picture><div class="container"><div class="pt-hero-copy"><p class="eyebrow">Дистрибьюторам и региональным партнёрам</p><h1>Развивайте продажи <br>кофемашин МСК <br>в своём регионе</h1><p class="pt-intro">Двухгруппная рожковая кофемашина МСК российской сборки для региональных продаж.</p><div class="pt-hero-price"><strong>${partnerAmount(site)}</strong><span>за кофемашину<br>в партии</span></div><p class="pt-price-condition">Партия для перепродажи. Цена зависит от объёма; условия согласуем индивидуально.</p><div class="pt-hero-actions">${cta()}<a href="#partner-product" data-partner-interest="product">Изучить кофемашину ↓</a></div><p class="pt-fact-note">Российская сборка <span>·</span> Гарантия ${site.warranty}</p></div></div></section><div class="pt-benefits"><div class="container">${[
    ["Дополните ассортимент", "Предлагайте МСК вашим клиентам"],
    ["Согласуйте первую партию", "Объём, оплата и поставка под вашу задачу"],
    ["Общайтесь напрямую", "Обсуждайте условия с командой МСК"],
  ]
    .map(([a, b]) => `<div><h2>${a}</h2><p>${b}</p></div>`)
    .join("")}</div></div>`;
}
export function partnerContent(p, site) {
  const s = site.specifications;
  return (
    section(
      "product",
      "partner-product",
      `<div class="pt-product-heading"><p class="eyebrow">Продукт для вашего бизнеса</p><h2>Кофемашина МСК для вашего ассортимента</h2><p>Одна профессиональная рожковая модель для кофеен: изучите конструкцию, комплектацию и условия поставки.</p></div><div class="pt-product-layout"><div class="pt-gallery" aria-label="Изображения одной кофемашины"><div class="pt-gallery-frame"><button type="button" class="photo-button" aria-label="Увеличить изображение">${image(views[0], p)}<span class="pt-expand" aria-hidden="true">⤢</span></button><button type="button" class="pt-gallery-arrow pt-prev" data-gallery-direction="-1" aria-label="Предыдущее изображение">←</button><button type="button" class="pt-gallery-arrow pt-next" data-gallery-direction="1" aria-label="Следующее изображение">→</button><span class="pt-gallery-count" aria-live="polite" aria-atomic="true">01 / 03</span></div><div class="pt-thumbs">${views.map((v, i) => `<button type="button" data-partner-view="${v[0]}" data-view-width="${v[2]}" data-view-height="${v[3]}" data-view-alt="${v[1]} — визуализация" aria-label="${v[1]}" aria-pressed="${i === 0}">${image(v, p)}</button>`).join("")}</div><p class="pt-media-note">Изображения — визуализации по фотографии МСК.</p></div><div class="pt-product-copy">${checks(["Две высокие группы", `Бойлер ${s.boilerLitres} л · нержавеющая сталь`, "Таймеры экстракции", "Экономайзер"], "pt-product-features")}${pairs(
        [
          ["Мощность ТЭНа", `${s.heatingElementWatts} Вт`],
          ["Габариты", `${s.dimensionsMm.join(" × ")} мм`],
          ["Масса", `${s.weightKg} кг`],
        ],
      )}<p class="pt-small">Порядок осей габаритов — по паспорту. Российская сборка, комплектующие из Китая.</p><div class="pt-links"><a href="${p}kofemashina/" data-partner-interest="product">Характеристики и комплектация МСК →</a><a href="${p}proizvodstvo/">Сборка МСК в России →</a>${cta("Запросить технические материалы →", "materials", "pt-text-link")}</div></div></div>`,
    ) +
    section(
      "commercial",
      "partner-terms",
      `<h2>Партнёрская цена и закупка партии</h2><div class="pt-commercial-layout"><div><p class="pt-commercial-price">${partnerAmount(site)}</p><p class="pt-commercial-unit">за единицу в партии для перепродажи</p><p>Итоговая цена зависит от партии.</p>${cta("Обсудить партию и условия", "batch")}</div><div>${pairs(
        [
          ["Розничный ориентир", site.retailPrice],
          ["Первая партия", "Количество машин согласуем до заказа"],
          ["Оплата", "Обсуждается для вашего заказа"],
          ["Поставка", "Срок и доставка — в предложении"],
          ["Работа в регионе", "Продажи и сервис согласуем отдельно"],
        ],
      )}<p class="pt-small">В предложении укажем комплектацию, состав цены и условия доставки. Розничный ориентир не устанавливает обязательную цену перепродажи.</p></div></div><p class="pt-direct-sales">Обсудим порядок работы с обращениями клиентов из вашего региона и прямыми продажами МСК.</p><details open><summary>Можно ли закрепить регион?</summary><p>Территориальные условия согласуются отдельно. Заявка не закрепляет регион за компанией.</p></details>`,
    ) +
    section(
      "service",
      "partner-service",
      `<h2>Продажи МСК и сервис в регионе</h2><p class="pt-service-lead">До первой поставки определим, кто отвечает за запуск машины и обращения клиента.</p><div class="pt-service-intro"><div><span>Гарантия на машину</span><strong>${site.warranty}</strong></div><div><h3>Сервис МСК — Москва</h3><p>Региональное обслуживание —<br>по согласованной схеме.</p></div></div><div class="pt-role-columns"><div><h3>МСК</h3>${checks(["Продукт и технические данные", "Согласование партии и поставки", "Взаимодействие по гарантии"])}</div><div><h3>Региональный партнёр</h3>${checks(["Работа с клиентами региона", "Презентация кофемашины", "Организация запуска и обслуживания"])}</div></div><p class="pt-small pt-scheme-note">Рабочую схему согласуем до закупки.</p><h3>Что определим до первой поставки</h3>${checks(["Установка и передача инструкции", "Приём обращений и диагностика", "Запрос деталей и технической помощи", "Работа инженера, выезд и перевозка"], "pt-service-checks")}<details open><summary>Когда начинается гарантия?</summary><p>Гарантия — ${site.warranty}. Начало срока и порядок обращений фиксируются в условиях поставки.</p></details><p class="pt-service-materials">Обсудим материалы для продаж и техническую подготовку вашей команды.</p><div class="pt-links"><a href="${p}servis/#dealer-service" data-partner-interest="service">Сервис и поддержка дилеров МСК →</a>${cta("Обсудить сервис в регионе →", "service", "pt-text-link")}</div>`,
    ) +
    section(
      "profiles",
      "profiles",
      `<h2>Кого приглашаем к дистрибуции МСК</h2><div class="pt-profile-columns">${[
        [
          "Поставщики оборудования",
          "Дополните ассортимент для действующих и новых клиентов.",
        ],
        [
          "Сервисные компании",
          "Развивайте продажи вместе с региональным обслуживанием.",
        ],
        [
          "Обжарщики и поставщики кофе",
          "Предлагайте оборудование клиентам кофейного бизнеса.",
        ],
      ]
        .map(
          ([a, b], i) =>
            `<div><span aria-hidden="true">0${i + 1}</span><div><h3>${a}</h3><p>${b}</p></div></div>`,
        )
        .join(
          "",
        )}</div><p class="pt-profile-note">Нам важно понимать ваших клиентов, территорию работы и способ организовать обслуживание.</p>`,
    ) +
    section(
      "steps",
      "negotiations",
      `<h2>Как обсудить дистрибуцию МСК</h2><ol class="pt-step-list">${[
        ["Познакомимся", "Компания, регион и клиенты"],
        ["Обсудим условия", "Продукт, партия, поставка и сервис"],
        ["Согласуем предложение", "Цена, состав партии и порядок работы"],
      ]
        .map(
          ([a, b], i) =>
            `<li><span>0${i + 1}</span><div><h3>${a}</h3><p>${b}</p></div></li>`,
        )
        .join(
          "",
        )}</ol><p class="pt-negotiation-result"><svg width="25" height="28" viewBox="0 0 25 28" fill="none" aria-hidden="true"><path d="M4 26V3C10-2 15 8 22 3V17C15 22 10 12 4 17" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg><span>Результат переговоров — предложение по партии, цене, поставке и обслуживанию.</span></p>`,
    ) +
    partnerQuestions(p, site)
  );
}
function partnerQuestions(p, site) {
  const rows = [
    [
      "Сколько кофемашин нужно в первой партии?",
      "Минимальное количество машин и состав партии обсуждаем до заказа. Укажите предполагаемый объём: точную цену и условия закупки согласуем в предложении.",
      cta("Обсудить первую партию →", "batch", "pt-text-link"),
    ],
    [
      `Цена ${partnerAmount(site).replace(/^От/, "от")} относится к одной машине?`,
      "Это ориентир за единицу в партии для перепродажи. Итоговая цена зависит от партии; комплектацию, состав цены и доставку согласуем отдельно. Для своей кофейни есть отдельный маршрут покупки.",
      `<a class="pt-text-link" href="${p}kofemashina/">Покупка МСК для своей кофейни →</a>`,
    ],
    [
      "Нужен ли собственный сервис для сотрудничества?",
      "Расскажите, как планируете организовать запуск и обслуживание: свои специалисты, подрядчик или вариант для обсуждения. Роли, диагностику, детали и сервисные расходы согласуем до первой поставки.",
      cta("Обсудить сервис в моём регионе →", "service", "pt-text-link"),
    ],
    [
      "Можно ли получить материалы и посмотреть МСК?",
      "Уточните, какие технические сведения нужны вашей команде. Доступность материалов и формат демонстрации машины согласуются отдельно. Изображения на странице — предметные визуализации.",
      cta("Уточнить технические материалы МСК →", "materials", "pt-text-link"),
    ],
  ];
  return section("questions", "partner-questions", `<div class="pt-questions-heading"><h2>Вопросы о партнёрстве с МСК</h2><p>Первая партия, цена и организация работы в регионе.</p></div><div class="pt-questions-list">${rows.map(([question, answer, link]) => `<div class="pt-question"><h3>${question}</h3><div><p>${answer}</p>${link}</div></div>`).join("")}</div>`);
}
export function partnerForm(site) {
  return `<section class="pt-section pt-request" id="request"><div class="container pt-request-layout"><div><h2 id="request-title" tabindex="-1">Обсудим МСК <br>для вашего региона</h2><p>Расскажите о компании и оставьте удобный контакт. Обсудим закупку и формат работы.</p>${checks(["Продукт и партия", "Оплата и поставка", "Региональный сервис"])}<aside class="form-intro pt-preview-notice"><strong>Предпросмотр формы</strong><p>Приём обращений пока не подключён. Можно проверить заполнение на примерах; данные не отправляются.</p></aside></div><form data-page="partneram" data-endpoint="${site.leadEndpoint || ""}" novalidate aria-labelledby="request-title"><input type="hidden" name="topic" value="partnership"><input type="hidden" name="requestContext" value="partnership"><input type="hidden" name="requestPage" value="partneram">${field("Компания *", "company", true)}${field("Город или регион *", "city", true)}<div class="pt-contact-tabs" role="group" aria-label="Способ связи"><button type="button" data-contact-type="phone" aria-pressed="true">Телефон</button><button type="button" data-contact-type="email" aria-pressed="false">Email</button></div><label hidden>Способ связи<select name="contactMethod"><option value="phone">Телефон</option><option value="email">Email</option></select></label>${field("Контакт *", "contact", true, "tel")}<label>Профиль компании<select name="profile"><option value="">Выберите направление</option><option>Поставщик оборудования</option><option>Сервисная компания</option><option>Обжарщик или поставщик кофе</option><option>Другое</option></select></label><label>Как организован сервис<select name="serviceSetup"><option value="">Свои специалисты / подрядчик / обсудим</option><option>Свои специалисты</option><option>Работаем с подрядчиком</option><option>Хотим обсудить</option></select></label><label class="pt-comment">Комментарий — необязательно<textarea name="message" rows="2" placeholder="Партия, клиенты и ваши вопросы"></textarea><span class="error" data-error="message"></span></label><p class="pt-form-context" aria-live="polite">Тема: партнёрские условия</p><p class="pt-form-data">Данные не передаются. <button type="button" data-privacy>О данных формы</button></p><button class="button" type="submit">Обсудить условия сотрудничества</button><p class="pt-status-note">Обращение — начало переговоров. Статус и территория определяются отдельным соглашением.</p><p class="form-status" role="status" tabindex="-1"></p></form></div></section>`;
}
function field(label, name, required, type = "text") {
  return `<label class="pt-field-${name}">${label}<input name="${name}" type="${type}" ${required ? "required" : ""} ${name === "contact" ? 'autocomplete="tel"' : name === "company" ? 'autocomplete="organization"' : 'autocomplete="address-level2"'} aria-describedby="pt-error-${name}"><span class="error" id="pt-error-${name}" data-error="${name}"></span></label>`;
}
export function partnerFooter(p, nav) {
  return `<footer class="pt-footer"><div class="container"><div class="pt-footer-top"><a class="brand" href="${p}" aria-label="МСК — главная"><img src="${p}brand/msk-logo.webp" width="800" height="180" alt="МСК — кофемашины"></a><nav aria-label="Навигация в подвале">${nav}</nav><div><strong>Связаться с МСК</strong><a href="${p}kontakty/">Выбрать тему обращения →</a></div></div><div class="pt-footer-bottom"><span>© МСК, 2026</span><button type="button" data-privacy>О данных формы</button><p id="demo-info">Демонстрационный сайт. Изображения — визуализации. Рабочие контакты и приём обращений готовятся к подключению.</p></div></div></footer>`;
}
