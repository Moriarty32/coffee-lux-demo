import { track } from "./ui.js";
/** The only completion path until an approved lead transport and privacy document exist.
 * A future transport must await server acceptance before any success/conversion event.
 * This function intentionally has no fetch, timer-based success, or upload operation.
 */
export function showDemoResult(form, status) {
  status.textContent =
    "Поля заполнены корректно. Демонстрация: обращение не отправлено. Можно изменить данные и проверить ещё раз.";
  status.tabIndex = -1;
  status.focus({ preventScroll: true });
  track("lead_demo_validated", {
    page:
      form.elements.requestPage?.value ||
      location.pathname.split("/").filter(Boolean).at(-1) ||
      "home",
    sent: false,
  });
  return { mode: "demo", sent: false };
}
