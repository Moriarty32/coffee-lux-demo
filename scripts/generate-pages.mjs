import { replaceHero } from "./hero.mjs";
import "./extra-reference.mjs";
import { readFile, writeFile } from "node:fs/promises";
import { header, footer, galleryDialog } from "./site-shell.mjs";
const readJSON = async (path) =>
  JSON.parse(await readFile(new URL(path, import.meta.url), "utf8"));
const imageMeta = await readJSON("../data/demo-images.json");
const site = await readJSON("../data/site.json");
const pages = [
  ["home-demo.html", "index.html", "home", false],
  ["machine-demo.html", "kofemashina/index.html", "kofemashina", true],
  ["production-demo.html", "proizvodstvo/index.html", "proizvodstvo", true],
  ["service-demo.html", "servis/index.html", "servis", false],
  ["partners-demo.html", "partneram/index.html", "partneram", false],
  ["contacts-demo.html", "kontakty/index.html", "kontakty", false],
];
const demoNote =
  '<p class="data-note">Пример для демонстрации. Параметры, комплект и условия необходимо подтвердить перед заказом.</p>';
for (const [template, output, page, nested] of pages) {
  let html = await readFile(
    new URL(`../templates/${template}`, import.meta.url),
    "utf8",
  );
  const prefix = page === "home" ? "./" : "../";
  if (nested) {
    html = html
      .replaceAll('href="./', 'href="../')
      .replaceAll('src="./', 'src="../')
      .replaceAll('srcset="./', 'srcset="../')
      .replaceAll(", ./images/", ", ../images/");
    html = html.replace(
      /(href|src)="((?:home|machine-demo|production-demo)\.(?:css|js))"/g,
      '$1="../$2"',
    );
  }
  html = html.replace(/\{\{([\w.]+)\}\}/g, (_, path) => {
    const value = path.split(".").reduce((data, key) => data?.[key], site);
    if (value === undefined)
      throw Error(`Unknown data token ${path} in ${template}`);
    return value;
  });
  html = html.replace(/<header>[\s\S]*?<\/header>/, header(page, prefix));
  html = html.replace(/<footer\b[\s\S]*?<\/footer>/, footer(prefix, site));
  html = html.replace(
    /<link rel="icon"[^>]+>/,
    `<link rel="icon" href="${prefix}favicon.svg" type="image/svg+xml">`,
  );
  html = html.replace(
    "</head>",
    `<script type="module" src="${prefix}experience.js"></script></head>`,
  );
  if (!html.includes('property="og:image"'))
    html = html.replace(
      "</head>",
      `<meta property="og:image" content="${prefix}images/cl2-hero.webp"></head>`,
    );
  html = html.replace(
    /(<meta property="og:image" content=")[^"]*(">)/,
    `$1${site.publicDemoUrl}images/cl2-hero.webp$2`,
  );
  html = html.replace(
    "</head>",
    `<meta property="og:url" content="${site.publicDemoUrl}${page === "home" ? "" : page + "/"}"></head>`,
  );
  // Allow headings and paragraphs to wrap naturally instead of preserving screenshot line breaks.
  html = html.replace(
    /<(h1|h2|p)(\b[^>]*)>([\s\S]*?)<\/\1>/g,
    (_, tag, attrs, content) =>
      `<${tag}${attrs}>${content.replace(/<br\b[^>]*>/g, " ")}</${tag}>`,
  );
  html = html.replace(
    /<form\b([^>]*)>/g,
    `<form$1><div class="form-intro"><span class="demo-badge">Демонстрационная форма</span><p>Можно проверить заполнение. Данные не отправляются; используйте примеры.</p></div>`,
  );
  html = html.replaceAll(
    "Согласен на обработку персональных данных",
    "Пример согласия на обработку данных (необязательно в демо)",
  );
  html = html.replace(
    /<p class="(?:form-disclaimer|s-demo-form-note)">[\s\S]*?<\/p>/g,
    "",
  );
  html = html.replace(
    /<(dl|div) class="(specs|m-key-specs|r-specs)">/g,
    `${demoNote}<$1 class="$2">`,
  );
  html = html.replace(
    /(<p class="(?:demo-price|m-price)">[\s\S]*?<\/p>)/g,
    '$1<p class="price-note">Демонстрационная цена, не публичная оферта.</p>',
  );
  html = html.replace(
    /(<h[23]>12 месяцев[\s\S]*?<\/h[23]>)/g,
    '<span class="demo-badge">Пример гарантийного срока</span>$1',
  );
  html = html.replace(
    /(<section id="(?:specifications|installation)"[^>]*>)/g,
    "$1",
  );
  html = html.replace(
    '<table><caption class="visually-hidden">',
    "<table><caption>",
  );
  html = html.replace(
    /(<(?:div|p) class="(?:demo-contacts|p-demo-contact)">)/g,
    '<p class="data-note">Контакты приведены для примера и не работают.</p>$1',
  );
  html = html.replaceAll("из референса", "демонстрационной модели");
  html = html.replaceAll(
    "Собственный сервис в Москве. Поставки и обслуживание в регионах согласуем отдельно.",
    "Собственное обслуживание в Москве. Формат помощи по конкретному адресу и возможность поставки в регион требуют согласования.",
  );
  if (page === "home") {
    html = html.replace(
      /<a class="button hero-button"[\s\S]*?<\/a>/,
      `<a class="button hero-button" href="#contact" data-topic="purchase" data-source="hero">Получить предложение <span aria-hidden="true">↗</span></a><a class="underlined hero-secondary" href="./kofemashina/" data-event="product_view">Посмотреть кофемашину →</a>`,
    );
    html = html.replace(
      "<h1>Профессиональная рожковая кофемашина <span>Coffee Lux.</span></h1>",
      "<h1>Кофемашина для тех, кто работает <span>с кофе.</span></h1>",
    );
    html = html.replace(
      '<section class="equipment">',
      '<section class="container home-use"><p class="eyebrow">Ваша рабочая ситуация</p><h2>Начнём с задач заведения</h2><div class="use-grid"><article><span>01 / Кофейня</span><h3>Поток и меню</h3><p>Обсудим нагрузку в часы пик, долю молочных напитков и работу бариста.</p></article><article><span>02 / Ресторан</span><h3>Место и подключение</h3><p>Уточним пространство на стойке, водоподготовку и доступ для обслуживания.</p></article><article><span>03 / Новый проект</span><h3>Поставка и запуск</h3><p>Согласуем комплект, подготовку рабочего места и порядок передачи машины.</p></article></div></section><section class="equipment">',
    );
    html = html.replace(
      '</dl><p class="demo-price">',
      '</dl><p class="demo-price">',
    );
    html = html.replace(
      /(<img class="detail-photo"[^>]+>)/,
      '$1<p class="image-caption">Иллюстрация демонстрационной модели. Две группы, управление и работа с паром — <a href="./kofemashina/#details">рассмотрите детали →</a></p>',
    );
  }
  if (page === "kofemashina") {
    html = html.replace(
      "<h3>Для ежедневной работы за баром</h3>",
      '<p class="m-subtitle">Для ежедневной работы за баром</p>',
    );
    html = html.replace(
      /(<div class="m-offer">)([\s\S]*?<p class="m-subtitle">[\s\S]*?<\/p>)/,
      '$1<div class="m-offer-heading">$2</div>',
    );
    html = html.replace(
      '<section class="container m-features">',
      '<section id="details" class="container m-features">',
    );
    html = html.replace(
      /(<figure>)\s*(<img[^>]+>)/g,
      '$1<button type="button" class="gallery-trigger" aria-label="Рассмотреть деталь кофемашины" data-gallery>$2</button>',
    );
    html = html
      .replaceAll("Паспорт модели ↗", "Запросить паспорт →")
      .replaceAll("Схема установки ↗", "Запросить схему →")
      .replaceAll("Руководство ↗", "Запросить руководство →");
    html = html.replace(
      /(<section id="installation"[^>]*>[\s\S]*?<h2>[\s\S]*?<\/h2>)/,
      "$1" + demoNote,
    );
  }
  if (page === "proizvodstvo") {
    html = html.replace(
      /(<h2>За оборудованием[\s\S]*?<\/h2>)/,
      '$1<p class="image-caption">Сгенерированная сцена. Состав команды и распределение ответственности требуют подтверждения.</p>',
    );
    html = html.replace(
      "Москва. Здесь собрана первая партия Coffee Lux.",
      "Иллюстрация сборки. Первая партия Coffee Lux собрана в Москве.",
    );
    html = html.replace(
      "<h2>Что делаем в Москве</h2>",
      '<span class="demo-badge">Иллюстративное описание процесса</span><h2>От сборки к передаче машины</h2>',
    );
    html = html.replace("Паспорт модели <span", "Спецификация модели <span");
    html = html.replace(
      "<h2>За оборудованием — люди.</h2>",
      '<h2>За оборудованием — люди.</h2><p class="image-caption">Сцена сгенерирована. Состав команды и распределение ответственности уточняются.</p>',
    );
  }
  if (page === "servis") {
    html = html.replace(
      '<p class="s-moscow">Собственный сервис в Москве</p>',
      `<p class="s-moscow">Собственный сервис в Москве</p><p class="s-direct-contact"><span>Телефон сервиса · пример</span><strong>${site.demo.servicePhone}</strong></p>`,
    );
    html = html
      .replaceAll("Добавить фото", "Предпросмотр фото")
      .replaceAll("Запросить PDF", "Запросить документ");
    html = html.replaceAll(
      '<span class="s-pdf">PDF</span>',
      '<span class="s-pdf" aria-hidden="true">DOC</span>',
    );
  }
  if (page === "partneram")
    html = html.replace(
      '<section class="r-terms dark"',
      '<section class="r-terms dark"',
    );
  if (page === "kontakty") {
    // DOM and visual order agree: introduction → direct channels → secondary actions.
    html = html.replace(
      /(<section class="container ct-hero"><div>[\s\S]*?)(<a class="button" href="#directions">[\s\S]*?<div class="ct-hero-links">[\s\S]*?<\/div>)(<\/div><aside[\s\S]*?<\/aside>)/,
      '$1$3<div class="ct-actions">$2</div>',
    );
    html = html.replace(
      "Единый телефон</p>",
      'Единый телефон <span class="inline-demo">пример</span></p>',
    );
    html = html.replace(
      "Электронная почта</p>",
      'Электронная почта <span class="inline-demo">пример</span></p>',
    );
    html = html
      .replaceAll("Построить маршрут ↗", "Показать на схеме ↓")
      .replaceAll("Маршрут к офису ↗", "Офис на схеме ↗")
      .replaceAll("Маршрут к сервису ↗", "Сервис на схеме ↗");
    html = html
      .replaceAll("Согласовать визит →", "Подготовить запрос на визит →")
      .replaceAll("Согласовать приём →", "Подготовить запрос в сервис →");
    html = html.replaceAll(
      '<p class="ct-address-contact">',
      '<p class="address-demo">Демонстрационный адрес и контакт</p><p class="ct-address-contact">',
    );
  }
  html = replaceHero(html, page, prefix, site);
  html = html.replace(/<img\b[^>]*>/g, (tag) => {
    const match = tag.match(/src="([^" ]*\/images\/([^"/]+))"/);
    if (!match || !imageMeta[match[2]]) return tag;
    const info = imageMeta[match[2]],
      base = match[1].slice(0, match[1].lastIndexOf("/") + 1);
    tag = tag.replace(/ (?:width|height|srcset|sizes|loading)="[^"]*"/g, "");
    const hero = tag.includes('fetchpriority="high"');
    const columns =
      page === "kontakty" && !hero
        ? "(min-width: 1001px) 28vw, (min-width: 601px) 42vw, 90vw"
        : "(min-width: 1001px) 60vw, 94vw";
    return tag.replace(
      ">",
      ` width="${info.width}" height="${info.height}" loading="${hero ? "eager" : "lazy"}" decoding="async" srcset="${base}${match[2].replace(".webp", "-720.webp")} 720w, ${match[1]} ${info.width}w" sizes="${columns}">`,
    );
  });
  html = html.replace("</body>", galleryDialog + "</body>");
  if (html.includes("{{")) throw Error(`Unresolved data in ${output}`);
  await writeFile(new URL(`../${output}`, import.meta.url), html);
}
console.log("Generated six pages with shared components and data/site.json.");
