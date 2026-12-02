import { track } from './ui.js';
const form = document.querySelector('.service-form');
const status = form.querySelector('.form-status');
let started = false;
const topics = new Set(['operation', 'maintenance', 'parts', 'prepurchase']);
const labels = {
 operation: ['Что происходит с машиной?', 'Напишите, что происходит, когда это началось и есть ли сообщение на дисплее.'],
 maintenance: ['Какое обслуживание хотите обсудить?', 'Опишите задачу по обслуживанию машины. Если известны, добавьте сведения о предыдущих работах.'],
 parts: ['Какую запчасть хотите уточнить?', 'Добавьте описание детали или известный артикул. Совместимость и наличие требуют подтверждения.'],
 prepurchase: ['Что хотите уточнить об обслуживании?', 'Например: возможность сервиса по вашему адресу, гарантия или условия обслуживания.'],
};
function emit(event, extra={}) {track(event,{page:'servis/',topic:form.elements.topic.value,source:form.elements.requestSource.value,...extra});}
function clearErrors(){form.querySelectorAll('[data-error]').forEach(n=>n.textContent='');form.querySelectorAll('[aria-invalid]').forEach(n=>n.removeAttribute('aria-invalid'));}
function updateTopic(){
 const topic=form.elements.topic.value;
 const buyer=topic==='prepurchase';
 form.querySelector('.owner-fields').hidden=buyer;
 form.querySelectorAll('.owner-fields input').forEach(input=>input.disabled=buyer);
 document.querySelector('#service-description-label').textContent=labels[topic][0];
 document.querySelector('#service-description-help').textContent=labels[topic][1];
 clearErrors();status.textContent='';
}
form.elements.topic.addEventListener('change',updateTopic);
document.querySelectorAll('[data-service-source]').forEach(a=>a.addEventListener('click',()=>{
 if(topics.has(a.dataset.serviceTopic))form.elements.topic.value=a.dataset.serviceTopic;
 form.elements.requestSource.value=a.dataset.serviceSource;
 updateTopic();emit('service_cta_click');
}));
document.querySelectorAll('[data-service-document]').forEach(a=>a.addEventListener('click',()=>emit('service_document_open',{document:a.dataset.serviceDocument})));
form.addEventListener('input',()=>{if(!started){emit('service_form_start');started=true;}status.textContent='';});
form.elements.contactMethod.addEventListener('change',()=>{
 const phone=form.elements.contactMethod.value==='phone';
 form.elements.contact.type=phone?'tel':'email';form.elements.contact.autocomplete=phone?'tel':'email';
 document.querySelector('#service-contact-label').textContent=phone?'Телефон':'Электронная почта';clearErrors();
});
form.addEventListener('submit',event=>{
 event.preventDefault();clearErrors();const errors={};
 if(!form.elements.city.value.trim())errors.city='Укажите город или населённый пункт.';
 const contact=form.elements.contact.value.trim();
 if(!contact)errors.contact='Укажите один удобный контакт.';
 else if(form.elements.contactMethod.value==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact))errors.contact='Проверьте адрес электронной почты.';
 else if(form.elements.contactMethod.value==='phone'&&(!/^\+?[\d\s()\-]+$/.test(contact)||contact.replace(/\D/g,'').length<10||contact.replace(/\D/g,'').length>15))errors.contact='Введите номер телефона из 10–15 цифр.';
 if(!form.elements.description.value.trim())errors.description='Добавьте описание вашего вопроса.';
 let first;for(const [name,message] of Object.entries(errors)){form.elements[name].setAttribute('aria-invalid','true');form.querySelector(`[data-error="${name}"]`).textContent=message;first??=form.elements[name];}
 if(first){status.textContent='Проверьте отмеченные поля.';first.focus();return;}
 // No real recipient, approved privacy text or server endpoint: do not transmit data or emit success.
 status.textContent='Приём сервисных обращений пока не подключён. Ваши данные не отправлены.';
 status.tabIndex=-1;status.focus({preventScroll:true});
});
const initialTopic=new URLSearchParams(location.search).get('topic');
if(topics.has(initialTopic)){form.elements.topic.value=initialTopic;updateTopic();}

if(new URLSearchParams(location.search).get('from')==='contacts')form.elements.requestSource.value='contacts';
