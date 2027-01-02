/* Web-only recipient interface; never loads a supplied HTML document into the DOM. */
(()=>{
'use strict';
const $=id=>document.getElementById(id),file=$('file'),select=$('select'),status=$('status'),progress=$('progress'),unlock=$('unlock'),password=$('password'),root=$('experience'),home=$('home'),top=$('top'),recipient=$('recipient'),drop=$('drop');
const P=globalThis.FEEL_PACKAGE,H=globalThis.FEEL_HTML,M=globalThis.FEEL;
let generation=0,current=null,original=null;
const say=text=>{status.textContent=text};
const setBusy=(busy)=>{select.disabled=busy;progress.hidden=!busy;if(busy)progress.removeAttribute('value')};
function closeGift(){globalThis.FEEL_FEEDBACK?.viewerClosed();generation++;root.__cleanup?.();root.__cleanup=null;root.replaceChildren();root.className='';root.removeAttribute('style');current=null;original=null;globalThis.FEEL_SAVE_GIFT=undefined;recipient.hidden=true;home.hidden=false;top.hidden=false;unlock.hidden=true;password.value='';setBusy(false);say('');document.title='FEEL Viewer';select.focus()}
function draw(result,id){if(id!==generation)return;const p=M.normalize(result.project);
 root.__cleanup?.();root.replaceChildren();root.className='';root.removeAttribute('style');
 home.hidden=true;top.hidden=true;recipient.hidden=false;document.title=result.encrypted?'Private FEEL gift':p.title||'FEEL gift';
 // Saving a keepsake returns the very same HTML file; no format change or re-encoding.
 globalThis.FEEL_SAVE_GIFT=()=>{if(!original)return;const url=URL.createObjectURL(original),a=document.createElement('a');a.href=url;a.download=/\.html?$/i.test(original.name||'')?original.name:'feel-gift.html';document.body.append(a);a.click();a.remove();globalThis.FEEL_USAGE?.send('viewer_gift_download_requested');setTimeout(()=>URL.revokeObjectURL(url),30000)};
 try{renderExperience(root,p,{onSceneChange:i=>globalThis.FEEL_FEEDBACK?.viewerScene(i===p.pages.length-1)})}catch(e){closeGift();say('This gift could not be rendered. Ask the creator to export it again.');throw e}
 current=null;password.value='';unlock.hidden=true;setBusy(false);globalThis.FEEL_FEEDBACK?.viewerOpened(p.pages.length===1);globalThis.FEEL_USAGE?.send('viewer_gift_opened');
}
async function choose(f){if(!f)return;const id=++generation;current=null;original=f;unlock.hidden=true;password.value='';say('Reading your gift…');setBusy(true);
 try{const obj=await H.read(f,value=>{if(id===generation){progress.value=value;say('Reading your gift… '+Math.round(value*100)+'%')}});if(id!==generation)return;current=obj;const info=obj.legacyToken?{encrypted:true}:await P.inspect(obj.archive);if(id!==generation)return;
  if(info.encrypted){setBusy(false);unlock.hidden=false;say('Enter the password shared with you.');password.focus();return}
  say('Opening your gift…');progress.removeAttribute('value');const result=await P.open(current.archive);if(id===generation)draw(result,id)
 }catch(e){if(id===generation){current=null;original=null;setBusy(false);say(e.message||'This gift could not be opened. Try saving the full attachment again.')}}
}
select.onclick=()=>file.click();file.onchange=()=>{const f=file.files?.[0];file.value='';if(f)choose(f)};
unlock.onsubmit=async e=>{e.preventDefault();const id=generation;if(!current||!password.value)return;const submit=unlock.querySelector('button');submit.disabled=true;setBusy(true);say('Unlocking…');try{const result=current.legacyToken?{project:JSON.parse(await M.decryptText(current.legacyToken,password.value)),encrypted:true}:await P.open(current.archive,password.value);if(current.legacyToken)P.partition(result.project);if(id===generation)draw(result,id)}catch(e){if(id===generation){say(e.message||'Could not unlock the gift.');password.value='';password.focus();setBusy(false)}}finally{submit.disabled=false}};
function finishViewing(explicit=false){closeGift();globalThis.FEEL_USAGE?.send('viewer_gift_finished');if(explicit===true)globalThis.FEEL_FEEDBACK?.open('Viewer');else globalThis.FEEL_FEEDBACK?.suggest('Viewer')} $('close').onclick=()=>finishViewing();if($('feel-finish-viewing'))$('feel-finish-viewing').onclick=()=>finishViewing(true);$('help').onclick=()=>$('help-dialog').showModal();
drop.addEventListener('dragover',e=>{e.preventDefault();drop.classList.add('dragging')});drop.addEventListener('dragleave',()=>drop.classList.remove('dragging'));drop.addEventListener('drop',e=>{e.preventDefault();drop.classList.remove('dragging');if(!select.disabled)choose(e.dataTransfer?.files?.[0])});
globalThis.FEEL_BRAND?.ready();
})();
