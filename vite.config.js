import { defineConfig } from 'vite';
import { resolve } from 'node:path';

const pages = [
  '', 'kofemashina', 'oborudovanie', 'kofemolka', 'filtr-dlya-vody',
  'partneram', 'servis', 'kontakty', 'politika-konfidencialnosti',
  'soglasie-na-obrabotku-personalnyh-dannyh', 'cookies', 'pravovaya-informatsiya',
];
export default defineConfig({
  appType: 'mpa',
  build: {
    rollupOptions: {
      input: { ...Object.fromEntries(pages.map(page => [page || 'home', resolve(import.meta.dirname, page, 'index.html')])), notFound: resolve(import.meta.dirname, '404.html') },
    },
  },
});
