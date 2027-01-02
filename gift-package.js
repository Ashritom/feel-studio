/* FEEL portable gift container: lossless binary media, bounded parsing, authenticated encryption.
   Format is intentionally independent of the editor and the renderer. */
function installFeelPackage(){
 'use strict';
 const MAGIC=new Uint8Array([70,69,69,76,80,75,71,49]), READER=1, MIME='application/vnd.feel.gift', MiB=1024*1024, MAX_MEDIA=250*MiB, MAX_JSON=16*MiB, MAX_FILE=MAX_MEDIA+MAX_JSON+1024, MAX_DEPTH=64, MAX_NODES=200000, MAX_ASSETS=8192;
 const enc=new TextEncoder(),dec=new TextDecoder('utf-8',{fatal:true});
 const safeMime=/^(?:image\/(?:png|jpeg|webp|gif|apng|avif|bmp)|audio\/[a-z0-9.+-]+|video\/[a-z0-9.+-]+)$/i;
 const dataPattern=/^data:([^;,]+);base64,([A-Za-z0-9+/]*={0,2})$/;
 const unsafeKey=k=>k==='__proto__'||k==='constructor'||k==='prototype';
 const fail=(message,code='INVALID')=>Object.assign(new Error(message),{code});
 const bytes=x=>new Uint8Array(x);
 function fromBase64(s){
  if(s.length%4!==0)throw fail('Invalid media encoding');
  let raw;try{raw=atob(s)}catch{throw fail('Invalid media encoding')}
  const out=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)out[i]=raw.charCodeAt(i);return out;
 }
 function toBase64(a){if(typeof a.toBase64==='function')return a.toBase64();let out='';for(let i=0;i<a.length;i+=24576)out+=btoa(String.fromCharCode(...a.subarray(i,i+24576)));return out}
 function u32(v){const x=new Uint8Array(4);new DataView(x.buffer).setUint32(0,v);return x}
 const read32=(a,o=0)=>new DataView(a.buffer,a.byteOffset,a.byteLength).getUint32(o);
 const same=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);
 function secure(){if(!globalThis.crypto?.subtle)throw fail('Open FEEL in a secure, current browser.','UNSUPPORTED');return crypto}
 async function derive(password,salt,usage){const c=secure(),material=await c.subtle.importKey('raw',enc.encode(password),'PBKDF2',false,['deriveKey']);return c.subtle.deriveKey({name:'PBKDF2',salt,iterations:600000,hash:'SHA-256'},material,{name:'AES-GCM',length:256},false,[usage])}
 function makeHeader(flags,n){const h=new Uint8Array(16);h.set(MAGIC);h[8]=1;h[9]=READER;h[10]=flags;new DataView(h.buffer).setUint32(12,n);return h}
 function checkBlob(blob){if(!(blob instanceof Blob)||blob.size<48||blob.size>MAX_FILE)throw fail('This gift is damaged or exceeds the supported file size.','SIZE')}
 async function inspect(blob){
  checkBlob(blob);const h=bytes(await blob.slice(0,16).arrayBuffer());
  if(!same(h.subarray(0,8),MAGIC))throw fail('This is not a FEEL gift.');
  if(h[8]!==1||h[9]>READER)throw fail('This gift needs a newer Viewer.','UPDATE');
  if(h[9]<1||h[10]>1||h[11]!==0)throw fail('Unsupported gift format.');
  const encrypted=h[10]===1,n=read32(h,12),offset=encrypted?44:48;
  if(n< (encrypted?20:4)||offset+n!==blob.size)throw fail('The gift is incomplete or damaged.');
  return {encrypted,reader:h[9],header:h,offset,length:n};
 }
 function walk(value,visitor){
  let count=0;
  function visit(v,depth){
   if(depth>MAX_DEPTH||++count>MAX_NODES)throw fail('Gift structure is too complex.');
   const replacement=visitor(v);if(replacement!==undefined)return replacement;
   if(Array.isArray(v))return v.map(x=>visit(x,depth+1));
   if(v&&typeof v==='object'){const out={};for(const k of Object.keys(v)){if(unsafeKey(k)||k==='$feelBinary')throw fail('Invalid gift metadata.');out[k]=visit(v[k],depth+1)}return out}
   if(v===null||['string','number','boolean'].includes(typeof v))return v;
   throw fail('Invalid gift metadata.');
  }
  return visit(value,0);
 }
 function partition(project){
  if(!project||project.version!==1||!Array.isArray(project.pages)||!project.pages.length)throw fail('Invalid FEEL project.');
  const assets=[],parts=[],byValue=new Map();let expanded=0,rawBytes=0,duplicates=0;
  const packed=walk(project,v=>{
   if(typeof v!=='string'||!v.startsWith('data:'))return;
   const m=dataPattern.exec(v);if(!m||!safeMime.test(m[1]))return;
   const length=m[2].length/4*3-(m[2].endsWith('==')?2:m[2].endsWith('=')?1:0);
   if(!Number.isSafeInteger(length)||length<0||(expanded+=length)>MAX_MEDIA)throw fail('Gift exceeds the current media budget.','SIZE');
   let id=byValue.get(v);
   if(id==null){if(assets.length>=MAX_ASSETS)throw fail('Too many media items.');const raw=fromBase64(m[2]);id=assets.length;byValue.set(v,id);assets.push({mime:m[1],size:raw.length});parts.push(raw);rawBytes+=raw.length}
   else duplicates++;
   return {$feelBinary:id};
  });
  const metadata=enc.encode(JSON.stringify({project:packed,assets}));
  if(metadata.length>MAX_JSON)throw fail('Gift settings are too large.','SIZE');
  return {body:new Blob([u32(metadata.length),metadata,...parts]),stats:{mediaBytes:expanded,uniqueMediaBytes:rawBytes,duplicates,metadataBytes:metadata.length}};
 }
 async function pack(project,{password=''}={}){
  if(password&&password.length<8)throw fail('Use a password of at least eight characters.','PASSWORD');
  const c=secure(),{body,stats}=partition(project);let blob;
  if(password){
   const salt=c.getRandomValues(new Uint8Array(16)),iv=c.getRandomValues(new Uint8Array(12)),h=makeHeader(1,body.size+16),key=await derive(password,salt,'encrypt');
   const cipher=await c.subtle.encrypt({name:'AES-GCM',iv,additionalData:h},key,await body.arrayBuffer());
   blob=new Blob([h,salt,iv,cipher],{type:MIME});
  }else{
   const h=makeHeader(0,body.size),hash=await c.subtle.digest('SHA-256',await body.arrayBuffer());blob=new Blob([h,hash,body],{type:MIME});
  }
  checkBlob(blob);return {blob,stats:{...stats,fileBytes:blob.size,encrypted:!!password}};
 }
 async function unpackBody(body){
  const n=read32(bytes(await body.slice(0,4).arrayBuffer()));
  if(n<2||n>MAX_JSON||4+n>body.size)throw fail('Invalid gift metadata.');
  let meta;try{meta=JSON.parse(dec.decode(await body.slice(4,4+n).arrayBuffer()))}catch{throw fail('Invalid gift metadata.')}
  if(!meta||!Array.isArray(meta.assets)||meta.assets.length>MAX_ASSETS||!meta.project||meta.project.version!==1)throw fail('Invalid gift metadata.');
  let offset=4+n,total=0;const locations=[];
  for(const a of meta.assets){
   if(!a||typeof a.mime!=='string'||!safeMime.test(a.mime)||!Number.isSafeInteger(a.size)||a.size<0||offset+a.size>body.size||(total+=a.size)>MAX_MEDIA)throw fail('Invalid gift media.');
   locations.push([offset,offset+a.size]);offset+=a.size;
  }
  if(offset!==body.size)throw fail('Unexpected gift data.');
  // Validate and bound the fully expanded project before allocating media strings.
  let expanded=0;const used=new Set();
  function marker(v){return v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).length===1&&Object.hasOwn(v,'$feelBinary')}
  walk(meta.project,v=>{if(marker(v)){const i=v.$feelBinary;if(!Number.isInteger(i)||i<0||i>=meta.assets.length||(expanded+=meta.assets[i].size)>MAX_MEDIA)throw fail('Invalid or oversized gift media reference.');used.add(i);return null}return undefined});
  if(used.size!==meta.assets.length)throw fail('Unexpected gift media.');
  const sources=[];
  for(const i of used){const [start,end]=locations[i];sources[i]='data:'+meta.assets[i].mime+';base64,'+toBase64(bytes(await body.slice(start,end).arrayBuffer()))}
  const project=walk(meta.project,v=>marker(v)?sources[v.$feelBinary]:undefined);
  if(!Array.isArray(project.pages)||!project.pages.length||project.pages.length>40)throw fail('Invalid FEEL project.');
  return project;
 }
 async function open(blob,password=''){
  const info=await inspect(blob),c=secure();let body;
  if(info.encrypted){
   if(!password)throw fail('Password required.','PASSWORD');
   const prefix=bytes(await blob.slice(16,44).arrayBuffer());
   try{const key=await derive(password,prefix.subarray(0,16),'decrypt'),plain=await c.subtle.decrypt({name:'AES-GCM',iv:prefix.subarray(16),additionalData:info.header},key,await blob.slice(44).arrayBuffer());body=new Blob([plain])}catch{throw fail('Incorrect password or damaged gift.','PASSWORD')}
  }else{
   body=blob.slice(48);const hash=bytes(await c.subtle.digest('SHA-256',await body.arrayBuffer())),expected=bytes(await blob.slice(16,48).arrayBuffer());if(!same(hash,expected))throw fail('This gift is damaged. Please ask the sender to share it again.');
  }
  return {project:await unpackBody(body),encrypted:info.encrypted};
 }
 function localName(title){return (String(title||'FEEL gift').replace(/[^\p{L}\p{N}_-]+/gu,'-').replace(/^-+|-+$/g,'').slice(0,80)||'feel-gift')+'.feel'}
 const api={MIME,READER,MAX_FILE,MAX_MEDIA,inspect,pack,open,localName,toBase64,fromBase64,partition,source:()=>installFeelPackage.toString()};
 if(typeof module!=='undefined'&&module.exports)module.exports=api;else globalThis.FEEL_PACKAGE=api;
}
installFeelPackage();
