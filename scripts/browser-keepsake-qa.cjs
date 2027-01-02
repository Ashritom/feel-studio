/* Optional Chromium layout/motion QA; run after installing Playwright and Chromium.
   npm install --no-save --no-package-lock playwright@1.62.1
   npx playwright install chromium
   node scripts/browser-keepsake-qa.cjs */
const { chromium }=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),{pathToFileURL}=require('node:url'),{execFileSync}=require('node:child_process');
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'feel-visual-qa-')),review=path.join(dir,'review.html');
execFileSync(process.execPath,[path.join(__dirname,'build-keepsake-qa.cjs'),review]);
(async()=>{const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});try{
 for(const [name,width,height] of [['desktop',1280,900],['phone',390,844],['small-phone',320,568],['landscape',844,390]]){
  const page=await browser.newPage({viewport:{width,height}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(pathToFileURL(review).href);await page.waitForSelector('.xp-single-keepsake');await page.waitForTimeout(500);
  const cake=page.locator('.xp-single-keepsake').filter({hasText:'Birthday wish'}).first();await cake.scrollIntoViewIfNeeded();
  const geometry=await cake.evaluate(el=>{const a=el.querySelector('.xp-candle-object').getBoundingClientRect(),f=el.querySelector('.xp-candle-flame').getBoundingClientRect();return {wickX:a.x+a.width*.5315,wickY:a.y+a.height*.102,flameX:f.x+f.width*.5,flameY:f.bottom,flameHeight:f.height}});
  assert.ok(geometry.flameHeight>5&&Math.abs(geometry.flameY-geometry.wickY)<4&&Math.abs(geometry.flameX-geometry.wickX)<5,'birthday flame must sit on wick');
  const sky=page.locator('.xp-single-keepsake').filter({hasText:'Constellation'}).first();await sky.locator('.xp-keepsake-preview-action').click();
  const modal=page.locator('.xp-gift-modal');await modal.locator('.xp-sky-board').waitFor();await page.waitForTimeout(450);
  const skyStats=await modal.evaluate(m=>{const b=m.querySelector('.xp-sky-board').getBoundingClientRect(),c=m.querySelector('.xp-sky-controls').getBoundingClientRect(),a=[...m.querySelectorAll('button')].find(x=>x.textContent==='Connect a star').getBoundingClientRect();return {boardBottom:b.bottom,controlsTop:c.top,controlsBottom:c.bottom,actionTop:a.top}});
  assert.ok(skyStats.boardBottom<=skyStats.controlsTop+1&&skyStats.controlsBottom<=skyStats.actionTop+1,'constellation artwork and controls must not overlap');
  const stars=modal.locator('.xp-sky-controls button'),n=await stars.count();assert.equal(n,3);
  for(let i=0;i<n;i++){await stars.nth(i).click();assert.equal(await modal.locator('.xp-sky-controls button.connected').count(),i+1)}
  await modal.getByRole('button',{name:'Return keepsake'}).click();
  const plane=page.locator('.xp-single-keepsake').filter({hasText:'Paper plane'}).first();await plane.locator('.xp-keepsake-preview-action').click();
  await page.locator('.xp-special-plane .xp-plane-flight').waitFor();
  const samples=await page.evaluate(async()=>{const stage=document.querySelector('.xp-special-plane'),plane=stage.querySelector('.xp-plane-flight'),points=[];for(let i=0;i<22;i++){await new Promise(r=>setTimeout(r,105));if(stage.hidden)break;const p=plane.getBoundingClientRect(),s=stage.getBoundingClientRect(),matrix=new DOMMatrix(getComputedStyle(plane).transform);points.push({x:p.x+p.width/2,y:p.y+p.height/2,angle:Math.atan2(matrix.b,matrix.a)*180/Math.PI-32,inside:p.left>=s.left-1&&p.right<=s.right+1&&p.top>=s.top-1&&p.bottom<=s.bottom+1})}return points});
  assert.ok(samples.length>=15,'sample a substantial part of the flight');let minDot=1;
  for(let i=1;i<samples.length-1;i++){const a=samples[i-1],b=samples[i],c=samples[i+1],dx=c.x-a.x,dy=c.y-a.y,angle=b.angle*Math.PI/180;minDot=Math.min(minDot,(dx*Math.cos(angle)+dy*Math.sin(angle))/Math.hypot(dx,dy));assert.ok(b.inside,'plane should not clip')}
  assert.ok(minDot>.94,'plane must point in flight direction, dot='+minDot);
  await page.locator('.xp-plane-message').waitFor({timeout:6000});await modal.getByRole('button',{name:'Return keepsake'}).click();assert.deepEqual(errors,[]);
  // The full control audit is performed with system reduced motion, so every completed flow is deterministic.
  await page.emulateMedia({reducedMotion:'reduce'});await page.locator('#reset').click();
  if(name!=='desktop')await page.locator('#mobile').click();
  const cards=page.locator('.xp-single-keepsake'),cardCount=await cards.count();assert.equal(cardCount,22);
  for(let i=0;i<cardCount;i++){
   const card=cards.nth(i),label=(await card.locator('.xp-gift-heading').textContent()).trim();
   await card.locator('.xp-keepsake-preview-action').click();await modal.waitFor();
   const action=modal.locator('.xp-gift-focus-body .xp-button:visible:not([disabled])');
   let count=0;
   while(!(await modal.getByRole('button',{name:'Return keepsake',exact:true}).isVisible())&&count++<25){
    const buttons=await action.all();let next=null;
    for(const b of buttons){const title=(await b.textContent()).trim();if(title&&title!=='★'&&title!=='Return keepsake'){next=b;break}}
    assert.ok(next,label+' requires a visible enabled primary action');await next.click();
   }
   const back=modal.getByRole('button',{name:'Return keepsake',exact:true});assert.ok(await back.isVisible(),label+' must reach Return');
   if(await modal.locator('.xp-ticket-print').count()){
    const bounds=await modal.locator('.xp-ticket-print').evaluate(e=>{const b=e.getBoundingClientRect(),a=e.closest('.xp-ticket-object').getBoundingClientRect();return {ok:b.left>=a.left+a.width*.10&&b.right<=a.left+a.width*.71&&b.top>=a.top+a.height*.12&&b.bottom<=a.top+a.height*.89,h:e.clientHeight,sh:e.scrollHeight}});
    assert.ok(bounds.ok,label+' text area remains inside ticket paper');
    const text=await modal.locator('.xp-ticket-print p').textContent();assert.equal(await modal.locator('.xp-ticket-result').textContent(),text);
   }
   const spacing=await modal.locator('.xp-gift-focus-body').evaluate(body=>{const nodes=[...body.children].filter(e=>e.getClientRects().length&&getComputedStyle(e).display!=='none');const boxes=nodes.map(e=>e.getBoundingClientRect());return boxes.every((b,i)=>i===0||b.top>=boxes[i-1].bottom-2)});
   assert.ok(spacing,label+' body sections must not overlap');await back.click();
  }
  await page.close();console.log(name+': wick, constellation, flight and 22 complete keepsake control flows passed');
 }
}finally{await browser.close();fs.rmSync(dir,{recursive:true,force:true})}})().catch(e=>{console.error(e);process.exitCode=1});
