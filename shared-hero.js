const hero = document.querySelector('.shared-hero');
const header = document.querySelector('.site-header');
if (hero && header) {
  const sync = () => hero.style.setProperty('--hero-chrome-height', `${Math.ceil(header.getBoundingClientRect().height)}px`);
  sync();
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(sync).observe(header);
  window.addEventListener('resize', sync, {passive:true});
}
