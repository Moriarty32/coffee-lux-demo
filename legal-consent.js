import { legal, legalReady } from './legal-config.mjs';
// Consent is an explicit action for this request, never a remembered preference.
export function resetLegalConsent(form) {
  const checkbox = form.elements.personalDataConsent;
  if (!checkbox) return;
  checkbox.checked = false;
  checkbox.removeAttribute('aria-invalid');
  const error = form.querySelector('[data-legal-error]');
  if (error) error.textContent = '';
  if (form.elements.consentClientTime) form.elements.consentClientTime.value = '';
}
// Remove legacy campaign storage; the current site uses only functional session state.
try { sessionStorage.removeItem('coffeelux:attribution'); sessionStorage.removeItem('coffeelux:entryPage'); } catch {}
function reject(event, form, message, focus) {
  event.preventDefault();
  event.stopImmediatePropagation();
  const status = form.querySelector('.fb-status,.form-status');
  if (status) { status.dataset.state = 'invalid'; status.textContent = message; }
  if (focus) { focus.focus(); focus.scrollIntoView({block:'nearest'}); }
}
document.addEventListener('submit', event => {
  const form = event.target;
  if (!(form instanceof HTMLFormElement) || !form.hasAttribute('data-legal-form')) return;
  if (form.id === 'feedback-form' && form.closest('dialog').dataset.step === '1') return;
  const checkbox = form.elements.personalDataConsent;
  if (!checkbox?.checked) {
    if (checkbox) checkbox.setAttribute('aria-invalid','true');
    const error = form.querySelector('[data-legal-error]');
    if (error) error.textContent = 'Для продолжения отметьте согласие на обработку персональных данных.';
    reject(event, form, 'Нужно ваше согласие на обработку персональных данных.', checkbox);
    return;
  }
  if (!legalReady && form.dataset.endpoint) {
    reject(event, form, 'Отправка недоступна: сведения об операторе и документы ещё не утверждены.', form.querySelector('.fb-status,.form-status'));
    return;
  }
  // The receiving server must verify consent and record its own receipt time/document snapshot.
  form.elements.consentDocument.value = new URL(form.elements.consentDocument.value, location.href).href;
  form.elements.consentVersion.value = legal.version;
  form.elements.consentClientTime.value = new Date().toISOString();
}, true);
document.addEventListener('change', event => {
  const form = event.target.form;
  if (!form?.hasAttribute('data-legal-form')) return;
  if (event.target.name === 'personalDataConsent') {
    event.target.removeAttribute('aria-invalid');
    form.querySelector('[data-legal-error]').textContent = '';
    const status = form.querySelector('.fb-status,.form-status');
    if (status) { status.textContent = ''; delete status.dataset.state; }
    if (form.elements.consentClientTime) form.elements.consentClientTime.value = '';
  } else if (['topic','scenario','selectedPath','requestType'].includes(event.target.name)) resetLegalConsent(form);
});

// This module is a dependency of every page's UI module, before topic-specific setup.
document.querySelectorAll('form[data-legal-form] [data-legal-enable]').forEach(control => {
  control.disabled = false;
  control.removeAttribute('data-legal-enable');
});
