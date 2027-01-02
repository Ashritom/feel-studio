/* This worker is scoped to /viewer/ ONLY. Studio and legacy recipient links are not controlled. */
importScripts('transit.js');
const CACHE='feel-viewer-4.3.1',PREFIX='feel-viewer-';
const scope=new URL(self.registration.scope);
const files=['./','index.html','viewer.css','viewer.js','transit.js','manifest.webmanifest','icon-192.png','icon-512.png','../assets/feel-wordmark.svg','../assets/feel-icon.svg','../assets/brand.js','../assets/presets.js','../assets/export-fonts.js','../model.js','../renderer.js','../gift-package.js','../gift-export.js'].map(p=>new URL(p,scope).href);
const allow=new Set(files);
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(files.map(url=>new Request(url,{cache:'reload'})))})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);await self.clients.claim();await FEEL_TRANSIT.purge().catch(()=>{})})())});
self.addEventListener('message',e=>{if(e.data?.type==='FEEL_ACTIVATE')self.skipWaiting().catch(()=>{})});
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(u.href===new URL('share',scope).href&&e.request.method==='POST'){
  e.respondWith((async()=>{try{const form=await e.request.formData(),file=form.get('gift');if(!(file instanceof File)||!/\.feel$/i.test(file.name)||file.size<48||file.size>267*1024*1024)throw Error('Unsupported file');const sig=new Uint8Array(await file.slice(0,8).arrayBuffer());if(String.fromCharCode(...sig)!=='FEELPKG1')throw Error('Not a gift');const id=await FEEL_TRANSIT.put(file);return Response.redirect(new URL('?incoming='+id,scope).href,303)}catch{return Response.redirect(new URL('?share-error=1',scope).href,303)}})());return;
 }
 if(e.request.method!=='GET'||u.origin!==scope.origin)return;
 if(e.request.mode==='navigate'&&(u.pathname===scope.pathname||u.pathname===new URL('index.html',scope).pathname)){
  // Serve the shell and its dependencies from the same cache generation, even during an update.
  e.respondWith(caches.open(CACHE).then(c=>c.match(new URL('./',scope).href)).then(r=>r||fetch(e.request)));return
 }
 if(allow.has(u.href))e.respondWith(caches.open(CACHE).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)));
});
