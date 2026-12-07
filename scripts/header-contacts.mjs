import { data, channels, approved, textValue } from '../contact-config.mjs';
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon = kind => {
  const paths = {
    phone: '<path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a14 14 0 0 1-7-7l2-2-2-5Z"/>',
    telegram: '<path d="m21 3-4 18-6-5-3 3v-6L3 11 21 3Z"/><path d="m8 13 9-6-6 9"/>',
    whatsapp: '<path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 21l1.5-5A8.5 8.5 0 1 1 20.5 11.5Z"/><path d="m8 7-1 2c1 4 3 6 7 7l2-1-2-3-2 1-2-2 1-2-3-2Z"/>',
    chat: '<path d="M21 11a8 8 0 0 1-8 8H8l-5 3V11a9 9 0 0 1 18 0Z"/><path d="M7 10h10M7 14h6"/>'
  };
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[kind] || paths.chat}</svg>`;
};
export function headerContacts(requestTarget = "#request") {
  const available = channels(), phone = available.find(c => c.kind === 'phone');
  const messengers = available.filter(c => !['phone','email'].includes(c.kind) && c.purpose === 'conversation');
  const schedule = approved(data.common.schedule) && textValue(data.common.schedule.label) ? `${data.common.schedule.label}${textValue(data.common.schedule.timeZone) ? ' · ' + data.common.schedule.timeZone : ''}` : phone ? 'График связи уточняется' : 'Пн–Пт, 09:00–18:00 МСК';
  const sample = !phone;
  const chats = messengers.length ? messengers.map(c => `<a class="hc-messenger" href="${esc(c.href)}" target="_blank" rel="noopener noreferrer" data-contact-channel="${esc(c.id)}" data-contact-type="${esc(c.kind)}" aria-label="Написать в ${esc(c.label)} (новая вкладка)">${icon(c.kind)}<span>${esc(c.label)}</span></a>`).join('') : ['telegram','whatsapp'].map(kind => `<a class="hc-messenger" href="${esc(requestTarget)}" data-header-chat="${kind}" aria-label="${kind === 'telegram' ? 'Telegram' : 'WhatsApp'} — демонстрация" title="Мессенджер пока не подключён: демонстрация формы">${icon(kind)}<span>${kind === 'telegram' ? 'Telegram' : 'WhatsApp'} · демо</span></a>`).join('');
  return `<div class="header-contacts"><div class="container hc-inner"><span class="hc-caption">${sample ? 'Контакты · пример' : 'Связаться с МСК'}</span>${phone ? `<a class="hc-phone" href="${esc(phone.href)}" data-contact-channel="${esc(phone.id)}" data-contact-type="phone">${icon('phone')}${esc(phone.label)}</a>` : `<span class="hc-phone" aria-label="Пример номера телефона">${icon('phone')}${esc(data.prototypeExamples.phone)}</span>`}<span class="hc-hours${!phone && !approved(data.common.schedule) ? " hc-example" : ""}">${esc(schedule)}</span><div class="hc-messengers" role="group" aria-label="${messengers.length ? 'Написать в мессенджер' : 'Мессенджеры — демонстрация'}">${chats}</div></div></div>`;
}
