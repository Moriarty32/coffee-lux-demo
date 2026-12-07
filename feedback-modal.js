import { resetLegalConsent } from "./legal-consent.js";
import { track } from "./ui.js";
const dialog = document.querySelector("#feedback-dialog"),
  form = dialog.querySelector("form"),
  fields = form.querySelector("[data-fb-fields]"),
  title = dialog.querySelector("#fb-title"),
  status = form.querySelector(".fb-status");
const page = document.body.dataset.page || "home",
  routes = new Set([
    "home",
    "kofemashina",
    "proizvodstvo",
    "servis",
    "partneram",
    "kontakty",
  ]);
const topics = {
  general: {
    title: "Свяжитесь с МСК",
    description:
      "Оставьте контакт для ответа и расскажите о задаче.",
  },
  purchase: {
    title: "Обсудим вашу кофейню",
    description:
      "Обсудим комплектацию, поставку и подключение.",
  },
  partnership: {
    title: "Обсудим партнёрство",
    description:
      "Обсудим партию, поставку и сервис в регионе.",
  },
  service: {
    title: "Вопрос по вашей МСК",
    description:
      "Укажите город и кратко опишите вопрос по машине.",
  },
};
const contextLabels = {
  specifications: "Характеристики и материалы МСК",
  installation: "Подключение и установка",
  warranty: "Условия гарантии",
  "service-installation": "Установка и обслуживание",
  batch: "Партия и условия закупки",
  materials: "Технические материалы МСК",
  service: "Сервис в регионе",
  visit: "Согласование визита",
  equipment: "Передача оборудования",
  "company-card": "Карточка компании",
};
const serviceTopics = new Set(
    [...form.elements.serviceTopic.options].map((x) => x.value),
  ),
  documents = new Set(
    [...form.elements.documentKind.options].map((x) => x.value),
  );
const formHashes = new Set([
  "#request",
  "#service-request",
  "#partner-request",
  "#purchase-form",
  "#general-question",
  "#contact",
]);
let opener,
  context = {
    topic: "general",
    context: "general",
    source: "navigation",
    serviceTopic: "",
    documentKind: "",
    customerRole: "",
    placeId: "",
    subject: "",
  },
  step = 1,
  method = "phone",
  started = false,
  restore = true,
  pointerOnBackdrop = false;
const contacts = { phone: "", email: "" };
const event = (name, extra = {}) =>
  track(name, {
    page,
    topic: form.elements.topic.value,
    context: context.context,
    source: context.source,
    ...extra,
  });
const code = (s, fallback = "navigation") =>
  /^[a-z0-9_-]{1,60}$/.test(s || "") ? s : fallback;
const defaultTopic = (route) =>
  ({ kofemashina: "purchase", partneram: "partnership", servis: "service" })[
    route
  ] || "general";
function target(link) {
  if (
    link.closest("form,dialog") ||
    link.hasAttribute("download") ||
    link.dataset.feedbackInline !== undefined
  )
    return null;
  let url;
  try {
    url = new URL(link.href);
  } catch {
    return null;
  }
  if (url.origin !== location.origin || !formHashes.has(url.hash)) return null;
  const route = url.pathname.split("/").filter(Boolean).at(-1),
    destination = routes.has(route) ? route : "home";
  // Only the current site routes, including the configured repository base.
  const currentBase = new URL(page === "home" ? "./" : "../", location.href);
  if (!url.pathname.startsWith(currentBase.pathname)) return null;
  if (url.pathname !== currentBase.pathname && !routes.has(route)) return null;
  const d = link.dataset;
  let topic = defaultTopic(destination),
    ctx = "general",
    subject = "",
    sub = "",
    doc = "",
    role = "",
    place = "";
  if (Object.hasOwn(topics, d.heroRequest)) {
    topic = d.heroRequest;
    ctx = Object.hasOwn(contextLabels, d.heroContext) ? d.heroContext : "general";
    if (topic === "service") sub = "operation";
  }
  if (Object.hasOwn(topics, d.homeRequest)) topic = d.homeRequest;
  if (Object.hasOwn(topics, d.assemblyRequest)) topic = d.assemblyRequest;
  if (d.partnerCta !== undefined) {
    topic = "partnership";
    ctx = Object.hasOwn(contextLabels, d.partnerCta) ? d.partnerCta : "general";
  }
  if (d.buyerCta !== undefined) {
    topic = "purchase";
    ctx = Object.hasOwn(contextLabels, d.buyerCta) ? d.buyerCta : "general";
    if (ctx === "specifications")
      subject = link.textContent
        .replace(/\s+/g, " ")
        .replace(/[→↗]/g, "")
        .trim()
        .slice(0, 160);
  }
  if (d.svTopic !== undefined) {
    topic = "service";
    sub = serviceTopics.has(d.svTopic) ? d.svTopic : "operation";
    doc = documents.has(d.svDocumentKind) ? d.svDocumentKind : "";
    role = d.svRole === "dealer" ? "dealer" : "";
  }
  if (Object.hasOwn(topics, d.ctTopic)) {
    topic = d.ctTopic;
    ctx = Object.hasOwn(contextLabels, d.ctContext) ? d.ctContext : "general";
    place = document.querySelector(
      `[data-ct-place="${CSS.escape(d.ctPlaceId || "")}"]`,
    )
      ? d.ctPlaceId
      : "";
  }
  if (
    d.ctPath === "service" ||
    d.homeService !== undefined ||
    d.assemblyService !== undefined
  )
    topic = "service";
  if (Object.hasOwn(topics, d.svCommerce)) topic = d.svCommerce;
  if (["telegram", "whatsapp"].includes(d.headerChat)) {
    topic = "general";
    ctx = "header-" + d.headerChat;
    subject = d.headerChat === "telegram" ? "Telegram · демонстрация" : "WhatsApp · демонстрация";
  }
  const incoming = url.searchParams.get("context");
  if (Object.hasOwn(contextLabels, incoming)) ctx = incoming;
  if (serviceTopics.has(url.searchParams.get("service_topic")))
    sub = url.searchParams.get("service_topic");
  if (d.assemblySubject) subject = d.assemblySubject.slice(0, 200);
  if (place)
    subject =
      (contextLabels[ctx] || "Визит") +
      " · " +
      document.querySelector(`[data-ct-place="${CSS.escape(place)}"] h3`)
        .textContent;
  if (role === "dealer")
    subject = "Обращение действующего дилера по машине клиента";
  return {
    topic,
    context: ctx,
    subject,
    serviceTopic: sub,
    documentKind: doc,
    customerRole: role,
    placeId: place,
    source: code(
      d.svSource ||
        d.assemblyBlock ||
        d.ctSource ||
        (link.closest(".site-header") ? "header" : link.closest("section")?.id),
    ),
  };
}
function showField(name, on, required = false) {
  const input = form.elements[name],
    label = input.closest("label");
  label.hidden = !on;
  input.disabled = !on;
  input.required = on && required;
}
function clearErrors() {
  form
    .querySelectorAll("[aria-invalid]")
    .forEach((x) => x.removeAttribute("aria-invalid"));
  form.querySelectorAll("[data-fb-error]").forEach((x) => (x.textContent = ""));
  status.textContent = "";
  delete status.dataset.state;
}
function update() {
  const topic = form.elements.topic.value,
    t = topics[topic],
    partner = topic === "partnership",
    service = topic === "service",
    general = topic === "general";
  const messenger = context.context.startsWith("header-");
  const specialized = messenger
    ? ["Написать в " + (context.context === "header-telegram" ? "Telegram" : "WhatsApp"), "Мессенджер пока не подключён. Ниже можно проверить демонстрационную форму."]
    : service
    ? {
        operation: ["Вопрос по вашей МСК", t.description],
        warranty: ["Вопрос по гарантии", t.description],
        maintenance: ["Обслуживание МСК", t.description],
        parts: ["Вопрос по запчастям", t.description],
        documents: [
          "Запросить документ",
          "Выберите документ, укажите город и контакт. Свой вопрос можно добавить в описании.",
        ],
        coverage: [
          "Уточнить обслуживание",
          "Укажите город и опишите ваш объект. Возможность и условия обслуживания согласуем по адресу.",
        ],
      }[form.elements.serviceTopic.value]
    : topic === "general"
      ? {
          visit: [
            "Согласовать визит",
            "Оставьте контакт и подскажите цель встречи. Место и время согласуем до поездки.",
          ],
          equipment: [
            "Передача оборудования",
            "Оставьте контакт и опишите ваш вопрос. Место и порядок приёма нужно согласовать заранее.",
          ],
          "company-card": [
            "Карточка компании",
            "Укажите контакт и какие сведения или документы вам нужны.",
          ],
        }[context.context]
      : topic === "partnership" && context.context === "service"
        ? [
            "Сервис в вашем регионе",
            "Обсудим организацию обслуживания при продаже МСК в вашем регионе.",
          ]
        : topic === "purchase" && context.context === "specifications"
          ? [
              /демонстрац/i.test(context.subject)
                ? "Обсудить демонстрацию"
                : "Материалы о кофемашине",
              "Укажите город и контакт. Комплект материалов и возможный формат показа согласуем отдельно.",
            ]
          : null;
  title.textContent = specialized?.[0] || t.title;
  dialog.querySelector("#fb-description").textContent =
    specialized?.[1] || t.description;
  showField("company", partner, partner);
  form.querySelector('[data-fb-label="company"]').innerHTML =
    'Компания <span aria-hidden="true">*</span>';

  showField("city", !general, !general);
  form.querySelector('[data-fb-label="city"]').innerHTML =
    (partner ? "Регион" : "Город") + ' <span aria-hidden="true">*</span>';
  const audience = form.querySelector(".fb-audience");
  audience.hidden = general;
  audience.classList.toggle("fb-single", !partner);
  const message = form.querySelector(".fb-message");
  message.hidden = !service && !general;
  form.elements.message.disabled = !service && !general;
  form.elements.message.required =
    general || (service && form.elements.serviceTopic.value !== "documents");
  form.querySelector('[data-fb-label="message"]').innerHTML =
    (service && form.elements.serviceTopic.value === "documents"
      ? "Комментарий — необязательно"
      : service
        ? "Что происходит с машиной?"
        : "Ваш вопрос") +
    (form.elements.message.required
      ? ' <span aria-hidden="true">*</span>'
      : "");
  form.elements.message.placeholder =
    service && form.elements.serviceTopic.value === "documents"
      ? "Что хотите уточнить по документу"
      : service
        ? "Опишите ситуацию и что уже проверили"
        : "Коротко опишите ваш вопрос";

  const serviceFields = form.querySelector(".fb-service-fields");
  serviceFields.hidden = !service;
  form.elements.serviceTopic.disabled = !service;
  const isDocument =
    service && form.elements.serviceTopic.value === "documents";
  form.querySelector("[data-fb-document]").hidden = !isDocument;
  form.elements.documentKind.disabled = !isDocument;
  const stopped = form.querySelector(".fb-stopped");
  stopped.hidden = !service;
  form.elements.machineStopped.disabled = !service;
  showField("serial", service);
  form.querySelector(".fb-extra").hidden = general;
  form.querySelector(".fb-extra > summary").firstChild.textContent = service ? "О машине " : "Комментарий ";
  form.querySelector(".fb-purchase-hint").hidden = topic !== "purchase";
  form.querySelector(".fb-comment").hidden = service || general;
  form.querySelector("#fb-comment").disabled = service || general;
  const text = context.subject || contextLabels[context.context] || "";
  const note = dialog.querySelector(".fb-context");
  note.hidden = !text;
  note.querySelector("strong").textContent = text;
  clearErrors();
}
function setStep(next, focus = true) {
  step = next;
  const consent = form.querySelector("[data-legal-consent]");
  if (consent) consent.hidden = step !== 2;
  dialog.dataset.step = String(step);
  form.querySelectorAll("[data-fb-step]").forEach(el => el.hidden = Number(el.dataset.fbStep) !== step);
  dialog.querySelectorAll("[data-fb-progress]").forEach(el => {
    if (Number(el.dataset.fbProgress) === step) el.setAttribute("aria-current", "step");
    else el.removeAttribute("aria-current");
  });
  form.querySelector("[data-fb-next]").hidden = step !== 1;
  form.querySelector("[data-fb-back]").hidden = step !== 2;
  form.querySelector(".fb-submit").hidden = step !== 2;
  dialog.querySelector("[data-fb-step-status]").textContent = `Шаг ${step} из 2: ${step === 1 ? "контакты" : "детали обращения"}`;
  dialog.scrollTop = 0;
  if (focus) {
    const first = form.querySelector(`[data-fb-step="${step}"] input:not([disabled]), [data-fb-step="${step}"] select:not([disabled]), [data-fb-step="${step}"] textarea:not([disabled])`);
    if (step === 2) title.focus({ preventScroll: true });
    else (first || title).focus({ preventScroll: true });
  }
}
function validContact() {
  const value = form.elements.contact.value.trim();
  return method === "email"
    ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    : /^\+?[\d\s()\-]+$/.test(value) && value.replace(/\D/g, "").length >= 10 && value.replace(/\D/g, "").length <= 15;
}
function nextStep() {
  clearErrors();
  if (!validContact()) {
    form.querySelector('[data-fb-error="contact"]').textContent = method === "email" ? "Укажите Email, например name@company.ru." : "Укажите телефон с кодом страны.";
    form.elements.contact.setAttribute("aria-invalid", "true");
    form.elements.contact.focus();
    return;
  }
  setStep(2);
}
form.querySelector("[data-fb-next]").addEventListener("click", nextStep);
form.querySelector("[data-fb-back]").addEventListener("click", () => { clearErrors(); setStep(1); });
function closeMenu() {
  const nav = document.querySelector("#navigation"),
    button = document.querySelector(".menu-toggle");
  nav?.classList.remove("open");
  if (button) {
    button.setAttribute("aria-expanded", "false");
    button.innerHTML = 'Меню <span aria-hidden="true">☰</span>';
  }
}
function open(link, next) {
  opener = link;
  restore = true;
  context = next;
  form.elements.topic.value = next.topic;
  if (next.serviceTopic) form.elements.serviceTopic.value = next.serviceTopic;
  if (next.documentKind) form.elements.documentKind.value = next.documentKind;
  // A shared message is preserved between all four topics.
  if (!form.elements.message.value && form.querySelector("#fb-comment").value)
    form.elements.message.value = form.querySelector("#fb-comment").value;
  if (!form.querySelector("#fb-comment").value && form.elements.message.value)
    form.querySelector("#fb-comment").value = form.elements.message.value;
  update();
  resetLegalConsent(form);
  form.querySelectorAll("details").forEach(el => el.open = false);
  setStep(1, false);
  closeMenu();
  const availableWidth = document.documentElement.clientWidth;
  const bodyPadding = parseFloat(getComputedStyle(document.body).paddingRight) || 0;
  dialog.showModal();
  // Stable root gutters already reserve the scrollbar; compensate only released space.
  const releasedSpace = Math.max(0, document.documentElement.clientWidth - availableWidth);
  document.body.style.setProperty("--fb-scroll-gap", `${bodyPadding + releasedSpace}px`);
  document.body.classList.add("fb-lock");
  dialog.scrollTop = 0;
  title.focus({ preventScroll: true });
  event("feedback_modal_open");
}
form.elements.topic.addEventListener("change", () => {
  if (["purchase", "partnership"].includes(form.elements.topic.value))
    form.querySelector("#fb-comment").value = form.elements.message.value;
  else
    form.elements.message.value =
      form.querySelector("#fb-comment").value || form.elements.message.value;
  context = {
    ...context,
    topic: form.elements.topic.value,
    context: "general",
    subject: "",
    customerRole: "",
    placeId: "",
  };
  update();
  event("feedback_topic_select");
});
form.elements.serviceTopic.addEventListener("change", update);
form
  .querySelector("#fb-comment")
  .addEventListener(
    "input",
    (e) => (form.elements.message.value = e.target.value),
  );
form.elements.message.addEventListener(
  "input",
  (e) => (form.querySelector("#fb-comment").value = e.target.value),
);
form.querySelectorAll("[data-fb-method]").forEach((button) =>
  button.addEventListener("click", () => {
    contacts[method] = form.elements.contact.value;
    method = button.dataset.fbMethod;
    form.elements.contact.value = contacts[method];
    form.elements.contact.type = method === "email" ? "email" : "tel";
    form.elements.contact.autocomplete = method === "email" ? "email" : "tel";
    form.querySelector("[data-fb-contact-label]").innerHTML = (method === "email" ? "Ваш Email" : "Номер телефона") + ' <span aria-hidden="true">*</span>';
    form.elements.contact.placeholder =
      method === "email" ? "name@company.ru" : "+7 (___) ___-__-__";
    form
      .querySelectorAll("[data-fb-method]")
      .forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
    clearErrors();
  }),
);
document.querySelectorAll("a[href]").forEach((link) => {
  if (target(link)) {
    link.setAttribute("aria-haspopup", "dialog");
    link.setAttribute("aria-controls", "feedback-dialog");
  }
});
document.addEventListener(
  "click",
  (e) => {
    if (e.defaultPrevented || typeof dialog.showModal !== "function") return;
    const link = e.target.closest("a[href]");
    if (!link) return;
    const next = target(link);
    if (!next) return;
    if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) {
      e.stopImmediatePropagation();
      return;
    }
    e.preventDefault();
    e.stopImmediatePropagation();
    if (!dialog.open) open(link, next);
  },
  true,
);
function releaseScroll() {
  document.body.classList.remove("fb-lock");
  document.body.style.removeProperty("--fb-scroll-gap");
}
function dismiss() {
  releaseScroll();
  dialog.close();
}
dialog
  .querySelector("[data-feedback-close]")
  .addEventListener("click", dismiss);
dialog.addEventListener("cancel", (e) => {
  e.preventDefault();
  dismiss();
});
dialog.addEventListener(
  "pointerdown",
  (e) => (pointerOnBackdrop = e.target === dialog),
);
dialog.addEventListener("click", (e) => {
  if (e.target === dialog && pointerOnBackdrop) dismiss();
  pointerOnBackdrop = false;
});
dialog.addEventListener("close", () => {
  releaseScroll();
  event("feedback_modal_close");
  if (restore) {
    const focus =
      opener?.isConnected && opener.getClientRects().length
        ? opener
        : document.querySelector(".menu-toggle");
    focus?.focus({ preventScroll: true });
  }
});
dialog.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    e.stopPropagation();
    return;
  }
  if (e.key !== "Tab") return;
  const all = [
    ...dialog.querySelectorAll(
      'button,a[href],input,select,textarea,summary,[tabindex="0"]',
    ),
  ].filter(
    (x) => !x.disabled && x.getClientRects().length && !x.closest("[hidden]"),
  );
  const first = all[0],
    last = all.at(-1),
    active = document.activeElement;
  if (e.shiftKey && (active === first || active === title)) {
    e.preventDefault();
    last?.focus();
  } else if (!e.shiftKey && (active === last || active === title)) {
    e.preventDefault();
    first?.focus();
  }
});
form.addEventListener("input", (e) => {
  if (!started) {
    started = true;
    event("feedback_form_start");
  }
  e.target.removeAttribute("aria-invalid");
  const error = form.querySelector(
    `[data-fb-error="${CSS.escape(e.target.name || "none")}"]`,
  );
  if (error) error.textContent = "";
  status.textContent = "";
});
form.addEventListener("submit", (e) => {
  e.preventDefault();
  e.stopImmediatePropagation();
  if (step === 1) { nextStep(); return; }
  clearErrors();
  const errors = {},
    topic = form.elements.topic.value;
  const value = form.elements.contact.value.trim(),
    email = method === "email";
  if (
    !(email
      ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
      : /^\+?[\d\s()\-]+$/.test(value) &&
        value.replace(/\D/g, "").length >= 10 &&
        value.replace(/\D/g, "").length <= 15)
  )
    errors.contact = email
      ? "Проверьте адрес Email."
      : "Проверьте номер телефона.";
  if (topic === "partnership" && !form.elements.company.value.trim())
    errors.company = "Укажите название компании.";
  if (topic !== "general" && !form.elements.city.value.trim())
    errors.city =
      topic === "partnership"
        ? "Укажите регион."
        : "Укажите город или населённый пункт.";
  if (
    (topic === "general" ||
      (topic === "service" &&
        form.elements.serviceTopic.value !== "documents")) &&
    !form.elements.message.value.trim()
  )
    errors.message =
      topic === "service"
        ? "Опишите вопрос по машине."
        : "Напишите ваш вопрос.";
  if (Object.keys(errors).length) {
    for (const [name, text] of Object.entries(errors)) {
      form.querySelector(`[data-fb-error="${name}"]`).textContent = text;
      form.elements[name].setAttribute("aria-invalid", "true");
    }
    status.dataset.state = "invalid";
    status.textContent = "Проверьте отмеченные поля.";
    if (errors.contact) setStep(1, false);
    form.elements[Object.keys(errors)[0]].focus();
    event("feedback_validation_error");
    return;
  }
  status.dataset.state = "demo";
  status.textContent =
    "Поля заполнены корректно. Обращение не отправлено: это демонстрационный режим.";
  status.focus({ preventScroll: true });
  event("feedback_demo_validated", { sent: false });
});
fields.disabled = false;
update();
