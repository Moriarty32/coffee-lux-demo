import { legalPagePaths } from "./legal-pages.mjs";
import { readFile, access } from "node:fs/promises";
import { resolve, dirname, join } from "node:path";
import { channels } from "../contact-config.mjs";
const confirmedContactUrls = new Set(channels().map((c) => c.href));
const root = resolve(process.argv[2] || "dist");
const pages = [
  "index.html",
  "kofemashina/index.html",
  "proizvodstvo/index.html",
  "servis/index.html",
  "partneram/index.html",
  "kontakty/index.html",
  ...legalPagePaths,
];
const failures = [];
for (const page of pages) {
  const file = join(root, page),
    html = await readFile(file, "utf8");
  if ((html.match(/<h1\b/g) || []).length !== 1)
    failures.push(`${page}: expected one H1`);
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
  if (ids.length !== new Set(ids).size) failures.push(`${page}: duplicate IDs`);
  if (
    /CL-2|349[ \u00a0]000|hello@coffeelux\.example|ул\. Примерная|11 л|3,2 кВт/.test(
      html,
    )
  )
    failures.push(`${page}: obsolete demonstration data`);
  if (page === "kofemashina/index.html" && !html.includes("240 000 ₽"))
    failures.push(`${page}: retail price missing`);
  if (
    ![
      "index.html",
      "partneram/index.html",
      "proizvodstvo/index.html",
      "servis/index.html",
    ].includes(page) &&
    html.includes("200 000 ₽")
  )
    failures.push(`${page}: partner price outside partner context`);
  if (html.includes("{{")) failures.push(`${page}: unresolved data token`);
  if (!html.includes("noindex"))
    failures.push(`${page}: demo indexing protection missing`);
  if (!legalPagePaths.includes(page) && !html.includes("form-intro")) failures.push(`${page}: form mode missing`);
  const formCount = (html.match(/<form\b/g) || []).length;
  const consents = [...html.matchAll(/<input\b[^>]*name="personalDataConsent"[^>]*>/g)].map(m=>m[0]);
  if (consents.length !== formCount) failures.push(`${page}: each form needs a separate consent`);
  if (consents.some(tag => !/\srequired(?:[\s=>])/.test(tag) || /\schecked(?:[\s=>])/.test(tag))) failures.push(`${page}: consent must be required and initially unchecked`);
  if (!html.includes('aria-label="Правовые документы"')) failures.push(`${page}: legal footer missing`);
  for (const match of html.matchAll(
    /<(a|img|script|link)\b[^>]*\b(href|src)="([^"]+)"/g,
  )) {
    const [, tag, , value] = match;
    if (/^(https?:|data:)/.test(value)) continue;
    if (/^(tel:|mailto:)/.test(value)) {
      if (!confirmedContactUrls.has(value))
        failures.push(
          `${page}: unconfirmed contact must not initiate communication`,
        );
      continue;
    }
    const url = new URL(value, "https://audit.local/" + page);
    let target = join(root, decodeURIComponent(url.pathname));
    if (url.pathname.endsWith("/")) target = join(target, "index.html");
    try {
      await access(target);
    } catch {
      failures.push(`${page}: missing ${tag} resource ${value}`);
      continue;
    }
    if (tag === "a" && url.hash) {
      const destination = await readFile(target, "utf8");
      if (
        !destination.includes(`id="${decodeURIComponent(url.hash.slice(1))}"`)
      )
        failures.push(`${page}: missing anchor ${value}`);
    }
  }
}
if (failures.length) {
  console.error(failures.join("\n"));
  process.exitCode = 1;
} else
  console.log(
    "Ten built pages: headings, IDs, resources, routes, anchors and demo contracts passed.",
  );
