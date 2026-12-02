export function approvedChannels(data, purpose='general') {
 return data.channels.filter(c => c.verified === true && c.publish === true && c.source && c.owner && c.recipient && c.value && (purpose==='all' || (c.purposes||[]).includes(purpose) || (c.purposes||[]).includes('general')));
}
export function channelMarkup(data, esc, purpose='general') {
 const channels=approvedChannels(data,purpose);
 return channels.map(c=>{
  const href=c.type==='phone'?`tel:${c.value}`:c.type==='email'?`mailto:${c.value}`:c.url;
  if(!href || (c.type==='phone'&&!/^\+[1-9]\d{6,14}$/.test(c.value)) || (c.type==='messenger'&&!/^https:\/\//.test(href)))return '';
  return `<div class="contact-channel"><span>${esc(c.label)}</span><a href="${esc(href)}" data-contact-channel="${esc(c.id)}" data-contact-type="${esc(c.type)}">${esc(c.display||c.value)}</a>${c.schedule?`<p>${esc(c.schedule.action)}: ${esc(c.schedule.hours)} · ${esc(c.schedule.timezone)}</p>`:''}</div>`;
 }).join('');
}
