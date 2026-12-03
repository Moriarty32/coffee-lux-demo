import { track } from "./ui.js";
const gallery = document.querySelector(".bp-carousel");
if (gallery) {
  const items = [...gallery.querySelectorAll("[data-gallery-image]")];
  let current = 0;
  function show(index) {
    current = (index + items.length) % items.length;
    const button = items[current],
      image = gallery.querySelector(".photo-button img"),
      base = image.src.slice(0, image.src.lastIndexOf("/") + 1);
    image.src = base + button.dataset.galleryImage + ".webp";
    image.srcset =
      base +
      button.dataset.galleryImage +
      "-800.webp 800w, " +
      base +
      button.dataset.galleryImage +
      ".webp 1800w";
    image.alt = button.dataset.galleryAlt;
    items.forEach((b, i) =>
      b.setAttribute("aria-pressed", String(i === current)),
    );
    gallery.querySelector(".bp-counter").textContent =
      String(current + 1).padStart(2, "0") + " / 03";
    track("buyer_gallery_view", {
      page: "kofemashina",
      view: button.dataset.galleryImage,
    });
  }
  items.forEach((button, index) =>
    button.addEventListener("click", () => show(index)),
  );
  gallery
    .querySelectorAll("[data-gallery-step]")
    .forEach((button) =>
      button.addEventListener("click", () =>
        show(current + Number(button.dataset.galleryStep)),
      ),
    );
  gallery
    .querySelector("[data-gallery-expand]")
    .addEventListener("click", () =>
      gallery.querySelector(".photo-button").click(),
    );
  gallery.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      show(current + (e.key === "ArrowRight" ? 1 : -1));
    }
  });
}
const form = document.querySelector("form");
document.querySelectorAll("[data-contact-type]").forEach((button) =>
  button.addEventListener("click", () => {
    form.elements.contactMethod.value = button.dataset.contactType;
    form.elements.contactMethod.dispatchEvent(new Event("change"));
    form.elements.contact.placeholder =
      button.dataset.contactType === "email"
        ? "you@example.com"
        : "+7 (___) ___-__-__";
    document
      .querySelectorAll("[data-contact-type]")
      .forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
  }),
);
document
  .querySelectorAll("a[download]")
  .forEach((a) =>
    a.addEventListener("click", () =>
      track("buyer_document_open", {
        page: "kofemashina",
        document: a.href.includes("installation")
          ? "dimension-demo"
          : "specifications",
      }),
    ),
  );
