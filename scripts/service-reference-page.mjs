import data from "../data/service-content.json" with { type: "json" };

const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const section = (kind, id, html) =>
  `<section class="sv-section sv-${kind}" id="${id}"><div class="container">${html}</div></section>`;
const ask = (label, topic = "operation", source = "hero", extra = "") =>
  `<a class="sv-button" href="#request" data-sv-topic="${topic}" data-sv-source="${source}" ${extra}>${label}<span aria-hidden="true">→</span></a>`;
const commercial = (p, route, label, source, context = "", kind = "sv-link") =>
  `<a class="${kind}" href="${p}${route}/${context ? `?from=servis&context=${context}#request` : ""}" data-sv-commerce="${route === "partneram" ? "partnership" : "purchase"}" data-sv-source="${source}">${label}<span aria-hidden="true">→</span></a>`;
const rowList = (items, cls = "") =>
  `<dl class="sv-rows ${cls}">${items.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>`;
const icon = (name) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${
    {
      box: '<path d="m3 6 9-4 9 4v12l-9 4-9-4V6Zm0 0 9 5 9-5M12 11v11"/>',
      water: '<path d="M12 2C9 7 4 12 4 16a8 8 0 0 0 16 0c0-4-5-9-8-14Z"/>',
      gear: '<path d="m9 2-1 4-3 1-3 3 2 3-1 4 4 1 2 4 4-1 3 1 2-4 4-1-1-4 1-3-3-3-3-1-1-4H9Z"/><circle cx="12" cy="12" r="4"/>',
      person:
        '<circle cx="12" cy="6" r="4"/><path d="M4 21v-4c0-6 16-6 16 0v4H4Z"/>',
      tool: '<path d="m14 4 5-2-2 6 3 3 2-5c3 7-3 11-8 9L5 23 1 19l9-10c-2-5 2-10 7-8l-3 3Z"/>',
      file: '<path d="M5 2h10l4 4v16H5V2ZM15 2v5h4"/>',
      info: '<circle cx="12" cy="12" r="10"/><path d="M12 11v7m0-12v1"/>',
      clip: '<path d="m9 14 7-7c3-3 6 1 3 4L9 21C4 26-2 18 3 13L15 1m-8 15 9-9"/>',
    }[name] || ""
  }</svg>`;
const photo = (p, name, w, h, alt, source = "service-reference") =>
  `<button class="photo-button sv-photo" type="button" aria-label="Увеличить: ${alt}"><img src="${p}images/${source}/${name}.webp" srcset="${p}images/${source}/${name}-800.webp 800w, ${p}images/${source}/${name}.webp ${w}w" sizes="(max-width:800px) 92vw, 52vw" width="${w}" height="${h}" alt="${alt} — предметная визуализация" loading="lazy"><span class="sv-expand" aria-hidden="true">⌕</span></button>`;

export function serviceHero(p, site) {
  return `<section class="sv-hero"><picture class="sv-hero-picture"><source media="(max-width:800px)" srcset="${p}images/assembly/hero-mobile-480.webp 480w, ${p}images/assembly/hero-mobile.webp 836w" sizes="100vw" width="836" height="1881"><source media="(max-width:1100px)" srcset="${p}images/home-reference/hero-1280.webp 1280w, ${p}images/home-reference/hero.webp 2400w" sizes="100vw" width="2400" height="1530"><img src="${p}images/service-reference/hero.webp" srcset="${p}images/service-reference/hero-1280.webp 1280w, ${p}images/service-reference/hero.webp 1983w" sizes="100vw" width="1983" height="793" alt="Профессиональная рожковая кофемашина МСК на стойке — предметная визуализация" fetchpriority="high"></picture><div class="container sv-hero-inner"><nav class="sv-breadcrumbs" aria-label="Хлебные крошки"><a href="${p}">Главная</a><span aria-hidden="true">/</span><span aria-current="page">Сервис</span></nav><div class="sv-hero-copy"><h1>Сервис и гарантия <br>кофемашин МСК</h1><p class="sv-intro">Гарантия на кофемашину — ${site.warranty}. Обслуживание МСК в Москве и Московской области: формат работ согласуем по адресу. Региональная поддержка — по схеме с партнёром.</p><div class="sv-hero-actions">${ask("Обратиться в сервис")}<a class="sv-link" href="#warranty">Условия гарантии</a></div><p class="sv-hero-demo">${site.leadEndpoint ? "Условия работ согласуются отдельно" : "Макет страницы · форма в деморежиме"}</p><div class="sv-hero-paths">${commercial(p, "kofemashina", "Выбираете машину?", "hero")}${commercial(p, "partneram", "Планируете продажи в регионе?", "hero")}</div></div></div></section>`;
}
function serviceDocuments(p) {
  return `<div class="sv-document-list">${data.documentRequests
    .map(({ value, label }) => {
      const doc = data.documents.find(
        (d) =>
          d.kind === value &&
          d.approved === true &&
          d.file &&
          d.source &&
          d.model &&
          d.revision,
      );
      return doc
        ? `<a class="sv-document-row" href="${p}${esc(doc.file)}" data-sv-document="${esc(doc.id)}">${icon("file")}<span>${esc(doc.title)}<small>${esc(doc.model)} · ${esc(doc.revision)} · ${esc(doc.format)}${doc.size ? ` · ${esc(doc.size)}` : ""}</small></span><span class="sv-doc-status">Открыть ↗</span></a>`
        : `<a class="sv-document-row" href="#request" data-sv-topic="documents" data-sv-source="documents" data-sv-document-kind="${value}">${icon("file")}<span>${label}</span><span class="sv-doc-status">По запросу</span></a>`;
    })
    .join("")}</div>`;
}
export function serviceContent(p, site) {
  return (
    `<nav class="sv-local-nav" aria-label="На странице"><div class="container"><a href="#coverage">Обслуживание</a><a href="#warranty">Гарантия</a><a href="#care">Уход</a><a href="#documents">Документы</a><a href="#dealer-service">Партнёрам</a><a href="#questions">Вопросы</a></div></nav>` +
    section(
      "coverage",
      "coverage",
      `<div class="sv-editorial"><h2>Сервис МСК: <br>Москва, область <br>и регионы</h2><div>${rowList(
        [
          ["Москва", "Собственная сервисная команда МСК находится в Москве."],
          [
            "Московская область",
            "Условия выезда и обслуживания согласуем по адресу.",
          ],
          [
            "Другие регионы",
            "Схему поддержки обсуждаем с региональным партнёром.",
          ],
        ],
      )}<div class="sv-coverage-bottom"><p>Укажите город и, если знаете, продавца машины.</p>${ask("Уточнить обслуживание по адресу", "coverage", "coverage")}</div></div></div>`,
    ) +
    section(
      "warranty",
      "warranty",
      `<div class="sv-warranty-grid"><div><h2>Гарантия <br>на кофемашину МСК</h2><p class="sv-year">${site.warranty}</p></div><div><h2>Условия гарантии и обращения</h2><p>До поставки согласуйте начало гарантийного срока, состав покрытия и порядок обращения.</p><ul class="sv-lined-list"><li>Начало и покрытие — по условиям поставки.</li><li>Диагностика, работы и перевозка — расходы согласуются отдельно.</li><li>Для партии — порядок гарантии при перепродаже.</li></ul>${ask("Задать вопрос по гарантии", "warranty", "warranty")}</div></div>`,
    ) +
    section(
      "prepare",
      "prepare-request",
      `<h2>Как обратиться в сервис МСК</h2><div class="sv-prepare-grid"><ol class="sv-steps">${[
        [
          "Что происходит",
          "Опишите симптом, когда он появился и мешает ли работать.",
        ],
        ["Где находится машина", "Укажите город и один способ связи."],
        ["Что известно о машине", "Номер, продавец и фото — если доступны."],
      ]
        .map(
          ([title, text], i) =>
            `<li><span>0${i + 1}</span><div><h3>${title}</h3><p>${text}</p></div></li>`,
        )
        .join(
          "",
        )}</ol><div class="sv-example-column"><aside class="sv-example"><h3>Пример сообщения</h3><blockquote>Москва. На одной группе перестала идти вода. Началось сегодня утром. На второй группе вода есть.</blockquote></aside><p class="sv-info-line">${icon("info")}<span>Определять неисправную деталь самостоятельно не нужно.</span></p>${ask("Описать вопрос по машине", "operation", "preparation")}</div></div>`,
    ) +
    section(
      "care",
      "care",
      `<h2>Подключение и уход за МСК</h2><p class="sv-section-intro">До поставки запросите требования МСК к установке и уходу. Согласуйте, кто выполняет первый запуск и показывает порядок работы.</p><div class="sv-care-grid"><figure>${photo(p, "care", 1774, 887, "Передняя панель, манометр и паровые трубки МСК")}</figure><div class="sv-care-topics">${[
        [
          "box",
          "Место и подключения",
          "Рабочая поверхность, доступ, электропитание, вода и слив — по требованиям машины.",
        ],
        [
          "water",
          "Водоподготовка",
          "Требования машины, вода на объекте и сведения об установленном фильтре.",
        ],
        [
          "gear",
          "Уход и обслуживание",
          "Инструкция для персонала и согласованный график технических работ.",
        ],
      ]
        .map(
          ([i, title, text]) =>
            `<article><span class="sv-care-icon">${icon(i)}</span><div><h3>${title}</h3><p>${text}</p></div></article>`,
        )
        .join(
          "",
        )}</div></div><div class="sv-care-roles"><div>${icon("person")}<p><strong>Персонал кофейни</strong>Работа и очистка по инструкции.</p></div><div>${icon("tool")}<p><strong>Специалист</strong>Подключение и согласованные технические работы.</p></div></div><div class="sv-care-commercial"><p><strong>Выбираете машину для кофейни?</strong> Обсудите установку вместе с покупкой.</p>${commercial(p, "kofemashina", "Обсудить покупку для кофейни", "care", "service-installation", "sv-button")}</div><a class="sv-link sv-care-requirements" href="#request" data-sv-topic="documents" data-sv-source="care" data-sv-document-kind="installation">Запросить требования к установке →</a>`,
    ) +
    section(
      "parts",
      "parts",
      `<div class="sv-parts-grid"><div><h2>Запчасти для кофемашины МСК</h2><p>Для подбора запчасти опишите задачу и укажите сведения о МСК. Серийный номер и фото помогут уточнить исполнение. Номер детали знать необязательно; совместимость, наличие, стоимость и срок подтверждаются отдельно.</p><figure>${photo(p, "controls", 1600, 900, "Таймер и ручка управления МСК", "home-reference")}</figure></div><div>${rowList(
        [
          ["Подбор", "Модель, исполнение и нужный узел."],
          ["Заказ", "Совместимость, наличие, цена и срок."],
          ["Установка", "Исполнитель и согласование работ."],
        ],
      )}<aside class="sv-expired"><h3>Гарантия закончилась?</h3><p>Направьте вопрос. Доступный формат работ и стоимость согласуем отдельно.</p></aside>${ask("Задать вопрос по запчастям", "parts", "parts")}</div></div>`,
    ) +
    section(
      "documents",
      "documents",
      `<div class="sv-documents-grid"><h2>Инструкции <br>и документы МСК</h2><div>${serviceDocuments(p)}<div class="sv-documents-bottom"><p>Укажите нужный документ и доступные сведения о машине.</p>${ask("Запросить инструкцию", "documents", "documents")}</div><p class="sv-doc-note">Публичные файлы пока не предоставлены. Запрос не означает наличие готового комплекта.</p></div></div>`,
    ) +
    section(
      "dealer",
      "dealer-service",
      `<div class="sv-dealer-grid"><div><h2>Продажи в регионе начинаются <br>с понятной схемы поддержки</h2><p>До начала сотрудничества обсудим роли, работы, запчасти и сервисные расходы.</p></div><div>${rowList(
        [
          [
            "Обращения покупателей",
            "Кто принимает вопрос и передаёт сведения.",
          ],
          [
            "Диагностика и ремонт",
            "Кто работает на месте и как подключается МСК.",
          ],
          ["Гарантийные расходы", "Как согласуются работы, детали и доставка."],
          ["Запчасти", "Совместимость, новая и снятая деталь."],
          ["Партия до перепродажи", "Приёмка, хранение и начало гарантии."],
          ["Подготовка партнёра", "Доступные инструкции, схемы и обучение."],
        ],
        "sv-dealer-rows",
      )}<div class="sv-dealer-actions">${commercial(p, "partneram", "Обсудить сотрудничество", "dealer", "service", "sv-button")}<a class="sv-link" href="#request" data-sv-topic="operation" data-sv-source="dealer" data-sv-role="dealer">Действующему дилеру: вопрос по машине →</a></div></div></div>`,
    ) +
    section(
      "faq",
      "questions",
      `<div class="sv-faq-grid"><h2>Вопросы <br>о сервисе МСК</h2><div class="sv-faq-list">${[
        [
          "Можно обратиться без серийного номера?",
          "Да. Для начала достаточно города, контакта и описания. Номер можно добавить позже, если он понадобится для уточнения исполнения машины.",
        ],
        [
          "Документы покупки сейчас не под рукой?",
          "Начните с обращения. Укажите продавца или примерную дату покупки, если помните. Документы для первого сообщения необязательны, но могут понадобиться при рассмотрении гарантии.",
        ],
        [
          "Не знаю, какая деталь неисправна. Что написать?",
          "Опишите, что изменилось, когда это началось и работает ли машина сейчас. Сообщение на экране можно переписать или показать на фото. Самостоятельно определять узел не требуется.",
        ],
        [
          "Что покрывает гарантия МСК и кто оплачивает работы?",
          `Гарантия ${site.warranty} относится к кофемашине МСК. Начало срока, состав покрытия и порядок обращения определяются условиями поставки. Расходы на диагностику, работы, детали, выезд и перевозку согласуются отдельно.`,
          ask("Уточнить гарантийные условия", "warranty", "faq"),
        ],
        [
          "Можно ли обслуживать МСК после окончания гарантии?",
          "Опишите ситуацию с машиной. Доступный формат диагностики и обслуживания, исполнитель и стоимость работ согласуются по обращению. Окончание гарантии можно указать в комментарии.",
          ask("Обсудить обслуживание после гарантии", "maintenance", "faq"),
        ],
        [
          "Есть ли запчасти для МСК в наличии?",
          "Наличие детали, её совместимость с исполнением машины, цена и срок подтверждаются при подборе. Для первого сообщения достаточно описать задачу; серийный номер, фото и известный артикул можно добавить при наличии.",
          ask("Уточнить запчасть для МСК", "parts", "faq"),
        ],
        [
          "Нужно ли сразу привозить машину?",
          "Сначала согласуйте формат обращения, место приёма и перевозку. Это поможет понять, какие сведения нужны и требуется ли доставка оборудования.",
        ],
        [
          "Машина куплена у дилера. Что указать?",
          "Добавьте город и название продавца, если оно известно. Так можно определить участников обращения и следующий шаг по вашей поставке.",
        ],
        [
          "Я дилер и обращаюсь по машине клиента.",
          "Используйте сервисную форму ниже. Роль представителя дилера, компания и сведения о машине — необязательны. Для вопроса по конкретной машине не нужна заявка на новый партнёрский статус.",
        ],
        [
          "Хочу узнать условия до покупки.",
          `Для своей кофейни — ${commercial(p, "kofemashina", "обсуждение покупки", "faq", "service-installation")}. Для продаж в регионе — ${commercial(p, "partneram", "переговоры о партнёрстве", "faq", "service")}. Условия обслуживания можно обсудить вместе с поставкой.`,
        ],
      ]
        .map(
          ([q, a, link], i) =>
            `<details${i === 0 ? " open" : ""}><summary>${q}</summary><p>${a}</p>${link || ""}</details>`,
        )
        .join("")}</div></div>`,
    )
  );
}
const field = (
  label,
  name,
  autocomplete = "",
  required = false,
  type = "text",
) =>
  `<label class="sv-field sv-field-${name}"><span>${label}${required ? ' <span aria-hidden="true">*</span>' : ""}</span><input name="${name}" type="${type}"${autocomplete ? ` autocomplete="${autocomplete}"` : ""}${required ? " required" : ""} aria-describedby="sv-error-${name}"><span class="error" id="sv-error-${name}" data-error="${name}"></span></label>`;
export function serviceForm(p, site) {
  const working = Boolean(site.leadEndpoint);
  const upload = !working
    ? `<div class="sv-upload"><label class="sv-upload-label" for="sv-photo">${icon("clip")}<span>Добавить фото</span><input id="sv-photo" name="attachment" type="file" accept="image/jpeg,image/png,image/webp" aria-describedby="sv-photo-hint sv-error-attachment"></label><p id="sv-photo-hint">Фото отображается только на вашем устройстве и не отправляется. JPEG, PNG или WebP, до 10 МБ.</p><span class="error" id="sv-error-attachment" data-error="attachment"></span><div class="sv-upload-preview" hidden><img alt="Локальный предпросмотр выбранной фотографии"><button type="button" data-sv-remove-photo>Убрать фото</button></div></div>`
    : "";
  return (
    section(
      "request",
      "request",
      `<div class="sv-request-grid"><div><h2 id="request-title" tabindex="-1">Опишите вопрос <br>по машине</h2><p>Достаточно города, одного контакта и описания. Остальные сведения — по желанию.</p></div><form data-page="servis" data-endpoint="${esc(site.leadEndpoint || "")}" novalidate aria-labelledby="request-title"><input type="hidden" name="topic" value="service"><input type="hidden" name="requestPage" value="servis"><input type="hidden" name="requestBlock" value="form"><div class="sv-form-top"><label class="sv-field"><span>Тема обращения</span><select name="serviceTopic">${data.topics.map((t) => `<option value="${t.value}">${t.label}</option>`).join("")}</select></label><div class="sv-role"><span id="sv-role-label">Ваша роль <span class="sv-optional">(необязательно)</span></span><div role="group" aria-labelledby="sv-role-label"><button type="button" data-sv-role-choice="cafe" aria-pressed="false">Кофейня</button><button type="button" data-sv-role-choice="dealer" aria-pressed="false">Представитель дилера</button></div><input type="hidden" name="customerRole" value=""></div></div><label class="sv-field sv-document-kind" hidden>Какой документ нужен?<select name="documentKind" disabled><option value="">Укажу в описании</option>${data.documentRequests.map((d) => `<option value="${d.value}">${d.label}</option>`).join("")}</select></label>${field("Город или населённый пункт", "city", "address-level2", true)}<div class="sv-contact-method"><div role="group" aria-label="Способ связи"><button type="button" data-sv-contact="phone" aria-pressed="true">Телефон</button><button type="button" data-sv-contact="email" aria-pressed="false">Email</button></div><select hidden name="contactMethod" aria-label="Способ связи"><option value="phone">Телефон</option><option value="email">Email</option></select></div>${field("Контакт", "contact", "tel", true, "tel")}<label class="sv-field"><span>Что происходит с машиной? <span aria-hidden="true">*</span></span><textarea name="message" rows="3" required aria-describedby="sv-error-message"></textarea><span class="error" id="sv-error-message" data-error="message"></span></label><label class="sv-stopped"><input type="checkbox" name="machineStopped" value="yes">Работа машины остановлена</label><details class="sv-extra" open><summary>Дополнительные сведения — необязательно</summary><div class="sv-extra-fields">${field("Имя", "name", "name")}${field("Компания", "company", "organization")}${field("Серийный номер", "serial")}${field("Продавец / дата покупки", "purchaseDetails")}</div></details>${upload}<div class="sv-form-bottom"><p class="form-intro sv-form-demo">${icon("info")}<span>${working ? "Отправка обращения не означает согласование работ и расходов." : "Демонстрационная форма — данные не отправляются."} <button type="button" data-privacy>О данных</button></span></p><button class="button" type="submit">${working ? "Отправить обращение" : "Проверить заполнение"}</button></div><p class="form-status" role="status" tabindex="-1"></p></form></div>`,
    ) +
    section(
      "offers",
      "offers",
      `<div class="sv-offers-grid"><h2>Выберите <br>формат работы <br>с МСК</h2><article><h3>Для своей кофейни</h3><p class="sv-offer-region">Москва и Московская область</p><p class="sv-price"><strong>${site.retailPrice}</strong></p><p>Характеристики, покупка<br>и обслуживание по вашему адресу.</p>${commercial(p, "kofemashina", "Кофемашина для кофейни", "offers", "", "sv-button")}</article><article><h3>Для продаж в регионе</h3><p class="sv-offer-region">Дистрибуция по России</p><p class="sv-price"><strong>${esc(site.partnerPrice.replace(/^от/, "От"))}</strong><span>за единицу<br>в партии</span></p><p>Для перепродажи. Цена и условия<br>зависят от партии.</p>${commercial(p, "partneram", "Обсудить дистрибуцию", "offers", "", "sv-button")}</article></div>`,
    )
  );
}
export function serviceFooter(p, nav, site) {
  return `<footer class="sv-footer"><div class="container"><a class="brand" href="${p}" aria-label="МСК — главная"><img src="${p}brand/msk-logo.webp" width="800" height="180" alt="МСК — кофемашины"></a><nav aria-label="Навигация в подвале">${nav.replace(">Контакты</a>", ">Все контакты →</a>")}</nav><p>${esc(site.origin)}.</p><span class="sv-copyright">© МСК, 2026</span><p id="demo-info">Дизайн-концепция страницы «Сервис». Изображения — предметные визуализации. Рабочие контакты и приём обращений готовятся к подключению.</p></div></footer>`;
}
