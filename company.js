import { track } from './ui.js';
const form = document.querySelector('.company-form');
const status = form.querySelector('.form-status');
let started = false;
const emit = event => track(event, { topic: 'company-question', page: 'proizvodstvo/' });
document.querySelectorAll('[data-company-event]').forEach(a => a.addEventListener('click', () => emit(a.dataset.companyEvent)));
function clearErrors() {
  form.querySelectorAll('[data-error]').forEach(el => { el.textContent = ''; });
  form.querySelectorAll('[aria-invalid]').forEach(el => el.removeAttribute('aria-invalid'));
}
form.addEventListener('input', () => {
  if (!started) { emit('company_question_start'); started = true; }
  status.textContent = '';
});
form.elements.contactMethod.addEventListener('change', () => {
  const phone = form.elements.contactMethod.value === 'phone';
  form.elements.contact.type = phone ? 'tel' : 'email';
  form.elements.contact.autocomplete = phone ? 'tel' : 'email';
  document.querySelector('#question-contact-label').textContent = phone ? 'Телефон' : 'Электронная почта';
  clearErrors();
});
form.addEventListener('submit', event => {
  event.preventDefault();
  clearErrors();
  const errors = {};
  const contact = form.elements.contact.value.trim();
  if (!contact) errors.contact = 'Укажите один удобный контакт.';
  else if (form.elements.contactMethod.value === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) errors.contact = 'Проверьте адрес электронной почты.';
  else if (form.elements.contactMethod.value === 'phone' && (!/^\+?[\d\s()\-]+$/.test(contact) || contact.replace(/\D/g,'').length < 10 || contact.replace(/\D/g,'').length > 15)) errors.contact = 'Введите номер телефона из 10–15 цифр.';
  if (!form.elements.question.value.trim()) errors.question = 'Напишите ваш вопрос о компании.';
  let first;
  for (const [name, message] of Object.entries(errors)) {
    form.elements[name].setAttribute('aria-invalid', 'true');
    form.querySelector(`[data-error="${name}"]`).textContent = message;
    first ??= form.elements[name];
  }
  if (first) { status.textContent = 'Проверьте отмеченные поля.'; first.focus(); return; }
  // No approved endpoint/consent exists: do not send personal data or emit a success event.
  status.textContent = 'Приём вопросов пока не подключён. Ваши данные не отправлены.';
  status.tabIndex = -1;
  status.focus({ preventScroll: true });
});
