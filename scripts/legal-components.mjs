import { companyFooter } from './company-data.mjs';
import { legal, legalRoutes, legalReady } from '../legal-config.mjs';
export const escapeLegal = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function legalLinks(p) {
  return companyFooter(p) + `<div class="container legal-footer"><nav aria-label="Правовые документы"><a href="${p}${legalRoutes.privacy}">Политика обработки данных</a><a href="${p}${legalRoutes.consent}">Согласие на обработку данных</a><a href="${p}${legalRoutes.storage}">Cookies и хранение данных</a><a href="${p}${legalRoutes.terms}">Правовая информация</a></nav>${!legalReady ? '<p>Проекты документов · условия обработки требуют утверждения</p>' : ''}</div>`;
}
export function consentControl(p, id, modal = false) {
  return `<div class="legal-consent" data-legal-consent${modal ? ' hidden' : ''}><div class="legal-consent-choice"><input id="${id}" name="personalDataConsent" type="checkbox" value="yes" required aria-describedby="${id}-error"><label for="${id}">Даю <a href="${p}${legalRoutes.consent}" target="_blank" rel="noopener" aria-label="Согласие на обработку персональных данных (новая вкладка)">согласие на обработку персональных данных</a>.</label></div><p class="legal-policy-note">${legal.operator.name ? `Оператор — ${escapeLegal(legal.operator.name)}. ` : ''}Порядок обработки описан в <a href="${p}${legalRoutes.privacy}" target="_blank" rel="noopener" aria-label="Политика обработки персональных данных (новая вкладка)">Политике</a>.${!legalReady ? ' Проект согласия; форма демонстрационная.' : ''}</p><span id="${id}-error" class="legal-consent-error error" data-legal-error data-error="personalDataConsent"></span><input type="hidden" name="consentVersion" value="${escapeLegal(legal.version)}"><input type="hidden" name="consentDocument" value="${p}${legalRoutes.consent}"><input type="hidden" name="consentClientTime" value=""></div>`;
}
export function decorateLegalForms(html, p) {
  let count = 0;
  return html.replace(/<form\b[\s\S]*?<\/form>/g, markup => {
    const modal = markup.includes('id="feedback-form"');
    const control = consentControl(p, `legal-consent-${++count}`, modal);
    markup = markup.replace('<form', `<form data-legal-form="${legalReady ? 'approved' : 'draft'}"`);
    markup = modal
      ? markup.replace('<div class="fb-actions">', control + '<div class="fb-actions">')
      : /<div class="(?:ar|sv|ct)-form-bottom">/.test(markup)
        ? markup.replace(/<div class="(?:ar|sv|ct)-form-bottom">/, match => control + match)
        : markup.replace(/<button\b[^>]*type="submit"[^>]*>/, match => control + match);
    // Native submission cannot run before the consent guard has loaded.
    markup = markup.replace(/<(?:input|select|textarea|button)\b[^>]*>/g, tag => /\sdisabled(?:[\s=>])/.test(tag) ? tag : tag.replace(/>$/, ' disabled data-legal-enable>'));
    return markup.replace('</form>', '<noscript><p class="legal-noscript">Для заполнения формы нужен JavaScript. Правовые документы доступны по ссылкам выше.</p></noscript></form>');
  });
}
