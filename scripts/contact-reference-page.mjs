import {
  data,
  approved,
  channels,
  places,
  workingForm,
  companyRows,
  textValue,
  localOrHttp,
  yandexUrl,
} from "../contact-config.mjs";
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const section = (kind, id, html) =>
  `<section class="ct-section ct-${kind}" id="${id}"><div class="container">${html}</div></section>`;
const icon = (name) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${
    {
      phone:
        '<path d="m4 2-3 4c1 8 8 15 16 17l5-4-5-5-4 3c-3-1-5-3-6-6l3-4-6-5Z"/>',
      mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m3 5 9 8 9-8"/>',
      copy: '<rect x="7" y="7" width="14" height="15" rx="1"/><path d="M17 4V2H3v16h2"/>',
      clock: '<circle cx="12" cy="12" r="10"/><path d="M12 5v7h6"/>',
      telegram: '<path d="m2 10 20-8-4 20-7-6-4 3 1-7 11-7-9 10"/>',
      whatsapp:
        '<path d="M4 20 1 23l1-7A10 10 0 1 1 4 20Z"/><path d="m7 6-1 3c1 4 3 6 7 8l3-1-2-3-2 1-3-4 1-2-3-2Z"/>',
      max: '<path d="M4 20 2 23l1-8A10 10 0 1 1 4 20Z"/>',
      cup: '<path d="M3 9h15v6c0 8-15 8-15 0V9Zm15 1h2c5 0 4 7-2 7M1 22h21M6 2c-3 3 3 2 0 5m5-5c-3 3 3 2 0 5m5-5c-3 3 3 2 0 5"/>',
      truck:
        '<path d="M1 4h13v13H1V4Zm13 5h5l4 4v4h-9V9ZM4 17v-2m4 2v-2"/><circle cx="6" cy="18" r="3"/><circle cx="19" cy="18" r="3"/>',
      gear: '<path d="m9 2-1 4-4 1-2 4 2 3-1 4 4 1 2 3 4-1 3 1 2-4 4-1-1-4 1-3-3-3-3-1-1-4H9Z"/><circle cx="12" cy="12" r="4"/>',
      pin: '<path d="M12 23C6 16 3 12 3 9a9 9 0 1 1 18 0c0 3-3 7-9 14Z"/><circle cx="12" cy="9" r="3"/>',
      expand:
        '<path d="M8 2H2v6m14-6h6v6M2 16v6h6m14-6v6h-6M2 2l6 6m14-6-6 6M2 22l6-6m16 6-6-6"/>',
      route: '<path d="m2 10 20-8-8 20-3-9-9-3Zm9 3 11-11"/>',
      calendar:
        '<rect x="2" y="5" width="20" height="17" rx="2"/><path d="M7 1v7m10-7v7M2 11h20M6 15h2m4 0h2m4 0h1M6 19h2m4 0h2"/>',
      box: '<path d="m2 6 10-4 10 4v12l-10 5-10-5V6Zm0 0 10 5 10-5M12 11v12M7 4l10 5v5"/>',
      file: '<path d="M4 2h10l6 6v14H4V2Zm10 0v7h6M8 13h8m-8 4h8"/>',
      info: '<circle cx="12" cy="12" r="10"/><path d="M12 11v7m0-12v1"/>',
    }[name] || ""
  }</svg>`;
const ask = (label, topic = "", context = "", source = "hero", extra = "") =>
  `<a class="ct-button" href="#request" data-ct-topic="${topic}" data-ct-context="${context}" data-ct-source="${source}" ${extra}>${label}<span aria-hidden="true">→</span></a>`;
const ext = (url, label, attrs = "") =>
  `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer" ${attrs}>${label}</a>`;
const copy = (id, kind, label, demo = false) =>
  `<button type="button" class="ct-copy" disabled data-ct-copy="${id}" data-ct-copy-kind="${kind}"${demo ? ' data-ct-copy-demo="true"' : ""} aria-label="${label}">${icon("copy")}</button>`;
const feedback =
  '<span class="ct-copy-feedback" role="status" aria-live="polite"></span>';
const publicUrl = (value, p) =>
  /^(https:|\/)/.test(value) ? value : p + value;

export function contactsHero(p, site, config = data) {
  const proto = site.mode === "prototype",
    all = channels(config),
    phone = all.find((c) => c.id === "phone"),
    email = all.find((c) => c.id === "email");
  const row = (kind, channel) => {
    const demo = !channel && proto,
      value =
        channel?.label ||
        (demo
          ? config.prototypeExamples[kind]
          : "Рабочий контакт готовится к публикации");
    return `<div class="ct-channel-row"><span class="ct-channel-icon">${icon(kind === "phone" ? "phone" : "mail")}</span><span class="ct-channel-label">${kind === "phone" ? "Телефон" : "Email"}</span>${channel ? `<a class="ct-channel-value" id="ct-${kind}" href="${esc(channel.href)}" data-ct-channel="${kind}">${esc(value)}</a>` : `<span class="ct-channel-value${demo ? "" : " ct-channel-pending"}" id="ct-${kind}">${esc(value)}</span>`}${channel || demo ? copy("ct-" + kind, kind, "Скопировать " + (demo ? "пример " : "") + (kind === "phone" ? "номера" : "адреса"), demo) : ""}${demo ? `<span class="ct-example-label">Пример ${kind === "phone" ? "номера" : "адреса"}</span>` : ""}${channel?.hours ? `<span class="ct-channel-hours">${esc(channel.hours)}</span>` : ""}${feedback}</div>`;
  };
  const messengers = all.filter((c) =>
    config.common.messengers.some((m) => m.id === c.id),
  );
  const messengerMarkup = messengers.length
    ? messengers
        .map((c) =>
          ext(
            c.href,
            `${icon(c.kind)}${esc(c.purpose === "broadcast" ? "Наш канал · " + c.label : c.label)}`,
            `class="ct-messenger" data-ct-channel="messenger" data-ct-channel-id="${esc(c.id)}"`,
          ),
        )
        .join("")
    : proto
      ? ["telegram", "whatsapp", "max"]
          .map(
            (m, i) =>
              `<span class="ct-messenger ct-messenger-demo" aria-label="${["Telegram", "WhatsApp", "MAX"][i]} — пример оформления, канал не подключён">${icon(m)}${["Telegram", "WhatsApp", "MAX"][i]}</span>`,
          )
          .join("")
      : "";
  const schedule =
    approved(config.common.schedule) && textValue(config.common.schedule.label)
      ? `${esc(config.common.schedule.label)}${config.common.schedule.timeZone ? ` · ${config.common.schedule.timeZone === "Europe/Moscow" ? "время МСК" : esc(config.common.schedule.timeZone)}` : ""}`
      : proto
        ? "График связи уточняется · время МСК"
        : "График связи будет опубликован после подтверждения";
  return `<section class="ct-hero" id="contact-channels"><picture class="ct-hero-picture"><source media="(max-width:1100px)" srcset="${p}images/contact-reference/hero-mobile-480.webp 480w, ${p}images/contact-reference/hero-mobile.webp 724w" sizes="100vw" width="724" height="2172"><source media="(max-width:1350px)" srcset="${p}images/contact-reference/hero-1280.webp 1280w, ${p}images/contact-reference/hero.webp 2172w" sizes="100vw" width="2172" height="724"><img src="${p}images/contact-reference/hero.webp" srcset="${p}images/contact-reference/hero-1280.webp 1280w, ${p}images/contact-reference/hero.webp 2172w" sizes="100vw" width="2172" height="724" alt="Кофемашина МСК целиком на стойке — предметная визуализация" fetchpriority="high"></picture><div class="container ct-hero-inner"><nav class="ct-breadcrumbs" aria-label="Хлебные крошки"><a href="${p}">Главная</a><span aria-hidden="true">/</span><span aria-current="page">Контакты</span></nav><div class="ct-hero-copy"><div class="ct-title-row"><h1>Контакты МСК</h1>${proto ? `<span class="ct-demo-badge">${all.length ? "Макет страницы" : "Демонстрационные контакты"}</span>` : ""}</div><p class="ct-intro">Покупка кофемашины, сотрудничество или вопрос по оборудованию — выберите удобный способ связи.</p><div class="ct-direct-channels">${row("phone", phone)}${row("email", email)}</div><p class="ct-schedule">${icon("clock")}<span>${schedule}</span></p>${
    messengerMarkup
      ? `<div class="ct-messengers"><span>${messengers.length ? "Написать удобным способом" : "Пример каналов связи"}</span><div>${messengerMarkup}</div>${
          messengers.some((c) => c.hours)
            ? `<p class="ct-messenger-hours">${messengers
                .filter((c) => c.hours)
                .map((c) => `<span>${esc(c.label)}: ${esc(c.hours)}</span>`)
                .join("")}</p>`
            : ""
        }</div>`
      : ""
  }<div class="ct-hero-actions">${ask("Оставить обращение")}<a class="ct-link" href="#visits">Адрес и проезд <span aria-hidden="true">↓</span></a></div></div></div></section>`;
}
function demoMap(p) {
  return `<div class="ct-demo-map" data-ct-demo-map><div class="ct-map-art"><img src="${p}images/contact-reference/map-demo.svg" width="1000" height="560" alt="Абстрактные кварталы и улицы для макета. Это не реальная карта и не адрес МСК." loading="lazy"></div><div class="ct-map-overlay"><h3>Демонстрационная схема</h3><p>Карта появится после подтверждения адреса</p></div><div class="ct-demo-pin" aria-label="Пример метки, не точка компании">${icon("pin")}<span>Пример метки</span></div><div class="ct-map-controls"><button type="button" data-ct-map-expand aria-label="Увеличить демонстрационную схему" disabled>${icon("expand")}</button><div><button type="button" data-ct-map-zoom="1" aria-label="Приблизить демонстрационную схему" disabled>+</button><button type="button" data-ct-map-zoom="-1" aria-label="Отдалить демонстрационную схему" disabled>−</button></div></div><span class="ct-map-scale ct-visually-hidden" aria-live="polite"></span></div>`;
}
function pendingAddress(p, proto) {
  return `<div class="ct-location-grid"><div class="ct-map-column">${demoMap(p)}<div class="ct-map-footer"><span class="ct-passive" aria-disabled="true">Открыть в Яндекс Картах ↗</span><span>После подтверждения адреса</span></div></div><article class="ct-address-card"><h3>Адрес и посещение</h3>${proto ? `<dl class="ct-address-rows"><div><dt>Адрес</dt><dd>Уточняется</dd></div><div><dt>Назначение точки</dt><dd>Уточняется</dd></div><div><dt>Время посещения</dt><dd>Уточняется</dd></div><div><dt>Вход и парковка</dt><dd>Уточним перед визитом</dd></div></dl>` : "<p>Адрес для посещения пока не опубликован. До поездки свяжитесь с МСК, чтобы уточнить место и порядок встречи.</p>"}${ask("Согласовать визит", "general", "visit", "visits")}<div class="ct-address-actions"><span class="ct-passive" aria-disabled="true">${icon("route")}Построить маршрут</span><span class="ct-passive" aria-disabled="true">${icon("copy")}Скопировать адрес</span></div></article></div>`;
}
function realLocation(p, place) {
  const route =
      place.visitable === true && place.mapVerified === true
        ? yandexUrl(place.routeUrl)
        : "",
    map = place.mapVerified === true ? yandexUrl(place.mapUrl) : "",
    embed = place.mapVerified === true ? yandexUrl(place.embedUrl, true) : "";
  const id = esc(place.id);
  return `<article class="ct-real-place" data-ct-place="${id}" id="ct-place-${id}"><div class="ct-location-grid"><div class="ct-map-column"><div class="ct-real-map">${embed ? `<iframe title="Карта: ${esc(place.title)}" width="100%" height="440" loading="lazy" data-ct-map-src="${esc(embed)}" hidden></iframe><button type="button" class="ct-load-map ct-button">Загрузить карту Яндекса</button>` : "<p>Карту можно открыть по отдельной ссылке ниже. Адрес и действия доступны независимо от встраивания.</p>"}</div><p class="ct-map-fallback">Если карта не отображается, используйте адрес и ссылки ниже.</p><noscript><p>Встроенная карта требует JavaScript. Адрес и внешние ссылки доступны ниже.</p></noscript><div class="ct-map-footer">${map ? ext(map, "Открыть в Яндекс Картах ↗", `data-ct-action="map" data-ct-place-id="${id}"`) : ""}${route ? ext(route, "Построить маршрут ↗", `data-ct-action="route" data-ct-place-id="${id}"`) : ""}</div></div><div class="ct-address-card"><h3>${esc(place.title)}</h3><dl class="ct-address-rows"><div><dt>Назначение</dt><dd>${esc(place.purposeLabel || place.title)}</dd></div><div><dt>Адрес</dt><dd id="ct-address-${id}">${esc(place.address)}</dd></div>${textValue(place.hours) ? `<div><dt>Время посещения</dt><dd>${esc(place.hours)}</dd></div>` : ""}${textValue(place.visitRule) ? `<div><dt>Порядок посещения</dt><dd>${esc(place.visitRule)}</dd></div>` : ""}${textValue(place.entrance) ? `<div><dt>Вход и проезд</dt><dd>${esc(place.entrance)}</dd></div>` : ""}${textValue(place.contactLabel) ? `<div><dt>Контакт по визиту</dt><dd>${esc(place.contactLabel)}</dd></div>` : ""}</dl>${place.visitable !== true ? '<p class="ct-not-visitable">По этому адресу нет приёма посетителей.</p>' : ask("Согласовать визит", "general", "visit", "visits", `data-ct-place-id="${id}"`)}<div class="ct-address-actions">${route ? ext(route, `${icon("route")}Построить маршрут`, `data-ct-action="route" data-ct-place-id="${id}"`) : ""}<button type="button" disabled data-ct-copy="ct-address-${id}" data-ct-copy-kind="address" data-ct-place-id="${id}">${icon("copy")}Скопировать адрес</button></div>${feedback}</div></div></article>`;
}
export function contactsContent(p, site, config = data) {
  const currentPlaces = places(config),
    all = channels(config),
    serviceIds = config.directions.service.channelIds,
    service = all.find(
      (c) => serviceIds.includes(c.id) && c.purpose !== "broadcast",
    );
  const directionChannel = (topic) =>
    all
      .filter((c) => config.directions[topic].channelIds.includes(c.id))
      .map(
        (c) =>
          `<a class="ct-direction-contact" href="${esc(c.href)}" data-ct-channel="${c.kind}" data-ct-topic-code="${topic}">${esc(c.label)}${c.hours ? `<span class="ct-direction-hours">${esc(c.hours)}</span>` : ""}</a>`,
      )
      .join("");
  return (
    section(
      "topics",
      "topics",
      `<h2>Выберите тему обращения</h2><div class="ct-topics-grid"><article><div class="ct-topic-title"><span>${icon("cup")}</span><h3>Кофемашина<br> для кофейни</h3></div><p class="ct-area">${icon("pin")}Москва и Московская область</p><p>Обсудим покупку и вопросы перед заказом.</p>${directionChannel("purchase")}<div class="ct-topic-actions">${ask("Обсудить покупку", "purchase", "", "topics")}<a class="ct-link" href="${p}kofemashina/" data-ct-path="purchase">О кофемашине</a></div></article><article><div class="ct-topic-title"><span>${icon("truck")}</span><h3>Дистрибуция<br> по России</h3></div><p>Приглашаем к переговорам. Условия сотрудничества и поставок обсуждаются индивидуально.</p>${directionChannel("partnership")}<div class="ct-topic-actions">${ask("Обсудить сотрудничество", "partnership", "", "topics")}<a class="ct-link" href="${p}partneram/" data-ct-path="partnership">Условия партнёрства</a></div></article><article><div class="ct-topic-title"><span>${icon("gear")}</span><h3>Помощь по вашей<br> машине</h3></div><p>Для владельцев кофемашин и действующих дилеров по оборудованию клиентов.</p><div class="ct-topic-actions">${service ? `<a class="ct-button" href="${esc(service.href)}" data-ct-channel="${service.kind}" data-ct-topic-code="service">${service.kind === "phone" ? "Позвонить в сервис" : "Написать в сервис"} →</a>` : `<a class="ct-button" href="${p}servis/?from=contacts#request" data-ct-path="service">Обратиться в сервис →</a>`}<a class="ct-link" href="${p}servis/" data-ct-path="service">Сервис и гарантия</a>${service?.hours ? `<span class="ct-direction-hours">${esc(service.hours)}</span>` : ""}</div></article></div>`,
    ) +
    section(
      "visits",
      "visits",
      `<h2>Где нас найти</h2><p class="ct-visits-intro">Согласуйте визит перед поездкой.</p>${currentPlaces.length > 1 ? `<div class="ct-place-tabs" role="tablist" aria-label="Выбрать место" hidden>${currentPlaces.map((q, i) => `<button type="button" role="tab" id="ct-tab-${esc(q.id)}" aria-controls="ct-place-${esc(q.id)}" aria-selected="${i === 0}" tabindex="${i === 0 ? "0" : "-1"}" data-ct-select-place="${esc(q.id)}">${esc(q.title)}</button>`).join("")}</div>` : ""}${currentPlaces.length ? currentPlaces.map((q) => realLocation(p, q)).join("") : pendingAddress(p, site.mode === "prototype")}<div class="ct-visit-notes"><article>${icon("calendar")}<div><h3>Планируете приехать?</h3><p>Согласуйте цель встречи, удобное время и порядок посещения.</p></div></article><article>${icon("box")}<div><h3>Нужно передать оборудование?</h3><p>Сначала уточните адрес, получателя и порядок приёма. <a href="${p}servis/#request" data-ct-path="service">В сервис →</a></p></div></article></div>`,
    )
  );
}
const optional = (label, name, auto) =>
  `<label class="ct-field"><span>${label} — необязательно</span><input name="${name}" autocomplete="${auto}"></label>`;
export function contactsForm(p, site, config = data) {
  const working = workingForm(config),
    privacy =
      approved(config.form.privacy) && localOrHttp(config.form.privacy.url);
  return (
    section(
      "request",
      "request",
      `<div class="ct-request-grid"><div><h2 id="request-title" tabindex="-1">Напишите нам<br> ваш вопрос</h2><p>Выберите тему и оставьте один контакт для ответа. Коротко опишите, что хотите обсудить.</p><p class="ct-form-optional">Имя, город и компания — по желанию.</p><a class="ct-service-entry" href="${p}servis/#request" data-ct-path="service">Подробное сервисное обращение →</a></div><form data-page="kontakty" data-endpoint="${working ? esc(config.form.endpoint) : ""}" novalidate aria-labelledby="request-title" method="post"><input type="hidden" name="requestPage" value="kontakty"><input type="hidden" name="requestType" value="contact"><input type="hidden" name="requestContext" value="general"><input type="hidden" name="placeId" value=""><input type="hidden" name="requestBlock" value="form"><fieldset data-ct-fields disabled><legend class="ct-visually-hidden">Контактная форма</legend><label class="ct-field"><span>Тема обращения <span aria-hidden="true">*</span></span><select name="topic" required aria-describedby="ct-error-topic"><option value="">Выберите тему</option><option value="purchase">Покупка</option><option value="partnership">Дистрибуция</option><option value="service">Сервис</option><option value="general">Другой вопрос</option></select><span class="ct-topic-hint">Покупка · Дистрибуция · Сервис · Другой вопрос</span><span class="error" id="ct-error-topic" data-error="topic"></span></label><div class="ct-context" hidden><label class="ct-field">Контекст — можно изменить<select name="contextChoice"><option value="general">Общий вопрос</option><option value="visit">Визит</option><option value="equipment">Передача оборудования</option><option value="company-card">Карточка компании</option></select></label><p class="ct-selected-place" hidden></p></div><div class="ct-contact-method"><div role="group" aria-label="Способ связи"><button type="button" data-ct-contact="phone" aria-pressed="true">Телефон</button><button type="button" data-ct-contact="email" aria-pressed="false">Email</button></div><select hidden name="contactMethod" aria-label="Способ связи"><option value="phone">Телефон</option><option value="email">Email</option></select></div><label class="ct-field"><span>Контакт для ответа <span aria-hidden="true">*</span></span><input name="contact" type="tel" autocomplete="tel" required placeholder="+7 (___) ___-__-__" aria-describedby="ct-error-contact"><span class="error" id="ct-error-contact" data-error="contact"></span></label><label class="ct-field"><span>Сообщение <span aria-hidden="true">*</span></span><textarea name="message" rows="3" required placeholder="Коротко опишите ваш вопрос" aria-describedby="ct-error-message"></textarea><span class="error" id="ct-error-message" data-error="message"></span></label><div class="ct-optional-fields">${optional("Имя", "name", "name")}${optional("Город / регион", "city", "address-level2")}${optional("Компания", "company", "organization")}</div><div class="ct-form-bottom"><p class="form-intro">${icon("info")}<span>${working ? "Тема передаётся вместе с обращением." : "Демонстрационная форма. Данные не отправляются. Используйте примеры для проверки."} ${privacy ? `<a href="${esc(publicUrl(privacy, p))}">Обработка данных</a>` : '<button type="button" data-privacy>О данных</button>'}</span></p><button class="button" type="submit">${working ? "Отправить обращение" : "Проверить заполнение"} <span aria-hidden="true">→</span></button></div><p class="form-status" role="status" tabindex="-1"></p></fieldset><noscript><p class="ct-no-js">Для формы нужен JavaScript. ${channels(config).length ? "Используйте прямые контакты выше." : "Сейчас это демонстрационный макет: рабочие каналы будут опубликованы после подтверждения."}</p></noscript></form></div>`,
    ) + contactsCompany(p, site, config)
  );
}
export function contactsCompany(p, site, config = data) {
  const real = companyRows(config),
    proto = site.mode === "prototype",
    card =
      approved(config.company.card) && localOrHttp(config.company.card.url);
  const rows = real.length
    ? real
    : proto
      ? [
          ["Полное наименование", "Уточняется"],
          ["ИНН", "—"],
          ["ОГРН / ОГРНИП", "—"],
          ["КПП, если применим", "—"],
          ["Юридический адрес", "Уточняется"],
          ["Почтовый адрес", "Уточняется"],
          ["Контакт по документам", "Уточняется"],
        ]
      : [];
  return section(
    "company",
    "company-details",
    `<div class="ct-company-grid"><div><h2>Реквизиты<br> компании</h2><p class="ct-company-note">${icon("file")}<span>${real.length ? "Сведения о контрагенте для документов." : "Данные будут опубликованы после подтверждения"}</span></p>${real.length ? `<button type="button" class="ct-outline-button" disabled data-ct-copy="ct-company-data" data-ct-copy-kind="company" data-ct-copy-format="company">Скопировать реквизиты ${icon("copy")}</button>` : ""}${card ? `<a class="ct-outline-button" href="${esc(publicUrl(card, p))}" data-ct-company-card>Скачать карточку компании ↗${config.company.card.format ? ` · ${esc(config.company.card.format)}` : ""}</a>` : ask("Запросить карточку компании", "general", "company-card", "company")}${feedback}</div><div>${real.length && config.company.brandRelation ? `<p>${esc(config.company.brandRelation)}</p>` : ""}${rows.length ? `<dl class="ct-company-rows"${real.length ? ' id="ct-company-data"' : ""}>${rows.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl>` : "<p>Реквизиты будут опубликованы после подтверждения. Необходимый документ можно обсудить с МСК.</p>"}</div></div>`,
  );
}
export function contactsFooter(p, nav, site, config = data) {
  const contact = channels(config).find(
    (c) => c.id === "phone" || c.id === "email",
  );
  return `<footer class="ct-footer"><div class="container"><div><a class="brand" href="${p}" aria-label="МСК — главная"><img src="${p}brand/msk-logo.webp" width="800" height="180" alt="МСК — кофемашины"></a><p>© МСК, 2026</p></div><p class="ct-origin">${esc(site.origin)}.</p><nav aria-label="Навигация в подвале">${nav.replace(/<a[^>]*>Контакты<\/a>/, "")}<a href="#company-details">Реквизиты ↑</a>${contact ? `<a href="${esc(contact.href)}" data-ct-channel="${contact.kind}">${esc(contact.label)}</a>` : ""}</nav><p id="demo-info">${site.mode === "prototype" ? "Дизайн-концепция страницы «Контакты». Примеры связи и схема — демонстрационные; адрес и реквизиты требуют подтверждения." : "МСК — профессиональные кофемашины."}</p></div></footer><dialog class="ct-map-dialog" aria-labelledby="ct-map-dialog-title"><button type="button" data-close aria-label="Закрыть схему">×</button><h2 id="ct-map-dialog-title">Демонстрационная схема</h2><img src="${p}images/contact-reference/map-demo.svg" width="1000" height="560" alt="Условные кварталы для макета, без реального адреса и координат МСК" loading="lazy"><p>Карта появится после подтверждения адреса.</p></dialog>`;
}
