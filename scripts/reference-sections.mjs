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
  }[page];
  if (nav)
    html =
      `<nav class="section-nav container" aria-label="Разделы страницы">${nav.map(([id, text]) => `<a href="#${id}">${text}</a>`).join("")}</nav>` +
      html;
  return html;
}
