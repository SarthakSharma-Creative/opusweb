(()=>{
const{clamp,lerp,ease,smoother,back,seg,rng}=Kit,$=s=>document.querySelector(s),cv=$("#c"),G=cv.getContext("2d"),TAU=Math.PI*2;
const still=matchMedia("(prefers-reduced-motion:reduce)").matches,FONT='"Schibsted Grotesk",system-ui,sans-serif';
const INK="#25282d",GROUND="#f3f0ea";
/* one flat colour per system: top, side, outline */
const C={neutral:["#ddd8cf","#bbb4a8","#8f887c"],plate:["#e6e1d8","#c6bfb2","#968e80"],energy:["#e6b94f","#bd9237","#7d5f1d"],trans:["#79b09f","#598c7d","#33594e"],ctrl:["#8a97d4","#6773ad","#414a7c"],accent:["#e8472a","#b7321a","#791e0d"],steel:["#c9ccd2","#9da1a9","#666a73"]};

/* ---------- geometry ---------- */
function gearPath(n,r,{spokes=0,hub=0,saw=false}={}){const p=new Path2D(),m=2*r/n;
 for(let i=0;i<n;i++){const a=i/n*TAU,s=TAU/n,pt=(f,rr)=>[Math.cos(a+f*s)*rr,Math.sin(a+f*s)*rr];
  const q=saw?[pt(-.3,r*.74),pt(.04,r+m*.9),pt(.12,r+m*.75),pt(.14,r*.76),pt(.6,r*.74)]:[pt(-.34,r-m*1.1),pt(-.22,r),pt(-.1,r+m*.9),pt(.1,r+m*.9),pt(.22,r),pt(.34,r-m*1.1)];
  q.forEach((v,j)=>p[i||j?"lineTo":"moveTo"](...v))}p.closePath();
 if(spokes){const r0=hub,r1=r*(saw?.62:.82);for(let k=0;k<spokes;k++){const a=k/spokes*TAU,b=(k+1)/spokes*TAU,w0=Math.min(.45,7/r0),w1=7/r1;p.moveTo(Math.cos(a+w1)*r1,Math.sin(a+w1)*r1);p.arc(0,0,r1,a+w1,b-w1);p.arc(0,0,r0,b-w0,a+w0,true);p.closePath()}}
 return p}
const disc=(r,hole=0)=>{const p=new Path2D();p.arc(0,0,r,0,TAU);if(hole){p.moveTo(hole,0);p.arc(0,0,hole,0,TAU,true)}return p};
const poly=pts=>{const p=new Path2D();pts.forEach((v,i)=>p[i?"lineTo":"moveTo"](...v));p.closePath();return p};

/* ---------- the movement: a real going train ---------- */
const at=(A,d,deg)=>[A[0]+d*Math.cos(deg*Math.PI/180),A[1]+d*Math.sin(deg*Math.PI/180)];
const A0=[-190,-110],A1=at(A0,151.2,35),A2=at(A1,130.5,-20),A3=at(A2,102,75),A4=at(A3,84.7,50),FORK=[88,160],BAL=[10,226];
const Z1=24,Z2=44;
/* n teeth, module; wheel drives next arbor's pinion */
const train=[
 {id:"barrel",name:"Barrel",sys:"energy",at:A0,wheel:{n:72,m:3.6,z:Z1,sp:0},r:129.6,line:"Five more minutes…",job:"The barrel holds the wound spring."},
 {id:"centre",name:"Centre",sys:"trans",at:A1,pin:{n:12,m:3.6,z:Z1},wheel:{n:80,m:2.9,z:Z2,sp:5},r:116,line:"One turn an hour. I never rush.",job:"The centre wheel carries the minute hand."},
 {id:"third",name:"Third",sys:"trans",at:A2,pin:{n:10,m:2.9,z:Z2},wheel:{n:60,m:3,z:Z1,sp:5},r:90,line:"Middle child. Nobody asks about me.",job:"The third wheel gears the hour down to the minute."},
 {id:"fourth",name:"Fourth",sys:"trans",at:A3,pin:{n:8,m:3,z:Z1},wheel:{n:70,m:2.2,z:Z2,sp:4},r:77,line:"I do the seconds. Obviously vital.",job:"The fourth wheel turns once a minute."},
 {id:"escape",name:"Escape",sys:"ctrl",at:A4,pin:{n:7,m:2.2,z:Z2},wheel:{n:15,m:6.4,z:Z1,sp:5,saw:true},r:48,line:"Hold me back or I'll bolt.",job:"The escape wheel lets the power out one tooth at a time."},
 {id:"fork",name:"Fork",sys:"ctrl",at:FORK,r:52,line:"Tick. Tock. Tick. Is it on time? Tock.",job:"The pallet fork catches and releases it."},
 {id:"balance",name:"Balance",sys:"accent",at:BAL,r:100,line:"The star has arrived.",job:"The balance swings 2.5 times a second. It is the clock."}];
/* tooth ratios relative to the escape wheel, and phases so teeth actually mesh */
const ratio=[];ratio[4]=1;for(let i=3;i>=0;i--)ratio[i]=-ratio[i+1]*train[i+1].pin.n/train[i].wheel.n;
const phase=[0];for(let i=1;i<=4;i++){const a=train[i-1],b=train[i],f=Math.atan2(b.at[1]-a.at[1],b.at[0]-a.at[0]);phase[i]=-(phase[i-1]-f)*a.wheel.n/b.pin.n+f+Math.PI+Math.PI/b.pin.n}
train.forEach((t,i)=>{t.i=i;t.dx=t.dy=0;t.state=null;t.seed=i+1;if(t.wheel){const w=t.wheel;t.wp=gearPath(w.n,w.n*w.m/2,{spokes:w.sp,hub:w.n*w.m*.13,saw:w.saw})}if(t.pin)t.pp=gearPath(t.pin.n,t.pin.n*t.pin.m/2)});
/* where parts wait before they are fitted: a tray ring around the plate */
train.forEach((t,i)=>{const a=-2.5+i*TAU/7;t.tray=[-50+Math.cos(a)*520-t.at[0],25+Math.sin(a)*430-t.at[1]]});

/* ---------- camera and projection ---------- */
let W,H,dpr,wide,cam;
const keys=Kit.track([
 [0,{x:-50,y:25,z:1,t:.12,lift:0}],[.09,{x:-50,y:25,z:1.04,t:.18,lift:0}],
 [.2,{x:-50,y:30,z:.92,t:.7,lift:1}],[.27,{x:-150,y:-60,z:1.55,t:.6,lift:1}],[.36,{x:20,y:-30,z:1.6,t:.55,lift:1}],[.46,{x:60,y:170,z:1.55,t:.55,lift:1}],
 [.54,{x:-110,y:-40,z:1.35,t:.8,lift:1}],[.62,{x:-50,y:45,z:1.05,t:.62,lift:1}],[.7,{x:70,y:120,z:1.5,t:.5,lift:1}],[.76,{x:-50,y:35,z:1.02,t:.55,lift:1}],
 [.86,{x:-50,y:25,z:1,t:.08,lift:0}],[1,{x:-50,y:25,z:.94,t:.16,lift:0}]]);
let CT=1,ST=0,SC=1,OX=0,OY=0;
function setCam(p){cam=keys(p);const fit=wide?Math.min(W*.56,H*.94)/780:Math.min(W*.96,H*.6)/780;SC=fit*(wide?cam.z:1+(cam.z-1)*.65);CT=Math.cos(cam.t);ST=Math.sin(cam.t);OX=wide?W*.67:W*.5;OY=wide?H*.52:H*.4}
const P=(x,y,z=0)=>[OX+(x-cam.x)*SC,OY+((y-cam.y)*CT-z*ST)*SC];
const unP=(sx,sy,z)=>[(sx-OX)/SC+cam.x,((sy-OY)/SC+z*ST)/CT+cam.y];
function place(x,y,z,rot=0){const[X,Y]=P(x,y,z),c=Math.cos(rot),s=Math.sin(rot);G.setTransform(dpr*SC*c,dpr*SC*CT*s,-dpr*SC*s,dpr*SC*CT*c,dpr*X,dpr*Y)}
/* extruded flat part: stacked sides, lit top, own-colour outline */
function slab(path,x,y,z,h,col,rot=0,edge=true){const n=Math.max(1,Math.ceil(h*ST*SC/1.2));
 for(let k=0;k<n;k++){place(x,y,z-h+h*k/n,rot);if(k===0){G.lineWidth=2.6/SC;G.strokeStyle=col[2];G.stroke(path)}G.fillStyle=col[1];G.fill(path,"evenodd")}
 place(x,y,z,rot);G.fillStyle=col[0];G.fill(path,"evenodd");if(edge){G.lineWidth=1.3/SC;G.strokeStyle=col[2];G.stroke(path)}}
function shadow(path,x,y,rot,al=.13,off=14){place(x+off*.5,y+off,0,rot);G.fillStyle=`rgba(50,42,30,${al})`;G.fill(path,"evenodd")}

/* ---------- state ---------- */
const scroll=Kit.scroller(still?60:3.2),sound=Kit.audio();
let clock=0,run=0,power=0,p=0,mouse=null,prevP=0,beat=0,woke=0,rings=[],struck=false;
const fit=(t,i)=>seg(p,.235+i*.033,.235+i*.033+.04);   /* when part i is carried home */
const dyed=i=>ease(seg(p,.235+i*.033+.032,.235+i*.033+.052));
const mix=(a,b,t)=>a.map((c,i)=>{const h=x=>[1,3,5].map(k=>parseInt(x.slice(k,k+2),16)),u=h(c),v=h(b[i]);return`rgb(${u.map((n,j)=>Math.round(lerp(n,v[j],t)))})`});
/* a pulled part cuts the power: everything from it onward drains back to grey */
const dead=train.map(()=>0);
const colour=t=>mix(C.neutral,C[t.sys],dyed(t.i)*(1-dead[t.i]*.92));

const tamper=Kit.tamper(cv,{wait:2,
 pick(x,y){if(p<.6||p>.775)return null;let best=null,bd=1e9;for(const t of train){const[X,Y]=P(t.at[0],t.at[1],t.wheel?t.wheel.z:50),d=Math.hypot(x-X,(y-Y)/CT)/SC;if(d<Math.max(t.r*.75,34)&&d/t.r<bd){bd=d/t.r;best=t}}return best},
 onGrab(t){broke=t;sound.tick(400)},
 onHome(t){rings.push({at:t.at,t:0,c:C[t.sys][2]});sound.tick(900)}});
let broke=null;
cv.addEventListener("pointermove",e=>mouse=[e.clientX,e.clientY]);
/* ---------- drawing ---------- */
const plate=disc(370),plateRing=disc(350,336),dialP=disc(392),bezel=disc(418,392),caseBack=disc(420);
function drawPlate(){shadow(caseBack,-50,25,0,.16,40);slab(caseBack,-50,25,-34,26,C.steel);slab(plate,-50,25,0,28,C.plate);place(-50,25,0);G.strokeStyle="rgba(120,110,94,.28)";G.lineWidth=1;
 for(let r=40;r<340;r+=17){G.beginPath();G.arc(0,0,r,0,TAU);G.stroke()}G.fillStyle=C.plate[1];G.fill(plateRing);
 for(const t of train){place(...t.at,0);G.fillStyle="#cfc8bb";G.beginPath();G.arc(0,0,17,0,TAU);G.fill();G.fillStyle=GROUND;G.beginPath();G.arc(0,0,9,0,TAU);G.fill();G.fillStyle="#8f887c";G.beginPath();G.arc(0,0,3.5,0,TAU);G.fill()}
 for(const[x,y]of[[-330,-40],[180,-200],[-220,260],[240,190],[-20,-270]]){slab(disc(15),x,y,6,8,C.steel);place(x,y,6,x*.02);G.fillStyle=C.steel[2];G.fillRect(-12,-2.5,24,5)}}
function angle(i){return phase[i]+ratio[i]*run}
function partZ(t){const f=fit(t,t.i);return Math.sin(f*Math.PI)*190*(1-f*.3)+(t.state?90*clamp(Math.hypot(t.dx,t.dy)/60):0)}
function offsets(t){const f=smoother(fit(t,t.i));t.ox=t.tray[0]*(1-f)+(t.dx||0)/SC;t.oy=t.tray[1]*(1-f)+(t.dy||0)/SC/CT}
function drawPart(t){const c=colour(t),x=t.at[0]+t.ox,y=t.at[1]+t.oy,z=partZ(t),vis=ease(seg(p,.1,.2));if(vis<=0)return;
 if(t.wheel){const w=t.wheel,a=angle(t.i),low=Math.min(w.z,t.pin?t.pin.z:w.z);
  shadow(t.wp,x,y,a,.12,w.z*.6+z*.4);slab(disc(7),x,y,low+z,low,C.steel);
  const pin=()=>t.pin&&slab(t.pp,x,y,t.pin.z+z+6,14,C.steel,a);if(t.pin&&t.pin.z<w.z)pin();
  if(t.id==="barrel"){slab(t.wp,x,y,w.z+z,12,c,a);slab(disc(100,88),x,y,w.z+z+18,18,c,a);place(x,y,w.z+z+4,a);G.strokeStyle=c[2];G.lineWidth=5;G.lineCap="round";G.beginPath();const turns=5+power*3;for(let k=0;k<=200;k++){const u=k/200,th=u*turns*TAU,rr=14+u**(1-power*.45)*72;G[k?"lineTo":"moveTo"](Math.cos(th)*rr,Math.sin(th)*rr)}G.stroke();slab(disc(15),x,y,w.z+z+20,10,C.steel,a)}
  else{slab(t.wp,x,y,w.z+z,9,c,a)}
  if(t.pin&&t.pin.z>w.z)pin();slab(disc(9),x,y,Math.max(w.z,t.pin?t.pin.z:0)+z+10,8,C.steel,a);place(x,y,Math.max(w.z,t.pin?t.pin.z:0)+z+10,a);G.fillStyle=C.steel[2];G.fillRect(-6,-1.5,12,3)}
 else if(t.id==="fork"){const tilt=Math.atan2(A4[1]-FORK[1],A4[0]-FORK[0]),sw=run?Math.tanh(Math.sin(beat*Math.PI)*5)*.13:0,a=tilt+sw;
  const shape=poly([[-72,-6],[-10,-8],[20,-30],[52,-34],[50,-22],[34,-20],[14,-4],[14,4],[34,20],[50,22],[52,34],[20,30],[-10,8],[-72,6],[-70,14],[-88,14],[-80,3],[-80,-3],[-88,-14],[-70,-14]]);
  shadow(shape,x,y,a,.12,30+z*.4);slab(disc(6),x,y,46+z,40,C.steel);slab(shape,x,y,50+z,9,c,a);
  for(const s of[-1,1])slab(poly([[-6,-4],[6,-4],[6,4],[-6,4]]),x+Math.cos(a)*50-Math.sin(a)*s*28,y+Math.sin(a)*50+Math.cos(a)*s*28,56+z,8,C.accent,a);slab(disc(8),x,y,57+z,8,C.steel)}
 else{const a=run?Math.sin(beat*Math.PI)*1.9:0,rim=disc(96,78),bar=new Path2D();for(let k=0;k<3;k++){const q=k*TAU/3,co=Math.cos(q),si=Math.sin(q);bar.addPath(poly([[0,-6],[84,-6],[84,6],[0,6]].map(([u,v])=>[u*co-v*si,u*si+v*co])))}
  shadow(rim,x,y,a,.13,44+z*.4);slab(disc(6),x,y,62+z,54,C.steel);place(x,y,52+z,0);G.strokeStyle=c[2];G.lineWidth=2.2;G.beginPath();const br=1+(run?Math.sin(beat*Math.PI)*.13:0);for(let k=0;k<=260;k++){const u=k/260,th=u*5*TAU+a*(1-u),rr=(10+u*56)*(u<.98?br:1);G[k?"lineTo":"moveTo"](Math.cos(th)*rr,Math.sin(th)*rr)}G.stroke();
  slab(bar,x,y,66+z,8,c,a);slab(rim,x,y,68+z,13,c,a);for(let k=0;k<8;k++){const q=a+k*TAU/8+.2;slab(disc(5.5),x+Math.cos(q)*99,y+Math.sin(q)*99,70+z,8,C.steel)}slab(disc(13),x,y,74+z,10,C.steel,a)}}
/* ---------- the face of the clock ---------- */
function hands(){if(p<.79)return{h:4,m:47,s:12};const d=new Date(),u=smoother(seg(p,.82,.87)),from=4*3600+47*60+12,to=(d.getHours()%12)*3600+d.getMinutes()*60+d.getSeconds()+d.getMilliseconds()/1000,v=lerp(from,to<from?to+43200:to,u);return{h:v/3600,m:v/60%60,s:v%60}}
function drawDial(){const u=cam.lift;if(u>.995)return;const out=smoother(u),x=-50+out*(wide?150:0),y=25-out*900,z=110+out*260,rot=out*.5;
 G.globalAlpha=1-ease(seg(u,.7,1));shadow(bezel,x,y,rot,.16*(1-u),60);slab(dialP,x,y,z,12,["#fbf9f4","#d9d3c8","#8f887c"],rot);slab(bezel,x,y,z+16,30,C.steel,rot);
 place(x,y,z+1,rot);G.fillStyle=INK;for(let i=0;i<60;i++){G.save();G.rotate(i*TAU/60);G.fillRect(-(i%5?1:4),-372,i%5?2:8,i%5?14:32);G.restore()}
 G.font=`800 54px ${FONT}`;G.textAlign="center";G.textBaseline="middle";for(let i=1;i<=12;i++){const a=i*TAU/12;G.fillText(i,Math.sin(a)*292,-Math.cos(a)*292)}
 G.font=`800 26px ${FONT}`;G.fillText("Hollis",0,-130);G.font=`400 17px ${FONT}`;G.fillStyle="#63666d";G.fillText("eight day · Pune",0,-102);G.textAlign="start";G.textBaseline="alphabetic";
 const{h,m,s}=hands(),hand=(a,len,w,col,zz,tail=30)=>{const sh=poly([[-w,tail],[-w*.55,-len+18],[0,-len],[w*.55,-len+18],[w,tail]]);shadow(sh,x,y,a+rot,0);place(x+7,y+12,z+2,a+rot);G.fillStyle="rgba(50,42,30,.16)";G.fill(sh);slab(sh,x,y,z+zz,5,col,a+rot)};
 hand(h/12*TAU,190,14,["#25282d","#111317","#000000"],14);hand(m/60*TAU,286,10,["#25282d","#111317","#000000"],22);hand(s/60*TAU,318,4,C.accent,30,70);slab(disc(18),x,y,z+36,10,C.accent,rot);
 G.globalAlpha=1}
/* leader label: grows out of the part that is being fitted */
function label(){if(p<.24||p>.48)return;const i=clamp(Math.floor((p-.235)/.033),0,6),t=train[i],u=ease(seg(p,.235+i*.033+.022,.235+i*.033+.036));if(u<=0)return;
 const[X,Y]=P(t.at[0]+t.ox,t.at[1]+t.oy,80+partZ(t)),lx=clamp(X+(wide?90:40),20,W-170),ly=clamp(Y-t.r*SC*.7-60,86,H-40);G.setTransform(dpr,0,0,dpr,0,0);G.globalAlpha=u;G.strokeStyle=INK;G.fillStyle=C[t.sys][0];G.lineWidth=1.6;
 G.beginPath();G.moveTo(X,Y);G.lineTo(lerp(X,lx,u),lerp(Y,ly,u));G.lineTo(lerp(X,lx+110,u),lerp(Y,ly,u));G.stroke();G.beginPath();G.arc(X,Y,5,0,TAU);G.fill();G.stroke();G.fillStyle=INK;G.font=`800 24px ${FONT}`;G.fillText(t.id==="fork"?"Pallet fork":t.id==="barrel"?"Barrel":t.id==="balance"?"Balance":t.name+" wheel",lx+6,ly-9);
 if(t.wheel){G.font=`400 14px ${FONT}`;G.fillStyle="#63666d";G.fillText(`${t.wheel.n} teeth`,lx+6,ly+19)}G.globalAlpha=1}

/* ---------- words, clock, story beats ---------- */
const sections=[...document.querySelectorAll("section")];let lastLine=-1;
 const partName=t=>t.id==="fork"?"pallet fork":t.id==="barrel"?"barrel":t.id==="balance"?"balance":t.id+" wheel";
function words(){const st=$("#status");if(p>.6){const s=tamper.broken&&broke?`No ${partName(broke)}, no time. Everything after it has stopped.`:"Go on. Drag a wheel out.";if(st.textContent!==s)st.textContent=s}
 for(const s of sections){const a=+s.dataset.a,b=+s.dataset.b,o=Math.min(seg(p,a-.012,a+.008),1-seg(p,b-.008,b+.012));s.style.opacity=o;s.style.visibility=o>0?"visible":"hidden";s.style.pointerEvents=o>.5?"":"none"}
 const i=clamp(Math.floor((p-.235)/.033),0,6);if(i!==lastLine){lastLine=i;$("#partline").textContent=train[i].job}
 if(p>.6){$("#beats").textContent=Math.floor(Math.max(0,beat-woke)).toLocaleString("en-IN")}if(p>.78){const d=new Date();$("#now").textContent=`${d.getHours()%12||12}:${String(d.getMinutes()).padStart(2,"0")}`}}
function cross(x){return prevP<x&&p>=x}
function story(dt){
 if(cross(.6))woke=beat;
 power=ease(seg(p,.5,.59));
 const running=p>.598&&!tamper.broken;
 for(const t of train)dead[t.i]=clamp(dead[t.i]+(tamper.broken&&broke&&t.i>=broke.i?dt*3.5-Math.max(0,t.i-broke.i)*dt*.35:-dt*2.5));
 const before=Math.floor(beat);if(running)beat+=dt*5;                        /* 2.5 Hz balance = 5 beats a second */
 /* escape wheel: 15 teeth, one tooth every two beats, advancing inside a short impulse */
 const k=Math.floor(beat);run=running||beat?(k+smoother(clamp((beat-k)/.3)))*TAU/30:0;
 if(k!==before){sound.tick(k%2?2100:1700)}
 if(cross(.868)&&!struck){struck=true;const n=new Date().getHours()%12||12;for(let j=0;j<n;j++)setTimeout(()=>{sound.ding(j%2?660:830);rings.push({at:[-50,25],t:0,c:"#e8472a",big:true})},j*520)}
 if(p<.8)struck=false;prevP=p}
function frame(ms){const dt=Math.min(.05,(ms-(frame.l||ms))/1000);frame.l=ms;clock+=dt;p=scroll.step(dt);
 tamper.step(dt);if(p<.58||p>.79)tamper.reset();setCam(p);story(dt);words();
 G.setTransform(1,0,0,1,0,0);G.fillStyle=GROUND;G.fillRect(0,0,cv.width,cv.height);
 for(const t of train)offsets(t);
 drawPlate();
 const order=[...train].sort((a,b)=>!!a.state-!!b.state||(a.id==="balance")-(b.id==="balance")||(fit(a,a.i)<1&&fit(a,a.i)>0)-(fit(b,b.i)<1&&fit(b,b.i)>0));
 for(const t of order)drawPart(t);
 /* the bridge that holds the balance */
 if(p>.47){const u=back(seg(p,.47,.5)),br=poly([[-22,-16],[150,-70],[192,-40],[176,-6],[24,22],[-18,18]]);G.globalAlpha=clamp(u);slab(br,BAL[0],BAL[1],96+(1-u)*160,12,C.neutral);for(const[x,y]of[[168,-38]])slab(disc(11),BAL[0]+x,BAL[1]+y,104,8,C.steel);slab(disc(15),BAL[0],BAL[1],104+(1-u)*160,8,C.steel);G.globalAlpha=1}
 /* keep the words on clean paper while parts wait in the tray */
 if(wide&&p>.1&&p<.8){G.setTransform(dpr,0,0,dpr,0,0);const q=G.createLinearGradient(0,0,W*.42,0);q.addColorStop(0,GROUND);q.addColorStop(.7,"rgba(243,240,234,.94)");q.addColorStop(1,"rgba(243,240,234,0)");G.fillStyle=q;G.fillRect(0,0,W*.42,H)}
 label();drawDial();
 G.setTransform(dpr,0,0,dpr,0,0);
 rings=rings.filter(r=>(r.t+=dt)<1.4);for(const r of rings){const[X,Y]=P(...r.at,60),R=(r.big?380:60)*SC+r.t*(r.big?260:200)*SC;G.globalAlpha=(1-r.t/1.4)*.8;G.strokeStyle=r.c;G.lineWidth=3;G.beginPath();G.ellipse(X,Y,R,R*CT,0,0,TAU);G.stroke();G.globalAlpha=1}
 cv.style.cursor=tamper.held?"grabbing":p>.6&&p<.775?"grab":"default";cv.style.touchAction=p>.6&&p<.775?"none":"pan-y";
 requestAnimationFrame(frame)}
function size(){W=innerWidth;H=innerHeight;dpr=Math.min(2,devicePixelRatio||1);cv.width=W*dpr;cv.height=H*dpr;wide=W>860}
addEventListener("resize",size);size();requestAnimationFrame(frame);
$("#snd").onclick=e=>{const on=sound.toggle();e.target.textContent=on?"Sound on":"Sound off";e.target.setAttribute("aria-pressed",on)};
$("#pull").onclick=()=>tamper.pull(train[2],-90,-120);
$("#book").onclick=e=>e.target.textContent="Slot held for Tuesday, 10:00";
})();
