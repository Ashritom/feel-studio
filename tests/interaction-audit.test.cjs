const {test}=require('node:test'),assert=require('node:assert/strict');
const {install}=require('./render-harness'),doc=install(),M=require('../model');require('../assets/presets');const {renderExperience,EXPERIENCE_CSS}=require('../renderer');
function render(p,opts={}){const root=doc.createElement('main');doc.body.append(root);const controller=renderExperience(root,p,opts);return {root,dispose(){controller.dispose();root.remove()}}}
const custom={controlFill:'#f2d6a3',controlInk:'#34221c',controlBorder:'#8b6646',controlRadius:24,controlPadding:18,controlSize:19};
const active=b=>{if(!b||b.disabled)return false;for(let n=b;n;n=n.parentElement)if(n.hidden)return false;return true};
const named=(root,label)=>root.querySelectorAll('button').find(b=>b.textContent===label&&active(b));
function progress(modal,kind){
 let steps=0;
 for(;steps<25;steps++){
  const back=named(modal,'Return keepsake');
  if(back){assert.equal(active(back),true);return {back,steps}}
  const action=modal.querySelectorAll('button').find(b=>b.classList.contains('xp-button')&&active(b)&&b.textContent!=='Back to gift'&&b.textContent!=='★');
  assert.ok(action,kind+' has no enabled, visible action');action.click();
 }
 assert.fail(kind+' did not reach a visible return action');
}
for(const mobile of [false,true])for(const [kind] of M.keepsakeTypes)test(kind+' full standalone control flow ('+(mobile?'phone':'desktop')+')',()=>{
 const p=M.giftTemplate('keepsake-journal');p.settings.reduceMotion=true;const w=p.pages[0].widgets[0];w.props=M.keepsakeDefault(kind);Object.assign(w.style,custom);const r=render(p,{mobile});
 try{
  const open=r.root.querySelector('.xp-keepsake-preview-action');assert.ok(active(open));open.click();const modal=r.root.querySelector('.xp-gift-modal');assert.ok(modal);const card=modal.querySelector('.xp-gift-modal-card');
  for(const [property,value] of [['--control-fill',custom.controlFill],['--control-ink',custom.controlInk],['--control-border',custom.controlBorder],['--control-radius','24px'],['--control-pad','18px'],['--control-size','19px']])assert.equal(card.style.getPropertyValue(property),value);
  const result=progress(modal,kind);if(['sky','balloons','daisy','notebook','jar','photo','postcard'].includes(kind))assert.ok(result.steps>0,kind+' must finish before Return appears');
  result.back.click();assert.equal(r.root.querySelector('.xp-gift-modal'),null);assert.match(r.root.textContent,/Discovered/);
  open.click();const replay=r.root.querySelector('.xp-gift-modal');assert.ok(replay);named(replay,'Back to gift').click();assert.equal(r.root.querySelector('.xp-gift-modal'),null);
 }finally{r.dispose()}
});
for(const mobile of [false,true])test('all 20 keepsakes also complete inside memory boxes ('+(mobile?'phone':'desktop')+')',()=>{
 const types=M.keepsakeTypes.map(([kind])=>kind);
 for(let start=0;start<types.length;start+=10){
  const p=M.giftTemplate('memory-box');p.settings.reduceMotion=true;const w=p.pages[0].widgets[0];w.props.objects=types.slice(start,start+10).map(kind=>M.keepsakeDefault(kind));Object.assign(w.style,custom);const r=render(p,{mobile});
  try{
   r.root.querySelector('.xp-box-lid').click();r.root.querySelector('.xp-box-lid').click();assert.equal(r.root.querySelector('.xp-box-letter').disabled,true);
   for(let i=0;i<w.props.objects.length;i++){
    r.root.querySelectorAll('.xp-box-object')[i].click();const modal=r.root.querySelector('.xp-gift-modal');
    const result=progress(modal,w.props.objects[i].kind);assert.ok(result.steps>0,'inside box, the recipient must perform a real action before Return: '+w.props.objects[i].kind);
    result.back.click();assert.equal(r.root.querySelector('.xp-gift-modal'),null);assert.equal(r.root.querySelectorAll('.xp-box-visited').length,i+1);
   }
   assert.equal(r.root.querySelector('.xp-box-letter').disabled,false);r.root.querySelector('.xp-box-letter').click();const final=r.root.querySelector('.xp-gift-modal');assert.ok(final);named(final,'Keep this letter').click();named(r.root,'Reset box').click();assert.ok(r.root.querySelector('.xp-box-lid'));assert.equal(r.root.querySelectorAll('.xp-box-visited').length,0);
  }finally{r.dispose()}
 }
});
test('ticket print, artwork and tear seam share native image crop, all text survives',()=>{
 const source={width:315,height:311},crop={x:16,y:63,w:294,h:190},paper={left:22,right:304,top:71,bottom:246,seam:236};
 assert.match(EXPERIENCE_CSS,/\.xp-ticket-object\{[^}]*aspect-ratio:294\/190;container-type:inline-size/);
 assert.match(EXPERIENCE_CSS,/\.xp-ticket-part>img\{[^}]*width:107\.143%;height:163\.684%;left:-5\.442%;top:-33\.158%;[^}]*object-fit:fill/);
 assert.match(EXPERIENCE_CSS,/\.xp-ticket-print\{[^}]*inset:14% 31% 13% 12%;[^}]*overflow:hidden/);
 assert.match(EXPERIENCE_CSS,/\.xp-ticket-print strong,\.xp-ticket-print p\{[^}]*-webkit-line-clamp:2;overflow:hidden;overflow-wrap:anywhere/);
 for(const [W,H] of [[500,300],[280,180],[252,145],[470,145],[160,145]]){
  const w=Math.min(W*.94,440,H*1.48),h=w*crop.h/crop.w,scale=w/crop.w;
  assert.ok(w<=W&&h<=H);
  const left=crop.x+crop.w*.12,right=crop.x+crop.w*.69,top=crop.y+crop.h*.14,bottom=crop.y+crop.h*.87;
  assert.ok(left>paper.left+20&&right<paper.seam-10&&top>paper.top+10&&bottom<paper.bottom-10);
  assert.ok(Math.abs((crop.x+crop.w*.7483)-paper.seam)<.1);
  assert.ok(Math.abs(w*1.07143-source.width*scale)<.01);
  const title=Math.max(10,Math.min(w*.055,24)),note=Math.max(9,Math.min(w*.044,19)),small=Math.max(7,Math.min(w*.026,11));
  assert.ok(2*title*1.08+2*note*1.15+small*1.2+2*w*.0135<h*.73,'bounded two-line title and note fit the print region');
 }
 for(const kind of ['voucher','ticket'])for(const mobile of [false,true]){
  const p=M.giftTemplate('keepsake-journal');p.settings.reduceMotion=true;const w=p.pages[0].widgets[0],title='A very long personal title '.repeat(7),note='A very long memory with every word preserved. '.repeat(20)+'LastWordWithoutSpaces'.repeat(8);w.props={...M.keepsakeDefault(kind),label:title,text:note};
  const r=render(p,{mobile});try{r.root.querySelector('.xp-keepsake-preview-action').click();const m=r.root.querySelector('.xp-gift-modal'),print=m.querySelector('.xp-ticket-print'),result=m.querySelector('.xp-ticket-result');assert.equal(print.querySelector('strong').textContent,title);assert.equal(print.querySelector('p').textContent,note);assert.equal(result.textContent,note);assert.ok(named(m,'Return keepsake'));assert.equal(m.querySelectorAll('.xp-ticket-part').length,2)}finally{r.dispose()}
 }
});
test('message bottle has real separated cork, revealed parchment, and separate action area',()=>{
 const p=M.giftTemplate('keepsake-journal');p.settings.reduceMotion=true;p.pages[0].widgets[0].props=M.keepsakeDefault('bottle');const r=render(p);
 try{r.root.querySelector('.xp-keepsake-preview-action').click();const m=r.root.querySelector('.xp-gift-modal');assert.ok(m.querySelector('.xp-bottle-glass'));assert.ok(m.querySelector('.xp-bottle-cork'));assert.ok(m.querySelector('.xp-paper-parchment'));assert.equal(m.querySelector('.xp-tactile-cork'),null);assert.ok(named(m,'Return keepsake'))}finally{r.dispose()}
});
test('bounded legacy artwork and short-window modal structure, reduced-motion balloons',()=>{
 assert.match(EXPERIENCE_CSS,/\.xp-gift-focus-body>\.xp-keepsake-trigger>\.xp-keepsake-art,\.xp-gift-focus-body>\.xp-keepsake-art\{[^}]*aspect-ratio:315\/312;[^}]*overflow:hidden/);
 assert.match(EXPERIENCE_CSS,/max-height:min\(96dvh,calc\(100dvh - 24px\)\)/);assert.match(EXPERIENCE_CSS,/\.xp-special-locket\{container-type:size\}/);assert.match(EXPERIENCE_CSS,/\.xp-special-coffee\{container-type:size\}/);
 assert.match(EXPERIENCE_CSS,/@media\(prefers-reduced-motion:reduce\)\{\.xp-special-stage \.xp-real-balloon-cutout\.released\{opacity:0\}/);
});
test('all 41 widget types render in all four experience formats, both device modes and editor/viewer modes with customized control variables',()=>{
 let cases=0;
 for(const format of ['canvas','story','cinema','gifts'])for(const [type] of M.types){
  const p=M.blankExperience('love',format),w=M.widget(type);Object.assign(w.style,custom);const scene=p.pages[0];scene.widgets=[w];M.ensureCanvas(scene);M.ensureMobile(scene);
  for(const mobile of [false,true])for(const edit of [false,true]){
   const r=render(p,{mobile,edit});try{const block=r.root.querySelector('[data-widget="'+w.id+'"]');assert.ok(block,format+'/'+type+'/'+mobile+'/'+edit);assert.equal(block.style.getPropertyValue('--control-fill'),custom.controlFill);assert.equal(block.style.getPropertyValue('--control-radius'),'24px');assert.equal(block.style.getPropertyValue('--control-pad'),'18px');assert.equal(block.style.getPropertyValue('--control-size'),'19px');cases++}finally{r.dispose()}
  }
 }
 assert.equal(cases,656);
});
