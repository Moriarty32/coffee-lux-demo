import { track } from "./ui.js";
import data from "./data/service-content.json";

const form = document.querySelector('form[data-page="servis"]');
const status = form.querySelector(".form-status");
const submit = form.querySelector('[type="submit"]');
const topics = new Set(data.topics.map((t) => t.value));
const documentKinds = new Set(data.documentRequests.map((d) => d.value));
const sources = new Set([
  "hero",
  "header",
  "coverage",
  "warranty",
  "preparation",
  "care",
  "parts",
  "documents",
  "dealer",
  "faq",
  "form",
  "offers",
  "navigation",
]);
let pending = false,
  started = false,
  method = "phone",
  previewUrl;
const contactValues = { phone: "", email: "" };
const source = (value) => (sources.has(value) ? value : "navigation");
const emit = (event, extra = {}) =>
  track(event, {
    page: "servis",
    topic: "service",
    serviceTopic: form.elements.serviceTopic.value,
    source: source(form.elements.requestBlock.value),
    ...extra,
  });

function setTopic(value, block = "form", announce = true) {
  if (pending || !topics.has(value)) return;
  form.elements.serviceTopic.value = value;
  form.elements.requestBlock.value = source(block);
  const isDocument = value === "documents";
  form.querySelector(".sv-document-kind").hidden = !isDocument;
  form.elements.documentKind.disabled = !isDocument;
  status.textContent = "";
  delete status.dataset.state;
  if (announce) emit("service_topic_select");
}
function setRole(value) {
  if (pending) return;
  value = ["cafe", "dealer"].includes(value) ? value : "";
  form.elements.customerRole.value = value;
  form
    .querySelectorAll("[data-sv-role-choice]")
    .forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.svRoleChoice === value)),
    );
}
setTopic("operation", "form", false);
const params = new URLSearchParams(location.search);
const incoming = params.get("service_topic") || params.get("topic");
if (topics.has(incoming)) setTopic(incoming, "navigation", false);
if (
  form.elements.serviceTopic.value === "documents" &&
  documentKinds.has(params.get("document"))
)
  form.elements.documentKind.value = params.get("document");
form.elements.serviceTopic.addEventListener("change", () =>
  setTopic(form.elements.serviceTopic.value),
);
form
  .querySelectorAll("[data-sv-role-choice]")
  .forEach((button) =>
    button.addEventListener("click", () =>
      setRole(
        form.elements.customerRole.value === button.dataset.svRoleChoice
          ? ""
          : button.dataset.svRoleChoice,
      ),
    ),
  );

document
  .querySelectorAll('[data-sv-topic],.site-header a[href="#request"]')
  .forEach((link) =>
    link.addEventListener("click", (event) => {
      event.preventDefault();
      if (pending) return;
      const block = source(link.dataset.svSource || "header");
      if (topics.has(link.dataset.svTopic))
        setTopic(link.dataset.svTopic, block);
      else form.elements.requestBlock.value = block;
      if (documentKinds.has(link.dataset.svDocumentKind))
        form.elements.documentKind.value = link.dataset.svDocumentKind;
      if (link.dataset.svRole === "dealer") setRole("dealer");
      if (location.hash !== "#request") history.pushState(null, "", "#request");
      const title = document.querySelector("#request-title");
      title.scrollIntoView({ block: "start" });
      title.focus({ preventScroll: true });
      emit("service_request_open");
      if (link.dataset.svDocumentKind)
        emit("service_document_request", {
          documentKind: link.dataset.svDocumentKind,
        });
    }),
  );
document.querySelectorAll("a[href]").forEach((link) => {
  const route = new URL(link.href).pathname.split("/").filter(Boolean).at(-1);
  const direction =
    link.dataset.svCommerce ||
    { kofemashina: "purchase", partneram: "partnership" }[route];
  if (!["purchase", "partnership"].includes(direction)) return;
  link.addEventListener("click", () => {
    try {
      sessionStorage.setItem("coffeelux:selectedPath", direction);
    } catch {
      /* Optional attribution only. */
    }
    emit(
      direction === "purchase"
        ? "service_purchase_click"
        : "service_distribution_click",
      { direction, source: source(link.dataset.svSource), destination: route },
    );
  });
});
document.querySelectorAll("[data-sv-document]").forEach((link) =>
  link.addEventListener("click", () => {
    const id = link.dataset.svDocument;
    if (/^[a-z0-9_-]{1,60}$/.test(id))
      emit("service_document_view", { document: id, source: "documents" });
  }),
);
form.querySelectorAll("[data-sv-contact]").forEach((button) =>
  button.addEventListener("click", () => {
    if (pending) return;
    contactValues[method] = form.elements.contact.value;
    method = button.dataset.svContact;
    form.elements.contactMethod.value = method;
    form.elements.contact.type = method === "email" ? "email" : "tel";
    form.elements.contact.autocomplete = method === "email" ? "email" : "tel";
    form.elements.contact.value = contactValues[method];
    form
      .querySelectorAll("[data-sv-contact]")
      .forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
    form.elements.contact.removeAttribute("aria-invalid");
    form.querySelector('[data-error="contact"]').textContent = "";
    status.textContent = "";
  }),
);
function formStart() {
  if (!started) {
    started = true;
    emit("service_form_start");
  }
}
form.addEventListener("input", (event) => {
  formStart();
  event.target.removeAttribute("aria-invalid");
  const error = form.querySelector(`[data-error="${event.target.name}"]`);
  if (error) error.textContent = "";
  status.textContent = "";
});

// The optional photograph is a local preview only; it is never included in POST.
const attachment = form.elements.attachment;
const preview = form.querySelector(".sv-upload-preview");
function clearPhoto() {
  if (previewUrl) URL.revokeObjectURL(previewUrl);
  previewUrl = undefined;
  if (!attachment) return;
  attachment.value = "";
  preview.hidden = true;
  preview.querySelector("img").removeAttribute("src");
  attachment.removeAttribute("aria-invalid");
  form.querySelector('[data-error="attachment"]').textContent = "";
}
attachment?.addEventListener("change", async () => {
  const file = attachment.files[0];
  if (!file) return;
  if (
    !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
    file.size > 10 * 1024 * 1024
  ) {
    clearPhoto();
    attachment.setAttribute("aria-invalid", "true");
    form.querySelector('[data-error="attachment"]').textContent =
      "Выберите JPEG, PNG или WebP до 10 МБ. Для обращения фото необязательно.";
    return;
  }
  if (previewUrl) URL.revokeObjectURL(previewUrl);
  previewUrl = URL.createObjectURL(file);
  const expected = previewUrl;
  const img = preview.querySelector("img");
  img.src = previewUrl;
  try {
    await img.decode();
    if (expected !== previewUrl) return;
    preview.hidden = false;
    attachment.removeAttribute("aria-invalid");
    form.querySelector('[data-error="attachment"]').textContent = "";
  } catch {
    if (expected !== previewUrl) return;
    clearPhoto();
    form.querySelector('[data-error="attachment"]').textContent =
      "Не удалось открыть изображение. Выберите другой файл; для обращения фото необязательно.";
  }
});
form.querySelector("[data-sv-remove-photo]")?.addEventListener("click", () => {
  clearPhoto();
  attachment.focus();
});
window.addEventListener("pagehide", () => {
  if (previewUrl) URL.revokeObjectURL(previewUrl);
});

form.addEventListener(
  "submit",
  async (event) => {
    event.preventDefault();
    event.stopImmediatePropagation();
    if (pending) return;
    formStart();
    const errors = {};
    for (const name of ["city", "contact", "message"]) {
      form.elements[name].removeAttribute("aria-invalid");
      form.querySelector(`[data-error="${name}"]`).textContent = "";
    }
    if (!form.elements.city.value.trim())
      errors.city = "Укажите город или населённый пункт.";
    const contact = form.elements.contact.value.trim();
    const email = form.elements.contactMethod.value === "email";
    const valid = email
      ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)
      : /^\+?[\d\s()\-]+$/.test(contact) &&
        contact.replace(/\D/g, "").length >= 10 &&
        contact.replace(/\D/g, "").length <= 15;
    if (!valid)
      errors.contact = email
        ? "Проверьте адрес Email."
        : "Проверьте номер телефона.";
    if (!form.elements.message.value.trim())
      errors.message = "Кратко опишите вопрос по машине.";
    if (Object.keys(errors).length) {
      for (const [name, message] of Object.entries(errors)) {
        form.querySelector(`[data-error="${name}"]`).textContent = message;
        form.elements[name].setAttribute("aria-invalid", "true");
      }
      status.dataset.state = "invalid";
      status.textContent = "Проверьте отмеченные поля.";
      form.elements[Object.keys(errors)[0]].focus();
      emit("service_validation_error");
      return;
    }
    if (!form.dataset.endpoint) {
      status.dataset.state = "demo";
      status.textContent =
        "Поля заполнены корректно. Это демонстрационная форма: обращение не отправлено. Рабочий канал связи будет подключён после настройки.";
      status.focus();
      emit("service_demo_validated", { sent: false });
      return;
    }
    const payload = Object.fromEntries(new FormData(form));
    delete payload.attachment;
    payload.requestType = "service";
    payload.requestSelectedPath = "service";
    payload.machineStopped = form.elements.machineStopped.checked;
    pending = true;
    const controls = [
      ...form.querySelectorAll("input,select,textarea,button"),
    ].map((e) => [e, e.disabled]);
    controls.forEach(([e]) => (e.disabled = true));
    const label = submit.textContent;
    submit.textContent = "Отправляем…";
    status.dataset.state = "submitting";
    status.textContent = "Передаём сервисное обращение.";
    try {
      const response = await fetch(form.dataset.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(20000),
      });
      let result = {};
      try {
        result = await response.json();
      } catch {
        /* A non-JSON answer cannot confirm acceptance. */
      }
      if (
        result?.success === false ||
        (response.status >= 400 && response.status < 500)
      ) {
        status.dataset.state = "rejected";
        status.textContent =
          "Обращение не принято. Введённые данные сохранены. Проверьте поля и повторите отправку.";
        emit("service_submit_error", { state: "rejected", sent: false });
      } else if (response.ok && result?.success === true) {
        status.dataset.state = "sent";
        const ticket =
          typeof result.ticketId === "string" &&
          /^[a-zA-Zа-яА-ЯёЁ0-9._/-]{1,60}$/.test(result.ticketId)
            ? result.ticketId
            : "";
        status.textContent =
          "Сервисное обращение принято." +
          (ticket ? " Номер обращения: " + ticket + "." : "") +
          " Формат работ и расходы согласуются отдельно.";
        emit("service_form_submit", { sent: true });
      } else throw new Error("Unconfirmed receipt");
    } catch {
      status.dataset.state = "unconfirmed";
      status.textContent =
        "Не удалось подтвердить получение обращения. Введённые данные сохранены.";
      emit("service_submit_error", { state: "unconfirmed", sent: false });
    } finally {
      pending = false;
      controls.forEach(([e, disabled]) => (e.disabled = disabled));
      submit.textContent = label;
      status.focus();
    }
  },
  true,
);
