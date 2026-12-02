import { showDemoResult } from "./lead-mode.js";
import { track } from "./ui.js";
const form = document.querySelector(".m-buyer-form");
const status = form.querySelector(".form-status");
let started = false;
const emit = (event) =>
  track(event, {
    page: "kofemashina/",
    model: "demo-cl2",
    context: form.elements.requestContext.value,
  });
document.querySelectorAll("[data-cta]").forEach((a) =>
  a.addEventListener("click", () => {
    form.elements.requestContext.value = a.dataset.cta;
    document.querySelector(".m-request-context").textContent =
      a.dataset.cta === "workload" ? "Обсуждение нагрузки и меню" : "";
    emit("buyer_cta_click");
  }),
);
form.addEventListener("input", () => {
  if (!started) {
    emit("buyer_form_start");
    started = true;
  }
  status.textContent = "";
});
function clearErrors() {
  form.querySelectorAll("[data-error]").forEach((n) => (n.textContent = ""));
  form
    .querySelectorAll("[aria-invalid]")
    .forEach((n) => n.removeAttribute("aria-invalid"));
}
form.elements.contactMethod.addEventListener("change", () => {
  const phone = form.elements.contactMethod.value === "phone";
  form.elements.contact.type = phone ? "tel" : "email";
  form.elements.contact.autocomplete = phone ? "tel" : "email";
  document.querySelector("#m-contact-label").textContent = phone
    ? "Телефон"
    : "Электронная почта";
  clearErrors();
});
form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearErrors();
  const errors = {};
  if (!form.elements.city.value.trim())
    errors.city = "Укажите город установки.";
  const value = form.elements.contact.value.trim();
  if (!value) errors.contact = "Укажите один удобный контакт.";
  else if (
    form.elements.contactMethod.value === "email" &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
  )
    errors.contact = "Проверьте адрес электронной почты.";
  else if (
    form.elements.contactMethod.value === "phone" &&
    (!/^\+?[\d\s()\-]+$/.test(value) ||
      value.replace(/\D/g, "").length < 10 ||
      value.replace(/\D/g, "").length > 15)
  )
    errors.contact = "Введите номер из 10–15 цифр.";
  let first;
  for (const [name, message] of Object.entries(errors)) {
    form.elements[name].setAttribute("aria-invalid", "true");
    form.querySelector(`[data-error="${name}"]`).textContent = message;
    first ??= form.elements[name];
  }
  if (first) {
    status.textContent = "Проверьте отмеченные поля.";
    first.focus();
    return;
  }
  showDemoResult(form, status);
});
const imageDialog = document.querySelector(".m-lightbox");
const imageTrigger = document.querySelector(".m-photo-zoom");
const heroImage = imageTrigger.querySelector("img");
const rearImage = document.querySelector(".m-technical-grid img");
const viewControls = document.querySelector(".m-views");
const views = new Map([
  ["front", heroImage.cloneNode()],
  ["rear", rearImage],
]);
viewControls.hidden = false;
for (const button of viewControls.querySelectorAll("button")) {
  button.addEventListener("click", () => {
    const view = views.get(button.dataset.view);
    heroImage.srcset = view.srcset;
    heroImage.src = view.src;
    heroImage.alt = view.alt;
    for (const option of viewControls.querySelectorAll("button")) {
      option.setAttribute("aria-pressed", String(option === button));
    }
  });
}
imageTrigger.addEventListener("click", () => {
  const fullImage = imageDialog.querySelector("img");
  fullImage.removeAttribute("srcset");
  fullImage.src = heroImage.src;
  fullImage.alt = heroImage.alt;
  imageDialog.showModal();
});
imageDialog
  .querySelector(".m-close")
  .addEventListener("click", () => imageDialog.close());
imageDialog.addEventListener("close", () => imageTrigger.focus());
const dialog = document.querySelector(".privacy-dialog");
const dialogText = dialog.querySelector(".m-dialog-text");
let trigger;
document.querySelector(".privacy-link").addEventListener("click", (event) => {
  trigger = event.currentTarget;
  dialogText.textContent =
    "Это демонстрационный макет. Форма не отправляет и не сохраняет данные. Утверждённые юридические тексты будут добавлены перед рабочим запуском.";
  dialog.showModal();
});
document.querySelectorAll("[data-demo-document]").forEach((button) =>
  button.addEventListener("click", () => {
    form.elements.requestContext.value = "document";
    document.querySelector(".m-request-context").textContent =
      `Запрос документа: ${button.dataset.demoDocument}`;
    if (!form.elements.message.value.trim())
      form.elements.message.value = `Прошу уточнить документ «${button.dataset.demoDocument}» для демонстрационной модели.`;
    form.scrollIntoView({
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "start",
    });
    form.elements.city.focus({ preventScroll: true });
    track("buyer_document_request", {
      page: "kofemashina/",
      document: button.dataset.demoDocument,
    });
  }),
);
dialog
  .querySelectorAll(".close-dialog,.dismiss-dialog")
  .forEach((button) => button.addEventListener("click", () => dialog.close()));
dialog.addEventListener("close", () => trigger?.focus());
