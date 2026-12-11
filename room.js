(() => {
'use strict';
const $ = s => document.querySelector(s);
const room=$('#room'),scene=$('#scene'),actor=$('#actor'),hit=$('#cat-hit'),cat=$('#cat'),ctx=cat.getContext('2d'),shadow=$('#shadow'),door=$('#door');
const art=window.catArt, pickers=[...document.querySelectorAll('[data-cat]')];
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const clamp=(x,a,b)=>Math.min(Math.max(x,a),Math.max(a,b));
const mix=(a,b,u)=>a+(b-a)*u;
const words={
 zh:{lang:'中文',models:'产品系列',fit:'尺寸对比',faq:'常见问题',category:'宠物烘干机',first:'吹着暖风，',second:'打个小盹。',lead:'暖风从脚底轻轻吹起。',lead2:'隔着一扇窗，它抬头就能看见你。',details:'了解 XD80',choose:'换只猫试试',invite:'拖我进去吧',dream:'呼噜呼噜～',again:'抱出来',cats:['深咖长毛猫','浅灰长毛猫','黑白短毛猫'],sound:['声音关','声音开'],cart:'购物车',menu:'菜单',hint:'按住猫咪拖到烘干机里，也可以轻点猫咪或按回车键。再次操作可抱出来。',out:'已回到地板上',in:'正在看彩球',nap:'趴下来打起了盹',go:'抱进烘干机',language:'切换语言'},
 ja:{lang:'日本語',models:'製品一覧',fit:'サイズ比較',faq:'よくある質問',category:'ペット用ドライルーム',first:'そよ風に、',second:'うとうと。',lead:'足もとから、やさしい風。',lead2:'見上げれば、窓の向こうにいつもの顔。',details:'XD80 を見る',choose:'猫を選ぶ',invite:'ドラッグしてね',dream:'すやすや〜',again:'外に出す',cats:['こげ茶の長毛猫','淡いグレーの長毛猫','白黒の短毛猫'],sound:['音声オフ','音声オン'],cart:'カート',menu:'メニュー',hint:'猫をドラッグして中に入れるか、タップまたは Enter キーで移動します。もう一度で外に出ます。',out:'お部屋に戻りました',in:'ボールを見ています',nap:'すやすや眠っています',go:'中に入れる',language:'言語を切り替える'},
 en:{lang:'EN',models:'Our models',fit:'Compare sizes',faq:'FAQ',category:'Pet drying room',first:'Warm air.',second:'Soft purrs.',lead:'A gentle breeze from below.',lead2:'A familiar face just beyond the glass.',details:'Explore XD80',choose:'Choose a cat',invite:'Drag me inside!',dream:'Purrr…',again:'Lift out',cats:['Dark longhair','Silver longhair','Tuxedo cat'],sound:['Sound off','Sound on'],cart:'Cart',menu:'Menu',hint:'Drag the cat into the dryer, tap or press Enter. Repeat to take the cat out.',out:'Back on the floor',in:'Watching the colorful balls',nap:'Curled up for a nap',go:'Move inside',language:'Change language'}
};
let lang = new URLSearchParams(location.search).get('lang') || 'zh';
if (!Object.hasOwn(words,lang)) lang='zh';
let roomVisible=true;
let selected=0,mode='home',drag=null,journey=null,layout,mouse=null,gx=0,gy=0,roll=0,frame=0,then=0,since=0,wake=0,pose=null,lastKey='',lastClip='',voice=false;
const sleeping=new Image();
sleeping.src='assets/sleep.webp';
// Each pair shares a floor line. Per-cat offsets keep the planted paw steady.
const playful=[
 {name:'dark',offset:[0,37],feet:932,pad:[579,262]},
 {name:'light',offset:[37,68],feet:925,pad:[675,248]},
 {name:'tuxedo',offset:[18,42],feet:939,pad:[618,277]}
];
playful.forEach(item=>{item.image=new Image();item.image.src='assets/'+item.name+'-play.webp'});
const sprites=art.flatMap(a=>[...a.poses,a.pupils]);
for(const sprite of sprites){sprite.image=new Image();sprite.image.src=sprite.file;}
const pictures=[...sprites.map(s=>s.image),sleeping,...playful.map(f=>f.image)];
async function ready(picture){
 for(let attempt=0;attempt<3;attempt++){
  try{
   await picture.decode();lastKey='';queue();
   return;
  }catch{
   if(attempt===2){console.warn('Image unavailable',picture.src);return}
   await new Promise(resolve=>setTimeout(resolve,240+attempt*500+Math.random()*140));
   picture.src=picture.src;
  }
 }
}
pictures.forEach(ready);
const loaded=img=>img.complete && !!img.naturalWidth;
const home=()=>mode==='home';
const occupied=()=>mode==='inside'||mode==='sleep'||mode==='play';
const running=()=>mode==='travel'||mode==='drag';
function sync(){
 const t=words[lang];
 $('#sound-copy').textContent=t.sound[+voice];$('#sound').setAttribute('aria-pressed',voice);
 $('#again').disabled=!occupied();$('#invite').disabled=!home();
 $('#door').disabled=running();
 hit.setAttribute('aria-label',t.cats[selected]+' · '+(occupied()?t.again:t.go));
 door.setAttribute('aria-label',occupied()?t.again:t.go);
 $('.purr').textContent=mode==='play'?({zh:'咦，球球！',ja:'ボールだ！',en:'Ooh, a ball!'})[lang]:
   mode==='inside'?({zh:'暖暖的～',ja:'ぽかぽか〜',en:'So cozy!'})[lang]:t.dream;
 pickers.forEach((p,i)=>{p.setAttribute('aria-pressed',i===selected);p.setAttribute('aria-label',t.cats[i]);p.title=t.cats[i]});
}
function changeLanguage(code) {
 lang=code; const t=words[lang];
 document.documentElement.lang=lang==='zh'?'zh-Hans':lang;
 document.title='Pet Dry Room · XD80 '+t.category;
 document.querySelectorAll('[data-copy]').forEach(el=>el.textContent=t[el.dataset.copy]);
 $('#lang').value=lang; $('#lang').setAttribute('aria-label',t.language);
 $('#lang-label').textContent=t.lang;$('#invite').textContent=t.invite;
 $('#instructions').textContent=t.hint;$('.picker').setAttribute('aria-label',t.choose);
 $('#cart').setAttribute('aria-label',t.cart);
 $('#cart').href='https://pet-dry-room-gallery.hraye.chatgpt.site/'+(lang==='ja'?'':lang+'/')+'cart.html';
 $('.hamburger').setAttribute('aria-label',t.menu);
 $('#next-section').setAttribute('aria-label',t.models);
 window.renderCollection(lang);
 sync();
}
$('#lang').onchange=e=>{
 changeLanguage(e.target.value);
 let url=new URL(location.href);url.searchParams.set('lang',lang);
 if(location.protocol!=='file:')history.replaceState(null,'',url);
};
const menu=$('.hamburger'),nav=$('#links');
function toggleNav(open){menu.setAttribute('aria-expanded',open);nav.classList.toggle('shown',open)}
menu.onclick=()=>toggleNav(!nav.classList.contains('shown'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggleNav(false)});
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{
 toggleNav(false);window.showDetails(b.dataset.view,lang);
});
$('.mast .brand').onclick=e=>{e.preventDefault();selectCat(0);toggleNav(false)};
// These strips join the two rigid faces around both rounded perimeters.
// Coordinates are in the same 539 x 560 front elevation as the SVG skins.
function buildDoorEdges(){
 const edges=$('.door-edges');
 function rim(x,y,w,h,r,inner){
  const contour=[];
  const centers=[[x+w-r,y+r],[x+w-r,y+h-r],[x+r,y+h-r],[x+r,y+r]];
  for(let corner=0;corner<4;corner++){
   const [cx,cy]=centers[corner];
   for(let j=0;j<=12;j++){
    const angle=(corner-1+j/12)*Math.PI/2;
    contour.push([cx+Math.cos(angle)*r,cy+Math.sin(angle)*r]);
   }
  }
  contour.forEach(([x,y],idx)=>{
   const [nextX,nextY]=contour[(idx+1)%contour.length];
   const dx=nextX-x,dy=nextY-y,angle=Math.atan2(dy,dx);
   const length=Math.hypot(dx,dy);
   const wall=document.createElement('i');
   const normal=(inner?-1:1)*(-.28*Math.sin(angle)+.92*Math.cos(angle));
   const light=(inner?77:86)+normal*(inner?11:10);
   Object.assign(wall.style,{
     left:(100*x/539)+'%',top:(100*y/560)+'%',width:(100*(length+1.3)/539)+'%',
     transform:'rotateZ('+angle+'rad) rotateX(-90deg)',
     background:'linear-gradient(180deg,hsl(31 37% '+(light+6)+'%),hsl(30 33% '+light+'%) 22%,hsl(29 31% '+(light-3)+'%) 83%,hsl(28 27% '+(light-13)+'%))'
   });
   edges.append(wall);
  });
 }
 rim(0,0,539,560,88,false);
 rim(53,80,433,395,46,true);
}
buildDoorEdges();
const colors=['#ed827f','#ffcc53','#8abdb9','#edac62','#a6be79','#ec998e','#e59b42','#82afc5','#eb795a','#f6c854','#97b379','#ed9778','#8fbcb5','#d5896b','#e7af53','#9ebd7c'];
colors.forEach((color,i)=>{
 const b=document.createElement('i'); b.style.setProperty('--tone',color); b.style.left=(25+i*3.12)+'%';$('#beads').append(b);
});
const balls=window.createDoorBalls($('#beads'));
const between=(min,max)=>min+Math.random()*(max-min);
let rounds=0,swatAt=0,swatEnd=0,swatHold=0,fadeDuration=0;
function setMode(state,next=null){
 clearTimeout(wake);
 room.querySelector('.settling')?.remove();
 mode=room.dataset.mode=state;since=performance.now();sync();mixAudio();
 room.classList.remove('target');
 fadeDuration=0;
 if(state==='inside'){
  // Keep the first visit playful. On later visits a sleepy cat may doze first.
  const firstVisit=next===null;
  if(firstVisit){next=rounds++===0||Math.random()<.68?'play':'sleep'}
  const wait=firstVisit?between(1450,2050):next==='play'?between(1050,1650):between(780,1250);
  wake=setTimeout(()=>changePose(next),wait);
 }else if(state==='play'){
  swatAt=since+between(390,730);swatEnd=0;
  wake=setTimeout(()=>changePose('inside','sleep'),between(5100,8000));
 }else if(state==='sleep'){
  wake=setTimeout(()=>changePose('inside','play'),between(7500,12000));
 }else balls.reset();
 if(!running()){
  const t=words[lang],playing={zh:'正在隔着玻璃拍彩球',ja:'窓越しにボールを追いかけています',en:'Pawing at the balls through the glass'};
  $('#status').textContent=t.cats[selected]+' · '+(home()?t.out:mode==='inside'?t.in:mode==='play'?playing[lang]:t.nap);
 }
 queue();
}
// Cross-fade only at changes of posture. The glass, airflow and ball simulation
// stay mounted continuously while the cat rests, watches and reaches again.
function changePose(state,next=null){
 if(!occupied())return;
 if(drag||document.hidden){wake=setTimeout(()=>changePose(state,next),450);return}
 if(state==='play'&&!loaded(playful[selected].image)){state='sleep'}
 if(state==='sleep'&&!loaded(sleeping)){
  if(loaded(playful[selected].image))state='play';
  else{wake=setTimeout(()=>changePose(state,next),700);return}
 }
 const prev=mode;
 const duration=reduce.matches?0:state==='sleep'||prev==='sleep'?500:210;
 setMode(state,next);
 if(!duration||!pose)return;
 const layer=document.createElement('div'),still=document.createElement('canvas'),l=layout;
 Object.assign(layer.style,{position:'absolute',left:l.dx+'px',top:l.dy+'px',width:l.dw+'px',height:l.dh+'px',
  borderRadius:'12%',overflow:'hidden',pointerEvents:'none',zIndex:'4'});
 still.width=cat.width;still.height=cat.height;still.getContext('2d').drawImage(cat,0,0);
 Object.assign(still.style,{position:'absolute',width:pose.w+'px',left:(pose.x-l.dx)+'px',top:(pose.y-l.dy)+'px'});
 layer.className='settling';layer.append(still);room.insertBefore(layer,actor);
 const slide=state==='sleep'?'9%':prev==='sleep'?'-4%':'0%';
 const fade=still.animate([{transform:'translateY(0)',opacity:1},{transform:'translateY('+slide+')',opacity:0}],
   {duration,easing:'cubic-bezier(.35,0,.25,1)',fill:'both'});
 fade.onfinish=()=>layer.remove();
 fadeDuration=duration;
}
function queue(){if(!frame&&roomVisible&&!document.hidden)frame=requestAnimationFrame(draw)}
function measure(){
 const r=room.getBoundingClientRect(),s=$('#place').getBoundingClientRect(),a=door.getBoundingClientRect();
 layout={width:r.width,height:r.height,floor:s.top-r.top,x:s.left-r.left,w:s.width,dx:a.left-r.left,dy:a.top-r.top,dw:a.width,dh:a.height};
 if(drag)cancel();
 if(journey){const dest=journey.dest;journey=null;setMode(dest)}
 lastKey='';queue();
}
function resting(inside=false){
 const l=layout,[a,,c,d]=art[selected].poses[0].bounds;
 const w=inside?Math.min(l.dw*1.40,l.dh*1.35):l.w;
 return {x:(inside?l.dx+l.dw*.5:l.x)-(a+c)*w/2,y:(inside?l.dy+l.dh*.893:l.floor)-d*w,w,lift:false,angle:0};
}
function isOver(x,y){
 const l=layout,slop=clamp(l.dw*.075,15,38);
 return x>=l.dx-slop&&x<=l.dx+l.dw+slop&&y>=l.dy-slop&&y<=l.dy+l.dh+slop;
}
function go(dest,from=pose){
 if(!layout)return;
 const end=resting(dest==='inside');
 if(reduce.matches || !from){journey=null;setMode(dest);return}
 if(from.sleep||from.play)from=resting(true);
 const distance=Math.hypot(end.x+end.w*.5-(from.x+from.w*.5),end.y+end.w*.48-(from.y+from.w*.48));
 const openLead=occupied()?210:(home()?100:0);
 journey={dest,from,end,start:performance.now()+openLead,duration:clamp(350+distance*.7,390,850),arc:clamp(distance*.46,25,layout.w*.45)};
 setMode('travel');
}
function activate(){
 if(!running())go(home()?'inside':'home');
}
$('#invite').onclick=activate;$('#again').onclick=activate;door.onclick=activate;
hit.onclick=e=>{if(!e.detail)activate()};
function selectCat(i){
 if(drag){const id=drag.id;drag=null;if(hit.hasPointerCapture(id))hit.releasePointerCapture(id)}
 journey=null;selected=i;gx=gy=roll=0;pose=null;lastKey='';setMode('home');
}
pickers.forEach((el,i)=>el.onclick=()=>selectCat(i));
function local(e){const rect=room.getBoundingClientRect();return [e.clientX-rect.left,e.clientY-rect.top]}
hit.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button!==0||running()||!pose)return;
 const [x,y]=local(e);const origin=occupied()?'inside':'home';
 const f=pose.sleep||pose.play?resting(true):pose;
 drag={id:e.pointerId,x,y,sx:x,sy:y,t:e.timeStamp,speed:0,origin,anchorX:clamp((x-f.x)/f.w,.32,.67),anchorY:clamp((y-f.y)/f.w,.39,.83),moved:false};
 hit.setPointerCapture(e.pointerId);e.preventDefault();queue();
});
room.addEventListener('pointermove',e=>{
 const [x,y]=local(e);
 if(e.pointerType!=='touch')mouse={x,y};
 if(drag && drag.id===e.pointerId){
  const dt=clamp((e.timeStamp-drag.t)/1000,.005,.1);
  drag.speed=mix(drag.speed,clamp((x-drag.x)/dt,-1150,1150),1-Math.exp(-23*dt));
  Object.assign(drag,{x,y,t:e.timeStamp});
  if(!drag.moved&&Math.hypot(x-drag.sx,y-drag.sy)>5){drag.moved=true;setMode('drag')}
  if(drag.moved)room.classList.toggle('target',isOver(x,y));
 }
 queue();
});
room.addEventListener('pointerleave',()=>{mouse=null;queue()});
function release(e){
 if(!drag||drag.id!==e.pointerId)return;
 const active=drag;drag=null;
 if(hit.hasPointerCapture(active.id))hit.releasePointerCapture(active.id);
 if(!active.moved){activate();return}
 const [x,y]=local(e);
 if(mode==='drag'&&!pose?.lift){active.x=x;active.y=y;drag=active;pose=movingPose(performance.now()+170,.016);drag=null}
 go(isOver(x,y)?'inside':'home');
}
function cancel(){
 if(!drag)return;
 const active=drag;drag=null;
 if(hit.hasPointerCapture(active.id))hit.releasePointerCapture(active.id);
 if(active.moved)go(active.origin);
}
hit.addEventListener('pointerup',release);
for(const ev of ['pointercancel','lostpointercapture'])hit.addEventListener(ev,cancel);
window.addEventListener('blur',()=>{mouse=null;cancel();queue()});
window.addEventListener('keydown',e=>{if(e.key==='Escape'){cancel();toggleNav(false)}});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)queue();mixAudio()});
function movingPose(now,dt){
 const l=layout,d=drag;
 const speed=reduce.matches?0:d.speed*.007*Math.exp(-Math.max(now-d.t,0)/115);
 roll=mix(roll,speed,1-Math.exp(-dt*14));
 const start=resting(d.origin==='inside');
 const t=reduce.matches?1:clamp((now-since)/165,0,1);
 const progress=1-(1-t)**2,w=mix(start.w,l.w,progress);
 const [left,top,right,bottom]=art[selected].poses[1].bounds;
 const down=clamp(d.y-d.anchorY*w,12-top*w,l.floor-bottom*w-4);
 const offset=(d.x-d.sx);
 const x=clamp(mix(start.x+offset,d.x-d.anchorX*w,progress),6-left*w,l.width-6-right*w);
 const y=mix(start.y,down,progress);
 return {x,y,w,lift:progress>.84,angle:roll*progress};
}
function trip(now){
 const {dest,from,end,arc,start,duration}=journey;
 let u=clamp((now-start)/duration,0,1);
 if(u===1){journey=null;roll=0;setMode(dest);return end}
 const s=u*u*(3-2*u),lift=Math.sin(Math.PI*u),w=mix(from.w,end.w,s);
 const x=mix(from.x,end.x,s),y=mix(from.y,end.y,s)-arc*lift;
 const suspended=(from.lift && u<.47) || (arc>layout.w*.22&&u>.22&&u<.66);
 const lowest=layout.floor-art[selected].poses[1].bounds[3]*w;
 return {x,y:suspended?Math.min(y,lowest):y,w,lift:suspended,angle:mix(from.angle,0,s)+Math.sign(end.x-from.x)*Math.sin(2*Math.PI*u)*3};
}
function paintEyes(sheet,n){
 if(!loaded(sheet.image))return;
 const strength=clamp(Math.hypot(gx,gy)*2,0,1);
 if(strength<.02)return;
 const t=sheet.tile;
 ctx.globalAlpha=strength;
 sheet.points[n].forEach(([x,y,rx,ry,tx,ty],i)=>{
  ctx.save();ctx.beginPath();ctx.ellipse(x,y+.65,rx+tx*.83,ry+ty*.7,0,0,Math.PI*2);ctx.clip();
  ctx.drawImage(sheet.image,2*i*t,n*t,t,t,x-t/2,y-t/2,t,t);
  ctx.drawImage(sheet.image,(2*i+1)*t,n*t,t,t,x-t/2+gx*tx,y-t/2+gy*ty,t,t);ctx.restore();
 });ctx.globalAlpha=1;
}
function draw(now){
 frame=0;if(!layout)return;
 const dt=clamp((now-then)/1000,.004,.048);then=now;
 const a=art[selected],l=layout;
 const p=pose=journey?trip(now):drag?.moved?movingPose(now,dt):resting(occupied());
 const elapsed=Math.max(0,now-since);
 const nap=mode==='sleep'&&loaded(sleeping);
 const play=mode==='play'&&loaded(playful[selected].image);
 const phase=fadeDuration&&!reduce.matches?clamp(elapsed/fadeDuration,0,1):1;
 const fade=phase*phase*(3-2*phase);
 const n=Number(p.lift&&loaded(a.poses[1].image));
 const src=a.poses[n];
 if(!loaded(src.image))return;
 let look=mouse,focus=null,reach=0;
 if(play){
  const f=playful[selected],scale=l.dh*.80/(f.feet-88);
  p.w=scale*840;p.play=true;
  p.x=l.dx+(l.dw-p.w)/2;p.y=l.dy+l.dh*.89-f.feet*scale;
  if(reduce.matches)reach=1;
  else{
   if(now>=swatAt){
    swatHold=between(570,875);swatEnd=now+swatHold;
    swatAt=swatEnd+between(550,1430);
   }
   if(now<swatEnd){
    const age=swatHold-(swatEnd-now);
    focus={x:(p.x-l.dx+f.pad[0]*scale)/l.dw,y:(p.y-l.dy+f.pad[1]*scale)/l.dh};
    reach=clamp(Math.min((age-65)/108,(swatEnd-now)/155),0,1);
   }
  }
 }
 if(occupied()){
  const target=balls.step(now,mode,focus,reduce.matches);
  look={x:l.dx+l.dw*target.x,y:l.dy+l.dh*target.y};
 }
 const xAim=look?clamp((look.x-p.x-p.w*.485)/Math.max(75,p.w*.27),-1,1):0;
 const yAim=look?clamp((look.y-p.y-p.w*.46)/Math.max(64,p.w*.24),-1,1):0;
 gx=mix(gx,xAim,1-Math.exp(-dt*13));gy=mix(gy,yAim,1-Math.exp(-dt*13));
 const key=[selected,n,gx.toFixed(2),gy.toFixed(2)].join('-');
 if(nap){
  const w=l.dw*1.046,h=w*.5;
  p.x=l.dx+(l.dw-w)/2;p.y=l.dy+l.dh*.917-h;
  p.w=w;p.sleep=true;
  if(!reduce.matches)p.y+=Math.sin(elapsed*.0028)*w*.0032-(1-fade)*w*.083;
  if(cat.width!==1024){cat.width=1024;cat.height=512}
  if(lastKey!=='nap'+selected){
   ctx.clearRect(0,0,1024,512);ctx.drawImage(sleeping,0,selected*512,1024,512,0,0,1024,512);
   lastKey='nap'+selected;
  }
 }else if(play){
  const f=playful[selected],step=Math.round(reach*10);
  if(cat.width!==840){cat.width=840;cat.height=1024}
  const poseKey='play-'+selected+'-'+step;
  if(lastKey!==poseKey){
   ctx.clearRect(0,0,840,1024);
   // Two photographed positions with the same planted paw, without stretching the cat.
   if(step<10){ctx.globalAlpha=1-step/10;ctx.drawImage(f.image,0,0,768,1024,f.offset[0],0,768,1024)}
   if(step>0){
    ctx.globalCompositeOperation='lighter';ctx.globalAlpha=step/10;
    ctx.drawImage(f.image,768,0,768,1024,f.offset[1],0,768,1024);
    ctx.globalCompositeOperation='source-over';
   }
   ctx.globalAlpha=1;lastKey=poseKey;
  }
  if(!reduce.matches){
   p.angle=clamp(gx*1.7,-1.7,1.7)+reach*.85;
   p.y+=(1-reach)*l.dh*.005;
  }
 }else{
  if(cat.width!==600){cat.width=600;cat.height=848}
  if(key!==lastKey){ctx.clearRect(0,0,600,848);ctx.drawImage(src.image,0,0);paintEyes(a.pupils,n);lastKey=key}
 }
 const shape=nap?'ellipse(39% 42% at 50% 54%)':play?'polygon(21% 10%,60% 7%,73% 18%,88% 16%,90% 34%,80% 49%,91% 76%,90% 90%,12% 93%,7% 75%,18% 49%,24% 33%)':src.clip;
 if(shape!==lastClip){hit.style.clipPath=shape;lastClip=shape}
 hit.style.height=p.w*(nap ? .5 : play ? 1024/840 : src.aspectHeight/600)+'px';
 actor.style.width=p.w+'px';actor.style.transformOrigin='48.5% '+p.w*.46+'px';
 actor.style.transform='translate3d('+p.x+'px,'+p.y+'px,0) rotate('+p.angle+'deg)';
 const shadowW=nap||play?p.w*.89:p.w*.6,shadeX=nap||play?l.dx+l.dw*.5:p.x+p.w*(src.bounds[0]+src.bounds[2])/2;
 const shadeY=occupied()?l.dy+l.dh*(nap?.865:.875):l.floor-p.w*.015;
 shadow.style.width=shadowW+'px';shadow.style.height=shadowW*.134+'px';
 shadow.style.transform='translate3d('+(shadeX-shadowW*.5)+'px,'+(shadeY-shadowW*.067)+'px,0)';
 shadow.style.opacity=p.lift?'.27':'.92';
 actor.style.opacity=fade;
 if(journey||drag?.moved||(!reduce.matches&&occupied())||Math.abs(gx-xAim)>.002||Math.abs(gy-yAim)>.002)queue();
}
let ac,master,purring;
function mixAudio(){
 if(!ac)return;
 const t=ac.currentTime;
 master.gain.setTargetAtTime(voice && roomVisible && !document.hidden ? .12 : 0,t,.13);
 purring.gain.setTargetAtTime(occupied()?(mode==='sleep' ? .47 : .16):0,t,.35);
}
function soundscape(){
 ac=new AudioContext();master=ac.createGain();master.gain.value=0;master.connect(ac.destination);
 const data=ac.createBuffer(1,ac.sampleRate*5,ac.sampleRate),v=data.getChannelData(0);
 for(let i=0;i<v.length;i++)v[i]=Math.random()*2-1;
 const noise=ac.createBufferSource();noise.buffer=data;noise.loop=true;
 const filter=ac.createBiquadFilter();filter.type='lowpass';filter.frequency.value=690;
 noise.connect(filter).connect(master);noise.start();
 const hum=ac.createOscillator(),pulse=ac.createOscillator(),breath=ac.createOscillator();
 const intensity=ac.createGain(),mod=ac.createGain(),swell=ac.createGain();
 hum.frequency.value=76;hum.type='triangle';pulse.frequency.value=25;mod.gain.value=.22;
 intensity.gain.value=.36;breath.frequency.value=.49;swell.gain.value=.14;
 pulse.connect(mod).connect(intensity.gain);breath.connect(swell).connect(intensity.gain);
 purring=ac.createGain();purring.gain.value=0;
 hum.connect(intensity).connect(purring).connect(master);hum.start();pulse.start();breath.start();
}
$('#sound').onclick=()=>{
 try{if(!ac)soundscape();ac.resume();voice=!voice;sync();mixAudio()}
 catch{$('#sound').hidden=true}
};
reduce.addEventListener('change',()=>{balls.reset();queue()});
changeLanguage(lang);measure();
new IntersectionObserver(([entry])=>{
 roomVisible=entry.intersectionRatio>0;
 if(roomVisible)queue();
 else {mouse=null;toggleNav(false)}
 mixAudio();
},{threshold:[0,.001]}).observe(room);
new ResizeObserver(measure).observe(room);new ResizeObserver(measure).observe(scene);
})();
