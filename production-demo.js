import { showDemoResult } from "./lead-mode.js";
import { track } from "./ui.js";
const form = document.querySelector(".p-question-form");
const status = form.querySelector(".form-status");
let started = false;
const emit = (event) =>
  track(event, { page: "proizvodstvo/", topic: "company-question" });
form.addEventListener("input", () => {
  if (!started) {
    emit("company_question_start");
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
  document.querySelector("#question-contact-label").textContent = phone
    ? "Телефон"
    : "Электронная почта";
  clearErrors();
});
form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearErrors();
  const errors = {};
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
  if (!form.elements.question.value.trim())
    errors.question = "Напишите ваш вопрос.";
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
const dialog = document.querySelector(".privacy-dialog");
const trigger = document.querySelector(".privacy-link");
trigger.addEventListener("click", () => dialog.showModal());
dialog
  .querySelectorAll(".close-dialog,.dismiss-dialog")
  .forEach((button) => button.addEventListener("click", () => dialog.close()));
dialog.addEventListener("close", () => trigger.focus());
