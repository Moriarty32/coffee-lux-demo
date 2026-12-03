import { track } from "./ui.js";
const form = document.querySelector('form[data-page="kontakty"]');
const status = form.querySelector(".form-status"),
  submit = form.querySelector('[type="submit"]');
const topics = new Set(["purchase", "partnership", "service", "general"]);
const contexts = new Set(["general", "visit", "equipment", "company-card"]);
const sources = new Set([
  "hero",
  "header",
  "topics",
  "visits",
  "company",
  "form",
  "navigation",
]);
const panels = [...document.querySelectorAll("[data-ct-place]")];
const placeIds = new Set(panels.map((p) => p.dataset.ctPlace));
let pending = false,
  started = false,
  method = "phone",
  activePlace = "";
const contacts = { phone: "", email: "" };
const block = (s) => (sources.has(s) ? s : "navigation");
const emit = (event, extra = {}) =>
  track(event, {
    page: "kontakty",
    topic: topics.has(form.elements.topic.value)
      ? form.elements.topic.value
      : "unselected",
    source: block(form.elements.requestBlock.value),
    ...extra,
  });
function remember(topic) {
  if (form.elements.requestSelectedPath)
    form.elements.requestSelectedPath.value = topic;
  try {
    sessionStorage.setItem(
      "coffeelux:selectedPath",
      ["purchase", "partnership"].includes(topic) ? topic : "",
    );
  } catch {
    /* Optional attribution only. */
  }
}
const hints = {
  purchase:
    "Напишите, для какой кофейни выбираете машину и что хотите уточнить",
  partnership:
    "Коротко опишите вопрос о сотрудничестве. По возможности добавьте регион",
  service:
    "Опишите, что происходит с машиной. Если можете, добавьте город и серийный номер",
  general: "Напишите ваш вопрос или какой документ требуется",
};
function setTopic(value, source = "form", announce = true) {
  if (pending) return;
  value = topics.has(value) ? value : "";
  form.elements.topic.value = value;
  form.elements.requestBlock.value = block(source);
  form.elements.message.placeholder =
    hints[value] || "Коротко опишите ваш вопрос";
  form.elements.topic.removeAttribute("aria-invalid");
  form.querySelector('[data-error="topic"]').textContent = "";
  status.textContent = "";
  remember(value);
  if (announce && value) emit("contact_topic_select");
}
function setContext(value, place = "") {
  if (pending) return;
  value = contexts.has(value) ? value : "general";
  activePlace =
    placeIds.has(place) && ["visit", "equipment"].includes(value) ? place : "";
  form.elements.requestContext.value = value;
  form.elements.contextChoice.value = value;
  form.elements.placeId.value = activePlace;
  form.querySelector(".ct-context").hidden = value === "general";
  const caption = form.querySelector(".ct-selected-place");
  caption.hidden = !activePlace;
  caption.textContent = activePlace
    ? "Точка: " +
      document.querySelector(`[data-ct-place="${activePlace}"] h3`).textContent
    : "";
}
setTopic("", "form", false);
const params = new URLSearchParams(location.search);
if (params.has("topic"))
  setTopic(
    topics.has(params.get("topic")) ? params.get("topic") : "general",
    "navigation",
    false,
  );
if (contexts.has(params.get("context")))
  setContext(params.get("context"), params.get("place"));
form.elements.topic.addEventListener("change", () =>
  setTopic(form.elements.topic.value),
);
form.elements.contextChoice.addEventListener("change", () =>
  setContext(form.elements.contextChoice.value, activePlace),
);
document
  .querySelectorAll('[data-ct-topic],.site-header a[href="#request"]')
  .forEach((link) =>
    link.addEventListener("click", (event) => {
      event.preventDefault();
      if (pending) return;
      const source = block(link.dataset.ctSource || "header");
      if (topics.has(link.dataset.ctTopic)) {
        setTopic(link.dataset.ctTopic, source);
        setContext(
          contexts.has(link.dataset.ctContext)
            ? link.dataset.ctContext
            : "general",
          link.dataset.ctPlaceId,
        );
      } else if (contexts.has(link.dataset.ctContext))
        setContext(link.dataset.ctContext, link.dataset.ctPlaceId);
      form.elements.requestBlock.value = source;
      if (location.hash !== "#request") history.pushState(null, "", "#request");
      const title = document.querySelector("#request-title");
      title.scrollIntoView({ block: "start" });
      title.focus({ preventScroll: true });
      emit("contact_request_open", {
        context: form.elements.requestContext.value,
      });
      if (form.elements.requestContext.value === "visit")
        emit("contact_visit_request", { place: activePlace || "unconfirmed" });
      if (form.elements.requestContext.value === "company-card")
        emit("contact_company_card_request");
    }),
  );
form.querySelectorAll("[data-ct-contact]").forEach((button) =>
  button.addEventListener("click", () => {
    if (pending) return;
    contacts[method] = form.elements.contact.value;
    method = button.dataset.ctContact;
    form.elements.contactMethod.value = method;
    form.elements.contact.value = contacts[method];
    form.elements.contact.type = method === "email" ? "email" : "tel";
    form.elements.contact.autocomplete = method === "email" ? "email" : "tel";
    form.elements.contact.placeholder =
      method === "email" ? "name@company.ru" : "+7 (___) ___-__-__";
    form
      .querySelectorAll("[data-ct-contact]")
      .forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
    form.elements.contact.removeAttribute("aria-invalid");
    form.querySelector('[data-error="contact"]').textContent = "";
    status.textContent = "";
  }),
);
document.querySelectorAll("[data-ct-path]").forEach((link) =>
  link.addEventListener("click", () => {
    const direction = link.dataset.ctPath;
    if (!["purchase", "partnership", "service"].includes(direction)) return;
    try {
      sessionStorage.setItem(
        "coffeelux:selectedPath",
        ["purchase", "partnership"].includes(direction) ? direction : "",
      );
    } catch {}
    emit("contact_direction_click", { direction, source: "topics" });
  }),
);
document.querySelectorAll("[data-ct-channel]").forEach((link) =>
  link.addEventListener("click", () => {
    const channel = link.dataset.ctChannel;
    if (
      ["phone", "email", "messenger", "telegram", "whatsapp", "max"].includes(
        channel,
      )
    )
      emit("contact_channel_click", {
        channel,
        topic: topics.has(link.dataset.ctTopicCode)
          ? link.dataset.ctTopicCode
          : "general",
      });
  }),
);
document.querySelectorAll("[data-ct-action]").forEach((link) =>
  link.addEventListener("click", () => {
    const action = link.dataset.ctAction,
      id = link.dataset.ctPlaceId;
    if (["map", "route"].includes(action) && placeIds.has(id))
      emit(action === "route" ? "contact_route_click" : "contact_map_open", {
        place: id,
      });
  }),
);
document
  .querySelectorAll("[data-ct-company-card]")
  .forEach((link) =>
    link.addEventListener("click", () =>
      emit("contact_company_card_download", { topic: "general" }),
    ),
  );

document.querySelectorAll("[data-ct-copy]").forEach((button) => {
  button.disabled = false;
});
document.querySelectorAll("[data-ct-copy]").forEach((button) =>
  button.addEventListener("click", async () => {
    const target = document.getElementById(button.dataset.ctCopy);
    if (!target) return;
    const parent = button.closest(
      ".ct-channel-row,.ct-address-card,.ct-company-grid",
    );
    const feedback = parent?.querySelector(".ct-copy-feedback");
    const value =
      button.dataset.ctCopyFormat === "company"
        ? [...target.querySelectorAll(":scope>div")]
            .map(
              (row) =>
                row.querySelector("dt").textContent.trim() +
                ": " +
                row.querySelector("dd").textContent.trim(),
            )
            .join("\n")
        : target.textContent.trim();
    button.disabled = true;
    try {
      if (!navigator.clipboard?.writeText)
        throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(value);
      if (feedback)
        feedback.textContent =
          button.dataset.ctCopyDemo === "true"
            ? "Пример скопирован. Это не рабочий контакт."
            : "Скопировано.";
      emit("contact_copy", {
        channel: button.dataset.ctCopyKind,
        demo: button.dataset.ctCopyDemo === "true",
      });
    } catch {
      const selection = getSelection(),
        range = document.createRange();
      range.selectNodeContents(target);
      selection?.removeAllRanges();
      selection?.addRange(range);
      if (feedback)
        feedback.textContent =
          "Не удалось скопировать автоматически. Текст выделен — скопируйте его вручную.";
      emit("contact_copy_manual", { channel: button.dataset.ctCopyKind });
    } finally {
      button.disabled = false;
    }
  }),
);

const tabs = document.querySelector(".ct-place-tabs");
if (tabs && panels.length > 1) {
  tabs.hidden = false;
  const buttons = [...tabs.querySelectorAll("[data-ct-select-place]")];
  function showPlace(id, focus = false) {
    buttons.forEach((b) => {
      const on = b.dataset.ctSelectPlace === id;
      b.setAttribute("aria-selected", String(on));
      b.tabIndex = on ? 0 : -1;
      if (on && focus) b.focus();
    });
    panels.forEach((panel) => {
      panel.hidden = panel.dataset.ctPlace !== id;
      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("aria-labelledby", "ct-tab-" + panel.dataset.ctPlace);
    });
  }
  buttons.forEach((b, index) => {
    b.addEventListener("click", () => showPlace(b.dataset.ctSelectPlace));
    b.addEventListener("keydown", (event) => {
      let next = index;
      if (event.key === "ArrowRight") next = (index + 1) % buttons.length;
      else if (event.key === "ArrowLeft")
        next = (index - 1 + buttons.length) % buttons.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = buttons.length - 1;
      else return;
      event.preventDefault();
      showPlace(buttons[next].dataset.ctSelectPlace, true);
    });
  });
  showPlace(buttons[0].dataset.ctSelectPlace);
}
document.querySelectorAll(".ct-load-map").forEach((button) =>
  button.addEventListener("click", () => {
    const frame = button.parentElement.querySelector("iframe[data-ct-map-src]");
    if (!frame) return;
    frame.src = frame.dataset.ctMapSrc;
    frame.hidden = false;
    button.hidden = true;
    // Cross-origin iframe.onload cannot prove that the complete map is usable.
    emit("contact_map_embed_request", {
      place:
        button.closest("[data-ct-place]")?.dataset.ctPlace || "unconfirmed",
    });
  }),
);
let mapOpener;
const mapDialog = document.querySelector(".ct-map-dialog");
document.querySelectorAll("[data-ct-demo-map]").forEach((map) => {
  let zoom = 1;
  const image = map.querySelector(".ct-map-art");
  function update() {
    image.style.transform = `scale(${zoom})`;
    map.querySelector(".ct-map-scale").textContent =
      `Масштаб демонстрационной схемы ${Math.round(zoom * 100)}%`;
    map.querySelector('[data-ct-map-zoom="-1"]').disabled = zoom <= 1;
    map.querySelector('[data-ct-map-zoom="1"]').disabled = zoom >= 1.8;
  }
  map.querySelectorAll("[data-ct-map-zoom]").forEach((b) => {
    b.disabled = false;
    b.addEventListener("click", () => {
      zoom = Math.min(
        1.8,
        Math.max(
          1,
          Math.round((zoom + Number(b.dataset.ctMapZoom) * 0.2) * 10) / 10,
        ),
      );
      update();
    });
  });
  update();
  const expand = map.querySelector("[data-ct-map-expand]");
  expand.disabled = false;
  expand.addEventListener("click", () => {
    mapOpener = expand;
    mapDialog.showModal();
  });
});
mapDialog?.addEventListener("close", () => mapOpener?.focus());

function start() {
  if (!started) {
    started = true;
    emit("contact_form_start");
  }
}
form.addEventListener("input", (event) => {
  start();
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
    start();
    for (const name of ["topic", "contact", "message"]) {
      form.elements[name].removeAttribute("aria-invalid");
      form.querySelector(`[data-error="${name}"]`).textContent = "";
    }
    const errors = {},
      topic = form.elements.topic.value;
    if (!topics.has(topic)) errors.topic = "Выберите тему обращения.";
    const value = form.elements.contact.value.trim(),
      email = form.elements.contactMethod.value === "email";
    const valid = email
      ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
      : /^\+?[\d\s()\-]+$/.test(value) &&
        value.replace(/\D/g, "").length >= 10 &&
        value.replace(/\D/g, "").length <= 15;
    if (!valid)
      errors.contact = email
        ? "Проверьте адрес Email."
        : "Проверьте номер телефона.";
    if (!form.elements.message.value.trim())
      errors.message = "Коротко опишите ваш вопрос.";
    if (Object.keys(errors).length) {
      for (const [name, message] of Object.entries(errors)) {
        form.querySelector(`[data-error="${name}"]`).textContent = message;
        form.elements[name].setAttribute("aria-invalid", "true");
      }
      status.dataset.state = "invalid";
      status.textContent = "Проверьте отмеченные поля.";
      form.elements[Object.keys(errors)[0]].focus();
      emit("contact_validation_error");
      return;
    }
    if (!form.dataset.endpoint) {
      status.dataset.state = "demo";
      status.textContent =
        "Поля заполнены корректно. Обращение не отправлено: это демонстрационный режим.";
      status.focus();
      emit("contact_demo_validated", { sent: false });
      return;
    }
    const payload = Object.fromEntries(new FormData(form));
    delete payload.contextChoice;
    payload.requestSelectedPath = topic;
    pending = true;
    const controls = [
      ...form.querySelectorAll("input,select,textarea,button"),
    ].map((e) => [e, e.disabled]);
    controls.forEach(([e]) => (e.disabled = true));
    const label = submit.innerHTML;
    submit.textContent = "Отправляем…";
    status.dataset.state = "submitting";
    status.textContent = "Передаём обращение.";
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
      } catch {}
      if (
        result?.success === false ||
        (response.status >= 400 && response.status < 500)
      ) {
        status.dataset.state = "rejected";
        status.textContent =
          "Сообщение не принято. Введённые данные сохранены. Проверьте поля и повторите отправку.";
        emit("contact_submit_error", { state: "rejected", sent: false });
      } else if (response.ok && result?.success === true) {
        status.dataset.state = "sent";
        const ticket =
          typeof result.ticketId === "string" &&
          /^[a-zA-Zа-яА-ЯёЁ0-9._/-]{1,60}$/.test(result.ticketId)
            ? result.ticketId
            : "";
        status.textContent =
          "Обращение принято." +
          (ticket ? " Номер обращения: " + ticket + "." : "");
        emit("contact_form_submit", { sent: true });
      } else throw new Error("Unconfirmed receipt");
    } catch {
      status.dataset.state = "unconfirmed";
      status.textContent =
        "Не удалось подтвердить получение обращения. Введённые данные сохранены.";
      emit("contact_submit_error", { state: "unconfirmed", sent: false });
    } finally {
      pending = false;
      controls.forEach(([e, disabled]) => (e.disabled = disabled));
      submit.innerHTML = label;
      status.focus();
    }
  },
  true,
);
form.querySelector("[data-ct-fields]").disabled = false;
