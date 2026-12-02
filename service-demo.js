import { showDemoResult } from "./lead-mode.js";
import { track } from "./ui.js";
const form = document.querySelector(".s-service-form");
const status = form.querySelector(".form-status");
const topicSet = new Set(["operation", "maintenance", "parts", "prepurchase"]);
const labels = {
  operation: [
    "Что происходит с машиной?",
    "Что происходит, когда это началось, есть ли сообщение на дисплее?",
  ],
  maintenance: [
    "Какое обслуживание требуется?",
    "Опишите вопрос об обслуживании и известные сведения о машине.",
  ],
  parts: [
    "Какую запчасть хотите уточнить?",
    "Укажите описание детали или известный артикул.",
  ],
  prepurchase: [
    "Что хотите уточнить об обслуживании?",
    "Например: территория сервиса, гарантия или условия обслуживания.",
  ],
};
let started = false;
const emit = (event, extra = {}) =>
  track(event, {
    page: "servis-demo",
    topic: form.elements.topic.value,
    source: form.elements.requestSource.value,
    ...extra,
  });
function clearErrors() {
  form.querySelectorAll("[data-error]").forEach((n) => (n.textContent = ""));
  form
    .querySelectorAll("[aria-invalid]")
    .forEach((n) => n.removeAttribute("aria-invalid"));
}
function changeTopic() {
  const topic = form.elements.topic.value;
  const buyer = topic === "prepurchase";
  form.querySelector(".s-owner-fields").hidden = buyer;
  form
    .querySelectorAll(".s-owner-fields input")
    .forEach((input) => (input.disabled = buyer));
  document.querySelector("#s-description-label").textContent = labels[topic][0];
  form.elements.description.placeholder = labels[topic][1];
  clearErrors();
  status.textContent = "";
}
form.elements.topic.addEventListener("change", changeTopic);
document.querySelectorAll("[data-service-source]").forEach((a) =>
  a.addEventListener("click", () => {
    if (topicSet.has(a.dataset.serviceTopic))
      form.elements.topic.value = a.dataset.serviceTopic;
    form.elements.requestSource.value = a.dataset.serviceSource;
    changeTopic();
    emit("service_cta_click");
  }),
);
document.querySelectorAll("[data-document]").forEach((button) =>
  button.addEventListener("click", () => {
    form.elements.topic.value = "operation";
    form.elements.requestedDocument.value = button.dataset.document;
    form.elements.requestSource.value = "instructions";
    changeTopic();
    form.querySelector(".s-document-request").textContent =
      `Запрос документа: ${button.dataset.document}`;
    if (!form.elements.description.value.trim())
      form.elements.description.value = `Прошу уточнить документ «${button.dataset.document}» для Coffee Lux CL-2.`;
    form.scrollIntoView({
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "start",
    });
    form.elements.city.focus({ preventScroll: true });
    emit("service_document_request");
  }),
);
form.addEventListener("input", () => {
  if (!started) {
    emit("service_form_start");
    started = true;
  }
  status.textContent = "";
});
form.elements.contactMethod.addEventListener("change", () => {
  const phone = form.elements.contactMethod.value === "phone";
  form.elements.contact.type = phone ? "tel" : "email";
  form.elements.contact.autocomplete = phone ? "tel" : "email";
  document.querySelector("#s-contact-label").textContent = phone
    ? "Телефон"
    : "Электронная почта";
  clearErrors();
});
form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearErrors();
  const errors = {};
  if (!form.elements.city.value.trim())
    errors.city = "Укажите город или населённый пункт.";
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
    errors.contact = "Введите номер из 10–15 цифр.";
  if (!form.elements.description.value.trim())
    errors.description = "Добавьте описание вопроса.";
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
// Local-only optional attachment preview. Never upload or emit filename/content to analytics.
const fileInput = document.querySelector("#s-photo");
const preview = form.querySelector(".s-file-preview");
const fileError = form.querySelector(".s-file-error");
let objectUrl = null;
let fileVersion = 0;
function clearPhoto() {
  fileVersion++;
  if (objectUrl) URL.revokeObjectURL(objectUrl);
  objectUrl = null;
  preview.hidden = true;
  preview.querySelector("img").removeAttribute("src");
  fileInput.value = "";
  fileError.textContent = "";
}
form.querySelector(".s-remove-file").addEventListener("click", clearPhoto);
fileInput.addEventListener("change", async () => {
  const file = fileInput.files[0];
  clearPhoto();
  if (!file) return;
  const version = fileVersion;
  if (file.size > 10 * 1024 * 1024) {
    fileError.textContent =
      "Фото больше 10 МБ. Выберите меньший файл или продолжите без него.";
    return;
  }
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
    fileError.textContent =
      "Выберите JPEG, PNG или WebP. Можно продолжить без фото.";
    return;
  }
  try {
    fileError.textContent = "Подготавливаем локальный предпросмотр…";
    const head = new Uint8Array(await file.slice(0, 12).arrayBuffer());
    const png =
      head[0] === 137 && head[1] === 80 && head[2] === 78 && head[3] === 71;
    const jpeg = head[0] === 255 && head[1] === 216 && head[2] === 255;
    const webp =
      String.fromCharCode(...head.slice(0, 4)) === "RIFF" &&
      String.fromCharCode(...head.slice(8, 12)) === "WEBP";
    if (!png && !jpeg && !webp) throw Error();
    const decoded = await createImageBitmap(file);
    decoded.close();
    if (version !== fileVersion) return;
    objectUrl = URL.createObjectURL(file);
    preview.querySelector("img").src = objectUrl;
    preview.querySelector(".s-file-name").textContent = file.name;
    preview.hidden = false;
    fileError.textContent = "";
  } catch {
    if (version === fileVersion)
      fileError.textContent =
        "Не удалось прочитать изображение. Выберите другой файл или продолжите без фото.";
  }
});
window.addEventListener("pagehide", () => {
  if (objectUrl) URL.revokeObjectURL(objectUrl);
});
const lightbox = document.querySelector(".s-lightbox");
let imageTrigger;
document.querySelectorAll(".s-image-button").forEach((button) =>
  button.addEventListener("click", () => {
    imageTrigger = button;
    const image = button.querySelector("img");
    lightbox.querySelector("img").src = image.src;
    lightbox.querySelector("img").alt = image.alt;
    lightbox.showModal();
  }),
);
lightbox
  .querySelector(".s-close")
  .addEventListener("click", () => lightbox.close());
lightbox.addEventListener("close", () => imageTrigger?.focus());
const dialog = document.querySelector(".privacy-dialog");
const policy = document.querySelector(".privacy-link");
policy.addEventListener("click", () => {
  dialog.querySelector(".s-dialog-text").textContent =
    "Это демонстрационный макет. Данные и фотографии остаются в вашем браузере и не отправляются. Юридические тексты будут заменены утверждёнными документами Coffee Lux до рабочего запуска.";
  dialog.showModal();
});
dialog
  .querySelectorAll(".close-dialog,.dismiss-dialog")
  .forEach((button) => button.addEventListener("click", () => dialog.close()));
dialog.addEventListener("close", () => policy.focus());
const params = new URLSearchParams(location.search);
if (topicSet.has(params.get("topic"))) {
  form.elements.topic.value = params.get("topic");
  changeTopic();
}
if (params.get("from") === "contacts")
  form.elements.requestSource.value = "contacts";
