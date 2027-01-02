const {test}=require('node:test');
const assert=require('node:assert/strict');
const M=require('../model.js');
test('all emotion presets have distinct palettes and every scene uses supported widgets',()=>{
 assert.equal(M.themes.length,12);assert.equal(new Set(M.themes.map(t=>t.bg)).size,12);
 for(const t of M.themes){const p=M.project(t.id);assert.equal(p.pages.length,2);assert.doesNotThrow(()=>M.normalize(p));assert.ok(p.pages[0].widgets.length>3);assert.ok(p.pages[0].widgets.some(w=>w.type==='image'||w.type==='gallery'));assert.ok(p.pages.flatMap(s=>s.widgets).every(w=>M.types.some(type=>type[0]===w.type)))}
});
test('all widget types create valid normalized items',()=>{const p=M.project('love',true);p.pages[0].widgets=M.types.map(x=>M.widget(x[0]));assert.equal(p.pages[0].widgets.length,41);M.ensureCanvas(p.pages[0]);assert.deepEqual(M.normalize(p),p)});
test('compressed links preserve every preset byte-for-byte',async()=>{for(const t of M.themes){const p=M.project(t.id);const token=await M.encode(p);assert.ok(token.startsWith('g.')||token.startsWith('j.'));assert.deepEqual(await M.decode(token),p)}});
test('Unicode and special text are not lost',async()=>{const p=M.project('love',true);p.title='For you — ❤️ తెలుగు';p.pages[0].widgets.push(M.widget('text',{text:'<script>not executable</script>\nLove & peace ✨'}));M.ensureCanvas(p.pages[0]);assert.deepEqual(await M.decode(await M.encode(p)),p)});
test('shared snapshot is immutable after draft changes',async()=>{const p=M.project();const expected=M.clone(p);const token=await M.encode(p);p.title='Changed title';p.pages[0].widgets=[];assert.deepEqual(await M.decode(token),expected)});
test('reordering preserves all widgets',()=>{const a=['a','b','c'];assert.equal(M.move(a,0,2),true);assert.deepEqual(a,['b','c','a']);assert.equal(M.move(a,-1,1),false);assert.equal(M.move(a,0,5),false)});
test('rejects unsupported documents, unknown widgets and duplicate IDs',()=>{assert.throws(()=>M.normalize({}));const p=M.project();p.pages[0].widgets[0].type='not-supported';assert.throws(()=>M.normalize(p));const q=M.project();q.pages[0].widgets[1].id=q.pages[0].widgets[0].id;assert.throws(()=>M.normalize(q))});
test('invalid share links fail safely',async()=>{await assert.rejects(M.decode('bad'));await assert.rejects(M.decode('g.invalid'));await assert.rejects(M.decode(''));});
test('letter supports a nested clickable phrase and a configurable action',()=>{const w=M.project('love').pages[0].widgets.find(w=>w.type==='letter');assert.equal(w.props.secretWord,'you');assert.equal(w.props.secretAction,'message');assert.ok(w.props.text.toLowerCase().includes(w.props.secretWord))});
test('all thirty-three complete compositions fit canvas and share round-trip',async()=>{assert.equal(M.templates.length,33);for(const t of M.templates){const p=M.template(t.id);assert.equal(p.settings.layout,'canvas');for(const s of p.pages){const b=M.board(s);for(const w of s.widgets)assert.deepEqual(M.clampFrame(w.frame,b),w.frame)}assert.deepEqual(await M.decode(await M.encode(p)),p)}});
test('dragging snaps and clamps both edges',()=>{const b={width:760,height:1040},f={x:100,y:100,w:200,h:300};assert.deepEqual(M.moveFrame(f,37,49,b,20),{x:140,y:140,w:200,h:300});assert.deepEqual(M.moveFrame(f,10000,-10000,b,20),{x:560,y:0,w:200,h:300})});
test('all eight resize handles respect bounds and minimum dimensions',()=>{const b={width:760,height:1040},f={x:100,y:100,w:200,h:300};for(const h of ['nw','n','ne','e','se','s','sw','w'])for(const [x,y] of [[1000,1000],[-1000,-1000],[25,45]]){const a=M.resizeFrame(f,x,y,h,b,20);assert.deepEqual(M.clampFrame(a,b),a);assert.ok(a.w>=24&&a.h>=24)}});
test('resizeBoard clips geometry within new bounds and keeps IDs and ordering',()=>{const p=M.template(),s=p.pages[0],ids=s.widgets.map(w=>w.id);M.resizeBoard(s,390,844);for(const w of s.widgets)assert.deepEqual(w.frame,M.clampFrame(w.frame,s.canvas));assert.deepEqual(s.widgets.map(w=>w.id),ids)});
test('old project with no geometry migrates without losing widgets',()=>{const p=M.project('love');delete p.settings.grid;delete p.settings.magicSpeed;const q=M.normalize(p);assert.equal(q.settings.grid,true);assert.equal(q.settings.magicSpeed,100);q.settings.layout='canvas';q.pages.forEach(M.ensureCanvas);assert.equal(q.pages.flatMap(x=>x.widgets).length,p.pages.flatMap(x=>x.widgets).length);assert.ok(q.pages.every(s=>s.widgets.every(w=>w.frame)))});
test('media budgets count embedded files and ignore ordinary URLs',()=>{assert.equal(M.mediaBytes({x:'data:image/png;base64,AAAA',y:'https://example.test'}),3);assert.equal(M.MEDIA_LIMITS.image,25*1024*1024);assert.equal(M.MEDIA_LIMITS.audio,60*1024*1024);assert.equal(M.MEDIA_LIMITS.video,150*1024*1024)});
test('media settings and customized entry consent screen round-trip',async()=>{
 const p=M.project('love',true),a=M.widget('audio',{src:'https://example.test/track.mp3',playback:'always',volume:37,loop:true,controls:false,continuous:true}),v=M.widget('video',{src:'https://example.test/clip.mp4',playback:'click',muted:true,volume:55});
 p.settings.entry={...p.settings.entry,heading:'Welcome',message:'Choose sound',soundLabel:'Yes',silentLabel:'No',image:'preset:8',accent:'#123456'};p.pages[0].widgets=[a,v,M.widget('button',{action:'playMedia',value:v.id})];M.ensureCanvas(p.pages[0]);assert.deepEqual(await M.decode(await M.encode(p)),p);
});
test('legacy autoplay migrates to opt-in always play, and old audio remains click-only',()=>{
 const p=M.project('love',true);delete p.settings.entry;
 const v=M.widget('video',{src:'https://example.test/clip.mp4'});v.props={src:v.props.src,autoplay:true};const a=M.widget('audio');a.props={src:'https://example.test/track.mp3'};p.pages[0].widgets=[a,v];
 const q=M.normalize(p);assert.equal(q.settings.entry.heading,'Ready to enter?');assert.equal(q.pages[0].widgets[0].props.playback,'click');assert.equal(q.pages[0].widgets[1].props.playback,'always');assert.equal(q.pages[0].widgets[1].props.muted,true);assert.equal(q.pages[0].widgets[1].props.autoplay,undefined);
});
test('mobile geometry is separate, bounded and included in snapshot',async()=>{const p=M.template('starlight'),s=p.pages[0],w=s.widgets[0],before=M.clone(w.frame),m=M.mobileBoard(s);w.mobileFrame=M.moveFrame(w.mobileFrame,5,21,m,1);assert.deepEqual(w.frame,before);assert.notDeepEqual(w.mobileFrame,w.frame);assert.deepEqual(M.projectView(s,true).widgets[0].frame,w.mobileFrame);assert.deepEqual(await M.decode(await M.encode(p)),p)});
test('free and grid movement use arbitrary pixels; snap uses cell increments',()=>{const b={width:760,height:1040},f={x:80,y:120,w:200,h:200};assert.deepEqual(M.moveFrame(f,17,25,b,1),{x:97,y:145,w:200,h:200});assert.deepEqual(M.moveFrame(f,17,25,b,20),{x:100,y:140,w:200,h:200})});
test('group movement preserves relative placement and bounds',()=>{const frames=[{x:20,y:30,w:100,h:100},{x:140,y:55,w:80,h:100}],a=M.moveGroup(frames,43,100,{width:250,height:250},20);assert.equal(a[1].x-a[0].x,120);assert.equal(a[1].y-a[0].y,25);assert.ok(a[1].x+a[1].w<=250);assert.ok(a[1].y+a[1].h<=250)});
test('presets provide distinct arrangements and at least six unique interactive components',()=>{const ps=M.templates.map(t=>M.template(t.id));const sig=ps.map(p=>JSON.stringify(p.pages[0].widgets.map(w=>[w.type,w.frame])));assert.equal(new Set(sig).size,M.templates.length);const types=new Set(ps.flatMap(p=>p.pages.flatMap(s=>s.widgets.map(w=>w.type))));for(const t of ['constellation','scratch','hold','carousel','puzzle','capsule'])assert.ok(types.has(t),t)});
test('Flow validates references and persists configured events',async()=>{const p=M.template(),s=p.pages[0];p.settings.flowRules=[{id:'a',sceneId:s.id,sourceId:s.widgets[0].id,event:'click',action:'message',value:'Hello'},{id:'b',sceneId:'missing',sourceId:'unknown',event:'click',action:'message',value:'No'}];const q=await M.decode(await M.encode(p));assert.equal(q.settings.flowRules.length,1);assert.equal(q.settings.flowRules[0].value,'Hello')});
test('password protection uses fresh salt and rejects incorrect passwords',async()=>{const p=M.template(),plain=await M.encode(p),encrypted=await M.encryptText(plain,'a-secure-password');assert.ok(encrypted.startsWith('e.'));assert.notEqual(encrypted,await M.encryptText(plain,'a-secure-password'));assert.equal(await M.decryptText(encrypted,'a-secure-password'),plain);await assert.rejects(M.decryptText(encrypted,'incorrect-password'));await assert.rejects(M.encryptText(plain,'short'))});
test('QR encoder produces square, non-empty local matrix',()=>{const QR=require('../assets/qr.js'),matrix=QR('https://example.test/view.html#feel=abc');assert.ok(matrix.length>=21);assert.ok(matrix.every(row=>row.length===matrix.length));assert.ok(matrix.some(row=>row.some(Boolean)));assert.throws(()=>QR('x'.repeat(3000)))});
test('Storybook presets have distinct four and six chapter experiences and working envelope defaults',async()=>{
  const a=M.template('letter-story'),b=M.template('celebration-story');
  assert.equal(a.pages.length,6);assert.equal(b.pages.length,4);assert.equal(a.settings.experienceFormat,'story');assert.equal(b.settings.experienceFormat,'story');
  for(const p of [a,b]){
    assert.equal(p.pages[0].widgets.find(w=>w.type==='envelope').props.destination,'next');
    assert.equal(p.settings.storyGate,true);
    assert.notDeepEqual(p.pages[0].canvas,p.pages[0].mobileCanvas);
    for(const s of p.pages)for(const w of s.widgets){
       assert.deepEqual(M.clampFrame(w.mobileFrame,M.mobileBoard(s)),w.mobileFrame);
       assert.deepEqual(M.clampFrame(w.frame,M.board(s)),w.frame);
    }
    assert.deepEqual(await M.decode(await M.encode(p)),p);
  }
});
test('old canvas projects and scratch cards migrate without loss and reveal settings persist',async()=>{
  const p=M.project('love',true);delete p.settings.experienceFormat;
  const w=M.widget('scratch',{text:'A little surprise'});delete w.props.revealDuration;delete w.props.revealStyle;p.pages[0].widgets.push(w);
  const q=M.normalize(p),s=q.pages[0].widgets[0];assert.equal(q.settings.experienceFormat,'canvas');assert.equal(s.props.text,'A little surprise');assert.equal(s.props.revealDuration,650);assert.equal(s.props.revealStyle,'dialog');
  s.props.revealDuration=1150;s.props.revealStyle='inline';assert.deepEqual(await M.decode(await M.encode(q)),q);
});
test('story blank mode preserves existing widget editing; custom soundtrack metadata and URLs round-trip',async()=>{
  const p=M.blankStory('love');assert.equal(p.settings.experienceFormat,'story');
  const w=M.widget('soundtrack',{tracks:[{title:'My song',artist:'My artist',url:'https://example.test/song'}]});
  p.pages[0].widgets.push(w);M.ensureCanvas(p.pages[0]);M.ensureMobile(p.pages[0]);
  assert.deepEqual(await M.decode(await M.encode(p)),p);
});
test('all 18 botanical sticker assets are independently packaged WebP images',()=>{
  global.window=global;require('../assets/presets.js');assert.equal(global.FEEL_IMAGES.length,106);
  for(const src of global.FEEL_IMAGES.slice(18,36)){assert.ok(src.startsWith('data:image/webp;base64,'));const img=Buffer.from(src.split(',')[1],'base64');assert.equal(img.toString('ascii',0,4),'RIFF');assert.equal(img.toString('ascii',8,12),'WEBP');assert.ok(img.includes(Buffer.from('ALPH'))||img.includes(Buffer.from('VP8L')));}
});
test('stationery defaults migrate and all seventeen styles survive a shared link',async()=>{
  const p=M.project('love',true);delete p.settings.stationery;
  const q=M.normalize(p);assert.equal(q.settings.stationery.style,'letter');
  assert.equal(M.stationeryStyles.length,17);
  q.pages[0].widgets=M.stationeryStyles.map(([style])=>({...M.widget('button',{label:style,action:'message',value:'Dear you,\nKeep this letter. ♡'}),stationery:{...M.stationeryDefaults(),style,ink:'#503326',title:'For you',signature:'Always',motion:'unfold',duration:1200}}));
  M.ensureCanvas(q.pages[0]);assert.deepEqual(await M.decode(await M.encode(q)),q);
});
test('stationery normalization clamps invalid inputs and preserves optional settings',()=>{
  const s=M.normalizeStationery({style:'bad',ink:'bad',size:999,duration:-99,align:'bad',signature:'Ashrit',motion:'bad'});
  assert.equal(s.style,'letter');assert.equal(s.ink,'');assert.equal(s.size,54);assert.equal(s.duration,250);assert.equal(s.signature,'Ashrit');assert.equal(s.align,'auto');assert.equal(s.motion,'auto');
});
test('each new story preset is geometrically bounded, includes its unique activity, and preserves stationery',async()=>{
  for(const [id,type] of [['open-when-story','openwhen'],['flower-story','bouquet'],['vow-story','choice'],['quiet-story','hold']]){
    const p=M.template(id);assert.equal(p.settings.experienceFormat,'story');assert.ok(p.pages.flatMap(s=>s.widgets).some(w=>w.type===type));
    for(const s of p.pages)for(const w of s.widgets){
      assert.deepEqual(w.mobileFrame,M.clampFrame(w.mobileFrame,M.mobileBoard(s)));
      assert.deepEqual(w.frame,M.clampFrame(w.frame,M.board(s)));
    }
    assert.deepEqual(await M.decode(await M.encode(p)),p);
  }
});
test('personal notes, bouquet flowers and Flow overrides survive JSON and URL round trips',async()=>{
  const p=M.project('love',true),s=p.pages[0],note=M.widget('openwhen');note.props.notes[0].stationery={...M.stationeryDefaults(),style:'postcard'};
  const bouquet=M.widget('bouquet',{flowers:[{src:'preset:35',text:'A little note',label:'Gardenia'}]});s.widgets=[note,bouquet];
  p.settings.flowRules=[{id:'flow1',sceneId:s.id,sourceId:bouquet.id,event:'complete',action:'message',value:'Thank you',stationery:{...M.stationeryDefaults(),style:'royal'}}];M.ensureCanvas(s);assert.deepEqual(await M.decode(await M.encode(p)),p);
});
test('all four physical paper material textures are included',()=>{global.window=global;require('../assets/presets.js');for(const src of global.FEEL_IMAGES.slice(36,40)){assert.ok(src.startsWith('data:image/webp;base64,'));assert.ok(src.length>4000)}});
test('project personalization is bounded and round-trips in shared experience',async()=>{
 const p=M.template('letter-story');p.settings.personalization=M.normalizePersonal({recipient:'Ashrit',sender:'Me',nickname:'Sunshine',occasion:'Birthday',date:'1 January'});
 assert.equal(p.settings.personalization.recipient,'Ashrit');assert.ok(p.pages[1].widgets.some(w=>w.props.text?.includes('{{recipient}}')));assert.deepEqual(await M.decode(await M.encode(p)),p);
 assert.equal(M.normalizePersonal({recipient:'x'.repeat(200)}).recipient.length,100);
});

test('custom stationery preserves safe image, fit, writing margins and peel motion',async()=>{
 const p=M.project('love',true),w=M.widget('button',{action:'message',value:'A personal note'});
 w.stationery=M.normalizeStationery({style:'custom',image:'data:image/png;base64,AAAA',fit:'contain',ratio:'3/4',insetX:20,insetTop:8,insetBottom:15,wash:18,motion:'peel'});p.pages[0].widgets.push(w);M.ensureCanvas(p.pages[0]);assert.equal(w.stationery.motion,'peel');assert.equal(M.mediaBytes(w.stationery),3);assert.equal(M.normalizeStationery({image:'javascript:alert(1)',insetX:200}).image,'');assert.equal(M.normalizeStationery({insetX:200}).insetX,35);assert.deepEqual(await M.decode(await M.encode(p)),p);
});
test('Magic Design interprets romantic scrapbook prompt locally and preserves names and own words',async()=>{
 const result=M.designFromPrompt('Create a dark red wood-textured romantic long-distance gift website, scrapbook, stars and bows, cinematic', {recipient:'Mira',sender:'Ashrit',message:'My original letter.',title:'Our story'});
 const p=result.project;assert.equal(result.preset,'letter-story');assert.equal(p.pages.length,6);assert.equal(p.theme.bg,'#351c23');assert.equal(p.settings.stationery.style,'scrapbook');assert.equal(p.settings.magic,'stardust');assert.equal(p.settings.cinematic,true);assert.equal(p.settings.personalization.recipient,'Mira');assert.ok(p.pages.flatMap(s=>s.widgets).some(w=>w.props.text==='My original letter.'));assert.deepEqual(await M.decode(await M.encode(p)),p);
 const b=M.designFromPrompt('An apology', {format:'canvas'});assert.equal(b.preset,'begin-again');
});
test('cinematic film template has manual opener and finale, timed scenes, bounded layout and safe defaults',async()=>{
 const p=M.template('film-story');assert.equal(p.pages.length,4);assert.equal(p.settings.cinematic,true);assert.deepEqual(p.pages.map(s=>s.filmSeconds),[0,12,12,0]);for(const s of p.pages)for(const w of s.widgets){assert.deepEqual(M.clampFrame(w.frame,M.board(s)),w.frame);assert.deepEqual(M.clampFrame(w.mobileFrame,M.mobileBoard(s)),w.mobileFrame)}assert.deepEqual(await M.decode(await M.encode(p)),p);
 assert.equal(M.project('love').settings.cinematic,false);p.pages[1].filmSeconds=999;assert.equal(M.normalize(p).pages[1].filmSeconds,120);
});
test('decorative flower can carry a standalone action and distinct stationery',async()=>{
 const p=M.project('love',true),w=M.widget('sticker',{src:'preset:30',alt:'Open my note'});w.action={type:'message',value:'A secret from this flower'};w.stationery={...M.stationeryDefaults(),style:'kraft',motion:'peel'};p.pages[0].widgets.push(w);M.ensureCanvas(p.pages[0]);assert.deepEqual(await M.decode(await M.encode(p)),p);
});
test('Cinema timings clamp, preserve fractional seconds and round-trip',async()=>{const p=M.template('secret-film'),s=p.pages[1],w=s.widgets[0];w.cue=M.normalizeCue({start:1.26,end:8.64,enter:'zoom',exit:'fade',duration:900});assert.equal(w.cue.start,1.3);assert.equal(w.cue.end,8.6);assert.equal(M.cueActive(w.cue,1.2),false);assert.equal(M.cueActive(w.cue,4),true);assert.equal(M.cueActive(w.cue,8.6),false);assert.equal(M.normalizeCue({start:400,end:-1}).end,120);assert.deepEqual(await M.decode(await M.encode(p)),p);assert.ok(M.cinemaLength(s)>=12)});
test('all six Magic Moments and five paper gestures persist',async()=>{const p=M.project('love',true);p.pages[0].widgets=M.momentPresets.map(t=>M.widget('moment',{kind:t.id,image:t.image}));p.pages[0].widgets.push(M.widget('scrapbook',{pages:M.paperGestures.map(g=>({title:g,gesture:g,cover:'Open',text:'Hello',image:''}))}));M.ensureCanvas(p.pages[0]);assert.deepEqual(await M.decode(await M.encode(p)),p);assert.equal(M.momentPresets.length,6);assert.equal(M.paperGestures.length,5)});
test('handwriting and signature images survive normalized stationery, unsafe formats rejected',()=>{const img='data:image/png;base64,YQ==';const cfg=M.normalizeStationery({handwrittenImage:img,signatureImage:img,signatureWidth:120,handwrittenMode:'replace',handwrittenAlt:'My handwritten note'});assert.equal(cfg.handwrittenImage,img);assert.equal(cfg.signatureImage,img);assert.equal(cfg.signatureWidth,100);assert.equal(cfg.handwrittenMode,'replace');assert.equal(M.normalizeStationery({signatureImage:'javascript:alert(1)'}).signatureImage,'')});
test('component capture preserves internal actions and remaps IDs independently on insertion',()=>{const p=M.project('love',true);const s=p.pages[0],a=M.widget('button'),b=M.widget('moment'),c=M.widget('button');a.props.action='reveal';a.props.value=b.id;c.props.action='scene';c.props.value=s.id;a.group=b.group='group1';b.cue=M.normalizeCue({start:2,end:7});s.widgets=[a,b,c];M.ensureCanvas(s);M.ensureMobile(s);p.settings.flowRules=[{id:'flow',sceneId:s.id,sourceId:a.id,event:'click',action:'reveal',value:b.id}];const comp=M.captureComponent(p,s.id,[a.id,b.id,c.id],'My design');assert.equal(comp.widgets[2].props.action,'none');assert.equal(comp.widgets[0].props.value,b.id);const ids=M.insertComponent(p,s.id,comp);assert.equal(new Set(ids).size,3);assert.ok(ids.every(id=>![a.id,b.id,c.id].includes(id)));assert.equal(s.widgets[3].props.value,ids[1]);assert.equal(s.widgets[3].group,s.widgets[4].group);assert.notEqual(s.widgets[3].group,a.group);assert.equal(s.widgets[4].cue.start,2);assert.ok(p.settings.flowRules.some(r=>r.sourceId===ids[0]&&r.value===ids[1]));assert.throws(()=>M.normalizeComponent({}))});
test('publishing audit flags missing media, invalid action, undersized frames and late cues',()=>{const p=M.project('love',true),s=p.pages[0];s.filmSeconds=4;const a=M.widget('image',{src:''}),b=M.widget('button',{action:'scene',value:'unknown'});b.cue=M.normalizeCue({start:5});b.frame={x:0,y:0,w:30,h:24};s.widgets=[a,b];M.ensureCanvas(s);assert.ok(['media','action','size','timing'].every(code=>M.auditProject(p).some(x=>x.code===code)))});
test('new film preset has bounded desktop and mobile frames and interactive finale',()=>{const p=M.template('secret-film');assert.equal(p.pages.length,4);assert.equal(p.settings.cinematic,true);assert.ok(p.pages[3].widgets.some(w=>w.type==='scrapbook'));assert.ok(p.pages.flatMap(s=>s.widgets).some(w=>w.type==='moment'));for(const s of p.pages)for(const w of s.widgets){assert.deepEqual(M.clampFrame(w.frame,M.board(s)),w.frame);assert.deepEqual(M.clampFrame(w.mobileFrame,M.mobileBoard(s)),w.mobileFrame)}});
test('presentation format is independent of the editor complexity and preserves scenes and cues',async()=>{const p=M.template('secret-film'),pages=M.clone(p.pages),theme=M.clone(p.theme);assert.equal(M.experienceFormat(p),'cinema');M.setExperienceFormat(p,'story');assert.equal(M.experienceFormat(p),'story');assert.equal(p.settings.cinematic,false);assert.deepEqual(p.pages,pages);M.setExperienceFormat(p,'canvas');assert.equal(M.experienceFormat(p),'canvas');M.setExperienceFormat(p,'cinema');assert.equal(M.experienceFormat(p),'cinema');assert.deepEqual(p.pages,pages);assert.deepEqual(p.theme,theme);assert.deepEqual(await M.decode(await M.encode(p)),p);assert.equal(M.editorLevel('cinema'),'studio');assert.equal(M.editorLevel('studio'),'studio');assert.equal(M.editorLevel('simple'),'simple');assert.equal(M.editorLevel(null),'simple')});
test('all presentation formats have usable blank projects and correctly classified presets',()=>{for(const t of M.templates)assert.equal(M.presetExperienceFormat(t),M.experienceFormat(M.template(t.id)));for(const f of ['canvas','story','cinema','gifts']){const p=M.blankExperience('love',f);assert.equal(M.experienceFormat(p),f);assert.ok(p.pages.length);assert.doesNotThrow(()=>M.normalize(p))}});
test('beginner cinematic motion presets are ordinary normalized cues; complex cues stay custom',()=>{for(const style of ['always','fade','gentle','later','zoom']){const cue=M.defaultCinemaCue(style);assert.equal(M.cinemaCueStyle(cue),style);if(cue)assert.deepEqual(M.normalizeCue(cue),cue)}assert.equal(M.cinemaCueStyle(M.normalizeCue({start:2,end:4,exit:'fade'})),'custom')});
test('Magic Design respects explicit Canvas, Storybook and Cinema selections',()=>{for(const format of ['canvas','story','cinema','gifts'])assert.equal(M.experienceFormat(M.designFromPrompt('A magical cinematic story', {format}).project),format)});
test('typed colour parser accepts HEX and RGB and rejects malformed input',()=>{
 for(const [input,expected] of [['#AbC','#aabbcc'],['FFAACC','#ffaacc'],['rgb(20, 40, 60)','#14283c'],['rgb(35 216 173)','#23d8ad'],['0, 17, 255','#0011ff'],['','']])assert.equal(M.parseColor(input),expected)
 for(const input of ['#xyz','#aabb','rgb(256,0,0)','rgb(-1,2,3)','url(x)','red'])assert.equal(M.parseColor(input),null)
});
test('widget-specific colours preserve legacy inheritance and survive sharing',async()=>{
 const p=M.template('letter-story'),s=p.pages.find(q=>q.widgets.some(w=>w.type==='soundtrack')),sound=s.widgets.find(w=>w.type==='soundtrack');
 sound.props.tracks=sound.props.tracks.slice(0,1);const hold=M.widget('hold');hold.frame=M.placeFrame(s,'hold');Object.assign(hold.style,{controlFill:'rgb(20, 40, 60)',controlInk:'#abc',controlBorder:'#224466',progressFill:'23D8AD',progressTrack:'#232323'});s.widgets.push(hold);M.ensureMobile(s);const normalized=M.normalize(p),h=normalized.pages.find(q=>q.id===s.id).widgets.find(w=>w.id===hold.id);assert.equal(h.style.controlFill,'#14283c');assert.equal(h.style.controlInk,'#aabbcc');assert.equal(h.style.progressFill,'#23d8ad');assert.equal(normalized.pages.find(q=>q.id===s.id).widgets.find(w=>w.id===sound.id).props.tracks.length,1);assert.equal(M.widget('hold').style.controlFill,undefined);assert.deepEqual(await M.decode(await M.encode(normalized)),normalized)
});
test('click-to-add prefers open canvas space while drop retains explicit placement',()=>{
 const s={canvas:{width:760,height:900},widgets:[{frame:{x:100,y:0,w:560,h:500}}]};const f=M.placeFrame(s,'hold');assert.ok(f.y>=500);assert.ok(f.h>=260);assert.deepEqual(M.placeFrame(s,'hold',{x:300,y:300}),{x:150,y:168,w:300,h:265})
});
test('rotation wraps correctly, and independent mobile rotation survives sharing',async()=>{
 assert.equal(M.rotation(375),15);assert.equal(M.rotation(-195),165);assert.equal(M.rotation('bad'),0);const p=M.template('letter-story'),w=p.pages[0].widgets[0];w.style.rotation=25;w.mobileRotation=-55;const q=await M.decode(await M.encode(p));assert.equal(q.pages[0].widgets[0].style.rotation,25);assert.equal(M.projectView(q.pages[0],true).widgets[0].style.rotation,-55)
});
test('rotated resize handles use local element axes and stay inside logical canvas bounds',()=>{
 const b={width:760,height:1040},f={x:250,y:250,w:200,h:100};const e=M.resizeRotatedFrame(f,0,50,'e',b,1,false,90);assert.equal(e.w,250);assert.equal(e.h,100);assert.equal(e.y,275);for(const angle of [-150,-90,-30,45,90,135])for(const handle of ['nw','n','ne','e','se','s','sw','w']){const r=M.resizeRotatedFrame(f,100,-250,handle,b,10,false,angle);assert.deepEqual(M.clampFrame(r,b),r)}
});
test('all ten Cinema presets have different opening designs and valid mobile/desktop frames',()=>{
 const presets=M.templates.filter(t=>M.presetExperienceFormat(t)==='cinema');assert.equal(presets.length,10);const ps=presets.map(t=>M.template(t.id));assert.equal(new Set(ps.map(p=>JSON.stringify([p.theme.bg,p.pages[0].widgets.map(w=>[w.type,w.frame])]))).size,10);
 for(const p of ps){assert.ok(p.pages.length>=3);for(const s of p.pages){for(const w of s.widgets){assert.deepEqual(M.clampFrame(w.frame,M.board(s)),w.frame);assert.deepEqual(M.clampFrame(w.mobileFrame,M.mobileBoard(s)),w.mobileFrame)}}assert.equal(M.auditProject(p).filter(x=>x.severity==='error').length,0)}
 for(const id of ['party-film','archive-film','night-film','garden-film'])assert.ok(M.template(id).pages.some(s=>s.filmSeconds>0))
});
