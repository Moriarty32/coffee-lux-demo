import { track } from './ui.js';
const form=document.querySelector('.general-form');
const status=form.querySelector('.form-status');let started=false;
const emit=(event,extra={})=>track(event,{page:'kontakty/',topic:form.elements.topic.value,...extra});
document.querySelectorAll('[data-contact-direction]').forEach(a=>a.addEventListener('click',()=>emit('contacts_direction_click',{direction:a.dataset.contactDirection})));
document.querySelectorAll('[data-contact-map]').forEach(a=>a.addEventListener('click',()=>emit('contact_map_open',{action:a.dataset.contactMap})));
document.querySelector('[data-company-card]')?.addEventListener('click',()=>emit('company_card_download'));
document.querySelectorAll('[data-visit]').forEach(a=>a.addEventListener('click',()=>{
 form.elements.topic.value='visit';form.elements.visitLocation.value=a.dataset.visit;
 form.querySelector('.general-topic').textContent='Тема: посещение Coffee Lux';
 form.elements.message.placeholder='Укажите цель визита и удобное время. Дата и место требуют отдельного подтверждения.';
 emit('visit_request_start');
}));
document.querySelectorAll('[data-copy-target]').forEach(button=>button.addEventListener('click',async()=>{
 const container=button.parentElement;const result=container.querySelector('.copy-status');
 try{await navigator.clipboard.writeText(document.getElementById(button.dataset.copyTarget).innerText);result.textContent='Скопировано.';emit('company_info_copy',{kind:button.dataset.copyKind});}
 catch{result.textContent='Не удалось скопировать. Выделите текст и скопируйте его обычным способом.';}
}));
function clearErrors(){form.querySelectorAll('[data-error]').forEach(n=>n.textContent='');form.querySelectorAll('[aria-invalid]').forEach(n=>n.removeAttribute('aria-invalid'));}
form.addEventListener('input',()=>{if(!started){emit('general_question_start');started=true;}status.textContent='';});
form.elements.contactMethod.addEventListener('change',()=>{
 const phone=form.elements.contactMethod.value==='phone';form.elements.contact.type=phone?'tel':'email';form.elements.contact.autocomplete=phone?'tel':'email';
 document.querySelector('#general-contact-label').textContent=phone?'Телефон':'Электронная почта';clearErrors();
});
form.addEventListener('submit',event=>{
 event.preventDefault();clearErrors();const errors={};const contact=form.elements.contact.value.trim();
 if(!contact)errors.contact='Укажите один удобный контакт.';
 else if(form.elements.contactMethod.value==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact))errors.contact='Проверьте адрес электронной почты.';
 else if(form.elements.contactMethod.value==='phone'&&(!/^\+?[\d\s()\-]+$/.test(contact)||contact.replace(/\D/g,'').length<10||contact.replace(/\D/g,'').length>15))errors.contact='Введите номер телефона из 10–15 цифр.';
 if(!form.elements.message.value.trim())errors.message='Напишите ваше сообщение.';
 let first;for(const [name,message] of Object.entries(errors)){form.elements[name].setAttribute('aria-invalid','true');form.querySelector(`[data-error="${name}"]`).textContent=message;first??=form.elements[name];}
 if(first){status.textContent='Проверьте отмеченные поля.';first.focus();return;}
 status.textContent='Приём сообщений пока не подключён. Ваши данные не отправлены.';status.tabIndex=-1;status.focus({preventScroll:true});
});
