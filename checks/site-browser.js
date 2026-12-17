async page => {
 const base='__MSK_ORIGIN__',output='__MSK_OUTPUT__',checks=[],results=[],errors=[],badResponses=[];
 const check=(pass,label,detail)=>checks.push({pass:!!pass,label,detail});
 const routes=['','partneram','kofemashina','oborudovanie','servis','kontakty','kofemolka','filtr-dlya-vody','cookies','politika-konfidencialnosti','soglasie-na-obrabotku-personalnyh-dannyh','pravovaya-informatsiya','404.html'];
 const widths=[320,360,390,430,768,1024,1280,1440,1920];
 page.on('pageerror',e=>errors.push(String(e)));page.on('response',r=>{if(r.status()>=400)badResponses.push({status:r.status(),url:r.url()});});
 for(const width of widths)for(const route of routes){
  await page.setViewportSize({width,height:width===768?1024:width<600?844:900});const response=await page.goto(new URL(route+(route&&!route.endsWith('.html')?'/':''),base).href);await page.evaluate(()=>document.fonts.ready);
  for(const img of await page.locator('main img').all()){if(await img.isVisible())await img.scrollIntoViewIfNeeded();try{await img.evaluate(async e=>{e.loading='eager';await e.decode()});}catch{}}
  await page.evaluate(()=>scrollTo(0,0));
  const data=await page.evaluate(({route,status})=>{
   const style=selector=>{const e=document.querySelector(selector);if(!e)return null;const r=e.getBoundingClientRect(),s=getComputedStyle(e);return {x:r.x,width:r.width,height:r.height,font:s.fontSize,line:s.lineHeight,padding:s.padding,gap:s.gap};};
   return {route:route||'home',status,width:innerWidth,height:innerHeight,pageHeight:document.documentElement.scrollHeight,overflow:document.documentElement.scrollWidth>innerWidth,visibleBounds:[...document.querySelectorAll('main :is(h1,h2,h3,p,a,table,img)')].filter(e=>e.checkVisibility?e.checkVisibility():e.getBoundingClientRect().width>0).filter(e=>{const r=e.getBoundingClientRect();return r.width&&(r.left<-.5||r.right>innerWidth+.5)}).map(e=>({tag:e.tagName,text:e.textContent.slice(0,60)})),images:[...document.querySelectorAll('main img')].every(e=>e.complete&&e.naturalWidth>0),h1:document.querySelectorAll('h1').length,wrappedAnchorLabels:[...document.querySelectorAll('.section-nav a')].filter(e=>{const n=[...e.childNodes].find(n=>n.nodeType===3&&n.textContent.trim());if(!n)return false;const range=document.createRange();range.selectNodeContents(n);return range.getClientRects().length>1}).map(e=>e.textContent.trim()),toplineIcons:document.querySelectorAll('.topline svg').length,header:style('.header-main'),button:style('.header-main>.button'),footer:style('.site-footer'),faq:style('.faq summary'),contact:style('#contacts h2'),font:document.fonts.check('16px Manrope')};
  },{route,status:response.status()});
  check([200,304].includes(response.status())&&!data.overflow&&!data.visibleBounds.length&&data.images&&data.h1===1&&data.toplineIcons===2&&!(route==='kofemashina'&&width<=430&&data.wrappedAnchorLabels.length),`${route||'home'} @ ${width}`,data);results.push(data);
  await page.screenshot({path:`${output}/final-${route||'home'}-${width}.png`,fullPage:true});
 }
 for(const width of widths){
  const cases=results.filter(result=>result.width===width),first=cases[0];
  for(const item of cases)for(const component of ['header','button','footer'])check(Math.abs(item[component].height-first[component].height)<.1,`Shared ${component}: ${item.route} @ ${width}`,{expected:first[component],actual:item[component]});
 }
 check(!errors.length,'No JavaScript exceptions',errors);check(!badResponses.length,'No failed HTTP requests',badResponses);
 return {checks,results,errors,badResponses,environment:await page.evaluate(()=>({ua:navigator.userAgent,dpr:devicePixelRatio,language:navigator.language,scale:visualViewport.scale}))};
}
