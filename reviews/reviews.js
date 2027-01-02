'use strict';
const cfg=globalThis.FEEL_FEEDBACK_CONFIG||{}, f=globalThis.FEEL_FEEDBACK;
for(const [id,source] of [['studio','Studio'],['viewer','Viewer']]){
  const b=document.getElementById(id);b.hidden=!f?.configured(source);b.onclick=()=>f.open(source)
}
try{
 const u=new URL(cfg.reviewsEmbedUrl);
 if(u.origin==='https://docs.google.com'&&/^\/spreadsheets\/d\/e\/[\w-]+\/pubhtml\/?$/.test(u.pathname)){
  const a=document.getElementById('report-link'), frame=document.getElementById('report');
  a.href=u.href;a.hidden=false;u.searchParams.set('widget','true');u.searchParams.set('headers','false');
  frame.src=u.href;frame.hidden=false;
  document.getElementById('status').textContent='Anonymous ratings and approved reviews. The published report may take a few minutes to refresh.';
 }
}catch{}
