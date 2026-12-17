import { decoratePartners } from './partners-reference.mjs';
import { decorateService } from './service-reference.mjs';
import { partner, responsibility } from './marketing-components.mjs';
import { contactPicture } from './contact-media.mjs';
import { button, call, company, contacts, escape, heroPicture, money, hours, phone, purchase, serviceCall, serviceContact, svg } from './premium-shell.mjs';
import { cards, contact, dataSection, groupedTable, faq, heading, hero, list, section, sectionNav, split, table, textLink } from './premium-components.mjs';

const p = '../';
export const partners = {
 title:'Кофемашины МСК для дилеров — условия партнёрства',description:'Старт с одной машины, оптовая скидка, запчасти и консультации.',art:'showroom',
 content: decoratePartners(hero(p,{art:'showroom',title:'Кофемашины МСК для дилеров и партнёров',kicker:'Партнёрство по России',intro:'Добавьте МСК в свой ассортимент. Начните с одной машины с оптовой скидкой. Запчасти и консультации — с нашей стороны.',note:'Для дилеров, обжарщиков, сервисных и арендных компаний с опытом обслуживания кофемашин.',action:call('Обсудить партнёрство')+textLink('Условия закупки','#conditions')}) +
 sectionNav([['conditions','Условия'],['equipment','Кофемашина'],['support','Поддержка'],['start','Начало работы'],['faq','Вопросы']]) +
 section(`${heading('Ваш формат сотрудничества')}<ol class="audience-list">${partner.audiences.map(([label,copy])=>`<li><h3>${label}</h3><p>${copy}</p></li>`).join('')}</ol>`,{id:'audiences'}) +
 section(`<div class="partner-terms"><div><p class="eyebrow">Первая закупка</p><p class="starting-number">От <strong>${partner.minimumInitialUnits}</strong> машины</p>${heading('Дальше — ваши условия','Без жёсткого плана продаж. Коммерческие условия определяем вместе с вами.')}<div class="actions">${call('Обсудить партнёрскую цену')}</div></div><div>${table([
 ['Партнёрская цена','Оптовая скидка. Размер и условия обсуждаем лично.'],
 ['Дальнейшие закупки','Индивидуальные условия без жёсткого плана продаж.'],
 ['Территория работы','Согласуется индивидуально. Эксклюзивность обсуждается отдельно.'],
 ['Оплата и поставка','Согласуем до заказа.'],
 ['Рекомендованная розница',money(partner.retailRecommendedRub)+'. Партнёр может устанавливать свою цену.']
 ])}</div></div>`,{id:'conditions',tone:'soft'}) +
 split(p,{title:'МСК: продукт для вашего предложения',text:'<p>Две высокие группы, бойлер 10 литров, ручное управление проливом и независимые таймеры. Корпус из нержавеющей стали, чёрные боковые панели из ABS-пластика.</p><p>Рассмотрите машину для ассортимента, клиентов вашей обжарки или собственного арендного парка.</p>',art:'product',action:button('Характеристики и комплектация','../kofemashina/')+textLink('Кофемолка и водоподготовка','../oborudovanie/'),id:'equipment'}) +
 section(`${heading('Вы работаете с клиентом. Мы помогаем с техникой','Для сотрудничества нужен опыт обслуживания кофемашин.')}${responsibility()}`,{id:'support',tone:'soft'}) +
 dataSection('Регион работы — по договорённости','<p>Территорию и возможную эксклюзивность обсуждаем индивидуально. Мы можем передавать обращения из вашего региона; порядок взаимодействия согласуем отдельно.</p><p>Количество обращений и исключительное право на регион не гарантируются автоматически.</p>'+textLink('Обсудить сервисное партнёрство',phone.uri),{id:'service-partners'}) +
 section(`${heading('От первого разговора до поставки')}<ol class="steps"><li><h3>Познакомимся</h3><p>Расскажите о городе, компании и опыте обслуживания техники.</p></li><li><h3>Согласуем условия</h3><p>Закупка, территория, поставка и сервисная ответственность.</p></li><li><h3>Начнём работу</h3><p>Зафиксируем договорённости и организуем поставку.</p></li></ol>`,{id:'start',tone:'soft'}) +
 faq(partner.faq,'Вопросы о партнёрстве') + contact(p,'Обсудим партнёрство в вашем регионе','Для начала достаточно звонка. Расскажите, где работаете и чем занимается ваша компания.')),
};

const serviceFaq = [
  ['Когда начинается гарантия?', 'Гарантия на кофемашину МСК — 1 год с даты покупки. Сохраните документы о приобретении.'],
  ['Где работает сервис?', 'ООО «Кофе-Люкс» обслуживает всю Москву и Московскую область. В других регионах местной сервисной сети пока нет. Порядок обращения и передачи машины согласуйте по телефону до отправки.'],
  ['Есть ли подменная машина?', 'Подменные машины есть. Доступность, срок предоставления и условия согласуем при обращении; автоматическое предоставление не обещаем.'],
  ['Можно ли обратиться в выходные?', 'Сервис работает по будням с 10:00 до 18:00 МСК. В выходные сервисная команда не работает.'],
  ['Что сообщить при обращении?', 'Опишите симптом и место установки. Специалист уточнит, какие данные, документы, фото или видео нужны в вашей ситуации. Серийный номер находится на шильдике под поддоном.'],
  ['Что доступно после гарантии?', 'Техническое обслуживание, ремонт и заказ запчастей. Состав работ, стоимость и сроки согласуем после оценки ситуации.'],
];
const careProducts = [
  ['PUROCAFF #1 · 1000 г', 'Кофейные масла · арт. 1000001'],
  ['PUROCAFF #2 · 500 г', 'Кофейные масла · арт. 1000002'],
  ['PUROCAFF #4 · 900 г', 'Таблетки для кофемолок · арт. 1000004'],
  ['PUROCAFF #5 · 1 л', 'Молочная система · арт. 1000005'],
  ['PUROCAFF #6 · 1400 г', 'Удаление накипи специалистом · арт. 1000006'],
  ['Щётки · 2 шт.', 'Чистка кофейной группы · арт. 1000011'],
];
export const service = {
  title: 'Сервис МСК в Москве и Московской области — гарантия и обслуживание',
  description: 'Гарантия МСК — 1 год с даты покупки. Сервис ООО «Кофе-Люкс»: +7 (999) 807-85-84, будни 10:00–18:00 МСК. Ремонт, обслуживание и запчасти.',
  art: 'service',
  content: decorateService(hero(p, { art: 'service', variant: 'service', title: 'Сервис МСК в Москве и области', intro: 'Гарантийная поддержка, техническое обслуживание и ремонт после гарантии. С вашей машиной работает ООО «Кофе-Люкс».', action: serviceCall() + textLink('Инструкция','#documents'), note: serviceContact.phone.display + ' · Будни, 10:00–18:00 МСК' }) +
    sectionNav([['documents','Инструкция'], ['warranty','Гарантия'], ['process','Обращение'], ['parts','Запчасти'], ['care','Уход']]) +
    section(`${heading('Покупали напрямую или у партнёра?')}<div class="editorial-grid"><div><h3>Напрямую у «Кофе-Люкс»</h3><p>Обслуживаем всю Москву и Московскую область. Для других регионов порядок обращения и передачи машины согласуйте по телефону до отправки.</p>${serviceCall()}</div><div><h3>У партнёра МСК</h3><p>Установку, гарантийное обслуживание и ремонт у своего клиента организует партнёр. Обратитесь к продавцу, указанному в документах покупки.</p>${textLink('Роли в партнёрстве','../partneram/#support')}</div></div>`,{id:'support'}) +
    dataSection('Перед использованием прочитайте инструкцию', `<p>Руководство входит в комплект МСК. Пользуйтесь инструкцией для вашей поставки: в ней описаны первый запуск, работа с машиной и регламент ухода.</p><p>Если документ потерялся или нужен до покупки, позвоните в сервис и сообщите данные машины.</p><div class="actions">${serviceCall('Запросить инструкцию')}</div>${textLink('Сводка характеристик МСК (PDF)', '../documents/msk-specifications.pdf')}<p class="note">Сводка характеристик помогает при выборе и не заменяет руководство по эксплуатации.</p>`, { id: 'documents' }) +
    dataSection('1 год с даты покупки', `<div class="detail-rows"><div><h3>Заводской дефект</h3><p>Бесплатно заменим дефектный узел. Если такая замена невозможна — заменим машину. Причину неисправности определяют после рассмотрения обращения и диагностики.</p></div><div><h3>Ошибки установки или эксплуатации</h3><p>Ремонт оплачивается по стоимости необходимых запчастей и работ. Состав и стоимость согласуем до выполнения.</p></div><div><h3>Выезд и передача оборудования</h3><p>Порядок диагностики, выезда и перевозки согласуем для вашего случая. Условия гарантии и требования к эксплуатации сверяйте по документам вашей поставки.</p></div></div>`, { id: 'warranty' }) +
    section(`${heading('Начните со звонка', 'Специалист уточнит ситуацию и поможет определить следующие действия.')}
    <ol class="steps"><li><h3>Расскажите о машине</h3><p>Назовите адрес установки и опишите, что происходит.</p></li><li><h3>Подготовьте данные</h3><p>По запросу — серийный номер, документ о покупке, фото или видео.</p></li><li><h3>Согласуйте помощь</h3><p>Обсудим диагностику, передачу оборудования и условия работ.</p></li></ol>
    <p class="note">Шильдик с серийным номером находится под поддоном. Осматривайте его только на выключенной и остывшей машине, соблюдая инструкцию.</p>
    <div class="actions">${serviceCall()}<div class="secondary-phone"><span>Дополнительный номер</span>${textLink(phone.display, phone.uri)}</div></div>`, { tone: 'soft', id: 'process' }) +
    section(`<div class="contact-band"><div>${heading('Куда обратиться')}<address>${escape(serviceContact.address)}</address><p>Сервис и склад самовывоза. Перед визитом или отправкой машины обязательно позвоните.</p></div><div><h3>Сервисная команда</h3><a class="display-phone" href="${serviceContact.phone.uri}">${serviceContact.phone.display}</a><p>${serviceContact.hours}</p><p>Работаем по всей Москве и Московской области. Для других регионов порядок передачи машины согласуем отдельно.</p></div></div>`, { id: 'service-address' }) +
    section(`${heading('Поддержка после покупки')}<div class="editorial-grid"><div><h3>Запчасти и ремонт</h3><p>После окончания гарантии доступны техническое обслуживание, ремонт и запчасти. По информации компании, запчасти есть в наличии. Доступность нужной детали и сроки подтвердим при обращении.</p></div><div><h3>Подменное оборудование</h3><p>Подменные машины есть. Возможность предоставления, срок и условия обсудим для вашего случая.</p></div></div>`, { tone: 'soft', id: 'parts' }) +
    split(p, { title: 'Регулярный уход за МСК', text: '<p>Соблюдайте инструкцию для вашей машины и используемых средств. Установку, настройку, ремонт и удаление накипи выполняет квалифицированный специалист.</p>' + list(['После каждого использования — очищайте паровую трубку по инструкции.', 'Ежедневно — обратная промывка рабочих групп по регламенту.', 'Еженедельно — очистка сетки и рассекателя по инструкции; при отсутствии подготовки обратитесь к специалисту.', 'Контролируйте водоподготовку и срок замены картриджа.']), art: 'steam', action: button('О водоподготовке', '../filtr-dlya-vody/', true), id: 'care', tone: 'soft' }) +
    dataSection('Средства для ухода', `${table(careProducts)}<p>PUROCAFF #2, 500 г входит в базовую комплектацию машины. Другие средства и принадлежности можно обсудить при обращении.</p><p class="note">Подбор средства, совместимость и способ применения сверяйте с инструкцией. Цены и наличие уточняйте перед заказом.</p><div class="actions">${serviceCall('Подобрать средство')}</div>`, { id: 'care-products' }) +
    faq(serviceFaq, 'Вопросы о сервисе МСК') +
    dataSection('Обслуживаете кофемашины в своём регионе?', '<p>Приглашаем сервисные компании с опытом обслуживания кофемашин. Партнёрам предоставляем запчасти и консультации. Установку и обслуживание у своих клиентов организует партнёр.</p>' + button('Условия сотрудничества', '../partneram/#support'), { id: 'service-partners', tone: 'soft' }) + contact(p, 'Нужна помощь с кофемашиной?', 'Позвоните в сервис и расскажите, что происходит с машиной.', true, serviceContact)),
};

export const companyRows = [
  ['Наименование', company.legalName], ['Юридический адрес', company.legalAddress], ['Фактический адрес', company.actualAddress],
  ['Телефон', phone.display], ['ИНН', company.inn], ['КПП', company.kpp], ['ОГРН', company.ogrn], ['ОКПО', company.okpo],
  ['ОКВЭД', company.okved], ['Генеральный директор', company.director], ['Банк', company.bankName],
  ['Расчётный счёт', company.settlementAccount], ['Корреспондентский счёт', company.correspondentAccount], ['БИК', company.bik],
];
const warehouse = contacts.places.find(place => place.id === 'pickup-warehouse');
export const contactPage = {
  title: 'Контакты МСК — телефон, график и реквизиты ООО «Кофе-Люкс»',
  description: 'Телефон МСК +7 (985) 764-88-84. Продажи: 12:00–20:00 МСК. Сервис: +7 (999) 807-85-84, будни 10:00–18:00. Адреса и реквизиты компании.',
  content: `<section class="feature-hero contacts-hero dark">
   ${contactPicture('hero', { eager: true, mobile: true })}
   <div class="frame contacts-hero-content"><p class="eyebrow">ООО «Кофе-Люкс»</p><h1>Контакты МСК</h1><p class="lead">Продажи, партнёрство и сервис — выберите тему обращения.</p></div></section>
   <section class="contacts-routing" aria-label="Телефоны отделов"><div class="frame contacts-routing-grid">
    <div><h2>Партнёрство и покупка</h2><a class="contacts-phone" href="${phone.uri}"><span>${phone.display}</span><span class="contacts-phone-icon">${svg('phone',22)}</span></a><p>${hours}</p><div class="actions">${textLink('Условия партнёрам','../partneram/')}${textLink('Выбрать оборудование','../oborudovanie/')}</div></div>
    <div><h2>Сервис и гарантия</h2><a class="contacts-phone" href="${serviceContact.phone.uri}"><span>${serviceContact.phone.display}</span><span class="contacts-phone-icon">${svg('phone',22)}</span></a><p>${serviceContact.hours}</p><div class="actions">${textLink('Как обратиться в сервис','../servis/')}</div></div>
   </div></section>
   <section class="contacts-address soft" id="address"><div class="contacts-address-copy">
    <div>${heading('Адрес компании')}<address>${escape(company.actualAddress)}</address><div class="actions">${button('Открыть в Яндекс Картах', contacts.places[0].searchUrl, true, 'external')}</div></div>
    <div class="contacts-warehouse"><h3>Сервис и склад самовывоза</h3><address>${escape(warehouse.address)}</address><p>${escape(warehouse.visitNote)}</p><div class="contacts-address-links">${textLink('Склад на карте', warehouse.searchUrl)}${textLink('Согласовать самовывоз', phone.uri)}${textLink('Передать машину в сервис', serviceContact.phone.uri)}</div><p class="contacts-visit-note">${svg('info',18)}<span>Время визита в компанию и возможность передачи машины в сервис также согласуйте заранее. Не привозите оборудование без согласования.</span></p></div>
   </div>${contactPicture('moscow', { alt: 'Панорама Москвы: деловой район и набережная', sizes: '(max-width: 900px) 100vw, 50vw' })}</section>
   <section class="contacts-requisites" id="requisites"><div class="frame contacts-requisites-grid"><div class="contacts-requisites-aside">${heading('Реквизиты компании')}${contactPicture('gauge', { alt: 'Крупный план манометра на стальном корпусе кофемашины МСК', sizes: '(max-width: 900px) 100vw, (max-width: 1440px) 28vw, 392px' })}</div><div class="contacts-requisites-data">
   ${groupedTable([['Организация и адреса', companyRows.slice(0,4)], ['Регистрационные данные', companyRows.slice(4,10)], ['Банковские реквизиты', companyRows.slice(10)]])}<div class="actions">
   <a class="button" download href="../${company.card.url}">Скачать карточку предприятия${svg('download',17)}</a>
   <button class="button button--outline" type="button" data-copy="company-rows" hidden>Скопировать реквизиты${svg('copy',17)}</button></div>
   <div class="visually-hidden" id="company-rows">${escape(companyRows.map(([name,value]) => name + ': ' + value).join('\n'))}</div>
   <p role="status" class="copy-status"></p></div></div></section>
   <section class="contacts-help dark" id="contacts">${contactPicture('espresso', { mobile: true })}<div class="frame"><div class="contacts-help-copy">${heading('Поможем с вашим вопросом','Если не уверены, какое направление выбрать, позвоните по общему номеру.')}<a class="display-phone" href="${phone.uri}">${phone.display}</a><p>${hours}</p><div class="actions">${call()}</div></div></div></section>`,
};
