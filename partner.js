import { track } from "./ui.js";
const form = document.querySelector('form[data-page="partneram"]'),
  status = form.querySelector(".form-status"),
  submit = form.querySelector("[type=submit]");
const contexts = {
  partnership: "партнёрские условия",
  batch: "партия и условия закупки",
  service: "сервис в регионе",
  materials: "технические материалы МСК",
};
const incomingContext = new URLSearchParams(location.search);
if (
  incomingContext.get("from") === "servis" &&
  Object.hasOwn(contexts, incomingContext.get("context"))
) {
  form.elements.requestContext.value = incomingContext.get("context");
  form.querySelector(".pt-form-context").textContent =
    "Тема: " + contexts[incomingContext.get("context")];
}
document
  .querySelectorAll('[data-partner-cta],.site-header a[href="#request"]')
  .forEach((link) =>
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const context = Object.hasOwn(contexts, link.dataset.partnerCta)
        ? link.dataset.partnerCta
        : "partnership";
      form.elements.requestContext.value = context;
      form.querySelector(".pt-form-context").textContent =
        "Тема: " + contexts[context];
      if (location.hash !== "#request") history.pushState(null, "", "#request");
      const title = document.querySelector("#request-title");
      title.scrollIntoView({ block: "start" });
      title.focus({ preventScroll: true });
      track("partnership_cta_click", { page: "partneram", context });
    }),
  );
document
  .querySelectorAll("[data-partner-interest]")
  .forEach((a) =>
    a.addEventListener("click", () =>
      track(
        a.dataset.partnerInterest === "service"
          ? "partnership_service_interest"
          : "partnership_product_click",
        { page: "partneram" },
      ),
    ),
  );
const gallery = document.querySelector(".pt-gallery"),
  thumbs = [...gallery.querySelectorAll("[data-partner-view]")];
let current = 0;
function show(index) {
  current = (index + thumbs.length) % thumbs.length;
  const b = thumbs[current],
    img = gallery.querySelector(".photo-button img"),
    source = b.querySelector("img");
  img.src = source.src;
  img.srcset = source.srcset;
  img.width = Number(b.dataset.viewWidth);
  img.height = Number(b.dataset.viewHeight);
  img.alt = b.dataset.viewAlt;
  gallery.querySelector(".pt-gallery-count").textContent =
    `${String(current + 1).padStart(2, "0")} / ${String(thumbs.length).padStart(2, "0")}`;
  thumbs.forEach((b, i) =>
    b.setAttribute("aria-pressed", String(i === current)),
  );
}
thumbs.forEach((b, i) => b.addEventListener("click", () => show(i)));
gallery
  .querySelectorAll("[data-gallery-direction]")
  .forEach((b) =>
    b.addEventListener("click", () =>
      show(current + Number(b.dataset.galleryDirection)),
    ),
  );
gallery.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
    e.preventDefault();
    show(current + (e.key === "ArrowRight" ? 1 : -1));
  }
});
form.elements.contactMethod.addEventListener("change", () => {
  const method = form.elements.contactMethod.value;
  form.elements.contact.autocomplete = method === "email" ? "email" : "tel";
  form.elements.contact.type = method === "email" ? "email" : "tel";
  form
    .querySelectorAll("[data-contact-type]")
    .forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.contactType === method)),
    );
});
form.querySelectorAll("[data-contact-type]").forEach((b) =>
  b.addEventListener("click", () => {
    form.elements.contactMethod.value = b.dataset.contactType;
    form.elements.contactMethod.dispatchEvent(new Event("change"));
  }),
);
// Integration contract: an authorized endpoint must confirm { success: true }.
form.addEventListener(
  "submit",
  async (event) => {
    event.preventDefault();
    event.stopImmediatePropagation();
    form.querySelectorAll(".error").forEach((e) => (e.textContent = ""));
    form
      .querySelectorAll("[aria-invalid]")
      .forEach((e) => e.removeAttribute("aria-invalid"));
    const errors = {};
    if (!form.elements.company.value.trim())
      errors.company = "Укажите название компании.";
    if (!form.elements.city.value.trim())
      errors.city = "Укажите город или регион.";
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
        form.elements[name].setAttribute("aria-invalid", "true");
      }
      status.textContent = "Проверьте отмеченные поля.";
      status.dataset.state = "invalid";
      form.elements[Object.keys(errors)[0]].focus();
      track("partnership_validation_error", { page: "partneram" });
      return;
    }
    const endpoint = form.dataset.endpoint;
    if (!endpoint) {
      status.dataset.state = "demo";
      status.textContent =
        "Пример заполнен корректно. Это предпросмотр: обращение не отправлено. Приём заявок будет доступен после подключения рабочего канала.";
      status.focus();
      track("lead_demo_validated", {
        page: "partneram",
        topic: "partnership",
        sent: false,
      });
      return;
    }
    submit.disabled = true;
    submit.textContent = "Передаём обращение…";
    status.dataset.state = "submitting";
    status.textContent = "Передаём сведения о компании.";
    try {
      const payload = Object.fromEntries(new FormData(form));
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok || result.success !== true)
        throw new Error("Unconfirmed delivery");
      status.dataset.state = "sent";
      status.textContent =
        "Обращение передано. Это начало переговоров: статус и территория определяются отдельным соглашением.";
      track("partnership_form_submit", { page: "partneram", sent: true });
    } catch {
      status.dataset.state = "error";
      status.textContent =
        "Не удалось подтвердить передачу обращения. Данные сохранены. Попробуйте ещё раз.";
      track("partnership_submit_error", { page: "partneram" });
    } finally {
      submit.disabled = false;
      submit.textContent = "Обсудить условия сотрудничества";
      status.focus();
    }
  },
  true,
);
