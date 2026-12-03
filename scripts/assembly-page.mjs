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
  `<a class="ap-action" href="#request" data-assembly-request="${scenario}" data-assembly-block="${block}"${subject ? ` data-assembly-subject="${subject}"` : ""}>${label}<span aria-hidden="true">↗</span></a>`;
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

export function assemblyHero(p) {
  return `<section class="ap-hero"><picture class="ap-hero-picture"><source media="(max-width:800px)" srcset="${p}images/assembly/hero-mobile-480.webp 480w, ${p}images/assembly/hero-mobile.webp 836w" sizes="100vw" width="836" height="1881"><source media="(max-width:1100px)" srcset="${p}images/home-reference/hero-1280.webp 1280w, ${p}images/home-reference/hero.webp 2400w" sizes="100vw" width="2400" height="1530"><img src="${p}images/hero-home-desktop.webp" srcset="${p}images/hero-home-desktop.webp 1942w" sizes="100vw" width="1942" height="809" alt="Кофемашина МСК в интерьере — предметная визуализация" fetchpriority="high"></picture><div class="container ap-hero-inner"><nav class="ap-breadcrumbs" aria-label="Хлебные крошки"><a href="${p}">Главная</a><span aria-hidden="true">/</span><span aria-current="page">Сборка</span></nav><div class="ap-hero-copy"><p class="eyebrow">Собственный проект. Сборка в России</p><h1>Сборка<br>кофемашин МСК</h1><p class="ap-intro">Собираем профессиональную кофемашину по собственному проекту из комплектующих китайского производства. Для кофеен Москвы и области и дистрибьюторов по России.</p><div class="ap-hero-actions">${ask("Обсудить покупку", "purchase", "hero")}${ask("Обсудить партнёрство", "partnership", "hero")}</div><p class="ap-hero-facts"><span>2 высокие группы</span><span>Бойлер 10 л</span><span>Гарантия 1 год</span></p></div></div></section><div class="ap-source-note"><p class="container">Предметная визуализация по фотографии аппарата. Не фото места сборки.</p></div>`;
}
export function assemblyContent(p, site) {
  const hasChecks = Boolean(
    approved(evidence.checks) &&
    evidence.checks.media?.real &&
    evidence.checks.rows?.length,
  );
  return (
    `<nav class="ap-local-nav" aria-label="На странице"><div class="container"><a href="#origin">Происхождение</a>${hasChecks ? '<a href="#checks">Проверки</a>' : ""}<a href="#construction">Конструкция</a><a href="#documents">Документы</a><a href="#support">Поддержка</a></div></nav>` +
    section(
      "origin",
      "origin",
      `<div class="ap-editorial"><div><p class="eyebrow">Происхождение</p><h2>Что мы делаем<br>в России</h2></div><div><p class="ap-lead">МСК — кофемашина собственного проекта. Сборка выполняется в России, комплектующие поступают из Китая.</p><p>Сейчас собираем одну профессиональную модель. Российская сборка не означает российское происхождение всех деталей.</p><dl class="ap-origin-lines"><div><dt>Проект</dt><dd>Собственный</dd></div><div><dt>Сборка</dt><dd>Россия</dd></div><div><dt>Комплектующие</dt><dd>Китай</dd></div></dl></div></div>`,
    ) +
    assemblyChecks(p) +
    section(
      "construction",
      "construction",
      `<div class="ap-section-heading"><div><p class="eyebrow">Одна модель · известная конструкция</p><h2>Конструкция<br>крупным планом</h2></div><p>Две высокие группы, открытая рабочая зона и управление на передней панели.</p></div><div class="ap-construction-layout"><figure class="ap-machine"><button class="photo-button" type="button" aria-label="Увеличить кофемашину МСК"><img src="${p}images/home-viewport/machine.webp" srcset="${p}images/home-viewport/machine-800.webp 800w, ${p}images/home-viewport/machine-1100.webp 1100w, ${p}images/home-viewport/machine.webp 1536w" sizes="(max-width:800px) 90vw, 58vw" width="1536" height="1024" alt="МСК: две группы, передняя панель, манометр слева и две паровые трубки — визуализация" loading="lazy"><span class="ap-expand" aria-hidden="true">↗</span></button><figcaption>Визуализация внешнего вида по фотографии аппарата. Внутренние узлы не показаны.</figcaption></figure><div><ol class="ap-parts"><li><span>01</span><div><h3>Две высокие группы</h3><p>Расположены в рабочей зоне под передней панелью.</p></div></li><li><span>02</span><div><h3>Таймеры экстракции</h3><p>Для отслеживания времени приготовления.</p></div></li><li><span>03</span><div><h3>Бойлер 10 л</h3><p>Из нержавеющей стали. На внешнем изображении не виден.</p></div></li><li><span>04</span><div><h3>ТЭН 3500 Вт</h3><p>Мощность нагревательного элемента. Суммарная мощность аппарата не подтверждена.</p></div></li></ol><p class="ap-economizer">В машине предусмотрен экономайзер.</p>${route(p, "kofemashina", "Все характеристики кофемашины", "purchase", "construction")}</div></div>`,
    ) +
    assemblyStages(p) +
    section(
      "documents",
      "documents",
      `<div class="ap-editorial"><div><p class="eyebrow">До сделки и при передаче</p><h2>Документы<br>на вашу машину</h2><p>Состав документов и комплекта нужно согласовать для конкретной поставки.</p></div><div><div class="ap-document-topic"><span class="ap-number">01</span><div><h3>Модель и эксплуатация</h3><p>Паспорт, руководство и требования к подключению — предмет запроса до покупки.</p></div></div><div class="ap-document-topic"><span class="ap-number">02</span><div><h3>Ваша поставка</h3><p>Комплектация, условия передачи и гарантийный порядок — для одной машины или партии.</p></div></div><div class="ap-document-topic"><span class="ap-number">03</span><div><h3>Конкретный экземпляр</h3><p>Какие сведения идентифицируют вашу машину и какие результаты проверок могут быть переданы.</p></div></div>${documents(p)}${evidence.documents.some((d) => approved(d) && d.file) ? "" : '<p class="ap-doc-note">Публичные файлы пока не предоставлены. Запрос комплекта не означает наличие готового пакета.</p>'}${ask("Уточнить комплект документов", "", "documents", "Комплект документов на машину")}</div></div>`,
    ) +
    section(
      "support",
      "support",
      `<div class="ap-support-header"><div><p class="eyebrow">После покупки</p><h2>Гарантия и поддержка</h2></div><p class="ap-warranty"><strong>${site.warranty}</strong><span>гарантия на кофемашину</span></p></div><div class="ap-support-grid"><article><h3>Кофейне в Москве и области</h3><p>Собственный сервис находится в Москве. Условия выезда и обслуживания в Московской области согласуем для конкретного адреса.</p><p>Порядок обращения, покрытие гарантии и распределение расходов нужно уточнить перед поставкой.</p></article><article><h3>Дистрибьютору в регионе</h3><p>Для региональной поставки обсуждаем схему поддержки с партнёром: приём обращений, диагностику на месте, детали, работы и перевозку.</p><p>Ответственность сторон и начало гарантийного срока для партии согласуются отдельно.</p></article></div><div class="ap-support-links"><a href="${p}servis/" class="ap-link" data-assembly-service="conditions">Условия гарантии и сервиса →</a><a href="${p}servis/#request" class="ap-link" data-assembly-service="owner">Уже пользуетесь машиной? Обратиться в сервис →</a></div>`,
    ) +
    section(
      "faq",
      "questions",
      `<div class="ap-editorial"><div><p class="eyebrow">Перед решением</p><h2>Что ещё<br>важно знать</h2></div><div class="ap-faq">${[
        [
          "Как оценить машину под нагрузку кофейни?",
          "В обращении опишите меню и ожидаемый пик заказов. Известны две высокие группы, бойлер 10 л и таймеры экстракции. Подтверждённой производительности в чашках в час нет — на её основе нельзя рассчитывать пропускную способность точки.",
        ],
        [
          "Что известно о подключении?",
          "ТЭН — 3500 Вт. Это мощность нагревательного элемента, а не подтверждённая суммарная мощность машины. Параметры электролинии, воды и слива нужны из технической документации именно вашего исполнения.",
        ],
        [
          "Что входит в указанную цену?",
          "240 000 ₽ — цена машины для кофейни Москвы и Московской области. От 200 000 ₽ за единицу — ориентир при закупке партии для перепродажи. Комплектация, налоговый состав, доставка и установка требуют отдельного согласования.",
        ],
        [
          "Чем подтверждается готовность конкретной машины?",
          "Характеристики модели описывают конструкцию. Проверка образца, контроль партии и проверка передаваемого экземпляра имеют разный охват. Результаты проверок МСК пока не предоставлены для публикации; тему технической подготовки можно включить в обращение.",
        ],
        [
          "Какие условия зафиксировать для повторной партии?",
          "В запросе можно перечислить исполнение, состав поставки, объём, логистику и сервис. Минимальная партия и порядок согласования изменений пока не подтверждены. Партнёрский статус и условия поставок определяются отдельно.",
        ],
      ]
        .map(
          ([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`,
        )
        .join(
          "",
        )} ${ask("Задать вопрос о технической подготовке", "", "questions", "Техническая подготовка машины")}</div></div>`,
    ) +
    section(
      "offers",
      "offers",
      `<p class="eyebrow">Следующий шаг</p><h2>МСК для вашей задачи</h2><div class="ap-offers-grid"><article><p class="ap-offer-region">Москва и Московская область</p><h3>Для своей кофейни</h3><p class="ap-price"><strong>${site.retailPrice}</strong><span>за кофемашину</span></p><p>Обсудим комплектацию, поставку и условия обслуживания по адресу.</p>${ask("Обсудить покупку", "purchase", "offers")}${route(p, "kofemashina", "Подробнее о кофемашине", "purchase", "offers")}</article><article><p class="ap-offer-region">Дистрибуция по России</p><h3>Для продаж в регионе</h3><p class="ap-price"><strong>От 200 000 ₽</strong><span>за единицу в партии для перепродажи</span></p><p>Цена зависит от партии. Условия сотрудничества согласуем индивидуально.</p>${ask("Обсудить партнёрство", "partnership", "offers")}${route(p, "partneram", "Условия для дистрибьюторов", "partnership", "offers")}</article></div>`,
    )
  );
}

const field = (label, name, autocomplete, type = "text", required = false) =>
  `<label class="ap-field ap-field-${name}"><span${name === "city" ? " data-assembly-city-label" : ""}>${label}</span><input name="${name}" type="${type}" autocomplete="${autocomplete}"${required ? " required" : ""} aria-describedby="ap-error-${name}"><span class="error" id="ap-error-${name}" data-error="${name}"></span></label>`;
export function assemblyForm(p, site) {
  const working = Boolean(site.leadEndpoint);
  return section(
    "request",
    "request",
    `<div class="ap-editorial"><div><p class="eyebrow">Обращение в МСК</p><h2 id="request-title" tabindex="-1">Обсудим<br>вашу задачу</h2><p>Покупка для кофейни или поставка партии для продаж в регионе — выберите подходящий вариант.</p><aside class="form-intro ap-demo-notice"><strong>${working ? "Условия согласуются отдельно" : "Демонстрационная форма"}</strong><p>${working ? "Отправка обращения не подтверждает заказ, наличие или статус партнёра." : "Приём обращений не подключён. Данные не отправляются. Используйте примеры."}</p></aside><a class="ap-link" href="${p}servis/#request" data-assembly-service="form">По действующей машине — в сервис →</a></div><form data-page="proizvodstvo" data-endpoint="${esc(site.leadEndpoint || "")}" novalidate aria-labelledby="request-title"><input type="hidden" name="requestPage" value="proizvodstvo"><input type="hidden" name="topic" value=""><input type="hidden" name="requestBlock" value="form"><fieldset class="ap-scenarios" aria-describedby="ap-error-scenario"><legend>Цель обращения *</legend><label><input type="radio" name="scenario" value="purchase"><span>Для моей кофейни</span></label><label><input type="radio" name="scenario" value="partnership"><span>Для дистрибуции</span></label><span class="error" id="ap-error-scenario" data-error="scenario"></span></fieldset><p class="ap-form-description" aria-live="polite">Выберите цель — уточним поля обращения.</p>${field("Компания *", "company", "organization")}${field("Населённый пункт *", "city", "address-level2", "text", true)}<fieldset class="ap-contact-method"><legend>Один контакт *</legend><div><button type="button" data-assembly-contact="phone" aria-pressed="true">Телефон</button><button type="button" data-assembly-contact="email" aria-pressed="false">Email</button></div><select hidden name="contactMethod" aria-label="Способ связи"><option value="phone">Телефон</option><option value="email">Email</option></select></fieldset>${field("Телефон *", "contact", "tel", "tel", true)}${field("Имя — необязательно", "name", "name")}<label class="ap-field">Тема — можно изменить<input name="requestSubject" value="" placeholder="Например, комплектация машины" maxlength="200"></label><label class="ap-field">Комментарий — необязательно<textarea name="message" rows="3" placeholder="Расскажите о вашей задаче"></textarea></label><p class="ap-form-data">${working ? "Данные передаются при отправке обращения." : "Предпросмотр без передачи данных."} <button type="button" data-privacy>О данных формы</button></p><button class="button" type="submit">${working ? "Выберите цель обращения" : "Проверить заполнение"}</button><p class="form-status" role="status" tabindex="-1"></p></form></div>`,
  );
}
export function assemblyFooter(p, nav) {
  return `<footer class="ap-footer"><div class="container"><div class="ap-footer-top"><div><a class="brand" href="${p}" aria-label="МСК — главная"><img src="${p}brand/msk-logo.webp" width="800" height="180" alt="МСК — кофемашины"></a><p>Сборка в России из комплектующих<br>китайского производства.</p></div><nav aria-label="Навигация в подвале">${nav}</nav></div><div class="ap-footer-bottom"><button type="button" data-privacy>О данных формы</button><p id="demo-info">Демонстрационный сайт. Изображения — предметные визуализации. Рабочие контакты и приём обращений готовятся к подключению.</p></div></div></footer>`;
}
