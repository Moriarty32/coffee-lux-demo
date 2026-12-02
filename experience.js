import { track } from "./ui.js";
// One local attribution record survives internal navigation; never send click IDs or field values to analytics.
const params = new URLSearchParams(location.search);
const sourceNames = new Set([
  "yandex",
  "google",
  "vk",
  "telegram",
  "email",
  "referral",
]);
let attribution = {};
try {
  attribution = JSON.parse(
    sessionStorage.getItem("coffeelux:attribution") || "{}",
  );
} catch {
  /* Storage may be disabled. */
}
if (sourceNames.has(params.get("utm_source")?.toLowerCase()))
  attribution.source = params.get("utm_source").toLowerCase();
for (const key of ["utm_campaign", "yclid"]) {
  const value = params.get(key);
  if (value && /^[a-zA-Z0-9_-]{1,128}$/.test(value)) attribution[key] = value;
}
try {
  sessionStorage.setItem("coffeelux:attribution", JSON.stringify(attribution));
} catch {
  /* Forms remain usable without storage. */
}
for (const form of document.querySelectorAll("main form")) {
  for (const [name, value] of Object.entries({
    requestPage: location.pathname.split("/").filter(Boolean).at(-1) || "home",
    requestSource:
      params.get("from") === "contacts"
        ? "contacts"
        : attribution.source || "direct",
  })) {
    if (form.elements[name]) continue;
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = name;
    input.value = value;
    form.append(input);
  }
  if (params.get("from") === "contacts" && form.elements.requestContext)
    form.elements.requestContext.value = "contacts";

  for (const [name, value] of Object.entries({
    requestCampaign: attribution.utm_campaign || "",
    requestClickId: attribution.yclid || "",
  })) {
    let input = form.elements[name];
    if (!input) {
      input = document.createElement("input");
      input.type = "hidden";
      input.name = name;
      form.append(input);
    }
    input.value = value;
  }
  if (
    form.elements.requestSource &&
    attribution.source &&
    form.elements.requestSource.value !== "contacts"
  )
    form.elements.requestSource.value = attribution.source;
  for (const control of form.querySelectorAll("input,textarea,select")) {
    if (
      control.id ||
      ["hidden", "checkbox", "radio", "file"].includes(control.type)
    )
      continue;
    control.id = `field-${control.name}`;
  }
  // Clear stale error messages when the user corrects a field, without resetting any value.
  form.addEventListener("input", (event) => {
    const field = event.target;
    if (!field.name || !field.hasAttribute("aria-invalid")) return;
    form
      .querySelectorAll(`[name="${field.name}"]`)
      .forEach((control) => control.removeAttribute("aria-invalid"));
    const error = form.querySelector(`[data-error="${field.name}"]`);
    if (error) error.textContent = "";
  });
}
const gallery = document.querySelector("#gallery-dialog");
const triggers = [...document.querySelectorAll("[data-gallery]")];
let current = 0,
  opener;
function renderImage() {
  const source = triggers[current].querySelector("img");
  gallery.querySelector("img").src = source.src;
  gallery.querySelector("img").alt = source.alt;
  gallery.querySelector(".gallery-counter").textContent =
    `${current + 1} / ${triggers.length}`;
}
triggers.forEach((button) =>
  button.setAttribute(
    "aria-label",
    `Рассмотреть: ${button.closest("figure")?.querySelector("figcaption")?.textContent || "деталь кофемашины"}`,
  ),
);
triggers.forEach((button, index) =>
  button.addEventListener("click", () => {
    current = index;
    opener = button;
    renderImage();
    gallery.showModal();
    track("product_detail_open", { index: index + 1 });
  }),
);
gallery
  ?.querySelector(".gallery-close")
  .addEventListener("click", () => gallery.close());
gallery?.querySelectorAll("[data-gallery-step]").forEach((button) =>
  button.addEventListener("click", () => {
    current =
      (current + Number(button.dataset.galleryStep) + triggers.length) %
      triggers.length;
    renderImage();
  }),
);
gallery?.addEventListener("keydown", (event) => {
  if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
  event.preventDefault();
  current =
    (current + (event.key === "ArrowRight" ? 1 : -1) + triggers.length) %
    triggers.length;
  renderImage();
});
gallery?.addEventListener("close", () =>
  opener?.focus({ preventScroll: true }),
);
const map = document.querySelector(".ct-map-art");
if (map) {
  const unavailable = () => {
    map.closest(".ct-map").classList.add("map-unavailable");
    document.querySelector(".ct-map-status").textContent =
      "Схема недоступна. Адреса и порядок посещения доступны в карточках выше.";
  };
  map.addEventListener("error", unavailable);
  if (map.complete && !map.naturalWidth) unavailable();
}
// Do not label illustrations as documentary evidence. The note is close to each photographic group.
for (const section of document.querySelectorAll("main > section")) {
  if (
    !section.querySelector('img[src*="/images/"][src$=".webp"]') ||
    section.querySelector(".image-caption,.data-note,figcaption,.s-upload-help,.hero-disclosure")
  )
    continue;
  const container = section.querySelector(".container") || section;
  const note = document.createElement("p");
  note.className = "image-caption";
  note.textContent = "Сгенерированные иллюстрации для демонстрации.";
  const target =
    getComputedStyle(container).display === "grid"
      ? [...container.children].find(
          (e) => e.tagName === "DIV" && !e.querySelector("form"),
        ) || container
      : container;
  target.append(note);
}

const header = document.querySelector(".site-header");
if (header && "ResizeObserver" in window)
  new ResizeObserver(() =>
    document.documentElement.style.setProperty(
      "--sticky-offset",
      `${Math.ceil(header.getBoundingClientRect().height) + 24}px`,
    ),
  ).observe(header);
// Keep the Tab sequence inside the active modal, including browsers that cycle
// through browser chrome after the last native dialog control.
for (const dialog of document.querySelectorAll("dialog")) {
  dialog.addEventListener("keydown", (event) => {
    if (event.key !== "Tab") return;
    const controls = [
      ...dialog.querySelectorAll(
        'a[href],button,input,select,textarea,[tabindex="0"]',
      ),
    ].filter((control) => !control.disabled && control.getClientRects().length);
    if (!controls.length) return;
    const first = controls[0],
      last = controls.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
}
