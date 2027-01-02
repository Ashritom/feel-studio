/* Shared lossless export and native-share decisions. No external service. */
function installFeelExport(){
 'use strict';
 const escape=x=>JSON.stringify(x).replace(/</g,'\\u003c').replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029');
 const htmlText=x=>String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
 const inline=x=>String(x).replace(/<\/script/gi,'<\\/script');
 function artwork(project,all,types=[]){
  const indices=new Set([36,37,38,39,87,92,93,94,95]);
  function visit(x){
   if(typeof x==='string'){const m=x.match(/^preset:(\d+)$/);if(m)indices.add(Number(m[1]))}
   else if(x&&typeof x==='object'){
    if(x.type==='flowergift'||x.type==='botanical')indices.add(80);
    if(x.type==='memorybox'){indices.add(81);indices.add(90)}
    if(x.style==='royal'){indices.add(88);indices.add(89);indices.add(91)}
    if(x.kind==='daisy'){indices.add(82);indices.add(83)}
    if(x.kind==='jar'){indices.add(84);indices.add(85)}
    if(x.kind==='notebook')indices.add(86);if(x.kind==='candle'||x.kind==='cake')indices.add(96);if(x.kind==='locket'){indices.add(97);indices.add(6);}if(x.kind==='cake')indices.add(98);if(x.kind==='watch')indices.add(99);if(x.kind==='keys'){[100,101,102].forEach(i=>indices.add(i));}if(x.kind==='balloons')indices.add(103);if(x.kind==='record'){indices.add(104);indices.add(105);}
    if(x.kind){const t=types.find(a=>a[0]===x.kind);if(t&&t[3]>=0)indices.add(t[3])}
    for(const y of Object.values(x))visit(y);
   }
  }
  visit(project);return Array.from({length:Math.max(40,...indices)+1},(_,i)=>indices.has(i)?all[i]||null:null);
 }
 function download(blob,name){
  const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
 }
 function safeName(title){return globalThis.FEEL_PACKAGE.localName(title).replace(/\.feel$/,'.html')}
 function shareMode(nav,file,text){
  try{if(typeof nav.share!=='function'||typeof nav.canShare!=='function')return 'manual';
   if(nav.canShare({files:[file],text}))return 'combined';if(nav.canShare({files:[file]}))return 'file';
  }catch{}return 'manual';
 }
 async function makeHTML({archive,project,encrypted=false,images,fonts,css,renderer,brand,types=[]}){
  const kit=globalThis.FEEL_PACKAGE;
  const art=artwork(project,images,types);
  const token=kit.toBase64(new Uint8Array(await archive.arrayBuffer()));
  const cleanCSS=css.replace(/@font-face\{[^}]+\}/g,'');
  const title=encrypted?'Private FEEL gift':project.title||'FEEL gift';
  const script=[
   inline(kit.source())+';installFeelPackage();',
   inline(installFeelExport.toString())+';installFeelExport();',
   'window.FEEL_IMAGES='+escape(art)+';window.FEEL_FONT_CSS='+escape(fonts)+';',
   'const EXPERIENCE_CSS='+escape(cleanCSS)+'+window.FEEL_FONT_CSS;',
   'const renderExperience='+inline(renderer)+';',
   'const archive=new Blob([FEEL_PACKAGE.fromBase64('+escape(token)+')],{type:FEEL_PACKAGE.MIME});',
   'const originalArchive=archive;const types='+escape(types)+';',
   inline(standaloneOpen.toString())+';standaloneOpen();'
  ].join('\n');
  const html='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="referrer" content="no-referrer">'+(brand?.faviconTag()||'')+'<title>'+htmlText(title)+'</title><style>html,body{margin:0;min-height:100%;background:#faf6ef}#experience{min-height:100vh}.feel-open{min-height:100vh;display:grid;place-items:center;padding:24px;box-sizing:border-box;font:16px system-ui;color:#30252b}.feel-open form{width:min(100%,360px);background:white;padding:28px;border-radius:20px;box-sizing:border-box;box-shadow:0 16px 50px #30252b18}.feel-open input,.feel-open button{box-sizing:border-box;width:100%;padding:12px;border:1px solid #c8bdc0;border-radius:10px;margin-top:12px;font:inherit}.feel-open button{background:#30252b;color:white;font-weight:600}.feel-open p{line-height:1.5}</style></head><body>'+(brand?.scriptTag()||'')+'<main id="experience"></main><script>'+script+'<\/script></body></html>';
  return new Blob([html],{type:'text/html;charset=utf-8'});
 }
 async function standaloneOpen(){
  const root=document.getElementById('experience');
  const style=document.createElement('style');style.textContent=EXPERIENCE_CSS;document.head.append(style);
  const ready=fn=>globalThis.FEEL_BRAND?FEEL_BRAND.ready(fn):Promise.resolve().then(fn);
  const message=text=>{root.replaceChildren();const s=document.createElement('section');s.className='feel-open';s.textContent=text;root.append(s)};
  const draw=async password=>{
   const result=await FEEL_PACKAGE.open(archive,password);
   document.title=result.encrypted?'Private FEEL gift':result.project.title;
   globalThis.FEEL_SAVE_GIFT=async()=>{const file=await FEEL_EXPORT.makeHTML({archive:originalArchive,project:result.project,encrypted:result.encrypted,images:window.FEEL_IMAGES,fonts:window.FEEL_FONT_CSS,css:EXPERIENCE_CSS,renderer:renderExperience.toString(),brand:globalThis.FEEL_BRAND,types});FEEL_EXPORT.download(file,result.encrypted?'private-feel-gift.html':FEEL_EXPORT.safeName(result.project.title))};
   root.replaceChildren();renderExperience(root,result.project);
  };
  try{const info=await FEEL_PACKAGE.inspect(archive);await ready(async()=>{
   if(!info.encrypted){try{await draw('')}catch{message('This gift could not be opened.')}return}
   root.innerHTML='<section class="feel-open"><form><h1>A private gift</h1><label for="gift-password">Password</label><input id="gift-password" type="password" required autocomplete="current-password"><button>Open gift</button><p role="status"></p></form></section>';
   const form=root.querySelector('form'),input=form.querySelector('input'),button=form.querySelector('button'),status=form.querySelector('[role=status]');
   form.onsubmit=async e=>{e.preventDefault();button.disabled=true;status.textContent='Opening…';try{await draw(input.value)}catch{status.textContent='Incorrect password or damaged gift.';input.value='';input.focus();button.disabled=false}};
  })}catch{await ready(()=>message('This gift could not be opened.'))}
 }
 const api={artwork,download,safeName,shareMode,makeHTML};
 if(typeof module!=='undefined'&&module.exports)module.exports=api;else globalThis.FEEL_EXPORT=api;
}
installFeelExport();
