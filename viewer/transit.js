/* Short-lived, local handoff for operating-system shares and safe Viewer reloads. */
(function(root){
 'use strict';
 const DB='feel.viewer.transit.v1',STORE='handoff',TTL=30*60*1000;
 const database=()=>new Promise((resolve,reject)=>{const r=indexedDB.open(DB,1);r.onupgradeneeded=()=>r.result.createObjectStore(STORE,{keyPath:'id'});r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});
 async function transaction(mode,fn){const db=await database();return new Promise((resolve,reject)=>{const t=db.transaction(STORE,mode),s=t.objectStore(STORE);let result;try{result=fn(s)}catch(e){db.close();reject(e);return}t.oncomplete=()=>{db.close();resolve(result?.result)};t.onerror=t.onabort=()=>{db.close();reject(t.error||Error('Could not retain gift.'))}})}
 async function purge(){const now=Date.now();await transaction('readwrite',s=>{const req=s.openCursor();req.onsuccess=()=>{const c=req.result;if(c){if(c.value.expires<=now)c.delete();c.continue()}}})}
 async function put(file){await purge();const id=crypto.randomUUID();await transaction('readwrite',s=>s.put({id,blob:file,name:file.name||'gift.feel',expires:Date.now()+TTL}));return id}
 async function take(id){if(!/^[0-9a-f-]{36}$/i.test(id||''))return null;const value=await transaction('readwrite',s=>{const request=s.get(id);request.onsuccess=()=>s.delete(id);return request});if(!value||value.expires<=Date.now())return null;return new File([value.blob],value.name,{type:'application/vnd.feel.gift'})}
 root.FEEL_TRANSIT={put,take,purge};
})(globalThis);
