import { defineConfig } from 'vite';
import { resolve } from 'node:path';
export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, 'index.html'),
        machine: resolve(import.meta.dirname, 'kofemashina/index.html'),
        service: resolve(import.meta.dirname, 'servis/index.html'),
        contacts: resolve(import.meta.dirname, 'kontakty/index.html'),
        production: resolve(import.meta.dirname, 'proizvodstvo/index.html'),
        partners: resolve(import.meta.dirname, 'partneram/index.html'),
        privacy: resolve(import.meta.dirname, 'politika-konfidencialnosti/index.html'),
        consent: resolve(import.meta.dirname, 'soglasie-na-obrabotku-personalnyh-dannyh/index.html'),
        cookies: resolve(import.meta.dirname, 'cookies/index.html'),
        legal: resolve(import.meta.dirname, 'pravovaya-informatsiya/index.html'),
      },
    },
  },
});
