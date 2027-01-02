/* Decide the recommended transport without changing a user's project. */
(function(root){
 const DIRECT_MEDIA=160000,DIRECT_URL=8000,QR_URL=2900,HTML_MAX=8*1024*1024,HTML_TRY_PACKAGE_MAX=5*1024*1024;
 function classify(mediaBytes,url){if(mediaBytes>DIRECT_MEDIA||!url||url.length>DIRECT_URL)return {kind:'file',qr:false};return {kind:'link',qr:url.length<=QR_URL}}
 function canTryHTML(size){return Number.isFinite(size)&&size<=HTML_TRY_PACKAGE_MAX}
 function canUseHTML(size){return Number.isFinite(size)&&size>0&&size<=HTML_MAX}
 function origins(href){const u=new URL(href);return u.protocol==='file:'?{recipient:'https://ashritom.github.io/feel-studio/viewer/',viewer:'https://ashritom.github.io/feel-studio/viewer/'}:{recipient:new URL('viewer/',u).href,viewer:new URL('viewer/',u).href}}
 function message(viewer){return 'Someone made a special gift for you. Open the attached .feel gift with FEEL Viewer. If it is not installed, open '+viewer+' and choose Get FEEL Viewer (when offered), or Open gift. On supported devices, use Open with or Share → FEEL Viewer.'}
 const api={DIRECT_MEDIA,DIRECT_URL,QR_URL,HTML_MAX,HTML_TRY_PACKAGE_MAX,classify,canTryHTML,canUseHTML,origins,message};
 if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.FEEL_SHARING=api;
})(globalThis);
