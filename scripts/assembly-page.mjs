import evidence from "../data/assembly-evidence.json" with { type: "json" };

const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const section = (kind, id, body) =>
  `<section class="ap-section ap-${kind}" id="${id}"><div class="container">${body}</div></section>`;
const ask = (label, scenario = "", block = "", subject = "") =>
  `<a class="ap-action" href="#request" data-assembly-request="${scenario}" data-assembly-block="${block}"${subject ? ` data-assembly-subject="${subject}"` : ""}>${label}<span aria-hidden="true">→</span></a>`;
const route = (p, slug, label, scenario, block) =>
  `<a class="ap-link" href="${p}${slug}/" data-assembly-path="${scenario}" data-assembly-block="${block}">${label} →</a>`;
const approved = (item) =>
  item?.approved === true &&
  item.source &&
  item.date &&
  item.model &&
  item.scope;
const photo = (p, file, alt, width, height, caption) =>
  `<figure class="ap-figure"><button class="photo-button" type="button" aria-label="Увеличить: ${esc(alt)}"><img src="${p}${esc(file)}" width="${width}" height="${height}" alt="${esc(alt)}" loading="lazy"><span class="ap-expand" aria-hidden="true">↗</span></button><figcaption>${esc(caption)}</figcaption></figure>`;

// Evidence modules stay out of public HTML until their owner confirms the source,
// model, scope and publication. See docs/assembly-materials.md for the data contract.
export function assemblyChecks(p) {
  const c = evidence.checks;
  if (!approved(c) || !c.media?.real || !c.rows?.length) return "";
  return section(
    "checks",
    "checks",
    `<p class="eyebrow">Готовность конкретного изделия</p><h2>Что проверяем перед передачей машины</h2><p>${esc(c.scope)}</p><div class="ap-evidence-layout"><div class="ap-table-wrap"><table><caption>${esc(c.model)} · ${esc(c.date)}</caption><thead><tr><th>Что проверяем</th><th>Как проверяем</th><th>Где фиксируем</th></tr></thead><tbody>${c.rows.map((r) => `<tr><th scope="row">${esc(r.what)}</th><td>${esc(r.how)}</td><td>${esc(r.record)}</td></tr>`).join("")}</tbody></table><details><summary>Режимы и критерии проверки</summary><p>${esc(c.criteria)}</p><p>${esc(c.responsible)}. ${esc(c.recheck)}</p></details></div>${photo(p, c.media.file, c.media.alt, c.media.width, c.media.height, c.media.caption)}</div>`,
  );
}
export function assemblyStages(p) {
  const stages = evidence.stages.filter((s) => approved(s) && s.media?.real);
  if (!stages.length) return "";
  return section(
    "stages",
    "assembly-process",
    `<p class="eyebrow">Работа команды</p><h2>Как собирается машина</h2><ol class="ap-stages">${stages.map((s, i) => `<li>${photo(p, s.media.file, s.media.alt, s.media.width, s.media.height, s.media.caption)}<div><span class="ap-number">${String(i + 1).padStart(2, "0")}</span><h3>${esc(s.title)}</h3><p>${esc(s.operation)}</p><p>${esc(s.meaning)}</p></div></li>`).join("")}</ol>`,
  );
}
function documents(p) {
  const docs = evidence.documents.filter((d) => approved(d) && d.file);
  return docs.length
    ? `<ul class="ap-document-files">${docs.map((d) => `<li><a href="${p}${esc(d.file)}" data-assembly-document="${esc(d.id)}">${esc(d.title)} ↗</a><p>${esc(d.purpose)}</p><small>${esc(d.model)} · ${esc(d.revision)} · ${esc(d.format)} · ${esc(d.size)}</small></li>`).join("")}</ul>`
    : "";
}

import { lineArt, documentMockup } from "./assembly-art.mjs";
const refImage = (p, name, alt, cls = "") => {
  const [w, h] = {
    front: [1600, 1000],
    controls: [1600, 900],
    groups: [1200, 1000],
  }[name];
  return `<img class="${cls}" src="${p}images/home-reference/${name}.webp" srcset="${p}images/home-reference/${name}-800.webp 800w, ${p}images/home-reference/${name}.webp ${w}w" sizes="(max-width:800px) 92vw, ${name === "front" ? "46vw" : "30vw"}" width="${w}" height="${h}" alt="${alt}" loading="lazy">`;
};
const refPhoto = (p, name, alt, extra = "") =>
  `<button class="photo-button ar-photo" type="button" aria-label="Увеличить: ${alt}">${refImage(p, name, alt)}${extra}<span class="ap-expand" aria-hidden="true">⌕</span></button>`;
const mockBadge = (text) => `<span class="ar-mock-badge">${text}</span>`;
function preparationMockup() {
  return section(
    "preparation",
    "checks",
    `<div class="ar-preparation-grid"><div><div class="ar-title-row"><h2>Подготовка МСК к передаче</h2>${mockBadge("Макет блока проверок")}</div><p class="ar-preparation-intro">Состав проверок, режимы и подтверждение результата уточняются для конкретной поставки МСК.</p><div class="ar-table-wrap"><table><thead><tr><th>Что уточняем</th><th>Описание процедуры</th><th>Подтверждение</th></tr></thead><tbody><tr><th scope="row">Соединения и подача воды</th><td>Метод и критерии проверки</td><td>Фото или запись результата</td></tr><tr><th scope="row">Нагрев и управление</th><td>Режимы и порядок проверки</td><td>Фото или запись результата</td></tr><tr><th scope="row">Комплектность</th><td>Для конкретной поставки</td><td>Состав поставки</td></tr></tbody></table></div>${ask("Уточнить подготовку к поставке", "", "checks", "Подготовка машины к поставке")}</div><div class="ar-sample-sheet" aria-label="Образец структуры, не протокол проверки"><span class="ar-paper-clip" aria-hidden="true"></span><strong>ОБРАЗЕЦ<br>СТРУКТУРЫ</strong><dl><div><dt>Модель</dt><dd></dd></div><div><dt>Дата</dt><dd></dd></div><div><dt>Проверка</dt><dd></dd></div></dl></div></div><p class="ar-evidence-note">Реальные процедуры и результаты требуют подтверждения.</p>`,
  );
}
function processMockup(p) {
  const steps = [
    ["parts", "Комплектующие", "Происхождение<br>и состав узлов"],
    ["tools", "Сборочные операции", "Состав и порядок операций"],
    ["gauge", "Подготовка", "Проверки<br>и настройка"],
    ["box", "Передача", "Комплект, документы<br>и упаковка"],
  ];
  return section(
    "process",
    "assembly-process",
    `<div class="ar-title-row"><h2>Схема этапов сборки</h2>${mockBadge("Схема для макета. Этапы уточняются с командой")}</div><ol class="ar-process-grid">${steps.map(([icon, title, text], i) => `<li>${lineArt(icon, "ar-process-art")}<div><span class="ar-step-number">0${i + 1}</span><h3>${title}</h3><p>${text}</p></div></li>`).join("")}</ol><div class="ar-video-placeholder" aria-label="Иллюстрация места для будущего видео, видео пока не предоставлено"><span class="ar-video-image">${refImage(p, "controls", "Деталь корпуса — предметная визуализация")}<span aria-hidden="true">▶</span></span><p>Место для реального видео сборки</p></div>`,
  );
}
export function assemblyHero(p, site) {
  return `<section class="ap-hero ar-reference-hero"><picture class="ap-hero-picture"><source media="(max-width:800px)" srcset="${p}images/assembly-reference/hero-mobile-480.webp 480w, ${p}images/assembly-reference/hero-mobile.webp 740w" sizes="100vw" width="740" height="2126"><source media="(max-width:1100px)" srcset="${p}images/home-reference/hero-1280.webp 1280w, ${p}images/home-reference/hero.webp 2400w" sizes="100vw" width="2400" height="1530"><img src="${p}images/assembly-reference/hero.webp" srcset="${p}images/assembly-reference/hero-1280.webp 1280w, ${p}images/assembly-reference/hero.webp 1983w" sizes="100vw" width="1983" height="793" alt="Кофемашина МСК на дубовой стойке — предметная визуализация по фото аппарата" fetchpriority="high"></picture><div class="container ap-hero-inner"><nav class="ap-breadcrumbs" aria-label="Хлебные крошки"><a href="${p}">Главная</a><span aria-hidden="true">/</span><span aria-current="page">Сборка</span></nav><div class="ap-hero-copy"><p class="eyebrow">Собственный проект. Сборка в России</p><h1>Сборка в России<br>кофемашин МСК</h1><p class="ap-intro">Собираем в России из комплектующих китайского производства. Для кофеен Москвы и области и дистрибьюторов по России.</p><div class="ap-hero-actions">${ask("Обсудить покупку", "purchase", "hero")}${ask("Обсудить партнёрство", "partnership", "hero")}</div><p class="ap-hero-facts"><span>2 высокие группы</span><span>Бойлер ${site.specifications.boilerLitres} л</span><span>Гарантия ${site.warranty}</span></p></div></div></section>`;
}
export function assemblyContent(p, site) {
  const s = site.specifications;
  return (
    `<nav class="ap-local-nav" aria-label="На странице"><div class="container"><a href="#origin">Происхождение</a><a href="#checks">Проверки</a><a href="#construction">Конструкция</a><a href="#documents">Документы</a><a href="#support">Поддержка</a></div></nav>` +
    section(
      "origin",
      "origin",
      `<div class="ar-origin-grid"><div><h2>Российская сборка МСК</h2><p>МСК — профессиональная рожковая кофемашина собственного проекта. Сборка выполняется в России из комплектующих китайского производства.</p></div><figure class="ar-origin-photo">${refPhoto(p, "controls", "Панель управления МСК — визуализация")}</figure><ol class="ar-origin-facts"><li><span>01</span>Собственный проект</li><li><span>02</span>Сборка в России</li><li><span>03</span>Комплектующие из Китая</li></ol></div>`,
    ) +
    (assemblyChecks(p) || preparationMockup()) +
    section(
      "construction",
      "construction",
      `<h2>Конструкция рожковой кофемашины</h2><div class="ar-construction-grid"><figure class="ar-machine-figure">${refPhoto(p, "front", "Кофемашина МСК целиком, метки 1 2 — визуализация", '<span class="ar-photo-mark ar-photo-mark-one" aria-hidden="true">1</span> <span class="ar-photo-mark ar-photo-mark-two" aria-hidden="true">2</span>')}</figure><div class="ar-detail-photos"><figure>${refPhoto(p, "controls", "Панель с таймером МСК — визуализация")}</figure><figure>${refPhoto(p, "groups", "Группы и манометр МСК — визуализация")}</figure></div><div class="ar-specifications"><ul><li>Две высокие группы</li><li>Бойлер ${s.boilerLitres} л · нержавеющая сталь</li><li>Таймеры экстракции</li><li>ТЭН ${s.heatingElementWatts} Вт</li><li>Экономайзер</li><li>${s.dimensionsMm.join(" × ")} мм · ${s.weightKg} кг</li></ul>${route(p, "kofemashina", "Характеристики и комплектация МСК", "purchase", "construction")}</div></div><p class="ar-construction-note">Предметные визуализации. 1 — панель управления, 2 — рабочая зона. Мощность указана для ТЭНа; порядок осей габаритов — по паспорту.</p>`,
    ) +
    (assemblyStages(p) || processMockup(p)) +
    section(
      "documents",
      "documents",
      `<div class="ar-title-row"><h2>Паспорт и документы на МСК</h2>${mockBadge("Место для реальных документов")}</div><div class="ar-documents-grid"><div class="ar-books" aria-label="Иллюстрации для макета, реальные документы пока не предоставлены">${documentMockup(p, "Паспорт", "machine")}${documentMockup(p, "Руководство", "manual")}${documentMockup(p, "Гарантийные<br>условия", "shield")}</div><div class="ar-documents-copy"><p>Уточните применимые документы для модели и исполнения до согласования поставки.</p><ul><li>Модель и исполнение</li><li>Комплект поставки</li><li>Идентификация машины</li></ul>${ask("Уточнить комплект документов", "", "documents", "Комплект документов на машину")}</div></div>${documents(p)}<p class="ar-documents-note">Обложки — иллюстрации для макета. Состав и наличие документов требуют подтверждения.</p>`,
    ) +
    section(
      "support",
      "support",
      `<div class="ar-support-grid"><div><h2>Гарантия<br>и поддержка</h2><p class="ap-warranty">${site.warranty}</p></div><div class="ar-support-content"><div class="ar-support-audiences"><article><h3>Кофейне</h3><p>Сервисная команда находится в Москве. Выезд и обслуживание в Московской области — для вашего адреса.</p></article><article><h3>Дистрибьютору</h3><p>Обсудим диагностику на месте, запчасти и распределение сервисных работ.</p></article></div><p class="ar-support-note">Порядок обращения и расходы фиксируются в условиях сотрудничества.</p><div class="ap-support-links"><a href="${p}servis/" class="ap-link" data-assembly-service="conditions">Условия гарантии и сервиса →</a><a href="${p}servis/#request" class="ap-link" data-assembly-service="owner">Уже пользуетесь машиной? В сервис →</a></div></div></div>`,
    ) +
    section(
      "faq",
      "questions",
      `<div class="ar-faq-grid"><h2>Вопросы о сборке МСК</h2><div class="ap-faq">${[
        [
          "Где собирается МСК и откуда комплектующие?",
          "Сборка кофемашины МСК выполняется в России из комплектующих китайского производства. Адрес сборочной площадки и возможность посещения уточняются отдельно до заказа.",
          '<a class="ap-link" href="#origin">О российской сборке МСК →</a>',
        ],
        [
          "Проверяют ли каждую машину перед передачей?",
          "Состав и охват проверок нужно подтвердить для конкретной поставки. Уточните режимы, критерии, дату и способ фиксации результата. Таблица на странице — макет структуры; реальные результаты проверок пока не предоставлены.",
          ask("Уточнить проверки машины", "", "questions", "Проверки конкретной машины перед передачей"),
        ],
        [
          "Можно ли увидеть реальную сборку МСК?",
          "Реальные фото и видео сборочных операций пока не опубликованы. На странице показаны предметные визуализации кофемашины. Формат демонстрации готовой машины и возможность визита согласуются отдельно.",
          ask("Уточнить материалы о сборке", "", "questions", "Реальные материалы и демонстрация сборки МСК"),
        ],
        [
          "Какие документы запросить на кофемашину?",
          "Уточните паспорт, руководство, гарантийные условия и сведения о модели, исполнении и комплекте поставки. Состав и наличие файлов требуют подтверждения. Обложки на странице — иллюстрации для макета.",
          ask("Уточнить паспорт и документы", "", "questions", "Паспорт и документы на исполнение МСК"),
        ],
        [
          "Как связаны сборка, установка и сервис?",
          "Российская сборка описывает происхождение машины. Параметры подключения уточняются по паспорту. Сервисная команда МСК находится в Москве; условия установки, выезда и обслуживания согласуются для конкретного адреса.",
          `<a class="ap-link" href="${p}servis/">Гарантия и сервис МСК →</a>`,
        ],
      ]
        .map(
          ([q, a, link], i) =>
            `<details${i === 0 ? " open" : ""}><summary>${q}</summary><p>${a}</p>${link}</details>`,
        )
        .join("")}</div></div>`,
    ) +
    section(
      "offers",
      "offers",
      `<div class="ar-offers-grid"><h2>Выберите свой<br>следующий шаг</h2><article><h3>Для своей кофейни</h3><p class="ap-offer-region">Москва и Московская область</p><p class="ap-price"><strong>${site.retailPrice}</strong></p><p>Комплектация и условия<br>поставки — в предложении</p>${ask("Обсудить покупку", "purchase", "offers")}${route(p, "kofemashina", "Цена и комплектация МСК", "purchase", "offers")}</article><article><h3>Для продаж в регионе</h3><p class="ap-offer-region">Дистрибуция по России</p><p class="ap-price"><strong>${site.partnerPrice.replace(/^от\s*/i, "От ")}</strong><span>за единицу<br>в партии</span></p><p>Для перепродажи. Цена зависит от партии.<br>Условия согласуем индивидуально.</p>${ask("Обсудить партнёрство", "partnership", "offers")}${route(p, "partneram", "Условия дистрибуции МСК", "partnership", "offers")}</article></div>`,
    )
  );
}
const field = (label, name, autocomplete, type = "text", required = false) =>
  `<label class="ap-field ap-field-${name}"><span${name === "city" ? " data-assembly-city-label" : ""}>${label}</span><input name="${name}" type="${type}" autocomplete="${autocomplete}"${required ? " required" : ""} aria-describedby="ap-error-${name}"${name === "city" ? ' placeholder="Например, Москва"' : ""}><span class="error" id="ap-error-${name}" data-error="${name}"></span></label>`;
export function assemblyForm(p, site) {
  const working = Boolean(site.leadEndpoint);
  return section(
    "request",
    "request",
    `<div class="ar-request-grid"><div><h2 id="request-title" tabindex="-1">Обсудим<br>вашу задачу</h2><p>Покупка для кофейни или поставка партии. Выберите подходящий вариант.</p><div class="ar-request-links"><a class="ap-link" href="${p}servis/#request" data-assembly-service="form">Нужен сервис? Перейти →</a><a class="ap-link" href="${p}kontakty/">Все контакты →</a></div></div><form data-page="proizvodstvo" data-endpoint="${esc(site.leadEndpoint || "")}" novalidate aria-labelledby="request-title"><input type="hidden" name="requestPage" value="proizvodstvo"><input type="hidden" name="topic" value=""><input type="hidden" name="requestBlock" value="form"><fieldset class="ap-scenarios" aria-describedby="ap-error-scenario"><legend class="ar-visually-hidden">Цель обращения *</legend><label><input type="radio" name="scenario" value="purchase"><span>Для моей кофейни</span></label><label><input type="radio" name="scenario" value="partnership"><span>Для дистрибуции</span></label><span class="error" id="ap-error-scenario" data-error="scenario"></span></fieldset><p class="ap-form-description" aria-live="polite">Выберите цель — уточним поля обращения.</p>${field("Компания *", "company", "organization")}${field("Город или населённый пункт *", "city", "address-level2", "text", true)}<fieldset class="ap-contact-method"><legend class="ar-visually-hidden">Один контакт *</legend><div><button type="button" data-assembly-contact="phone" aria-pressed="true">Телефон</button><button type="button" data-assembly-contact="email" aria-pressed="false">Email</button></div><select hidden name="contactMethod" aria-label="Способ связи"><option value="phone">Телефон</option><option value="email">Email</option></select></fieldset>${field("Контакт *", "contact", "tel", "tel", true)}${field("Имя — необязательно", "name", "name")}<label class="ap-field ap-field-subject" hidden>Тема — можно изменить<input name="requestSubject" value="" maxlength="200"></label><label class="ap-field">Комментарий — необязательно<textarea name="message" rows="2" placeholder="Расскажите о задаче: покупка, предполагаемый объём, условия…"></textarea></label><div class="ar-form-bottom"><p class="form-intro ap-form-data">ⓘ ${working ? "Условия обращения согласуются отдельно." : "Демонстрационная форма · данные не отправляются"} <button type="button" data-privacy>О данных</button></p><button class="button" type="submit">${working ? "Запросить предложение" : "Проверить заполнение"}</button></div><p class="form-status" role="status" tabindex="-1"></p></form></div>`,
  );
}
export function assemblyFooter(p, nav) {
  return `<footer class="ap-footer"><div class="container"><a class="brand" href="${p}" aria-label="МСК — главная"><img src="${p}brand/msk-logo.webp" width="800" height="180" alt="МСК — кофемашины"></a><nav aria-label="Навигация в подвале">${nav}</nav><p>Сборка в России из комплектующих<br>китайского производства.</p><p id="demo-info">Дизайн-концепция страницы «Сборка». Изображения — предметные визуализации. Макеты проверок и документов не подтверждают реальные процедуры. Форма без отправки.</p></div></footer>`;
}
