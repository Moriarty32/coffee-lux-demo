async page => {
 const base='__MSK_ORIGIN__',output='__MSK_OUTPUT__',checks=[];
 const check=(pass,label,detail)=>checks.push({pass:!!pass,label,detail});
 await page.emulateMedia({reducedMotion:'reduce'});
 for(const [width,height]of [[1101,1440],[1280,1024],[1800,1200],[2199,1440],[3840,1080]])for(const route of ['','partneram','kofemashina','oborudovanie','servis']){
  await page.setViewportSize({width,height});await page.goto(base+route+(route?'/':''));await page.evaluate(()=>document.fonts.ready);
  for(let slide=0;slide<(route?1:3);slide++){
   if(!route)await page.locator('[data-slide]').nth(slide).click();
   const hero=page.locator(route?'.feature-hero':'.slide:not([inert])'),photo=hero.locator('.hero-panorama img'),copy=hero.locator('.hero-copy');
   await photo.evaluate(e=>e.decode());
   const image=await photo.boundingBox(),text=await copy.boundingBox(),portrait=width/height<=4/3,label=`${route||'home'} / ${slide+1} @ ${width}×${height}`;
   check(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'No horizontal overflow: '+label);
   const source=await photo.evaluate(e=>({loaded:e.complete&&e.naturalWidth>0,fit:getComputedStyle(e).objectFit,url:e.currentSrc}));
   const correctSource=portrait?source.url.includes('-mobile-'):width>=2200?source.url.includes('-wide-'):!source.url.includes('-mobile-')&&!source.url.includes('-wide-');
   check(source.loaded&&source.fit===(portrait?'contain':'cover')&&correctSource,'Correct undistorted art direction: '+label,source);
   check(portrait?image.y>=text.y+text.height-1:image.x<=0&&image.x+image.width>=width-1,'Separate portrait copy / full-width landscape photo: '+label,{image,text});
   await hero.screenshot({path:`${output}/monitor-${route||'home'}-${width}-${slide+1}.png`});
  }
 }
 return {checks};
}
