import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { existsSync, readFileSync } from 'node:fs';

const publicBase = new URL(JSON.parse(readFileSync(new URL('./data/site.json', import.meta.url))).publicDemoUrl).pathname;
// The production 404 uses a base URL so resources survive arbitrarily nested paths.
// Mirror that mount locally while preserving the existing root preview.
const mountPublicBase = server => { server.middlewares.use((request, _response, next) => {
  if (request.url?.startsWith(publicBase)) request.url = request.url.slice(publicBase.length - 1);
  next();
}); };

const pages = [
  '', 'kofemashina', 'oborudovanie', 'kofemolka', 'filtr-dlya-vody',
  'partneram', 'servis', 'kontakty', 'politika-konfidencialnosti',
  'soglasie-na-obrabotku-personalnyh-dannyh', 'cookies', 'pravovaya-informatsiya',
];
export default defineConfig({
  appType: 'mpa',
  plugins: [{
    name: 'msk-public-base-preview',
    configureServer: mountPublicBase,
    configurePreviewServer(server) {
      mountPublicBase(server);
      return () => server.middlewares.use((request, response, next) => {
        if (!['GET', 'HEAD'].includes(request.method) || !request.headers.accept?.includes('text/html')) return next();
        const pathname = new URL(request.url, 'http://localhost').pathname;
        if (existsSync(resolve(server.config.root, server.config.build.outDir, '.' + pathname))) return next();
        response.statusCode = 404;
        response.setHeader('Content-Type', 'text/html; charset=utf-8');
        response.end(request.method === 'HEAD' ? '' : readFileSync(resolve(server.config.root, server.config.build.outDir, '404.html')));
      });
    },
  }],
  build: {
    rollupOptions: {
      input: { ...Object.fromEntries(pages.map(page => [page || 'home', resolve(import.meta.dirname, page, 'index.html')])), notFound: resolve(import.meta.dirname, '404.html') },
    },
  },
});
