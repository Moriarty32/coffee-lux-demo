const mobileNav = document.querySelector('.mobile-nav');
const siteHeader = document.querySelector('.site-header');
if (siteHeader && 'ResizeObserver' in window) {
  new ResizeObserver(() => {
    siteHeader.style.setProperty('--header-block-size', `${siteHeader.getBoundingClientRect().height}px`);
  }).observe(siteHeader);
}
if (mobileNav) {
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && mobileNav.open) {
      mobileNav.open = false;
      mobileNav.querySelector('summary').focus();
    }
  });
  document.addEventListener('pointerdown', event => {
    if (mobileNav.open && !mobileNav.contains(event.target)) mobileNav.open = false;
  });
}

const equipmentMenus = [...document.querySelectorAll('[data-equipment-nav]')];
const hoverNavigation = matchMedia('(hover: hover) and (pointer: fine)');
for (const menu of equipmentMenus) {
  const trigger = menu.querySelector(':scope > summary');
  let pointerTimer;
  const close = () => { clearTimeout(pointerTimer); menu.open = false; };
  menu.addEventListener('pointerenter', event => {
    if (!hoverNavigation.matches || event.pointerType === 'touch' || menu.closest('.mobile-nav')) return;
    clearTimeout(pointerTimer);
    pointerTimer = setTimeout(() => { menu.open = true; }, 120);
  });
  menu.addEventListener('pointerleave', () => {
    clearTimeout(pointerTimer);
    if (hoverNavigation.matches && !menu.matches(':focus-within') && !menu.closest('.mobile-nav')) pointerTimer = setTimeout(close, 160);
  });
  menu.addEventListener('toggle', () => {
    if (menu.open) for (const other of equipmentMenus) if (other !== menu) other.open = false;
  });
  menu.addEventListener('focusout', () => {
    requestAnimationFrame(() => { if (!menu.contains(document.activeElement)) close(); });
  });
  menu.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      event.preventDefault();
      event.stopPropagation();
      close();
      trigger.focus();
    } else if (event.target === trigger && ['ArrowDown', 'ArrowUp'].includes(event.key)) {
      event.preventDefault();
      clearTimeout(pointerTimer);
      menu.open = true;
      const links = [...menu.querySelectorAll('a')];
      links[event.key === 'ArrowUp' ? links.length - 1 : 0].focus();
    }
  });
  document.addEventListener('pointerdown', event => { if (!menu.contains(event.target)) close(); });
}
mobileNav?.addEventListener('toggle', () => {
  if (!mobileNav.open) for (const menu of equipmentMenus) if (mobileNav.contains(menu)) menu.open = false;
});
matchMedia('(max-width: 875px)').addEventListener('change', () => {
  for (const menu of equipmentMenus) menu.open = false;
  if (mobileNav) mobileNav.open = false;
});

const carousel = document.querySelector('[data-carousel]');
if (carousel) {
  const stage = carousel.querySelector('.carousel-stage');
  const controls = carousel.querySelector('.carousel-controls');
  const slides = [...carousel.querySelectorAll('.slide')];
  const buttons = [...carousel.querySelectorAll('[data-slide]')];
  const pause = controls.querySelector('.slide-pause');
  const status = carousel.querySelector('[data-carousel-status]');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const hoverDevice = matchMedia('(hover: hover)');
  let active = 0;
  let userPaused = reduce.matches;
  let hovering = false;
  let inView = false;
  let start;
  let timer;
  let pointerPlaybackIntent;
  const playbackLabel = pause.querySelector('[data-playback-label]');
  const isPaused = () => userPaused || hovering;
  const canRotate = () => !isPaused() && !document.hidden && inView && !start && !mobileNav?.open && !equipmentMenus.some(menu => menu.open);

  function syncPlayback() {
    const stopped = isPaused();
    pause.setAttribute('aria-pressed', String(stopped));
    pause.setAttribute('aria-label', stopped ? 'Продолжить смену слайдов' : 'Пауза — приостановить смену слайдов');
    pause.title = pause.getAttribute('aria-label');
    const label = stopped ? 'Продолжить' : 'Пауза';
    if (playbackLabel && playbackLabel.textContent !== label) playbackLabel.textContent = label;
    carousel.dataset.playback = stopped ? 'paused' : 'playing';
  }
  function schedule() {
    clearTimeout(timer);
    syncPlayback();
    if (canRotate()) timer = setTimeout(() => { if (canRotate()) select(active + 1); }, 5000);
  }
  function stopReading() {
    userPaused = true;
    schedule();
  }
  function select(index, manual = false) {
    if (manual) userPaused = true;
    const next = (index + slides.length) % slides.length;
    const shouldMoveFocus = slides[active].contains(document.activeElement) && next !== active;
    slides.forEach((slide, i) => {
      // The attribute also drives CSS in browsers without native inert support.
      slide.toggleAttribute('inert', i !== next);
      if (i === next) slide.removeAttribute('aria-hidden');
      else slide.setAttribute('aria-hidden', 'true');
      buttons[i].setAttribute('aria-pressed', String(i === next));
    });
    active = next;
    carousel.dataset.activeSlide = String(active + 1);
    carousel.classList.toggle('light', slides[active].dataset.tone === 'light');
    carousel.classList.toggle('dark', slides[active].dataset.tone !== 'light');
    if (manual) status.textContent = buttons[active].getAttribute('aria-label');
    slides[active].querySelector('img').loading = 'eager';
    if (shouldMoveFocus) buttons[active].focus({ preventScroll: true });
    schedule();
  }
  for (const [index, button] of buttons.entries()) {
    button.addEventListener('click', () => select(index, true));
    button.addEventListener('keydown', event => {
      const indexByKey = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: slides.length - 1 };
      if (!Object.hasOwn(indexByKey, event.key)) return;
      event.preventDefault();
      select(indexByKey[event.key], true);
      buttons[active].focus({ preventScroll: true });
    });
  }
  controls.querySelector('[data-carousel-prev]').addEventListener('click', () => select(active - 1, true));
  controls.querySelector('[data-carousel-next]').addEventListener('click', () => select(active + 1, true));
  pause.addEventListener('pointerdown', () => { pointerPlaybackIntent = isPaused(); });
  pause.addEventListener('pointercancel', () => { pointerPlaybackIntent = undefined; });
  pause.addEventListener('keydown', () => { pointerPlaybackIntent = undefined; });
  pause.addEventListener('click', () => {
    const resume = pointerPlaybackIntent ?? isPaused();
    pointerPlaybackIntent = undefined;
    if (resume) { userPaused = false; hovering = false; }
    else userPaused = true;
    schedule();
  });
  stage.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'touch' || event.target.closest('a,button')) return;
    start = { x: event.clientX, y: event.clientY };
    stage.setPointerCapture(event.pointerId);
    stopReading();
  });
  stage.addEventListener('pointerup', event => {
    if (!start) return;
    const x = event.clientX - start.x;
    const y = event.clientY - start.y;
    start = undefined;
    if (Math.abs(x) > 46 && Math.abs(x) > 1.4 * Math.abs(y)) select(active + (x < 0 ? 1 : -1), true);
    else schedule();
  });
  stage.addEventListener('pointercancel', () => { start = undefined; schedule(); });
  // A deliberate mouse movement pauses reading temporarily; a stationary pointer
  // present at page load must not prevent the carousel from starting at all.
  carousel.addEventListener('pointermove', event => {
    if (hoverDevice.matches && event.pointerType !== 'touch' && !event.target.closest('.slide-pause') && !hovering) {
      hovering = true;
      schedule();
    }
  });
  carousel.addEventListener('pointerleave', () => { hovering = false; schedule(); });
  carousel.addEventListener('pointerdown', event => {
    if (event.pointerType === 'touch' && !event.target.closest('.slide-pause')) stopReading();
  });
  carousel.addEventListener('focusin', stopReading);
  document.addEventListener('visibilitychange', schedule);
  reduce.addEventListener('change', () => { if (reduce.matches) stopReading(); });
  mobileNav?.addEventListener('toggle', schedule);
  for (const menu of equipmentMenus) menu.addEventListener('toggle', schedule);
  new IntersectionObserver(([entry]) => {
    // Tall mobile heroes may never reach 50% visibility in landscape orientation.
    inView = entry.isIntersecting && entry.intersectionRect.height >= Math.min(120, innerHeight * .25);
    schedule();
  }, { threshold: [0, .1, .2, .3, .5, 1] }).observe(carousel);
  carousel.dataset.activeSlide = '1';
  controls.hidden = false;
  schedule();
}

function enhanceGallery(gallery) {
  const views = [...gallery.querySelectorAll('[data-view]')];
  const zoom = gallery.querySelector('[data-zoom]');
  const preview = zoom.querySelector('img');
  const caption = gallery.querySelector('[data-view-caption]');
  const count = gallery.querySelector('.gallery-count');
  const status = gallery.querySelector('.gallery-status');
  const dialog = gallery.querySelector('dialog');
  const large = document.createElement('img');
  const largeFigure = dialog.querySelector('figure');
  const close = dialog.querySelector('[data-close]');
  const modalStatus = status.cloneNode(true);
  dialog.append(modalStatus);
  let active = 0;
  let requested = 0;
  let revision = 0;

  function announce(message) {
    for (const node of [status, modalStatus]) {
      node.textContent = message;
      node.hidden = !message;
    }
  }
  async function show(index) {
    requested = (index + views.length) % views.length;
    const next = requested;
    const ticket = ++revision;
    const view = views[next];
    const image = new Image();
    gallery.setAttribute('aria-busy', 'true');
    announce('');
    const loading = setTimeout(() => {
      if (ticket === revision) announce('Загружаем изображение…');
    }, 200);
    try {
      image.src = view.href;
      await image.decode();
      if (ticket !== revision) return false;
      const label = view.dataset.alt;
      preview.srcset = view.href.replace(/\.webp$/, '-720.webp') + ' 720w, ' + view.href + ' ' + view.dataset.width + 'w';
      preview.src = view.href;
      preview.width = Number(view.dataset.width);
      preview.height = Number(view.dataset.height);
      preview.alt = label;
      zoom.href = view.href;
      caption.textContent = label;
      count.textContent = (next + 1) + ' / ' + views.length + ' · Визуализация';
      large.src = view.href;
      large.width = preview.width;
      large.height = preview.height;
      large.alt = label;
      if (!large.isConnected) largeFigure.prepend(large);
      largeFigure.querySelector('figcaption').textContent = label + ' · ' + (next + 1) + ' / ' + views.length;
      views.forEach((item, i) => item.setAttribute('aria-current', String(i === next)));
      active = next;
      announce('');
      return true;
    } catch {
      if (ticket === revision) {
        requested = active;
        announce('Не удалось загрузить изображение. Выберите ракурс ещё раз.');
      }
      return false;
    } finally {
      clearTimeout(loading);
      if (ticket === revision) gallery.removeAttribute('aria-busy');
    }
  }

  views.forEach((view, index) => view.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    show(index);
  }));
  gallery.querySelectorAll('[data-gallery-step]').forEach(button => {
    button.addEventListener('click', () => show(requested + Number(button.dataset.galleryStep)));
    button.hidden = false;
  });
  zoom.addEventListener('click', async event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !dialog.showModal) return;
    event.preventDefault();
    if (await show(requested)) {
      dialog.showModal();
      close.focus();
    }
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    show(requested + (event.key === 'ArrowRight' ? 1 : -1));
  });
  close.addEventListener('click', () => dialog.close());
  dialog.querySelector('[data-previous]').addEventListener('click', () => show(requested - 1));
  dialog.querySelector('[data-next]').addEventListener('click', () => show(requested + 1));
  dialog.addEventListener('close', () => zoom.focus({ preventScroll: true }));
}

document.querySelectorAll('[data-gallery]').forEach(enhanceGallery);
const copy = document.querySelector('[data-copy]');
if (copy && navigator.clipboard) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    const text = document.getElementById(copy.dataset.copy).textContent.trim();
    const status = document.querySelector('.copy-status');
    try {
      await navigator.clipboard.writeText(text);
      status.textContent = 'Реквизиты скопированы.';
    } catch {
      status.textContent = 'Не удалось скопировать. Скачайте карточку предприятия.';
    }
  });
}
