import { mkdir, writeFile } from 'node:fs/promises';
import { data, approved, channels, companyRows } from '../contact-config.mjs';
const esc = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function companyFooter(p) {
  const c=data.company, phone=channels().find(v=>v.id==='phone');
  if (!approved(c)) return '';
  return `<div class="container company-footer" role="group" aria-label="Компания и контакты"><div><p class="company-footer-name"><strong>${esc(c.legalName)}</strong></p><p>ИНН ${esc(c.inn)} · КПП ${esc(c.kpp)}<br>ОГРН ${esc(c.ogrn)}</p></div><div><p class="company-footer-label">Юридический и фактический адрес</p><p>${esc(c.legalAddress)}</p></div><div>${phone?`<a class="company-footer-phone" href="${esc(phone.href)}">${esc(phone.label)}</a>`:''}<a class="company-footer-details" href="${p}kontakty/#company-details">Полные реквизиты компании →</a></div></div>`;
}
export function companySchema(site) {
  const c=data.company, phone=channels().find(v=>v.id==='phone');
  if (!approved(c)) return '';
  return '<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@type':'Organization',name:c.legalName,legalName:c.legalName,url:site.publicDemoUrl,taxID:c.inn,identifier:{'@type':'PropertyValue',propertyID:'ОГРН',value:c.ogrn},address:c.legalAddress,...(phone?{telephone:phone.label}:{})}).replace(/</g,'\\u003c')+'</script>';
}
export async function generateCompanyCard() {
  if (!approved(data.company)) return;
  const folder=new URL('../public/documents/',import.meta.url);
  await mkdir(folder,{recursive:true});
  const text='КАРТОЧКА ПРЕДПРИЯТИЯ\n'+data.company.legalName+'\n\n'+companyRows().map(([label,value])=>`${label}: ${value}`).join('\n')+'\n';
  await writeFile(new URL('kofe-lux-company-card.txt',folder),'\ufeff'+text,'utf8');
}
