async page => {
 const base='__MSK_ORIGIN__',checks=[];const check=(pass,label,detail)=>checks.push({pass:!!pass,label,detail});
 await page.setViewportSize({width:1440,height:900});await page.goto(base);
 for(let i=0;i<3;i++){await page.locator('[data-slide]').nth(i).click();check(await page.locator('[data-carousel]').getAttribute('data-active-slide')===String(i+1),'Manual slide '+(i+1));}
 await page.locator('[data-carousel-next]').click();check(await page.locator('[data-carousel]').getAttribute('data-active-slide')==='1','Last slide wraps to first');
 check(await page.locator('.slide[inert]').evaluateAll(es=>es.every(e=>{const target=e.querySelector('a');target.focus();return document.activeElement!==target})),'Hidden slides cannot receive focus');
 check(await page.locator('[data-carousel]').getAttribute('data-playback')==='paused','Reduced-motion starts paused');
 const context=await page.context().browser().newContext({viewport:{width:1440,height:900},reducedMotion:'no-preference'});const live=await context.newPage();await live.goto(base);await live.mouse.move(0,0);
 await live.waitForTimeout(5400);check(await live.locator('[data-carousel]').getAttribute('data-active-slide')==='2','Auto advances after five seconds');
 await live.locator('.slide:not([inert]) a').first().focus();const reading=await live.locator('[data-carousel]').getAttribute('data-active-slide');await live.waitForTimeout(5400);check(await live.locator('[data-carousel]').getAttribute('data-active-slide')===reading&&await live.locator('[data-carousel]').getAttribute('data-playback')==='paused','Keyboard focus pauses reading');
 await live.locator('.slide-pause').click();await live.mouse.move(0,0);await live.waitForTimeout(5400);check(await live.locator('[data-carousel]').getAttribute('data-active-slide')!==reading,'Explicit resume restarts rotation');
 await live.reload();await live.mouse.move(500,350);const hovered=await live.locator('[data-carousel]').getAttribute('data-active-slide');await live.waitForTimeout(5400);check(await live.locator('[data-carousel]').getAttribute('data-active-slide')===hovered,'Hover holds current slide');await context.close();
 return {checks};
}
