// Resolution-independent illustrations for the explicitly labelled page mockup.
// These are not engineering drawings, certificates or real company documents.
const paths = {
  parts: `<ellipse cx="37" cy="110" rx="31" ry="9"/><ellipse cx="37" cy="110" rx="24" ry="5"/><path d="M6 110v5c0 12 62 12 62 0v-5M10 113v5m8-3v6m9-5v7m10-7v7m10-7v7m9-9v7M16 79V44l13-8 26 10v35M16 44l26 10 13-8M42 54v31M23 47v23l12 5V52M29 36V24l10-6 15 6v17M29 24l16 8 9-8M45 32v12M32 20v-9l8-5 14 7v11M39 7v14M16 79l26 9 13-7"/><ellipse cx="99" cy="58" rx="19" ry="8"/><path d="M80 58v37c0 13 38 13 38 0V58M83 64v27M114 64v27M83 98c8 6 24 6 31 0M87 52V38c0-6 24-6 24 0v14M87 38c0 7 24 7 24 0M93 33V23h12v10M93 23c0-4 12-4 12 0M99 19V9m-6 4h12"/>`,
  tools: `<path d="m15 17 13 3 12 15-8 13-16-3L6 31l-2 17 16 16 17-2 56 56c7 7 19-4 12-11L49 51l2-18-17-17-19 1Z"/><path d="m30 61 10-10m58 57 3 3M103 8l13 6-4 12-15 14-13-5-51 63-13 3-9-10 3-13 63-51-1-12L91 3l12 5Z"/><path d="m22 80 10 10M81 29l8 7m3-22 8 5m-8 3 6 4m-75 87 5-6"/>`,
  gauge: `<circle cx="43" cy="46" r="37"/><circle cx="43" cy="46" r="30"/><path d="m43 18 0 7m-19 1 5 5m-12 15h7m1 19 5-5m13 13v-7m19-1-5-5m12-14h-7m-1-20-5 5M43 46l17-18"/><circle cx="43" cy="46" r="3"/><path d="M37 84v12h12V84M30 97h27v9H30zM69 72h49v35H69zM74 77h39v23H74z"/><circle cx="79" cy="89" r="3"/><circle cx="91" cy="89" r="3"/><circle cx="104" cy="89" r="3"/><path d="M76 111v7m36-7v7M85 82v3m14-3v3"/>`,
  box: `<path d="m23 47 44 14 42-16-43-13-43 15ZM23 47v48l44 20 42-24V45M67 61v54M23 47 7 33l40-13 19 12m0 0 20-15 39 15-16 13M23 47 8 65l43 17 16-21m0 0 16 18 41-20-15-14M33 87l20 8m-20-1 13 6M88 89v11m-5-6 5-5 5 2"/>`,
  manual: `<path d="M12 23q18-8 36 0 18-8 36 0v55q-18-8-36 0-18-8-36 0V23ZM48 23v55M18 29q12-4 24 0m-24 8q12-4 24 0m-24 8q12-4 24 0m-24 8q12-4 24 0m12-24q12-4 24 0m-24 8q12-4 24 0m-24 8q12-4 24 0m-24 8q12-4 24 0M8 28v55q20-6 40 1 20-7 40-1V28"/>`,
  machine: `<path d="M12 23h72v14H12zM17 37v38h62V37M12 75h72v10H12zM18 85v6m60-6v6M20 20v-4h56v4M23 38v23m50-23v23M30 39v9h12v-9m12 0v9h12v-9M20 70h56M20 79h56"/><circle cx="20" cy="30" r="4"/><circle cx="76" cy="30" r="4"/><circle cx="29" cy="59" r="5"/><path d="M31 27h5v5h-5zM44 27h11v5H44zM61 27h4v5h-4zM25 67h45m-41 0v4m7-4v4m7-4v4m7-4v4m7-4v4m7-4v4"/>`,
  shield: `<path d="M48 13c11 9 19 11 30 12v26c0 19-10 30-30 39-20-9-30-20-30-39V25c11-1 19-3 30-12Z"/><path d="M48 21c8 6 14 8 22 10v20c0 14-8 24-22 31-14-7-22-17-22-31V31c8-2 14-4 22-10Z"/>`,
};
export const lineArt = (name, cls = "") =>
  `<svg class="${cls}" viewBox="0 0 ${["manual", "machine", "shield"].includes(name) ? "96 96" : "132 128"}" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || ""}</svg>`;
export function documentMockup(p, title, art) {
  return `<div class="ar-book" aria-label="Иллюстрация обложки: ${title.replace(/<br>/g, " ")}. Не реальный документ"><img src="${p}brand/msk-logo.webp" width="800" height="180" alt="" loading="lazy"><strong>${title}</strong>${lineArt(art)}</div>`;
}
