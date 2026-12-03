import { partnerContent } from "./partner-page.mjs";
import { buyerContent } from "./buyer-page.mjs";
import { homeContent } from "./home-page.mjs";
import { restoreReferenceSections } from "./reference-sections.mjs";
const media = (name, alt, p) =>
  `<figure><button class="photo-button" type="button" aria-label="Увеличить изображение"><img src="${p}images/${name}.webp" srcset="${p}images/${name}-720.webp 720w, ${p}images/${name}.webp 1448w" sizes="(max-width:800px) 90vw, 55vw" width="1448" height="1086" alt="${alt}" loading="lazy"></button><figcaption>${alt}. Предметная визуализация по фотографиям.</figcaption></figure>`;
const wrap = (kind, body, id = "") =>
  `<section class="chapter ${kind}" ${id ? `id="${id}"` : ""}><div class="container">${body}</div></section>`;
const heading = (label, title) =>
  `<div class="section-heading"><p class="eyebrow">${label}</p><h2>${title}</h2></div>`;
const row = (title, text, href, cta = "Подробнее") =>
  `<div class="info-row"><h3>${title}</h3><div><p>${text}</p>${href ? `<a href="${href}">${cta} →</a>` : ""}</div></div>`;
const paths = (p) =>
  wrap(
    "route-choice paper",
    `<div class="route-layout"><div><p class="eyebrow">Ваш следующий шаг</p><h2>Работать с МСК</h2></div><a class="route-main" href="${p}partneram/"><h3>Развивать продажи в регионе</h3><p>Для компаний, готовых продавать оборудование и организовать обслуживание.</p><span>Партнёрские условия ↗</span></a><a href="${p}kofemashina/" class="route-secondary"><h3>Выбрать машину для кофейни</h3><p>Покупка в Москве и области. Сервис — по согласованному адресу.</p><span>Кофемашина МСК ↗</span></a></div>`,
  );
const roles = (p, full = false) =>
  wrap(
    "roles graphite",
    heading("Региональное партнёрство", "Продажи и сервис в вашем регионе") +
      `<div class="role-table"><div class="role-head"><span>МСК</span><span>Региональный партнёр</span></div><div><p>Обсуждаем продукт, объём партии и условия поставки.</p><p>Представляете компанию и регион, определяете задачи продаж.</p></div><div><p>Согласуем доступный формат технического взаимодействия.</p><p>Обсуждаете организацию обслуживания на своей территории.</p></div></div><a class="button" href="${full ? "#request" : p + "partneram/#request"}">Обсудить свой регион</a>`,
  );
function baseContent(page, p, site) {
  if (page === "")
    return (
      paths(p) +
      wrap(
        "product-story mineral",
        `<div class="product-story-layout">${media("cl2-hero", "Машина со стороны бариста", p)}<div>${heading("Конструкция", "Рассмотрите рабочую зону")}<dl class="detail-list"><div><dt>Панель управления</dt><dd>Клавиши и дисплей на передней панели.</dd></div><div><dt>Манометр</dt><dd>Прибор расположен слева под панелью.</dd></div><div><dt>Корпус</dt><dd>Стальные поверхности и чёрные боковины.</dd></div></dl><p class="price">${site.retailPrice}</p><p class="small-note">Рекомендованная розничная цена. Комплектацию и условия поставки согласуем в предложении.</p><a href="${p}kofemashina/">Изучить кофемашину →</a></div></div>`,
      ) +
      roles(p) +
      wrap(
        "support-editorial paper",
        `<div class="editorial-layout"><div>${heading("Сборка и сопровождение", "От проекта до работы за стойкой")}<p>Одна машина и понятные направления обращения.</p></div><div>${row("Российская сборка", "Машина собирается по собственному проекту.", p + "proizvodstvo/")}${row("Гарантия — 1 год", "Условия покрытия и порядок обращения уточняются перед поставкой.", p + "servis/#warranty")}${row("Сервис в Москве", "Поддержка техники и сервисного центра.", p + "servis/")}</div></div>`,
      )
    );
  if (page === "proizvodstvo")
    return (
      wrap(
        "origin paper",
        `<div class="editorial-layout">${heading("Роль команды", "Свой проект. Российская сборка.")}<div><p class="lead">МСК собирается в России по собственному проекту команды.</p><p>Кофемашина собирается в России из комплектующих китайского производства. Комплектацию и состав поставки согласуем для конкретной машины.</p></div></div>`,
      ) +
      wrap(
        "construction mineral",
        `<div class="construction-layout">${media("cl2-technical", "Корпус и задняя панель", p)}<div>${heading("Внешние узлы", "Конструкция крупным планом")}<p>Рассмотрите корпус, рабочую зону и расположение органов управления в галерее машины.</p><a href="${p}kofemashina/">К ракурсам и характеристикам →</a></div></div>`,
      ) +
      wrap(
        "documents paper",
        `<div class="compact-split">${heading("Перед поставкой", "Документы и комплект")}<div><p>Техническую спецификацию, состав поставки и гарантийный порядок уточняем при обсуждении машины.</p><a href="#request">Задать вопрос команде →</a></div></div>`,
      ) +
      paths(p)
    );
  if (page === "servis")
    return (
      wrap(
        "inquiry-list paper",
        heading("С чего начать", "Выберите свой вопрос") +
          ["Работа машины", "Гарантийное обращение", "Обслуживание"]
            .map(
              (t, i) =>
                `<a class="inquiry-row" href="#request" data-topic-choice="service" data-inquiry="${t}"><h3>${t}</h3><p>${["Опишите, что происходит при использовании.", "Укажите вопрос и сведения о покупке, если они есть.", "Расскажите о ситуации и месте установки."][i]}</p><span aria-hidden="true">↗</span></a>`,
            )
            .join(""),
      ) +
      wrap(
        "help-process mineral",
        `<div class="editorial-layout">${heading("Как получить помощь", "Начните с описания")}<ol class="steps"><li><h3>Опишите ситуацию</h3><p>Что происходит с машиной и когда возник вопрос.</p></li><li><h3>Укажите город и контакт</h3><p>Это поможет обсудить доступный способ поддержки.</p></li><li><h3>Уточните дальнейшие действия</h3><p>После подключения рабочего канала команда сможет согласовать порядок обращения. Серийный номер и фото — при наличии.</p></li></ol></div>`,
      ) +
      wrap(
        "coverage paper",
        `<div class="editorial-layout">${heading("География", "Москва и регионы")}<div>${row("Москва", "Работают техники и сервисный центр. Московская область обсуждается отдельно.")}${row("Другие регионы", "Поддержка зависит от присутствия партнёра и его сервисных возможностей. Региональное направление развивается.")}</div></div>`,
        "coverage",
      ) +
      wrap(
        "service-warranty graphite",
        `<div class="warranty-layout"><div><p class="eyebrow">Срок гарантии</p><p class="warranty-value">1 год</p></div><div><h2>Порядок обращения</h2><p>Условия покрытия и гарантийного обращения необходимо уточнить перед поставкой. Сведения о покупке помогут при обсуждении.</p><a href="#request" data-topic-choice="service" data-inquiry="Гарантийное обращение">Задать вопрос о гарантии →</a></div></div>`,
        "warranty",
      )
    );
  return (
    wrap(
      "contact-topics paper",
      heading("Тема обращения", "К нужному разговору") +
        [
          [
            "partnership",
            "Партнёрство",
            "Регион, партия и организация сервиса.",
          ],
          [
            "purchase",
            "Покупка",
            "Кофемашина для заведения в Москве и области.",
          ],
          ["service", "Сервис", "Работа машины, гарантия и обслуживание."],
        ]
          .map(
            ([v, t, d]) =>
              `<a class="inquiry-row" href="#request" data-topic-choice="${v}"><h3>${t}</h3><p>${d}</p><span aria-hidden="true">↗</span></a>`,
          )
          .join(""),
    ) +
    wrap(
      "contact-location mineral",
      `<div class="compact-split">${heading("Связь и посещение", "Сначала согласуем обращение")}<div><p>Рабочие контакты и адрес приёма будут опубликованы после подтверждения.</p><p>В прототипе можно выбрать тему и проверить заполнение формы.</p><a href="#request">Подготовить вопрос →</a></div></div>`,
    )
  );
}
export const heroMedia = {
  "": {
    desktop: "hero-home-desktop",
    mobile: "cl2-hero",
    width: 1942,
    height: 809,
    caption: "Кофемашина в интерьере. Визуализация.",
  },
  kofemashina: {
    desktop: "hero-product-desktop",
    mobile: "cl2-hero",
    width: 1942,
    height: 809,
    caption: "Предметная визуализация по фотографиям.",
  },
  proizvodstvo: {
    desktop: "cl2-controls",
    mobile: "cl2-controls",
    width: 1448,
    height: 1086,
    caption: "Панель управления. Предметная визуализация.",
  },
  servis: {
    desktop: "service-panel",
    mobile: "cl2-steam",
    width: 1774,
    height: 887,
    caption: "Внешние узлы машины. Предметная визуализация.",
  },
  partneram: {
    desktop: "cl2-technical",
    mobile: "cl2-technical",
    width: 1448,
    height: 1086,
    caption: "Задняя панель машины. Предметная визуализация.",
  },
  kontakty: {
    desktop: "hero-product-desktop",
    mobile: "cl2-hero",
    width: 1942,
    height: 809,
    caption: "Кофемашина МСК. Предметная визуализация.",
  },
};

export function content(page, p, site) {
  return page === ""
    ? homeContent(p, site)
    : page === "kofemashina"
      ? buyerContent(p, site)
      : page === "partneram"
        ? partnerContent(p, site)
        : restoreReferenceSections(baseContent(page, p, site), page, p);
}
