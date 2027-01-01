// Internal scene navigation does not modify the URL. A new share token in this
// same tab is a new recipient experience, and must initialize from scratch.
window.addEventListener('hashchange',()=>location.reload());
(async()=>{
 const root=document.getElementById('experience');let token=location.hash.replace(/^#(?:feel=)?/,'');
 const reveal=fn=>globalThis.FEEL_BRAND?FEEL_BRAND.ready(fn):Promise.resolve().then(fn);
 const open=async(payload,intro=false,json=false)=>{const p=json?FEEL.normalize(typeof payload==='string'?JSON.parse(payload):payload):await FEEL.decode(payload);const draw=()=>{document.title=p.title;renderExperience(root,p)};if(intro)await reveal(draw);else draw()};
 let hosted=false;
 try{
  const id=new URL(location.href).searchParams.get('gift');if(id){if(!/^[A-Za-z0-9_-]{20,32}$/.test(id))throw Error('Invalid gift');const response=await fetch(new URL('api/gift/'+id,location.href),{cache:'no-store'});if(!response.ok)throw Error('Gift expired or unavailable');const data=await response.json();hosted=true;if(data.encoding==='json'){await open(data.payload,true,true);return}token=data.payload}
  if(!token.startsWith('e.')){await open(token,true);return}
  // The password is never transmitted: both ciphertext and password stay in this browser.
  await reveal(()=>{root.innerHTML='<section style="min-height:100vh;display:grid;place-items:center;padding:20px;background:#1d1725;color:#fff;font-family:system-ui"><form style="width:min(100%,410px);padding:32px;border-radius:20px;background:#2b2335;box-sizing:border-box"><h1 style="font-size:28px;margin:0 0 12px">Unlock your experience</h1><p style="line-height:1.6;color:#ddd1df">Enter the password shared with you. The experience is encrypted on this device.</p><label for="unlock-password">Password</label><input required autocomplete="current-password" type="password" id="unlock-password" style="width:100%;box-sizing:border-box;margin:9px 0 12px;padding:12px;border-radius:8px;border:1px solid #87788f;background:#fff;color:#231d29;font-size:16px"><button style="width:100%;padding:12px;border:0;border-radius:8px;background:#9672e5;color:white;font-size:16px;font-weight:700">Unlock</button><p role="status" style="font-size:14px;color:#f1b9c6"></p></form></section>';
  const form=root.querySelector('form'),field=form.querySelector('input'),status=form.querySelector('[role=status]'),btn=form.querySelector('button');form.onsubmit=async e=>{e.preventDefault();btn.disabled=true;status.textContent='Unlocking…';try{await open(await FEEL.decryptText(token,field.value),false,hosted)}catch(e){status.textContent='Incorrect password, damaged link, or unsupported browser.';field.value='';btn.disabled=false;field.focus()}};field.focus()})
 }catch(e){await reveal(()=>{root.textContent='This experience could not be opened. Please ask the sender for the complete link.';root.style.cssText='padding:50px 25px;text-align:center;font:18px system-ui;color:#502832'})}
})();
