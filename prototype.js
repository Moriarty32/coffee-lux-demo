import { track } from "./ui.js";
const form = document.querySelector("form");
const status = form.querySelector(".form-status");
const page = form.dataset.page;
const isBuyer = page === "kofemashina";
const isPartner = page === "partneram";
const isHome = page === "home";
const isAssembly = page === "proizvodstvo";
const isService = page === "servis";
const isContacts = page === "kontakty";
const events = {
  home: ["form_start", "form_submit"],
  kofemashina: ["buyer_form_start", "buyer_form_submit"],
  proizvodstvo: ["company_question_start", "company_question_submit"],
  servis: ["service_form_start", "service_form_submit"],
  partneram: ["partnership_form_start", "partnership_form_submit"],
  kontakty: ["general_question_start", "general_question_submit"],
};
let started = false;
function updateTopic() {
  if (isBuyer || isPartner || isHome || isAssembly || isService || isContacts)
    return;
  const topic = form.elements.topic.value;
  form.querySelector(".partner-fields").hidden = topic !== "partnership";
  form.querySelector(".service-fields").hidden = topic !== "service";
  form.elements.company.required = topic === "partnership";
  form.elements.message.required = topic === "service";
  form.querySelector("[data-service-required]").hidden = topic !== "service";
  for (const group of form.querySelectorAll(
    ".partner-fields,.service-fields",
  )) {
    for (const control of group.querySelectorAll("input,select"))
      control.disabled = group.hidden;
  }
}
updateTopic();
const params = new URLSearchParams(location.search);
const sourceNames = new Set([
  "yandex",
  "google",
  "vk",
  "telegram",
  "email",
  "referral",
]);
let attribution = {};
try {
  attribution = JSON.parse(
    sessionStorage.getItem("coffeelux:attribution") || "{}",
  );
} catch {
  /* Storage may be disabled. */
}
if (sourceNames.has(params.get("utm_source")?.toLowerCase()))
  attribution.source = params.get("utm_source").toLowerCase();
for (const key of ["utm_campaign", "yclid"]) {
  const value = params.get(key);
  if (value && /^[a-zA-Z0-9_-]{1,128}$/.test(value)) attribution[key] = value;
}
try {
  sessionStorage.setItem("coffeelux:attribution", JSON.stringify(attribution));
} catch {
  /* Forms remain usable without storage. */
}

const knownPages = [
  "home",
  "kofemashina",
  "proizvodstvo",
  "servis",
  "partneram",
  "kontakty",
];
let entryPage = page,
  selectedPath = "";
try {
  const saved = sessionStorage.getItem("coffeelux:entryPage");
  if (knownPages.includes(saved)) entryPage = saved;
  else sessionStorage.setItem("coffeelux:entryPage", page);
  const selected = sessionStorage.getItem("coffeelux:selectedPath");
  if (["purchase", "partnership"].includes(selected)) selectedPath = selected;
} catch {
  /* Preserve operation when browser storage is unavailable. */
}

for (const [name, value] of Object.entries({
  requestSource: ["contacts", "servis"].includes(params.get("from"))
    ? params.get("from")
    : attribution.source || "direct",
  requestCampaign: attribution.utm_campaign || "",
  requestClickId: attribution.yclid || "",
  requestEntryPage: entryPage,
  requestSelectedPath: isService
    ? "service"
    : isHome || isAssembly || isContacts
      ? ""
      : selectedPath,
})) {
  const input = document.createElement("input");
  input.type = "hidden";
  input.name = name;
  input.value = value;
  form.append(input);
}

if (
  !isBuyer &&
  !isPartner &&
  !isHome &&
  !isAssembly &&
  !isService &&
  !isContacts &&
  ["partnership", "purchase", "service"].includes(params.get("topic"))
) {
  form.elements.topic.value = params.get("topic");
  updateTopic();
}
form.elements.topic.addEventListener("change", updateTopic);
form.elements.contactMethod.addEventListener("change", () => {
  form.elements.contact.type =
    form.elements.contactMethod.value === "email" ? "email" : "tel";
  if (isBuyer) {
    const email = form.elements.contactMethod.value === "email";
    form.querySelector("[data-contact-label]").textContent = email
      ? "Email *"
      : "Телефон *";
    form.elements.contact.autocomplete = email ? "email" : "tel";
    form.querySelector("#contact-hint").textContent = email
      ? "Обязательное поле. Для примера: demo@example.com."
      : "Обязательное поле. Для примера: +7 999 123-45-67.";
  }
});
form.addEventListener("input", (event) => {
  if (isHome || isAssembly || isService || isContacts) return;
  if (!started) {
    track(events[page][0], { page, topic: form.elements.topic.value });
    started = true;
  }
  event.target.removeAttribute("aria-invalid");
  const error = form.querySelector('[data-error="' + event.target.name + '"]');
  if (error) error.textContent = "";
  status.textContent = "";
});
form.addEventListener("submit", (event) => {
  if (isAssembly || isService || isContacts) return;
  event.preventDefault();
  form.querySelectorAll(".error").forEach((e) => (e.textContent = ""));
  form
    .querySelectorAll("[aria-invalid]")
    .forEach((e) => e.removeAttribute("aria-invalid"));
  const errors = {};
  if (form.elements.city.required && !form.elements.city.value.trim())
    errors.city = "Укажите город или регион.";
  if (form.elements.company?.required && !form.elements.company.value.trim())
    errors.company = "Укажите компанию.";
  if (form.elements.message?.required && !form.elements.message.value.trim())
    errors.message = "Опишите вопрос по машине.";
  const contact = form.elements.contact.value.trim();
  const valid =
    form.elements.contactMethod.value === "email"
      ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)
      : /^\+?[\d\s()\-]+$/.test(contact) &&
        contact.replace(/\D/g, "").length >= 10 &&
        contact.replace(/\D/g, "").length <= 15;
  if (!valid) errors.contact = "Проверьте телефон или электронную почту.";
  for (const [name, message] of Object.entries(errors)) {
    const field = form.elements[name];
    const error = form.querySelector('[data-error="' + name + '"]');
    error.id = "error-" + name;
    error.textContent = message;
    field.setAttribute("aria-invalid", "true");
    field.setAttribute("aria-describedby", error.id);
  }
  if (Object.keys(errors).length) {
    status.textContent = "Проверьте отмеченные поля.";
    form.elements[Object.keys(errors)[0]].focus();
    return;
  }
  status.textContent =
    "Заполнение проверено. Это прототип: обращение не отправлено. Рабочий канал связи будет подключён после согласования.";
  status.focus();
  track("lead_demo_validated", {
    page,
    topic: form.elements.topic.value,
    sent: false,
  });
});
document.querySelectorAll("[data-primary]").forEach((a) =>
  a.addEventListener("click", () => {
    if (isBuyer || isPartner || isHome || isAssembly || isService || isContacts)
      return;
    const names = {
      home: "partner_view",
      partneram: "partnership_cta_click",
      kofemashina: "buyer_cta_click",
      servis: "service_cta_click",
    };
    track(names[page] || "contact_cta_click", {
      page,
      source: "hero",
      topic: form.elements.topic.value,
    });
  }),
);
let previewUrl;
const photo = form.elements.photo;
const preview = form.querySelector(".upload-preview");
const remove = form.querySelector(".remove-photo");
function clearPhoto() {
  URL.revokeObjectURL(previewUrl);
  previewUrl = undefined;
  photo.value = "";
  preview.hidden = true;
  preview.removeAttribute("src");
  remove.hidden = true;
}
photo?.addEventListener("change", async () => {
  const file = photo.files[0];
  if (!file) return;
  if (
    file.size > 10 * 1024 * 1024 ||
    !["image/jpeg", "image/png", "image/webp"].includes(file.type)
  ) {
    clearPhoto();
    status.textContent = "Выберите JPEG, PNG или WebP до 10 МБ.";
    return;
  }
  URL.revokeObjectURL(previewUrl);
  previewUrl = URL.createObjectURL(file);
  preview.src = previewUrl;
  try {
    await preview.decode();
    preview.hidden = false;
    remove.hidden = false;
  } catch {
    clearPhoto();
    status.textContent = "Не удалось открыть изображение.";
  }
});
remove?.addEventListener("click", clearPhoto);
const imageDialog = document.querySelector(".image-dialog");
const privacyDialog = document.querySelector(".privacy-dialog");
let opener;
document.querySelectorAll(".photo-button").forEach((button) =>
  button.addEventListener("click", () => {
    const img = button.querySelector("img");
    const target = imageDialog.querySelector("img");
    target.src = img.src;
    target.alt = img.alt;
    opener = button;
    imageDialog.showModal();
  }),
);
document.querySelectorAll("[data-privacy]").forEach((button) =>
  button.addEventListener("click", (event) => {
    opener = event.currentTarget;
    privacyDialog.showModal();
  }),
);
for (const dialog of document.querySelectorAll("dialog:not(.fb-dialog)")) {
  dialog
    .querySelector("[data-close]")
    .addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => opener?.focus());
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "Tab") {
      event.preventDefault();
      dialog.querySelector("[data-close]").focus();
    }
  });
}
// Retain deep links from earlier versions and incoming campaigns.
const aliases = {
  "#contact": "request",
  "#purchase-form": "request",
  "#partner-request": "request",
  "#service-request": "request",
  "#instructions": "documents",
  "#general-question": "request",
  "#assembly": "main",
  "#assembly-process": "main",
  "#partner-profiles": "profiles",
  "#coverage": "warranty",
};
function scrollLegacyAnchor() {
  if (
    aliases[location.hash] &&
    !document.getElementById(location.hash.slice(1))
  )
    document.getElementById(aliases[location.hash])?.scrollIntoView();
}
scrollLegacyAnchor();
window.addEventListener("hashchange", scrollLegacyAnchor);
document.querySelectorAll("[data-topic-choice]").forEach((link) => {
  link.addEventListener("click", () => {
    form.elements.topic.value = link.dataset.topicChoice;
    updateTopic();
    if (link.dataset.inquiry && !form.elements.message.value.trim()) {
      form.elements.message.value = link.dataset.inquiry + ". ";
    }
    track("inquiry_topic_select", { page, topic: form.elements.topic.value });
  });
});

if (isBuyer) {
  const contexts = {
    purchase: "покупка МСК",
    specifications: "характеристики МСК",
    installation: "подключение и установка",
    warranty: "условия гарантии",
    "service-installation": "установка и обслуживание",
  };
  if (
    params.get("from") === "servis" &&
    Object.hasOwn(contexts, params.get("context"))
  ) {
    form.elements.requestContext.value = params.get("context");
    form.querySelector(".buyer-context").textContent =
      "Запрос: " + contexts[params.get("context")];
  }
  document
    .querySelectorAll('[data-buyer-cta],a[href="#request"]')
    .forEach((link) =>
      link.addEventListener("click", (event) => {
        event.preventDefault();
        const context = Object.hasOwn(contexts, link.dataset.buyerCta)
          ? link.dataset.buyerCta
          : "purchase";
        form.elements.requestContext.value = context;
        form.querySelector(".buyer-context").textContent =
          "Запрос: " + contexts[context];
        const title = document.querySelector("#request-title");
        if (location.hash !== "#request")
          history.pushState(null, "", "#request");
        title.scrollIntoView({ block: "start" });
        title.focus({ preventScroll: true });
        track("buyer_cta_click", { page, source: context, topic: "purchase" });
      }),
    );
}
