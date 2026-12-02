export function hero(page, prefix, site) {
  const d = site.demo;
  const settings = {
    home: {
      asset: "home",
      theme: "dark",
      label: "COFFEE LUX / ПРОФЕССИОНАЛЬНОЕ ОБОРУДОВАНИЕ",
      title: "Профессиональная кофемашина для вашего заведения",
      intro:
        "Познакомьтесь с Coffee Lux. Обсудим комплектацию, поставку и обслуживание для вашего проекта.",
      facts: [
        "Для кофеен и ресторанов",
        "Прямые продажи в Москве",
        "Региональное сотрудничество",
      ],
      primary: [
        "Получить предложение",
        "#contact",
        'data-topic="purchase" data-source="hero"',
      ],
      secondary: [
        "Посмотреть кофемашину",
        prefix + "kofemashina/",
        'data-event="product_view"',
      ],
    },
    kofemashina: {
      asset: "product",
      label: "ПРОФЕССИОНАЛЬНАЯ РОЖКОВАЯ КОФЕМАШИНА",
      title: "Кофемашина Coffee Lux " + d.model,
      intro:
        "Изучите устройство, комплектацию и требования к установке. Подготовим предложение под задачи вашего заведения.",
      facts: [d.groups + " группы", d.voltage, d.dimensions],
      note: "Модель и параметры демонстрационные. Стоимость и комплектация по запросу.",
      primary: ["Получить предложение", "#purchase-form", 'data-cta="hero"'],
      secondary: ["Характеристики и комплектация", "#specifications"],
    },
    proizvodstvo: {
      asset: "production",
      label: "ПРОИЗВОДСТВО И СБОРКА",
      title: "Как создаётся кофемашина Coffee Lux",
      intro:
        "Познакомьтесь с этапами сборки, устройством оборудования и подготовкой машины к передаче.",
      note: site.confirmed.assembly + ".",
      primary: ["Посмотреть этапы сборки", "#assembly-process"],
      secondary: [
        "Обсудить поставку",
        prefix + "kofemashina/?source=production#purchase-form",
      ],
    },
    servis: {
      asset: "service",
      theme: "dark",
      label: "СЕРВИС И ПОДДЕРЖКА",
      title: "Сервис кофемашин Coffee Lux",
      intro:
        "Вопросы по работе машины, обслуживанию или гарантии. Опишите ситуацию и оставьте удобный контакт.",
      contact: d.servicePhone,
      note: "Москва · " + d.hours + ". Телефон и график — примеры.",
      primary: [
        "Обратиться в сервис",
        "#service-request",
        'data-service-source="hero"',
      ],
      secondary: ["Порядок обслуживания", "#service-process"],
      help: "Укажите модель и опишите вопрос. Серийный номер необязателен.",
    },
    partneram: {
      asset: "partners",
      label: "ДИЛЕРАМ И РЕГИОНАЛЬНЫМ ПАРТНЁРАМ",
      title: "Развивайте кофейное направление с Coffee Lux",
      intro:
        "Приглашаем компании, которые продают оборудование и могут организовать сервис в своём регионе. Обсудим подходящий формат сотрудничества.",
      facts: ["Продажа оборудования", "Организация сервиса", "Ваш регион"],
      primary: [
        "Обсудить партнёрство",
        "#partner-request",
        'data-partner-placement="hero"',
      ],
      secondary: ["Условия сотрудничества", "#partner-terms"],
      help: "Расскажите о компании и регионе.",
    },
    kontakty: {
      asset: "contacts",
      label: "СВЯЗЬ С COFFEE LUX",
      title: "Контакты Coffee Lux",
      intro:
        "Покупка, сервис или партнёрство. Выберите тему обращения и удобный способ связи.",
      contact: d.phone,
      email: d.email,
      note: "Москва · " + d.hours + ". Контакты и график — примеры.",
      primary: ["Написать сообщение", "#general-question"],
      secondary: [
        "Адреса и карта",
        "#addresses",
        'data-contact-map="addresses"',
      ],
    },
  };
  const s = settings[page];
  const action = (a, primary) =>
    '<a class="' +
    (primary ? "button" : "hero-secondary-link") +
    '" href="' +
    a[1] +
    '" ' +
    (a[2] || "") +
    ">" +
    a[0] +
    "</a>";
  const image = prefix + "images/hero-" + s.asset;
  const contactTag = page === "servis" ? "span" : "button";
  return (
    '<section class="page-hero hero-' +
    s.asset +
    " hero-" +
    (s.theme || "light") +
    '">' +
    '<picture class="page-hero-photo" style="--hero-photo:url(' +
    image +
    '-desktop.webp)"><source media="(max-width: 800px)" srcset="' +
    image +
    "-mobile-480.webp 480w, " +
    image +
    '-mobile.webp 1086w" sizes="100vw"><img src="' +
    image +
    '-desktop.webp" srcset="' +
    image +
    '-desktop.webp 1942w" sizes="100vw" width="1942" height="809" alt="" fetchpriority="high" loading="eager" decoding="async"></picture>' +
    '<div class="page-hero-shade"></div><div class="container page-hero-inner"><div class="page-hero-copy">' +
    (page === "home"
      ? ""
      : '<nav class="hero-breadcrumbs" aria-label="Хлебные крошки"><a href="' +
        prefix +
        '">Главная</a><span aria-hidden="true">/</span><span>' +
        {
          kofemashina: "Кофемашина",
          proizvodstvo: "Производство",
          servis: "Сервис",
          partneram: "Партнёрам",
          kontakty: "Контакты",
        }[page] +
        "</span></nav>") +
    '<p class="eyebrow">' +
    s.label +
    "</p><h1>" +
    s.title +
    '</h1><p class="hero-intro">' +
    s.intro +
    "</p>" +
    (s.contact
      ? '<div class="hero-channels"><' +
        contactTag +
        ' type="button" data-demo-message="Демонстрационный телефон. Рабочий канал будет подключён перед запуском.">' +
        s.contact +
        "</" +
        contactTag +
        ">" +
        (s.email
          ? '<button type="button" data-demo-message="Демонстрационная электронная почта.">' +
            s.email +
            "</button>"
          : "") +
        "</div>"
      : "") +
    (s.facts
      ? '<ul class="hero-facts">' +
        s.facts.map((f) => "<li>" + f + "</li>").join("") +
        "</ul>"
      : "") +
    (s.note ? '<p class="hero-note">' + s.note + "</p>" : "") +
    '<div class="hero-actions">' +
    action(s.primary, true) +
    action(s.secondary, false) +
    "</div>" +
    (s.help ? '<p class="hero-note">' + s.help + "</p>" : "") +
    (page === "kontakty"
      ? '<div class="hero-messengers">' +
        ["Telegram", "WhatsApp", "MAX"]
          .map(
            (n) =>
              '<button type="button" data-demo-message="' +
              n +
              ': демонстрационный канал.">' +
              n +
              "</button>",
          )
          .join("") +
        "</div>"
      : "") +
    '<p class="hero-disclosure">Демонстрационная визуализация</p></div></div></section>'
  );
}
export function replaceHero(html, page, prefix, site) {
  const oldClasses = {
    home: "home-hero",
    kofemashina: "m-hero",
    proizvodstvo: "p-hero",
    servis: "s-hero",
    partneram: "r-hero",
    kontakty: "ct-hero",
  };
  const pattern = new RegExp(
    '<section class="[^"]*\\b' +
      oldClasses[page] +
      '\\b[^"]*">[\\s\\S]*?</section>',
  );
  html = html.replace(
    /<(nav|div) class="container (?:s|m|r|ct|ref)-breadcrumbs"[\s\S]*?<\/\1>/,
    "",
  );
  html = html.replace(
    pattern,
    (old) =>
      hero(page, prefix, site) +
      (page === "kofemashina"
        ? old
            .replace(/<h1>[\s\S]*?<\/h1>/, "<h2>Рассмотрите машину</h2>")
            .replace('fetchpriority="high"', 'fetchpriority="auto"')
        : page === "servis"
          ? '<section class="container hero-service-tasks">' +
            (old.match(/<aside[\s\S]*?<\/aside>/)?.[0] || "") +
            "</section>"
          : ""),
  );
  html = html
    .replace(
      '<section class="p-operations">',
      '<section id="assembly-process" class="p-operations">',
    )
    .replace(
      '<section class="container s-preparation">',
      '<section id="service-process" class="container s-preparation">',
    );
  // Addresses immediately follow the contacts hero.
  if (page === "kontakty") {
    const addresses = html.match(
      /<section id="addresses"[\s\S]*?<\/section>/,
    )?.[0];
    if (addresses)
      html = html
        .replace(addresses, "")
        .replace(
          /(<section class="page-hero[\s\S]*?<\/section>)/,
          "$1" + addresses,
        );
  }
  return html.replace(
    "</head>",
    '<link rel="stylesheet" href="' + prefix + 'hero.css"></head>',
  );
}
