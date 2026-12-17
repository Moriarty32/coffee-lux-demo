import assert from 'node:assert/strict';
import { access, readFile, readdir } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { labels, phone, site, purchase, money, serviceContact, company } from './premium-shell.mjs';

const root = resolve(process.argv[2] || 'dist');
const pages = [...Object.keys(labels).map(route => join(route, 'index.html')), '404.html'];
const publicRoot = 'https://moriarty32.github.io/coffee-lux-demo/';
const titles = new Set();
const descriptions = new Set();
const failures = [];
const filePath = url => join(root, decodeURIComponent(url.pathname), url.pathname.endsWith('/') ? 'index.html' : '');

for (const page of pages) {
  try {
    const html = await readFile(join(root, page), 'utf8');
    assert.equal((html.match(/<h1\b/g) || []).length, 1, 'один H1');
    assert.doesNotMatch(html, /Сборка — в России|Российская сборка|сборк[аи] в России|b100k|brandname\.ru/iu, 'неподтверждённые утверждения и прежние фильтры');
    assert.doesNotMatch(html, /Классика/iu, 'в названии оборудования используется только МСК');
    assert.match(html, /content="noindex, nofollow"/);
    assert.ok(html.includes('Приём звонков: 12:00–20:00 МСК'));
    const topline = html.match(/<div class="topline">([\s\S]*?)<\/div><\/div>/)?.[1] || '';
    assert.equal((topline.match(/<svg\b/g) || []).length, 2, 'единые иконки телефона и часов в шапке');
    assert.equal((html.match(/data-equipment-nav/g) || []).length, 2, 'категории оборудования в обеих версиях шапки');
    for (const context of ['desktop','mobile']) {
      const equipmentLinks = html.match(new RegExp(`id="${context}-equipment-links">([\\s\\S]*?)</details>`))?.[1] || '';
      for (const route of ['oborudovanie','kofemolka','filtr-dlya-vody']) assert.ok(equipmentLinks.includes(route + '/'), 'ссылка категории: ' + context + '/' + route);
    }
    assert.doesNotMatch(html, /дистриб|200(?:&nbsp;|\s)*000|proizvodstvo|<form\b|<input\b|feedback-modal|[Пп]одключение оборудования/iu);
    assert.ok(html.includes('aria-label="Правовые документы"'));
    const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
    const expected = new URL(page === '404.html' ? page : dirname(page) === '.' ? './' : dirname(page) + '/', publicRoot).href;
    assert.equal(canonical, expected);
    assert.ok(html.includes('property="og:url" content="' + expected + '"'));
    const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1]);
    assert.ok(graph['@graph'].some(item => item['@type'] === 'Organization'));
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(([,id]) => id);
    assert.equal(new Set(ids).size, ids.length, 'повтор ID');
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
    const description = html.match(/name="description" content="([^"]+)"/)?.[1];
    assert.ok(title && !titles.has(title), 'уникальный title');
    assert.ok(description && !descriptions.has(description), 'уникальный description');
    titles.add(title);
    descriptions.add(description);

    for (const [tag] of html.matchAll(/<(?:script|link)\b[^>]*>/g)) {
      if (tag.includes('<script') || tag.includes('rel="stylesheet"')) assert.doesNotMatch(tag, /(?:src|href)="https?:/i, 'runtime assets must be built locally');
    }
    if (page === '404.html') assert.ok(html.includes('<base href="' + new URL(publicRoot).pathname + '">'), 'nested 404 needs the project base path');
    const resources = html.matchAll(/<(?:a|img|script|link|source)\b[^>]*>/g);
    const attributes = [...resources].flatMap(([tag]) => [...tag.matchAll(/\s(href|src|srcset)="([^"]+)"/g)]);
    for (const [, attribute, value] of attributes) {
      const urls = attribute === 'srcset' ? value.split(',').map(item => item.trim().split(/\s/)[0]) : [value];
      for (const href of urls) {
        if (href.startsWith('tel:')) { assert.ok([phone.uri, serviceContact.phone.uri].includes(href), "подтверждённый телефон"); continue; }
        if (/^(https?:|data:)/.test(href)) continue;
        const url = new URL(href, 'https://check.local/' + page);
        const file = filePath(url);
        await access(file).catch(() => { throw new Error('недоступен ресурс ' + href); });
        if (url.hash) assert.ok((await readFile(file, 'utf8')).includes('id="' + decodeURIComponent(url.hash.slice(1)) + '"'), 'недоступен якорь ' + href);
      }
    }
    for (const [image] of html.matchAll(/<img\b[^>]+>/g)) {
      assert.match(image, /\balt="[^"]*"/);
    }
    if (page === 'index.html') assert.equal((html.match(/class="slide /g) || []).length, 3);
    if (page === 'kofemashina/index.html') {
      const product = graph['@graph'].find(item => item['@type'] === 'Product');
      assert.equal(product.offers.price, site.retailPriceRub, 'цена машины в разметке');
      assert.ok(product.name.includes(site.modelName), 'модель в разметке');
      for (const value of [money(site.retailPriceRub), 'НДС включён', '3800 Вт', '3500 Вт', 'Масса без воды', '46 кг', 'PUROCAFF #2']) assert.ok(html.includes(value), value);
      assert.doesNotMatch(html, /120 мм|400[–-]500|Прямые продажи.{0,50}Москв|комплектующих китайского/);
    }
    if (page === 'oborudovanie/index.html') {
      assert.equal(purchase.bundleItems.reduce((sum, item) => sum + item.priceRub, 0), purchase.bundlePriceRub);
      for (const value of [money(purchase.bundlePriceRub), 'в расчёте комплекта', 'вариант фильтра', 'до оплаты']) assert.ok(html.includes(value), value);
    }
    if (['servis/index.html', 'kontakty/index.html'].includes(page)) {
      assert.ok(html.includes(serviceContact.phone.uri), 'отдельный телефон сервиса');
      assert.ok(html.includes('10:00–18:00'), 'график сервиса');
    }
    if (page === 'servis/index.html') {
      const serviceHero = html.split('<section class="feature-hero')[1].split('</section>')[0];
      assert.ok(serviceHero.includes('href="' + serviceContact.phone.uri + '"'), 'главный CTA ведёт в сервис');
      const contactBlock = html.split('id="contacts"')[1].split('</section>')[0];
      assert.ok(contactBlock.includes('href="' + serviceContact.phone.uri + '"'), 'нижний контакт ведёт в сервис');
      assert.ok(html.includes('1 год с даты покупки'), 'начало гарантийного срока');
    }
    if (page === 'filtr-dlya-vody/index.html') {
      for (const value of ['OEM 150', 'OEM 300', '10 000 ₽', '16 000 ₽', '8 000 ₽', '14 000 ₽']) assert.ok(html.includes(value), value);
    }
    if (page === 'kofemolka/index.html') assert.ok(html.includes('50 000 ₽'), 'цена кофемолки');
    if (page === 'kontakty/index.html') {
      assert.ok(html.includes('1905 года') && html.includes('Самаринская'), 'раздельные адреса компании и склада');
    }
  } catch (error) {
    failures.push(page + ': ' + error.message);
  }
}
assert.ok(!(await readdir(root)).includes('proizvodstvo'), 'страница сборки попала в сборку');
if (failures.length) {
  console.error(failures.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`${pages.length} pages verified: links, assets, anchors, titles, canonical, Open Graph, Schema.org and demo constraints.`);
}

// Cross-page commercial contracts: preserve the client-confirmed routes and roles.
const homeHtml = await readFile(join(root, 'index.html'), 'utf8');
const partnerHtml = await readFile(join(root, 'partneram/index.html'), 'utf8');
const machineHtml = await readFile(join(root, 'kofemashina/index.html'), 'utf8');
const serviceHtml = await readFile(join(root, 'servis/index.html'), 'utf8');
assert.ok(homeHtml.indexOf('id="partnership"') < homeHtml.indexOf('id="machine"'), 'условия партнёрства до товарной презентации');
assert.ok(homeHtml.split('id="slide-2"')[0].includes('Обсудить партнёрство'), 'первый слайд — партнёрский');
assert.ok(machineHtml.indexOf('id="purchase"') < machineHtml.indexOf('id="gallery"'), 'покупка доступна до галереи');
assert.ok(serviceHtml.indexOf('id="documents"') < serviceHtml.indexOf('id="care"'), 'инструкция до ухода');
for (const fact of ['Начните с одной машины', 'опыт обслуживания', 'Без жёсткого плана', 'Рекомендованная розница', 'Партнёр может устанавливать свою цену', 'Гарантийное обслуживание', 'Консультации по ремонту']) assert.ok(partnerHtml.includes(fact), fact);
for (const route of ['politika-konfidencialnosti','soglasie-na-obrabotku-personalnyh-dannyh','cookies','pravovaya-informatsiya']) {
 const html = await readFile(join(root,route,'index.html'),'utf8');
 assert.ok(!html.includes('class="hero-backdrop"'), 'документные страницы без большого фотоблока');
}
const grinderGraph = JSON.parse((await readFile(join(root,'kofemolka/index.html'),'utf8')).match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1]);
assert.equal(grinderGraph['@graph'].find(item=>item['@type']==='Product').offers.price, 50000);
assert.ok((await readFile(join(root,'404.html'),'utf8')).includes('Страница не найдена'));
assert.ok(!(await readdir(join(root,'documents'))).includes('b100k-coffee-master.pdf'), 'неподтверждённый паспорт фильтра не публикуется');
console.log('Partner-first journeys, service routing, accessory offers and document release gates verified.');

// Acceptance invariants for the published content and recovery path.
const faqCounts = {'index.html':4,'partneram/index.html':9,'kofemashina/index.html':13,'oborudovanie/index.html':5,'servis/index.html':6,'kofemolka/index.html':4,'filtr-dlya-vody/index.html':5};
for (const [file,count] of Object.entries(faqCounts)) {
  const html = await readFile(join(root,file),'utf8');
  assert.equal((html.match(/<details name="faq">/g)||[]).length,count,'FAQ count: '+file);
}
const specifications = machineHtml.match(/<section[^>]*id="specifications">([\s\S]*?)<\/section>/)[1];
assert.equal((specifications.match(/<tr>/g)||[]).length,19,'all 19 machine specifications');
assert.equal((specifications.match(/<h3>/g)||[]).length,4,'four machine specification groups');
assert.equal((machineHtml.match(/ data-view /g)||[]).length,8,'all eight machine views');
assert.equal(purchase.included.length,10,'ten included items');
assert.equal(purchase.documents.length,5,'five handover documents');
assert.notEqual(site.specifications.totalPowerWatts,site.specifications.heatingElementWatts,'total power and heating element have distinct fields');
const companyCard = await readFile(join(root,'documents/kofe-lux-company-card.txt'),'utf8');
for (const key of ['legalName','inn','kpp','ogrn','okpo','director','settlementAccount','correspondentAccount','bik']) assert.ok(companyCard.includes(company[key]),'company card '+key);
assert.equal(company.bik,'044525411','leading zero of BIK retained');
assert.ok((await readFile(join(root,'documents/msk-specifications.pdf'))).subarray(0,5).toString()==='%PDF-','specification download is an actual PDF');
console.log('404 runtime assets, 46 FAQ answers, gallery, specification groups, company card and document signatures verified.');
