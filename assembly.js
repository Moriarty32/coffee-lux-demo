import { track } from "./ui.js";

const form = document.querySelector('form[data-page="proizvodstvo"]');
const status = form.querySelector(".form-status");
const submit = form.querySelector('[type="submit"]');
const scenarios = new Set(["purchase", "partnership"]);
const blocks = new Set([
  "hero",
  "checks",
  "process",
  "construction",
  "documents",
  "support",
  "questions",
  "offers",
  "form",
  "navigation",
]);
let pending = false;
let method = "phone";
const contactValues = { phone: "", email: "" };
const started = new Set();
document.querySelectorAll(".ap-section .photo-button").forEach((button) =>
  button.addEventListener("click", () => {
    const caption = button
      .closest("figure")
      ?.querySelector("figcaption")?.textContent;
    if (caption)
      document.querySelector(".image-dialog p").textContent = caption;
  }),
);
const block = (value) => (blocks.has(value) ? value : "navigation");
const current = () =>
  scenarios.has(form.elements.topic.value)
    ? form.elements.topic.value
    : "unselected";
const emit = (event, extra = {}) =>
  track(event, {
    page: "proizvodstvo",
    topic: current(),
    source: block(form.elements.requestBlock.value),
    ...extra,
  });
function remember(topic) {
  if (form.elements.requestSelectedPath)
    form.elements.requestSelectedPath.value = topic;
  try {
    sessionStorage.setItem("coffeelux:selectedPath", topic);
  } catch {
    /* Optional attribution. */
  }
}
function clearErrors() {
  form.querySelectorAll(".error").forEach((el) => (el.textContent = ""));
  form
    .querySelectorAll("[aria-invalid]")
    .forEach((el) => el.removeAttribute("aria-invalid"));
  status.textContent = "";
  delete status.dataset.state;
}
function scenario(topic, source = "form", announce = true) {
  if (pending) return;
  topic = scenarios.has(topic) ? topic : "";
  form.elements.topic.value = topic;
  form.elements.requestBlock.value = block(source);
  form
    .querySelectorAll('[name="scenario"]')
    .forEach((r) => (r.checked = r.value === topic));
  const partner = topic === "partnership";
  form.querySelector(".ap-field-company").hidden = !partner;
  form.elements.company.disabled = !partner;
  form.elements.company.required = partner;
  form.querySelector("[data-assembly-city-label]").textContent = partner
    ? "Регион *"
    : "Город или населённый пункт *";
  form.querySelector(".ap-form-description").textContent = partner
    ? "Компания и регион — обязательны. Профиль бизнеса, объём и сервис можно описать в комментарии."
    : topic
      ? "Для покупки укажите населённый пункт и один контакт. Имя и комментарий — необязательны."
      : "Выберите цель — уточним поля обращения.";
  submit.textContent = !form.dataset.endpoint
    ? "Проверить заполнение"
    : partner
      ? "Обсудить поставку партии"
      : "Запросить предложение";
  clearErrors();
  remember(topic);
  if (announce && topic) emit("assembly_direction_select");
}
scenario("", "form", false);
const incoming = new URLSearchParams(location.search).get("topic");
if (scenarios.has(incoming)) scenario(incoming, "navigation");
form
  .querySelectorAll('[name="scenario"]')
  .forEach((r) => r.addEventListener("change", () => scenario(r.value)));

document
  .querySelectorAll('[data-assembly-request],.site-header a[href="#request"]')
  .forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      if (pending) return;
      const source = block(link.dataset.assemblyBlock);
      if (scenarios.has(link.dataset.assemblyRequest))
        scenario(link.dataset.assemblyRequest, source);
      else form.elements.requestBlock.value = source;
      // A separate editable topic preserves every character of the user's comment.
      if (link.dataset.assemblySubject) {
        form.elements.requestSubject.value = link.dataset.assemblySubject;
        form.elements.requestSubject.closest("label").hidden = false;
      }
      const title = document.querySelector("#request-title");
      if (location.hash !== "#request") history.pushState(null, "", "#request");
      title.scrollIntoView({ block: "start" });
      title.focus({ preventScroll: true });
      emit("assembly_request_open");
    });
  });
document.querySelectorAll("a[href]").forEach((link) => {
  const destination = new URL(link.href).pathname
    .split("/")
    .filter(Boolean)
    .at(-1);
  const topic =
    link.dataset.assemblyPath ||
    { kofemashina: "purchase", partneram: "partnership" }[destination];
  if (!scenarios.has(topic)) return;
  link.addEventListener("click", () => {
    remember(topic);
    emit("assembly_direction_click", {
      topic,
      source: block(link.dataset.assemblyBlock),
      destination,
    });
  });
});
document.querySelectorAll("[data-assembly-service]").forEach((link) =>
  link.addEventListener("click", () => {
    emit("assembly_service_click", {
      topic: "service",
      source: link.dataset.assemblyService,
    });
  }),
);
document.querySelectorAll("[data-assembly-document]").forEach((link) =>
  link.addEventListener("click", () => {
    // Only an editor-controlled identifier is sent, never a document URL or form text.
    const id = link.dataset.assemblyDocument;
    if (/^[a-z0-9_-]{1,60}$/.test(id))
      emit("assembly_document_view", { source: "documents", document: id });
  }),
);
form.querySelectorAll("[data-assembly-contact]").forEach((button) => {
  button.addEventListener("click", () => {
    if (pending) return;
    contactValues[method] = form.elements.contact.value;
    method = button.dataset.assemblyContact;
    form.elements.contactMethod.value = method;
    form.elements.contact.value = contactValues[method];
    form.elements.contact.type = method === "email" ? "email" : "tel";
    form.elements.contact.autocomplete = method === "email" ? "email" : "tel";
    form.querySelector(".ap-field-contact > span").textContent =
      method === "email" ? "Email *" : "Телефон *";
    form
      .querySelectorAll("[data-assembly-contact]")
      .forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
    form.elements.contact.removeAttribute("aria-invalid");
    form.querySelector('[data-error="contact"]').textContent = "";
    status.textContent = "";
  });
});
function formStart() {
  const topic = current();
  if (topic !== "unselected" && !started.has(topic)) {
    started.add(topic);
    emit("assembly_form_start");
  }
}
form.addEventListener("input", (event) => {
  formStart();
  event.target.removeAttribute("aria-invalid");
  const error = form.querySelector(`[data-error="${event.target.name}"]`);
  if (error) error.textContent = "";
  status.textContent = "";
});
form.addEventListener(
  "submit",
  async (event) => {
    event.preventDefault();
    event.stopImmediatePropagation();
    if (pending) return;
    clearErrors();
    formStart();
    const errors = {};
    const topic = form.elements.topic.value;
    if (!scenarios.has(topic)) errors.scenario = "Выберите цель обращения.";
    if (topic === "partnership" && !form.elements.company.value.trim())
      errors.company = "Укажите компанию.";
    if (!form.elements.city.value.trim())
      errors.city =
        topic === "partnership"
          ? "Укажите регион."
          : "Укажите населённый пункт.";
    const contact = form.elements.contact.value.trim();
    const email = method === "email";
    const valid = email
      ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)
      : /^\+?[\d\s()\-]+$/.test(contact) &&
        contact.replace(/\D/g, "").length >= 10 &&
        contact.replace(/\D/g, "").length <= 15;
    if (!valid)
      errors.contact = email
        ? "Проверьте адрес Email."
        : "Проверьте номер телефона.";
    if (Object.keys(errors).length) {
      for (const [name, message] of Object.entries(errors)) {
        form.querySelector(`[data-error="${name}"]`).textContent = message;
        (name === "scenario"
          ? form.querySelector(".ap-scenarios")
          : form.elements[name]
        ).setAttribute("aria-invalid", "true");
      }
      status.dataset.state = "invalid";
      status.textContent = "Проверьте отмеченные поля.";
      const first = Object.keys(errors)[0];
      (first === "scenario"
        ? form.querySelector('[name="scenario"]')
        : form.elements[first]
      ).focus();
      emit("assembly_validation_error");
      return;
    }
    if (!form.dataset.endpoint) {
      status.dataset.state = "demo";
      status.textContent = "Данные проверены. Обращение не отправлено";
      status.focus();
      emit("lead_demo_validated", { sent: false });
      return;
    }
    const payload = Object.fromEntries(new FormData(form));
    payload.requestSelectedPath = topic;
    pending = true;
    const controls = [
      ...form.querySelectorAll("input,select,textarea,button"),
    ].map((e) => [e, e.disabled]);
    controls.forEach(([e]) => (e.disabled = true));
    const label = submit.textContent;
    submit.textContent = "Передаём обращение…";
    status.dataset.state = "submitting";
    status.textContent = "Передаём сведения о вашей задаче.";
    try {
      const response = await fetch(form.dataset.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(20000),
      });
      const result = await response.json();
      if (!response.ok || result.success !== true)
        throw new Error("Unconfirmed delivery");
      status.dataset.state = "sent";
      status.textContent =
        "Обращение принято. Заказ, наличие и условия сотрудничества согласуются отдельно.";
      emit("assembly_form_submit", { sent: true });
    } catch {
      status.dataset.state = "error";
      status.textContent =
        "Не удалось подтвердить передачу обращения. Введённые данные сохранены. Попробуйте ещё раз.";
      emit("assembly_submit_error");
    } finally {
      pending = false;
      controls.forEach(([e, disabled]) => (e.disabled = disabled));
      submit.textContent = label;
      status.focus();
    }
  },
  true,
);
