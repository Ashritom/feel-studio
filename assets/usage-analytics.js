/* Optional GA4: no analytics script until visitor explicitly opts in.
   Only whitelisted, content-free events. Never pass project titles, files,
   passwords, text, recipient links, query strings or feedback responses. */
(function(root){
'use strict';
const EVENTS=new Set(['studio_opened','studio_used','studio_gift_download_requested','studio_backup_download_requested','viewer_opened','viewer_gift_opened','viewer_gift_finished','viewer_gift_download_requested','studio_feedback_opened','viewer_feedback_opened']);
const measurementId=String(root.FEEL_FEEDBACK_CONFIG?.measurementId||'');
const valid=/^G-[A-Z0-9]{4,20}$/.test(measurementId);
let enabled=false,loaded=false,usedSent=false,openSent=false;
const source=()=>document.documentElement.hasAttribute('data-feel-studio')?'Studio':document.documentElement.hasAttribute('data-feel-viewer')?'Viewer':'';
const base=()=>location.pathname.replace(/\/feel-viewer\/.*$/,'/').replace(/\/index\.html$/,'/');
const key=()=> 'feel-usage-consent:'+base();
const pref=()=>{try{return localStorage.getItem(key())}catch{return null}};
function setPref(value){try{localStorage.setItem(key(),value)}catch{}}
function params(){return {page_location:location.origin+base()+(source()==='Viewer'?'feel-viewer/':''),page_title:'FEEL '+source(),page_referrer:''}}
function send(name){
 if(!enabled||!EVENTS.has(name)||typeof root.gtag!=='function')return false;
 root.gtag('event',name,params());return true;
}
function studioUsed(){if(!usedSent&&source()==='Studio'&&send('studio_used'))usedSent=true;}
function pageOpened(){
 if(openSent)return;
 if(send(source()==='Viewer'?'viewer_opened':'studio_opened'))openSent=true;
}
function activate(){
 if(!valid||!source()||enabled)return;
 enabled=true;root['ga-disable-'+measurementId]=false;
 if(loaded){root.gtag('consent','update',{analytics_storage:'granted'});pageOpened();return}
 loaded=true;root.dataLayer=root.dataLayer||[];root.gtag=function(){root.dataLayer.push(arguments)};
 root.gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
 root.gtag('js',new Date());
 root.gtag('config',measurementId,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,...params()});
 const script=document.createElement('script');script.async=true;script.src='https://www.googletagmanager.com/gtag/js?id='+measurementId;document.head.append(script);
 root.gtag('event','page_view',params());pageOpened()
}
function decline(){
 enabled=false;root['ga-disable-'+measurementId]=true;
 if(loaded)root.gtag('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'})
}
let panel=null;
function settings(){
 if(!valid||!source()||panel?.isConnected)return;
 panel=document.createElement('aside');panel.className='feel-usage-panel';panel.setAttribute('aria-label','Optional usage analytics');
 const p=document.createElement('p');p.textContent='Help us improve FEEL with optional Google Analytics. Counts visits and basic actions, never your gift contents. You can change this choice later.';
 const yes=document.createElement('button');yes.type='button';yes.textContent='Allow analytics';
 const no=document.createElement('button');no.type='button';no.textContent='No thanks';
 const privacy=document.createElement('a');privacy.href='https://policies.google.com/privacy';privacy.target='_blank';privacy.rel='noopener noreferrer';privacy.textContent='Google privacy';
 yes.onclick=()=>{setPref('allow');activate();panel.remove()};no.onclick=()=>{setPref('deny');decline();panel.remove()};
 panel.append(p,yes,no,privacy);document.body.append(panel);
}
function init(){
 if(!valid||!source()||location.protocol==='file:')return;
 for(const b of document.querySelectorAll('[data-feel-analytics]')){b.hidden=false;b.onclick=settings}
 if(pref()==='allow')activate();else if(pref()!=='deny')settings()
}
root.FEEL_USAGE={send,studioUsed,settings,configured:()=>valid};
if(root.document){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init()}
})(globalThis);
