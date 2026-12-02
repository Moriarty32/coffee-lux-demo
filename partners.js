import { showDemoResult } from "./lead-mode.js";
import { track } from "./ui.js";
const form = document.querySelector(".partner-form");
const status = form.querySelector(".form-status");
let started = false;
// Keep only known source labels, never arbitrary query strings or user-entered values.
const allowedSources = new Set([
  "yandex",
  "google",
  "vk",
  "telegram",
  "email",
  "referral",
]);
const suppliedSource = new URLSearchParams(location.search)
  .get("utm_source")
  ?.toLowerCase();
form.elements.requestSource.value = allowedSources.has(suppliedSource)
  ? suppliedSource
  : "direct";
function emit(event, extra = {}) {
  track(event, {
    page: "partneram/",
    topic: "partnership",
    placement: form.elements.requestPlacement.value,
    source: form.elements.requestSource.value,
    ...extra,
  });
}
document.querySelectorAll("[data-partner-placement]").forEach((a) =>
  a.addEventListener("click", () => {
    form.elements.requestPlacement.value = a.dataset.partnerPlacement;
    emit("partnership_cta_click");
  }),
);
document
  .querySelectorAll("[data-partner-document]")
  .forEach((a) =>
    a.addEventListener("click", () =>
      emit("partnership_document_open", {
        document: a.dataset.partnerDocument,
      }),
    ),
  );
function clearErrors() {
  form.querySelectorAll("[data-error]").forEach((el) => (el.textContent = ""));
  form
    .querySelectorAll("[aria-invalid]")
    .forEach((el) => el.removeAttribute("aria-invalid"));
}
form.addEventListener("input", () => {
  if (!started) {
    emit("partnership_form_start");
    started = true;
  }
  status.textContent = "";
});
form.elements.contactMethod.addEventListener("change", () => {
  const phone = form.elements.contactMethod.value === "phone";
  form.elements.contact.type = phone ? "tel" : "email";
  form.elements.contact.autocomplete = phone ? "tel" : "email";
  document.querySelector("#partner-contact-label").textContent = phone
    ? "Телефон"
    : "Электронная почта";
  clearErrors();
});
form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearErrors();
  const errors = {};
  if (!form.elements.company.value.trim())
    errors.company = "Укажите компанию или ИП.";
  if (!form.elements.region.value.trim())
    errors.region = "Укажите город или регион работы.";
  if (!form.querySelector("[name=activity]:checked"))
    errors.activity = "Выберите хотя бы одно направление деятельности.";
  // Service organization can be clarified after the first contact; it does not block a request.
  const contact = form.elements.contact.value.trim();
  if (!contact) errors.contact = "Укажите один удобный контакт.";
  else if (
    form.elements.contactMethod.value === "email" &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)
  )
    errors.contact = "Проверьте адрес электронной почты.";
  else if (
    form.elements.contactMethod.value === "phone" &&
    (!/^\+?[\d\s()\-]+$/.test(contact) ||
      contact.replace(/\D/g, "").length < 10 ||
      contact.replace(/\D/g, "").length > 15)
  )
    errors.contact = "Введите номер телефона из 10–15 цифр.";
  const website = form.elements.website.value.trim();
  if (website) {
    try {
      const url = new URL(website);
      if (
        !["http:", "https:"].includes(url.protocol) ||
        !url.hostname.includes(".")
      )
        throw Error();
    } catch {
      errors.website =
        "Укажите полный адрес сайта, начиная с https:// или http://.";
    }
  }
  let first;
  for (const [name, message] of Object.entries(errors)) {
    const inputs = form.querySelectorAll(`[name="${name}"]`);
    inputs.forEach((input) => input.setAttribute("aria-invalid", "true"));
    form.querySelector(`[data-error="${name}"]`).textContent = message;
    first ??= inputs[0];
  }
  if (first) {
    status.textContent = "Проверьте отмеченные поля.";
    first.focus();
    return;
  }
  // No real recipient, endpoint or approved privacy documents exist. Never infer partner qualification.
  showDemoResult(form, status);
  status.tabIndex = -1;
  status.focus({ preventScroll: true });
});

if (new URLSearchParams(location.search).get("from") === "contacts")
  form.elements.requestPlacement.value = "contacts";
