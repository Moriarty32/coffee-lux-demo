async page => {
 const base='__MSK_ORIGIN__',output='__MSK_OUTPUT__',checks=[];
 const check=(pass,label,detail)=>checks.push({pass:!!pass,label,detail});
 const routes=['','partneram','kofemashina','oborudovanie','servis','kontakty','kofemolka','filtr-dlya-vody','cookies','politika-konfidencialnosti','soglasie-na-obrabotku-personalnyh-dannyh','pravovaya-informatsiya','404.html'];
 const target=route=>new URL(route+(route&&!route.endsWith('.html')?'/':''),base).href;
 for(const width of [390,1440])for(const route of routes){
  await page.setViewportSize({width,height:width===390?844:900});await page.goto(target(route));await page.evaluate(()=>document.fonts.ready);
  const mobile=width===390,outer=page.locator('.mobile-nav');
  if(mobile)await outer.locator(':scope > summary').click();
  const menu=page.locator(mobile?'.mobile-nav .equipment-nav':'.primary-nav .equipment-nav'),trigger=menu.locator(':scope > summary'),links=menu.locator('.equipment-menu a');
  check(!(await menu.evaluate(e=>e.open))&&!(await links.first().isVisible()),`Closed submenu hides links: ${route||'home'} @ ${width}`);
  await trigger.focus();await page.keyboard.press('Enter');
  check(await menu.evaluate(e=>e.open)&&(await links.count())===3&&await links.last().isVisible(),`Enter opens three categories: ${route||'home'} @ ${width}`);
  const urls=await links.evaluateAll(es=>es.map(e=>new URL(e.href).pathname));
  check(['oborudovanie','kofemolka','filtr-dlya-vody'].every((name,i)=>urls[i].endsWith('/'+name+'/')),`Category destinations: ${route||'home'} @ ${width}`,urls);
  const rect=await menu.locator('.equipment-menu').boundingBox();check(rect.x>=0&&rect.x+rect.width<=width+.5,`Submenu inside viewport: ${route||'home'} @ ${width}`,rect);
  if(route===''||route==='kofemolka'||route==='filtr-dlya-vody')await page.screenshot({path:`${output}/menu-${route||'home'}-${width}.png`});
  await page.keyboard.press('Escape');
  check(!(await menu.evaluate(e=>e.open))&&await trigger.evaluate(e=>e===document.activeElement)&&(!mobile||await outer.evaluate(e=>e.open)),`Escape closes inner menu and restores focus: ${route||'home'} @ ${width}`);
  await page.keyboard.press('ArrowDown');
  check(await links.first().evaluate(e=>e===document.activeElement),`ArrowDown focuses first category: ${route||'home'} @ ${width}`);
  await page.keyboard.press('Tab');check(await links.nth(1).evaluate(e=>e===document.activeElement),`Tab reaches grinder: ${route||'home'} @ ${width}`);
  await page.keyboard.press('Tab');check(await links.nth(2).evaluate(e=>e===document.activeElement),`Tab reaches filters: ${route||'home'} @ ${width}`);
  await page.keyboard.press('Tab');await page.waitForTimeout(40);
  check(!(await menu.evaluate(e=>e.open)),`Focus leaving closes submenu: ${route||'home'} @ ${width}`);
  if(mobile){await page.keyboard.press('Escape');check(!(await outer.evaluate(e=>e.open)),`Second Escape closes mobile navigation: ${route||'home'}`);}
 }
 // Pointer users can cross the gap from the trigger to the panel without losing it.
 await page.setViewportSize({width:1440,height:900});await page.goto(base);await page.emulateMedia({reducedMotion:'no-preference'});
 const desktop=page.locator('.primary-nav .equipment-nav'),trigger=desktop.locator(':scope > summary');
 await trigger.hover();await page.waitForTimeout(160);check(await desktop.evaluate(e=>e.open),'Desktop hover opens submenu');
 await desktop.locator('a').last().hover();await page.waitForTimeout(200);check(await desktop.evaluate(e=>e.open),'Panel remains open while pointer crosses into links');
 check(await desktop.locator('.equipment-menu-inner').evaluate(e=>getComputedStyle(e).animationName==='equipment-reveal'),'Opening uses the authored reveal animation');
 await page.mouse.click(10,700);check(!(await desktop.evaluate(e=>e.open)),'Click outside closes submenu');
 await page.emulateMedia({reducedMotion:'reduce'});await trigger.focus();await page.keyboard.press('Enter');
 check(await desktop.locator('.equipment-menu-inner').evaluate(e=>getComputedStyle(e).animationName==='none'),'Reduced motion removes animation');
 await page.keyboard.press('Escape');
 // Verify actual page transitions and the selected category on both accessory pages.
 for(const route of ['kofemolka','filtr-dlya-vody']){
  await page.goto(base);await page.locator('.primary-nav .equipment-nav > summary').focus();await page.keyboard.press('Enter');await page.locator(`.primary-nav .equipment-menu a[href$="${route}/"]`).click();
  check(new URL(page.url()).pathname.endsWith('/'+route+'/')&&await page.locator('.primary-nav .equipment-menu a[aria-current="page"]').count()===1&&await page.locator('.primary-nav .equipment-nav > summary').getAttribute('class')==='nav-parent','Navigate to '+route+' and keep parent/category active');
 }
 // Native disclosure remains useful when the script is unavailable.
 const plainContext=await page.context().browser().newContext({javaScriptEnabled:false,viewport:{width:1440,height:900}}),plain=await plainContext.newPage();await plain.goto(base);await plain.locator('.primary-nav .equipment-nav > summary').click();
 check(await plain.locator('.primary-nav .equipment-menu a').last().isVisible(),'No-JS disclosure exposes category links');await plainContext.close();
 // Touch interaction is emulation, not a physical-device claim.
 const touchContext=await page.context().browser().newContext({viewport:{width:390,height:844},hasTouch:true,...(page.context().browser().browserType().name()==='chromium'?{isMobile:true}:{})}),touch=await touchContext.newPage();await touch.goto(base);await touch.locator('.mobile-nav > summary').tap();await touch.locator('.mobile-nav .equipment-nav > summary').tap();await touch.locator('.mobile-nav .equipment-menu a[href$="filtr-dlya-vody/"]').tap();
 await touch.waitForURL('**/filtr-dlya-vody/');check(new URL(touch.url()).pathname.endsWith('/filtr-dlya-vody/'),'Touch opens nested menu and follows filters link');await touchContext.close();
 // Auto-rotation must wait while a visitor reads the dropdown.
 await page.setViewportSize({width:1440,height:900});await page.emulateMedia({reducedMotion:'no-preference'});await page.goto(base);await page.mouse.move(5,5);await page.locator('.primary-nav .equipment-nav > summary').focus();await page.keyboard.press('Enter');const active=await page.locator('[data-carousel]').getAttribute('data-active-slide');await page.waitForTimeout(5400);
 check(await page.locator('[data-carousel]').getAttribute('data-active-slide')===active,'Reading the dropdown pauses the carousel');await page.keyboard.press('Escape');await page.waitForTimeout(5400);
 check(await page.locator('[data-carousel]').getAttribute('data-active-slide')!==active,'Carousel resumes its five-second schedule after dropdown closes');
 await page.emulateMedia({reducedMotion:'reduce'});
 return {checks};
}
