const cta = (
  label = "Обсудить партнёрские условия",
  context = "partnership",
  kind = "button",
) =>
  `<a class="${kind}" href="#request" data-partner-cta="${context}">${label}</a>`;
const section = (kind, id, html) =>
  `<section class="pt-section pt-${kind}" id="${id}"><div class="container">${html}</div></section>`;
const image = (name, p, alt) =>
  `<img src="${p}images/msk-v2/${name}.webp" srcset="${p}images/msk-v2/${name}-800.webp 800w, ${p}images/msk-v2/${name}.webp 1800w" sizes="(max-width:800px) 90vw, 55vw" width="1800" height="1350" alt="${alt}" loading="lazy">`;
const pairs = (items) =>
  `<dl class="pt-pairs">${items.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>`;
export function partnerHero(p) {
  return `<section class="pt-hero"><picture><source media="(max-width:1100px)" srcset="${p}images/msk-v2/machine-front-800.webp 800w, ${p}images/msk-v2/machine-front.webp 1800w" sizes="100vw" width="1800" height="1350"><img src="${p}images/msk-v2/hero.webp" srcset="${p}images/msk-v2/hero-1280.webp 1280w, ${p}images/msk-v2/hero.webp 2400w" sizes="100vw" width="2400" height="1100" alt="Кофемашина МСК — визуализация по фото клиента" fetchpriority="high"></picture><div class="container"><div class="pt-hero-copy"><p class="eyebrow">Приглашаем региональных дистрибьюторов</p><h1>Развивайте продажи кофемашин МСК в своём регионе</h1><p class="pt-intro">Добавьте профессиональную двухгруппную кофемашину российской сборки в свой ассортимент. Согласуем партию, поставку и формат работы под задачи вашего бизнеса.</p><div class="pt-hero-price"><strong>От&nbsp;200&nbsp;000&nbsp;₽</strong><span>за кофемашину</span></div><p class="pt-price-condition">При закупке партии. Цена зависит от объёма; условия согласуются индивидуально.</p><div class="pt-hero-actions">${cta()}<a href="#partner-product" data-partner-interest="product">Изучить кофемашину ↓</a></div><p class="pt-fact-note">Российская сборка · гарантия 1 год</p></div></div></section><div class="pt-benefits"><div class="container">${[
    [
      "Дополните свой ассортимент",
      "Предлагайте МСК действующим клиентам кофейного бизнеса.",
    ],
    [
      "Согласуйте стартовую закупку",
      "Размер партии, оплата и поставка обсуждаются под вашу задачу.",
    ],
    [
      "Общайтесь напрямую с МСК",
      "Обсуждайте продукт и условия с командой российской сборки.",
    ],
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
      `<div class="pt-product-heading"><p class="eyebrow">Продукт для вашего ассортимента</p><h2>Кофемашина, которую вы будете предлагать клиентам</h2></div><div class="pt-product-layout"><div class="pt-gallery" aria-label="Ракурсы одной кофемашины"><button type="button" class="photo-button" aria-label="Увеличить изображение">${image("machine-front", p, "МСК спереди — визуализация")}</button><div class="pt-thumbs">${[
        ["machine-front", "Вид спереди"],
        ["machine-side", "Вид сбоку"],
        ["machine-rear", "Вид сзади"],
      ]
        .map(
          ([n, a], i) =>
            `<button type="button" data-partner-view="${n}" data-view-alt="${a} — визуализация" aria-label="${a}" aria-pressed="${i === 0}">${image(n, p, a)}</button>`,
        )
        .join(
          "",
        )}</div><p class="pt-media-note">Одна представленная модель. Изображения — визуализации по фотографии МСК.</p></div><div class="pt-product-copy"><p class="pt-lead">Профессиональная МСК для кофеен — конкретный продукт для знакомства с вашей командой и клиентами.</p>${pairs(
        [
          ["Две высокие группы", "Рабочая зона для приготовления напитков."],
          ["Бойлер 10 л", `Материал — ${s.boilerMaterial.toLowerCase()}.`],
          [
            "Таймеры экстракции и экономайзер",
            "Таймеры помогают контролировать длительность экстракции.",
          ],
        ],
      )}<p class="pt-technical-line">ТЭН ${s.heatingElementWatts} Вт · ${s.dimensionsMm.join(" × ")} мм · ${s.weightKg} кг</p><p class="pt-small">Указана мощность ТЭНа. Порядок осей габаритов необходимо сверить по паспорту.</p><p>Российская сборка, комплектующие из Китая. При обсуждении партии определим конкретное исполнение и состав поставки.</p><div class="pt-links"><a href="${p}kofemashina/" data-partner-interest="product">Характеристики и комплектация →</a><a href="${p}proizvodstvo/">О сборке МСК →</a></div></div></div>`,
    ) +
    section(
      "commercial",
      "partner-terms",
      `<p class="eyebrow">Закупка для последующей продажи</p><div class="pt-commercial-layout"><div><h2>Партнёрская цена и условия закупки</h2><p class="pt-commercial-price">От&nbsp;200&nbsp;000&nbsp;₽</p><p class="pt-commercial-unit">за единицу в партии</p><p>Цена зависит от партии. Коммерческие условия согласуются индивидуально.</p>${cta("Обсудить партию и условия", "batch")}</div><div>${pairs(
        [
          [
            "Розничный ориентир",
            "240 000 ₽ за машину. Это ориентир, а не обязательная цена перепродажи.",
          ],
          ["Первая партия", "Объём и состав согласуем индивидуально."],
          ["Оплата", "Обсудим порядок оплаты для вашего заказа."],
          ["Поставка", "Срок и способ доставки зафиксируем в предложении."],
          [
            "Региональная работа",
            "Согласуем территорию продаж и организацию обслуживания.",
          ],
        ],
      )}<p class="pt-small">В предложении укажем комплектацию, состав цены, условия оплаты и доставки.</p></div></div><div class="pt-region-note"><p>Обсудим, как будут обрабатываться обращения клиентов из вашего региона и взаимодействовать ваши продажи с прямыми продажами МСК.</p><details><summary>Можно ли закрепить регион?</summary><p>Территориальные условия требуют отдельного согласования. Обращение через сайт не закрепляет регион за компанией.</p></details></div>`,
    ) +
    section(
      "service",
      "partner-service",
      `<p class="eyebrow">Продажи и ответственность перед клиентом</p><h2>Согласуем порядок работы с клиентом и сервисом</h2><div class="pt-service-intro"><div><strong>1 год</strong><span>Гарантия на машину</span></div><p>Собственный сервис МСК — в Москве. До первой поставки определим, кто отвечает за запуск машины, обращения клиента и обслуживание в вашем регионе.</p></div><p class="pt-role-caption">Основа рабочей схемы для обсуждения</p><div class="pt-role-columns"><div><h3>МСК</h3><ul><li>Продукт и его технические данные.</li><li>Согласование партии и поставки.</li><li>Взаимодействие по гарантии в согласованном порядке.</li></ul></div><div><h3>Региональный партнёр</h3><ul><li>Работа с клиентами региона.</li><li>Представление машины.</li><li>Организация местного запуска и обслуживания по согласованной схеме.</li></ul></div></div><div class="pt-service-bottom"><div><h3>До первой поставки согласуем</h3><ol class="pt-service-checks"><li>Кто устанавливает машину и передаёт правила эксплуатации.</li><li>Кто принимает обращение и выполняет первичную диагностику.</li><li>Как запрашиваются детали и техническая помощь.</li><li>Как распределяются работа инженера, выезд и перевозка оборудования или узлов.</li></ol></div><div><details><summary>Как действует гарантия на машину из закупленной партии?</summary><p>Гарантия на машину — 1 год. Момент начала срока, оформление продажи или установки и порядок гарантийного обращения фиксируются в условиях поставки.</p></details><p>Обслуживание можно обсуждать со своими специалистами, сервисным подрядчиком или в другом согласованном формате.</p><p>На переговорах обсудим необходимые материалы для продаж и техническую подготовку вашей команды.</p><div class="pt-links"><a href="${p}servis/" data-partner-interest="service">Подробнее о сервисе →</a>${cta("Обсудить сервис в регионе", "service", "pt-text-link")}</div></div></div>`,
    ) +
    section(
      "profiles",
      "profiles",
      `<p class="eyebrow">Кому подойдёт партнёрство</p><h2>Для компаний, которые работают с кофейным бизнесом своего региона</h2><div class="pt-profile-columns">${[
        [
          "Поставщики оборудования",
          "Добавьте МСК в ассортимент для действующих и новых клиентов.",
        ],
        [
          "Сервисные компании",
          "Обсудите развитие продаж оборудования вместе с региональным обслуживанием.",
        ],
        [
          "Обжарщики и поставщики кофе",
          "Предлагайте клиентам оборудование в дополнение к вашему основному продукту; схему обслуживания согласуем отдельно.",
        ],
      ]
        .map(([a, b]) => `<div><h3>${a}</h3><p>${b}</p></div>`)
        .join(
          "",
        )}</div><div class="pt-profile-note"><p>Нам важно понимать ваших клиентов, территорию работы и способ организовать обслуживание. На первом разговоре обсудим опыт, предполагаемую партию и план первых продаж.</p><a href="${p}kofemashina/" data-partner-interest="product">Нужна машина в свою кофейню? →</a></div>`,
    ) +
    section(
      "steps",
      "negotiations",
      `<p class="eyebrow">Начало переговоров</p><h2>От знакомства к условиям для вашего региона</h2><ol class="pt-step-list">${[
        [
          "Познакомимся с вашей компанией",
          "Регион, клиенты, направление работы и интерес к МСК.",
        ],
        [
          "Обсудим продукт и коммерческую модель",
          "Партия, комплектация, оплата, поставка и организация сервиса.",
        ],
        [
          "Согласуем предложение и следующий шаг",
          "Зафиксируем договорённости и определим порядок начала работы.",
        ],
      ]
        .map(
          ([a, b], i) =>
            `<li><span>0${i + 1}</span><div><h3>${a}</h3><p>${b}</p></div></li>`,
        )
        .join(
          "",
        )}</ol><p class="pt-negotiation-result">Результат предметных переговоров — предложение с составом партии, ценой, условиями поставки и согласованной схемой обслуживания.</p>`,
    )
  );
}
export function partnerForm(site) {
  return `<section class="pt-section pt-request" id="request"><div class="container pt-request-layout"><div><p class="eyebrow">Первый разговор о дистрибуции</p><h2 id="request-title" tabindex="-1">Обсудим МСК для вашего региона</h2><p>Расскажите о компании и оставьте удобный контакт. Обсудим продукт, закупку и формат региональной работы.</p><p class="pt-status-note">Обращение — начало переговоров. Оно не предоставляет статус дистрибьютора и не закрепляет территорию.</p><aside class="form-intro pt-preview-notice"><strong>Предпросмотр формы</strong><p>Приём обращений пока не подключён. Здесь можно проверить заполнение на примерах; данные не отправляются.</p></aside></div><form data-page="partneram" data-endpoint="${site.leadEndpoint || ""}" novalidate aria-labelledby="request-title"><input type="hidden" name="topic" value="partnership"><input type="hidden" name="requestContext" value="partnership"><input type="hidden" name="requestPage" value="partneram">${field("Компания *", "company", true)}${field("Город или регион *", "city", true)}<label>Способ связи<select name="contactMethod"><option value="phone">Телефон</option><option value="email">Email</option></select></label>${field("Контакт *", "contact", true, "tel")}<label>Профиль, необязательно<select name="profile"><option value="">Выберите профиль</option><option>Поставщик оборудования</option><option>Сервисная компания</option><option>Обжарщик или поставщик кофе</option><option>Другое</option></select></label><label>Как организован сервис, необязательно<select name="serviceSetup"><option value="">Выберите вариант</option><option>Свои специалисты</option><option>Работаем с подрядчиком</option><option>Хотим обсудить</option></select></label><label class="pt-comment">Комментарий, необязательно<textarea name="message" rows="3" placeholder="Предполагаемая партия, клиенты и ваши вопросы"></textarea><span class="error" data-error="message"></span></label><p class="pt-form-context" aria-live="polite">Тема: партнёрские условия</p><p class="pt-form-data">Данные не передаются. <button type="button" data-privacy>О данных формы</button></p><button class="button" type="submit">Обсудить условия сотрудничества</button><p class="form-status" role="status" tabindex="-1"></p></form></div></section>`;
}
function field(label, name, required, type = "text") {
  return `<label>${label}<input name="${name}" type="${type}" ${required ? "required" : ""} ${name === "contact" ? 'autocomplete="tel"' : name === "company" ? 'autocomplete="organization"' : 'autocomplete="address-level2"'} aria-describedby="pt-error-${name}"><span class="error" id="pt-error-${name}" data-error="${name}"></span></label>`;
}
