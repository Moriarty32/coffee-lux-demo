export const routes = [
  ["kofemashina", "Кофемашина"],
  ["proizvodstvo", "Производство"],
  ["servis", "Сервис"],
  ["partneram", "Партнёрам"],
  ["kontakty", "Контакты"],
];
export function header(page, prefix) {
  const service = page === "servis";
  const cta = service
    ? "#service-request"
    : page === "home"
      ? "#contact"
      : page === "kofemashina"
        ? "#purchase-form"
        : `${prefix}kofemashina/#purchase-form`;
  const context = service
    ? 'data-service-source="header"'
    : page === "home"
      ? 'data-topic="purchase" data-source="header"'
      : page === "kofemashina"
        ? 'data-cta="header"'
        : "";
  return `<aside class="demo-strip" aria-label="Демонстрационная версия"><div class="container">Демонстрационная версия <a href="#demo-info">Данные и изображения — примеры <span aria-hidden="true">↗</span></a></div></aside><header class="site-header"><div class="container header-inner"><a class="brand" href="${prefix}" aria-label="Coffee Lux — главная">COFFEE LUX<span>.</span></a><button type="button" class="menu-toggle" aria-expanded="false" aria-controls="navigation">Меню <span aria-hidden="true">☰</span></button><nav id="navigation" aria-label="Основная навигация">${routes.map(([path, label]) => `<a href="${prefix}${path}/"${page === path ? ' class="active" aria-current="page"' : ""}>${label}</a>`).join("")}<a class="button header-cta" href="${cta}" ${context}>${service ? "Обратиться в сервис" : "Получить предложение"} <span aria-hidden="true">↗</span></a></nav></div></header>`;
}
export function footer(prefix, data) {
  return `<footer class="dark site-footer"><div class="container"><div class="footer-grid"><div><a class="brand" href="${prefix}">COFFEE LUX<span>.</span></a><p>Профессиональное кофейное оборудование. Первая партия собрана в Москве.</p><span class="footer-signature">Точность в деталях. Внимание к делу.</span></div><nav aria-label="Навигация в подвале">${routes.map(([path, label]) => `<a href="${prefix}${path}/">${label}</a>`).join("")}</nav><div><p class="eyebrow">Связь с компанией · пример</p><p class="footer-phone">${data.demo.phone}</p><p>${data.demo.email}</p><p>${data.demo.hours}</p><a class="underlined" href="${prefix}kontakty/">Все способы связи ↗</a></div></div><div class="footer-bottom"><span>© 2026 Coffee Lux</span><button type="button" class="privacy-link" data-demo-message="Демонстрационный сайт не передаёт данные. Утверждённая политика будет добавлена перед рабочим запуском.">О данных и конфиденциальности</button><a href="#main">Наверх ↑</a></div><p class="demo-caption" id="demo-info">Демонстрационный сайт. Модель, цена, характеристики, гарантия, контакты, адреса и график приведены для примера. Фотографии сгенерированы и не подтверждают фактический вид оборудования или производства. Формы проверяют ввод локально и ничего не отправляют.</p></div></footer>`;
}
export const galleryDialog = `<dialog class="gallery-dialog" id="gallery-dialog" aria-labelledby="gallery-title"><div class="gallery-toolbar"><h2 id="gallery-title">Детали кофемашины</h2><button class="gallery-close" type="button" aria-label="Закрыть увеличенное изображение" autofocus>×</button></div><img alt=""><div class="gallery-controls"><button type="button" data-gallery-step="-1" aria-label="Предыдущее изображение">←</button><span class="gallery-counter" aria-live="polite"></span><button type="button" data-gallery-step="1" aria-label="Следующее изображение">→</button></div><p class="image-caption">Сгенерированные иллюстрации демонстрационной модели.</p></dialog>`;
