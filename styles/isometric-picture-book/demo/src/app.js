(()=>{
const{clamp,lerp,ease,smoother,back,seg,rng}=Kit,$=s=>document.querySelector(s),cv=$("#c"),G=cv.getContext("2d"),TAU=Math.PI*2;
const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
const W0=11,D=8,FH=4.3; /* building width, depth, floor height */
const layer=document.createElement("canvas"),lg=layer.getContext("2d"),A=Iso.pen(lg),{P,poly,box,face,cyl,blob,line,glow,person,shade}=A,g=lg;
let W,H,dpr,wide,t=0,p=0,now={};
function size(){W=innerWidth;H=innerHeight;dpr=Math.min(1.75,devicePixelRatio||1);for(const c of[cv,layer]){c.width=W*dpr;c.height=H*dpr}wide=W>860}addEventListener("resize",size);size();
const rr=(x,y,w,h,r,fill,ln=.025)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=fill;g.fill();if(ln){g.lineWidth=ln;g.strokeStyle="rgba(52,32,38,.55)";g.stroke()}};
const oval=(x,y,a,b,fill,rot=0)=>{g.fillStyle=fill;g.beginPath();g.ellipse(x,y,a,b,rot,0,TAU);g.fill()};
/* a loaf: rise 0..1, bake 0..1, scored on top */
function loaf(x,y,z,s,rise,bake){const c=["#efd9b4","#e3b069","#c27c36","#9c5a24"][Math.min(3,Math.floor(bake*3.99))];blob(x,y,z+s*.22*(.5+rise),s*(.7+rise*.12),s*(.22+rise*.2),c);
 const[cx,cy]=P(x,y,z+s*.22*(.5+rise));g.strokeStyle=bake>.5?"#f2cf8e":"#c99f6c";g.lineWidth=s*.07;for(const d of[-.25,.1,.45]){g.beginPath();g.moveTo(cx+d*s-s*.14,cy-s*.05);g.quadraticCurveTo(cx+d*s,cy-s*(.2+rise*.1),cx+d*s+s*.04,cy-s*(.24+rise*.12));g.stroke()}}

/* ---------- motion helpers ---------- */
const sin=Math.sin,cos=Math.cos;
/* walk a looping route. stops: [x,y,pauseSeconds,tag]. returns position, facing, gait, and what is being done at a stop */
function route(stops,speed,time){const legs=stops.map((a,i)=>{const b=stops[(i+1)%stops.length],d=Math.hypot(b[0]-a[0],b[1]-a[1]);return{a,b,d,walk:d/speed}});
 let u=time%legs.reduce((n,l)=>n+l.a[2]+l.walk,0),i=0,gone=0;for(const l of legs){const[x,y,wait,tag]=l.a;if(u<wait)return{x,y,at:tag,u:u/wait,i,walk:0,amt:0,f:l.f||(((l.b[0]-x)-(l.b[1]-y))>=0?1:-1),carry:tag};u-=wait;
  if(u<l.walk){const k=u/l.walk;return{x:lerp(x,l.b[0],k),y:lerp(y,l.b[1],k),at:null,u:k,i,walk:(gone+k*l.d)*5.2,amt:clamp(Math.min(k,1-k)*l.d*4),f:((l.b[0]-x)-(l.b[1]-y))>=0?1:-1,carry:tag}}u-=l.walk;gone+=l.d;i++}return{x:stops[0][0],y:stops[0][1],u:0,i:0,walk:0,amt:0,f:1}}
/* rising puffs: flour, steam, smoke */
function puffs(x,y,z,n,rgb,{rise=1,spread=.3,size=.12,speed=.5,a=.45}={}){for(let i=0;i<n;i++){const u=(t*speed+i/n)%1,[cx,cy]=P(x,y,z);oval(cx+sin(i*7.3+u*4)*spread*(.3+u),cy-u*rise,size*(.4+u),size*(.4+u)*.8,`rgba(${rgb},${a*(1-u)*clamp(u*6)})`)}}
function sparks(x,y,z,n,heat){if(still)return;const o=g.globalCompositeOperation;g.globalCompositeOperation="lighter";for(let i=0;i<n;i++){const u=(t*(.7+(i%5)*.13)+i*.37)%1,[cx,cy]=P(x,y,z);oval(cx+sin(i*9+u*7)*.5*u-u*.5,cy-u*1.5+u*u*.5,.028,.028,`rgba(255,${150+i*7%90},70,${(1-u)*heat})`)}g.globalCompositeOperation=o}
/* dust turning in a lamp cone */
function motes(x,y,z,on){if(!on)return;const[cx,cy]=P(x,y,z);const q=g.createLinearGradient(0,cy,0,cy+2.8);q.addColorStop(0,"rgba(255,226,160,.16)");q.addColorStop(1,"rgba(255,226,160,0)");const o=g.globalCompositeOperation;g.globalCompositeOperation="lighter";g.fillStyle=q;g.beginPath();g.moveTo(cx-.2,cy);g.lineTo(cx+.2,cy);g.lineTo(cx+1.5,cy+2.8);g.lineTo(cx-1.5,cy+2.8);g.fill();
 const r=rng(x*91+y|0);for(let i=0;i<26;i++){const u=(r()+t*.025*(1+r()))%1,w=(r()-.5)*(.4+u*2.4);oval(cx+w+sin(t*.7+i)*.08,cy+u*2.6,.018,.018,`rgba(255,240,200,${.55*sin(u*Math.PI)})`)}g.globalCompositeOperation=o}
const held=kind=>(gg,x,y)=>{if(kind==="loaf"){oval(x+.06,y-.07,.2,.13,"#b4712f");g.strokeStyle="#f0cd92";g.lineWidth=.03;g.beginPath();g.moveTo(x,y-.06);g.lineTo(x+.1,y-.16);g.stroke()}
 else if(kind==="log"){rr(x-.28,y-.14,.62,.2,.09,"#8a5539");oval(x+.33,y-.04,.07,.1,"#e3b877")}else if(kind==="dough"){oval(x+.05,y-.05,.19,.14,"#f1ddb6")}else if(kind==="jar"){rr(x-.1,y-.3,.24,.34,.06,"#d8ecea");rr(x-.08,y-.17,.2,.19,.03,"#e8d49a",0)}};

/* ---------- walls ---------- */
function room(zf,{wall,floor,paper,boards=true}){
 /* slab */
 box(-.45,-.45,zf-.35,W0+.45,D+.45,.35,"#8a5a4a");
 face("floor",0,0,zf,()=>{g.fillStyle=floor;g.fillRect(0,0,W0,D);const r=rng(7+zf|0);
  if(boards)for(let j=0;j<16;j++){g.fillStyle=`rgba(40,15,10,${.05+r()*.12})`;g.fillRect(0,j*.5,W0,.46);let x=r()*3;while(x<W0){g.fillStyle="rgba(40,15,10,.35)";g.fillRect(x,j*.5,.03,.5);x+=1.5+r()*2.5}}
  else for(let i=0;i<W0;i++)for(let j=0;j<D;j++){g.fillStyle=(i+j)%2?"rgba(255,245,225,.28)":"rgba(60,30,40,.14)";g.fillRect(i+.03,j+.03,.94,.94)}
  g.fillStyle="rgba(30,10,25,.22)";g.fillRect(0,0,W0,.35);g.fillRect(0,0,.35,D)});
 for(const[kind,x,y,len,k]of[["back",0,0,W0,1],["side",0,D,D,.82]])face(kind,x,y,zf+FH-.35,()=>{const h=FH-.35;g.fillStyle=shade(wall,k);g.fillRect(0,0,len,h);paper&&paper(g,len,h,kind);
  const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,"rgba(30,10,30,.38)");q.addColorStop(.3,"rgba(30,10,30,0)");q.addColorStop(1,"rgba(255,220,180,.06)");g.fillStyle=q;g.fillRect(0,0,len,h);g.fillStyle="#5d3a35";g.fillRect(0,h-.14,len,.14);g.fillRect(0,0,len,.1);g.strokeStyle="rgba(52,32,38,.6)";g.lineWidth=.03;g.strokeRect(0,0,len,h)});
 box(-.45,-.45,zf,.45,D+.45,FH-.35,"#b4604a");box(0,-.45,zf,W0,.45,FH-.35,"#c46d53");
 /* cut brick ends */
 for(let z=.1;z<FH-.5;z+=.36){line([-.45,D,zf+z],[0,D,zf+z],.03,"rgba(80,30,20,.6)");line([W0,-.45,zf+z],[W0,0,zf+z],.03,"rgba(80,30,20,.6)")}}
function windowAt(u,v,w,h,sky){rr(u-.12,v-.12,w+.24,h+.24,.06,"#6f4438");const q=g.createLinearGradient(0,v,0,v+h);q.addColorStop(0,sky[0]);q.addColorStop(1,sky[1]);rr(u,v,w,h,.02,q);
 const r=rng(u*97|0);if(now.night>.3)for(let i=0;i<8;i++){g.fillStyle="rgba(255,246,220,.8)";g.fillRect(u+r()*w,v+r()*h*.6,.035,.035)}g.fillStyle="#8a5a48";g.fillRect(u+w/2-.04,v,.08,h);g.fillRect(u,v+h/2-.04,w,.08);rr(u-.2,v+h+.1,w+.4,.14,.03,"#a9735a")}
function shelf(u,v,len,items,seed){const r=rng(seed);rr(u,v,len,.09,.02,"#8a5539");for(let x=u+.12;x<u+len-.3;){const k=items[Math.floor(r()*items.length)];
  if(k==="jar"){const h=.34+r()*.22;rr(x,v-h,.3,h,.08,["#d9a441","#8db8a8","#c9605a","#e8dcc0"][r()*4|0]);rr(x+.04,v-h-.07,.22,.08,.02,"#7a4a3a");rr(x+.06,v-h*.6,.18,.16,.02,"#fbf1dd",0);x+=.38}
  else if(k==="book"){for(let i=0;i<4+r()*4;i++){const h=.38+r()*.22;rr(x,v-h,.1,h,.01,["#c9605a","#4f7d8c","#d9a441","#6b5a8e","#5d8a5a"][r()*5|0]);x+=.11}x+=.12}
  else if(k==="bread"){const c=["#c98a45","#d9a05a","#b4712f"][r()*3|0];oval(x+.24,v-.17,.25,.17,c);g.strokeStyle="#f0cd92";g.lineWidth=.03;for(const d of[-.08,.06]){g.beginPath();g.moveTo(x+.2+d,v-.14);g.lineTo(x+.3+d,v-.28);g.stroke()}x+=.56}
  else if(k==="ring"){g.strokeStyle="#c98a45";g.lineWidth=.11;g.beginPath();g.arc(x+.2,v-.22,.15,0,TAU);g.stroke();x+=.48}
  else{rr(x+.05,v-.22,.26,.22,.03,"#b5623f");for(let i=0;i<7;i++)oval(x+.18+(r()-.5)*.36,v-.32-r()*.28,.11,.07,["#4f8a58","#67a266","#3f7049"][r()*3|0],r()*3);x+=.55}}}
function lamp(x,y,z,on,len=1){line([x,y,z+len],[x,y,z+.15],.025,"#3a2630");const[cx,cy]=P(x,y,z);g.fillStyle="#2f5a62";g.beginPath();g.moveTo(cx-.32,cy);g.quadraticCurveTo(cx,cy-.55,cx+.32,cy);g.closePath();g.fill();oval(cx,cy+.02,.12,.09,on?"#fff3c4":"#8b8390")}

/* ---------- floors ---------- */
/* 0: cellar */
function cellar(z){room(z,{wall:"#6d5560",floor:"#8f7a72",boards:false,paper:(g,len,h)=>{const r=rng(len*31|0);for(let v=0,row=0;v<h;v+=.5,row++)for(let u=-(row%2)*.5;u<len;u+=1.05){g.fillStyle=`rgba(${r()<.5?"255,235,215":"20,5,20"},${.04+r()*.14})`;g.beginPath();g.roundRect(u+.04,v+.04,.96,.42,.12);g.fill()}}});
 face("back",0,0,z+3.95,()=>{shelf(.5,1.3,3.6,["jar"],3);shelf(.5,2.35,3.6,["jar"],9);shelf(7.4,1.5,3,["jar","jar","bread"],5)});
 face("side",0,D,z+3.95,()=>{shelf(.6,1.4,2.6,["jar","pot"],11);for(let i=0;i<5;i++){line2(3.9+i*.55,.2,3.9+i*.55,.55);for(let k=0;k<5;k++)oval(3.9+i*.55+(k%2-.5)*.16,.62+k*.15,.09,.11,i%2?"#d9d0b4":"#c9605a")}});
 /* barrels, crates, sacks, millstone */
 for(const[x,y]of[[1,1.2],[2.2,1],[1.2,2.5]]){cyl(x,y,z,.48,1.15,"#9c6440");for(const h of[.25,.85]){const[cx,cy]=P(x,y,z+h);g.strokeStyle="#4a3a40";g.lineWidth=.07;g.beginPath();g.ellipse(cx,cy,.6,.34,0,0,Math.PI);g.stroke()}}
 for(const[x,y,dz]of[[8.6,.6,0],[9.6,.6,0],[9.1,.6,.8]]){box(x,y,z+dz,.9,.9,.8,"#b98450");line([x,y+.9,z+dz+.1],[x+.9,y+.9,z+dz+.7],.06,"#7a4f30");line([x,y+.9,z+dz+.7],[x+.9,y+.9,z+dz+.1],.06,"#7a4f30")}
 const gone=seg(p,.235,.26)>0;[[4.2,1.2],[5.1,.9],[4.6,2],[5.6,1.9],[6,1],[3.8,2.6]].forEach(([x,y],i)=>{if(i===5&&gone)return;sack(x,y,z)});
 cyl(8.9,5.8,z,1.15,.5,"#b9b0a6");cyl(8.9,5.8,z+.5,.95,.4,"#cfc7ba");const a=still?0:t*.5;line([8.9,5.8,z+.9],[8.9+Math.cos(a)*1.3,5.8+Math.sin(a)*1.3,z+1.2],.12,"#7a4f30");
 /* the cat, asleep */
 const br=Math.sin(t*1.6)*.03;blob(2.6,5.6,z+.22,.5,.27+br,"#d9913f");blob(3,5.6,z+.3,.22,.2,"#e0a050");const[cx,cy]=P(3,5.6,z+.45);for(const d of[-.13,.1]){g.fillStyle="#c97f32";g.beginPath();g.moveTo(cx+d-.08,cy+.05);g.lineTo(cx+d,cy-.16);g.lineTo(cx+d+.08,cy+.05);g.fill()}
 /* porter: fetches a sack, heaves it to the hoist, hauls hand over hand */
 {const haul=seg(p,.25,.33),busy=haul>0&&haul<1,pal={shirt:"#8a5a74",apron:"#d9c9a8",cap:"#4a3a50"};
  if(busy){const c=(p*260+t*3)%TAU;person(7.1,3.9,z,{...pal,f:-1,lean:-.12+sin(c)*.1,crouch:.15+sin(c)*.15,head:-.45,h1:[.42,1.75+sin(c)*.42],h2:[.42,1.75-sin(c)*.42]})}
  else{const m=route([[5.2,3.1,1.4,"lift"],[6.8,4.1,1.1,"drop"]],1.3,t),carry=m.i===0&&!m.at,bend=m.at?sin(m.u*Math.PI):0;
   person(m.x,m.y,z,{...pal,...m,crouch:bend*.9,lean:carry?-.14:0,h1:carry?[.42,1.12]:bend?[.5,1.05-bend*.6]:null,h2:carry?[.3,1.05]:bend?[.4,1-bend*.6]:null,hold:carry?(gg,x,y)=>{blob0(x-.05,y-.3,.34,.38,"#e4d3ae")}:null})}}
 /* a mouse with business of its own, and the cat's tail that notices */
 {const u=(t*.13)%1;if(u<.45){const x=lerp(9.8,3.4,u/.45),[cx,cy]=P(x,6.6+sin(u*40)*.15,z+.1);oval(cx,cy,.18,.1,"#8b8390");oval(cx-.17,cy-.04,.09,.07,"#9a92a0");g.strokeStyle="#8b8390";g.lineWidth=.03;g.beginPath();g.moveTo(cx+.17,cy);g.quadraticCurveTo(cx+.35,cy-.1+sin(t*20)*.05,cx+.5,cy);g.stroke()}
  const[tx,ty]=P(2.2,5.7,z+.2),fl=sin(t*(u<.45?7:1.5))*(u<.45?.28:.1);g.strokeStyle="#d9913f";g.lineWidth=.13;g.lineCap="round";g.beginPath();g.moveTo(tx,ty);g.quadraticCurveTo(tx-.45,ty+.05,tx-.5,ty-.25+fl);g.stroke();
  for(let i=0;i<3;i++){const k=(t*.35+i/3)%1,[zx,zy]=P(3,5.6,z+.6);g.fillStyle=`rgba(255,240,220,${.6*(1-k)})`;g.font=`${.18+k*.18}px Georgia`;g.fillText("z",zx+k*.5,zy-k*.8)}}
 glow(5,3,z+2.8,4.5,"255,190,110",.3*now.lit[0]);lamp(5,3,z+2.8,now.lit[0]>.5,1.1);motes(5,3,z+2.8,now.lit[0]>.5)}
const blob0=(x,y,a,b,c)=>{oval(x,y,a,b,c);g.strokeStyle="rgba(52,32,38,.55)";g.lineWidth=.025;g.stroke();oval(x-.1,y-.12,a*.35,b*.3,"rgba(255,250,230,.45)")};
const line2=(a,b,c,d)=>{g.strokeStyle="#7a5a40";g.lineWidth=.04;g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()};
function sack(x,y,z){blob(x,y,z+.42,.5,.56,"#e4d3ae");blob(x,y,z+.98,.2,.13,"#d5c199");line([x-.12,y+.12,z+.9],[x+.12,y-.12,z+.9],.05,"#9c6440");const[cx,cy]=P(x,y,z+.42);g.fillStyle="#a8574a";g.font=".22px Georgia";g.textAlign="center";g.fillText("ATTA",cx,cy+.06);g.textAlign="start"}
/* 1: bakehouse */
const RISE=()=>ease(seg(p,.4,.45)),BAKE=()=>ease(seg(p,.5,.7));
function bakehouse(z){room(z,{wall:"#c98d6b",floor:"#b56a4c",boards:false,paper:(g,len,h,kind)=>{for(let v=h*.55,row=0;v<h;v+=.3,row++){for(let u=-(row%2)*.3;u<len;u+=.6){g.fillStyle="rgba(255,240,225,.55)";g.fillRect(u+.03,v+.03,.54,.24)}}}});
 face("back",0,0,z+3.95,()=>{windowAt(1,.7,1.5,1.3,now.sky);shelf(3,1.2,2.6,["jar","jar","pot"],21);for(let i=0;i<5;i++){line2(3.1+i*.5,1.5,3.1+i*.5,1.75);if(i%2)oval(3.1+i*.5,2,.14,.22,"#c9a24a");else{g.strokeStyle="#b9b3bd";g.lineWidth=.04;g.beginPath();g.ellipse(3.1+i*.5,1.98,.11,.22,0,0,TAU);g.stroke()}}});
 face("side",0,D,z+3.95,()=>{windowAt(.8,.8,1.3,1.2,now.sky);shelf(2.8,1.2,2.4,["jar","bread"],31);rr(5.6,.6,1.3,1.3,.65,"#fbf1dd");const h=now.clock/60;for(const[a,l]of[[h/12,.32],[(now.clock%60)/60,.5]]){line2(6.25,1.25,6.25+Math.sin(a*TAU)*l,1.25-Math.cos(a*TAU)*l)}});
 /* the oven: brick dome, mouth, chimney breast */
 const heat=now.door?.28:1;box(6.9,.15,z,3.9,2.3,1.25,"#a9543f");box(7,.15,z+1.25,3.7,2.1,.9,"#bd6248");box(7.3,.15,z+2.15,3.1,1.8,.55,"#c46d53");box(8.2,.15,z+2.7,1.2,1,1.25,"#a9543f");
 face("back",6.9,2.45,z+2.6,()=>{for(let v=.5,row=0;v<2.6;v+=.26,row++)for(let u=.05-(row%2)*.3;u<3.8;u+=.62){g.strokeStyle="rgba(80,25,20,.45)";g.lineWidth=.03;g.strokeRect(Math.max(0,u),v,.6,.24)}
  g.fillStyle="#3a1c1e";g.beginPath();g.moveTo(.8,2.15);g.lineTo(.8,1.35);g.quadraticCurveTo(1.95,.25,3.1,1.35);g.lineTo(3.1,2.15);g.fill();g.strokeStyle="#e0a070";g.lineWidth=.14;g.stroke();
  const q=g.createRadialGradient(1.95,2.2,.1,1.95,1.9,1.5);q.addColorStop(0,`rgba(255,226,130,${heat})`);q.addColorStop(.45,`rgba(255,124,40,${.85*heat})`);q.addColorStop(1,"rgba(255,80,20,0)");g.fillStyle=q;g.fill();
  if(!still)for(let i=0;i<7;i++){const x=1.1+i*.27,f=(.3+Math.abs(Math.sin(t*7+i*2.1))*.35)*heat;g.fillStyle=i%2?"rgba(255,190,70,.9)":"rgba(255,130,40,.85)";g.beginPath();g.moveTo(x-.14,2.15);g.quadraticCurveTo(x+Math.sin(t*9+i)*.1,2.15-f*1.5,x+.14,2.15);g.fill()}
  if(p>.485&&p<.72)for(let i=0;i<3;i++){const x=1.25+i*.7,r=BAKE(),sink=now.sunk;oval(x,1.9,.3,.13+r*.12*(1-sink),["#efd9b4","#e3b069","#c27c36","#9c5a24"][Math.min(3,Math.floor(r*(1-sink*.6)*3.99))])}
  if(now.door){g.fillStyle="#54383f";g.save();g.translate(.8,2.15);g.rotate(2.45);g.fillRect(0,-.12,1.2,.16);g.restore()}
  g.fillStyle="#54383f";g.fillRect(.6,2.15,2.7,.14);
  if(now.door){g.strokeStyle="rgba(190,230,255,.85)";g.lineWidth=.07;g.lineCap="round";for(let i=0;i<6;i++){const u=(t*.8+i/6)%1,x=-.9+u*2.6,y=2.3-u*.7+Math.sin(u*9+i)*.16-(i%3)*.25;g.globalAlpha=Math.sin(u*Math.PI);g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+.25,y-.18,x+.55,y-.05);g.stroke()}g.globalAlpha=1}rr(3.35,.9,.42,.42,.21,"#fbf1dd");line2(3.56,1.11,3.56+Math.cos(-2.5+heat*2.2)*.16,1.11+Math.sin(-2.5+heat*2.2)*.16)});
 /* wood stack */
 for(let j=0;j<3;j++)for(let i=0;i<4-j;i++){const x=10.45,y=2.9+i*.42+j*.21;box(x-.6,y,z+j*.3,.85,.36,.28,"#8a5539");blob(x+.28,y+.18,z+j*.3+.14,.13,.14,"#e3b877")}
 /* rack of trays */
 for(const x of[.5,2])for(const y of[.45,1.35])line([x,y,z],[x,y,z+2.7],.07,"#8d8694");
 for(let k=0;k<4;k++){box(.45,.4,z+.5+k*.65,1.6,1,.06,"#a7a0ad");if(p>.42&&p<.49||k<2&&p>.39)for(let i=0;i<3;i++)loaf(.8+i*.5,.95,z+.56+k*.65,.34,RISE(),0)}
 /* kneader, drawn behind the table; the arms come later so they reach across it */
 const kneading=p>.3&&p<.445,cyc=(t*.85)%1,reach=kneading?sin(cyc*Math.PI*2):0,pull=kneading?Math.max(0,sin(cyc*Math.PI*2)):0,kp={f:1,shirt:"#4f7d8c",lean:kneading?.2+reach*.14:.05,crouch:.05,head:.25};
 const kh=kneading?{h1:[.62+reach*.18,1.02+pull*.55],h2:[.45+reach*.18,1.02+pull*.45]}:{h1:[.5,1.05+sin(t*2)*.04],h2:null};
 person(3.75,3.35,z,{...kp,...kh,part:"body"});
 /* kneading table */
 for(const x of[2.7,6])for(const y of[3.6,5.2])box(x,y,z,.18,.18,1,"#7a4f30");box(2.5,3.4,z+1,3.9,2.2,.22,"#d9a86a");
 face("floor",2.5,3.4,z+1.23,()=>{const r=rng(5);g.fillStyle="rgba(255,252,240,.75)";for(let i=0;i<160;i++){const a=r()*TAU,d=r()**2*1.5;g.fillRect(1.9+Math.cos(a)*d*1.2,1.1+Math.sin(a)*d*.7,.05,.05)}g.strokeStyle="rgba(120,70,30,.4)";g.lineWidth=.03;for(let i=1;i<6;i++){g.beginPath();g.moveTo(0,i*.37);g.bezierCurveTo(1,i*.37+.06,2.5,i*.37-.06,3.9,i*.37);g.stroke()}});
 if(p<.42){blob(4.55,4.15,z+1.45+pull*.14,.6+reach*.12,.3+pull*.1,"#f1ddb6");if(kneading){if(pull>.6){line([4.2,4,z+1.5],[4.3,3.9,z+1.9],.14,"#f1ddb6")}if(cyc>.45&&cyc<.8)puffs(4.6,4.3,z+1.4,9,"255,250,235",{rise:.5,spread:.8,speed:1.4,size:.1,a:.7})}}else for(let i=0;i<3;i++)loaf(3.4+i*1,4.5,z+1.22,.55,RISE(),0);
 cyl(5.8,3.9,z+1.22,.24,.3,"#8db8a8");cyl(3,4,z+1.22,.18,.5,"#e8dcc0");line([3.1,5.2,z+1.3],[4.2,5.3,z+1.3],.16,"#b9824e");
 person(3.75,3.35,z,{...kp,...kh,part:"arms"});
 /* oven baker: loads with the long peel, wipes her brow, and runs for the door if you open it */
 {const pal={shirt:"#a8574a",apron:"#fbf1dd",hair:"#4a2a22"},c=(t*.42)%1,working=p>.45&&p<.72;
  const peel=(hx,hy,tx,ty,load)=>{const[cx,cy]=P(8.1,4.05,z),k=1.38,ax=cx+hx*k,ay=cy-hy*k,bx=cx+tx*k,by=cy-ty*k;g.strokeStyle="#8a5a34";g.lineWidth=.1;g.lineCap="round";g.beginPath();g.moveTo(ax-(bx-ax)*.35,ay-(by-ay)*.35);g.lineTo(bx,by);g.stroke();oval(bx,by,.44,.2,"#c99a62",Math.atan2(by-ay,bx-ax));if(load){oval(bx,by-.1,.26,.15,load);}};
  if(now.door){const sh=sin(t*14)*.03;person(8.1,4.05,z,{...pal,f:1,lean:-.26+sh,head:-.3,h1:[.55,1.85+sh*3],h2:[.3,1.95-sh*3]})}
  else if(working){const push=c<.35?smoother(c/.35):c<.55?1:c<.85?1-smoother((c-.55)/.3):0,wipe=c>.86;
   const h=[.35+push*.4,1.0+push*.2];person(8.1,4.05,z,{...pal,f:1,lean:-.08+push*.36,crouch:.2-push*.1,walk:push*3,amt:push*(c<.35||c>.55?.45:0),h1:wipe?[.22,1.95+sin(t*11)*.04]:h,h2:wipe?null:[h[0]-.35,h[1]-.08],head:wipe?-.2:0});
   if(!wipe)peel(h[0],h[1],h[0]+.45+push*.95,h[1]+.12+push*.34,c<.55?"#efd9b4":null);else peel(-.2,.55,.9,.1,null)}
  else{person(8.1,4.05,z,{...pal,f:1,h1:[.4,1.1],head:sin(t*.8)*.1});peel(.4,1.1,.75,2.1,null)}}
 /* apprentice keeps the fire fed */
 if(p>.3){const m=route([[9.3,5.5,1.2,"grab"],[10,3.2,.9,"feed"]],1.25,t+1),bend=m.at?sin(m.u*Math.PI):0,log=m.i===0&&!m.at||m.at==="feed"&&m.u<.5;
  person(m.x,m.y,z,{...m,shirt:"#5d8a5a",apron:"#c9b48a",cap:"#c9605a",k:1.08,crouch:bend*.8,h1:log?[.45,1.05]:bend?[.55,.5]:null,h2:log?[.3,1]:null,hold:log?held("log"):null})}
 sparks(8.85,2.6,z+.9,28,heat);if(p>.485&&!now.door)puffs(8.85,2.6,z+1.9,7,"235,230,240",{rise:1.3,speed:.45,size:.18,a:.3});
 glow(8.85,3,z+1,4.2,"255,120,40",(.32+Math.sin(t*9)*.03)*heat);glow(4.4,4,z+3,4,"255,200,130",.3*now.lit[1]);lamp(4.4,4.2,z+2.75,now.lit[1]>.5,1.1);motes(4.4,4.2,z+2.75,now.lit[1]>.5)}
/* 2: shop */
function shop(z){room(z,{wall:"#6f9a8d",floor:"#c08a58",paper:(g,len,h)=>{for(let u=.2;u<len;u+=.55){g.fillStyle="rgba(255,250,230,.13)";g.fillRect(u,0,.18,h*.62)}g.fillStyle="#3f6b62";g.fillRect(0,h*.62,len,h*.38);for(let u=0;u<len;u+=.42){g.fillStyle="rgba(10,30,30,.25)";g.fillRect(u,h*.62,.04,h*.38)}}});
 const stock=still?1:seg(p,.71,.82),N=Math.floor(stock*30);
 face("back",0,0,z+3.95,()=>{rr(3.3,.25,4.4,.75,.1,"#fbf1dd");g.fillStyle="#7a2f34";g.font="600 .46px Georgia";g.textAlign="center";g.fillText("LADDER LANE",5.5,.79);g.textAlign="start";
  for(let row=0;row<3;row++){rr(.5,1.7+row*.68,5.6,.09,.02,"#8a5539");for(let i=0;i<10;i++){if(row*10+i>=N)continue;const x=.82+i*.54,y=1.7+row*.68;if(row===1){g.strokeStyle="#c98a45";g.lineWidth=.12;g.beginPath();g.arc(x,y-.2,.15,0,TAU);g.stroke();for(let k=0;k<7;k++)oval(x+Math.cos(k*.9)*.15,y-.2+Math.sin(k*.9)*.15,.02,.02,"#fbeac0")}else{oval(x,y-.18,.25,.18,row?"#b4712f":"#c98a45");g.strokeStyle="#f0cd92";g.lineWidth=.03;for(const d of[-.09,.05]){g.beginPath();g.moveTo(x+d-.02,y-.15);g.lineTo(x+d+.08,y-.3);g.stroke()}}}}
  windowAt(7,1.4,1.4,1.5,now.sky);rr(9,.9,1.7,2.7,.1,"#8a4f3c");rr(9.2,1.1,1.3,1.1,.6,now.sky[1]);oval(10.45,2.5,.07,.07,"#f0c862");rr(9.35,1.35,1,.34,.05,"#fbf1dd");g.fillStyle="#7a2f34";g.font="600 .22px Georgia";g.textAlign="center";g.fillText(p>.855?"OPEN":"CLOSED",9.85,1.6);g.textAlign="start"});
 face("side",0,D,z+3.95,()=>{rr(.7,.6,2.3,2,.08,"#33413f");g.fillStyle="#fbf1dd";g.font=".3px Georgia";["TODAY","loaf   220","ring     90","bun      70"].forEach((s,i)=>g.fillText(s,.95,1.05+i*.42));shelf(3.6,1.5,3,["pot","jar","bread"],51);shelf(3.6,2.6,3,["book","pot"],61)});
 /* counter and glass case */
 box(1.2,3.6,z,5.2,1.1,1.05,"#b06a44");face("back",1.2,4.7,z+1.05,()=>{for(let i=0;i<6;i++)rr(.15+i*.84,.18,.7,.72,.08,"#c98657")});box(1.1,3.5,z+1.05,5.4,1.3,.12,"#e8c394");
 for(let i=0;i<Math.min(8,N);i++){const x=1.5+(i%4)*.52,y=3.8+Math.floor(i/4)*.45;blob(x,y,z+1.35,.19,.16,"#d9913f");const[cx,cy]=P(x,y,z+1.4);g.strokeStyle="#fbeac0";g.lineWidth=.035;g.beginPath();g.arc(cx,cy,.07,0,5);g.stroke()}
 g.globalAlpha=.22;box(1.35,3.65,z+1.17,2.2,.95,.55,"#dff6ff",{line:.03});g.globalAlpha=1;
 box(5.2,3.9,z+1.17,.8,.55,.5,"#4a3a50");box(5.35,4,z+1.67,.5,.35,.18,"#d9a441");
 cyl(8.2,5.5,z,.75,.85,"#9c6440");for(let i=0;i<6;i++){const a=i*1.05;line([8.2+Math.cos(a)*.35,5.5+Math.sin(a)*.35,z+.8],[8.2+Math.cos(a)*.55,5.5+Math.sin(a)*.55,z+1.9],.16,"#d9a05a")}
 cyl(10.2,6.8,z,.38,.6,"#b5623f");for(let i=0;i<18;i++){const r=rng(i+80);blob(10.2+(r()-.5)*.9,6.8+(r()-.5)*.9,z+.8+r()*1.2,.24,.14,"#4f8a58",r()*3,.015)}
 {const pal={shirt:"#a8574a",apron:"#fbf1dd",cap:"#fbf1dd"};
  if(p>.69&&p<.855){const m=route([[7.6,6,1,"pick"],[6.9,2.6,.5,"mid"],[4.2,1.7,1.5,"place"],[6.9,2.6,0,"back"]],2.2,t),carry=m.i<2&&m.at!=="pick"||m.at==="place"&&m.u<.5,bend=m.at==="pick"?sin(m.u*Math.PI):0,up=m.at==="place"?sin(m.u*Math.PI):0;
   person(m.x,m.y,z,{...pal,...m,f:m.at==="place"?-1:m.f,crouch:bend*.85,head:-up*.35,h1:up?[.3+up*.35,1.3+up*.85]:bend?[.55,1-bend*.55]:carry?[.45,1.1]:null,h2:carry?[.28,1.05]:null,hold:carry||bend>.8?held("loaf"):null});
   puffs(7.6,6,z+.9,5,"255,245,230",{rise:.9,speed:.4,size:.12,a:.3});box(7.3,5.8,z,.8,.8,.5,"#b98450");for(let i=0;i<4;i++)loaf(7.5+(i%2)*.4,6+(i>>1)*.35,z+.5,.3,1,1)}
  else person(3.6,2.7,z,{...pal,f:1,h1:p>.855?[.25+sin(t*5)*.14,2.15]:[.45,1.05+sin(t*3)*.08],h2:[.35+sin(t*3)*.15,1.02]})}
 glow(3.5,3.5,z+3,4.6,"255,205,140",.34*now.lit[2]);for(const x of[2.4,5,7.8]){lamp(x,3.6,z+2.9,now.lit[2]>.5,1);motes(x,3.6,z+2.9,now.lit[2]>.5)}}
/* 3: home */
function home(z){room(z,{wall:"#7c6e9c",floor:"#a06a48",paper:(g,len,h)=>{for(let u=.3;u<len;u+=.7)for(let v=.3;v<h;v+=.6){g.fillStyle="rgba(255,235,240,.2)";g.beginPath();g.arc(u+((v/.6|0)%2)*.35,v,.06,0,TAU);g.fill()}}});
 face("back",0,0,z+3.95,()=>{windowAt(3.8,.8,1.8,1.6,now.sky);rr(3.5,.55,.35,2.2,.1,"#c9605a");rr(5.55,.55,.35,2.2,.1,"#c9605a");shelf(6.7,1.2,3.6,["book","book","pot"],71);shelf(6.7,2.2,3.6,["book","jar","pot"],73);rr(1,1,1.5,1.1,.05,"#6f4438");rr(1.12,1.12,1.26,.86,.02,"#e8c394");oval(1.75,1.7,.35,.25,"#c98a45")});
 face("side",0,D,z+3.95,()=>{rr(2,.7,1.1,1.4,.05,"#fbf1dd");g.fillStyle="#7a2f34";g.font=".3px Georgia";g.fillText("feed the",2.1,1.2);g.fillText("starter!",2.15,1.6);for(let i=0;i<4;i++){line2(4.4+i*.45,.6,4.4+i*.45,.75);rr(4.22+i*.45,.75,.36,.9,.12,["#4f7d8c","#a8574a","#d9a441","#5d8a5a"][i])}});
 face("floor",2.4,3,z+.01,()=>{rr(0,0,4.6,3.2,.3,"#c9605a");rr(.25,.25,4.1,2.7,.25,"#e8b56a");rr(.6,.6,3.4,2,.2,"#4f7d8c")});
 const wake=seg(p,.108,.13),go=seg(p,.135,.165),up=wake>.3;box(.4,.5,z,3,2,.55,"#8a5539");box(.4,.5,z+.55,3,2,.22,"#fbf1dd");box(.4,.5,z,.16,2,1.5,"#8a5539");blob(1,1.5,z+.95,.34,.2,"#fff6e4");box(1.5,.55,z+.77,1.85,1.9,.14,up?"#d9a441":"#c9605a");if(!up){blob(1.1,1.5,z+1.1,.22,.22,"#c98a63");blob(2.2,1.5,z+1+Math.sin(t*1.4)*.03,.85,.28,"#c9605a")}
 box(3.8,.5,z,.8,.8,.8,"#a9735a");cyl(4.2,.9,z+.8,.13,.22,"#e8c394");cyl(4.2,.9,z+1.02,.28,.3,now.lit[3]>.5?"#ffe0a0":"#8b7a90");
 box(7.4,.4,z,3,1,1.1,"#6f9a8d");box(7.3,.35,z+1.1,3.2,1.15,.1,"#e8dcc0");cyl(8,.9,z+1.2,.28,.4,"#b9b3bd");line([8.3,.9,z+1.45],[8.6,.9,z+1.65],.08,"#b9b3bd");
 /* the starter jar, doubling */
 const s=.45+ease(seg(p,.1,.19))*.4;cyl(9.4,.9,z+1.2,.3,.95,"#d8ecea");cyl(9.4,.9,z+1.2,.27,s,"#e8d49a");for(let i=0;i<8;i++){const r=rng(i+9),[cx,cy]=P(9.4,.9,z+1.25+r()*s*.85);oval(cx+(r()-.5)*.5,cy+.1,.035,.035,"#fff3cc")}
 box(6.4,4.6,z,1.4,1.4,.12,"#c98e54");box(6.95,5.15,z-.02,.3,.3,.9,"#7a4f30");cyl(7.1,5.3,z+.9,.85,.08,"#d9a86a");cyl(7,5.2,z+.98,.14,.18,"#fbf1dd");
 if(up){const pal={shirt:"#e8dcc0",apron:"#8db8a8",cap:"#2e1c1c",pants:"#6b5a8e"};
  if(go<=0){const st=sin(clamp((wake-.3)/.7)*Math.PI);person(3.9,2.5,z,{...pal,f:1,crouch:(1-wake)*.9,lean:-st*.16,head:-st*.4,h1:st>.1?[.2+sin(t*2)*.05,1.2+st*1.05]:null,h2:st>.1?[-.25,1.2+st*1]:null})}
  else if(go<1){const x=lerp(3.9,8.7,go),y=lerp(2.5,2,go);person(x,y,z,{...pal,f:1,walk:go*26,amt:clamp(Math.min(go,1-go)*9)})}
  else{const c=(t*.3)%1,look=c<.5,spoon=sin(t*7);person(8.7,2,z,{...pal,f:1,lean:look?.3:.1,crouch:look?.25:0,head:look?.3:-.05,h1:look?[.62,1.2]:[.55+spoon*.07,1.75],h2:[.45,1.15],hold:look?null:(gg,x,y)=>line2(x,y,x+.16,y+.34)})}}
 for(let i=0;i<3;i++)puffs(8,.9,z+1.7,4,"230,225,240",{rise:.8,speed:.3+i*.04,size:.09,a:.28});
 if(p<.115)for(let i=0;i<3;i++){const k=(t*.3+i/3)%1,[zx,zy]=P(1.2,1.5,z+1.3);g.fillStyle=`rgba(255,240,220,${.7*(1-k)})`;g.font=`${.2+k*.2}px Georgia`;g.fillText("z",zx+k*.6,zy-k)}
 glow(4.2,.9,z+1.3,4.2,"255,190,110",.5*now.lit[3])}
/* 4: roof */
function roof(z){box(-.45,-.45,z-.35,W0+.45,D+.45,.35,"#8a5a4a");face("floor",0,0,z,()=>{g.fillStyle="#a96a5a";g.fillRect(0,0,W0,D);for(let i=0;i<W0;i+=.8)for(let j=0;j<D;j+=.8){g.strokeStyle="rgba(60,20,20,.35)";g.lineWidth=.03;g.strokeRect(i,j,.8,.8)}});
 box(-.45,-.45,z,W0+.45,.45,.75,"#c46d53");box(-.45,0,z,.45,D,.75,"#b4604a");
 /* water tank on stilts */
 for(const[x,y]of[[.7,.8],[2.3,.8],[.7,2.4],[2.3,2.4]])line([x,y,z],[x,y,z+1.3],.14,"#5d4048");box(.5,.6,z+1.3,2,2,.14,"#7a4f30");cyl(1.5,1.6,z+1.44,1,1.6,"#4f7d8c");for(const h of[1.8,2.6]){const[cx,cy]=P(1.5,1.6,z+h);g.strokeStyle="#2f4f5a";g.lineWidth=.06;g.beginPath();g.ellipse(cx,cy,1.22,.7,0,0,Math.PI);g.stroke()}
 box(8.3,.5,z,1.3,1.3,2.3,"#a9543f");box(8.15,.35,z+2.3,1.6,1.6,.22,"#7a4f4a");
 /* washing line */
 line([3.4,.4,z],[3.4,.4,z+2.2],.09,"#5d4048");line([7.4,.4,z],[7.4,.4,z+2.2],.09,"#5d4048");line([3.4,.4,z+2.1],[7.4,.4,z+2.1],.025,"#e8dcc0");
 ["#fbf1dd","#c9605a","#d9a441","#8db8a8"].forEach((c,i)=>{const x=3.8+i*.95,sw=still?0:Math.sin(t*1.7+i)*.14;poly([[x,.4,z+2.08],[x+.62,.4,z+2.08],[x+.62,.4+sw,z+1.05],[x,.4+sw,z+1.05]],c)});
 for(const[x,y]of[[9.8,4],[9.8,5.4],[2,6.4],[.8,5],[3.4,6.6]]){cyl(x,y,z,.3,.45,"#b5623f");for(let i=0;i<14;i++){const r=rng((x*13+y*7|0)+i);blob(x+(r()-.5)*.7,y+(r()-.5)*.7,z+.55+r()*.7,.18,.11,r()<.14?"#e0708a":"#4f8a58",r()*3,.012)}}
 /* pigeons, who leave when the shop opens */
 const fly=ease(seg(p,.86,.93));[[4,5],[4.9,5.5],[5.5,4.5],[6.6,5.9],[8.9,1.2]].forEach(([x,y],i)=>{const hz=(i===4?2.52:0)+fly*(5+i),ox=fly*(4+i*1.3),peck=Math.max(0,Math.sin(t*3+i*2.3))*(fly?0:.1);blob(x+ox,y-ox*.6,z+hz+.22,.27,.18,"#b9b7c9");blob(x+ox+.24,y-ox*.6-.1,z+hz+.42-peck,.11,.11,"#8b89a6");if(fly>0){const f=Math.sin(t*16+i)*.35;line([x+ox,y-ox*.6,z+hz+.3],[x+ox-.3,y-ox*.6+.3,z+hz+.3+f],.1,"#a3a1b8");line([x+ox,y-ox*.6,z+hz+.3],[x+ox+.3,y-ox*.6-.3,z+hz+.3+f],.1,"#a3a1b8")}});
 /* a ladder, because it is Ladder Lane */
 for(const x of[7.6,8.2])line([x,7.6,z-.2],[x,6.9,z+1.5],.09,"#d9a86a");for(let k=0;k<5;k++)line([7.6,7.55-k*.14,z+k*.33],[8.2,7.55-k*.14,z+k*.33],.07,"#d9a86a");
 /* smoke */
 for(let i=0;i<9;i++){const u=((t*.16+i/9)%1),[cx,cy]=P(8.95,1.15,z+2.6);oval(cx+u*2.2+Math.sin(u*7+i)*.25,cy-u*3.4,.18+u*.6,.16+u*.5,`rgba(235,228,245,${.34*(1-u)})`)}}
const FLOORS=[cellar,bakehouse,shop,home,roof];

/* ---------- sky, street, earth ---------- */
const mix=(a,b,u)=>{const h=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)),p1=h(a),p2=h(b);return"#"+p1.map((v,i)=>Math.round(lerp(v,p2[i],u)).toString(16).padStart(2,"0")).join("")};
function sky(dawn){const q=G.createLinearGradient(0,0,0,H);q.addColorStop(0,mix("#0d1130","#5f86b8",dawn));q.addColorStop(.6,mix("#252354","#d99aa0",dawn));q.addColorStop(1,mix("#46315f","#ffd29a",dawn));G.fillStyle=q;G.fillRect(0,0,W,H);
 const r=rng(4);for(let i=0;i<190;i++){G.fillStyle=`rgba(255,245,230,${(1-dawn)*(.25+r()*.6)*(.8+.2*Math.sin(t*2+i))})`;G.fillRect(r()*W,r()*H*.6,1.4,1.4)}
 const mx=W*.9,my=H*.14;G.fillStyle=`rgba(255,246,220,${1-dawn})`;G.beginPath();G.arc(mx,my,H*.035,0,TAU);G.fill();
 if(dawn>0){const y=H*(.95-dawn*.35),s=G.createRadialGradient(W*.84,y,0,W*.84,y,H*.45);s.addColorStop(0,`rgba(255,240,190,${dawn})`);s.addColorStop(.12,`rgba(255,200,130,${.75*dawn})`);s.addColorStop(1,"rgba(255,160,120,0)");G.fillStyle=s;G.fillRect(0,0,W,H)}
 for(const[base,amp,col,sp,seed]of[[.74,.2,mix("#1d1b46","#8b6f9a",dawn),12,9],[.86,.17,mix("#161338","#5d4a70",dawn),26,17]]){const rr2=rng(seed);let x=-60-p*sp*3;while(x<W+60){const w=34+rr2()*80,h=H*(.06+rr2()*amp),y=H*base-h;G.fillStyle=col;G.fillRect(x,y,w,H-y);if(rr2()<.4){G.beginPath();G.moveTo(x,y);G.lineTo(x+w/2,y-w*.35);G.lineTo(x+w,y);G.fill()}for(let wy=y+8;wy<H*base;wy+=15)for(let wx=x+7;wx<x+w-8;wx+=13){const k=rr2();if(k<.11*(1-dawn*.8)){G.fillStyle=`rgba(255,200,110,${.45+k*3})`;G.fillRect(wx,wy,4,6)}}x+=w+4}}}
/* the street and the ground under it sit behind the cutaway */
function ground(z){box(-5,-3.5,z-.35,4.55,D+7,.35,"#77708c");box(-.45,-3.5,z-.35,W0+6,3.05,.35,"#77708c");
 box(-5,-3.5,z-5.2,4.55,D+3.5,4.85,"#4a3346",{top:1});box(-.45,-3.5,z-5.2,W0+3,3.05,4.85,"#4a3346");
 const r=rng(77);for(let i=0;i<60;i++){blob(-.5-r()*4.4,D+.05,z-.7-r()*4.2,.08+r()*.22,.06+r()*.12,r()<.5?"#6d5566":"#8a6a62",0,.012)}
 line([-4.8,D+.1,z-2.2],[-.5,D+.1,z-2.5],.3,"#6f7d86");
 /* street lamp, bicycle and the morning queue */
 const lx=-3.4;line([lx,D-.6,z],[lx,D-.6,z+4.2],.14,"#2c2a44");blob(lx,D-.6,z+4.35,.3,.3,now.night>.4?"#ffe6a8":"#9a93a8");glow(lx,D-.6,z+4.2,3.6,"255,200,120",.45*now.night);
 const bx=-2.2,by=D+1.4;for(const d of[0,1.5]){const[cx,cy]=P(bx+d,by,z+.55);g.strokeStyle="#2c2a44";g.lineWidth=.09;g.beginPath();g.arc(cx,cy,.55,0,TAU);g.stroke();g.lineWidth=.025;for(let k=0;k<8;k++){g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(k*.785)*.55,cy+Math.sin(k*.785)*.55);g.stroke()}}
 line([bx,by,z+.55],[bx+.6,by,z+1.2],.08,"#c9605a");line([bx+.6,by,z+1.2],[bx+1.5,by,z+.55],.08,"#c9605a");line([bx,by,z+.55],[bx+.8,by,z+.55],.08,"#c9605a");line([bx+.8,by,z+.55],[bx+.6,by,z+1.2],.08,"#c9605a");box(bx+1.3,by-.2,z+1,.55,.45,.35,"#b98450");
 /* the sweeper works the pavement */
 {const sw=sin(t*2.6),m=route([[-1.6,9.2,4,"a"],[-.9,11,4,"b"]],.6,t),stand=!!m.at;person(m.x,m.y,z,{...m,f:1,shirt:"#d9913f",apron:"#d9913f",cap:"#3d3441",lean:.2,h1:[.5+(stand?sw*.18:0),.95],h2:[.25+(stand?sw*.1:0),1.3],head:.2,
   hold:(gg,x,y)=>{line2(x-.25,y-.45,x+.45+(stand?sw*.2:0),y+.9);g.strokeStyle="#d9b46a";g.lineWidth=.035;for(let i=-3;i<4;i++){g.beginPath();g.moveTo(x+.45+(stand?sw*.2:0),y+.9);g.lineTo(x+.45+i*.07+(stand?sw*.3:0),y+1.12);g.stroke()}}});if(stand)puffs(m.x+.6,m.y,z+.1,5,"200,185,200",{rise:.35,speed:1,size:.1,a:.4})}
 /* moths round the street lamp */
 if(now.night>.4)for(let i=0;i<5;i++){const a=t*(2+i*.4)+i*1.9,[cx,cy]=P(lx,D-.6,z+4.35),x=cx+cos(a)*(.5+i*.08),y=cy+sin(a*1.7)*.4,fl=sin(t*30+i)*.06;oval(x-.04,y,.06,.02+Math.abs(fl),"#f4ead9",-.4);oval(x+.04,y,.06,.02+Math.abs(fl),"#f4ead9",.4)}}
function queue(z){const u=ease(seg(p,.855,.95));if(u<=0)return;[["#d9a441","#4f7d8c"],["#5d8a5a","#c9605a"],["#8a5a74","#e8c394"]].forEach(([sh,c],i)=>{const k=clamp(u*1.5-i*.22),y=lerp(15.5,8.4+i*1.25,k),mv=k>0&&k<1,wave=!mv&&(t+i*2.3)%6<1.4;if(k<=0)return;person(-3.9,y,z,{f:1,shirt:sh,apron:shade(sh,.8),cap:c,pants:["#3d3441","#5a4a6a","#4a5a6a"][i],walk:y*5.2,amt:mv?1:0,head:wave?-.2:Math.sin(t*.9+i)*.12,h1:wave?[.35+Math.sin(t*12)*.12,1.95]:null,hold:i===1&&!mv?held("loaf"):null})})}

/* ---------- story ---------- */
const scroll=Kit.scroller(still?60:2.8),sound=Kit.audio();let door=0,sunk=0,mouse=null;
const inBreak=()=>p>.585&&p<.7;
function openOven(){if(door>0)return;door=4;sound.tick(300)}
$("#open").onclick=openOven;
/* camera: which floor, how close, how far the floors pull apart */
const keys=Kit.track([
 [0,{f:2,z:.64,gap:0,dx:0}],[.085,{f:2,z:.66,gap:0,dx:0}],[.13,{f:3,z:1.45,gap:1.4,dx:.2}],[.19,{f:3,z:1.55,gap:1.4,dx:.2}],
 [.235,{f:0,z:1.4,gap:1.4,dx:0}],[.305,{f:.2,z:1.42,gap:1.4,dx:0}],[.35,{f:1,z:1.5,gap:1.4,dx:-.4}],[.44,{f:1,z:1.6,gap:1.4,dx:-.3}],
 [.48,{f:1,z:1.7,gap:1.4,dx:.9}],[.68,{f:1,z:1.82,gap:1.4,dx:1.1}],[.73,{f:2,z:1.45,gap:1.4,dx:-.3}],[.82,{f:2,z:1.52,gap:1.4,dx:0}],[.9,{f:2,z:.68,gap:0,dx:-.8}],[1,{f:2,z:.65,gap:0,dx:-.8}]]);
const TIMES=[[0,170],[.09,180],[.2,200],[.32,225],[.45,330],[.58,365],[.7,400],[.855,420],[1,430]];
const clockAt=Kit.track(TIMES.map(([a,m])=>[a,{m}]));
let view={u:60,ox:0,oy:0};
const sections=[...document.querySelectorAll("section")];
let screenOven=[0,0];
function frame(ms){const dt=Math.min(.05,(ms-(frame.l||ms))/1000);frame.l=ms;t+=still?0:dt;p=scroll.step(dt);
 if(door>0){door-=dt;sunk=Math.min(1,sunk+dt*1.5);if(door<=0||!inBreak()){door=0;sound.tick(900)}}else sunk=Math.max(0,sunk-dt*.45);
 const clock=clockAt(p).m,dawn=ease(seg(clock,320,425)),night=1-dawn;
 now={clock,door:door>0,sunk,night,sky:[mix("#141a44","#8fb8e0",dawn),mix("#3b3470","#ffd8a8",dawn)],
  lit:[ease(seg(p,.205,.23)),ease(seg(p,.32,.345)),ease(seg(p,.69,.715)),ease(seg(p,.105,.12))]};
 const k=keys(p),unit=(wide?Math.min(W*.6/21,H/21):Math.min(W/19,H*.5/15))*k.z*(wide?1:lerp(1,.84,seg(k.z,.9,1.4)));
 const gap=k.gap,fz=i=>i*(FH+gap),mid=fz(k.f)+1.9,[fx,fy]=[(W0/2+k.dx-D/2)*Iso.C,(W0/2+k.dx+D/2)*Iso.S-mid];
 const cx=wide?W*.64:W*.5,cy=wide?H*.52:H*.33;view={u:unit,ox:cx-fx*unit,oy:cy-fy*unit};
 G.setTransform(dpr,0,0,dpr,0,0);sky(dawn);
 const paint=(fn,z,dim,tintNight,alpha=1)=>{if(alpha<.01)return;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,layer.width,layer.height);g.setTransform(dpr*unit,0,0,dpr*unit,dpr*view.ox,dpr*view.oy);fn(z);
  g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation="source-atop";if(tintNight>0){g.fillStyle=`rgba(22,18,66,${tintNight})`;g.fillRect(0,0,layer.width,layer.height)}if(dim>0){g.fillStyle=`rgba(14,10,38,${dim})`;g.fillRect(0,0,layer.width,layer.height)}g.globalCompositeOperation="source-over";
  G.setTransform(1,0,0,1,0,0);G.globalAlpha=alpha;G.drawImage(layer,0,0);G.globalAlpha=1};
 /* floors that are not the subject step back into shadow */
 const focus=seg(k.z,.75,1.3);
 paint(ground,fz(2),focus*.55,night*.4);
 FLOORS.forEach((f,i)=>{const z=fz(i),sy=view.oy+((W0+D)/2*Iso.S-z)*unit;if(sy<-unit*8||sy>H+unit*12)return;
  const lit=i<4?now.lit[i]:1-night,away=clamp((i-k.f-.15)*1.5)*focus; /* floors above the subject lift off and fade */
  paint(f,z+away*3.5,focus*clamp((k.f-i)*1.4)*.6,(1-lit)*.34*(i===4?night:1),1-away)});
 paint(queue,fz(2),0,0);
 G.setTransform(dpr,0,0,dpr,0,0);
 /* flour sack riding the hoist, loaves riding up */
 const toScreen=(x,y,z)=>[view.ox+(x-y)*Iso.C*unit,view.oy+((x+y)*Iso.S-z)*unit];
 const hoist=seg(p,.25,.33);if(hoist>0&&hoist<1){const z=lerp(fz(0)+.6,fz(1)+1.6,smoother(hoist));const[ax,ay]=toScreen(6.6,4.4,fz(1)+3.8),[bx,by]=toScreen(6.6,4.4,z);G.strokeStyle="#e8dcc0";G.lineWidth=2;G.beginPath();G.moveTo(ax,ay);G.lineTo(bx,by-unit);G.stroke();
  G.fillStyle="#e4d3ae";G.strokeStyle="#7a5a40";G.beginPath();G.ellipse(bx,by-unit*.45,unit*.5,unit*.58,0,0,TAU);G.fill();G.stroke();G.fillStyle="#a8574a";G.font=`600 ${unit*.24}px Georgia`;G.textAlign="center";G.fillText("ATTA",bx,by-unit*.4);G.textAlign="start"}
 if(p>.71&&p<.82&&!still)for(let i=0;i<4;i++){const u=(t*.45+i/4)%1,[x,y]=toScreen(6.9,3,lerp(fz(1)+1.4,fz(2)+1.6,u));G.fillStyle="#c98a45";G.strokeStyle="#5a2f20";G.lineWidth=1.5;G.beginPath();G.ellipse(x,y,unit*.34,unit*.22,0,0,TAU);G.fill();G.stroke()}
 screenOven=toScreen(8.85,2.45,fz(1)+1.2);
 for(const s of sections){const a=+s.dataset.a,b=+s.dataset.b,o=Math.min(seg(p,a-.002,a+.012),1-seg(p,b-.012,b+.002));s.style.opacity=o;s.style.visibility=o>0?"visible":"hidden"}
 const txt=now.door?"Cold air in. The loaves have slumped and gone pale. Shut it and wait.":sunk>0?"Door shut. The heat is coming back.":"Tap the oven. See what a cold draught does to a rising loaf.";if($("#status").textContent!==txt)$("#status").textContent=txt;
 const tmp=(now.door?170:230-Math.round(sunk*25))+"°C";if($("#temp").textContent!==tmp)$("#temp").textContent=tmp;
 cv.style.cursor=inBreak()&&mouse&&Math.hypot(mouse[0]-screenOven[0],mouse[1]-screenOven[1])<unit*1.7?"pointer":"default";
 requestAnimationFrame(frame)}
requestAnimationFrame(frame);
cv.addEventListener("pointermove",e=>mouse=[e.clientX,e.clientY]);
cv.addEventListener("click",e=>{if(inBreak()&&Math.hypot(e.clientX-screenOven[0],e.clientY-screenOven[1])<view.u*1.7)openOven()});
$("#snd").onclick=e=>{const on=sound.toggle();e.target.textContent=on?"Sound on":"Sound off";e.target.setAttribute("aria-pressed",on)};
$("#book").onclick=e=>e.target.textContent="Held. Come before nine.";
})();
