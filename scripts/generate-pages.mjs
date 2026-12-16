import { mkdir, writeFile } from 'node:fs/promises';
import { documentPage } from './premium-shell.mjs';
import { home, machine, equipment, grinder, filter } from './premium-product.mjs';
import { partners, service, contactPage } from './premium-business.mjs';
import { legalPages } from './legal-pages.mjs';

const pages = {
  '': home, kofemashina: machine, oborudovanie: equipment, kofemolka: grinder, 'filtr-dlya-vody': filter,
  partneram: partners, servis: service, kontakty: contactPage, ...legalPages,
};
for (const [route, page] of Object.entries(pages)) {
  const directory = new URL('../' + (route && route + '/'), import.meta.url);
  await mkdir(directory, { recursive: true });
  await writeFile(new URL('index.html', directory), documentPage(route, page));
}

await writeFile(new URL('../404.html', import.meta.url), documentPage('', {
 notFound: true, title: 'Страница не найдена — МСК', description: 'Перейдите к оборудованию МСК, условиям партнёрства или контактам.',
 content: `<section class="feature-hero text-hero soft"><div class="frame"><p class="eyebrow">404 / Страница не найдена</p><h1>Найдём нужное направление</h1><p class="lead">Возможно, адрес изменился. Выберите раздел сайта МСК.</p><div class="actions"><a class="button" href="https://moriarty32.github.io/coffee-lux-demo/partneram/">Партнёрам</a><a class="button button--outline" href="https://moriarty32.github.io/coffee-lux-demo/oborudovanie/">Оборудование</a><a class="text-link" href="https://moriarty32.github.io/coffee-lux-demo/kontakty/">Контакты</a></div></div></section>`
}));
