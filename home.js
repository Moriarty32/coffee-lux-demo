import { track } from "./ui.js";
const hero = document.querySelector(".hp-hero");
const backdropStage = hero.querySelector(".hp-ref-stage");
const backdrop = hero.querySelector(".hp-ref-picture");
const wideBackdrop = backdrop.querySelector("[data-home-wide-backdrop]");
function fitBackdropToStage() {
  const { width, height } = backdropStage.getBoundingClientRect();
  // The standard photo fills the width of tall stages. A separately generated
  // wider scene replaces it wherever contain would otherwise leave a side bar.
  const useWide = innerWidth > 900 && width / height > 1852 / 849;
  backdrop.classList.toggle("hp-ref-wide", useWide);
  backdrop.classList.toggle("hp-ref-standard", !useWide);
  const media = useWide ? "all" : "not all";
  if (wideBackdrop.media !== media) wideBackdrop.media = media;
}
const chromeElements = [
  document.querySelector(".site-header"),
  document.querySelector(".prototype-note"),
];
function fitHeroToWindow() {
  const height = chromeElements.reduce(
    (sum, el) => sum + (el?.getBoundingClientRect().height || 0),
    0,
  );
  hero.style.setProperty("--hp-chrome-height", `${height}px`);
  fitBackdropToStage();
}
fitHeroToWindow();
if (typeof ResizeObserver !== "undefined") {
  const observer = new ResizeObserver(fitHeroToWindow);
  chromeElements.filter(Boolean).forEach((el) => observer.observe(el));
  const backdropObserver = new ResizeObserver(fitBackdropToStage);
  backdropObserver.observe(backdropStage);
}
window.addEventListener("resize", fitHeroToWindow);
const gallery = document.querySelector(".hp-gallery");
const views = [...gallery.querySelectorAll("[data-home-view]")];
let currentView = 0;
function showView(index) {
  currentView = (index + views.length) % views.length;
  const source = views[currentView].querySelector("img");
  const target = gallery.querySelector(".photo-button img");
  for (const attr of ["src", "srcset", "width", "height", "alt"])
    target.setAttribute(attr, source.getAttribute(attr));
  views.forEach((v, i) =>
    v.setAttribute("aria-pressed", String(i === currentView)),
  );
  gallery.querySelector(".hp-gallery-count").textContent =
    `${String(currentView + 1).padStart(2, "0")} / ${String(views.length).padStart(2, "0")}`;
  track("home_gallery_view", {
    page: "home",
    view: views[currentView].dataset.homeView,
  });
}
views.forEach((v, i) => v.addEventListener("click", () => showView(i)));
gallery
  .querySelectorAll("[data-home-gallery-step]")
  .forEach((b) =>
    b.addEventListener("click", () =>
      showView(currentView + Number(b.dataset.homeGalleryStep)),
    ),
  );
gallery.addEventListener("keydown", (event) => {
  if (["ArrowLeft", "ArrowRight"].includes(event.key)) {
    event.preventDefault();
    showView(currentView + (event.key === "ArrowRight" ? 1 : -1));
  }
});
const form = document.querySelector('form[data-page="home"]');
const status = form.querySelector(".form-status");
const submit = form.querySelector('[type="submit"]');
const allowed = new Set(["purchase", "partnership"]);
const started = new Set();
let pending = false;
const scenarios = {
  purchase: {
    description:
      "Расскажите о вашей кофейне. Обсудим машину, комплектацию и условия покупки.",
    city: "Город или населённый пункт *",
    hint: "Открываете кофейню или меняете машину? Расскажите о задаче.",
    button: "Обсудить покупку",
  },
  partnership: {
    description:
      "Расскажите о компании и регионе. Обсудим партию и формат сотрудничества.",
    city: "Регион *",
    hint: "Профиль компании, предполагаемая партия и организация сервиса.",
    button: "Обсудить партнёрство",
  },
};
function remember(topic) {
  try {
    sessionStorage.setItem("coffeelux:selectedPath", topic);
  } catch {
    /* Form works without storage. */
  }
  if (form.elements.requestSelectedPath)
    form.elements.requestSelectedPath.value = topic;
}
function clearErrors() {
  form.querySelectorAll(".error").forEach((e) => (e.textContent = ""));
  form
    .querySelectorAll("[aria-invalid]")
    .forEach((e) => e.removeAttribute("aria-invalid"));
  status.textContent = "";
  delete status.dataset.state;
}
function selectScenario(topic, source, announce = true) {
  if (pending) return;
  topic = allowed.has(topic) ? topic : "";
  form.elements.topic.value = topic;
  form
    .querySelectorAll('[name="scenario"]')
    .forEach((r) => (r.checked = r.value === topic));
  for (const name of ["name", "company"]) {
    const active =
      (name === "name" && topic === "purchase") ||
      (name === "company" && topic === "partnership");
    form.querySelector(`.hp-field-${name}`).hidden = !active;
    form.elements[name].disabled = !active;
    form.elements[name].required = name === "company" && active;
  }
  const config = scenarios[topic];
  form.querySelector(".hp-form-description").textContent =
    config?.description || "Выберите задачу — уточним поля и тему обращения.";
  form.querySelector("[data-home-city-label]").textContent =
    config?.city || "Город или населённый пункт *";
  form.elements.message.placeholder =
    config?.hint || "Расскажите о вашей задаче";
  form.querySelector("#hp-message-hint").textContent =
    config?.hint || "Можно оставить вопрос до уточнения всех условий.";
  submit.textContent = config?.button || "Проверить пример обращения";
  clearErrors();
  remember(topic);
  if (announce && topic)
    track("home_direction_select", { page: "home", topic, source });
}
form
  .querySelectorAll('[name="scenario"]')
  .forEach((r) =>
    r.addEventListener("change", () => selectScenario(r.value, "form")),
  );
selectScenario("", "initial", false);
const incoming = new URLSearchParams(location.search).get("topic");
if (allowed.has(incoming)) selectScenario(incoming, "campaign");
document
  .querySelectorAll('[data-home-request],.site-header a[href="#request"]')
  .forEach((link) =>
    link.addEventListener("click", (event) => {
      event.preventDefault();
      if (pending) return;
      const topic = link.dataset.homeRequest;
      if (allowed.has(topic))
        selectScenario(
          topic,
          topic === "purchase" ? "product" : "distribution",
        );
      const title = document.querySelector("#request-title");
      if (location.hash !== "#request") history.pushState(null, "", "#request");
      title.scrollIntoView({ block: "start" });
      title.focus({ preventScroll: true });
      track("home_request_open", {
        page: "home",
        topic: form.elements.topic.value || "unselected",
        source: allowed.has(topic) ? topic : "neutral",
      });
    }),
  );
document.querySelectorAll("a[href]").forEach((link) => {
  const route = new URL(link.href).pathname.split("/").filter(Boolean).at(-1);
  const topic =
    link.dataset.homePath ||
    (route === "kofemashina"
      ? "purchase"
      : route === "partneram"
        ? "partnership"
        : null);
  if (!allowed.has(topic)) return;
  link.addEventListener("click", () => {
    remember(topic);
    track("home_direction_click", {
      page: "home",
      topic,
      source: link.dataset.homeSource || "navigation",
      destination: route,
    });
  });
});
document
  .querySelectorAll("[data-home-service]")
  .forEach((a) =>
    a.addEventListener("click", () =>
      track("home_service_click", { page: "home", topic: "service" }),
    ),
  );
let activeContact = "phone";
const contacts = { phone: "", email: "" };
form.querySelectorAll("[data-home-contact]").forEach((button) =>
  button.addEventListener("click", () => {
    if (pending) return;
    const method = button.dataset.homeContact;
    contacts[activeContact] = form.elements.contact.value;
    activeContact = method;
    form.elements.contactMethod.value = method;
    form.elements.contact.value = contacts[method];
    form.elements.contactMethod.dispatchEvent(new Event("change"));
    form.elements.contact.autocomplete = method === "email" ? "email" : "tel";
    form
      .querySelectorAll("[data-home-contact]")
      .forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
    form.elements.contact.removeAttribute("aria-invalid");
    form.querySelector('[data-error="contact"]').textContent = "";
    status.textContent = "";
  }),
);
function formStart() {
  const topic = form.elements.topic.value;
  if (allowed.has(topic) && !started.has(topic)) {
    started.add(topic);
    track("home_form_start", { page: "home", topic });
  }
}
form.addEventListener("input", (event) => {
  formStart();
  event.target.removeAttribute("aria-invalid");
  const error = form.querySelector(`[data-error="${event.target.name}"]`);
  if (error) error.textContent = "";
  status.textContent = "";
});
// Prepared endpoint contract. No request is made while leadEndpoint is unset.
form.addEventListener(
  "submit",
  async (event) => {
    event.preventDefault();
    event.stopImmediatePropagation();
    if (pending) return;
    clearErrors();
    formStart();
    const topic = form.elements.topic.value,
      errors = {};
    if (!allowed.has(topic))
      errors.scenario = "Выберите покупку для кофейни или продажи в регионе.";
    if (topic === "partnership" && !form.elements.company.value.trim())
      errors.company = "Укажите компанию.";
    if (!form.elements.city.value.trim())
      errors.city =
        topic === "partnership"
          ? "Укажите регион."
          : "Укажите город или населённый пункт.";
    const contact = form.elements.contact.value.trim(),
      email = form.elements.contactMethod.value === "email";
    if (
      !(email
        ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)
        : /^\+?[\d\s()\-]+$/.test(contact) &&
          contact.replace(/\D/g, "").length >= 10 &&
          contact.replace(/\D/g, "").length <= 15)
    )
      errors.contact = email
        ? "Проверьте адрес Email."
        : "Проверьте номер телефона.";
    if (Object.keys(errors).length) {
      for (const [name, message] of Object.entries(errors)) {
        form.querySelector(`[data-error="${name}"]`).textContent = message;
        (name === "scenario"
          ? form.querySelector(".hp-scenarios")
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
      track("home_validation_error", {
        page: "home",
        topic: topic || "unselected",
      });
      return;
    }
    if (!form.dataset.endpoint) {
      status.dataset.state = "demo";
      status.textContent =
        "Пример заполнен корректно. Это предпросмотр: обращение не отправлено. Приём заявок станет доступен после подключения рабочего канала.";
      status.focus();
      track("lead_demo_validated", { page: "home", topic, sent: false });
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
        topic === "purchase"
          ? "Обращение о покупке передано. Комплектация и условия покупки будут согласованы отдельно."
          : "Обращение о партнёрстве передано. Статус и территория определяются отдельным соглашением.";
      track("home_form_submit", { page: "home", topic, sent: true });
    } catch {
      status.dataset.state = "error";
      status.textContent =
        "Не удалось подтвердить передачу обращения. Введённые данные сохранены. Попробуйте ещё раз.";
      track("home_submit_error", { page: "home", topic });
    } finally {
      pending = false;
      controls.forEach(([e, disabled]) => (e.disabled = disabled));
      submit.textContent = label;
      status.focus();
    }
  },
  true,
);
