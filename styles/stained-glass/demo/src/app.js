(()=>{
const{clamp,lerp,ease,smoother,back,seg,rng}=Kit,$=s=>document.querySelector(s),cv=$("#c"),G=cv.getContext("2d"),TAU=Math.PI*2;
const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
const can=(w,h)=>{const c=document.createElement("canvas");c.width=w;c.height=h;return c};
const R=400;  /* window radius in design units */
const PAL={ruby:"#c4213a",cobalt:"#1f4fc4",sky:"#3f8fd8",green:"#1f8a5b",amber:"#f0a22c",gold:"#f7cf55",violet:"#6b3aa8",pale:"#dfe8d8"};
/* ---------- the glass: a twelvefold rose, every piece a polygon ---------- */
const pol=(r,a)=>[Math.cos(a)*r,Math.sin(a)*r];
const sector=(r0,r1,a0,a1,n=10)=>[...Array.from({length:n+1},(_,i)=>pol(r1,lerp(a0,a1,i/n))),...Array.from({length:n+1},(_,i)=>pol(r0,lerp(a1,a0,i/n)))];
/* petal between r0 and r1 around angle a, widest at `belly` */
const petal=(r0,r1,a,w,belly=.6,n=16)=>{const side=s=>Array.from({length:n+1},(_,i)=>{const u=i/n,r=lerp(r0,r1,u),wid=Math.sin(Math.PI*Math.pow(u,Math.log(.5)/Math.log(belly)))**.8*w;return pol(r,a+s*wid/r)});return[...side(1),...side(-1).reverse()]};
const circle=(c,r,n=28)=>Array.from({length:n},(_,i)=>[c[0]+Math.cos(i/n*TAU)*r,c[1]+Math.sin(i/n*TAU)*r]);
const pieces=[],add=(pts,col,group)=>pieces.push({pts,col:PAL[col],group,i:pieces.length});
add(circle([0,0],38),"gold",0);
for(let i=0;i<12;i++){const a=i/12*TAU;add(petal(44,132,a,24,.66),i%2?"amber":"ruby",1)}
for(let i=0;i<12;i++){const a=(i+.5)/12*TAU;add(petal(86,142,a,15,.62),"pale",1)}
for(let i=0;i<12;i++){const a=i/12*TAU;add(sector(150,176,a+.02,a+TAU/12-.02),i%2?"green":"violet",2)}
for(let i=0;i<12;i++){const a=(i+.5)/12*TAU;add(petal(184,318,a,40,.72),i%2?"cobalt":"sky",3);add(circle(pol(276,a),17),"gold",3);add(petal(198,248,a,13,.6),"ruby",3)}
for(let i=0;i<12;i++){const a=i/12*TAU;add(circle(pol(292,a),34),i%2?"ruby":"green",4);add(circle(pol(292,a),14),"pale",4);add(petal(186,250,a,19,.45),"amber",4)}
for(let i=0;i<48;i++){const a=i/48*TAU;add(sector(338,372,a+.008,a+TAU/48-.008,4),i%4===0?"gold":i%2?"cobalt":"violet",5)}
const lancet=p=>p.pts.reduce((a,q)=>[a[0]+q[0]/p.pts.length,a[1]+q[1]/p.pts.length],[0,0]);
pieces.forEach((p,i)=>{p.c=lancet(p);p.path=new Path2D();p.pts.forEach((q,j)=>p.path[j?"lineTo":"moveTo"](...q));p.path.closePath()});
/* each piece gets its own sheet of glass: streaks, seeds, uneven thickness */
pieces.forEach(p=>{const xs=p.pts.map(q=>q[0]),ys=p.pts.map(q=>q[1]),x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,h=Math.max(...ys)-y,S=2,c=can(Math.ceil(w*S),Math.ceil(h*S)),g=c.getContext("2d"),r=rng(p.i+9);
 g.scale(S,S);g.translate(-x,-y);g.save();g.clip(p.path);g.fillStyle=p.col;g.fillRect(x,y,w,h);
 const q=g.createRadialGradient(p.c[0]-w*.2,p.c[1]-h*.25,2,p.c[0],p.c[1],Math.max(w,h)*.8);q.addColorStop(0,"rgba(255,248,220,.5)");q.addColorStop(.5,"rgba(255,248,220,0)");q.addColorStop(1,"rgba(10,0,30,.45)");g.fillStyle=q;g.fillRect(x,y,w,h);
 const a=r()*3;for(let k=0;k<16;k++){g.strokeStyle=r()<.5?"rgba(255,255,255,.1)":"rgba(0,0,0,.12)";g.lineWidth=1+r()*7;const px=x+r()*w,py=y+r()*h;g.beginPath();g.moveTo(px-Math.cos(a)*60,py-Math.sin(a)*60);g.quadraticCurveTo(px+(r()-.5)*30,py+(r()-.5)*30,px+Math.cos(a)*60,py+Math.sin(a)*60);g.stroke()}
 for(let k=0;k<14;k++){g.fillStyle="rgba(255,255,255,.35)";g.beginPath();g.arc(x+r()*w,y+r()*h,.4+r()*1.1,0,TAU);g.fill()}g.restore();p.tex=c;p.box=[x,y,w,h];p.order=p.group+(Math.atan2(p.c[1],p.c[0])+Math.PI)/TAU*.99});
const sorted=[...pieces].sort((a,b)=>a.order-b.order);sorted.forEach((p,k)=>p.k=k);
$("#total").textContent=pieces.length;
/* ---------- stone ---------- */
let W,H,dpr,wide,SC,CX,CY,stone,glassC,gg,lightC,lg;
function makeStone(){stone=can(W*dpr,H*dpr);const g=stone.getContext("2d"),r=rng(3);g.scale(dpr,dpr);const floor=CY+SC*R*1.22;
 g.fillStyle="#201c24";g.fillRect(0,0,W,H);const bh=Math.max(34,SC*62);for(let y=floor,row=0;y>-bh;y-=bh,row++)for(let x=-((row%2)*bh);x<W;x+=bh*2.1){const t=24+r()*14;g.fillStyle=`rgb(${t+4},${t},${t+9})`;g.fillRect(x+2,y-bh+2,bh*2.1-3,bh-3)}
 for(let i=0;i<W*H/220;i++){g.fillStyle=r()<.5?"rgba(255,240,220,.05)":"rgba(0,0,0,.18)";g.fillRect(r()*W,r()*floor,1+r()*2,1+r()*2)}
 const q=g.createLinearGradient(0,floor,0,H);q.addColorStop(0,"#1b171d");q.addColorStop(1,"#09080b");g.fillStyle=q;g.fillRect(0,floor,W,H-floor);
 g.strokeStyle="rgba(0,0,0,.5)";g.lineWidth=2;for(let i=-9;i<=9;i++){g.beginPath();g.moveTo(CX+i*SC*70,floor);g.lineTo(CX+i*SC*260,H);g.stroke()}
 /* carved surround and the dark opening */
 g.translate(CX,CY);g.scale(SC,SC);for(const[rr,c]of[[428,"#57505c"],[416,"#3a3440"],[404,"#665e6b"],[392,"#2b2631"],[380,"#474050"]]){g.fillStyle=c;g.beginPath();g.arc(0,0,rr,0,TAU);g.fill()}
 for(let i=0;i<36;i++){g.strokeStyle="rgba(0,0,0,.4)";g.lineWidth=2;g.beginPath();g.moveTo(...pol(392,i/36*TAU));g.lineTo(...pol(428,i/36*TAU));g.stroke()}
 g.fillStyle="#0a090d";g.beginPath();g.arc(0,0,374,0,TAU);g.fill()}
function size(){W=innerWidth;H=innerHeight;dpr=Math.min(2,devicePixelRatio||1);cv.width=W*dpr;cv.height=H*dpr;wide=W>860;
 SC=wide?Math.min(W*.5/880,H*.8/880):Math.min(W*.94/860,H*.46/860);CX=wide?W*.67:W/2;CY=wide?H*.45:H*.34;makeStone();glassC=can(Math.ceil(880*SC*dpr),Math.ceil(880*SC*dpr));gg=glassC.getContext("2d");lightC=can(220,220);lg=lightC.getContext("2d")}
addEventListener("resize",size);size();
/* ---------- state, breaking ---------- */
const scroll=Kit.scroller(still?60:3),sound=Kit.audio();let p=0,clock=0,shards=[],broken=[];
const inBreak=()=>p>.7&&p<.835;
function smash(pc,x,y){if(pc.broke)return;pc.broke=1;pc.t=0;broken.push(pc);sound.tick(3400);setTimeout(()=>sound.tick(2900),50);setTimeout(()=>sound.tick(4100),110);
 const r=rng(pc.i+Math.floor(clock*10));for(let k=0;k<pc.pts.length;k+=2){shards.push({tri:[[x,y],pc.pts[k],pc.pts[(k+2)%pc.pts.length]],col:pc.col,x:0,y:0,vx:(r()-.5)*180,vy:-r()*160,a:0,va:(r()-.5)*7,t:0})}}
const hit=(sx,sy)=>{const x=(sx-CX)/SC,y=(sy-CY)/SC;for(let i=pieces.length-1;i>=0;i--)if(G.isPointInPath(pieces[i].path,x,y))return[pieces[i],x,y];return null};
cv.addEventListener("click",e=>{if(!inBreak())return;G.setTransform(1,0,0,1,0,0);const h=hit(e.clientX,e.clientY);if(h)smash(...h)});
cv.addEventListener("pointermove",e=>{if(!inBreak()){cv.style.cursor="default";return}G.setTransform(1,0,0,1,0,0);cv.style.cursor=hit(e.clientX,e.clientY)?"crosshair":"default"});
let thrown=0;$("#throw").onclick=()=>{const pc=pieces.filter(q=>q.group===3&&!q.broke)[thrown++*3%12];if(pc)smash(pc,pc.c[0],pc.c[1])};
/* ---------- frame ---------- */
const sections=[...document.querySelectorAll("section")];
const seatAt=k=>.2+k/pieces.length*.255;
function words(n){for(const s of sections){const a=+s.dataset.a,b=+s.dataset.b,o=Math.min(seg(p,a-.002,a+.012),1-seg(p,b-.012,b+.002));s.style.opacity=o;s.style.visibility=o>0?"visible":"hidden"}
 $("#count").textContent=n;const t=broken.length?`${broken.length} ${broken.length>1?"pieces":"piece"} gone. Raw daylight pours through. A new one is being cut.`:"Tap any piece of glass. You can see what one missing piece does.";if($("#status").textContent!==t)$("#status").textContent=t}
let lastN=0;
function frame(ms){const dt=Math.min(.05,(ms-(frame.l||ms))/1000);frame.l=ms;clock+=dt;p=scroll.step(dt);
 const sun=ease(seg(p,.575,.69)),draw=seg(p,.095,.19),lead=seg(p,.475,.555);
 for(const q of broken){q.t+=dt;if(q.t>6||p<.69){q.broke=0;sound.ding(1200)}}broken=broken.filter(q=>q.broke);
 G.setTransform(1,0,0,1,0,0);G.drawImage(stone,0,0);
 /* what the storm left in the frame */
 const left=1-seg(p,.12,.19);if(left>0){G.save();G.setTransform(dpr*SC,0,0,dpr*SC,dpr*CX,dpr*CY);G.globalAlpha=left*.75;for(const q of pieces)if(q.group===5&&q.i%3===0){G.beginPath();q.pts.slice(0,q.pts.length>>1).concat([q.c]).forEach((v,j)=>G[j?"lineTo":"moveTo"](...v));G.fillStyle=q.col;G.fill();G.strokeStyle="rgba(255,255,255,.35)";G.lineWidth=1;G.stroke()}G.restore()}
 /* the glass, on its own layer so it can also light the floor */
 gg.setTransform(1,0,0,1,0,0);gg.clearRect(0,0,glassC.width,glassC.height);gg.setTransform(SC*dpr,0,0,SC*dpr,440*SC*dpr,440*SC*dpr);
 if(sun>0||lead>0){gg.globalAlpha=Math.max(sun,lead*.9);gg.fillStyle="#15131a";gg.beginPath();gg.arc(0,0,374,0,TAU);gg.fill();gg.globalAlpha=1}
 let seated=0;for(const q of sorted){const u=still?(p>=seatAt(q.k)?1:0):seg(p,seatAt(q.k)-.018,seatAt(q.k));if(u>=1&&!q.broke)seated++;if(u<=0)continue;
  const fresh=q.broke?clamp((q.t-4)/2):1;if(q.broke&&fresh<=0){gg.save();gg.fillStyle=`rgba(255,246,214,${.25+sun*.75})`;gg.shadowColor="#fff2c4";gg.shadowBlur=18;gg.fill(q.path);gg.restore();continue}
  const e=back(u),a=q.broke?back(fresh):e,[x,y,w,h]=q.box;gg.save();gg.translate(q.c[0],q.c[1]);const s=lerp(2.1,1,a);gg.scale(s,s);gg.rotate((1-a)*(q.i%2?.6:-.6));gg.translate(-q.c[0],-q.c[1]);gg.globalAlpha=clamp(u*2)*(q.broke?fresh:1);gg.drawImage(q.tex,x,y,w,h);
  if(sun<1){gg.fillStyle=`rgba(8,7,14,${.38*(1-sun)})`;gg.fill(q.path)}
  if(u<1||(q.broke&&fresh<1)){gg.strokeStyle="#fff6d8";gg.lineWidth=2;gg.stroke(q.path)}
  gg.globalAlpha=1;gg.restore()}
 /* the drawing first, then the lead flowing along the same lines */
 if(draw>0&&lead<1){gg.lineWidth=1.3;gg.strokeStyle=`rgba(232,224,205,${.75*(1-ease(seg(p,.42,.47)))})`;sorted.forEach((q,k)=>{const u=clamp(draw*pieces.length*1.15-k,0,1);if(!u)return;gg.setLineDash([u*900,1200]);gg.stroke(q.path)});gg.setLineDash([])}
 if(lead>0){gg.lineJoin="round";sorted.forEach((q,k)=>{const u=clamp(lead*pieces.length*1.2-k,0,1);if(!u)return;gg.setLineDash([u*900,1200]);gg.strokeStyle="#121016";gg.lineWidth=6.5;gg.stroke(q.path);gg.strokeStyle="rgba(190,185,200,.4)";gg.lineWidth=1.4;gg.stroke(q.path)});gg.setLineDash([]);
  gg.strokeStyle="#121016";gg.lineWidth=12;for(const r of[147,180,335,374]){gg.beginPath();gg.arc(0,0,r,-Math.PI/2,-Math.PI/2+TAU*lead);gg.stroke()}}
 const gx=CX-440*SC,gy=CY-440*SC,gs=880*SC;G.setTransform(dpr,0,0,dpr,0,0);
 if(sun>0){lg.clearRect(0,0,220,220);lg.drawImage(glassC,0,0,220,220);G.globalCompositeOperation="lighter";
  /* halo */G.globalAlpha=.35*sun;for(const k of[1.06,1.14]){G.drawImage(lightC,CX-gs*k/2,CY-gs*k/2,gs*k,gs*k)}
  /* shafts: the window slid toward the floor, many faint copies */
  const floor=CY+SC*R*1.22,drift=lerp(-.55,.15,sun);for(let i=1;i<=16;i++){const u=i/16,w=gs*(1+u*.5),h=gs*(1-u*.72);G.globalAlpha=.022*sun;G.drawImage(lightC,CX-w/2+drift*gs*u,lerp(CY,floor+H*.1,u)-h/2,w,h)}
  /* the pool on the floor */
  G.save();G.beginPath();G.rect(0,floor,W,H-floor);G.clip();G.globalAlpha=.6*sun;const w=gs*1.55,h=gs*.3;G.drawImage(lightC,CX-w/2+drift*gs,floor+4,w,h);G.restore();
  G.globalAlpha=1;G.globalCompositeOperation="source-over"}
 G.drawImage(glassC,gx,gy,gs,gs);
 if(sun>0){G.globalCompositeOperation="lighter";G.globalAlpha=.18*sun;G.drawImage(lightC,gx,gy,gs,gs);G.globalAlpha=1;G.globalCompositeOperation="source-over";
  const r=rng(8);for(let i=0;i<70;i++){const x=CX+(r()-.5)*gs*1.3+Math.sin(clock*.3+i)*12,y=CY+((r()*H+clock*(5+r()*9))%(SC*R*2.4))-SC*R;G.fillStyle=`rgba(255,235,190,${.35*sun*r()})`;G.fillRect(x,y,1.6,1.6)}}
 /* falling shards */
 shards=shards.filter(s=>(s.t+=dt)<1.8);for(const s of shards){s.vy+=520*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.a+=s.va*dt;const c=s.tri[0];G.setTransform(dpr*SC,0,0,dpr*SC,dpr*CX,dpr*CY);G.translate(c[0]+s.x,c[1]+s.y);G.rotate(s.a);G.globalAlpha=1-seg(s.t,1.1,1.8);G.beginPath();s.tri.forEach((q,j)=>G[j?"lineTo":"moveTo"](q[0]-c[0],q[1]-c[1]));G.closePath();G.fillStyle=s.col;G.fill();G.strokeStyle="rgba(255,255,255,.7)";G.lineWidth=1.2;G.stroke();G.globalAlpha=1}
 if(seated!==lastN){if(seated>lastN&&seated%4===0)sound.tick(1500+seated*8);lastN=seated}
 words(seated);requestAnimationFrame(frame)}
requestAnimationFrame(frame);
$("#snd").onclick=e=>{const on=sound.toggle();e.target.textContent=on?"Sound on":"Sound off";e.target.setAttribute("aria-pressed",on)};
$("#book").onclick=e=>e.target.textContent="Noted. We will call.";
})();
