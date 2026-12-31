/* FEEL identity / opening sequence. One self-contained module for hosted and offline documents. */
function installFeelBrand(){
  'use strict';
  const ink='#19181b',paper='#faf6ef';
  const path='M0 0H50V10H10V64H0Z M10 24H50L10 44Z M57 0H107V10H67V54H107V64H57Z M67 24H107L67 44Z M114 0H164V10H124V54H164V64H114Z M124 24H164L124 44Z M171 0H181V54H221V64H171Z';
  const wordmark=(color='currentColor')=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 221 64" fill="'+color+'" aria-hidden="true" focusable="false"><path d="'+path+'"/></svg>';
  const icon='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="13" fill="'+ink+'"/><path fill="'+paper+'" d="M9 14H30V19H14V45H30V50H9Z M14 29H30L14 38Z M34 14H55V19H39V45H55V50H34Z M39 29H55L39 38Z"/></svg>';
  const iconURL='data:image/svg+xml,'+encodeURIComponent(icon);
  const css=`
    #feel-intro{--feel-paper:#faf6ef;--feel-ink:#19181b;position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;overflow:hidden;isolation:isolate;background:var(--feel-paper);color:var(--feel-ink);text-align:center;user-select:none;touch-action:manipulation;box-sizing:border-box;opacity:1}
    html[data-skin="dark"] #feel-intro{--feel-paper:#19181b;--feel-ink:#faf6ef}
    @media(prefers-color-scheme:dark){html:not([data-skin="light"]) #feel-intro{--feel-paper:#19181b;--feel-ink:#faf6ef}}
    #feel-intro .feel-intro-core{width:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(19px,3.5vw,33px);padding:30px;box-sizing:border-box}
    #feel-intro .feel-intro-wordmark{width:clamp(180px,38vw,412px);max-width:76vw;display:block;line-height:0;color:inherit;transform-origin:50% 50%;animation:feel-brand-in 430ms cubic-bezier(.2,.7,.25,1) both;will-change:transform,opacity}
    #feel-intro .feel-intro-wordmark svg{display:block;width:100%;height:auto;overflow:visible}
    #feel-intro .feel-intro-line{margin:0;color:inherit;font:500 clamp(12px,2.1vw,16px)/1.6 system-ui,-apple-system,"Segoe UI",sans-serif;letter-spacing:.13em;white-space:nowrap;animation:feel-brand-line 420ms 300ms ease-out both}
    #feel-intro .feel-intro-line strong{font-weight:750;letter-spacing:.15em}
    #feel-intro .feel-intro-line span{margin:0 .15em;opacity:.48}
    #feel-intro .feel-intro-skip{position:absolute;right:max(22px,env(safe-area-inset-right));bottom:max(22px,env(safe-area-inset-bottom));font:500 12px/1.3 system-ui,sans-serif;padding:9px 14px;border:1px solid currentColor;border-radius:999px;color:inherit;background:transparent;opacity:.64;cursor:pointer}
    #feel-intro .feel-intro-skip:hover,#feel-intro .feel-intro-skip:focus-visible{opacity:1}
    #feel-intro.feel-intro-leaving{animation:feel-brand-reveal 650ms cubic-bezier(.2,.62,.33,1) both;pointer-events:none}
    #feel-intro.feel-intro-leaving .feel-intro-wordmark{animation:feel-brand-zoom 650ms cubic-bezier(.42,.02,.68,1) both}
    #feel-intro.feel-intro-leaving .feel-intro-line,#feel-intro.feel-intro-leaving .feel-intro-skip{animation:feel-brand-out 170ms ease-out both}
    @keyframes feel-brand-in{0%{opacity:0;transform:scale(.91)}100%{opacity:1;transform:scale(1)}}
    @keyframes feel-brand-line{0%{opacity:0;transform:translateY(5px)}100%{opacity:1;transform:translateY(0)}}
    @keyframes feel-brand-zoom{0%{transform:scale(1);opacity:1}62%{opacity:1}100%{transform:scale(7.4);opacity:0}}
    @keyframes feel-brand-reveal{0%,62%{opacity:1}100%{opacity:0}}
    @keyframes feel-brand-out{to{opacity:0;transform:translateY(-3px)}}
    @media(prefers-reduced-motion:reduce){#feel-intro,#feel-intro *{animation:none!important;transition:none!important;transform:none!important}}
  `;
  let overlay=null,style=null,startedAt=0,finished=false,reduced=false,callback=null,pending=null,resolve,reject,result,error,exposed=false;
  const timers=new Set(),locked=[];
  const schedule=(fn,ms)=>{const t=setTimeout(()=>{timers.delete(t);fn()},ms);timers.add(t);return t};
  const unlock=()=>{for(const node of locked.splice(0))node.removeAttribute('inert')};
  const lock=()=>{for(const node of document.querySelectorAll('.app,#experience,#overlayRoot'))if(!node.hasAttribute('inert')){node.setAttribute('inert','');locked.push(node)}};
  function expose(){if(exposed||!callback)return;unlock();exposed=true;try{result=callback()}catch(e){error=e}}
  function finish(){
    if(finished)return;finished=true;
    for(const t of timers)clearTimeout(t);timers.clear();
    unlock();expose();
    if(overlay){overlay.remove();overlay=null;document.removeEventListener('keydown',key,true)}
    if(style){style.remove();style=null}
    if(resolve){if(error)reject(error);else resolve(result)}
  }
  function key(e){
    if(!overlay)return;
    if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();finish()}
    else if(e.key==='Tab'&&!exposed){e.preventDefault();overlay.querySelector('button')?.focus()}
  }
  function start(){
    if(typeof document==='undefined'||!document.body||overlay||finished)return;
    // The editor's stored light/dark setting is honored from the first frame.
    if(document.documentElement.hasAttribute('data-feel-studio'))try{
      const skin=localStorage.getItem('feel.ui.skin');if(skin==='light'||skin==='dark')document.documentElement.dataset.skin=skin;
    }catch(e){}
    reduced=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    startedAt=performance.now();
    style=document.createElement('style');style.textContent=css;document.head.append(style);
    overlay=document.createElement('div');overlay.id='feel-intro';
    overlay.setAttribute('aria-label','FEEL opening');
    overlay.innerHTML='<div class="feel-intro-core" role="status" aria-label="Emotions : FEEL : Expressed"><div class="feel-intro-wordmark">'+wordmark()+'</div><p class="feel-intro-line" aria-hidden="true">Emotions <span>:</span> <strong>FEEL</strong> <span>:</span> Expressed</p></div><button class="feel-intro-skip" type="button">Skip intro</button>';
    overlay.querySelector('button').addEventListener('click',finish,{once:true});
    document.body.prepend(overlay);document.addEventListener('keydown',key,true);
    // Never cover loading/error messages forever if a dependency or storage is slow.
    schedule(finish,4500);
  }
  function ready(fn=()=>{}){
    if(finished||!overlay)return Promise.resolve().then(fn);
    if(pending)return pending;
    callback=fn;lock();
    pending=new Promise((res,rej)=>{resolve=res;reject=rej});
    schedule(()=>{
      if(reduced){finish();return}
      overlay.classList.add('feel-intro-leaving');
      // Only start the recipient scene when the zoom begins to uncover it.
      schedule(expose,405);schedule(finish,650);
    },Math.max(0,(reduced?600:1300)-(performance.now()-startedAt)));
    return pending;
  }
  const source=()=> '('+installFeelBrand.toString()+')();';
  const scriptTag=()=>'<script>'+source().replace(/<\/script/gi,'<\\/script')+'<\/script>';
  const faviconTag=()=>'<link rel="icon" type="image/svg+xml" href="'+iconURL+'">';
  const api={wordmark,icon,iconURL,source,scriptTag,faviconTag,start,ready,get active(){return !!overlay}};
  globalThis.FEEL_BRAND=api;
  if(typeof document!=='undefined')start();
  return api;
}
if(typeof module!=='undefined'&&module.exports)module.exports=installFeelBrand();else installFeelBrand();
