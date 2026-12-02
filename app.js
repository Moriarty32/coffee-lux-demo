import { showDemoResult } from "./lead-mode.js";
import { track } from "./ui.js";
const form = document.querySelector("form");
let source = "direct",
  started = false;
const status = form.querySelector(".form-status");
function topic() {
  return form.elements.topic.value;
}
function updateTopic() {
  const partner = topic() === "partnership";
  form.querySelector(".partner-field").hidden = !partner;
  form.elements.company.required = partner;
  document.querySelector("#city-label").textContent = partner
    ? "Город или регион"
    : "Город";
  document.querySelector("#message-label").textContent = partner
    ? "Профиль деятельности и комментарий"
    : "Описание задачи";
  form.querySelector(".submit").innerHTML =
    (partner ? "Отправить запрос на сотрудничество" : "Запросить предложение") +
    ' <span aria-hidden="true">→</span>';
  status.textContent = "";
  clearErrors();
}
function clearErrors() {
  form.querySelectorAll("[data-error]").forEach((n) => (n.textContent = ""));
  form
    .querySelectorAll("[aria-invalid]")
    .forEach((n) => n.removeAttribute("aria-invalid"));
}
form
  .querySelectorAll('[name="topic"]')
  .forEach((r) => r.addEventListener("change", updateTopic));
document.querySelectorAll("[data-topic]").forEach((a) =>
  a.addEventListener("click", () => {
    form.querySelector(`[name="topic"][value="${a.dataset.topic}"]`).checked =
      true;
    source = a.dataset.source;
    updateTopic();
    track(a.dataset.topic === "partnership" ? "partner_view" : "offer_view", {
      source,
    });
  }),
);
document
  .querySelectorAll("[data-event]")
  .forEach((a) => a.addEventListener("click", () => track(a.dataset.event)));
form.addEventListener("input", () => {
  if (!started) {
    track("form_start", { topic: topic(), source });
    started = true;
  }
});
form.elements.contactMethod.addEventListener("change", () => {
  const phone = form.elements.contactMethod.value === "phone";
  const input = form.elements.contact;
  input.type = phone ? "tel" : "email";
  input.autocomplete = phone ? "tel" : "email";
  document.querySelector("#contact-label").textContent = phone
    ? "Телефон"
    : "Электронная почта";
  clearErrors();
});
form.addEventListener("submit", (e) => {
  e.preventDefault();
  clearErrors();
  let first = null;
  const errors = {};
  if (!form.elements.city.value.trim())
    errors.city = "Укажите город или регион.";
  if (topic() === "partnership" && !form.elements.company.value.trim())
    errors.company = "Укажите название компании.";
  const contact = form.elements.contact.value.trim();
  if (!contact) errors.contact = "Укажите удобный контакт.";
  else if (
    form.elements.contactMethod.value === "email" &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)
  )
    errors.contact = "Проверьте адрес электронной почты.";
  else if (
    form.elements.contactMethod.value === "phone" &&
    !/^\+?[\d\s()\-]+$/.test(contact)
  )
    errors.contact = "Используйте цифры и знак + для номера телефона.";
  else if (
    form.elements.contactMethod.value === "phone" &&
    (contact.replace(/\D/g, "").length < 10 ||
      contact.replace(/\D/g, "").length > 15)
  )
    errors.contact = "Введите номер из 10–15 цифр.";
  Object.entries(errors).forEach(([name, message]) => {
    const input = form.elements[name];
    input.setAttribute("aria-invalid", "true");
    const error = form.querySelector(`[data-error="${name}"]`);
    error.id = `error-${name}`;
    error.textContent = message;
    input.setAttribute("aria-describedby", error.id);
    first ??= input;
  });
  if (first) {
    status.textContent = "Проверьте отмеченные поля.";
    first.focus();
    return;
  }
  showDemoResult(form, status);
});
document
  .querySelector('a[href="#production-detail"]')
  ?.addEventListener("click", () => {
    document.querySelector("#production-detail").open = true;
  });

if (new URLSearchParams(location.search).get("topic") === "partnership") {
  form.querySelector('[name="topic"][value="partnership"]').checked = true;
  source = "partner-page";
  updateTopic();
}
const privacyDialog = document.querySelector(".privacy-dialog");
const privacyTrigger = document.querySelector(".privacy-link");
privacyTrigger?.addEventListener("click", () => privacyDialog.showModal());
privacyDialog
  ?.querySelectorAll(".close-dialog,.dismiss-dialog")
  .forEach((button) =>
    button.addEventListener("click", () => privacyDialog.close()),
  );
privacyDialog?.addEventListener("close", () => privacyTrigger.focus());
