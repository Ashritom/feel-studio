/* Recipient-only FEEL Viewer. Browser files are never uploaded. */
(()=>{
 'use strict';
 const root=document.getElementById('experience'),home=document.getElementById('viewer-home'),card=document.getElementById('viewer-drop'),initial=card.innerHTML,dialog=document.getElementById('viewerDialog'),dialogContent=document.getElementById('viewerDialogContent');
 const P=FEEL_PACKAGE,E=FEEL_EXPORT,TRAN=FEEL_TRANSIT;
 let registration=null,installEvent=null,installed=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true,installUnknown=true,active=false,serial=0,busy=false;
 const $=id=>document.getElementById(id),status=msg=>{const el=$('viewerStatus');if(el)el.textContent=msg};
 const button=(label,fn,primary=true)=>{const b=document.createElement('button');b.type='button';b.className=primary?'viewer-primary':'viewer-text';b.textContent=label;b.onclick=fn;return b};
 const para=text=>{const p=document.createElement('p');p.textContent=text;return p};
 const title=text=>{const h=document.createElement('h1');h.textContent=text;return h};
 function popup(heading,text){dialogContent.replaceChildren();const h=document.createElement('h2');h.textContent=heading;dialogContent.append(h,para(text));dialog.showModal?dialog.showModal():dialog.setAttribute('open','')}
 $('closeViewerDialog').onclick=()=>dialog.close?dialog.close():dialog.removeAttribute('open');
 $('viewerHelp').onclick=()=>popup('Open your gift','Tap Open gift and choose the FEEL attachment. On supported devices, use the attachment’s Open with or Share menu to send it to FEEL Viewer. Your gift stays on this device. An installed Viewer can open downloaded gifts offline after its first setup. If your device asks for a password, use the one shared by the sender.');
 const showInstall=()=>{const b=$('installViewer');if(b)b.hidden=installed||!installEvent};
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e;showInstall()});
 window.addEventListener('appinstalled',()=>{installed=true;installUnknown=false;installEvent=null;showInstall()});
 async function detectInstall(){try{if(!installed&&typeof navigator.getInstalledRelatedApps==='function'){const apps=await navigator.getInstalledRelatedApps();installed=apps.some(x=>x.platform==='webapp');installUnknown=false}}catch{}showInstall()}
 async function requestInstall(){if(installed)return;if(installEvent){const e=installEvent;installEvent=null;showInstall();try{await e.prompt();const result=await e.userChoice;if(result?.outcome==='accepted')installed=true}catch{}showInstall()}}
 function homeScreen(msg=''){
  root.__cleanup?.();root.__cleanup=null;active=false;globalThis.FEEL_SAVE_GIFT=undefined;root.className='';root.removeAttribute('style');root.replaceChildren(home);card.innerHTML=initial;bindHome();status(msg);showInstall();
 }
 function bindHome(){const input=$('giftFile'),open=$('openGift');open.onclick=()=>input.click();input.onchange=()=>{const f=input.files?.[0];input.value='';if(f)receive(f)};$('installViewer').onclick=requestInstall}
 bindHome();showInstall();detectInstall();
 card.addEventListener('dragover',e=>{e.preventDefault();card.classList.add('dragging')});card.addEventListener('dragleave',()=>card.classList.remove('dragging'));card.addEventListener('drop',e=>{e.preventDefault();card.classList.remove('dragging');const f=e.dataTransfer?.files?.[0];if(f)receive(f)});
 async function getRegistration(){
  if(!('serviceWorker'in navigator))return null;
  try{registration=await navigator.serviceWorker.register('sw.js',{scope:'./',updateViaCache:'none'});registration.update().catch(()=>{});return registration}catch{return null}
 }
 const regReady=getRegistration();
 function cardScreen(heading,text){root.className='';root.removeAttribute('style');root.replaceChildren(home);card.replaceChildren(title(heading),para(text));const s=para('');s.id='viewerStatus';s.className='viewer-status';s.setAttribute('role','status');card.append(s);return s}
 async function draw(file,project,encrypted,id,linkPassword=''){
  if(id!==serial)return;const normalized=FEEL.normalize(project);
  const textSize=normalized.title||'FEEL gift';document.title=encrypted?'Private FEEL gift':textSize;active=true;
  globalThis.FEEL_SAVE_GIFT=async()=>{const archive=file|| (await P.pack(normalized,{password:encrypted?linkPassword:''})).blob;const html=await E.makeHTML({archive,project:normalized,encrypted,images:window.FEEL_IMAGES,fonts:window.FEEL_FONT_CSS,css:EXPERIENCE_CSS,renderer:renderExperience.toString(),brand:globalThis.FEEL_BRAND,types:FEEL.keepsakeTypes});E.download(html,encrypted?'private-feel-gift.html':E.safeName(textSize))};
  root.replaceChildren();renderExperience(root,normalized);
 }
 async function unlock(file,id,token=''){
  cardScreen('A private gift','Enter the password shared with you.');
  const form=document.createElement('form'),label=document.createElement('label'),input=document.createElement('input'),submit=button('Open gift',()=>{}),s=$('viewerStatus');
  label.htmlFor='giftPassword';label.textContent='Password';input.id='giftPassword';input.type='password';input.required=true;input.autocomplete='current-password';submit.type='submit';form.append(label,input,submit);card.insertBefore(form,s);card.append(button('Choose another gift',()=>{serial++;homeScreen()},false));
  form.onsubmit=async e=>{e.preventDefault();if(submit.disabled||id!==serial)return;submit.disabled=true;status('Opening…');try{const secret=input.value;const result=token?{project:await FEEL.decode(await FEEL.decryptText(token,secret))}:await P.open(file,secret);input.value='';await draw(file,result.project,true,id,token?secret:'')}catch(err){if(id===serial){status(err.code==='PASSWORD'||token?'Incorrect password or damaged gift.':'This gift could not be opened.');input.value='';submit.disabled=false;input.focus()}}};input.focus();
 }
 function waitForWorker(reg,ms=15000){return new Promise(resolve=>{
  if(reg?.waiting){resolve(reg.waiting);return}let done=false;let worker;
  const finish=x=>{if(done)return;done=true;clearTimeout(timer);reg?.removeEventListener('updatefound',watch);worker?.removeEventListener('statechange',state);resolve(x)};
  const state=()=>{if(reg.waiting)finish(reg.waiting);else if(worker?.state==='redundant')finish(null)};
  const watch=()=>{worker=reg?.installing;worker?.addEventListener('statechange',state);state()};
  const timer=setTimeout(()=>finish(reg?.waiting||null),ms);reg?.addEventListener('updatefound',watch);watch();
 })}
 async function updateAndResume(file,id){
  if(id!==serial)return;const s=$('viewerStatus');status('Preparing update…');const reg=await regReady;
  if(!reg){status('Update unavailable. Open FEEL Viewer online and try again.');return}
  if(!reg.waiting){try{await reg.update()}catch{}}
  const worker=reg.waiting||await waitForWorker(reg);
  if(id!==serial)return;if(!worker){status('No compatible update is available yet. Please try again later.');return}
  try{const handoff=await TRAN.put(file);if(id!==serial){await TRAN.take(handoff);return}const resume=new URL('./',location.href);resume.searchParams.set('incoming',handoff);resume.searchParams.set('updated','1');
   const onChange=()=>{location.replace(resume.href)};navigator.serviceWorker.addEventListener('controllerchange',onChange,{once:true});
   worker.postMessage({type:'FEEL_ACTIVATE'});status('Opening your gift…');
   setTimeout(()=>{if(id===serial&&document.contains(s)){navigator.serviceWorker.removeEventListener('controllerchange',onChange);status('Update is ready. Reopen Viewer to continue.');card.append(button('Continue',()=>location.replace(resume.href)))}},12000);
  }catch{status('Could not retain this gift for the update. Try again with more device storage.')}
 }
 function offerUpdate(file,id,required){
  cardScreen('A quick update',required?'Update FEEL Viewer to open this gift.':'A Viewer update is ready.');
  card.append(button('Update & Open',()=>{if(id!==serial)return;const b=card.querySelector('.viewer-primary');b.disabled=true;updateAndResume(file,id).finally(()=>{if(b.isConnected)b.disabled=false})}),button('Choose another gift',()=>{serial++;homeScreen()},false));
 }
 async function receive(file,afterUpdate=false){
  if(!file)return;const id=++serial;busy=true;active=false;root.__cleanup?.();root.__cleanup=null;globalThis.FEEL_SAVE_GIFT=undefined;cardScreen('Opening your gift…','');
  try{if(!/\.feel$/i.test(file.name||''))throw Error('Please choose a .feel gift file.');const info=await P.inspect(file);if(id!==serial)return;
   if(!afterUpdate&&registration?.waiting&&navigator.serviceWorker.controller){offerUpdate(file,id,false);return}
   if(info.encrypted){unlock(file,id);return}
   const result=await P.open(file);if(id!==serial)return;await draw(file,result.project,false,id);
  }catch(e){if(id!==serial)return;if(e.code==='UPDATE'&&afterUpdate){homeScreen('This gift needs a newer Viewer that is not available yet. Ask the sender to share a compatible gift.')}else if(e.code==='UPDATE'){
    offerUpdate(file,id,true);
   }else{homeScreen(e.message||'This gift could not be opened. Ask the sender to share it again.')}
  }finally{if(id===serial)busy=false}
 }
 async function openLink(token){
  const id=++serial;busy=true;cardScreen('Opening your gift…','');
  try{if(token.startsWith('e.')){await unlock(null,id,token);return}await draw(null,await FEEL.decode(token),false,id)}catch{if(id===serial)homeScreen('This gift link could not be opened. Ask the sender to share it again.')}finally{if(id===serial)busy=false}
 }
 window.addEventListener('hashchange',()=>location.reload());
 // File Handling API receives only files explicitly opened by the recipient.
 if('launchQueue'in window)window.launchQueue.setConsumer(async params=>{try{const h=params.files?.[0];if(h)await receive(await h.getFile())}catch{homeScreen('Could not open the attachment. Try opening it again.')}});
 (async()=>{try{const u=new URL(location.href),incoming=u.searchParams.get('incoming'),token=u.hash.startsWith('#feel=')?u.hash.slice(6):'';if(token){await openLink(token)}else if(incoming){history.replaceState(null,'',u.pathname);const file=await TRAN.take(incoming);if(file&&!active&&!busy)await receive(file,u.searchParams.has('updated'));else if(!file&&!active&&!busy)homeScreen('Gift not found. Please open the attachment again.')}else if(u.searchParams.has('share-error')){history.replaceState(null,'',u.pathname);homeScreen('That attachment is not a supported FEEL gift.')}await TRAN.purge()}catch{if(!active&&!busy)homeScreen('Open the downloaded gift to continue.')}})();
 globalThis.FEEL_BRAND?.ready();
 // No repeated update notices for compatible gifts. A prepared new worker may activate
 // only after the old installation closes, or from the explicit Update & Open action.
})();
