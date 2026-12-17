import { readFileSync } from 'node:fs';
import { escape } from './premium-shell.mjs';

const media = JSON.parse(readFileSync(new URL('../data/contacts-media.json', import.meta.url), 'utf8'));

// Every derivative is downsampled from a local master; mobile crops retain the whole subject.
export function contactPicture(name, { alt = '', eager = false, mobile = false, sizes = '100vw' } = {}) {
  const asset = media[name];
  const base = '../images/contacts/';
  const srcset = key => media[key].variants.map(v => `${base + v.file} ${v.width}w`).join(', ');
  const fallback = asset.variants.at(-1);
  const narrow = media[name + '-mobile'];
  return `<picture class="contact-photo contact-photo--${name}">${mobile ? `<source media="(max-width: 900px)" srcset="${srcset(name + '-mobile')}" sizes="100vw" width="${narrow.width}" height="${narrow.height}">` : ''}<img src="${base + fallback.file}" srcset="${srcset(name)}" sizes="${sizes}" width="${asset.width}" height="${asset.height}" alt="${escape(alt)}" decoding="async" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'}></picture>`;
}
