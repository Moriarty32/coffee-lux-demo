const cta = (
  text = "Получить предложение",
  context = "purchase",
  secondary = false,
) =>
  `<a ${secondary ? "" : 'class="button"'} href="#request" data-buyer-cta="${context}">${text}${secondary ? " →" : ""}</a>`;
const photo = (name, alt, p) =>
  `<figure><button class="photo-button" type="button" aria-label="Увеличить: ${alt}"><img src="${p}images/${name}.webp" srcset="${p}images/${name}-720.webp 720w, ${p}images/${name}.webp 1448w" sizes="(max-width:800px) 90vw, 55vw" width="1448" height="1086" alt="${alt}" loading="lazy"></button><figcaption>${alt}. Визуализация по фотографиям МСК.</figcaption></figure>`;
const section = (kind, id, body) =>
  `<section class="chapter buyer-${kind}" id="${id}"><div class="container">${body}</div></section>`;
const rows = (items) =>
  `<dl class="buyer-rows">${items.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>`;
export function buyerContent(p, site) {
  const spec = site.specifications;
  const dimensions = spec.dimensionsMm.join(" × ");
  const specifications = [
    ["Рабочие группы", `${spec.groups}, высокие`],
    ["Бойлер", `${spec.boilerLitres} л, ${spec.boilerMaterial.toLowerCase()}`],
    ["Таймеры экстракции", "Есть"],
    ["Экономайзер", "Есть"],
    ["Мощность ТЭНа", `${spec.heatingElementWatts.toLocaleString("ru-RU")} Вт`],
    ["Габариты", `${dimensions} мм`],
    ["Масса", `${spec.weightKg} кг`],
  ];
  return (
    section(
      "fit paper",
      "suitability",
      `<div class="editorial-layout"><div><p class="eyebrow">Ваша кофейня</p><h2>Подойдёт ли МСК вашей кофейне?</h2><p>Для обсуждения нагрузки укажите пиковое число заказов, долю молочных напитков и количество бариста.</p></div>${rows(
        [
          [
            "Пиковые заказы",
            "Сколько напитков нужно приготовить в самый загруженный час и в короткую очередь внутри него.",
          ],
          [
            "Меню",
            "Доля капучино и латте, объёмы порций и другие напитки в меню.",
          ],
          [
            "Работа за стойкой",
            "Сколько бариста работает одновременно и какое оборудование уже установлено.",
          ],
        ],
      )}</div>`,
    ) +
    section(
      "work graphite",
      "specifications",
      `<div class="buyer-work-heading"><div><p class="eyebrow">Устройство и рабочая зона</p><h2>МСК в работе и деталях</h2></div><p>Одна машина в разных ракурсах. Рассмотрите корпус и рабочую зону вместе с бариста: фотографии открываются в полном размере.</p></div><div class="buyer-gallery">${photo("cl2-hero", "Общий вид со стороны бариста", p)}<div>${photo("cl2-controls", "Клавиши, дисплей и манометр", p)}${photo("cl2-steam", "Паровая трубка и поддон", p)}</div></div><div class="buyer-work-notes">${rows(
        [
          [
            "Контроль экстракции",
            "Таймеры экстракции позволяют следить за временем приготовления. Расположение клавиш, дисплея и манометра можно рассмотреть на фотографиях.",
          ],
          [
            "Две высокие группы",
            "В машине предусмотрены две высокие рабочие группы. Совместимость с вашей посудой оцените при знакомстве: точная высота под чашку в описании не указана.",
          ],
        ],
      )}<div class="buyer-specification"><table class="buyer-spec-table"><caption>Характеристики МСК</caption><tbody>${specifications.map(([name, value]) => `<tr><th scope="row">${name}</th><td>${value}</td></tr>`).join("")}</tbody></table><p class="small-note">По предоставленному описанию машины. Мощность указана для нагревательного элемента; порядок сторон габаритов в исходнике не подписан.</p>${cta("Запросить паспорт машины", "specifications", true)}<p><a href="${p}proizvodstvo/">Подробнее о сборке →</a></p></div></div>`,
    ) +
    section(
      "installation mineral",
      "installation",
      `<div class="editorial-layout"><div><p class="eyebrow">До оплаты</p><h2>Подготовьте место для МСК</h2><p>Сопоставьте рабочее место с требованиями конкретного исполнения машины. Фотография стойки и размеры свободного места помогут обсудить установку.</p></div><div>${rows(
        [
          [
            "Место",
            `Габариты машины — ${dimensions} мм, масса — ${spec.weightKg} кг. Проверьте свободное место и допустимую нагрузку на стойку; необходимые зазоры согласуйте по документации.`,
          ],
          [
            "Электропитание",
            `Мощность ТЭНа — ${spec.heatingElementWatts.toLocaleString("ru-RU")} Вт. Напряжение, фазы и требования к линии питания нужно сверить с паспортом конкретной машины.`,
          ],
          [
            "Вода и слив",
            "Расскажите о подводе воды, сливе и текущей водоподготовке. Её нужно согласовать под исходную воду и требования машины.",
          ],
        ],
      )}${cta("Запросить требования к подключению", "installation", true)}</div></div>`,
    ) +
    section(
      "purchase paper",
      "purchase-steps",
      `<div class="buyer-offer"><div><p class="eyebrow">Комплектация и условия покупки</p><h2>МСК — <span class="buyer-nowrap">240 000 ₽</span></h2><p>Цена самой кофемашины. Комплектацию, условия оплаты и срок поставки уточним в предложении.</p>${cta()}<p class="small-note">Укажите город и планируемую дату запуска, чтобы обсудить условия поставки.</p></div><div><h3>В предложении для вашей точки</h3>${rows(
        [
          [
            "Состав покупки",
            "Перечень оборудования и принадлежностей; какие позиции и услуги входят в цену.",
          ],
          [
            "Подготовка объекта",
            "Кофемолка, водоподготовка, доставка, подъём, подключение, запуск и обучение — вопросы для согласования состава и стоимости.",
          ],
          [
            "Оплата и получение",
            "Наличие и готовность к отгрузке, порядок оплаты, перевозка и установка — отдельные условия.",
          ],
        ],
      )}<p class="small-note">Общая стоимость подготовки к работе зависит от согласованного состава. Цена машины не означает, что все работы на объекте включены.</p></div></div>`,
    ) +
    section(
      "warranty",
      "warranty",
      `<div class="buyer-warranty-layout"><div><p class="eyebrow">После покупки</p><p class="warranty-value">1 год</p></div><div><h2>Гарантия 1 год. Сервис в Москве</h2><p>Условия для Московской области согласуются отдельно. Для других городов доступность обслуживания нужно подтвердить до покупки.</p><p>Вопрос по машине начинается с описания ситуации. Порядок диагностики, дальнейшие работы и расходы согласуются с сервисом по документам поставки.</p><p>Ежедневная чистка и регламентное обслуживание рассматриваются отдельно от гарантийного ремонта. Порядок ухода, расходные материалы и покрытие гарантии нужно сверить с руководством и условиями поставки.</p><div class="buyer-links"><a href="${p}servis/">Сервис и гарантия →</a>${cta("Запросить условия гарантии", "warranty", true)}</div></div></div>`,
    )
  );
}
export function buyerForm() {
  return `<section id="request" class="section request buyer-request"><div class="container split"><div><p class="eyebrow">Предложение для вашей точки</p><h2 id="request-title" tabindex="-1">Обсудим МСК для вашей кофейни</h2><p>Запросите комплектацию, условия поставки и подключения для вашей точки.</p><p class="data-note form-intro">Демонстрационный режим: форма проверяет заполнение, обращения не отправляются. Используйте примеры.</p></div><form novalidate data-page="kofemashina" aria-labelledby="request-title"><input type="hidden" name="requestPage" value="kofemashina"><input type="hidden" name="topic" value="purchase"><input type="hidden" name="requestContext" value="purchase"><label>Как с вами связаться<select name="contactMethod"><option value="phone">Телефон</option><option value="email">Email</option></select></label><label><span data-contact-label>Телефон *</span><input name="contact" type="tel" autocomplete="tel" required aria-describedby="contact-hint error-contact"><span id="contact-hint" class="file-note">Обязательное поле. Для примера: +7 999 123-45-67.</span><span class="error" id="error-contact" data-error="contact"></span></label><label>Имя, если удобно<input name="name" autocomplete="given-name"></label><label>Город, необязательно<input name="city" autocomplete="address-level2"></label><label>Комментарий, необязательно<textarea name="message" rows="3" placeholder="Пиковые заказы, молочные напитки, дата открытия или ваш вопрос"></textarea><span class="error" data-error="message"></span></label><p class="buyer-context" aria-live="polite">Запрос: покупка МСК</p><p class="buyer-form-note">Данные не передаются. <button type="button" data-privacy>О данных формы</button></p><button class="button" type="submit">Получить предложение</button><p class="form-status" role="status" tabindex="-1"></p></form></div></section>`;
}
