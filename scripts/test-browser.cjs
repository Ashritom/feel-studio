/* Optional real-browser smoke tests, using an installed Playwright Chromium/Chrome.
   Run: node scripts/test-browser.cjs
   Set FEEL_CHROMIUM_PATH to your installed Chromium/Chrome binary if needed.
   These tests do not simulate real WhatsApp or OS file associations. */
const assert=require('node:assert/strict'),fs=require('node:fs/promises'),path=require('node:path'),os=require('node:os'),http=require('node:http');const M=require('../model'),P=require('../gift-package');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'..'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webmanifest':'application/manifest+json','.png':'image/png','.svg':'image/svg+xml','.ttf':'font/ttf'};
(async()=>{
 const dir=await fs.mkdtemp(path.join(os.tmpdir(),'feel43-browser-'));let server,browser;
 try{
  server=http.createServer(async(req,res)=>{try{const p=new URL(req.url,'http://localhost').pathname;if(!p.startsWith('/stage/'))throw Error();let name=p.slice(7);if(!name||name.endsWith('/'))name+='index.html';const file=path.resolve(root,name);if(!file.startsWith(root+path.sep))throw Error();const b=await fs.readFile(file);res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b)}catch{res.writeHead(404);res.end('Not found')}});
  await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port+'/stage/';
  const opts={headless:true};if(process.env.FEEL_CHROMIUM_PATH)opts.executablePath=process.env.FEEL_CHROMIUM_PATH;browser=await chromium.launch(opts);
  const bouquet=M.template('living-bouquet'),plain=await P.pack(bouquet),secret=await P.pack(bouquet,{password:'test-password'});const plainFile=path.join(dir,'gift.feel'),privateFile=path.join(dir,'private.feel');await fs.writeFile(plainFile,Buffer.from(await plain.blob.arrayBuffer()));await fs.writeFile(privateFile,Buffer.from(await secret.blob.arrayBuffer()));
  const token=await M.encode(bouquet);
  for(const size of [{width:1366,height:850},{width:390,height:844},{width:320,height:640}]){
   const context=await browser.newContext({viewport:size,reducedMotion:'reduce',acceptDownloads:true});await context.addInitScript(()=>localStorage.setItem('feel.tour.v20','1'));
   const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.goto(base+'index.html');await page.locator('#feel-intro').waitFor({state:'hidden'});await page.locator('#publishBtn').click();await page.getByText('More options',{exact:true}).waitFor();await page.getByText('More options',{exact:true}).click();
   const dl=page.waitForEvent('download');await page.getByRole('button',{name:'Download FEEL gift',exact:true}).click();assert.ok((await dl).suggestedFilename().endsWith('.feel'));
   await page.goto(base+'viewer/');await page.locator('#feel-intro').waitFor({state:'hidden'});await page.locator('#giftFile').setInputFiles(plainFile);await page.locator('.xp-floral-stem').first().waitFor();assert.equal(await page.locator('.xp-floral-stem').count(),5);
   await page.goto(base+'viewer/');await page.locator('#feel-intro').waitFor({state:'hidden'});await page.locator('#giftFile').setInputFiles(privateFile);await page.locator('#giftPassword').fill('wrong-password');await page.getByRole('button',{name:'Open gift',exact:true}).click();await page.getByText('Incorrect password or damaged gift.').waitFor();await page.locator('#giftPassword').fill('test-password');await page.getByRole('button',{name:'Open gift',exact:true}).click();await page.locator('.xp-floral-stem').first().waitFor();
   await page.goto(base+'viewer/#feel='+token);await page.locator('.xp-floral-stem').first().waitFor();
   await page.goto(base+'view.html#feel='+token);await page.locator('.xp-floral-stem').first().waitFor();
   await page.goto(base+'viewer/');await page.evaluate(async()=>{await navigator.serviceWorker.ready;for(let i=0;i<100&&!navigator.serviceWorker.controller;i++)await new Promise(r=>setTimeout(r,100));if(!navigator.serviceWorker.controller)throw Error('Viewer not controlled')});await context.setOffline(true);await page.reload();await page.locator('#giftFile').setInputFiles(plainFile);await page.locator('.xp-floral-stem').first().waitFor();await context.setOffline(false);
   assert.deepEqual(errors,[]);console.log('Real Chromium viewport pass:',size.width,size.height);await context.close();
  }
 }finally{await browser?.close();if(server)await new Promise(r=>server.close(r));await fs.rm(dir,{recursive:true,force:true})}
})().catch(e=>{console.error(e);process.exitCode=1});
