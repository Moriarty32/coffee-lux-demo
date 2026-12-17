import { button, picture, svg } from './premium-shell.mjs';

export const notFoundPage = {
  notFound: true,
  title: 'Страница не найдена — МСК',
  description: 'Такой страницы нет. Вернитесь на главную или перейдите к оборудованию МСК, партнёрству и сервису.',
  art: 'machine-light',
  content: `<section class="not-found soft" aria-labelledby="not-found-title">
    <div class="frame not-found-layout">
      <div class="not-found-copy">
        <h1 id="not-found-title"><span class="not-found-code">404</span> Страница не найдена</h1>
        <p class="lead">Возможно, адрес изменился или в ссылке опечатка. Вернитесь на главную — там всё на своих местах.</p>
        <div class="actions">${button('На главную', './')}<a class="text-link" href="./kontakty/">Связаться с нами${svg('arrow',17)}</a></div>
      </div>
      <div class="not-found-visual">${picture('./','machine-light','Профессиональная кофемашина МСК',{eager:true,sizes:'(max-width: 800px) 100vw, 52vw'})}</div>
    </div>
  </section>
  <nav class="not-found-directions frame" aria-labelledby="not-found-directions-title">
    <h2 id="not-found-directions-title">Вам может быть полезно</h2>
    <div class="not-found-links">
      <a href="./partneram/"><span>Партнёрам<small>Сотрудничество в вашем регионе</small></span>${svg('arrow',20)}</a>
      <a href="./oborudovanie/"><span>Оборудование<small>Кофемашина и комплект для кофейни</small></span>${svg('arrow',20)}</a>
      <a href="./servis/"><span>Сервис<small>Гарантия, обслуживание и ремонт</small></span>${svg('arrow',20)}</a>
    </div>
  </nav>`,
};
