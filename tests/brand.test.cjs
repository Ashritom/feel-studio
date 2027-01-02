const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const B=require('../assets/brand.js'),M=require('../model.js'),{renderExperience,EXPERIENCE_CSS}=require('../renderer.js');
function harness({reduced=false,studio=false,skin=null}={}){
 const timers=new Map(),nodes=new Map(),listeners=new Map();let now=0,id=0;
 function element(tag){
  const classes=new Set(),attrs=new Set(),events=new Map();
  const n={tag,id:'',dataset:{},attributes:attrs,removed:false,textContent:'',innerHTML:'',
   classList:{add:x=>classes.add(x),contains:x=>classes.has(x)},
   setAttribute:(k,v)=>attrs.add(k),hasAttribute:k=>attrs.has(k),removeAttribute:k=>attrs.delete(k),
   addEventListener:(k,fn)=>events.set(k,fn),remove:()=>{n.removed=true;if(n.id)nodes.delete(n.id)},
   querySelector:()=>n.button||(n.button=element('button')),focus:()=>{n.focused=true},
   click:()=>events.get('click')?.()};
  return n;
 }
 const app=element('main'),overlayRoot=element('div'),html=element('html');if(studio)html.setAttribute('data-feel-studio','');
 const doc={documentElement:html,body:{prepend:n=>nodes.set(n.id,n)},head:{append:()=>{}},
  createElement:element,querySelectorAll:()=>[app,overlayRoot],
  addEventListener:(k,f)=>listeners.set(k,f),removeEventListener:k=>listeners.delete(k)};
 const context={document:doc,matchMedia:()=>({matches:reduced}),performance:{now:()=>now},localStorage:{getItem:()=>skin},
  setTimeout:(fn,delay)=>{timers.set(++id,{at:now+delay,fn});return id},
  clearTimeout:k=>timers.delete(k),encodeURIComponent};
 vm.runInNewContext(B.source(),context);
 function tick(ms){const end=now+ms;for(;;){let next=[...timers].sort((a,b)=>a[1].at-b[1].at)[0];if(!next||next[1].at>end)break;timers.delete(next[0]);now=next[1].at;next[1].fn()}now=end}
 return {brand:context.FEEL_BRAND,app,overlayRoot,html,overlay:nodes.get('feel-intro'),tick,listeners};
}
test('wordmark, favicon and document entry points use the one FEEL identity',()=>{
 assert.equal(read('assets/feel-wordmark.svg').trim(),B.wordmark('#19181b'));
 assert.equal(read('assets/feel-icon.svg').trim(),B.icon);
 for(const f of ['index.html','view.html']){const doc=read(f);assert.ok(doc.includes(B.faviconTag()));assert.match(doc,/<body><script src="assets\/brand\.js(?:\?v=[a-f0-9]+)?"><\/script>/)}
 assert.ok(read('index.html').includes(B.wordmark()));assert.match(read('view.js'),/hashchange.*location\.reload/);
 assert.match(read('studio.js'),/initialize\(\)\.finally\(\(\)=>globalThis\.FEEL_BRAND\?\.ready\(\)\)/);
});
test('opening holds the logo, then zooms, reveals exactly once and unlocks the app',async()=>{
 const h=harness({studio:true,skin:'dark'});assert.ok(h.brand.active);assert.equal(h.html.dataset.skin,'dark');assert.match(h.overlay.innerHTML,/Emotions <span>:<\/span> <strong>FEEL<\/strong>/);
 let count=0;const done=h.brand.ready(()=>++count);assert.ok(h.app.hasAttribute('inert'));h.tick(1299);assert.equal(count,0);assert.equal(h.overlay.classList.contains('feel-intro-leaving'),false);
 h.tick(1);assert.ok(h.overlay.classList.contains('feel-intro-leaving'));h.tick(404);assert.equal(count,0);h.tick(1);assert.equal(count,1);assert.equal(h.app.hasAttribute('inert'),false);h.tick(245);assert.equal(await done,1);assert.equal(h.brand.active,false);assert.equal(h.listeners.has('keydown'),false);
 h.brand.start();assert.equal(h.brand.active,false); // internal app activity cannot remount
});
test('reduced-motion opening stays static and releases earlier',async()=>{
 const h=harness({reduced:true});let count=0;const done=h.brand.ready(()=>++count);h.tick(599);assert.equal(count,0);h.tick(1);assert.equal(await done,1);assert.equal(h.overlay.classList.contains('feel-intro-leaving'),false);assert.equal(h.brand.active,false);
});
test('Skip and Escape work and delayed initialization still runs once',async()=>{
 const h=harness();h.overlay.button.click();assert.equal(h.brand.active,false);let called=0;await h.brand.ready(()=>++called);assert.equal(called,1);
 const k=harness();const done=k.brand.ready(()=>++called);k.listeners.get('keydown')({key:'Escape',preventDefault(){},stopImmediatePropagation(){}});assert.equal(await done,2);assert.equal(k.app.hasAttribute('inert'),false);
});
test('slow loading fail-safe and callback errors never leave a blocking overlay',async()=>{
 const h=harness();h.tick(4500);assert.equal(h.brand.active,false);assert.equal(await h.brand.ready(()=>42),42);
 const j=harness();const done=j.brand.ready(()=>{throw Error('test failure')});const rejection=assert.rejects(done,/test failure/);j.tick(1950);await rejection;assert.equal(j.brand.active,false);assert.equal(j.app.hasAttribute('inert'),false);
});
function assertPortable(doc){
 assert.ok(doc.includes(B.faviconTag()));assert.ok(doc.includes(B.scriptTag()));assert.match(doc,/FEEL_BRAND\.ready\(\(\)=>/);
 const scripts=[...doc.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
 assert.equal(scripts.length,2);
 for(const x of scripts){assert.equal(x[1].includes('src='),false);assert.doesNotThrow(()=>new Function(x[2]));}
}
test('normal and encrypted standalone downloads contain valid self-contained brand and viewer scripts',async()=>{
 const s=read('studio.js'),p=M.template('love-note'),snippet=s.slice(s.indexOf('const cleanJSON='),s.indexOf('async function copy('));
 globalThis.FEEL_EXPORT=require('../gift-export.js');
 let output='',name='';
 const make=new Function('M','p','window','EXPERIENCE_CSS','renderExperience','download','notify','slug',snippet+'\nreturn exportHTML');
 const exporter=make(M,p,{FEEL_IMAGES:[],FEEL_FONT_CSS:''},EXPERIENCE_CSS,renderExperience,(html,file)=>{output=html;name=file},str=>{throw Error(str)},()=> 'example');
 await exporter();assert.equal(name,'example.html');assertPortable(output);
 await exporter('test-feel-32-only');assert.equal(name,'private-feel-experience.html');assertPortable(output);assert.match(output,/Unlock your experience/);
});
test('recipient keepsakes include the new intro without requiring the editor or asset URLs',async()=>{
 const s=read('renderer.js'),snippet=s.slice(s.indexOf('function saveKeepsake()'),s.indexOf(' function animateTarget('));let blob;
 const p=M.template('love-note');
 const make=new Function('opts','p','EXPERIENCE_CSS','renderExperience','document','el','URL','Blob','setTimeout','dialog',snippet+'\nreturn saveKeepsake');
 const save=make({edit:false},p,EXPERIENCE_CSS,renderExperience,{body:{append(){}}},()=>({click(){},remove(){}}),{createObjectURL:b=>{blob=b;return 'blob:test'},revokeObjectURL(){}},Blob,()=>{},str=>{throw Error(str)});
 save();assert.ok(blob);assertPortable(await blob.text());
});
