(()=>{
const{clamp,lerp,ease,smoother,seg,rng}=Kit,$=s=>document.querySelector(s),cv=$("#c"),G=cv.getContext("2d"),TAU=Math.PI*2,sin=Math.sin,cos=Math.cos;
const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
const W0=9,D=7,FH=4.2,K=1.38;
const layer=document.createElement("canvas"),g=layer.getContext("2d"),A=Iso.pen(g),{P,poly,box,face,cyl,blob,line,glow,person,puffs,motes,shade}=A;
let W,H,dpr,wide,t=0,p=0,now={},bt=null,opened=0,angle=0,gearA=0;
function size(){W=innerWidth;H=innerHeight;dpr=Math.min(1.75,devicePixelRatio||1);for(const c of[cv,layer]){c.width=W*dpr;c.height=H*dpr}wide=W>860}addEventListener("resize",size);size();

/* ---------- little helpers ---------- */
const rr=(x,y,w,h,r,fill,ln=.025)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=fill;g.fill();if(ln){g.lineWidth=ln;g.strokeStyle="rgba(30,24,40,.55)";g.stroke()}};
const oval=(x,y,a,b,fill,rot=0)=>{g.fillStyle=fill;g.beginPath();g.ellipse(x,y,a,b,rot,0,TAU);g.fill()};
const l2=(a,b,c,d,w=.04,col="#6f5640")=>{g.strokeStyle=col;g.lineWidth=w;g.lineCap="round";g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()};
const ring=(x,y,r,w,col)=>{g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.arc(x,y,r,0,TAU);g.stroke()};
/* local hand target for a person at (px,py,pz) facing f, reaching world point (wx,wy,wz) */
const reach=(px,py,pz,f,wx,wy,wz,k=K)=>{const a=P(px,py,pz),b=P(wx,wy,wz);return[(b[0]-a[0])/(k*f),(a[1]-b[1])/k]};
const mix=(a,b,u)=>{const h=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)),p1=h(a),p2=h(b);return"#"+p1.map((v,i)=>Math.round(lerp(v,p2[i],u)).toString(16).padStart(2,"0")).join("")};
/* an actor that walks wherever the story tells it to be */
const mk=(x,y)=>({x,y,px:x,py:y,ph:0,amt:0,f:1});
function walker(a,x,y,dt){const dx=x-a.px,dy=y-a.py,d=Math.min(Math.hypot(dx,dy),.35);a.px=x;a.py=y;a.ph+=d*5.2;a.amt=clamp(d/Math.max(dt,.001)*.55,0,1);if(Math.abs(dx-dy)>.002&&d>.0015)a.f=(dx-dy)>=0?1:-1;return{x,y,f:a.f,walk:a.ph,amt:a.amt}}
const A1=mk(3.4,4.3),A2=mk(1.5,3),pals={
 head:{shirt:"#2f4a66",apron:"#e2b84a",cap:"#1d2634",pants:"#2c2f3d",hair:"#c9c5bd"},
 asst:{shirt:"#8a3f3a",apron:"#cdbf9d",cap:"#3a2c2c",pants:"#33384a"},
 cook:{shirt:"#e6dcc8",apron:"#f4ead9",cap:"#f4ead9",pants:"#4a3f4e",skin:"#b87a55"},
 oil:{shirt:"#4f6b4a",apron:"#8a6a3a",cap:"#6f6552",pants:"#3a3a40",skin:"#d29a74"}};

/* ---------- walls, windows, shelves ---------- */
const stone=(g,len,h)=>{const r=rng(len*31|0);for(let v=0,row=0;v<h;v+=.5,row++)for(let u=-(row%2)*.5;u<len;u+=1.1){g.fillStyle=`rgba(${r()<.5?"255,250,240":"10,15,25"},${.03+r()*.1})`;g.beginPath();g.roundRect(u+.04,v+.04,1.02,.42,.1);g.fill()}};
function room(z,{wall,floor,cut,paper,boards}){
 box(-.45,-.45,z-.35,W0+.45,D+.45,.35,"#4e4a56");
 face("floor",0,0,z,()=>{g.fillStyle=floor;g.fillRect(0,0,W0,D);const r=rng(7+z*3|0);
  if(boards){for(let j=0;j<14;j++){g.fillStyle=`rgba(30,12,8,${.05+r()*.12})`;g.fillRect(0,j*.5,W0,.46);let x=r()*3;while(x<W0){g.fillStyle="rgba(30,12,8,.35)";g.fillRect(x,j*.5,.03,.5);x+=1.5+r()*2.5}}}
  else for(let i=0;i<W0;i++)for(let j=0;j<D;j++){g.fillStyle=(i+j)%2?"rgba(255,245,225,.1)":"rgba(10,10,30,.16)";g.fillRect(i+.03,j+.03,.94,.94)}
  g.fillStyle="rgba(10,6,24,.25)";g.fillRect(0,0,W0,.35);g.fillRect(0,0,.35,D)});
 for(const[kind,x,y,len,k]of[["back",0,0,W0,1],["side",0,D,D,.82]])face(kind,x,y,z+FH-.35,()=>{const h=FH-.35;g.fillStyle=shade(wall,k);g.fillRect(0,0,len,h);paper&&paper(g,len,h,kind);
  const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,"rgba(10,10,30,.4)");q.addColorStop(.3,"rgba(10,10,30,0)");q.addColorStop(1,"rgba(255,220,180,.05)");g.fillStyle=q;g.fillRect(0,0,len,h);
  g.fillStyle="#3c3238";g.fillRect(0,h-.14,len,.14);g.fillRect(0,0,len,.1);g.strokeStyle="rgba(30,24,40,.6)";g.lineWidth=.03;g.strokeRect(0,0,len,h)});
 box(-.45,-.45,z,.45,D+.45,FH-.35,cut);box(0,-.45,z,W0,.45,FH-.35,shade(cut,1.06));
 for(let v=.1;v<FH-.5;v+=.36){line([-.45,D,z+v],[0,D,z+v],.03,"rgba(40,30,40,.5)");line([W0,-.45,z+v],[W0,0,z+v],.03,"rgba(40,30,40,.5)")}}
function porthole(u,v,r,brass="#c9a65a"){g.fillStyle="#3a3036";g.beginPath();g.arc(u,v,r+.16,0,TAU);g.fill();g.save();g.beginPath();g.arc(u,v,r,0,TAU);g.clip();
 const q=g.createLinearGradient(0,v-r,0,v+r);q.addColorStop(0,now.sky[0]);q.addColorStop(1,now.sky[1]);g.fillStyle=q;g.fillRect(u-r,v-r,2*r,2*r);
 g.fillStyle="rgba(230,240,255,.5)";for(let i=0;i<4;i++){g.beginPath();g.ellipse(u+sin(t*.2+i*2)*r*.6,v-r*.3+i*r*.35,r*.5,r*.12,0,0,TAU);g.fill()}
 if(now.flash>0){g.fillStyle=`rgba(225,238,255,${now.flash*.75})`;g.fillRect(u-r,v-r,2*r,2*r)}
 if(now.storm>.05){g.strokeStyle=`rgba(205,228,242,${.55*now.storm})`;g.lineWidth=.025;for(let i=0;i<10;i++){const k=(t*1.7+i*.37)%1,x=u-r+((i*.618)%1)*2*r,y=v-r+k*2*r*1.2;g.beginPath();g.moveTo(x+.16,y-.38);g.lineTo(x,y);g.stroke()}}
 g.restore();ring(u,v,r+.05,.09,brass);l2(u-r,v,u+r,v,.04,brass);l2(u,v-r,u,v+r,.04,brass);for(let i=0;i<8;i++){const a=i*TAU/8;oval(u+cos(a)*(r+.1),v+sin(a)*(r+.1),.03,.03,"#e8d49a")}}
function win(u,v,w,h){rr(u-.12,v-.12,w+.24,h+.24,.05,"#4f4048");const q=g.createLinearGradient(0,v,0,v+h);q.addColorStop(0,now.sky[0]);q.addColorStop(1,now.sky[1]);rr(u,v,w,h,.02,q);
 if(now.flash>0)rr(u,v,w,h,.02,`rgba(225,238,255,${now.flash*.75})`,0);
 g.save();g.beginPath();g.rect(u,v,w,h);g.clip();g.strokeStyle=`rgba(205,228,242,${.5*now.storm})`;g.lineWidth=.025;for(let i=0;i<10;i++){const k=(t*1.7+i*.31)%1,x=u+((i*.618)%1)*w,y=v+k*h*1.2;g.beginPath();g.moveTo(x+.16,y-.38);g.lineTo(x,y);g.stroke()}g.restore();
 rr(u+w/2-.04,v,.08,h,0,"#6f5848",0);rr(u,v+h/2-.04,w,.08,0,"#6f5848",0);rr(u-.2,v+h+.1,w+.4,.14,.03,"#8a7060")}
function shelf(u,v,len,items,seed){const r=rng(seed);rr(u,v,len,.09,.02,"#6f4f36");for(let x=u+.12;x<u+len-.3;){const k=items[Math.floor(r()*items.length)];
 if(k==="jar"){const h=.34+r()*.22;rr(x,v-h,.3,h,.08,["#d9a441","#8db8a8","#c9605a","#e8dcc0"][r()*4|0]);rr(x+.04,v-h-.07,.22,.08,.02,"#6a4a3a");x+=.38}
 else if(k==="can"){const h=.4+r()*.14;rr(x,v-h,.28,h,.04,["#c9483c","#2f6f8a","#d9a441"][r()*3|0]);rr(x+.06,v-h*.7,.16,.14,.02,"#f4ead9",0);x+=.36}
 else if(k==="plate"){for(let i=0;i<3;i++){oval(x+.17,v-.34+i*0,.17,.04,"#f2eee2");oval(x+.17,v-.2,.06,.14,"#f2eee2")}ring(x+.17,v-.34,.17,.02,"#3d6a9a");x+=.45}
 else if(k==="mug"){rr(x,v-.2,.2,.2,.04,["#d9a441","#e8e0cf","#4f7d8c"][r()*3|0]);ring(x+.22,v-.1,.06,.03,"#e8e0cf");x+=.38}
 else if(k==="book"){for(let i=0;i<4+r()*4;i++){const h=.36+r()*.22;rr(x,v-h,.1,h,.01,["#c9605a","#4f7d8c","#d9a441","#6b5a8e","#5d8a5a"][r()*5|0]);x+=.11}x+=.12}
 else{rr(x+.05,v-.22,.26,.22,.03,"#8a5a3f");oval(x+.18,v-.27,.14,.05,"#2a2024");l2(x+.2,v-.3,x+.4,v-.55,.04,"#d9d0b4");x+=.5}}}
function lampH(x,y,z,on,len=1){line([x,y,z+len],[x,y,z+.15],.025,"#3a2630");const[cx,cy]=P(x,y,z);g.fillStyle="#2f5a62";g.beginPath();g.moveTo(cx-.32,cy);g.quadraticCurveTo(cx,cy-.55,cx+.32,cy);g.closePath();g.fill();oval(cx,cy+.02,.12,.09,on?"#fff3c4":"#8b8390")}
function coat(u,v,col){l2(u,v-.1,u,v,.05,"#2a2024");g.fillStyle=col;g.strokeStyle="rgba(30,24,40,.55)";g.lineWidth=.025;g.beginPath();g.moveTo(u-.08,v);g.quadraticCurveTo(u-.3,v+.5,u-.38,v+1.5);g.lineTo(u+.38,v+1.5);g.quadraticCurveTo(u+.3,v+.5,u+.08,v);g.closePath();g.fill();g.stroke();oval(u,v+.05,.16,.12,shade(col,.8));l2(u,v+.2,u,v+1.4,.025,shade(col,.7))}
function drum(x,y,z,col="#3b5f77"){cyl(x,y,z,.46,1.1,col);for(const h of[.2,.9]){const[cx,cy]=P(x,y,z+h);g.strokeStyle=shade(col,.6);g.lineWidth=.06;g.beginPath();g.ellipse(cx,cy,.56,.32,0,0,Math.PI);g.stroke()}}
function coil(x,y,z,r=.45,col="#c9ae7a"){const[cx,cy]=P(x,y,z);for(let i=0;i<4;i++){g.strokeStyle=shade(col,.8+i*.08);g.lineWidth=.1;g.beginPath();g.ellipse(cx,cy-i*.04,r*(1-i*.14)*1.2,r*(1-i*.14)*.7,0,0,TAU);g.stroke()}}

/* ---------- 0: store and boat house ---------- */
function store(z){room(z,{wall:"#6f7984",floor:"#5b5960",cut:"#e8e0cf",paper:stone});
 face("back",0,0,z+FH-.35,()=>{rr(2.3,.55,3.7,3.15,.15,"#2f2628");for(let i=0;i<9;i++){g.fillStyle=i%2?"rgba(255,255,255,.05)":"rgba(0,0,0,.2)";g.fillRect(2.4+i*.4,.65,.38,3)}for(const v of[1.2,2.9])rr(2.3,v,3.7,.14,.03,"#1d1b1f");
  g.fillStyle=`rgba(160,200,220,${.3+now.flash*.6})`;g.fillRect(4.12,.65,.05,3);
  for(const[u,c]of[[6.8,"#c9483c"],[7.7,"#e8e0cf"],[8.4,"#c9483c"]]){ring(u,1.0,.34,.2,c);ring(u,1.0,.34,.06,"#e8e0cf")}
  shelf(6.4,2.05,2.5,["can","can","jar"],3);shelf(6.4,3.0,2.5,["can","pot","jar"],5);shelf(.3,1.5,1.7,["jar","can"],8);
  for(let i=0;i<5;i++){l2(.5+i*.36,2.2,.5+i*.36,2.9,.05,["#8a8f95","#c9483c","#b9c0c6","#8a6a3a","#8a8f95"][i])}
  [[.5,"#d9b43a"],[1.05,"#d9b43a"]].forEach(([u,c])=>coat(u+.1,.35,c))});
 face("side",0,D,z+FH-.35,()=>{rr(.9,.5,1.5,3.1,.7,"#463a3a");for(let i=0;i<4;i++)l2(1.2+i*.3,1,1.2+i*.3,3.5,.03,"#2c2428");porthole(4.4,1.5,.55);
  for(let i=0;i<7;i++){l2(5.3+i*.28,.5,5.3+i*.28,1.3+(i%3)*.2,.06,["#8a8f95","#c9483c","#8a6a3a"][i%3])}
  l2(5.2,1.55,7.8,1.55,.05,"#5a4a3a");lampH2(6.1,1.6);lampH2(7.1,1.6)});
 /* back to front */
 drum(.9,.9,z);drum(1.9,.9,z,"#8a4a3a");drum(1.1,1.9,z);drum(.8,3.1,z,"#8a4a3a");cyl(1.9,2.8,z,.46,1.1,"#3b5f77");cyl(1.9,2.8,z+1.1,.46,1.1,"#3b5f77");
 for(const[x,y,dz]of[[7.4,.4,0],[8.3,.4,0],[7.85,.4,.8]]){box(x,y,z+dz,.8,.8,.8,"#a97a46");line([x,y+.8,z+dz+.1],[x+.8,y+.8,z+dz+.7],.05,"#6a4a2a");line([x,y+.8,z+dz+.7],[x+.8,y+.8,z+dz+.1],.05,"#6a4a2a")}
 /* lifeboat on its cradle */
 box(2.5,1.3,z,.3,1.4,.55,"#4a3a32");box(5.1,1.3,z,.3,1.4,.55,"#4a3a32");box(2.1,1.15,z+.5,4.1,1.7,.8,"#c9483c");box(2.1,1.15,z+1.0,4.1,1.7,.1,"#e8e0cf");box(2.35,1.4,z+1.1,3.6,1.2,.05,"#6a4a2a");blob(6.2,2,z+.9,.45,.58,"#c9483c");blob(2.05,2,z+.9,.4,.55,"#c9483c");
 for(const x of[3.1,4.2,5.1])box(x,1.3,z+1.1,.12,1.4,.15,"#8a5a34");l2(2.6,1.6,6.1,2.7,.07,"#d9b46a");l2(2.6,2.4,6.1,1.3,.07,"#d9b46a");
 /* coal pile, rope, bench */
 for(let i=0;i<22;i++){const r=rng(i+3);blob(7.6+(r()-.5)*1.6,2.3+(r()-.5)*1.2,z+.15+r()*.4,.2,.12,"#2a2a30",r()*3,.012)}
 for(const x of[3.1,5.4])for(const y of[4.3,5.1])box(x,y,z,.14,.14,1,"#6a4a2a");box(3,4.2,z+1,3.2,1.1,.18,"#c9a066");box(3.1,4.4,z+1.18,.5,.4,.2,"#4a4a50");box(5.2,4.4,z+1.18,.7,.3,.14,"#8a8f95");l2(3.9,4.7,4.8,4.8,.05,"#8a8f95");cyl(4.4,4.9,z+1.18,.15,.3,"#e8dcc0");
 coil(8,3.3,z);coil(7.5,5,z,.4,"#a8845a");
 /* bell on its post, swings in the gale */
 const sw=sin(t*2.1)*.3*(.5+now.storm);line([8.2,5.8,z],[8.2,5.8,z+2.6],.12,"#5a3a2a");line([8.2,5.8,z+2.6],[8.9,5.8,z+2.6],.1,"#5a3a2a");{const[cx,cy]=P(8.9+sw*.2,5.8,z+2.6);g.fillStyle="#c9a65a";g.beginPath();g.moveTo(cx-.12,cy+.1);g.quadraticCurveTo(cx-.34,cy+.8,cx-.4,cy+.85);g.lineTo(cx+.4,cy+.85);g.quadraticCurveTo(cx+.34,cy+.8,cx+.12,cy+.1);g.fill();oval(cx,cy+.85,.4,.1,"#8a6a2a")}
 box(2.2,5.7,z,.7,.7,.6,"#a97a46");cyl(3.3,6,z,.35,.5,"#c9a65a");blob(9.9,0,0,0,0,"#000");
 /* hoist: chain from the hatch, a drum waiting */
 line([6.6,3.4,z+3.8],[6.6,3.4,z+1.9],.04,"#d0d4d8");const hz=now.hoist||0;if(hz<=0)drum(6.6,3.4,z,"#8a4a3a");else if(hz>=1){}
 line([6.6,3.4,z+3.8],[6.6,3.4,z+3.9],.1,"#222");
 /* the oiler */
 const o=now.oiler,pl=pals.oil;
 if(o.mode==="saw"){const s=sin(t*6),hnd=reach(o.x,o.y,z,o.f,4.45+s*.35,4.6,z+1.45);person(o.x,o.y,z,{...pl,...o,part:"body",lean:.2,h1:null});/* bench is drawn before? keep order simple */person(o.x,o.y,z,{...pl,...o,part:"arms",lean:.2,h1:hnd,h2:reach(o.x,o.y,z,o.f,3.9,4.6,z+1.4)})}
 else if(o.mode==="haul"){const c=now.haulC,hs=[1.5+sin(c)*.5,1.5-sin(c)*.5];person(o.x,o.y,z,{...pl,...o,lean:-.12,head:-.4,h1:reach(o.x,o.y,z,o.f,6.6,3.4,z+hs[0]),h2:reach(o.x,o.y,z,o.f,6.6,3.4,z+hs[1])})}
 else person(o.x,o.y,z,{...pl,...o,crouch:o.at==="coil"?.5*sin((o.u||0)*Math.PI):0,h1:o.at==="coil"?reach(o.x,o.y,z,o.f,o.x+.6,o.y-.4,z+.4+sin(t*5)*.1):null});
 glow(3.8,3,z+3,4,"255,200,130",.28*now.lit[0]);lampH(3.8,3,z+3,true,1.2);motes(3.8,3,z+3,t);
 if(now.storm>.2)for(let i=0;i<3;i++){const k=(t*.5+i/3)%1,[cx,cy]=P(4.1,0,z+3.5-k*3.4);oval(cx,cy,.03,.05,`rgba(170,210,235,${.6*(1-k)})`)}}
function lampH2(u,v){l2(u,v-.2,u,v,.03,"#2a2024");rr(u-.14,v,.28,.4,.06,"#c9a65a");rr(u-.1,v+.06,.2,.28,.04,`rgba(255,226,150,${.4+now.lit[0]*.5})`,0);}

/* ---------- 1: kitchen ---------- */
function kitchen(z){room(z,{wall:"#d6b48c",floor:"#8f6542",cut:"#e8e0cf",boards:true,paper:(g,len,h)=>{for(let u=.2;u<len;u+=.55){g.fillStyle="rgba(255,250,230,.1)";g.fillRect(u,0,.18,h*.6)}g.fillStyle="#7a5a46";g.fillRect(0,h*.62,len,h*.38);for(let u=0;u<len;u+=.42){g.fillStyle="rgba(10,10,20,.22)";g.fillRect(u,h*.62,.04,h*.38)}g.fillStyle="#5a3f30";g.fillRect(0,h*.62-.05,len,.1)}});
 face("back",0,0,z+FH-.35,()=>{porthole(5.2,1.5,.72);rr(4.1,.6,.25,2.2,.1,"#a8453a");rr(6.05,.6,.25,2.2,.1,"#a8453a");
  /* wall clock with a real pendulum */
  ring(7.7,1.0,.45,.07,"#6a4a2a");oval(7.7,1.0,.4,.4,"#f4ead9");const m=now.clock;for(const[a,l]of[[m/720,.2],[(m%60)/60,.32]])l2(7.7,1,7.7+sin(a*TAU)*l,1-cos(a*TAU)*l,.035,"#2a2024");
  l2(7.7,1.45,7.7+sin(t*3.1)*.12,2.2,.025,"#c9a65a");oval(7.7+sin(t*3.1)*.12,2.25,.1,.1,"#c9a65a");rr(7.45,.5,.5,.1,.04,"#6a4a2a");
  rr(.35,.5,1.1,1.3,.03,"#f4ead9");g.fillStyle="#a8453a";g.font=".2px Georgia";g.fillText("NOVEMBER",.4,.8);for(let i=0;i<14;i++)oval(.5+(i%7)*.14,1+(i/7|0)*.2,.03,.03,"#3a3036");
  /* rack of pots over the range */
  l2(1.6,1.0,3.6,1.0,.05,"#3a3036");for(let i=0;i<4;i++){l2(1.9+i*.5,1,1.9+i*.5,1.25,.025,"#3a3036");rr(1.75+i*.5,1.25,.3,.36,.06,["#b5623f","#8a8f95","#c9a65a","#8a8f95"][i])}
  shelf(1.7,2.5,2.5,["mug","mug","jar"],41)});
 face("side",0,D,z+FH-.35,()=>{win(.8,.6,1.5,1.4);for(let i=0;i<4;i++)coat(3.6+i*.5,.55,["#d9b43a","#d9b43a","#2f4a66","#8a3f3a"][i]);
  rr(3.3,2.45,2.3,.8,.04,"#4f3b34");for(let i=0;i<4;i++)l2(3.6+i*.5,2.65,3.6+i*.5,3.1,.04,["#8a8f95","#b9c0c6","#c9a65a","#8a8f95"][i]);shelf(5.9,1.9,1.8,["book","jar"],44)});
 /* range with fire, kettle and pot */
 box(.6,.2,z,2.3,1.1,1.15,"#37343a");box(.55,.15,z+1.15,2.4,1.2,.14,"#2a282e");for(const x of[.9,1.7,2.4])blob(x,.8,z+1.32,.2,.12,"#18161a");
 face("back",.6,1.3,z+1.15,()=>{rr(.25,.3,.9,.6,.08,"#18161a");const hot=.55+.2*sin(t*8);g.fillStyle=`rgba(255,${130+sin(t*6)*30|0},40,${hot})`;g.fillRect(.32,.36,.76,.46);rr(1.4,.3,.6,.6,.06,"#4a464e");ring(1.7,.6,.12,.05,"#c9a65a")});
 glow(1.6,1.6,z+.5,2.6,"255,120,40",.22+.04*sin(t*8));box(1.2,.05,z+1.3,.4,.4,2.1,"#2a282e");
 cyl(1.3,.75,z+1.3,.3,.4,"#b5623f");l2(1.3,.75,1.8+sin(t*3)*.02,1.1,.04,"#c9a65a");cyl(2.35,.75,z+1.3,.18,.34,"#8a8f95");blob(2.35,.75,z+1.64,.17,.1,"#e0e0e0");puffs(2.35,.75,z+1.9,t,{rise:1,rgb:"240,240,250",a:.5,size:.14});puffs(1.3,.75,z+1.8,t+.3,{rise:.7,rgb:"230,230,240",a:.25,size:.1,n:5});
 /* dresser with plates */
 box(7,.2,z,1.8,.9,.9,"#8a5a3a");box(7,.2,z+.9,1.8,.9,1.5,"#9a6a44");face("back",7,1.1,z+2.4,()=>{for(let r=0;r<3;r++)for(let i=0;i<4;i++){rr(.05+i*.43,.1+r*.5,.4,.4,.05,"#f2eee2",.02);ring(.25+i*.43,.3+r*.5,.15,.03,"#3d6a9a")}});
 /* rug, cat, armchair */
 face("floor",2.2,3.2,z+.01,()=>{rr(0,0,5,3.2,.3,"#8a3f3a");rr(.25,.25,4.5,2.7,.25,"#d9a441");rr(.6,.6,3.8,1.9,.2,"#4f6b7a");for(let i=0;i<7;i++)ring(.9+i*.5,1.55,.16,.04,"#e8d8b8")});
 box(7.2,3.6,z,1.5,1.4,.5,"#6a3f3a");box(7.2,5,z,1.5,.3,1.3,"#6a3f3a");box(7.1,3.6,z,.3,1.4,1,"#7a4a44");blob(8,4.2,z+.7,.55,.3,"#5a3532");
 {const br=sin(t*1.6)*.025;blob(7.9,4.1,z+.85,.4,.22+br,"#d9913f");blob(8.3,4,z+.92,.2,.17,"#e0a050");const[cx,cy]=P(8.3,4,z+1.1);for(const d of[-.1,.1]){g.fillStyle="#c97f32";g.beginPath();g.moveTo(cx+d-.07,cy+.05);g.lineTo(cx+d,cy-.15);g.lineTo(cx+d+.07,cy+.05);g.fill()}const[tx,ty]=P(7.5,4.1,z+.8);g.strokeStyle="#d9913f";g.lineWidth=.1;g.beginPath();g.moveTo(tx,ty);g.quadraticCurveTo(tx-.4,ty+.1,tx-.4,ty-.2+sin(t*1.5)*.1);g.stroke()}
 for(const[x,y]of[[3,2.2],[5,1.8]]){cyl(x,y,z,.3,.25,"#6a4a2a")}
 /* table, chairs, supper */
 const c=now.cook;const tx=3.6,ty=3.2;
 person(c.x,c.y,z,{...pals.cook,...c,...c.hand,part:"body"});
 for(const[x,y]of[[tx,ty],[tx+3,ty],[tx,ty+1.8],[tx+3,ty+1.8]])box(x,y,z,.18,.18,1.05,"#6a4a2a");box(tx-.2,ty-.2,z+1.05,3.6,2.4,.2,"#c9a066");
 face("floor",tx-.2,ty-.2,z+1.26,()=>{g.fillStyle="#f4ead9";g.fillRect(.3,.3,2.9,1.8);g.fillStyle="#3d6a9a";for(let i=0;i<10;i++)g.fillRect(.3+i*.29,.3,.14,1.8);g.fillStyle="rgba(244,234,217,.7)";g.fillRect(.3,.3,2.9,.05)});
 for(let i=0;i<3;i++){cyl(tx+.7+i*.9,ty+1.2,z+1.26,.17,.2,["#d9a441","#e8e0cf","#4f7d8c"][i]);oval(...Object.values({x:0}).length?[0,0,0,0,"#0000"]:[0,0,0,0,"#0000"])}
 cyl(tx+2.7,ty+.6,z+1.26,.3,.32,"#b9b3bd");blob(tx+1.3,ty+.5,z+1.5,.45,.17,"#c98a45");l2(tx+1.1,ty+.4,tx+1.7,ty+.4,.04,"#e8dcc0");cyl(tx+.5,ty+.5,z+1.26,.14,.4,"#e8dcc0");puffs(tx+2.7,ty+.6,z+1.7,t,{rise:.7,a:.35,size:.1,n:5,rgb:"235,235,245"});
 for(const[x,y]of[[2.5,3.4],[6.3,3.2],[2.5,4.6]]){box(x,y,z,.7,.7,.12,"#7a5a3a");box(x,y,z+.12,.7,.7,.12,"#9a6a44");box(x+(x>5?.55:0),y,z,.12,.7,1.3,"#6a4a2a")}
 line([5.2,3.9,z+3.6],[5.2,3.9,z+2.6],.025,"#3a2630");lampH(5.2,3.9,z+2.6,true,.1);
 person(c.x,c.y,z,{...pals.cook,...c,...c.hand,part:"arms"});
 /* socks on a line, oilskin boots */
 l2(.4,6.2,.4,6.2,.01);line([.5,6.5,z+2.4],[4.5,6.5,z+2.2],.02,"#e8dcc0");for(let i=0;i<4;i++){const x=1+i*.8,sw=sin(t*1.3+i)*.06;poly([[x,6.5,z+2.3-i*.05],[x+.3,6.5,z+2.28-i*.05],[x+.3+sw,6.5,z+1.7],[x+sw,6.5,z+1.7]],["#4f6b7a","#a8453a","#d9a441","#4f6b7a"][i])}
 for(const[x,y]of[[1,5.5],[1.4,5.8]]){blob(x,y,z+.25,.16,.25,"#2a2a30");blob(x+.12,y+.05,z+.1,.17,.1,"#2a2a30")}
 glow(5.2,3.6,z+2.4,4.4,"255,200,130",.38*now.lit[1]);motes(5.2,3.6,z+2.6,t)}

/* ---------- 2: watch room ---------- */
function watch(z){room(z,{wall:"#5d8a8c",floor:"#a9794e",cut:"#c0533e",boards:true,paper:(g,len,h)=>{g.fillStyle="#3f6a6c";g.fillRect(0,h*.6,len,h*.4);for(let u=0;u<len;u+=.7){g.fillStyle="rgba(0,0,0,.2)";g.fillRect(u,h*.6,.04,h*.4)}g.fillStyle="#2f4a4c";g.fillRect(0,h*.6-.06,len,.12)}});
 const wt=now.weight,ga=gearA,gear=(u,v,r,n,a,col)=>{g.fillStyle=col;g.strokeStyle="rgba(30,24,40,.6)";g.lineWidth=.03;g.beginPath();for(let i=0;i<n*2;i++){const rr_=i%2?r*.84:r,aa=a+i*TAU/(n*2);g.lineTo(u+cos(aa)*rr_,v+sin(aa)*rr_)}g.closePath();g.fill();g.stroke();ring(u,v,r*.25,.04,"rgba(30,24,40,.6)");for(let i=0;i<4;i++)l2(u,v,u+cos(a+i*TAU/4)*r*.7,v+sin(a+i*TAU/4)*r*.7,.05,shade(col,.7))};
 face("back",0,0,z+FH-.35,()=>{porthole(2.0,1.6,.8);rr(3.4,.6,.9,.07,.02,"#c9a65a");
  /* barometer: the needle falls with the night */
  ring(4.15,1.55,.46,.08,"#c9a65a");oval(4.15,1.55,.42,.42,"#f4ead9");const ba=lerp(-.4,-2.4,now.baro);l2(4.15,1.55,4.15+cos(ba)*.34,1.55+sin(ba)*.34,.04,"#a8453a");for(let i=0;i<9;i++){const a=-2.6+i*.28;l2(4.15+cos(a)*.34,1.55+sin(a)*.34,4.15+cos(a)*.4,1.55+sin(a)*.4,.02,"#2a2024")}
  rr(5.0,.9,.9,1.4,.04,"#f4ead9");g.fillStyle="#3a3036";g.font=".16px Georgia";["CHART","CARROW","ROCK"].forEach((s,i)=>g.fillText(s,5.1,1.3+i*.3));
  gear(7.0,1.2,.75,14,ga,"#c9a65a");gear(8.05,1.75,.4,8,-ga*1.75+.2,"#b08a3e");gear(6.2,2.2,.5,9,-ga*1.5,"#8a6a2a");
  rr(.4,2.5,2.4,.09,.02,"#6f4f36");for(let i=0;i<8;i++)rr(.55+i*.28,2.5-.4-(i%3)*.05,.24,.4+(i%3)*.05,.01,["#c9605a","#4f7d8c","#d9a441","#6b5a8e"][i%4]);
  coat(4.9,2.75,"#d9b43a")});
 face("side",0,D,z+FH-.35,()=>{win(.7,.6,1.4,1.5);rr(2.6,.55,1.6,1.1,.04,"#4f3b34");l2(2.8,.8,4,.8,.03,"#e8e0cf");l2(2.8,1.1,3.8,1.1,.03,"#e8e0cf");l2(2.8,1.4,3.6,1.4,.03,"#e8e0cf");rr(4.7,.6,1.4,1.7,.08,"#e8e0cf");ring(5.4,1.45,.4,.05,"#a8453a");l2(5.4,1.45,5.4+sin(t*2)*.25,1.45-.3,.04,"#2a2024");
  rr(6.3,.9,.95,.6,.04,"#2a2a30");l2(6.4,1,7.1,1.4,.04,"#c9a65a")});
 /* bunk along the left wall */
 box(.4,.5,z,2.6,1.6,.5,"#6a4a2a");box(.4,.5,z+.5,2.6,1.6,.25,"#e8e0cf");blob(.9,1.3,z+1,.35,.25,"#f4ead9");box(1.5,.5,z+.75,1.5,1.6,.12,"#8a3f3a");l2(.4,.5,.4,.5,.01);for(const[x,y]of[[.4,.5],[3,.5],[.4,2.1],[3,2.1]])line([x,y,z],[x,y,z+2.1],.09,"#5a3a2a");box(.4,.5,z+1.9,2.6,1.6,.1,"#6a4a2a");
 /* telescope on tripod */
 for(const[x,y]of[[1.2,3.4],[1.9,3.2],[1.7,3.9]])line([1.7,3.5,z+1.7],[x,y,z],.05,"#5a3a2a");line([1.7,3.5,z+1.7],[2.4,2.9,z+2.2],.14,"#c9a65a");blob(2.5,2.85,z+2.25,.12,.12,"#3a3036");
 /* gear drive shaft and weight trunk */
 box(7.7,.15,z,1.2,1.0,3.5,"#5a3a2a");face("back",7.7,1.15,z+3.5,()=>{rr(.1,.2,1,2.9,.04,"#1c1618");rr(.25,.25,.7,2.8,0,"#2a2224",0);l2(.6,.2,.6,.2+(1-wt)*2.1+.2,.03,"#d0d4d8");rr(.3,.4+(1-wt)*2.1,.6,.6,.06,"#8a8f95");rr(.36,.45+(1-wt)*2.1,.48,.1,.02,"#b9c0c6",0);g.fillStyle="#e8e0cf";g.font=".13px Georgia";g.fillText("WEIGHT",.31,.78+(1-wt)*2.1)});
 /* crank wheel at the back wall */
 const cr=now.crank;const cx0=6.2,cz=z+1.65;
 line([cx0,.15,cz],[cx0,.15,cz],.1,"#c9a65a");box(5.9,.12,z,.7,.3,1.3,"#5a3a2a");cyl(cx0,.3,z+1.3,.18,.3,"#c9a65a");
 {const a=cr.a,hx=cx0+cos(a)*.55,hz=cz-sin(a)*.55;line([cx0,.35,cz],[hx,.35,hz],.1,"#c9a65a");line([hx,.35,hz],[hx,.6,hz],.12,"#6a4a2a");blob(cx0,.35,cz,.16,.16,"#c9a65a");now.crankH=[hx,.6,hz]}
 /* chart table, stools */
 box(4.3,2.8,z,.14,.14,1.1,"#5a3a2a");box(6.9,2.8,z,.14,.14,1.1,"#5a3a2a");box(4.3,4.2,z,.14,.14,1.1,"#5a3a2a");box(6.9,4.2,z,.14,.14,1.1,"#5a3a2a");box(4.1,2.6,z+1.1,3.2,1.8,.16,"#c9a066");
 face("floor",4.1,2.6,z+1.27,()=>{g.fillStyle="#e8dcc0";g.fillRect(.2,.2,2.8,1.4);g.strokeStyle="#4f6b7a";g.lineWidth=.025;for(let i=0;i<7;i++){g.beginPath();g.moveTo(.2,.3+i*.2);g.bezierCurveTo(1,.2+i*.2,2,.5+i*.2,3,.3+i*.2);g.stroke()}g.strokeStyle="#a8453a";g.lineWidth=.04;g.beginPath();g.moveTo(.6,1.2);g.lineTo(2.4,.5);g.stroke();l2(1.2,.9,1.6,1.1,.05,"#c9a65a")});
 oval(...[0,0,0,0,"#0000"]);
 /* the assistant: writes the log, or winds the weights */
 const s=now.asst,d=box;
 const wind=s.mode==="wind",pen=reach(s.x,s.y,z,1,1.8+sin(t*3)*.25,4.1+cos(t*2.4)*.12,z+1.18);
 if(wind){const hh=now.crankH;person(s.x,s.y,z,{...pals.asst,...s,lean:.14,crouch:.05,head:-.1,h1:reach(s.x,s.y,z,s.f,hh[0],hh[1],hh[2]),h2:reach(s.x,s.y,z,s.f,hh[0]-.1,hh[1],hh[2]-.15)})}
 else{person(s.x,s.y,z,{...pals.asst,...s,part:"body",lean:.12,head:.15});
  box(.8,3.9,z,2.4,1.2,1.05,"#8a5a3a");box(.7,3.8,z+1.05,2.6,1.4,.12,"#5a3a2a");face("floor",.7,3.8,z+1.17,()=>{g.fillStyle="#e8dcc0";g.fillRect(.9,.3,.9,.8);g.fillStyle="#4f6b7a";g.fillRect(1.9,.3,.5,.8);l2(1.1,.5,1.6,.5,.02,"#3a3036");l2(1.1,.7,1.5,.7,.02,"#3a3036")});cyl(2.9,4.2,z+1.17,.16,.3,"#e8dcc0");glow(2.9,4.2,z+1.6,.9,"255,220,150",.5);
  person(s.x,s.y,z,{...pals.asst,...s,part:"arms",lean:.12,head:.15,h1:s.mode==="write"?pen:[.45,1.05],h2:[.3,1]})}
 /* the log book's weight, the speaking tube, a hanging lamp, rug */
 face("floor",4.5,5,z+.01,()=>{rr(0,0,3.6,1.6,.2,"#4f6b7a");rr(.2,.2,3.2,1.2,.15,"#d9a441");rr(.5,.5,2.6,.6,.1,"#8a3f3a")});
 line([5.6,3.6,z+3.8],[5.6,3.6,z+2.8],.025,"#3a2630");lampH(5.6,3.6,z+2.8,true,.1);
 for(const[x,y]of[[8.2,4.2],[8.3,5.2]]){box(x,y,z,.6,.6,.8,"#6a4a2a");cyl(x+.3,y+.3,z+.8,.2,.35,["#d9a441","#8db8a8"][x>8.25?1:0])}
 blob(5.5,6.3,z+.2,.4,.28,"#d9b43a");blob(6.2,6.4,z+.18,.3,.22,"#d9b43a");
 glow(2.9,4.2,z+1.4,3.4,"255,200,130",.4*now.lit[2]);glow(5.6,3.6,z+2.8,4.4,"255,200,130",.3*now.lit[2]);motes(5.6,3.6,z+2.8,t)}

/* ---------- 3: lantern room ---------- */
function beam(x,y,z,a,k){if(k<.02)return;const d=[cos(a),sin(a)],n=[-d[1],d[0]],L=44,w=7,s=P(x,y,z),e=P(x+d[0]*L,y+d[1]*L,z);const q=g.createLinearGradient(s[0],s[1],e[0],e[1]);q.addColorStop(0,`rgba(255,244,205,${.7*k})`);q.addColorStop(.12,`rgba(255,238,180,${.34*k})`);q.addColorStop(1,"rgba(255,230,160,0)");const o=g.globalCompositeOperation;g.globalCompositeOperation="lighter";g.fillStyle=q;g.beginPath();g.moveTo(...s);g.lineTo(...P(x+d[0]*L+n[0]*w,y+d[1]*L+n[1]*w,z));g.lineTo(...P(x+d[0]*L-n[0]*w,y+d[1]*L-n[1]*w,z));g.fill();g.globalCompositeOperation=o}
function panel(x,y,z,a,k){/* a bull's-eye lens panel on the rotating frame */const cxw=x+cos(a)*.95,cyw=y+sin(a)*.95,[sx,sy]=P(cxw,cyw,z+1.9);const face_=Math.abs(cos(a-Math.PI/4)),r=.5;oval(sx,sy,.12+.26*(1-face_),.82,"#c9a65a");g.save();g.beginPath();g.ellipse(sx,sy,.08+.22*(1-face_),.74,0,0,TAU);g.clip();const q=g.createLinearGradient(sx,sy-.8,sx,sy+.8);q.addColorStop(0,"#bfe6e8");q.addColorStop(1,"#6fa6b0");g.fillStyle=q;g.fillRect(sx-.4,sy-.8,.8,1.6);g.strokeStyle=`rgba(255,255,255,.65)`;g.lineWidth=.025;for(let i=-4;i<=4;i++){g.beginPath();g.moveTo(sx-.4,sy+i*.18);g.lineTo(sx+.4,sy+i*.18);g.stroke()}g.restore();if(k>.02)glow(cxw,cyw,z+1.9,1.5,"255,238,170",.6*k*face_)}
function lantern(z){
 const lx=4.4,ly=3.1,k=now.lamp,ok=now.door;
 box(-.45,-.45,z-.35,W0+.45,D+.45,.35,"#4e4a56");face("floor",0,0,z,()=>{g.fillStyle="#5b4a42";g.fillRect(0,0,W0,D);g.strokeStyle="rgba(0,0,0,.35)";g.lineWidth=.03;for(let i=0;i<W0;i+=.45)l2(i,0,i,D,.03,"rgba(0,0,0,.3)");for(let j=0;j<D;j+=.45)l2(0,j,W0,j,.03,"rgba(0,0,0,.2)")});
 for(const[kind,x,y,len,kk]of[["back",0,0,W0,1],["side",0,D,D,.85]])face(kind,x,y,z+FH-.35,()=>{const h=FH-.35;
  const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,`rgba(${now.dawn>.5?"255,220,190":"30,50,72"},.55)`);q.addColorStop(1,`rgba(${now.dawn>.5?"200,170,170":"60,90,110"},.45)`);g.fillStyle=q;g.fillRect(0,0,len,h);
  g.fillStyle=`rgba(220,238,255,${now.flash*.8})`;g.fillRect(0,0,len,h);
  g.save();g.beginPath();g.rect(0,0,len,h);g.clip();g.strokeStyle=`rgba(205,228,242,${.55*now.storm})`;g.lineWidth=.03;for(let i=0;i<26;i++){const kz=(t*1.9+i*.37)%1,x2=((i*.618)%1)*len,y2=kz*h*1.3-.2;g.beginPath();g.moveTo(x2+.22,y2-.5);g.lineTo(x2,y2);g.stroke()}g.restore();
  g.fillStyle="#7a5a2c";g.fillRect(0,h-1,len,1);g.fillStyle="#9a7a3c";g.fillRect(0,h-1,len,.1);for(let u=0;u<len;u+=.5){g.fillStyle="rgba(0,0,0,.15)";g.fillRect(u,h-.9,.04,.9)}
  g.fillStyle="#b08a3e";for(let u=0;u<=len+.01;u+=len/Math.round(len/1.8))g.fillRect(u-.05,0,.1,h);g.fillRect(0,0,len,.1);g.fillRect(0,h-1.05,len,.08);g.fillRect(0,h/2-.04,len,.06)});
 /* door in the left wall: it is open in the gale */
 face("side",0,D,z+FH-.35,()=>{rr(.9,.55,1.5,2.65,.04,"#2a2326");if(ok>.02){const w=1.5*(1-ok*.7);g.fillStyle=mix("#3a3d52","#8fb0c8",now.dawn);g.fillRect(1,.65,1.3,2.5);g.fillStyle=`rgba(225,238,255,${now.flash*.8})`;g.fillRect(1,.65,1.3,2.5);g.strokeStyle="rgba(205,228,242,.8)";g.lineWidth=.03;for(let i=0;i<18;i++){const kz=(t*2.2+i*.31)%1;g.beginPath();g.moveTo(1+((i*.7)%1)*1.3,.65+kz*2.5);g.lineTo(.6+((i*.7)%1)*1.3,.9+kz*2.5);g.stroke()}g.fillStyle="#6a4a2a";g.beginPath();g.moveTo(.9,.55);g.lineTo(.9+w*.5,.65);g.lineTo(.9+w*.5,3.0);g.lineTo(.9,3.2);g.fill()}else{g.fillStyle="#6a4a2a";g.fillRect(.95,.6,1.4,2.55);for(let i=0;i<4;i++)l2(1.1+i*.33,.7,1.1+i*.33,3.1,.025,"#4a3a2a");oval(2.15,1.95,.07,.07,"#e8d49a")}});
 /* pump and tank, tools, stool, cabinet of mantles */
 cyl(2.6,2.3,z,.32,.8,"#c9a65a");cyl(2.6,2.3,z+.8,.22,.25,"#b08a3e");oval(...[0,0,0,0,"#0000"]);
 box(.8,4.9,z,.9,.7,.65,"#6a4a2a");box(.8,4.9,z+.65,.9,.7,.08,"#8a5a3a");cyl(1.1,5.2,z+.73,.12,.2,"#d8ecea");rr(0,0,0,0,0,"#0000",0);
 box(7.4,.5,z,1.1,.9,.9,"#6a4a2a");box(7.35,.45,z+.9,1.2,1,.1,"#8a5a3a");for(let i=0;i<4;i++)blob(7.65+i*.22,.9,z+1.15,.1,.14,["#f4ead9","#f0e4c0"][i%2]);cyl(8.2,.9,z+1,.12,.2,"#c9a65a");
 box(7.5,4.6,z,.7,.7,.4,"#6a4a2a");cyl(7.9,4.9,z+.4,.14,.5,"#8a8f95");
 for(let i=0;i<3;i++)cyl(8.2,2.2+i*.4,z,.15,.4,["#c9483c","#2f6f8a","#d9a441"][i]);
 /* lens: pedestal, mercury float, rotating frame */
 cyl(lx,ly,z,1.05,.55,"#7a5a2c");cyl(lx,ly,z+.55,.85,.5,"#9a7a3c");
 const sp=.5;for(let i=0;i<2;i++){const a=angle+i*Math.PI;if(sin(a-0)+cos(a)<0)panel(lx,ly,z,a,k)}
 /* the flame: a mantle in a glass chimney */
 const flick=1+sin(t*23)*.06*(1+now.gust*3);cyl(lx,ly,z+1.05,.12,.22,"#8a8f95");blob(lx,ly,z+2.0,.17*Math.min(1,k*2+.0),.3*Math.min(1,k*2),k>.02?"#fff6d0":"#d8d2c0");glow(lx,ly,z+2.0,3.6*Math.min(1,k+.05),"255,236,170",.8*k*flick);
 const ia=now.dawn*0;for(let i=0;i<2;i++){const a=angle+i*Math.PI;if(!(sin(a)+cos(a)<0))panel(lx,ly,z,a,k)}
 for(const a of[angle,angle+Math.PI])beam(lx,ly,z+1.95,a,k);
 line([lx,ly,z+3.05],[lx,ly,z+3.9],.1,"#b08a3e");blob(lx,ly,z+3.95,.45,.2,"#7a5a2c");
 /* curtains drawn round the lens at dawn */
 const cu=now.curtain;if(cu>0){const h=cu*2.6;g.globalAlpha=.94;for(let i=0;i<12;i++){const a=i*TAU/12+.2,xx=lx+cos(a)*1.25,yy=ly+sin(a)*1.25;if(sin(a)+cos(a)<0)continue;poly([[xx-.2,yy-.2*0,z+3.1],[xx+.2,yy,z+3.1],[xx+.2,yy,z+3.1-h],[xx-.2,yy,z+3.1-h]],i%2?"#a8453a":"#b8564a",.02)}g.globalAlpha=1}
 /* the keeper */
 const kp=now.keeper,pl=pals.head;
 if(kp.mode==="pump"){const up=(sin(t*5)+1)/2*.45;const top=1.65+up;line([2.6,2.3,z+.9],[2.6,2.3,z+top],.07,"#d0d4d8");blob(2.6,2.3,z+top,.2,.1,"#6a4a2a");
  person(kp.x,kp.y,z,{...pl,...kp,lean:.1+up*.2,crouch:up*.2,h1:reach(kp.x,kp.y,z,kp.f,2.6,2.3,z+top),h2:reach(kp.x,kp.y,z,kp.f,2.6,2.3,z+top-.05)})}
 else if(kp.mode==="torch"){person(kp.x,kp.y,z,{...pl,...kp,crouch:.6,lean:.2,h1:reach(kp.x,kp.y,z,kp.f,lx-.3,ly+.2,z+1.1),hold:(gg,x,y)=>{l2(x,y,x+.3,y-.1,.05,"#8a8f95");oval(x+.35,y-.12,.1,.14+sin(t*20)*.03,"#9ad0ff")}})}
 else if(kp.mode==="light"){person(kp.x,kp.y,z,{...pl,...kp,lean:.18,head:-.25,h1:reach(kp.x,kp.y,z,kp.f,lx-.4,ly+.4,z+2.0),h2:[.3,1.0],hold:(gg,x,y)=>{l2(x,y,x+.25,y-.3,.04,"#e8dcc0");oval(x+.27,y-.34,.07,.1+sin(t*18)*.02,"#ffb84a")}})}
 else if(kp.mode==="shut"){person(kp.x,kp.y,z,{...pl,...kp,lean:-.22,head:-.4,h1:reach(kp.x,kp.y,z,kp.f,0,4.6,z+1.9),h2:reach(kp.x,kp.y,z,kp.f,0,4.9,z+1.7)})}
 else if(kp.mode==="curtain"){person(kp.x,kp.y,z,{...pl,...kp,lean:-.05,head:-.3,h1:reach(kp.x,kp.y,z,kp.f,lx-.5,ly+.9,z+3.1-now.curtain*2.4),h2:reach(kp.x,kp.y,z,kp.f,lx-.9,ly+.5,z+3.1-now.curtain*2.4)})}
 else if(kp.mode==="shield"){person(kp.x,kp.y,z,{...pl,...kp,lean:-.1,head:.2,h1:[.4,1.9],h2:[.3,1.8]})}
 else{const c=sin(t*3.2),tgt=[lx-.7+c*.25,ly+.8,z+1.7+sin(t*2.1)*.15];person(kp.x,kp.y,z,{...pl,...kp,lean:.12,head:-.1,h1:reach(kp.x,kp.y,z,kp.f,...tgt),h2:[.3,1.0],hold:(gg,x,y)=>{oval(x,y,.12,.09,"#f4ead9")}})}
 /* gust: paper, rain blowing in, curtains */
 if(ok>.05&&!still){for(let i=0;i<5;i++){const u=(t*(.8+i*.1)+i*.3)%1,xx=.5+u*5,yy=4.9-u*1.5+sin(u*14+i)*.5,zz=z+1.2+sin(u*9+i)*.6+u*.8,[cx,cy]=P(xx,yy,zz);g.save();g.translate(cx,cy);g.rotate(t*4+i);g.fillStyle=`rgba(244,236,216,${.9*ok})`;g.fillRect(-.12,-.09,.24,.18);g.restore()}
  g.strokeStyle=`rgba(205,228,242,${.7*ok})`;g.lineWidth=.03;for(let i=0;i<22;i++){const u=(t*3+i*.13)%1,[cx,cy]=P(.3+u*3,4.6+(i%4)*.5,z+2.4-u*2+(i%3)*.4);g.beginPath();g.moveTo(cx,cy);g.lineTo(cx-.4,cy-.05);g.stroke()}}
 /* gallery rail */
 for(const[a,b]of[[[W0,0],[W0,D]],[[0,D],[W0,D]]]){line([...a,z+1.1],[...b,z+1.1],.08,"#6a5a4a");const n=7;for(let i=0;i<=n;i++)line([a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n,z],[a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n,z+1.1],.06,"#6a5a4a")}
 /* mast, flag, lightning rod at the back corner */
 line([8.7,.3,z],[8.7,.3,z+5.4],.1,"#6a5a4a");{const f=sin(t*7)*.25*(.5+now.storm);poly([[8.7,.3,z+5.3],[10.5+f,.3-f,z+5.0],[10.5+f*1.4,.3-f*1.4,z+4.4],[8.7,.3,z+4.5]],"#c9483c",.02)}
 glow(lx,ly,z+2,5,"255,210,140",.35*k)}

/* ---------- ground: rock, sea, jetty, ship ---------- */
function ship(x,y,z,tilt){const b=sin(t*1.2)*.12;z+=b;
 box(x,y,z,1.5,6.5,1.1,"#2a3140");poly([[x,y+6.5,z+1.1],[x+1.5,y+6.5,z+1.1],[x+.75,y+7.7,z+1.1]],"#2a3140");poly([[x,y+6.5,z],[x,y+6.5,z+1.1],[x+.75,y+7.7,z+1.1],[x+.75,y+7.7,z]],"#3a4256");
 box(x,y,z+1.1,1.5,6.5,.12,"#c9483c");box(x+.2,y+2.6,z+1.22,1.1,2.1,.9,"#e8e0cf");box(x+.3,y+3.2,z+2.1,.9,1,.5,"#e8e0cf");
 for(let i=0;i<5;i++)blob(x+1.5,y+2.8+i*.4,z+1.7,.07,.07,`rgba(255,225,140,${.7+.3*sin(t*3+i)})`);blob(x+1.5,y+3.5,z+2.4,.1,.1,"#ffe08a");cyl(x+.75,y+1.9,z+1.22,.26,1.2,"#a8453a");cyl(x+.75,y+1.9,z+2.4,.28,.15,"#1d1b1f");puffs(x+.75,y+1.9,z+2.8,t,{rise:1.6,rgb:"60,60,70",a:.5,size:.2});
 line([x+.75,y+5.1,z+1.2],[x+.75,y+5.1,z+4.2],.08,"#6a5a4a");blob(x+.75,y+5.1,z+4.3,.12,.12,"#fff0b0");glow(x+.75,y+5.1,z+4.3,1.2,"255,240,170",.7);blob(x+1.5,y+3.6,z+2.9,.1,.1,"#4aff6a");
 const s=person(x+1.25,y+3.4,z+1.2,{k:.6,f:1,shirt:"#2a3a5a",apron:"#e8e0cf",cap:"#1d2634",h1:reach(x+1.25,y+3.4,z+1.2,1,x+1.6,y+3.4,z+2.6+sin(t*3)*.0,.6),h2:null})}
function ground(z){const dn=now.dawn,sea=mix("#102a3e","#4f8aa0",dn);
 face("floor",-34,-34,z-3.4,()=>{g.fillStyle=sea;g.fillRect(0,0,80,80)});
 const r=rng(11),stm=.35+now.storm*.65;g.lineCap="round";
 for(let i=0;i<150;i++){const bx=-20+r()*50,by=-20+r()*50,sp=.6+r()*.8,x=((bx+t*sp*2+i*.3)%50)-20,len=.6+r()*1.6,a=(.1+r()*.3)*stm;line([x,by,z-3.35],[x+len,by,z-3.35],.05+r()*.05,`rgba(220,240,250,${a})`)}
 /* rock island under the tower */
 box(-2.8,-2.8,z-3.4,W0+5.6,D+5.6,.8,"#3c3a44",{top:.9});box(-2.2,-2.2,z-2.6,W0+4.4,D+4.4,1.2,"#4b4852",{top:.95});box(-1.2,-1.2,z-1.4,W0+2.4,D+2.4,1.05,"#5a5660");
 const r2=rng(5);for(let i=0;i<46;i++){const a=r2()*TAU,d=r2();blob(W0/2+cos(a)*(W0/2+1.8+d*1.8),D/2+sin(a)*(D/2+1.8+d*1.8),z-2.8+r2()*1.2,.3+r2()*.6,.2+r2()*.3,r2()<.5?"#5a5660":"#3c3a44",r2()*3,.015)}
 for(let i=0;i<5;i++){const k=(t*.45+i/5)%1;puffs(-3+i*3.5,D+3.6,z-2.8,t+i*.37,{rise:1.2+now.storm,rgb:"235,245,252",a:.7*stm,size:.28,n:6,speed:.6})}
 /* jetty and landing steps */
 box(W0+1.2,2.4,z-1.0,6.5,1.5,.2,"#5a4030");for(let i=0;i<10;i++)box(W0+1.3+i*.62,2.4,z-.8,.5,1.5,.04,"#7a5a3a");for(let i=0;i<5;i++)line([W0+1.5+i*1.5,3.9,z-3.4],[W0+1.5+i*1.5,3.9,z-.9],.12,"#3a2a22");
 cyl(W0+3,3.2,z-.8,.18,.35,"#2a2a30");cyl(W0+6,3.2,z-.8,.18,.35,"#2a2a30");
 /* a boat at the jetty, and a bobbing buoy with its own light */
 {const bb=sin(t*1.5)*.08;box(W0+3.5,4.4,z-1.4+bb,3,1.2,.5,"#c9483c");blob(W0+6.5,5,z-1+bb,.45,.55,"#c9483c");blob(W0+3.4,5,z-1+bb,.4,.5,"#c9483c")}
 {const bb=sin(t*1.7+1)*.15;cyl(18,-6,z-3.3+bb,.5,.8,"#c9483c");line([18,-6,z-2.5+bb],[18,-6,z-1.4+bb],.08,"#6a5a4a");blob(18,-6,z-1.3+bb,.2,.2,"#ffe08a");glow(18,-6,z-1.3+bb,1.4,"255,220,140",.4+.4*(sin(t*2.2)>0?1:0))}
 const su=now.shipU;if(su>0&&su<1)ship(15,lerp(-17,6,su),z-3.5);
 /* the tower base: stone wall below the first floor */
 box(-.45,-.45,z-1.4,W0+.45,.45,1.05,"#e8e0cf");box(-.45,0,z-1.4,.45,D,1.05,"#d5ccb9")}

/* ---------- sky ---------- */
function sky(){const dn=now.dawn,f=now.flash;const q=G.createLinearGradient(0,0,0,H);q.addColorStop(0,mix(mix("#05080f","#14202e",now.storm*.5),"#4f6f94",dn));q.addColorStop(.55,mix(mix("#10202e","#233a4a",now.storm*.6),"#c98a8a",dn));q.addColorStop(1,mix("#1b3446","#ffcf9a",dn));G.fillStyle=q;G.fillRect(0,0,W,H);
 const r=rng(3);for(let i=0;i<14;i++){const x=((r()*W*1.6+t*(8+i*2.2)+i*90)%(W*1.6))-W*.3,y=r()*H*.5,w=W*(.22+r()*.3),a=(.35+now.storm*.5)*(1-dn*.5);G.fillStyle=`rgba(${mix("#0b121c","#8a7a8a",dn).slice(1).match(/../g).map(h=>parseInt(h,16)).join(",")},${a*.5})`;G.beginPath();G.ellipse(x,y,w,H*.05,0,0,TAU);G.fill()}
 if(dn>0){const s=G.createRadialGradient(W*.84,H*(.9-dn*.25),0,W*.84,H*(.9-dn*.25),H*.5);s.addColorStop(0,`rgba(255,235,180,${dn})`);s.addColorStop(.2,`rgba(255,190,120,${.7*dn})`);s.addColorStop(1,"rgba(255,150,100,0)");G.fillStyle=s;G.fillRect(0,0,W,H)}}
const FLOORS=[store,kitchen,watch,lantern];

/* ---------- story ---------- */
const scroll=Kit.scroller(still?60:2.8),sound=Kit.audio(),sections=[...document.querySelectorAll("section")];
const keys=Kit.track([
 [0,{f:1.5,z:.62,gap:0,dx:.9}],[.085,{f:1.6,z:.66,gap:0,dx:.9}],[.13,{f:3,z:1.5,gap:1.4,dx:0}],[.215,{f:3,z:1.6,gap:1.4,dx:0}],
 [.255,{f:2,z:1.5,gap:1.4,dx:.3}],[.35,{f:2,z:1.55,gap:1.4,dx:.3}],[.4,{f:1,z:1.5,gap:1.4,dx:0}],[.48,{f:1,z:1.55,gap:1.4,dx:0}],
 [.52,{f:3,z:1.65,gap:1.4,dx:0}],[.64,{f:3,z:1.7,gap:1.4,dx:0}],[.7,{f:.5,z:.95,gap:1.2,dx:2.4}],[.83,{f:.5,z:.95,gap:1.2,dx:2.4}],[.865,{f:3,z:1.5,gap:1.4,dx:0}],[.93,{f:3,z:1.5,gap:1.4,dx:0}],[.975,{f:1.5,z:.6,gap:0,dx:.9}],[1,{f:1.5,z:.58,gap:0,dx:.9}]]);
const TIMES=Kit.track([[0,{m:980}],[.12,{m:1000}],[.2,{m:1005}],[.24,{m:1140}],[.34,{m:1160}],[.38,{m:1290}],[.5,{m:1330}],[.55,{m:1445}],[.64,{m:1500}],[.7,{m:1630}],[.8,{m:1670}],[.86,{m:1760}],[.935,{m:1850}],[1,{m:1880}]]);
const pump=Kit.track([[0,{x:3.4,y:4.3}],[.12,{x:3.4,y:4.3}],[.135,{x:3.4,y:3.7}],[.15,{x:3.0,y:3.9}],[.16,{x:1.8,y:3.1}],[.195,{x:1.8,y:3.1}],[.205,{x:3.3,y:3.9}],[.215,{x:3.3,y:3.9}],[1,{x:3.3,y:3.9}]]);
const cookStops=[[1.45,2.0,4,"stir"],[2.7,2.9,.01,"pass"],[3.5,2.5,2.6,"pour"],[2.7,2.9,.01,"pass2"],[1.45,2.0,1,"stir2"]];
const oilWork=[[4.6,3.5,5,"saw"],[3.6,3.0,.01,"pass"],[2.2,3.2,3,"coil"],[3.6,3.0,.01,"pass2"]];
const sayStatus=s=>{if($("#status").textContent!==s)$("#status").textContent=s};
$("#brk").onclick=()=>{if(bt!=null)return;bt=0;opened++;sound.tick(300);$("#opened").textContent=opened+(opened===1?" time":" times")};
$("#sign").onclick=e=>{e.target.textContent="Signed. Relief boat at nine.";sound.ding(660)};
let lastDt=.016;
function frame(ms){const dt=Math.min(.05,(ms-(frame.l||ms))/1000);frame.l=ms;lastDt=dt;t+=still?0:dt;p=scroll.step(dt);
 if(bt!=null){bt+=dt;if(bt>6){bt=null;sound.ding(880)}}
 const clock=TIMES(p).m,dawn=ease(seg(clock,1790,1875)),night=1-dawn;
 const storm=ease(seg(p,.04,.3))*(1-ease(seg(p,.9,.99))*.9),tt=(t%11),fl=still?0:storm*((tt<.1?1:0)+(tt>.28&&tt<.36?.6:0)+(((t+6)%17)<.1?.8:0));
 let lamp=ease(seg(p,.2,.215))*(1-ease(seg(p,.9,.925)));
 let door=0,gust=0;
 if(bt!=null){door=bt<.5?ease(bt/.5):bt<3.2?1:1-ease(seg(bt,3.2,3.7));gust=door;lamp*=bt<1.3?1-seg(bt,0,1.3)*.97:bt<4.3?.03:lerp(.03,1,ease(seg(bt,4.3,5.7)))}
 const spin=still?0:ease(seg(p,.205,.26))*(1-ease(seg(p,.9,.925)));angle+=dt*.63*spin;gearA+=dt*.5*spin;
 const wp=p<.235?.3:p<.335?lerp(.3,1,ease(seg(p,.235,.335))):lerp(1,.45,seg(p,.335,.82));
 const crankA=still?0:(p>.235&&p<.335?(p*420+t*2):0);
 /* actors */
 const cr=Iso.route(cookStops,1.3,t),oi=p<.62?Iso.route(oilWork,1.2,t):{x:6.0,y:3.9,f:1,walk:0,amt:0,at:null};
 const cookArm=(()=>{const z=0;return{}})();
 let kx,ky,kmode="idle";{const base=pump(p);kx=base.x;ky=base.y;if(p>.135&&p<.15)kmode="torch";else if(p>=.15&&p<.2)kmode="pump";else if(p>=.2&&p<.215)kmode="light";
  if(p>.9&&p<.945){const u=seg(p,.9,.945);kx=lerp(3.3,3.0,u);ky=lerp(3.9,4.35,u);kmode=u>.25?"curtain":"idle"}
  if(bt!=null){if(bt<1.2){kmode="shield"}else if(bt<3.2){const u=ease(seg(bt,1.2,2.4));kx=lerp(3.3,1.3,u);ky=lerp(3.9,5.0,u);kmode="run"}else if(bt<3.9){kx=1.3;ky=5.0;kmode="shut"}else if(bt<4.6){const u=ease(seg(bt,3.9,4.6));kx=lerp(1.3,3.2,u);ky=lerp(5,3.9,u);kmode="run"}else{kx=3.2;ky=3.9;kmode="light"}}}
 const kw=walker(A1,kx,ky,dt);if(kmode==="pump"||kmode==="light"||kmode==="torch"||kmode==="shut"||kmode==="curtain")kw.f=kmode==="shut"?-1:1,A1.f=kw.f;
 const winding=p>.225&&p<.345;let ax=2.0,ay=3.15;if(winding){const u=Math.min(seg(p,.225,.24),1-seg(p,.335,.345));ax=lerp(2.0,6.15,u);ay=lerp(3.15,.9,u)}
 const aw=walker(A2,ax,ay,dt);const amode=winding&&seg(p,.24,.335)>0&&seg(p,.24,.335)<1?"wind":"write";
 const cookMode=cr.at;
 now={clock,dawn,night,storm,flash:fl,lamp,door,gust,baro:ease(seg(p,.05,.75))*(1-ease(seg(p,.85,1))*.9),weight:wp,crank:{a:crankA},hoist:seg(p,.665,.8),haulC:t*5+p*80,shipU:seg(p,.66,.87),curtain:ease(seg(p,.91,.94)),
  sky:[mix("#0c1420","#7fa6cc",dawn),mix("#26394c","#ffd0a8",dawn)],lit:[ease(seg(p,.0,.06)),ease(seg(p,.0,.05)),ease(seg(p,.0,.05)),1],
  oiler:p<.62?{...oi,mode:oi.at==="saw"?"saw":"free"}:{...oi,mode:"haul"},
  asst:{...aw,mode:amode==="wind"?"wind":"write"},keeper:{...kw,mode:kmode,run:kmode==="run"},
  cook:{...cr,hand:{}}};
 /* cook gestures, built after floor 1 exists so reach is available */
 {const c=now.cook,z=0,pl=c;let h1=null,h2=null,hold=null;if(c.at==="stir"||c.at==="stir2"){const a=t*5;h1=reach(c.x,c.y,z,c.f,2.1+cos(a)*.25,.95+sin(a)*.2,z+1.7);h2=[.3,.9]}else if(c.at==="pour"){const tip=sin(c.u*Math.PI);h1=[.55,1.15+tip*.1];h2=[.35,.95];hold=(gg,x,y)=>{g.save();g.translate(x,y);g.rotate(-.5*tip);rr(-.12,-.3,.3,.32,.05,"#b9b3bd");l2(.18,-.2,.38,-.3,.05,"#b9b3bd");g.restore()}}
  else if(c.at==="pass"||c.at==="pass2")hold=null;now.cook.hand={h1,h2,hold,crouch:0}}
 const k=keys(p),unit=(wide?Math.min(W*.6/21,H/21):Math.min(W/19,H*.5/15))*k.z*(wide?1:lerp(1,.84,seg(k.z,.9,1.4)));
 const gap=k.gap,fz=i=>i*(FH+gap),mid=fz(k.f)+1.9,[fx,fy]=[(W0/2+k.dx-D/2)*Iso.C,(W0/2+k.dx+D/2)*Iso.S-mid];
 const cx=wide?W*.64:W*.5,cy=wide?H*.52:H*.33;const view={u:unit,ox:cx-fx*unit,oy:cy-fy*unit};
 G.setTransform(dpr,0,0,dpr,0,0);sky();
 const paint=(fn,z,dim,tint,alpha=1)=>{if(alpha<.01)return;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,layer.width,layer.height);g.setTransform(dpr*unit,0,0,dpr*unit,dpr*view.ox,dpr*view.oy);fn(z);
  g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation="source-atop";if(tint>0){g.fillStyle=`rgba(14,20,50,${tint})`;g.fillRect(0,0,layer.width,layer.height)}if(dim>0){g.fillStyle=`rgba(8,12,30,${dim})`;g.fillRect(0,0,layer.width,layer.height)}g.globalCompositeOperation="source-over";
  G.setTransform(1,0,0,1,0,0);G.globalAlpha=alpha;G.drawImage(layer,0,0);G.globalAlpha=1};
 const focus=seg(k.z,.75,1.3);
 paint(ground,fz(0),focus*.5,night*.35+storm*.12);
 FLOORS.forEach((f,i)=>{const z=fz(i),away=clamp((i-k.f-.15)*1.5)*focus;const lit=i<3?now.lit[i]:1;
  paint(f,z+away*3.5,focus*clamp((k.f-i)*1.4)*.55,(1-lit)*.3+night*.12+storm*.08,1-away)});
 G.setTransform(dpr,0,0,dpr,0,0);
 const toScreen=(x,y,z)=>[view.ox+(x-y)*Iso.C*unit,view.oy+((x+y)*Iso.S-z)*unit];
 /* the drum riding the hoist */
 const hz=now.hoist;if(hz>0&&hz<1){const z=lerp(fz(0)+.6,fz(1)+1.6,smoother(hz)),[ax_,ay_]=toScreen(6.6,3.4,fz(1)+3.8),[bx,by]=toScreen(6.6,3.4,z);G.strokeStyle="#d0d4d8";G.lineWidth=2;G.beginPath();G.moveTo(ax_,ay_);G.lineTo(bx,by-unit*1.1);G.stroke();
  G.fillStyle="#8a4a3a";G.strokeStyle="#2a1a1a";G.lineWidth=1.5;G.beginPath();G.roundRect(bx-unit*.46,by-unit*1.1,unit*.92,unit*1.1,unit*.1);G.fill();G.stroke();G.fillStyle="#f4ead9";G.font=`600 ${unit*.2}px Georgia`;G.textAlign="center";G.fillText("PARAFFIN",bx,by-unit*.45);G.textAlign="start"}
 /* gulls blown across the storm, then wheeling at dawn */
 if(!still){const gl=Math.max(.35*storm,dawn);for(let i=0;i<7;i++){const u=(t*(.05+i*.008)+i*.31)%1,x=u*(W+200)-100,y=H*(.12+(i%4)*.07)+sin(t*1.3+i*2)*H*.03,fl_=sin(t*(5+i)+i)*6*(1-.4*storm);if(i>3&&dawn<.5)continue;G.strokeStyle=`rgba(${dawn>.5?"250,245,235":"200,210,225"},${gl})`;G.lineWidth=2;G.beginPath();G.moveTo(x-14,y-fl_);G.quadraticCurveTo(x-6,y-fl_*1.4-3,x,y);G.quadraticCurveTo(x+6,y-fl_*1.4-3,x+14,y-fl_);G.stroke()}}
 /* rain over everything */
 if(storm>.05&&!still){G.strokeStyle=`rgba(190,215,235,${.34*storm})`;G.lineWidth=1;G.beginPath();for(let i=0;i<150;i++){const x=((i*97.3+t*160)%(W+140))-60,y=((i*61.7+t*900)%(H+80))-40;G.moveTo(x,y);G.lineTo(x-14,y+30)}G.stroke()}
 if(fl>0){G.fillStyle=`rgba(215,230,255,${fl*.2})`;G.fillRect(0,0,W,H)}
 for(const s of sections){const a=+s.dataset.a,b=+s.dataset.b,o=Math.min(seg(p,a-.002,a+.012),1-seg(p,b-.012,b+.002));s.style.opacity=o;s.style.visibility=o>0?"visible":"hidden"}
 sayStatus(bt==null?(opened?"Door shut and the beam is back. The keeper gave you a look.":"Tap the button. See what a gale does to a flame."):bt<3.2?"Gale in the lantern. The flame is out and the beam is dark. Somewhere out there a ship is counting seconds.":"Door shut. Relighting the mantle.");
 requestAnimationFrame(frame)}
requestAnimationFrame(frame);
$("#snd").onclick=e=>{const on=sound.toggle();e.target.textContent=on?"Sound on":"Sound off";e.target.setAttribute("aria-pressed",on)};
})();
