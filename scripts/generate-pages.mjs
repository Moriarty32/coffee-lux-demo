import { readFile, writeFile } from "node:fs/promises";
const site = JSON.parse(
  await readFile(new URL("../data/site.json", import.meta.url), "utf8"),
);
const pages = [
  [
    "",
    "Главная",
    "Профессиональная кофемашина МСК",
    "Российская сборка. Ищем партнёров для продаж и сервиса в регионах. Прямые продажи — в Москве",
    "Обсудить партнёрство",
    "partneram/#request",
    "Кофемашина для кофейни",
    "kofemashina/",
    "cl2-hero",
    "Для дистрибьюторов и кофеен",
  ],
  [
    "kofemashina",
    "Кофемашина",
    "Кофемашина МСК для кофейни",
    "Российская сборка, гарантия 1 год и сервис в Москве. Рассмотрите машину и запросите условия покупки",
    "Получить предложение",
    "#request",
    "Характеристики",
    "#specifications",
    "cl2-hero",
    "Для своей кофейни",
  ],
  [
    "proizvodstvo",
    "Сборка",
    "Российская сборка кофемашины МСК",
    "Собираем машину по собственному проекту. Рассказываем о конструкции и подходе к сборке",
    "Обсудить поставку",
    "#request",
    "О кофемашине",
    "kofemashina/",
    "cl2-controls",
    "Проект и сборка",
  ],
  [
    "servis",
    "Сервис и гарантия",
    "Сервис и гарантия МСК",
    "Гарантия на кофемашину — 1 год. В Москве работают наши техники и сервисный центр",
    "Обратиться в сервис",
    "#request",
    "Гарантия и обслуживание",
    "#warranty",
    "cl2-steam",
    "Поддержка владельцев",
  ],
  [
    "partneram",
    "Партнёрам",
    "Партнёрство с МСК в вашем регионе",
    "Приглашаем компании, готовые продавать кофемашины и организовать их обслуживание. Обсудим регион, объём закупки и условия сотрудничества",
    "Обсудить партнёрство",
    "#request",
    "Изучить кофемашину",
    "kofemashina/",
    "cl2-technical",
    "Дистрибьюторам",
  ],
  [
    "kontakty",
    "Контакты",
    "Контакты МСК",
    "Покупка кофемашины, партнёрство и сервис — выберите тему обращения",
    "Связаться с нами",
    "#request",
    "",
    "",
    "",
    "Начнём с вашего вопроса",
  ],
];
const link = (href, prefix) => (href.startsWith("#") ? href : prefix + href);
const image = (name, alt, prefix) =>
  '<figure><button class="photo-button" type="button" aria-label="Увеличить изображение"><img src="' +
  prefix +
  "images/" +
  name +
  '.webp" alt="' +
  alt +
  '" width="1448" height="1086" loading="lazy"></button><figcaption>' +
  alt +
  ". Визуализация по ранее предоставленным фотографиям.</figcaption></figure>";
const card = (title, text, href, prefix, cta = "Подробнее →") =>
  "<article><h3>" +
  title +
  "</h3><p>" +
  text +
  "</p>" +
  (href ? '<a href="' + link(href, prefix) + '">' + cta + "</a>" : "") +
  "</article>";
const section = (title, content, id = "") =>
  '<section class="section container"' +
  (id ? ' id="' + id + '"' : "") +
  "><h2>" +
  title +
  "</h2>" +
  content +
  "</section>";
function content(page, p) {
  const paths =
    '<div class="cards two">' +
    card(
      "Партнёрам",
      "Продажа оборудования и организация обслуживания в своём регионе. Обсудим компанию, объём партии и условия поставки.",
      "partneram/",
      p,
      "Условия партнёрства →",
    ) +
    card(
      "Для своей кофейни",
      "Покупка одной машины для заведения в Москве. Уточним комплектацию, установку и обслуживание.",
      "kofemashina/",
      p,
      "Посмотреть машину →",
    ) +
    "</div>";
  const support =
    '<div class="cards">' +
    card(
      "Российская сборка",
      "Машина собирается по собственному проекту.",
      "proizvodstvo/",
      p,
    ) +
    card(
      "Гарантия " + site.warranty,
      "Порядок обращения и условия покрытия уточняются перед поставкой.",
      "servis/#warranty",
      p,
    ) +
    card(
      "Сервис в Москве",
      "В Москве работают техники и сервисный центр. Возможность обслуживания в области обсуждается отдельно.",
      "servis/",
      p,
    ) +
    "</div>";
  if (page === "")
    return (
      section("Ваш путь к МСК", paths) +
      section(
        "Одна машина. Два направления работы.",
        '<div class="split">' +
          image("cl2-hero", "Общий вид кофемашины со стороны бариста", p) +
          '<div><p class="eyebrow">Профессиональная кофемашина</p><h3>Познакомьтесь с конструкцией</h3><p>Рабочее название машины — МСК. Рассмотрите корпус, панель управления и рабочую зону.</p><a class="button" href="' +
          p +
          'kofemashina/">Изучить кофемашину</a></div></div>',
      ) +
      section(
        "Развиваем региональное партнёрство",
        '<p class="lead">Ищем компании, которые смогут продавать машины и организовать сервис в своём регионе.</p><a class="button" href="' +
          p +
          'partneram/#request">Обсудить свой регион</a>',
      ) +
      section("Сборка, гарантия и поддержка", support)
    );
  if (page === "kofemashina")
    return (
      section(
        "Рассмотрите машину",
        '<div class="cards">' +
          image("cl2-hero", "Вид спереди", p) +
          image("cl2-technical", "Задняя панель", p) +
          image("cl2-controls", "Панель управления и манометр", p) +
          "</div>",
      ) +
      section(
        "Характеристики",
        '<p class="lead">Подробная техническая спецификация готовится к публикации.</p><p>Бойлер, мощность, габариты, масса и требования к подключению будут указаны после проверки документации машины.</p><a href="#request">Запросить технические данные →</a>',
        "specifications",
      ) +
      section(
        "Что входит в предложение",
        '<p class="lead">Состав комплектации, подготовку рабочего места и условия поставки уточним при обращении.</p><p>Рекомендованная розничная цена — <strong>' +
          site.retailPrice +
          "</strong>. Доставку и состав предложения необходимо согласовать.</p>",
        "installation",
      ) +
      section("Сборка и обслуживание", support) +
      section(
        "Покупка для вашего заведения",
        "<p>" +
          site.geography +
          '</p><a class="button" href="#request">Получить предложение</a><p>Представляете региональную компанию? <a href="' +
          p +
          'partneram/">Посмотрите партнёрские условия →</a></p>',
      )
    );
  if (page === "proizvodstvo")
    return (
      section(
        "Собственный проект. Российская сборка.",
        '<div class="split"><div><p class="lead">МСК собирается в России по собственному проекту команды.</p><p>Изготовление связано с Китаем. Подробный состав и происхождение отдельных компонентов уточняются по документации.</p><p>Здесь собраны сведения о проекте и доступные изображения внешних узлов. Подробности технологии сборки будут дополнены материалами команды.</p></div>' +
          image("cl2-technical", "Задняя панель и корпус машины", p) +
          "</div>",
      ) + section("Продолжить знакомство", paths)
    );
  if (page === "servis")
    return (
      section(
        "Гарантия — " + site.warranty,
        '<p class="lead">Срок гарантии согласован. Условия покрытия и порядок гарантийного обращения необходимо уточнить перед поставкой.</p><p>Опишите вопрос, укажите город и способ связи. Сведения о покупке, серийный номер и изображение помогут, если они у вас есть.</p>',
        "warranty",
      ) +
      section(
        "Где доступна поддержка",
        '<div class="cards">' +
          card("Москва", "Работают техники и сервисный центр.", null, p) +
          card(
            "Московская область",
            "Возможность обслуживания согласовывается индивидуально.",
            null,
            p,
          ) +
          card(
            "Другие регионы",
            "Условия зависят от присутствия партнёра и его сервисных возможностей. Региональное направление развивается.",
            null,
            p,
          ) +
          "</div>",
      ) +
      section(
        "Как обратиться",
        '<p class="lead">Достаточно города, контакта и описания ситуации.</p><p>Серийный номер и фото необязательны. Рабочий телефон, часы сервиса и адрес приёма будут добавлены после подтверждения.</p><a class="button" href="#request">Подготовить обращение</a>',
      )
    );
  if (page === "partneram")
    return (
      section(
        "Кому подойдёт сотрудничество",
        '<div class="cards">' +
          card(
            "Поставщикам оборудования",
            "Работаете с профессиональным кофейным оборудованием и помогаете заведениям выбрать машину.",
            null,
            p,
          ) +
          card(
            "Региональным компаниям",
            "Знаете свой рынок и планируете развивать продажи оборудования.",
            null,
            p,
          ) +
          card(
            "Сервисным командам",
            "Обслуживаете кофейное оборудование и хотите обсудить направление продаж.",
            null,
            p,
          ) +
          "</div>",
      ) +
      section(
        "Что обсудим вместе",
        '<div class="cards">' +
          card(
            "Компания и регион",
            "Расскажите о деятельности, опыте и территории работы.",
            null,
            p,
          ) +
          card(
            "Партия и поставка",
            "Обсудим предполагаемый объём, цену и коммерческие условия. Минимальный заказ пока не установлен.",
            null,
            p,
          ) +
          card(
            "Продажи и обслуживание",
            "Уточним, как можно организовать техническую поддержку в вашем регионе.",
            null,
            p,
          ) +
          "</div><p>Обучение, материалы, эксклюзивные условия и отсрочка могут стать предметом переговоров.</p>",
        "partner-terms",
      ) +
      section(
        "Машина для партнёра",
        '<div class="split">' +
          image("cl2-hero", "Кофемашина МСК, общий вид", p) +
          "<div><h3>Российская сборка по собственному проекту</h3><p>Гарантия — " +
          site.warranty +
          '. Подробную комплектацию, спецификацию и условия поставки обсуждаем с партнёром.</p><a class="button" href="' +
          p +
          'kofemashina/">Изучить кофемашину</a></div></div>',
      )
    );
  return (
    section(
      "Выберите тему",
      '<div class="cards">' +
        card(
          "Партнёрство",
          "Продажа оборудования и организация сервиса в регионе.",
          "partneram/#request",
          p,
          "Обсудить партнёрство →",
        ) +
        card(
          "Покупка",
          "Кофемашина для заведения в Москве.",
          "kofemashina/#request",
          p,
          "Обсудить покупку →",
        ) +
        card(
          "Сервис",
          "Вопрос по машине, гарантии или обслуживанию.",
          "servis/#request",
          p,
          "Подготовить обращение →",
        ) +
        "</div>",
    ) +
    section(
      "Контакты и посещение",
      '<p class="lead">Рабочие телефон, электронная почта и адрес пока не предоставлены.</p><p>График, способы связи и порядок визита появятся после подтверждения. Для обсуждения прототипа можно проверить форму ниже.</p>',
    )
  );
}
function form(page) {
  const topic =
    page === "partneram" || page === ""
      ? "partnership"
      : page === "servis"
        ? "service"
        : "purchase";
  const field = (label, name, required = false, type = "text") =>
    "<label>" +
    label +
    (required ? ' <span aria-hidden="true">*</span>' : "") +
    '<input name="' +
    name +
    '" type="' +
    type +
    '" ' +
    (required ? "required" : "") +
    '><span class="error" data-error="' +
    name +
    '"></span></label>';
  return (
    '<section id="request" class="section request"><div class="container split"><div><p class="eyebrow">Обращение в МСК</p><h2>' +
    ({
      partneram: "Расскажите о компании и регионе",
      servis: "Опишите ваш вопрос",
      kofemashina: "Обсудим покупку",
    }[page] || "Начнём разговор") +
    '</h2><p>Рабочие каналы связи готовятся к подключению.</p><p class="data-note form-intro">Прототип для согласования. Форма проверяет заполнение, данные не отправляются. Используйте примеры.</p></div><form novalidate data-page="' +
    (page || "home") +
    '"><input type="hidden" name="requestPage" value="' +
    (page || "home") +
    '"><label>Тема<select name="topic">' +
    [
      ["partnership", "Партнёрство"],
      ["purchase", "Покупка"],
      ["service", "Сервис"],
    ]
      .map(
        ([v, t]) =>
          '<option value="' +
          v +
          '"' +
          (v === topic ? " selected" : "") +
          ">" +
          t +
          "</option>",
      )
      .join("") +
    "</select></label>" +
    field("Имя", "name") +
    '<div class="partner-fields">' +
    field("Компания", "company") +
    '<label>Сервисные специалисты<select name="serviceSetup"><option value="">Обсудим при обращении</option><option>Есть своя команда</option><option>Работаем со сторонним сервисом</option><option>Планируем организовать сервис</option></select></label>' +
    field("Предполагаемый объём, машин", "quantity", false, "number") +
    "</div>" +
    field("Город или регион", "city", true) +
    '<label>Способ связи<select name="contactMethod"><option value="phone">Телефон</option><option value="email">Электронная почта</option></select></label>' +
    field("Контакт", "contact", true, "tel") +
    '<label>Комментарий<textarea name="message" rows="4"></textarea><span class="error" data-error="message"></span></label><div class="service-fields">' +
    field("Серийный номер, если известен", "serial") +
    '<label>Фото, если есть<input type="file" name="photo" accept="image/jpeg,image/png,image/webp"><span class="file-note">Локальный предпросмотр, до 10 МБ.</span></label><img class="upload-preview" alt="Предпросмотр выбранного фото" hidden><button type="button" class="remove-photo" hidden>Убрать фото</button></div><button class="button" type="submit">Проверить обращение</button><p class="form-status" role="status" tabindex="-1"></p></form></div></section>'
  );
}
for (const [
  page,
  label,
  title,
  intro,
  cta,
  target,
  secondary,
  secondTarget,
  photo,
  eyebrow,
] of pages) {
  const p = page ? "../" : "./";
  const nav = pages
    .slice(1)
    .map(
      ([r, l]) =>
        '<a href="' +
        p +
        r +
        '/"' +
        (r === page ? ' aria-current="page"' : "") +
        ">" +
        l +
        "</a>",
    )
    .join("");
  const headerTarget =
    page === "servis" ||
    page === "kofemashina" ||
    page === "partneram" ||
    page === "kontakty"
      ? "#request"
      : p + "partneram/#request";
  const headerText =
    page === "servis"
      ? "Обратиться в сервис"
      : page === "kofemashina"
        ? "Получить предложение"
        : page === "kontakty"
          ? "Связаться с нами"
          : "Партнёрам";
  const pricing =
    page === "kofemashina"
      ? '<p class="price">' +
        site.retailPrice +
        '</p><p class="hero-note">Рекомендованная розничная цена</p>'
      : page === "partneram"
        ? '<p class="price">' +
          site.partnerPrice +
          '</p><p class="hero-note">Партнёрский ориентир ' +
          site.partnerCondition +
          "</p>"
        : "";
  const hero =
    '<section class="msk-hero ' +
    (photo ? "has-photo" : "compact") +
    '">' +
    (photo
      ? '<img class="hero-photo" src="' +
        p +
        "images/" +
        photo +
        '.webp" width="1448" height="1086" alt="" fetchpriority="high">'
      : "") +
    '<div class="hero-shade"></div><div class="container"><div class="hero-copy"><p class="eyebrow">' +
    eyebrow +
    "</p><h1>" +
    title +
    '</h1><p class="lead">' +
    intro +
    "</p>" +
    pricing +
    '<div class="actions"><a class="button" data-primary href="' +
    link(target, p) +
    '">' +
    cta +
    "</a>" +
    (secondary
      ? '<a href="' + link(secondTarget, p) + '">' + secondary + "</a>"
      : "") +
    "</div>" +
    (page === ""
      ? '<p class="hero-note">Российская сборка · Гарантия 1 год · Сервис в Москве</p>'
      : "") +
    (photo
      ? '<p class="visual-note">Предметная визуализация по фотографиям</p>'
      : '<p class="hero-note">Рабочие контакты ожидают подтверждения</p>') +
    "</div></div></section>";
  const html =
    '<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>' +
    title +
    '</title><meta name="description" content="' +
    intro +
    '"><meta name="robots" content="noindex, nofollow"><meta property="og:title" content="' +
    title +
    '"><meta property="og:description" content="' +
    intro +
    '"><meta property="og:image" content="' +
    site.publicDemoUrl +
    'images/cl2-hero.webp"><meta property="og:url" content="' +
    site.publicDemoUrl +
    (page ? page + "/" : "") +
    '"><link rel="icon" href="' +
    p +
    'brand/msk-icon.png"><link rel="stylesheet" href="' +
    p +
    'msk.css"><script type="module" src="' +
    p +
    'prototype.js"></script></head><body data-page="' +
    page +
    '"><a class="skip" href="#main">Перейти к содержанию</a><aside class="prototype-note"><div class="container">Прототип для обсуждения <a href="#demo-info">О материалах и данных</a></div></aside><header class="site-header"><div class="container header-inner"><a class="brand" aria-label="МСК — главная" href="' +
    p +
    '"><img src="' +
    p +
    'brand/msk-logo.webp" width="800" height="180" alt="МСК — кофемашины"></a><button type="button" class="menu-toggle" aria-expanded="false" aria-controls="navigation">Меню ☰</button><nav id="navigation" aria-label="Основная навигация">' +
    nav +
    '<a class="button" href="' +
    headerTarget +
    '">' +
    headerText +
    '</a></nav></div></header><main id="main">' +
    hero +
    content(page, p) +
    form(page) +
    '</main><footer><div class="container"><div class="split"><div><a class="brand" aria-label="МСК — главная" href="' +
    p +
    '"><img src="' +
    p +
    'brand/msk-logo.webp" width="800" height="180" alt="МСК — кофемашины"></a><p>' +
    site.origin +
    ".</p><p>" +
    site.geography +
    '</p></div><nav aria-label="Навигация в подвале">' +
    nav +
    '</nav></div><p id="demo-info">МСК — рабочее название. Название юридического лица и реквизиты ожидают подтверждения. Предметные изображения — ранее подготовленные визуализации по фотографиям. Цены и срок гарантии указаны по уточнениям клиента. Контакты и отправка обращений готовятся к подключению.</p><button type="button" data-privacy>О данных формы</button></div></footer><dialog class="image-dialog" aria-label="Увеличенное изображение"><button type="button" data-close aria-label="Закрыть">×</button><img alt=""><p>Предметная визуализация по фотографиям</p></dialog><dialog class="privacy-dialog" aria-label="О данных формы"><button type="button" data-close>Закрыть</button><p>Форма демонстрирует заполнение. Введённые данные не отправляются. Юридические тексты будут добавлены после согласования.</p></dialog></body></html>';
  await writeFile(
    new URL("../" + (page ? page + "/" : "") + "index.html", import.meta.url),
    html,
  );
}
console.log("Generated six МСК pages from client-confirmed positioning.");
