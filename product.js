import { track } from './ui.js';
const model = JSON.parse(document.querySelector('#model-data').textContent);
const form = document.querySelector('.buyer-form');
const state = { context: new URLSearchParams(location.search).get('from')==='contacts'?'contacts':'direct', started: false, submitting: false };
const status = form.querySelector('.form-status');
form.elements.requestContext.value=state.context;
const contextLabels = { workload: 'Вопрос о нагрузке и меню', 'technical-passport': 'Технические характеристики и предложение', installation: 'Комплектация и подготовка к установке' };
function emit(event, properties = {}) { track(event, { model: model.id, context: state.context, ...properties }); }
document.querySelectorAll('[data-context]').forEach(a => a.addEventListener('click', () => {
  state.context = a.dataset.context;
  form.elements.requestContext.value = state.context;
  form.querySelector('.request-context').textContent = contextLabels[state.context] || '';
  emit('buyer_cta_click');
}));
document.querySelectorAll('[data-spec-view]').forEach(a => a.addEventListener('click', () => emit('specifications_view')));
document.querySelectorAll('[data-document]').forEach(a => a.addEventListener('click', () => emit('document_download', { document: a.dataset.document })));
function clearErrors() {
  form.querySelectorAll('[data-error]').forEach(el => { el.textContent = ''; });
  form.querySelectorAll('[aria-invalid]').forEach(el => el.removeAttribute('aria-invalid'));
}
form.addEventListener('input', () => {
  if (!state.started) { state.started = true; emit('buyer_form_start'); }
  if (!state.submitting) status.textContent = '';
});
form.elements.contactMethod.addEventListener('change', () => {
  const phone = form.elements.contactMethod.value === 'phone';
  form.elements.contact.type = phone ? 'tel' : 'email';
  form.elements.contact.autocomplete = phone ? 'tel' : 'email';
  document.querySelector('#contact-label').textContent = phone ? 'Телефон' : 'Электронная почта';
  clearErrors();
});
form.addEventListener('submit', event => {
  event.preventDefault();
  if (state.submitting) return;
  clearErrors();
  const errors = {};
  if (!form.elements.city.value.trim()) errors.city = 'Укажите город установки.';
  const contact = form.elements.contact.value.trim();
  if (!contact) errors.contact = 'Укажите один удобный контакт.';
  else if (form.elements.contactMethod.value === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) errors.contact = 'Проверьте адрес электронной почты.';
  else if (form.elements.contactMethod.value === 'phone' && (!/^\+?[\d\s()\-]+$/.test(contact) || contact.replace(/\D/g,'').length < 10 || contact.replace(/\D/g,'').length > 15)) errors.contact = 'Введите номер телефона из 10–15 цифр.';
  let first;
  for (const [name, message] of Object.entries(errors)) {
    form.elements[name].setAttribute('aria-invalid', 'true');
    form.querySelector(`[data-error="${name}"]`).textContent = message;
    first ??= form.elements[name];
  }
  if (first) { status.textContent = 'Проверьте отмеченные поля.'; first.focus(); return; }
  // No endpoint or approved privacy documents exist. Never transmit PII or simulate success.
  status.textContent = 'Приём заявок пока не подключён. Ваши данные не отправлены.';
  status.tabIndex = -1;
  status.focus({ preventScroll: true });
});
// Only render/enable the gallery when sourced Coffee Lux images exist in model.json.
const gallery = document.querySelector('.gallery');
if (gallery) {
  const images = model.images;
  const main = gallery.querySelector('.gallery-main img');
  const dialog = document.querySelector('.lightbox');
  const large = dialog.querySelector('img');
  const trigger = gallery.querySelector('.gallery-main');
  let index = 0;
  function select(next) {
    index = (next + images.length) % images.length;
    const image = images[index];
    main.src = image.src; main.alt = image.alt;
    large.src = image.src; large.alt = image.alt;
    gallery.querySelector('.gallery-caption').textContent = image.caption || '';
    dialog.querySelector('.lightbox-caption').textContent = image.caption || '';
    gallery.querySelectorAll('[data-image-index]').forEach((el, n) => el.setAttribute('aria-pressed', String(n === index)));
  }
  gallery.querySelectorAll('[data-image-index]').forEach(el => el.addEventListener('click', () => select(Number(el.dataset.imageIndex))));
  trigger.addEventListener('click', () => { select(index); dialog.showModal(); });
  dialog.querySelector('.lightbox-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => trigger.focus());
  dialog.addEventListener('click', e => { if (e.target === dialog) { const r = dialog.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close(); } });
  dialog.querySelector('.lightbox-prev').addEventListener('click', () => select(index - 1));
  dialog.querySelector('.lightbox-next').addEventListener('click', () => select(index + 1));
  function keys(event) {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); select(index + (event.key === 'ArrowRight' ? 1 : -1)); }
    if (event.key === 'Home') { event.preventDefault(); select(0); }
    if (event.key === 'End') { event.preventDefault(); select(images.length - 1); }
  }
  gallery.addEventListener('keydown', keys); dialog.addEventListener('keydown', keys);
  for (const el of [trigger, dialog]) {
    let x = 0, y = 0;
    el.addEventListener('touchstart', event => { x = event.changedTouches[0].clientX; y = event.changedTouches[0].clientY; }, { passive: true });
    el.addEventListener('touchend', event => { const dx = event.changedTouches[0].clientX - x; const dy = event.changedTouches[0].clientY - y; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) select(index + (dx < 0 ? 1 : -1)); }, { passive: true });
  }
}
