export function track(event, properties = {}) {
  window.dispatchEvent(new CustomEvent('coffeelux:analytics', { detail: { event, ...properties } }));
}
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
function closeMenu() {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
  menu.innerHTML = 'Меню <span aria-hidden="true">☰</span>';
}
menu?.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.innerHTML = open ? 'Закрыть <span aria-hidden="true">×</span>' : 'Меню <span aria-hidden="true">☰</span>';
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav?.classList.contains('open')) { closeMenu(); menu.focus(); }
});
nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
matchMedia('(min-width: 851px)').addEventListener('change', e => { if (e.matches) closeMenu(); });

document.querySelectorAll('[data-contact-channel]').forEach(a=>a.addEventListener('click',()=>track('contact_channel_click',{channel:a.dataset.contactChannel,type:a.dataset.contactType})));
