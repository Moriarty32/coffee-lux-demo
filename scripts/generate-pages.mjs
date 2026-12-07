import { companySchema, generateCompanyCard } from './company-data.mjs';
import { generateLegalPages } from "./legal-pages.mjs";
import { decorateLegalForms, legalLinks } from "./legal-components.mjs";
import { partnerHero, partnerForm, partnerFooter } from "./partner-page.mjs";
import { buyerForm, buyerHero, buyerFooter } from "./buyer-page.mjs";
import { homeHero, homeForm, homeFooter } from "./home-page.mjs";
import {
  assemblyHero,
  assemblyForm,
  assemblyFooter,
} from "./assembly-page.mjs";
import {
  serviceHero,
  serviceForm,
  serviceFooter,
} from "./service-reference-page.mjs";
import {
  contactsHero,
  contactsForm,
  contactsFooter,
} from "./contact-reference-page.mjs";
import { headerContacts } from "./header-contacts.mjs";
import { feedbackModal } from "./feedback-modal.mjs";
import { content, heroMedia } from "./architecture.mjs";
import { readFile, writeFile } from "node:fs/promises";
const site = JSON.parse(
  await readFile(new URL("../data/site.json", import.meta.url), "utf8"),
);
await generateCompanyCard();
const homeSeo = {
  title: "МСК — профессиональная кофемашина для кофейни в Москве",
  description: `Рожковая кофемашина МСК: 2 высокие группы, бойлер ${site.specifications.boilerLitres} л, цена ${site.retailPrice}. Сборка в России, гарантия ${site.warranty}. Продажи в Москве и Московской области.`,
};
const buyerSeo = {
  title: `Купить кофемашину МСК — 2 группы, цена ${site.retailPrice}`,
  description: `Двухгруппная рожковая кофемашина МСК — ${site.retailPrice}. Бойлер ${site.specifications.boilerLitres} л, ТЭН ${site.specifications.heatingElementWatts} Вт, гарантия ${site.warranty}. Характеристики и условия покупки в Москве и Московской области.`,
  url: new URL("kofemashina/", site.publicDemoUrl).href,
};
const buyerBreadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Главная", item: site.publicDemoUrl },
    { "@type": "ListItem", position: 2, name: "Кофемашина МСК", item: buyerSeo.url },
  ],
};
const assemblySeo = {
  title: "Сборка кофемашин МСК в России — комплектующие и конструкция",
  description: "Сборка кофемашины МСК в России из комплектующих китайского производства. Известные параметры конструкции и вопросы по подготовке к поставке и документам.",
  url: new URL("proizvodstvo/", site.publicDemoUrl).href,
};
const assemblyBreadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Главная", item: site.publicDemoUrl },
    { "@type": "ListItem", position: 2, name: "Сборка", item: assemblySeo.url },
  ],
};
const serviceSeo = {
  title: "Сервис кофемашин МСК в Москве — гарантия и обслуживание",
  description: `Гарантия на кофемашину МСК — ${site.warranty}. Сервис в Москве, условия обслуживания в Московской области — по адресу. Вопросы эксплуатации, запчастей и документов.`,
  url: new URL("servis/", site.publicDemoUrl).href,
};
const serviceBreadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Главная", item: site.publicDemoUrl },
    { "@type": "ListItem", position: 2, name: "Сервис", item: serviceSeo.url },
  ],
};
const partnerSeo = {
  title: "Кофемашины МСК для дистрибьюторов — партнёрство в регионах",
  description: `Кофемашины МСК партиями для перепродажи — ${site.partnerPrice} за единицу. Дистрибьюторам по России: объём, оплата, поставка и сервис согласуются индивидуально.`,
  url: new URL("partneram/", site.publicDemoUrl).href,
};
const partnerBreadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Главная", item: site.publicDemoUrl },
    { "@type": "ListItem", position: 2, name: "Партнёрам", item: partnerSeo.url },
  ],
};
const pages = [
  [
    "",
    "Главная",
    "Профессиональная кофемашина МСК",
    homeSeo.description,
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
    "Профессиональная кофемашина МСК для кофейни",
    buyerSeo.description,
    "Получить предложение",
    "#request",
    "Посмотреть характеристики",
    "#specifications",
    "cl2-hero",
    "Российская сборка",
  ],
  [
    "proizvodstvo",
    "Сборка",
    assemblySeo.title,
    assemblySeo.description,
    "Обсудить поставку",
    "#request",
    "О кофемашине",
    "kofemashina/",
    "cl2-controls",
    "Проект и сборка",
  ],
  [
    "servis",
    "Сервис",
    serviceSeo.title,
    serviceSeo.description,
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
    partnerSeo.title,
    partnerSeo.description,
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
    "Контакты МСК — покупка кофемашины, партнёрство и сервис",
    "Покупка, дистрибуция и сервис МСК. Демонстрационная контактная форма; рабочие каналы, адрес и реквизиты готовятся к подтверждению.",
    "Связаться с нами",
    "#request",
    "",
    "",
    "",
    "Начнём с вашего вопроса",
  ],
];
const link = (href, prefix) => (href.startsWith("#") ? href : prefix + href);
function form(page) {
  const topic =
    page === "partneram" || page === ""
      ? "partnership"
      : page === "servis"
        ? "service"
        : "purchase";
  const field = (label, name, required = false, type = "text") =>
    "<label><span>" +
    label +
    (required ? ' <span aria-hidden="true">*</span>' : "") +
    '</span><input name="' +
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
    field("Компания", "company", true) +
    '<label>Сервисные специалисты<select name="serviceSetup"><option value="">Обсудим при обращении</option><option>Есть своя команда</option><option>Работаем со сторонним сервисом</option><option>Планируем организовать сервис</option></select></label>' +
    field("Предполагаемый объём, машин", "quantity", false, "number") +
    field("Направление деятельности", "businessActivity") +
    field("Сайт компании, если есть", "companyWebsite", false, "url") +
    "</div>" +
    field("Город или регион", "city", true) +
    '<label>Способ связи<select name="contactMethod"><option value="phone">Телефон</option><option value="email">Электронная почта</option></select></label>' +
    field("Контакт", "contact", true, "tel") +
    '<label><span>Комментарий <span data-service-required aria-hidden="true">*</span></span><textarea name="message" rows="4"></textarea><span class="error" data-error="message"></span></label><div class="service-fields">' +
    field("Серийный номер, если известен", "serial") +
    field("Где приобретена машина, если известно", "purchasePlace") +
    field(
      "Примерная дата покупки, если известна",
      "purchaseDate",
      false,
      "date",
    ) +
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
    page === "" ||
    page === "servis" ||
    page === "kofemashina" ||
    page === "partneram" ||
    page === "kontakty" ||
    page === "proizvodstvo"
      ? "#request"
      : p + "partneram/#request";
  const headerText =
    page === ""
      ? "Связаться"
      : page === "servis"
        ? "Обратиться в сервис"
        : page === "kofemashina"
          ? "Получить предложение"
          : page === "kontakty"
            ? "Написать нам"
            : page === "partneram"
              ? "Обсудить партнёрство"
              : page === "proizvodstvo"
                ? "Обсудить задачу"
                : "Партнёрам";
  const pricing =
    page === "kofemashina"
      ? '<p class="price">' +
        site.retailPrice +
        '</p><p class="hero-note">Гарантия 1 год · Продажи и сервис в Москве</p>'
      : page === "partneram"
        ? '<p class="price">' +
          site.partnerPrice +
          '</p><p class="hero-note">Партнёрский ориентир ' +
          site.partnerCondition +
          "</p>"
        : "";
  const scene = heroMedia[page];
  const desktopSmall = scene.desktop.startsWith("hero-") ? 1280 : 720;
  const hero =
    `<section class="msk-hero has-photo hero-${page || "home"}">
    <picture class="hero-picture">
      <source media="(max-width:800px)" srcset="${p}images/${scene.mobile}-720.webp 720w, ${p}images/${scene.mobile}.webp 1448w" sizes="100vw" width="1448" height="1086">
      <img class="hero-photo" src="${p}images/${scene.desktop}.webp" srcset="${p}images/${scene.desktop}-${desktopSmall}.webp ${desktopSmall}w, ${p}images/${scene.desktop}.webp ${scene.width}w" sizes="(max-width:800px) 100vw, ${scene.width === 1448 ? "60vw" : "100vw"}" width="${scene.width}" height="${scene.height}" alt="${scene.caption}" fetchpriority="high" decoding="async">
    </picture>` +
    '<div class="hero-shade"></div><div class="container"><div class="hero-copy"><p class="eyebrow">' +
    eyebrow +
    "</p><h1>" +
    title +
    "</h1>" +
    (page === "kofemashina" ? pricing : "") +
    '<p class="lead">' +
    intro +
    "</p>" +
    (page !== "kofemashina" ? pricing : "") +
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
    '<p class="visual-note">' +
    heroMedia[page].caption +
    "</p>" +
    "</div></div></section>";
  let html =
    '<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>' +
    (page === ""
      ? homeSeo.title
      : page === "kofemashina"
        ? buyerSeo.title
        : page === "partneram"
          ? partnerSeo.title
          : title) +
    '</title><meta name="description" content="' +
    (page === "kofemashina"
      ? buyerSeo.description
      : page === "partneram"
        ? partnerSeo.description
        : intro) +
    '"><meta name="robots" content="noindex, nofollow"><meta property="og:title" content="' +
    (page === ""
      ? homeSeo.title
      : page === "kofemashina"
        ? buyerSeo.title
      : page === "partneram"
        ? partnerSeo.title
        : title) +
    '"><meta property="og:description" content="' +
    (page === "partneram"
      ? partnerSeo.description
      : intro) +
    '"><meta property="og:image" content="' +
    site.publicDemoUrl +
    (page === ""
      ? "images/home-hero-reference/hero-wide-v2.webp"
      : page === "kofemashina"
        ? "images/msk-v2/hero.webp"
      : page === "proizvodstvo"
        ? "images/assembly-reference/hero.webp"
        : page === "servis"
          ? "images/service-reference/hero.webp"
          : page === "partneram"
            ? "images/partners-v2/hero.webp"
          : page === "kontakty"
            ? "images/contact-reference/hero.webp"
            : "images/cl2-hero.webp") +
    '"><meta property="og:url" content="' +
    site.publicDemoUrl +
    (page ? page + "/" : "") +
    (page === ""
      ? '"><meta property="og:type" content="website"><meta property="og:locale" content="ru_RU"><meta property="og:site_name" content="МСК — кофемашины"><meta property="og:image:width" content="2079"><meta property="og:image:height" content="756"><meta property="og:image:alt" content="Профессиональная кофемашина МСК на деревянной стойке — визуализация"><link rel="canonical" href="' + site.publicDemoUrl
      : "") +
    '"><link rel="icon" href="' +
    p +
    'brand/msk-icon.png"><link rel="stylesheet" href="' +
    p +
    'msk.css"><script type="module" src="' +
    p +
    'prototype.js"></script>' +
    (page === "kofemashina"
      ? '<link rel="canonical" href="' + buyerSeo.url + '"><meta property="og:type" content="website"><meta property="og:locale" content="ru_RU"><meta property="og:site_name" content="МСК — кофемашины"><meta property="og:image:width" content="2400"><meta property="og:image:height" content="1100"><meta property="og:image:alt" content="Двухгруппная рожковая кофемашина МСК — визуализация"><script type="application/ld+json">' + JSON.stringify(buyerBreadcrumb).replace(/</g, "\\u003c") + '</script><link rel="stylesheet" href="../buyer.css"><script type="module" src="../buyer.js"></script>'
      : "") +
    (page === "partneram"
      ? '<link rel="canonical" href="' + partnerSeo.url + '"><meta property="og:type" content="website"><meta property="og:locale" content="ru_RU"><meta property="og:site_name" content="МСК — кофемашины"><meta property="og:image:width" content="2400"><meta property="og:image:height" content="1150"><meta property="og:image:alt" content="Кофемашина МСК для региональных партнёров — предметная визуализация"><script type="application/ld+json">' + JSON.stringify(partnerBreadcrumb).replace(/</g, "\\u003c") + '</script><link rel="stylesheet" href="../partner.css"><script type="module" src="../partner.js"></script>'
      : "") +
    (page === ""
      ? '<link rel="stylesheet" href="./home.css"><link rel="stylesheet" href="./home-hero.css"><script type="module" src="./home.js"></script>'
      : "") +
    (page === "proizvodstvo"
      ? '<link rel="canonical" href="' + assemblySeo.url + '"><meta property="og:type" content="website"><meta property="og:locale" content="ru_RU"><meta property="og:site_name" content="МСК — кофемашины"><meta property="og:image:width" content="1983"><meta property="og:image:height" content="793"><meta property="og:image:alt" content="Кофемашина МСК на дубовой стойке — предметная визуализация"><script type="application/ld+json">' + JSON.stringify(assemblyBreadcrumb).replace(/</g, "\\u003c") + '</script><link rel="stylesheet" href="../assembly.css"><script type="module" src="../assembly.js"></script>'
      : "") +
    (page === "servis"
      ? '<link rel="canonical" href="' + serviceSeo.url + '"><meta property="og:type" content="website"><meta property="og:locale" content="ru_RU"><meta property="og:site_name" content="МСК — кофемашины"><meta property="og:image:width" content="1983"><meta property="og:image:height" content="793"><meta property="og:image:alt" content="Кофемашина МСК на стойке — предметная визуализация страницы сервиса"><script type="application/ld+json">' + JSON.stringify(serviceBreadcrumb).replace(/</g, "\\u003c") + '</script><link rel="stylesheet" href="../service-reference.css"><script type="module" src="../service-reference.js"></script>'
      : "") +
    (page === "kontakty"
      ? '<link rel="canonical" href="' +
        site.publicDemoUrl +
        'kontakty/"><link rel="stylesheet" href="../contact-reference.css"><script type="module" src="../contact-reference.js"></script>'
      : "") +
    '<link rel="stylesheet" href="' +
    p +
    'header-contacts.css"><link rel="stylesheet" href="' + p + 'feedback-modal.css"><link rel="stylesheet" href="' + p + 'site-layout.css"><link rel="stylesheet" href="' + p + 'legal.css"><link rel="stylesheet" href="' + p + 'shared-hero.css"><script type="module" src="' + p + 'shared-hero.js"></script><script type="module" src="' +
    p +
    'feedback-modal.js"></script>' + companySchema(site) + '</head><body data-page="' +
    page +
    '"><a class="skip" href="#main">Перейти к содержанию</a><aside class="prototype-note"><div class="container">Прототип для обсуждения <a href="#demo-info">О материалах и данных</a></div></aside><header class="site-header">' + headerContacts() + '<div class="container header-inner"><a class="brand" aria-label="МСК — главная" href="' +
    p +
    '"><img src="' +
    p +
    'brand/msk-logo.webp" width="800" height="180" alt="МСК — кофемашины"></a>' +
    '<a class="button header-primary-action' + (page === "" ? ' hp-header-action' : '') + '" href="' + headerTarget + '" aria-label="' + (page ? 'Связаться: ' + headerText : 'Связаться с МСК') + '">Связаться</a>' +
    '<button type="button" class="menu-toggle" aria-label="Меню" aria-expanded="false" aria-controls="navigation">Меню ☰</button><nav id="navigation" aria-label="Основная навигация">' +
    nav +
    '<a class="button" href="' +
    headerTarget +
    '">' +
    'Связаться' +
    '</a></nav></div></header><main id="main">' +
    (page === ""
      ? homeHero(p, site)
      : page === "kofemashina"
        ? buyerHero(p, site)
        : page === "partneram"
          ? partnerHero(p, site)
          : page === "proizvodstvo"
            ? assemblyHero(p, site)
            : page === "servis"
              ? serviceHero(p, site)
              : page === "kontakty"
                ? contactsHero(p, site)
                : hero) +
    content(page, p, site) +
    (page === ""
      ? homeForm(p, site)
      : page === "kofemashina"
        ? buyerForm()
        : page === "partneram"
          ? partnerForm(site)
          : page === "proizvodstvo"
            ? assemblyForm(p, site)
            : page === "servis"
              ? serviceForm(p, site)
              : page === "kontakty"
                ? contactsForm(p, site)
                : form(page)) +
    "</main>" +
    (page === ""
      ? homeFooter(p, nav)
      : page === "kofemashina"
        ? buyerFooter(p, nav)
        : page === "partneram"
          ? partnerFooter(p, nav)
          : page === "proizvodstvo"
            ? assemblyFooter(p, nav)
            : page === "servis"
              ? serviceFooter(p, nav, site)
              : page === "kontakty"
                ? contactsFooter(p, nav, site)
                : '<footer><div class="container"><div class="split"><div><a class="brand" aria-label="МСК — главная" href="' +
                  p +
                  '"><img src="' +
                  p +
                  'brand/msk-logo.webp" width="800" height="180" alt="МСК — кофемашины"></a><p>' +
                  site.origin +
                  ".</p><p>" +
                  site.geography +
                  '</p></div><nav aria-label="Навигация в подвале">' +
                  nav +
                  '</nav></div><p id="demo-info">МСК — рабочее название. Прототип для согласования. Изображения — визуализации. Телефон и реквизиты компании опубликованы. Формы работают в деморежиме.</p><button type="button" data-privacy>О данных формы</button></div></footer>') +
    feedbackModal(p) +
    '<dialog class="image-dialog" aria-label="Увеличенное изображение"><button type="button" data-close aria-label="Закрыть">×</button><img alt=""><p>Предметная визуализация по фотографиям</p></dialog><dialog class="privacy-dialog" aria-label="О данных формы"><button type="button" data-close>Закрыть</button><p>Форма демонстрирует заполнение. Введённые данные не отправляются. Политика и проект отдельного согласия доступны по ссылкам под формой.</p></dialog></body></html>';
  html = decorateLegalForms(html.replace('</footer>', legalLinks(p) + '</footer>'), p);
  await writeFile(
    new URL("../" + (page ? page + "/" : "") + "index.html", import.meta.url),
    html,
  );
}
await generateLegalPages(site);
console.log("Generated six commercial and four legal МСК pages.");
