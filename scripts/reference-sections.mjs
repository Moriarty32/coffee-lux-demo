const section = (kind, title, body, id = "") =>
  `<section class="chapter ${kind}" ${id ? `id="${id}"` : ""}><div class="container"><h2>${title}</h2>${body}</div></section>`;
const rows = (items) =>
  `<dl class="reference-rows">${items.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>`;
const ask = (text, topic = "purchase") =>
  `<a href="#request" data-topic-choice="${topic}" data-inquiry="${text}">${text} →</a>`;
const photo = (name, alt, p) =>
  `<figure><button class="photo-button" type="button" aria-label="Увеличить изображение"><img src="${p}images/${name}.webp" width="1448" height="1086" loading="lazy" alt="${alt}"></button><figcaption>${alt}. Предметная визуализация по фотографиям.</figcaption></figure>`;
const faq = (items) =>
  section("reference-faq paper", "Короткие ответы", rows(items), "questions");
const documents = () =>
  section(
    "reference-documents mineral",
    "Документы для вашей машины",
    `<p>Перед использованием нужно сверить исполнение машины и версию документа. Доступные файлы уточняются при обращении.</p><div class="document-links">${["Руководство пользователя", "Подключение и подготовка", "Уход и обслуживание"].map((t) => `<div><h3>${t}</h3>${ask("Запросить: " + t, "service")}</div>`).join("")}</div>`,
    "instructions",
  );
const business = section(
  "reference-business paper",
  "Реквизиты компании",
  `<div class="compact-split"><p>Карточку компании для договора или счёта нужно запросить у команды. Реквизиты готовятся к публикации.</p>${ask("Запросить реквизиты")}</div>`,
  "company-details",
);
export function restoreReferenceSections(html, page, p) {
  const before = (className, extra) => {
    html = html.replace(
      `<section class="chapter ${className}`,
      extra + `<section class="chapter ${className}`,
    );
  };
  if (page === "") {
    before(
      "roles",
      section(
        "reference-assembly paper",
        "Свой проект. Российская сборка.",
        `<div class="construction-layout">${photo("cl2-technical", "Корпус машины", p)}<div><p>МСК собирается в России по собственному проекту. Изготовление связано с Китаем; происхождение отдельных компонентов уточняется по документации.</p><p>Одна машина — от знакомства с конструкцией до обсуждения поставки.</p><a href="${p}proizvodstvo/">О сборке и компании →</a></div></div>`,
      ),
    );
    html += faq([
      [
        "Как узнать стоимость и комплектацию?",
        "РРЦ — 240 000 ₽. Состав поставки и условия покупки обсуждаются в предложении.",
      ],
      [
        "Что подготовить для подбора машины?",
        "Поток заказов в час пик, меню, число бариста и размеры свободного места.",
      ],
      [
        "Как организован сервис?",
        "Собственный сервис — в Москве. Область и поддержка в регионах обсуждаются отдельно.",
      ],
      [
        "Можно ли стать партнёром?",
        "Расскажите о регионе, продажах оборудования и возможности организовать обслуживание.",
      ],
    ]);
  }
  if (page === "servis") {
    before(
      "coverage",
      section(
        "reference-service-terms paper",
        "Что важно уточнить заранее",
        rows([
          [
            "Ситуация и способ помощи",
            "Укажите вопрос и местонахождение машины. Доступный формат помощи обсуждается по обращению.",
          ],
          [
            "Работы, расходы и сроки",
            "Состав работ, стоимость, перевозку, детали и возможный выезд нужно согласовать до начала работ.",
          ],
          [
            "Гарантийный статус",
            "Условия проверяются по документам поставки. Заполнение формы не назначает ремонт.",
          ],
        ]),
      ),
    );
    html +=
      section(
        "reference-service-details paper",
        "Обслуживание и детали",
        rows([
          [
            "Плановое обслуживание",
            "Уточните необходимые работы и расходные материалы по документации машины.",
          ],
          [
            "Диагностика и ремонт",
            "Опишите симптомы. Доступность работ и расчёт стоимости согласуются отдельно.",
          ],
          [
            "Запчасти",
            "Укажите деталь или приложите фото. Совместимость, наличие и срок поставки требуют подтверждения.",
          ],
        ]) + ask("Уточнить запчасть", "service"),
      ) +
      documents() +
      faq([
        [
          "Можно ли обратиться без серийного номера?",
          "Да. Для первого обращения достаточно города, контакта и описания вопроса.",
        ],
        [
          "Что написать о неисправности?",
          "Что происходит, когда началось и есть ли сообщение на дисплее. Определять неисправный узел самостоятельно не требуется.",
        ],
        [
          "Как задать вопрос до покупки?",
          "Выберите тему покупки и укажите, какие условия гарантии или обслуживания нужно уточнить.",
        ],
      ]);
  }
  if (page === "kontakty") {
    const topics = section(
      "contact-topics paper",
      "Сразу к нужной теме",
      `<div class="contact-directions">${[
        [
          "purchase",
          "Покупка кофемашины",
          "cl2-hero",
          "Цена, комплектация, поставка и рабочее место.",
        ],
        [
          "service",
          "Сервис и гарантия",
          "cl2-steam",
          "Работа машины, обслуживание и запчасти.",
        ],
        [
          "partnership",
          "Региональное партнёрство",
          "cl2-technical",
          "Продажи и организация сервиса в регионе.",
        ],
      ]
        .map(
          ([topic, title, img, desc]) =>
            `<article>${photo(img, title, p)}<h3>${title}</h3><p>${desc}</p>${ask("Обсудить: " + title, topic)}</article>`,
        )
        .join("")}</div>`,
    );
    html = html.replace(
      /<section class="chapter contact-topics[\s\S]*?<\/section>/,
      topics,
    );

    before(
      "contact-topics",
      section(
        "reference-channels mineral",
        "Напишите удобным способом",
        `<div class="channel-list"><span>Telegram</span><span>WhatsApp</span><span>MAX</span></div><p>Рабочие ссылки на мессенджеры, телефон, электронная почта и график появятся после подтверждения. Сейчас можно подготовить пример обращения ниже.</p>`,
      ),
    );
    html +=
      section(
        "reference-visits paper",
        "Два повода для визита",
        `<div class="visit-layout"><div><h3>Знакомство с машиной</h3><p>Продукт, комплектация и условия покупки или сотрудничества.</p>${ask("Согласовать знакомство с машиной")}</div><div><h3>Приём оборудования</h3><p>Передачу машины на обслуживание и доставку курьером нужно согласовать с сервисом.</p>${ask("Согласовать приём оборудования", "service")}</div></div><div class="location-note"><h3>Адрес и маршрут</h3><p>Подтверждённые адреса не предоставлены. Точки на карте и маршруты будут добавлены после согласования мест посещения.</p></div>`,
        "visits",
      ) +
      section(
        "reference-visit-plan mineral",
        "Планируете приехать?",
        `<div class="compact-split"><p>Укажите цель визита и удобное время. До поездки нужно согласовать дату, адрес, график и порядок посещения.</p>${ask("Обсудить визит")}</div>`,
      ) +
      business;
  }
  const nav = {
    kofemashina: [
      ["suitability", "Для вашей кофейни"],
      ["specifications", "Характеристики"],
      ["installation", "Комплект и установка"],
      ["purchase-steps", "Покупка"],
      ["questions", "Вопросы"],
    ],
    servis: [
      ["request", "Обращение"],
      ["warranty", "Гарантия"],
      ["coverage", "География"],
      ["instructions", "Инструкции"],
      ["questions", "Вопросы"],
    ],
    partneram: [
      ["partner-terms", "Условия"],
      ["request", "Обсудить регион"],
    ],
    kontakty: [
      ["visits", "Посещение"],
      ["company-details", "Реквизиты"],
      ["request", "Обращение"],
    ],
  }[page];
  if (nav)
    html =
      `<nav class="section-nav container" aria-label="Разделы страницы">${nav.map(([id, text]) => `<a href="#${id}">${text}</a>`).join("")}</nav>` +
      html;
  return html;
}
