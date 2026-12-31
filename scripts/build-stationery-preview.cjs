const fs=require('node:fs'),path=require('node:path');
global.window=global;
const brand=require('../assets/brand.js');
const M=require('../model.js'),{renderExperience,EXPERIENCE_CSS}=require('../renderer.js');
require('../assets/presets.js');require('../assets/export-fonts.js');
const p=M.project('love',true);p.title='FEEL — The Stationery Collection';
Object.assign(p.theme,{bg:'#3b2430',fg:'#f7e7d0',accent:'#e8b6a4',surface:'#f6e8d5',font:'Cormorant',body:'DM Sans'});
Object.assign(p.settings,{layout:'canvas',mobileLayouts:true,showNav:false,texture:'wood',magic:'blossoms',magicIntensity:18,magicSpeed:60,magicOpacity:36,grid:false,snap:false});
const s=p.pages[0];s.name='The stationery collection';s.canvas={width:760,height:1540};s.mobileCanvas={width:390,height:1650};
const make=(type,props,frame,mobileFrame,style={},mobileSize)=>({...M.widget(type,props,{padding:6,margin:0,...style}),frame:{x:frame[0],y:frame[1],w:frame[2],h:frame[3]},mobileFrame:{x:mobileFrame[0],y:mobileFrame[1],w:mobileFrame[2],h:mobileFrame[3]},...(mobileSize?{mobileSize}:{})});
s.widgets=[make('heading',{text:'Words, worth keeping.'},[40,38,680,135],[18,28,354,125],{size:76,color:p.theme.fg},49),make('text',{text:'Choose a paper to see how your message comes to life.'},[60,186,640,72],[18,155,354,83],{font:'Caveat',size:30,color:p.theme.fg},24),make('sticker',{src:'preset:30',alt:'Ranunculus flowers'},[0,232,155,180],[0,220,98,118],{rotation:-20,padding:0}),make('sticker',{src:'preset:35',alt:'Pink gardenia'},[610,1310,150,185],[290,1480,95,125],{rotation:15,padding:0})];
const messages={
 plain:'There are little things I want to tell you. Thank you for being exactly who you are.',
 letter:'My dearest,\n\nEven the quietest days feel brighter with you in them. I hope you know how much the little things mean to me.',
 royal:'My dearest,\n\nOf the many beautiful things in this world, the time we share is the one I treasure most.',
 crumpled:'I have been carrying these words for a while. I am grateful that our paths crossed, and I hope we keep finding reasons to smile.',
 blush:'A little note to remind you that you are loved, appreciated and thought of more often than you know.',
 notebook:'A reminder for a quiet morning:\n\nYou do not have to have it all figured out. Take life one little moment at a time.',
 postcard:'Wish you were here. Until then, I am sending all the warmth of this little corner of the world, wherever you may be.',
 midnight:'When the night is quiet, remember that someone is cheering for you. May tomorrow find you with a little more hope.'
};
for(const [i,[style,name]] of M.stationeryStyles.entries()){
 const col=i%2,row=Math.floor(i/2),w=make('button',{label:name,action:'message',value:messages[style]||"My dearest,\n\nA small note can hold a whole world of feeling. I hope this one stays with you."},[105+col*280,280+row*122,270,95],[20+col*178,270+row*137,172,105],{padding:5,background:'',size:18},16);
 w.stationery={...M.stationeryDefaults(),style,signature:'With love',seal:'auto',...(style==='custom'?{image:global.FEEL_IMAGES[37],fit:'fill',ratio:'4/3',insetX:16,insetTop:15,insetBottom:15}: {})};
 s.widgets.push(w);
}
s.widgets.push(make('text',{text:'Every message is yours to personalize in FEEL Studio.'},[85,1450,590,65],[18,1550,354,88],{font:'Caveat',size:31,color:p.theme.fg},23));
M.ensureCanvas(s);M.ensureMobile(s);
const safe=x=>JSON.stringify(x).replace(/</g,'\\u003c');
const css=EXPERIENCE_CSS.replace(/@font-face\{[^}]+\}/g,'')+global.FEEL_FONT_CSS;
const html='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+brand.faviconTag()+'<title>'+p.title+'</title><style>html,body{margin:0;min-height:100%}#experience{min-height:100vh}'+css+'</style></head><body>'+brand.scriptTag()+'<main id="experience"></main><script>const EXPERIENCE_CSS='+safe(EXPERIENCE_CSS)+';window.FEEL_IMAGES='+safe(global.FEEL_IMAGES)+';window.FEEL_FONT_CSS='+safe(global.FEEL_FONT_CSS)+';const renderExperience='+renderExperience.toString().replace(/<\/script/gi,'<\\/script')+';FEEL_BRAND.ready(()=>renderExperience(document.getElementById("experience"),'+safe(p)+'));<\/script></body></html>';
const out=process.argv[2]||path.resolve(__dirname,'../FEEL-Stationery-Preview.html');
fs.writeFileSync(out,html);console.log('Created '+out+' ('+Buffer.byteLength(html)+' bytes)');
