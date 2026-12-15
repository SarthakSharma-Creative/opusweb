/* A working two-floor cutaway. It runs as is: replace the world, keep the bones.
   Bones: painter-ordered floors on an offscreen layer (night tint, focus dim, lift-away),
   a scroll camera, actors with routes and actions, one thing to break that heals. */
(()=>{
const{clamp,lerp,ease,seg}=Kit,$=s=>document.querySelector(s),cv=$("#c"),G=cv.getContext("2d"),layer=document.createElement("canvas"),g=layer.getContext("2d");
const A=Iso.pen(g),{P,poly,box,face,cyl,blob,line,glow,person,puffs,motes}=A,still=matchMedia("(prefers-reduced-motion:reduce)").matches;
const W0=10,D=7,FH=4.2;let W,H,dpr,t=0,p=0,broken=0;
function size(){W=innerWidth;H=innerHeight;dpr=Math.min(1.75,devicePixelRatio||1);for(const c of[cv,layer]){c.width=W*dpr;c.height=H*dpr}}addEventListener("resize",size);size();

function room(z,wall,floor){box(-.4,-.4,z-.35,W0+.4,D+.4,.35,"#8a5a4a");
 face("floor",0,0,z,()=>{for(let i=0;i<W0;i++)for(let j=0;j<D;j++){g.fillStyle=A.shade(floor,(i+j)%2?1.06:.92);g.fillRect(i,j,1.01,1.01)}});
 face("back",0,0,z+FH-.35,()=>{g.fillStyle=wall;g.fillRect(0,0,W0,FH-.35)});face("side",0,D,z+FH-.35,()=>{g.fillStyle=A.shade(wall,.8);g.fillRect(0,0,D,FH-.35)});
 box(-.4,-.4,z,.4,D+.4,FH-.35,"#b4604a");box(0,-.4,z,W0,.4,FH-.35,"#c46d53")}
/* FLOORS, bottom first. Draw far things first (small x+y). Pack every surface: shelves, jars,
   windows, clocks, rugs, plants, an animal. Aim for 40+ distinct objects per room. */
function lower(z){room(z,"#c98d6b","#b56a4c");
 box(6,.2,z,3,1.6,2,"#a9543f");glow(7.5,2,z+1,3.5,"255,130,50",broken?.1:.4);puffs(7.5,1,z+2.1,t,{rise:1.2});
 box(2,3,z,3,1.6,1,"#d9a86a");const c=(t*.8)%1,up=Math.max(0,Math.sin(c*6.283));blob(3.6,3.6,z+1.2+up*.1,.45,.22,"#f1ddb6");
 person(2.9,2.9,z,{lean:.18+up*.1,h1:[.6,1+up*.45],h2:[.4,1+up*.35]});
 const m=Iso.route([[7,5,1.2,"pick"],[5,3,1.5,"drop"]],1.4,t),bend=m.at?Math.sin(m.u*Math.PI):0;person(m.x,m.y,z,{...m,shirt:"#5d8a5a",crouch:bend*.8,h1:m.i===0&&!m.at?[.45,1.1]:null});
 motes(3.5,3.5,z+2.8,t)}
function upper(z){room(z,"#6f9a8d","#c08a58");box(1,3.5,z,4,1,1.05,"#b06a44");
 person(3,2.6,z,{shirt:"#a8574a",h1:[.45,1.1+Math.sin(t*3)*.1],h2:[.3,1]});motes(3,3,z+2.9,t)}
const FLOORS=[lower,upper];

const scroll=Kit.scroller(still?60:2.8),sound=Kit.audio(),sections=[...document.querySelectorAll("section")];
/* camera: f = floor in focus, z = zoom (.8 fits all), gap = floors pulled apart */
const cam=Kit.track([[0,{f:.5,z:.8,gap:0}],[.16,{f:.5,z:.85,gap:0}],[.24,{f:0,z:1.45,gap:1.4}],[.66,{f:0,z:1.6,gap:1.4}],[.74,{f:1,z:1.5,gap:1.4}],[.86,{f:1,z:1.5,gap:1.4}],[.94,{f:.5,z:.8,gap:0}]]);
$("#break").onclick=()=>{broken=4;sound.tick(300)};
function frame(ms){const dt=Math.min(.05,(ms-(frame.l||ms))/1000);frame.l=ms;t+=still?0:dt;p=scroll.step(dt);if(broken>0){broken=Math.max(0,broken-dt);if(!broken)sound.tick(900)}
 const k=cam(p),wide=W>860,unit=(wide?Math.min(W*.6/18,H/18):Math.min(W/18,H*.5/14))*k.z,fz=i=>i*(FH+k.gap),dawn=ease(seg(p,.6,.95)),focus=seg(k.z,.95,1.35);
 const ox=(wide?W*.64:W/2)-(W0-D)/2*Iso.C*unit,oy=(wide?H*.52:H*.34)-((W0+D)/2*Iso.S-(fz(k.f)+1.8))*unit;
 G.setTransform(dpr,0,0,dpr,0,0);const q=G.createLinearGradient(0,0,0,H);q.addColorStop(0,`rgb(${lerp(13,95,dawn)},${lerp(17,134,dawn)},${lerp(48,184,dawn)})`);q.addColorStop(1,`rgb(${lerp(70,255,dawn)},${lerp(49,210,dawn)},${lerp(95,154,dawn)})`);G.fillStyle=q;G.fillRect(0,0,W,H);
 FLOORS.forEach((floor,i)=>{const away=clamp((i-k.f-.15)*1.5)*focus;if(away>.99)return;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,layer.width,layer.height);g.setTransform(dpr*unit,0,0,dpr*unit,dpr*ox,dpr*oy);floor(fz(i)+away*3.5);
  g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation="source-atop";g.fillStyle=`rgba(22,18,66,${(1-dawn)*.2+focus*clamp(k.f-i)*.5})`;g.fillRect(0,0,layer.width,layer.height);g.globalCompositeOperation="source-over";
  G.setTransform(1,0,0,1,0,0);G.globalAlpha=1-away;G.drawImage(layer,0,0);G.globalAlpha=1});
 for(const s of sections){const a=+s.dataset.a,b=+s.dataset.b,o=Math.min(seg(p,a-.002,a+.012),1-seg(p,b-.012,b+.002));s.style.opacity=o;s.style.visibility=o>0?"visible":"hidden"}
 requestAnimationFrame(frame)}
requestAnimationFrame(frame);
$("#snd").onclick=e=>{const on=sound.toggle();e.target.textContent=on?"Sound on":"Sound off";e.target.setAttribute("aria-pressed",on)};
})();
