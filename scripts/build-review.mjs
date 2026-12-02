import { readFile, writeFile, mkdir } from "node:fs/promises";
import { resolve } from "node:path";
const report = JSON.parse(
  await readFile(
    new URL("../data/reference-audit.json", import.meta.url),
    "utf8",
  ),
);
const dir = resolve(process.argv[2] || "output/playwright/redesign");
await mkdir(dir, { recursive: true });
const e = (value) =>
  String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const p = (value) => `<p>${e(value)}</p>`;
const table = (heads, rows) =>
  `<div class="table-scroll"><table><thead><tr>${heads.map((x) => `<th>${e(x)}</th>`).join("")}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((x) => `<td>${x}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const pages = [
  ["home", "Главная", "/"],
  ["machine", "Кофемашина", "/kofemashina/"],
  ["production", "Производство", "/proizvodstvo/"],
  ["service", "Сервис", "/servis/"],
  ["partners", "Партнёрам", "/partneram/"],
  ["contacts", "Контакты", "/kontakty/"],
];
let html = `<!doctype html><html lang="ru"><head><link rel="icon" href="data:,"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>${e(report.title)}</title><style>
*{box-sizing:border-box}body{margin:0;background:#f7f6f2;color:#191c1b;font:16px/1.65 Arial,sans-serif}main{max-width:1180px;margin:auto;padding:40px 24px}h1{font-size:clamp(32px,5vw,56px);line-height:1.1;max-width:20ch;letter-spacing:-.04em}h2{font-size:30px;line-height:1.2;margin:56px 0 24px}h3{font-size:22px;line-height:1.3;margin:32px 0 16px}p{max-width:80ch}a{color:#93442f;text-underline-offset:4px}nav{display:flex;flex-wrap:wrap;gap:12px 24px;border-block:1px solid #c8ccc4;padding:20px 0;margin-top:32px}small,.muted{color:#555c56}table{width:100%;border-collapse:collapse;font-size:14px}th,td{text-align:left;vertical-align:top;padding:14px 12px;border:1px solid #c8ccc4}th{background:#e9ebe5}.table-scroll{overflow:auto}article{border-top:1px solid #c8ccc4;padding:12px 0 24px}.compare{display:grid;grid-template-columns:1fr 1fr;gap:24px}figure{margin:0;padding:16px;background:#e9ebe5}figure img{display:block;width:100%;height:520px;object-fit:contain;object-position:top}figcaption{font-size:13px;margin-top:12px}.mobile img{height:400px}.badge{display:inline-block;background:#191c1b;color:#fff;padding:6px 12px;font-size:12px}.summary{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:32px;padding:24px 0;border-block:1px solid #c8ccc4}.summary strong{font-size:36px;display:block}.note{border-left:3px solid #93442f;padding-left:16px}details{margin-top:24px;border:1px solid #c8ccc4;padding:16px}summary{cursor:pointer;font-weight:bold}code{overflow-wrap:anywhere}li+li{margin-top:10px}@media(max-width:600px){main{padding:24px 16px}.compare,.summary{grid-template-columns:1fr}figure img{height:500px}h2{font-size:26px}}
</style></head><body><main><span class="badge">Отчёт · ${e(report.date)}</span><h1>Coffee Lux. От исследования к работающему интерфейсу.</h1>${p(report.direction)}<p><a href="https://moriarty32.github.io/coffee-lux-demo/">Открыть демонстрацию</a> · <a href="audit-data.json">Полные данные аудита</a></p><div class="summary"><div><strong>6</strong>страниц переработаны</div><div><strong>7</strong>профильных производителей изучены</div><div><strong>2</strong>браузера проверены</div></div><p class="note">Это проверенный демонстрационный сайт. Рабочие обращения, контакты, спецификация и юридические документы требуют отдельного подключения и подтверждения.</p><nav><a href="#research">Исследование</a><a href="#design">Система</a><a href="#pages">До / после</a><a href="#issues">Исправления</a><a href="#checks">Проверки</a><a href="#performance">Измерения</a><a href="#launch">Перед запуском</a></nav>`;
html += `<h2>Исходное состояние</h2>${table(
  ["Параметр", "Факт"],
  Object.entries(report.baseline).map(([k, v]) => [e(k), e(v)]),
)}<h2 id="research">Исследование и выбранные решения</h2>`;
for (const r of report.research)
  html += `<article><h3><a href="${e(r.url)}">${e(r.brand)}</a></h3><small>${e(r.component)} · просмотр ${e(r.date)}</small>${p(r.observed)}<p><strong>Польза:</strong> ${e(r.benefit)}</p><p><strong>Применено:</strong> ${e(r.application)}</p><p class="muted"><strong>Границы:</strong> ${e(r.limits)}</p></article>`;
html += `<h3>Принятые решения</h3><ol>${report.decisions.map((x) => `<li>${e(x)}</li>`).join("")}</ol><h2 id="design">Общая визуальная система</h2>${table(
  ["Область", "Реализация"],
  Object.entries(report.designSystem).map(([k, v]) => [
    e(k),
    e(typeof v === "object" ? JSON.stringify(v) : v),
  ]),
)}<h3>Основные сценарии</h3>${table(
  ["Посетитель и вход", "Вопросы и доказательства", "Действие и результат"],
  report.scenarios.map((s) => [
    e(s.role) + "<br>" + e(s.entry),
    e(s.questions) + "<br><small>" + e(s.evidence) + "</small>",
    e(s.action) + "<br><small>" + e(s.result) + "</small>",
  ]),
)}<h2 id="pages">Все шесть страниц: до и после</h2><p>Одинаковые окна: desktop 1440×1000, mobile 390×844; снимки всей страницы. Нажмите изображение для просмотра оригинала.</p>`;
for (const [key, label, path] of pages) {
  html += `<article><h3>${e(label)} <small>${e(path)}</small></h3>${p(report.pageChanges[key])}<div class="compare">${["before", "after"].map((stage) => `<figure><a href="${stage}/${key}-desktop.png"><img src="${stage}/${key}-desktop.png" alt="${e(label)}: ${stage === "before" ? "до" : "после"}" loading="lazy"></a><figcaption>${stage === "before" ? "До" : "После"} · desktop</figcaption></figure>`).join("")}</div><details><summary>Мобильная версия: до / после</summary><div class="compare mobile">${["before", "after"].map((stage) => `<figure><a href="${stage}/${key}-mobile.png"><img src="${stage}/${key}-mobile.png" alt="${e(label)}: мобильная версия ${stage === "before" ? "до" : "после"}" loading="lazy"></a><figcaption>${stage === "before" ? "До" : "После"} · 390×844</figcaption></figure>`).join("")}</div></details><p><a href="after/${key}-validation.png">Ошибка формы</a> · <a href="after/${key}-menu.png">Мобильное меню</a> · <a href="after/${key}-dialog-short.png">Диалог на коротком экране</a> · <a href="after/${key}-text200.png">Текст 200%</a></p></article>`;
}
html += `<details><summary>Карта сохранности содержания: ${report.contentMap.length} исходных блоков</summary>${table(
  ["Страница / блок", "Вопрос и содержание", "Действие и решение"],
  report.contentMap.map((b) => [
    e(b.page) + "<br><small>" + e(b.block) + "</small>",
    e(b.question) + "<br><strong>" + e(b.information.join("; ")) + "</strong>",
    e(b.action.map((a) => a.label).join("; ")) +
      "<br><small>" +
      e(b.decision) +
      "</small>",
  ]),
)}</details><h2 id="issues">Единый реестр исправлений</h2>`;
for (const i of report.issues)
  html += `<details><summary>${e(i.id)} · ${e(i.priority)} · ${e(i.page)} — ${e(i.problem)}</summary>${table(
    ["Поле", "Описание"],
    Object.entries(i)
      .filter(([k]) => !["id", "page", "problem"].includes(k))
      .map(([k, v]) => [e(k), e(v)]),
  )}</details>`;
html += `<h2>Изображения</h2><p>Использованы 13 качественных сгенерированных ресурсов прежних итераций. Новая генерация не потребовалась: исправлены полные виды, рамки, фокусные точки, подписи и адаптивная загрузка. Изображения не считаются документальным доказательством производства.</p>${table(
  ["Ресурс / размеры", "Страницы", "Изменение"],
  report.imageInventory.map((i) => [
    e(i.file) + "<br>" + e(i.dimensions.width + "×" + i.dimensions.height),
    e(i.pages.join(", ")),
    e(i.change),
  ]),
)}<h2 id="checks">Проверки и покрытие</h2>${p(report.verification.coverage)}${p(report.verification.reflow)}${p(report.verification.keyboard)}${p(report.verification.screenKeyboard)}${p(report.verification.accessibilityLimit)}<ul><li>48 сочетаний «страница × ширина»: 320, 390, 768, 1000, 1001, 1024, 1440 и 1920 px. Горизонтального переполнения и видимого обрезания текста не найдено.</li><li>12 запусков axe-core на desktop/mobile: 0 нарушений выбранных правил.</li><li>Проверены обязательные поля, телефон/email, ошибки и повторная попытка, сохранение данных, темы, галерея, запрос документа, предпросмотр/удаление фото, отказ неподдерживаемого файла и отсутствие сетевой отправки.</li><li>Статическая проверка шести сборочных страниц: H1, ID, ресурсы, маршруты, якоря и режим демонстрации.</li><li><a href="after/map-fallback.png">Схема недоступна: текстовые адреса остаются доступны.</a></li></ul><h3>Контраст базовых цветов</h3>${table(
  ["Роль", "Цвета", "Соотношение"],
  report.contrast.map((c) => [
    e(c.role),
    e(c.foreground + " / " + c.background),
    e(c.ratio + ":1"),
  ]),
)}<h2 id="performance">Лабораторные измерения до / после</h2>${p(report.performance.method)}${table(
  ["Страница", "LCP, с", "CLS", "TBT, мс", "Performance / Accessibility"],
  report.performance.pages.map((r) => [
    e(r.page),
    e(
      (r.before.LCP_ms / 1000).toFixed(2) +
        " → " +
        (r.after.LCP_ms / 1000).toFixed(2),
    ),
    e(r.before.CLS + " → " + r.after.CLS),
    e(r.before.TBT_ms + " → " + r.after.TBT_ms),
    e(
      r.before.performance +
        " / " +
        r.before.accessibility +
        " → " +
        r.after.performance +
        " / " +
        r.after.accessibility,
    ),
  ]),
)}${p(report.performance.fieldData)}${p(report.performance.resourceChanges)}<details><summary>Точные настройки лабораторного запуска</summary><pre>${e(JSON.stringify(report.performance.settings, null, 2))}</pre></details><h2 id="launch">Что нужно перед реальным запуском</h2><ul>${report.dataStatus.unknown.map((v) => `<li>${e(v)}</li>`).join("")}</ul>${report.limitations.map(p).join("")}<h2>Код и воспроизведение</h2><p><code>npm ci</code> → <code>npm run build -- --base=./</code> → <code>npm run check</code>. Источник данных — <code>data/site.json</code>; генератор и общие компоненты — <code>scripts/generate-pages.mjs</code> и <code>scripts/site-shell.mjs</code>. Дизайн — общие токены <code>home.css</code> и компактные стили разделов. Общие состояния — <code>ui.js</code>, <code>experience.js</code>, <code>lead-mode.js</code>.</p>${p(report.artifactSafety)}<h2>Первичные технические источники</h2><ul>${report.sources.map((s) => `<li><a href="${e(s.url)}">${e(s.url)}</a> · ${e(s.reviewed)}</li>`).join("")}</ul><p class="muted">Отчёт отражает наблюдения и выполненные проверки. Интервью, рост конверсии и полевые показатели не выдумывались.</p></main></body></html>`;
await writeFile(resolve(dir, "report.html"), html);
await writeFile(
  resolve(dir, "audit-data.json"),
  JSON.stringify(report, null, 2),
);
console.log(
  `Review written to ${dir}/report.html; excluded from site publication.`,
);
