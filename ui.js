import "./legal-consent.js";
export function track(event, properties = {}) {
  let campaignSource = "direct";
  try {
    const source = new URLSearchParams(location.search).get("utm_source")?.toLowerCase();
    if (
      ["yandex", "google", "vk", "telegram", "email", "referral"].includes(
        source,
      )
    )
      campaignSource = source;
  } catch {}
  window.dispatchEvent(
    new CustomEvent("coffeelux:analytics", {
      detail: { event, campaignSource, ...properties },
    }),
  );
}
const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector("#navigation");
function closeMenu() {
  nav.classList.remove("open");
  menu.setAttribute("aria-expanded", "false");
  menu.setAttribute("aria-label", "Открыть меню");
}
menu?.addEventListener("click", () => {
  const open = menu.getAttribute("aria-expanded") !== "true";
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
  if (open) nav.querySelector("a")?.focus({preventScroll:true});
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav?.classList.contains("open")) {
    closeMenu();
    menu.focus();
  }
});
document.addEventListener("click", (event) => {
  if (nav?.classList.contains("open") && !event.target.closest(".site-header"))
    closeMenu();
});
nav
  ?.querySelectorAll("a")
  .forEach((a) => a.addEventListener("click", closeMenu));
matchMedia("(min-width: 1201px)").addEventListener("change", (e) => {
  if (e.matches) closeMenu();
});

document.querySelectorAll("[data-contact-channel]").forEach((a) =>
  a.addEventListener("click", () =>
    track("contact_channel_click", {
      channel: a.dataset.contactChannel,
      type: a.dataset.contactType,
    }),
  ),
);

// Keep in-page headings below the contact strip and navigation at every width.
const siteHeader = document.querySelector(".site-header");
if (siteHeader && typeof ResizeObserver !== "undefined") {
  new ResizeObserver(() => {
    const height = Math.ceil(siteHeader.getBoundingClientRect().height);
    document.documentElement.style.setProperty("--header-height", `${height}px`);
    document.documentElement.style.scrollPaddingTop = `${height + 16}px`;
  }).observe(siteHeader);
}
