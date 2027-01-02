/* FEEL feedback: optional, text-only; no gift contents leave the device. */
(function(root){
'use strict';
const config=()=>root.FEEL_FEEDBACK_CONFIG||{};
function urlFor(value,kind){
  try{
    const u=new URL(value);
    if(u.protocol!=='https:'||u.hostname!=='docs.google.com'||u.port||u.username||u.password)return null;
    if(kind==='form'&&!/^\/forms\/d\/(?:e\/)?[\w-]+\/viewform\/?$/.test(u.pathname))return null;
    if(kind==='reviews'&&!/^\/spreadsheets\/d\/e\/[\w-]+\/pubhtml\/?$/.test(u.pathname))return null;
    return u;
  }catch{return null}
}
const formFor=source=>urlFor(config()[source==='Viewer'?'viewerFormUrl':'studioFormUrl'],'form');
const COOLDOWN=7*24*60*60*1000, seen=new Set();
let studioUsed=false,viewerOpenedAt=0,viewerAtEnd=false,lastWork=0;
function canSuggest(source,now=Date.now(),storage){
  try { const previous=Number(storage?.getItem('feel-feedback-'+source));return !seen.has(source)&&(!previous||now-previous>=COOLDOWN); }
  catch{return !seen.has(source)}
}
function getStorage(){try{return root.localStorage}catch{return null}}
function mark(source){seen.add(source);try{getStorage()?.setItem('feel-feedback-'+source,String(Date.now()))}catch{}}
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e}
let dialog=null;
function open(source){
  if(!root.document||!formFor(source))return false;
  if(dialog?.open)return true;
  const form=formFor(source), prev=document.activeElement;
  dialog=el('dialog','feel-feedback-dialog');dialog.setAttribute('aria-labelledby','feel-feedback-title');
  const header=el('div','feel-feedback-heading'), title=el('h2','', 'How was your FEEL experience?');
  title.id='feel-feedback-title';
  const close=el('button','feel-feedback-close','×');close.type='button';close.setAttribute('aria-label','Close feedback');
  close.onclick=()=>dialog.close();header.append(title,close);
  const description=el('p','feel-feedback-description','A few words and a star rating help us improve FEEL. No sign-in or gift upload needed.');
  const actions=el('div','feel-feedback-actions');
  const start=el('button','feel-feedback-primary','Leave feedback');start.type='button';
  const skip=el('button','feel-feedback-secondary','Not now');skip.type='button';skip.onclick=()=>dialog.close();
  const reviews=el('a','feel-feedback-link','Read reviews');reviews.href=/\/reviews\/?$/.test(location.pathname)?'./':source==='Viewer'?'../reviews/':'reviews/';reviews.target='_blank';reviews.rel='noopener';
  actions.append(start,skip,reviews);dialog.append(header,description,actions);
  start.onclick=()=>{
    if(dialog.querySelector('iframe'))return;
    const u=new URL(form.href);u.searchParams.set('embedded','true');
    const frame=el('iframe','feel-feedback-frame');frame.title='FEEL star rating and feedback';frame.src=u.href;frame.referrerPolicy='no-referrer';
    const fallback=el('a','feel-feedback-link','Open feedback in a separate tab');fallback.href=form.href;fallback.target='_blank';fallback.rel='noopener noreferrer';
    actions.replaceChildren(fallback,skip,reviews);dialog.insertBefore(frame,actions);dialog.classList.add('feel-feedback-expanded');
  };
  dialog.addEventListener('close',()=>{dialog.remove();dialog=null;try{prev?.focus()}catch{}},{once:true});
  document.body.append(dialog);try{dialog.showModal()}catch{dialog.remove();dialog=null;return false}
  mark(source);root.FEEL_USAGE?.send(source==='Viewer'?'viewer_feedback_opened':'studio_feedback_opened');return true;
}
function suggest(source){
  if(!root.document||!formFor(source)||!canSuggest(source,Date.now(),getStorage()))return false;
  if(document.hidden||document.querySelector('dialog[open], #overlayRoot > *, [aria-modal="true"], .preview-overlay, .xp-modal'))return false;
  return open(source);
}
function studioWorked(){
  studioUsed=true;lastWork=Date.now();root.FEEL_USAGE?.studioUsed?.();
  if(root.document)for(const b of document.querySelectorAll('[data-feel-finish]'))b.hidden=!formFor('Studio');
}
function finishStudio(){
  return open('Studio');
}
function viewerOpened(isFinal){
  viewerOpenedAt=Date.now();viewerAtEnd=!!isFinal;
  viewerScene(isFinal);
}
function viewerScene(isFinal){
  viewerAtEnd=!!isFinal;
  const end=document.getElementById('feel-view-end');
  if(end)end.hidden=!viewerAtEnd||!formFor('Viewer');
}
function viewerClosed(){viewerOpenedAt=0;viewerAtEnd=false;const end=document.getElementById('feel-view-end');if(end)end.hidden=true}
function exitIntent(e,source){
  if(e.relatedTarget||e.clientY>4||document.hidden)return false;
  // Desktop-only best effort. No beforeunload hook, no navigation blocking.
  const now=Date.now();
  if(source==='Studio'&&studioUsed&&now-lastWork>=2500)return suggest(source);
  if(source==='Viewer'&&viewerOpenedAt&&viewerAtEnd&&now-viewerOpenedAt>=15000)return suggest(source);
  return false;
}
let observer;
function studioDownloaded(box){
  studioWorked();
  if(!root.document||!formFor('Studio')||!canSuggest('Studio',Date.now(),getStorage()))return;
  if(!box?.isConnected){setTimeout(()=>suggest('Studio'),450);return}
  // Inline invitation is available immediately, without hiding copy/share controls.
  if(!box.querySelector('[data-feel-download-invite]')){
    const notice=el('div','feel-download-invite');
    notice.setAttribute('data-feel-download-invite','');
    notice.append(el('span','','Done making your gift?'));
    const b=el('button','feel-feedback-secondary','Rate & review FEEL');b.type='button';b.onclick=()=>open('Studio');notice.append(b);
    box.append(notice);
  }
  observer?.disconnect();
  const watch=new MutationObserver(()=>{
    if(box.isConnected)return;
    watch.disconnect();if(observer===watch)observer=null;
    setTimeout(()=>suggest('Studio'),450)
  });
  observer=watch;watch.observe(document.getElementById('overlayRoot')||document.body,{childList:true,subtree:true});
  setTimeout(()=>{watch.disconnect();if(observer===watch)observer=null},30*60*1000);
}
function init(){
  const source=document.documentElement.hasAttribute('data-feel-studio')?'Studio':document.documentElement.hasAttribute('data-feel-viewer')?'Viewer':null;
  if(!source)return;
  for(const b of document.querySelectorAll('[data-feel-rate]')){
    b.hidden=!formFor(source);b.addEventListener('click',()=>open(source))
  }
  for(const a of document.querySelectorAll('[data-feel-reviews]'))a.hidden=!urlFor(config().reviewsEmbedUrl,'reviews');
  for(const b of document.querySelectorAll('[data-feel-finish]')){b.hidden=true;b.addEventListener('click',finishStudio)}
  if(source==='Viewer'){
    const end=document.getElementById('feel-view-end');if(end)end.hidden=true;
  }
  if(root.matchMedia?.('(hover: hover) and (pointer: fine)').matches)document.addEventListener('mouseout',e=>exitIntent(e,source));
}
root.FEEL_FEEDBACK={open,suggest,studioDownloaded,studioWorked,finishStudio,viewerOpened,viewerScene,viewerClosed,exitIntent,configured:source=>!!formFor(source)};
if(typeof module==='object'&&module.exports)module.exports={urlFor,canSuggest,COOLDOWN};
if(root.document){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init()}
})(typeof globalThis!=='undefined'?globalThis:this);
