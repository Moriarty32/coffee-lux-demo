import { showDemoResult } from "./lead-mode.js";
import { track } from "./ui.js";
const form = document.querySelector(".contact-reference-form");
const status = form.querySelector(".form-status");
let started = false;
const topics = new Set([
  "general",
  "visit-office",
  "visit-service",
  "requisites",
]);
const emit = (event, extra = {}) =>
  track(event, {
    page: "kontakty/",
    topic: form.elements.topic.value,
    ...extra,
  });
document.querySelectorAll("[data-topic]").forEach((button) =>
  button.addEventListener("click", () => {
    if (!topics.has(button.dataset.topic)) return;
    form.elements.topic.value = button.dataset.topic;
    if (!form.elements.message.value.trim())
      form.elements.message.value =
        button.dataset.topic === "requisites"
          ? "Прошу уточнить реквизиты компании для договора или счёта."
          : "Хочу согласовать посещение. Цель и удобное время: ";
    status.textContent = "";
    form.scrollIntoView({
      block: "start",
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
    form.elements.contact.focus({ preventScroll: true });
    emit("contacts_topic_click");
  }),
);
document
  .querySelectorAll("[data-contact-direction]")
  .forEach((a) =>
    a.addEventListener("click", () =>
      emit("contacts_direction_click", {
        direction: a.dataset.contactDirection,
      }),
    ),
  );
form.addEventListener("input", () => {
  if (!started) {
    emit("general_question_start");
    started = true;
  }
  status.textContent = "";
});
function clearErrors() {
  form.querySelectorAll("[data-error]").forEach((el) => (el.textContent = ""));
  form
    .querySelectorAll("[aria-invalid]")
    .forEach((el) => el.removeAttribute("aria-invalid"));
}
form.elements.contactMethod.addEventListener("change", () => {
  const phone = form.elements.contactMethod.value === "phone";
  form.elements.contact.type = phone ? "tel" : "email";
  form.elements.contact.autocomplete = phone ? "tel" : "email";
  document.querySelector("#ct-contact-label").textContent = phone
    ? "Телефон"
    : "Электронная почта";
  clearErrors();
});
form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearErrors();
  const errors = {};
  const value = form.elements.contact.value.trim();
  if (!value) errors.contact = "Укажите удобный контакт.";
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
  if (!form.elements.message.value.trim())
    errors.message = "Напишите ваше сообщение.";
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
let zoom = 1;
const mapContent = document.querySelector(".ct-map-content");
document.querySelectorAll("[data-map-zoom]").forEach((button) =>
  button.addEventListener("click", () => {
    zoom =
      button.dataset.mapZoom === "reset"
        ? 1
        : Math.min(
            1.7,
            Math.max(
              1,
              zoom + (button.dataset.mapZoom === "in" ? 0.15 : -0.15),
            ),
          );
    mapContent.style.transform = `scale(${zoom})`;
  }),
);
document.querySelectorAll("[data-route]").forEach((a) =>
  a.addEventListener("click", () => {
    const selected = a.dataset.route === "office" ? "office" : "service";
    document
      .querySelectorAll(".ct-pin")
      .forEach((pin) =>
        pin.classList.toggle("selected", pin.classList.contains(selected)),
      );
    document.querySelector(".ct-map-status").textContent =
      `Выбрана иллюстративная точка «${selected === "office" ? "Офис и демонстрация" : "Сервис"}». Адрес приведён для примера; реальный маршрут не строится.`;
    emit("illustrative_map_select", { point: selected });
  }),
);
