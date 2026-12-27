(()=>{
const host=document.querySelector('#ill');if(!host)return;
const root=host.attachShadow({mode:'open'});
root.innerHTML=`<style>
:host{display:block;color:#1D2B23;background:#F5F7EF;font:16px/1.4 "Outfit",system-ui,sans-serif}
*{box-sizing:border-box}main{padding:3% 3.6% 2.4%}header,.controls,.note,.caption{display:flex;align-items:center;justify-content:space-between;gap:10px}
header{margin-bottom:24px}strong{font-size:clamp(19px,2.4vw,26px);font-weight:550;letter-spacing:-.7px}small,.note{color:#66746A;font-size:14px}
.grid{display:grid;grid-template-columns:1.45fr .56fr 1.05fr;align-items:center;gap:3.5%}
video,canvas{width:100%;display:block;border-radius:11px;aspect-ratio:16/10;background:#d9e2d6;object-fit:cover}
.caption{font-size:16px;margin-bottom:11px;font-weight:520}.caption i{font-style:normal;font-size:13px;font-weight:400;color:#496458}
.future{opacity:.81}.future canvas{border-radius:7px;margin-bottom:8px}.future .caption{font-size:14px;white-space:nowrap}
.goal{color:#B83A22}.goal canvas{outline:2px dashed #d9452b;outline-offset:4px}.goal .caption{margin-bottom:15px}.goal b{font-weight:500}
.controls{margin-top:28px;gap:18px}button{font:inherit;cursor:pointer;border:none;background:none;color:inherit;padding:0}
#toggle{width:42px;height:42px;flex:none;border-radius:50%;background:#0E7566;color:white;font-size:17px}
.track{position:relative;flex:1;height:52px;margin:0 6px}.rail,.progress{height:3px;position:absolute;top:15px;width:100%;background:#cfdbd0;border-radius:3px}.progress{background:#14907E;width:0}
input{position:absolute;top:0;left:0;width:100%;margin:0;height:33px;appearance:none;background:transparent;cursor:ew-resize;z-index:2}
input::-webkit-slider-thumb{appearance:none;width:13px;height:13px;background:#1D2B23;box-shadow:0 0 0 2px white;border-radius:50%}
input::-moz-range-thumb{background:#1D2B23;border:2px solid white;border-radius:50%}
.mark{position:absolute;transform:translateX(-50%);top:28px;font-size:13px;color:#66746A;line-height:22px}
.mark:before{content:"";position:absolute;left:50%;transform:translateX(-50%);top:-18px;width:9px;height:9px;border:2px solid #93a69a;border-radius:100%;background:#F5F7EF}
.done:before{background:#14907E;border-color:#14907E}.next{color:#B83A22;font-weight:600}.next:before{background:#d9452b;border-color:#d9452b;box-shadow:0 0 0 4px #d9452b25}
time{font-size:14px;font-variant-numeric:tabular-nums;min-width:50px}.note{margin-top:22px;padding-top:16px;border-top:1px solid #d6e1d6}.note span{line-height:1.5}.note b{font-weight:550;color:#0E7566}
@media(max-width:700px){main{padding:19px 15px}header{margin-bottom:14px;align-items:start;flex-wrap:wrap;gap:2px}small{font-size:12px}.grid{grid-template-columns:1fr 1.65fr;gap:16px}.now{grid-column:1/-1}.future{display:grid;gap:4px}.future canvas{width:85%;margin:0}.caption,.future .caption{font-size:12px;margin-bottom:5px}.goal .caption{margin-bottom:10px}.caption i{font-size:11px}.controls{gap:7px;margin-top:18px}time{display:none}.mark{font-size:0}.mark:after{content:attr(data-n);font-size:13px}.note{display:block;font-size:12px;margin-top:12px}.note b{display:block;margin-bottom:6px}#toggle{height:33px;width:33px}}

:host{background:radial-gradient(ellipse at top right,#14907e10,transparent 50%),radial-gradient(ellipse at bottom left,#d9452b08,transparent 45%),#F5F7EF}main{padding:2.5% 3% 2%}canvas{background:#F5F7EF}
nav{display:flex;gap:3px;background:#e6ece2;padding:4px;border-radius:22px}nav button{font-size:14px;padding:7px 15px;border-radius:22px;white-space:nowrap}nav button[aria-pressed=true]{background:#0E7566;color:white}
.caption{font-weight:600}.future .caption{color:#0E7566}.goal canvas{outline-offset:2px}.note{font-size:13px}.note b{font-size:15px}
@media(max-width:700px){header{gap:12px}nav button{font-size:13px}.mark{font-size:11px}.mark:after{display:none}strong{font-size:18px}.grid{align-items:center}.future .caption{font-size:12px}}
.goal .caption span{font:italic 1.18em Fraunces,Georgia,serif}.goal canvas{outline:1.5px solid #D9452B;box-shadow:0 0 0 6px #D9452B11}.future{opacity:.9}.caption{font-weight:500}.next:before{box-shadow:0 0 0 3px #f5f7ef,0 0 0 4px #D9452B}.note b{font-weight:500}header strong{display:flex;align-items:center;gap:10px}header strong:before{content:"";flex:none;width:1.25em;height:1.25em;background:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIiByb2xlPSJpbWciIGFyaWEtbGFiZWw9IkFuY2hvcldBTSI+PHBhdGggZD0iTTUwIDIwTDg3IDg2IiBmaWxsPSJub25lIiBzdHJva2Utd2lkdGg9IjE0IiBzdHJva2U9IiMwRTc1NjYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDUwIDIwKSByb3RhdGUoMjkuMjcpIj48cGF0aCBkPSJNLTcgMGE3IDcgMCAwIDEgMTQgMFYzNWgtMTRaIiBmaWxsPSIjMTQ5MDdFIi8+PHBhdGggZD0iTS03IDM5SDdWNTZILTdaIiBmaWxsPSIjMTQ5MDdFIi8+PHBhdGggZD0iTS03IDYwSDdWNzUuNjZhNyA3IDAgMCAxIC0xNCAwWiIgZmlsbD0iIzE0OTA3RSIvPjwvZz48Y2lyY2xlIGN4PSI1MCIgY3k9IjczIiByPSI5LjYiIGZpbGw9IiNEOTQ1MkIiLz48cGF0aCBkPSJNNTcgMjZDNjMgMTAgODAgNiA5NiA1Qzg2IDE3IDc4IDI1IDU3IDI2WiIgZmlsbD0iIzE0OTA3RSIvPjxwYXRoIGQ9Ik02MiAzMVE3OCAyMyA5MiAzNlE3NCAzOCA2MiAzMVoiIGZpbGw9IiMzRkFBOTQiLz48L3N2Zz4=) center/contain no-repeat}
.caption #phase{font-weight:600;font-size:14px}.progress{transition:background .22s}@media(max-width:700px){.caption #phase{font-size:12px}}</style><main><header><strong></strong><nav><button aria-pressed="true">Push</button><button aria-pressed="false">Pick &amp; place</button></nav></header>
<div class="grid"><div class="now"><div class="caption">Current view <i id="phase"></i></div><canvas width="960" height="600"></canvas></div>
<div class="future"><div class="caption">Near future</div><canvas width="480" height="300"></canvas><canvas width="480" height="300"></canvas></div>
<div class="goal"><div class="caption"><span id="label">Next key event</span><b></b></div><canvas width="800" height="500"></canvas></div></div>
<div class="controls"><button id="toggle" aria-label="Pause">Ⅱ</button><div class="track"><div class="rail"></div><div class="progress"></div><input type="range" min="0" max="10" step=".01" value="0" aria-label="Scrub through the motion"></div><time></time></div>
<div class="note"><b></b><span>Illustration only · poses and timing are schematic.</span></div></main>`;
const q=s=>root.querySelector(s),can=[...root.querySelectorAll('canvas')],tabs=[...root.querySelectorAll('nav button')],bar=q('input'),btn=q('#toggle');
let c,mode=0,t=0,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,prev=0,active=false,marks=[];
const ink='#1D2B23',mute='#66746A',green='#14907E',cream='#fffef9',steel='#bdcec9',paper='#F5F7EF',orange='#D9452B';
const C=x=>Math.min(1,Math.max(x,0)),smooth=x=>C(x)**2*(3-2*C(x)),pi=Math.PI;
function paint(fill,stroke,w=2){if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.lineWidth=w;c.strokeStyle=stroke;c.stroke()}}
function path(d,f,s,w){let p=new Path2D(d);if(f){c.fillStyle=f;c.fill(p)}if(s){c.lineWidth=w||2;c.strokeStyle=s;c.stroke(p)}}
function rect(x,y,w,h,r,f,s,l){c.beginPath();c.roundRect(x,y,w,h,r);paint(f,s,l)}
function oval(x,y,w,h,f,s,l){c.beginPath();c.ellipse(x,y,w,h,0,0,pi*2);paint(f,s,l)}
function text(s,x,y,z,f=ink,w=500,align='left',sp=0){c.textAlign=align;c.fillStyle=f;c.font=w+' '+z+'px "Helvetica Neue",Arial,sans-serif';c.letterSpacing=sp+'px';c.fillText(s,x,y)}
function at(x,y,fn,k=1){c.save();c.translate(x,y);c.scale(k,k);fn();c.restore()}
function grad(x,y,X,Y,...a){let g=c.createLinearGradient(x,y,X,Y);a.forEach((v,i)=>g.addColorStop(i/(a.length-1),v));return g}

function link(x,y,X,Y,w){at(x,y,()=>{
c.rotate(Math.atan2(Y-y,X-x));let d=Math.hypot(Y-y,X-x);
rect(-w,-w,d+2*w,2*w,w,'#c1d6cd',ink,5);
rect(-w+3,-w+3,d+2*w-6,2*w-15,w-9,cream);
rect(d*.35,-w+8,d*.33,5,2.5,'#e2ebe4');
})}
function joint(x,y,r){oval(x,y,r,r,'#d1e0da',ink,5);oval(x,y-3,r-5,r-6,cream);oval(x,y,r*.57,r*.57,'#0E7566',ink,3);oval(x-3,y-4,r*.25,r*.25,'#49a895')}
function face(x,y){at(x,y-15,()=>{
rect(-65,-11,130,34,12,'#8bcaba',ink,5);
rect(-55,-39,110,80,28,'#c9dcd5',ink,5);
rect(-52,-36,104,69,25,cream);
rect(-42,-24,84,49,18,ink);
for(let e of [-16,16]){
if(blink)path('M'+(e-6)+' 6h12',null,'#acffe1',5);
else if(happy)path('M'+(e-8)+' 7q8 -14 16 0',null,'#E6FAEF',5);
else oval(e+look,5+gaze,5.5,10,'#E6FAEF')}
oval(0,-31,3,3,orange);
})}
let gaze=0,blink=false,happy=false,look=0;
function arm(x,y,o){
let X=452,Y=294,dy=y-15-Y,dx=x-X,d=Math.hypot(dx,dy),a=Math.atan2(dy,dx)-Math.acos(Math.min(1,d/518)),ex=X+259*Math.cos(a),ey=Y+259*Math.sin(a);
oval(X,353,108,10,'#74562b25');path('M379 346L393 302Q398 285 414 285H490Q506 285 511 302L525 346Z',cream,ink,5);rect(314,334,224,19,9,'#14907E',ink,5);
link(X,Y,ex,ey,34);link(ex,ey,x,y-15,27);joint(X,Y,45);joint(ex,ey,36);
for(let k of [-1,1])at(x,y,()=>{c.scale(k,1);let f=o+5;let shape='M23 14L'+f+' 48V81';path(shape,null,ink,17);path(shape,null,'#c9dfd8',8);rect(f-7,62,10,23,4,ink)});
rect(x-23,y-15,46,35,8,cream,ink,4);joint(x,y-15,26);rect(x-30,y+9,60,13,5,green,ink,4)
}
function pilot(s,y,live){
const elapsed=s<4?s:s-4,thinking=live&&elapsed<1.05;
happy=s>=(mode?8:8.22);blink=s%3.6>1.4&&s%3.6<1.54;
look=thinking?-4:8;gaze=thinking?-10:(y-170)/19;
at(358,266,()=>{
rect(-36,19,72,61,18,cream,ink,5);
rect(-26,40,52,20,10,green,ink,3);
for(let k of [-1,1])oval(k*33,53,11,16,cream,ink,4);
at(0,0,()=>{
c.rotate(thinking?-.13:(y-170)/600);
path('M0 -50v-20',null,ink,5);
oval(0,-72,10,10,happy?green:orange,ink,3);
face(0,0)},1)
},.85);
if(!live)return;
let k=happy?1:0.92+.08*Math.sin(Math.min(1,elapsed/.85)*Math.PI);
oval(376,174,5,5,cream,happy?green:orange,2);
oval(363,154,8,8,cream,happy?green:orange,2);
at(341,85,()=>{
oval(0,0,55,51,cream,happy?green:orange,3);
if(happy){path('M-21 0l15 15 29-33',null,green,9);return}
if(mode){
at(0,-150,()=>dish(0),.5);
if(s<4){path('M-39 -21v32',null,ink,8);accentMini(-33,3)}
else path('M-24 -17h48m-12 -11 12 11-12 11',null,green,6);
}else if(s<4){
at(0,32,()=>block(0,0),.55);
path('M-12 -34l-17 17v25M12 -34l17 17v25',null,ink,6);
for(let a of [-1,1])oval(22*a,6,4,4,orange)
}else{
at(0,0,()=>block(0,0),.37);
path('M-33 10H33L27 31H-27Z','#8BC4B3',ink,3);
path('M0 -2v13M-7 5l7 7 7-7',null,orange,4)
}
},k)
}
function accentMini(x,y){oval(x,y,5,5,orange)}
function block(x,y){
at(x,y,()=>{oval(0,0,42,6,'#69452222');rect(-32,-77,64,77,12,grad(-32,0,32,0,'#9EBBEC','#5985D5','#3358A8'),ink,3.5);rect(-18,-89,36,13,5,'#3F6CC9',ink,3);rect(-21,-101,42,15,4,green,ink,3);rect(-31,-55,62,32,3,cream,ink,2.5);oval(0,-39,9,9,orange);path('M-23 -65v-3',null,cream,5)})}
function dish(x){at(x,329,()=>{oval(0,20,72,6,'#52412123');path('M-63 -6Q-59 21 -40 21H40Q59 21 63 -6Z','#3F6CC9',ink,4);oval(0,-6,63,14,'#E0EAFB',ink,4);oval(0,-6,48,8,'#B4C8EB','#3358A8',2)})}
function pace(s){
if(s<.65)return ['Imagine',orange];
if(s<1.65)return ['Fast approach',green];
if(s<4)return [mode?'Slow contact':'Slow grasp',orange];
if(s<4.85)return [mode?'Gentle push':'Lift',orange];
if(s<6.25)return [mode?'Fast slide':'Fast carry',green];
if(s<(mode?8:8.22))return [mode?'Slow finish':'Slow release',orange];
return ['Done',green]
}
function trails(s,x,y){
const mid=s<4?1.15:5.55;
const strength=Math.max(0,1-Math.abs(s-mid)/(s<4?.5:.7));
if(!strength)return;
at(x,y-15,()=>{
c.rotate(s<4?(mode?1.30:.18):mode?0:Math.PI);
for(let i=-1;i<=1;i++){
let d=39+Math.abs(i)*8;
c.globalAlpha=.85*strength;
path('M-'+d+' '+(i*14)+'h-'+((i?65:98)*strength),null,green,5)
}
})
}
function drawPanel(idx,s){
const cv=can[idx];c=cv.getContext('2d');const z=cv.width/768;c.setTransform(z,0,0,z,-268*z,72*z);c.lineCap=c.lineJoin='round';blink=idx===0&&((s>1.16&&s<1.29)||(s>5.5&&s<5.63));
rect(268,-72,768,480,0,idx===3?'#FAEEE7':idx?'#E4F0E9':'#EFF2E9');
path('M268 220Q430 197 540 227T1036 213V400H268Z',idx===3?'#F3E5DB':'#e6eee3');
rect(268,321,768,87,0,'#E1E3D5');rect(268,378,768,30,0,'#C8D0BF');path('M268 321H1036M268 378H1036',null,ink,3);
for(let j=0;j<13;j++)rect(280+j*59,338+(j%3)*13,30+j%4*6,2,1,'#66746A33');
let x,y,o;
happy=s>8.6;look=s<3?5:s>4&&s<7&&!mode?-5:0;if(!mode){
let reach=smooth((s-.65)/1),close=smooth((s-3.33)/.67),lift=smooth((s-4)/.95),transfer=smooth((s-4.85)/1.4),down=smooth((s-6.25)/1.75),open=smooth((s-8)/.46),back=smooth((s-8.58)/1.1);
x=667+212*reach-215*transfer+60*back;y=129+41*reach+56*smooth((s-1.65)/1.68)-133*lift+75*down-67*back;o=47-36*close+32*open;
oval(664,351,97,8,'#684d3226');rect(578,274,172,68,15,'#608979',ink,4);
let bx=s<4?879:s>8?664:x,by=s<4?350:s<8?y+124:292+53*C((s-8.22)/.48)**2;
block(bx,by);arm(x,y,o+17*close-14*open);
path('M578 291H750L738 348Q736 354 730 354H598Q592 354 590 348Z','#8BC4B3',ink,4);
rect(573,279,182,16,6,'#C4E6DB',ink,4);for(let j=0;j<7;j++)rect(604+j*19,307,8,31,4,'#47796b');
if(idx===3&&s===4)accent(935,276);
}else{
let reach=smooth((s-.65)/1),touch=smooth((s-1.65)/2.35),push=.075*smooth((s-4)/.85)+.76*smooth((s-4.85)/1.4)+.165*smooth((s-6.25)/1.75),back=smooth((s-8)/1.5);
x=639+39*reach+41*touch+145*push-55*back;y=96+154*reach-80*back;o=0;
oval(941,346,72,14,null,green,3);dish(793+145*push);arm(x,y,o);
if(idx===3&&s===4)accent(741,291)
}
if(!idx)trails(s,x,y);pilot(s,y,idx===0);if(idx===3&&t>=(mode?8:8.22)){path('M844 58l13 13 25-33',null,green,9)}
}
function accent(x,y){at(x,y,()=>path('M0 0l15-17M8 12l22-6M-14 -7l2-18',null,orange,6))}
function setMode(n){
mode=n;t=0;prev=0;tabs.forEach((a,i)=>a.setAttribute('aria-pressed',i!==n));q('strong').textContent=n?'Push the plate to the right.':'Put the bottle in the basket.';
marks.forEach(m=>m.remove());marks=(n?[[4,'Contact'],[8,'Finish']]:[[4,'Grasp'],[8.22,'Release']]).map(([v,s])=>{let e=document.createElement('button');e.textContent=s;e.className='mark';e.dataset.at=v;e.style.left=v*10+'%';e.onclick=()=>{t=v-.45;playing=false;render()};q('.track').append(e);return e});render()}
function render(){
const last=mode?8:8.22,n=t<4?0:t<last?1:2,goal=n===0?4:last;
drawPanel(0,t);drawPanel(1,Math.min(10,t+.4));drawPanel(2,Math.min(10,t+.9));drawPanel(3,n===2?t:goal);
let [label,color]=pace(t);q('#phase').textContent=label;q('#phase').style.color=color;q('.progress').style.background=color;
q('#label').textContent=n===2?'Task complete':mode&&n===1?'Task goal':'Next key event';
q('.goal b').textContent=(mode?['Contact','Finish','✓']:['Grasp','Release','✓'])[n];
q('.note b').textContent=(mode?['Move quickly across free space, then slow down for contact.','Speed up on the slide, then ease into the target.','The plate has reached the target.']:['Approach quickly, then slow down to grasp.','Carry quickly, then lower the bottle with care.','The bottle is in the basket.'])[n];
marks.forEach((m,i)=>m.className='mark '+(i<n?'done':i===n?'next':''));bar.value=t;q('.progress').style.width=t*10+'%';q('time').textContent=Math.round(t*10)+'%';btn.textContent=playing?'Ⅱ':'▶';btn.setAttribute('aria-label',playing?'Pause':'Play')}
tabs.forEach((a,i)=>a.onclick=()=>{playing=true;setMode(1-i)});btn.onclick=()=>{playing=!playing;prev=0;render()};bar.oninput=()=>{t=+bar.value;playing=false;render()};
function loop(now){if(!active)return;if(playing&&(!prev||now-prev>30)){if(prev)t=(t+Math.min(.1,(now-prev)/1000))%10;prev=now;render()}requestAnimationFrame(loop)}
setMode(1);new IntersectionObserver(([e])=>{if(e.isIntersecting&&!active){active=true;prev=0;requestAnimationFrame(loop)}else if(!e.isIntersecting)active=false}).observe(host);
})();
