import data from "./data/contact-page.json" with { type: "json" };
export { data };
export const textValue = (value) =>
  typeof value === "string" && value.trim() ? value.trim() : "";
export const approved = (item) =>
  item?.confirmed === true && Boolean(textValue(item.source));
export function httpUrl(value) {
  try {
    const u = new URL(value);
    return u.protocol === "https:" ? u.href : "";
  } catch {
    return "";
  }
}
export function localOrHttp(value) {
  const s = textValue(value);
  return /^(?!\/\/)(?:\.?\.?\/)?[a-zA-Z0-9_/-]+\.[a-zA-Z0-9]+(?:[?#].*)?$/.test(
    s,
  ) || /^\/(?!\/)[a-zA-Z0-9_/-]+$/.test(s)
    ? s
    : httpUrl(s);
}
export function yandexUrl(value, embed = false) {
  const safe = httpUrl(value);
  if (!safe) return "";
  const u = new URL(safe);
  if (embed)
    return (u.hostname === "yandex.ru" &&
      u.pathname.startsWith("/map-widget/")) ||
      (u.hostname === "api-maps.yandex.ru" &&
        u.pathname.startsWith("/services/constructor/"))
      ? safe
      : "";
  return [
    "yandex.ru",
    "maps.yandex.ru",
    "yandex.com",
    "maps.yandex.com",
  ].includes(u.hostname)
    ? safe
    : "";
}
export function channels(config = data) {
  const out = [],
    c = config.common;
  const addPhone = (v, id) => {
    if (
      approved(v) &&
      textValue(v.display) &&
      /^tel:\+?[0-9]{7,15}$/.test(v.uri || "") &&
      v.display.replace(/\D/g, "") === v.uri.replace(/\D/g, "")
    )
      out.push({
        id,
        label: v.display,
        href: v.uri,
        kind: "phone",
        hours: textValue(v.hours),
      });
  };
  const addEmail = (v, id) => {
    if (
      approved(v) &&
      /^[^\s@?#&]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(v.value || "")
    )
      out.push({
        id,
        label: v.value,
        href: "mailto:" + v.value,
        kind: "email",
        hours: textValue(v.hours),
      });
  };
  const addMessenger = (m) => {
    if (
      approved(m) &&
      httpUrl(m.url) &&
      textValue(m.label) &&
      ["conversation", "broadcast"].includes(m.purpose)
    )
      out.push({
        id: m.id,
        label: m.label,
        href: httpUrl(m.url),
        kind: m.platform,
        purpose: m.purpose,
        hours: textValue(m.hours),
      });
  };
  const validId = (id) =>
    /^[a-z0-9_-]{1,48}$/.test(id || "") && !out.some((c) => c.id === id);
  addPhone(c.phone, "phone");
  addEmail(c.email, "email");
  for (const m of c.messengers || [])
    if (validId(m.id) && !["phone", "email"].includes(m.id)) addMessenger(m);
  for (const v of config.extraChannels || []) {
    if (!validId(v.id) || ["phone", "email"].includes(v.id)) continue;
    if (v.kind === "phone") addPhone(v, v.id);
    else if (v.kind === "email") addEmail(v, v.id);
    else addMessenger(v);
  }
  return out;
}
export const places = (config = data) =>
  config.places.filter(
    (p) =>
      approved(p) &&
      /^[a-z0-9_-]{1,48}$/.test(p.id || "") &&
      textValue(p.title) &&
      textValue(p.address) &&
      p.purpose !== "legal",
  );
export const workingForm = (config = data) =>
  approved(config.form) &&
  Boolean(localOrHttp(config.form.endpoint)) &&
  approved(config.form.privacy) &&
  Boolean(localOrHttp(config.form.privacy.url));
export function companyRows(config = data) {
  const c = config.company;
  if (!approved(c) || !textValue(c.legalName)) return [];
  return [
    ["Полное наименование", c.legalName],
    ["ИНН", c.inn],
    [
      c.entityType === "ip" ? "ОГРНИП" : "ОГРН",
      c.entityType === "ip" ? c.ogrnip : c.ogrn,
    ],
    ...(c.entityType === "ip" ? [] : [["КПП", c.kpp]]),
    ["Юридический адрес", c.legalAddress],
    ["Фактический адрес", c.actualAddress],
    ["Почтовый адрес", c.postalAddress],
    ["Телефон", channels(config).find(v => v.id === "phone")?.label],
    ["Генеральный директор", c.director],
    ["ОКПО", c.okpo],
    ["ОКВЭД (по карточке предприятия)", c.okved],
    ["Расчётный счёт", c.settlementAccount],
    ["Банк", c.bankName],
    ["Корреспондентский счёт", c.correspondentAccount],
    ["БИК", c.bik],
    ["Контакт по документам", c.documentContact],
    ["Банковские сведения", c.bankDetails],
  ].filter(([, v]) => textValue(v));
}
