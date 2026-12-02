import { track } from "./ui.js";
const dialog = document.querySelector(".ref-dialog");
let messageTrigger;
document.querySelectorAll("[data-demo-message]").forEach((button) =>
  button.addEventListener("click", () => {
    messageTrigger = button;
    dialog.querySelector("p").textContent = button.dataset.demoMessage;
    dialog.showModal();
    track("demo_action", {
      page: document.body.classList.contains("contacts-reference")
        ? "kontakty/"
        : "partneram/",
    });
  }),
);
dialog
  ?.querySelectorAll(".ref-close,.ref-dismiss")
  .forEach((button) => button.addEventListener("click", () => dialog.close()));
dialog?.addEventListener("close", () => messageTrigger?.focus());
const lightbox = document.querySelector(".ref-lightbox");
let imageTrigger;
document.querySelectorAll(".ref-zoom").forEach((button) =>
  button.addEventListener("click", () => {
    imageTrigger = button;
    const img = button.querySelector("img");
    lightbox.querySelector("img").src = img.src;
    lightbox.querySelector("img").alt = img.alt;
    lightbox.showModal();
  }),
);
lightbox
  ?.querySelector(".ref-close")
  .addEventListener("click", () => lightbox.close());
lightbox?.addEventListener("close", () => imageTrigger?.focus());
