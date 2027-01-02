const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const {install}=require('./render-harness'),doc=install(),M=require('../model'),E=require('../gift-export');require('../assets/presets');const {renderExperience,EXPERIENCE_CSS}=require('../renderer');
const btn=(root,label)=>root.querySelectorAll('button').find(x=>x.textContent===label);
function open(kind,opts={},props={}){const p=M.giftTemplate('keepsake-journal');p.settings.reduceMotion=opts.motion!==true;p.pages[0].widgets[0].props={...M.keepsakeDefault(kind),...props};const root=doc.createElement('main');doc.body.append(root);const ctl=renderExperience(root,p,{mobile:opts.mobile});return {p,root,ctl,start(){const button=root.querySelector('.xp-keepsake-preview-action');assert.ok(button);button.click();return root.querySelector('.xp-gift-modal')},dispose(){ctl.dispose();root.remove()}}}
test('candle starts unlit, then lights only by action; cake has a removable actual flame',()=>{for(const mobile of [false,true]){const c=open('candle',{mobile});assert.equal(c.root.querySelectorAll('.xp-candle-flame').length,0);const m=c.start();assert.ok(m.querySelector('.xp-real-flame'));assert.ok(m.querySelector('.xp-candle-memory-text'));c.dispose();const b=open('cake',{mobile});assert.ok(b.root.querySelector('.xp-real-flame'));const modal=b.start();assert.equal(modal.querySelectorAll('.xp-candle-flame').length,0);assert.ok(modal.querySelector('.xp-candle-memory-text'));b.dispose()}});
test('locket shows two hinged halves and photo, never a generic letter',()=>{const r=open('locket',{}, {image:'preset:4'}),m=r.start();assert.ok(m.querySelector('.xp-locket-left'));assert.ok(m.querySelector('.xp-locket-right'));assert.ok(m.querySelector('.xp-locket-photo img'));assert.equal(m.querySelectorAll('.xp-paper-object').length,0);r.dispose()});
test('plane flies for at least three seconds before its message appears',()=>{const r=open('plane',{motion:true});let complete,delay;const real=global.setTimeout;global.setTimeout=(fn,ms,...rest)=>{if(ms===3400){complete=fn;delay=ms;return 0}return real(fn,ms,...rest)};try{const m=r.start();assert.ok(m.querySelector('.xp-plane-flight'));assert.equal(m.querySelector('.xp-plane-message'),null);assert.equal(delay,3400);complete();assert.ok(m.querySelector('.xp-plane-message'));assert.equal(m.querySelectorAll('.xp-paper-object').length,0)}finally{global.setTimeout=real;r.dispose()}});
test('coffee cups, map and time use their own object outcomes and no generic letter',()=>{for(const [kind,selector] of [['coffee','.xp-coffee-invitation'],['map','.xp-map-labels'],['watch','.xp-time-counter']]){const r=open(kind),m=r.start();assert.ok(m.querySelector(selector),kind);assert.equal(m.querySelectorAll('.xp-paper-object').length,0);if(kind==='watch'){assert.equal(m.querySelector('.xp-watch-pointer.hour').style.getPropertyValue('--hand'),'335.5deg');assert.equal(m.querySelector('.xp-watch-pointer.minute').style.getPropertyValue('--hand'),'66deg');assert.equal(m.querySelectorAll('.xp-time-cell').length,4)}r.dispose()}});
test('coupon tears the stub; golden key opens; record has its own music player',()=>{for(const [kind,selector] of [['voucher','.xp-ticket-result'],['keys','.xp-lock-open'],['record','.xp-record-media']]){const r=open(kind,{},kind==='record'?{audio:'data:audio/wav;base64,AAAA'}:{}),m=r.start();assert.ok(m.querySelector(selector));assert.equal(m.querySelectorAll('.xp-paper-object').length,0);if(kind==='record')assert.ok(r.root.querySelector('audio'));r.dispose()}});
test('realistic balloon cutouts release individually; bracelet letters and colours are visible on the card',()=>{const r=open('balloons'),m=r.start();assert.equal(m.querySelectorAll('.xp-real-balloon-cutout').length,3);for(const b of m.querySelectorAll('.xp-real-balloon-cutout'))b.click();assert.equal(m.querySelectorAll('.released').length,3);assert.match(m.textContent,/3 \/ 3/);r.dispose();const b=open('bracelet',{}, {beadText:'ASH',beadColors:['#ff0000','#00ff00']});const gems=b.root.querySelectorAll('.xp-bracelet-gem');assert.ok(gems.length>=3);assert.equal(gems[0].textContent,'A');assert.equal(gems[0].style.getPropertyValue('--bead-colour'),'#ff0000');assert.ok(b.root.querySelector('.xp-bracelet-object'));b.dispose()});
test('standalone portable export includes all object-specific assets',()=>{for(const [kind,indices] of [['candle',[71,96]],['cake',[96,98]],['locket',[6,72,97]],['watch',[99]],['keys',[100,101,102]],['balloons',[103]],['record',[104,105]]]){const r=open(kind);const assets=E.artwork(r.p,global.FEEL_IMAGES,M.keepsakeTypes);for(const i of indices)assert.match(assets[i],/^data:image\/webp;base64,/);r.dispose()}});
test('keepsake card reserves separate artwork and button space; share summary uses theme colours',()=>{assert.match(EXPERIENCE_CSS,/\.xp-frame \.xp-single-keepsake \.xp-keepsake-preview-stage\{flex:1 1 0;min-height:0/);assert.match(EXPERIENCE_CSS,/xp-keepsake-preview-action[^{}]*\{flex-shrink:0;position:relative;z-index:2/);const css=fs.readFileSync(require.resolve('../studio.css'),'utf8');assert.match(css,/\.smart-share-card\{[^}]*background:var\(--panel\);color:var\(--ink\)/)});

test('flames use the actual wick as anchor, not the inherited top offset',()=>{
 assert.match(EXPERIENCE_CSS,/\.xp-candle-object \.xp-candle-flame\{[^}]*left:50\.3%;top:auto;bottom:86\.2%/);
 assert.match(EXPERIENCE_CSS,/\.xp-keepsake-cake \.xp-candle-flame\{[^}]*left:53\.15%;top:auto;bottom:89\.8%/);
 assert.match(EXPERIENCE_CSS,/transform-origin:50% 100%/);
});
test('plane points nose-first along a continuous bounded trajectory in tall, square and wide stages',()=>{
 const oldFrame=global.requestAnimationFrame;
 for(const [width,height] of [[300,180],[240,240],[500,145],[250,380]]){
  const r=open('plane',{motion:true});
  let frame;global.requestAnimationFrame=cb=>{frame=cb;return 1};
  try{
   const start=performance.now(),modal=r.start(),plane=modal.querySelector('.xp-plane-flight'),stage=modal.querySelector('.xp-special-plane');
   stage.clientWidth=width;stage.clientHeight=height;
   const samples=[];
   for(let i=0;i<80;i++){
    assert.equal(typeof frame,'function');frame(start+35+i*41);
    const x=parseFloat(plane.style.left)/100*width,y=parseFloat(plane.style.top)/100*height,size=parseFloat(plane.style.width),angle=(Number(plane.style.transform.match(/rotate\(([-.0-9]+)deg\)/)[1])-32)*Math.PI/180;
    const radius=size*Math.SQRT2/2;
    assert.ok(x-radius>=0&&x+radius<=width&&y-radius>=0&&y+radius<=height,'rotating plane remains inside stage');
    samples.push({x,y,angle});
   }
   for(let i=1;i<samples.length-1;i++){
    const a=samples[i-1],b=samples[i],c=samples[i+1],dx=c.x-a.x,dy=c.y-a.y,dot=(dx*Math.cos(b.angle)+dy*Math.sin(b.angle))/Math.hypot(dx,dy);
    assert.ok(dot>.998,'nose follows instantaneous tangent: '+dot);
   }
  }finally{r.dispose();global.requestAnimationFrame=oldFrame}
 }
});
test('constellation separates bounded artwork and all controls, connects individually and completes without a generic letter',()=>{
 for(const mobile of [false,true])for(const count of [1,3,7,12]){
  const notes=Array.from({length:count},(_,i)=>'Star note '+(i+1));const r=open('sky',{mobile},{notes,text:'Final constellation message'}),modal=r.start();
  const board=modal.querySelector('.xp-sky-board'),controls=modal.querySelector('.xp-sky-controls'),reading=modal.querySelector('.xp-sky-reading');
  assert.ok(board&&controls&&reading);assert.equal(board.parentElement,controls.parentElement);assert.equal(board.querySelectorAll('button').length,0);
  const buttons=controls.querySelectorAll('button');assert.equal(buttons.length,count);
  for(let i=count-1;i>=0;i--){buttons[i].click();assert.ok(buttons[i].disabled);assert.match(reading.textContent,new RegExp('Star note '+(i+1)));assert.match(modal.textContent,new RegExp((count-i)+' / '+count+' stars connected'))}
  assert.match(reading.textContent,/Final constellation message/);assert.equal(modal.querySelectorAll('.xp-paper-object').length,0);
  const returnButton=btn(modal,'Return keepsake');assert.equal(returnButton.hidden,false);returnButton.click();assert.equal(r.root.querySelector('.xp-gift-modal'),null);r.dispose();
 }
 assert.match(EXPERIENCE_CSS,/\.xp-sky-board\{[^}]*aspect-ratio:1;[^}]*overflow:hidden/);
 assert.match(EXPERIENCE_CSS,/\.xp-sky-board>img,\.xp-sky-board>svg\{[^}]*position:absolute;inset:0/);
 assert.match(EXPERIENCE_CSS,/\.xp-sky-controls\{[^}]*flex-wrap:wrap/);
});
test('first preset and default Love Note are pristine fresh copies after trial edits',()=>{
 for(const id of [M.templates[0].id,'love-note']){
  const draft=M.template(id),original=M.template(id);
  draft.title='Trial edits';draft.pages[0].widgets.splice(0);
  const restored=M.template(id);
  assert.notEqual(restored.id,draft.id);
  assert.equal(restored.title,original.title);
  assert.equal(restored.pages[0].widgets.length,original.pages[0].widgets.length);
 }
 const studio=fs.readFileSync(require.resolve('../studio.js'),'utf8');
 assert.match(studio,/Start fresh from preset/);
 assert.match(studio,/newProject\(M\.template\(t\.id\)\)/);
});
