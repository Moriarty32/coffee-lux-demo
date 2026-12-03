import { partnerContent } from "./partner-page.mjs";
import { buyerContent } from "./buyer-page.mjs";
import { homeContent } from "./home-page.mjs";
import { assemblyContent } from "./assembly-page.mjs";
import { serviceContent } from "./service-reference-page.mjs";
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
        : page === "proizvodstvo"
          ? assemblyContent(p, site)
          : page === "servis"
            ? serviceContent(p, site)
            : restoreReferenceSections(baseContent(page, p, site), page, p);
}
