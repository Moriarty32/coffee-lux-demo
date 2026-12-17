async page => {
 const base='__MSK_ORIGIN__',output='__MSK_OUTPUT__',checks=[];
 const check=(pass,label,detail)=>checks.push({pass:!!pass,label,detail});
 const routes=['','partneram','kofemashina','oborudovanie','servis','kontakty','kofemolka','filtr-dlya-vody','cookies','politika-konfidencialnosti','soglasie-na-obrabotku-personalnyh-dannyh','pravovaya-informatsiya','404.html'];
 for(const width of [390,1440])for(const route of routes){
  await page.setViewportSize({width,height:width===390?844:900});await page.goto(new URL(route+(route&&!route.endsWith('.html')?'/':''),base).href);
  for(const [index,detail] of (await page.locator('.faq details').all()).entries()){
   await detail.locator('summary').focus();await page.keyboard.press('Enter');check(await detail.evaluate(e=>e.open)&&await detail.locator('p').isVisible(),`FAQ ${route} ${index+1} @ ${width}`);
   await page.keyboard.press('Space');check(await detail.evaluate(e=>!e.open),`FAQ close ${route} ${index+1} @ ${width}`);
  }
  for(const link of await page.locator('.section-nav a').all()){
   const href=await link.getAttribute('href');await link.click();check(await page.evaluate(()=>location.hash)===href&&await page.locator(href).count()===1,`Anchor ${route} ${href} @ ${width}`);
  }
  if(width===390){const menu=page.locator('.mobile-nav');await menu.locator(':scope > summary').click();check(await menu.evaluate(e=>e.open),`Menu opens ${route}`);await page.keyboard.press('Escape');check(await menu.evaluate(e=>!e.open)&&await menu.locator(':scope > summary').evaluate(e=>e===document.activeElement),`Menu Escape restores focus ${route}`);}
  const gallery=page.locator('[data-gallery]');
  if(await gallery.count()){
   const views=await gallery.locator('[data-view]').all();
   for(let index=0;index<views.length;index++){
    await views[index].focus();await page.keyboard.press('Enter');await page.waitForFunction(i=>document.querySelectorAll('[data-view]')[i].getAttribute('aria-current')==='true',index);
    check(await gallery.locator('.gallery-main img').evaluate(e=>e.complete&&e.naturalWidth>0)&&await gallery.locator('[data-view-caption]').textContent()===await views[index].getAttribute('data-alt'),`Gallery ${route} view ${index+1} @ ${width}`);
   }
   await gallery.locator('[data-zoom]').click();await page.waitForSelector('dialog[open]');const dialog=gallery.locator('dialog');
   for(let i=0;i<6;i++)await page.keyboard.press('Tab');check(await dialog.evaluate(e=>e.contains(document.activeElement)),`Lightbox focus trap ${route} @ ${width}`);
   await page.keyboard.press('ArrowRight');await page.waitForFunction(()=>document.querySelectorAll('[data-view]')[0].getAttribute('aria-current')==='true');
   await page.keyboard.press('ArrowLeft');await page.waitForFunction(count=>document.querySelectorAll('[data-view]')[count-1].getAttribute('aria-current')==='true',views.length);
   check(await dialog.evaluate(e=>e.open),`Lightbox arrows ${route} @ ${width}`);await page.keyboard.press('Escape');check(await dialog.evaluate(e=>!e.open)&&await gallery.locator('[data-zoom]').evaluate(e=>e===document.activeElement),`Lightbox Escape restores focus ${route} @ ${width}`);
  }
 }
 await page.goto(new URL('kontakty/',base).href);if(page.context().browser().browserType().name()==='chromium') await page.context().grantPermissions(['clipboard-read','clipboard-write']);
 else await page.evaluate(()=>{let value='';Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async text=>{value=text},readText:async()=>value}})});
 const expected=await page.locator('#company-rows').textContent();await page.locator('[data-copy]').click();const copied=await page.evaluate(()=>navigator.clipboard.readText());
 check(copied===expected.trim()&&copied.includes('БИК: 044525411')&&copied.includes('40702810300120011756'),'Clipboard exact text and leading zeros');
 await page.evaluate(()=>{const field=document.createElement('textarea');field.id='audit-paste';document.body.append(field)});await page.locator('#audit-paste').fill(copied);check(await page.locator('#audit-paste').inputValue()===copied,'Paste into a clean field');await page.locator('#audit-paste').evaluate(e=>e.remove());
 await page.evaluate(()=>{Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async()=>{throw new DOMException('Denied','NotAllowedError')}}})});await page.locator('[data-copy]').click();check((await page.locator('.copy-status').textContent()).includes('Не удалось'),'Clipboard denied displays failure');
 const documents=[['documents/msk-specifications.pdf','application/pdf','%PDF-'],['documents/kofe-lux-company-card.txt','text/plain','КАРТОЧКА']];
 for(const [file,mime,signature]of documents){const response=await page.request.get(new URL(file,base).href);const content=await response.body();check(response.status()===200&&response.headers()['content-type'].includes(mime)&&content.toString('utf8').includes(signature),'Document '+file,{status:response.status(),type:response.headers()['content-type']});}
 await page.goto(new URL('servis/',base).href);check(await page.locator('.feature-hero a[href="tel:+79998078584"]').count()>0&&await page.locator('#contacts a[href="tel:+79998078584"]').count()>0,'Service CTAs use service number');
 await page.goto(new URL('kontakty/',base).href);const maps=await page.locator('a[href*="yandex.ru/maps"]').evaluateAll(es=>es.map(e=>new URL(e.href).searchParams.get('text')));check(maps.some(s=>s.includes('1905 года')&&s.includes('19'))&&maps.some(s=>s.includes('Самаринская')&&s.includes('1')),'Map queries match office and warehouse');
 const missing=await page.goto(new URL('missing/deep/address/',base).href);check(missing.status()===404&&await page.locator('base').getAttribute('href')==='/coffee-lux-demo/','Nested 404 keeps project base');await page.getByRole('link',{name:'На главную',exact:true}).click();await page.waitForURL(base);check(page.url()===base&&(await page.locator('h1').textContent()).includes('Кофемашины МСК'),'404 recovery returns to current home page');
 await page.goto(base);await page.locator('a[href$="partneram/"]').first().click();await page.reload();check((await page.locator('h1').textContent()).includes('дилеров'),'Direct nested route and reload');await page.goBack();check(new URL(page.url()).pathname===new URL(base).pathname,'Back returns to homepage');
 const plainContext=await page.context().browser().newContext({viewport:{width:390,height:844},javaScriptEnabled:false});const plain=await plainContext.newPage();await plain.goto(new URL('kofemashina/',base).href);await plain.locator('.faq summary').first().click();check(await plain.locator('.faq details').first().evaluate(e=>e.open)&&await plain.locator('[data-view]').count()===8,'No-JS FAQ and gallery file links');await plainContext.close();
 return {checks};
}
