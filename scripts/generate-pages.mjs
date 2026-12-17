import { mkdir, writeFile } from 'node:fs/promises';
import { documentPage } from './premium-shell.mjs';
import { home, machine, equipment, grinder, filter } from './premium-product.mjs';
import { partners, service, contactPage } from './premium-business.mjs';
import { legalPages } from './legal-pages.mjs';
import { notFoundPage } from './not-found.mjs';

const pages = {
  '': home, kofemashina: machine, oborudovanie: equipment, kofemolka: grinder, 'filtr-dlya-vody': filter,
  partneram: partners, servis: service, kontakty: contactPage, ...legalPages,
};
for (const [route, page] of Object.entries(pages)) {
  const directory = new URL('../' + (route && route + '/'), import.meta.url);
  await mkdir(directory, { recursive: true });
  await writeFile(new URL('index.html', directory), documentPage(route, page));
}

await writeFile(new URL('../404.html', import.meta.url), documentPage('', notFoundPage));
