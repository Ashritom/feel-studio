const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const M=require('../model'),H=require('../gift-html');
const {install}=require('./render-harness'),doc=install();require('../assets/presets');
const R=require('../renderer');
test('delete scene in every experience format, clear incoming links, retain neighbour and preserve undo snapshot',()=>{
 for(const format of ['canvas','story','cinema','gifts']){
  const p=M.blankExperience('love',format),a=p.pages[0],b=M.clone(a),c=M.clone(a);
  b.id=M.uid();c.id=M.uid();b.widgets=[M.widget('text')];c.widgets=[];p.pages=[a,b,c];
  const target=b.widgets[0].id,button=M.widget('button');button.action={type:'scene',value:b.id};button.props.action='scene';button.props.value=b.id;
  const envelope=M.widget('envelope');Object.assign(envelope.props,{destination:'scene',sceneId:b.id});
  const secret=M.widget('text');Object.assign(secret.props,{secretAction:'reveal',secretValue:target,secretMessage:'Keep me'});
  a.widgets=[button,envelope,secret];p.settings.flowRules=[{id:'rule',sceneId:a.id,event:'enter',sourceId:'',action:'scene',value:b.id},{id:'safe',sceneId:c.id,event:'enter',sourceId:'',action:'next',value:''}];
  const before=M.clone(p),result=M.deleteScene(p,b.id);assert.equal(result.nextId,c.id);assert.equal(result.cleared,5);
  assert.deepEqual(p.pages.map(x=>x.id),[a.id,c.id]);assert.equal(button.action.type,'none');assert.equal(button.props.action,'none');assert.equal(envelope.props.destination,'message');assert.equal(secret.props.secretValue,'Keep me');assert.deepEqual(p.settings.flowRules.map(x=>x.id),['safe']);
  assert.equal(before.pages.length,3);assert.equal(M.deleteScene(p,'unknown'),null);M.deleteScene(p,c.id);assert.equal(M.deleteScene(p,a.id),null);assert.equal(p.pages.length,1);
 }
});
test('scene selection and deletion are separate, labelled touch targets; confirmation uses undo history',()=>{
 const s=fs.readFileSync(path.join(__dirname,'../studio.js'),'utf8'),c=fs.readFileSync(path.join(__dirname,'../studio.css'),'utf8');
 assert.match(s,/card\.append\(b,del\)/);assert.match(s,/del\.setAttribute\('aria-label','Delete '\+s\.name\)/);
 assert.match(s,/del\.disabled=p\.pages\.length===1/);assert.match(s,/btn\('Cancel',closeModal/);
 assert.match(s,/change\(\(\)=>\{const result=M\.deleteScene\(p,id\)/);assert.match(s,/function change\(fn,[^\n]+snapshot\(\);fn\(\)/);
 assert.match(c,/\.scene-delete\{[^}]*width:44px/);
});
test('wrapped bouquet has independent front and back layers, tucked stem anchors, in both device layouts and seven arrangements',()=>{
 for(const [,ids] of [['Original',[0,1,2,3,8]],...M.flowerCombos])for(const mobile of [false,true]){
  const p=M.giftTemplate('living-bouquet');p.pages[0].widgets[0].props.flowers=ids.map(i=>M.giftFlower(i));const root=doc.createElement('main');doc.body.append(root);const ctl=R.renderExperience(root,p,{mobile});
  try{const garden=root.querySelector('.xp-bouquet-real'),layer=garden.querySelector('.xp-flower-layer');assert.ok(garden.querySelector('.xp-wrap-back'));assert.ok(garden.querySelector('.xp-wrap-front'));assert.equal(layer.children.length,ids.length);
   for(const stem of layer.children){const g=JSON.parse(stem.dataset.geometry);assert.ok(g.x>=43&&g.x<=57);assert.ok(g.y>=56&&g.y<=67);assert.equal(stem.tagName,'BUTTON')}
  }finally{ctl.dispose();root.remove()}
 }
 assert.match(R.EXPERIENCE_CSS,/\.xp-floral-wrap-real\.xp-wrap-front\{z-index:60;clip-path/);
 assert.match(R.EXPERIENCE_CSS,/\.xp-floral-wrap-real\.xp-wrap-back\{z-index:1/);
 assert.match(R.EXPERIENCE_CSS,/\.xp-flower-layer\{[^}]*z-index:10/);
});
test('Viewer URLs follow the deployed Studio site; offline defaults to official production',()=>{
 assert.equal(H.viewerURL('https://ashritom.github.io/feel-studio/'),'https://ashritom.github.io/feel-studio/feel-viewer/');
 assert.equal(H.viewerURL('https://ashritom.github.io/feel-studio-qa/'),'https://ashritom.github.io/feel-studio-qa/feel-viewer/');
 assert.equal(H.viewerURL('file:///C:/FEEL/index.html'),'https://ashritom.github.io/feel-studio/feel-viewer/');
});
test('thumbnail delete click, cancel, confirm, active scene switch and Undo through editor handlers',()=>{
 const vm=require('node:vm'),source=fs.readFileSync(path.join(__dirname,'../studio.js'),'utf8'),extract=(start,end)=>source.slice(source.indexOf(start),source.indexOf(end,source.indexOf(start)));
 const p=M.blankExperience('love','canvas');p.pages.push({...M.clone(p.pages[0]),id:'second',name:'Second slide'},{...M.clone(p.pages[0]),id:'third',name:'Third slide'});
 const nodes=Object.fromEntries(['sceneList','sceneName','sceneCount','canvasLabel','overlayRoot'].map(id=>[id,doc.createElement('div')]));
 const n=(tag,cls='',value='')=>{const e=doc.createElement(tag);e.className=cls;e.textContent=value;return e};
 const ctx=vm.createContext({M,p,sceneId:'second',selected:null,layerSelection:new Set(),groupPicking:false,rightTab:'design',cinemaAt:0,scrubActive:false,cinemaTarget:'',n,$:id=>nodes[id],history:[],future:[],currentFormat:()=>M.experienceFormat(ctx.p),scene:()=>ctx.p.pages.find(s=>s.id===ctx.sceneId),save(){},notify(){},stopCinema(){},repair(){if(!ctx.p.pages.some(s=>s.id===ctx.sceneId))ctx.sceneId=ctx.p.pages[0].id},activeMobile:()=>false,colorCommitActive:false,draw:()=>ctx.drawScenes(),setScene:id=>{ctx.sceneId=id;ctx.drawScenes()}});
 vm.runInContext(extract('function btn(','\n')+'\n'+extract('function snapshot(','function redo(')+'\n'+extract('function askDeleteScene(','function group(')+'\n'+extract('function modal(','function closeModal(')+'\n'+extract('function closeModal(','\n'),ctx);
 // drawScenes follows askDeleteScene directly and must be available to the actual change/undo handlers.
 ctx.drawScenes();const get=(i)=>nodes.sceneList.children[i].children[1],find=t=>nodes.overlayRoot.querySelectorAll('button').find(b=>b.textContent===t);
 get(1).click();assert.ok(find('Cancel'));find('Cancel').click();assert.equal(ctx.p.pages.length,3);
 get(1).click();find('Delete slide').click();assert.equal(ctx.p.pages.length,2);assert.equal(ctx.sceneId,'third');assert.equal(nodes.sceneList.children.length,2);
 ctx.undo();assert.equal(ctx.p.pages.length,3);assert.equal(nodes.sceneList.children.length,3);
 get(0).click();find('Delete slide').click();get(0).click();find('Delete slide').click();assert.equal(ctx.p.pages.length,1);assert.equal(get(0).disabled,true);
});
